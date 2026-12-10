<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Product\ProductResource;
use App\Services\CatalogBrowseService;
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

        return Inertia::render('ProductShow', [
            'productData' => ProductResource::make($product),
            'productSlug' => $canonicalSlug,
            'categorySlug' => StorefrontSlug::from($product->product->category->slug, $product->product->category->name),
            'variants' => $product->product->product_variations()->where('is_active', true)
                ->orderBy('id')->get(['id', 'value', 'quantity']),
        ]);
    }

    public function showAll(Request $request, CatalogBrowseService $catalog)
    {
        return Inertia::render('Products', $catalog->listing(
            $catalog->query(),
            $request->query('filter'),
            $request->query('sort'),
        ));
    }
}
