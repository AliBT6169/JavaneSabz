<?php

namespace App\Services;

use App\Jobs\SendSmsDelivery;
use App\Models\SMS;
use App\Models\SmsDelivery;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class SMSService
{
    public function store(array $mobiles, string $message): bool
    {
        return DB::transaction(function () use ($mobiles, $message) {
            $sms = SMS::create(['message' => $message.PHP_EOL.'لغو=11']);
            User::whereIn('cellphone', $mobiles)->where('marketing_sms_consent', true)->where('baned', false)->select('id', 'cellphone')->chunkById(100, function ($users) use ($sms) {
                foreach ($users as $user) {
                    $delivery = SmsDelivery::create(['sms_id' => $sms->id, 'user_id' => $user->id, 'recipient' => $user->cellphone]);
                    SendSmsDelivery::dispatch($delivery->id);
                }
            });
            \App\Support\AuditLog::info('sms.campaign_queued', ['sms_id' => $sms->id, 'actor_id' => auth()->id()]);

            return true;
        });
    }

    public function index()
    {
        return SMS::latest()->limit(100)->get();
    }
}
