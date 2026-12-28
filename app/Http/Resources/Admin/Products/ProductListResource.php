<?php

namespace App\Http\Resources\Admin\Products;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductListResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'brand' => $this->brand?->name,
            'category' => $this->category?->name,
            'image' => $this->primary_image,
            'is_active' => $this->is_active,
            'variations' => $this->product_variations->map(fn ($variation) => [
                'id' => $variation->id,
                'value' => $variation->value,
            ]),
        ];
    }
}
