<?php
require __DIR__.'/../vendor/autoload.php';
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

// Give all users with role_id=1 the manage_users permission via super-admin or admin role
// First check what permissions 'admin' role has
$adminRole = \Spatie\Permission\Models\Role::findByName('admin');
echo "Admin role permissions: " . $adminRole->permissions->pluck('name')->implode(', ') . "\n\n";

// Assign all permissions to admin role too
$allPermissions = \Spatie\Permission\Models\Permission::all();
$adminRole->syncPermissions($allPermissions);
echo "Done! Admin role now has all " . $allPermissions->count() . " permissions.\n";
