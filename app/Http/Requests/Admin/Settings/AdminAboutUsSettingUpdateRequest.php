<?php

namespace App\Http\Requests\Admin\Settings;

use Illuminate\Foundation\Http\FormRequest;

class AdminAboutUsSettingUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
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
}
