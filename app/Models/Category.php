<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    /** @use HasFactory<\Database\Factories\CategoryFactory> */
    use HasFactory;

    protected $table = 'categories';

    protected $fillable = [
        'id',
        'name',
        'slug',
        'description',
        'is_active',
        'is_best',
        'index_without_products',
        'icon',
        'created_at',
    ];

    protected $casts = ['index_without_products' => 'boolean'];

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function scopeIndexableInStorefront(Builder $query): Builder
    {
        return $query->where('is_active', true)->where(fn (Builder $categories) => $categories
            ->whereHas('products.product_variations', fn (Builder $variations) => $variations->visibleInStorefront())
            ->orWhere(fn (Builder $editorial) => $editorial->where('index_without_products', true)
                ->whereRaw("TRIM(description) <> ''")));
    }
}
