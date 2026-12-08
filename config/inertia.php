<?php

$bundle = base_path('bootstrap/inertia-ssr/ssr.js');

return [
    'ssr' => [
        'enabled' => env('INERTIA_SSR_ENABLED', false) && is_file($bundle),
        'url' => 'http://127.0.0.1:13714',
        'bundle' => $bundle,
    ],
];
