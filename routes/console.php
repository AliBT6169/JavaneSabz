<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();

\Illuminate\Support\Facades\Schedule::command('app:course-media-cleaner')->everyFiveMinutes();
\Illuminate\Support\Facades\Schedule::command('commerce:expire-reservations')->everyMinute()->withoutOverlapping();
\Illuminate\Support\Facades\Schedule::command('commerce:reconcile-zibal')->everyMinute()->withoutOverlapping();
\Illuminate\Support\Facades\Schedule::command('ops:backup --mysql-only')
    ->everySixHours()
    ->when(fn () => in_array(config('database.connections.'.config('database.default').'.driver'), ['mysql', 'mariadb'], true))
    ->withoutOverlapping();
