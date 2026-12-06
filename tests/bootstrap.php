<?php

// Set before Laravel/Dotenv boots: never reuse a developer's cached DB configuration.
$root = dirname(__DIR__);
$_ENV['DB_URL'] = $_SERVER['DB_URL'] = '';
putenv('DB_URL=');
foreach (['APP_CONFIG_CACHE', 'APP_ROUTES_CACHE', 'APP_SERVICES_CACHE', 'APP_PACKAGES_CACHE', 'APP_EVENTS_CACHE'] as $name) {
    $value = 'storage/framework/testing/'.strtolower($name).'.php';
    $_ENV[$name] = $_SERVER[$name] = $value;
    putenv($name.'='.$value);
}
if (! is_dir($root.'/storage/framework/testing')) {
    mkdir($root.'/storage/framework/testing', 0777, true);
}
require $root.'/vendor/autoload.php';
