<?php
require __DIR__ . '/vendor/autoload.php';
$pdo = new PDO('mysql:host=127.0.0.1;port=3306;dbname=laravel', 'root', '0000', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$stmt = $pdo->query('SELECT id, username, email, pass, role_id, is_active FROM users LIMIT 1');
$row = $stmt->fetch(PDO::FETCH_ASSOC);
if (! $row) {
    echo "NO_USER\n";
    exit(0);
}
echo json_encode($row, JSON_PRETTY_PRINT) . "\n";
echo "check 123456: " . (password_verify('123456', $row['pass']) ? 'TRUE' : 'FALSE') . "\n";
