<?php
/**
 * ONEBD BD Train Tracker - Shared PHP Bootstrap
 * Connects to ONEBD PDO Database & RailwayService
 */

declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE && !headers_sent()) {
    session_start();
}

$config = require __DIR__ . '/../../../config/railway.php';
require_once __DIR__ . '/../../../backend-php-infinityfree/app/Database.php';
require_once __DIR__ . '/RailwayService.php';

use OneBD\App\Database;
use OneBD\Railway\Includes\RailwayService;

function onebd_railway_service(): RailwayService
{
    static $service = null;
    if ($service === null) {
        $pdo = Database::getConnection();
        $service = new RailwayService($pdo);
    }
    return $service;
}

function onebd_json_response(array $payload, int $statusCode = 200): void
{
    if (!headers_sent()) {
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=UTF-8');
        header('X-Content-Type-Options: nosniff');
    }
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
