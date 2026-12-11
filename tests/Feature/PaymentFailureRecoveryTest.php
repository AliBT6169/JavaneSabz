<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\User;
use App\Services\OrderLifecycleService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia;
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

    public function test_202_with_open_or_unknown_status_reuses_the_existing_link(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        Http::fake([
            '*/v1/verify' => Http::response(['result' => 202]),
            '*/v1/inquiry' => Http::sequence()
                ->push(['result' => 100, 'status' => -1, 'amount' => $tx->amount_rial, 'orderId' => (string) $order->id])
                ->push(['result' => 203])
                ->push([], 503),
        ]);

        $callback = route('pay.ZibalCallBack', ['trackId' => $tx->track_id]);
        $this->get($callback)->assertOk();
        $this->get($callback)->assertOk();
        $this->getJson($callback)->assertServiceUnavailable();
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))
            ->assertOk()->assertJsonPath('url', 'https://gateway.zibal.ir/start/12345');
        $this->assertSame(1, $tx->fresh()->status);
        $this->assertDatabaseCount('transactions', 1);
        Http::assertSentCount(6);
    }

    public function test_only_matching_terminal_inquiry_allows_replacement_after_202(): void
    {
        $order = $this->order();
        Http::fake([
            '*/v1/request' => Http::sequence()->push(['result' => 100, 'trackId' => 12345])->push(['result' => 100, 'trackId' => 67890]),
            '*/v1/verify' => Http::response(['result' => 202]),
            '*/v1/inquiry' => Http::sequence()
                ->push(['result' => 100, 'status' => 3, 'amount' => $order->paying_amount * 10 + 10, 'orderId' => (string) $order->id])
                ->push(['result' => 100, 'status' => 3, 'amount' => $order->paying_amount * 10, 'orderId' => (string) $order->id]),
        ]);
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertOk();
        $tx = $order->transactions()->sole();

        $callback = route('pay.ZibalCallBack', ['trackId' => $tx->track_id]);
        $this->get($callback)->assertOk();
        $this->assertSame(1, $tx->fresh()->status);
        $this->get($callback)->assertOk();
        $this->assertSame(0, $tx->fresh()->status);

        $this->postJson(route('ZibalPayPage', $order->id))
            ->assertOk()->assertJsonPath('url', 'https://gateway.zibal.ir/start/67890');
        $this->assertDatabaseCount('transactions', 2);
    }

    public function test_scheduler_verifies_charged_payments_without_callbacks_and_records_them_once(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        $this->travel(2)->minutes();
        $paid = ['result' => 100, 'amount' => $tx->amount_rial, 'orderId' => (string) $order->id, 'refNumber' => 222];
        Http::fake([
            '*/v1/inquiry' => Http::response(['status' => 2] + $paid),
            '*/v1/verify' => Http::response(['status' => 1] + $paid),
        ]);

        $this->artisan('commerce:reconcile-zibal')->assertSuccessful();
        $this->artisan('commerce:reconcile-zibal')->assertSuccessful();
        $this->get(route('pay.ZibalCallBack', ['trackId' => $tx->track_id]))->assertOk();
        $this->assertSame(2, $tx->fresh()->status);
        $this->assertSame('222', $tx->fresh()->gateway_reference);
        $this->assertEquals(1, $order->fresh()->payment_status);
        $this->assertEquals(1, $this->variation->fresh()->sailed_quantity);
        $this->assertEquals(1, $this->buyer->fresh()->buy_item_quantity);
        Http::assertSentCount(2);
    }

    public function test_scheduler_retries_gateway_outage_and_surfaces_old_pending_payments(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        $this->travel(6)->minutes();
        Http::fake([
            '*/v1/inquiry' => Http::sequence()->push([], 503)
                ->push(['result' => 100, 'status' => 1, 'amount' => $tx->amount_rial, 'orderId' => (string) $order->id]),
        ]);

        $this->artisan('commerce:reconcile-zibal')->assertFailed();
        $this->artisan('commerce:reconcile-zibal')->assertSuccessful();
        $this->artisan('ops:health')->assertFailed();
        $this->actingAs(User::factory()->create(['is_admin' => true]))->get(route('admin.finance.index'))
            ->assertInertia(fn (AssertableInertia $page) => $page->where('pendingZibal.data.0.track_id', $tx->track_id)->etc());
        $this->assertSame(1, $tx->fresh()->status);
        Http::assertSentCount(1);

        $this->travel(2)->minutes();
        $this->artisan('commerce:reconcile-zibal')->assertSuccessful();
        $this->assertSame(2, $tx->fresh()->status);
        $this->assertEquals(1, $order->fresh()->payment_status);
        Http::assertSentCount(2);
    }

    public function test_scheduler_sends_late_payments_for_review_without_restoring_expired_order(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        $this->travel(config('commerce.reservation_minutes') + 1)->minutes();
        app(OrderLifecycleService::class)->expire();
        Http::fake([
            '*/v1/inquiry' => Http::response([
                'result' => 100, 'status' => 1, 'amount' => $tx->amount_rial,
                'orderId' => (string) $order->id, 'refNumber' => 333,
            ]),
        ]);

        $this->artisan('commerce:reconcile-zibal')->assertSuccessful();
        $this->assertSame(3, $tx->fresh()->status);
        $this->assertSame('333', $tx->fresh()->gateway_reference);
        $this->assertEquals(4, $order->fresh()->status);
        $this->assertEquals(0, $order->fresh()->payment_status);
        $this->assertEquals(3, $this->variation->fresh()->quantity);
        $this->assertEquals(0, $this->variation->fresh()->sailed_quantity);
    }

    public function test_migration_recovers_prior_202_attempts_and_blocks_new_links_while_multiple_are_open(): void
    {
        $order = $this->order();
        $migration = require database_path('migrations/2026_12_10_000001_reconcile_zibal_payments.php');
        $migration->down();
        $legacy = ['user_id' => $this->buyer->id, 'order_id' => $order->id, 'gateway_name' => 'zibal',
            'amount_rial' => $order->paying_amount * 10, 'status' => 0];
        $first = Transaction::create(['track_id' => '12345'] + $legacy);
        $second = Transaction::create(['track_id' => '12346'] + $legacy);
        $rejected = Transaction::create($legacy);
        $migration->up();

        $this->assertSame(1, $first->fresh()->status);
        $this->assertSame(1, $second->fresh()->status);
        $this->assertSame(0, $rejected->fresh()->status);
        Http::fake();
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertConflict();
        Http::assertNothingSent();
    }
}
