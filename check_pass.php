<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

// Reset passwords to '123456' for test users
$testPassword = Illuminate\Support\Facades\Hash::make('123456');

// Reset student (user_id=4) and teacher (user_id=2)
$updated = App\Models\User::whereIn('id', [2, 4, 5])->update(['pass' => $testPassword]);
echo "Updated $updated users with password '123456'\n";

// Test the API login
$client = new \GuzzleHttp\Client(['base_uri' => 'http://127.0.0.1:8000']);
try {
    $response = $client->post('/api/login', [
        'json' => ['email' => 'student1@gmail.com', 'password' => '123456'],
        'headers' => ['Accept' => 'application/json'],
        'http_errors' => false,
    ]);
    echo "API Login (student): HTTP " . $response->getStatusCode() . "\n";
    echo substr($response->getBody()->getContents(), 0, 500) . "\n";
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
