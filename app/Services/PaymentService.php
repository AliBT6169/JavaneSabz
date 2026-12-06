<?php

namespace App\Services;

use App\Models\Notification;
use App\Models\Order;
use App\Models\ProductVariation;
use App\Models\Transaction;
use App\Models\User;
use App\Services\Gateways\ZibalGateway;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

final class PaymentService
{
    public function __construct(private ZibalGateway $gateway, private InventoryService $inventory) {}

    public function initiate(User $user, int $orderId): Transaction
    {
        $tx = DB::transaction(function () use ($user, $orderId) {
            $order = Order::where('user_id', $user->id)->lockForUpdate()->findOrFail($orderId);
            $this->assertPayable($order);
            $pending = $order->transactions()->where('status', 1)->latest('id')->first();
            if ($pending) {
                abort_if($pending->amount_rial !== (int) $order->paying_amount * 10, 409);
                abort_if(! $pending->track_id, 409, 'تلاش قبلی پرداخت هنوز تعیین تکلیف نشده است؛ با پشتیبانی تماس بگیرید.');

                return $pending;
            }
            $this->inventory->reserve($order);
            $amount = (int) $order->paying_amount * 10;
            abort_if($amount < 1000, 422, 'مبلغ سفارش برای پرداخت معتبر نیست.');

            return Transaction::create(['user_id' => $user->id, 'order_id' => $order->id, 'gateway_name' => 'zibal', 'amount_rial' => $amount, 'status' => 1]);
        }, 3);
        if ($tx->track_id) {
            return $tx;
        }
        // Persist the local attempt before network I/O; never retry an ambiguous creation.
        $callback = route('pay.ZibalCallBack', ['attempt' => $tx->id, 'proof' => $this->proof($tx)]);
        $result = $this->gateway->call('request', ['amount' => $tx->amount_rial, 'orderId' => (string) $tx->order_id, 'callbackUrl' => $callback]);
        if ((int) $result['result'] === 100 && ! preg_match('/^\d{1,30}$/', (string) ($result['trackId'] ?? ''))) {
            Log::error('payment.ambiguous_request', ['order_id' => $tx->order_id, 'transaction_id' => $tx->id]);
            abort(503, 'پاسخ درگاه کامل نیست؛ تلاش پرداخت نیازمند بررسی است.');
        }
        if ((int) $result['result'] !== 100) {
            $tx->update(['status' => 0]);
            Log::warning('payment.request_rejected', ['order_id' => $tx->order_id, 'transaction_id' => $tx->id, 'gateway_code' => (int) $result['result']]);
            throw ValidationException::withMessages(['payment' => 'درخواست پرداخت پذیرفته نشد.']);
        }
        $tx->update(['track_id' => (string) $result['trackId']]);
        \App\Support\AuditLog::info('payment.initiated', ['order_id' => $tx->order_id, 'transaction_id' => $tx->id, 'amount_rial' => $tx->amount_rial]);

        return $tx;
    }

    private function proof(Transaction $tx): string
    {
        return hash_hmac('sha256', $tx->id.'|'.$tx->order_id.'|'.$tx->amount_rial, config('app.key'));
    }

    public function verify(string $trackId, ?int $attemptId = null, ?string $proof = null): Transaction
    {
        $attempt = Transaction::where('gateway_name', 'zibal')->where('track_id', $trackId)->first();
        if (! $attempt && $attemptId && $proof) {
            $candidate = Transaction::where('gateway_name', 'zibal')->whereNull('track_id')->find($attemptId);
            if ($candidate && hash_equals($this->proof($candidate), $proof)) {
                $attempt = $candidate;
            }
        }
        abort_if(! $attempt, 404);
        if ($attempt->verified_at) {
            return $attempt;
        }
        $result = $this->gateway->call('verify', ['trackId' => $trackId]);
        // A previous verify may have succeeded before our DB commit. Recover using inquiry.
        if ((int) $result['result'] === 201 || ((int) $result['result'] === 100 && ! isset($result['amount'], $result['orderId']))) {
            $result = $this->gateway->call('inquiry', ['trackId' => $trackId]);
            abort_unless((int) $result['result'] === 100 && (int) ($result['status'] ?? 0) === 1, 503, 'تأیید پرداخت نیازمند بررسی مجدد است.');
        }

        return DB::transaction(function () use ($attempt, $result, $trackId) {
            // All commerce paths lock order first, then transaction, then variation IDs.
            $order = Order::lockForUpdate()->findOrFail($attempt->order_id);
            $tx = Transaction::lockForUpdate()->findOrFail($attempt->id);
            if ($tx->verified_at) {
                return $tx;
            }
            if ((int) $result['result'] !== 100) {
                // 202 is definitive non-payment; other provider errors remain retryable.
                if ((int) $result['result'] === 202) {
                    $tx->update(['status' => 0]);
                }
                Log::warning('payment.not_verified', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'gateway_code' => (int) $result['result']]);

                return $tx;
            }
            $matches = isset($result['amount'], $result['orderId']) && ctype_digit((string) $result['amount'])
                && (int) $result['amount'] === $tx->amount_rial && (string) $result['orderId'] === (string) $order->id
                && $tx->amount_rial === (int) $order->paying_amount * 10 && $tx->user_id === $order->user_id;
            if (! $matches || $order->payment_status || $order->status !== 0 || ! $order->inventory_reserved || $order->reservation_expires_at?->isPast()) {
                $tx->update(['track_id' => $trackId, 'status' => 3, 'verified_at' => now()]);
                Notification::create(['title' => 'پرداخت نیازمند بررسی', 'body' => 'تراکنش '.$tx->id.' برای سفارش '.$order->id.' نیازمند تطبیق مالی و رسیدگی دستی است.']);
                \App\Support\AuditLog::critical('payment.review_required', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'amount_matches' => $matches]);

                return $tx;
            }
            $tx->update(['track_id' => $trackId, 'status' => 2, 'verified_at' => now(), 'gateway_reference' => isset($result['refNumber']) ? substr((string) $result['refNumber'], 0, 255) : null]);
            $order->update(['payment_status' => 1, 'reservation_expires_at' => null]);
            foreach ($order->orderItems()->orderBy('product_variation_id')->get() as $item) {
                ProductVariation::withTrashed()->whereKey($item->product_variation_id)->increment('sailed_quantity', $item->quantity);
            }
            User::withTrashed()->whereKey($order->user_id)->increment('buy_item_quantity', $order->orderItems()->sum('quantity'));
            \App\Support\AuditLog::info('payment.verified', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'amount_rial' => $tx->amount_rial]);

            return $tx;
        }, 3);
    }

    private function assertPayable(Order $order): void
    {
        abort_if($order->payment_status || $order->status !== 0 || $order->reservation_expires_at?->isPast(), 409, 'سفارش قابل پرداخت نیست.');
        abort_if($order->transactions()->where('status', 3)->exists(), 409, 'پرداخت این سفارش در حال بررسی است.');
    }
}
