<?php

namespace App\Http\Controllers;

use App\Services\PaymentService;
use App\Services\TorobPayService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PaymentController extends Controller
{
    public function torobPayCallback(Request $request, int $attempt, string $proof, TorobPayService $payments)
    {
        $data = $request->validate([
            'transactionId' => 'required|string|max:255',
            'state' => 'required|in:OK,FAILED',
            'amount' => 'required|integer|min:1',
        ]);
        $tx = $payments->callback($attempt, $proof, $data);

        return Inertia::render('PaymentResult', ['status' => $tx->status, 'reference' => $tx->id]);
    }

    public function ZibalCallBack(Request $request, PaymentService $payments)
    {
        $data = $request->validate(['trackId' => ['required', 'regex:/^\d{1,30}$/'], 'attempt' => 'sometimes|integer|min:1', 'proof' => 'sometimes|string|size:64']);
        $tx = $payments->verify((string) $data['trackId'], isset($data['attempt']) ? (int) $data['attempt'] : null, $data['proof'] ?? null);

        // Public callback must not expose customer, order items, address or financial details.
        return Inertia::render('PaymentResult', ['status' => $tx->status, 'reference' => $tx->id]);
    }
}
