<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Course extends Model
{
    protected $casts = ['content' => \App\Casts\SafeHtml::class];

    protected $table = 'courses';

    protected $fillable = [
        'title',
        'subject',
        'avatar',
        'content',
        'views',
    ];

    public function Galleries(): MorphMany
    {
        return $this->morphMany(Gallery::class, 'gallery');
    }

    protected static function booted(): void
    {
        static::deleting(function (Course $course) {
            $paths = $course->Galleries()->pluck('media')->all();
            $paths[] = $course->avatar;
            $course->Galleries()->delete();
            \Illuminate\Support\Facades\DB::afterCommit(function () use ($paths) {
                foreach ($paths as $path) {
                    app(\App\Services\PublicMediaService::class)->delete($path);
                }
            });
        });
    }
}
