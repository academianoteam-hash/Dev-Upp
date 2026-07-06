<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Authentication Routes
require __DIR__.'/auth.php';

// Authenticated Routes
Route::middleware(['auth'])->group(function () {

    // Admin & Management
    require __DIR__.'/admin.php';

    // Groups & Courses
    require __DIR__.'/groups.php';

    // Student Routes
    require __DIR__.'/student.php';

    // Teacher Routes
    require __DIR__.'/teacher.php';

    // Reports
    require __DIR__.'/reports.php';

    // Salaries & Invoices
    require __DIR__.'/salaries.php';

});

// Miscellaneous (Some routes are public, some are auth-protected internally)
require __DIR__.'/misc.php';

// Local debug route to inspect permissions (only in local env)
if (app()->environment('local')) {
    Route::get('/_debug/permissions/{name}', function ($name) {
        $db = \Illuminate\Support\Facades\DB::table('permissions');
        $perm = $db->where('name', $name)->first();
        if (! $perm) {
            $id = $db->insertGetId(['name' => $name, 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()]);
            $perm = $db->where('id', $id)->first();

            // attach to admin roles if available
            $roles = \Illuminate\Support\Facades\DB::table('roles')->whereIn('name', ['admin','super-admin'])->get();
            foreach ($roles as $role) {
                \Illuminate\Support\Facades\DB::table('role_has_permissions')->updateOrInsert(
                    ['permission_id' => $perm->id, 'role_id' => $role->id],
                    ['permission_id' => $perm->id, 'role_id' => $role->id]
                );
            }
        }

        // Reset permission cache
        try { \Artisan::call('permission:cache-reset'); } catch (\Exception $e) { }

        return response()->json($perm);
    });
    Route::get('/_debug/groups/columns', function () {
        return response()->json(\Illuminate\Support\Facades\DB::select('SHOW COLUMNS FROM groups'));
    });

    Route::get('/_debug/groups/info', function () {
        $db = env('DB_DATABASE');
        $rows = \Illuminate\Support\Facades\DB::select(
            'SELECT COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE, COLUMN_KEY FROM information_schema.columns WHERE table_schema = ? AND table_name = ?',
            [$db, 'groups']
        );
        return response()->json($rows);
    });

    Route::post('/_debug/groups/add-uuid', function () {
        try {
            if (! app()->environment('local')) {
                abort(403);
            }

            if (! \Illuminate\Support\Facades\Schema::hasTable('groups')) {
                return response()->json(['error' => 'groups table missing'], 500);
            }

            if (! \Illuminate\Support\Facades\Schema::hasColumn('groups', 'uuid')) {
                \Illuminate\Support\Facades\Schema::table('groups', function (\Illuminate\Database\Schema\Blueprint $table) {
                    $table->uuid('uuid')->nullable()->unique()->after('group_id');
                });

                // populate
                $rows = \Illuminate\Support\Facades\DB::table('groups')->whereNull('uuid')->get(['group_id']);
                foreach ($rows as $r) {
                    \Illuminate\Support\Facades\DB::table('groups')->where('group_id', $r->group_id)->update(['uuid' => (string) \Illuminate\Support\Str::uuid()]);
                }

                return response()->json(['added' => true, 'rows_populated' => count($rows)]);
            }

            return response()->json(['added' => false, 'reason' => 'already_exists']);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    });
}
