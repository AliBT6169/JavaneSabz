# پایپلاین‌ها و عملیات

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

## آنچه اکنون وجود دارد

| پایپلاین | منبع | رفتار |
| --- | --- | --- |
| نصب PHP | [composer.json](../composer.json) و lock | PSR-4 autoload، package discovery بعد از dump؛ publish assets بعد از update |
| ایجاد اولیه پروژه | Composer scripts | کپی env، ساخت key، ساخت فایل SQLite و migrate در post-create؛ با env نمونه MySQL همسو نیست |
| توسعه هم‌زمان | `composer dev` | concurrently: serve روی 8080، queue:listen با tries=1، pail و npm dev |
| توسعه frontend | `npm run dev` | Vite با Laravel/Vue plugins و refresh |
| build | `npm run build` | Vite client build در public/build؛ CSS، فونت، chunk و manifest |
| آزمون | [phpunit.xml](../phpunit.xml) | suites Unit و Feature؛ بدون pipeline CI تعریف‌شده |
| زمان‌بندی | [console routes](../routes/console.php) | CourseMediaCleaner هر پنج دقیقه؛ inspire ساعتی |
| تولید DTO | `php artisan make:dto Name` | command اختصاصی ساخت کلاس؛ از مسیرهای backslash استفاده می‌کند |

در فایل‌های بررسی‌شده، GitHub Actions، GitLab CI، Jenkins، Dockerfile/compose، اسکریپت deploy، health monitor بیرونی، supervisor و IaC وجود ندارد. این نبودن در مخزن، نبودن هرگونه زیرساخت خارج از مخزن را اثبات نمی‌کند.

## راه‌اندازی محلی با دیتابیس جدا

قبل از اجرای commandهای Laravel، config/route cache موجود می‌تواند تنظیمات محیط دیگری را فعال نگه دارد. برای تست یا seed فقط دیتابیس محلی/آزمایشی مشخص استفاده شود. `RefreshDatabase` در تست‌ها و Seederها تغییر داده انجام می‌دهند؛ در بررسی حاضر تست‌ها با SQLite حافظه‌ای و cacheهای مجزا اجرا شدند.

ترتیب زیر راهنمای پیشنهادی برای checkout تازه و محیط توسعه است؛ در این بررسی نصب دوباره یا seed روی دیتابیس موجود اجرا نشده است:

```powershell
composer install
npm ci
Copy-Item .env.example .env
```

کپی env فقط وقتی فایل محلی موجود نیست انجام شود. متغیرهای DB را برای دیتابیس تازه محلی، APP_URL را برای نشانی توسعه و locale/timezone را متناسب با محصول تنظیم کنید. مقدار APP_KEY باید مخصوص همان محیط باشد. در محیط موجود، key را بی‌دلیل عوض نکنید چون داده/session رمزگذاری‌شده می‌تواند نامعتبر شود.

```powershell
php artisan key:generate
php artisan migrate
```

قبل از `php artisan db:seed`، [DatabaseSeeder](../database/seeders/DatabaseSeeder.php)، adminSeeder و factoryهای فراخوانی‌شده بازبینی شوند. seed مدیر داده ورود ثابت دارد و در مستندات بازنشر نشده است. Seederها idempotent نیستند و برای حمل به شناسه‌های ثابت وابسته‌اند. نمونه داده به معنی داده مناسب production نیست.

```powershell
composer dev
```

برای اجرای تفکیک‌شده می‌توان server را با `php artisan serve --port=8080` و frontend را با `npm run dev` در دو ترمینال اجرا کرد. queue listener در اسکریپت dev موجود است؛ job کسب‌وکار سفارشی در app مشاهده نشد. برنامه برای OTP و خرید به داده و سرویس‌های خارجی وابسته است؛ بالا آمدن صفحه ورود اثبات سلامت همه جریان‌ها نیست.

## build و انتشار asset

Vite از `resources/js/app.js` وارد می‌شود؛ همه Vueهای زیر Pages با import.meta.glob قابل resolve هستند. Blade root از manifest استفاده می‌کند. output client در `.gitignore` است، ولی `bootstrap/ssr` از قبل track شده است. script تولید/اجرای SSR در این نسخه موجود نیست؛ در deployment آن را فعال و به‌روز فرض نکنید.

build بررسی‌شده موفق بود؛ هشدار داده قدیمی Browserslist و chunk بزرگ heic2any حدود 1.35 MB minified داشت. TipTap حدود 418 KB و app حدود 345 KB بود. این اندازه‌ها مربوط به همان build و تنظیمات فعلی‌اند، نه اندازه انتقال کل هر صفحه. تغییر dependency یا import می‌تواند آن‌ها را تغییر دهد.

## scheduler و commandها

زمان‌بند به اجرای بیرونی `php artisan schedule:run` هر دقیقه یا اجرای `schedule:work` در محیط توسعه نیاز دارد. وجود تعریف schedule به معنی فعال بودن آن در production نیست. برای مشاهده برنامه می‌توان `php artisan schedule:list` را در محیط صحیح اجرا کرد.

| command | اثر | ملاحظه |
| --- | --- | --- |
| app:course-media-cleaner | حذف Gallery با sentinel=10000 و فایل‌های مرتبط از cache course_media | هر پنج دقیقه؛ سن فایل و draft owner ندارد؛ خطر حذف زودهنگام |
| app:clean-users-command | حذف همه Userهای غیرمدیر | command مخرب است؛ در schedule فعلی نیست و در بررسی اجرا نشده |
| make:dto | نوشتن کلاس زیر app/DTOs | helper توسعه، بدون overwrite فایل موجود؛ portability مسیر نیازمند بازبینی |
| inspire | متن نمونه Laravel | ساعتی؛ کار تجاری نیست |

منابع: [Commands](reference/SOURCE-INVENTORY.md)، [console.php](../routes/console.php).

## پایپلاین پیشنهادی CI/CD

این بخش طرح پیشنهادی است؛ با این مستندسازی workflow اجرایی اضافه نشده است.

```mermaid
flowchart LR
    Commit[Commit / PR] --> Install[composer install + npm ci]
    Install --> Static[PHP lint + Pint check]
    Static --> Test[Tests با DB ایزوله و HTTP fake]
    Test --> Build[npm run build]
    Build --> Review[Review و تأیید تغییر]
    Review --> Stage[Staging + migrate + smoke]
    Stage --> Deploy[انتشار artifact و config محیط]
    Deploy --> Observe[Health / error / business metrics]
```

تست‌ها باید وابستگی SMS/پرداخت را fake کنند و هیچ پیام یا تراکنش واقعی از CI ارسال نشود. پس از اصلاح suite فعلی، تست مالکیت، مبلغ، callback تکراری، موجودی هم‌زمان و تخفیف اولویت بالاتری از افزایش صرف درصد coverage دارند. نصب development dependencies برای مرحله test/build لازم است؛ artifact production می‌تواند جدا آماده شود.

## استقرار و بازیابی پیشنهادی

سرور باید document root را به `public` بدهد و اجرای PHP در مسیر upload را محدود کند؛ env و storage خصوصی نباید عمومی باشند. فایل‌های upload فعلی فقط در storage/app/public نیستند: `public/images/...` و `public/videos/course` نیز داده ماندگار محصول‌اند و در backup لازم‌اند.

قبل از deploy: backup سازگار DB و media، بررسی migration و rollback، تثبیت config محیط و اسرار، build با lockها و smoke روی staging. پس از deploy: `/up` برای health اولیه، مسیرهای عمومی/ورود/پنل و بررسی scheduler/worker. `/up` سلامت پرداخت، موجودی، پیامک و صحت محاسبات مالی را اثبات نمی‌کند.

اجرای `config:cache` و `route:cache` باید پس از تعیین env و هم‌تراز شدن سورس انجام شود. در بررسی هم‌شرط، تعداد و مجموعه URIهای route cache محلی و سورس یکسان بود؛ برابری تمام تنظیمات یا actionهای cache از این مقایسه نتیجه نمی‌شود. rollback کد الزاماً migration و فایل‌ها را برنمی‌گرداند؛ rollback تجهیزات هم خطای نام جدول دارد. restore backup باید در محیط مجزا آزموده شود؛ برنامه RPO/RTO، retention و مسئول عملیات در مخزن تعریف نشده است.

## پایش پیشنهادی

لاگ خطا، خطای provider، شکست/تکرار callback، سفارش بدون پرداخت، اختلاف مبلغ، موجودی منفی، سن رسانه موقت، شکست schedule و خطای دسترسی باید قابل ردیابی باشند. شناسه سفارش/تراکنش برای correlation مناسب است؛ OTP، credential و اطلاعات کامل بانکی نباید log شوند. ابزار alert، audit trail و dashboard عملیاتی آماده در مخزن مشاهده نشد.
