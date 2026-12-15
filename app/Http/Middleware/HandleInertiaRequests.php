<?php

namespace App\Http\Middleware;

use App\Models\Category;
use App\Support\StorefrontSlug;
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
            'salesAssistantEnabled' => \App\Services\SalesAssistant\ChabokanChat::enabled(),
            ...(! $request->header('X-Inertia') && config('inertia.ssr.enabled') ? [
                'ziggy' => fn () => [
                    ...(new Ziggy)->toArray(),
                    'location' => $request->fullUrl(),
                ],
            ] : []),
            'site' => fn () => [
                'host' => $request->getHost(),
                'categories' => Category::where('is_active', true)->orderBy('name')->limit(100)->get(['id', 'name', 'slug'])
                    ->map(fn (Category $category) => ['slug' => StorefrontSlug::from($category->slug, $category->name)]
                        + $category->only(['id', 'name'])),
                'settings' => \App\Http\Resources\Home\IndexSettingResource::make(\App\Models\Setting::first() ?? new \App\Models\Setting),
                'NavSetting' => \App\Http\Resources\Home\NavigationSettingResource::collection(\App\Models\NavBarSetting::with('navItemSettingAttributes.attribute')->where('is_active', true)->orderBy('queue')->get()),
            ],
        ];
    }
}
