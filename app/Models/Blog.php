<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Blog extends Model
{
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 1);
    }

    protected $casts = ['description' => \App\Casts\SafeHtml::class];

    protected $fillable = [
        'id',
        'user_id',
        'title',
        'slug',
        'icon',
        'views',
        'description',
        'status',
        'created_at',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class)->withTrashed();
    }
}
