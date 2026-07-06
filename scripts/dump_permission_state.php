<?php
require __DIR__ . '/../vendor/autoload.php';
putenv('APP_ENV=local');
$app = require __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$name = 'view_dashboard';
$perm = DB::table('permissions')->where('name', $name)->first();
echo "PERMISSION:\n";
var_export($perm);
echo "\n\nROLES WITH PERMISSION:\n";
if ($perm) {
    $roleIds = DB::table('role_has_permissions')->where('permission_id', $perm->id)->pluck('role_id')->toArray();
    $roles = DB::table('roles')->whereIn('id', $roleIds)->get();
    foreach ($roles as $r) {
        echo "- {$r->id}: {$r->name}\n";
    }
} else {
    echo "(permission missing)\n";
}

echo "\nUSERS WITH THOSE ROLES (first 20):\n";
if (!empty($roleIds)) {
    $userIds = DB::table('model_has_roles')->whereIn('role_id', $roleIds)->pluck('model_id')->unique()->slice(0,20)->toArray();
    if (!empty($userIds)) {
        $users = DB::table('users')->whereIn('id', $userIds)->get(['id','username','email']);
        foreach ($users as $u) {
            echo "- user {$u->id}: " . ($u->username ?? $u->email ?? 'n/a') . "\n";
        }
    } else {
        echo "(no users assigned to those roles)\n";
    }
} else {
    echo "(no role assignments)\n";
}

echo "\nROLE TABLE SAMPLE (first 50):\n";
foreach (DB::table('roles')->limit(50)->get() as $r) {
    echo "{$r->id}\t{$r->name}\t{$r->guard_name}\n";
}

echo "\nROLE_HAS_PERMISSIONS entries for permission id: ";
if ($perm) {
    foreach (DB::table('role_has_permissions')->where('permission_id', $perm->id)->get() as $rp) {
        echo "{$rp->role_id}\n";
    }
} else {
    echo "(none)\n";
}
