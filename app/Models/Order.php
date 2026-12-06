<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\MorphOne;

class Order extends Model
{
    use HasFactory;

    protected $casts = ['refund_completed_at' => 'datetime', 'inventory_reserved' => 'boolean', 'payment_status' => 'integer', 'status' => 'integer', 'reservation_expires_at' => 'datetime', 'delivered_at' => 'datetime', 'return_requested_at' => 'datetime', 'refund_requested_at' => 'datetime', 'refund_card' => 'encrypted'];

    protected $hidden = ['refund_card'];

    protected $table = 'orders';

    protected $fillable = [
        'id',
        'code',
        'user_id',
        'status',
        'total_amount',
        'delivery_amount',
        'delivery_methode',
        'VAT',
        'coupon_amount',
        'paying_amount',
        'payment_status',
        'inventory_reserved', 'reservation_expires_at', 'delivered_at', 'return_requested_at', 'refund_requested_at', 'refund_amount', 'refund_card', 'coupon_id',
        'refund_completed_at', 'refund_reference',
        'created_at',
        'updated_at',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class)->withTrashed();
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function address(): MorphOne
    {
        return $this->morphOne(Address::class, 'addressable');
    }

    public function transaction(): HasOne
    {
        return $this->hasOne(Transaction::class);
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }
}
