<?php

namespace Tests\Feature;

use App\Support\AuditLog;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class AuditCommitTest extends TestCase
{
    use DatabaseMigrations;

    public function test_success_event_is_not_logged_if_transaction_rolls_back(): void
    {
        Log::spy();
        try {
            DB::transaction(function () {
                AuditLog::info('test.success', ['order_id' => 1]);
                throw new \RuntimeException('rollback');
            });
        } catch (\RuntimeException) {
        }
        Log::shouldNotHaveReceived('log');
    }

    public function test_success_event_is_logged_after_outer_transaction_commits(): void
    {
        Log::spy();
        DB::transaction(function () {
            DB::transaction(fn () => AuditLog::info('test.success', ['order_id' => 1]));
            Log::shouldNotHaveReceived('log');
        });
        Log::shouldHaveReceived('log')->with('info', 'test.success', ['order_id' => 1])->once();
    }
}
