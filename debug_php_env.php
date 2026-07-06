<?php
require __DIR__ . '/vendor/autoload.php';
$app = require __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "\n--- ENV VARS ---\n";
foreach (['DB_CONNECTION','DB_DATABASE','DB_USERNAME','DB_PASSWORD'] as $key) {
    echo "$key getenv=" . var_export(getenv($key), true) . " ";
    echo "$key _ENV=" . var_export($_ENV[$key] ?? null, true) . " ";
    echo "$key _SERVER=" . var_export($_SERVER[$key] ?? null, true) . "\n";
}

echo "\n--- CONFIG ---\n";
echo "database.default=" . $app['config']->get('database.default') . "\n";
echo "mysql.database=" . $app['config']->get('database.connections.mysql.database') . "\n";
echo "sqlite.database=" . $app['config']->get('database.connections.sqlite.database') . "\n";

echo "\n--- APP ENV ---\n";
echo "APP_ENV=" . env('APP_ENV') . "\n";
echo "APP_DEBUG=" . env('APP_DEBUG') . "\n";
