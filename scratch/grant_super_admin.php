<?php
require __DIR__.'/../vendor/autoload.php';
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$role = \Spatie\Permission\Models\Role::findByName('super-admin');
$allPermissions = \Spatie\Permission\Models\Permission::all();
$role->syncPermissions($allPermissions);

echo "Done! Assigned " . $allPermissions->count() . " permissions to super-admin.\n";
foreach ($allPermissions as $perm) {
    echo "  - " . $perm->name . "\n";
}
