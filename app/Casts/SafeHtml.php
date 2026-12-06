<?php

namespace App\Casts;

use App\Support\HtmlContent;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use Illuminate\Database\Eloquent\Model;

class SafeHtml implements CastsAttributes
{
    // Sanitize reads too: legacy content is never trusted solely because it is in the DB.
    public function get(Model $model, string $key, mixed $value, array $attributes): string
    {
        return app(HtmlContent::class)->clean($value);
    }

    public function set(Model $model, string $key, mixed $value, array $attributes): string
    {
        return app(HtmlContent::class)->clean($value);
    }
}
