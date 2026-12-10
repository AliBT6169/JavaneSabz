<?php

namespace App\Http\Resources\Dashboard;

use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Morilog\Jalali\Jalalian;

class DashboardResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request)
    {
        return [
            'id' => $this->id,
            'is_admin' => $this->is_admin,
            'marketing_sms_consent' => (bool) $this->marketing_sms_consent,
            'image' => $this->gallery->media ?? '/images/default/default.jpg',
            'name' => $this->name,
            'full_name' => $this->full_name ?? '',
            'gender' => $this->gender,
            'email' => $this->email,
            'cellphone' => $this->cellphone,
            'comments' => UserCommentResource::collection($this->comments),
            'created_at' => jalalian::fromDateTime($this->created_at)->format('l, d F Y'),
            'user_address' => $this->address($this->address),
            'user_post_code' => $this->address->postcode ?? '',
            'user_buy_cart' => $this->getBuyCartItems($this->buy_carts),
            'user_orders' => $this->getOrder($this->orders),
            'user_transactions' => (object) $this->getTransactions($this->transactions),
            'user_wish_list' => (object) $this->getWishLists($this->wish_lists),
        ];
    }

    public function address($address)
    {
        if (! $address?->city?->province) {
            return $data = [
                'province' => [
                    'id' => '',
                    'data' => 'استان',
                ],
                'city' => [
                    'id' => '',
                    'data' => 'شهر',
                ],
                'address' => '',
                'full_address' => '',
            ];
        }
        $result = [
            'province' => [
                'id' => $address->city->province->id,
                'data' => $address->city->province->name,
            ],
            'city' => [
                'id' => $address->city->id,
                'data' => $address->city->name,
            ],
            'address' => $address->address,
            'full_address' => $address->city->province->name.'، '.
                $address->city->name.'، '.$address->address,
        ];

        return $result;
    }

    public static function getBuyCartItems($request)
    {
        $BuyCartItems = [];
        foreach ($request as $buy_cart_item) {
            $variation = $buy_cart_item->product_variation;
            $product = $variation?->product;
            $available = $variation?->is_active && $product?->is_active;
            $BuyCartItems[] = [
                'id' => $buy_cart_item->id,
                'variation_id' => $variation?->id,
                'slug' => $available ? StorefrontSlug::from($product->slug, $product->name) : null,
                'name' => $product?->name ?? 'محصول حذف‌شده',
                'value' => $variation?->value,
                'image' => $product?->primary_image,
                'description' => $product?->description,
                'size' => $variation?->value,
                'quantity' => $buy_cart_item->quantity,
                'price' => $variation?->sale_price,
                'stock' => $available ? (int) $variation->quantity : 0,
            ];
        }

        return $BuyCartItems;
    }

    public static function getOrder($request)
    {
        $orders = [];
        foreach ($request as $order) {
            $orders[] = [
                'id' => $order->id,
                'status' => $order->status,
                'payment_status' => $order->payment_status,
                'price' => $order->total_amount,
                'delivery_amount' => $order->delivery_amount,
                'delivery_methode' => $order->delivery_methode,
                'coupon_amount' => $order->coupon_amount,
                'paying_amount' => $order->paying_amount,
                'VAT' => $order->VAT,
                'items' => DashboardResource::getOrderItems($order->orderItems),
                'created_at' => $order->created_at,
            ];
        }

        return $orders;
    }

    public static function getOrderItems($request)
    {
        $order_items = [];
        foreach ($request as $item) {
            $order_items[] = [
                'id' => $item->id,
                'name' => $item->product_snapshot['name'] ?? $item->product_variation?->product?->name ?? 'محصول حذف‌شده',
                'value' => $item->product_snapshot['value'] ?? $item->product_variation?->value,
                'image' => $item->product_snapshot['image'] ?? $item->product_variation?->product?->primary_image,
                'quantity' => $item->quantity,
                'created_at' => $item->created_at,
                'price' => $item->price,
            ];
        }

        return $order_items;

    }

    public static function getTransactions($request)
    {
        $transaction_items = [];
        foreach ($request as $item) {
            $transaction_items[] = [
                'id' => $item->id,
                'order_id' => $item->order?->id,
                'order_code' => $item->order?->code,
                'gateway_reference' => $item->gateway_reference,
                'resolution' => $item->resolved_at ? $item->resolution : null,
                'price' => $item->amount_rial !== null ? intdiv($item->amount_rial, 10) : $item->order?->paying_amount,
                'status' => $item->status,
                'date' => jalalian::fromDateTime($item->created_at)->format('l, d F Y'),
                'time' => jalalian::fromDateTime($item->created_at)->format('H:i:s'),
                'products' => DashboardResource::getOrderItems($item->order?->orderItems ?? []),
            ];
        }

        return $transaction_items;

    }

    public static function getWishLists($request)
    {
        $wish_list_items = [];
        foreach ($request as $item) {
            $variation = $item->productVariation;
            $product = $variation?->product;
            if (! $variation?->is_active || ! $product?->is_active) {
                continue;
            }

            $wish_list_items[] = [
                'product' => [
                    'id' => $item->productVariation->id,
                    'slug' => StorefrontSlug::from($product->slug, $product->name),
                    'product_id' => $item->productVariation->product_id,
                    'name' => $item->productVariation->product->name,
                    'value' => $item->productVariation->value,
                    'image' => $item->productVariation->product->primary_image,
                    'price' => $item->productVariation->sale_price,
                    'old_price' => $variation->price,
                    'off_sale' => $variation->off_sale,
                    'quantity' => $item->productVariation->quantity,
                    'is_liked' => true,
                ],
            ];
        }

        return $wish_list_items;

    }
}
