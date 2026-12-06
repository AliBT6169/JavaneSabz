<?php

namespace Database\Seeders;

use App\Models\NavBarSetting;
use Illuminate\Database\Seeder;

class NavigationSettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        NavBarSetting::firstOrCreate(['title' => 'خانه'], [
            'title' => 'خانه',
            'link' => 'index',
            'icon' => 'home',
            'queue' => 0,
        ]);
        NavBarSetting::firstOrCreate(['title' => 'محصولات'], [
            'title' => 'محصولات',
            'link' => 'products.showAll',
            'icon' => 'strawberry',
            'queue' => 1,
        ]);
        NavBarSetting::firstOrCreate(['title' => 'دسته بندی ها'], [
            'title' => 'دسته بندی ها',
            'icon' => 'indexCategories',
            'queue' => 2,
        ]);
        NavBarSetting::firstOrCreate(['title' => 'درباره ما'], [
            'title' => 'درباره ما',
            'link' => 'about-us',
            'icon' => 'about',
            'queue' => 3,
        ]);
        NavBarSetting::firstOrCreate(['title' => 'تماس با ما'], [
            'title' => 'تماس با ما',
            'icon' => 'tell',
            'queue' => 4,
        ]);
        NavBarSetting::firstOrCreate(['title' => 'وبلاگ'], [
            'title' => 'وبلاگ',
            'icon' => 'blog',
            'link' => 'blogs',
            'queue' => 5,
        ]);
    }
}
