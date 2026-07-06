<?php
$pdo = new PDO('mysql:host=127.0.0.1;port=3306;dbname=laravel', 'root', '0000');
$stmt = $pdo->query("SHOW CREATE TABLE roles");
$row = $stmt->fetch(PDO::FETCH_ASSOC);
echo "Show Create Table:\n";
echo $row['Create Table'] . "\n";
$stmt = $pdo->query("SELECT COUNT(*) as count FROM roles");
echo "Roles count: " . $stmt->fetch(PDO::FETCH_ASSOC)['count'] . "\n";
