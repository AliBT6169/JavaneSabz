<?php

namespace App\Http\Controllers;

use App\Models\Attribute;
use App\Models\Blog;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Course;
use App\Models\ProductVariation;
use App\Support\StorefrontSeo;
use App\Support\StorefrontSlug;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Response;
use XMLWriter;

final class SitemapController extends Controller
{
    private const PAGE_SIZE = 5000;

    private const SECTION_ROUTES = [
        'products' => 'ProductShow',
        'brands' => 'brands.products.show',
        'categories' => 'categories.products.show',
        'attributes' => 'attributes.show',
        'articles' => 'blogs.show',
        'courses' => 'courses.show',
    ];

    private const PAGE_ROUTES = ['index', 'products.showAll', 'about-us', 'privacy-policy', 'terms-conditions'];

    public function index(): Response
    {
        $urls = [StorefrontSeo::url('seo.sitemap.section', ['section' => 'pages', 'page' => 1])];
        $size = self::PAGE_SIZE;
        $bucketStart = "(id - 1) - ((id - 1) % {$size})";
        foreach (array_keys(self::SECTION_ROUTES) as $section) {
            $buckets = $this->query($section)->toBase()
                ->select([])->selectRaw("{$bucketStart} as bucket_start")
                ->distinct()->orderBy('bucket_start')->pluck('bucket_start');

            foreach ($buckets as $start) {
                $urls[] = StorefrontSeo::url('seo.sitemap.section', [
                    'section' => $section,
                    'page' => intdiv((int) $start, $size) + 1,
                ]);
            }
        }

        return $this->xml('sitemapindex', 'sitemap', $urls);
    }

    public function show(string $section, int $page): Response
    {
        if ($section === 'pages') {
            abort_unless($page === 1, 404);

            $routes = self::PAGE_ROUTES;
            if (Blog::published()->exists()) {
                $routes[] = 'blogs';
            }

            return $this->xml('urlset', 'url', array_map(StorefrontSeo::url(...), $routes));
        }

        abort_unless(isset(self::SECTION_ROUTES[$section]), 404);

        // Existing URLs stay in their files when older records are removed or unpublished.
        $rows = $this->query($section)
            ->whereBetween('id', [($page - 1) * self::PAGE_SIZE + 1, $page * self::PAGE_SIZE])
            ->orderBy('id')->get();
        abort_if($rows->isEmpty(), 404);

        return $this->xml('urlset', 'url', $rows->map(fn (Model $row) => $this->entryUrl($section, $row)));
    }

    public function robots(): Response
    {
        $body = <<<'ROBOTS'
            User-agent: *
            Disallow: /admin$
            Disallow: /admin/
            Disallow: /account/
            Disallow: /dashboard
            Disallow: /profile
            Disallow: /pay/
            Disallow: /Payment/
            Disallow: /ProductSearch/
            Disallow: /ProductSearch$
            Disallow: /updateProductShow/
            Disallow: /cities/
            Disallow: /getCities/
            Disallow: /courses/increaseView

            ROBOTS;

        return response($body."\nSitemap: ".StorefrontSeo::url('seo.sitemap')."\n")
            ->header('Content-Type', 'text/plain; charset=UTF-8')
            ->header('Cache-Control', 'public, max-age=3600');
    }

    private function query(string $section): Builder
    {
        return match ($section) {
            'products' => ProductVariation::visibleInStorefront()
                ->select(['id', 'product_id'])->with('product:id,name,slug'),
            'brands' => Brand::where('is_active', true)->select(['id', 'name', 'slug']),
            'categories' => Category::indexableInStorefront()->select(['id', 'name', 'slug']),
            'attributes' => Attribute::where('is_active', true)->select(['id', 'name', 'slug']),
            'articles' => Blog::published()->select(['id', 'title', 'slug']),
            'courses' => Course::select('id'),
        };
    }

    private function entryUrl(string $section, Model $row): string
    {
        $record = $section === 'products' ? $row->product : $row;
        $params = ['id' => $row->id];
        if ($section !== 'courses') {
            $params['slug'] = StorefrontSlug::from($record->slug, $record->name ?? $record->title);
        }

        return StorefrontSeo::url(self::SECTION_ROUTES[$section], $params);
    }

    private function xml(string $root, string $entry, iterable $urls): Response
    {
        $xml = new XMLWriter;
        $xml->openMemory();
        $xml->setIndent(true);
        $xml->startDocument('1.0', 'UTF-8');
        $xml->startElementNs(null, $root, 'http://www.sitemaps.org/schemas/sitemap/0.9');

        foreach ($urls as $url) {
            $xml->startElement($entry);
            $xml->writeElement('loc', $url);
            $xml->endElement();
        }

        $xml->endDocument();

        return response($xml->outputMemory())
            ->header('Content-Type', 'application/xml; charset=UTF-8')
            ->header('Cache-Control', 'no-cache');
    }
}
