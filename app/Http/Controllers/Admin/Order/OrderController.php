<?php

namespace App\Http\Controllers\Admin\Order;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Orders\OrderStoreRequest;
use App\Http\Requests\Admin\Orders\OrderUpdateRequest;
use App\Http\Resources\Admin\Orders\OrderIndexResource;
use App\Http\Resources\Admin\ProductVariations\CreateOrderProductVariationsResource;
use App\Models\Order;
use App\Models\ProductVariation;
use App\Services\AdminOrderService;
use App\Services\OrderLifecycleService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/pages/Order/index', ['orderData' => OrderIndexResource::collection(Order::with('user', 'orderItems', 'address.city.province')->latest()->paginate(10))]);
    }

    public function create()
    {
        return Inertia::render('Admin/pages/Order/create', ['vatPercentage' => config('commerce.vat_percentage')]);
    }

    public function store(OrderStoreRequest $request, AdminOrderService $orders)
    {
        $orders->create($request->validated());

        return response()->json('سفارش ثبت شد.');
    }

    public function show(int $order)
    {
        return redirect()->route('admin.orders.edit', $order);
    }

    public function edit(int $id)
    {
        return Inertia::render('Admin/pages/Order/edit', ['order' => OrderIndexResource::make(Order::with('user', 'orderItems', 'address.city.province')->findOrFail($id)), 'vatPercentage' => config('commerce.vat_percentage')]);
    }

    public function update(OrderUpdateRequest $request, AdminOrderService $orders)
    {
        $orders->update($request->validated());

        return response()->json('سفارش به‌روز شد.');
    }

    public function destroy(Request $request, int $order, OrderLifecycleService $orders)
    {
        // Financial history is retained; deleting an order means cancellation.
        $orders->cancel($request->user(), $order);

        return response()->noContent();
    }

    public function disable(Request $request, int $id, OrderLifecycleService $orders)
    {
        $orders->cancel($request->user(), $id);

        return response()->json('سفارش لغو شد.');
    }

    public function getProducts(Request $request)
    {
        $validated = $request->validate(['*' => 'integer|distinct|exists:product_variations,id']);
        $ids = array_values($validated);

        return ['products' => CreateOrderProductVariationsResource::collection(ProductVariation::with('product')->whereNotIn('id', $ids)->latest()->limit(100)->get()), 'selectedProducts' => CreateOrderProductVariationsResource::collection(ProductVariation::with('product')->whereIn('id', $ids)->get())];
    }

    public function quote(Request $request, \App\Services\PricingService $pricing)
    {
        $data = $request->validate(['city' => 'required|integer|exists:cities,id', 'coupon_amount' => 'required|integer|min:0', 'items' => 'required|array|min:1|max:100', 'items.*.id' => 'required|integer|distinct|exists:product_variations,id', 'items.*.order_quantity' => 'required|integer|min:1|max:255']);
        $rows = collect($data['items'])->map(fn ($item) => ['variation' => ProductVariation::findOrFail($item['id']), 'quantity' => $item['order_quantity']]);

        return response()->json($pricing->calculate($rows, \App\Models\City::with('province')->findOrFail($data['city']), $data['coupon_amount']));
    }
}
