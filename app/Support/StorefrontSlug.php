<?php

namespace App\Support;

final class StorefrontSlug
{
    public static function from(?string $slug, ?string $name): string
    {
        $slug = self::normalize($slug);
        $slug = $slug === '' ? self::normalize($name) : $slug;

        return $slug === '' ? 'item' : $slug;
    }

    private static function normalize(?string $value): string
    {
        return trim(preg_replace('/[^\p{L}\p{M}\p{N}]+/u', '-', mb_strtolower($value ?? '')), '-');
    }
}
