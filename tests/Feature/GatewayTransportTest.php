<?php

namespace Tests\Feature;

use App\Services\Gateways\SmsGateway;
use App\Services\Gateways\ZibalGateway;
use Illuminate\Support\Facades\Http;
use Symfony\Component\HttpKernel\Exception\ServiceUnavailableHttpException;
use Symfony\Component\Process\Process;
use Tests\TestCase;

class GatewayTransportTest extends TestCase
{
    private Process $server;

    private string $base;

    protected function setUp(): void
    {
        parent::setUp();
        $socket = stream_socket_server('tcp://127.0.0.1:0', $errno, $error);
        if (! $socket) {
            throw new \RuntimeException('Cannot bind local test server');
        }
        $address = stream_socket_get_name($socket, false);
        fclose($socket);
        $this->base = 'http://'.$address;
        $count = str_contains($this->name(), 'serializes') ? 2 : 1;
        $this->server = new Process(['node', base_path('tests/Fixtures/gateway-server.cjs'), substr(strrchr($address, ':'), 1), (string) $count], base_path(), timeout: 15);
        $this->server->start();
        $deadline = microtime(true) + 5;
        do {
            $ready = @stream_socket_client('tcp://'.$address, $errno, $error, 0.1);
            if ($ready) {
                fclose($ready);
                break;
            }
            usleep(10000);
        } while (microtime(true) < $deadline);
        if (! $ready) {
            throw new \RuntimeException('Local server did not start');
        }
        Http::allowStrayRequests();
        // All URLs are replaced with a loopback server and only fake credentials.
        config(['services.zibal.base_url' => $this->base, 'services.zibal.merchant' => 'local-test', 'services.sms.base_url' => $this->base, 'services.sms.username' => 'local-user', 'services.sms.password' => 'local-password', 'services.sms.from' => '300000']);
    }

    protected function tearDown(): void
    {
        // Server exits itself after the expected requests, including on Windows.
        if (isset($this->server)) {
            $this->server->wait();
        }
        parent::tearDown();
    }

    public function test_real_http_transport_serializes_json_and_form_encoded_unicode(): void
    {
        $response = app(ZibalGateway::class)->call('request', ['amount' => 1340000]);
        $this->assertSame(98765, $response['trackId']);
        $this->assertSame('123456789', app(SmsGateway::class)->send('09123456789', 'سلام'));
    }

    public function test_malformed_http_response_is_reported_as_retryable_unavailability(): void
    {
        $this->expectException(ServiceUnavailableHttpException::class);
        app(ZibalGateway::class)->call('verify', ['trackId' => 98765]);
    }

    public function test_network_timeout_is_bounded(): void
    {
        config(['services.zibal.base_url' => $this->base.'/slow', 'services.zibal.timeout' => 1]);
        $start = microtime(true);
        try {
            app(ZibalGateway::class)->call('request', ['amount' => 1340000]);
            $this->fail('Expected timeout');
        } catch (ServiceUnavailableHttpException) {
            $this->assertLessThan(3, microtime(true) - $start);
        }
    }
}
