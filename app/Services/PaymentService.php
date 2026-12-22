<?php

namespace App\Services;

use App\Models\Notification;
use App\Models\Order;
use App\Models\ProductVariation;
use App\Models\Transaction;
use App\Models\User;
use App\Services\Gateways\ZibalGateway;
use App\Support\AuditLog;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

final class PaymentService
{
    private const TERMINAL_ZIBAL_STATUSES = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 21];
    private const MIN_AMOUNT_RIAL = 1_000;
    private const MAX_AMOUNT_RIAL = 4_000_000_000;

    public function __construct(private ZibalGateway $gateway, private InventoryService $inventory) {}

    public function initiate(User $user, int $orderId): Transaction
    {
        $tx = DB::transaction(function () use ($user, $orderId) {
            $order = Order::where('user_id', $user->id)->lockForUpdate()->findOrFail($orderId);
            $this->assertPayable($order);
            $amount = $this->paymentAmount($order);
            $pendingAttempts = $order->transactions()->where('status', 1)->limit(2)->get();
            abort_if($pendingAttempts->count() > 1, 409, 'تلاش‌های قبلی پرداخت در حال بررسی هستند.');
            if ($pending = $pendingAttempts->first()) {
                abort_if($pending->gateway_name !== 'zibal', 409, 'یک پرداخت با ترب‌پی برای این سفارش در جریان است.');
                abort_if($pending->amount_rial !== $amount, 409);
                abort_if(! $pending->track_id, 409, 'تلاش قبلی پرداخت هنوز تعیین تکلیف نشده است؛ با پشتیبانی تماس بگیرید.');

                return $pending;
            }
            $this->inventory->reserve($order);

            return Transaction::create(['user_id' => $user->id, 'order_id' => $order->id, 'gateway_name' => 'zibal', 'amount_rial' => $amount, 'status' => 1]);
        }, 3);
        if ($tx->track_id) {
            return $tx;
        }
        // Persist the local attempt before network I/O; never retry an ambiguous creation.
        $callback = rtrim(config('app.url'), '/').route('pay.ZibalCallBack', [
            'attempt' => $tx->id,
            'proof' => $this->proof($tx),
        ], false);
        $result = $this->gateway->call('request', ['amount' => $tx->amount_rial, 'orderId' => (string) $tx->order_id, 'callbackUrl' => $callback]);
        if ((int) $result['result'] !== 100) {
            $tx->update(['status' => 0]);
            Log::warning('payment.request_rejected', [
                'order_id' => $tx->order_id,
                'transaction_id' => $tx->id,
                'gateway_code' => (int) $result['result'],
                'callback_scheme' => parse_url($callback, PHP_URL_SCHEME),
                'callback_host' => parse_url($callback, PHP_URL_HOST),
            ]);
            throw ValidationException::withMessages(['payment' => 'درخواست پرداخت پذیرفته نشد.']);
        }
        $trackId = ZibalGateway::trackIdAsInteger($result['trackId'] ?? null);
        if ($trackId === null) {
            Log::error('payment.ambiguous_request', ['order_id' => $tx->order_id, 'transaction_id' => $tx->id]);
            abort(503, 'پاسخ درگاه کامل نیست؛ تلاش پرداخت نیازمند بررسی است.');
        }
        $tx->update(['track_id' => (string) $trackId]);
        \App\Support\AuditLog::info('payment.initiated', ['order_id' => $tx->order_id, 'transaction_id' => $tx->id, 'amount_rial' => $tx->amount_rial]);

        return $tx;
    }

    private function proof(Transaction $tx): string
    {
        return hash_hmac('sha256', $tx->id.'|'.$tx->order_id.'|'.$tx->amount_rial, config('app.key'));
    }

    public function verify(string $trackId, ?int $attemptId = null, ?string $proof = null): Transaction
    {
        abort_if(ZibalGateway::trackIdAsInteger($trackId) === null, 422, 'شناسه پرداخت درگاه معتبر نیست.');
        $attempt = Transaction::where('gateway_name', 'zibal')->where('track_id', $trackId)->first();
        if (! $attempt && $attemptId && $proof) {
            $candidate = Transaction::where('gateway_name', 'zibal')->where('status', 1)
                ->whereNull('track_id')->whereNull('resolved_at')->find($attemptId);
            if ($candidate && hash_equals($this->proof($candidate), $proof)) {
                $attempt = $candidate;
            }
        }
        abort_if(! $attempt, 404);
        if ($attempt->verified_at || $attempt->status !== 1) {
            return $attempt;
        }

        return $this->verifyWithGateway($attempt, $trackId);
    }

    public function reconcile(Transaction $attempt): void
    {
        $trackId = $attempt->track_id;
        $inquiry = $this->gateway->call('inquiry', ['trackId' => $trackId]);
        $status = $this->inquiryStatus($inquiry);
        if ($status === 2) {
            $this->verifyWithGateway($attempt, $trackId);

            return;
        }

        $this->recordGatewayOutcome($attempt, $trackId, $inquiry, $status);
    }

    private function verifyWithGateway(Transaction $attempt, string $trackId): Transaction
    {
        $result = $this->gateway->call('verify', ['trackId' => $trackId]);
        $code = (int) $result['result'];
        if ($code === 100 && isset($result['amount'], $result['orderId'])
            && (! array_key_exists('status', $result) || filter_var($result['status'], FILTER_VALIDATE_INT) === 1)) {
            return $this->recordGatewayOutcome($attempt, $trackId, $result, 1);
        }
        // 202 can mean the checkout is still open. 201 can follow a local failure after verify.
        if (in_array($code, [100, 201, 202], true)) {
            $inquiry = $this->gateway->call('inquiry', ['trackId' => $trackId]);
            $status = $this->inquiryStatus($inquiry);
            if ($code !== 202) {
                abort_unless($status === 1, 503, 'تأیید پرداخت نیازمند بررسی مجدد است.');
            }

            return $this->recordGatewayOutcome($attempt, $trackId, $inquiry, $status);
        }

        return $this->recordGatewayOutcome($attempt, $trackId, $result, null);
    }

    private function inquiryStatus(array $result): ?int
    {
        $status = filter_var($result['status'] ?? null, FILTER_VALIDATE_INT);

        return (int) $result['result'] === 100 && $status !== false ? $status : null;
    }

    private function recordGatewayOutcome(Transaction $attempt, string $trackId, array $result, ?int $status): Transaction
    {
        return DB::transaction(function () use ($attempt, $result, $trackId, $status) {
            // All commerce paths lock order first, then transaction, then variation IDs.
            $order = Order::lockForUpdate()->findOrFail($attempt->order_id);
            $tx = Transaction::lockForUpdate()->findOrFail($attempt->id);
            if ($tx->verified_at || $tx->resolved_at || ($tx->status !== 1 && $status !== 1)) {
                return $tx;
            }
            abort_if($tx->track_id !== null && $tx->track_id !== $trackId, 409);
            $matches = filter_var($result['amount'] ?? null, FILTER_VALIDATE_INT) === $tx->amount_rial
                && in_array($result['orderId'] ?? null, [$order->id, (string) $order->id], true)
                && $tx->amount_rial === (int) $order->paying_amount * 10 && $tx->user_id === $order->user_id;
            if ($tx->track_id === null) {
                // The callback proof identifies our attempt; the gateway data must identify its order.
                abort_unless($matches, 503, 'تطبیق شناسه پرداخت نیازمند بررسی مجدد است.');
                $tx->track_id = $trackId;
            }
            if ($status !== 1) {
                $terminal = in_array($status, self::TERMINAL_ZIBAL_STATUSES, true);
                if ($matches && $terminal) {
                    $tx->status = 0;
                    AuditLog::info('payment.gateway_closed', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'gateway_status' => $status]);
                }
                $tx->save();
                if ($status === null || ($terminal && ! $matches)) {
                    Log::warning('payment.not_verified', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'gateway_code' => (int) $result['result']]);
                }

                return $tx;
            }

            return $this->confirmLockedPayment($order, $tx, $matches, $result['refNumber'] ?? null);
        }, 3);
    }

    public function canFulfill(Order $order): bool
    {
        return ! $order->payment_status && $order->status === 0 && $order->inventory_reserved
            && ! $order->reservation_expires_at?->isPast();
    }

    /** The caller holds the order and transaction locks and has confirmed the gateway result. */
    public function confirmLockedPayment(Order $order, Transaction $tx, bool $matches, mixed $reference): Transaction
    {
        $confirmation = [
            'verified_at' => now(),
            'gateway_reference' => is_int($reference) || is_string($reference) ? substr((string) $reference, 0, 255) : null,
        ];
        if (! $matches || ! $this->canFulfill($order)) {
            $tx->update(['status' => 3] + $confirmation);
            Notification::create(['title' => 'پرداخت نیازمند بررسی', 'body' => 'تراکنش '.$tx->id.' برای سفارش '.$order->id.' نیازمند تطبیق مالی و رسیدگی دستی است.']);
            AuditLog::critical('payment.review_required', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'amount_matches' => $matches]);

            return $tx;
        }
        $tx->update(['status' => 2] + $confirmation);
        $order->update(['payment_status' => 1, 'reservation_expires_at' => null]);
        foreach ($order->orderItems()->orderBy('product_variation_id')->get() as $item) {
            ProductVariation::withTrashed()->whereKey($item->product_variation_id)->increment('sailed_quantity', $item->quantity);
        }
        User::withTrashed()->whereKey($order->user_id)->increment('buy_item_quantity', $order->orderItems()->sum('quantity'));
        AuditLog::info('payment.verified', ['order_id' => $order->id, 'transaction_id' => $tx->id, 'amount_rial' => $tx->amount_rial]);

        return $tx;
    }

    private function paymentAmount(Order $order): int
    {
        $configuredLimit = config('services.zibal.max_amount_rial') ?? self::MAX_AMOUNT_RIAL;
        $limit = filter_var($configuredLimit, FILTER_VALIDATE_INT, ['options' => ['min_range' => self::MIN_AMOUNT_RIAL]]);
        if ($limit === false) {
            Log::error('payment.invalid_amount_limit');
            abort(503, 'سقف مبلغ درگاه به‌درستی تنظیم نشده است.');
        }
        $limit = min($limit, self::MAX_AMOUNT_RIAL);
        $amountToman = (int) $order->paying_amount;
        if ($amountToman < intdiv(self::MIN_AMOUNT_RIAL, 10)) {
            throw ValidationException::withMessages(['payment' => 'مبلغ سفارش از حداقل مبلغ مجاز درگاه کمتر است.']);
        }
        if ($amountToman > intdiv($limit, 10)) {
            throw ValidationException::withMessages(['payment' => 'مبلغ سفارش از سقف مجاز پرداخت آنلاین بیشتر است.']);
        }

        return $amountToman * 10;
    }

    private function assertPayable(Order $order): void
    {
        abort_if($order->payment_status || $order->status !== 0 || $order->reservation_expires_at?->isPast(), 409, 'سفارش قابل پرداخت نیست.');
        abort_if($order->transactions()->where('status', 3)->exists(), 409, 'پرداخت این سفارش در حال بررسی است.');
    }
}
