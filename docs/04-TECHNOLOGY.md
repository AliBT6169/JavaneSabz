# فناوری‌ها و پیکربندی

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

## هسته و نسخه‌ها

نسخه‌های زیر از lockهای مخزن‌اند؛ با محدوده نسخه در manifest تفاوت دارند. اطلاعات نسخه production در اختیار این بررسی نیست.

| فناوری | نسخه lock / الزام | نقش |
| --- | --- | --- |
| PHP | `^8.2`؛ محیط بررسی 8.2.12 | اجرای backend؛ ext-curl نیز الزام manifest است |
| Laravel | 11.39.1 | routing، middleware، container، ORM، validation، auth و scheduler |
| inertia-laravel / inertia-vue3 | 2.0.0 / 2.0.0 | اتصال Laravel و Vue بدون API مستقل صفحه‌ها |
| Vue | 3.5.13 | SFC و Composition API؛ تعدادی script با TypeScript |
| Vite | 6.0.5 | dev server و build فرانت‌اند |
| Tailwind CSS | 3.4.17 | سبک utility، forms plugin و dark mode کلاسی |
| Pinia | 2.3.1 | stateهای auth/index/search/admin |
| Axios | 1.7.9 | درخواست‌های JSON و upload |
| Ziggy | 2.4.1 | تولید URL از routeهای Laravel در Vue |
| PHPUnit | 11.5.2 | تست‌های Unit و Feature |
| Sanctum | 4.0.7 | نصب‌شده؛ استفاده از token auth در routeهای تألیفی مشاهده نشد |
| larabook/gateway | 3.5 | نصب‌شده؛ مسیر فعال زیبال HTTP مستقیم است |

[Composer](../composer.json)، [NPM](../package.json) و [فهرست کامل وابستگی‌های مستقیم](reference/DEPENDENCIES.md) منابع دقیق هستند.

## وابستگی‌های کاربردی

- `morilog/jalali` و `hekmatinasser/verta`: تاریخ شمسی؛ Jalalian در Resourceهای نمایش تاریخ استفاده می‌شود. وجود دو کتابخانه، ضرورت استفاده هم‌زمان در همه بخش‌ها را ثابت نمی‌کند.
- `symfony/dom-crawler` و `css-selector`: استخراج `img` و `video` از HTML آموزش برای اتصال Gallery.
- Tiptap 3 و extensionهای آن، lowlight: ویرایشگر محتوای آموزش و media قابل تغییر اندازه؛ [TipTapInput](../resources/js/Pages/Components/Form/TipTapInput.vue).
- CKEditor4 Vue wrapper: ویرایش متن بخش وبلاگ؛ [تنظیمات editor](../resources/js/Pages/Admin/Components/Helpers/ckEditorConfig.js).
- vue3-carousel، AOS، vue-toastification، vue-star-rating، vue-multiselect و VueUse: carousel، انیمیشن، پیام، امتیاز، انتخاب و helperهای رابط.
- heic2any: تبدیل تصویر HEIC سمت مرورگر؛ بزرگ‌ترین chunk build مشاهده‌شده مربوط به این بسته است.
- `ybazli/faker`: داده فارسی factoryها؛ در اجرای تکراری برنامه در تست، خطای redeclare helper مشاهده شد.
- Breeze، Pint، Sail، Pail، Mockery، Collision و Tinker: scaffold و ابزار توسعه. وجود Sail در Composer به معنی وجود Docker stack آماده در این مخزن نیست.

## پیکربندی و پیش‌فرض‌ها

| حوزه | تعریف کد/نمونه | نتیجه عملی |
| --- | --- | --- |
| Database | fallback کد SQLite؛ `.env.example` روی MySQL و نام `javanesabz` | موتور واقعی وابسته به محیط و config cache است |
| Session | database، 120 دقیقه، encrypt=false، HttpOnly=true، SameSite=lax | جدول sessions و تنظیم cookie مناسب deployment لازم است |
| Cache | database | OTP، cooldown و media موقت به cache وابسته‌اند |
| Queue | database، retry_after=90، after_commit=false | صرف وجود driver، اجرای business job را ثابت نمی‌کند |
| Filesystem | local/private و public disk؛ S3 config عمومی | uploadهای فعلی غالباً مستقیم به public می‌روند |
| Locale/timezone | fallback کد fa و Asia/Tehran؛ نمونه env، en و UTC | نمونه محیط با محصول فارسی همسو نیست |
| Mail | در نمونه log | وجود مسیر reset مساوی تحویل واقعی ایمیل نیست |
| Logging | channelهای Laravel با تنظیم env | متریک، trace و سامانه alert اختصاصی مشاهده نشد |

منابع: [config](reference/SOURCE-INVENTORY.md)، [.env.example](../.env.example). مقدار `.env` واقعی در مستندات بازنشر نشده است. config cache می‌تواند باعث شود تغییر env تا بازسازی cache اثر نکند.

## وضعیت ابزارسازی

`package.json` فقط scriptهای `dev` و `build` دارد. script lint، format، test frontend یا typecheck وجود ندارد. Composer script توسعه هم‌زمان server/queue/log/Vite دارد، ولی script اختصاصی test تعریف نشده است. Pint نصب است و `.editorconfig` چهار فاصله، UTF-8 و LF را تعریف می‌کند. PHPStan/Psalm، ESLint، Prettier، Vitest و Playwright در manifestهای این نسخه دیده نشدند.

مجوز Composer پروژه `MIT` اعلام شده است؛ این بررسی مالکیت محتوا، مجوز فونت YekanBakh، CKEditor یا همه وابستگی‌های گذرا را تأیید نمی‌کند. فایل LICENSE مستقل در ریشه مشاهده نشد. خروجی build و lockها نباید جای ممیزی حقوقی/امنیتی وابستگی‌ها گرفته شوند.
