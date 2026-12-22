<?php

namespace App\Console\Commands;

use App\Models\Transaction;
use App\Services\Gateways\TorobPayGateway;
use App\Services\TorobPayService;
use Illuminate\Console\Command;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

class ReconcileTorobPayPayments extends Command
{
    protected $signature = 'commerce:reconcile-torobpay';

    protected $description = 'Recover unfinished TorobPay payments';

    public function handle(TorobPayService $payments, TorobPayGateway $gateway): int
    {
        $pending = Transaction::where('gateway_name', 'torobpay')->where('status', 1)
            ->whereNull('verified_at')->whereNull('resolved_at');
        // A session without a saved redirect URL was never offered to the customer.
        (clone $pending)->whereNull('track_id')->where('created_at', '<=', now()->subMinutes(2))
            ->update(['status' => 0]);

        if (! $gateway->configured()) {
            return self::SUCCESS;
        }

        $deadline = hrtime(true) + 35_000_000_000;
        $retryBefore = now()->subMinutes(2);
        $eligible = $pending->whereNotNull('track_id')->where('created_at', '<=', now()->subMinute())
            ->where(fn ($query) => $query->whereNull('gateway_checked_at')->orWhere('gateway_checked_at', '<=', $retryBefore));
        $failed = 0;
        foreach ((clone $eligible)->orderBy('gateway_checked_at')->orderBy('id')->limit(50)->get() as $attempt) {
            if (hrtime(true) >= $deadline) {
                break;
            }
            if (! (clone $eligible)->whereKey($attempt->id)->toBase()->update(['gateway_checked_at' => now()])) {
                continue;
            }
            try {
                $payments->reconcile($attempt);
            } catch (HttpExceptionInterface $exception) {
                if ($exception->getStatusCode() !== 503) {
                    throw $exception;
                }
                $failed++;
            }
        }

        if ($failed) {
            $this->warn("TorobPay reconciliation will retry {$failed} payment(s).");
        }

        return $failed ? self::FAILURE : self::SUCCESS;
    }
}
