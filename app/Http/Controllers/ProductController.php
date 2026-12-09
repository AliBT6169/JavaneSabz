<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Product\ProductResource;
use App\Services\CatalogBrowseService;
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

    public function show(int $id, string $slug, CatalogBrowseService $catalog)
    {
        $product = $this->product($id, $catalog);
        if ($product->product->slug !== $slug) {
            return redirect()->route('ProductShow', ['id' => $id, 'slug' => $product->product->slug], 301);
        }

        return Inertia::render('ProductShow', ['productData' => ProductResource::make($product)]);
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
