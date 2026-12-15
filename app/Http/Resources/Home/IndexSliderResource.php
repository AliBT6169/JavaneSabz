<?php

namespace App\Http\Resources\Home;

use App\Services\StorefrontThumbnails;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexSliderResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->attribute->id,
            'slug' => StorefrontSlug::from($this->attribute->slug, $this->attribute->name),
            'name' => $this->attribute->name,
            'image' => $this->attribute->icon,
            'thumbnail' => app(StorefrontThumbnails::class)->url($this->attribute->icon),
            'description' => $this->attribute->description,
        ];
    }
}
