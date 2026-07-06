<?php
try {
    $pdo = new PDO('mysql:host=127.0.0.1;port=3306;dbname=laravel', 'root', '0000');
    echo 'connected to ' . $pdo->query('select database()')->fetchColumn() . PHP_EOL;
    echo 'tables:' . PHP_EOL;
    $stmt = $pdo->query('SHOW TABLES');
    while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
        echo ' - ' . $row[0] . PHP_EOL;
    }
    $stmt = $pdo->query("SHOW TABLES LIKE 'users'");
    echo 'users: ' . ($stmt->fetch(PDO::FETCH_NUM) ? 'yes' : 'no') . PHP_EOL;
    $stmt = $pdo->query("SHOW TABLES LIKE 'laravel_sessions'");
    echo 'laravel_sessions: ' . ($stmt->fetch(PDO::FETCH_NUM) ? 'yes' : 'no') . PHP_EOL;
} catch (Exception $e) {
    echo 'ERROR: ' . $e->getMessage() . PHP_EOL;
}
