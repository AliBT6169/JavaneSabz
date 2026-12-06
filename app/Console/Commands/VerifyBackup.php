<?php

namespace App\Console\Commands;

use App\Services\BackupService;
use Illuminate\Console\Command;

class VerifyBackup extends Command
{
    protected $signature = 'ops:verify-backup {path}';

    protected $description = 'Verify encryption and all snapshot checksums without restoring or modifying the database';

    public function handle(BackupService $backups): int
    {
        $result = $backups->verify($this->argument('path'));
        $this->info('Verified files: '.count($result['files']));

        return self::SUCCESS;
    }
}
