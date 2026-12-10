<?php

namespace App\Http\Controllers\User\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Resources\Dashboard\DashboardResource;
use App\Http\Resources\Dashboard\ShippingAddressResource;
use App\Models\Province;
use App\Models\User;
use App\Services\CartService;
use App\Services\CheckoutService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class BuyCartController extends Controller
{
    public function __construct(private CartService $cart, private CheckoutService $checkout) {}

    public function show(Request $request)
    {
        $user = $request->user();
        $address = $user->address()->with('city.province')->first();

        return Inertia::render('Checkout/Cart', [
            'items' => DashboardResource::getBuyCartItems($user->buy_carts()->with('product_variation.product')->get()),
            'shippingAddress' => $address?->city ? ShippingAddressResource::make($address)->resolve($request) : null,
            'provinces' => Province::orderBy('name')->get(['id', 'name']),
            'pendingOrderId' => $user->orders()->where('status', 0)->where('payment_status', 0)
                ->where(fn ($query) => $query->whereNull('reservation_expires_at')->orWhere('reservation_expires_at', '>', now()))
                ->whereDoesntHave('transactions', fn ($query) => $query->where('status', 3))
                ->latest('id')->value('id'),
        ]);
    }

    public function updateAddress(Request $request)
    {
        $data = $request->validate([
            'city_id' => ['required', 'integer', 'exists:cities,id'],
            'address' => ['required', 'string', 'max:500'],
            'postcode' => ['required', 'digits:10'],
        ]);

        $address = DB::transaction(function () use ($request, $data) {
            $user = User::lockForUpdate()->findOrFail($request->user()->id);

            return $user->address()->updateOrCreate([], $data);
        }, 3);

        return ShippingAddressResource::make($address->load('city.province'));
    }

    public function CartItemIncrement(Request $request, int $id)
    {
        return response()->json($this->cart->change($request->user(), $id, 1));
    }

    public function CartItemDecrement(Request $request, int $id)
    {
        return response()->json($this->cart->change($request->user(), $id, -1));
    }

    public function addToBuyCart(Request $request, int $product_id)
    {
        [$item, $method] = $this->cart->add($request->user(), $product_id);

        return response()->json(['method' => $method, 'data' => $method === 'increment' ? $item->id : DashboardResource::getBuyCartItems([$item])]);
    }

    public function deleteItemFromCart(Request $request, int $product_id)
    {
        $this->cart->delete($request->user(), $product_id);

        return response()->json('محصول حذف شد.');
    }

    public function completeCart(Request $request)
    {
        $order = $this->checkout->checkout($request->user());

        return response()->json(DashboardResource::getOrder($request->user()->orders()->with('orderItems.product_variation.product')->get()))
            ->header('X-Checkout-Order-Id', (string) $order->id);
    }
}
