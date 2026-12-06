<?php

namespace App\Services\Gateways;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;

class ZibalGateway
{
    public function call(string $operation, array $data): array
    {
        $merchant = config('services.zibal.merchant');
        if (! $merchant) {
            Log::error('payment.configuration_missing');
            throw new ServiceUnavailableHttpException(null, 'درگاه پرداخت تنظیم نشده است.');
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
