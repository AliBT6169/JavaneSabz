<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\User;
use App\Services\OrderLifecycleService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class FinancialResolutionTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    public function test_refund_completion_requires_admin_and_confirmation_and_is_repeatable(): void
    {
        $order = $this->order();
        $admin = User::factory()->create(['is_admin' => true]);
        app(OrderLifecycleService::class)->cancel($this->buyer, $order->id);
        $order->update(['payment_status' => 1, 'refund_requested_at' => now(), 'refund_amount' => $order->paying_amount, 'refund_card' => '6037991234567890']);
        $this->actingAs($this->buyer)->postJson(route('admin.finance.refund', $order->id), ['reference' => 'bank-1', 'confirmed' => true])->assertNotFound();
        $this->actingAs($admin)->postJson(route('admin.finance.refund', $order->id), ['reference' => 'bank-1'])->assertUnprocessable();
        $this->postJson(route('admin.finance.refund', $order->id), ['reference' => 'bank-1', 'confirmed' => true])->assertNoContent();
        $this->postJson(route('admin.finance.refund', $order->id), ['reference' => 'bank-1', 'confirmed' => true])->assertNoContent();
        $this->assertNotNull($order->fresh()->refund_completed_at);
        $this->assertNull($order->fresh()->refund_card);
        $this->postJson(route('admin.finance.refund', $order->id), ['reference' => 'bank-2', 'confirmed' => true])->assertStatus(409);
    }

    public function test_reconciliation_closes_attention_item_without_fabricating_successful_payment(): void
    {
        $order = $this->order();
        $tx = Transaction::create(['user_id' => $this->buyer->id, 'order_id' => $order->id, 'gateway_name' => 'zibal', 'amount_rial' => $order->paying_amount * 10, 'status' => 1]);
        $admin = User::factory()->create(['is_admin' => true]);
        $this->actingAs($admin)->postJson(route('admin.finance.resolve', $tx->id), ['reference' => 'case-123', 'resolution' => 'not_charged', 'confirmed' => true])->assertNoContent();
        $this->postJson(route('admin.finance.resolve', $tx->id), ['reference' => 'case-123', 'resolution' => 'not_charged', 'confirmed' => true])->assertNoContent();
        $this->assertNotNull($tx->fresh()->resolved_at);
        $this->assertEquals(0, $order->fresh()->payment_status);
        $this->assertEquals(0, $tx->fresh()->status);
        $this->get(route('admin.finance.index'))->assertOk();
    }

    public function test_reviewed_payment_cannot_be_recorded_as_nonpayment(): void
    {
        $order = $this->order();
        $tx = Transaction::create(['user_id' => $this->buyer->id, 'order_id' => $order->id, 'gateway_name' => 'zibal', 'amount_rial' => $order->paying_amount * 10, 'status' => 3, 'verified_at' => now()]);
        $this->actingAs(User::factory()->create(['is_admin' => true]))->postJson(route('admin.finance.resolve', $tx->id), ['reference' => 'case-123', 'resolution' => 'not_charged', 'confirmed' => true])->assertStatus(409);
        $this->postJson(route('admin.finance.resolve', $tx->id), ['reference' => 'refund-123', 'resolution' => 'refunded', 'confirmed' => true])->assertNoContent();
        $this->assertSame('refunded', $tx->fresh()->resolution);
    }
}
