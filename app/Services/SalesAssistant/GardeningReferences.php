<?php

namespace App\Services\SalesAssistant;

use App\Support\StorefrontSeo;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

final class GardeningReferences
{
    public const URL = 'https://api.search.brave.com/res/v1/web/search';

    public const TIMEOUT = 4;

    private const QUERIES = [
        'watering' => 'indoor houseplants watering drainage',
        'light' => 'indoor houseplants light requirements',
        'soil' => 'houseplants potting media repotting drainage',
        'fertilizer' => 'houseplants fertilizing fertilizer label extension',
        'pests' => 'houseplant pest identification integrated pest management',
        'label' => 'reading pesticide label garden plant safety',
    ];

    private const SOURCES = ['ipm.ucanr.edu', 'extension.umn.edu', 'extension.psu.edu', 'npic.orst.edu'];

    /** Return the curated label-reading reference for the relevant product family. */
    public function safetyReference(string $topic): array
    {
        if ($topic === 'fertilizer') {
            return [
                'title' => 'راهنمای کوددهی گیاهان گلدانی، دانشگاه مینه‌سوتا',
                'url' => 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/fertilizing-and-watering-container-plants',
                'snippet' => 'Follow the fertilizer label to prevent overfertilization and plant damage.',
            ];
        }

        return [
            'title' => 'راهنمای خواندن برچسب سموم، دانشگاه کالیفرنیا',
            'url' => 'https://ipm.ucanr.edu/home-and-landscape/reading-a-pesticide-label/',
            'snippet' => 'The product label identifies approved sites, directions for use, handling precautions and first-aid instructions.',
        ];
    }

    /** Search a fixed gardening topic and include a curated reference if live search is unavailable. */
    public function search(string $topic): array
    {
        if (! isset(self::QUERIES[$topic])) {
            return [];
        }

        $fallback = in_array($topic, ['label', 'fertilizer'], true) ? $this->safetyReference($topic) : [
            'title' => 'راهنمای مشکلات گیاهان آپارتمانی، دانشگاه کالیفرنیا',
            'url' => 'https://ipm.ucanr.edu/home-and-landscape/houseplant-problems/',
            'snippet' => 'Overwatering, low light, poor drainage, and incorrect fertilization can cause similar symptoms. Inspect the plant and growing conditions before choosing treatment.',
        ];

        $key = config('sales-assistant.search_key');
        if (! is_string($key) || trim($key) === '') {
            return [$fallback];
        }

        try {
            $response = Http::acceptJson()
                ->withHeaders(['X-Subscription-Token' => $key])
                ->connectTimeout(2)->timeout(self::TIMEOUT)->withoutRedirecting()
                ->get(self::URL, [
                    'q' => self::QUERIES[$topic].' ('.implode(' OR ', array_map(fn (string $host) => 'site:'.$host, self::SOURCES)).')',
                    'count' => 8,
                    'text_decorations' => 'false',
                ]);
        } catch (ConnectionException) {
            Log::warning('sales_assistant.web.failed', ['reason' => 'connection', 'topic' => $topic]);

            return [$fallback];
        }

        $results = $response->json('web.results');
        if (! $response->successful() || ! is_array($results)) {
            Log::warning('sales_assistant.web.failed', ['reason' => 'response', 'status' => $response->status(), 'topic' => $topic]);

            return [$fallback];
        }

        $sources = [];
        foreach (array_slice($results, 0, 8) as $result) {
            $source = is_array($result) ? $this->source($result) : null;
            if ($source !== null) {
                $sources[$source['url']] = $source;
            }
        }

        Log::info('sales_assistant.web.searched', ['topic' => $topic, 'source_count' => count($sources)]);

        return array_slice(array_values($sources + [$fallback['url'] => $fallback]), 0, 3);
    }

    /** Validate and normalize a search result without requesting the result URL. */
    private function source(array $result): ?array
    {
        $url = $result['url'] ?? null;
        $title = $result['title'] ?? null;
        $description = $result['description'] ?? null;
        if (! is_string($url) || strlen($url) > 1024 || ! is_string($title) || ! is_string($description)) {
            return null;
        }

        $parts = parse_url($url);
        $host = strtolower($parts['host'] ?? '');
        $path = $parts['path'] ?? '/';
        if (($parts['scheme'] ?? null) !== 'https' || ! in_array($host, self::SOURCES, true)
            || isset($parts['user']) || isset($parts['pass']) || isset($parts['port'])
            || ! preg_match('~^/(?!/)[A-Za-z0-9._/%&+,=/-]*$~D', $path)) {
            return null;
        }

        return [
            'title' => StorefrontSeo::text(mb_substr($title, 0, 500), 120),
            'url' => 'https://'.$host.$path,
            'snippet' => StorefrontSeo::text(mb_substr($description, 0, 1500), 400),
        ];
    }
}
