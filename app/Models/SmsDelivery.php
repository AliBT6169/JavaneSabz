<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SmsDelivery extends Model
{
    protected $fillable = ['sms_id', 'user_id', 'recipient', 'status', 'provider_reference'];

    protected $hidden = ['recipient'];

    protected $casts = ['recipient' => 'encrypted'];

    public function sms()
    {
        return $this->belongsTo(SMS::class);
    }
}
