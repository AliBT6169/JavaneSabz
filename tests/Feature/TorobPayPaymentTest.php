<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class TorobPayPaymentTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    private const PAYMENT_URL = 'https://cpg.torobpay.com/payment/test';

    private function configureTorobPay(): void
    {
        config([
            'app.url' => 'https://shop.example',
            'services.torobpay.enabled' => true,
            'services.torobpay.base_url' => 'https://cpg.torobpay.com',
            'services.torobpay.client_id' => 'test-merchant',
            'services.torobpay.client_secret' => 'test-key',
            'services.torobpay.username' => 'test-user',
            'services.torobpay.password' => 'test-password',
        ]);
        Http::preventStrayRequests();
    }

    public function test_installments_are_hidden_and_cannot_start_when_the_amount_is_ineligible(): void
    {
        $this->configureTorobPay();
        $order = $this->order();
        Http::fake([
            '*/oauth/token' => Http::response(['access_token' => 'test-access-token']),
            '*/eligible?*' => Http::response(['successful' => true, 'response' => ['eligible' => false]]),
        ]);

        $this->actingAs($this->buyer)->get(route('paymentPage', $order->id))
            ->assertInertia(fn (AssertableInertia $page) => $page->component('ContinueToPayment')->where('torobPayAvailable', false));
        $this->postJson(route('pay.torobpay.start', $order->id))->assertUnprocessable();
        $this->assertDatabaseCount('transactions', 0);
    }

    public function test_failed_callback_releases_the_attempt_only_after_gateway_confirms_revert(): void
    {
        $this->configureTorobPay();
        $order = $this->order();
        $attempt = $order->transactions()->create([
            'user_id' => $this->buyer->id, 'gateway_name' => 'torobpay', 'track_id' => 'JS-TP-123',
            'status' => 1, 'amount_rial' => $order->paying_amount * 10,
            'torobpay_session' => ['token' => 'test-payment-token', 'url' => self::PAYMENT_URL],
        ]);
        $gatewayData = ['transactionId' => $attempt->track_id, 'amount' => $attempt->amount_rial];
        Http::fake([
            '*/oauth/token' => Http::response(['access_token' => 'test-access-token']),
            '*/status?*' => Http::sequence()
                ->push(['successful' => true, 'response' => $gatewayData + ['status' => 'PENDING']])
                ->push(['successful' => true, 'response' => $gatewayData + ['status' => 'REVERT']]),
            'https://gateway.zibal.ir/v1/request' => Http::response(['result' => 100, 'trackId' => 67890]),
        ]);
        $proof = hash_hmac('sha256', 'torobpay|'.$attempt->id.'|'.$order->id.'|'.$attempt->amount_rial, config('app.key'));
        $callbackUrl = route('pay.torobpay.callback', ['attempt' => $attempt->id, 'proof' => $proof]);
        $this->post($callbackUrl, $gatewayData + ['state' => 'FAILED'])->assertOk();
        $this->assertSame(1, $attempt->fresh()->status);
        $this->post($callbackUrl, $gatewayData + ['state' => 'FAILED'])->assertOk();
        $this->assertSame(0, $attempt->fresh()->status);
        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertOk()
            ->assertJsonPath('url', 'https://gateway.zibal.ir/start/67890');
    }

    public function test_settlement_recovers_after_a_timeout_and_prevents_double_payment(): void
    {
        $this->configureTorobPay();
        $order = $this->order(2);
        $amount = $order->paying_amount * 10;
        $callbackUrl = null;
        $gatewayId = null;
        $settleCalled = false;
        Http::fake(function ($request) use (&$callbackUrl, &$gatewayId, &$settleCalled, $amount) {
            $path = parse_url($request->url(), PHP_URL_PATH);
            if ($path === '/api/online/v1/oauth/token') {
                $this->assertTrue($request->hasHeader('Authorization', 'Basic '.base64_encode('test-merchant:test-key')));

                return Http::response(['access_token' => 'test-access-token']);
            }
            $this->assertTrue($request->hasHeader('Authorization', 'Bearer test-access-token'));
            if ($path === '/api/online/offer/v1/eligible') {
                $this->assertSame('amount='.$amount, parse_url($request->url(), PHP_URL_QUERY));

                return Http::response(['successful' => true, 'response' => ['eligible' => true]]);
            }
            $operation = basename($path);
            if ($operation === 'token') {
                $this->assertNull($callbackUrl);
                $this->assertSame($amount, $request['amount']);
                $this->assertSame('ONLINE_CREDIT', $request['paymentMethodTypeDto']);
                $this->assertSame(1_000_000, $request['cartList'][0]['cartItems'][0]['amount']);
                $this->assertSame(2, $request['cartList'][0]['cartItems'][0]['count']);
                $callbackUrl = $request['returnURL'];
                $gatewayId = $request['transactionId'];

                return Http::response(['successful' => true, 'response' => ['paymentToken' => 'test-payment-token', 'paymentPageUrl' => self::PAYMENT_URL]]);
            }

            if ($operation === 'settle') {
                $settleCalled = true;

                return Http::response([], 503);
            }
            $result = ['transactionId' => $gatewayId];
            if ($operation === 'status') {
                $result += ['status' => $settleCalled ? 'SETTLE' : 'PENDING', 'amount' => $amount];
            } else {
                $this->assertSame('verify', $operation);
                $this->assertSame('test-payment-token', $request['paymentToken']);
            }

            return Http::response(['successful' => true, 'response' => $result]);
        });

        $start = route('pay.torobpay.start', $order->id);
        $this->actingAs(User::factory()->create())->postJson($start)->assertNotFound();
        Http::assertNothingSent();
        $this->actingAs($this->buyer)->get(route('paymentPage', $order->id))
            ->assertInertia(fn (AssertableInertia $page) => $page->component('ContinueToPayment')->where('torobPayAvailable', true));
        $this->postJson($start)->assertOk()->assertJsonPath('url', self::PAYMENT_URL);
        $this->postJson($start)->assertOk()->assertJsonPath('url', self::PAYMENT_URL);
        $this->postJson(route('ZibalPayPage', $order->id))->assertConflict();
        $attempt = $order->transactions()->sole();
        $this->assertStringNotContainsString('test-payment-token', $attempt->getRawOriginal('torobpay_session'));
        $this->assertArrayNotHasKey('torobpay_session', $attempt->toArray());

        $callback = ['transactionId' => $gatewayId, 'amount' => $amount, 'state' => 'OK'];
        $this->app['auth']->forgetGuards();
        $this->post($callbackUrl, array_replace($callback, ['amount' => $amount + 10]))->assertNotFound();
        $this->post($callbackUrl, $callback)->assertOk();
        $this->assertSame(0, $order->fresh()->payment_status);
        $this->assertTrue($settleCalled);

        $this->travel(2)->minutes();
        $this->artisan('commerce:reconcile-torobpay')->assertSuccessful();
        $this->post($callbackUrl, $callback)->assertOk();
        $this->assertSame(2, $attempt->fresh()->status);
        $this->assertSame(1, $order->fresh()->payment_status);
        $this->assertEquals(2, $this->variation->fresh()->sailed_quantity);
    }
}
