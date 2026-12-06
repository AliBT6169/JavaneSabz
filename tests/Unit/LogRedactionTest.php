<?php

namespace Tests\Unit;

use App\Logging\RedactSensitiveData;
use Monolog\Level;
use Monolog\LogRecord;
use PHPUnit\Framework\TestCase;

class LogRedactionTest extends TestCase
{
    public function test_credentials_and_exception_content_are_not_serialized(): void
    {
        $record = new LogRecord(new \DateTimeImmutable, 'test', Level::Error, 'SQL containing secret-123', ['order_id' => 42, 'exception' => new \RuntimeException('SQL secret-123'), 'password' => 'secret-123', 'nested' => ['mobile' => '09123456789', 'amount_rial' => 1000]], ['authorization' => 'secret-123']);
        $safe = (new RedactSensitiveData)($record);
        $json = json_encode($safe->toArray());
        $this->assertStringNotContainsString('secret-123', $json);
        $this->assertStringNotContainsString('09123456789', $json);
        $this->assertSame(42, $safe->context['order_id']);
        $this->assertSame(1000, $safe->context['nested']['amount_rial']);
        $this->assertSame(\RuntimeException::class, $safe->context['exception']['type']);
    }
}
