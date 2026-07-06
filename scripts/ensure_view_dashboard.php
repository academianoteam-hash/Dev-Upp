<?php

require __DIR__ . '/../vendor/autoload.php';
putenv('APP_ENV=local');
$app = require __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Artisan;

try {
    $perm = DB::table('permissions')->where('name', 'view_dashboard')->first();
    if ($perm) {
        echo "FOUND: id={$perm->id} guard={$perm->guard_name}\n";
        if ($perm->guard_name !== 'web') {
            DB::table('permissions')->where('id', $perm->id)->update(['guard_name' => 'web']);
            echo "UPDATED guard_name -> web\n";
        }
        $permId = $perm->id;
    } else {
        $permId = DB::table('permissions')->insertGetId([
            'name' => 'view_dashboard',
            'guard_name' => 'web',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);
        echo "INSERTED: id={$permId}\n";
    }

    $roles = DB::table('roles')->whereIn('name', ['admin', 'super-admin'])->get();
    foreach ($roles as $role) {
        $exists = DB::table('role_has_permissions')->where('permission_id', $permId)->where('role_id', $role->id)->exists();
        if (! $exists) {
            DB::table('role_has_permissions')->insert(['permission_id' => $permId, 'role_id' => $role->id]);
            echo "ATTACHED to role {$role->name}\n";
        } else {
            echo "Role {$role->name} already has it\n";
        }
    }

    Artisan::call('permission:cache-reset');
    echo "Permission cache reset\n";

} catch (\Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
    exit(1);
}
