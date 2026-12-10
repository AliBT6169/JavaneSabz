<?php

namespace Tests\Feature;

use App\Models\Course;
use App\Models\Gallery;
use App\Models\User;
use App\Services\CourseService;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Tests\Concerns\CommerceFixtures;
use Tests\TestCase;

class MediaAndCatalogTest extends TestCase
{
    use CommerceFixtures, DatabaseMigrations;

    private string $mediaRoot;

    protected function setUp(): void
    {
        parent::setUp();
        $this->initializeCommerce();
        $this->mediaRoot = storage_path('framework/testing/public-'.Str::uuid());
        File::ensureDirectoryExists($this->mediaRoot);
        $this->app->usePublicPath($this->mediaRoot);
    }

    protected function tearDown(): void
    {
        // This is a generated, checked test directory; never the application's public directory.
        if (isset($this->mediaRoot) && str_contains(str_replace('\\', '/', $this->mediaRoot), '/storage/framework/testing/public-')) {
            File::deleteDirectory($this->mediaRoot);
        }
        parent::tearDown();
    }

    private function admin(): User
    {
        return User::factory()->create(['is_admin' => true]);
    }

    private function upload(string $name, ?string $content = null): UploadedFile
    {
        $path = $this->mediaRoot.'/upload-'.Str::uuid();
        file_put_contents($path, $content ?? base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='));

        return new UploadedFile($path, $name, null, null, true);
    }

    public function test_svg_executable_extensions_and_type_mismatch_are_rejected(): void
    {
        $this->actingAs($this->admin())->postJson(route('admin.courses.addMedia'), ['file' => $this->upload('attack.svg', '<svg onload="alert(1)"></svg>'), 'type' => 'image'])->assertUnprocessable();
        $this->postJson(route('admin.courses.addMedia'), ['file' => $this->upload('photo.png'), 'type' => 'video'])->assertUnprocessable();
        $this->postJson(route('admin.courses.addMedia'), ['file' => $this->upload('photo.php'), 'type' => 'image'])->assertUnprocessable();
        $this->assertDatabaseCount('gallery', 0);
    }

    public function test_owned_media_can_be_claimed_but_other_admin_draft_cannot(): void
    {
        $owner = $this->admin();
        $this->actingAs($owner);
        $url = app(CourseService::class)->addMedia(['file' => $this->upload('photo.png'), 'type' => 'image']);
        $this->assertFileExists(public_path($url));
        $this->actingAs($this->admin())->postJson(route('admin.courses.store'), ['title' => 'Title', 'subject' => 'Subject', 'content' => '<img src="'.$url.'">', 'avatar' => $this->upload('avatar.png')])->assertUnprocessable();
        $this->assertDatabaseCount('courses', 0);
        $this->actingAs($owner)->postJson(route('admin.courses.store'), ['title' => 'Title', 'subject' => 'Subject', 'content' => '<p onclick="alert(1)">Hello</p><img src="'.$url.'">', 'avatar' => $this->upload('avatar.png')])->assertOk();
        $course = Course::firstOrFail();
        $this->assertStringNotContainsString('onclick', $course->getRawOriginal('content'));
        $this->assertDatabaseHas('gallery', ['media' => $url, 'gallery_id' => $course->id, 'is_temporary' => false]);
        $this->get(route('admin.courses.edit', $course->id))->assertOk();
        $this->putJson(route('admin.courses.update'), ['id' => $course->id, 'title' => 'Updated', 'subject' => 'Subject', 'content' => '<img src="'.$url.'">'])->assertOk();
        $this->assertSame('Updated', $course->fresh()->title);
    }

    public function test_cleaner_preserves_fresh_and_claimed_media_and_removes_only_expired_drafts(): void
    {
        $this->actingAs($this->admin());
        $old = app(CourseService::class)->addMedia(['file' => $this->upload('old.png'), 'type' => 'image']);
        $fresh = app(CourseService::class)->addMedia(['file' => $this->upload('fresh.png'), 'type' => 'image']);
        Gallery::where('media', $old)->update(['updated_at' => now()->subHours(25)]);
        $this->artisan('app:course-media-cleaner')->assertSuccessful();
        $this->assertFileDoesNotExist(public_path($old));
        $this->assertFileExists(public_path($fresh));
        $this->assertDatabaseCount('gallery', 1);
        $this->assertDatabaseHas('gallery', ['media' => $fresh]);
    }

    public function test_deleting_course_cleans_its_files_after_commit(): void
    {
        $this->actingAs($this->admin());
        $url = app(CourseService::class)->addMedia(['file' => $this->upload('content.png'), 'type' => 'image']);
        $course = app(CourseService::class)->save(['title' => 'T', 'subject' => 'S', 'content' => '<img src="'.$url.'">', 'avatar' => $this->upload('avatar.png')]);
        $avatar = $course->avatar;
        $this->delete(route('admin.courses.destroy', $course->id))->assertNoContent();
        $this->assertFileDoesNotExist(public_path($url));
        $this->assertFileDoesNotExist(public_path($avatar));
        $this->assertDatabaseCount('gallery', 0);
    }

    public function test_product_without_equipment_or_discount_is_atomic_and_has_correct_price(): void
    {
        $description = '<h2 style="text-align: center">Details</h2><p><strong>Safe description</strong><mark style="background-color: #fe0">Highlight</mark></p>'
            .'<table><tbody><tr><th>Size</th><td>Small</td></tr></tbody></table>';
        $data = ['name' => 'New Product', 'brand' => $this->variation->product->brand_id, 'category' => $this->variation->product->category_id, 'description' => $description.'<p style="position: fixed; background-color: url(https://example.test/a)"><script>bad()</script><span style="color: rgb(20, 90, 40)" onclick="bad()">Green</span></p>', 'is_active' => true, 'image' => $this->upload('new.png'), 'variation' => [['size' => 'small', 'weight' => 1, 'price' => 50000, 'quantity' => 2, 'off_sale' => null, 'is_active' => true, 'is_special' => false]]];
        $this->actingAs($this->admin())->postJson(route('admin.products.store'), $data)->assertCreated();
        $product = \App\Models\Product::where('name', 'New Product')->firstOrFail();
        $this->assertEquals(50000, $product->product_variations->first()->sale_price);
        $expected = $description.'<p><span style="color: rgb(20, 90, 40)">Green</span></p>';
        $this->assertSame($expected, $product->getRawOriginal('description'));
        $this->assertSame($expected, $product->description);
        $this->get(route('ProductShow', ['id' => $product->product_variations->first()->id, 'slug' => 'new-product']))
            ->assertInertia(fn (\Inertia\Testing\AssertableInertia $page) => $page->component('ProductShow')
                ->where('productData.data.description', $expected));
        $data['name'] = 'Should rollback';
        $data['variation'][0]['id'] = $this->variation->id;
        $data['image'] = $this->upload('rollback.png');
        $before = count(File::allFiles(public_path('images/products')));
        $this->postJson(route('admin.products.store'), $data)->assertNotFound();
        $this->assertDatabaseMissing('products', ['name' => 'Should rollback']);
        $this->assertCount($before, File::allFiles(public_path('images/products')));
    }
}
