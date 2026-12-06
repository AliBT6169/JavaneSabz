# مدل داده و ماندگاری

> گزارش تاریخی پیش از اصلاحات است. برای رفتار فعلی، [نتیجه اصلاحات](13-IMPLEMENTATION-RESULTS.md) و [اعتبارسنجی نهایی](15-FINAL-VALIDATION.md) را بخوانید.

مبنای این سند [migrationها](reference/DATABASE-SCHEMA.md) و [مدل‌ها](reference/SOURCE-INVENTORY.md) است؛ اسکیما یا داده production خوانده و تطبیق داده نشده است. 37 مدل و 39 فایل migration با 44 تعریف Schema::create وجود دارد؛ تعداد جدول با تعداد فایل migration برابر نیست، چون migrationهای پایه چند جدول می‌سازند.

## روابط هسته

```mermaid
erDiagram
    USERS ||--o{ BUY_CARTS : owns
    USERS ||--o{ ORDERS : places
    USERS ||--o{ TRANSACTIONS : attempts
    USERS ||--o{ WISHLISTS : saves
    USERS ||--o{ COMMENTS : writes
    BRANDS ||--o{ PRODUCTS : contains
    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ PRODUCT_VARIATIONS : offers
    PRODUCT_VARIATIONS ||--o{ BUY_CARTS : selected
    ORDERS ||--o{ ORDER_ITEMS : snapshots
    ORDERS ||--o{ TRANSACTIONS : attempted
    PRODUCT_VARIATIONS ||--o{ ORDER_ITEMS : purchased
    PRODUCT_VARIATIONS ||--o{ WISHLISTS : saved
    PRODUCT_VARIATIONS ||--o{ COMMENTS : reviewed
    PRODUCTS ||--o{ PRODUCT_EQUIPMENT : has
    EQUIPMENTS ||--o{ PRODUCT_EQUIPMENT : describes
    PROVINCES ||--o{ CITIES : contains
```

این نمودار روابط منطقی هسته را نشان می‌دهد. Eloquent در `Order::transaction` رابطه hasOne تعریف کرده، ولی schema روی `transactions.order_id` unique ندارد و مسیر پرداخت چند تلاش ایجاد می‌کند؛ در سطح داده رابطه بالقوه یک‌به‌چند است.

## جدول‌های کسب‌وکار

| گروه | جدول | داده و ملاحظات |
| --- | --- | --- |
| هویت | users | cellphone یکتا، email یکتای nullable، password nullable، نقش is_admin، baned، نام و شمار خرید؛ name در DB unique نیست |
| کاتالوگ | products | برند، دسته، slug یکتا، تصویر و توضیح HTML؛ قیمت و موجودی در این جدول نیست |
| کاتالوگ | product_variations | value، weight از نوع string، price، sale_price، off_sale، quantity، sailed_quantity، sku و پرچم فعال/ویژه |
| دسته‌بندی | categories / brands | slug یکتای nullable، وضعیت فعال، icon و is_best |
| مجموعه‌ها | attributes / attributables | slug یکتا و icon؛ اتصال چندریختی برند/دسته/محصول/تنوع؛ index نوع و شناسه |
| تجهیزات | equipments / product_equipment | اطلاعات تجهیزات و pivot محصول؛ pivot فاقد unique مرکب صریح است |
| سبد | buy_carts | user، variation و quantity از نوع integer؛ unique مرکب و حداقل مثبت DB ندارد |
| سفارش | orders | code یکتا، مبالغ integer unsigned، VAT، روش ارسال enum، status و payment_status |
| اقلام | order_items | FK سفارش و Variation؛ quantity از نوع unsignedTinyInteger؛ price مبلغ کل همان ردیف است |
| پرداخت | transactions | user، order، track_id nullable و gateway_name؛ track_id در DB unique نیست |
| تخفیف | coupons | code، درصد، سقف، quantity، expired_at و مقصد چندریختی؛ code در DB unique نیست |
| آدرس | addresses | شهر، کدپستی، متن، طول/عرض جغرافیایی و مقصد چندریختی؛ city_id FK صریح ندارد |
| جغرافیا | provinces / cities | نام، slug و پیش‌شماره استان؛ FK شهر به استان |
| حمل | delivery_amounts | weight و price؛ کد lookup بر شناسه‌های ثابت 1 تا 8 تکیه دارد |
| علاقه‌مندی | wishlists | primary مرکب user_id و product_variation_id؛ ستون id ندارد |
| نظر | comments | user، variation، متن، approved، softDeletes |
| امتیاز | rates | user و مقصد چندریختی؛ rate از نوع unsignedTinyInteger؛ unique رأی کاربر/هدف ندارد |
| امتیاز قدیمی | product_rates | user و Product، rate؛ مسیر فعلی امتیاز از rates استفاده می‌کند |
| محتوا | blogs / courses | وبلاگ با نویسنده، status و views؛ آموزش با title، subject، avatar، content و views؛ بدون publication status |
| رسانه | gallery | نام جدول مفرد؛ gallery_id، gallery_type و media؛ مسیر عمومی فایل |
| تنظیمات | settings / about_us_settings | هویت فروشگاه، آدرس، شبکه‌ها، متن و تصاویر معرفی؛ singleton با first() در مصرف‌کنندگان |
| نمایش | nav_bar_settings / nav_item_setting_attributes | عنوان، route link، icon، ترتیب، وضعیت و اتصال Attribute |
| نمایش | banners / slider_settings | ارتباط با Attribute؛ nullable بودن و وضعیت در دو جدول یکسان نیست |
| پشتیبانی | call_to_admins | پیام فرم تماس و seen؛ مسیر فعال تماس این جدول را می‌نویسد |
| پشتیبانی قدیمی | contact_us | مدل/جدول دیگر تماس؛ مسیر فعال با آن یکی نیست |
| اعلان | notifications | title، body و seen؛ اعلان عمومی مدیریت با schema سفارشی است |
| پیامک | s_m_s | متن پیام و status؛ جدول گزارش تک‌گیرنده/پاسخ provider وجود ندارد |
| برچسب | tags / product_tags | slug یکتا و pivot با primary مرکب؛ فیچر کامل routeشده مشاهده نشد |

## جدول‌های زیرساخت

`password_reset_tokens` و `sessions` برای هویت؛ `cache` و `cache_locks` برای cache؛ `jobs`، `job_batches` و `failed_jobs` برای صف تعریف شده‌اند. جدول `migrations` را خود Laravel مدیریت می‌کند. نصب Sanctum به معنی وجود migration و مصرف token در سورس این پروژه نیست.

## روابط چندریختی

| رابطه | ستون‌ها | مصرف‌کننده |
| --- | --- | --- |
| addressable | addressable_id/type | User و Order؛ هنگام سفارش یک کپی آدرس ساخته می‌شود |
| gallery | gallery_id/type | User، ProductVariation و Course |
| attributable | attributable_id/type به‌همراه attribute_id | Product، Brand، Category و ProductVariation در سمت Attribute |
| rateable | rateable_id/type | مسیر فعال رأی‌دهی ProductVariation |
| couponable | couponable_id/type | CouponChecker مستقیماً مقصد User را می‌جوید |

کلاس کامل PHP در type ذخیره می‌شود؛ morphMap صریح در provider مشاهده نشد. تغییر namespace مدل‌ها می‌تواند نیازمند مهاجرت مقادیر type باشد. در Gallery نام متد `galleryable()` با ستون‌های `gallery_id/type` هم‌نام نیست؛ در سمت User/Variation/Course از morph name برابر gallery استفاده می‌شود.

Coupon در schema یک مقصد مستقیم دارد، ولی چند مدل رابطه `morphToMany` با نام couponable تعریف کرده‌اند که به pivot جداگانه متکی است. سازگاری این رابطه‌ها با schema باید پیش از استفاده خارج از CouponChecker اصلاح/آزموده شود.

## ماندگاری، حذف و تمامیت

بسیاری FKها cascade delete دارند؛ حذف User می‌تواند سفارش‌ها و تراکنش‌ها را نیز حذف کند. حذف Variation می‌تواند اقلام سفارش و نظر/علاقه‌مندی مرتبط را حذف کند. این رفتار با نگهداری تاریخچه تجاری تعارض بالقوه دارد و باید تصمیم محصول/داده باشد. برای comments ستون deleted_at تعریف شده، اما مدل Comment از trait SoftDeletes استفاده نمی‌کند؛ داشتن ستون به‌تنهایی حذف نرم را فعال نمی‌کند.

OrderItem مقدار `sale_price * quantity` را به‌عنوان price ذخیره می‌کند؛ نام، value و تصویر در زمان نمایش از محصول زنده خوانده می‌شوند. بنابراین snapshot مالی ردیف وجود دارد، اما snapshot کامل هویت کالا وجود ندارد. Transaction مبلغ مستقل immutable ذخیره نمی‌کند و Resource مبلغ را از Order جاری می‌گیرد؛ ویرایش سفارش می‌تواند نمایش تاریخچه مبلغ را تغییر دهد.

عملیات چندمرحله‌ای checkout، پرداخت، تخفیف و تغییر سفارش در transaction مشترک یا قفل موجودی قرار نگرفته‌اند. قیود یکتای لازم برای جلوگیری از چند سبد مشابه، رأی تکراری یا callback تکراری کامل نیستند. محدودیت unsignedTinyInteger روی تعداد اقلام نیز با quantity عمومی سبد یکسان نیست.

Rollback تجهیزات اشتباهاً `equipment` را drop می‌کند، درحالی‌که up جدول `equipments` می‌سازد. این مورد در [R13](10-RISKS-AND-ROADMAP.md) ثبت شده است. seed حمل به شناسه‌های ترتیبی ثابت وابسته است؛ اجرای تکراری Seederهای مبتنی بر create تضمین idempotency ندارد.
