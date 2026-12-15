<?php

namespace App\Services;

use FilesystemIterator;
use Illuminate\Support\Facades\File;
use RuntimeException;

final class StorefrontThumbnails
{
    private const SIZES = [
        'categories' => 144,
        'brands' => 144,
        'products/variations' => 720,
        'products' => 720,
        'productVariations' => 720,
        'attributes' => 1440,
    ];

    public function available(): bool
    {
        return function_exists('imagewebp') && (gd_info()['WebP Support'] ?? false);
    }

    public function url(?string $url): ?string
    {
        $relative = $this->relativePath($url);
        if ($relative === null) {
            return null;
        }

        $source = public_path($relative);
        $modified = is_file($source) ? filemtime($source) : false;
        if ($modified === false) {
            return null;
        }

        $thumbnail = $this->thumbnailPath($relative);
        $target = public_path($thumbnail);
        $generated = is_file($target) ? filemtime($target) : false;

        return $generated !== false && $generated >= $modified ? '/'.$thumbnail.'?v='.$generated : null;
    }

    public function generate(): int
    {
        $generated = 0;
        foreach (self::SIZES as $directory => $size) {
            $relativeDirectory = 'images/'.$directory;
            $path = public_path($relativeDirectory);
            if (! is_dir($path)) {
                continue;
            }

            foreach (new FilesystemIterator($path) as $entry) {
                $relative = $this->relativePath($relativeDirectory.'/'.$entry->getFilename());
                if ($relative !== null && $entry->isFile() && $this->url($relative) === null) {
                    $generated += (int) $this->write($relative, $size);
                }
            }
        }

        return $generated;
    }

    private function relativePath(?string $url): ?string
    {
        $path = ltrim($url ?? '', '/');
        if (! preg_match('~^images/[A-Za-z0-9/_-]+\.(?:jpe?g|png|webp)$~iD', $path)) {
            return null;
        }

        return isset(self::SIZES[substr(dirname($path), strlen('images/'))]) ? $path : null;
    }

    private function thumbnailPath(string $relative): string
    {
        return 'thumbnails/'.substr($relative, strlen('images/')).'.webp';
    }

    private function write(string $relative, int $size): bool
    {
        $source = public_path($relative);
        $info = @getimagesize($source);
        if ($info === false || $info[0] * $info[1] > 16_000_000 || filesize($source) > 10 * 1024 * 1024) {
            return false;
        }

        $image = match ($info[2]) {
            IMAGETYPE_JPEG => @imagecreatefromjpeg($source),
            IMAGETYPE_PNG => @imagecreatefrompng($source),
            IMAGETYPE_WEBP => @imagecreatefromwebp($source),
            default => false,
        };
        if ($image === false) {
            return false;
        }

        if ($info[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
            $orientation = @exif_read_data($source)['Orientation'] ?? 1;
            if (in_array($orientation, [2, 4, 5, 7], true)) {
                imageflip($image, IMG_FLIP_HORIZONTAL);
            }
            $angle = match ($orientation) {
                3, 4 => 180,
                5, 8 => 90,
                6, 7 => -90,
                default => 0,
            };
            if ($angle !== 0) {
                $image = imagerotate($image, $angle, 0) ?: $image;
            }
        }

        $width = imagesx($image);
        $height = imagesy($image);
        $scale = min(1, $size / max($width, $height));
        $thumbnail = imagescale($image, max(1, (int) round($width * $scale)), max(1, (int) round($height * $scale)));
        if ($thumbnail === false) {
            return false;
        }
        imagesavealpha($thumbnail, true);

        $target = public_path($this->thumbnailPath($relative));
        File::ensureDirectoryExists(dirname($target));
        $temporary = tempnam(dirname($target), '.thumbnail-');
        if ($temporary === false) {
            throw new RuntimeException('Unable to create a temporary thumbnail.');
        }

        try {
            if (! imagewebp($thumbnail, $temporary, 80) || filesize($temporary) === 0) {
                return false;
            }
            if (! chmod($temporary, 0644) || ! rename($temporary, $target)) {
                throw new RuntimeException('Unable to publish storefront thumbnail.');
            }
        } finally {
            if (is_file($temporary)) {
                unlink($temporary);
            }
        }

        return true;
    }
}
