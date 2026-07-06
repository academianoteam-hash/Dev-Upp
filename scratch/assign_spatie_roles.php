<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$users = DB::table('users')->get();
foreach ($users as $u) {
    $roleName = DB::table('roles')->where('id', $u->role_id)->value('name');
    if ($roleName) {
        $user = \App\Models\User::find($u->id);
        if ($user && !$user->hasRole($roleName)) {
            $user->assignRole($roleName);
            echo "Assigned role {$roleName} to user {$u->id}\n";
        }
    }
}

echo "Done\n";
