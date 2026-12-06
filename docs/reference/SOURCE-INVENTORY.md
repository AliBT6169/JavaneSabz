# موجودی سورس و نمادها

این مرجع از سورس محلی تولید شده است؛ تفسیر معماری و محدودیت‌ها در [فهرست مستندات](../README.md) آمده است. استخراج ایستای نمادها یک فهرست راهنماست و جای تحلیل AST یا قرارداد اجرایی را نمی‌گیرد.

| گروه | تعداد فایل PHP |
| --- | --- |
| app/Models/ | 37 |
| app/Http/Controllers/ | 55 |
| app/Http/Requests/ | 34 |
| app/Http/Resources/ | 42 |
| app/Services/ | 5 |
| app/Repositories/ | 7 |
| app/Interfaces/ | 3 |
| app/DTOs/ | 3 |
| database/migrations/ | 39 |
| database/factories/ | 19 |
| database/seeders/ | 6 |
| tests/ | 10 |

فایل‌های Vue: 178. متدهای تست: 25. فایل‌های vendor، node_modules، خروجی SSR/build، لاگ و اطلاعات محیط جزو سورس تألیفی این فهرست نیستند.

## app/Console/Commands/Course/CourseMediaCleaner.php

[app/Console/Commands/Course/CourseMediaCleaner.php](../../app/Console/Commands/Course/CourseMediaCleaner.php) — CourseMediaCleaner

- `handle()`

## app/Console/Commands/DTOMakerCommand.php

[app/Console/Commands/DTOMakerCommand.php](../../app/Console/Commands/DTOMakerCommand.php) — DTOMakerCommand

- `handle()`
- `__construct()`

## app/Console/Commands/cleanUsersCommand.php

[app/Console/Commands/cleanUsersCommand.php](../../app/Console/Commands/cleanUsersCommand.php) — cleanUsersCommand

- `handle()`

## app/DTOs/Products/EquipmentWithDTO.php

[app/DTOs/Products/EquipmentWithDTO.php](../../app/DTOs/Products/EquipmentWithDTO.php) — EquipmentWithDTO

- `__construct(public ?int $id = null, public string $name, public string $slug, public ?UploadedFile $icon = null, public ?string $description = null, public ?string $iconPath = null, )`
- `fromEquipmentController(array $validatedData)`
- `makeCollectionFromRepository(LengthAwarePaginator $equipments)`
- `makeWithModel(Equipment $model)`

## app/DTOs/Site/CollectionWithPaginationDTO.php

[app/DTOs/Site/CollectionWithPaginationDTO.php](../../app/DTOs/Site/CollectionWithPaginationDTO.php) — CollectionWithPaginationDTO

- `__construct(array $items, PaginationDTO $paginationDTO)`

## app/DTOs/Site/PaginationDTO.php

[app/DTOs/Site/PaginationDTO.php](../../app/DTOs/Site/PaginationDTO.php) — PaginationDTO

- `__construct(LengthAwarePaginator $pagination)`

## app/Http/Controllers/AddressController.php

[app/Http/Controllers/AddressController.php](../../app/Http/Controllers/AddressController.php) — AddressController

- `cities($city_id = 126)`
- `getCities($province_id)`

## app/Http/Controllers/Admin/AdminController.php

[app/Http/Controllers/Admin/AdminController.php](../../app/Http/Controllers/Admin/AdminController.php) — AdminController

- `__construct(NotificationService $notificationService)`
- `index()`

## app/Http/Controllers/Admin/AdminLogin.php

[app/Http/Controllers/Admin/AdminLogin.php](../../app/Http/Controllers/Admin/AdminLogin.php) — AdminLogin

- `create()`
- `store(AdminLoginRequest $request)`

## app/Http/Controllers/Admin/Attribute/AttributeController.php

[app/Http/Controllers/Admin/Attribute/AttributeController.php](../../app/Http/Controllers/Admin/Attribute/AttributeController.php) — AttributeController

- `index()`
- `create()`
- `store(AttributeStoreRequest $request)`
- `toggle(int $id)`
- `edit(int $id)`
- `update(AttributeUpdateRequest $request)`
- `destroy(int $id)`

## app/Http/Controllers/Admin/Banner/BannerController.php

[app/Http/Controllers/Admin/Banner/BannerController.php](../../app/Http/Controllers/Admin/Banner/BannerController.php) — BannerController

- `getAttribute(int $id)`
- `toggle(int $banner_id, int $attribute_id)`

## app/Http/Controllers/Admin/Blog/AdminBlogController.php

[app/Http/Controllers/Admin/Blog/AdminBlogController.php](../../app/Http/Controllers/Admin/Blog/AdminBlogController.php) — AdminBlogController

- `index()`
- `create()`
- `store(BlogStoreRequest $request)`
- `edit(int $id)`
- `update(BlogUpdateRequest $request)`
- `destroy(int $id)`

## app/Http/Controllers/Admin/Brand/BrandController.php

[app/Http/Controllers/Admin/Brand/BrandController.php](../../app/Http/Controllers/Admin/Brand/BrandController.php) — BrandController

- `index()`
- `toggle($id)`
- `create()`
- `store(BrandStoreRequest $request)`
- `edit(int $id)`
- `update(BrandUpdateRequest $request)`
- `destroy($id)`
- `show()`
- `toggleToBest(int $id)`

## app/Http/Controllers/Admin/Category/CategoryController.php

[app/Http/Controllers/Admin/Category/CategoryController.php](../../app/Http/Controllers/Admin/Category/CategoryController.php) — CategoryController

- `index()`
- `create()`
- `store(CategoryStoreRequest $request)`
- `toggle($id)`
- `edit($id)`
- `update(CategoryUpdateRequest $request)`
- `destroy($id)`
- `show()`

## app/Http/Controllers/Admin/Comments/AdminCommentController.php

[app/Http/Controllers/Admin/Comments/AdminCommentController.php](../../app/Http/Controllers/Admin/Comments/AdminCommentController.php) — AdminCommentController

- `index()`
- `create()`
- `store(Request $request)`
- `show(string $id)`
- `edit(string $id)`
- `update(Request $request, string $id)`
- `destroy(string $id)`
- `change_status(AdminCommentStatusChangeRequest $request)`
- `search(string $search)`

## app/Http/Controllers/Admin/Delivery/DeliveryController.php

[app/Http/Controllers/Admin/Delivery/DeliveryController.php](../../app/Http/Controllers/Admin/Delivery/DeliveryController.php) — DeliveryController

- `GetCityName(string $id)`

## app/Http/Controllers/Admin/EquipmentController.php

[app/Http/Controllers/Admin/EquipmentController.php](../../app/Http/Controllers/Admin/EquipmentController.php) — EquipmentController

- `__construct(protected EquipmentService $equipmentService)`
- `index()`
- `getAll()`
- `create()`
- `store(EquipmentStoreRequest $request)`
- `edit(int $id)`
- `update(EquipmentUpdateRequest $request)`
- `search(string $word)`
- `destroy(int $id)`

## app/Http/Controllers/Admin/NavSettingController.php

[app/Http/Controllers/Admin/NavSettingController.php](../../app/Http/Controllers/Admin/NavSettingController.php) — NavSettingController

- `toggle(int $id)`
- `queueToggle(Request $request)`
- `geAttributes(int $id)`
- `setAttributeToNavItem(AdminSetAttributesToNavItemRequest $request)`

## app/Http/Controllers/Admin/Order/OrderController.php

[app/Http/Controllers/Admin/Order/OrderController.php](../../app/Http/Controllers/Admin/Order/OrderController.php) — OrderController

- `index()`
- `create()`
- `store(OrderStoreRequest $request)`
- `show(string $id)`
- `edit(int $id)`
- `update(OrderUpdateRequest $request)`
- `destroy(string $id)`
- `disable(int $id)`
- `getProducts(Request $request)`

## app/Http/Controllers/Admin/Product/ProductController.php

[app/Http/Controllers/Admin/Product/ProductController.php](../../app/Http/Controllers/Admin/Product/ProductController.php) — ProductController

- `index()`
- `active_deActive(int $id)`
- `create()`
- `store(ProductStoreRequest $request)`
- `edit(int $id)`
- `update(ProductUpdateRequest $request)`
- `destroy(int $id)`
- `show()`
- `search(string $name)`

## app/Http/Controllers/Admin/ProductVariation/ProductVariationController.php

[app/Http/Controllers/Admin/ProductVariation/ProductVariationController.php](../../app/Http/Controllers/Admin/ProductVariation/ProductVariationController.php) — ProductVariationController

- `show()`
- `Increment(int $id)`
- `Decrement(int $id)`

## app/Http/Controllers/Admin/SMSController.php

[app/Http/Controllers/Admin/SMSController.php](../../app/Http/Controllers/Admin/SMSController.php) — SMSController

- `__construct(SMSService $smsService)`
- `index()`
- `create()`
- `store(Request $request)`

## app/Http/Controllers/Admin/Setting/AboutUsSettingController.php

[app/Http/Controllers/Admin/Setting/AboutUsSettingController.php](../../app/Http/Controllers/Admin/Setting/AboutUsSettingController.php) — AboutUsSettingController

- `update(AdminAboutUsSettingUpdateRequest $request)`

## app/Http/Controllers/Admin/Setting/AdminPasswordChangeController.php

[app/Http/Controllers/Admin/Setting/AdminPasswordChangeController.php](../../app/Http/Controllers/Admin/Setting/AdminPasswordChangeController.php) — AdminPasswordChangeController

- `sendVerification()`
- `verifyAndChange(AdminPasswordChangeRequest $request)`

## app/Http/Controllers/Admin/Setting/SettingController.php

[app/Http/Controllers/Admin/Setting/SettingController.php](../../app/Http/Controllers/Admin/Setting/SettingController.php) — SettingController

- `index()`
- `update(AdminSettingUpdateRequest $request)`

## app/Http/Controllers/Admin/Setting/SliderSettingController.php

[app/Http/Controllers/Admin/Setting/SliderSettingController.php](../../app/Http/Controllers/Admin/Setting/SliderSettingController.php) — SliderSettingController

- `getAttribute(int $id)`
- `toggle(int $slider_id, int $attribute_id)`

## app/Http/Controllers/Admin/Transaction/TransactionController.php

[app/Http/Controllers/Admin/Transaction/TransactionController.php](../../app/Http/Controllers/Admin/Transaction/TransactionController.php) — TransactionController

- `index()`

## app/Http/Controllers/Admin/UserController.php

[app/Http/Controllers/Admin/UserController.php](../../app/Http/Controllers/Admin/UserController.php) — UserController

- `index()`
- `showAll()`
- `create()`
- `store(UserCreateRequest $request)`
- `destroy($id)`
- `edit($id)`
- `update(UserUpdateRequest $request)`
- `search(string $name)`

## app/Http/Controllers/Admin/UserMail/AdminUserMailController.php

[app/Http/Controllers/Admin/UserMail/AdminUserMailController.php](../../app/Http/Controllers/Admin/UserMail/AdminUserMailController.php) — AdminUserMailController

- `index()`
- `getUsersNotSeenMails()`
- `seenAllMails()`

## app/Http/Controllers/AttributeController.php

[app/Http/Controllers/AttributeController.php](../../app/Http/Controllers/AttributeController.php) — AttributeController

- `sendToShow(int $id, string $slug)`
- `show(string $name, int $id, string $slug)`

## app/Http/Controllers/Auth/AuthenticatedSessionController.php

[app/Http/Controllers/Auth/AuthenticatedSessionController.php](../../app/Http/Controllers/Auth/AuthenticatedSessionController.php) — AuthenticatedSessionController

- `create()`
- `store(LoginRequest $request)`
- `destroy(Request $request)`

## app/Http/Controllers/Auth/ConfirmablePasswordController.php

[app/Http/Controllers/Auth/ConfirmablePasswordController.php](../../app/Http/Controllers/Auth/ConfirmablePasswordController.php) — ConfirmablePasswordController

- `show()`
- `store(Request $request)`

## app/Http/Controllers/Auth/EmailVerificationNotificationController.php

[app/Http/Controllers/Auth/EmailVerificationNotificationController.php](../../app/Http/Controllers/Auth/EmailVerificationNotificationController.php) — EmailVerificationNotificationController

- `store(Request $request)`

## app/Http/Controllers/Auth/EmailVerificationPromptController.php

[app/Http/Controllers/Auth/EmailVerificationPromptController.php](../../app/Http/Controllers/Auth/EmailVerificationPromptController.php) — EmailVerificationPromptController

- `__invoke(Request $request)`

## app/Http/Controllers/Auth/NewPasswordController.php

[app/Http/Controllers/Auth/NewPasswordController.php](../../app/Http/Controllers/Auth/NewPasswordController.php) — NewPasswordController

- `create(Request $request)`
- `store(Request $request)`

## app/Http/Controllers/Auth/PasswordController.php

[app/Http/Controllers/Auth/PasswordController.php](../../app/Http/Controllers/Auth/PasswordController.php) — PasswordController

- `update(Request $request)`

## app/Http/Controllers/Auth/PasswordResetLinkController.php

[app/Http/Controllers/Auth/PasswordResetLinkController.php](../../app/Http/Controllers/Auth/PasswordResetLinkController.php) — PasswordResetLinkController

- `create()`
- `store(Request $request)`

## app/Http/Controllers/Auth/RegisteredUserController.php

[app/Http/Controllers/Auth/RegisteredUserController.php](../../app/Http/Controllers/Auth/RegisteredUserController.php) — RegisteredUserController

- `create()`
- `store(Request $request)`

## app/Http/Controllers/Auth/SMSController.php

[app/Http/Controllers/Auth/SMSController.php](../../app/Http/Controllers/Auth/SMSController.php) — SMSController

- `sendAuthSMS(SendLoginMobileRequest $request)`
- `codeValidation(SendVerifyCodeRequest $request)`

## app/Http/Controllers/Auth/VerifyEmailController.php

[app/Http/Controllers/Auth/VerifyEmailController.php](../../app/Http/Controllers/Auth/VerifyEmailController.php) — VerifyEmailController

- `__invoke(EmailVerificationRequest $request)`

## app/Http/Controllers/BrandController.php

[app/Http/Controllers/BrandController.php](../../app/Http/Controllers/BrandController.php) — BrandController

- `index()`
- `create()`
- `store(Request $request)`
- `show()`
- `productsShow(int $brand_id, string $slug)`
- `edit(Brand $brand)`
- `update(Request $request, Brand $brand)`
- `destroy(Brand $brand)`

## app/Http/Controllers/CategoryController.php

[app/Http/Controllers/CategoryController.php](../../app/Http/Controllers/CategoryController.php) — CategoryController

- `index()`
- `create()`
- `store(Request $request)`
- `show()`
- `productShow(int $category_id, string $slug)`
- `edit(Category $category)`
- `update(Request $request, Category $category)`
- `destroy(Category $category)`

## app/Http/Controllers/CommentController.php

[app/Http/Controllers/CommentController.php](../../app/Http/Controllers/CommentController.php) — CommentController

- `index()`
- `create()`
- `store(UserCommentStoreRequest $request)`
- `show(string $id)`
- `edit(string $id)`
- `update(Request $request, string $id)`
- `destroy(string $id)`

## app/Http/Controllers/Controller.php

[app/Http/Controllers/Controller.php](../../app/Http/Controllers/Controller.php) — Controller

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Http/Controllers/CouponController.php

[app/Http/Controllers/CouponController.php](../../app/Http/Controllers/CouponController.php) — CouponController

- `CouponChecker(Request $request)`

## app/Http/Controllers/CourseController.php

[app/Http/Controllers/CourseController.php](../../app/Http/Controllers/CourseController.php) — CourseController

- `__construct(protected CourseService $courseService)`
- `index()`
- `create()`
- `store(CourseStoreRequest $request)`
- `show(int $id)`
- `publicPages()`
- `destroy(int $id)`
- `increaseView(int $id)`
- `addMedia(AddMediaToCourseRequest $request)`

## app/Http/Controllers/Home/CallToAdmin/CallToAdminController.php

[app/Http/Controllers/Home/CallToAdmin/CallToAdminController.php](../../app/Http/Controllers/Home/CallToAdmin/CallToAdminController.php) — CallToAdminController

- `store(CallToAdminStoreRequest $request)`

## app/Http/Controllers/IndexController.php

[app/Http/Controllers/IndexController.php](../../app/Http/Controllers/IndexController.php) — IndexController

- `index()`
- `create()`
- `store(Request $request)`
- `show(string $id)`
- `edit(string $id)`
- `update(Request $request, string $id)`
- `destroy(string $id)`
- `blogs()`
- `blogShow(int $id, string $slug)`

## app/Http/Controllers/NotificationController.php

[app/Http/Controllers/NotificationController.php](../../app/Http/Controllers/NotificationController.php) — NotificationController

- `__construct(NotificationService $notificationService)`
- `index()`
- `create(Request $request)`
- `getUnseens()`
- `seen(Request $request)`

## app/Http/Controllers/PaymentController.php

[app/Http/Controllers/PaymentController.php](../../app/Http/Controllers/PaymentController.php) — PaymentController

- `ZibalCallBack(Request $request)`

## app/Http/Controllers/ProductController.php

[app/Http/Controllers/ProductController.php](../../app/Http/Controllers/ProductController.php) — ProductController

- `index()`
- `create()`
- `getData($id)`
- `store(Request $request)`
- `show(int $id, string $slug)`
- `showAll()`
- `edit(Product $product)`
- `update(Request $request, Product $product)`
- `destroy(Product $product)`

## app/Http/Controllers/ProfileController.php

[app/Http/Controllers/ProfileController.php](../../app/Http/Controllers/ProfileController.php) — ProfileController

- `edit(Request $request)`
- `update(ProfileUpdateRequest $request)`
- `destroy(Request $request)`

## app/Http/Controllers/RateController.php

[app/Http/Controllers/RateController.php](../../app/Http/Controllers/RateController.php) — RateController

- `index()`
- `create()`
- `store(Request $request)`
- `show(Rate $rate)`
- `edit(Rate $rate)`
- `update(Request $request, Rate $rate)`
- `destroy(Rate $rate)`

## app/Http/Controllers/SearchController.php

[app/Http/Controllers/SearchController.php](../../app/Http/Controllers/SearchController.php) — SearchController

- `searchPage()`
- `search(string $input = '')`

## app/Http/Controllers/User/Dashboard/BuyCartController.php

[app/Http/Controllers/User/Dashboard/BuyCartController.php](../../app/Http/Controllers/User/Dashboard/BuyCartController.php) — BuyCartController

- `CartItemIncrement(int $id)`
- `CartItemDecrement(int $id)`
- `addToBuyCart(int $ProductId)`
- `deleteItemFromCart(int $ProductId)`
- `completeCart()`

## app/Http/Controllers/User/Dashboard/DashboardController.php

[app/Http/Controllers/User/Dashboard/DashboardController.php](../../app/Http/Controllers/User/Dashboard/DashboardController.php) — DashboardController

- `index()`

## app/Http/Controllers/User/Dashboard/WishListController.php

[app/Http/Controllers/User/Dashboard/WishListController.php](../../app/Http/Controllers/User/Dashboard/WishListController.php) — WishListController

- `store($product_id, $user_id)`
- `destroy($product_id, $user_id)`

## app/Http/Controllers/User/OrderController.php

[app/Http/Controllers/User/OrderController.php](../../app/Http/Controllers/User/OrderController.php) — OrderController

- `__construct(NotificationService $notificationService)`
- `Cancellation(OrderCancellingRequest $request)`
- `Restitution(RestitutionOrderRequest $request)`

## app/Http/Controllers/User/ProductVariationController.php

[app/Http/Controllers/User/ProductVariationController.php](../../app/Http/Controllers/User/ProductVariationController.php) — ProductVariationController

- `__construct(RateService $rate)`
- `getRate(ProductRateStoreRequest $request)`

## app/Http/Controllers/User/TransactionController.php

[app/Http/Controllers/User/TransactionController.php](../../app/Http/Controllers/User/TransactionController.php) — TransactionController

- `paymentPage($order_id)`
- `ZibalPayPage(int $orderId)`

## app/Http/Controllers/User/UserController.php

[app/Http/Controllers/User/UserController.php](../../app/Http/Controllers/User/UserController.php) — UserController

- `index()`
- `create()`
- `store(Request $request)`
- `show(string $id)`
- `edit(string $id)`
- `update(Request $request, string $id)`
- `destroy(string $id)`

## app/Http/Middleware/AdminMiddleware.php

[app/Http/Middleware/AdminMiddleware.php](../../app/Http/Middleware/AdminMiddleware.php) — AdminMiddleware

- `handle(Request $request, Closure $next)`

## app/Http/Middleware/HandleInertiaRequests.php

[app/Http/Middleware/HandleInertiaRequests.php](../../app/Http/Middleware/HandleInertiaRequests.php) — HandleInertiaRequests

- `version(Request $request)`
- `share(Request $request)`

## app/Http/Requests/Admin/AdminLoginRequest.php

[app/Http/Requests/Admin/AdminLoginRequest.php](../../app/Http/Requests/Admin/AdminLoginRequest.php) — AdminLoginRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Attribute/AttributeStoreRequest.php

[app/Http/Requests/Admin/Attribute/AttributeStoreRequest.php](../../app/Http/Requests/Admin/Attribute/AttributeStoreRequest.php) — AttributeStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Attribute/AttributeUpdateRequest.php

[app/Http/Requests/Admin/Attribute/AttributeUpdateRequest.php](../../app/Http/Requests/Admin/Attribute/AttributeUpdateRequest.php) — AttributeUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Blogs/BlogStoreRequest.php

[app/Http/Requests/Admin/Blogs/BlogStoreRequest.php](../../app/Http/Requests/Admin/Blogs/BlogStoreRequest.php) — BlogStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Blogs/BlogUpdateRequest.php

[app/Http/Requests/Admin/Blogs/BlogUpdateRequest.php](../../app/Http/Requests/Admin/Blogs/BlogUpdateRequest.php) — BlogUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Brands/BrandStoreRequest.php

[app/Http/Requests/Admin/Brands/BrandStoreRequest.php](../../app/Http/Requests/Admin/Brands/BrandStoreRequest.php) — BrandStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Brands/BrandUpdateRequest.php

[app/Http/Requests/Admin/Brands/BrandUpdateRequest.php](../../app/Http/Requests/Admin/Brands/BrandUpdateRequest.php) — BrandUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Categories/CategoryStoreRequest.php

[app/Http/Requests/Admin/Categories/CategoryStoreRequest.php](../../app/Http/Requests/Admin/Categories/CategoryStoreRequest.php) — CategoryStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Categories/CategoryUpdateRequest.php

[app/Http/Requests/Admin/Categories/CategoryUpdateRequest.php](../../app/Http/Requests/Admin/Categories/CategoryUpdateRequest.php) — CategoryUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Comments/AdminCommentStatusChangeRequest.php

[app/Http/Requests/Admin/Comments/AdminCommentStatusChangeRequest.php](../../app/Http/Requests/Admin/Comments/AdminCommentStatusChangeRequest.php) — AdminCommentStatusChangeRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Course/CourseStoreRequest.php

[app/Http/Requests/Admin/Course/CourseStoreRequest.php](../../app/Http/Requests/Admin/Course/CourseStoreRequest.php) — CourseStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Equipment/EquipmentStoreRequest.php

[app/Http/Requests/Admin/Equipment/EquipmentStoreRequest.php](../../app/Http/Requests/Admin/Equipment/EquipmentStoreRequest.php) — EquipmentStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Equipment/EquipmentUpdateRequest.php

[app/Http/Requests/Admin/Equipment/EquipmentUpdateRequest.php](../../app/Http/Requests/Admin/Equipment/EquipmentUpdateRequest.php) — EquipmentUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Orders/OrderStoreRequest.php

[app/Http/Requests/Admin/Orders/OrderStoreRequest.php](../../app/Http/Requests/Admin/Orders/OrderStoreRequest.php) — OrderStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Orders/OrderUpdateRequest.php

[app/Http/Requests/Admin/Orders/OrderUpdateRequest.php](../../app/Http/Requests/Admin/Orders/OrderUpdateRequest.php) — OrderUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Products/ProductStoreRequest.php

[app/Http/Requests/Admin/Products/ProductStoreRequest.php](../../app/Http/Requests/Admin/Products/ProductStoreRequest.php) — ProductStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Products/ProductUpdateRequest.php

[app/Http/Requests/Admin/Products/ProductUpdateRequest.php](../../app/Http/Requests/Admin/Products/ProductUpdateRequest.php) — ProductUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Settings/AdminAboutUsSettingUpdateRequest.php

[app/Http/Requests/Admin/Settings/AdminAboutUsSettingUpdateRequest.php](../../app/Http/Requests/Admin/Settings/AdminAboutUsSettingUpdateRequest.php) — AdminAboutUsSettingUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Settings/AdminPasswordChangeRequest.php

[app/Http/Requests/Admin/Settings/AdminPasswordChangeRequest.php](../../app/Http/Requests/Admin/Settings/AdminPasswordChangeRequest.php) — AdminPasswordChangeRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Settings/AdminSetAttributesToNavItemRequest.php

[app/Http/Requests/Admin/Settings/AdminSetAttributesToNavItemRequest.php](../../app/Http/Requests/Admin/Settings/AdminSetAttributesToNavItemRequest.php) — AdminSetAttributesToNavItemRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Settings/AdminSettingUpdateRequest.php

[app/Http/Requests/Admin/Settings/AdminSettingUpdateRequest.php](../../app/Http/Requests/Admin/Settings/AdminSettingUpdateRequest.php) — AdminSettingUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Users/UserCreateRequest.php

[app/Http/Requests/Admin/Users/UserCreateRequest.php](../../app/Http/Requests/Admin/Users/UserCreateRequest.php) — UserCreateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Admin/Users/UserUpdateRequest.php

[app/Http/Requests/Admin/Users/UserUpdateRequest.php](../../app/Http/Requests/Admin/Users/UserUpdateRequest.php) — UserUpdateRequest

- `authorize()`
- `rules()`

## app/Http/Requests/Auth/LoginRequest.php

[app/Http/Requests/Auth/LoginRequest.php](../../app/Http/Requests/Auth/LoginRequest.php) — LoginRequest

- `authorize()`
- `rules()`
- `authenticate()`
- `ensureIsNotRateLimited()`
- `throttleKey()`

## app/Http/Requests/Course/AddMediaToCourseRequest.php

[app/Http/Requests/Course/AddMediaToCourseRequest.php](../../app/Http/Requests/Course/AddMediaToCourseRequest.php) — AddMediaToCourseRequest

- `authorize()`
- `rules()`

## app/Http/Requests/ProfileUpdateRequest.php

[app/Http/Requests/ProfileUpdateRequest.php](../../app/Http/Requests/ProfileUpdateRequest.php) — ProfileUpdateRequest

- `rules()`

## app/Http/Requests/SendLoginMobileRequest.php

[app/Http/Requests/SendLoginMobileRequest.php](../../app/Http/Requests/SendLoginMobileRequest.php) — SendLoginMobileRequest

- `authorize()`
- `rules()`

## app/Http/Requests/SendVerifyCodeRequest.php

[app/Http/Requests/SendVerifyCodeRequest.php](../../app/Http/Requests/SendVerifyCodeRequest.php) — SendVerifyCodeRequest

- `authorize()`
- `rules()`

## app/Http/Requests/User/CallToAdmin/CallToAdminStoreRequest.php

[app/Http/Requests/User/CallToAdmin/CallToAdminStoreRequest.php](../../app/Http/Requests/User/CallToAdmin/CallToAdminStoreRequest.php) — CallToAdminStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/User/OrderCancellingRequest.php

[app/Http/Requests/User/OrderCancellingRequest.php](../../app/Http/Requests/User/OrderCancellingRequest.php) — OrderCancellingRequest

- `authorize()`
- `rules()`

## app/Http/Requests/User/ProductRateStoreRequest.php

[app/Http/Requests/User/ProductRateStoreRequest.php](../../app/Http/Requests/User/ProductRateStoreRequest.php) — ProductRateStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/User/RateStoreRequest.php

[app/Http/Requests/User/RateStoreRequest.php](../../app/Http/Requests/User/RateStoreRequest.php) — RateStoreRequest

- `authorize()`
- `rules()`

## app/Http/Requests/User/RestitutionOrderRequest.php

[app/Http/Requests/User/RestitutionOrderRequest.php](../../app/Http/Requests/User/RestitutionOrderRequest.php) — RestitutionOrderRequest

- `authorize()`
- `rules()`

## app/Http/Requests/User/UserCommentStoreRequest.php

[app/Http/Requests/User/UserCommentStoreRequest.php](../../app/Http/Requests/User/UserCommentStoreRequest.php) — UserCommentStoreRequest

- `authorize()`
- `rules()`

## app/Http/Resources/Admin/Attribute/AttributeEditResource.php

[app/Http/Resources/Admin/Attribute/AttributeEditResource.php](../../app/Http/Resources/Admin/Attribute/AttributeEditResource.php) — AttributeEditResource

- `toArray(Request $request)`
- `getIdes($data)`

## app/Http/Resources/Admin/Attribute/AttributeResource.php

[app/Http/Resources/Admin/Attribute/AttributeResource.php](../../app/Http/Resources/Admin/Attribute/AttributeResource.php) — AttributeResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Banner/BannerSettingResource.php

[app/Http/Resources/Admin/Banner/BannerSettingResource.php](../../app/Http/Resources/Admin/Banner/BannerSettingResource.php) — BannerSettingResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Blog/AdminBlogIndexResource.php

[app/Http/Resources/Admin/Blog/AdminBlogIndexResource.php](../../app/Http/Resources/Admin/Blog/AdminBlogIndexResource.php) — AdminBlogIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Brands/BrandResource.php

[app/Http/Resources/Admin/Brands/BrandResource.php](../../app/Http/Resources/Admin/Brands/BrandResource.php) — BrandResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/CallToAdminIndexResource.php

[app/Http/Resources/Admin/CallToAdminIndexResource.php](../../app/Http/Resources/Admin/CallToAdminIndexResource.php) — CallToAdminIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Categories/CategoryResource.php

[app/Http/Resources/Admin/Categories/CategoryResource.php](../../app/Http/Resources/Admin/Categories/CategoryResource.php) — CategoryResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Comments/AdminCommentsIndexResource.php

[app/Http/Resources/Admin/Comments/AdminCommentsIndexResource.php](../../app/Http/Resources/Admin/Comments/AdminCommentsIndexResource.php) — AdminCommentsIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Courses/CourseResource.php

[app/Http/Resources/Admin/Courses/CourseResource.php](../../app/Http/Resources/Admin/Courses/CourseResource.php) — CourseResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Equipments/EquipmentResource.php

[app/Http/Resources/Admin/Equipments/EquipmentResource.php](../../app/Http/Resources/Admin/Equipments/EquipmentResource.php) — EquipmentResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/NotificationResource.php

[app/Http/Resources/Admin/NotificationResource.php](../../app/Http/Resources/Admin/NotificationResource.php) — NotificationResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/OrderItem/OrderItemIndexResource.php

[app/Http/Resources/Admin/OrderItem/OrderItemIndexResource.php](../../app/Http/Resources/Admin/OrderItem/OrderItemIndexResource.php) — OrderItemIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Orders/OrderIndexResource.php

[app/Http/Resources/Admin/Orders/OrderIndexResource.php](../../app/Http/Resources/Admin/Orders/OrderIndexResource.php) — OrderIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/ProductVariations/CreateOrderProductVariationsResource.php

[app/Http/Resources/Admin/ProductVariations/CreateOrderProductVariationsResource.php](../../app/Http/Resources/Admin/ProductVariations/CreateOrderProductVariationsResource.php) — CreateOrderProductVariationsResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/ProductVariations/ProductVariationsResource.php

[app/Http/Resources/Admin/ProductVariations/ProductVariationsResource.php](../../app/Http/Resources/Admin/ProductVariations/ProductVariationsResource.php) — ProductVariationsResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Products/ProductsResource.php

[app/Http/Resources/Admin/Products/ProductsResource.php](../../app/Http/Resources/Admin/Products/ProductsResource.php) — ProductsResource

- `toArray(Request $request)`
- `getVariations($variations)`

## app/Http/Resources/Admin/SMSResource.php

[app/Http/Resources/Admin/SMSResource.php](../../app/Http/Resources/Admin/SMSResource.php) — SMSResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Setting/AboutSettingResource.php

[app/Http/Resources/Admin/Setting/AboutSettingResource.php](../../app/Http/Resources/Admin/Setting/AboutSettingResource.php) — AboutSettingResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Setting/BestBrandsResource.php

[app/Http/Resources/Admin/Setting/BestBrandsResource.php](../../app/Http/Resources/Admin/Setting/BestBrandsResource.php) — BestBrandsResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Slider/AdminSliderSettingResource.php

[app/Http/Resources/Admin/Slider/AdminSliderSettingResource.php](../../app/Http/Resources/Admin/Slider/AdminSliderSettingResource.php) — AdminSliderSettingResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Transactions/TransactionIndexResource.php

[app/Http/Resources/Admin/Transactions/TransactionIndexResource.php](../../app/Http/Resources/Admin/Transactions/TransactionIndexResource.php) — TransactionIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/Transactions/TransactionOrderItemsIndexResource.php

[app/Http/Resources/Admin/Transactions/TransactionOrderItemsIndexResource.php](../../app/Http/Resources/Admin/Transactions/TransactionOrderItemsIndexResource.php) — TransactionOrderItemsIndexResource

- `toArray(Request $request)`

## app/Http/Resources/Admin/UserResource.php

[app/Http/Resources/Admin/UserResource.php](../../app/Http/Resources/Admin/UserResource.php) — UserResource

- `toArray(Request $request)`

## app/Http/Resources/BrandResource.php

[app/Http/Resources/BrandResource.php](../../app/Http/Resources/BrandResource.php) — BrandResource

- `toArray(Request $request)`

## app/Http/Resources/Dashboard/DashboardResource.php

[app/Http/Resources/Dashboard/DashboardResource.php](../../app/Http/Resources/Dashboard/DashboardResource.php) — DashboardResource

- `toArray(Request $request)`
- `address($address)`
- `getBuyCartItems($request)`
- `getOrder($request)`
- `getOrderItems($request)`
- `getTransactions($request)`
- `getWishLists($request)`

## app/Http/Resources/Dashboard/UserCommentResource.php

[app/Http/Resources/Dashboard/UserCommentResource.php](../../app/Http/Resources/Dashboard/UserCommentResource.php) — UserCommentResource

- `toArray(Request $request)`

## app/Http/Resources/Gallery/GalleryResource.php

[app/Http/Resources/Gallery/GalleryResource.php](../../app/Http/Resources/Gallery/GalleryResource.php) — GalleryResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Blog/BlogShowResource.php

[app/Http/Resources/Home/Blog/BlogShowResource.php](../../app/Http/Resources/Home/Blog/BlogShowResource.php) — BlogShowResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Blog/IndexBlogResource.php

[app/Http/Resources/Home/Blog/IndexBlogResource.php](../../app/Http/Resources/Home/Blog/IndexBlogResource.php) — IndexBlogResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Brands/indexBrandsResource.php

[app/Http/Resources/Home/Brands/indexBrandsResource.php](../../app/Http/Resources/Home/Brands/indexBrandsResource.php) — indexBrandsResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Categories/indexCategoryResource.php

[app/Http/Resources/Home/Categories/indexCategoryResource.php](../../app/Http/Resources/Home/Categories/indexCategoryResource.php) — indexCategoryResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Comment/ProductCommentsResource.php

[app/Http/Resources/Home/Comment/ProductCommentsResource.php](../../app/Http/Resources/Home/Comment/ProductCommentsResource.php) — ProductCommentsResource

- `toArray(Request $request)`

## app/Http/Resources/Home/EquipmentResource.php

[app/Http/Resources/Home/EquipmentResource.php](../../app/Http/Resources/Home/EquipmentResource.php) — EquipmentResource

- `toArray(Request $request)`

## app/Http/Resources/Home/IndexBannersResource.php

[app/Http/Resources/Home/IndexBannersResource.php](../../app/Http/Resources/Home/IndexBannersResource.php) — IndexBannersResource

- `toArray(Request $request)`

## app/Http/Resources/Home/IndexSettingResource.php

[app/Http/Resources/Home/IndexSettingResource.php](../../app/Http/Resources/Home/IndexSettingResource.php) — IndexSettingResource

- `toArray(Request $request)`

## app/Http/Resources/Home/IndexSliderResource.php

[app/Http/Resources/Home/IndexSliderResource.php](../../app/Http/Resources/Home/IndexSliderResource.php) — IndexSliderResource

- `toArray(Request $request)`

## app/Http/Resources/Home/NavigationSettingResource.php

[app/Http/Resources/Home/NavigationSettingResource.php](../../app/Http/Resources/Home/NavigationSettingResource.php) — NavigationSettingResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Product/HomeProductResource.php

[app/Http/Resources/Home/Product/HomeProductResource.php](../../app/Http/Resources/Home/Product/HomeProductResource.php) — HomeProductResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Product/IndexProductVariationsResource.php

[app/Http/Resources/Home/Product/IndexProductVariationsResource.php](../../app/Http/Resources/Home/Product/IndexProductVariationsResource.php) — IndexProductVariationsResource

- `toArray(Request $request)`

## app/Http/Resources/Home/Product/ProductResource.php

[app/Http/Resources/Home/Product/ProductResource.php](../../app/Http/Resources/Home/Product/ProductResource.php) — ProductResource

- `toArray(Request $request)`
- `handleProduct($data)`
- `imageHandler($images)`

## app/Http/Resources/Home/Settings/NavItemSettingAttributeResource.php

[app/Http/Resources/Home/Settings/NavItemSettingAttributeResource.php](../../app/Http/Resources/Home/Settings/NavItemSettingAttributeResource.php) — NavItemSettingAttributeResource

- `toArray(Request $request)`

## app/Http/Resources/Site/PaginationResource.php

[app/Http/Resources/Site/PaginationResource.php](../../app/Http/Resources/Site/PaginationResource.php) — PaginationResource

- `toArray(Request $request)`

## app/Interfaces/EquipmentRepositoryInterface.php

[app/Interfaces/EquipmentRepositoryInterface.php](../../app/Interfaces/EquipmentRepositoryInterface.php) — EquipmentRepositoryInterface

- `create(EquipmentWithDTO $values)`
- `update(int $id, EquipmentWithDTO $equipmentDTO)`
- `delete(int $id)`
- `getAll()`
- `find(int $id)`
- `findByName(string $name)`
- `products(int $id)`
- `attachProduct(int $equipment_id, int $product_id)`
- `attachProducts(int $equipment_id, array $product_ids)`
- `detachProduct(int $equipment_id, int $product_id)`
- `detachProducts(int $equipment_id, array $product_ids)`
- `syncProducts(int $equipment_id, array $product_ids)`
- `equipmentsHasProduct()`
- `equipmentsDontHasProduct()`
- `checkItsHaveProducts(int $equipment_id)`

## app/Interfaces/Services/EquipmentServiceInterface.php

[app/Interfaces/Services/EquipmentServiceInterface.php](../../app/Interfaces/Services/EquipmentServiceInterface.php) — EquipmentServiceInterface

- `syncProducts(int $equipmentId, array $productIds)`
- `setProducts(int $equipmentId, int $productId)`
- `getProducts(int $equipmentId)`
- `HaveThisProduct(int $equipmentId, int $productId)`
- `findProductsWithName(string $equipmentName)`
- `emptyEquipments()`

## app/Interfaces/smsRepositoryInterface.php

[app/Interfaces/smsRepositoryInterface.php](../../app/Interfaces/smsRepositoryInterface.php) — smsRepositoryInterface

- `store(string $message)`
- `index()`

## app/Models/AboutUsSetting.php

[app/Models/AboutUsSetting.php](../../app/Models/AboutUsSetting.php) — AboutUsSetting

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Address.php

[app/Models/Address.php](../../app/Models/Address.php) — Address

- `addressable()`
- `city()`
- `addressStore(int $id, string $address, int $city_id, string $postcode, $type)`

## app/Models/Attributable.php

[app/Models/Attributable.php](../../app/Models/Attributable.php) — Attributable

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Attribute.php

[app/Models/Attribute.php](../../app/Models/Attribute.php) — Attribute

- `products()`
- `brands()`
- `categories()`
- `product_variations()`
- `navItemSettingAttributes()`
- `banner()`
- `SliderSettings()`
- `booted()`

## app/Models/Banner.php

[app/Models/Banner.php](../../app/Models/Banner.php) — Banner

- `attribute()`

## app/Models/Blog.php

[app/Models/Blog.php](../../app/Models/Blog.php) — Blog

- `user()`

## app/Models/Brand.php

[app/Models/Brand.php](../../app/Models/Brand.php) — Brand

- `products()`

## app/Models/BuyCart/BuyCart.php

[app/Models/BuyCart/BuyCart.php](../../app/Models/BuyCart/BuyCart.php) — BuyCart

- `product_variation()`
- `user()`
- `addToCart(int $ProductId)`
- `CartItemIncrement(int $id)`
- `CartItemDecrement(int $id)`
- `getUserProducts()`
- `cartCleaner($id)`

## app/Models/CallToAdmin.php

[app/Models/CallToAdmin.php](../../app/Models/CallToAdmin.php) — CallToAdmin

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Category.php

[app/Models/Category.php](../../app/Models/Category.php) — Category

- `products()`

## app/Models/City.php

[app/Models/City.php](../../app/Models/City.php) — City

- `province()`

## app/Models/Comment.php

[app/Models/Comment.php](../../app/Models/Comment.php) — Comment

- `product_variation()`
- `user()`

## app/Models/ContactUs.php

[app/Models/ContactUs.php](../../app/Models/ContactUs.php) — ContactUs

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Coupon.php

[app/Models/Coupon.php](../../app/Models/Coupon.php) — Coupon

- `users()`
- `products()`
- `product_variations()`

## app/Models/Course.php

[app/Models/Course.php](../../app/Models/Course.php) — Course

- `Galleries()`
- `booted()`

## app/Models/DeliveryAmount.php

[app/Models/DeliveryAmount.php](../../app/Models/DeliveryAmount.php) — DeliveryAmount

- `getPrice(int $weight)`
- `getOrderDeliveryAmount($request = null)`
- `getProvincePercentage($province)`
- `getBigCityPercentage($city)`

## app/Models/Equipment.php

[app/Models/Equipment.php](../../app/Models/Equipment.php) — Equipment

- `products()`

## app/Models/Gallery.php

[app/Models/Gallery.php](../../app/Models/Gallery.php) — Gallery

- `galleryable()`
- `updateImage(string $gallery_type, int $gallery_id, UploadedFile $file, string $imagePath, string $fileName)`
- `deleteMedia(int $gallery_able_id, string $gallery_able_type)`
- `deleteWithId(int $gallery_id)`

## app/Models/NavBarSetting.php

[app/Models/NavBarSetting.php](../../app/Models/NavBarSetting.php) — NavBarSetting

- `navItemSettingAttributes()`

## app/Models/NavItemSettingAttribute.php

[app/Models/NavItemSettingAttribute.php](../../app/Models/NavItemSettingAttribute.php) — NavItemSettingAttribute

- `attribute()`
- `navBarSetting()`

## app/Models/Notification.php

[app/Models/Notification.php](../../app/Models/Notification.php) — Notification

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Order.php

[app/Models/Order.php](../../app/Models/Order.php) — Order

- `user()`
- `Creator($request)`
- `orderItems()`
- `address()`
- `transaction()`

## app/Models/OrderItem.php

[app/Models/OrderItem.php](../../app/Models/OrderItem.php) — OrderItem

- `Creator($cartItems, $OrderId)`
- `order()`
- `product_variation()`

## app/Models/Product.php

[app/Models/Product.php](../../app/Models/Product.php) — Product

- `brand()`
- `category()`
- `product_variations()`
- `coupons()`
- `attributes()`
- `Equipments()`

## app/Models/ProductEquipment.php

[app/Models/ProductEquipment.php](../../app/Models/ProductEquipment.php) — ProductEquipment

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/ProductRate.php

[app/Models/ProductRate.php](../../app/Models/ProductRate.php) — ProductRate

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/ProductVariation.php

[app/Models/ProductVariation.php](../../app/Models/ProductVariation.php) — ProductVariation

- `gallery()`
- `rates()`
- `buy_carts()`
- `product()`
- `attributes()`
- `coupons()`
- `orderItems()`
- `wish_lists()`
- `getSomeProduct(int $count = 10, $filters = [])`
- `productQuantityDecrement($order_id)`
- `productQuantityControl($order_id = -1)`
- `sailedQuantityIncrement($order_id = -1)`
- `comments()`

## app/Models/Product_tag.php

[app/Models/Product_tag.php](../../app/Models/Product_tag.php) — Product_tag

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Province.php

[app/Models/Province.php](../../app/Models/Province.php) — Province

- `cities()`

## app/Models/Rate.php

[app/Models/Rate.php](../../app/Models/Rate.php) — Rate

- `user()`
- `rateable()`

## app/Models/SMS.php

[app/Models/SMS.php](../../app/Models/SMS.php) — SMS

- `booted()`

## app/Models/Setting.php

[app/Models/Setting.php](../../app/Models/Setting.php) — Setting

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/SliderSettings.php

[app/Models/SliderSettings.php](../../app/Models/SliderSettings.php) — SliderSettings

- `attribute()`

## app/Models/Tag.php

[app/Models/Tag.php](../../app/Models/Tag.php) — Tag

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## app/Models/Transaction.php

[app/Models/Transaction.php](../../app/Models/Transaction.php) — Transaction

- `user()`
- `order()`
- `Creator($request)`

## app/Models/User.php

[app/Models/User.php](../../app/Models/User.php) — User

- `address()`
- `gallery()`
- `buy_carts()`
- `coupons()`
- `orders()`
- `casts()`
- `transactions()`
- `wish_lists()`
- `updateUser($data)`
- `comments()`

## app/Models/Wishlist.php

[app/Models/Wishlist.php](../../app/Models/Wishlist.php) — Wishlist

- `user()`
- `productVariation()`
- `is_exist($user_id, $product_variation_id)`

## app/Providers/AppServiceProvider.php

[app/Providers/AppServiceProvider.php](../../app/Providers/AppServiceProvider.php) — AppServiceProvider

- `register()`
- `boot()`

## app/Providers/Services/AppServiceProvider.php

[app/Providers/Services/AppServiceProvider.php](../../app/Providers/Services/AppServiceProvider.php) — AppServiceProvider

- `register()`
- `boot()`

## app/Repositories/CourseRepository.php

[app/Repositories/CourseRepository.php](../../app/Repositories/CourseRepository.php) — CourseRepository

- `__construct(protected Course $model)`
- `create(string $subject, string $title, string $avatarUrl, string $content)`
- `findById(int $id)`
- `increaseView(int $id)`
- `getWithPagination(int $count)`
- `delete(int $courseId)`

## app/Repositories/EquipmentRepository.php

[app/Repositories/EquipmentRepository.php](../../app/Repositories/EquipmentRepository.php) — EquipmentRepository

- `__construct(Equipment $model)`
- `getIcon(int $id)`
- `create(EquipmentWithDTO $values)`
- `update(int $id, EquipmentWithDTO $equipmentDTO)`
- `delete(int $id)`
- `getAll()`
- `getWithPaginate()`
- `find(int $id)`
- `findByName(string $name)`
- `products(int $id)`
- `attachProduct(int $equipment_id, int $product_id)`
- `detachProduct(int $equipment_id, int $product_id)`
- `equipmentsHasProduct()`
- `equipmentsDontHasProduct()`
- `attachProducts(int $equipment_id, array $product_ids)`
- `detachProducts(int $equipment_id, array $product_ids)`
- `syncProducts(int $equipment_id, array $product_ids)`
- `checkItsHaveProducts(int $equipment_id)`

## app/Repositories/NotificationRepository.php

[app/Repositories/NotificationRepository.php](../../app/Repositories/NotificationRepository.php) — NotificationRepository

- `__construct(Notification $model)`
- `all()`
- `getWithPaginate(int $perPage = 10)`
- `find(int $id)`
- `seen(int $id)`
- `getSeen(int $id)`
- `create(array $data)`
- `update(int $id, array $data)`
- `delete($id)`
- `getUnseensCount()`

## app/Repositories/NotificationRepositoryInterface.php

[app/Repositories/NotificationRepositoryInterface.php](../../app/Repositories/NotificationRepositoryInterface.php) — NotificationRepositoryInterface

- `all()`
- `getWithPaginate(int $perPage)`
- `find(int $id)`
- `seen(int $id)`
- `getSeen(int $id)`
- `getUnseensCount()`
- `create(array $data)`
- `update(int $id, array $data)`
- `delete(int $id)`

## app/Repositories/RateRepository.php

[app/Repositories/RateRepository.php](../../app/Repositories/RateRepository.php) — RateRepository

- `__construct(Rate $repo)`
- `all()`
- `find(int $id)`
- `absoluteFind(array $data)`
- `createRate(array $data)`
- `updateRate(int $id, array $data)`
- `deleteRate(int $id)`

## app/Repositories/RateRepositoryInterface.php

[app/Repositories/RateRepositoryInterface.php](../../app/Repositories/RateRepositoryInterface.php) — RateRepositoryInterface

- `all()`
- `find(int $id)`
- `absoluteFind(array $data)`
- `createRate(array $data)`
- `updateRate(int $id, array $data)`
- `deleteRate(int $id)`

## app/Repositories/SMSRepository.php

[app/Repositories/SMSRepository.php](../../app/Repositories/SMSRepository.php) — SMSRepository

- `__construct(SMS $sms)`
- `store(string $message)`
- `index()`

## app/Services/CourseService.php

[app/Services/CourseService.php](../../app/Services/CourseService.php) — CourseService

- `__construct(protected CourseRepository $repository)`
- `findById(int $id)`
- `addMedia(array $mediaData)`
- `increaseView(int $id)`
- `createCourse(array $data)`
- `getWithPagination(int $count)`
- `delete(int $courseId)`

## app/Services/EquipmentService.php

[app/Services/EquipmentService.php](../../app/Services/EquipmentService.php) — EquipmentService

- `__construct(protected EquipmentRepository $equipmentRepository)`
- `getWithPagination()`
- `getAll()`
- `create(EquipmentWithDTO $equipmentDTO)`
- `update(EquipmentWithDTO $equipmentDTO)`
- `search(string $text)`
- `destroy(int $id)`
- `find(int $id)`

## app/Services/NotificationService.php

[app/Services/NotificationService.php](../../app/Services/NotificationService.php) — NotificationService

- `__construct(NotificationRepositoryInterface $notificationRepository)`
- `getAllNotifications()`
- `getWithPagination(int $perPage = 10)`
- `isSeen(int $id)`
- `getSeen(array $ides)`
- `getNotification(int $id)`
- `createNotification(array $data)`
- `updateNotification(int $id, array $data)`
- `deleteNotification(int $id)`
- `getUnseensCount()`

## app/Services/RateService.php

[app/Services/RateService.php](../../app/Services/RateService.php) — RateService

- `__construct(RateRepositoryInterface $rateRepository)`
- `find(int $id)`
- `absoluteFind(array $data)`
- `all()`
- `create(array $data)`
- `update(int $id, array $data)`
- `delete(int $id)`

## app/Services/SMSService.php

[app/Services/SMSService.php](../../app/Services/SMSService.php) — SMSService

- `__construct(SMSRepository $repo)`
- `store(array $mobiles, string $message)`
- `index()`

## bootstrap/app.php

[bootstrap/app.php](../../bootstrap/app.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## bootstrap/providers.php

[bootstrap/providers.php](../../bootstrap/providers.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/app.php

[config/app.php](../../config/app.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/auth.php

[config/auth.php](../../config/auth.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/cache.php

[config/cache.php](../../config/cache.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/database.php

[config/database.php](../../config/database.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/filesystems.php

[config/filesystems.php](../../config/filesystems.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/logging.php

[config/logging.php](../../config/logging.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/mail.php

[config/mail.php](../../config/mail.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/queue.php

[config/queue.php](../../config/queue.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/services.php

[config/services.php](../../config/services.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## config/session.php

[config/session.php](../../config/session.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## database/factories/AboutUsSettingFactory.php

[database/factories/AboutUsSettingFactory.php](../../database/factories/AboutUsSettingFactory.php) — AboutUsSettingFactory

- `definition()`

## database/factories/AddressFactory.php

[database/factories/AddressFactory.php](../../database/factories/AddressFactory.php) — AddressFactory

- `definition()`

## database/factories/AttributeFactory.php

[database/factories/AttributeFactory.php](../../database/factories/AttributeFactory.php) — AttributeFactory

- `definition()`

## database/factories/BannerFactory.php

[database/factories/BannerFactory.php](../../database/factories/BannerFactory.php) — BannerFactory

- `definition()`

## database/factories/BrandFactory.php

[database/factories/BrandFactory.php](../../database/factories/BrandFactory.php) — BrandFactory

- `definition()`

## database/factories/BuyCart/BuyCartFactory.php

[database/factories/BuyCart/BuyCartFactory.php](../../database/factories/BuyCart/BuyCartFactory.php) — BuyCartFactory

- `definition()`

## database/factories/CategoryFactory.php

[database/factories/CategoryFactory.php](../../database/factories/CategoryFactory.php) — CategoryFactory

- `definition()`

## database/factories/CouponFactory.php

[database/factories/CouponFactory.php](../../database/factories/CouponFactory.php) — CouponFactory

- `definition()`

## database/factories/GalleryFactory.php

[database/factories/GalleryFactory.php](../../database/factories/GalleryFactory.php) — GalleryFactory

- `definition(string $type = "product")`

## database/factories/NavBarSettingFactory.php

[database/factories/NavBarSettingFactory.php](../../database/factories/NavBarSettingFactory.php) — NavBarSettingFactory

- `definition()`

## database/factories/OrderFactory.php

[database/factories/OrderFactory.php](../../database/factories/OrderFactory.php) — OrderFactory

- `definition()`

## database/factories/OrderItemFactory.php

[database/factories/OrderItemFactory.php](../../database/factories/OrderItemFactory.php) — OrderItemFactory

- `definition()`

## database/factories/ProductFactory.php

[database/factories/ProductFactory.php](../../database/factories/ProductFactory.php) — ProductFactory

- `definition()`

## database/factories/ProductVariationFactory.php

[database/factories/ProductVariationFactory.php](../../database/factories/ProductVariationFactory.php) — ProductVariationFactory

- `definition()`

## database/factories/SettingFactory.php

[database/factories/SettingFactory.php](../../database/factories/SettingFactory.php) — SettingFactory

- `definition()`

## database/factories/SliderSettingsFactory.php

[database/factories/SliderSettingsFactory.php](../../database/factories/SliderSettingsFactory.php) — SliderSettingsFactory

- `definition()`

## database/factories/TransactionFactory.php

[database/factories/TransactionFactory.php](../../database/factories/TransactionFactory.php) — TransactionFactory

- `definition()`

## database/factories/UserFactory.php

[database/factories/UserFactory.php](../../database/factories/UserFactory.php) — UserFactory

- `definition()`
- `unverified()`

## database/factories/WishListFactory.php

[database/factories/WishListFactory.php](../../database/factories/WishListFactory.php) — WishListFactory

- `definition()`

## database/migrations/0001_01_01_000000_create_users_table.php

[database/migrations/0001_01_01_000000_create_users_table.php](../../database/migrations/0001_01_01_000000_create_users_table.php) — extends

- `up()`
- `down()`

## database/migrations/0001_01_01_000001_create_cache_table.php

[database/migrations/0001_01_01_000001_create_cache_table.php](../../database/migrations/0001_01_01_000001_create_cache_table.php) — extends

- `up()`
- `down()`

## database/migrations/0001_01_01_000002_create_jobs_table.php

[database/migrations/0001_01_01_000002_create_jobs_table.php](../../database/migrations/0001_01_01_000002_create_jobs_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_03_170343_create_attributes_table.php

[database/migrations/2025_02_03_170343_create_attributes_table.php](../../database/migrations/2025_02_03_170343_create_attributes_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_03_182928_create_attributables_table.php

[database/migrations/2025_02_03_182928_create_attributables_table.php](../../database/migrations/2025_02_03_182928_create_attributables_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_04_211143_create_categories_table.php

[database/migrations/2025_02_04_211143_create_categories_table.php](../../database/migrations/2025_02_04_211143_create_categories_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_04_211641_create_brands_table.php

[database/migrations/2025_02_04_211641_create_brands_table.php](../../database/migrations/2025_02_04_211641_create_brands_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_04_211945_create_products_table.php

[database/migrations/2025_02_04_211945_create_products_table.php](../../database/migrations/2025_02_04_211945_create_products_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_165406_create_tags_table.php

[database/migrations/2025_02_06_165406_create_tags_table.php](../../database/migrations/2025_02_06_165406_create_tags_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_165601_create_product_tags_table.php

[database/migrations/2025_02_06_165601_create_product_tags_table.php](../../database/migrations/2025_02_06_165601_create_product_tags_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_170108_create_product_rates_table.php

[database/migrations/2025_02_06_170108_create_product_rates_table.php](../../database/migrations/2025_02_06_170108_create_product_rates_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_171054_create_product_variations_table.php

[database/migrations/2025_02_06_171054_create_product_variations_table.php](../../database/migrations/2025_02_06_171054_create_product_variations_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_171056_create_comments_table.php

[database/migrations/2025_02_06_171056_create_comments_table.php](../../database/migrations/2025_02_06_171056_create_comments_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_172151_create_addresses_table.php

[database/migrations/2025_02_06_172151_create_addresses_table.php](../../database/migrations/2025_02_06_172151_create_addresses_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_172710_create_coupons_table.php

[database/migrations/2025_02_06_172710_create_coupons_table.php](../../database/migrations/2025_02_06_172710_create_coupons_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_173120_create_orders_table.php

[database/migrations/2025_02_06_173120_create_orders_table.php](../../database/migrations/2025_02_06_173120_create_orders_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_173735_create_order_items_table.php

[database/migrations/2025_02_06_173735_create_order_items_table.php](../../database/migrations/2025_02_06_173735_create_order_items_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_174402_create_transactions_table.php

[database/migrations/2025_02_06_174402_create_transactions_table.php](../../database/migrations/2025_02_06_174402_create_transactions_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_175142_create_wishlists_table.php

[database/migrations/2025_02_06_175142_create_wishlists_table.php](../../database/migrations/2025_02_06_175142_create_wishlists_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_175302_create_banners_table.php

[database/migrations/2025_02_06_175302_create_banners_table.php](../../database/migrations/2025_02_06_175302_create_banners_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_175728_create_contact_us_table.php

[database/migrations/2025_02_06_175728_create_contact_us_table.php](../../database/migrations/2025_02_06_175728_create_contact_us_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_06_175842_create_settings_table.php

[database/migrations/2025_02_06_175842_create_settings_table.php](../../database/migrations/2025_02_06_175842_create_settings_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_02_11_202021_create_buy_carts_table.php

[database/migrations/2025_02_11_202021_create_buy_carts_table.php](../../database/migrations/2025_02_11_202021_create_buy_carts_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_03_06_150754_gallery.php

[database/migrations/2025_03_06_150754_gallery.php](../../database/migrations/2025_03_06_150754_gallery.php) — extends

- `up()`
- `down()`

## database/migrations/2025_04_12_130544_create_provinces_table.php

[database/migrations/2025_04_12_130544_create_provinces_table.php](../../database/migrations/2025_04_12_130544_create_provinces_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_04_12_130813_create_cities_table.php

[database/migrations/2025_04_12_130813_create_cities_table.php](../../database/migrations/2025_04_12_130813_create_cities_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_04_13_164558_create_delivery_amounts_table.php

[database/migrations/2025_04_13_164558_create_delivery_amounts_table.php](../../database/migrations/2025_04_13_164558_create_delivery_amounts_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_07_27_170344_create_call_to_admins_table.php

[database/migrations/2025_07_27_170344_create_call_to_admins_table.php](../../database/migrations/2025_07_27_170344_create_call_to_admins_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_08_01_090216_create_about_us_settings_table.php

[database/migrations/2025_08_01_090216_create_about_us_settings_table.php](../../database/migrations/2025_08_01_090216_create_about_us_settings_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_08_02_073118_create_nav_bar_settings_table.php

[database/migrations/2025_08_02_073118_create_nav_bar_settings_table.php](../../database/migrations/2025_08_02_073118_create_nav_bar_settings_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_08_04_082844_create_nav_item_setting_attributes_table.php

[database/migrations/2025_08_04_082844_create_nav_item_setting_attributes_table.php](../../database/migrations/2025_08_04_082844_create_nav_item_setting_attributes_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_08_12_102600_create_blogs_table.php

[database/migrations/2025_08_12_102600_create_blogs_table.php](../../database/migrations/2025_08_12_102600_create_blogs_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_08_29_121852_create_slider_settings_table.php

[database/migrations/2025_08_29_121852_create_slider_settings_table.php](../../database/migrations/2025_08_29_121852_create_slider_settings_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_09_10_181855_create_notifications_table.php

[database/migrations/2025_09_10_181855_create_notifications_table.php](../../database/migrations/2025_09_10_181855_create_notifications_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_09_13_110035_create_rates_table.php

[database/migrations/2025_09_13_110035_create_rates_table.php](../../database/migrations/2025_09_13_110035_create_rates_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_11_03_194130_create_equipments_table.php

[database/migrations/2025_11_03_194130_create_equipments_table.php](../../database/migrations/2025_11_03_194130_create_equipments_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_11_07_123147_create_s_m_s_table.php

[database/migrations/2025_11_07_123147_create_s_m_s_table.php](../../database/migrations/2025_11_07_123147_create_s_m_s_table.php) — extends

- `up()`
- `down()`

## database/migrations/2025_11_16_165410_create_product_equipment_table.php

[database/migrations/2025_11_16_165410_create_product_equipment_table.php](../../database/migrations/2025_11_16_165410_create_product_equipment_table.php) — extends

- `up()`
- `down()`

## database/migrations/2026_01_03_131206_create_courses_table.php

[database/migrations/2026_01_03_131206_create_courses_table.php](../../database/migrations/2026_01_03_131206_create_courses_table.php) — extends

- `up()`
- `down()`

## database/seeders/DatabaseSeeder.php

[database/seeders/DatabaseSeeder.php](../../database/seeders/DatabaseSeeder.php) — DatabaseSeeder

- `run()`

## database/seeders/DeliveryAmountSeeder.php

[database/seeders/DeliveryAmountSeeder.php](../../database/seeders/DeliveryAmountSeeder.php) — DeliveryAmountSeeder

- `run()`

## database/seeders/NavigationSettingSeeder.php

[database/seeders/NavigationSettingSeeder.php](../../database/seeders/NavigationSettingSeeder.php) — NavigationSettingSeeder

- `run()`

## database/seeders/adminSeeder.php

[database/seeders/adminSeeder.php](../../database/seeders/adminSeeder.php) — adminSeeder

- `run()`

## database/seeders/citySeeder.php

[database/seeders/citySeeder.php](../../database/seeders/citySeeder.php) — citySeeder

- `run()`

## database/seeders/provinceSeeder.php

[database/seeders/provinceSeeder.php](../../database/seeders/provinceSeeder.php) — provinceSeeder

- `run()`

## routes/admin.php

[routes/admin.php](../../routes/admin.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## routes/auth.php

[routes/auth.php](../../routes/auth.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## routes/console.php

[routes/console.php](../../routes/console.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## routes/web.php

[routes/web.php](../../routes/web.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## tests/Feature/Auth/AuthenticationTest.php

[tests/Feature/Auth/AuthenticationTest.php](../../tests/Feature/Auth/AuthenticationTest.php) — AuthenticationTest

- `test_login_screen_can_be_rendered()`
- `test_users_can_authenticate_using_the_login_screen()`
- `test_users_can_not_authenticate_with_invalid_password()`
- `test_users_can_logout()`

## tests/Feature/Auth/EmailVerificationTest.php

[tests/Feature/Auth/EmailVerificationTest.php](../../tests/Feature/Auth/EmailVerificationTest.php) — EmailVerificationTest

- `test_email_verification_screen_can_be_rendered()`
- `test_email_can_be_verified()`
- `test_email_is_not_verified_with_invalid_hash()`

## tests/Feature/Auth/PasswordConfirmationTest.php

[tests/Feature/Auth/PasswordConfirmationTest.php](../../tests/Feature/Auth/PasswordConfirmationTest.php) — PasswordConfirmationTest

- `test_confirm_password_screen_can_be_rendered()`
- `test_password_can_be_confirmed()`
- `test_password_is_not_confirmed_with_invalid_password()`

## tests/Feature/Auth/PasswordResetTest.php

[tests/Feature/Auth/PasswordResetTest.php](../../tests/Feature/Auth/PasswordResetTest.php) — PasswordResetTest

- `test_reset_password_link_screen_can_be_rendered()`
- `test_reset_password_link_can_be_requested()`
- `test_reset_password_screen_can_be_rendered()`
- `test_password_can_be_reset_with_valid_token()`

## tests/Feature/Auth/PasswordUpdateTest.php

[tests/Feature/Auth/PasswordUpdateTest.php](../../tests/Feature/Auth/PasswordUpdateTest.php) — PasswordUpdateTest

- `test_password_can_be_updated()`
- `test_correct_password_must_be_provided_to_update_password()`

## tests/Feature/Auth/RegistrationTest.php

[tests/Feature/Auth/RegistrationTest.php](../../tests/Feature/Auth/RegistrationTest.php) — RegistrationTest

- `test_registration_screen_can_be_rendered()`
- `test_new_users_can_register()`

## tests/Feature/ExampleTest.php

[tests/Feature/ExampleTest.php](../../tests/Feature/ExampleTest.php) — ExampleTest

- `test_the_application_returns_a_successful_response()`

## tests/Feature/ProfileTest.php

[tests/Feature/ProfileTest.php](../../tests/Feature/ProfileTest.php) — ProfileTest

- `test_profile_page_is_displayed()`
- `test_profile_information_can_be_updated()`
- `test_email_verification_status_is_unchanged_when_the_email_address_is_unchanged()`
- `test_user_can_delete_their_account()`
- `test_correct_password_must_be_provided_to_delete_account()`

## tests/TestCase.php

[tests/TestCase.php](../../tests/TestCase.php) — TestCase

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## tests/Unit/ExampleTest.php

[tests/Unit/ExampleTest.php](../../tests/Unit/ExampleTest.php) — ExampleTest

- `test_that_true_is_true()`

## lang/en/auth.php

[lang/en/auth.php](../../lang/en/auth.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/en/pagination.php

[lang/en/pagination.php](../../lang/en/pagination.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/en/passwords.php

[lang/en/passwords.php](../../lang/en/passwords.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/en/validation.php

[lang/en/validation.php](../../lang/en/validation.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/fa/auth.php

[lang/fa/auth.php](../../lang/fa/auth.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/fa/pagination.php

[lang/fa/pagination.php](../../lang/fa/pagination.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/fa/passwords.php

[lang/fa/passwords.php](../../lang/fa/passwords.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## lang/fa/validation.php

[lang/fa/validation.php](../../lang/fa/validation.php) — anonymous/config

فایل پیکربندی، ترجمه، migration یا تعریف داده؛ منبع لینک‌شده مرجع جزئیات است.

## فهرست تست‌ها

| فایل | متد |
| --- | --- |
| [tests/Feature/Auth/AuthenticationTest.php](../../tests/Feature/Auth/AuthenticationTest.php) | test_login_screen_can_be_rendered |
| [tests/Feature/Auth/AuthenticationTest.php](../../tests/Feature/Auth/AuthenticationTest.php) | test_users_can_authenticate_using_the_login_screen |
| [tests/Feature/Auth/AuthenticationTest.php](../../tests/Feature/Auth/AuthenticationTest.php) | test_users_can_not_authenticate_with_invalid_password |
| [tests/Feature/Auth/AuthenticationTest.php](../../tests/Feature/Auth/AuthenticationTest.php) | test_users_can_logout |
| [tests/Feature/Auth/EmailVerificationTest.php](../../tests/Feature/Auth/EmailVerificationTest.php) | test_email_verification_screen_can_be_rendered |
| [tests/Feature/Auth/EmailVerificationTest.php](../../tests/Feature/Auth/EmailVerificationTest.php) | test_email_can_be_verified |
| [tests/Feature/Auth/EmailVerificationTest.php](../../tests/Feature/Auth/EmailVerificationTest.php) | test_email_is_not_verified_with_invalid_hash |
| [tests/Feature/Auth/PasswordConfirmationTest.php](../../tests/Feature/Auth/PasswordConfirmationTest.php) | test_confirm_password_screen_can_be_rendered |
| [tests/Feature/Auth/PasswordConfirmationTest.php](../../tests/Feature/Auth/PasswordConfirmationTest.php) | test_password_can_be_confirmed |
| [tests/Feature/Auth/PasswordConfirmationTest.php](../../tests/Feature/Auth/PasswordConfirmationTest.php) | test_password_is_not_confirmed_with_invalid_password |
| [tests/Feature/Auth/PasswordResetTest.php](../../tests/Feature/Auth/PasswordResetTest.php) | test_reset_password_link_screen_can_be_rendered |
| [tests/Feature/Auth/PasswordResetTest.php](../../tests/Feature/Auth/PasswordResetTest.php) | test_reset_password_link_can_be_requested |
| [tests/Feature/Auth/PasswordResetTest.php](../../tests/Feature/Auth/PasswordResetTest.php) | test_reset_password_screen_can_be_rendered |
| [tests/Feature/Auth/PasswordResetTest.php](../../tests/Feature/Auth/PasswordResetTest.php) | test_password_can_be_reset_with_valid_token |
| [tests/Feature/Auth/PasswordUpdateTest.php](../../tests/Feature/Auth/PasswordUpdateTest.php) | test_password_can_be_updated |
| [tests/Feature/Auth/PasswordUpdateTest.php](../../tests/Feature/Auth/PasswordUpdateTest.php) | test_correct_password_must_be_provided_to_update_password |
| [tests/Feature/Auth/RegistrationTest.php](../../tests/Feature/Auth/RegistrationTest.php) | test_registration_screen_can_be_rendered |
| [tests/Feature/Auth/RegistrationTest.php](../../tests/Feature/Auth/RegistrationTest.php) | test_new_users_can_register |
| [tests/Feature/ExampleTest.php](../../tests/Feature/ExampleTest.php) | test_the_application_returns_a_successful_response |
| [tests/Feature/ProfileTest.php](../../tests/Feature/ProfileTest.php) | test_profile_page_is_displayed |
| [tests/Feature/ProfileTest.php](../../tests/Feature/ProfileTest.php) | test_profile_information_can_be_updated |
| [tests/Feature/ProfileTest.php](../../tests/Feature/ProfileTest.php) | test_email_verification_status_is_unchanged_when_the_email_address_is_unchanged |
| [tests/Feature/ProfileTest.php](../../tests/Feature/ProfileTest.php) | test_user_can_delete_their_account |
| [tests/Feature/ProfileTest.php](../../tests/Feature/ProfileTest.php) | test_correct_password_must_be_provided_to_delete_account |
| [tests/Unit/ExampleTest.php](../../tests/Unit/ExampleTest.php) | test_that_true_is_true |
