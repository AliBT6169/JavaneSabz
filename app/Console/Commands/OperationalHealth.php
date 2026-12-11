<?php

namespace App\Console\Commands;

use App\Models\Order;
use App\Models\SmsDelivery;
use App\Models\Transaction;
use Illuminate\Console\Command;

class OperationalHealth extends Command
{
    protected $signature = 'ops:health';

    protected $description = 'Report actionable commerce/queue counts without customer data; nonzero exit requires attention';

    public function handle(): int
    {
        $checks = [
            'payment_review' => Transaction::where('status', 3)->whereNull('resolved_at')->count(),
            'ambiguous_payment_creation' => Transaction::where('status', 1)->whereNull('track_id')->where('created_at', '<', now()->subMinutes(5))->count(),
            'stale_zibal_payments' => Transaction::awaitingZibalConfirmation()->where('created_at', '<=', now()->subMinutes(5))->count(),
            'overdue_reservations' => Order::where('payment_status', 0)->where('inventory_reserved', true)->where('reservation_expires_at', '<', now()->subMinutes(2))->count(),
            'sms_needs_review' => SmsDelivery::where('status', 'needs_review')->count(),
            'stale_sms_queue' => SmsDelivery::whereIn('status', ['queued', 'sending'])->where('updated_at', '<', now()->subMinutes(10))->count(),
        ];
        $this->table(['Check', 'Count'], collect($checks)->map(fn ($count, $name) => [$name, $count])->values()->all());

        return array_sum($checks) ? self::FAILURE : self::SUCCESS;
    }
}
