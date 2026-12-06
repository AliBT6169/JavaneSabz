<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', fn (Blueprint $table) => $table->boolean('marketing_sms_consent')->default(false));
        Schema::create('sms_deliveries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sms_id')->constrained('s_m_s')->restrictOnDelete();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('recipient');
            $table->string('status')->default('queued')->index();
            $table->string('provider_reference')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sms_deliveries');
        Schema::table('users', fn (Blueprint $table) => $table->dropColumn('marketing_sms_consent'));
    }
};
