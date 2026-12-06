<?php

namespace App\Http\Controllers;

use App\Http\Resources\BrandResource;
use App\Models\Brand;
use App\Services\CatalogBrowseService;
use Inertia\Inertia;

class BrandController extends Controller
{
    public function show()
    {
        return BrandResource::collection(Brand::where('is_active', true)->limit(200)->get());
    }

    public function productsShow(int $id, string $slug, CatalogBrowseService $catalog)
    {
        $brand = Brand::where('is_active', true)->findOrFail($id);
        if ($brand->slug !== $slug) {
            return redirect()->route('brands.products.show', ['id' => $id, 'slug' => $brand->slug], 301);
        }

        return Inertia::render('Products', ['data' => $catalog->listing($catalog->query()->whereHas('product', fn ($q) => $q->where('brand_id', $id)))]);
    }
}
