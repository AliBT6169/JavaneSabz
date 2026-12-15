<?php

namespace App\Http\Resources\Home\Product;

use App\Services\StorefrontThumbnails;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexProductVariationsResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $image = $this->gallery->first()?->media ?? $this->product->primary_image;

        return [
            'id' => $this->id,
            'product_id' => $this->product_id,
            'category_id' => $this->product->category_id,
            'brand_id' => $this->product->brand_id,
            'slug' => StorefrontSlug::from($this->product->slug, $this->product->name),
            'name' => $this->product->name,
            'value' => $this->value,
            'quantity' => $this->quantity,
            'old_price' => $this->price,
            'price' => $this->sale_price,
            'off_sale' => $this->off_sale,
            'image' => $image,
            'thumbnail' => app(StorefrontThumbnails::class)->url($image),
            'is_liked' => (bool) $this->liked_by_current_user,
        ];
    }
}
