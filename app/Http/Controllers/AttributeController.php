<?php

namespace App\Http\Controllers;

use App\Http\Resources\BrandResource;
use App\Models\Attribute;
use App\Models\Category;
use App\Services\CatalogBrowseService;
use App\Support\StorefrontSlug;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttributeController extends Controller
{
    public function show(Request $request, int $id, string $slug, CatalogBrowseService $catalog)
    {
        $attribute = Attribute::where('is_active', true)->findOrFail($id);
        $canonicalSlug = StorefrontSlug::from($attribute->slug, $attribute->name);
        if ($canonicalSlug !== $slug) {
            return to_route('attributes.show', ['id' => $id, 'slug' => $canonicalSlug] + $request->query(), 301);
        }

        $inCollection = fn (Builder $query) => $query->whereKey($id);
        $products = $catalog->query()->where(fn (Builder $query) => $query
            ->whereHas('attributes', $inCollection)
            ->orWhereHas('product.attributes', $inCollection));

        return Inertia::render('Attribute', [
            'collection' => ['slug' => $canonicalSlug] + $attribute->only(['id', 'name', 'description', 'icon']),
            'brands' => BrandResource::collection($attribute->brands()->where('is_active', true)->orderBy('name')->get()),
            'categories' => $attribute->categories()->where('is_active', true)->orderBy('name')->get()
                ->map(fn (Category $category) => ['slug' => StorefrontSlug::from($category->slug, $category->name)]
                    + $category->only(['id', 'name', 'icon'])),
            ...$catalog->filteredListing($products, $request->query('filter'), $request->query('sort')),
        ]);
    }
}
