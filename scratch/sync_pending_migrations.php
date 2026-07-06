<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$files = glob(database_path('migrations') . '/*.php');
$files = array_filter($files, static fn ($file) => is_file($file));
sort($files);

$existing = collect(DB::table('migrations')->pluck('migration')->all());
$batch = (int) DB::table('migrations')->max('batch') + 1;

foreach ($files as $file) {
    $name = pathinfo($file, PATHINFO_FILENAME);

    if ($existing->contains($name)) {
        continue;
    }

    DB::table('migrations')->insert([
        'migration' => $name,
        'batch' => $batch,
    ]);

    $existing->push($name);
}

echo "Synced " . count($files) . " migration files to the migrations table.\n";
