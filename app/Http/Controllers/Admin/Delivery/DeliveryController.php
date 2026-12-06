<?php

namespace App\Http\Controllers\Admin\Delivery;

use App\Http\Controllers\Controller;
use App\Models\City;

class DeliveryController extends Controller
{
    public function GetCityName(string $id)
    {
        $city = City::findOrFail($id);

        return response()->json([
            'city' => $city->name,
            'province' => $city->province->name,
        ]);
    }
}
