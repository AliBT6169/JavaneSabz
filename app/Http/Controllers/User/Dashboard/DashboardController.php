<?php

namespace App\Http\Controllers\User\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Resources\Dashboard\DashboardResource;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $User = Auth::user()->load(['gallery', 'address.city.province', 'buy_carts.product_variation.product', 'orders' => fn ($q) => $q->with('orderItems.product_variation.product')->limit(50), 'transactions' => fn ($q) => $q->with('order.orderItems.product_variation.product')->limit(50), 'wish_lists' => fn ($q) => $q->with('productVariation.product')->limit(100), 'comments' => fn ($q) => $q->with('product_variation.gallery', 'product_variation.product')->limit(50)]);
        $userData = DashboardResource::make($User);

        return Inertia::render('Profile/Index', ['User' => $userData]);
    }
}
