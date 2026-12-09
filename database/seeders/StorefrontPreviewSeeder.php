<?php

namespace Database\Seeders;

use App\Models\AboutUsSetting;
use App\Models\Attribute;
use App\Models\Blog;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Equipment;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class StorefrontPreviewSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local', 'testing')) {
            throw new RuntimeException('StorefrontPreviewSeeder is available only in the local and testing environments.');
        }

        DB::transaction(function () {
            $collections = $this->collections();

            $this->call([
                NavigationSettingSeeder::class,
                DeliveryAmountSeeder::class,
                provinceSeeder::class,
                citySeeder::class,
            ]);

            if (! Setting::exists()) {
                Setting::factory()->create();
            }
            if (! AboutUsSetting::exists()) {
                AboutUsSetting::factory()->create([
                    'description' => 'جوانه سبز فروشگاه نهاده‌ها و ابزارهای کشاورزی است. این کاتالوگ برای پیش‌نمایش مسیر انتخاب و خرید آماده شده است.',
                ]);
            }

            $author = User::withTrashed()->firstOrCreate(['cellphone' => 'preview-editor'], [
                'name' => 'تحریریه نمونه جوانه سبز',
                'status' => 0,
                'baned' => true,
            ]);
            $this->seedCatalog($collections, $author);
            $this->seedBlog($author);
        }, attempts: 3);
    }

    /** @return array<string, Attribute> */
    private function collections(): array
    {
        $collections = [];
        foreach ([
            'nutrition' => ['تغذیه و تقویت گیاه', 'کودها و مکمل‌های تغذیه‌ای را بر اساس نوع و وزن بسته مقایسه کنید.', 'fertilizer.jpg'],
            'planting' => ['آماده‌سازی برای کاشت', 'بذر و بستر مناسب برای شروع کشت را ببینید.', 'farm.jpg'],
            'tools' => ['ابزارهای آبیاری و باغبانی', 'ابزارهای آبیاری و نگهداری باغچه را مرور کنید.', 'farmer-tractor-farm.jpg'],
        ] as $key => [$name, $description, $image]) {
            $slug = 'preview-'.$key;
            // Lock each collection before inserting its dependent rows.
            $attribute = Attribute::where('slug', $slug)->lockForUpdate()->first() ?? Attribute::create([
                'slug' => $slug,
                'name' => $name,
                'description' => $description,
                'icon' => $this->image($image),
            ]);
            $attribute->SliderSettings()->firstOrCreate([], [
                'title' => $name,
                'image' => $this->image($image),
            ]);
            $attribute->banner()->firstOrCreate([], ['title' => $name, 'text' => $description]);
            $collections[$key] = $attribute;
        }

        return $collections;
    }

    /** @param array<string, Attribute> $collections */
    private function seedCatalog(array $collections, User $author): void
    {
        $brands = [];
        foreach ([
            'khakara' => ['خاک‌آرا', 'fertilizer.jpg'],
            'baneh' => ['بذرآور', 'tootfarangi.jpg'],
            'abkar' => ['آب‌کار', 'farm-pic.jpg'],
        ] as $key => [$name, $image]) {
            $brands[$key] = Brand::firstOrCreate(['slug' => 'preview-'.$key], [
                'name' => $name,
                'icon' => $this->image($image),
                'is_active' => true,
                'is_best' => true,
            ]);
        }

        $categories = [];
        foreach ([
            'fertilizer' => ['کود و تغذیه گیاه', 'fertilizer.jpg'],
            'seed' => ['بذر و بستر کشت', 'tootfarangi.jpg'],
            'irrigation' => ['آبیاری و باغبانی', 'farm-pic.jpg'],
        ] as $key => [$name, $image]) {
            $categories[$key] = Category::firstOrCreate(['slug' => 'preview-'.$key], [
                'name' => $name,
                'description' => 'محصولات دستهٔ '.$name,
                'icon' => $this->image($image),
                'is_active' => true,
                'is_best' => true,
            ]);
        }

        $accessory = Equipment::without('products')->firstOrCreate(['slug' => 'preview-watering-kit'], [
            'name' => 'اتصالات آبیاری',
            'description' => 'اقلام مکمل برای راه‌اندازی آبیاری باغچه',
            'icon' => $this->image('farm-pic.jpg'),
        ]);

        foreach ([
            'npk' => ['کود کامل NPK', 'khakara', 'fertilizer', 'nutrition', 'fertilizer.jpg', 'کود پودری محلول در آب برای تغذیه گیاهان باغچه و گلخانه.', [['۱ کیلوگرم', 1, 295000, 18, 15, true, 28], ['۵ کیلوگرم', 5, 1160000, 7, 0, false, 9]]],
            'compost' => ['ورمی‌کمپوست باغچه', 'khakara', 'fertilizer', 'nutrition', 'farm-pic.jpg', 'بستر آلی برای مخلوط کردن با خاک گلدان و باغچه.', [['۲ کیلوگرم', 2, 185000, 24, 0, false, 15], ['۵ کیلوگرم', 5, 390000, 12, 10, false, 7]]],
            'iron' => ['مکمل آهن گیاه', 'khakara', 'fertilizer', 'nutrition', 'fertilizer.jpg', 'مکمل آهن در دو بسته برای گیاهان زینتی و باغچه‌ای.', [['۲۵۰ گرم', 0.25, 145000, 13, 0, false, 6], ['۱ کیلوگرم', 1, 425000, 0, 0, false, 3]]],
            'strawberry' => ['بذر توت‌فرنگی', 'baneh', 'seed', 'planting', 'tootfarangi.jpg', 'بذر بسته‌بندی‌شده برای کشت در سینی نشا یا گلدان.', [['۲۰ عددی', 0.05, 98000, 25, 10, true, 34], ['۵۰ عددی', 0.08, 199000, 14, 0, false, 11]]],
            'basil' => ['بذر ریحان سبز', 'baneh', 'seed', 'planting', 'farm.jpg', 'بذر سبزی خانگی مناسب کشت در گلدان و باغچه.', [['۱۰ گرم', 0.05, 45000, 30, 0, false, 25], ['۵۰ گرم', 0.1, 125000, 16, 0, false, 8]]],
            'cocopeat' => ['بستر کشت کوکوپیت', 'baneh', 'seed', 'planting', 'farm-pic.jpg', 'بستر سبک و فشرده برای ترکیب خاک و آماده‌سازی سینی نشا.', [['۶۵۰ گرم', 0.65, 110000, 22, 0, false, 18], ['۵ کیلوگرم', 5, 490000, 8, 15, true, 5]]],
            'drip' => ['کیت آبیاری قطره‌ای باغچه', 'abkar', 'irrigation', 'tools', 'farm-pic.jpg', 'مجموعه لوله و قطره‌چکان برای آبیاری چند ردیف گلدان یا باغچه.', [['۱۰ متری', 1, 420000, 13, 0, false, 11], ['۲۰ متری', 2, 690000, 9, 10, true, 7]]],
            'sprayer' => ['سم‌پاش دستی فشاری', 'abkar', 'irrigation', 'tools', 'farmer-tractor-farm.jpg', 'مخزن دستی با نازل قابل تنظیم برای اسپری در باغچه.', [['۲ لیتری', 0.8, 310000, 11, 0, false, 12], ['۵ لیتری', 1.5, 575000, 0, 0, false, 4]]],
        ] as $key => [$name, $brand, $category, $collection, $image, $description, $variants]) {
            $product = Product::withTrashed()->firstOrCreate(['slug' => 'preview-'.$key], [
                'name' => $name,
                'brand_id' => $brands[$brand]->id,
                'category_id' => $categories[$category]->id,
                'primary_image' => $this->image($image),
                'description' => '<p>'.$description.'</p>',
                'is_active' => true,
            ]);
            if ($product->trashed()) {
                continue;
            }

            $attribute = $collections[$collection];
            $attribute->brands()->syncWithoutDetaching([$brands[$brand]->id]);
            $attribute->categories()->syncWithoutDetaching([$categories[$category]->id]);
            $product->attributes()->syncWithoutDetaching([$attribute->id]);
            if ($key === 'drip') {
                $product->Equipments()->syncWithoutDetaching([$accessory->id]);
            }

            foreach ($variants as $index => [$value, $weight, $price, $quantity, $discount, $special, $sales]) {
                $variation = $product->product_variations()->withTrashed()->firstOrCreate(['sku' => 'preview-'.$key.'-'.($index + 1)], [
                    'value' => $value,
                    'weight' => $weight,
                    'price' => $price,
                    'quantity' => $quantity,
                    'off_sale' => $discount,
                    'sale_price' => $price - intdiv($price * $discount, 100),
                    'is_special' => $special,
                    'sailed_quantity' => $sales,
                ]);
                if ($variation->trashed()) {
                    continue;
                }

                $variation->attributes()->syncWithoutDetaching([$attribute->id]);
                $variation->gallery()->firstOrCreate(['media' => $this->image($image)]);
                $variation->gallery()->firstOrCreate(['media' => $this->image($image === 'farm.jpg' ? 'farm-pic.jpg' : 'farm.jpg')]);

                if ($index === 0) {
                    $variation->rates()->firstOrCreate(['user_id' => $author->id], ['rate' => 4]);
                    $variation->comments()->withTrashed()->firstOrCreate(['user_id' => $author->id], [
                        'approved' => true,
                        'comment' => 'دیدگاه نمونه برای پیش‌نمایش بخش نظرات محصول.',
                    ]);
                }
            }
        }
    }

    private function seedBlog(User $author): void
    {
        foreach ([
            'planting-guide' => ['آماده‌سازی بستر برای کاشت بذر', 'farm.jpg', 'برای شروع، ظرف کشت را با بستری سبک پر کنید و قبل از کاشت زهکشی ظرف را بررسی کنید.'],
            'watering-guide' => ['بررسی آبیاری قطره‌ای باغچه', 'farm-pic.jpg', 'بعد از نصب، خروجی قطره‌چکان ابتدا و انتهای هر خط را بررسی کنید تا توزیع آب یکنواخت باشد.'],
        ] as $key => [$title, $image, $description]) {
            Blog::firstOrCreate(['slug' => 'preview-'.$key], [
                'user_id' => $author->id,
                'title' => $title,
                'icon' => $this->image($image),
                'description' => '<p>'.$description.'</p>',
                'status' => true,
            ]);
        }
    }

    private function image(string $file): string
    {
        // Bundled images are shared assets and must not be deleted as managed uploads.
        return '/images/'.$file.'?preview=1';
    }
}
