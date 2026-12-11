<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->timestamp('gateway_checked_at')->nullable();
            $table->index(['gateway_name', 'status', 'gateway_checked_at'], 'transactions_gateway_reconciliation_index');
        });

        // The previous integration marked all 202 responses as failed, including unpaid sessions.
        DB::table('transactions')->where('gateway_name', 'zibal')->where('status', 0)
            ->whereNotNull('track_id')->whereNull('verified_at')->whereNull('resolved_at')
            ->update(['status' => 1]);
    }

    public function down(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->dropIndex('transactions_gateway_reconciliation_index');
            $table->dropColumn('gateway_checked_at');
        });
    }
};
