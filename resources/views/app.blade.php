<!DOCTYPE html>
<html dir="rtl" lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="{{URL('images/default/logo.png')}}">
    <meta name="enamad" content="56204204"/>
    <meta name="business-profile-verification" content="zCRZU4pJNai9p_7312XPUecTkaVQim91gksl575SXxI">
    @if ($page['component'] === 'Index')
        <link rel="preload" as="image" href="/images/farm.webp" type="image/webp" fetchpriority="high">
    @endif
    <!-- Scripts -->
    @routes
    @vite(['resources/js/app.js', "resources/js/Pages/{$page['component']}.vue"])
    @inertiaHead
    @php($seo = $page['props']['seo'] ?? [])
    @if (empty($__inertiaSsrResponse))
        <title inertia>{{ $seo['fullTitle'] ?? config('app.name') }}</title>
    @endif
    @foreach ($seo['meta'] ?? ['robots' => 'noindex, follow'] as $name => $content)
        <meta data-storefront-seo name="{{ $name }}" content="{{ $content }}">
    @endforeach
    @foreach ($seo['openGraph'] ?? [] as $property => $content)
        <meta data-storefront-seo property="{{ $property }}" content="{{ $content }}">
    @endforeach
    @if (isset($seo['canonical']))
        <link data-storefront-seo rel="canonical" href="{{ $seo['canonical'] }}">
    @endif
    @if (isset($seo['schema']))
        <script data-storefront-seo type="application/ld+json">@json($seo['schema'], JSON_HEX_TAG | JSON_INVALID_UTF8_SUBSTITUTE)</script>
    @endif
</head>
<body dir="rtl" class="font-sans antialiased bg-slate-200 dark:bg-slate-800 duration-300 dark:text-white">
{{--<div id="loader" class="bg-gradient-to-r from-blue-200 to-red-200 size-40 fixed z-50 top-[calc(50vh-5rem)] left-[calc(50vw-5rem)] flex justify-center duration-500 items-center rounded-full animate-spin shadow-lg shadow-black/50--}}
{{--                    before:absolute before:size-full before:rounded-full before:border-l-[16px] before:border-t-[16px] before:border-defaultColor/60--}}
{{--                    after:absolute after:size-full after:rounded-full after:border-r-[16px] after:border-b-[16px] after:border-defaultColor5/60 "></div>--}}
@inertia
</body>

</html>
