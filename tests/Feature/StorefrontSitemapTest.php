<?php

namespace Tests\Feature;

use App\Models\Attribute;
use App\Models\Blog;
use App\Models\Brand;
use App\Models\Category;
use App\Models\ProductVariation;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class StorefrontSitemapTest extends TestCase
{
    use CommerceFixtures, DatabaseMigrations;

    private const ORIGIN = 'https://javane-sabz-shop.ir';

    public function test_new_public_catalog_entries_are_added_to_their_own_sitemaps(): void
    {
        config(['app.url' => 'http://localhost']);
        $attributes = self::ORIGIN.'/sitemap-attributes-1.xml';
        $this->assertNotContains($attributes, $this->locations('/sitemap.xml', 'sitemapindex'));

        $category = Category::create(['name' => 'کود جدید', 'is_active' => true]);
        $brand = Brand::create(['name' => 'برند جدید', 'is_active' => true]);
        $attribute = Attribute::create([
            'name' => 'محصولات تازه',
            'slug' => 'محصولات-تازه',
            'icon' => '/images/default/default.jpg',
            'is_active' => true,
        ]);
        $this->assertContains($attributes, $this->locations('/sitemap.xml', 'sitemapindex'));

        foreach ([
            'brands' => ['/برند/', $brand->id, 'برند-جدید'],
            'attributes' => ['/مجموعه/', $attribute->id, 'محصولات-تازه'],
        ] as $section => [$prefix, $id, $slug]) {
            $this->assertContains(self::ORIGIN.$prefix.$id.'-'.$slug, $this->locations("/sitemap-{$section}-1.xml"));
        }

        $categoryPath = '/دسته-بندی/'.$category->id.'-کود-جدید';
        $this->assertNotContains(self::ORIGIN.$categoryPath, $this->locations('/sitemap-categories-1.xml'));
        $this->get(self::ORIGIN.$categoryPath)->assertOk()->assertSee('content="noindex, follow"', false);

        $category->update(['index_without_products' => true, 'description' => 'راهنمای مستقل انتخاب کود برای باغچه.']);
        $this->assertContains(self::ORIGIN.$categoryPath, $this->locations('/sitemap-categories-1.xml'));
        $this->get(self::ORIGIN.$categoryPath)->assertOk()->assertSee('content="index, follow"', false);

        $category->update(['index_without_products' => false]);
        $this->variation->product->update(['category_id' => $category->id]);
        $this->assertContains(self::ORIGIN.$categoryPath, $this->locations('/sitemap-categories-1.xml'));

        $this->variation->update(['quantity' => 0]);
        $this->assertSame([self::ORIGIN.'/محصولات/'.$this->variation->id.'-seed'], $this->locations('/sitemap-products-1.xml'));

        $this->variation->product->category->update(['is_active' => false]);
        $this->get(self::ORIGIN.'/sitemap-products-1.xml')->assertNotFound();
        $this->assertNotContains(self::ORIGIN.'/sitemap-products-1.xml', $this->locations('/sitemap.xml', 'sitemapindex'));
    }

    public function test_articles_enter_and_leave_the_sitemap_with_publication_status(): void
    {
        $article = Blog::create([
            'user_id' => $this->buyer->id,
            'title' => 'راهنمای خرید کود',
            'slug' => 'راهنمای-خرید-کود',
            'icon' => '/images/default/default.jpg',
            'description' => '<p>مقاله</p>',
            'status' => false,
        ]);
        $path = '/sitemap-articles-1.xml';
        $this->get(self::ORIGIN.$path)->assertNotFound();
        $this->assertNotContains(self::ORIGIN.'/وبلاگ', $this->locations('/sitemap-pages-1.xml'));
        $this->get(self::ORIGIN.'/وبلاگ')->assertOk()->assertSee('content="noindex, follow"', false);

        $article->update(['status' => true]);
        $this->assertContains(self::ORIGIN.$path, $this->locations('/sitemap.xml', 'sitemapindex'));
        $this->assertSame([self::ORIGIN.'/وبلاگ/'.$article->id.'-راهنمای-خرید-کود'], $this->locations($path));
        $this->assertContains(self::ORIGIN.'/وبلاگ', $this->locations('/sitemap-pages-1.xml'));
        $this->get(self::ORIGIN.'/وبلاگ')->assertOk()->assertSee('content="index, follow"', false);

        $article->update(['status' => false]);
        $this->assertNotContains(self::ORIGIN.$path, $this->locations('/sitemap.xml', 'sitemapindex'));
    }

    public function test_sitemap_shards_keep_stable_id_ranges_and_skip_empty_pages(): void
    {
        $productFields = $this->variation->only([
            'product_id', 'value', 'weight', 'price', 'sale_price', 'quantity', 'is_active',
        ]);
        ProductVariation::create(['id' => 5000] + $productFields);
        $variation = ProductVariation::create(['id' => 10001] + $productFields);

        $index = $this->locations('/sitemap.xml', 'sitemapindex');
        $this->assertSame(
            [self::ORIGIN.'/sitemap-products-1.xml', self::ORIGIN.'/sitemap-products-3.xml'],
            array_values(array_filter($index, fn (string $url) => str_contains($url, '/sitemap-products-'))),
        );
        $this->assertSame([self::ORIGIN.'/محصولات/'.$variation->id.'-seed'], $this->locations('/sitemap-products-3.xml'));
        $this->get(self::ORIGIN.'/sitemap-products-2.xml')->assertNotFound();
        $this->get(self::ORIGIN.'/sitemap-products-0.xml')->assertNotFound();
        $this->get(self::ORIGIN.'/sitemap-unknown-1.xml')->assertNotFound();
        $this->variation->delete();
        $this->assertSame([self::ORIGIN.'/محصولات/'.$variation->id.'-seed'], $this->locations('/sitemap-products-3.xml'));
    }

    public function test_robots_advertises_the_index_without_blocking_public_pages(): void
    {
        $this->get(self::ORIGIN.'/robots.txt')
            ->assertOk()
            ->assertHeader('Content-Type', 'text/plain; charset=UTF-8')
            ->assertSee('Sitemap: '.self::ORIGIN.'/sitemap.xml', false)
            ->assertSee('Disallow: /admin/', false)
            ->assertDontSee('Disallow: /جستجو', false)
            ->assertDontSee('Disallow: /build', false);
    }

    private function locations(string $path, string $root = 'urlset'): array
    {
        $response = $this->get(self::ORIGIN.$path)->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
            ->assertHeaderMissing('Set-Cookie');
        $xml = simplexml_load_string($response->getContent());
        $this->assertSame($root, $xml->getName());
        $this->assertContains('http://www.sitemaps.org/schemas/sitemap/0.9', $xml->getDocNamespaces());

        return array_map(fn ($entry) => rawurldecode((string) $entry->loc), iterator_to_array($xml->children(), false));
    }
}
