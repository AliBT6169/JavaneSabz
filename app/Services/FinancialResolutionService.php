<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Transaction;
use App\Models\User;
use App\Support\AuditLog;
use Illuminate\Support\Facades\DB;

final class FinancialResolutionService
{
    public function completeRefund(User $actor, int $id, string $reference): void
    {
        abort_unless($actor->is_admin && ! $actor->baned, 403);
        DB::transaction(function () use ($actor, $id, $reference) {
            $order = Order::lockForUpdate()->findOrFail($id);
            abort_unless($order->refund_requested_at && in_array($order->status, [3, 4], true), 409);
            if ($order->refund_completed_at) {
                abort_unless($order->refund_reference === $reference, 409);

                return;
            }
            $order->update(['refund_completed_at' => now(), 'refund_reference' => $reference, 'refund_card' => null]);
            AuditLog::notice('refund.completed', ['order_id' => $order->id, 'actor_id' => $actor->id, 'amount_toman' => $order->refund_amount]);
        });
    }

    public function resolveAttempt(User $actor, int $id, string $resolution, string $reference): void
    {
        abort_unless($actor->is_admin && ! $actor->baned, 403);
        DB::transaction(function () use ($actor, $id, $resolution, $reference) {
            $attempt = Transaction::findOrFail($id);
            Order::lockForUpdate()->findOrFail($attempt->order_id);
            $tx = Transaction::lockForUpdate()->findOrFail($id);
            if ($tx->resolved_at) {
                abort_unless($tx->resolution === $resolution && $tx->resolution_reference === $reference, 409);

                return;
            }
            abort_unless(($tx->status === 3 && $resolution === 'refunded') || ($tx->status === 1 && ! $tx->track_id && $resolution === 'not_charged'), 409, 'ابتدا نتیجه واقعی درگاه را بررسی کنید.');
            // This records a human reconciliation; it never invents successful fulfilment.
            $tx->update(['resolved_at' => now(), 'resolved_by' => $actor->id, 'resolution' => $resolution, 'resolution_reference' => $reference, 'status' => $resolution === 'not_charged' ? 0 : $tx->status]);
            AuditLog::notice('payment.reconciled', ['order_id' => $tx->order_id, 'transaction_id' => $tx->id, 'actor_id' => $actor->id, 'resolution' => $resolution]);
        });
    }
}
