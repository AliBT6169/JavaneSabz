<?php

namespace App\Http\Controllers\User\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Resources\Dashboard\AccountOrderResource;
use App\Http\Resources\Dashboard\DashboardResource;
use App\Http\Resources\Dashboard\ShippingAddressResource;
use App\Models\Province;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $section = $request->query('section');
        if (! in_array($section, ['orders', 'payments', 'favorites', 'settings'], true)) {
            $section = 'overview';
        }
        $filter = $request->query('filter');
        $reference = $request->query('reference');

        return Inertia::render('Profile/Index', [
            'section' => $section,
            'User' => fn () => $this->account($request),
            'orders' => $section === 'orders' ? fn () => $this->orders($request) : null,
            'payments' => $section === 'payments' ? fn () => $this->payments($request) : null,
            'provinces' => $section === 'settings' ? fn () => Province::orderBy('name')->get(['id', 'name']) : [],
            'recentOrders' => $section === 'overview'
                ? fn () => AccountOrderResource::collection($this->orderQuery($request)->limit(3)->get())->resolve($request)
                : [],
            'filter' => is_string($filter) ? $filter : '',
            'reference' => is_string($reference) && ctype_digit($reference) ? $reference : '',
        ]);
    }

    public function order(Request $request, int $order_id)
    {
        $order = $request->user()->orders()->with([
            'orderItems.product_variation.product',
            'address.city.province',
            'transactions' => fn ($query) => $query->latest('id'),
        ])->findOrFail($order_id);

        return Inertia::render('Profile/Index', [
            'section' => 'order',
            'User' => fn () => $this->account($request),
            'selectedOrder' => AccountOrderResource::make($order)->resolve($request),
            'orderPayments' => DashboardResource::getTransactions($order->transactions->where('user_id', $request->user()->id)),
            'shippingAddress' => $order->address?->city?->province
                ? ShippingAddressResource::make($order->address)->resolve($request)
                : null,
        ]);
    }

    private function account(Request $request): DashboardResource
    {
        return DashboardResource::make($request->user()->load([
            'gallery',
            'address.city.province',
            'buy_carts.product_variation.product',
            'orders' => fn ($query) => $query->with('orderItems.product_variation.product')->limit(50),
            'transactions' => fn ($query) => $query->with('order.orderItems.product_variation.product')->limit(50),
            'wish_lists' => fn ($query) => $query->with('productVariation.product')->limit(100),
            'comments' => fn ($query) => $query->with('product_variation.gallery', 'product_variation.product')->limit(50),
        ]));
    }

    private function orderQuery(Request $request)
    {
        return $request->user()->orders()->with([
            'orderItems.product_variation.product',
            'transactions' => fn ($query) => $query->latest('id'),
        ])->latest('id');
    }

    private function orders(Request $request)
    {
        $orders = $this->orderQuery($request);

        match ($request->query('filter')) {
            'unpaid' => $orders->where('status', 0)->where('payment_status', 0),
            'active' => $orders->where('payment_status', 1)->where('status', '<=', 2)->whereNull('delivered_at'),
            'closed' => $orders->where(fn ($query) => $query->where('status', '>=', 3)->orWhereNotNull('delivered_at')),
            default => null,
        };

        return $orders->paginate(10)->withQueryString()
            ->through(fn ($order) => AccountOrderResource::make($order)->resolve($request));
    }

    private function payments(Request $request)
    {
        $payments = $request->user()->transactions()->with('order.orderItems.product_variation.product')->latest('id');
        $reference = $request->query('reference');
        if (is_string($reference) && ctype_digit($reference)) {
            $payments->whereKey((int) $reference);
        }

        match ($request->query('filter')) {
            'paid' => $payments->where('status', 2),
            'pending' => $payments->whereIn('status', [1, 3])->whereNull('resolved_at'),
            'failed' => $payments->where('status', 0),
            default => null,
        };

        return $payments->paginate(12)->withQueryString()
            ->through(fn ($payment) => DashboardResource::getTransactions([$payment])[0]);
    }
}
