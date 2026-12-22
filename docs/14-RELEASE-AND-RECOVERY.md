# انتشار، رسیدگی مالی و بازیابی

این دستورالعمل برای اپراتور است؛ در این بررسی هیچ فرمان migration، seed، restore یا پرداخت روی محیط اصلی اجرا نشده است. پیش از هر تغییر محیط اصلی، backup قابل بازیابی و اجرای staging لازم است. نمونه‌های میزبان در [deploy](../deploy/nginx.conf.example) قرار دارند و نیازمند تطبیق مسیر/TLS/کاربر سرویس هستند.

## پیش‌نیاز انتشار

1. workflow تست/ساخت را روی شاخه اجرا و نتیجه را بررسی کنید. PHP 8.2، PDO موتور DB، curl، fileinfo، DOM، mbstring و sodium برای backup لازم‌اند. Node 22 در CI استفاده می‌شود.
2. مقدارهای ZIBAL_MERCHANT و SMS_* را در محیط تنظیم کنید. credentialهای قدیمی در سورس قبلی بوده‌اند؛ در حساب provider تعویض شوند. از نوشتن credential در commit، فرمان خط‌فرمان، screenshot و لاگ خودداری کنید.
3. APP_KEY محیط را حفظ کنید؛ refund_card و شماره گیرنده SMS با آن رمزگذاری شده‌اند. برای backup، BACKUP_ENCRYPTION_KEY کلید مستقل 32 بایتی base64 است و باید خارج از همان محل backup، در secret manager محافظت شود. بدون این دو کلید، بازیابی داده رمزگذاری‌شده ممکن نیست.
4. ENV production: APP_DEBUG=false، URL صحیح HTTPS، SESSION_SECURE_COOKIE=true، QUEUE_CONNECTION=database، LOG_STACK=daily و LOG_LEVEL=info؛ retention لاگ و دسترسی فایل‌ها متناسب با سیاست سازمان تعیین شود. `.env.example` الگوی بدون secret است.
5. در محیط مقصدِ مشخص، `php artisan commerce:audit` را پیش از migration اجرا کنید. duplicate track/cart/rate/pivot، quantity نامعتبر و رسانه sentinel قدیمی باید تعیین تکلیف شوند. حذف یا merge خودکار داده انجام نمی‌شود. draftهای قدیمی مالک شناخته‌شده ندارند و به draft جدید نسبت داده نمی‌شوند.

## توالی انتشار پیشنهادی

- build و dependencyها از lock در محیط ساخت آماده شوند. `composer install --no-dev --prefer-dist --no-interaction --no-scripts` برای runtime و `npm ci && npm run build` برای مرحله build؛ package discovery/cache پس از تنظیم env انجام شود.
- در پنجره نگهداری، ورود خرید جدید بسته و workerها متوقف شوند. به درخواست‌های در حال اجرا فرصت پایان بدهید؛ callback بانکی از صف وب یا retry provider نباید گم شود و بعد از انتشار باید دوباره قابل verify باشد.
- backup دیتابیس و مسیرهای media بسازید؛ صحت backup را verify و یک restore ایزوله را از قبل تمرین کرده باشید. فایل‌های upload در public/images، public/videos و storage/app/public ماندگارند و بین releaseها shared باشند.
- `php artisan migrate --force` فقط روی محیط هدف تأییدشده؛ سپس `php artisan config:cache` و `php artisan route:cache`. legacy پرداخت موفق و موجودی از مسیر migration محافظت می‌شود؛ به اعداد قدیمی بدون تطبیق درگاه اعتماد نکنید.
- worker و cron scheduler راه‌اندازی شوند؛ queue:retry روی SMS مبهم نباید بی‌بررسی اجرا شود. `schedule:run` باید هر دقیقه فعال باشد تا رزرو موجودی آزاد شود.
- smoke مسیرهای خانه، محصول، ورود، پنل، quote و پیگیری مالی؛ سپس `/up` و `ops:health`. `/up` سلامت پرداخت یا صحت مالی را ثابت نمی‌کند.

## بیلد محلی و انتشار با Git روی چابکان

در ریشهٔ پروژه روی سیستم خودتان با Node 22 بیلد بگیرید. اگر وابستگی‌ها نصب نیستند یا `package-lock.json` تغییر کرده، ابتدا `npm ci` را اجرا کنید. پس از موفقیت بیلد، تغییرات سورس و خروجی هر دو بیلد را در همان commit ثبت کنید. دستورهای زیر برای checkout روی شاخهٔ `master` هستند.

```bash
npm run build
git add -A -- public/build bootstrap/inertia-ssr
git status --short
git commit -m "Update production build"
git push origin master
```

در ترمینال سرویس، از ریشهٔ checkout همین مخزن، نسخه را دریافت کنید.

```bash
git pull --ff-only origin master
```

فایل‌های فرانت‌اند به همراه کد دریافت می‌شوند و برای تولید آن‌ها روی سرور نیازی به اجرای Vite نیست. اگر SSR فعال است، وابستگی‌های Node باید از lockfile همان نسخه روی سرور نصب باشند. بعد از pull، فرایند SSR را طبق بخش Supervisor بازراه‌اندازی کنید. تغییرات وابستگی PHP و دیتابیس همچنان مراحل انتشار مربوط به خود را دارند.

## دامنهٔ اصلی فروشگاه

در تنظیمات محیط تولید `APP_URL=https://javane-sabz-shop.ir` را ثبت کنید و از ریشهٔ همان نسخه `php artisan config:cache` را اجرا کنید. در صورت وجود کش CDN برای HTML، پاسخ‌های قدیمی را پاک کنید.

ریدایرکت را در لایه‌ای تنظیم کنید که HTTP و HTTPS عمومی را دریافت می‌کند. نمونهٔ [Nginx](../deploy/nginx.conf.example) را با مسیر واقعی گواهی و برنامه تطبیق دهید و پیش از بازخوانی با `nginx -t` اعتبارسنجی کنید. برای Apache یا LiteSpeed که TLS را مستقیم دریافت می‌کند، [قواعد نمونه](../deploy/apache-canonical-rewrite.conf.example) را بالای rewriteهای پیش‌فرض Laravel قرار دهید. اگر CDN یا reverse proxy، TLS را خاتمه می‌دهد، ریدایرکت HTTPS را همان‌جا تعریف کنید تا درخواست HTTPS در مسیر HTTP داخلی دچار حلقه نشود. گواهی باید هر دو نام دامنه را پوشش دهد.

یک مسیر عمومی فارسی با query را با هر چهار ترکیب HTTP/HTTPS و با/بدون www بررسی کنید. سه نسخهٔ جایگزین باید مستقیم با `301` به همان مسیر و query روی HTTPS بدون www برسند. نسخهٔ نهایی باید `200` بدهد و canonical، `og:url` و آدرس‌های JSON-LD در HTML خام از دامنهٔ اصلی استفاده کنند.

## Inertia SSR با Supervisor

برای هر release، فایل‌های مرورگر در `public/build` و ورودی Node در `bootstrap/inertia-ssr/ssr.js` باید از بیلد همان نسخه باشند. اگر خروجی‌ها را همراه commit دریافت کرده‌اید، برای اجرای SSR کافی است وابستگی‌های Node همان نسخه را با Node 22 و `npm ci` نصب کنید. اگر خروجی‌ها در release نیستند، پس از نصب وابستگی‌های Composer و Node، `npm run build` را هم اجرا کنید.

در `.env` سرور `INERTIA_SSR_ENABLED=true` را تنظیم کنید و **بعد از بیلد** `php artisan config:cache` را اجرا کنید. [نمونهٔ Supervisor](../deploy/inertia-ssr.conf.example) را با مسیر برنامه، کاربر سرویس و مسیر PHP و Node سرور تطبیق دهید و در مسیر تنظیمات Supervisor نصب کنید. سرویس SSR فقط روی `127.0.0.1:13714` گوش می‌دهد.

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl status javanesabz-inertia-ssr
curl -fsS http://127.0.0.1:13714/health
```

پس از هر انتشار، بعد از سوییچ release، `sudo supervisorctl restart javanesabz-inertia-ssr` را اجرا کنید. برای بررسی رندر، سورس پاسخ HTTP صفحهٔ اصلی را ببینید و وجود محتوای HTML داخل `div#app` را بررسی کنید. فرمان health فقط دسترسی به فرایند Node را بررسی می‌کند. در صورت نیاز به بازگشت موقت به رندر مرورگر، `INERTIA_SSR_ENABLED=false` را ست کنید و cache تنظیمات را بازسازی کنید.

## تصاویر بندانگشتی فروشگاه

پس از در دسترس بودن تصاویر فروشگاه در نسخهٔ جدید، با PHP CLI دارای GD و پشتیبانی WebP، فرمان `php artisan storefront:thumbnails` را اجرا کنید. فایل‌ها در `public/thumbnails` ساخته می‌شوند. کاربر اجرای فرمان و scheduler باید بتواند در این مسیر بنویسد و وب‌سرور باید بتواند فایل‌ها را بخواند. scheduler هر ساعت نسخه‌های جاافتاده را می‌سازد. تا پیش از تولید تصویر بندانگشتی، کارت فروشگاه تصویر اصلی را نمایش می‌دهد.

پس از انتشار، پاسخ یک فایل هش‌دار جاوااسکریپت یا CSS در `/build/assets/` را بررسی کنید. تنظیم نمونهٔ Nginx و فایل `.htaccess` برای این فایل‌ها کش یک‌ساله تعریف می‌کنند.

## رسیدگی مالی

پنل مدیر از داشبورد به `admin.finance.index` دسترسی دارد. این پنل فقط ثبت نتیجه بررسی واقعی است؛ درگاه refund یا انتقال بانکی را فراخوانی نمی‌کند.

در ساخت یا تغییر سفارش، انتخاب وضعیت پرداخت‌شده به‌تنهایی کافی نیست؛ مدیر باید دریافت واقعی وجه را تأیید و شناسه رسید پرداخت دستی را وارد کند. این سند پرداخت با gateway_name=manual و مبلغ ثابت ثبت می‌شود.

| حالت | اقدام |
| --- | --- |
| callback ناموفق به علت قطع شبکه | track_id همان تلاش را دوباره از مسیر verify بررسی کنید؛ تلاش جدید نسازید |
| ساخت پرداخت بدون track_id محلی | local attempt حفظ شده است؛ callback با proof می‌تواند آن را بازیابی کند. قبل از بستن، پنل provider را تطبیق دهید؛ اگر قطعاً برداشت نشده، not_charged با شماره پیگیری ثبت شود |
| status=3 | مبلغ، سفارش یا زمان رزرو ناسازگار بوده؛ سفارش ارسال نمی‌شود. نتیجه وجه واقعی را بررسی و در صورت دریافت، استرداد واقعی انجام و رسید ثبت شود |
| لغو یا مرجوعی پرداخت‌شده | refund_requested_at و مبلغ ثبت می‌شوند؛ پس از انتقال واقعی، تکمیل بازپرداخت با شناسه رسید ثبت می‌شود و شماره کارت نگهداری‌شده حذف می‌شود |
| درخواست مرجوعی | زمان delivered_at توسط مدیر پس از تحویل واقعی ثبت شود؛ پنجره پیش‌فرض 72 ساعت از همان زمان است. updated_at زمان تحویل نیست |

رسید، OTP، credential و شماره کارت در لاگ عمومی ثبت نمی‌شوند. متن درخواست مرجوعی در اعلان داخلی است؛ دسترسی آن محدود به مدیر است. تصمیم refund به معنی تأیید الزام حقوقی یا مالیاتی نیست و باید با سیاست فروشگاه تطبیق داشته باشد.

## لاگ و پایش

request_id در header پاسخ و context لاگ است. جست‌وجو را با request_id، order_id یا transaction_id انجام دهید. eventهای اصلی: checkout.created، payment.initiated، payment.gateway_unavailable، payment.verified، payment.review_required، order.reservation_expired، refund.completed، sms.delivery_needs_review، backup.created و backup.verified.

موفقیت‌های تجاری پس از commit ثبت می‌شوند تا rollback با موفقیت اشتباه نشود. processor متن exception و کلیدهای حساس را پاک می‌کند؛ type/file/line برای ردیابی باقی می‌مانند. ابزارهای مانیتورینگ یا reverse proxy خارج از برنامه ممکن است query/body ثبت کنند؛ الگوی nginx callback query را log نمی‌کند. لاگ حاوی داده شخصی را بیرون از محیط مجاز منتشر نکنید.

`php artisan ops:health` شمار موارد نیازمند رسیدگی را می‌دهد و در حالت actionable خروجی غیرصفر دارد. آن را به سامانه پایش خود متصل کنید؛ notification بیرونی از این مخزن ارسال نمی‌شود. SMSهای stale/sending پس از crash نیازمند تطبیق provider هستند و retry کور ندارند.

## backup و restore

### بکاپ زمان‌بندی‌شده MySQL

`php artisan ops:backup --mysql-only` از دیتابیس پیش‌فرض متصل به Laravel، شامل ساختار و دادهٔ جداول، viewها، triggerها، routineها و eventها، یک فایل SQL تاریخ‌دار در `storage/db_backups` می‌سازد. Laravel Scheduler فرمان را هر روز در ساعت‌های ۰۰:۰۰، ۰۶:۰۰، ۱۲:۰۰ و ۱۸:۰۰ به وقت `APP_TIMEZONE` اجرا می‌کند. در لینوکس نمونهٔ [cron](../deploy/scheduler.cron.example) را نصب کنید. در ویندوز، در Task Scheduler فرمان `php artisan schedule:run` را هر دقیقه با مسیر پروژه به‌عنوان Start in اجرا کنید. برای توسعه، `php artisan schedule:work` نیز تا وقتی فرایند باز است زمان‌بندی را اجرا می‌کند.

اگر ابزار dump در PATH نیست، مسیر کامل آن را در `BACKUP_MYSQLDUMP` تنظیم کنید. فایل SQL مستقیماً قابل خواندن است و برای این فرمان کلید رمزگذاری لازم نیست. دسترسی پوشه را به حساب سرویس و اپراتورهای مجاز محدود کنید. کاربر دیتابیس باید به همهٔ جدول‌ها و اشیای schema دسترسی لازم برای dump داشته باشد. snapshot حین کار برنامه برای جدول‌های InnoDB سازگار است. تغییر schema را هم‌زمان با dump اجرا نکنید و برای جدول‌های غیرتراکنشی هنگام dump عملیات نوشتن را متوقف کنید.

برای بازیابی، در MySQL یک دیتابیس خالی بسازید و فایل SQL را مستقیم در آن وارد کنید. دستور `SOURCE` درون محیط تعاملی MySQL اجرا می‌شود و در ویندوز و لینوکس قابل استفاده است. در phpMyAdmin می‌توانید دیتابیس خالی را انتخاب کنید و فایل را از زبانهٔ Import وارد کنید.

```text
mysql -h HOST -P PORT -u RESTORE_USER -p
```

```sql
CREATE DATABASE javanesabz_restore CHARACTER SET utf8mb4;
USE javanesabz_restore;
SOURCE C:/project/storage/db_backups/BACKUP_FILENAME.sql
SHOW TABLES;
```

مسیر `SOURCE` را با مسیر واقعی فایل بکاپ جایگزین کنید. پس از بررسی داده و اجرای آزمایشی برنامه روی دیتابیس بازیابی‌شده، برای جایگزینی دیتابیس برنامه `DB_DATABASE` و در صورت استفاده `DB_URL` را تنظیم کنید و cache تنظیمات را بازسازی کنید. اگر اشیای SQL دارای `DEFINER` هستند، حساب‌ها و مجوزهای لازم باید روی سرور مقصد آماده باشند. بکاپ شش‌ساعته شامل رسانه‌های آپلودی یا حساب‌های سراسری سرور MySQL نمی‌شود.

### بکاپ دستی دیتابیس و رسانه

```powershell
php artisan ops:backup
php artisan ops:verify-backup ABSOLUTE_PATH_TO_BACKUP
php artisan ops:extract-backup ABSOLUTE_PATH_TO_BACKUP NEW_EMPTY_DESTINATION
```

در production، backup به maintenance mode نیاز دارد و اپراتور باید worker و writerهای دیگر را نیز متوقف کند. MySQL/MariaDB با mysqldump و SQLite با VACUUM INTO snapshot گرفته می‌شود. کل DB و media داخل tar موقت private قرار می‌گیرند و سپس با libsodium secretstream و کلید مستقل رمزگذاری می‌شوند. backup نهایی دوباره decrypt/checksum verify می‌شود؛ کلید در archive نیست. staging plaintext در پایان پاک می‌شود؛ ACL میزبان باید دسترسی پوشه را محدود کند.

extract فقط به پوشه **جدید** می‌نویسد و DB اصلی را import نمی‌کند. ابتدا در محیط ایزوله: DB dump را در دیتابیس تازه restore، checksum media، تعداد داده‌ها و smoke پنل/سفارش را بررسی کنید. تست خودکار restore SQLite وجود دارد؛ restore واقعی MySQL با داده production هنوز انجام نشده است. پیش از اعتماد به backup عملیاتی باید همین تمرین با حجم واقعی و زمان اندازه‌گیری‌شده انجام شود.

backupها را خارج از همان سرور نیز نگهداری و retention/RPO/RTO و مسئول پاسخ‌گو را تعیین کنید. کلید backup و APP_KEY را جدا از archive، با دسترسی محدود نگه دارید. command تولید backup چیزی را خودکار حذف نمی‌کند.

## rollback

rollback کد لزوماً با schema یا قرارداد frontend سازگار نیست. migrationهای جدید روی SQLite و MariaDB آزمایشی up/down شده‌اند، اما down ستون snapshot/رسید را حذف و cascade قدیمی را برمی‌گرداند؛ rollback داده‌دار می‌تواند مخرب باشد. در production معمولاً forward fix یا restore هماهنگ DB/media امن‌تر است. ابتدا حالت maintenance و backup حفظ شود؛ دستور rollback عمومی یا حذف خودکار داده توصیه نمی‌شود.
