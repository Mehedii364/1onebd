<?php
/**
 * ONEBD: Bangladesh Administrative Location REST API
 * Product: ONEBD (One Bangladesh. One Place.)
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 * Environment: PHP 8.0+ / MySQL 5.7+ (cPanel / InfinityFree)
 * License: Apache-2.0
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Database Configuration
$dbHost = getenv('DB_HOST') ?: 'localhost';
$dbName = getenv('DB_NAME') ?: 'onebd_db';
$dbUser = getenv('DB_USER') ?: 'root';
$dbPass = getenv('DB_PASS') ?: '';

try {
    $pdo = new PDO("mysql:host={$dbHost};dbname={$dbName};charset=utf8mb4", $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (PDOException $e) {
    // Graceful fallback response if local MySQL is not started
    http_response_code(503);
    echo json_encode([
        'status' => 'error',
        'message_bn' => 'ডাটাবেজ সংযোগ স্থাপন সম্ভব হয়নি। কনফিগারেশন চেক করুন।',
        'message_en' => 'Database connection failed. Please check environment variables.',
        'error_detail' => $e->getMessage(),
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$action = $_GET['action'] ?? 'list';

switch ($action) {
    case 'list':
        $query = trim($_GET['q'] ?? '');
        $type = trim($_GET['type'] ?? '');
        $parentId = trim($_GET['parent_id'] ?? '');

        $sql = "SELECT id, parent_id, name_bn, name_en, admin_type, bbs_geocode, 
                       postal_code, headquarters_bn, headquarters_en, lat, lng, 
                       area_sq_km, population_2022, official_website, 
                       verification_status, is_active, updated_at
                FROM administrative_locations 
                WHERE is_active = 1";
        $params = [];

        if (!empty($type) && $type !== 'all') {
            $sql .= " AND admin_type = :admin_type";
            $params[':admin_type'] = $type;
        }

        if (!empty($parentId)) {
            $sql .= " AND parent_id = :parent_id";
            $params[':parent_id'] = $parentId;
        }

        if (!empty($query)) {
            $sql .= " AND (name_bn LIKE :q1 OR name_en LIKE :q2 OR bbs_geocode LIKE :q3)";
            $params[':q1'] = "%{$query}%";
            $params[':q2'] = "%{$query}%";
            $params[':q3'] = "%{$query}%";
        }

        $sql .= " ORDER BY admin_type ASC, name_bn ASC LIMIT 200";

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $results = $stmt->fetchAll();

        echo json_encode([
            'status' => 'success',
            'count' => count($results),
            'data' => $results,
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        break;

    case 'breadcrumbs':
        $id = trim($_GET['id'] ?? '');
        if (empty($id)) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Missing location ID']);
            exit;
        }

        $trail = [];
        $currentId = $id;

        while (!empty($currentId)) {
            $stmt = $pdo->prepare("SELECT id, parent_id, name_bn, name_en, admin_type FROM administrative_locations WHERE id = :id LIMIT 1");
            $stmt->execute([':id' => $currentId]);
            $row = $stmt->fetch();
            if (!$row) break;

            array_unshift($trail, [
                'id' => $row['id'],
                'name_bn' => $row['name_bn'],
                'name_en' => $row['name_en'],
                'admin_type' => $row['admin_type']
            ]);
            $currentId = $row['parent_id'];
        }

        echo json_encode([
            'status' => 'success',
            'data' => $trail,
        ], JSON_UNESCAPED_UNICODE);
        break;

    default:
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Invalid action parameter']);
        break;
}
