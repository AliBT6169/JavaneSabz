<?php

namespace App\Http\Controllers;

use App\Http\Resources\BrandResource;
use App\Http\Resources\Home\Blog\BlogShowResource;
use App\Http\Resources\Home\Blog\IndexBlogResource;
use App\Http\Resources\Home\CourseSummaryResource;
use App\Http\Resources\Home\IndexBannersResource;
use App\Http\Resources\Home\IndexSliderResource;
use App\Http\Resources\Home\Product\IndexProductVariationsResource;
use App\Models\Banner;
use App\Models\Blog;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Course;
use App\Models\ProductVariation;
use App\Models\Setting;
use App\Models\SliderSettings;
use App\Services\StorefrontThumbnails;
use App\Support\StorefrontSeo;
use App\Support\StorefrontSlug;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class IndexController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(StorefrontThumbnails $thumbnails)
    {
        $query = ProductVariation::visibleInStorefront()
            ->with(['product:id,category_id,brand_id,slug,name,primary_image', 'gallery'])
            ->withStorefrontFavorite();
        $settings = Setting::first() ?? new Setting;
        $indexData = [
            'offSaleProducts' => IndexProductVariationsResource::collection((clone $query)->where('off_sale', '>', 0)->latest()->limit(4)->get()),
            'specialProducts' => IndexProductVariationsResource::collection((clone $query)->where('is_special', true)->latest()->limit(4)->get()),
            'saleFullProducts' => IndexProductVariationsResource::collection((clone $query)->orderByDesc('sailed_quantity')->limit(4)->get()),
            'brands' => BrandResource::collection(Brand::where('is_best', true)->where('is_active', true)->limit(100)->get()),
            'categories' => Category::query()->select(['id', 'slug', 'name', 'icon'])->where('is_active', true)
                ->withCount(['products as productsQuantity' => fn ($products) => $products
                    ->whereHas('product_variations', fn ($variations) => $variations->visibleInStorefront())])
                ->limit(100)->get()
                ->map(fn (Category $category) => [
                    'slug' => StorefrontSlug::from($category->slug, $category->name),
                    'thumbnail' => $thumbnails->url($category->icon),
                ] + $category->only(['id', 'name', 'icon', 'productsQuantity'])),
            'banners' => IndexBannersResource::collection(Banner::with('attribute')->whereNotNull('attribute_id')->where('is_active', true)->latest()->limit(20)->get()),
            'slider' => IndexSliderResource::collection(SliderSettings::with('attribute')->where('status', 1)->latest()->limit(20)->get()),
            'courses' => CourseSummaryResource::collection(Course::query()
                ->latest()->orderByDesc('id')->limit(3)->get(['id', 'title', 'subject', 'avatar'])),
            'isAuth' => Auth::check(),
        ];

        return Inertia::render('Index', [
            'indexData' => $indexData,
            'seo' => StorefrontSeo::page(
                'فروشگاه محصولات کشاورزی',
                StorefrontSeo::text($settings->about) ?: 'فروشگاه جوانه سبز برای مشاهده و خرید محصولات کشاورزی و مطالعهٔ مطالب آموزشی کشاورزی.',
                StorefrontSeo::url('index'),
            ),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function blogs()
    {
        $blogs = IndexBlogResource::collection(Blog::published()->latest()->orderByDesc('id')->paginate(20));

        return Inertia::render('Blogs', [
            'blogs' => $blogs,
            'seo' => StorefrontSeo::listing('وبلاگ کشاورزی', 'مقاله‌ها و مطالب آموزشی کشاورزی در وبلاگ جوانه سبز.',
                StorefrontSeo::url('blogs'), $blogs->resource, indexable: $blogs->resource->total() > 0),
        ]);
    }

    public function blogShow(Request $request, int $id, string $slug)
    {
        $blog = Blog::published()->findOrFail($id);
        $canonicalSlug = StorefrontSlug::from($blog->slug, $blog->title);
        if ($canonicalSlug !== $slug) {
            return to_route('blogs.show', ['id' => $id, 'slug' => $canonicalSlug] + $request->query(), 301);
        }
        $blog->increment('views');

        $description = StorefrontSeo::text($blog->description) ?: "مقالهٔ {$blog->title} در وبلاگ جوانه سبز.";
        $schema = array_filter([
            '@type' => 'BlogPosting',
            'headline' => $blog->title,
            'datePublished' => $blog->created_at?->toAtomString(),
            'author' => $blog->user?->name ? ['@type' => 'Person', 'name' => $blog->user->name] : null,
            'publisher' => ['@id' => StorefrontSeo::url('index').'#organization'],
        ]);

        return Inertia::render('BlogShow', [
            'blog' => BlogShowResource::make($blog),
            'seo' => StorefrontSeo::page($blog->title, $description,
                StorefrontSeo::url('blogs.show', ['id' => $id, 'slug' => $canonicalSlug]),
                StorefrontSeo::image($blog->icon), $schema, [['وبلاگ', StorefrontSeo::url('blogs')]], article: true),
        ]);
    }
}
