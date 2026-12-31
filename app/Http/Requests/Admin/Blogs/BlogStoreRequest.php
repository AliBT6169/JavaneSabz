<?php

namespace App\Http\Requests\Admin\Blogs;

use Illuminate\Foundation\Http\FormRequest;

class BlogStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $status = $this->input('status');

        if (in_array($status, ['true', 'false'], true)) {
            $this->merge(['status' => $status === 'true']);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|min:5|max:255|unique:blogs',
            'icon' => 'required|image|max:2048',
            'description' => 'required|string|min:200',
            'inline_images' => 'sometimes|array',
            'inline_images.*' => 'required|image|mimes:jpeg,png,gif,webp|max:2048',
            'status' => 'required|boolean',
        ];
    }
}
