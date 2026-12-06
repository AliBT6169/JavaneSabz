<?php

namespace Database\Factories;

use Database\Factories\Support\PersianFaker as Faker;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Attribute>
 */
class AttributeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => Faker::firstName(),
            'slug' => Faker::firstName().' '.Faker::firstName().' '.Faker::firstName(),
            'icon' => '/images/default/default.jpg',
            'description' => Faker::paragraph(),
        ];

    }
}
