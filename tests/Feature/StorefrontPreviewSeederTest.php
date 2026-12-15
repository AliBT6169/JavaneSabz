<?php

namespace Tests\Feature;

use App\Models\Attribute;
use App\Models\Brand;
use App\Models\Category;
use App\Models\ProductVariation;
use Database\Seeders\StorefrontPreviewSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use RuntimeException;
use Tests\TestCase;

class StorefrontPreviewSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_products_keeps_filters_and_price_order_across_pages(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $variation = ProductVariation::where('sku', 'preview-strawberry-1')->firstOrFail();
        foreach (range(1, 21) as $index) {
            $price = 1000000 + $index * 10000;
            $variation->replicate(['sku'])->fill([
                'price' => $price,
                'sale_price' => intdiv($price * 9, 10),
            ])->save();
        }

        $query = ['filter' => 'discounted', 'sort' => 'price-asc'];
        $nextPage = $query + ['page' => 2];

        $this->get(route('products.showAll', $query))->assertInertia(fn (Assert $page) => $page
            ->component('Products')
            ->where('filter', 'discounted')
            ->where('sort', 'price-asc')
            ->where('data.All.meta.total', 26)
            ->has('data.All.data', 24)
            ->where('data.All.data.0.price', 88200)
            ->where('data.All.links.next', route('products.showAll', $nextPage)));

        $this->get(route('products.showAll', $nextPage))->assertInertia(fn (Assert $page) => $page
            ->component('Products')
            ->where('data.All.meta.current_page', 2)
            ->has('data.All.data', 2)
            ->where('data.All.data.0.price', 1080000)
            ->where('data.All.data.1.price', 1089000));
    }

    public function test_brand_catalog_keeps_its_counts_and_other_brands_when_filtering(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $brand = Brand::where('slug', 'preview-khakara')->firstOrFail();
        $params = ['id' => $brand->id, 'slug' => $brand->slug];
        $query = ['filter' => 'discounted', 'sort' => 'price-desc'];

        $this->get(route('brands.products.show', $params + $query))->assertInertia(fn (Assert $page) => $page
            ->component('BrandProducts')
            ->where('brand.data.name', $brand->name)
            ->where('counts.products', 3)
            ->where('counts.available', 5)
            ->where('counts.discounted', 2)
            ->has('otherBrands.data', 2)
            ->where('filter', 'discounted')
            ->where('sort', 'price-desc')
            ->where('products.meta.total', 2)
            ->where('products.data.0.brand_id', $brand->id)
            ->where('products.data.0.price', 351000)
            ->where('products.data.1.brand_id', $brand->id)
            ->where('products.data.1.price', 250750));

        $this->get(route('brands.products.show', ['id' => $brand->id, 'slug' => 'old-slug'] + $query))
            ->assertRedirect(route('brands.products.show', $params + $query))
            ->assertStatus(301);
    }

    public function test_category_catalog_shows_only_its_products_and_filters_server_side(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $category = Category::where('slug', 'preview-fertilizer')->firstOrFail();
        $params = ['id' => $category->id, 'slug' => $category->slug];
        $this->get(route('categories.products.show', $params))->assertInertia(fn (Assert $page) => $page
            ->component('CategoryProducts')
            ->where('category.name', $category->name)
            ->where('products.meta.total', 6)
            ->has('products.data', 6));

        $this->get(route('categories.products.show', $params + ['filter' => 'available']))
            ->assertInertia(fn (Assert $page) => $page->where('products.meta.total', 5));

        $discounts = ['filter' => 'discounted', 'sort' => 'price-asc'];
        $this->get(route('categories.products.show', $params + $discounts))->assertInertia(fn (Assert $page) => $page
            ->where('filter', 'discounted')
            ->where('sort', 'price-asc')
            ->where('products.meta.total', 2)
            ->where('products.data.0.price', 250750)
            ->where('products.data.1.price', 351000));

        $this->get(route('categories.products.show', ['id' => $category->id, 'slug' => 'old-slug'] + $discounts))
            ->assertRedirect(route('categories.products.show', $params + $discounts))
            ->assertStatus(301);
    }

    public function test_preview_cannot_be_seeded_in_production_even_with_force(): void
    {
        $this->app->instance('env', 'production');

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('StorefrontPreviewSeeder is available only in the local and testing environments.');

        $this->artisan('db:seed', ['--class' => StorefrontPreviewSeeder::class, '--force' => true])->run();
    }

    public function test_storefront_uses_normalized_slugs_and_only_current_routes(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $variation = ProductVariation::where('sku', 'preview-strawberry-1')->firstOrFail();
        $variation->product->update(['slug' => 'کود  آهن / 20%']);
        $productUrl = route('ProductShow', ['id' => $variation->id, 'slug' => 'کود-آهن-20']);
        $this->get($productUrl)->assertInertia(fn (Assert $page) => $page->component('ProductShow'));
        $this->getJson(route('ProductSearch', ['q' => $variation->product->name]))
            ->assertJsonPath('0.slug', 'کود-آهن-20');

        $attribute = Attribute::where('slug', 'preview-planting')->firstOrFail();
        $this->get('/محصول/'.$variation->id.'-'.rawurlencode('کود-آهن-20'))->assertNotFound();
        $this->get('/محصولات-جوانه-سبز')->assertNotFound();
        $this->get('/درباره-جوانه%20سبز')->assertNotFound();
        $this->get('/searchPage')->assertNotFound();
        $this->get('/attribute/'.$attribute->id.'-'.$attribute->slug)->assertNotFound();
        $this->get('/'.rawurlencode($attribute->name).'/'.$attribute->id.'-'.$attribute->slug)->assertNotFound();
    }

    public function test_preview_exercises_storefront_pages_and_can_be_seeded_again(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $variation = ProductVariation::where('sku', 'preview-strawberry-1')->firstOrFail();
        $variation->update(['quantity' => 3]);
        $this->seed(StorefrontPreviewSeeder::class);

        foreach ([
            'categories' => 3,
            'brands' => 3,
            'attributes' => 3,
            'products' => 8,
            'product_variations' => 16,
            'gallery' => 32,
            'slider_settings' => 3,
            'banners' => 3,
            'comments' => 8,
            'rates' => 8,
            'blogs' => 2,
        ] as $table => $count) {
            $this->assertDatabaseCount($table, $count);
        }

        $this->get(route('index'))->assertInertia(fn (Assert $page) => $page
            ->component('Index')
            ->has('site.categories', 3)
            ->has('indexData.slider.data', 3)
            ->has('indexData.banners.data', 3)
            ->has('indexData.brands.data', 3)
            ->has('indexData.offSaleProducts.data', 4)
            ->has('indexData.specialProducts.data', 4)
            ->has('indexData.saleFullProducts.data', 4)
            ->missing('indexData.products')
            ->missing('indexData.settings'));

        $attribute = Attribute::where('slug', 'preview-planting')->firstOrFail();
        $this->get(route('attributes.show', $attribute->only('id', 'slug')))->assertInertia(fn (Assert $page) => $page
            ->component('Attribute')
            ->where('collection.name', $attribute->name)
            ->has('products.data', 6)
            ->has('categories', 1)
            ->has('brands.data', 1));

        $this->get(route('ProductShow', ['id' => $variation->id, 'slug' => 'preview-strawberry']))
            ->assertInertia(fn (Assert $page) => $page
                ->component('ProductShow')
                ->where('productSlug', 'preview-strawberry')
                ->where('categorySlug', 'preview-seed')
                ->has('variants', 2)
                ->where('variants.0.id', $variation->id));

        $this->getJson(route('getProductData', $variation->id))
            ->assertOk()
            ->assertJsonPath('data.quantity', 3)
            ->assertJsonPath('data.sale_price', 88200)
            ->assertJsonCount(2, 'data.images')
            ->assertJsonCount(1, 'data.comments');

        $this->getJson(route('ProductSearch', ['input' => 'توت‌فرنگی']))->assertOk()->assertJsonCount(2);
        $this->getJson(route('ProductSearch', ['q' => 'توت‌فرنگی']))->assertOk()->assertJsonCount(2);
        $this->get(route('searchPage', ['q' => 'توت‌فرنگی']))->assertInertia(fn (Assert $page) => $page
            ->component('SearchPage')
            ->where('query', 'توت‌فرنگی')
            ->has('results.data', 2));
        $this->assertDatabaseHas('product_variations', ['sku' => 'preview-sprayer-2', 'quantity' => 0]);
    }

    public function test_collection_lists_explicit_variations_and_variations_of_linked_products_once(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $collection = Attribute::where('slug', 'preview-nutrition')->firstOrFail();
        $productLinkOnly = ProductVariation::where('sku', 'preview-npk-1')->firstOrFail();
        $variationLinkOnly = ProductVariation::where('sku', 'preview-iron-1')->firstOrFail();
        $excluded = ProductVariation::where('sku', 'preview-iron-2')->firstOrFail();

        $productLinkOnly->attributes()->detach($collection->id);
        $variationLinkOnly->product->attributes()->detach($collection->id);
        $excluded->attributes()->detach($collection->id);

        $this->get(route('attributes.show', $collection->only('id', 'slug') + ['filter' => 'available', 'sort' => 'price-asc']))
            ->assertInertia(fn (Assert $page) => $page->component('Attribute')
                ->where('filter', 'available')
                ->where('sort', 'price-asc')
                ->where('products.meta.total', 5)
                ->where('products.data.0.id', $variationLinkOnly->id)
                ->where('products.data.2.id', $productLinkOnly->id));
    }

    public function test_search_keeps_the_phrase_filter_and_sort_across_pages(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $variation = ProductVariation::where('sku', 'preview-strawberry-1')->firstOrFail();
        foreach (range(1, 24) as $index) {
            $variation->replicate(['sku'])->fill(['sale_price' => 100000 + $index * 1000])->save();
        }

        $params = ['filter' => 'discounted', 'sort' => 'price-asc', 'q' => 'توت‌فرنگی'];
        $next = $params + ['page' => 2];
        $this->get(route('searchPage', $params))->assertInertia(fn (Assert $page) => $page
            ->component('SearchPage')
            ->where('query', 'توت‌فرنگی')
            ->where('results.meta.total', 25)
            ->where('results.data.0.price', 88200)
            ->where('results.links.next', route('searchPage', $next)));
        $this->get(route('searchPage', $next))->assertInertia(fn (Assert $page) => $page
            ->where('filter', 'discounted')
            ->where('sort', 'price-asc')
            ->where('results.meta.current_page', 2)
            ->where('results.data.0.price', 124000));
    }

    public function test_home_counts_distinct_products_visible_in_each_category(): void
    {
        $this->seed(StorefrontPreviewSeeder::class);
        $variation = ProductVariation::where('sku', 'preview-strawberry-1')->firstOrFail();
        $variation->product->product_variations()->update(['is_active' => false]);

        $this->get(route('index'))->assertInertia(fn (Assert $page) => $page
            ->where('indexData.categories', fn ($categories) => $categories->pluck('productsQuantity', 'slug')->sortKeys()->all() === [
                'preview-fertilizer' => 3,
                'preview-irrigation' => 2,
                'preview-seed' => 2,
            ]));
    }
}
