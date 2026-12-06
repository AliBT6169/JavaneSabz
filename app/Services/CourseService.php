<?php

namespace App\Services;

use App\Models\Course;
use App\Models\Gallery;
use App\Repositories\CourseRepository;
use App\Support\HtmlContent;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\DomCrawler\Crawler;

class CourseService
{
    public function __construct(private CourseRepository $repository, private PublicMediaService $media, private HtmlContent $html) {}

    public function findById(int $id): ?Course
    {
        return $this->repository->findById($id);
    }

    public function getWithPagination(int $count)
    {
        return $this->repository->getWithPagination($count);
    }

    public function increaseView(int $id): bool
    {
        return (bool) Course::whereKey($id)->increment('views');
    }

    public function addMedia(array $data): string
    {
        $url = $this->media->store($data['file'], $data['type'] === 'video' ? 'videos/course' : 'images/course', $data['type'] === 'video');
        try {
            Gallery::create(['gallery_id' => 0, 'gallery_type' => Course::class, 'media' => $url, 'uploaded_by' => auth()->id(), 'is_temporary' => true]);
        } catch (\Throwable $e) {
            $this->media->delete($url);
            throw $e;
        }
        \App\Support\AuditLog::info('course.media_uploaded', ['actor_id' => auth()->id()]);

        return $url;
    }

    public function createCourse(array $data): bool
    {
        $this->save($data);

        return true;
    }

    public function save(array $data, ?int $id = null): Course
    {
        $url = isset($data['avatar']) ? $this->media->store($data['avatar'], 'images/course') : null;
        try {
            return DB::transaction(function () use ($data, $id, $url) {
                $course = $id ? Course::lockForUpdate()->findOrFail($id) : new Course;
                $oldAvatar = $course->avatar;
                $content = $this->html->clean($data['content']);
                $urls = (new Crawler($content))->filter('img, video, source')->each(fn (Crawler $node) => $node->attr('src'));
                $local = array_values(array_filter($urls, fn ($path) => is_string($path) && preg_match('~^/(?:images|videos)/course/~', $path)));
                $galleries = Gallery::where('gallery_type', Course::class)->whereIn('media', $local)->lockForUpdate()->get();
                foreach ($local as $path) {
                    $gallery = $galleries->firstWhere('media', $path);
                    $ownDraft = $gallery && $gallery->is_temporary && $gallery->uploaded_by === auth()->id() && $gallery->updated_at->greaterThanOrEqualTo(now()->subHours(config('commerce.temporary_media_hours')));
                    $attached = $gallery && ! $gallery->is_temporary && $id && $gallery->gallery_id === $id;
                    if (! $ownDraft && ! $attached) {
                        throw ValidationException::withMessages(['content' => 'رسانه نامعتبر، منقضی یا متعلق به پیش‌نویس دیگری است.']);
                    }
                }
                $course->fill(['title' => $data['title'], 'subject' => $data['subject'], 'content' => $content, 'avatar' => $url ?? $oldAvatar])->save();
                $course->Galleries()->whereNotIn('media', $local)->update(['is_temporary' => true, 'gallery_id' => 0, 'uploaded_by' => auth()->id(), 'updated_at' => now()]);
                foreach ($galleries as $gallery) {
                    $gallery->update(['gallery_id' => $course->id, 'is_temporary' => false]);
                }
                if ($url && $oldAvatar) {
                    DB::afterCommit(fn () => $this->media->delete($oldAvatar));
                }
                \App\Support\AuditLog::info('course.saved', ['course_id' => $course->id, 'actor_id' => auth()->id()]);

                return $course;
            }, 3);
        } catch (\Throwable $e) {
            if ($url) {
                $this->media->delete($url);
            } throw $e;
        }
    }

    public function delete(int $id): bool
    {
        return DB::transaction(function () use ($id) {
            $course = Course::lockForUpdate()->findOrFail($id);

            return (bool) $course->delete();
        });
    }
}
