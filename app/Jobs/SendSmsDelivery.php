<?php

namespace App\Jobs;

use App\Models\SmsDelivery;
use App\Services\Gateways\SmsGateway;
use Illuminate\Contracts\Queue\ShouldBeEncrypted;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class SendSmsDelivery implements ShouldBeEncrypted, ShouldQueue
{
    use Queueable;

    // Unknown delivery after timeout must not be blindly retried and duplicated.
    public int $tries = 1;

    public int $timeout = 30;

    public function __construct(public int $deliveryId)
    {
        $this->afterCommit();
    }

    public function handle(SmsGateway $gateway): void
    {
        $delivery = DB::transaction(function () {
            $row = SmsDelivery::lockForUpdate()->findOrFail($this->deliveryId);
            if ($row->status !== 'queued') {
                return null;
            }
            $user = \App\Models\User::find($row->user_id);
            if (! $user || $user->baned || ! $user->marketing_sms_consent || $user->cellphone !== $row->recipient) {
                $row->update(['status' => 'skipped']);

                return null;
            }
            $row->update(['status' => 'sending']);

            return $row;
        });
        if (! $delivery) {
            return;
        }
        $reference = $gateway->send($delivery->recipient, $delivery->sms->message);
        $delivery->update(['status' => 'accepted', 'provider_reference' => $reference]);
        Log::info('sms.accepted', ['delivery_id' => $delivery->id, 'sms_id' => $delivery->sms_id]);
    }

    public function failed(?\Throwable $exception): void
    {
        SmsDelivery::whereKey($this->deliveryId)->whereIn('status', ['queued', 'sending'])->update(['status' => 'needs_review']);
        Log::error('sms.delivery_needs_review', ['delivery_id' => $this->deliveryId, 'exception_type' => $exception ? $exception::class : null]);
    }
}
