<?php

namespace App\Services;

use App\Models\City;
use App\Models\DeliveryAmount;
use Illuminate\Support\Collection;
use Illuminate\Validation\ValidationException;

final class PricingService
{
    /** Rows contain a locked variation and positive quantity. Amounts are integer toman. */
    public function calculate(Collection $rows, City $city, int $discount = 0): array
    {
        $total = 0;
        $delivery = 0;
        foreach ($rows as $row) {
            $variation = $row['variation'];
            $quantity = (int) $row['quantity'];
            if ($quantity < 1 || $quantity > 255 || $variation->sale_price === null || $variation->sale_price < 0) {
                throw ValidationException::withMessages(['items' => 'تعداد یا قیمت محصول معتبر نیست.']);
            }
            $total += (int) $variation->sale_price * $quantity;
            $base = DeliveryAmount::getPrice((int) ceil((float) $variation->weight));
            $base = intdiv($base * (100 + DeliveryAmount::getProvincePercentage($city->province->name)), 100);
            $base = intdiv($base * (100 + DeliveryAmount::getBigCityPercentage($city->name)), 100);
            $delivery += $base * $quantity;
        }

        return $this->totals($total, $delivery, $discount);
    }

    public function totals(int $total, int $delivery, int $discount = 0): array
    {
        if ($discount < 0 || $discount > $total) {
            throw ValidationException::withMessages(['coupon_amount' => 'مبلغ تخفیف معتبر نیست.']);
        }
        $vat = intdiv(($total - $discount) * max(0, min(100, (int) config('commerce.vat_percentage'))), 100);

        return ['total_amount' => $total, 'delivery_amount' => $delivery, 'coupon_amount' => $discount, 'VAT' => $vat, 'paying_amount' => $total - $discount + $delivery + $vat];
    }
}
