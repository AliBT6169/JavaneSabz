<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Product\ProductResource;
use App\Services\CatalogBrowseService;
use App\Support\StorefrontSeo;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    private function product(int $id, CatalogBrowseService $catalog)
    {
        return $catalog->query()->with(['product.Equipments', 'comments' => fn ($q) => $q->where('approved', 1)->with('user')->latest()->limit(100)])->findOrFail($id);
    }

    public function getData(int $id, CatalogBrowseService $catalog)
    {
        return response()->json(['data' => ProductResource::make($this->product($id, $catalog)), 'status' => 200, 'message' => 'success']);
    }

    public function show(Request $request, int $id, string $slug, CatalogBrowseService $catalog)
    {
        $product = $this->product($id, $catalog);
        $canonicalSlug = StorefrontSlug::from($product->product->slug, $product->product->name);
        if ($canonicalSlug !== $slug) {
            return to_route('ProductShow', ['id' => $id, 'slug' => $canonicalSlug] + $request->query(), 301);
        }

        $model = $product->product;
        $category = $model->category;
        $categorySlug = StorefrontSlug::from($category->slug, $category->name);
        $url = StorefrontSeo::url('ProductShow', ['id' => $id, 'slug' => $canonicalSlug]);
        $name = trim($model->name.' '.$product->value);
        $description = StorefrontSeo::text($model->description) ?: "مشخصات، قیمت و موجودی {$name} از برند {$model->brand->name} در فروشگاه جوانه سبز.";
        $images = ($product->gallery->isNotEmpty() ? $product->gallery->pluck('media')->all() : [$model->primary_image]);
        $images = array_values(array_unique(array_filter(array_map(StorefrontSeo::image(...), $images))));
        $schema = array_filter([
            '@type' => 'Product',
            'name' => $name,
            'description' => $description,
            'image' => $images,
            'sku' => $product->sku,
            'brand' => ['@type' => 'Brand', 'name' => $model->brand->name],
        ]);
        if ($product->sale_price !== null && $product->sale_price >= 0) {
            $schema['offers'] = [
                '@type' => 'Offer',
                'url' => $url,
                'priceCurrency' => 'IRR',
                'price' => (int) $product->sale_price * 10,
                'availability' => $product->quantity > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            ];
        }

        return Inertia::render('ProductShow', [
            'seo' => StorefrontSeo::page($name, $description, $url, $images[0] ?? null, $schema, [
                ['محصولات', StorefrontSeo::url('products.showAll')],
                [$category->name, StorefrontSeo::url('categories.products.show', ['id' => $category->id, 'slug' => $categorySlug])],
            ]),
            'productData' => ProductResource::make($product),
            'productSlug' => $canonicalSlug,
            'categorySlug' => $categorySlug,
            'variants' => $product->product->product_variations()->where('is_active', true)
                ->orderBy('id')->get(['id', 'value', 'quantity']),
        ]);
    }

    public function showAll(Request $request, CatalogBrowseService $catalog)
    {
        $listing = $catalog->listing(
            $catalog->query(),
            $request->query('filter'),
            $request->query('sort'),
        );

        return Inertia::render('Products', [
            ...$listing,
            'seo' => StorefrontSeo::listing(
                'محصولات کشاورزی', 'مشاهده و مقایسهٔ محصولات کشاورزی، کود، سم و بذر در فروشگاه جوانه سبز.',
                StorefrontSeo::url('products.showAll'), $listing['data']['All']->resource,
                filter: $listing['filter'], sort: $listing['sort'],
            ),
        ]);
    }
}
