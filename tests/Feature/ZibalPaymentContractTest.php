<?php

namespace Tests\Feature;

use App\Models\Transaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class ZibalPaymentContractTest extends TestCase
{
    use CommerceFixtures, RefreshDatabase;

    public function test_payment_callback_uses_the_public_app_url_behind_a_proxy(): void
    {
        config(['app.url' => 'https://shop.example/']);
        $order = $this->order();
        Http::fake(['*/v1/request' => Http::response(['result' => 100, 'trackId' => 12345])]);

        $paymentPath = route('ZibalPayPage', $order->id, false);
        $this->actingAs($this->buyer)->postJson('http://internal.test'.$paymentPath)->assertOk();

        $attempt = $order->transactions()->sole();
        $proof = hash_hmac('sha256', $attempt->id.'|'.$order->id.'|'.$attempt->amount_rial, config('app.key'));
        Http::assertSent(fn ($request) => $request['callbackUrl'] === 'https://shop.example/pay/Zibal?'.http_build_query([
            'attempt' => $attempt->id,
            'proof' => $proof,
        ]));
    }

    public function test_verify_and_inquiry_serialize_the_full_track_id_as_a_json_integer(): void
    {
        $order = $this->order();
        $trackId = '9223372036854775807';
        $tx = Transaction::create([
            'order_id' => $order->id, 'user_id' => $this->buyer->id, 'gateway_name' => 'zibal',
            'track_id' => $trackId, 'amount_rial' => $order->paying_amount * 10, 'status' => 1,
        ]);
        Http::fake([
            '*/v1/verify' => Http::response(['result' => 201]),
            '*/v1/inquiry' => Http::response([
                'result' => 100, 'status' => 1, 'orderId' => (string) $order->id, 'amount' => $tx->amount_rial,
            ]),
        ]);

        $this->get(route('pay.ZibalCallBack', ['trackId' => $trackId]))->assertOk();
        $requests = Http::recorded()->map(fn ($pair) => $pair[0]);
        $this->assertSame(['verify', 'inquiry'], $requests->map(fn ($request) => basename($request->url()))->all());
        foreach ($requests as $request) {
            $this->assertStringContainsString('"trackId":'.$trackId, $request->body());
            $this->assertSame((int) $trackId, json_decode($request->body(), true)['trackId']);
        }
        $this->assertSame($trackId, $tx->fresh()->track_id);
        $this->assertSame(2, $tx->fresh()->status);
    }

    public function test_out_of_range_track_ids_are_never_sent_or_used_for_a_redirect(): void
    {
        $order = $this->order();
        $trackId = '9223372036854775808';
        Http::fake(['*/v1/request' => Http::response(['result' => 100, 'trackId' => $trackId])]);

        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertServiceUnavailable();
        $this->assertDatabaseHas('transactions', ['order_id' => $order->id, 'track_id' => null, 'status' => 1]);
        $this->getJson(route('pay.ZibalCallBack', ['trackId' => $trackId]))->assertUnprocessable();
        Http::assertSentCount(1);
    }

    public static function paymentLimits(): array
    {
        return [
            'minimum' => [null, 100, 200],
            'below minimum' => [null, 99, 422],
            'provider maximum' => [null, 400_000_000, 200],
            'above provider maximum' => [null, 400_000_001, 422],
            'merchant maximum' => ['1340000', 134_000, 200],
            'above merchant maximum' => ['1340000', 134_001, 422],
            'non-multiple of ten is enforced in rial' => ['1340009', 134_001, 422],
            'configuration cannot raise provider cap' => ['4500000000', 400_000_001, 422],
            'invalid configuration' => ['unlimited', 134_000, 503],
        ];
    }

    #[DataProvider('paymentLimits')]
    public function test_validates_payment_in_rial_before_calling_zibal(?string $limit, int $amountToman, int $expectedStatus): void
    {
        config(['services.zibal.max_amount_rial' => $limit]);
        $order = $this->order();
        $order->update(['paying_amount' => $amountToman]);
        Http::fake(['*/v1/request' => Http::response(['result' => 100, 'trackId' => 12345])]);

        $this->actingAs($this->buyer)->postJson(route('ZibalPayPage', $order->id))->assertStatus($expectedStatus);
        if ($expectedStatus === 200) {
            Http::assertSent(fn ($request) => $request['amount'] === $amountToman * 10);
            $this->assertDatabaseHas('transactions', ['order_id' => $order->id, 'amount_rial' => $amountToman * 10]);
        } else {
            Http::assertNothingSent();
            $this->assertDatabaseCount('transactions', 0);
        }
    }
}
