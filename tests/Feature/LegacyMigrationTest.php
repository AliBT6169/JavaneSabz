<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Support\Facades\DB;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class LegacyMigrationTest extends TestCase
{
    use CommerceFixtures, DatabaseMigrations;

    public function test_upgrade_preserves_legacy_paid_orders_without_double_deducting_inventory(): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        DB::table('orders')->where('id', $order->id)->update(['payment_status' => 1]);
        DB::table('transactions')->where('id', $tx->id)->update(['status' => 2]);
        $steps = DB::table('migrations')->where('migration', '>=', '2026_12_06_000001_harden_commerce_records')->count();
        $this->artisan('migrate:rollback', ['--step' => $steps, '--force' => true])->assertSuccessful();
        $this->artisan('migrate', ['--force' => true])->assertSuccessful();
        $this->assertDatabaseHas('orders', ['id' => $order->id, 'inventory_reserved' => true, 'payment_status' => 1]);
        $this->assertEquals(2, $this->variation->fresh()->quantity);
        $this->assertNotNull($tx->fresh()->verified_at);
        $this->assertSame('Seed', $order->fresh()->orderItems->first()->product_snapshot['name']);
        $this->assertTrue($order->fresh()->orderItems->first()->product_snapshot['legacy_snapshot']);
    }
}
