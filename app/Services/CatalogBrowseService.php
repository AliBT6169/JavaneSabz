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

    public function listing(Builder $query): array
    {
        return [
            'All' => IndexProductVariationsResource::collection((clone $query)->orderByDesc('sailed_quantity')->orderByDesc('id')->paginate(24)->withQueryString()),
            'specials' => IndexProductVariationsResource::collection((clone $query)->where('is_special', true)->latest()->limit(10)->get()),
            'havOffSale' => IndexProductVariationsResource::collection((clone $query)->where('off_sale', '>', 0)->latest()->limit(10)->get()),
            'saleFulls' => IndexProductVariationsResource::collection((clone $query)->orderByDesc('sailed_quantity')->orderByDesc('id')->limit(10)->get()),
        ];
    }
}
