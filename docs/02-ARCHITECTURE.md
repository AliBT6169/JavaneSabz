# معماری و ارتباط اجزا

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

## سبک‌های موجود

| سبک/الگو | وضعیت | شاهد |
| --- | --- | --- |
| Monolith | یک Laravel app با frontend همان مخزن و دیتابیس مشترک | [bootstrap](../bootstrap/app.php)، [app.js](../resources/js/app.js) |
| MVC و Active Record | Controller، Eloquent Model و Vue/Blade؛ منطق کسب‌وکار هم در Model و Controller | [Order](../app/Models/Order.php)، [BuyCartController](../app/Http/Controllers/User/Dashboard/BuyCartController.php) |
| Server-driven SPA با Inertia | route و بارگذاری داده در سرور؛ component و navigation در Vue | [IndexController](../app/Http/Controllers/IndexController.php)، [root view](../resources/views/app.blade.php) |
| لایه Service/Repository | در آموزش، تجهیزات، امتیاز، اعلان و SMS؛ پوشش جزئی | [فهرست Services](reference/SOURCE-INVENTORY.md) |
| DTO | انتقال داده تجهیزات و pagination؛ وابسته به Eloquent و UploadedFile | [EquipmentWithDTO](../app/DTOs/Products/EquipmentWithDTO.php) |
| DI Container | binding بعضی interfaceها؛ برخی Serviceها concrete Repository می‌گیرند | [AppServiceProvider](../app/Providers/AppServiceProvider.php) |
| Resource/Presenter | شکل‌دهی props و JSON؛ بعضی Resourceها query و منطق ترکیبی دارند | [ProductResource](../app/Http/Resources/Home/Product/ProductResource.php) |
| رویداد و lifecycle hook | `Registered` و `PasswordReset`، callback حذف مدل‌ها | [Course](../app/Models/Course.php) |

این ساختار را می‌توان «monolith با لایه‌بندی جزئی» توصیف کرد. شواهدی برای microservices، event sourcing، CQRS، hexagonal architecture یا DDD با مرزهای enforceشده وجود ندارد. نام‌گذاری پوشه Services/Interfaces به‌تنهایی Clean Architecture ایجاد نمی‌کند؛ لایه‌ها مستقیماً به Laravel، فایل‌سیستم، cache و مدل ORM وابسته‌اند.

## نمای کلی

```mermaid
flowchart LR
    Browser[Vue 3 / Pinia / Axios] --> Web[Laravel web routes]
    Web --> MW[Session / CSRF / Auth / Admin middleware]
    MW --> C[Controllers + FormRequests]
    C --> S[Services در بعضی قلمروها]
    S --> R[Repositories]
    R --> M[Eloquent Models]
    C --> M
    C --> P[Resources / Inertia props]
    P --> Browser
    M --> DB[(Relational database)]
    S --> FS[Public media files / Cache]
    C --> GW[Zibal / SMS provider]
    S --> SMS[SMS provider]
    Schedule[Laravel Scheduler] --> Cleaner[CourseMediaCleaner]
    Cleaner --> FS
    Cleaner --> DB
```

## چرخه درخواست

`public/index.php` برنامه را از `bootstrap/app.php` می‌سازد. routeهای عمومی `routes/web.php` و routeهای احراز هویت از `routes/auth.php` بارگذاری می‌شوند. مسیرهای مدیریت از callback ثبت route، با prefix `/admin` و name prefix `admin.` و middlewareهای `web,auth` ثبت می‌شوند؛ داخل `admin.php` نیز AdminMiddleware اعمال می‌شود.

درخواست نخست یک Blade shell و Inertia page دریافت می‌کند. `app.js` با glob، component نام‌برده توسط سرور را resolve می‌کند و Vue را با Inertia، Ziggy، Pinia، persisted state و toast راه می‌اندازد. درخواست‌های بعدی با Inertia یا Axios ارسال می‌شوند. مسیرهای JSON مستقل از صفحه نیز در همین گروه web هستند.

[HandleInertiaRequests](../app/Http/Middleware/HandleInertiaRequests.php) کاربر فعلی را در `auth.user` share می‌کند. داده غنی پنل با DashboardResource جداگانه ساخته می‌شود. در نتیجه frontend دو منبع وضعیت دارد: props سرور و store پایدارشده مرورگر؛ همگام‌سازی و پاک‌سازی داده بعد از logout باید آگاهانه انجام شود.

## لایه داده و منطق

در مسیر قدیمی خرید، Controller جمع قیمت و مالیات را حساب می‌کند؛ `Order::Creator` سفارش، snapshot آدرس و اقلام را ایجاد می‌کند؛ BuyCart رفتار سبد را با متدهای static و `Auth` سراسری ارائه می‌دهد. callback پرداخت نیز مستقیماً سفارش، تراکنش و موجودی را تغییر می‌دهد. واحد کاری مشترک و transaction دیتابیس در این جریان‌ها دیده نشد.

در مسیر تجهیزات، Controller از Request به DTO می‌رود، Service فایل را جابه‌جا می‌کند و Repository دیتابیس را مدیریت می‌کند. در آموزش، Service HTML را با DomCrawler برای ارتباط media به Course پردازش می‌کند. این دو قلمرو نقطه شروع مناسب برای استانداردسازی هستند؛ Repositoryهای موجود همچنان چند متد ناقص یا معیوب دارند.

Interfaceها یکدست نیستند: برخی در `app/Interfaces` و برخی در `app/Repositories` هستند؛ `EquipmentServiceInterface` در `app/Interfaces/Services` توسط EquipmentService پیاده نشده است. bindingهای Repository لزوماً استفاده عملی از آن interface در همه مصرف‌کنندگان را تضمین نمی‌کنند.

## Frontend

صفحات عمومی و اجزای مشترک عمدتاً زیر `Pages` قرار دارند؛ صفحات مدیر زیر `Pages/Admin/pages` و اجزای مدیر زیر `Pages/Admin/Components` هستند. تفکیک Pages و Components از قرارداد عمومی Inertia فراتر رفته و بسیاری componentهای غیرصفحه نیز در glob صفحات قرار می‌گیرند. پوشه Profile شامل صفحه‌ها و زیرپنل‌های تعویض‌شونده است.

Storeهای اصلی: `auth` برای کاربر/سبد/سفارش/علاقه‌مندی، `index` برای محصولات و تنظیمات، `search` برای نتیجه جست‌وجو، `admin` برای UI و اعلان. همه با `persist:true` تعریف شده‌اند. بخش عمده کد JavaScript است؛ چند SFC از `lang="ts"` و یک فایل `.ts` استفاده می‌کنند، اما script مستقل typecheck و tsconfig در ریشه دیده نشد.

## SSR و cache

فایل‌های buildشده SSR در `bootstrap/ssr` track شده‌اند، ولی entry تألیفی SSR و script build/start آن در تنظیمات فعلی وجود ندارد. از وجود این خروجی‌ها نمی‌توان SSR عملیاتی و به‌روز نتیجه گرفت. build فعلی Vite خروجی client تولید می‌کند.

cache محلی config و route موجود بود. فهرست کامل cacheشده و ثبت از سورس بدون route cache هر دو 169 مسیر داشتند و مجموعه URIها یکسان بود؛ عدد 168 در فرمان دارای `--except-vendor` ناشی از حذف مسیر vendor است. فهرست مستند routeها از سورس تازه تولید شده است. سه نام Provider ناموجود نیز در `bootstrap/providers.php` ثبت شده‌اند؛ Laravel نصب‌شده در `RegisterProviders::mergeAdditionalProviders` کلاس‌های ناموجود را فیلتر می‌کند و bootstrap تازه در بررسی موفق شد. این مورد بدهی پیکربندی است، نه خطای قطعی boot.

## محدودیت‌های مقیاس و قابلیت تغییر

queryهای داخل Resource، lazy loading در حلقه‌ها و `get()` بدون سقف در صفحه خانه و فهرست‌ها، خطر رشد query و payload را بالا می‌برند. ارسال SMS هم‌زمان در حلقه و بدون job به زمان پاسخ وب وابسته است. media روی دیسک public همان instance قرار می‌گیرد؛ چند instance بدون shared storage و هماهنگی cache با این طراحی سازگار نیستند. این‌ها محدودیت تحلیلی‌اند؛ benchmark بار انجام نشده است.
