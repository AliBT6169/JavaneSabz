<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transaction extends Model
{
    use HasFactory;

    protected $casts = ['resolved_at' => 'datetime', 'status' => 'integer', 'amount_rial' => 'integer', 'verified_at' => 'datetime'];

    protected $table = 'transactions';
    protected $hidden = ['torobpay_session'];

    protected $fillable = [
        'id',
        'user_id',
        'order_id',
        'track_id',
        'gateway_name',
        'status',
        'amount_rial', 'verified_at', 'gateway_reference',
        'resolved_at', 'resolved_by', 'resolution', 'resolution_reference',
        'created_at', 'torobpay_session',
    ];

    protected function casts(): array
    {
        return ['torobpay_session' => 'encrypted:array'];
    }

    public function scopeAwaitingZibalConfirmation(Builder $query): Builder
    {
        return $query->where('gateway_name', 'zibal')->where('status', 1)
            ->whereNotNull('track_id')->whereNull('verified_at')->whereNull('resolved_at');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class)->withTrashed();
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
}
