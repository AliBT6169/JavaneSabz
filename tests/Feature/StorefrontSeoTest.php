<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\Course;
use App\Models\ProductVariation;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Inertia\Testing\AssertableInertia;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class StorefrontSeoTest extends TestCase
{
    use CommerceFixtures, DatabaseMigrations;

    public function test_public_storefront_metadata_uses_https_even_with_a_stale_app_url(): void
    {
        config(['app.url' => 'http://localhost', 'inertia.ssr.enabled' => false]);
        $host = 'https://javane-sabz-shop.ir';
        $path = route('ProductShow', ['id' => $this->variation->id, 'slug' => 'seed'], false);

        $response = $this->get($host.$path)
            ->assertOk()
            ->assertSee('rel="canonical" href="'.$host.$path.'"', false)
            ->assertSee('property="og:url" content="'.$host.$path.'"', false);

        $graph = collect($this->schema($response->getContent()));
        $this->assertSame($host.$path, $graph->firstWhere('@type', 'Product')['offers']['url']);
        $this->assertSame($host.'/images/default/logo.png', $graph->firstWhere('@type', 'Organization')['logo']);
    }

    public function test_product_metadata_is_in_the_initial_html_for_the_selected_variation(): void
    {
        config(['app.url' => 'https://shop.example', 'app.name' => 'Laravel', 'inertia.ssr.enabled' => false]);
        $this->variation->update(['sale_price' => 85000, 'quantity' => 0]);

        $response = $this->get(route('ProductShow', ['id' => $this->variation->id, 'slug' => 'seed', 'utm_source' => 'test']))
            ->assertOk()
            ->assertSee('<title inertia>Seed 1kg - جوانه سبز</title>', false)
            ->assertSee('rel="canonical" href="https://shop.example'.route('ProductShow', ['id' => $this->variation->id, 'slug' => 'seed'], false).'"', false)
            ->assertSee('property="og:title"', false)
            ->assertSee('name="twitter:card"', false);

        $schema = $this->schema($response->getContent());
        $this->assertSame('جوانه سبز', collect($schema)->firstWhere('@type', 'Organization')['name']);
        $product = collect($schema)->firstWhere('@type', 'Product');
        $this->assertSame(850000, $product['offers']['price']);
        $this->assertSame('IRR', $product['offers']['priceCurrency']);
        $this->assertSame('https://schema.org/OutOfStock', $product['offers']['availability']);
        $this->assertCount(4, collect($schema)->firstWhere('@type', 'BreadcrumbList')['itemListElement']);
    }

    public function test_listing_pagination_has_its_own_canonical_and_filters_are_noindex(): void
    {
        for ($i = 0; $i < 24; $i++) {
            ProductVariation::create($this->variation->only(['product_id', 'value', 'weight', 'price', 'sale_price', 'quantity', 'is_active']));
        }

        $this->get(route('products.showAll', ['page' => 2, 'utm_source' => 'test']))
            ->assertOk()
            ->assertSee('rel="canonical" href="'.rtrim(config('app.url'), '/').route('products.showAll', [], false).'?page=2"', false);

        foreach ([route('products.showAll', ['sort' => 'newest']), route('searchPage')] as $url) {
            $this->get($url)->assertOk()
                ->assertSee('name="robots" content="noindex, follow"', false)
                ->assertDontSee('rel="canonical"', false);
        }
    }

    public function test_variant_pages_share_a_product_group_and_keep_their_own_metadata(): void
    {
        $fields = $this->variation->only(['product_id', 'weight', 'quantity', 'price', 'sale_price', 'is_active']);
        $second = ProductVariation::create(['value' => '2kg'] + $fields);
        $hidden = ProductVariation::create(['value' => '3kg', 'is_active' => false] + $fields);
        $urls = collect([$this->variation, $second, $hidden])->map(
            fn ($variant) => route('ProductShow', ['id' => $variant->id, 'slug' => 'seed'])
        );
        $groupIds = [];

        foreach ([$this->variation, $second] as $index => $variant) {
            $response = $this->get($urls[$index])->assertOk()
                ->assertSee('name="description" content="Seed '.$variant->value.' | ', false);
            $graph = collect($this->schema($response->getContent()));
            $group = $graph->firstWhere('@type', 'ProductGroup');
            $entity = $graph->firstWhere('@type', 'Product');
            $groupIds[] = $group['productGroupID'];
            $this->assertSame($variant->value, $entity['size']);
            $this->assertSame($urls[$index], $entity['url']);
            $this->assertSame($group['@id'], $entity['isVariantOf']['@id']);
            $this->assertSame([['@id' => $entity['@id']], ['url' => $urls[1 - $index]]], $group['hasVariant']);
        }

        $this->assertSame($groupIds[0], $groupIds[1]);
        $this->get($urls[2])->assertNotFound();
    }

    public function test_article_schema_is_safely_encoded_and_available_on_partial_inertia_requests(): void
    {
        $blog = Blog::create([
            'user_id' => $this->buyer->id,
            'title' => 'Article </script> & subject',
            'slug' => 'article',
            'icon' => '/images/default/default.jpg',
            'description' => '<p>First sentence.</p><p>Second sentence.</p>',
            'status' => true,
        ]);
        $url = route('blogs.show', ['id' => $blog->id, 'slug' => 'article']);
        $response = $this->get($url)->assertOk()
            ->assertSee('name="description" content="First sentence. Second sentence."', false);
        $article = collect($this->schema($response->getContent()))->firstWhere('@type', 'BlogPosting');
        $this->assertSame($blog->title, $article['headline']);
        $this->assertSame($this->buyer->name, $article['author']['name']);

        $this->get($url, [
            'X-Inertia' => 'true',
            'X-Inertia-Partial-Component' => 'BlogShow',
            'X-Inertia-Partial-Data' => 'blog',
            'X-Inertia-Version' => app(\App\Http\Middleware\HandleInertiaRequests::class)->version(request()),
        ])->assertOk()->assertJsonFragment(['og:type' => 'article']);
    }

    public function test_published_blog_exposes_editor_formatting_to_the_article_page(): void
    {
        $description = '<h2>برنامه کوددهی</h2><ul><li>آبیاری</li></ul>'
            .'<table><caption>مقدار مصرف</caption><tbody><tr><th>زمان</th>'
            .'<td style="text-align: center">بهار</td></tr></tbody></table>';
        $blog = Blog::create([
            'user_id' => $this->buyer->id,
            'title' => 'برنامه کوددهی',
            'slug' => 'برنامه-کوددهی',
            'icon' => '/images/default/default.jpg',
            'description' => $description,
            'status' => true,
        ]);

        $this->get(route('blogs.show', ['id' => $blog->id, 'slug' => $blog->slug]))
            ->assertOk()
            ->assertInertia(fn (\Inertia\Testing\AssertableInertia $page) => $page
                ->component('BlogShow')
                ->where('blog.data.description', $description));
    }

    public function test_visitors_can_find_recent_courses_on_the_homepage_and_browse_the_archive(): void
    {
        $this->get(route('courses.index'))->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page->component('Courses')->has('courses.data', 0));

        $courses = collect(range(1, 13))->map(fn ($number) => Course::create([
            'title' => 'آموزش '.$number,
            'subject' => 'آبیاری',
            'avatar' => '/images/default/default.jpg',
            'content' => '<p>راهنمای آبیاری</p>',
        ]));
        $first = $courses->first();
        $latest = $courses->last();

        $this->get(route('index'))->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page->component('Index')
                ->has('indexData.courses.data', 3)
                ->where('indexData.courses.data.0.id', $latest->id)
                ->missing('indexData.courses.data.0.content'));
        $this->get(route('courses.index'))->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page->component('Courses')
                ->has('courses.data', 12)
                ->where('courses.data.0.id', $latest->id)
                ->where('courses.links.next', route('courses.index', ['page' => 2])));
        $this->get(route('courses.index', ['page' => 2]))->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page->has('courses.data', 1)
                ->where('courses.data.0.id', $first->id));
        $this->get(route('courses.show', ['id' => $latest->id]))->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page->component('CourseShow')
                ->where('course.data.id', $latest->id));
    }

    private function schema(string $html): array
    {
        $this->assertSame(1, preg_match('~<script data-storefront-seo type="application/ld\+json">(.*?)</script>~s', $html, $matches));

        return json_decode($matches[1], true, flags: JSON_THROW_ON_ERROR)['@graph'];
    }
}
