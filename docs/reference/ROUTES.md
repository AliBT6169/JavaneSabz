# مسیرهای ثبت‌شده از سورس بدون route cache

این مرجع از سورس محلی تولید شده است؛ تفسیر معماری و محدودیت‌ها در [فهرست مستندات](../README.md) آمده است. استخراج ایستای نمادها یک فهرست راهنماست و جای تحلیل AST یا قرارداد اجرایی را نمی‌گیرد.

تعداد مسیرها: 175. این مرجع با bootstrap محلی و مسیر cache مجزا تولید شده؛ هیچ endpoint کسب‌وکار فراخوانی نشده است. ستون middleware نام middlewareهای route را نشان می‌دهد، نه همه مراحل داخلی گروه web.

| Method | URI | Name | Action | Middleware |
| --- | --- | --- | --- | --- |
| GET&#124;HEAD | `sanctum/csrf-cookie` | sanctum.csrf-cookie | Laravel\Sanctum\Http\Controllers\CsrfCookieController@show | web |
| GET&#124;HEAD | `up` |  | Closure |  |
| GET&#124;HEAD | `/` | index | App\Http\Controllers\IndexController@index | web |
| GET&#124;HEAD | `وبلاگ` | blogs | App\Http\Controllers\IndexController@blogs | web |
| GET&#124;HEAD | `وبلاگ/{id}-{slug}` | blogs.show | App\Http\Controllers\IndexController@blogShow | web |
| GET&#124;HEAD | `درباره-جوانه سبز` | about-us | Closure | web |
| GET&#124;HEAD | `محصول/{id}-{slug}` | ProductShow | App\Http\Controllers\ProductController@show | web |
| GET&#124;HEAD | `محصولات` | AllProductsShow | App\Http\Controllers\ProductController@showAll | web |
| GET&#124;HEAD | `updateProductShow/{id}` | getProductData | App\Http\Controllers\ProductController@getData | web |
| GET&#124;HEAD | `محصولات-جوانه-سبز` | products.showAll | App\Http\Controllers\ProductController@showAll | web |
| GET&#124;HEAD | `ProductSearch/{input?}` | ProductSearch | App\Http\Controllers\SearchController@search | web |
| GET&#124;HEAD | `searchPage` | searchPage | App\Http\Controllers\SearchController@searchPage | web |
| GET&#124;HEAD | `cities/{city_id}` | cities | App\Http\Controllers\AddressController@cities | web |
| GET&#124;HEAD | `getCities/{province_id}` | getCities | App\Http\Controllers\AddressController@getCities | web |
| GET&#124;HEAD | `دسته-بندی-محصولات-کشاورزی` | categories.show | App\Http\Controllers\CategoryController@show | web |
| GET&#124;HEAD | `دسته-بندی/{id}-{slug}` | categories.products.show | App\Http\Controllers\CategoryController@productShow | web |
| GET&#124;HEAD | `برندهای-محصولات-کشاورزی` | brands.show | App\Http\Controllers\BrandController@show | web |
| GET&#124;HEAD | `برند/{id}-{slug}` | brands.products.show | App\Http\Controllers\BrandController@productsShow | web |
| GET&#124;HEAD | `attribute/{id}-{slug}` | attributes.sendToShow | App\Http\Controllers\AttributeController@sendToShow | web |
| GET&#124;HEAD | `{name}/{id}-{slug}` | attributes.show | App\Http\Controllers\AttributeController@show | web |
| GET&#124;HEAD | `حریم-خصوصی-و-امنیت` | privacy-policy | Closure | web |
| GET&#124;HEAD | `شرایط-و-خدمات` | terms-conditions | Closure | web |
| GET&#124;HEAD | `pay/Zibal` | pay.ZibalCallBack | App\Http\Controllers\PaymentController@ZibalCallBack | web |
| GET&#124;HEAD | `courses/show/{id}` | courses.show | App\Http\Controllers\CourseController@show | web |
| GET&#124;HEAD | `courses/increaseView{id}` | courses.increaseView | App\Http\Controllers\CourseController@increaseView | web |
| POST | `TextToAdmin` | textToAdmin | App\Http\Controllers\Home\CallToAdmin\CallToAdminController@store | web |
| GET&#124;HEAD | `register` | register | App\Http\Controllers\Auth\RegisteredUserController@create | web, guest |
| POST | `register` |  | App\Http\Controllers\Auth\RegisteredUserController@store | web, guest |
| GET&#124;HEAD | `login` | login | App\Http\Controllers\Auth\AuthenticatedSessionController@create | web, guest |
| GET&#124;HEAD | `adminLogin` | adminLogin | App\Http\Controllers\Admin\AdminLogin@create | web, guest |
| POST | `adminLoginStore` | adminLoginStore | App\Http\Controllers\Admin\AdminLogin@store | web, guest, throttle:5,1 |
| POST | `login` |  | App\Http\Controllers\Auth\AuthenticatedSessionController@store | web, guest |
| GET&#124;HEAD | `forgot-password` | password.request | App\Http\Controllers\Auth\PasswordResetLinkController@create | web, guest |
| POST | `forgot-password` | password.email | App\Http\Controllers\Auth\PasswordResetLinkController@store | web, guest |
| GET&#124;HEAD | `reset-password/{token}` | password.reset | App\Http\Controllers\Auth\NewPasswordController@create | web, guest |
| POST | `reset-password` | password.store | App\Http\Controllers\Auth\NewPasswordController@store | web, guest |
| POST | `get-auth-sms` | sendLoginSMSCode | App\Http\Controllers\Auth\SMSController@sendAuthSMS | web, guest, throttle:5,1 |
| POST | `send-sms-code` | sendVerificationCode | App\Http\Controllers\Auth\SMSController@codeValidation | web, guest, throttle:15,1 |
| GET&#124;HEAD | `verify-email` | verification.notice | App\Http\Controllers\Auth\EmailVerificationPromptController | web, auth |
| GET&#124;HEAD | `verify-email/{id}/{hash}` | verification.verify | App\Http\Controllers\Auth\VerifyEmailController | web, auth, signed, throttle:6,1 |
| POST | `email/verification-notification` | verification.send | App\Http\Controllers\Auth\EmailVerificationNotificationController@store | web, auth, throttle:6,1 |
| GET&#124;HEAD | `confirm-password` | password.confirm | App\Http\Controllers\Auth\ConfirmablePasswordController@show | web, auth |
| POST | `confirm-password` |  | App\Http\Controllers\Auth\ConfirmablePasswordController@store | web, auth |
| PUT | `password` | password.update | App\Http\Controllers\Auth\PasswordController@update | web, auth |
| POST | `logout` | logout | App\Http\Controllers\Auth\AuthenticatedSessionController@destroy | web, auth |
| GET&#124;HEAD | `dashboard` | dashboard | App\Http\Controllers\User\Dashboard\DashboardController@index | web, auth |
| GET&#124;HEAD | `account/data` | account.data | App\Http\Controllers\ProfileController@data | web, auth |
| POST | `profile/mobile-code` | profile.mobile-code | App\Http\Controllers\ProfileController@sendMobileCode | web, auth, throttle:5,1 |
| GET&#124;HEAD | `profile/show` | profile.show | App\Http\Controllers\ProfileController@show | web, auth |
| GET&#124;HEAD | `profile` | profile.edit | App\Http\Controllers\ProfileController@edit | web, auth |
| PATCH | `profile` | profile.update | App\Http\Controllers\ProfileController@update | web, auth |
| DELETE | `profile` | profile.destroy | App\Http\Controllers\ProfileController@destroy | web, auth |
| DELETE | `wishlist/delete/{product_id}/{user_id}` | wishlist.destroy | App\Http\Controllers\User\Dashboard\WishListController@destroy | web, auth |
| POST | `wishlist/{product_id}/{user_id}` | wishlist.store | App\Http\Controllers\User\Dashboard\WishListController@store | web, auth |
| POST | `user/update` | user.update | App\Http\Controllers\User\UserController@store | web, auth |
| POST | `IncrementBuyCart/{id}` | BuyCart.CartItemIncrement | App\Http\Controllers\User\Dashboard\BuyCartController@CartItemIncrement | web, auth |
| POST | `DecrementBuyCart/{id}` | BuyCart.CartItemDecrement | App\Http\Controllers\User\Dashboard\BuyCartController@CartItemDecrement | web, auth |
| POST | `addToBuyCart/{product_id}` | BuyCart.adToBuyCart | App\Http\Controllers\User\Dashboard\BuyCartController@addToBuyCart | web, auth |
| DELETE | `deleteItemFromCart/{product_id}` | BuyCart.deleteItemFromCart | App\Http\Controllers\User\Dashboard\BuyCartController@deleteItemFromCart | web, auth |
| POST | `completePayment` | BuyCart.completePayment | App\Http\Controllers\User\Dashboard\BuyCartController@completeCart | web, auth |
| POST | `Coupon-Checker` | CouponChecker | App\Http\Controllers\CouponController@CouponChecker | web, auth |
| GET&#124;HEAD | `Payment/{order_id}` | paymentPage | App\Http\Controllers\User\TransactionController@paymentPage | web, auth |
| POST | `pay/zibal/{order_id}` | ZibalPayPage | App\Http\Controllers\User\TransactionController@ZibalPayPage | web, auth |
| POST | `Comment/store` | Comment.store | App\Http\Controllers\CommentController@store | web, auth |
| POST | `Order/Cancellation` | Order.Cancellation | App\Http\Controllers\User\OrderController@Cancellation | web, auth |
| POST | `Order/Restitution` | Order.Restitution | App\Http\Controllers\User\OrderController@Restitution | web, auth |
| POST | `product/Rate/store` | product.rate.store | App\Http\Controllers\User\ProductVariationController@getRate | web, auth |
| GET&#124;HEAD | `admin/finance` | admin.finance.index | App\Http\Controllers\Admin\FinanceController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/finance/refund/{id}` | admin.finance.refund | App\Http\Controllers\Admin\FinanceController@completeRefund | web, auth, App\Http\Middleware\AdminMiddleware, throttle:10,1 |
| POST | `admin/finance/attempt/{id}` | admin.finance.resolve | App\Http\Controllers\Admin\FinanceController@resolveAttempt | web, auth, App\Http\Middleware\AdminMiddleware, throttle:10,1 |
| GET&#124;HEAD | `admin/AdminDashboard` | admin.AdminDashboard | App\Http\Controllers\Admin\AdminController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/user/index` | admin.users.index | App\Http\Controllers\Admin\UserController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/user/showAll` | admin.users.showAll | App\Http\Controllers\Admin\UserController@showAll | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/user` | admin.users.create | App\Http\Controllers\Admin\UserController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/user` | admin.users.store | App\Http\Controllers\Admin\UserController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/user/{id}` | admin.users.edit | App\Http\Controllers\Admin\UserController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/user` | admin.users.update | App\Http\Controllers\Admin\UserController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/user/{id}` | admin.users.destroy | App\Http\Controllers\Admin\UserController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/user/search/{name}` | admin.users.search | App\Http\Controllers\Admin\UserController@search | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/product/index` | admin.products.index | App\Http\Controllers\Admin\Product\ProductController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/product/show` | admin.products.show | App\Http\Controllers\Admin\Product\ProductController@show | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/product` | admin.products.create | App\Http\Controllers\Admin\Product\ProductController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/product` | admin.products.store | App\Http\Controllers\Admin\Product\ProductController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/product/search/{name}` | admin.products.search | App\Http\Controllers\Admin\Product\ProductController@search | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/product/{id}` | admin.products.active_DeActive | App\Http\Controllers\Admin\Product\ProductController@active_DeActive | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/product/{id}` | admin.products.edit | App\Http\Controllers\Admin\Product\ProductController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/product` | admin.products.update | App\Http\Controllers\Admin\Product\ProductController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/product/{id}` | admin.products.destroy | App\Http\Controllers\Admin\Product\ProductController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/brand/index` | admin.brands.index | App\Http\Controllers\Admin\Brand\BrandController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/brand/show` | admin.brands.show | App\Http\Controllers\Admin\Brand\BrandController@show | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/brand` | admin.brands.create | App\Http\Controllers\Admin\Brand\BrandController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/brand` | admin.brands.store | App\Http\Controllers\Admin\Brand\BrandController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/brand/{id}` | admin.brands.toggle | App\Http\Controllers\Admin\Brand\BrandController@toggle | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/brand/{id}` | admin.brands.edit | App\Http\Controllers\Admin\Brand\BrandController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/brand` | admin.brands.update | App\Http\Controllers\Admin\Brand\BrandController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/brand/bestBrandToggle/{id}` | admin.brands.bestBrandToggle | App\Http\Controllers\Admin\Brand\BrandController@toggleToBest | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/brand/{id}` | admin.brands.destroy | App\Http\Controllers\Admin\Brand\BrandController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/category/index` | admin.categories.index | App\Http\Controllers\Admin\Category\CategoryController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/category/show` | admin.categories.show | App\Http\Controllers\Admin\Category\CategoryController@show | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/category` | admin.categories.create | App\Http\Controllers\Admin\Category\CategoryController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/category` | admin.categories.store | App\Http\Controllers\Admin\Category\CategoryController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/category/{id}` | admin.categories.toggle | App\Http\Controllers\Admin\Category\CategoryController@toggle | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/category/{id}` | admin.categories.edit | App\Http\Controllers\Admin\Category\CategoryController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/category` | admin.categories.update | App\Http\Controllers\Admin\Category\CategoryController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/category/{id}` | admin.categories.destroy | App\Http\Controllers\Admin\Category\CategoryController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/attribute/index` | admin.attributes.index | App\Http\Controllers\Admin\Attribute\AttributeController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/attribute` | admin.attributes.create | App\Http\Controllers\Admin\Attribute\AttributeController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/attribute` | admin.attributes.store | App\Http\Controllers\Admin\Attribute\AttributeController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/attribute/{id}` | admin.attributes.toggle | App\Http\Controllers\Admin\Attribute\AttributeController@toggle | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/attribute/{id}` | admin.attributes.edit | App\Http\Controllers\Admin\Attribute\AttributeController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/attribute` | admin.attributes.update | App\Http\Controllers\Admin\Attribute\AttributeController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/attribute/{id}` | admin.attributes.destroy | App\Http\Controllers\Admin\Attribute\AttributeController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/orders` | admin.orders.index | App\Http\Controllers\Admin\Order\OrderController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/orders/create` | admin.orders.create | App\Http\Controllers\Admin\Order\OrderController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/orders` | admin.orders.store | App\Http\Controllers\Admin\Order\OrderController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/orders/{order}` | admin.orders.show | App\Http\Controllers\Admin\Order\OrderController@show | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/orders/{order}/edit` | admin.orders.edit | App\Http\Controllers\Admin\Order\OrderController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/orders/{order}` | admin.orders.destroy | App\Http\Controllers\Admin\Order\OrderController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/orders/update` | admin.orders.update | App\Http\Controllers\Admin\Order\OrderController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/orders/getProducts` | admin.orders.getProducts | App\Http\Controllers\Admin\Order\OrderController@getProducts | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/orders/quote` | admin.orders.quote | App\Http\Controllers\Admin\Order\OrderController@quote | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/orders/{id}/disable` | admin.orders.disable | App\Http\Controllers\Admin\Order\OrderController@disable | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/productVariation/show` | admin.productVariations.show | App\Http\Controllers\Admin\ProductVariation\ProductVariationController@show | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/productVariation/increment/{id}` | admin.productVariation.Increment | App\Http\Controllers\Admin\ProductVariation\ProductVariationController@Increment | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/productVariation/decrement/{id}` | admin.productVariation.Decrement | App\Http\Controllers\Admin\ProductVariation\ProductVariationController@Decrement | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/deliveries/GetCityName/{city_id}` | admin.deliveries.GetCityName | App\Http\Controllers\Admin\Delivery\DeliveryController@GetCityName | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/transaction/index` | admin.transactions.index | App\Http\Controllers\Admin\Transaction\TransactionController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/comment/index` | admin.comments.index | App\Http\Controllers\Admin\Comments\AdminCommentController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/comment/create` | admin.comments.create | App\Http\Controllers\Admin\Comments\AdminCommentController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/comment/change_status` | admin.comments.change_status | App\Http\Controllers\Admin\Comments\AdminCommentController@change_status | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/comment/search/{text}` | admin.comments.search | App\Http\Controllers\Admin\Comments\AdminCommentController@search | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/getUsersNotSeenMails` | admin.getUsersNotSeenMails | App\Http\Controllers\Admin\UserMail\AdminUserMailController@getUsersNotSeenMails | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/seenAllMails` | admin.seenAllMails | App\Http\Controllers\Admin\UserMail\AdminUserMailController@seenAllMails | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/UserMailsIndex` | admin.userMails.index | App\Http\Controllers\Admin\UserMail\AdminUserMailController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/setting/index` | admin.settings.index | App\Http\Controllers\Admin\Setting\SettingController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/setting/update` | admin.settings.update | App\Http\Controllers\Admin\Setting\SettingController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/aboutUsSetting/update` | admin.aboutUsSetting.update | App\Http\Controllers\Admin\Setting\AboutUsSettingController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/navSetting/attributeSet` | admin.navSetting.AttributeSet | App\Http\Controllers\Admin\NavSettingController@setAttributeToNavItem | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/navSetting/getAttributes/{id}` | admin.navSetting.getAttributes | App\Http\Controllers\Admin\NavSettingController@geAttributes | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/navSetting/queueToggle` | admin.navSetting.queueToggle | App\Http\Controllers\Admin\NavSettingController@queueToggle | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/navSetting/toggle/{id}` | admin.navSetting.toggle | App\Http\Controllers\Admin\NavSettingController@toggle | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/blog/index` | admin.blogs.index | App\Http\Controllers\Admin\Blog\AdminBlogController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/blog/create` | admin.blogs.create | App\Http\Controllers\Admin\Blog\AdminBlogController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/blog/store` | admin.blogs.store | App\Http\Controllers\Admin\Blog\AdminBlogController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/blog/{id}` | admin.blogs.edit | App\Http\Controllers\Admin\Blog\AdminBlogController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/blog/update` | admin.blogs.update | App\Http\Controllers\Admin\Blog\AdminBlogController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/blog/destroy/{id}` | admin.blogs.destroy | App\Http\Controllers\Admin\Blog\AdminBlogController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/banner/getAttribute/{id}` | admin.banner.getAttribute | App\Http\Controllers\Admin\Banner\BannerController@getAttribute | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/banner/attributeToggle/{banner_id}/{attribute_id}` | admin.banner.attributeToggle | App\Http\Controllers\Admin\Banner\BannerController@toggle | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/slider/getAttribute/{id}` | admin.slider.getAttribute | App\Http\Controllers\Admin\Setting\SliderSettingController@getAttribute | web, auth, App\Http\Middleware\AdminMiddleware |
| PATCH | `admin/slider/attributeToggle/{slider_id}/{attribute_id}` | admin.slider.attributeToggle | App\Http\Controllers\Admin\Setting\SliderSettingController@toggle | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/notification/index` | admin.notifications.index | App\Http\Controllers\NotificationController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/notification/seen` | admin.notifications.seen | App\Http\Controllers\NotificationController@seen | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/sms/index` | admin.sms.index | App\Http\Controllers\Admin\SMSController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/sms/create` | admin.sms.create | App\Http\Controllers\Admin\SMSController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/sms/store` | admin.sms.store | App\Http\Controllers\Admin\SMSController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/PassChange/sendVerification` | admin.passwordChange.sendVerification | App\Http\Controllers\Admin\Setting\AdminPasswordChangeController@sendVerification | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/PassChange/verifyAndChange` | admin.passwordChange.verifyAndChange | App\Http\Controllers\Admin\Setting\AdminPasswordChangeController@verifyAndChange | web, auth, App\Http\Middleware\AdminMiddleware, throttle:5,1 |
| GET&#124;HEAD | `admin/equipments` | admin.equipments.index | App\Http\Controllers\Admin\EquipmentController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/equipments/getAll` | admin.equipments.getAll | App\Http\Controllers\Admin\EquipmentController@getAll | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/equipments/create` | admin.equipments.create | App\Http\Controllers\Admin\EquipmentController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/equipments/store` | admin.equipments.store | App\Http\Controllers\Admin\EquipmentController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/equipments/{id}/edit` | admin.equipments.edit | App\Http\Controllers\Admin\EquipmentController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/equipments/update` | admin.equipments.update | App\Http\Controllers\Admin\EquipmentController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/equipments/search/{word}` | admin.equipments.search | App\Http\Controllers\Admin\EquipmentController@search | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/equipments/delete/{id}` | admin.equipments.destroy | App\Http\Controllers\Admin\EquipmentController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/courses` | admin.courses.index | App\Http\Controllers\CourseController@index | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/courses/create` | admin.courses.create | App\Http\Controllers\CourseController@create | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/courses/store` | admin.courses.store | App\Http\Controllers\CourseController@store | web, auth, App\Http\Middleware\AdminMiddleware |
| POST | `admin/courses/addMedia` | admin.courses.addMedia | App\Http\Controllers\CourseController@addMedia | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/courses/{id}/edit` | admin.courses.edit | App\Http\Controllers\CourseController@edit | web, auth, App\Http\Middleware\AdminMiddleware |
| PUT | `admin/courses/update` | admin.courses.update | App\Http\Controllers\CourseController@update | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `admin/courses/search/{word}` | admin.courses.search | App\Http\Controllers\CourseController@search | web, auth, App\Http\Middleware\AdminMiddleware |
| DELETE | `admin/courses/delete/{id}` | admin.courses.destroy | App\Http\Controllers\CourseController@destroy | web, auth, App\Http\Middleware\AdminMiddleware |
| GET&#124;HEAD | `storage/{path}` | storage.local | Closure |  |
