<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\User;
use App\Services\OrderLifecycleService;
use App\Services\PaymentService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class OrderLifecycleTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    public function test_expired_reservations_release_once_and_late_payment_requires_review(): void
    {
        $order = $this->order(2);
        $tx = $this->initiation($order);
        $this->travel(31)->minutes();
        $this->assertSame(1, app(OrderLifecycleService::class)->expire());
        $this->assertSame(0, app(OrderLifecycleService::class)->expire());
        $this->assertEquals(3, $this->variation->fresh()->quantity);
        Http::fake(['*/v1/verify' => Http::response(['result' => 100, 'amount' => $tx->amount_rial, 'orderId' => $order->id])]);
        app(PaymentService::class)->verify('12345');
        $this->assertEquals(3, $tx->fresh()->status);
        $this->assertEquals(4, $order->fresh()->status);
        $this->assertEquals(0, $order->fresh()->payment_status);
        $this->assertEquals(3, $this->variation->fresh()->quantity);
    }

    public function test_cancelled_order_releases_stock_once(): void
    {
        $order = $this->order(2);
        $this->actingAs($this->buyer)->postJson(route('Order.Cancellation'), ['order_id' => $order->id])->assertOk();
        $this->postJson(route('Order.Cancellation'), ['order_id' => $order->id])->assertOk();
        $this->assertEquals(3, $this->variation->fresh()->quantity);
        $this->assertEquals(4, $order->fresh()->status);
        $this->actingAs(User::factory()->create())->postJson(route('Order.Cancellation'), ['order_id' => $order->id])->assertNotFound();
    }

    public function test_refund_request_is_encrypted_and_does_not_mutate_payment_history(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake(['*/v1/verify' => Http::response(['result' => 100, 'amount' => $tx->amount_rial, 'orderId' => $order->id])]);
        app(PaymentService::class)->verify('12345');
        $this->actingAs($this->buyer)->postJson(route('Order.Cancellation'), ['order_id' => $order->id])->assertUnprocessable();
        $this->postJson(route('Order.Cancellation'), ['order_id' => $order->id, 'card_number' => '6037991234567890'])->assertOk();
        $this->assertEquals($order->paying_amount, $order->fresh()->refund_amount);
        $this->assertNotSame('6037991234567890', $order->fresh()->getRawOriginal('refund_card'));
        $this->assertArrayNotHasKey('refund_card', $order->fresh()->toArray());
        $this->assertEquals(2, $tx->fresh()->status);
        $this->assertEquals(3, $this->variation->fresh()->quantity);
    }

    public function test_returns_use_confirmed_delivery_time_and_are_idempotent(): void
    {
        $order = $this->order();
        $order->update(['payment_status' => 1, 'status' => 2]);
        $this->actingAs($this->buyer)->postJson(route('Order.Restitution'), ['order_id' => $order->id, 'description' => 'Damaged'])->assertStatus(409);
        $order->update(['delivered_at' => now()->subHours(71)]);
        $this->postJson(route('Order.Restitution'), ['order_id' => $order->id, 'description' => 'Damaged'])->assertOk();
        $this->postJson(route('Order.Restitution'), ['order_id' => $order->id, 'description' => 'Damaged'])->assertOk();
        $this->assertDatabaseCount('notifications', 1);
        $this->travel(2)->hours();
        $this->postJson(route('Order.Restitution'), ['order_id' => $order->id, 'description' => 'Damaged'])->assertStatus(409);
    }

    private function payload(int $quantity = 2): array
    {
        return ['manual_payment_confirmed' => true, 'payment_reference' => 'manual-test-123', 'user' => $this->buyer->id, 'status' => -1, 'coupon_amount' => 0, 'address' => 'Test address', 'postal_code' => '1234567890', 'city' => $this->buyer->address->city_id, 'delivery_methode' => 'pishtaz', 'items' => [['id' => $this->variation->id, 'order_quantity' => $quantity]]];
    }

    public function test_admin_and_customer_share_pricing_and_inventory_delta_is_correct(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin)->postJson(route('admin.orders.store'), $this->payload())->assertOk();
        $order = Order::firstOrFail();
        $this->assertEquals(268000, $order->paying_amount);
        $this->assertEquals(1, $this->variation->fresh()->quantity);
        $this->putJson(route('admin.orders.update'), ['id' => $order->id] + $this->payload(1))->assertOk();
        $this->assertEquals(2, $this->variation->fresh()->quantity);
        $this->assertEquals(134000, $order->fresh()->paying_amount);
    }

    public function test_paid_order_is_immutable_and_manual_payment_is_audited(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $payload = $this->payload(1);
        $payload['status'] = 0;
        $this->actingAs($admin)->postJson(route('admin.orders.store'), $payload)->assertOk();
        $order = Order::firstOrFail();
        $this->assertDatabaseHas('transactions', ['order_id' => $order->id, 'gateway_name' => 'manual', 'amount_rial' => 1340000]);
        $this->putJson(route('admin.orders.update'), ['id' => $order->id] + $this->payload(2))->assertStatus(409);
        $payload['status'] = 1;
        $this->putJson(route('admin.orders.update'), ['id' => $order->id] + $payload)->assertOk();
        $payload['status'] = 2;
        $payload['delivered'] = true;
        $this->putJson(route('admin.orders.update'), ['id' => $order->id] + $payload)->assertOk();
        $this->assertNotNull($order->fresh()->delivered_at);
        $this->assertEquals(2, $this->variation->fresh()->quantity);
    }

    public function test_unknown_track_and_failed_verification_never_fulfil(): void
    {
        $this->getJson(route('pay.ZibalCallBack', ['trackId' => '999']))->assertNotFound();
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake([
            '*/v1/verify' => Http::response(['result' => 202]),
            '*/v1/inquiry' => Http::response(['result' => 100, 'status' => 3, 'amount' => $tx->amount_rial, 'orderId' => (string) $order->id]),
        ]);
        $this->get(route('pay.ZibalCallBack', ['trackId' => '12345']))->assertOk();
        $this->assertEquals(0, $tx->fresh()->status);
        $this->assertEquals(0, $order->fresh()->payment_status);
        $this->assertEquals(0, $this->variation->fresh()->sailed_quantity);
    }

    public function test_admin_can_ship_an_order_awaiting_confirmation_after_online_payment(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake(['*/v1/verify' => Http::response(['result' => 100, 'amount' => $tx->amount_rial, 'orderId' => $order->id])]);
        app(PaymentService::class)->verify('12345');
        $this->assertSame(0, $order->fresh()->status);

        $this->actingAs(User::factory()->create(['is_admin' => true]))->putJson(route('admin.orders.update'), [
            'id' => $order->id,
            'status' => 2,
            'manual_payment_confirmed' => false,
            'payment_reference' => '',
            'delivered' => false,
        ] + $this->payload(1))->assertOk();

        $order->refresh();
        $this->assertSame(2, $order->status);
        $this->assertSame(1, $order->payment_status);
        $this->assertNull($order->delivered_at);
        $this->assertSame(2, (int) $tx->fresh()->status);
        $this->assertDatabaseCount('transactions', 1);
        $this->assertEquals(2, $this->variation->fresh()->quantity);
    }

    public function test_already_verified_gateway_response_requires_matching_inquiry(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake(['*/v1/verify' => Http::response(['result' => 201]), '*/v1/inquiry' => Http::response(['result' => 100, 'status' => 1, 'amount' => $tx->amount_rial, 'orderId' => $order->id])]);
        app(PaymentService::class)->verify('12345');
        $this->assertEquals(2, $tx->fresh()->status);
        $this->assertEquals(1, $this->variation->fresh()->sailed_quantity);
    }

    public function test_history_survives_archival_and_uses_price_snapshot(): void
    {
        $order = $this->order();
        $this->variation->product->update(['name' => 'Changed']);
        $this->variation->delete();
        $this->buyer->delete();
        $this->assertDatabaseHas('orders', ['id' => $order->id]);
        $this->assertSame('Seed', $order->orderItems->first()->product_snapshot['name']);
        $this->assertNotNull($order->orderItems->first()->product_variation);
        $this->assertNotNull($order->fresh()->user);
    }

    public function test_manual_shipped_order_follows_valid_intermediate_state(): void
    {
        $payload = $this->payload(1);
        $payload['status'] = 2;
        $this->actingAs(User::factory()->create(['is_admin' => true]))->postJson(route('admin.orders.store'), $payload)->assertOk();
        $this->assertDatabaseHas('orders', ['status' => 2, 'payment_status' => 1]);
        $this->assertEquals(2, $this->variation->fresh()->quantity);
    }

    public function test_manual_payment_requires_explicit_confirmation_and_receipt(): void
    {
        $payload = $this->payload(1);
        $payload['status'] = 0;
        unset($payload['manual_payment_confirmed'], $payload['payment_reference']);
        $this->actingAs(User::factory()->create(['is_admin' => true]))->postJson(route('admin.orders.store'), $payload)->assertUnprocessable();
        $this->assertDatabaseCount('orders', 0);
        $this->assertEquals(3, $this->variation->fresh()->quantity);
    }
}
