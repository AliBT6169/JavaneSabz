<?php

namespace App\Console\Commands;

use App\Models\Transaction;
use App\Services\PaymentService;
use Illuminate\Console\Command;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

class ReconcileZibalPayments extends Command
{
    protected $signature = 'commerce:reconcile-zibal';

    protected $description = 'Recover Zibal payments whose callback did not finish';

    public function handle(PaymentService $payments): int
    {
        $deadline = hrtime(true) + 35_000_000_000;
        $retryBefore = now()->subMinutes(2);
        $eligible = Transaction::awaitingZibalConfirmation()
            ->where('created_at', '<=', now()->subMinute())
            ->where(fn ($query) => $query->whereNull('gateway_checked_at')->orWhere('gateway_checked_at', '<=', $retryBefore));
        $candidates = (clone $eligible)->orderBy('gateway_checked_at')->orderBy('id')->limit(50)->get();
        $failed = 0;
        foreach ($candidates as $attempt) {
            if (hrtime(true) >= $deadline) {
                break;
            }
            // Claim a retry window before I/O, including when another scheduler is running.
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
            $this->warn("Zibal reconciliation will retry {$failed} payment(s).");
        }

        return $failed ? self::FAILURE : self::SUCCESS;
    }
}
