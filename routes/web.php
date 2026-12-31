<?php

use App\Http\Controllers\AddressController;
use App\Http\Controllers\AttributeController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\Home\CallToAdmin\CallToAdminController;
use App\Http\Controllers\IndexController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SalesAssistantController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\SitemapController;
use App\Models\AboutUsSetting;
use App\Models\Setting;
use App\Support\StorefrontSeo;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::controller(SitemapController::class)->withoutMiddleware('web')->group(function () {
    Route::get('/robots.txt', 'robots')->name('seo.robots');
    Route::get('/sitemap.xml', 'index')->name('seo.sitemap');
    Route::get('/sitemap-{section}-{page}.xml', 'show')
        ->where('page', '[1-9][0-9]{0,14}')
        ->name('seo.sitemap.section');
});

Route::controller(IndexController::class)->group(function () {
    Route::get('/', 'index')->name('index');
    Route::get('/وبلاگ', 'blogs')->name('blogs');
    Route::get('/وبلاگ/{id}-{slug}', 'blogShow')->whereNumber('id')->name('blogs.show');
});

Route::get('/درباره-جوانه-سبز', function () {
    $info = AboutUsSetting::first();

    $story = $info?->description;
    if (! $story || str_starts_with(trim($story), 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ')) {
        $story = Setting::first()?->about;
    }

    return Inertia::render('About-Us', [
        'info' => $info,
        'storeName' => StorefrontSeo::siteName(),
        'seo' => StorefrontSeo::page('دربارهٔ فروشگاه',
            StorefrontSeo::text($story) ?: 'معرفی فروشگاه جوانه سبز و راه‌های ارتباط با فروشگاه.',
            StorefrontSeo::url('about-us'), StorefrontSeo::image($info?->store_image ?: '/images/farm.jpg'), ['@type' => 'AboutPage']),
    ]);
})->name('about-us');

Route::controller(ProductController::class)->group(function () {
    Route::get('/محصولات', 'showAll')->name('products.showAll');
    Route::get('/محصولات/{id}-{slug}', 'show')->whereNumber('id')->name('ProductShow');
    Route::get('updateProductShow/{id}', 'getData')->name('getProductData');
});

Route::controller(SearchController::class)->group(function () {
    Route::get('/ProductSearch/{input?}', 'search')->name('ProductSearch');
    Route::get('/جستجو', 'searchPage')->name('searchPage');
});

Route::middleware('auth')->prefix('sales-assistant')->name('sales-assistant.')
    ->controller(SalesAssistantController::class)->group(function () {
        Route::get('/', 'show')->name('show');
        Route::get('/history', 'history')->middleware('throttle:30,1,sales-history')->name('history');
        Route::post('/messages', 'send')->middleware('throttle:sales-assistant-send')->name('send');
        Route::delete('/history', 'clear')->middleware('throttle:6,1,sales-clear')->name('clear');
    });

Route::controller(AddressController::class)->group(function () {
    Route::get('/cities/{city_id}', 'cities')->name('cities');
    Route::get('/getCities/{province_id}', 'getCities')->name('getCities');
});

Route::controller(CategoryController::class)->group(function () {
    Route::get('/دسته-بندی-محصولات-کشاورزی', 'show')->name('categories.show');
    Route::get('/دسته-بندی/{id}-{slug}', 'productShow')->whereNumber('id')->name('categories.products.show');
});

Route::controller(BrandController::class)->group(function () {
    Route::get('/برندهای-محصولات-کشاورزی', 'show')->name('brands.show');
    Route::get('/برند/{id}-{slug}', 'productsShow')->whereNumber('id')->name('brands.products.show');
});

Route::controller(AttributeController::class)->group(function () {
    Route::get('/مجموعه/{id}-{slug}', 'show')->whereNumber('id')->name('attributes.show');
});

Route::get('/حریم-خصوصی-و-امنیت', function () {
    return Inertia::render('PrivacyPolicy', [
        'seo' => StorefrontSeo::page('حریم خصوصی و امنیت', 'شیوهٔ جمع‌آوری، استفاده و نگهداری اطلاعات کاربران در فروشگاه جوانه سبز.',
            StorefrontSeo::url('privacy-policy')),
    ]);
})->name('privacy-policy');

Route::get('/شرایط-و-خدمات', function () {
    return Inertia::render('TermsConditions', [
        'seo' => StorefrontSeo::page('شرایط و خدمات', 'شرایط استفاده از فروشگاه جوانه سبز، ثبت سفارش، پرداخت و ارسال محصولات.',
            StorefrontSeo::url('terms-conditions')),
    ]);
})->name('terms-conditions');

Route::prefix('pay/')->name('pay.')->controller(PaymentController::class)->group(function () {
    Route::get('/Zibal', 'ZibalCallBack')->name('ZibalCallBack');
    Route::post('/torobpay/callback/{attempt}/{proof}', 'torobPayCallback')
        ->whereNumber('attempt')->where('proof', '[0-9a-f]{64}')
        ->withoutMiddleware(\Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class)
        ->name('torobpay.callback');
});

Route::prefix('courses')
    ->name('courses.')
    ->controller(CourseController::class)
    ->group(function () {
        Route::get('/', 'publicPages')->name('index');
        Route::get('/show/{id}', 'show')->name('show');
        Route::get('/increaseView{id}', 'increaseView')->name('increaseView');
    });

Route::post('TextToAdmin', [CallToAdminController::class, 'store'])->name('textToAdmin');
require __DIR__.'/auth.php';
