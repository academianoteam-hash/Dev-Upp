<?php
require __DIR__.'/../vendor/autoload.php';
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

// Show all users with their role_id and Spatie roles
$users = \App\Models\User::with('roles')->get(['id','username','email','role_id','is_active']);
foreach ($users as $u) {
    $spatieRoles = $u->roles->pluck('name')->implode(', ') ?: 'NONE';
    echo "ID:{$u->id} | username:{$u->username} | role_id:{$u->role_id} | active:{$u->is_active} | Spatie roles: {$spatieRoles}\n";
}
