<?php

namespace App\Console\Commands;

use App\Services\BackupService;
use Illuminate\Console\Command;

class CreateBackup extends Command
{
    protected $signature = 'ops:backup';

    protected $description = 'Create an encrypted DB and public media snapshot in private storage';

    public function handle(BackupService $backups): int
    {
        $this->info($backups->create());

        return self::SUCCESS;
    }
}
