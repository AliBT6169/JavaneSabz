<?php

namespace App\Services;

use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Models\ProductVariation;
use Illuminate\Database\Eloquent\Builder;

final class CatalogBrowseService
{
    public function query(): Builder
    {
        return ProductVariation::storefront();
    }

    public function listing(Builder $query, mixed $requestedFilter, mixed $requestedSort): array
    {
        $listing = $this->filteredListing(clone $query, $requestedFilter, $requestedSort);

        return [
            'data' => [
                'All' => $listing['products'],
                'specials' => IndexProductVariationsResource::collection((clone $query)->where('is_special', true)->latest()->limit(10)->get()),
                'havOffSale' => IndexProductVariationsResource::collection((clone $query)->where('off_sale', '>', 0)->latest()->limit(10)->get()),
                'saleFulls' => IndexProductVariationsResource::collection((clone $query)->orderByDesc('sailed_quantity')->orderByDesc('id')->limit(10)->get()),
            ],
            'filter' => $listing['filter'],
            'sort' => $listing['sort'],
        ];
    }

    public function filteredListing(Builder $products, mixed $requestedFilter, mixed $requestedSort, array $query = [], string $defaultSort = 'popular'): array
    {
        $filter = match ($requestedFilter) {
            'discounted', 'featured', 'available' => $requestedFilter,
            default => 'all',
        };
        $sort = match ($requestedSort) {
            'popular', 'newest', 'price-asc', 'price-desc' => $requestedSort,
            default => $defaultSort,
        };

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

        return [
            'products' => IndexProductVariationsResource::collection(
                $products->orderByDesc('id')->paginate(24)->appends([
                    'filter' => $filter === 'all' ? null : $filter,
                    'sort' => $sort === $defaultSort ? null : $sort,
                ] + $query),
            ),
            'filter' => $filter,
            'sort' => $sort,
        ];
    }
}
