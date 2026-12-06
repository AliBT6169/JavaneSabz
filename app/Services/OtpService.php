<?php

namespace App\Services;

use App\Services\Gateways\SmsGateway;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

final class OtpService
{
    public function __construct(private SmsGateway $sms) {}

    private function key(string $purpose, string $mobile): string
    {
        return 'otp:'.$purpose.':'.hash_hmac('sha256', $mobile, config('app.key'));
    }

    public function issue(string $purpose, string $mobile): void
    {
        $key = $this->key($purpose, $mobile);
        Cache::lock($key.':lock', 20)->block(3, function () use ($key, $mobile, $purpose) {
            if (RateLimiter::tooManyAttempts($key.':send', 1) || RateLimiter::tooManyAttempts($key.':verify', 5)) {
                throw ValidationException::withMessages(['mobile' => 'تلاش بیش از حد مجاز؛ بعداً تلاش کنید.']);
            }
            $code = (string) ($purpose === 'admin-password' ? random_int(10000000, 99999999) : random_int(10000, 99999));
            // Store only after successful delivery acceptance. Failed sends can be retried.
            $this->sms->send($mobile, $purpose === 'admin-password' ? 'کد تغییر رمز عبور: '.$code : $code.';'.$code, $purpose !== 'admin-password');
            Cache::put($key, Hash::make($code), now()->addMinutes(2));
            RateLimiter::hit($key.':send', 120);
            Log::info('otp.issued', ['purpose' => $purpose]);
        });
    }

    public function consume(string $purpose, string $mobile, string $code): void
    {
        $key = $this->key($purpose, $mobile);
        Cache::lock($key.':lock', 10)->block(3, function () use ($key, $code, $purpose) {
            if (RateLimiter::tooManyAttempts($key.':verify', 5)) {
                throw ValidationException::withMessages(['code' => 'تلاش بیش از حد مجاز؛ بعداً تلاش کنید.']);
            }
            $hash = Cache::get($key);
            if (! is_string($hash) || ! Hash::check($code, $hash)) {
                RateLimiter::hit($key.':verify', 1200);
                Log::notice('otp.rejected', ['purpose' => $purpose]);
                throw ValidationException::withMessages(['code' => 'کد نامعتبر یا منقضی شده است.']);
            }
            Cache::forget($key);
            RateLimiter::clear($key.':verify');
        });
    }
}
