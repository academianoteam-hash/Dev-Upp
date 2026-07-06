<?php
require __DIR__.'/../vendor/autoload.php';
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$user = \App\Models\User::first();
if ($user) {
    $user->syncRoles(['super-admin']);
    echo "Successfully made user: " . $user->name . " (ID: " . $user->id . ") a super-admin.\n";
} else {
    echo "No users found.\n";
}
