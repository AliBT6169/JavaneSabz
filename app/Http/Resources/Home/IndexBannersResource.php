<?php

namespace App\Http\Resources\Home;

use App\Services\StorefrontThumbnails;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IndexBannersResource extends JsonResource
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
            'title' => $this->attribute->name,
            'icon' => $this->attribute->icon,
            'thumbnail' => app(StorefrontThumbnails::class)->url($this->attribute->icon),
            'text' => $this->attribute->description,
            'slug' => StorefrontSlug::from($this->attribute->slug, $this->attribute->name),
        ];
    }
}
