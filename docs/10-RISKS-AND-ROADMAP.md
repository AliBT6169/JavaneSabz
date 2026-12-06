# ریسک‌ها، بدهی فنی و مسیر اصلاح

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

یافته‌ها از سورس و بررسی محدود محلی‌اند؛ بهره‌برداری امنیتی، پرداخت یا پیامک واقعی انجام نشده است. P0 به معنی نیاز به رسیدگی فوری در صورت استفاده عملی از این نسخه، P1 اولویت بعدی برای صحت/امنیت هسته و P2 بهبود نگهداری/عملیات است. وضعیت همه موارد در این مستندسازی **باز** است؛ کد محصول اصلاح نشده است.

## اولویت‌ها و معیار پذیرش

| شناسه | اولویت | یافته و شاهد | اقدام و معیار پذیرش پیشنهادی |
| --- | --- | --- | --- |
| R01 | P0 | credential/token literal در [SMSService](../app/Services/SMSService.php)، [OTP](../app/Http/Controllers/Auth/SMSController.php)، [لغو](../app/Http/Controllers/User/OrderController.php) و [پرداخت](../app/Http/Controllers/PaymentController.php) | شناسایی و تعویض مقادیر فعال، انتقال به config/env؛ نبود secret واقعی در سورس/نمونه/لاگ، تست با fake provider |
| R02 | P0 | callback عمومی به Auth متکی است؛ orderId درخواست را به Transaction می‌نویسد؛ guard تکرار و transaction ندارد؛ [PaymentController](../app/Http/Controllers/PaymentController.php) | lookup immutable بر track_id، تطابق مبلغ/سفارش/تأیید، lock و idempotency؛ callback تکراری، موازی و بدون session موجودی را یک بار تغییر دهد |
| R03 | P0 | درخواست و redirect پرداخت بدون ownership و شرط paid؛ override مبلغ مدیر به 1000؛ [TransactionController](../app/Http/Controllers/User/TransactionController.php) | scope کاربر و وضعیت معتبر، حذف رفتار آزمایشی از production؛ سفارش دیگری/پرداخت‌شده رد و مبلغ request با رکورد مالی یکسان باشد |
| R04 | P1 | OTP با rand، بدون شمار خطای تأیید و بدون regeneration صریح؛ [SMSController](../app/Http/Controllers/Auth/SMSController.php) | secure random، throttle و شمار تلاش، TTL/مصرف یک‌باره و session rotate؛ کد نامعتبر، منقضی، مصرف‌شده، مسدود و retry تست شوند |
| R05 | P0 | ownership ناقص روی [سبد](../app/Models/BuyCart/BuyCart.php)، [حذف سبد](../app/Http/Controllers/User/Dashboard/BuyCartController.php)، [علاقه‌مندی](../app/Http/Controllers/User/Dashboard/WishListController.php)، [آدرس](../app/Http/Controllers/User/UserController.php) و [تخفیف](../app/Http/Controllers/CouponController.php) | Auth-derived IDs و Policy/scope؛ آزمون دو کاربر ثابت کند مشاهده/تغییر داده دیگری ممکن نیست |
| R06 | P1 | routeهای Course edit/update/search و Profile show متد ندارند؛ Profile/Edit و 404 component وجود ندارند؛ [routes](reference/ROUTES.md) | تکمیل یا حذف مسیرهای ناقص؛ همه routeهای محصول به action/view موجود و رفتار مورد انتظار برسند؛ stubهای resource هم تعیین تکلیف شوند |
| R07 | P1 | مالیات و پایه محاسبه کاربر/مدیر متفاوت؛ ساخت سفارش مدیر حمل را overwrite می‌کند؛ تغییر تعداد در update موجودی اختلاف صفر می‌سازد؛ [User checkout](../app/Http/Controllers/User/Dashboard/BuyCartController.php)، [Admin order](../app/Http/Controllers/Admin/Order/OrderController.php) | calculator و state transition مشترک، snapshot مالی و atomicity؛ چند قلم، تغییر تعداد، تخفیف و حالت پرداخت با انتظار مشخص تست شوند |
| R08 | P1 | مهلت مرجوعی دو روز از updated_at در کد، 72 ساعت از تحویل در [Terms](../resources/js/Pages/TermsConditions.vue)؛ refund و stock reversal خودکار ندارند | تصمیم محصول و زمان delivered_at؛ تطبیق متن/کد و تست مرز زمان؛ فرایند استرداد و موجودی روشن و قابل ردیابی باشد |
| R09 | P1 | کد تغییر رمز مدیر فقط format validate می‌شود و با cache مقایسه نمی‌شود؛ [Controller](../app/Http/Controllers/Admin/Setting/AdminPasswordChangeController.php) | مقایسه، انقضا، مصرف یک‌باره و کنترل تلاش؛ کد ساختگی/منقضی نتواند تغییر رمز را تکمیل کند؛ baned و is_admin در ورود هم یکدست شوند |
| R10 | P1 | رسانه موقت cache سراسری با sentinel و پاک‌کننده پنج‌دقیقه‌ای بدون age/owner؛ [CourseService](../app/Services/CourseService.php)، [Cleaner](../app/Console/Commands/Course/CourseMediaCleaner.php) | draft owner و created_at/TTL، قفل یا claim اتمیک؛ ویرایش طولانی و دو مدیر هم‌زمان رسانه یکدیگر را از دست ندهند |
| R11 | P1 | `$equipments` در store محصول در ورودی اختیاری ممکن است تعریف نشود؛ `$salePrice` با off_sale=null تعریف نمی‌شود؛ [ProductController](../app/Http/Controllers/Admin/Product/ProductController.php) | default اولیه و محاسبه همیشگی، validation آرایه variations و مقادیر مالی؛ محصول بدون تجهیزات و تخفیف null با قیمت صحیح ساخته شود |
| R12 | P1 | recursion در [RateService::find](../app/Services/RateService.php) و [NotificationRepository::find](../app/Repositories/NotificationRepository.php)؛ متدهای relation در [EquipmentRepository](../app/Repositories/EquipmentRepository.php) روی Builder/Collection صدا می‌شوند، dontHave نادرست است | اصلاح delegation و relation API، قرارداد null و return؛ متدهای find/attach/detach/sync با داده موجود/ناموجود آزموده شوند |
| R13 | P1 | cascade روی داده تجاری، snapshot ناقص، Transaction بدون مبلغ مستقل؛ rollback equipment نام اشتباه؛ [schema](reference/DATABASE-SCHEMA.md) | تصمیم نگهداری تاریخچه، FK مناسب، snapshot immutable و rollback درست؛ حذف/ویرایش کالا تاریخچه مالی را تغییر ندهد |
| R14 | P2 | redirect وبلاگ به `$blog->product->slug`؛ برند/دسته به route فهرست redirect می‌کنند؛ null guard ناقص؛ [Index](../app/Http/Controllers/IndexController.php)، [Brand](../app/Http/Controllers/BrandController.php)، [Category](../app/Http/Controllers/CategoryController.php) | canonical route و findOrFail/404 مناسب؛ slug غلط و id ناموجود پاسخ صحیح دهند؛ انتشار در show نیز enforce شود |
| R15 | P1 | is_exist علاقه‌مندی پارامتر معکوس؛ تعداد صفر سبد؛ filter حذف Course بدون return؛ optimistic mutation و catch خالی؛ [Wishlist](../app/Http/Controllers/User/Dashboard/WishListController.php)، [Course UI](../resources/js/Pages/Admin/pages/Courses/index.vue)، [authStore](../resources/js/Pages/Components/Helper/authStore.js) | اصلاح شرط/آرایه و rollback UI در خطا؛ حذف یک آموزش فقط همان ردیف را بردارد؛ قطع شبکه سبد را کاذب تغییر ندهد |
| R16 | P1 | تست‌های scaffold با Controller و Factory drift دارند؛ Faker در suite با redeclare متوقف شد؛ DB تست در xml غیرفعال است؛ [tests](reference/SOURCE-INVENTORY.md)، [phpunit](../phpunit.xml) | دیتابیس تست enforce، رفع lifecycle وابستگی و fixtureها؛ suite کامل قابل تکرار و بدون سرویس خارجی یا DB واقعی پاس شود |
| R17 | P2 | get بدون سقف، lazy relations و query در Resource؛ SMS هم‌زمان؛ chunk بزرگ HEIC؛ [Index](../app/Http/Controllers/IndexController.php)، [ProductResource](../app/Http/Resources/Home/Product/ProductResource.php)، [SMSService](../app/Services/SMSService.php) | pagination و eager loading اندازه‌گیری‌شده، job پیامک و import تنبل؛ بودجه query/payload/latency با داده نماینده تعریف شود |
| R18 | P2 | CI/deploy/backup/alert و lint/typecheck frontend در مخزن نیست؛ [scripts](../package.json) | pipeline قابل تکرار، build artifact، smoke و restore؛ معیار دقیق در سند عملیات |
| R19 | P1 | HTML ذخیره‌شده با v-html/innerHTML و uploadهای public/SVG بدون sanitization مرکزی؛ [CourseShow](../resources/js/Pages/CourseShow.vue)، [BlogShow](../resources/js/Pages/BlogShow.vue)، [media request](../app/Http/Requests/Course/AddMediaToCourseRequest.php) | HTML allowlist و upload policy مشترک، نگاشت type به MIME و storage امن؛ محتوای فعال و type ناسازگار رد شود |
| R20 | P2 | Providerهای ناموجود، interface مصرف‌نشده، coupon relation نامتناسب schema، Comment بدون SoftDeletes trait؛ [providers](../bootstrap/providers.php)، [Coupon](../app/Models/Coupon.php)، [Comment](../app/Models/Comment.php) | حذف config مرده، قراردادهای همسو و نام‌گذاری یکدست؛ bootstrap پاک و relationها در محیط حساس به case آزموده شوند |

متدهایی مانند RateService::find یا بعضی relationهای Equipment ممکن است در مسیر اصلی فعلی مصرف نشده باشند. نقص آن‌ها در سطح کد مشخص است؛ رخ دادن crash در production یا reachability آن‌ها در این بررسی ثابت نشده است. Providerهای ناموجود توسط Laravel نصب‌شده فیلتر می‌شوند و boot تازه موفق بود؛ R20 خطای قطعی boot گزارش نمی‌کند.

## ترتیب اجرای اصلاحات

### مرحله 1: تثبیت مرز اعتماد

R01، R02، R03 و R05 پیش از اتکا به این نسخه برای فروش واقعی بررسی شوند. معیار خروج: اسرار خارج از کد، مالکیت تمام داده‌های کاربر enforceشده، callback بدون session و تکرارپذیر امن، مبلغ تطبیق‌داده‌شده و موجودی یک‌بار تغییر کند. اصلاح باید با fake provider و دیتابیس ایزوله اثبات شود.

### مرحله 2: صحت کسب‌وکار

R04، R07، R08، R09، R10، R11، R13 و R19؛ calculator مشترک، قواعد مرجوعی، OTP، فایل و نگهداری تاریخچه تثبیت شوند. معیار خروج: جدول وضعیت‌ها و قوانین مالی واحد، تست مرزها و failure pathها، و رفتار معلوم برای refund و موجودی.

### مرحله 3: قراردادها و تجربه کامل

R06، R12، R14، R15 و R16؛ routeهای ناقص، nullها، relationها و UI نامطمئن رفع شوند. معیار خروج: suite قابل تکرار، صفحه/route بدون مقصد مفقود و رفتار صحیح خطا/قطع شبکه.

### مرحله 4: عملیات و رشد

R17، R18 و R20؛ پس از تثبیت صحت، اندازه‌گیری کارایی، صف واقعی SMS، تنظیمات پاک، CI/CD و backup/restore اضافه شوند. معیار خروج: release قابل بازتولید و قابل بازیابی با معیارهای عملیاتی روشن. تخمین زمان این مراحل بدون شناخت تیم، سرور و داده واقعی قابل اتکا نیست.
