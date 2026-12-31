<?php

namespace App\Http\Controllers\Admin\Blog;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Blogs\BlogStoreRequest;
use App\Http\Requests\Admin\Blogs\BlogUpdateRequest;
use App\Http\Resources\Admin\Blog\AdminBlogIndexResource;
use App\Models\Blog;
use App\Services\BlogImages;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class AdminBlogController extends Controller
{
    public function __construct(private BlogImages $images) {}

    public function index()
    {
        return Inertia::render('Admin/pages/Blogs/index', ['blogs' => AdminBlogIndexResource::collection(Blog::latest()->paginate(10))]);
    }

    public function create()
    {
        return Inertia::render('Admin/pages/Blogs/create');
    }

    public function store(BlogStoreRequest $request)
    {
        $blog = $this->images->persist(
            $request->description,
            $request->file('inline_images', []),
            $request->file('icon'),
            fn (string $description, ?string $cover) => Blog::create([
                'user_id' => Auth::id(),
                'title' => $request->title,
                'slug' => $request->title,
                'icon' => $cover,
                'description' => $description,
                'status' => $request->status,
            ]),
        );

        return [
            'message' => 'عملیات ذخیره بلاگ موفقیت آمیز بود',
            'data' => $blog->description,
            'status' => 200,
        ];
    }

    public function edit(int $id)
    {
        $blog = AdminBlogIndexResource::make(Blog::whereId($id)->first());

        return Inertia::render('Admin/pages/Blogs/edit', ['data' => $blog]);
    }

    public function update(BlogUpdateRequest $request)
    {
        $blog = Blog::whereId($request->id)->first();
        $oldIcon = $blog->icon;
        $this->images->persist(
            $request->description,
            $request->file('inline_images', []),
            $request->file('icon'),
            fn (string $description, ?string $cover) => $blog->update([
                'title' => $request->title,
                'slug' => $request->title,
                'icon' => $cover ?? $oldIcon,
                'description' => $description,
                'status' => $request->status,
            ]),
        );
        if ($oldIcon !== $blog->icon && ! Blog::where('icon', $oldIcon)->exists()) {
            File::delete(public_path($oldIcon));
        }

        return response()->json([
            'message' => 'عملیات به روز رسانی بلاگ موفقیت آمیز بود',
            'data' => $blog->description,
            'icon' => $blog->icon,
            'status' => 201,
        ]);
    }

    public function destroy(int $id)
    {
        $blog = Blog::whereId($id)->first();
        if ($blog) {
            if (File::exists(public_path($blog->icon))) {
                unlink(public_path($blog->icon));
            }
            $blog->delete();

            return response()->json('عملیات حذف وبلاگ موفقیت آمیز بود');
        }
        abort(404, 'وبلاگ مورد نظر یافت نشد!!!');
    }
}
