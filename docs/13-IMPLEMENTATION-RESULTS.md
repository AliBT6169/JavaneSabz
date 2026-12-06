# نتیجه اصلاحات و وضعیت فعلی

این سند وضعیت کد پس از درخواست اجرای اصلاحات را ثبت می‌کند. اسناد 01 تا 11 گزارش مبنای مهندسی معکوس‌اند؛ برای رفتار جدید، این سند، [قرارداد تغییرات](12-IMPLEMENTATION-CONTRACT.md)، [راهنمای انتشار](14-RELEASE-AND-RECOVERY.md) و سورس فعلی مرجع‌اند. همه تغییرات محلی‌اند؛ migration روی دیتابیس اصلی، انتشار، push، تعویض credential حساب سرویس یا عملیات بانکی واقعی انجام نشده است.

## معماری و تضمین‌ها

monolith Laravel/Inertia حفظ شده و use caseهای Checkout، Inventory، Pricing، Payment، Coupon، Lifecycle، Profile، Catalog و FinancialResolution در سرویس‌های مجزا قرار گرفته‌اند. Controllerها قرارداد HTTP/صفحه را مدیریت می‌کنند. قواعد خرید به متدهای static وابسته به Auth در Model واگذار نمی‌شوند. transaction و ترتیب قفل سفارش/تراکنش/موجودی در نقاط حساس مشخص شده‌اند.

| حوزه | تغییر نهایی و شاهد |
| --- | --- |
| مالکیت | CartService، UserProfileService، CouponService و TransactionController از User فعلی scope می‌کنند؛ Wishlist شناسه دیگری را رد می‌کند |
| موجودی | رزرو هنگام checkout، مقدار مثبت و سقف 255، کاهش conditional و قفل؛ ExpireReservations رزرو منقضی را یک بار آزاد می‌کند |
| قیمت | PricingService مشترک مدیر/کاربر؛ integer تومان، VAT روی کالا پس از تخفیف؛ پیش‌فرض قابل تنظیم 9٪؛ quote مدیر از همان سرور |
| سفارش | ایجاد اتمیک آدرس/اقلام/رزرو/پاک‌سازی سبد؛ snapshot مشخصات و قیمت؛ سفارش دارای پرداخت یا تخفیف/تلاش پرداخت از نظر مالی قفل می‌شود؛ ثبت پرداخت دستی مدیر نیازمند رسید و تأیید صریح دریافت وجه است |
| پرداخت | adapter زیبال با timeout و اعتبارسنجی result؛ مبلغ ثابت ریالی، local attempt پیش از شبکه، جلوگیری از درخواست مبهم تکراری، بازیابی callback با proof امضاشده |
| callback | بدون session، عدم اعتماد به orderId مرورگر، تطبیق مبلغ/سفارش، رفتار یک‌باره با قفل و verified_at؛ نتیجه عمومی بدون اطلاعات شخصی؛ پرداخت دیرهنگام/ناسازگار به بررسی دستی |
| شکست شبکه | تلاش مبهم ذخیره می‌ماند؛ retry کور شبکه وجود ندارد؛ پنل پیگیری برای تطبیق نتیجه واقعی؛ پاسخ 201 نیازمند inquiry معتبر است |
| لغو/مرجوعی | انتقال وضعیت مشخص؛ رزرو/فروش یک بار اصلاح می‌شود؛ مهلت 72 ساعت از delivered_at؛ بازپرداخت با ثبت درخواست، رسید و تأیید مدیر؛ انتقال بانکی خودکار نیست |
| تاریخچه | soft delete User/Product/Variation و FK محافظ؛ snapshot OrderItem و مبلغ Transaction؛ داده قدیمی هنگام migration بدون تغییر مجدد موجودی backfill می‌شود |
| هویت | OTP random امن، hash در cache، TTL، cooldown، سقف تلاش، consume اتمیک و rotate session؛ رمز مدیر نیازمند OTP واقعی؛ ban در مسیرهای ورود/session |
| شماره موبایل | تغییر شناسه اصلی ورود نیازمند کد شماره جدید؛ آدرس از Auth و شهر از DB معتبر می‌آید |
| حذف حساب | جلوگیری از حذف هنگام پرونده مالی باز؛ ناشناس‌سازی اطلاعات حساب و حذف نرم همراه حفظ اسناد تجاری؛ این کار سیاست retention حقوقی را تعیین نمی‌کند |
| HTML/media | بازسازی HTML با allowlist و HTML5 parser نصب‌شده؛ حذف script/style/handler و پروتکل ناامن، sanitize هنگام read و write؛ اعتبارسنجی مرکزی upload، فایل‌های Course با نام UUID و نوع MIME |
| آموزش | edit/update/search تکمیل، draft media با owner و TTL دیتابیسی، claim اتمیک، cleanup منقضی و حذف فایل پس از commit |
| کاتالوگ | visibility یکسان فعال بودن، pagination و سقف نتیجه، eager load و aggregate، canonical slug/404، جست‌وجوی بدون تکرار |
| frontend | state حساب در حافظه و hydrate از سرور؛ پاک‌سازی داده persist قدیمی، تغییر سبد پس از پاسخ موفق، busy guard، خطا با request_id، lazy import HEIC |
| SMS | صف رمزگذاری‌شده و گزارش هر گیرنده؛ رضایت صریح بازاریابی و بررسی دوباره آن هنگام ارسال؛ شکست مبهم نیازمند بررسی و بدون ارسال تکراری خودکار |
| ابزار | suite ایزوله SQLite، suite هم‌زمان چندفرایندی MySQL/MariaDB، تست واقعی loopback HTTP، تست Pinia، بررسی SFC/import/PHP/Pint و workflow CI |
| backup | snapshot DB و media، رمزگذاری secretstream با کلید مستقل، checksum، verify و extract فقط در مسیر جدید؛ restore آزمایشی SQLite و تست خرابی/کلید غلط |
| لاگ | request_id سرور، actor/order/transaction IDs؛ رخداد موفق پس از commit؛ processor حذف فیلد حساس و متن exception؛ لاگ‌های کندی/خطای provider و command سلامت |

## نگاشت ریسک‌ها

R01 تا R20 در سطح تغییرات کد و آزمون‌های ثبت‌شده رسیدگی شده‌اند. R01 همچنان **نیازمند تعویض اسرار فعال در حساب سرویس توسط مالک** است؛ حذف literal از سورس، تاریخچه Git یا token فعال را باطل نمی‌کند. R18 **نیازمند اجرای workflow روی GitHub و نصب نمونه تنظیمات در میزبان واقعی** است. سلامت production، کارایی تحت بار واقعی، ارسال/پرداخت واقعی، مالکیت قانونی محتوا و سیاست نگهداری داده با این تغییرات گواهی نشده‌اند.

در R13 snapshot داده قدیمی از وضعیت فعلی کاتالوگ backfill می‌شود و با legacy_snapshot مشخص است؛ اطلاعاتی که قبلاً حذف یا تغییر کرده قابل بازسازی قطعی نیست. هیچ داده تکراری در migration خودکار حذف نمی‌شود؛ پیش‌بررسی توقف می‌کند تا مالک داده تطبیق دهد.

## محدودیت‌های صریح

- تعویض خود framework و کتابخانه‌ها به آخرین نسخه، audit vulnerability برخط و مهاجرت به نسخه major جدید، جزو تغییرات انجام‌شده نیست. نصب Symfony sanitizer به علت timeout دسترسی Packagist موفق نشد؛ parser HTML5 نصب‌شده با allowlist محافظه‌کارانه استفاده و تست شده است. این کار جای ممیزی مستقل امنیتی را نمی‌گیرد.
- تست‌های محیط local/mock اثبات رفتار حساب واقعی provider نیستند. مرجع adapter از نمونه‌های رسمی زیبال و ملی پیامک گرفته شده؛ فرایند staging با merchant/الگوی SMS واقعی باید قبل از انتشار طی شود.
- suite هم‌زمان روی MariaDB 10.4 محلی اجرا شده است؛ job CI برای MySQL 8.4 آماده است و اجرای آن در GitHub هنوز مشاهده نشده است.
- تست کامل مرورگر، ممیزی accessibility و typecheck جامع TypeScript انجام نشده‌اند؛ SFC compile، import check، store tests و build وجود دارند.
- endpointها همچنان session-based هستند؛ API عمومی نسخه‌دار جدید ساخته نشده است. verbهای تغییر وضعیت و مصرف‌کنندگان داخل مخزن هماهنگ شده‌اند؛ کلاینت بیرونی شناسایی‌شده‌ای در دسترس نبود.
- نمونه‌های deploy باید با TLS، مسیرها، کاربر سرویس، نیاز حمل‌ونقل و ظرفیت واقعی تطبیق داده شوند. backup فقط در private storage است؛ ارسال offsite و retention خودکار در میزبان تنظیم نشده است.

## منابع provider و ابزار

[نمونه رسمی request زیبال](https://github.com/zibalco/gateway-php-sample/blob/master/simpleRequest.php)، [نمونه رسمی callback زیبال](https://github.com/zibalco/gateway-php-sample/blob/master/callback.php)، [کدهای result/status رسمی](https://github.com/zibalco/gateway-php-sample/blob/master/functions.php)، [نمونه رسمی REST پیامک](https://github.com/Melipayamak/melipayamak-Asp.net-Core/blob/master/RestClientAsync.cs)، [PHP Sodium secretstream](https://www.php.net/manual/en/function.sodium-crypto-secretstream-xchacha20poly1305-init-push.php).
