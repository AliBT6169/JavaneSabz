<?php

namespace App\Http\Resources\Dashboard;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AccountOrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $paid = (bool) $this->payment_status;
        $expired = $this->reservation_expires_at?->isPast() ?? false;
        $review = $this->transactions->firstWhere('status', 3);
        $pending = $this->transactions->firstWhere('status', 1);
        $refund = $this->refund_requested_at !== null;

        return [
            ...DashboardResource::getOrder([$this->resource])[0],
            'code' => $this->code,
            'fulfillment' => match (true) {
                $this->status === 4 => 'cancelled',
                $this->status === 3 => 'returned',
                $this->status === 2 && $this->delivered_at !== null => 'delivered',
                $this->status === 2 => 'shipped',
                $this->status === 1 => 'preparing',
                $paid => 'confirmed_payment',
                default => 'awaiting_payment',
            },
            'payment' => match (true) {
                $this->refund_completed_at !== null, $review?->resolution === 'refunded' => 'refunded',
                $refund => 'refund_pending',
                $paid => 'paid',
                $review !== null, $pending && ! $pending->track_id => 'review',
                $this->status === 4 => 'unpaid',
                $expired => 'expired',
                $pending !== null => 'pending',
                $this->transactions->first()?->status === 0 => 'failed',
                default => 'unpaid',
            },
            'can_pay' => $this->status === 0 && ! $paid && ! $expired && ! $review && (! $pending || $pending->track_id),
            'can_cancel' => $this->status === 0,
            'can_return' => $this->status === 2 && $paid && ! $this->return_requested_at
                && $this->delivered_at && now()->lessThanOrEqualTo($this->delivered_at->copy()->addHours(config('commerce.return_hours'))),
            'return_requested_at' => $this->return_requested_at,
            'delivered_at' => $this->delivered_at,
            'refund_amount' => $refund ? $this->refund_amount : null,
            'refund_reference' => $this->refund_completed_at ? $this->refund_reference : null,
        ];
    }
}
