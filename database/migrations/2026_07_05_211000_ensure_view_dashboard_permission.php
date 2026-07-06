<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('permissions')) {
            return;
        }

        // Insert or update the permission
        DB::table('permissions')->updateOrInsert(
            ['name' => 'view_dashboard', 'guard_name' => 'web'],
            ['name' => 'view_dashboard', 'guard_name' => 'web']
        );

        // Attach to admin and super-admin roles if roles table exists
        if (Schema::hasTable('roles') && Schema::hasTable('role_has_permissions')) {
            $permissionId = DB::table('permissions')->where('name', 'view_dashboard')->value('id');
            if ($permissionId) {
                $roles = ['admin', 'super-admin'];
                foreach ($roles as $roleName) {
                    $roleId = DB::table('roles')->where('name', $roleName)->value('id');
                    if ($roleId) {
                        DB::table('role_has_permissions')->updateOrInsert(
                            ['permission_id' => $permissionId, 'role_id' => $roleId],
                            ['permission_id' => $permissionId, 'role_id' => $roleId]
                        );
                    }
                }
            }
        }
    }

    public function down(): void
    {
        if (!Schema::hasTable('permissions')) {
            return;
        }

        $permissionId = DB::table('permissions')->where('name', 'view_dashboard')->value('id');
        if ($permissionId) {
            if (Schema::hasTable('role_has_permissions')) {
                DB::table('role_has_permissions')->where('permission_id', $permissionId)->delete();
            }

            DB::table('permissions')->where('id', $permissionId)->delete();
        }
    }
};
