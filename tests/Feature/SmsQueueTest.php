<?php

namespace Tests\Feature;

use App\Jobs\SendSmsDelivery;
use App\Models\SmsDelivery;
use App\Models\User;
use App\Services\Gateways\SmsGateway;
use App\Services\SMSService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class SmsQueueTest extends TestCase
{
    use RefreshDatabase;

    public function test_campaign_respects_consent_and_ban_and_encrypts_recipient(): void
    {
        Bus::fake();
        $yes = User::factory()->create(['marketing_sms_consent' => true]);
        $no = User::factory()->create();
        $banned = User::factory()->create(['marketing_sms_consent' => true, 'baned' => true]);
        app(SMSService::class)->store([$yes->cellphone, $no->cellphone, $banned->cellphone], 'Test message');
        $this->assertDatabaseCount('sms_deliveries', 1);
        $delivery = SmsDelivery::firstOrFail();
        $this->assertNotSame($yes->cellphone, $delivery->getRawOriginal('recipient'));
        Bus::assertDispatched(SendSmsDelivery::class, fn ($job) => $job->deliveryId === $delivery->id);
        Http::assertNothingSent();
    }

    public function test_delivery_records_acceptance_and_duplicate_job_does_not_send_twice(): void
    {
        Bus::fake();
        $user = User::factory()->create(['marketing_sms_consent' => true]);
        app(SMSService::class)->store([$user->cellphone], 'Test message');
        config(['services.sms.username' => 'fake', 'services.sms.password' => 'fake', 'services.sms.from' => '300000']);
        Http::fake(['*' => Http::response(['RetStatus' => 1, 'Value' => '123456789'])]);
        $delivery = SmsDelivery::firstOrFail();
        $job = new SendSmsDelivery($delivery->id);
        $job->handle(app(SmsGateway::class));
        $job->handle(app(SmsGateway::class));
        Http::assertSentCount(1);
        $this->assertSame('accepted', $delivery->fresh()->status);
        $this->assertSame('123456789', $delivery->fresh()->provider_reference);
    }

    public function test_failed_or_ambiguous_delivery_is_recorded_for_manual_review(): void
    {
        Bus::fake();
        $user = User::factory()->create(['marketing_sms_consent' => true]);
        app(SMSService::class)->store([$user->cellphone], 'Test message');
        $delivery = SmsDelivery::firstOrFail();
        $job = new SendSmsDelivery($delivery->id);
        $job->failed(new \RuntimeException('Do not log this body'));
        $this->assertSame('needs_review', $delivery->fresh()->status);
    }

    public function test_withdrawn_consent_is_checked_again_before_delivery(): void
    {
        Bus::fake();
        $user = User::factory()->create(['marketing_sms_consent' => true]);
        app(SMSService::class)->store([$user->cellphone], 'Test message');
        $user->update(['marketing_sms_consent' => false]);
        $delivery = SmsDelivery::firstOrFail();
        (new SendSmsDelivery($delivery->id))->handle(app(SmsGateway::class));
        $this->assertSame('skipped', $delivery->fresh()->status);
        Http::assertNothingSent();
    }
}
