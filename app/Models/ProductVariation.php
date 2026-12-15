<?php

namespace App\Models;

use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Models\BuyCart\BuyCart;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\MorphToMany;

class ProductVariation extends Model
{
    /** @use HasFactory<\Database\Factories\ProductVariationFactory> */
    use HasFactory, \Illuminate\Database\Eloquent\SoftDeletes;

    protected $table = 'product_variations';

    public function scopeStorefront(\Illuminate\Database\Eloquent\Builder $query)
    {
        return $query->visibleInStorefront()
            ->with('product.brand', 'product.category', 'gallery')
            ->withAvg('rates', 'rate')
            ->withStorefrontFavorite();
    }

    public function scopeWithStorefrontFavorite(\Illuminate\Database\Eloquent\Builder $query)
    {
        return $query->withExists(['wish_lists as liked_by_current_user' => fn ($q) => $q->where('user_id', auth()->id() ?? 0)]);
    }

    /** Restrict queries to active store products and variations, including queries with joins. */
    public function scopeVisibleInStorefront(\Illuminate\Database\Eloquent\Builder $query)
    {
        return $query->where($query->qualifyColumn('is_active'), true)->whereHas('product', fn ($product) => $product
            ->whereNull('products.deleted_at')
            ->where('is_active', true)
            ->whereHas('brand', fn ($brand) => $brand->where('is_active', true))
            ->whereHas('category', fn ($category) => $category->where('is_active', true)));
    }

    protected $fillable = [
        'id',
        'product_id',
        'value',
        'weight',
        'price',
        'quantity',
        'off_sale',
        'sku',
        'sale_price',
        'is_active',
        'is_special',
        'sailed_quantity',
        'created_at',
    ];

    public function gallery(): MorphMany
    {
        return $this->morphMany(Gallery::class, 'gallery');
    }

    public function rates(): MorphMany
    {
        return $this->morphMany(Rate::class, 'rateable');
    }

    public function buy_carts(): HasMany
    {
        return $this->hasMany(BuyCart::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class)->withTrashed();
    }

    public function attributes(): MorphToMany
    {
        return $this->morphToMany(Attribute::class, 'attributable');
    }

    public function coupons(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Coupon::class, 'couponable');
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function wish_lists(): HasMany
    {
        return $this->hasMany(Wishlist::class, 'product_variation_id');
    }

    //دریافت تعدادی اختیاری از محصولات
    public static function getSomeProduct(int $count = 10, $filters = [])
    {
        $query = self::storefront();
        foreach ($filters as $column => $value) {
            if ($value !== 0 && in_array($column, ['brand_id', 'category_id'], true)) {
                $query->whereHas('product', fn ($q) => $q->where($column, $value));
            }
        }

        return IndexProductVariationsResource::collection($query->latest()->limit(min(50, max(1, $count)))->get());
    }

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }
}
