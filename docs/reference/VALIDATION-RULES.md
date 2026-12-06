# قواعد FormRequest

این مرجع از سورس محلی تولید شده است؛ تفسیر معماری و محدودیت‌ها در [فهرست مستندات](../README.md) آمده است. استخراج ایستای نمادها یک فهرست راهنماست و جای تحلیل AST یا قرارداد اجرایی را نمی‌گیرد.

authorize=true در این Requestها جای کنترل مالکیت یا نقش را نمی‌گیرد؛ middleware و Controller نیز باید بررسی شوند. اعتبارسنجی‌های inline در Controllerها در فهرست نمادها قابل پیگیری‌اند.

## AdminLoginRequest.php

[app/Http/Requests/Admin/AdminLoginRequest.php](../../app/Http/Requests/Admin/AdminLoginRequest.php)

```php
public function rules(): array
    {
        return [
            'userName' => 'required|string|min:3|max:255|exists:users,name',
            'password' => 'required|string|min:6|max:255',
        ];
    }
```

## AttributeStoreRequest.php

[app/Http/Requests/Admin/Attribute/AttributeStoreRequest.php](../../app/Http/Requests/Admin/Attribute/AttributeStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'name' => 'required|string|max:50|unique:attributes,name',
            'image' => 'required|image|max:2048',
            'description' => 'required|string|max:1000',
            'is_active' => 'required|boolean',
            'brand.*' => 'numeric|nullable',
            'category.*' => 'numeric|nullable',
            'product.*' => 'numeric|nullable',
            'product_variation.*' => 'numeric',
        ];
    }
```

## AttributeUpdateRequest.php

[app/Http/Requests/Admin/Attribute/AttributeUpdateRequest.php](../../app/Http/Requests/Admin/Attribute/AttributeUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|numeric|exists:attributes,id',
            'name' => ['required', 'string', 'max:50', Rule::unique('attributes')->ignore($this->request->get('id'))],
            'image' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:2048'],
            'description' => 'required|string|max:500',
            'is_active' => 'required|boolean',
            'brand.*' => 'numeric|nullable',
            'category.*' => 'numeric|nullable',
            'product.*' => 'numeric|nullable',
            'product_variation.*' => 'numeric',
            'passed_brand.*' => 'numeric|nullable',
            'passed_category.*' => 'numeric|nullable',
            'passed_product.*' => 'numeric|nullable',
            'passed_product_variation.*' => 'numeric',
        ];
    }
```

## BlogStoreRequest.php

[app/Http/Requests/Admin/Blogs/BlogStoreRequest.php](../../app/Http/Requests/Admin/Blogs/BlogStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'title' => 'required|string|min:5|max:255|unique:blogs',
            'icon' => 'required|image|max:2048',
            'description' => 'required|string|min:200',
            'status' => 'required|boolean',
        ];
    }
```

## BlogUpdateRequest.php

[app/Http/Requests/Admin/Blogs/BlogUpdateRequest.php](../../app/Http/Requests/Admin/Blogs/BlogUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|numeric|exists:blogs,id',
            'icon' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:2048'],
            'title' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:200',
            'status' => 'required|boolean',
        ];
    }
```

## BrandStoreRequest.php

[app/Http/Requests/Admin/Brands/BrandStoreRequest.php](../../app/Http/Requests/Admin/Brands/BrandStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'name' => 'required|string|max:50|unique:brands',
            'image' => 'required|image|max:10240',
            'is_active' => 'required|boolean',
        ];
    }
```

## BrandUpdateRequest.php

[app/Http/Requests/Admin/Brands/BrandUpdateRequest.php](../../app/Http/Requests/Admin/Brands/BrandUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|numeric|exists:brands,id',
            'name' => ['required', 'string', 'max:50', Rule::unique('brands')->ignore($this->request->get('id'))],
            'image' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:10240'],
            'is_active' => 'required|boolean',
        ];
    }
```

## CategoryStoreRequest.php

[app/Http/Requests/Admin/Categories/CategoryStoreRequest.php](../../app/Http/Requests/Admin/Categories/CategoryStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'name' => 'required|string|max:50|unique:categories',
            'image' => 'required|image|max:2048',
            'description' => 'required|string|max:500',
            'is_active' => 'required|boolean',
        ];
    }
```

## CategoryUpdateRequest.php

[app/Http/Requests/Admin/Categories/CategoryUpdateRequest.php](../../app/Http/Requests/Admin/Categories/CategoryUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|numeric|exists:categories,id',
            'name' => ['required', 'string', 'max:50', Rule::unique('categories')->ignore($this->request->get('id'))],
            'image' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:2048'],
            'description' => 'required|string|max:500',
            'is_active' => 'required|boolean',
        ];
    }
```

## AdminCommentStatusChangeRequest.php

[app/Http/Requests/Admin/Comments/AdminCommentStatusChangeRequest.php](../../app/Http/Requests/Admin/Comments/AdminCommentStatusChangeRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|exists:comments,id',
            'status' => 'required|numeric|min:0|max:2',
        ];
    }
```

## CourseStoreRequest.php

[app/Http/Requests/Admin/Course/CourseStoreRequest.php](../../app/Http/Requests/Admin/Course/CourseStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'avatar' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:10240',
            'subject' => 'required|string|max:255',
            'content' => 'required|string|max:100000',
        ];
    }
```

## CourseUpdateRequest.php

[app/Http/Requests/Admin/Course/CourseUpdateRequest.php](../../app/Http/Requests/Admin/Course/CourseUpdateRequest.php)

```php
public function rules(): array
    {
        return array_replace(parent::rules(), ['id' => 'required|integer|exists:courses,id', 'avatar' => 'sometimes|nullable|image|mimes:jpeg,png,jpg,gif,webp|max:10240']);
    }
```

## EquipmentStoreRequest.php

[app/Http/Requests/Admin/Equipment/EquipmentStoreRequest.php](../../app/Http/Requests/Admin/Equipment/EquipmentStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'name' => 'required|unique:equipments',
            'slug' => 'unique:equipments',
            'icon' => 'image',
            'description' => 'nullable|string',
        ];
    }
```

## EquipmentUpdateRequest.php

[app/Http/Requests/Admin/Equipment/EquipmentUpdateRequest.php](../../app/Http/Requests/Admin/Equipment/EquipmentUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|integer|exists:equipments,id',
            'name' => ['required', 'string', 'max:50', Rule::unique('equipments')->ignore($this->request->get('id'))],
            'slug' => ['string', 'max:50', Rule::unique('equipments')->ignore($this->request->get('id'))],
            'icon' => 'sometimes|nullable|image|max:5120',
            'description' => 'nullable|string',
            'iconPath' => 'exclude',
        ];
    }
```

## OrderStoreRequest.php

[app/Http/Requests/Admin/Orders/OrderStoreRequest.php](../../app/Http/Requests/Admin/Orders/OrderStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'payment_reference' => 'sometimes|nullable|string|max:100|regex:/^[a-zA-Z0-9_-]+$/',
            'manual_payment_confirmed' => 'sometimes|boolean',
            'user' => 'required|numeric|exists:users,id',
            'coupon_amount' => 'required|integer|min:0',
            'status' => 'required|integer|between:-1,4',
            'address' => 'required|string|max:500',
            'delivery_methode' => 'required|in:pishtaz,tipax',
            'postal_code' => 'numeric|required|digits:10',
            'city' => 'numeric|required|exists:cities,id',
            'delivered' => 'sometimes|boolean',
            'items' => 'required|array|min:1|max:100',
            'items.*.id' => 'required|integer|distinct|exists:product_variations,id',
            'items.*.order_quantity' => 'required|numeric',
        ];
    }
```

## OrderUpdateRequest.php

[app/Http/Requests/Admin/Orders/OrderUpdateRequest.php](../../app/Http/Requests/Admin/Orders/OrderUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'payment_reference' => 'sometimes|nullable|string|max:100|regex:/^[a-zA-Z0-9_-]+$/',
            'manual_payment_confirmed' => 'sometimes|boolean',
            'id' => 'required|numeric|exists:orders,id',
            'user' => 'required|numeric|exists:users,id',
            'coupon_amount' => 'required|integer|min:0',
            'delivery_methode' => 'required|in:pishtaz,tipax',
            'status' => 'required|integer|between:-1,4',
            'address' => 'required|string|max:500',
            'postal_code' => 'numeric|required|digits:10',
            'city' => 'numeric|required|exists:cities,id',
            'delivered' => 'sometimes|boolean',
            'items' => 'required|array|min:1|max:100',
            'items.*.id' => 'required|integer|distinct|exists:product_variations,id',
            'items.*.order_quantity' => 'required|numeric',
        ];
    }
```

## ProductStoreRequest.php

[app/Http/Requests/Admin/Products/ProductStoreRequest.php](../../app/Http/Requests/Admin/Products/ProductStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'image' => 'required|image|max:5120',
            'name' => 'required|string|max:50|unique:products,name',
            'brand' => 'required|exists:brands,id',
            'category' => 'required|exists:categories,id',
            'description' => 'required|string',
            'is_active' => 'required|boolean',
            'equipments' => 'array',
            'equipments.*' => 'exists:equipments,id',
            'variation' => 'required|array|min:1|max:50',
            'variation.*.id' => 'sometimes|integer|min:-1',
            'variation.*.size' => 'required|string|max:50',
            'variation.*.weight' => 'required|numeric|min:0.01|max:10000',
            'variation.*.quantity' => 'required|integer|min:0',
            'variation.*.off_sale' => 'numeric|nullable|min:0|max:100',
            'variation.*.price' => 'required|integer|min:0|max:1000000000',
            'variation.*.is_active' => 'required|boolean',
            'variation.*.is_special' => 'required|boolean',
            'variation.*.image.*' => 'required|image|max:5120',
        ];
    }
```

## ProductUpdateRequest.php

[app/Http/Requests/Admin/Products/ProductUpdateRequest.php](../../app/Http/Requests/Admin/Products/ProductUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|exists:products,id',
            'image' => 'nullable|image|max:5120',
            'name' => 'required|string|max:50',
            'brand' => 'required|exists:brands,id',
            'category' => 'required|exists:categories,id',
            'description' => 'required|string',
            'equipments' => 'array',
            'equipments.*' => 'exists:equipments,id',
            'is_active' => 'required|boolean',
            'variation' => 'required|array|min:1|max:50',
            'variation.*.id' => 'sometimes|integer|min:-1',
            'variation.*.is_active' => 'required|boolean',
            'variation.*.is_special' => 'required|boolean',
            'variation.*.size' => 'required|string|max:50',
            'variation.*.weight' => 'required|numeric|min:0.01|max:10000',
            'variation.*.quantity' => 'required|integer|min:0',
            'variation.*.off_sale' => 'numeric|nullable|min:0|max:100',
            'variation.*.price' => 'required|integer|min:0|max:1000000000',
            'variation.*.image.*' => 'nullable|image|max:5120',
            'variation.*.passed_image.*.id' => 'nullable|numeric|min:1',
            'variation.*.passed_image.*.image' => 'nullable|string',
        ];
    }
```

## AdminAboutUsSettingUpdateRequest.php

[app/Http/Requests/Admin/Settings/AdminAboutUsSettingUpdateRequest.php](../../app/Http/Requests/Admin/Settings/AdminAboutUsSettingUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'store_name' => 'required|string|max:50',
            'owner_name' => 'required|string|max:50',
            'description' => 'required|string|max:1000',
            'store_image' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:2048'],
            'owner_image' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:2048'],
        ];
    }
```

## AdminPasswordChangeRequest.php

[app/Http/Requests/Admin/Settings/AdminPasswordChangeRequest.php](../../app/Http/Requests/Admin/Settings/AdminPasswordChangeRequest.php)

```php
public function rules(): array
    {
        return [
            'code' => 'numeric|required|digits:8',
            'oldPassword' => 'string|required|min:8|max:16',
            'password' => 'string|required|min:8|max:16|confirmed',
        ];
    }
```

## AdminSetAttributesToNavItemRequest.php

[app/Http/Requests/Admin/Settings/AdminSetAttributesToNavItemRequest.php](../../app/Http/Requests/Admin/Settings/AdminSetAttributesToNavItemRequest.php)

```php
public function rules(): array
    {
        return [
            'nav_id' => 'required|integer|exists:nav_bar_settings,id',
            'attributes.*.id' => 'required|integer|exists:attributes,id',
        ];
    }
```

## AdminSettingUpdateRequest.php

[app/Http/Requests/Admin/Settings/AdminSettingUpdateRequest.php](../../app/Http/Requests/Admin/Settings/AdminSettingUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'address' => 'required|string|max:500',
            'phone' => ['required', 'numeric', 'digits:11', 'regex:/^(\+98|0)?9\d{9}$/', 'unique:users,cellphone'],
            'email' => 'nullable|email|string',
            'about' => 'required|string|max:500',
            'facebook' => 'nullable|string|max:30',
            'twitter' => 'nullable|string|max:30',
            'instagram' => 'nullable|string|max:30',
            'youtube' => 'nullable|string|max:30',
            'telegram' => 'nullable|string|max:30',
            'whatsapp' => 'nullable|string|max:30',
            'eta' => 'nullable|string|max:30',
            'icon' => ['required', function ($attribute, $value, $fail) {
                if (is_string($value)) {
                    return;
                }
                if (request()->hasFile($attribute)) {
                    $file = request()->file($attribute);
                    if (! $file->isValid() || ! str_starts_with($file->getMimeType(), 'image')) {
                        $fail('فایل ارسالی باید تصویر باشد');
                    }
                } else {
                    $fail('فیلد تصویر باید شامل تصویر باشد');
                }
            }, 'max:2048'],
        ];
    }
```

## UserCreateRequest.php

[app/Http/Requests/Admin/Users/UserCreateRequest.php](../../app/Http/Requests/Admin/Users/UserCreateRequest.php)

```php
public function rules(): array
    {
        return [
            'full_name' => 'required|string|max:50|unique:users,full_name',
            'user_name' => 'required|string|max:50|unique:users,name',
            'email' => 'nullable|string|email|unique:users,email',
            'cellphone' => ['required', 'numeric', 'digits:11', 'regex:/^(\+98|0)?9\d{9}$/', 'unique:users,cellphone'],
            'post_code' => 'nullable|numeric|digits:10|unique:addresses,postcode',
            'gender' => 'boolean',
            'is_admin' => 'boolean',
            'baned' => 'boolean',
            'address' => 'nullable|string',
        ];
    }
```

## UserUpdateRequest.php

[app/Http/Requests/Admin/Users/UserUpdateRequest.php](../../app/Http/Requests/Admin/Users/UserUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'full_name' => 'required',
            'user_name' => 'required',
            'email' => 'nullable|string|email',
            'cellphone' => ['required', 'numeric', 'digits:11', 'regex:/^(\+98|0)?9\d{9}$/'],
            'post_code' => 'nullable|numeric|digits:10',
            'gender' => 'boolean',
            'is_admin' => 'boolean',
            'baned' => 'boolean',
            'address' => 'nullable|string',
        ];
    }
```

## LoginRequest.php

[app/Http/Requests/Auth/LoginRequest.php](../../app/Http/Requests/Auth/LoginRequest.php)

```php
public function rules(): array
    {
        return [
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ];
    }

    /**
     * Attempt to authenticate the request's credentials.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        $account = \App\Models\User::where('email', $this->input('email'))->first();
        if ($account?->baned) {
            RateLimiter::hit($this->throttleKey());
            throw ValidationException::withMessages(['email' => trans('auth.failed')]);
        }

        if (! Auth::attempt($this->only('email', 'password'), $this->boolean('remember'))) {
            RateLimiter::hit($this->throttleKey());

            throw ValidationException::withMessages([
                'email' => trans('auth.failed'),
            ]);
        }

        RateLimiter::clear($this->throttleKey());
    }

    /**
     * Ensure the login request is not rate limited.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function ensureIsNotRateLimited(): void
    {
        if (! RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
            return;
        }

        event(new Lockout($this));

        $seconds = RateLimiter::availableIn($this->throttleKey());

        throw ValidationException::withMessages([
            'email' => trans('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    public function throttleKey(): string
    {
        return Str::transliterate(Str::lower($this->string('email')).'|'.$this->ip());
    }
```

## AddMediaToCourseRequest.php

[app/Http/Requests/Course/AddMediaToCourseRequest.php](../../app/Http/Requests/Course/AddMediaToCourseRequest.php)

```php
public function rules(): array
    {
        return [
            'file' => ['required', 'file', 'max:20480', $this->input('type') === 'video' ? 'mimetypes:video/mp4,video/webm,video/quicktime' : 'mimetypes:image/jpeg,image/png,image/gif,image/webp'],
            'type' => 'required|in:image,video',
        ];
    }
```

## ProfileUpdateRequest.php

[app/Http/Requests/ProfileUpdateRequest.php](../../app/Http/Requests/ProfileUpdateRequest.php)

```php
public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($this->user()->id),
            ],
        ];
    }
```

## SendLoginMobileRequest.php

[app/Http/Requests/SendLoginMobileRequest.php](../../app/Http/Requests/SendLoginMobileRequest.php)

```php
public function rules(): array
    {
        return [
            'mobile' => ['required', 'numeric', 'digits:11', 'regex:/^(\+98|0)?9\d{9}$/'],
        ];
    }
```

## SendVerifyCodeRequest.php

[app/Http/Requests/SendVerifyCodeRequest.php](../../app/Http/Requests/SendVerifyCodeRequest.php)

```php
public function rules(): array
    {
        return [
            'mobile' => ['required', 'numeric', 'digits:11', 'regex:/^(\+98|0)?9\d{9}$/'],
            'code' => 'numeric|required|digits:5',
            'name' => 'sometimes|nullable|string|max:20',
            'full_name' => 'sometimes|nullable|string|max:60',
        ];
    }
```

## CallToAdminStoreRequest.php

[app/Http/Requests/User/CallToAdmin/CallToAdminStoreRequest.php](../../app/Http/Requests/User/CallToAdmin/CallToAdminStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'phone' => ['required', 'numeric', 'digits:11', 'regex:/^(\+98|0)?9\d{9}$/'],
            'text' => 'required|string|max:500',
        ];
    }
```

## OrderCancellingRequest.php

[app/Http/Requests/User/OrderCancellingRequest.php](../../app/Http/Requests/User/OrderCancellingRequest.php)

```php
public function rules(): array
    {
        return [
            'order_id' => 'required|numeric|exists:orders,id',
            'card_number' => 'sometimes|nullable|regex:/^[0-9]{16}$/',
        ];
    }
```

## ProductRateStoreRequest.php

[app/Http/Requests/User/ProductRateStoreRequest.php](../../app/Http/Requests/User/ProductRateStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'id' => 'required|integer|exists:product_variations,id',
            'rate' => 'required|integer|between:1,5',
        ];
    }
```

## RateStoreRequest.php

[app/Http/Requests/User/RateStoreRequest.php](../../app/Http/Requests/User/RateStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'product_id' => 'required|integer|exists:rates,id',

        ];
    }
```

## RestitutionOrderRequest.php

[app/Http/Requests/User/RestitutionOrderRequest.php](../../app/Http/Requests/User/RestitutionOrderRequest.php)

```php
public function rules(): array
    {
        return [
            'order_id' => 'numeric|required|exists:orders,id',
            'description' => 'required|string|max:300',
        ];
    }
```

## UserCommentStoreRequest.php

[app/Http/Requests/User/UserCommentStoreRequest.php](../../app/Http/Requests/User/UserCommentStoreRequest.php)

```php
public function rules(): array
    {
        return [
            'product_id' => 'required|numeric|exists:product_variations,id',
            'comment' => 'required|string|min:20|max:500',
        ];
    }
```
