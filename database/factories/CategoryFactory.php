<?php

namespace Database\Factories;

use Database\Factories\Support\PersianFaker as Faker;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = Faker::firstName();
        $slug = $name.'-'.Faker::firstName().'-'.Faker::firstName();

        return [
            'name' => $name,
            'slug' => $slug,
            'description' => Faker::sentence(),
            'is_active' => rand(0, 1),
            'icon' => 'https://picsum.photos/seed/'.fake()->uuid.'/480/480',
        ];
    }
}
