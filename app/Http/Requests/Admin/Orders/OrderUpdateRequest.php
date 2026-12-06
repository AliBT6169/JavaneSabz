<?php

namespace App\Http\Requests\Admin\Orders;

use Illuminate\Foundation\Http\FormRequest;

class OrderUpdateRequest extends FormRequest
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
}
