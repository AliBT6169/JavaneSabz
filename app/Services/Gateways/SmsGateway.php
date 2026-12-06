<?php

namespace App\Services\Gateways;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;

class SmsGateway
{
    public function send(string $mobile, string $text, bool $template = false): string
    {
        foreach (['username', 'password', $template ? 'body_id' : 'from'] as $key) {
            if (! config('services.sms.'.$key)) {
                Log::error('sms.configuration_missing', ['setting' => $key]);
                throw new ServiceUnavailableHttpException(null, 'سرویس پیامک تنظیم نشده است.');
            }
        }
        $payload = ['username' => config('services.sms.username'), 'password' => config('services.sms.password'), 'to' => $mobile, 'text' => $text];
        $payload += $template ? ['bodyId' => config('services.sms.body_id')] : ['from' => config('services.sms.from'), 'isFlash' => false];
        try {
            $response = Http::asForm()->acceptJson()->connectTimeout(5)->timeout(config('services.sms.timeout'))
                ->post(rtrim(config('services.sms.base_url'), '/').'/'.($template ? 'BaseServiceNumber' : 'SendSMS'), $payload);
            $data = $response->json();
            if (! $response->successful() || ! is_array($data) || (int) ($data['RetStatus'] ?? 0) !== 1 || ! ctype_digit((string) ($data['Value'] ?? '')) || (int) $data['Value'] <= 0) {
                throw new \RuntimeException('SMS rejected');
            }

            return (string) $data['Value'];
        } catch (\Throwable $e) {
            Log::warning('sms.send_failed', ['exception_type' => $e::class]);
            throw new ServiceUnavailableHttpException(30, 'ارسال پیامک انجام نشد؛ بعداً تلاش کنید.');
        }
    }
}
