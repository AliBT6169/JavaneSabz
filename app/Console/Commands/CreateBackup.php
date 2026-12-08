<?php

namespace App\Console\Commands;

use App\Services\BackupService;
use Illuminate\Console\Command;

class CreateBackup extends Command
{
    protected $signature = 'ops:backup {--mysql-only : Back up the connected MySQL database without media}';

    protected $description = 'Create an encrypted DB and media snapshot or a standalone MySQL dump';

    public function handle(BackupService $backups): int
    {
        $this->info($this->option('mysql-only') ? $backups->createMysqlDump() : $backups->create());

        return self::SUCCESS;
    }
}
