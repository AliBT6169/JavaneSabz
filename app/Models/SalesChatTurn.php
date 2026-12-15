<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

final class SalesChatTurn extends Model
{
    protected $fillable = ['user_id', 'request_key', 'question', 'answer', 'references'];

    protected $casts = [
        'question' => 'encrypted',
        'answer' => 'encrypted',
        'references' => 'encrypted:array',
    ];
}
