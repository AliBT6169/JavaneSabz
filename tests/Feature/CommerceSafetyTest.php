<?php

namespace Tests\Feature;

use App\Models\BuyCart\BuyCart;
use App\Models\Coupon;
use App\Models\Transaction;
use App\Models\User;
use App\Services\CheckoutService;
use App\Services\PaymentService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\ValidationException;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CommerceSafetyTest extends TestCase
{
    use RefreshDatabase;
    use \Tests\Concerns\CommerceFixtures;

    public function test_checkout_reserves_stock_snapshots_prices_and_clears_cart_atomically(): void
    {
        $order = $this->order(2);
        $this->assertSame(1, $this->variation->fresh()->quantity);
        $this->assertEquals(200000, $order->total_amount);
        $this->assertEquals(50000, $order->delivery_amount);
        $this->assertEquals(18000, $order->VAT);
        $this->assertEquals(268000, $order->paying_amount);
        $this->assertSame('Seed', $order->orderItems->first()->product_snapshot['name']);
        $this->assertDatabaseCount('buy_carts', 0);
        $this->assertTrue($order->inventory_reserved);
    }

    public function test_buyer_can_save_shipping_address_and_review_the_order_created_from_cart(): void
    {
        $this->get(route('cart.show'))->assertRedirect(route('login'));
        $cart = BuyCart::create(['user_id' => $this->buyer->id, 'product_variation_id' => $this->variation->id, 'quantity' => 1]);
        $this->actingAs($this->buyer);
        $this->get(route('cart.show'))->assertInertia(fn (Assert $page) => $page
            ->component('Checkout/Cart')
            ->where('items.0.id', $cart->id)
            ->where('items.0.variation_id', $this->variation->id)
            ->where('items.0.stock', 3));

        config(['services.api_ir.api_key' => 'postal-test-key']);
        Http::fake(['https://s.api.ir/api/sw1/PostalCodeInfo' => Http::response([
            'success' => true,
            'data' => ['province' => 'مازندران', 'city' => 'ساري', 'address' => 'Updated address'],
        ])]);
        $this->patchJson(route('cart.address.update'), ['postcode' => '0123456789'])
            ->assertOk()->assertJsonPath('data.postcode', '0123456789')->assertJsonPath('data.city', 'ساری');
        Http::assertSent(fn ($request) => $request->method() === 'POST'
            && $request->url() === 'https://s.api.ir/api/sw1/PostalCodeInfo'
            && $request->hasHeader('Authorization', 'Bearer postal-test-key')
            && $request->data() === ['postalCode' => '0123456789']);
        $checkout = $this->postJson(route('BuyCart.completePayment'))->assertOk();
        $order = $this->buyer->orders()->firstOrFail();
        $checkout->assertHeader('X-Checkout-Order-Id', (string) $order->id);

        $this->get(route('paymentPage', $order))->assertInertia(fn (Assert $page) => $page
            ->component('ContinueToPayment')
            ->where('order.id', $order->id)
            ->where('order.paying_amount', 134000)
            ->where('shippingAddress.address', 'Updated address')
            ->where('allowCoupon', true));
        $this->get(route('cart.show'))->assertInertia(fn (Assert $page) => $page
            ->has('items', 0)
            ->where('pendingOrderId', $order->id));
    }

    public function test_failed_postal_lookup_preserves_the_saved_shipping_address(): void
    {
        config(['services.api_ir.api_key' => 'postal-test-key']);
        Http::fake(['https://s.api.ir/api/sw1/PostalCodeInfo' => Http::sequence()
            ->push(['success' => false, 'data' => null])
            ->push(['success' => true, 'data' => ['province' => 'تهران', 'city' => 'ساری', 'address' => 'Wrong province']])
            ->push([], 503)]);

        $this->actingAs($this->buyer)->patchJson(route('cart.address.update'), ['postcode' => '01234'])
            ->assertUnprocessable()->assertJsonValidationErrors('postcode');
        Http::assertNothingSent();

        for ($attempt = 0; $attempt < 3; $attempt++) {
            $this->patchJson(route('cart.address.update'), ['postcode' => '0123456789'])
                ->assertUnprocessable()->assertJsonValidationErrors('postcode');
        }

        $this->assertSame('Test address', $this->buyer->fresh()->address->address);
        $this->assertSame('1234567890', $this->buyer->fresh()->address->postcode);
    }

    public function test_account_links_payment_review_to_its_order_and_scopes_both_to_the_buyer(): void
    {
        $order = $this->order();
        $attempt = Transaction::create([
            'user_id' => $this->buyer->id,
            'order_id' => $order->id,
            'status' => 3,
            'amount_rial' => $order->paying_amount * 10,
            'gateway_name' => 'zibal',
        ]);
        $this->actingAs($this->buyer)->get(route('dashboard', ['section' => 'orders', 'filter' => 'unpaid']))
            ->assertInertia(fn (Assert $page) => $page->component('Profile/Index')
                ->where('orders.data.0.code', $order->code)
                ->where('orders.data.0.payment', 'review')
                ->where('orders.data.0.can_pay', false));

        $this->get(route('dashboard.orders.show', $order))
            ->assertInertia(fn (Assert $page) => $page
                ->where('selectedOrder.id', $order->id)
                ->where('orderPayments.0.id', $attempt->id)
                ->where('shippingAddress.city', 'ساری')
                ->missing('selectedOrder.refund_card'));

        $paymentUrl = route('dashboard', ['section' => 'payments', 'reference' => $attempt->id]);
        $this->get($paymentUrl)->assertInertia(fn (Assert $page) => $page
            ->where('payments.data.0.order_id', $order->id)
            ->where('payments.data.0.status', 3));

        $this->actingAs(User::factory()->create())->get(route('dashboard.orders.show', $order))->assertNotFound();
        $this->get($paymentUrl)->assertInertia(fn (Assert $page) => $page->has('payments.data', 0));
    }

    public function test_insufficient_inventory_rolls_back_order_and_preserves_cart(): void
    {
        try {
            $this->order(4);
            $this->fail('Expected validation failure');
        } catch (ValidationException) {
        }
        $this->assertDatabaseCount('orders', 0);
        $this->assertDatabaseCount('order_items', 0);
        $this->assertDatabaseCount('buy_carts', 1);
        $this->assertEquals(3, $this->variation->fresh()->quantity);
    }

    public function test_second_order_cannot_consume_reserved_stock(): void
    {
        $this->order(3);
        try {
            $this->order();
            $this->fail('Expected unavailable inventory');
        } catch (ValidationException) {
        }
        $this->assertDatabaseCount('orders', 1);
        $this->assertEquals(0, $this->variation->fresh()->quantity);
    }

    public function test_other_user_cannot_mutate_cart_or_wishlist_or_pay_order(): void
    {
        $other = User::factory()->create();
        $item = BuyCart::create(['user_id' => $this->buyer->id, 'product_variation_id' => $this->variation->id, 'quantity' => 1]);
        $this->actingAs($other)->postJson(route('BuyCart.CartItemIncrement', $item->id))->assertNotFound();
        $this->deleteJson(route('BuyCart.deleteItemFromCart', $item->id))->assertNotFound();
        $this->postJson(route('wishlist.store', [$this->variation->id, $this->buyer->id]))->assertForbidden();
        $order = app(CheckoutService::class)->checkout($this->buyer);
        $this->get(route('paymentPage', $order->id))->assertNotFound();
        $this->postJson(route('ZibalPayPage', $order->id))->assertNotFound();
        Http::assertNothingSent();
    }

    public function test_payment_uses_snapshot_amount_and_reuses_pending_attempt(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        $again = app(PaymentService::class)->initiate($this->buyer, $order->id);
        $this->assertEquals($tx->id, $again->id);
        Http::assertSent(fn ($r) => $r['amount'] === 1340000 && (string) $r['orderId'] === (string) $order->id);
        Http::assertSentCount(1);
    }

    public function test_public_callback_does_not_need_auth_and_duplicate_is_idempotent(): void
    {
        $order = $this->order(2);
        $tx = $this->initiation($order);
        Http::fake(['*/v1/verify' => Http::response(['result' => 100, 'amount' => $tx->amount_rial, 'orderId' => (string) $order->id, 'refNumber' => 'bank-reference'])]);
        $this->get(route('pay.ZibalCallBack', ['trackId' => 12345, 'orderId' => 99999]))->assertOk();
        $this->get(route('pay.ZibalCallBack', ['trackId' => 12345]))->assertOk();
        $this->assertEquals(1, $order->fresh()->payment_status);
        $this->assertEquals(2, $tx->fresh()->status);
        $this->assertEquals(1, $this->variation->fresh()->quantity);
        $this->assertEquals(2, $this->variation->fresh()->sailed_quantity);
        $this->assertEquals(2, $this->buyer->fresh()->buy_item_quantity);
        Http::assertSentCount(1);
    }

    public function test_mismatched_amount_is_held_for_review_without_fulfilling(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake(['*/v1/verify' => Http::response(['result' => 100, 'amount' => 1000, 'orderId' => $order->id])]);
        app(PaymentService::class)->verify('12345');
        $this->assertEquals(3, $tx->fresh()->status);
        $this->assertEquals(0, $order->fresh()->payment_status);
        $this->assertEquals(0, $this->variation->fresh()->sailed_quantity);
        $this->assertDatabaseCount('notifications', 1);
    }

    public function test_gateway_failure_leaves_attempt_retryable(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake(['*/v1/verify' => Http::response([], 503)]);
        $this->getJson(route('pay.ZibalCallBack', ['trackId' => 12345]))->assertStatus(503);
        $this->assertEquals(1, $tx->fresh()->status);
        $this->assertEquals(0, $order->fresh()->payment_status);
    }

    public function test_coupon_is_scoped_and_repeat_application_does_not_stack(): void
    {
        $order = $this->order();
        $coupon = Coupon::create(['name' => 'Coupon', 'code' => 'SAVE10', 'status' => 1, 'percentage' => 10, 'quantity' => 1, 'max_amount' => 50000, 'couponable_id' => $this->buyer->id, 'couponable_type' => User::class]);
        $this->actingAs($this->buyer)->postJson(route('CouponChecker'), ['id' => $order->id, 'coupon_code' => 'SAVE10'])->assertOk();
        $this->postJson(route('CouponChecker'), ['id' => $order->id, 'coupon_code' => 'SAVE10'])->assertOk();
        $this->assertEquals(123100, $order->fresh()->paying_amount);
        $this->assertEquals(0, $coupon->fresh()->quantity);
        $this->actingAs(User::factory()->create())->postJson(route('CouponChecker'), ['id' => $order->id, 'coupon_code' => 'SAVE10'])->assertNotFound();
    }

    public function test_read_only_get_cannot_create_checkout_or_gateway_attempt(): void
    {
        $this->actingAs($this->buyer)->get('/completePayment')->assertStatus(405);
        $this->get('/pay/zibal/1')->assertStatus(405);
        Http::assertNothingSent();
    }
}
