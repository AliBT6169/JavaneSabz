<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Categories\indexCategoryResource;
use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Models\Category;
use App\Services\CatalogBrowseService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function show()
    {
        return indexCategoryResource::collection(Category::where('is_active', true)->limit(200)->get());
    }

    public function productShow(Request $request, int $id, string $slug, CatalogBrowseService $catalog)
    {
        $category = Category::where('is_active', true)->findOrFail($id);
        if ($category->slug !== $slug) {
            return redirect()->route('categories.products.show', [
                'id' => $id,
                'slug' => $category->slug,
                ...$request->only(['filter', 'sort', 'page']),
            ], 301);
        }

        $filter = match ($request->query('filter')) {
            'discounted' => 'discounted',
            'featured' => 'featured',
            'available' => 'available',
            default => 'all',
        };
        $sort = match ($request->query('sort')) {
            'newest' => 'newest',
            'price-asc' => 'price-asc',
            'price-desc' => 'price-desc',
            default => 'popular',
        };

        $products = $catalog->query()->whereHas('product', fn ($query) => $query->where('category_id', $id));
        match ($filter) {
            'discounted' => $products->where('off_sale', '>', 0),
            'featured' => $products->where('is_special', true),
            'available' => $products->where('quantity', '>', 0),
            default => null,
        };
        match ($sort) {
            'newest' => $products->orderByDesc('created_at'),
            'price-asc' => $products->orderByRaw('CASE WHEN sale_price IS NULL THEN 1 ELSE 0 END')->orderBy('sale_price'),
            'price-desc' => $products->orderByDesc('sale_price'),
            default => $products->orderByDesc('sailed_quantity'),
        };

        return Inertia::render('CategoryProducts', [
            'category' => $category->only(['id', 'slug', 'name', 'description', 'icon']),
            'products' => IndexProductVariationsResource::collection(
                $products->orderByDesc('id')->paginate(24)->appends($request->only(['filter', 'sort'])),
            ),
            'filter' => $filter,
            'sort' => $sort,
        ]);
    }
}
