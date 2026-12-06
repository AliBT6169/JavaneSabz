<?php

namespace App\Http\Controllers;

use App\Models\City;
use App\Models\Province;

class AddressController extends Controller
{
    public function cities($city_id = 126)
    {
        $city = City::findOrFail($city_id);
        $province = $city->province;
        $cities = $province->cities;
        $provinces = Province::all();

        return response()->json([
            'cities' => $cities,
            'provinces' => $provinces,
            'province' => $province,
            'city' => $city,
        ]);
    }

    public function getCities($province_id)
    {
        $province = Province::findOrFail($province_id);
        $cities = $province->cities;

        return $cities;
    }
}
