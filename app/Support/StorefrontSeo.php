<?php

namespace App\Support;

use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;
use Inertia\AlwaysProp;
use Inertia\Inertia;

final class StorefrontSeo
{
    private static function origin(): string
    {
        $publicUrl = config('app.public_storefront_url');
        $publicHost = parse_url($publicUrl, PHP_URL_HOST);

        // The known public storefront must keep its canonical origin even with stale APP_URL.
        if (in_array(request()->getHost(), [$publicHost, 'www.'.$publicHost], true)) {
            return $publicUrl;
        }

        return rtrim(config('app.url'), '/');
    }

    public static function url(string $route, array $parameters = []): string
    {
        return self::origin().route($route, $parameters, false);
    }

    public static function siteName(): string
    {
        return config('app.public_storefront_name', 'جوانه سبز');
    }

    public static function text(?string $value, int $length = 160): string
    {
        $value = preg_replace('~</?(?:p|div|li|h[1-6]|br|tr)\b[^>]*>~i', ' ', $value ?? '');
        $value = html_entity_decode(strip_tags($value), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return Str::limit(Str::squish($value), $length);
    }

    public static function image(?string $path): ?string
    {
        $path = trim($path ?? '');
        if ($path === '') {
            return null;
        }

        if (preg_match('~^https?://~i', $path)) {
            return $path;
        }

        if (str_starts_with($path, '//') || preg_match('~^[a-z][a-z0-9+.-]*:~i', $path)) {
            return null;
        }

        return self::origin().'/'.ltrim($path, '/');
    }

    public static function listing(
        string $title,
        string $description,
        string $url,
        LengthAwarePaginator $paginator,
        ?string $image = null,
        string $filter = 'all',
        string $sort = 'popular',
        array $parents = [],
        bool $indexable = true,
    ): AlwaysProp {
        $page = $paginator->currentPage();
        if ($page > 1) {
            $title .= '، صفحهٔ '.$page;
            $url .= '?page='.$page;
        }

        if (! $indexable || $filter !== 'all' || $sort !== 'popular' || ($page > 1 && $page > $paginator->lastPage())) {
            $title = self::text($title, 120);

            return Inertia::always(['title' => $title, 'fullTitle' => $title.' - '.self::siteName()]);
        }

        return self::page($title, $description, $url, $image, ['@type' => 'CollectionPage'], $parents);
    }

    public static function page(
        string $title,
        string $description,
        string $url,
        ?string $image = null,
        array $entity = ['@type' => 'WebPage'],
        array $parents = [],
        bool $article = false,
        array $relatedEntities = [],
    ): AlwaysProp {
        $title = self::text($title, 120);
        $description = self::text($description);
        $name = self::siteName();
        $home = self::url('index');
        $logo = self::image('/images/default/logo.png');
        $locale = str_replace('_', '-', app()->getLocale());
        $graph = [
            ['@type' => 'Organization', '@id' => $home.'#organization', 'name' => $name, 'url' => $home, 'logo' => $logo],
            ['@type' => 'WebSite', '@id' => $home.'#website', 'name' => $name, 'url' => $home, 'inLanguage' => $locale,
                'publisher' => ['@id' => $home.'#organization']],
            $entity + array_filter(['name' => $title, 'description' => $description, 'url' => $url, 'image' => $image]),
            ...$relatedEntities,
        ];

        if ($url !== $home) {
            $trail = [['خانه', $home], ...$parents, [$title, $url]];
            $graph[] = [
                '@type' => 'BreadcrumbList',
                'itemListElement' => array_map(fn (array $item, int $index) => [
                    '@type' => 'ListItem',
                    'position' => $index + 1,
                    'name' => self::text($item[0], 120),
                    'item' => $item[1],
                ], $trail, array_keys($trail)),
            ];
        }

        $socialTitle = $title.' - '.$name;
        $previewImage = $image ?? $logo;

        return Inertia::always([
            'title' => $title,
            'fullTitle' => $socialTitle,
            'canonical' => $url,
            'meta' => ['description' => $description, 'robots' => 'index, follow',
                'twitter:card' => $image ? 'summary_large_image' : 'summary',
                'twitter:title' => $socialTitle, 'twitter:description' => $description, 'twitter:image' => $previewImage],
            'openGraph' => [
                'og:type' => $article ? 'article' : 'website',
                'og:site_name' => $name,
                'og:locale' => $locale === 'fa' ? 'fa_IR' : str_replace('-', '_', $locale),
                'og:title' => $socialTitle,
                'og:description' => $description,
                'og:url' => $url,
                'og:image' => $previewImage,
            ],
            'schema' => ['@context' => 'https://schema.org', '@graph' => $graph],
        ]);
    }
}
