<?php

namespace Tests\Feature;

use App\Services\StorefrontThumbnails;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Tests\TestCase;

class StorefrontThumbnailsTest extends TestCase
{
    public function test_it_generates_reusable_webp_thumbnails_for_existing_images(): void
    {
        $thumbnails = app(StorefrontThumbnails::class);
        if (! $thumbnails->available()) {
            $this->markTestSkipped('GD with WebP support is required.');
        }

        $originalPublicPath = public_path();
        $testPublicPath = storage_path('framework/testing/thumbnails-'.Str::uuid());
        $this->app->usePublicPath($testPublicPath);

        try {
            File::ensureDirectoryExists(public_path('images/categories'));
            $url = '/images/categories/legacy.jpg';
            $source = public_path(ltrim($url, '/'));
            imagejpeg(imagecreatetruecolor(822, 822), $source);
            $checksum = hash_file('sha256', $source);

            $this->assertNull($thumbnails->url($url));
            $this->artisan('storefront:thumbnails')->expectsOutput('Generated 1 storefront thumbnails.')->assertSuccessful();

            $thumbnail = $thumbnails->url($url);
            $this->assertStringStartsWith('/thumbnails/categories/legacy.jpg.webp?v=', $thumbnail);
            $size = getimagesize(public_path(ltrim(strtok($thumbnail, '?'), '/')));
            $this->assertSame([144, 144, IMAGETYPE_WEBP], array_slice($size, 0, 3));
            $this->assertSame($checksum, hash_file('sha256', $source));
            $this->assertSame(0, $thumbnails->generate());

            touch($source, time() + 1);
            clearstatcache();
            $this->assertNull($thumbnails->url($url));
            $this->assertNull($thumbnails->url('https://example.com/images/categories/legacy.jpg'));
            $this->assertNull($thumbnails->url('/images/categories/../legacy.jpg'));
        } finally {
            $this->app->usePublicPath($originalPublicPath);
            File::deleteDirectory($testPublicPath);
        }
    }
}
