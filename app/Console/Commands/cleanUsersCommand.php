<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class cleanUsersCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:clean-users-command';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->error('Bulk user deletion is disabled. Use the reviewed account deletion workflow to preserve commercial history.');

        return self::FAILURE;
    }
}
