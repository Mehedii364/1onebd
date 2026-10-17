<?php
/**
 * ONEBD Platform Database Connection Manager
 * Designed for PHP 8.x + MySQL/MariaDB on InfinityFree / cPanel
 * Developer: Mehedi364
 */

namespace OneBD\App;

use PDO;
use PDOException;

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            // InfinityFree provides database credentials in the vPanel / cPanel dashboard
            // e.g., sqlXXX.epizy.com or sqlXXX.infinityfree.com
            $host = getenv('DB_HOST') ?: 'localhost';
            $dbName = getenv('DB_NAME') ?: 'onebd_db';
            $user = getenv('DB_USER') ?: 'root';
            $pass = getenv('DB_PASS') ?: '';
            $port = getenv('DB_PORT') ?: '3306';

            $dsn = "mysql:host={$host};port={$port};dbname={$dbName};charset=utf8mb4";

            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
            ];

            try {
                self::$instance = new PDO($dsn, $user, $pass, $options);
            } catch (PDOException $e) {
                // Never leak SQL credentials or full stack traces in production
                error_log("Database Connection Error: " . $e->getMessage());
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'error' => 'Database connection could not be established. Please verify credentials in config.',
                    'timestamp' => date('c')
                ]);
                exit;
            }
        }

        return self::$instance;
    }
}
