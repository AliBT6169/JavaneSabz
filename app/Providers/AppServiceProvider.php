<?php

namespace App\Providers;

use App\Interfaces\EquipmentRepositoryInterface;
use App\Interfaces\smsRepositoryInterface;
use App\Repositories\EquipmentRepository;
use App\Repositories\NotificationRepository;
use App\Repositories\NotificationRepositoryInterface;
use App\Repositories\RateRepository;
use App\Repositories\RateRepositoryInterface;
use App\Repositories\SMSRepository;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {

        $this->app->bind(NotificationRepositoryInterface::class, NotificationRepository::class);
        $this->app->bind(RateRepositoryInterface::class, RateRepository::class);
        $this->app->bind(smsRepositoryInterface::class, SMSRepository::class);
        $this->app->bind(EquipmentRepositoryInterface::class, EquipmentRepository::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
        RateLimiter::for('sales-assistant-send', $this->salesAssistantLimits(...));
    }

    /** Limit bursts, daily per-account consumption, and aggregate provider traffic. */
    private function salesAssistantLimits(Request $request): array
    {
        $account = $request->user()?->id ?? $request->ip();

        return [
            Limit::perMinute(5)->by('minute:'.$account),
            Limit::perDay(max(1, config('sales-assistant.daily_per_account')))->by('day:'.$account),
            Limit::perMinute(max(1, config('sales-assistant.global_per_minute')))->by('all'),
        ];
    }
}
