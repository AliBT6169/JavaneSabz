<?php

namespace App\Console\Commands;

use App\Services\BackupService;
use Illuminate\Console\Command;

class ExtractBackup extends Command
{
    protected $signature = 'ops:extract-backup {path} {destination}';

    protected $description = 'Verify and extract a backup into a NEW directory; never imports or overwrites a database';

    public function handle(BackupService $backups): int
    {
        $backups->extract($this->argument('path'), $this->argument('destination'));
        $this->info('Extracted. Restore the DB only into an isolated verification environment first.');

        return self::SUCCESS;
    }
}
