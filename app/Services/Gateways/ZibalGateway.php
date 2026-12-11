<?php

namespace App\Services\Gateways;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;

class ZibalGateway
{
    public static function trackIdAsInteger(mixed $value): ?int
    {
        if (is_int($value)) {
            return $value > 0 ? $value : null;
        }
        if (! is_string($value) || ! ctype_digit($value)) {
            return null;
        }

        $trackId = filter_var(ltrim($value, '0'), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);

        return $trackId === false ? null : $trackId;
    }

    public function call(string $operation, array $data): array
    {
        $merchant = config('services.zibal.merchant');
        if (! $merchant) {
            Log::error('payment.configuration_missing');
            throw new ServiceUnavailableHttpException(null, 'درگاه پرداخت تنظیم نشده است.');
        }
        if (in_array($operation, ['verify', 'inquiry'], true)) {
            $trackId = self::trackIdAsInteger($data['trackId'] ?? null);
            if ($trackId === null) {
                Log::warning('payment.invalid_gateway_track', ['operation' => $operation]);
                throw new ServiceUnavailableHttpException(null, 'شناسه پرداخت درگاه معتبر نیست.');
            }
            $data['trackId'] = $trackId;
        }
        try {
            $response = Http::acceptJson()->connectTimeout(5)->timeout(config('services.zibal.timeout'))
                ->post(rtrim(config('services.zibal.base_url'), '/').'/v1/'.$operation, ['merchant' => $merchant] + $data);
            if (! $response->successful() || ! is_array($response->json()) || ! isset($response->json()['result'])) {
                throw new \RuntimeException('Invalid gateway response');
            }

            return $response->json();
        } catch (\Throwable $e) {
            // Never log upstream bodies, URLs, credentials or exception messages.
            Log::warning('payment.gateway_unavailable', ['operation' => $operation, 'exception_type' => $e::class]);
            throw new ServiceUnavailableHttpException(30, 'ارتباط با درگاه برقرار نشد؛ دوباره تلاش کنید.');
        }
    }
}
