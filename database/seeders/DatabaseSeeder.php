<?php

namespace Database\Seeders;

use App\Models\AboutUsSetting;
use App\Models\Banner;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(adminSeeder::class);
        if (! Setting::exists()) {
            Setting::factory()->create();
        }
        if (! AboutUsSetting::exists()) {
            AboutUsSetting::factory()->create();
        }
        if (! Banner::exists()) {
            Banner::factory(3)->create();
        }
        // Never create a predictable discount code or overwrite merchant data.
        $this->call(NavigationSettingSeeder::class);
        $this->call(DeliveryAmountSeeder::class);
        $this->call(provinceSeeder::class);
        $this->call(citySeeder::class);
    }
}
