<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Transaction;
use App\Models\User;
use App\Services\Gateways\TorobPayGateway;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

final class TorobPayService
{
    public function __construct(
        private TorobPayGateway $gateway,
        private InventoryService $inventory,
        private PaymentService $payments,
    ) {}

    public function available(Order $order): bool
    {
        if (! config('services.torobpay.enabled') || ! $this->gateway->configured()
            || parse_url(config('app.url'), PHP_URL_SCHEME) !== 'https'
            || $order->paying_amount <= 0) {
            return false;
        }

        try {
            return $this->gateway->eligible((int) $order->paying_amount * 10);
        } catch (HttpExceptionInterface $exception) {
            if ($exception->getStatusCode() !== 503) {
                throw $exception;
            }

            return false;
        }
    }

    public function initiate(User $user, int $orderId): string
    {
        $candidate = $user->orders()->findOrFail($orderId);
        $this->assertPayable($candidate);
        $resuming = $candidate->transactions()->where('status', 1)->where('gateway_name', 'torobpay')->exists();
        if (! $resuming && ! $this->available($candidate)) {
            throw ValidationException::withMessages(['payment' => 'خرید اقساطی با ترب‌پی برای این سفارش در دسترس نیست.']);
        }
        $amount = (int) $candidate->paying_amount * 10;

        [$tx, $payload] = DB::transaction(function () use ($user, $orderId, $amount, $resuming) {
            $order = $user->orders()->lockForUpdate()->findOrFail($orderId);
            $this->assertPayable($order);
            abort_if($amount !== (int) $order->paying_amount * 10, 409, 'مبلغ سفارش تغییر کرده است. صفحه را دوباره بارگیری کنید.');

            $pending = $order->transactions()->where('status', 1)->limit(2)->get();
            if ($attempt = $pending->first()) {
                abort_if($pending->count() > 1 || $attempt->gateway_name !== 'torobpay'
                    || $attempt->amount_rial !== $amount || ! $attempt->track_id, 409, 'یک پرداخت برای این سفارش در جریان است.');

                return [$attempt, null];
            }

            abort_if($resuming, 409, 'وضعیت پرداخت تغییر کرده است. صفحه را دوباره بارگیری کنید.');
            $this->inventory->reserve($order);
            $tx = $order->transactions()->create([
                'user_id' => $user->id, 'gateway_name' => 'torobpay', 'amount_rial' => $amount, 'status' => 1,
            ]);

            return [$tx, $this->payload($order, $user, $tx)];
        }, 3);

        if ($payload === null) {
            return $tx->torobpay_session['url'];
        }

        try {
            $result = $this->gateway->payment('token', $payload);
        } catch (HttpExceptionInterface $exception) {
            // Until the session is saved and its URL returned, the customer cannot pay it.
            $tx->update(['status' => 0]);
            throw $exception;
        }

        $token = $result['response']['paymentToken'] ?? null;
        $url = $result['response']['paymentPageUrl'] ?? null;
        if (! is_string($token) || $token === '' || ! $this->gateway->acceptsPaymentUrl($url)) {
            $tx->update(['status' => 0]);
            Log::warning('torobpay.session_rejected', ['transaction_id' => $tx->id, 'gateway_code' => $result['error_code'] ?? null]);
            throw ValidationException::withMessages(['payment' => 'درخواست پرداخت اقساطی پذیرفته نشد.']);
        }

        DB::transaction(function () use ($tx, $token, $url) {
            $order = Order::lockForUpdate()->findOrFail($tx->order_id);
            $tx = Transaction::lockForUpdate()->findOrFail($tx->id);
            abort_if(! $this->payments->canFulfill($order) || $tx->status !== 1 || $tx->resolved_at || $tx->track_id,
                409, 'تلاش پرداخت دیگر معتبر نیست.');
            $tx->update([
                'track_id' => $this->transactionId($tx),
                'torobpay_session' => ['token' => $token, 'url' => $url],
            ]);
        }, 3);

        return $url;
    }

    public function callback(int $attemptId, string $proof, array $data): Transaction
    {
        $attempt = Transaction::where('gateway_name', 'torobpay')->whereNotNull('track_id')->findOrFail($attemptId);
        abort_unless(hash_equals($this->proof($attempt), $proof) && $data['transactionId'] === $attempt->track_id
            && (int) $data['amount'] === $attempt->amount_rial, 404);

        try {
            return $this->reconcile($attempt, $data['state'] === 'OK');
        } catch (HttpExceptionInterface $exception) {
            if ($exception->getStatusCode() !== 503) {
                throw $exception;
            }

            return $attempt->refresh();
        }
    }

    public function reconcile(Transaction $attempt, bool $verifyPending = true): Transaction
    {
        return DB::transaction(function () use ($attempt, $verifyPending) {
            $order = Order::lockForUpdate()->findOrFail($attempt->order_id);
            $tx = Transaction::lockForUpdate()->findOrFail($attempt->id);
            if ($tx->status !== 1 || $tx->verified_at || $tx->resolved_at || ! $tx->track_id) {
                return $tx;
            }

            $data = ['paymentToken' => $tx->torobpay_session['token']];
            $result = $this->gateway->payment('status', $data)['response'] ?? [];
            $state = $result['status'] ?? null;
            $matchesTransaction = ($result['transactionId'] ?? null) === $tx->track_id
                && filter_var($result['amount'] ?? null, FILTER_VALIDATE_INT) === $tx->amount_rial;
            $matchesOrder = $tx->amount_rial === (int) $order->paying_amount * 10 && $tx->user_id === $order->user_id;

            if ($state === 'SETTLE') {
                return $this->payments->confirmLockedPayment($order, $tx, $matchesTransaction && $matchesOrder, $result['transactionId'] ?? null);
            }

            abort_unless($matchesTransaction, 503, 'تطبیق وضعیت پرداخت ترب‌پی در حال بررسی است.');
            if ($state === 'REVERT') {
                $tx->update(['status' => 0]);

                return $tx;
            }

            if (! $matchesOrder || ! $this->payments->canFulfill($order)) {
                if ($state === 'VERIFY' && $this->respondsFor($tx, $this->gateway->payment('revert', $data))) {
                    $tx->update(['status' => 0]);
                }

                return $tx;
            }

            if ($state === 'PENDING' && $verifyPending) {
                // PENDING also represents a paid order waiting for verify. The API rejects verify until payment.
                $state = $this->respondsFor($tx, $this->gateway->payment('verify', $data)) ? 'VERIFY' : $state;
            }
            if ($state === 'VERIFY' && $this->respondsFor($tx, $this->gateway->payment('settle', $data))) {
                return $this->payments->confirmLockedPayment($order, $tx, true, $tx->track_id);
            }

            return $tx;
        });
    }

    private function respondsFor(Transaction $tx, array $result): bool
    {
        return ($result['response']['transactionId'] ?? null) === $tx->track_id;
    }

    private function assertPayable(Order $order): void
    {
        abort_if($order->payment_status || $order->status !== 0 || $order->reservation_expires_at?->isPast()
            || $order->transactions()->where('status', 3)->exists(), 409, 'سفارش قابل پرداخت نیست.');
    }

    private function payload(Order $order, User $user, Transaction $tx): array
    {
        $order->load(['address.city.province', 'orderItems.product_variation.product.category']);
        $address = $order->address;
        $name = trim((string) ($user->full_name ?: $user->name));
        if (blank($address?->address) || blank($address?->postcode) || blank($address?->city?->name)
            || blank($address?->city?->province?->name) || blank($user->cellphone) || $name === '' || $order->orderItems->isEmpty()) {
            throw ValidationException::withMessages(['payment' => 'برای خرید اقساطی، اطلاعات تماس و نشانی سفارش باید کامل باشد.']);
        }

        $items = $order->orderItems->map(function ($item) {
            $snapshot = $item->product_snapshot;
            $product = $item->product_variation?->product;
            $name = $snapshot['name'] ?? $product?->name;
            if (blank($name) || $item->quantity < 1) {
                throw ValidationException::withMessages(['payment' => 'اطلاعات اقلام سفارش برای خرید اقساطی کامل نیست.']);
            }

            return [
                'id' => (string) $item->id,
                'name' => $name,
                'count' => (int) $item->quantity,
                'amount' => intdiv((int) $item->price * 10, $item->quantity),
                'category' => $snapshot['category'] ?? $product?->category?->name ?? 'سایر',
            ];
        })->all();

        return [
            'paymentMethodTypeDto' => 'ONLINE_CREDIT',
            'transactionId' => $this->transactionId($tx),
            'returnURL' => rtrim(config('app.url'), '/').route('pay.torobpay.callback', ['attempt' => $tx->id, 'proof' => $this->proof($tx)], false),
            'amount' => $tx->amount_rial,
            'discountAmount' => (int) $order->coupon_amount * 10,
            'address' => $address->address,
            'postalCode' => (string) $address->postcode,
            'customer_full_name' => $name,
            'city' => $address->city->name,
            'province' => $address->city->province->name,
            'registration_phone_number' => (string) $user->cellphone,
            'cartList' => [[
                'cartId' => (string) $order->id,
                'totalAmount' => $tx->amount_rial,
                'taxAmount' => (int) $order->VAT * 10,
                'shippingAmount' => (int) $order->delivery_amount * 10,
                'isTaxIncluded' => (int) $order->VAT > 0,
                'isShipmentIncluded' => (int) $order->delivery_amount > 0,
                'cartItems' => $items,
            ]],
        ];
    }

    private function transactionId(Transaction $tx): string
    {
        return 'JS-TP-'.$tx->id;
    }

    private function proof(Transaction $tx): string
    {
        return hash_hmac('sha256', 'torobpay|'.$tx->id.'|'.$tx->order_id.'|'.$tx->amount_rial, config('app.key'));
    }
}
