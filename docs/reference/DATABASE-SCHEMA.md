# اسکیما و قیود تعریف‌شده در migrationها

این مرجع از سورس محلی تولید شده است؛ تفسیر معماری و محدودیت‌ها در [فهرست مستندات](../README.md) آمده است. استخراج ایستای نمادها یک فهرست راهنماست و جای تحلیل AST یا قرارداد اجرایی را نمی‌گیرد.

این سند وضعیت تعریف‌شده در migrationهاست؛ اجرای migration روی دیتابیس واقعی یا تطبیق اسکیما با سرور انجام نشده است.

## 0001_01_01_000000_create_users_table.php

[database/migrations/0001_01_01_000000_create_users_table.php](../../database/migrations/0001_01_01_000000_create_users_table.php)

```php
Schema::create('users', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('full_name')->nullable();
$table->boolean('gender')->default(1);
$table->string('email')->unique()->nullable();
$table->string('cellphone')->unique();
$table->unsignedInteger('buy_item_quantity')->default(0);
$table->integer('status')->default(1);
$table->timestamp('email_verified_at')->nullable();
$table->string('password')->nullable();
$table->enum('provider', ['form', 'google', 'facebook'])->default('form');
$table->boolean('is_admin')->default(false);
$table->boolean('baned')->default(false);
$table->rememberToken();
$table->timestamps();
Schema::create('password_reset_tokens', function (Blueprint $table) {
$table->string('email')->primary();
$table->string('token');
$table->timestamp('created_at')->nullable();
Schema::create('sessions', function (Blueprint $table) {
$table->string('id')->primary();
$table->foreignId('user_id')->nullable()->index();
$table->string('ip_address', 45)->nullable();
$table->text('user_agent')->nullable();
$table->longText('payload');
$table->integer('last_activity')->index();
Schema::dropIfExists('users');
Schema::dropIfExists('password_reset_tokens');
Schema::dropIfExists('sessions');
```

## 0001_01_01_000001_create_cache_table.php

[database/migrations/0001_01_01_000001_create_cache_table.php](../../database/migrations/0001_01_01_000001_create_cache_table.php)

```php
Schema::create('cache', function (Blueprint $table) {
$table->string('key')->primary();
$table->mediumText('value');
$table->integer('expiration');
Schema::create('cache_locks', function (Blueprint $table) {
$table->string('key')->primary();
$table->string('owner');
$table->integer('expiration');
Schema::dropIfExists('cache');
Schema::dropIfExists('cache_locks');
```

## 0001_01_01_000002_create_jobs_table.php

[database/migrations/0001_01_01_000002_create_jobs_table.php](../../database/migrations/0001_01_01_000002_create_jobs_table.php)

```php
Schema::create('jobs', function (Blueprint $table) {
$table->id();
$table->string('queue')->index();
$table->longText('payload');
$table->unsignedTinyInteger('attempts');
$table->unsignedInteger('reserved_at')->nullable();
$table->unsignedInteger('available_at');
$table->unsignedInteger('created_at');
Schema::create('job_batches', function (Blueprint $table) {
$table->string('id')->primary();
$table->string('name');
$table->integer('total_jobs');
$table->integer('pending_jobs');
$table->integer('failed_jobs');
$table->longText('failed_job_ids');
$table->mediumText('options')->nullable();
$table->integer('cancelled_at')->nullable();
$table->integer('created_at');
$table->integer('finished_at')->nullable();
Schema::create('failed_jobs', function (Blueprint $table) {
$table->id();
$table->string('uuid')->unique();
$table->text('connection');
$table->text('queue');
$table->longText('payload');
$table->longText('exception');
$table->timestamp('failed_at')->useCurrent();
Schema::dropIfExists('jobs');
Schema::dropIfExists('job_batches');
Schema::dropIfExists('failed_jobs');
```

## 2025_02_03_170343_create_attributes_table.php

[database/migrations/2025_02_03_170343_create_attributes_table.php](../../database/migrations/2025_02_03_170343_create_attributes_table.php)

```php
Schema::create('attributes', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug')->unique();
$table->boolean('is_active')->default(true);
$table->string('icon');
$table->text('description')->nullable();
$table->timestamps();
Schema::dropIfExists('attributes');
```

## 2025_02_03_182928_create_attributables_table.php

[database/migrations/2025_02_03_182928_create_attributables_table.php](../../database/migrations/2025_02_03_182928_create_attributables_table.php)

```php
Schema::create('attributables', function (Blueprint $table) {
$table->id();
$table->foreignId('attribute_id');
$table->unsignedInteger('attributable_id');
$table->string('attributable_type');
$table->timestamps();
$table->index(['attributable_id', 'attributable_type']);
Schema::dropIfExists('attributables');
```

## 2025_02_04_211143_create_categories_table.php

[database/migrations/2025_02_04_211143_create_categories_table.php](../../database/migrations/2025_02_04_211143_create_categories_table.php)

```php
Schema::create('categories', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug')->unique()->nullable();
$table->text('description')->nullable();
$table->boolean('is_active')->default(true);
$table->boolean('is_best')->default(false);
$table->string('icon')->nullable();
$table->timestamps();
Schema::dropIfExists('categories');
```

## 2025_02_04_211641_create_brands_table.php

[database/migrations/2025_02_04_211641_create_brands_table.php](../../database/migrations/2025_02_04_211641_create_brands_table.php)

```php
Schema::create('brands', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug')->unique()->nullable();
$table->boolean('is_active')->default(true);
$table->boolean('is_best')->default(false);
$table->string('icon')->nullable();
$table->timestamps();
Schema::dropIfExists('brands');
```

## 2025_02_04_211945_create_products_table.php

[database/migrations/2025_02_04_211945_create_products_table.php](../../database/migrations/2025_02_04_211945_create_products_table.php)

```php
Schema::create('products', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->foreignId('brand_id')->references('id')->on('brands')->onDelete('cascade');
$table->foreignId('category_id')->references('id')->on('categories')->onDelete('cascade');
$table->string('slug')->unique();
$table->string('primary_image')->nullable();
$table->longText('description');
$table->integer('status')->default(1);
$table->boolean('is_active')->default(1);
$table->unsignedInteger('delivery_amount')->default(0);
$table->unsignedInteger('delivery_amount_per_product')->nullable();
$table->timestamps();
Schema::dropIfExists('products');
```

## 2025_02_06_165406_create_tags_table.php

[database/migrations/2025_02_06_165406_create_tags_table.php](../../database/migrations/2025_02_06_165406_create_tags_table.php)

```php
Schema::create('tags', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug')->unique();
$table->timestamps();
Schema::dropIfExists('tags');
```

## 2025_02_06_165601_create_product_tags_table.php

[database/migrations/2025_02_06_165601_create_product_tags_table.php](../../database/migrations/2025_02_06_165601_create_product_tags_table.php)

```php
Schema::create('product_tags', function (Blueprint $table) {
$table->foreignId('tag_id')->references('id')->on('tags')->onDelete('cascade');
$table->foreignId('product_id')->references('id')->on('products')->onDelete('cascade');
$table->primary(['tag_id', 'product_id']);
$table->timestamps();
Schema::dropIfExists('product_tags');
```

## 2025_02_06_170108_create_product_rates_table.php

[database/migrations/2025_02_06_170108_create_product_rates_table.php](../../database/migrations/2025_02_06_170108_create_product_rates_table.php)

```php
Schema::create('product_rates', function (Blueprint $table) {
$table->id();
$table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
$table->foreignId('product_id')->references('id')->on('products')->onDelete('cascade');
$table->tinyInteger('rate');
$table->timestamps();
Schema::dropIfExists('product_rates');
```

## 2025_02_06_171054_create_product_variations_table.php

[database/migrations/2025_02_06_171054_create_product_variations_table.php](../../database/migrations/2025_02_06_171054_create_product_variations_table.php)

```php
Schema::create('product_variations', function (Blueprint $table) {
$table->id();
$table->foreignId('product_id')->references('id')->on('products')->onDelete('cascade');
$table->string('value');
$table->string('weight');
$table->unsignedInteger('price')->default(0);
$table->unsignedInteger('quantity')->default(0);
$table->unsignedInteger('off_sale')->default(0);
$table->unsignedInteger('sailed_quantity')->default(0);
$table->boolean('is_active')->default(true);
$table->boolean('is_special')->default(false);
$table->string('sku')->nullable();
$table->unsignedInteger('sale_price')->nullable();
$table->timestamps();
Schema::dropIfExists('product_variations');
```

## 2025_02_06_171056_create_comments_table.php

[database/migrations/2025_02_06_171056_create_comments_table.php](../../database/migrations/2025_02_06_171056_create_comments_table.php)

```php
Schema::create('comments', function (Blueprint $table) {
$table->id();
$table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
$table->foreignId('product_variation_id')->references('id')->on('product_variations')->onDelete('cascade');
$table->tinyInteger('approved')->default(0);
$table->text('comment');
$table->softDeletes();
$table->timestamps();
Schema::dropIfExists('comments');
```

## 2025_02_06_172151_create_addresses_table.php

[database/migrations/2025_02_06_172151_create_addresses_table.php](../../database/migrations/2025_02_06_172151_create_addresses_table.php)

```php
Schema::create('addresses', function (Blueprint $table) {
$table->id();
$table->string('address');
$table->string('postcode');
$table->bigInteger('city_id')->default(1);
$table->string('longitude')->nullable();
$table->string('latitude')->nullable();
$table->unsignedInteger('addressable_id');
$table->string('addressable_type');
$table->timestamps();
Schema::dropIfExists('user_addresses');
```

## 2025_02_06_172710_create_coupons_table.php

[database/migrations/2025_02_06_172710_create_coupons_table.php](../../database/migrations/2025_02_06_172710_create_coupons_table.php)

```php
Schema::create('coupons', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('code');
$table->unsignedInteger('status')->default(1);
$table->unsignedInteger('percentage');
$table->unsignedInteger('quantity');
$table->unsignedInteger('max_amount');
$table->timestamp('expired_at')->nullable();
$table->text('description')->nullable();
$table->unsignedInteger('couponable_id');
$table->string('couponable_type');
$table->timestamps();
Schema::dropIfExists('coupons');
```

## 2025_02_06_173120_create_orders_table.php

[database/migrations/2025_02_06_173120_create_orders_table.php](../../database/migrations/2025_02_06_173120_create_orders_table.php)

```php
Schema::create('orders', function (Blueprint $table) {
$table->id();
$table->unsignedInteger('code')->unique();
$table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
$table->tinyInteger('status')->default(0);
$table->unsignedInteger('VAT');
$table->unsignedInteger('total_amount');
$table->enum('delivery_methode', ['pishtaz', 'tipax'])->default('pishtaz');
$table->unsignedInteger('delivery_amount')->default(0);
$table->unsignedInteger('coupon_amount')->default(0);
$table->unsignedInteger('paying_amount')->default(0);
$table->tinyInteger('payment_status')->default(0);
$table->timestamps();
Schema::dropIfExists('orders');
```

## 2025_02_06_173735_create_order_items_table.php

[database/migrations/2025_02_06_173735_create_order_items_table.php](../../database/migrations/2025_02_06_173735_create_order_items_table.php)

```php
Schema::create('order_items', function (Blueprint $table) {
$table->id();
$table->foreignId('order_id')->references('id')->on('orders')->onDelete('cascade');
$table->foreignId('product_variation_id')->references('id')->on('product_variations')->onDelete('cascade');
$table->unsignedTinyInteger('quantity');
$table->unsignedInteger('price');
$table->unsignedInteger('coupon_amount')->default(0);
$table->timestamps();
Schema::dropIfExists('order_items');
```

## 2025_02_06_174402_create_transactions_table.php

[database/migrations/2025_02_06_174402_create_transactions_table.php](../../database/migrations/2025_02_06_174402_create_transactions_table.php)

```php
Schema::create('transactions', function (Blueprint $table) {
$table->id();
$table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
$table->foreignId('order_id')->references('id')->on('orders')->onDelete('cascade');
$table->string('track_id')->nullable();
$table->string('gateway_name');
$table->tinyInteger('status')->default(0);
$table->timestamps();
Schema::dropIfExists('transactions');
```

## 2025_02_06_175142_create_wishlists_table.php

[database/migrations/2025_02_06_175142_create_wishlists_table.php](../../database/migrations/2025_02_06_175142_create_wishlists_table.php)

```php
Schema::create('wishlists', function (Blueprint $table) {
$table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
$table->foreignId('product_variation_id')->references('id')->on('product_variations')->onDelete('cascade');
$table->primary(['user_id', 'product_variation_id']);
$table->timestamps();
Schema::dropIfExists('wishlists');
```

## 2025_02_06_175302_create_banners_table.php

[database/migrations/2025_02_06_175302_create_banners_table.php](../../database/migrations/2025_02_06_175302_create_banners_table.php)

```php
Schema::create('banners', function (Blueprint $table) {
$table->id();
$table->foreignId('attribute_id')->nullable();
$table->string('title')->nullable();
$table->string('text')->nullable();
$table->boolean('is_active')->default(true);
$table->timestamps();
Schema::dropIfExists('banners');
```

## 2025_02_06_175728_create_contact_us_table.php

[database/migrations/2025_02_06_175728_create_contact_us_table.php](../../database/migrations/2025_02_06_175728_create_contact_us_table.php)

```php
Schema::create('contact_us', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('email');
$table->string('phone');
$table->string('message');
$table->timestamps();
Schema::dropIfExists('contact_us');
```

## 2025_02_06_175842_create_settings_table.php

[database/migrations/2025_02_06_175842_create_settings_table.php](../../database/migrations/2025_02_06_175842_create_settings_table.php)

```php
Schema::create('settings', function (Blueprint $table) {
$table->id();
$table->string('address')->nullable();
$table->string('phone')->nullable();
$table->string('icon')->nullable();
$table->string('email')->nullable();
$table->text('about')->nullable();
$table->string('facebook')->nullable();
$table->string('twitter')->nullable();
$table->string('instagram')->nullable();
$table->string('youtube')->nullable();
$table->string('telegram')->nullable();
$table->string('whatsapp')->nullable();
$table->string('eta')->nullable();
$table->timestamps();
Schema::dropIfExists('settings');
```

## 2025_02_11_202021_create_buy_carts_table.php

[database/migrations/2025_02_11_202021_create_buy_carts_table.php](../../database/migrations/2025_02_11_202021_create_buy_carts_table.php)

```php
Schema::create('buy_carts', function (Blueprint $table) {
$table->id();
$table->foreignId('user_id')->references('id')->on('users')->onDelete('cascade');
$table->foreignId('product_variation_id')->references('id')->on('product_variations')->onDelete('cascade');
$table->integer('quantity');
$table->timestamps();
Schema::dropIfExists('buy_carts');
```

## 2025_03_06_150754_gallery.php

[database/migrations/2025_03_06_150754_gallery.php](../../database/migrations/2025_03_06_150754_gallery.php)

```php
Schema::create('gallery', function (Blueprint $table) {
$table->id();
$table->unsignedInteger('gallery_id');
$table->string('gallery_type');
$table->string('media');
$table->timestamps();
Schema::dropIfExists('gallery');
```

## 2025_04_12_130544_create_provinces_table.php

[database/migrations/2025_04_12_130544_create_provinces_table.php](../../database/migrations/2025_04_12_130544_create_provinces_table.php)

```php
Schema::create('provinces', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug');
$table->string('tel_prefix');
$table->timestamps();
Schema::dropIfExists('provinces');
```

## 2025_04_12_130813_create_cities_table.php

[database/migrations/2025_04_12_130813_create_cities_table.php](../../database/migrations/2025_04_12_130813_create_cities_table.php)

```php
Schema::create('cities', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug');
$table->foreignId('province_id')->constrained('provinces')->onDelete('cascade');
$table->timestamps();
Schema::dropIfExists('cities');
```

## 2025_04_13_164558_create_delivery_amounts_table.php

[database/migrations/2025_04_13_164558_create_delivery_amounts_table.php](../../database/migrations/2025_04_13_164558_create_delivery_amounts_table.php)

```php
Schema::create('delivery_amounts', function (Blueprint $table) {
$table->id();
$table->unsignedInteger('weight');
$table->unsignedInteger('price');
$table->timestamps();
Schema::dropIfExists('delivery_amounts');
```

## 2025_07_27_170344_create_call_to_admins_table.php

[database/migrations/2025_07_27_170344_create_call_to_admins_table.php](../../database/migrations/2025_07_27_170344_create_call_to_admins_table.php)

```php
Schema::create('call_to_admins', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('phone');
$table->text('text');
$table->boolean('seen')->default(false);
$table->timestamps();
Schema::dropIfExists('call_to_admins');
```

## 2025_08_01_090216_create_about_us_settings_table.php

[database/migrations/2025_08_01_090216_create_about_us_settings_table.php](../../database/migrations/2025_08_01_090216_create_about_us_settings_table.php)

```php
Schema::create('about_us_settings', function (Blueprint $table) {
$table->id();
$table->string('owner_name');
$table->string('owner_image');
$table->string('store_name');
$table->string('store_image');
$table->text('description');
$table->timestamps();
Schema::dropIfExists('about_us_settings');
```

## 2025_08_02_073118_create_nav_bar_settings_table.php

[database/migrations/2025_08_02_073118_create_nav_bar_settings_table.php](../../database/migrations/2025_08_02_073118_create_nav_bar_settings_table.php)

```php
Schema::create('nav_bar_settings', function (Blueprint $table) {
$table->id();
$table->string('title');
$table->string('link')->nullable();
$table->string('icon');
$table->tinyInteger('queue');
$table->boolean('is_active')->default(true);
$table->timestamps();
Schema::dropIfExists('nav_bar_settings');
```

## 2025_08_04_082844_create_nav_item_setting_attributes_table.php

[database/migrations/2025_08_04_082844_create_nav_item_setting_attributes_table.php](../../database/migrations/2025_08_04_082844_create_nav_item_setting_attributes_table.php)

```php
Schema::create('nav_item_setting_attributes', function (Blueprint $table) {
$table->id();
$table->foreignId('nav_bar_setting_id')->references('id')->on('nav_bar_settings')->constrained()->cascadeOnDelete();
$table->foreignId('attribute_id')->references('id')->on('attributes')->constrained()->cascadeOnDelete();
$table->timestamps();
Schema::dropIfExists('nav_item_setting_attributes');
```

## 2025_08_12_102600_create_blogs_table.php

[database/migrations/2025_08_12_102600_create_blogs_table.php](../../database/migrations/2025_08_12_102600_create_blogs_table.php)

```php
Schema::create('blogs', function (Blueprint $table) {
$table->id();
$table->string('title');
$table->foreignId('user_id')->references('id')->on('users')->cascadeOnDelete();
$table->string('slug');
$table->string('icon');
$table->unsignedInteger('views')->default(0);
$table->boolean('status');
$table->longText('description');
$table->timestamps();
Schema::dropIfExists('blogs');
```

## 2025_08_29_121852_create_slider_settings_table.php

[database/migrations/2025_08_29_121852_create_slider_settings_table.php](../../database/migrations/2025_08_29_121852_create_slider_settings_table.php)

```php
Schema::create('slider_settings', function (Blueprint $table) {
$table->id();
$table->string('title')->nullable();
$table->string('image')->nullable();
$table->foreignId('attribute_id')->constrained('attributes')->cascadeOnDelete();
$table->boolean('status')->default(1);
$table->timestamps();
Schema::dropIfExists('slider_settings');
```

## 2025_09_10_181855_create_notifications_table.php

[database/migrations/2025_09_10_181855_create_notifications_table.php](../../database/migrations/2025_09_10_181855_create_notifications_table.php)

```php
Schema::create('notifications', function (Blueprint $table) {
$table->id();
$table->string('title');
$table->string('body');
$table->boolean('seen')->default(false);
$table->timestamps();
Schema::dropIfExists('notifications');
```

## 2025_09_13_110035_create_rates_table.php

[database/migrations/2025_09_13_110035_create_rates_table.php](../../database/migrations/2025_09_13_110035_create_rates_table.php)

```php
Schema::create('rates', function (Blueprint $table) {
$table->id();
$table->unsignedTinyInteger('rate');
$table->foreignId('user_id')->constrained()->cascadeOnDelete();
$table->unsignedInteger('rateable_id');
$table->string('rateable_type');
$table->timestamps();
Schema::dropIfExists('rates');
```

## 2025_11_03_194130_create_equipments_table.php

[database/migrations/2025_11_03_194130_create_equipments_table.php](../../database/migrations/2025_11_03_194130_create_equipments_table.php)

```php
Schema::create('equipments', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('slug');
$table->string('icon')->nullable();
$table->text('description')->nullable();
$table->timestamps();
Schema::dropIfExists('equipments');
```

## 2025_11_07_123147_create_s_m_s_table.php

[database/migrations/2025_11_07_123147_create_s_m_s_table.php](../../database/migrations/2025_11_07_123147_create_s_m_s_table.php)

```php
Schema::create('s_m_s', function (Blueprint $table) {
$table->id();
$table->string('message');
$table->unsignedTinyInteger('status')->default(0);
$table->timestamps();
Schema::dropIfExists('s_m_s');
```

## 2025_11_16_165410_create_product_equipment_table.php

[database/migrations/2025_11_16_165410_create_product_equipment_table.php](../../database/migrations/2025_11_16_165410_create_product_equipment_table.php)

```php
Schema::create('product_equipment', function (Blueprint $table) {
$table->id();
$table->foreignId('product_id')->constrained()->cascadeOnDelete();
$table->foreignId('equipment_id')->constrained('equipments')->cascadeOnDelete();
$table->timestamps();
Schema::dropIfExists('product_equipment');
```

## 2026_01_03_131206_create_courses_table.php

[database/migrations/2026_01_03_131206_create_courses_table.php](../../database/migrations/2026_01_03_131206_create_courses_table.php)

```php
Schema::create('courses', function (Blueprint $table) {
$table->id();
$table->string('title');
$table->string('avatar');
$table->string('subject');
$table->longText('content');
$table->unsignedBigInteger('views')->default(0);
$table->timestamps();
Schema::dropIfExists('courses');
```

## 2026_12_06_000001_harden_commerce_records.php

[database/migrations/2026_12_06_000001_harden_commerce_records.php](../../database/migrations/2026_12_06_000001_harden_commerce_records.php)

```php
$table->boolean('inventory_reserved')->default(false);
$table->timestamp('reservation_expires_at')->nullable()->index();
$table->timestamp('delivered_at')->nullable();
$table->timestamp('return_requested_at')->nullable();
$table->timestamp('refund_requested_at')->nullable();
$table->unsignedBigInteger('refund_amount')->nullable();
$table->text('refund_card')->nullable();
$table->foreignId('coupon_id')->nullable()->constrained('coupons')->restrictOnDelete();
$table->json('product_snapshot')->nullable();
$table->unsignedBigInteger('amount_rial')->nullable();
$table->timestamp('verified_at')->nullable();
$table->string('gateway_reference')->nullable();
$table->unique('track_id');
$table->foreignId('uploaded_by')->nullable()->constrained('users')->nullOnDelete();
$table->boolean('is_temporary')->default(false)->index();
Schema::table($name, fn (Blueprint $table) => $table->softDeletes());
$table->dropForeign([$column]);
$table->foreign($column)->references('id')->on($column === 'user_id' ? 'users' : ($column === 'order_id' ? 'orders' : 'product_variations'))->restrictOnDelete();
$table->dropForeign([$column]);
$table->foreign($column)->references('id')->on($column === 'user_id' ? 'users' : ($column === 'order_id' ? 'orders' : 'product_variations'))->cascadeOnDelete();
Schema::table($name, fn (Blueprint $table) => $table->dropSoftDeletes());
$table->dropIndex(['is_temporary']);
$table->dropConstrainedForeignId('uploaded_by');
$table->dropColumn('is_temporary');
$table->dropUnique(['track_id']);
$table->dropColumn(['amount_rial', 'verified_at', 'gateway_reference']);
Schema::table('order_items', fn (Blueprint $table) => $table->dropColumn('product_snapshot'));
$table->dropConstrainedForeignId('coupon_id');
$table->dropIndex(['reservation_expires_at']);
$table->dropColumn(['inventory_reserved', 'reservation_expires_at', 'delivered_at', 'return_requested_at', 'refund_requested_at', 'refund_amount', 'refund_card']);
```

## 2026_12_06_000002_create_sms_deliveries.php

[database/migrations/2026_12_06_000002_create_sms_deliveries.php](../../database/migrations/2026_12_06_000002_create_sms_deliveries.php)

```php
Schema::table('users', fn (Blueprint $table) => $table->boolean('marketing_sms_consent')->default(false));
Schema::create('sms_deliveries', function (Blueprint $table) {
$table->id();
$table->foreignId('sms_id')->constrained('s_m_s')->restrictOnDelete();
$table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
$table->text('recipient');
$table->string('status')->default('queued')->index();
$table->string('provider_reference')->nullable();
$table->timestamps();
Schema::dropIfExists('sms_deliveries');
Schema::table('users', fn (Blueprint $table) => $table->dropColumn('marketing_sms_consent'));
```

## 2026_12_06_000003_enforce_unique_business_keys.php

[database/migrations/2026_12_06_000003_enforce_unique_business_keys.php](../../database/migrations/2026_12_06_000003_enforce_unique_business_keys.php)

```php
Schema::table($name, fn (Blueprint $table) => $table->unique($columns));
Schema::table($name, fn (Blueprint $table) => $table->index($columns[0], $index));
Schema::table($name, fn (Blueprint $table) => $table->dropUnique($columns));
```

## 2026_12_06_000004_add_financial_resolution.php

[database/migrations/2026_12_06_000004_add_financial_resolution.php](../../database/migrations/2026_12_06_000004_add_financial_resolution.php)

```php
$table->timestamp('refund_completed_at')->nullable();
$table->string('refund_reference')->nullable();
$table->timestamp('resolved_at')->nullable();
$table->unsignedBigInteger('resolved_by')->nullable();
$table->string('resolution')->nullable();
$table->string('resolution_reference')->nullable();
Schema::table('transactions', fn (Blueprint $table) => $table->dropColumn(['resolved_at', 'resolved_by', 'resolution', 'resolution_reference']));
Schema::table('orders', fn (Blueprint $table) => $table->dropColumn(['refund_completed_at', 'refund_reference']));
```
