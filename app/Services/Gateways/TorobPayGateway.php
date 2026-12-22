<?php

namespace App\Services\Gateways;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

final class TorobPayGateway
{
    private ?string $accessToken = null;

    public function configured(): bool
    {
        foreach (['client_id', 'client_secret', 'username', 'password'] as $key) {
            if (blank(config('services.torobpay.'.$key))) {
                return false;
            }
        }

        return parse_url(config('services.torobpay.base_url'), PHP_URL_SCHEME) === 'https';
    }

    public function eligible(int $amount): bool
    {
        $result = $this->request('GET', '/api/online/offer/v1/eligible', ['amount' => $amount]);

        return ($result['response']['eligible'] ?? null) === true;
    }

    public function payment(string $operation, array $data): array
    {
        return $this->request($operation === 'status' ? 'GET' : 'POST', '/api/online/payment/v1/'.$operation, $data);
    }

    public function acceptsPaymentUrl(mixed $url): bool
    {
        if (! is_string($url) || ! filter_var($url, FILTER_VALIDATE_URL)) {
            return false;
        }

        $parts = parse_url($url);
        $host = strtolower($parts['host'] ?? '');
        $apiHost = strtolower((string) parse_url(config('services.torobpay.base_url'), PHP_URL_HOST));

        return $parts['scheme'] === 'https'
            && ! isset($parts['user']) && ! isset($parts['pass'])
            && ($host === 'torobpay.com' || str_ends_with($host, '.torobpay.com') || $host === $apiHost);
    }

    private function request(string $method, string $path, array $data): array
    {
        try {
            $response = $this->client()->withToken($this->accessToken ??= $this->authenticate())
                ->send($method, $path, [$method === 'GET' ? 'query' : 'json' => $data]);
        } catch (ConnectionException) {
            $this->unavailable($path);
        }

        $body = $response->json();
        if ($response->successful() && ($body['successful'] ?? null) === true && is_array($body['response'] ?? null)) {
            return $body;
        }
        if ($response->clientError() && ($body['successful'] ?? null) === false
            && is_int($body['error']['code'] ?? null)) {
            return ['error_code' => $body['error']['code']];
        }

        $this->unavailable($path, $response->status());
    }

    private function authenticate(): string
    {
        abort_unless($this->configured(), 503, 'درگاه ترب‌پی در دسترس نیست.');
        $path = '/api/online/v1/oauth/token';
        $response = $this->client()
            ->withBasicAuth(config('services.torobpay.client_id'), config('services.torobpay.client_secret'))
            ->post($path, [
                'username' => config('services.torobpay.username'),
                'password' => config('services.torobpay.password'),
            ]);
        $token = $response->json('access_token');

        if (! $response->successful() || ! is_string($token) || $token === '') {
            $this->unavailable($path, $response->status());
        }

        return $token;
    }

    private function client(): PendingRequest
    {
        return Http::baseUrl(config('services.torobpay.base_url'))->acceptJson()->asJson()
            ->withoutRedirecting()->connectTimeout(3)->timeout(6);
    }

    private function unavailable(string $path, ?int $status = null): never
    {
        Log::warning('torobpay.unavailable', ['endpoint' => $path, 'http_status' => $status]);
        abort(503, 'پاسخ ترب‌پی در دسترس نیست. کمی بعد دوباره وضعیت پرداخت را بررسی کنید.');
    }
}
