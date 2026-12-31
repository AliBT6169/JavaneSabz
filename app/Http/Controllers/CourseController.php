<?php

namespace App\Http\Controllers;

use App\Http\Requests\Admin\Course\CourseStoreRequest;
use App\Http\Requests\Course\AddMediaToCourseRequest;
use App\Http\Resources\Admin\Courses\CourseResource;
use App\Http\Resources\Home\CourseSummaryResource;
use App\Models\Course;
use App\Services\CourseService;
use App\Support\StorefrontSeo;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function __construct(protected CourseService $courseService)
    {
        //
    }

    public function index(): Response
    {
        $courses = CourseResource::collection($this->courseService->getWithPagination(5));

        return Inertia::render('Admin/pages/Courses/index', ['courses' => $courses]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/pages/Courses/create', []);
    }

    public function store(CourseStoreRequest $request)
    {
        $validated = $request->validated();
        if ($this->courseService->createCourse($validated)) {
            return response()->json([
                'success' => true,
            ]);
        } else {
            abort(500);
        }
    }

    public function show(int $id): Response
    {
        $course = $this->courseService->findById($id);
        if (! $course) {
            abort(404);
        }

        return Inertia::render('CourseShow', [
            'course' => CourseResource::make($course),
            'seo' => StorefrontSeo::page($course->title,
                StorefrontSeo::text($course->content) ?: "دورهٔ آموزشی {$course->title} در جوانه سبز.",
                StorefrontSeo::url('courses.show', ['id' => $id]), StorefrontSeo::image($course->avatar),
                array_filter(['@type' => 'Course', 'keywords' => $course->subject]),
                [['آموزش‌های کشاورزی', StorefrontSeo::url('courses.index')]]),
        ]);
    }

    public function publicPages(): Response
    {
        $courses = Course::query()->latest()->orderByDesc('id')->paginate(12, ['id', 'title', 'subject', 'avatar']);

        return Inertia::render('Courses', [
            'courses' => CourseSummaryResource::collection($courses),
            'seo' => StorefrontSeo::listing('آموزش‌های کشاورزی', 'راهنماها و دوره‌های آموزشی کشاورزی جوانه سبز.',
                StorefrontSeo::url('courses.index'), $courses, indexable: $courses->total() > 0),
        ]);
    }

    public function edit(int $id): Response
    {
        return Inertia::render('Admin/pages/Courses/edit', ['course' => CourseResource::make(Course::findOrFail($id))]);
    }

    public function update(\App\Http\Requests\Admin\Course\CourseUpdateRequest $request)
    {
        $data = $request->validated();
        $this->courseService->save($data, (int) $data['id']);

        return response()->json(['success' => true]);
    }

    public function search(string $word): Response
    {
        abort_if(mb_strlen($word) > 100, 422);

        return Inertia::render('Admin/pages/Courses/index', ['courses' => CourseResource::collection(Course::where('title', 'like', '%'.$word.'%')->latest()->paginate(5))]);
    }

    public function destroy(int $id): \Illuminate\Http\Response
    {
        if ($this->courseService->delete($id)) {
            return response()->noContent();
        } else {
            abort(500);
        }
    }

    public function increaseView(int $id): \Illuminate\Http\Response
    {
        if ($this->courseService->increaseView($id)) {
            return response()->noContent();
        } else {
            abort(500);
        }

    }

    public function addMedia(AddMediaToCourseRequest $request)
    {
        $validated = $request->validated();
        $mediaPath = $this->courseService->addMedia($validated);

        return response()->json([
            'success' => true,
            'type' => $validated['type'],
            'url' => $mediaPath,
        ]);
    }
}
