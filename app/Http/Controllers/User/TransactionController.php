<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Services\PaymentService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function paymentPage(Request $request, int $order_id)
    {
        $order = $request->user()->orders()->findOrFail($order_id);
        abort_if($order->payment_status || $order->status !== 0, 409, 'سفارش قابل پرداخت نیست.');

        return Inertia::render('ContinueToPayment', ['payment_amount' => (int) $order->paying_amount, 'order_id' => $order->id]);
    }

    public function ZibalPayPage(Request $request, int $order_id, PaymentService $payments)
    {
        $tx = $payments->initiate($request->user(), $order_id);

        return response()->json(['url' => rtrim(config('services.zibal.base_url'), '/').'/start/'.$tx->track_id]);
    }
}
