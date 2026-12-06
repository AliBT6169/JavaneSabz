<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderItem extends Model
{
    use HasFactory;

    protected $casts = ['product_snapshot' => 'array'];

    protected $table = 'order_items';

    protected $fillable = [
        'id',
        'order_id',
        'product_variation_id',
        'quantity',
        'price',
        'product_snapshot',
        'created_at',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function product_variation(): BelongsTo
    {
        return $this->belongsTo(ProductVariation::class)->withTrashed();
    }
}
