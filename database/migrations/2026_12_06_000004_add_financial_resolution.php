<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->timestamp('refund_completed_at')->nullable();
            $table->string('refund_reference')->nullable();
        });
        Schema::table('transactions', function (Blueprint $table) {
            $table->timestamp('resolved_at')->nullable();
            $table->unsignedBigInteger('resolved_by')->nullable();
            $table->string('resolution')->nullable();
            $table->string('resolution_reference')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('transactions', fn (Blueprint $table) => $table->dropColumn(['resolved_at', 'resolved_by', 'resolution', 'resolution_reference']));
        Schema::table('orders', fn (Blueprint $table) => $table->dropColumn(['refund_completed_at', 'refund_reference']));
    }
};
