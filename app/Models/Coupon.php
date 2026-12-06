<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    use HasFactory;

    protected $casts = ['expired_at' => 'datetime', 'quantity' => 'integer'];

    protected $table = 'coupons';

    protected $fillable = [
        'name',
        'code',
        'status',
        'percentage',
        'quantity',
        'max_amount',
        'expired_at',
        'description',
        'couponable_id',
        'couponable_type',
        'created_at',
    ];

    public function couponable(): \Illuminate\Database\Eloquent\Relations\MorphTo
    {
        return $this->morphTo();
    }
}
