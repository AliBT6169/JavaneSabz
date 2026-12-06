<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class OtpSecurityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['services.sms.username' => 'fake-user', 'services.sms.password' => 'fake-secret', 'services.sms.from' => '300000', 'services.sms.body_id' => '123']);
        Http::fake(fn () => Http::response(config('testing.sms_response', ['RetStatus' => 1, 'Value' => '10000001'])));
    }

    private function sentCode(): string
    {
        return explode(';', Http::recorded()->last()[0]['text'])[0];
    }

    public function test_valid_otp_logs_in_rotates_session_and_cannot_be_reused(): void
    {
        $user = User::factory()->create();
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertOk();
        $code = $this->sentCode();
        $this->assertMatchesRegularExpression('/^\d{5}$/', $code);
        $before = session()->getId();
        $this->post(route('sendVerificationCode'), ['mobile' => $user->cellphone, 'code' => $code])->assertRedirect(route('dashboard'));
        $this->assertAuthenticatedAs($user);
        $this->assertNotSame($before, session()->getId());
        $this->post(route('logout'));
        $this->postJson(route('sendVerificationCode'), ['mobile' => $user->cellphone, 'code' => $code])->assertUnprocessable();
        $this->assertGuest();
    }

    public function test_otp_is_stored_hashed_and_expires(): void
    {
        $user = User::factory()->create();
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertOk();
        $code = $this->sentCode();
        $key = 'otp:login:'.hash_hmac('sha256', $user->cellphone, config('app.key'));
        $this->assertNotSame($code, Cache::get($key));
        $this->assertTrue(Hash::check($code, Cache::get($key)));
        $this->travel(3)->minutes();
        $this->postJson(route('sendVerificationCode'), ['mobile' => $user->cellphone, 'code' => $code])->assertUnprocessable();
    }

    public function test_wrong_codes_lock_verification_and_resending_has_cooldown(): void
    {
        $user = User::factory()->create();
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertOk();
        $code = $this->sentCode();
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertUnprocessable();
        for ($i = 0; $i < 5; $i++) {
            $this->postJson(route('sendVerificationCode'), ['mobile' => $user->cellphone, 'code' => $code === '11111' ? '22222' : '11111'])->assertUnprocessable();
        }
        $this->postJson(route('sendVerificationCode'), ['mobile' => $user->cellphone, 'code' => $code])->assertUnprocessable();
        $this->assertGuest();
    }

    public function test_failed_sms_does_not_create_usable_otp_or_consume_cooldown(): void
    {
        $user = User::factory()->create();
        config(['testing.sms_response' => ['RetStatus' => 0, 'Value' => '-1']]);
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertStatus(503);
        config(['testing.sms_response' => ['RetStatus' => 1, 'Value' => '10000001']]);
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertOk();
    }

    public function test_banned_accounts_are_rejected_for_password_and_otp(): void
    {
        $user = User::factory()->create(['baned' => true]);
        $this->postJson(route('sendLoginSMSCode'), ['mobile' => $user->cellphone])->assertUnprocessable();
        $this->postJson('/login', ['email' => $user->email, 'password' => 'password'])->assertUnprocessable();
        $this->actingAs($user)->get('/dashboard')->assertForbidden();
        $this->assertGuest();
        Http::assertNothingSent();
    }

    public function test_admin_password_requires_actual_one_time_code_and_current_password(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin)->post(route('admin.passwordChange.sendVerification'))->assertNoContent();
        preg_match('/\d{8}/', Http::recorded()->last()[0]['text'], $matches);
        $code = $matches[0];
        $payload = ['oldPassword' => 'password', 'password' => 'new-password', 'password_confirmation' => 'new-password', 'code' => $code === '11111111' ? '22222222' : '11111111'];
        $this->postJson(route('admin.passwordChange.verifyAndChange'), $payload)->assertUnprocessable();
        $this->assertTrue(Hash::check('password', $admin->fresh()->password));
        $payload['code'] = $code;
        $this->postJson(route('admin.passwordChange.verifyAndChange'), $payload)->assertNoContent();
        $this->assertTrue(Hash::check('new-password', $admin->fresh()->password));
        $payload['oldPassword'] = 'new-password';
        $this->postJson(route('admin.passwordChange.verifyAndChange'), $payload)->assertUnprocessable();
    }

    public function test_admin_login_rejects_regular_user(): void
    {
        $user = User::factory()->create();
        $this->postJson(route('adminLoginStore'), ['userName' => $user->name, 'password' => 'password'])->assertUnprocessable();
        $this->assertGuest();
    }
}
