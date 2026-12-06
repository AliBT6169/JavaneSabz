<?php

namespace Tests\Feature;

use App\Models\Transaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class PaymentFailureRecoveryTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    public function test_ambiguous_creation_is_persisted_and_blocks_duplicate_requests(): void
    {
        $order = $this->order();
        Http::fake(['*' => Http::response([], 503)]);
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertStatus(503);
        $this->postJson(route('ZibalPayPage', $order->id))->assertStatus(409);
        Http::assertSentCount(1);
        $this->assertDatabaseHas('transactions', ['order_id' => $order->id, 'status' => 1, 'track_id' => null]);
    }

    public function test_signed_callback_recovers_creation_response_lost_before_token_was_saved(): void
    {
        $order = $this->order();
        $tx = Transaction::create(['order_id' => $order->id, 'user_id' => $this->buyer->id, 'gateway_name' => 'zibal', 'amount_rial' => $order->paying_amount * 10, 'status' => 1]);
        $proof = hash_hmac('sha256', $tx->id.'|'.$tx->order_id.'|'.$tx->amount_rial, config('app.key'));
        Http::fake(['*/v1/verify' => Http::response(['result' => 100, 'amount' => $tx->amount_rial, 'orderId' => $order->id])]);
        $this->getJson(route('pay.ZibalCallBack', ['trackId' => '555', 'attempt' => $tx->id, 'proof' => str_repeat('0', 64)]))->assertNotFound();
        $this->get(route('pay.ZibalCallBack', ['trackId' => '555', 'attempt' => $tx->id, 'proof' => $proof]))->assertOk();
        $this->assertEquals('555', $tx->fresh()->track_id);
        $this->assertEquals(1, $order->fresh()->payment_status);
    }

    public function test_provider_rejection_does_not_change_stock_or_mark_paid(): void
    {
        $order = $this->order();
        Http::fake(['*' => Http::response(['result' => 104])]);
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertUnprocessable();
        $this->assertDatabaseHas('transactions', ['order_id' => $order->id, 'status' => 0]);
        $this->assertEquals(0, $order->fresh()->payment_status);
        $this->assertEquals(2, $this->variation->fresh()->quantity);
    }

    public function test_payment_cannot_be_started_after_payment_or_reservation_expiry(): void
    {
        $order = $this->order();
        $order->update(['payment_status' => 1]);
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertStatus(409);
        $order->update(['payment_status' => 0, 'reservation_expires_at' => now()->subMinute()]);
        $this->postJson(route('ZibalPayPage', $order->id))->assertStatus(409);
        Http::assertNothingSent();
    }
}
