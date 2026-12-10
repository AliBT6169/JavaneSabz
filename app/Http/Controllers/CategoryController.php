<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Categories\indexCategoryResource;
use App\Models\Category;
use App\Services\CatalogBrowseService;
use App\Support\StorefrontSlug;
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
        $canonicalSlug = StorefrontSlug::from($category->slug, $category->name);
        if ($canonicalSlug !== $slug) {
            return to_route('categories.products.show', ['id' => $id, 'slug' => $canonicalSlug] + $request->query(), 301);
        }

        $products = $catalog->query()->whereHas('product', fn ($query) => $query->where('category_id', $id));

        return Inertia::render('CategoryProducts', [
            'category' => ['slug' => $canonicalSlug] + $category->only(['id', 'name', 'description', 'icon']),
            ...$catalog->filteredListing($products, $request->query('filter'), $request->query('sort')),
        ]);
    }
}
