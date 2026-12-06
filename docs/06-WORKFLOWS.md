# جریان‌های کسب‌وکار و داده

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

این سند رفتار قابل مشاهده کد را توضیح می‌دهد؛ یکپارچگی درگاه و پیامک با سرویس واقعی آزمایش نشده است. نام routeهای دقیق در [مرجع مسیرها](reference/ROUTES.md) آمده است.

## ورود پیامکی

1. route مهمان `sendLoginSMSCode` درخواست شماره را با SendLoginMobileRequest اعتبارسنجی می‌کند.
2. شماره مدیر status=50 می‌گیرد؛ کاربر baned رد می‌شود. کلید cache شماره+ban و cooldown شماره+try بررسی می‌شود.
3. کد با `rand(10000,99999)` ساخته و برای دو دقیقه در cache ذخیره می‌شود؛ cooldown ارسال نیز دو دقیقه است.
4. کد به سرویس پیامک ارسال و پاسخ provider log می‌شود. پاسخ endpoint وجود یا نبود User را اعلام می‌کند.
5. route `sendVerificationCode` مقدار ورودی را با cache مقایسه و سپس cache را pull می‌کند؛ با داده نام، کاربر ساخته می‌شود و در حالت دیگر User موجود login می‌شود.
6. پنل مدیر یا پنل کاربر بر اساس is_admin انتخاب می‌شود.

در این مسیر شمارنده خطای تأیید OTP و ایجاد ban در همان Controller دیده نمی‌شود؛ session regeneration صریح مانند مسیر password هم وجود ندارد. `Registered` حتی هنگام ورود مجدد dispatch می‌شود. جزئیات R04 و R09 در سند ریسک است.

## سبد تا سفارش

```mermaid
sequenceDiagram
    participant U as کاربر / Pinia
    participant C as BuyCartController
    participant M as Models
    participant D as Database
    U->>C: افزودن ProductVariation
    C->>M: BuyCart::addToCart
    M->>D: create یا increment
    U->>C: GET completePayment
    C->>M: کنترل آدرس و موجودی
    C->>M: هزینه حمل و جمع sale_price
    C->>M: Order::Creator
    M->>D: سفارش + کپی آدرس + اقلام
    C->>D: حذف سبد کاربر
    C-->>U: فهرست سفارش‌ها
```

قیمت ردیف از `sale_price` سمت سرور محاسبه می‌شود. checkout مالیات را 9 درصد جمع کالا می‌گیرد و هزینه ارسال را اضافه می‌کند. code سفارش از آخرین code یا 10000 به‌اضافه 167 ساخته می‌شود. این تولید code در هم‌زمانی تضمین یکتایی ندارد؛ unique دیتابیس فقط برخورد را خطا می‌کند. سبد پیش از موفقیت پرداخت پاک می‌شود و سفارش پرداخت‌نشده باقی می‌ماند.

حذف/افزایش/کاهش آیتم با شناسه سبد بدون scope کاربر انجام می‌شود. decrement وقتی مقدار 1 است آن را به 0 می‌رساند و در فراخوانی بعدی حذف می‌کند. هیچ رزرو موجودی تا زمان پرداخت انجام نمی‌شود. ساخت Order و اقلام و آدرس و پاک کردن سبد یک transaction اتمیک نیست.

شواهد: [BuyCartController](../app/Http/Controllers/User/Dashboard/BuyCartController.php)، [BuyCart](../app/Models/BuyCart/BuyCart.php)، [Order](../app/Models/Order.php)، [OrderItem](../app/Models/OrderItem.php).

## محاسبه ارسال

[DeliveryAmount](../app/Models/DeliveryAmount.php) برای هر قلم از وزن تنوع تعرفه می‌گیرد، درصد استان را اعمال و سپس درصد شهر بزرگ را بر مبلغ جدید اعمال می‌کند و حاصل را در تعداد ضرب می‌کند. بنابراین درصد استان و شهر به‌صورت متوالی هستند، نه جمع ساده دو درصد. وزن تجمعی برای گزارش حساب می‌شود، اما تعرفه اصلی به‌ازای هر قلم است.

| بازه وزن در switch فعلی | شناسه تعرفه | قیمت seed به تومان |
| --- | --- | --- |
| 1 | 1 | 25,000 |
| 2 | 2 | 30,000 |
| 3 | 3 | 35,000 |
| 4 تا 5 | 4 | 40,000 |
| 6 تا 10 | 5 | 50,000 |
| 11 تا 15 | 6 | 60,000 |
| 16 تا 20 | 7 | 70,000 |
| سایر مقادیر | 8 | 80,000 |

استان مازندران 0 درصد؛ گلستان، سمنان، تهران، البرز، قزوین و گیلان 40 درصد؛ سایر استان‌ها 60 درصد. تهران، مشهد، کرج، یزد، اصفهان و شیراز 15 درصد افزوده شهر دارند. این‌ها قواعد hard-coded کد و [seed](../database/seeders/DeliveryAmountSeeder.php) هستند؛ نرخ روز حمل یا سیاست مالی معتبر بیرونی نیستند. `pishtaz/tipax` ذخیره می‌شود، ولی محاسبه تعرفه فعلی شاخه مستقل برای provider حمل ندارد.

## تخفیف

CouponChecker کد را برای User فعلی جست‌وجو، وضعیت و تاریخ انقضا را چک و درصد را روی `paying_amount` جاری Order اعمال می‌کند؛ سقف max_amount اعمال می‌شود. quantity کم یا status غیرفعال می‌شود. این مصرف هنگام اعمال کد است، نه پرداخت موفق. `id=-1` آخرین سفارش کل سیستم را انتخاب می‌کند؛ سایر idها هم با مالکیت کاربر scope نشده‌اند. تکرار اعمال روی مبلغ قبلاً کاهش‌یافته، نبود قفل و نبود اتصال صریح مصرف به سفارش از ریسک‌های مهم است.

شاهد: [CouponController](../app/Http/Controllers/CouponController.php).

## پرداخت زیبال

```mermaid
sequenceDiagram
    participant U as مرورگر
    participant A as برنامه
    participant Z as زیبال
    participant D as Database
    U->>A: GET Payment/{order_id}
    A->>D: کنترل موجودی و خواندن مبلغ
    A->>Z: request(amount * 10, orderId, callbackUrl)
    A->>D: Transaction با track_id و status=1
    A-->>U: ContinueToPayment
    U->>A: GET pay/zibal/{order_id}
    A-->>U: redirect آخرین track_id سفارش
    U->>Z: صفحه پرداخت
    Z-->>U: بازگشت به callback
    U->>A: callback(trackId, orderId)
    A->>Z: verify(trackId)
    A->>D: تغییر وضعیت + موجودی + شمار فروش
    A-->>U: Profile/Pages/Payment
```

واحد نمایش کد تومان است و برای request درگاه در 10 ضرب می‌شود. برای مدیر amount پیش از ارسال به 1000 تغییر می‌کند؛ مبلغ Order به همان مقدار اصلاح نمی‌شود. این رفتار آزمایشی در مسیر واقعی قرار دارد و باید از دامنه production جدا شود.

callback route عمومی است، اما برای شمار خرید به `Auth::user()` وابسته است. تراکنش با track_id پیدا می‌شود و order_id از request مجدداً نوشته می‌شود. کنترل تطابق Order/Transaction/User/مبلغ، کنترل پرداخت قبلی، قفل و transaction واحد دیده نمی‌شود. شاخه موفق هر بار موجودی را کم و فروش را زیاد می‌کند؛ تکرار callback از دید منطق داخلی محافظت نشده است. این تحلیل صحت وضعیت‌های پاسخ provider را تأیید نمی‌کند؛ بازبینی قرارداد زیبال پیش‌نیاز اصلاح است.

شواهد: [TransactionController](../app/Http/Controllers/User/TransactionController.php)، [PaymentController](../app/Http/Controllers/PaymentController.php)، [ProductVariation](../app/Models/ProductVariation.php).

## وضعیت‌ها و ساخت سفارش مدیر

| فیلد | مقدار | معنی در UI/کد |
| --- | --- | --- |
| order.status | 0 | انتظار تأیید |
| order.status | 1 | انتظار آماده‌سازی |
| order.status | 2 | ارسال‌شده |
| order.status | 3 | مرجوع‌شده |
| order.status | 4 | لغوشده |
| order.payment_status | 0 / 1 | پرداخت‌نشده / پرداخت‌شده |
| transaction.status | 0 / 1 / 2 | ناموفق / نامعلوم یا در انتظار / موفق |
| status ورودی مدیر | -1 | پرداخت‌نشده؛ در DB به status=0 و payment_status=0 تبدیل می‌شود |

[فرم مدیر](../resources/js/Pages/Admin/pages/Order/create.vue) دو وضعیت پرداخت و سفارش را در یک select ترکیب می‌کند. در ساخت/ویرایش سفارش مدیر مالیات 15 درصد روی کالا+حمل−تخفیف محاسبه می‌شود؛ checkout کاربر 9 درصد فقط کالا است. ساخت مدیر هزینه حمل اقلام را در حلقه overwrite می‌کند؛ ویرایش موجودی نیز اختلاف تعداد قبلی/جدید را درست حفظ نمی‌کند. ماشین حالت، enum مشترک یا گذارهای مرکزی enforceشده وجود ندارد.

## لغو و مرجوعی

Controller کاربر سفارش را با Auth user scope می‌کند. لغو فقط status=0 مجاز است؛ سفارش پرداخت‌شده شماره کارت می‌خواهد، SMS و اعلان با وعده 72 ساعت کاری ساخته می‌شود. مبلغ ذکرشده برای بازگشت `paying_amount - VAT` است. اجرای واقعی refund بانکی و برگشت موجودی در این مسیر وجود ندارد.

مرجوعی فقط status=2 و در فاصله دو روز از updated_at مجاز است و اعلان می‌سازد؛ تغییر status به 3 خودکار نیست. updated_at زمان تحویل نیست و با هر ویرایش می‌تواند تغییر کند. متن TermsConditions به 72 ساعت پس از تحویل اشاره دارد. [OrderController](../app/Http/Controllers/User/OrderController.php) مرجع رفتار است.

## آموزش و رسانه

فایل موقت توسط admin upload و با `gallery_id=10000` ثبت می‌شود؛ شناسه Galleryها در cache عمومی `course_media` نگهداری می‌شود. هنگام ساخت Course، avatar ذخیره و URLهای img/video از HTML استخراج می‌شوند؛ Galleryهای هم‌URL به شناسه Course متصل می‌شوند. پاک‌کننده هر پنج دقیقه Galleryهای همچنان دارای sentinel را حذف و cache را forget می‌کند.

ملاک سن فایل و مالک draft وجود ندارد؛ بنابراین هنگام ویرایش طولانی، اجرای scheduler می‌تواند رسانه تازه و هنوز متصل‌نشده را حذف کند. update/search/edit سمت سرور Course ناقص‌اند. hook حذف Course رکوردهای Gallery را با relation delete پاک می‌کند و avatar را حذف می‌کند؛ حذف فایل همه رسانه‌های متصل در این hook دیده نمی‌شود.

شواهد: [CourseService](../app/Services/CourseService.php)، [CourseMediaCleaner](../app/Console/Commands/Course/CourseMediaCleaner.php)، [Course](../app/Models/Course.php).

## پیامک، اعلان و نظر

SMSService شماره‌ها را در حلقه و هم‌زمان به provider ارسال می‌کند و در پایان فقط متن را ذخیره می‌کند؛ نتیجه هر گیرنده بررسی/ثبت نمی‌شود. اعلان، رکورد سفارشی دیتابیس برای مدیر است؛ push، websocket یا job ارسال نیست. نظر با approved پیش‌فرض 0 ثبت و در Resource محصول فقط approved=1 نمایش داده می‌شود. Rate برای User و Variation پیدا و ایجاد/ویرایش می‌شود؛ بررسی خرید قبلی برای نظر یا رأی مشاهده نشد.
