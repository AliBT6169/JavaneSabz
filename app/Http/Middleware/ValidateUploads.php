<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;

class ValidateUploads
{
    public function handle(Request $request, Closure $next)
    {
        $check = function (array $files) use (&$check) {
            foreach ($files as $file) {
                if (is_array($file)) {
                    $check($file);

                    continue;
                }
                if (! $file instanceof UploadedFile || ! $file->isValid()
                    || ! in_array(strtolower($file->getClientOriginalExtension()), ['jpg', 'jpeg', 'png', 'gif', 'webp', 'mp4', 'mov', 'webm'], true)
                    || ! in_array($file->getMimeType(), ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/quicktime', 'video/webm'], true)
                    || $file->getSize() > 20 * 1024 * 1024) {
                    throw ValidationException::withMessages(['file' => 'نوع یا حجم فایل مجاز نیست.']);
                }
            }
        };
        $check($request->allFiles());

        return $next($request);
    }
}
