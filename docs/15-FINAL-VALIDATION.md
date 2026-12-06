# اعتبارسنجی نهایی تغییرات

این گزارش مربوط به اصلاحات محلی این درخواست است. شاخه پایه master و commit آغازین `72b83c0` بود؛ commit/push یا deployment انجام نشده است. دیتابیس اصلی و `.env` موجود تغییر نکرده‌اند. تمام داده‌های تست، credentialها و حساب‌ها ساختگی‌اند.

## اجرای قابل تکرار

```powershell
npm run check:php
npm run check
npm test
npm run build
php vendor/bin/pint --test
php vendor/bin/phpunit --do-not-cache-result
```

برای backup tests، extension sodium باید فعال باشد؛ در محیط Windows این بررسی با `php -d extension=sodium` فعال شد. در sandbox حاضر مسیر temp سیستم قابل نوشتن نبود؛ برای PHPUnit/Pint به PHP گزینه `-d sys_temp_dir=ABSOLUTE_PROJECT_PATH/storage/framework/testing` داده شد. این تنظیم خاص محیط بررسی است و php.ini کاربر تغییر نکرده است.

تست‌ها قبل از ساخت Laravel، config/route/service cache را از cache اصلی جدا و DB_URL را خالی می‌کنند. SQLite با `:memory:` اجباری است؛ TestCase هر دیتابیس غیرایزوله را رد می‌کند. در همه تست‌ها درخواست HTTP بیرونی مسدود است؛ فقط GatewayTransportTest آن را با URLهای جایگزین‌شده loopback باز می‌کند و سرور محلی پس از تعداد درخواست مشخص خودکار پایان می‌یابد.

## دامنه تست‌ها

| حوزه | شواهد |
| --- | --- |
| خرید/موجودی | checkout موفق، rollback کمبود موجودی، حفظ سبد، رزرو آخرین کالا، انقضا و آزادسازی یک‌باره |
| مجوز | کاربر دوم نمی‌تواند سبد/علاقه‌مندی/سفارش/پرداخت/آدرس دیگری را تغییر دهد؛ نقش مدیر روی همه مسیرهای admin ثبت است |
| پرداخت | مبلغ ریالی ثابت، تکرار درخواست، callback بدون auth، idempotency، مبلغ نامطابق، failure، 201/inquiry، رزرو منقضی، تلاش مبهم و callback بازیابی‌شده |
| سفارش مدیر | قیمت مشترک، تغییر تعداد و delta موجودی، غیرقابل‌تغییر بودن سند پرداخت‌شده، manual payment ثبت‌شده و گذار وضعیت معتبر |
| لغو/مرجوعی/مالی | شماره کارت رمزگذاری‌شده، اصلاح یک‌باره موجودی، پنجره زمان تحویل، درخواست مرجوعی تکراری، رسید بازپرداخت و تطبیق مالی فقط توسط مدیر |
| OTP/حساب | hash، TTL، cooldown، سقف تلاش، یک‌بارمصرف، rotate session، account ban، رمز مدیر و اثبات موبایل جدید |
| HTML/رسانه | XSS/handler/style/URL ناسالم، HTML بازسازی‌شده، SVG و extension اجرایی و type mismatch، draft متعلق به مدیر، claim، حذف منقضی و پاک‌سازی فایل پس از commit |
| پیامک | رضایت بازاریابی و مسدودی، رمزگذاری گیرنده، queue، ثبت acceptance، job تکراری، failure و پس‌گرفتن رضایت پیش از ارسال |
| قراردادها | تمام actionهای route و componentهای literal موجودند؛ SFCها و importهای case-sensitive بررسی می‌شوند |
| لاگ | request_id سرور، حذف credential/PII/متن exception، عدم ثبت موفقیت روی rollback و ثبت پس از commit بیرونی |
| backup | encrypt/decrypt/checksum، extract در مسیر جدید، restore دیتابیس SQLite جدا، تشخیص tamper، کلید غلط و truncation |
| migration | fresh DB، rollback کامل تست‌های media/backup، upgrade نمونه legacy و جلوگیری از کاهش دوباره موجودی |
| frontend | پاسخ‌محور بودن تغییر سبد، حفظ state هنگام failure، busy guard، checkout، logout، پیام خطا و محاسبه integer |

## نتیجه اجرای نهایی

- PHPUnit اصلی: **93 تست، 812 assertion، موفق**؛ شامل تست‌های backup با sodium و transport واقعی loopback.
- suite هم‌زمان MariaDB: **2 تست، 9 assertion، موفق**؛ آخرین موجودی و callbackهای موازی.
- frontend: **8 تست موفق**؛ بررسی syntax و import برای **182 component Vue** نیز موفق است.
- build client موفق است؛ هشدار chunk بزرگ HEIC همچنان وجود دارد، اما HEIC اکنون فقط هنگام تبدیل با import پویا بارگذاری می‌شود.
- Pint و بررسی نحوی PHP اجرا شده‌اند؛ خروجی قابل بازتولید با commandهای بالای همین سند است.

هیچ پوشش عددی coverage ادعا نشده است؛ تعداد assertion تضمین پوشش تمام حالت‌ها نیست. دیتابیس MariaDB آزمایشی پس از آزمون با shutdown بسته شد؛ سرور شبیه‌ساز HTTP خودکار پایان می‌یابد.

## هم‌زمانی دیتابیس واقعی

یک instance MariaDB 10.4.32 جدا با datadir اختصاصی زیر storage/framework/testing و پورت loopback 43316 برای این بررسی ساخته شد. هیچ دیتابیس سرویس موجود استفاده نشد. suite `phpunit.mysql.xml` فقط دیتابیس `javanesabz_test` را می‌پذیرد.

دو تست با processهای PHP مستقل و اتصال‌های DB مستقل اجرا شدند: رقابت برای آخرین واحد موجودی و callbackهای هم‌زمان روی یک تراکنش. نتیجه **2 tests / 9 assertions، موفق** بود. up/down migrationها هم روی همین DB اجرا شدند. بررسی یک مشکل index وابسته به FK در rollback InnoDB یافت و اصلاح شد. job CI برای MySQL 8.4 آماده است؛ اجرای GitHub آن در این جلسه مشاهده نشده است.

برای اجرای محلی suite هم‌زمان فقط DB آزمایشی اختصاصی آماده کنید:

```powershell
php vendor/bin/phpunit --configuration phpunit.mysql.xml --do-not-cache-result
```

مقدارهای host/port/user/password را برای همان دیتابیس آزمایشی در environment تعیین کنید. تنظیم نمونه password داخل xml صرفاً برای سرویس موقت CI است و credential production نیست.

## محدودیت‌ها

مرورگر end-to-end، بار production، ممیزی نفوذ مستقل، صحت حساب provider، تحویل SMS واقعی، تراکنش/استرداد بانکی واقعی، restore واقعی MySQL با داده عملیاتی و انتشار روی میزبان انجام نشده‌اند. backup در SQLite به‌صورت واقعی restore شده؛ نتیجه MySQL concurrency را نباید به restore MySQL تعمیم داد. نسخه dependencyها به‌روزرسانی major نشده‌اند و audit برخط به دلیل محدودیت اتصال Packagist کامل نشده است.

Pint روی PHPهای مخزن اجرا شده و بخشی از diff صرفاً یکدست‌سازی فرمت و حذف import بی‌استفاده است. فایل‌های vendor و node_modules دستکاری نشده‌اند. SSR قدیمی source اجرایی جدید محسوب نمی‌شود و deployment باید از client build فعلی استفاده کند.
