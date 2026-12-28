<?php

namespace App\Services\SalesAssistant;

use GuzzleHttp\Exception\ConnectException;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;

final class ChabokanChat
{
    public const URL = 'https://ai.chabokan.net/v1/chat/completions';

    /** Check whether the operator has enabled chat and configured a server-side credential. */
    public static function enabled(): bool
    {
        $key = config('sales-assistant.api_key');

        return config('sales-assistant.enabled') && is_string($key) && trim($key) !== '';
    }

    /** Bound each completion so both stages fit in the chat request and account lock. */
    public static function timeout(): int
    {
        return min(30, max(12, (int) config('sales-assistant.timeout', 28)));
    }

    /** Send a bounded completion and decode a JSON object without logging provider bodies. */
    public function complete(string $stage, array $messages, int $maxTokens, ?string $requiredTextKey = null, ?int $timeoutSeconds = null): array
    {
        $timeoutSeconds ??= self::timeout();
        $started = hrtime(true);
        $deadline = $started + $timeoutSeconds * 1_000_000_000;
        $connectTimeout = $timeoutSeconds > 30 ? 6 : 3;
        $response = $this->request($stage, $messages, $maxTokens, $started, $timeoutSeconds, $connectTimeout);
        $decoded = $this->decode($response, $requiredTextKey);
        $remaining = ($deadline - hrtime(true)) / 1e9;

        if ($decoded === null && $this->finishReason($response) !== 'content_filter' && $remaining >= 3) {
            Log::notice('sales_assistant.ai.format_retry', [
                'stage' => $stage,
                ...$this->formatContext($response),
            ]);
            $messages[0]['content'] .= "\nFor this attempt, return one concise JSON object in the requested format. Do not write prose outside the object.";
            $response = $this->request($stage, $messages, $maxTokens, $started, $remaining, $connectTimeout);
            $decoded = $this->decode($response, $requiredTextKey);
        }

        if ($decoded === null) {
            $this->fail($stage, 'invalid_completion', $started, $timeoutSeconds, $response->status(), format: $this->formatContext($response));
        }

        Log::info('sales_assistant.ai.completed', [
            'stage' => $stage,
            'model' => config('sales-assistant.model'),
            'duration_ms' => (int) ((hrtime(true) - $started) / 1e6),
        ]);

        return $decoded;
    }

    /** Request a JSON object explicitly on the OpenAI-compatible endpoint. */
    private function request(string $stage, array $messages, int $maxTokens, int $started, float $timeout, int $connectTimeout): Response
    {
        try {
            $response = Http::acceptJson()
                ->withToken(config('sales-assistant.api_key'))
                ->connectTimeout(min($connectTimeout, $timeout))
                ->timeout($timeout)
                ->withoutRedirecting()
                ->post(self::URL, [
                    'model' => config('sales-assistant.model'),
                    'messages' => $messages,
                    'max_completion_tokens' => $maxTokens,
                    'response_format' => ['type' => 'json_object'],
                ]);
        } catch (ConnectionException $exception) {
            $transport = $exception->getPrevious();
            $errno = $transport instanceof ConnectException ? ($transport->getHandlerContext()['errno'] ?? null) : null;
            $this->fail($stage, $errno === 28 ? 'timeout' : 'connection', $started, $timeout, errno: $errno);
        }

        if (! $response->successful()) {
            $this->fail($stage, 'http', $started, $timeout, $response->status());
        }

        return $response;
    }

    /** Accept a complete JSON object, including a single explicit Markdown JSON block. */
    private function decode(Response $response, ?string $requiredTextKey): ?array
    {
        $content = $response->json('choices.0.message.content');
        if (! is_string($content) || $this->finishReason($response) === 'content_filter') {
            return null;
        }

        $content = trim($content);
        if (str_starts_with($content, "\xef\xbb\xbf")) {
            $content = trim(substr($content, 3));
        }
        $decoded = json_decode($content, true, 16);
        if (! is_array($decoded) && preg_match_all('/```(?:json)?[\t ]*\R(.*?)```/is', $content, $blocks) === 1) {
            $decoded = json_decode(trim($blocks[1][0]), true, 16);
        }

        if (! is_array($decoded) || array_is_list($decoded)) {
            return null;
        }

        $required = $requiredTextKey === null ? null : ($decoded[$requiredTextKey] ?? null);

        return $requiredTextKey === null || (is_string($required) && trim($required) !== '') ? $decoded : null;
    }

    /** Restrict the provider's end-of-generation marker to known diagnostic values. */
    private function finishReason(Response $response): string
    {
        $reason = $response->json('choices.0.finish_reason');
        if (filled($response->json('choices.0.message.refusal'))) {
            return 'content_filter';
        }

        return in_array($reason, ['stop', 'length', 'content_filter', 'tool_calls', 'function_call'], true) ? $reason : 'unknown';
    }

    /** Record format diagnostics without storing the completion itself. */
    private function formatContext(Response $response): array
    {
        $content = $response->json('choices.0.message.content');

        return [
            'finish_reason' => $this->finishReason($response),
            'content_type' => get_debug_type($content),
            'content_bytes' => is_string($content) ? strlen($content) : null,
        ];
    }

    /** Record provider failure metadata and give the customer a retryable error. */
    private function fail(string $stage, string $reason, int $started, float $timeout, ?int $status = null, ?int $errno = null, array $format = []): never
    {
        Log::warning('sales_assistant.ai.failed', [
            'stage' => $stage,
            'model' => config('sales-assistant.model'),
            'reason' => $reason,
            'status' => $status,
            'transport_errno' => $errno,
            'timeout_seconds' => round($timeout, 1),
            'duration_ms' => (int) ((hrtime(true) - $started) / 1e6),
            ...$format,
        ]);

        if ($reason === 'timeout' || $status === 504) {
            throw new HttpException(504, 'مهلت دریافت پاسخ از چابکان تمام شد.');
        }
        if ($reason === 'invalid_completion') {
            throw new HttpException(502, 'پاسخ چابکان در قالب قابل‌خواندن دریافت نشد.');
        }

        throw new ServiceUnavailableHttpException(null, 'پاسخ‌گویی دستیار موقتاً در دسترس نیست. دوباره تلاش کنید.');
    }
}
