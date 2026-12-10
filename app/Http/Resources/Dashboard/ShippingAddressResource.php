<?php

namespace App\Http\Resources\Dashboard;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ShippingAddressResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'province_id' => $this->city->province_id,
            'province' => $this->city->province->name,
            'city_id' => $this->city_id,
            'city' => $this->city->name,
            'address' => $this->address,
            'postcode' => $this->postcode,
        ];
    }
}
