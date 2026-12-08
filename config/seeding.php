<?php

return [
    'admin' => [
        'name' => env('SEED_ADMIN_NAME', 'admin'),
        'cellphone' => env('SEED_ADMIN_CELLPHONE'),
        'password' => env('SEED_ADMIN_PASSWORD'),
    ],
    'second_admin' => [
        'name' => env('SEED_SECOND_ADMIN_NAME'),
        'cellphone' => env('SEED_SECOND_ADMIN_CELLPHONE'),
        'password' => env('SEED_SECOND_ADMIN_PASSWORD'),
    ],
];
