<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Transaction;
use App\Services\FinancialResolutionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FinanceController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/pages/Finance', [
            'refunds' => Order::whereNotNull('refund_requested_at')->whereNull('refund_completed_at')->latest()->paginate(20, ['id', 'code', 'refund_amount', 'refund_requested_at'], 'refund_page'),
            'attempts' => Transaction::whereNull('resolved_at')->where(fn ($q) => $q->where('status', 3)->orWhere(fn ($q) => $q->where('status', 1)->whereNull('track_id')))->latest()->paginate(20, ['id', 'order_id', 'status', 'amount_rial', 'created_at'], 'attempt_page'),
            'pendingZibal' => Transaction::awaitingZibalConfirmation()->where('created_at', '<=', now()->subMinutes(5))
                ->oldest()->orderBy('id')->paginate(20, ['id', 'order_id', 'track_id', 'created_at'], 'zibal_page'),
        ]);
    }

    public function completeRefund(Request $request, int $id, FinancialResolutionService $finance)
    {
        $data = $request->validate(['reference' => 'required|string|min:3|max:100|regex:/^[a-zA-Z0-9_-]+$/', 'confirmed' => 'required|accepted']);
        $finance->completeRefund($request->user(), $id, $data['reference']);

        return response()->noContent();
    }

    public function resolveAttempt(Request $request, int $id, FinancialResolutionService $finance)
    {
        $data = $request->validate(['reference' => 'required|string|min:3|max:100|regex:/^[a-zA-Z0-9_-]+$/', 'resolution' => 'required|in:refunded,not_charged', 'confirmed' => 'required|accepted']);
        $finance->resolveAttempt($request->user(), $id, $data['resolution'], $data['reference']);

        return response()->noContent();
    }
}
