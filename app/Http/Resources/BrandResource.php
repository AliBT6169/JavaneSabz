<?php

namespace App\Http\Resources;

use App\Services\StorefrontThumbnails;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BrandResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => StorefrontSlug::from($this->slug, $this->name),
            'icon' => $this->icon,
            'thumbnail' => app(StorefrontThumbnails::class)->url($this->icon),
        ];
    }
}
