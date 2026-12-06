<?php

namespace Tests\Concerns;

use App\Models\Address;
use App\Models\Brand;
use App\Models\BuyCart\BuyCart;
use App\Models\Category;
use App\Models\City;
use App\Models\DeliveryAmount;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariation;
use App\Models\Province;
use App\Models\Transaction;
use App\Models\User;
use App\Services\CheckoutService;
use App\Services\PaymentService;
use Illuminate\Support\Facades\Http;

trait CommerceFixtures
{
    protected User $buyer;

    protected ProductVariation $variation;

    protected function setUp(): void
    {
        parent::setUp();
        $this->initializeCommerce();
    }

    protected function initializeCommerce(): void
    {
        config(['services.zibal.merchant' => 'test-merchant']);
        $this->buyer = User::factory()->create();
        $province = Province::create(['name' => 'مازندران', 'slug' => 'mazandaran', 'tel_prefix' => '011']);
        $city = City::create(['name' => 'ساری', 'slug' => 'sari', 'province_id' => $province->id]);
        Address::create(['addressable_id' => $this->buyer->id, 'addressable_type' => User::class, 'city_id' => $city->id, 'address' => 'Test address', 'postcode' => '1234567890']);
        DeliveryAmount::create(['weight' => 1, 'price' => 25000]);
        $brand = Brand::create(['name' => 'Brand', 'slug' => 'brand', 'is_active' => true]);
        $category = Category::create(['name' => 'Category', 'slug' => 'category', 'is_active' => true]);
        $product = Product::create(['name' => 'Seed', 'slug' => 'seed', 'brand_id' => $brand->id, 'category_id' => $category->id, 'description' => 'Description', 'is_active' => true]);
        $this->variation = ProductVariation::create(['product_id' => $product->id, 'value' => '1kg', 'weight' => '1', 'price' => 100000, 'sale_price' => 100000, 'quantity' => 3, 'is_active' => true]);
    }

    protected function order(int $quantity = 1): Order
    {
        BuyCart::create(['user_id' => $this->buyer->id, 'product_variation_id' => $this->variation->id, 'quantity' => $quantity]);

        return app(CheckoutService::class)->checkout($this->buyer);
    }

    protected function initiation(Order $order): Transaction
    {
        Http::fake(['*/v1/request' => Http::response(['result' => 100, 'trackId' => 12345])]);

        return app(PaymentService::class)->initiate($this->buyer, $order->id);
    }
}
