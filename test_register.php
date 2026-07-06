<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$request = new \Illuminate\Http\Request();
$request->merge([
    'full_name' => 'Test User',
    'email' => 'test_xyz_' . rand() . '@example.com',
    'phone' => '01012345678',
    'password' => 'Password123!',
    'password_confirmation' => 'Password123!',
    'date_of_birth' => '2000-01-01',
    'gender' => 'male',
    'terms' => 'true',
    'course_id' => 1
]);

try {
    $controller = app(\App\Http\Controllers\UserController::class);
    $response = $controller->registerStudent($request);
    echo "SUCCESS\n";
    print_r($response);
} catch (\Illuminate\Validation\ValidationException $e) {
    echo "VALIDATION FAILED\n";
    print_r($e->errors());
} catch (\Exception $e) {
    echo "EXCEPTION: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString();
}
