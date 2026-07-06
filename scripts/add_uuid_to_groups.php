<?php

require __DIR__ . '/../vendor/autoload.php';
putenv('APP_ENV=local');
$app = require __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

try {
    if (! Schema::hasTable('groups')) {
        echo "groups table does not exist\n";
        exit(1);
    }

    if (! Schema::hasColumn('groups', 'uuid')) {
        echo "Adding uuid column to groups...\n";
        Schema::table('groups', function (Blueprint $table) {
            $table->uuid('uuid')->nullable()->unique()->after('group_id');
        });

        // Populate existing rows
        $rows = DB::table('groups')->whereNull('uuid')->get(['group_id']);
        foreach ($rows as $r) {
            DB::table('groups')->where('group_id', $r->group_id)->update(['uuid' => (string) Str::uuid()]);
        }

        echo "Added and populated uuid for " . count($rows) . " rows\n";
    } else {
        echo "uuid column already exists\n";
    }

} catch (Exception $e) {
    echo 'ERROR: ' . $e->getMessage() . "\n";
    exit(1);
}
