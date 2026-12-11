<?php

// Dedicated subprocess for the isolated MySQL concurrency suite. Never read a live DB config.
foreach (['DB_HOST', 'DB_PORT', 'DB_USERNAME', 'DB_PASSWORD'] as $name) {
    $_ENV[$name] = $_SERVER[$name] = getenv($name) ?: '';
}
foreach (['APP_ENV' => 'testing', 'APP_KEY' => 'base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=', 'DB_CONNECTION' => 'mysql', 'DB_DATABASE' => 'javanesabz_test', 'CACHE_STORE' => 'array', 'SESSION_DRIVER' => 'array', 'QUEUE_CONNECTION' => 'sync'] as $name => $value) {
    $_ENV[$name] = $_SERVER[$name] = $value;
    putenv($name.'='.$value);
}
require dirname(__DIR__).'/bootstrap.php';
$app = require dirname(__DIR__, 2).'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
Illuminate\Support\Facades\Http::preventStrayRequests();
$deadline = microtime(true) + 10;
while (! is_file($argv[2])) {
    if (microtime(true) > $deadline) {
        exit(20);
    }
    usleep(10000);
}
try {
    $path = $argv[3] ?? 'checkout';
    if (in_array($path, ['verify', 'reconcile'], true)) {
        $tx = App\Models\Transaction::findOrFail((int) $argv[1]);
        config(['services.zibal.merchant' => 'fake-merchant']);
        Illuminate\Support\Facades\Http::fake(['*' => Illuminate\Support\Facades\Http::response(['result' => 100, 'status' => 1, 'amount' => $tx->amount_rial, 'orderId' => $tx->order_id])]);
        $payments = app(App\Services\PaymentService::class);
        if ($path === 'reconcile') {
            $payments->reconcile($tx);
        } else {
            $payments->verify($tx->track_id);
        }
        exit(0);
    }
    app(App\Services\CheckoutService::class)->checkout(App\Models\User::findOrFail((int) $argv[1]));
    exit(0);
} catch (Illuminate\Validation\ValidationException) {
    exit(10);
}
