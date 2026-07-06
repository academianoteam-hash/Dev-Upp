<?php
try {
    $pdo = new PDO('mysql:host=127.0.0.1;port=3306;dbname=laravel', 'root', '0000');
    $stmt = $pdo->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_NUM);
    echo "tables:" . PHP_EOL;
    foreach ($tables as $table) {
        echo " - " . $table[0] . PHP_EOL;
    }
    echo "done\n";

    $stmt2 = $pdo->query("SHOW TABLES LIKE 'users'");
    $usersExists = (bool) $stmt2->fetch(PDO::FETCH_NUM);
    echo 'users:' . ($usersExists ? 'exists' : 'missing') . PHP_EOL;

    $stmt3 = $pdo->query("SHOW TABLES LIKE 'laravel_sessions'");
    $sessionsExists = (bool) $stmt3->fetch(PDO::FETCH_NUM);
    echo 'laravel_sessions:' . ($sessionsExists ? 'exists' : 'missing') . PHP_EOL;
} catch (Exception $e) {
    echo "ERROR: " . $e->getMessage() . PHP_EOL;
    exit(1);
}
