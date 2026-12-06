<?php

namespace App\Http\Requests\Course;

use Illuminate\Foundation\Http\FormRequest;

class AddMediaToCourseRequest extends FormRequest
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
            'file' => ['required', 'file', 'max:20480', $this->input('type') === 'video' ? 'mimetypes:video/mp4,video/webm,video/quicktime' : 'mimetypes:image/jpeg,image/png,image/gif,image/webp'],
            'type' => 'required|in:image,video',
        ];
    }
}
