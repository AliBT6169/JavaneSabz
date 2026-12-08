<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            ...(! $request->header('X-Inertia') && config('inertia.ssr.enabled') ? [
                'ziggy' => fn () => [
                    ...(new Ziggy)->toArray(),
                    'location' => $request->fullUrl(),
                ],
            ] : []),
            'site' => fn () => [
                'settings' => \App\Http\Resources\Home\IndexSettingResource::make(\App\Models\Setting::first() ?? new \App\Models\Setting),
                'NavSetting' => \App\Http\Resources\Home\NavigationSettingResource::collection(\App\Models\NavBarSetting::with('navItemSettingAttributes.attribute')->where('is_active', true)->orderBy('queue')->get()),
            ],
        ];
    }
}
