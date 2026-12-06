<?php

return [
    'vat_percentage' => (int) env('COMMERCE_VAT_PERCENTAGE', 9),
    'reservation_minutes' => (int) env('COMMERCE_RESERVATION_MINUTES', 30),
    'return_hours' => (int) env('COMMERCE_RETURN_HOURS', 72),
    'temporary_media_hours' => (int) env('COURSE_MEDIA_TTL_HOURS', 24),
];
