<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PublicMediaService
{
    public function store(UploadedFile $file, string $directory, bool $video = false): string
    {
        $allowed = $video ? ['video/mp4' => 'mp4', 'video/webm' => 'webm', 'video/quicktime' => 'mov'] : ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/gif' => 'gif', 'image/webp' => 'webp'];
        $extension = $allowed[$file->getMimeType()] ?? null;
        if (! $file->isValid() || ! $extension || $file->getSize() > ($video ? 20 : 10) * 1024 * 1024) {
            throw ValidationException::withMessages(['file' => 'نوع یا حجم فایل مجاز نیست.']);
        }
        $directory = trim($directory, '/');
        if (! preg_match('~^(images|videos)/[a-zA-Z0-9/_-]+$~D', $directory) || str_contains($directory, '..')) {
            throw new \InvalidArgumentException('Invalid media directory');
        }
        File::ensureDirectoryExists(public_path($directory));
        $name = Str::uuid().'.'.$extension;
        $file->move(public_path($directory), $name);

        return '/'.$directory.'/'.$name;
    }

    public function delete(?string $url): void
    {
        if (! $url || ! preg_match('~^/?(?:images|videos)/[a-zA-Z0-9/_-]+\.[a-zA-Z0-9]+$~D', $url) || str_contains($url, '..')) {
            return;
        }
        $root = realpath(public_path());
        $file = realpath(public_path(ltrim($url, '/')));
        if ($file && str_starts_with(str_replace('\\', '/', $file), str_replace('\\', '/', $root).'/')) {
            if (! File::delete($file)) {
                throw new \RuntimeException('Unable to delete media');
            }
        }
    }
}
