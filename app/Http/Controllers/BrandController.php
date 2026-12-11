<?php

namespace App\Http\Controllers;

use App\Http\Resources\BrandResource;
use App\Models\Brand;
use App\Services\CatalogBrowseService;
use App\Support\StorefrontSeo;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BrandController extends Controller
{
    public function show()
    {
        return BrandResource::collection(Brand::where('is_active', true)->limit(200)->get());
    }

    public function productsShow(Request $request, int $id, string $slug, CatalogBrowseService $catalog)
    {
        $brand = Brand::where('is_active', true)->findOrFail($id);
        $canonicalSlug = StorefrontSlug::from($brand->slug, $brand->name);
        if ($canonicalSlug !== $slug) {
            return to_route('brands.products.show', ['id' => $id, 'slug' => $canonicalSlug] + $request->query(), 301);
        }

        $products = $catalog->query()->whereHas('product', fn ($query) => $query->where('brand_id', $id));
        $counts = (clone $products)->toBase()->select([])
            ->selectRaw('COUNT(DISTINCT product_id) AS products')
            ->selectRaw('COUNT(CASE WHEN quantity > 0 THEN 1 END) AS available')
            ->selectRaw('COUNT(CASE WHEN off_sale > 0 THEN 1 END) AS discounted')
            ->first();

        $listing = $catalog->filteredListing($products, $request->query('filter'), $request->query('sort'));

        return Inertia::render('BrandProducts', [
            'brand' => BrandResource::make($brand),
            'counts' => [
                'products' => (int) $counts->products,
                'available' => (int) $counts->available,
                'discounted' => (int) $counts->discounted,
            ],
            'otherBrands' => BrandResource::collection(Brand::where('is_active', true)
                ->whereKeyNot($id)->whereNotNull('slug')->where('slug', '!=', '')
                ->orderByDesc('is_best')->orderBy('name')->orderBy('id')->limit(4)->get()),
            ...$listing,
            'seo' => StorefrontSeo::listing('محصولات '.$brand->name, "مشاهدهٔ محصولات کشاورزی برند {$brand->name} و بررسی قیمت و موجودی آن‌ها در فروشگاه جوانه سبز.",
                StorefrontSeo::url('brands.products.show', ['id' => $id, 'slug' => $canonicalSlug]),
                $listing['products']->resource, StorefrontSeo::image($brand->icon), $listing['filter'], $listing['sort'],
                [['محصولات', StorefrontSeo::url('products.showAll')]]),
        ]);
    }
}
