# امنیت و سیاست‌های سیستم

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

سه سطح در این سند جداست: **رفتار اجرایی کد**، **متن اعلام‌شده در سایت** و **سیاست پیشنهادی مهندسی**. این گزارش ممیزی نفوذ، تأیید حقوقی یا گواهی انطباق نیست. هیچ credential، شماره کارت واقعی یا مقدار `.env` در آن بازنشر نشده است.

## احراز هویت و مجوز

| موضوع | رفتار موجود | فاصله یا محدودیت |
| --- | --- | --- |
| هویت اصلی | guard `web` با session و User مشترک | مدیر guard و جدول مستقل ندارد |
| نقش مدیر | auth + AdminMiddleware با `is_admin`؛ رد با 404 | نقش‌های ریزدانه/مجوزهای عملیاتی و Policy class وجود ندارد |
| ورود password | Laravel Auth::attempt و RateLimiter بر email+IP؛ session regenerate | کنترل baned در این مسیر دیده نمی‌شود |
| ورود مدیر | cache شمار تلاش، lookup نام و Hash::check | is_admin و baned در خود handler چک نمی‌شوند؛ middleware مقصد دسترسی پنل را جداگانه محدود می‌کند |
| OTP | کد پنج‌رقمی، TTL و cooldown دو دقیقه | شمار خطای تأیید، throttle بر IP و secure random در مسیر مشاهده نشد |
| اعتبارسنجی | 34 FormRequest و اعتبارسنجی inline | authorizeها true هستند؛ اعتبارسنجی وجود id، مالکیت آن را اثبات نمی‌کند |
| ایمیل | signed/throttled verification route | User، MustVerifyEmail را implements نکرده؛ خرید middleware verified ندارد |
| تغییر رمز مدیر | کد هشت‌رقمی ارسال می‌شود و رمز قبلی چک می‌شود | code صرفاً از نظر قالب validate می‌شود و با cache مقایسه نمی‌شود |

شواهد: [auth config](../config/auth.php)، [AdminMiddleware](../app/Http/Middleware/AdminMiddleware.php)، [LoginRequest](../app/Http/Requests/Auth/LoginRequest.php)، [AdminLogin](../app/Http/Controllers/Admin/AdminLogin.php)، [SMSController](../app/Http/Controllers/Auth/SMSController.php)، [تغییر رمز مدیر](../app/Http/Controllers/Admin/Setting/AdminPasswordChangeController.php).

## مرز اعتماد و مالکیت داده

| ورودی غیرقابل اعتماد | مصرف فعلی | ارزیابی |
| --- | --- | --- |
| شناسه آیتم سبد | increment/decrement/delete با whereId | scope user ندارد؛ ریسک دسترسی بین کاربران R05 |
| user_id علاقه‌مندی در URL | مستقیماً در create/delete استفاده می‌شود | باید از Auth گرفته شود |
| id پروفایل در body | آدرس برای آن id ذخیره می‌شود؛ User اصلی با Auth update می‌شود | امکان تغییر آدرس هدف دیگر از نظر کد |
| order_id درخواست پرداخت | سفارش با find و آخرین تراکنش آن خوانده می‌شود | محدودیت مالکیت و paid بودن دیده نمی‌شود |
| order_id تخفیف | بدون user scope؛ -1 آخرین سفارش سراسری | هدف تخفیف می‌تواند سفارش کاربر فعلی نباشد |
| trackId/orderId callback | verify بر trackId؛ orderId درخواست در تراکنش نوشته می‌شود | اتصال immutable تراکنش و سفارش و مبلغ enforce نشده |
| HTML مدیریتی | ذخیره محتوا و نمایش با v-html/innerHTML | sanitizer صریح در زنجیره مشاهده نشد؛ ریسک stored XSS |
| upload عمومی | move مستقیم به public؛ بعضی مسیرها SVG می‌پذیرند | کنترل type، extension، active content و مسیر سرو باید یکپارچه شود |

لغو/مرجوعی برخلاف موارد بالا در Controller با user_id فعلی scope شده است. این شاهد مثبت نباید به بقیه endpointها تعمیم داده شود. جزئیات و معیار اصلاح در [ریسک‌ها](10-RISKS-AND-ROADMAP.md) آمده است.

## CSRF، session و داده مرورگر

routeها از گروه web استفاده می‌کنند و استثنای CSRF سفارشی در bootstrap مشاهده نشد. بااین‌حال چند عملیات تغییر‌دهنده با GET انجام می‌شود: تکمیل سفارش، ساخت درخواست پرداخت، تغییر موجودی مدیر، mark-seen پیام‌ها، ارسال کد تغییر رمز و افزایش بازدید. استفاده از گروه web، GETهای دارای اثر را به عملیات مناسب CSRF تبدیل نمی‌کند.

پیش‌فرض session دارای HttpOnly و SameSite=lax است؛ secure cookie از env گرفته می‌شود و encrypt پیش‌فرض false است. اثبات HTTPS، تنظیم reverse proxy یا headerهای CSP/HSTS در زیرساخت واقعی خارج از دامنه این مخزن است. مسیر password session را regenerate و logout آن را invalidate می‌کند؛ در OTP و ورود مدیر regeneration صریح مشاهده نشد.

Storeهای Pinia با persist=true داده کاربر، آدرس، سبد و سفارش را پایدار می‌کنند. در نبود storage override، این قابلیت از storage مرورگر استفاده می‌کند. این داده نباید مبنای authorization باشد. پاک‌سازی داده روی logout، انقضای session و تغییر کاربر باید جداگانه آزموده شود؛ `index` و `search` در logout store احراز هویت به‌طور صریح پاک نمی‌شوند.

## اسرار و سرویس‌های خارجی

در کدهای پیامک و پرداخت، مقادیر credential/token/merchant به‌صورت literal وجود دارند؛ `config/services.php` برای این دو provider تنظیم متمرکز ندارد. [SMSService](../app/Services/SMSService.php)، [Auth/SMSController](../app/Http/Controllers/Auth/SMSController.php)، [User/OrderController](../app/Http/Controllers/User/OrderController.php) و [PaymentController](../app/Http/Controllers/PaymentController.php) نقاط اصلی‌اند. مقادیر در این اسناد تکرار نشده‌اند. اعتبار فعلی آن‌ها آزمایش نشده است؛ باید شناسایی، در صورت استفاده فعال تعویض و به تنظیمات محیط منتقل شوند.

پاسخ provider پیامک در مسیر OTP log می‌شود. در مرجوعی نیز زمان‌ها log می‌شوند. سیاست redaction مرکزی، retention لاگ یا audit trail تغییرات مالی/مدیریتی در مخزن تعریف نشده است. ارسال پیامک گروهی نتیجه تک‌گیرنده را نگه نمی‌دارد و callback پرداخت trace تجاری قابل اتکا با مبلغ immutable ندارد.

## سیاست‌های تجاری استخراج‌شده

| موضوع | کد موجود | متن عمومی / ناسازگاری |
| --- | --- | --- |
| نهایی شدن خرید | payment_status در callback تغییر می‌کند؛ Order قبل از پرداخت ایجاد می‌شود | متن خدمات نهایی شدن سفارش را بعد از پرداخت می‌داند |
| مالیات | checkout کاربر 9٪ کالا؛ مدیر 15٪ پایه متفاوت | سیاست مشترک، نرخ واحد و نسخه محاسبه تعریف نشده |
| ارسال | تعرفه وزن و درصد استان/شهر در کد | زمان تحویل واقعی یا SLA قابل استخراج نیست |
| لغو | فقط status=0؛ در پرداخت‌شده card_number و اعلان دستی | پیام لغو وعده بازپرداخت در 72 ساعت کاری دارد؛ refund خودکار نیست |
| مرجوعی | status=2 و حداکثر دو روز از updated_at | [TermsConditions](../resources/js/Pages/TermsConditions.vue): 72 ساعت پس از تحویل |
| نظر | ثبت عمومی کاربر واردشده؛ نمایش پس از approved=1 | تأیید خرید قبلی شرط ثبت نیست |
| حساب مسدود | baned در ارسال OTP بررسی می‌شود | enforce سراسری روی session فعال یا ورود password دیده نمی‌شود |
| تخفیف | مختص User، درصد، سقف، quantity و expired_at | مصرف هنگام اعمال، نه پرداخت موفق؛ تکرار و هم‌زمانی کنترل کامل ندارد |

نرخ‌ها و وعده‌ها صرفاً بازتاب کد هستند؛ این سند درستی مالیاتی، بانکی یا قانونی آن‌ها را تأیید نمی‌کند.

## حریم خصوصی اعلام‌شده و اجرای قابل مشاهده

[PrivacyPolicy](../resources/js/Pages/PrivacyPolicy.vue) جمع‌آوری اطلاعات هویتی، تماس، آدرس، سفارش، تراکنش و اطلاعات فنی را بیان می‌کند؛ استفاده برای سفارش، پشتیبانی، اطلاع‌رسانی و بهبود تجربه و اشتراک استثنایی برای حمل/پرداخت یا الزام قانونی را توضیح می‌دهد. مدل‌ها و جدول session بخشی از این داده‌ها را ذخیره می‌کنند. ارسال شماره تماس به provider SMS و اطلاعات سفارش به درگاه نیز در کد وجود دارد.

retention، پاک‌سازی حساب، رضایت بازاریابی پیامکی، export داده، حداقل‌سازی اطلاعات، audit دسترسی و فرایند درخواست حریم خصوصی در مخزن به‌صورت سیاست اجرایی کامل تعریف نشده‌اند. حذف حساب مسیر دارد، ولی cascadeها ممکن است تاریخچه تجاری را حذف کنند؛ این مساوی فرایند مدیریت‌شده حذف داده نیست. متن SSL و محدودیت اشخاص مجاز در صفحه سیاست، به‌تنهایی شاهد پیکربندی production نیست.

## سیاست مهندسی پیشنهادی

این بندها پیشنهادند و هنوز با این مستندسازی enforce نشده‌اند:

1. تمام دسترسی‌های متعلق به کاربر از رابطه Auth user یا Policy معتبر شروع شوند؛ نقش/شناسه و وضعیت frontend قابل اعتماد نباشد.
2. پرداخت فقط از تراکنش سرور و سفارش متصل به آن مشتق شود؛ مبلغ ذخیره‌شده، تأیید provider، idempotency و atomicity شرط ثبت موفقیت باشند.
3. اسرار در env/secret manager، تنظیمات در config و logهای حساس redacted باشند؛ نمونه credential واقعی در seed/documentation وارد نشود.
4. HTML با allowlist سمت سرور و رسانه با محدودیت نوع/حجم/مقصد و نام امن پذیرفته شود.
5. عملیات مؤثر بر خرید و وضعیت با verb مناسب و CSRF انجام شود؛ retry و تکرار رفتار مشخص داشته باشند.
6. نرخ‌ها، وضعیت‌ها و پنجره‌های زمانی از منبع واحد و قابل آزمون بیایند؛ متن حقوقی با رفتار اجرا همسان شود.
7. تاریخچه مالی و سفارش از حذف یا ویرایش مخرب مدل‌های جاری مستقل نگهداری شود؛ retention و backup تعریف و restore آزموده شود.
