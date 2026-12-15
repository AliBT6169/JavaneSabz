<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Create account-owned chat turns with an idempotency key and encrypted text columns. */
    public function up(): void
    {
        Schema::create('sales_chat_turns', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->uuid('request_key');
            $table->text('question');
            $table->text('answer')->nullable();
            $table->text('references')->nullable();
            $table->timestamps();
            $table->unique(['user_id', 'request_key']);
            $table->index(['user_id', 'id']);
        });
    }

    /** Drop the sales chat history table. */
    public function down(): void
    {
        Schema::dropIfExists('sales_chat_turns');
    }
};
