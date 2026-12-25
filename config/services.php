<?php

return [
    'api_ir' => [
        'api_key' => env('API_IR_API_KEY'),
    ],
    'zibal' => [
        'merchant' => env('ZIBAL_MERCHANT'),
        'base_url' => env('ZIBAL_BASE_URL', 'https://gateway.zibal.ir'),
        'timeout' => (int) env('ZIBAL_TIMEOUT', 15),
        'max_amount_rial' => env('ZIBAL_MAX_AMOUNT_RIAL'),
    ],
    'torobpay' => [
        'enabled' => env('TOROBPAY_ENABLED', false),
        'base_url' => env('TOROBPAY_BASE_URL', 'https://cpg.torobpay.com'),
        'client_id' => env('TOROBPAY_CLIENT_ID'),
        'client_secret' => env('TOROBPAY_CLIENT_SECRET'),
        'username' => env('TOROBPAY_USERNAME'),
        'password' => env('TOROBPAY_PASSWORD'),
    ],
    'sms' => [
        'username' => env('SMS_USERNAME'),
        'password' => env('SMS_PASSWORD'),
        'from' => env('SMS_FROM'),
        'body_id' => env('SMS_AUTH_BODY_ID'),
        'base_url' => env('SMS_BASE_URL', 'https://rest.payamak-panel.com/api/SendSMS'),
        'timeout' => (int) env('SMS_TIMEOUT', 10),
    ],

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'resend' => [
        'key' => env('RESEND_KEY'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];
