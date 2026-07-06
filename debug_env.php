<?php
require __DIR__ . '/vendor/autoload.php';
$app = require __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo 'PHP getenv DB_CONNECTION: ' . var_export(getenv('DB_CONNECTION'), true) . PHP_EOL;
echo 'PHP getenv DB_DATABASE: ' . var_export(getenv('DB_DATABASE'), true) . PHP_EOL;
echo 'Laravel config default: ' . $app['config']->get('database.default') . PHP_EOL;
echo 'Laravel mysql db: ' . $app['config']->get('database.connections.mysql.database') . PHP_EOL;
echo 'Laravel sqlite db: ' . $app['config']->get('database.connections.sqlite.database') . PHP_EOL;
