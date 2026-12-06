# شناخت سیستم

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

## محصول و مدل مهندسی

جوانه سبز یک برنامه full-stack فروشگاهی با محتوای کشاورزی و رابط فارسی راست‌به‌چپ است. هسته کسب‌وکار آن فروش **تنوع محصول** است؛ هر Product می‌تواند چند ProductVariation با اندازه/مقدار، وزن، موجودی، قیمت و تخفیف متفاوت داشته باشد. سبد، سفارش، علاقه‌مندی، نظر و امتیاز عمدتاً روی Variation کار می‌کنند. بخش آموزش محتوای HTML و رسانه دارد؛ مدرکی برای فروش دوره، ثبت‌نام، اشتراک یا LMS کامل در سورس دیده نشد.

نوع کار مهندسی، توسعه کاربردی وب مبتنی بر چارچوب و CRUD است. اجزای سفارشی مانند تعرفه حمل، OTP، callback پرداخت، مدیریت رسانه و نمایش محتوای غنی به آن اضافه شده‌اند. استفاده از DTO و Repository در بخش‌هایی دیده می‌شود، اما این الگو در کل پروژه یکنواخت نیست.

شواهد: [route عمومی](../routes/web.php)، [route کاربر](../routes/auth.php)، [route مدیریت](../routes/admin.php)، [ProductVariation](../app/Models/ProductVariation.php)، [CourseService](../app/Services/CourseService.php).

## بازیگران

| بازیگر | دسترسی و هدف |
| --- | --- |
| بازدیدکننده | مشاهده محصول و محتوا، جست‌وجو، مشاهده صفحات سیاست، ارسال پیام به مدیریت، شروع ورود |
| کاربر واردشده | پروفایل و آدرس، سبد، سفارش، درخواست پرداخت، تخفیف، علاقه‌مندی، نظر، امتیاز، درخواست لغو/مرجوعی |
| مدیر | همان مدل User با `is_admin`؛ مدیریت کالا، کاربران، سفارش‌ها، محتوا، تنظیمات، پیام‌ها، اعلان و پیامک |
| زیبال | دریافت درخواست پرداخت و تأیید server-to-server در callback |
| پنل پیامک | ارسال OTP، پیام گروهی و پیام‌های عملیاتی |
| اپراتور سرور | اجرای برنامه، scheduler، backup و نگهداری؛ تعریف نقش زیرساختی در مخزن موجود نیست |

مدیریت guard جداگانه ندارد؛ همان `web` session و مدل User استفاده می‌شود. در مسیر مدیریت، middleware نقش بررسی می‌شود؛ جزئیات ضعف‌های کنترل مالکیت در [سیاست‌ها](07-SECURITY-AND-POLICIES.md) ثبت شده است.

## نقشه قلمروها

| قلمرو | اجزای اصلی |
| --- | --- |
| هویت | User، Auth controllers، LoginRequest، OTP و cache |
| کاتالوگ | Product، ProductVariation، Category، Brand، Attribute، Equipment، Gallery |
| تجارت | BuyCart، Order، OrderItem، Coupon، Transaction، DeliveryAmount، Address |
| تعامل | Wishlist، Comment، Rate، CallToAdmin، Notification، SMS |
| محتوا و نمایش | Blog، Course، Setting، AboutUsSetting، NavBarSetting، Banner، SliderSettings |
| زیرساخت | Eloquent، session/cache/queue database drivers، Vite، scheduler |

این‌ها مرزهای مفهومی‌اند؛ package یا ماژول مستقل deployشدنی نیستند. کلاس‌ها به یکدیگر، دیتابیس مشترک و Auth سراسری وابسته‌اند.

## مرزهای شناسایی‌شده

رابط‌ها عمدتاً routeهای `web` با پاسخ Inertia یا JSON هستند. فایل `routes/api.php` و API عمومی نسخه‌دار در مخزن نیست. Sanctum نصب است، ولی مسیرهای مشاهده‌شده بر مبنای session هستند. تماس مستقیم پرداخت و پیامک با Laravel HTTP Client انجام می‌شود. نام providerهای Google/Facebook در schema کاربر وجود دارد، اما OAuth قابل استفاده از این مورد به‌تنهایی نتیجه نمی‌شود.

در مخزن pipeline CI/CD، Dockerfile، تعریف محیط production، worker manager، backup job یا ابزار مانیتورینگ تجاری دیده نشد. پیکربندی‌های پیش‌فرض S3، Redis، SES و Slack اثبات استفاده عملی از آن سرویس‌ها نیستند.

## واژه‌نامه پروژه

| اصطلاح | معنای واقعی در این کد |
| --- | --- |
| Product | محصول پایه، نام، توضیح، برند، دسته و تصویر |
| Variation | واحد قابل خرید؛ فیلد `value` معمولاً سایز/مقدار است |
| Attribute | مجموعه بازاریابی چندریختی؛ می‌تواند برند، دسته، محصول و تنوع را گروه‌بندی کند |
| Equipment | اطلاعات/تجهیزات مرتبط با محصول از طریق pivot؛ کالای مستقل سفارش‌پذیر نیست |
| BuyCart | سبد دیتابیسی کاربر |
| Gallery | اشاره چندریختی به فایل رسانه؛ نام جدول مفرد `gallery` است |
| `sailed_quantity` | شمار فروش ثبت‌شده؛ املای موجود در schema و کد حفظ شده است |
| `baned` | پرچم مسدودی حساب؛ با همین املا ذخیره می‌شود |
| `queue` در NavBarSetting | ترتیب نمایش منو؛ ارتباطی با صف پردازش Laravel ندارد |
| UserMails | پیام‌های فرم تماس در `call_to_admins`؛ صندوق ایمیل واقعی نیست |
| Transaction | تلاش پرداخت؛ لزوماً معادل یک پرداخت موفق نیست |
