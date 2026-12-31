<?php

namespace App\Services;

use Closure;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class BlogImages
{
    public function __construct(private PublicMediaService $media) {}

    public function persist(string $description, array $files, ?UploadedFile $cover, Closure $save): mixed
    {
        $stored = [];
        $coverPath = null;

        try {
            $description = preg_replace_callback('/(?<=\s)src="blog-inline-image:(\d+)"/', function (array $match) use ($files, &$stored) {
                $index = $match[1];
                $file = $files[$index] ?? null;
                if (! $file instanceof UploadedFile) {
                    throw ValidationException::withMessages(['description' => 'یکی از تصاویر متن ارسال نشد. دوباره ذخیره کنید.']);
                }

                $stored[$index] ??= $this->media->store($file, 'images/blogs/content');

                return 'src="'.$stored[$index].'"';
            }, $description);

            if ($cover) {
                $name = Str::uuid().'.'.$cover->extension();
                $cover->move(public_path('images/blogs'), $name);
                $coverPath = '/images/blogs/'.$name;
            }

            return $save($description, $coverPath);
        } catch (\Throwable $error) {
            foreach ($stored as $path) {
                $this->media->delete($path);
            }
            $this->media->delete($coverPath);

            throw $error;
        }
    }
}
