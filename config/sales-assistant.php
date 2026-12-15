<?php

return [
    'enabled' => (bool) env('SALE_AGENT_ENABLED', true),
    'api_key' => env('SALE_AGENT_AI_API_KEY'),
    'model' => env('SALE_AGENT_AI_MODEL', 'openai/gpt-6-luna'),
    'timeout' => (int) env('SALE_AGENT_AI_TIMEOUT', 28),
    'search_key' => env('SALE_AGENT_BRAVE_SEARCH_API_KEY'),
    'daily_per_account' => (int) env('SALE_AGENT_DAILY_PER_ACCOUNT', 30),
    'global_per_minute' => (int) env('SALE_AGENT_GLOBAL_PER_MINUTE', 20),
];
