<?php

namespace App\Http\Resources\Home\Blog;

use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Morilog\Jalali\Jalalian;

class BlogShowResource extends JsonResource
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
            'user' => $this->user->name,
            'title' => $this->title,
            'slug' => StorefrontSlug::from($this->slug, $this->title),
            'icon' => $this->icon,
            'views' => $this->views,
            'description' => $this->description,
            'created_at' => Jalalian::fromDateTime($this->created_at)->format('d F Y'),
        ];
    }
}
