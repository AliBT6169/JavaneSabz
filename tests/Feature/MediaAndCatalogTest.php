<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\Course;
use App\Models\Gallery;
use App\Models\Product;
use App\Models\User;
use App\Services\CourseService;
use App\Services\ProductResearch;
use App\Services\SalesAssistant\ChabokanChat;
use GuzzleHttp\Exception\ConnectException;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use PHPUnit\Framework\Attributes\TestWith;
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

    #[TestWith(['true', 1])]
    #[TestWith(['false', 0])]
    public function test_blog_can_be_created_with_status_from_the_admin_form(string $status, int $storedStatus): void
    {
        $this->actingAs($this->admin())->post(route('admin.blogs.store'), [
            'title' => 'Blog from the admin form',
            'icon' => $this->upload('blog.png'),
            'description' => str_repeat('Blog description. ', 15),
            'status' => $status,
        ], ['Accept' => 'application/json'])->assertOk();

        $this->assertDatabaseHas('blogs', ['title' => 'Blog from the admin form', 'status' => $storedStatus]);
    }

    #[TestWith([false, '0'])]
    #[TestWith([true, '1'])]
    public function test_blog_update_accepts_existing_or_new_image(bool $replaceImage, string $status): void
    {
        $admin = $this->admin();
        $originalPath = '/images/blogs/original.png';
        $this->upload('original.png')->move(public_path('images/blogs'), 'original.png');
        $blog = Blog::create([
            'user_id' => $admin->id,
            'title' => 'Original title',
            'slug' => 'original-title',
            'icon' => $originalPath,
            'description' => 'Original description',
            'status' => $status === '0',
        ]);

        $this->actingAs($admin)->post(route('admin.blogs.update'), [
            'id' => $blog->id,
            'title' => 'Updated title',
            'icon' => $replaceImage ? $this->upload('replacement.png') : $originalPath,
            'description' => str_repeat('Updated blog description. ', 10),
            'status' => $status,
        ], ['Accept' => 'application/json'])->assertOk();

        $blog->refresh();
        $this->assertSame('Updated title', $blog->title);
        $this->assertSame((int) $status, (int) $blog->status);
        $this->assertFileExists(public_path($blog->icon));

        if ($replaceImage) {
            $this->assertNotSame($originalPath, $blog->icon);
            $this->assertFileDoesNotExist(public_path($originalPath));
        } else {
            $this->assertSame($originalPath, $blog->icon);
        }
    }

    public function test_blog_inline_images_survive_create_edit_and_public_display(): void
    {
        $this->actingAs($this->admin());
        $text = str_repeat('Blog description. ', 15);
        $this->post(route('admin.blogs.store'), [
            'title' => 'Blog with inline images',
            'icon' => $this->upload('cover.png'),
            'description' => $text.'<img src="blog-inline-image:0" alt="First image">',
            'inline_images' => [$this->upload('blog-image.png')],
            'status' => '1',
        ], ['Accept' => 'application/json'])->assertOk();

        $blog = Blog::where('title', 'Blog with inline images')->firstOrFail();
        $firstImage = (new \Symfony\Component\DomCrawler\Crawler($blog->description))->filter('img')->attr('src');
        $this->assertStringStartsWith('/images/blogs/content/', $firstImage);
        $this->assertFileExists(public_path($firstImage));
        $this->assertFileExists(public_path($blog->icon));

        $changed = $this->post(route('admin.blogs.update'), [
            'id' => $blog->id,
            'title' => $blog->title,
            'icon' => $blog->icon,
            'description' => $blog->description.'<img src="blog-inline-image:0" alt="New image">',
            'inline_images' => [$this->upload('blog-image.png')],
            'status' => '1',
        ], ['Accept' => 'application/json'])->assertOk();

        $description = $blog->fresh()->description;
        $images = (new \Symfony\Component\DomCrawler\Crawler($description))->filter('img');
        $this->assertSame($firstImage, $images->first()->attr('src'));
        $secondImage = $images->last()->attr('src');
        $this->assertNotSame($firstImage, $secondImage);
        $this->assertFileExists(public_path($secondImage));
        $changed->assertJsonPath('data', $description);
        $this->get(route('blogs.show', ['id' => $blog->id, 'slug' => 'blog-with-inline-images']))
            ->assertOk()
            ->assertInertia(fn (\Inertia\Testing\AssertableInertia $page) => $page
                ->component('BlogShow')->where('blog.data.description', $description));
    }

    public function test_missing_inline_image_rolls_back_other_image_uploads(): void
    {
        $this->actingAs($this->admin())->post(route('admin.blogs.store'), [
            'title' => 'Blog with missing image',
            'icon' => $this->upload('cover.png'),
            'description' => str_repeat('Blog description. ', 15).'<img src="blog-inline-image:0"><img src="blog-inline-image:1">',
            'inline_images' => [$this->upload('inline.png')],
            'status' => '1',
        ], ['Accept' => 'application/json'])->assertUnprocessable()->assertJsonValidationErrors('description');

        $this->assertDatabaseCount('blogs', 0);
        $this->assertSame([], File::files(public_path('images/blogs/content')));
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

    public function test_product_research_is_admin_only_and_creates_nothing_until_final_submission(): void
    {
        config(['sales-assistant.search_key' => null, 'sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $source = 'https://manufacturer.example/precision-pruner';
        Http::fake([
            ChabokanChat::URL => Http::response(['choices' => [['message' => [
                'content' => 'تیغهٔ فولادی برای هرس [1][2]',
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Manufacturer specifications', 'url' => $source]],
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Unsafe link', 'url' => 'javascript:alert(1)']],
                ],
            ]]]]),
        ]);
        $input = ['name' => 'Manufacturer Precision Model PX-100 Garden Pruning Shears', 'size' => '20 cm'];

        $this->actingAs(User::factory()->create())->postJson(route('admin.products.research'), $input)->assertNotFound();
        $this->postJson(route('admin.products.store'), $input)->assertNotFound();
        Http::assertNothingSent();

        $this->actingAs($this->admin())->postJson(route('admin.products.research'), $input)
            ->assertOk()->assertJsonPath('description', 'تیغهٔ فولادی برای هرس')
            ->assertJsonCount(1, 'sources')->assertJsonPath('sources.0.url', $source);
        Http::assertSentCount(1);
        Http::assertSent(fn ($request) => $request->url() === ChabokanChat::URL
            && $request->hasHeader('Authorization', 'Bearer fake-ai')
            && $request['model'] === ProductResearch::MODEL);
        $this->assertDatabaseMissing('products', ['name' => $input['name']]);
        $this->assertDirectoryDoesNotExist(public_path('images/products'));

        $this->postJson(route('admin.products.store'), [
            'name' => $input['name'],
            'image' => $this->upload('cover.png'),
            'brand' => $this->variation->product->brand_id,
            'category' => $this->variation->product->category_id,
            'description' => '<p>توضیحات تأییدشدهٔ مدیر</p>',
            'is_active' => false,
            'variation' => [[
                'size' => $input['size'], 'weight' => 0.4, 'quantity' => 0, 'price' => 50000,
                'is_active' => true, 'is_special' => false,
                'image' => [$this->upload('cover.png'), $this->upload('detail.png')],
            ]],
        ])->assertCreated();

        $product = Product::where('name', $input['name'])->firstOrFail();
        $this->assertFalse((bool) $product->is_active);
        $this->assertSame('<p>توضیحات تأییدشدهٔ مدیر</p>', $product->getRawOriginal('description'));
        $this->assertFileExists(public_path($product->primary_image));
        $variation = $product->product_variations()->sole();
        $this->assertEquals(0, $variation->quantity);
        $this->assertSame($input['size'], $variation->value);
        $this->assertCount(2, $variation->gallery);

        $this->get(route('admin.products.index'))->assertInertia(fn (\Inertia\Testing\AssertableInertia $page) => $page
            ->component('Admin/pages/Products/index')
            ->has('products.data.0', fn (\Inertia\Testing\AssertableInertia $row) => $row
                ->where('id', $product->id)
                ->where('variations.0.value', $input['size'])
                ->missing('description')
                ->missing('equipments')
                ->missing('variations.0.images')
                ->etc()));
        $this->getJson(route('admin.products.search', ['name' => 'PX-100']))
            ->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $product->id)
            ->assertJsonMissingPath('data.0.description');
    }

    public function test_archived_product_name_can_be_reused_but_a_catalog_duplicate_is_rejected(): void
    {
        $archived = $this->variation->product;
        $archived->delete();

        config(['sales-assistant.search_key' => null, 'sales-assistant.api_key' => 'fake-ai']);
        Http::fake([ChabokanChat::URL => Http::response(['choices' => [['message' => [
            'content' => json_encode(['sections' => ['introduction' => 'تیغهٔ فولادی برای هرس']]),
        ]]]])]);

        $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => $archived->name,
            'size' => '20 cm',
            'source_text' => 'تیغهٔ فولادی برای هرس',
        ])->assertOk();

        $data = [
            'name' => $archived->name,
            'image' => $this->upload('replacement.png'),
            'brand' => $archived->brand_id,
            'category' => $archived->category_id,
            'description' => '<p>توضیحات تأییدشدهٔ مدیر</p>',
            'is_active' => false,
            'variation' => [[
                'size' => '20 cm', 'weight' => 0.4, 'quantity' => 0, 'price' => 50000,
                'is_active' => true, 'is_special' => false,
            ]],
        ];
        $this->postJson(route('admin.products.store'), $data)->assertCreated();
        $replacement = Product::where('name', $archived->name)->sole();
        $this->assertNotSame($archived->id, $replacement->id);
        $this->assertNotSame($archived->slug, $replacement->slug);
        $this->assertSame($archived->slug, Product::onlyTrashed()->findOrFail($archived->id)->slug);
        $data['image'] = $this->upload('duplicate.png');
        $this->postJson(route('admin.products.store'), $data)->assertUnprocessable()->assertJsonValidationErrors('name');
    }

    public function test_product_research_requires_search_configuration_and_matching_evidence(): void
    {
        config(['sales-assistant.search_key' => null, 'sales-assistant.api_key' => null]);
        Http::preventStrayRequests();
        $input = ['name' => 'Unidentified product', 'size' => 'small'];
        $this->actingAs($this->admin())->postJson(route('admin.products.research'), $input)->assertServiceUnavailable();
        Http::assertNothingSent();

        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::fake([ChabokanChat::URL => Http::response(['choices' => [['message' => [
            'content' => 'Some uncited description',
        ]]]])]);
        $this->postJson(route('admin.products.research'), $input)->assertUnprocessable()->assertJsonValidationErrors('name');
        Http::assertSentCount(1);
        $this->assertDatabaseMissing('products', ['name' => $input['name']]);
    }

    public function test_product_research_explains_chabokan_access_denial(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        Http::fake([ChabokanChat::URL => Http::response(['error' => ['message' => 'upstream detail']], 403)]);

        $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'Precision pruner',
            'size' => '20 cm',
        ])->assertServiceUnavailable()->assertJsonPath(
            'message',
            'چابکان دسترسی کلید فعلی به مدل تحقیق محصول را نپذیرفت.',
        );
        Http::assertSentCount(1);
    }

    public function test_product_research_translates_a_sourced_non_persian_draft(): void
    {
        config(['sales-assistant.search_key' => null, 'sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $source = 'https://manufacturer.example/pruner';
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => [
                'content' => 'Steel blade for pruning. [1]',
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Manufacturer specifications', 'url' => $source]],
                ],
            ]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['description' => 'تیغهٔ فولادی برای هرس.'])]]]])]);

        $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'Precision pruner',
            'size' => '20 cm',
        ])->assertOk()->assertJsonPath('description', 'تیغهٔ فولادی برای هرس.')
            ->assertJsonPath('sources.0.url', $source);
        Http::assertSentCount(2);
    }

    public function test_product_research_rejects_a_near_match_and_accepts_supplied_product_evidence(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $source = 'https://distributor.example/fertilizer-gold';
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => [
                'content' => 'نزدیک‌ترین تطبیق یک حشره‌کش است. [1]',
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Different product', 'url' => 'https://example.test/other-product']],
                ],
            ]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع گلد در بستهٔ یک‌لیتری عرضه می‌شود.',
                'analysis' => "| عنصر | درصد حجمی | درصد وزنی |\n| --- | --- | --- |\n| نیتروژن کل | ۲۰ | ۱۳٫۲ |",
                'usage' => "| محصول | آبیاری |\n| --- | --- |\n| غلات | ۳ تا ۵ لیتر در هکتار |",
                'precautions' => 'پیش از اختلاط آزمون جار انجام شود.',
            ]])]]]])]);

        $input = ['name' => 'گستر 20 طلایی', 'size' => '1 لیتر'];
        $this->actingAs($this->admin())->postJson(route('admin.products.research'), $input)
            ->assertUnprocessable()->assertJsonValidationErrors('name');

        $draft = $this->postJson(route('admin.products.research'), $input + [
            'source_text' => 'کود مایع ۲۰-۲۰-۲۰ گلد گستر، بستهٔ یک‌لیتری. برچسب: نیتروژن کل ۲۰ درصد حجمی، ۱۳٫۲ درصد وزنی. آبیاری غلات ۳ تا ۵ لیتر در هکتار. پیش از اختلاط آزمون جار انجام شود.',
            'source_url' => $source,
        ])->assertOk()->assertJsonPath('source_type', 'provided')->assertJsonPath('sources.0.url', $source);
        $html = $draft->json('description_html');
        $this->assertSame(4, substr_count($html, '<h2>'));
        $this->assertSame(2, substr_count($html, '<table>'));
        $this->assertStringContainsString('<td>۱۳٫۲</td>', $html);
        $this->assertStringContainsString('<td>۳ تا ۵ لیتر در هکتار</td>', $html);
        $this->assertStringNotContainsString('در اطلاعات موجود مشخص نشده است.', $html);
        $this->assertContains('کشور و شرکت تولیدکننده', $draft->json('missing_sections'));
        Http::assertSentCount(2);
        $this->assertDatabaseMissing('products', ['name' => $input['name']]);
    }

    public function test_single_percentage_label_is_rendered_even_when_the_generated_analysis_has_no_table(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::fake([ChabokanChat::URL => Http::response(['choices' => [['message' => [
            'content' => json_encode(['sections' => [
                'introduction' => 'کود محلول در آب گستر فرمولی با فسفر بالا برای برنامه تغذیه گیاه است.',
                'analysis' => 'آنالیز ضمانت‌شده:',
                'usage' => null,
            ]]),
        ]]]])]);

        $response = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'گستر 5-50-20',
            'size' => '۲ کیلوگرم',
            'source_text' => "گستر، کود کامل محلول در آب\n\n| عنصر | درصد |\n| --- | --- |\n| نیتروژن کل | ۵٪ |\n| فسفر قابل استفاده | ۵۰٪ |\n| پتاسیم محلول در آب | ۲۰٪ |",
        ])->assertOk();

        $html = $response->json('description_html');
        $this->assertSame(1, substr_count($html, '<table>'));
        $this->assertStringContainsString('<td>۵۰٪</td>', $html);
        $this->assertStringNotContainsString('آنالیز ضمانت‌شده:', $html);
        $this->assertStringNotContainsString('<h2>نحوه مصرف</h2>', $html);
        $this->assertContains('نحوه مصرف', $response->json('missing_sections'));
    }

    public function test_admin_can_extract_product_identity_and_prepare_a_draft_from_label_photos(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $label = ['name' => 'کود گستر طلایی', 'brand' => 'گستر / GOSTAR', 'registration' => '۰۱۲۳۴', 'size' => '۱ لیتر', 'label_text' => 'کود مایع گستر طلایی، حاوی ریزمغذی‌ها.', 'declared_analysis' => null];
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => json_encode($label)]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع گستر طلایی در بسته‌بندی یک‌لیتری عرضه می‌شود.',
            ]])]]]])]);
        $route = route('admin.products.read-label');

        $this->actingAs(User::factory()->create())->postJson($route, ['photos' => [$this->upload('front.png')]])
            ->assertNotFound();
        $this->actingAs($this->admin())->postJson($route)->assertUnprocessable()->assertJsonValidationErrors('photos');
        Http::assertNothingSent();

        $this->postJson($route, ['photos' => [$this->upload('front.png'), $this->upload('back.png')]])
            ->assertOk()->assertExactJson($label + ['analysis_region' => null]);
        Http::assertSent(fn ($request) => $request->hasHeader('Authorization', 'Bearer fake-ai')
            && str_starts_with($request['messages'][1]['content'][1]['image_url']['url'] ?? '', 'data:image/png;base64,')
            && str_starts_with($request['messages'][1]['content'][2]['image_url']['url'] ?? '', 'data:image/png;base64,'));

        $this->postJson(route('admin.products.research'), [
            'name' => $label['name'], 'size' => $label['size'], 'source_text' => $label['label_text'],
        ])->assertOk()->assertJsonPath('source_type', 'provided');
        Http::assertSentCount(2);
        $this->assertDatabaseMissing('products', ['name' => $label['name']]);
        $this->assertDirectoryDoesNotExist(public_path('images/products'));
    }

    public function test_an_unreadable_product_label_returns_an_actionable_error(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        Http::fake([ChabokanChat::URL => Http::response(['choices' => [['message' => ['content' => json_encode([
            'name' => null, 'size' => null, 'label_text' => null,
        ])]]]])]);

        $this->actingAs($this->admin())->postJson(route('admin.products.read-label'), ['photos' => [$this->upload('label.png')]])
            ->assertUnprocessable()->assertJsonValidationErrors('photos');
        Http::assertSentCount(1);
    }

    public function test_label_timeout_uses_the_image_budget_and_allows_a_retry(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai', 'sales-assistant.timeout' => 28]);
        Http::preventStrayRequests();
        $attempt = 0;
        Http::fake([ChabokanChat::URL => function ($request, $options) use (&$attempt) {
            $this->assertEquals(45, $options['timeout']);
            $this->assertSame(6, $options['connect_timeout']);
            if (++$attempt === 1) {
                throw new ConnectException('Private transport details', $request->toPsrRequest(), null, ['errno' => 28]);
            }

            return Http::response(['choices' => [['message' => ['content' => json_encode(['name' => 'Sample label'])]]]]);
        }]);

        $route = route('admin.products.read-label');
        $this->actingAs($this->admin())->postJson($route, ['photos' => [$this->upload('label.png')]])
            ->assertStatus(504)->assertDontSee('Private transport details');
        $this->postJson($route, ['photos' => [$this->upload('label.png')]])
            ->assertOk()->assertJsonPath('name', 'Sample label');
        $this->assertSame(2, $attempt);
    }

    public function test_product_label_supports_a_focused_analysis_read(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $region = ['photo_index' => 1, 'left' => 392, 'top' => 630, 'right' => 610, 'bottom' => 785];
        $analysis = "| عنصر | %w/w | %w/v |\n| --- | --- | --- |\n| نیتروژن | ۱۳٫۲ | ۲۰ |";
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => json_encode([
                'name' => 'گستر ۲۰ طلایی', 'label_text' => 'جدول آنالیز: اعداد ناخوانا', 'analysis_region' => $region,
            ])]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['analysis_text' => $analysis])]]]])]);

        $route = route('admin.products.read-label');
        $this->actingAs($this->admin())->postJson($route, ['photos' => [$this->upload('front.png'), $this->upload('back.png')]])
            ->assertOk()->assertJsonPath('analysis_region', $region);
        $this->postJson($route, ['focus' => 'analysis', 'photos' => [$this->upload('crop.png')]])
            ->assertOk()->assertExactJson(['analysis_text' => $analysis]);
        Http::assertSent(fn ($request) => ($request['messages'][1]['content'][1]['image_url']['detail'] ?? null) === 'high');
    }

    public function test_unreadable_analysis_uses_matching_web_evidence_when_available(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $source = 'https://manufacturer.example/gostar-gold';
        $catalog = 'https://manufacturer.example/gostar-catalog';
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => [
                'content' => "PARTIAL\nنیتروژن: ۲۰ درصد وزنی/حجمی. [1]\nدرصد وزنی ناخوانا.",
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Manufacturer catalog', 'url' => $catalog]],
                ],
            ]]]])
            ->push(['choices' => [['message' => [
                'content' => 'نیتروژن: ۱۳٫۲ درصد وزنی. [۱، ۲]',
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Manufacturer label', 'url' => $source]],
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Matching duplicate', 'url' => $source]],
                ],
            ]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع گستر طلایی',
                'analysis' => 'نیتروژن: ۱۳٫۲ درصد وزنی طبق برگهٔ تولیدکننده.',
            ]])]]]])]);

        $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'گستر ۲۰ طلایی', 'size' => '۱ لیتر', 'source_text' => 'آنالیز ضمانت‌شده: نیتروژن ناخوانا',
        ])->assertOk()->assertJsonPath('source_type', 'combined')
            ->assertJsonPath('lookup_status', 'found')->assertJsonPath('sources.0.url', $catalog)
            ->assertJsonPath('sources.1.url', $source);
        Http::assertSentCount(3);
        Http::assertSent(fn ($request) => str_contains($request['messages'][1]['content'] ?? '', '۱۳٫۲ درصد وزنی'));
    }

    public function test_unreadable_details_first_seen_in_a_draft_are_researched_and_patched(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $source = 'https://manufacturer.example/label';
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع یک‌لیتری گستر.',
                'manufacturer' => 'نام تولیدکننده ناخوانا است.',
                'usage' => 'روش مصرف در عکس مشخص نشده است.',
            ]])]]]])
            ->push(['choices' => [['message' => [
                'content' => 'تولیدکننده شرکت نمونه است. [1]',
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Manufacturer label', 'url' => $source]],
                ],
            ]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'این بخش در جست‌وجو بازنویسی شده است.',
                'manufacturer' => 'طبق برگهٔ شرکت، تولیدکننده شرکت نمونه است.',
                'usage' => 'روش مصرف هنوز مشخص نشده است.',
            ]])]]]])]);

        $response = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'کود مایع گستر', 'size' => '۱ لیتر', 'source_text' => 'روی برچسب: کود مایع، حجم ۱ لیتر.',
        ])->assertOk()->assertJsonPath('lookup_status', 'found')->assertJsonPath('sources.0.url', $source);

        $this->assertStringContainsString('کود مایع یک‌لیتری گستر.', $response->json('description'));
        $this->assertStringContainsString('تولیدکننده شرکت نمونه است.', $response->json('description'));
        $this->assertStringContainsString('روش مصرف هنوز مشخص نشده است.', $response->json('description'));
        $this->assertStringNotContainsString('بازنویسی شده است', $response->json('description'));
        Http::assertSentCount(3);
    }

    public function test_no_matching_web_source_preserves_unreadable_fields(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع نمونه.',
                'analysis' => 'درصد مادهٔ آلی در برچسب ناخوانا است.',
            ]])]]]])]);

        $response = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'کود مایع نمونه', 'size' => '۱ لیتر', 'source_text' => 'کود مایع. درصد مادهٔ آلی ناخوانا است.',
        ])->assertOk()->assertJsonPath('lookup_status', 'no_match')->assertJsonCount(0, 'sources');
        $this->assertStringContainsString('درصد مادهٔ آلی در برچسب ناخوانا است.', $response->json('description'));
        Http::assertSentCount(3);
    }

    public function test_product_analysis_renders_one_table_and_rejects_conflicting_ingredient_readings(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $label = <<<'LABEL'
کود مایع، بستهٔ یک‌لیتری

| عنصر | %w/w | %w/v |
|---|---|---|
| اسید آمینه کل (نمای کلی برچسب) | ۳۷٪ | ۳۲٪ |
| اسید آمینه آزاد (نمای کلی برچسب) | ناخوانا | ۳۰٪ |
| اسید استیک کل (بازخوانی نزدیک) | ناخوانا | ناخوانا |
| اسید استیک آزاد (بازخوانی نزدیک) | ناخوانا | ناخوانا |
| نیتروژن کل | ۱۰٪ | ۱۲٪ |
| کربن آلی (نمای کلی برچسب) | ۱۵/۵٪ | ۲۰٪ |
| ماده آلی (بازخوانی نزدیک) | ۱۶٫۵٪ | ۲۰٪ |
LABEL;
        $official = 'https://manufacturer.example/official-label';
        $officialReading = ['choices' => [['message' => [
            'content' => "| محصول | برند | عنصر | مبنا | درصد | منبع |\n|---|---|---|---|---|---|\n| کود مایع نمونه | نمونه | اسید آمینه آزاد | w/v | ۳۰٪ | [1] |",
            'annotations' => [
                ['type' => 'url_citation', 'url_citation' => ['title' => 'Official analysis', 'url' => $official]],
            ],
        ]]]];
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push($officialReading)
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push($officialReading)
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع در بستهٔ یک‌لیتری.',
                'analysis' => "| عنصر | %w/v | %w/w |\n|---|---|---|\n| نیتروژن کل | ۱۹٪ | ۱۴٪ |\n| اسید آمینه آزاد | ۳۰٪ | ناخوانا |\n| اسید استیک کل | ۳٪ | ۲٪ |\n| ماده آلی | ۲۰٪ | ۱۶٫۵٪ |",
            ]])]]]])]);

        $draft = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'کود مایع نمونه', 'source_brand' => 'نمونه', 'size' => '۱ لیتر', 'source_text' => $label,
        ])->assertOk()->assertJsonPath('sources.0.url', $official)->json('description');

        $this->assertSame(1, substr_count($draft, '| عنصر | %w/w | %w/v |'));
        $this->assertStringContainsString('| اسید آمینه آزاد | نیازمند تأیید | ۳۰٪ |', $draft);
        $this->assertStringContainsString('| نیتروژن کل | ۱۰٪ | ۱۲٪ |', $draft);
        $this->assertStringContainsString('| کربن آلی | نیازمند تأیید | نیازمند تأیید |', $draft);
        $this->assertStringNotContainsString('اسید استیک', $draft);
        $this->assertStringNotContainsString('ماده آلی', $draft);
        $this->assertStringNotContainsString('۳۷٪', $draft);
    }

    public function test_unreadable_closeup_keeps_the_overview_value_but_a_conflicting_reading_does_not(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $label = <<<'LABEL'
کود مایع، بستهٔ یک‌لیتری

| عنصر | %w/w | %w/v |
|---|---|---|
| اسید آمینه کل | ۳۷٪ | ۳۲٪ |
| اسید آمینه آزاد | ۲۴٪ | ۳۰٪ |
| نیتروژن کل | ۱۰٪ | ۱۲٪ |
| ماده آلی | ۱۶٫۵٪ | ۲۰٪ |

### بازخوانی جدول آنالیز از نمای نزدیک

| عنصر | درصد وزنی/حجمی | درصد وزنی |
|---|---|---|
| اسید آمینه کل | ۳۳٪ | نیازمند تأیید |
| اسید آمینه آزاد | ناخوانا | ۲۴٪ |
| نیتروژن کل | ناخوانا | ۱۰٪ |
LABEL;
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع در بستهٔ یک‌لیتری.',
            ]])]]]])]);

        $draft = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'کود مایع نمونه', 'size' => '۱ لیتر', 'source_text' => $label,
        ])->assertOk()->assertJsonPath('lookup_status', 'no_match')->json('description');

        $this->assertStringContainsString('| اسید آمینه کل | نیازمند تأیید | نیازمند تأیید |', $draft);
        $this->assertStringContainsString('| اسید آمینه آزاد | ۲۴٪ | ۳۰٪ |', $draft);
        $this->assertStringContainsString('| نیتروژن کل | ۱۰٪ | ۱۲٪ |', $draft);
        $this->assertStringContainsString('| ماده آلی | ۱۶٫۵٪ | ۲۰٪ |', $draft);
        Http::assertSentCount(3);
    }

    public function test_analysis_looks_up_each_missing_basis_by_label_brand_and_exact_variant(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $source = 'https://maker.example/aminototal-24';
        $headers = "| محصول | برند | عنصر | مبنا | درصد | منبع |\n|---|---|---|---|---|---|";
        $citations = [
            ['type' => 'url_citation', 'url_citation' => ['title' => 'Product specification', 'url' => $source]],
        ];
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => [
                'content' => $headers."\n| AMINOTOTAL 24 | G&G | اسید آمینه آزاد | w/w | ۲۴٪ | [1] |\n| AMINOTOTAL 24 Plus | G&G | اسید آمینه آزاد | w/v | ۳۵٪ | [1] |\n| AMINOTOTAL 24 | برند دیگر | اسید آمینه آزاد | w/v | ۳۴٪ | [1] |\n| AMINOTOTAL 24 | G&G | اسید آمینه آزاد | w/v | ۳۳٪ | [9] |",
                'annotations' => $citations,
            ]]]])
            ->push(['choices' => [['message' => [
                'content' => $headers."\n| AMINOTOTAL 24 | G&G | اسید آمینه آزاد | w/v | ۳۰٪ | [۱] |",
                'annotations' => $citations,
            ]]]])
            ->push(['choices' => [['message' => [
                'content' => $headers."\n| AMINOTOTAL 24 | G&G | اسید آمینه آزاد | w/w | ۲۴٪ | [1] |",
                'annotations' => [
                    ['type' => 'url_citation', 'url_citation' => ['title' => 'Product specification', 'url' => $source.'/#analysis']],
                ],
            ]]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع در بستهٔ یک‌لیتری.',
            ]])]]]])]);

        $draft = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'AMINOTOTAL 24 G&G', 'source_brand' => 'جی اند جی / G&G', 'size' => '۱ لیتر',
            'source_text' => "کود مایع.\n\n| عنصر | %w/w | %w/v |\n|---|---|---|\n| اسید آمینه آزاد | نیازمند تأیید | نیازمند تأیید |\n| نیتروژن کل | ۷٪ | ۸٪ |",
        ])->assertOk()->assertJsonPath('analysis_lookup', ['total' => 2, 'remaining' => 1])
            ->assertJsonPath('sources.0.url', $source)->json('description');

        $this->assertStringContainsString('| اسید آمینه آزاد | ۲۴٪ | نیازمند تأیید |', $draft);
        $this->assertStringContainsString('| نیتروژن کل | ۷٪ | ۸٪ |', $draft);
        Http::assertSentCount(4);
        $requests = Http::recorded();
        foreach ([0 => ['w/w', 'w/v'], 1 => ['w/v']] as $index => $bases) {
            $input = json_decode(str($requests[$index][0]['messages'][1]['content'])->after("\n"), true);
            $this->assertSame('جی اند جی / G&G', $input['brand']);
            $this->assertSame('AMINOTOTAL 24 G&G', $input['name']);
            $this->assertSame($bases, array_column($input['requested_cells'], 'basis'));
        }
        $confirmation = json_decode(str($requests[2][0]['messages'][1]['content'])->after("\n"), true);
        $this->assertSame([$source], $confirmation['source_pages']);
        $this->assertArrayNotHasKey('requested_cells', $confirmation);
    }

    public function test_a_printed_front_claim_fills_the_matching_basis_before_registration_lookup(): void
    {
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::preventStrayRequests();
        $label = <<<'LABEL'
کود اسید آمینهٔ مایع گستر

| عنصر | %w/w | %w/v |
|---|---|---|
| اسید آمینه کل | ۲۷٪ | ۳۳٪ |
| اسید آمینه آزاد | نیازمند تأیید | نیازمند تأیید |
| نیتروژن کل | ۱۰٪ | نیازمند تأیید |
| ماده آلی | نیازمند تأیید | ۲۰٪ |

### مقادیر صریح روی بسته

| عنصر | %w/w | %w/v |
|---|---|---|
| اسید آمینه آزاد | | ۳۰٪ |
LABEL;
        Http::fake([ChabokanChat::URL => Http::sequence()
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push(['choices' => [['message' => ['content' => 'NO_MATCH']]]])
            ->push(['choices' => [['message' => ['content' => json_encode(['sections' => [
                'introduction' => 'کود مایع گستر.',
            ]])]]]])]);

        $draft = $this->actingAs($this->admin())->postJson(route('admin.products.research'), [
            'name' => 'اسید آمینه گستر', 'source_brand' => 'GOSTAR', 'source_registration' => '۰۴۷۸۶',
            'size' => '۱ لیتر', 'source_text' => $label,
        ])->assertOk()->assertJsonPath('analysis_lookup', ['total' => 3, 'remaining' => 3])->json('description');

        $this->assertStringContainsString('| اسید آمینه آزاد | نیازمند تأیید | ۳۰٪ |', $draft);
        $requests = Http::recorded();
        foreach ([0, 1] as $index) {
            $input = json_decode(str($requests[$index][0]['messages'][1]['content'])->after("\n"), true);
            $this->assertSame('۰۴۷۸۶', $input['registration']);
            $this->assertSame('GOSTAR', $input['brand']);
            $this->assertNotContains(['ingredient' => 'اسید آمینه آزاد', 'basis' => 'w/v'], $input['requested_cells']);
        }
    }

    public function test_unmatched_photo_hashes_require_ocr_and_supplied_label_analysis_is_preserved(): void
    {
        config(['sales-assistant.api_key' => null]);
        Http::preventStrayRequests();
        $this->actingAs($this->admin())->postJson(route('admin.products.read-label'), [
            'photos' => [$this->upload('compressed-front.png'), $this->upload('compressed-table.png')],
            'original_hashes' => [str_repeat('a', 64), str_repeat('b', 64)],
        ])->assertServiceUnavailable();
        Http::assertNothingSent();

        $label = <<<'LABEL'
کود اسید آمینه گستر، بطری یک‌لیتری.

| عنصر | %w/w | %w/v |
|---|---|---|
| اسید آمینه کل | ۲۷٪ | ۳۳٪ |
| اسید آمینه آزاد | ۲۶٪ | ۳۰٪ |
| نیتروژن کل | ۱۰٪ | ۱۲٪ |
| ماده آلی | ۱۶٫۵٪ | ۲۰٪ |
LABEL;
        config(['sales-assistant.api_key' => 'fake-ai']);
        Http::fake([ChabokanChat::URL => Http::response(['choices' => [['message' => ['content' => json_encode([
            'sections' => [
                'introduction' => 'اسید آمینه گستر، بطری یک‌لیتری.',
                'components' => "اسیدهای آمینه با منشأ گیاهی.\n\n| عنصر | %w/w | %w/v |\n|---|---|---|\n| نیتروژن کل | ۱۰٪ | ۱۲٪ |",
            ],
        ])]]]])]);
        $draft = $this->postJson(route('admin.products.research'), [
            'name' => 'اسید آمینه گستر', 'size' => '۱ لیتر', 'source_text' => $label,
        ])->assertOk()->assertJsonPath('analysis_lookup', null)->json('description');
        $this->assertStringContainsString('| اسید آمینه کل | ۲۷٪ | ۳۳٪ |', $draft);
        $this->assertStringContainsString('| اسید آمینه آزاد | ۲۶٪ | ۳۰٪ |', $draft);
        $this->assertStringContainsString('| نیتروژن کل | ۱۰٪ | ۱۲٪ |', $draft);
        $this->assertStringContainsString('| ماده آلی | ۱۶٫۵٪ | ۲۰٪ |', $draft);
        $this->assertSame(1, substr_count($draft, '| عنصر | %w/w | %w/v |'));
        $this->assertStringContainsString('اسیدهای آمینه با منشأ گیاهی.', $draft);
        Http::assertSentCount(1);
    }
}
