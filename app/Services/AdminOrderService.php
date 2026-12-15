<?php

namespace App\Services;

use App\Models\City;
use App\Models\Order;
use App\Models\ProductVariation;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final class AdminOrderService
{
    public function __construct(private CheckoutService $checkout, private PricingService $pricing, private InventoryService $inventory, private OrderLifecycleService $lifecycle) {}

    private function rows(array $items)
    {
        $models = ProductVariation::whereIn('id', array_column($items, 'id'))->orderBy('id')->lockForUpdate()->get()->keyBy('id');

        return collect($items)->map(function ($item) use ($models) {
            if (! $models->has($item['id'])) {
                throw ValidationException::withMessages(['items' => 'محصول موجود نیست.']);
            }

            return ['variation' => $models[$item['id']], 'quantity' => (int) $item['order_quantity']];
        });
    }

    public function create(array $data): Order
    {
        return DB::transaction(function () use ($data) {
            abort_unless(in_array((int) $data['status'], [-1, 0, 1, 2], true), 422);
            User::findOrFail($data['user']);
            $order = $this->checkout->create((int) $data['user'], $this->rows($data['items']), City::with('province')->findOrFail($data['city']), ['address' => $data['address'], 'postcode' => $data['postal_code'], 'city_id' => $data['city']], (int) $data['coupon_amount'], $data['delivery_methode']);
            if ((int) $data['status'] >= 0) {
                abort_unless($data['manual_payment_confirmed'] ?? false, 422, 'دریافت واقعی وجه باید تأیید شود.');
                $this->lifecycle->markManualPayment($order, $data['payment_reference'] ?? '');
                $this->transition($order, (int) $data['status']);
            }

            return $order;
        }, 3);
    }

    public function update(array $data): void
    {
        DB::transaction(function () use ($data) {
            $order = Order::lockForUpdate()->findOrFail($data['id']);
            abort_if($order->status >= 3, 409, 'سفارش نهایی شده قابل ویرایش نیست.');
            if ($order->payment_status || $order->coupon_id || $order->transactions()->exists()) {
                $existing = $order->orderItems()->get()->mapWithKeys(fn ($i) => [$i->product_variation_id => (int) $i->quantity])->sortKeys()->all();
                $incoming = collect($data['items'])->mapWithKeys(fn ($i) => [$i['id'] => (int) $i['order_quantity']])->sortKeys()->all();
                $address = $order->address;
                abort_if($existing !== $incoming || $order->user_id !== (int) $data['user'] || (int) $order->coupon_amount !== (int) $data['coupon_amount'] || $order->delivery_methode !== $data['delivery_methode'] || $address->address !== $data['address'] || $address->postcode !== (string) $data['postal_code'] || $address->city_id !== (int) $data['city'], 409, 'اقلام و مبالغ سفارش دارای تلاش پرداخت قابل تغییر نیست.');
            } else {
                abort_if($order->reservation_expires_at?->isPast(), 409, 'رزرو سفارش منقضی شده است.');
                $this->inventory->release($order);
                $rows = $this->rows($data['items']);
                $order->update($this->pricing->calculate($rows, City::with('province')->findOrFail($data['city']), (int) $data['coupon_amount']) + ['user_id' => (int) $data['user'], 'delivery_methode' => $data['delivery_methode']]);
                $order->address->update(['address' => $data['address'], 'postcode' => $data['postal_code'], 'city_id' => $data['city']]);
                $order->orderItems()->delete();
                foreach ($rows as $row) {
                    $v = $row['variation'];
                    $order->orderItems()->create(['product_variation_id' => $v->id, 'quantity' => $row['quantity'], 'price' => $v->sale_price * $row['quantity'], 'product_snapshot' => ['name' => $v->product->name, 'value' => $v->value, 'image' => $v->product->primary_image, 'unit_price' => (int) $v->sale_price]]);
                }
                $this->inventory->reserve($order);
            }
            if ((int) $data['status'] === 4) {
                $this->lifecycle->cancel(auth()->user(), $order->id);

                return;
            }
            if (! $order->payment_status && (int) $data['status'] >= 0) {
                abort_unless($data['manual_payment_confirmed'] ?? false, 422, 'دریافت واقعی وجه باید تأیید شود.');
                $this->lifecycle->markManualPayment($order, $data['payment_reference'] ?? '');
            }
            if ($order->payment_status) {
                $this->transition($order, (int) $data['status'], (bool) ($data['delivered'] ?? false));
            }
        }, 3);
    }

    private function transition(Order $order, int $status, bool $delivered = false): void
    {
        if ($order->status === 0 && $status === 2) {
            $this->lifecycle->transition($order, 1);
        }

        $this->lifecycle->transition($order, $status, $delivered);
    }
}
