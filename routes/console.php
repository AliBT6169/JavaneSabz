<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();

\Illuminate\Support\Facades\Schedule::command('app:course-media-cleaner')->everyFiveMinutes();
\Illuminate\Support\Facades\Schedule::command('commerce:expire-reservations')->everyMinute()->withoutOverlapping();
