<?php
// ini_memory_limit
ini_set('memory_limit', '512M');
require 'vendor/autoload.php';

$app = require 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

$request = Illuminate\Http\Request::create('/register', 'POST', [
    'full_name'             => 'Test Student7',
    'email'                 => 'newtest789xyz@gmail.com',
    'phone'                 => '0500000007',
    'password'              => 'TestPass1!',
    'password_confirmation' => 'TestPass1!',
    'date_of_birth'         => '2000-01-01',
    'gender'                => 'male',
    'course_id'             => '1',
    'terms'                 => '1',
]);

// Add CSRF bypass
$request->headers->set('X-Requested-With', 'XMLHttpRequest');
$request->headers->set('X-Inertia', 'true');

try {
    $response = $kernel->handle($request);
    $status = $response->getStatusCode();
    echo "STATUS: $status\n";
    $body = $response->getContent();
    // Print first 2000 chars so we don't OOM on dump
    echo substr($body, 0, 2000) . "\n";
} catch (\Throwable $e) {
    echo "EXCEPTION: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString();
}
