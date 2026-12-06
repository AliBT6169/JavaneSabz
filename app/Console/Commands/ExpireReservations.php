<?php

namespace App\Console\Commands;

use App\Services\OrderLifecycleService;
use Illuminate\Console\Command;

class ExpireReservations extends Command
{
    protected $signature = 'commerce:expire-reservations';

    protected $description = 'Release expired unpaid inventory reservations exactly once';

    public function handle(OrderLifecycleService $orders): int
    {
        $this->info('Expired reservations: '.$orders->expire());

        return self::SUCCESS;
    }
}
