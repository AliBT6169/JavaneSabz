<?php

namespace App\Services;

use App\Models\Coupon;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final class CouponService
{
    public function __construct(private PricingService $pricing) {}

    public function apply(User $user, int $id, string $code): Order
    {
        return DB::transaction(function () use ($user, $id, $code) {
            $query = $user->orders()->lockForUpdate();
            $order = $id === -1 ? $query->latest('id')->firstOrFail() : $query->findOrFail($id);
            $coupon = Coupon::where('code', $code)->where('couponable_id', $user->id)->where('couponable_type', User::class)->lockForUpdate()->firstOrFail();
            abort_if($order->payment_status || $order->status !== 0 || $order->reservation_expires_at?->isPast(), 409);
            if ($order->coupon_id === $coupon->id) {
                return $order;
            }
            abort_if($order->coupon_id || $order->transactions()->exists(), 409, 'تخفیف سفارش قابل تغییر نیست.');
            if (! $coupon->status || $coupon->quantity < 1 || ($coupon->expired_at && $coupon->expired_at->isPast()) || $coupon->percentage < 1 || $coupon->percentage > 100) {
                throw ValidationException::withMessages(['coupon_code' => 'کد تخفیف معتبر نیست.']);
            }
            $discount = min((int) $coupon->max_amount, intdiv((int) $order->total_amount * (int) $coupon->percentage, 100));
            $order->update($this->pricing->totals($order->total_amount, $order->delivery_amount, $discount) + ['coupon_id' => $coupon->id]);
            $coupon->update(['quantity' => $coupon->quantity - 1, 'status' => $coupon->quantity > 1 ? 1 : 0]);
            \App\Support\AuditLog::info('coupon.applied', ['order_id' => $order->id, 'coupon_id' => $coupon->id, 'discount_toman' => $discount]);

            return $order;
        }, 3);
    }
}
