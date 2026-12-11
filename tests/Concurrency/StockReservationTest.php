<?php

namespace Tests\Concurrency;

use App\Models\Address;
use App\Models\BuyCart\BuyCart;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Component\Process\Process;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class StockReservationTest extends TestCase
{
    use CommerceFixtures, DatabaseMigrations;

    protected function setUp(): void
    {
        parent::setUp();
        // Guard before any migration can touch an arbitrary database.
        if (config('database.default') !== 'mysql' || config('database.connections.mysql.database') !== 'javanesabz_test') {
            throw new \RuntimeException('Concurrency tests require the isolated javanesabz_test MySQL database.');
        }
        $this->initializeCommerce();
    }

    public function test_two_database_connections_cannot_sell_the_last_item_twice(): void
    {
        $this->variation->update(['quantity' => 1]);
        $other = User::factory()->create();
        $address = $this->buyer->address;
        Address::create(['addressable_id' => $other->id, 'addressable_type' => User::class, 'city_id' => $address->city_id, 'address' => 'Other address', 'postcode' => '1234567890']);
        foreach ([$this->buyer, $other] as $user) {
            BuyCart::create(['user_id' => $user->id, 'product_variation_id' => $this->variation->id, 'quantity' => 1]);
        }
        $barrier = storage_path('framework/testing/barrier-'.bin2hex(random_bytes(6)));
        $env = [];
        foreach (['DB_HOST', 'DB_PORT', 'DB_USERNAME', 'DB_PASSWORD'] as $name) {
            $env[$name] = (string) config('database.connections.mysql.'.strtolower(substr($name, 3)));
        }
        $workers = [];
        try {
            foreach ([$this->buyer, $other] as $user) {
                $process = new Process([PHP_BINARY, base_path('tests/Concurrency/worker.php'), (string) $user->id, $barrier], base_path(), $env, timeout: 20);
                $process->start();
                $workers[] = $process;
            }
            file_put_contents($barrier, 'go');
            foreach ($workers as $worker) {
                $worker->wait();
            }
            $codes = array_map(fn ($w) => $w->getExitCode(), $workers);
            sort($codes);
            $this->assertSame([0, 10], $codes, implode('\n', array_map(fn ($w) => $w->getOutput().$w->getErrorOutput(), $workers)));
            $this->assertDatabaseCount('orders', 1);
            $this->assertSame(0, $this->variation->fresh()->quantity);
        } finally {
            foreach ($workers as $worker) {
                if ($worker->isRunning()) {
                    $worker->stop();
                }
            }
            if (is_file($barrier)) {
                unlink($barrier);
            }
        }
    }

    public static function concurrentPaymentPaths(): array
    {
        return [
            'two callbacks' => ['verify'],
            'callback and scheduled reconciliation' => ['reconcile'],
        ];
    }

    #[DataProvider('concurrentPaymentPaths')]
    public function test_parallel_payment_processing_increments_sales_and_buyer_count_once(string $secondPath): void
    {
        $order = $this->order();
        $tx = $this->initiation($order);
        $barrier = storage_path('framework/testing/barrier-'.bin2hex(random_bytes(6)));
        $env = [];
        foreach (['DB_HOST', 'DB_PORT', 'DB_USERNAME', 'DB_PASSWORD'] as $name) {
            $env[$name] = (string) config('database.connections.mysql.'.strtolower(substr($name, 3)));
        }
        $workers = [];
        try {
            foreach (['verify', $secondPath] as $path) {
                $process = new Process([PHP_BINARY, base_path('tests/Concurrency/worker.php'), (string) $tx->id, $barrier, $path], base_path(), $env, timeout: 20);
                $process->start();
                $workers[] = $process;
            }
            file_put_contents($barrier, 'go');
            foreach ($workers as $worker) {
                $worker->wait();
                $this->assertSame(0, $worker->getExitCode(), $worker->getOutput().$worker->getErrorOutput());
            }
            $this->assertSame(2, $tx->fresh()->status);
            $this->assertEquals(1, $this->variation->fresh()->sailed_quantity);
            $this->assertEquals(1, $this->buyer->fresh()->buy_item_quantity);
            $this->assertEquals(2, $this->variation->fresh()->quantity);
        } finally {
            foreach ($workers as $worker) {
                if ($worker->isRunning()) {
                    $worker->stop();
                }
            }
            if (is_file($barrier)) {
                unlink($barrier);
            }
        }
    }
}
