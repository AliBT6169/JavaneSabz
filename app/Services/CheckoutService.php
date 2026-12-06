<?php

namespace App\Services;

use App\Models\Order;
use App\Models\ProductVariation;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final class CheckoutService
{
    public function __construct(private PricingService $pricing, private InventoryService $inventory) {}

    public function checkout(User $user): Order
    {
        return DB::transaction(function () use ($user) {
            // Serializes cart mutations and checkout for the same account.
            $user = User::lockForUpdate()->findOrFail($user->id);
            $address = $user->address()->with('city.province')->first();
            if (! $address?->city) {
                throw ValidationException::withMessages(['address' => 'ابتدا آدرس را تکمیل کنید.']);
            }
            $cart = $user->buy_carts()->lockForUpdate()->get();
            if ($cart->isEmpty()) {
                throw ValidationException::withMessages(['items' => 'سبد خرید خالی است.']);
            }
            $variations = ProductVariation::whereIn('id', $cart->pluck('product_variation_id'))->orderBy('id')->lockForUpdate()->get()->keyBy('id');
            $rows = $cart->map(function ($item) use ($variations) {
                $variation = $variations->get($item->product_variation_id);
                if (! $variation) {
                    throw ValidationException::withMessages(['items' => 'محصول قابل خرید نیست.']);
                }

                return ['variation' => $variation, 'quantity' => $item->quantity];
            });
            $order = $this->create($user->id, $rows, $address->city, ['address' => $address->address, 'postcode' => $address->postcode, 'city_id' => $address->city_id]);
            $user->buy_carts()->delete();
            \App\Support\AuditLog::info('checkout.created', ['order_id' => $order->id, 'user_id' => $user->id, 'amount_toman' => $order->paying_amount]);

            return $order;
        }, 3);
    }

    public function create(int $userId, Collection $rows, \App\Models\City $city, array $address, int $discount = 0, string $method = 'pishtaz'): Order
    {
        $totals = $this->pricing->calculate($rows, $city, $discount);
        // Random code avoids max()+1 races; unique DB constraint remains authoritative.
        $order = Order::create($totals + ['user_id' => $userId, 'code' => random_int(100000000, 2000000000), 'status' => 0, 'payment_status' => 0, 'delivery_methode' => $method]);
        $order->address()->create($address);
        foreach ($rows as $row) {
            $v = $row['variation'];
            $order->orderItems()->create(['product_variation_id' => $v->id, 'quantity' => $row['quantity'], 'price' => (int) $v->sale_price * $row['quantity'], 'product_snapshot' => ['name' => $v->product->name, 'value' => $v->value, 'image' => $v->product->primary_image, 'unit_price' => (int) $v->sale_price]]);
        }
        $this->inventory->reserve($order);

        return $order;
    }
}
