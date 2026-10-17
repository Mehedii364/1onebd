<?php
/**
 * ONEBD: Travel & Ticket Portal REST API
 * Designed for PHP 8.x + MySQL PDO on InfinityFree / cPanel
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../app/Database.php';
use OneBD\App\Database;

try {
    $pdo = Database::getConnection();
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database connection failed: ' . $e->getMessage()
    ]);
    exit;
}

$action = $_GET['action'] ?? 'list_providers';

// 1. GET CATEGORIES
if ($action === 'categories') {
    try {
        $stmt = $pdo->query("SELECT * FROM ticket_categories WHERE is_active = 1 ORDER BY sort_order ASC");
        $categories = $stmt->fetchAll();
        echo json_encode([
            'success' => true,
            'total' => count($categories),
            'data' => $categories
        ], JSON_UNESCAPED_UNICODE);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit;
}

// 2. LIST PROVIDERS (With search & filters)
if ($action === 'list_providers') {
    $category = $_GET['category'] ?? null;
    $classification = $_GET['classification'] ?? null;
    $scope = $_GET['scope'] ?? null;
    $q = $_GET['q'] ?? null;
    $featured = isset($_GET['featured']) ? (int)$_GET['featured'] : null;

    $sql = "SELECT * FROM ticket_providers WHERE is_active = 1";
    $params = [];

    if ($category && $category !== 'all') {
        $sql .= " AND category_id = :category";
        $params[':category'] = $category;
    }

    if ($classification && $classification !== 'all') {
        $sql .= " AND classification = :classification";
        $params[':classification'] = $classification;
    }

    if ($scope && $scope !== 'all') {
        $sql .= " AND (service_scope = :scope OR service_scope = 'both')";
        $params[':scope'] = $scope;
    }

    if ($featured !== null) {
        $sql .= " AND is_featured = :featured";
        $params[':featured'] = $featured;
    }

    if ($q && trim($q) !== '') {
        $sql .= " AND (name_bn LIKE :q OR name_en LIKE :q OR routes_or_coverage_bn LIKE :q OR routes_or_coverage_en LIKE :q)";
        $params[':q'] = '%' . trim($q) . '%';
    }

    $sql .= " ORDER BY is_featured DESC, last_verification_date DESC";

    try {
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $providers = $stmt->fetchAll();

        echo json_encode([
            'success' => true,
            'count' => count($providers),
            'data' => $providers
        ], JSON_UNESCAPED_UNICODE);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit;
}

// 3. GET SINGLE PROVIDER
if ($action === 'get_provider') {
    $id = $_GET['id'] ?? '';
    if (!$id) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Missing provider id']);
        exit;
    }

    try {
        $stmt = $pdo->prepare("SELECT * FROM ticket_providers WHERE id = :id LIMIT 1");
        $stmt->execute([':id' => $id]);
        $provider = $stmt->fetch();

        if ($provider) {
            echo json_encode(['success' => true, 'data' => $provider], JSON_UNESCAPED_UNICODE);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, 'error' => 'Provider not found']);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit;
}

// 4. ADMIN AUDIT LOGS
if ($action === 'audit_logs') {
    try {
        $stmt = $pdo->query("SELECT * FROM ticket_provider_audit_logs ORDER BY timestamp DESC LIMIT 100");
        $logs = $stmt->fetchAll();
        echo json_encode([
            'success' => true,
            'count' => count($logs),
            'data' => $logs
        ], JSON_UNESCAPED_UNICODE);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit;
}

http_response_code(400);
echo json_encode(['success' => false, 'error' => 'Invalid action']);
