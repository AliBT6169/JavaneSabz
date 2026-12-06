<?php

namespace App\Http\Requests\Admin\Orders;

use Illuminate\Foundation\Http\FormRequest;

class OrderStoreRequest extends FormRequest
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
}
