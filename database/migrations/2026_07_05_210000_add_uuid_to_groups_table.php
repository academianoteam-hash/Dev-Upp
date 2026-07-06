<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('groups')) {
            return;
        }

        if (! Schema::hasColumn('groups', 'uuid')) {
            Schema::table('groups', function (Blueprint $table) {
                $table->uuid('uuid')->nullable()->unique()->after('group_id');
            });

            DB::table('groups')->whereNull('uuid')->get(['group_id'])->each(function ($group) {
                DB::table('groups')
                    ->where('group_id', $group->group_id)
                    ->update(['uuid' => (string) Str::uuid()]);
            });
        }
    }

    public function down(): void
    {
        if (! Schema::hasTable('groups') || ! Schema::hasColumn('groups', 'uuid')) {
            return;
        }

        Schema::table('groups', function (Blueprint $table) {
            $table->dropColumn('uuid');
        });
    }
};
