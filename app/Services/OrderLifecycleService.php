<?php

namespace App\Services;

use App\Models\Coupon;
use App\Models\Notification;
use App\Models\Order;
use App\Models\ProductVariation;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Support\Facades\DB;

final class OrderLifecycleService
{
    public function __construct(private InventoryService $inventory) {}

    public function cancel(User $actor, int $id, ?string $card = null): void
    {
        DB::transaction(function () use ($actor, $id, $card) {
            $query = Order::lockForUpdate();
            if (! $actor->is_admin) {
                $query->where('user_id', $actor->id);
            }
            $order = $query->findOrFail($id);
            if ($order->status === 4) {
                return;
            }
            abort_unless(in_array($order->status, $actor->is_admin ? [0, 1] : [0], true), 409, 'سفارش در این مرحله قابل لغو نیست.');
            abort_if($order->payment_status && ! $actor->is_admin && ! $card, 422, 'شماره کارت جهت پیگیری بازپرداخت لازم است.');
            $this->cancelLocked($order, $card);
            \App\Support\AuditLog::notice('order.cancelled', ['order_id' => $order->id, 'actor_id' => $actor->id, 'refund_required' => (bool) $order->payment_status]);
        }, 3);
    }

    private function cancelLocked(Order $order, ?string $card = null): void
    {
        $this->inventory->release($order);
        if ($order->payment_status) {
            foreach ($order->orderItems as $item) {
                ProductVariation::withTrashed()->whereKey($item->product_variation_id)->where('sailed_quantity', '>=', $item->quantity)->decrement('sailed_quantity', $item->quantity);
            }
            User::withTrashed()->whereKey($order->user_id)->where('buy_item_quantity', '>=', $order->orderItems->sum('quantity'))->decrement('buy_item_quantity', $order->orderItems->sum('quantity'));
            $order->fill(['refund_requested_at' => now(), 'refund_amount' => $order->paying_amount, 'refund_card' => $card]);
            Notification::create(['title' => 'درخواست بازپرداخت', 'body' => 'بازپرداخت سفارش '.$order->id.' به مبلغ '.$order->paying_amount.' تومان نیازمند رسیدگی است.']);
        } elseif ($order->coupon_id) {
            $coupon = Coupon::lockForUpdate()->find($order->coupon_id);
            $coupon?->update(['quantity' => $coupon->quantity + 1, 'status' => 1]);
        }
        $order->fill(['status' => 4])->save();
    }

    public function requestReturn(User $user, int $id, string $reason): void
    {
        DB::transaction(function () use ($user, $id, $reason) {
            $order = $user->orders()->lockForUpdate()->findOrFail($id);
            abort_unless($order->status === 2 && $order->payment_status && $order->delivered_at && now()->lessThanOrEqualTo($order->delivered_at->copy()->addHours(config('commerce.return_hours'))), 409, 'مهلت یا شرایط مرجوعی معتبر نیست.');
            if ($order->return_requested_at) {
                return;
            }
            $order->update(['return_requested_at' => now()]);
            Notification::create(['title' => 'درخواست مرجوعی', 'body' => 'سفارش '.$order->id.': '.$reason]);
            \App\Support\AuditLog::notice('order.return_requested', ['order_id' => $order->id, 'user_id' => $user->id]);
        });
    }

    public function expire(): int
    {
        $count = 0;
        Order::where('payment_status', 0)->where('inventory_reserved', true)->where('reservation_expires_at', '<', now())->select('id')->chunkById(100, function ($orders) use (&$count) {
            foreach ($orders as $row) {
                DB::transaction(function () use ($row, &$count) {
                    $order = Order::lockForUpdate()->find($row->id);
                    if ($order && ! $order->payment_status && $order->inventory_reserved && $order->reservation_expires_at?->isPast()) {
                        $this->cancelLocked($order);
                        $count++;
                        \App\Support\AuditLog::info('order.reservation_expired', ['order_id' => $order->id]);
                    }
                }, 3);
            }
        });

        return $count;
    }

    public function markManualPayment(Order $order, string $reference): void
    {
        abort_if($order->payment_status || $order->transactions()->exists(), 409, 'سفارش دارای تلاش پرداخت است.');
        abort_unless(preg_match('/^[a-zA-Z0-9_-]{3,100}$/', $reference), 422, 'شناسه رسید پرداخت دستی لازم است.');
        $order->update(['payment_status' => 1, 'reservation_expires_at' => null]);
        Transaction::create(['user_id' => $order->user_id, 'order_id' => $order->id, 'gateway_name' => 'manual', 'amount_rial' => $order->paying_amount * 10, 'status' => 2, 'verified_at' => now(), 'gateway_reference' => $reference]);
        foreach ($order->orderItems as $item) {
            ProductVariation::whereKey($item->product_variation_id)->increment('sailed_quantity', $item->quantity);
        }
        User::whereKey($order->user_id)->increment('buy_item_quantity', $order->orderItems->sum('quantity'));
        \App\Support\AuditLog::notice('payment.manual_recorded', ['order_id' => $order->id, 'actor_id' => auth()->id()]);
    }

    public function transition(Order $order, int $status, bool $delivered = false): void
    {
        $allowed = [0 => [0, 1], 1 => [1, 2], 2 => [2, 3], 3 => [3], 4 => [4]];
        abort_unless($order->payment_status && in_array($status, $allowed[$order->status] ?? [], true), 409, 'تغییر وضعیت مجاز نیست.');
        if ($status === 3 && $order->status !== 3) {
            $this->inventory->release($order);
            foreach ($order->orderItems as $item) {
                ProductVariation::withTrashed()->whereKey($item->product_variation_id)->where('sailed_quantity', '>=', $item->quantity)->decrement('sailed_quantity', $item->quantity);
            }
            User::withTrashed()->whereKey($order->user_id)->where('buy_item_quantity', '>=', $order->orderItems->sum('quantity'))->decrement('buy_item_quantity', $order->orderItems->sum('quantity'));
            $order->fill(['refund_requested_at' => now(), 'refund_amount' => $order->paying_amount]);
            Notification::create(['title' => 'بازپرداخت مرجوعی', 'body' => 'سفارش '.$order->id.' پس از دریافت کالای مرجوعی نیازمند رسیدگی مالی است.']);
        }
        if ($delivered) {
            abort_unless($status === 2, 422, 'ثبت تحویل فقط برای سفارش ارسال‌شده مجاز است.');
            $order->delivered_at ??= now();
        }
        $order->status = $status;
        $order->save();
        \App\Support\AuditLog::info('order.status_changed', ['order_id' => $order->id, 'status' => $status, 'actor_id' => auth()->id()]);
    }
}
