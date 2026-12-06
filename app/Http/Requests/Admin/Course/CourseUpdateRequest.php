<?php

namespace App\Http\Requests\Admin\Course;

class CourseUpdateRequest extends CourseStoreRequest
{
    public function rules(): array
    {
        return array_replace(parent::rules(), ['id' => 'required|integer|exists:courses,id', 'avatar' => 'sometimes|nullable|image|mimes:jpeg,png,jpg,gif,webp|max:10240']);
    }
}
