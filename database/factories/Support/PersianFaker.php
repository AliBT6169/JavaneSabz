<?php

namespace Database\Factories\Support;

/** Local factory adapter; no dependency with global helper redefinitions. */
final class PersianFaker
{
    public static function firstName(): string
    {
        return fake()->firstName();
    }

    public static function fullName(): string
    {
        return fake()->name();
    }

    public static function address(): string
    {
        return fake()->address();
    }

    public static function melliCode(): string
    {
        return fake()->numerify('##########');
    }

    public static function mobile(): string
    {
        return fake()->unique()->numerify('09#########');
    }

    public static function paragraph(): string
    {
        return fake()->paragraph();
    }

    public static function sentence(): string
    {
        return fake()->sentence();
    }
}
