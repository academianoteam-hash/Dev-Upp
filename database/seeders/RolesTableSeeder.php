<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class RolesTableSeeder extends Seeder
{
    public function run()
    {
        if (! Schema::hasTable('roles')) {
            $this->command?->warn('Skipped roles seeding because the roles table does not exist.');
            return;
        }

        $usesOldSchema = Schema::hasColumn('roles', 'role_name');
        $usesSpatie = Schema::hasColumn('roles', 'guard_name');

        if ($usesOldSchema) {
            $roles = [
                ['idroles' => 1, 'role_name' => 'admin', 'description' => 'مدير النظام', 'created_at' => now(), 'updated_at' => now()],
                ['idroles' => 2, 'role_name' => 'teacher', 'description' => 'معلم', 'created_at' => now(), 'updated_at' => now()],
                ['idroles' => 3, 'role_name' => 'student', 'description' => 'طالب', 'created_at' => now(), 'updated_at' => now()],
            ];

            foreach ($roles as $role) {
                DB::table('roles')->updateOrInsert(['idroles' => $role['idroles']], $role);
            }

            return;
        }

        if ($usesSpatie) {
            $roles = [
                ['id' => 1, 'name' => 'admin', 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()],
                ['id' => 2, 'name' => 'teacher', 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()],
                ['id' => 3, 'name' => 'student', 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()],
            ];

            foreach ($roles as $role) {
                DB::table('roles')->updateOrInsert(['id' => $role['id']], $role);
            }

            return;
        }

        $this->command?->warn('Skipped roles seeding because the roles table schema is not recognized.');
    }
}
