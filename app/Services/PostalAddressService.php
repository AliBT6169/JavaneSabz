<?php

namespace App\Services;

use App\Models\Province;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\ValidationException;

final class PostalAddressService
{
    /** @return array{address: string, city_id: int, postcode: string} */
    public function lookup(string $postcode, string $field): array
    {
        $unavailable = 'استعلام کد پستی فعلاً در دسترس نیست. دوباره تلاش کنید.';
        $apiKey = config('services.api_ir.api_key');

        if (blank($apiKey)) {
            throw ValidationException::withMessages([$field => $unavailable]);
        }

        try {
            $response = Http::withToken($apiKey)->acceptJson()->withoutRedirecting()
                ->connectTimeout(3)->timeout(8)
                ->post('https://s.api.ir/api/sw1/PostalCodeInfo', ['postalCode' => $postcode]);
        } catch (ConnectionException) {
            throw ValidationException::withMessages([$field => $unavailable]);
        }

        if (! $response->successful()) {
            throw ValidationException::withMessages([$field => $unavailable]);
        }

        $address = $response->json('data.address');
        if ($response->json('success') !== true || ! is_string($address) || trim($address) === '') {
            throw ValidationException::withMessages([$field => 'نشانی برای این کد پستی دریافت نشد. کد پستی را بررسی کنید.']);
        }

        $provinceName = $this->normalize($response->json('data.province'));
        $cityName = $this->normalize($response->json('data.city'));
        $provinces = Province::get(['id', 'name'])->filter(fn ($province) => $this->normalize($province->name) === $provinceName);
        $cities = $provinces->count() === 1
            ? $provinces->first()->cities()->get(['id', 'name'])->filter(fn ($city) => $this->normalize($city->name) === $cityName)
            : collect();

        if ($provinceName === '' || $cityName === '' || $cities->count() !== 1) {
            throw ValidationException::withMessages([$field => 'شهر و استان این کد پستی با فهرست نشانی‌های ارسال فروشگاه تطبیق پیدا نکرد.']);
        }

        return ['postcode' => $postcode, 'address' => trim($address), 'city_id' => $cities->first()->id];
    }

    private function normalize(mixed $name): string
    {
        if (! is_string($name)) {
            return '';
        }

        return preg_replace('/[\s\x{200C}]+/u', '', strtr($name, ['ي' => 'ی', 'ك' => 'ک']));
    }
}
