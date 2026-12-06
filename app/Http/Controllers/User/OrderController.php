<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\OrderCancellingRequest;
use App\Http\Requests\User\RestitutionOrderRequest;
use App\Services\OrderLifecycleService;

class OrderController extends Controller
{
    public function Cancellation(OrderCancellingRequest $request, OrderLifecycleService $orders)
    {
        $orders->cancel($request->user(), (int) $request->order_id, $request->input('card_number'));

        return response()->json(['status' => 200, 'message' => 'سفارش لغو شد؛ بازپرداخت سفارش پرداخت‌شده توسط پشتیبانی پیگیری می‌شود.']);
    }

    public function Restitution(RestitutionOrderRequest $request, OrderLifecycleService $orders)
    {
        $orders->requestReturn($request->user(), (int) $request->order_id, $request->description);

        return response()->json(['status' => 200, 'message' => 'درخواست مرجوعی ثبت شد.']);
    }
}
