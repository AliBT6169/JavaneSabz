<?php

namespace App\Http\Controllers\User\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Resources\Dashboard\DashboardResource;
use App\Services\CartService;
use App\Services\CheckoutService;
use Illuminate\Http\Request;

class BuyCartController extends Controller
{
    public function __construct(private CartService $cart, private CheckoutService $checkout) {}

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
        $this->checkout->checkout($request->user());

        return DashboardResource::getOrder($request->user()->orders()->with('orderItems.product_variation.product')->get());
    }
}
