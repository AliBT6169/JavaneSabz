<?php

namespace App\Logging;

use Monolog\LogRecord;

final class RedactSensitiveData
{
    public function __invoke(LogRecord $record): LogRecord
    {
        $context = $this->clean($record->context);
        // Throwable messages can embed SQL bindings, upstream URLs or response bodies.
        $message = isset($record->context['exception']) ? 'application.exception' : $record->message;

        return $record->with(message: $message, context: $context, extra: $this->clean($record->extra));
    }

    private function clean(array $data): array
    {
        foreach ($data as $key => $value) {
            if (preg_match('/password|secret|merchant|token|authorization|cookie|card|cellphone|mobile|recipient|email|address|body|payload|proof|^code$/i', (string) $key)) {
                $data[$key] = '[redacted]';
            } elseif ($value instanceof \Throwable) {
                $data[$key] = ['type' => $value::class, 'file' => $value->getFile(), 'line' => $value->getLine()];
            } elseif (is_array($value)) {
                $data[$key] = $this->clean($value);
            } elseif (is_object($value)) {
                $data[$key] = ['type' => $value::class];
            }
        }

        return $data;
    }
}
