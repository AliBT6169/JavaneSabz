<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('storefront:thumbnails', function (\App\Services\StorefrontThumbnails $thumbnails) {
    if (! $thumbnails->available()) {
        $this->error('Thumbnail generation requires PHP GD with WebP support.');

        return 1;
    }

    $generated = $thumbnails->generate();
    $this->info("Generated {$generated} storefront thumbnails.");

    return 0;
})->purpose('Generate WebP thumbnails for existing storefront images');

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();

\Illuminate\Support\Facades\Schedule::command('app:course-media-cleaner')->everyFiveMinutes();
\Illuminate\Support\Facades\Schedule::command('storefront:thumbnails')
    ->hourly()
    ->when(fn () => app(\App\Services\StorefrontThumbnails::class)->available())
    ->withoutOverlapping();
\Illuminate\Support\Facades\Schedule::command('commerce:expire-reservations')->everyMinute()->withoutOverlapping();
\Illuminate\Support\Facades\Schedule::command('commerce:reconcile-zibal')->everyMinute()->withoutOverlapping();
\Illuminate\Support\Facades\Schedule::command('commerce:reconcile-torobpay')->everyMinute()->withoutOverlapping();
\Illuminate\Support\Facades\Schedule::command('ops:backup --mysql-only')
    ->everySixHours()
    ->when(fn () => in_array(config('database.connections.'.config('database.default').'.driver'), ['mysql', 'mariadb'], true))
    ->withoutOverlapping();
