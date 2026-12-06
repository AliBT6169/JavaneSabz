<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

/** Record successful state changes only after the encompassing transaction commits. */
final class AuditLog
{
    public static function info(string $event, array $context): void
    {
        self::write('info', $event, $context);
    }

    public static function notice(string $event, array $context): void
    {
        self::write('notice', $event, $context);
    }

    public static function critical(string $event, array $context): void
    {
        self::write('critical', $event, $context);
    }

    private static function write(string $level, string $event, array $context): void
    {
        DB::afterCommit(static fn () => Log::log($level, $event, $context));
    }
}
