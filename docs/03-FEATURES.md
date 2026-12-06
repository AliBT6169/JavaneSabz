# قابلیت‌ها و وضعیت تکمیل

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

«پیاده‌شده در سورس» یعنی مسیر و منطق وجود دارد؛ جز در [موارد آزموده‌شده](11-VERIFICATION.md)، کارکرد end-to-end تأیید نشده است. صفحات یا متدهای خالی به‌عنوان فیچر کامل شمرده نشده‌اند.

## بازدیدکننده و کاتالوگ

| قابلیت | رفتار | شاهد و محدودیت |
| --- | --- | --- |
| صفحه خانه | تخفیف‌دار، ویژه، پرفروش، برند برتر، دسته، بنر، اسلایدر و تنظیمات | [IndexController](../app/Http/Controllers/IndexController.php)؛ چند مجموعه بدون pagination |
| صفحه همه محصولات | فعال بودن تنوع، محصول، برند و دسته؛ گروه‌بندی ویژه/تخفیف/پرفروش | [ProductController](../app/Http/Controllers/ProductController.php) |
| جزئیات محصول | قیمت، تخفیف، موجودی، تصویر، برند، دسته، تجهیزات، نظر تأییدشده، میانگین امتیاز و مشابه‌ها | [ProductResource](../app/Http/Resources/Home/Product/ProductResource.php)؛ شناسه route شناسه Variation است |
| مرور برند و دسته | فهرست JSON و صفحه محصولات مرتبط | [BrandController](../app/Http/Controllers/BrandController.php)، [CategoryController](../app/Http/Controllers/CategoryController.php)؛ redirect slug اشتباه و صفحه 404 ناموجود، R14 |
| مجموعه Attribute | نمایش ترکیبی برندها، دسته‌ها، محصولات و تنوع‌های متصل | [AttributeController](../app/Http/Controllers/AttributeController.php) |
| جست‌وجو | SQL LIKE روی نام Product و value تنوع؛ صفحه و پیش‌نمایش نتیجه | [SearchController](../app/Http/Controllers/SearchController.php)؛ احتمال نتیجه تکراری و فیلتر فعال بودن ناهماهنگ |
| وبلاگ | فهرست منتشرشده، جزئیات، شمارش بازدید | [IndexController](../app/Http/Controllers/IndexController.php)؛ جزئیات الزام انتشار ندارد و redirect اشتباه دارد |
| آموزش | نمایش عمومی محتوا و رسانه، افزایش بازدید | [CourseController](../app/Http/Controllers/CourseController.php)؛ بدون خرید، ثبت‌نام یا آزمون آموزشی |
| درباره ما و تماس | تنظیمات فروشگاه/مالک؛ ارسال پیام نام، تلفن و متن | [web.php](../routes/web.php)، [CallToAdminController](../app/Http/Controllers/Home/CallToAdmin/CallToAdminController.php) |
| صفحات سیاست | حریم خصوصی و شرایط خدمات | [PrivacyPolicy](../resources/js/Pages/PrivacyPolicy.vue)، [TermsConditions](../resources/js/Pages/TermsConditions.vue)؛ ضمانت اجرای همه متن از سورس ثابت نمی‌شود |
| UI | RTL، فونت فارسی، dark mode، carousel، انیمیشن و toast | [app.js](../resources/js/app.js)، [Tailwind](../tailwind.config.js)، [DarkLight](../resources/js/Pages/Components/Home/DarkLight.vue) |

## حساب کاربری و خرید

| قابلیت | رفتار | شاهد و محدودیت |
| --- | --- | --- |
| ورود پیامکی | کد پنج‌رقمی، cache دو دقیقه، ساخت یا ورود User | [Auth/SMSController](../app/Http/Controllers/Auth/SMSController.php)؛ کنترل تلاش تأیید و session نیازمند اصلاح، R04 |
| ورود/ثبت‌نام فرم | email/password و ثبت cellphone؛ مسیرهای Breeze باقی مانده‌اند | [RegisteredUserController](../app/Http/Controllers/Auth/RegisteredUserController.php)، [LoginRequest](../app/Http/Requests/Auth/LoginRequest.php) |
| بازیابی و تغییر رمز | فرم reset، تأیید password فعلی و لینک email | [auth routes](../routes/auth.php)؛ mailer نمونه log است؛ ارسال واقعی ایمیل اثبات نشده |
| تأیید ایمیل | signed URL و throttle | [VerifyEmailController](../app/Http/Controllers/Auth/VerifyEmailController.php)؛ User قرارداد MustVerifyEmail را implements نکرده و خرید verified نیست |
| پروفایل غنی | اطلاعات، عکس، شهر/استان، آدرس و کدپستی | [UserController](../app/Http/Controllers/User/UserController.php)؛ id ورودی برای آدرس، R05 |
| پروفایل استاندارد | update/delete به سبک Breeze | [ProfileController](../app/Http/Controllers/ProfileController.php)؛ render به Profile/Edit ناموجود و route show بدون متد، R06 |
| علاقه‌مندی | افزودن/حذف Variation و نمایش در پنل | [WishListController](../app/Http/Controllers/User/Dashboard/WishListController.php)؛ مالکیت ورودی و ترتیب پارامتر چک وجود، R05/R15 |
| سبد | افزودن تنوع، افزایش/کاهش تعداد، حذف | [BuyCart](../app/Models/BuyCart/BuyCart.php)؛ ownership روی شناسه سبد و حذف صفر مشکل دارد |
| سفارش | اعتبارسنجی آدرس و موجودی، قیمت و ارسال، snapshot اقلام و آدرس، خالی کردن سبد | [BuyCartController](../app/Http/Controllers/User/Dashboard/BuyCartController.php)، [Order](../app/Models/Order.php) |
| تخفیف | کد مختص User، درصد، سقف، تعداد و انقضا | [CouponController](../app/Http/Controllers/CouponController.php)؛ مالکیت Order و مصرف اتمیک بررسی نشده |
| پرداخت | درخواست، صفحه ادامه، redirect و callback verify زیبال | [TransactionController](../app/Http/Controllers/User/TransactionController.php)، [PaymentController](../app/Http/Controllers/PaymentController.php)؛ R02/R03 |
| تاریخچه | سفارش، اقلام، تراکنش‌ها و وضعیت | [DashboardResource](../app/Http/Resources/Dashboard/DashboardResource.php) |
| لغو سفارش | فقط status=0؛ برای پرداخت‌شده شماره کارت و اعلان بازگشت وجه | [User/OrderController](../app/Http/Controllers/User/OrderController.php)؛ استرداد خودکار درگاه وجود ندارد |
| درخواست مرجوعی | status=2 و حداکثر دو روز از updated_at؛ اعلان مدیریت | همان Controller؛ مهلت متن سیاست 72 ساعت است، R08 |
| نظر و امتیاز | نظر با تأیید مدیر؛ امتیاز 1 تا 5 و به‌روزرسانی رأی قبلی | [CommentController](../app/Http/Controllers/CommentController.php)، [ProductVariationController](../app/Http/Controllers/User/ProductVariationController.php) |

## پنل مدیریت

تمام مسیرهای این بخش زیر `admin.*` و با middleware مدیریت ثبت شده‌اند. جدول زیر سطح کد را گزارش می‌کند؛ صحت دسترسی در تمام سناریوها آزموده نشده است.

| بخش | قابلیت موجود | مرجع |
| --- | --- | --- |
| داشبورد | سفارش منتظر، پرفروش، ناموجود، نظر/تراکنش جدید، خریداران و اعلان ندیده | [AdminController](../app/Http/Controllers/Admin/AdminController.php) |
| کاربران | ایجاد/ویرایش/حذف، جست‌وجو، آدرس، تصویر، نقش مدیر و مسدودی | [Admin/UserController](../app/Http/Controllers/Admin/UserController.php) |
| محصولات | CRUD، تصویر اصلی، تنوع‌ها، تخفیف، ویژگی ویژه، تجهیزات و گالری | [Admin/ProductController](../app/Http/Controllers/Admin/Product/ProductController.php)؛ R11 |
| برند و دسته | CRUD و فعال‌سازی؛ انتخاب برند برتر | [admin routes](../routes/admin.php) |
| Attribute | CRUD و اتصال چندریختی؛ مصرف در منو، بنر و اسلایدر | [Admin/AttributeController](../app/Http/Controllers/Admin/Attribute/AttributeController.php)؛ store از مدل Brand برای چند نوع استفاده می‌کند |
| تجهیزات | CRUD، جست‌وجو و pagination با DTO | [EquipmentController](../app/Http/Controllers/Admin/EquipmentController.php) |
| سفارش | ساخت دستی، انتخاب کاربر/اقلام، ویرایش، وضعیت و لغو | [Admin/OrderController](../app/Http/Controllers/Admin/Order/OrderController.php)؛ show و destroy متد خالی‌اند |
| موجودی | افزایش/کاهش موجودی از مسیرهای GET | [ProductVariationController](../app/Http/Controllers/Admin/ProductVariation/ProductVariationController.php) |
| تراکنش | فهرست همراه اطلاعات اقلام و کاربر | [TransactionController](../app/Http/Controllers/Admin/Transaction/TransactionController.php) |
| نظرها | فهرست، جست‌وجو و تغییر تأیید | [AdminCommentController](../app/Http/Controllers/Admin/Comments/AdminCommentController.php)؛ create خالی است |
| پیام‌های تماس | فهرست، ندیده‌ها و علامت‌گذاری همه به‌عنوان دیده‌شده | [AdminUserMailController](../app/Http/Controllers/Admin/UserMail/AdminUserMailController.php) |
| اعلان | فهرست، pagination، شمار ندیده و ثبت seen | [NotificationService](../app/Services/NotificationService.php) |
| پیامک | ارسال گروهی و ذخیره متن ارسال | [SMSService](../app/Services/SMSService.php)؛ وضعیت واقعی تک‌گیرنده ثبت نمی‌شود |
| تنظیمات | هویت فروشگاه، شبکه اجتماعی، درباره ما، منو، بنر، اسلایدر و برندهای برتر | [SettingController](../app/Http/Controllers/Admin/Setting/SettingController.php) |
| تغییر رمز مدیر | ارسال کد و بررسی رمز قبلی | [AdminPasswordChangeController](../app/Http/Controllers/Admin/Setting/AdminPasswordChangeController.php)؛ کد ارسالی مقایسه نمی‌شود، R09 |
| وبلاگ | CRUD، انتشار، تصویر و متن CKEditor | [AdminBlogController](../app/Http/Controllers/Admin/Blog/AdminBlogController.php) |
| آموزش | فهرست، ساخت، بارگذاری رسانه، نمایش عمومی و حذف | [CourseController](../app/Http/Controllers/CourseController.php)؛ edit/update/search route دارند ولی متد ندارند؛ صفحه edit خالی، R06 |

## مواردی که نباید کامل فرض شوند

Tag، Product_tag، ProductRate و ContactUs مدل/جدول دارند ولی مسیر کامل مدیریت/استفاده از آن‌ها در سطح فیچر مشاهده نشد. سیستم جدید Rate چندریختی به‌جای جدول قدیمی product_rates استفاده می‌شود. Coupon رابط CRUD مدیریت ثبت‌شده ندارد. مرجوعی فقط درخواست اعلان می‌سازد؛ فرایند تصمیم، موجودی برگشتی و استرداد وجه خودکار ندارد. پرداخت درگاه‌های دیگر، فاکتور رسمی، حسابداری، چندفروشندگی، انبار مستقل، حمل APIمحور، RBAC چندنقشی و API موبایل از این نسخه قابل نتیجه‌گیری نیستند.
