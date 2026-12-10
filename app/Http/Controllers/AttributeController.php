<?php

namespace App\Http\Controllers;

use App\Http\Resources\BrandResource;
use App\Http\Resources\Home\Categories\indexCategoryResource;
use App\Http\Resources\Home\Product\HomeProductResource;
use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Models\Attribute;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttributeController extends Controller
{
    public function show(Request $request, int $id, string $slug)
    {
        $attribute = Attribute::where('is_active', true)->findOrFail($id);
        $canonicalSlug = StorefrontSlug::from($attribute->slug, $attribute->name);
        if ($canonicalSlug !== $slug) {
            return to_route('attributes.show', ['id' => $id, 'slug' => $canonicalSlug] + $request->query(), 301);
        }

        $attribute->load([
            'brands' => fn ($query) => $query->where('is_active', true),
            'categories' => fn ($query) => $query->where('is_active', true),
            'products' => fn ($query) => $query->where('is_active', true)->with(['product_variations' => fn ($q) => $q->storefront()]),
            'product_variations' => fn ($query) => $query->storefront(),
        ]);

        return Inertia::render('Attribute', ['data' => [
            'brands' => BrandResource::collection($attribute->brands),
            'categories' => indexCategoryResource::collection($attribute->categories),
            'products' => HomeProductResource::collection($attribute->products),
            'allProducts' => IndexProductVariationsResource::collection($attribute->product_variations),
        ]]);

    }
}
