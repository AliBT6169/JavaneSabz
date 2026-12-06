<?php

namespace App\Console\Commands\Course;

use App\Models\Course;
use App\Models\Gallery;
use App\Services\PublicMediaService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class CourseMediaCleaner extends Command
{
    protected $signature = 'app:course-media-cleaner';

    protected $description = 'Remove expired, unclaimed course drafts without touching active editors';

    public function handle(PublicMediaService $media): int
    {
        $cutoff = now()->subHours(config('commerce.temporary_media_hours'));
        Gallery::where('gallery_type', Course::class)->where('is_temporary', true)->where('updated_at', '<', $cutoff)->select('id')->chunkById(100, function ($rows) use ($media, $cutoff) {
            foreach ($rows as $row) {
                DB::transaction(function () use ($row, $media, $cutoff) {
                    $gallery = Gallery::lockForUpdate()->find($row->id);
                    if (! $gallery || ! $gallery->is_temporary || $gallery->updated_at->greaterThanOrEqualTo($cutoff)) {
                        return;
                    }
                    $media->delete($gallery->media);
                    $gallery->delete();
                    Log::info('course.draft_media_expired', ['gallery_id' => $row->id]);
                });
            }
        });

        return self::SUCCESS;
    }
}
