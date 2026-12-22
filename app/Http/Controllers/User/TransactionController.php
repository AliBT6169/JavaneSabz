<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Resources\Dashboard\DashboardResource;
use App\Http\Resources\Dashboard\ShippingAddressResource;
use App\Services\PaymentService;
use App\Services\TorobPayService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function paymentPage(Request $request, int $order_id, TorobPayService $torobPay)
    {
        $order = $request->user()->orders()->with(['address.city.province', 'orderItems.product_variation.product'])->findOrFail($order_id);
        $unavailable = match (true) {
            (bool) $order->payment_status => 'این سفارش قبلاً پرداخت شده است.',
            $order->status !== 0 => 'این سفارش قابل پرداخت نیست.',
            $order->transactions()->where('status', 3)->exists() => 'پرداخت این سفارش در حال بررسی است.',
            $order->reservation_expires_at?->isPast() => 'مهلت رزرو این سفارش به پایان رسیده است.',
            default => null,
        };

        $pendingGateway = $order->transactions()->where('status', 1)->value('gateway_name');

        return Inertia::render('ContinueToPayment', [
            'order' => DashboardResource::getOrder([$order])[0],
            'orderCode' => $order->code,
            'shippingAddress' => $order->address?->city ? ShippingAddressResource::make($order->address)->resolve($request) : null,
            'unavailable' => $unavailable,
            'allowCoupon' => $unavailable === null && $order->coupon_id === null && ! $order->transactions()->exists(),
            'pendingGateway' => $pendingGateway,
            'torobPayAvailable' => fn () => $unavailable === null && $pendingGateway === null && $torobPay->available($order),
        ]);
    }

    public function ZibalPayPage(Request $request, int $order_id, PaymentService $payments)
    {
        $tx = $payments->initiate($request->user(), $order_id);

        return response()->json(['url' => rtrim(config('services.zibal.base_url'), '/').'/start/'.$tx->track_id]);
    }

    public function torobPayPage(Request $request, int $order_id, TorobPayService $payments)
    {
        return response()->json(['url' => $payments->initiate($request->user(), $order_id)]);
    }
}
