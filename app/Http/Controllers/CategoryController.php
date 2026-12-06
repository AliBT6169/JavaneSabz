<?php

namespace App\Http\Controllers;

use App\Http\Resources\Home\Categories\indexCategoryResource;
use App\Models\Category;
use App\Services\CatalogBrowseService;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function show()
    {
        return indexCategoryResource::collection(Category::where('is_active', true)->limit(200)->get());
    }

    public function productShow(int $id, string $slug, CatalogBrowseService $catalog)
    {
        $category = Category::where('is_active', true)->findOrFail($id);
        if ($category->slug !== $slug) {
            return redirect()->route('categories.products.show', ['id' => $id, 'slug' => $category->slug], 301);
        }

        return Inertia::render('Products', ['data' => $catalog->listing($catalog->query()->whereHas('product', fn ($q) => $q->where('category_id', $id)))]);
    }
}
