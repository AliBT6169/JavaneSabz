<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class DeliveryAmount extends Model
{
    protected $fillable = [
        'weight',
        'price',
    ];

    public static function getPrice(int $weight)
    {
        $tariff = self::where('weight', '>=', max(1, $weight))->orderBy('weight')->first() ?? self::orderByDesc('weight')->first();
        if (! $tariff) {
            throw \Illuminate\Validation\ValidationException::withMessages(['delivery' => 'تعرفه ارسال تنظیم نشده است.']);
        }

        return (int) $tariff->price;
    }

    public static function getOrderDeliveryAmount($request = null)
    {
        $item = null;
        $products = null;
        $province = '';
        $city = '';
        if ($request != null) {
            $item = Order::whereId($request['id'])->first();
            $products = $item->orderItems;
            $city = $item->address->city->name;
            $province = $item->address->city->province->name;
        } else {
            $item = Auth::user();
            $province = $item->address->city->province->name;
            $city = $item->address->city->name;
            $products = $item->buy_carts;
        }
        $bigCitiesPercentage = self::getBigCityPercentage($city);
        $deliveryAmount = 0;
        $province_percentage = self::getProvincePercentage($province);
        $productWeight = 0;
        foreach ($products as $product) {
            $productDeliveryAmount = self::getPrice($product->product_variation->weight);
            $productDeliveryAmount += ($productDeliveryAmount * $province_percentage) / 100;
            $productDeliveryAmount += ($productDeliveryAmount * $bigCitiesPercentage) / 100;
            $deliveryAmount += $productDeliveryAmount * $product->quantity;
            $productWeight += $product->product_variation->weight * $product->quantity;
        }

        return [
            'deliveryAmount' => (int) $deliveryAmount,
            'finalWeight' => $productWeight,
            'bigCityPercentage' => $bigCitiesPercentage,
        ];
    }

    public static function getProvincePercentage($province)
    {
        $province_percentage = 0;
        switch ($province) {
            case 'مازندران':
                $province_percentage = 0;
                break;
            case 'گلستان' :
            case 'سمنان':
            case 'تهران' :
            case 'البرز' :
            case 'قزوین' :
            case 'گیلان':
                $province_percentage = 40;
                break;
            default:
                $province_percentage = 60;
                break;
        }

        return $province_percentage;
    }

    public static function getBigCityPercentage($city)
    {
        $percentage = 0;
        switch ($city) {
            case 'تهران':
            case 'مشهد':
            case 'کرج':
            case 'یزد':
            case 'اصفهان':
            case 'شیراز':
                $percentage = 15;
        }

        return $percentage;
    }
}
