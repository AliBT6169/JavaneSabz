<?php

namespace App\Http\Requests\Admin\Products;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProductStoreRequest extends FormRequest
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
            'image' => 'required|image|max:5120',
            'name' => ['required', 'string', 'max:255', Rule::unique('products', 'name')->withoutTrashed()],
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

    public function messages(): array
    {
        return ['name.unique' => 'محصولی با این نام در فهرست محصولات وجود دارد.'];
    }
}
