<?php

namespace App\Http\Controllers;

use App\Http\Resources\Dashboard\DashboardResource;
use App\Services\CouponService;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function CouponChecker(Request $request, CouponService $coupons)
    {
        $data = $request->validate(['id' => 'required|integer', 'coupon_code' => 'required|string|min:5|max:15']);
        $coupons->apply($request->user(), $data['id'], $data['coupon_code']);

        return DashboardResource::getOrder($request->user()->orders()->with('orderItems.product_variation.product')->get());
    }
}
