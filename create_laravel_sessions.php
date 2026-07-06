<?php
try {
    $pdo = new PDO('mysql:host=127.0.0.1;port=3306;dbname=laravel', 'root', '0000');
    $stmt = $pdo->query("SHOW TABLES LIKE 'laravel_sessions'");
    $exists = (bool) $stmt->fetch(PDO::FETCH_NUM);
    if ($exists) {
        echo "laravel_sessions already exists\n";
        exit(0);
    }
    $pdo->exec(<<<'SQL'
CREATE TABLE `laravel_sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text,
  `payload` longtext NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `laravel_sessions_user_id_index` (`user_id`),
  KEY `laravel_sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
SQL
    );
    echo "laravel_sessions created successfully.\n";
} catch (Exception $e) {
    echo "ERROR: " . $e->getMessage() . PHP_EOL;
    exit(1);
}
