<?php
/**
 * ONEBD: Extended Daily Citizen Platform REST API
 * PHP 8.x + MySQL PDO on InfinityFree / cPanel
 * Covers 25 New Features & Open Public Data API
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, X-ONEBD-API-KEY');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../app/Database.php';

try {
    $pdo = Database::getConnection();
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database connection failed: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$action = $_GET['action'] ?? $_POST['action'] ?? 'info';

switch ($action) {
    case 'verify_document':
        try {
            $ref = $_GET['reference_number'] ?? $_POST['reference_number'] ?? '';
            if (empty($ref)) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Reference number is required']);
                exit;
            }

            $stmt = $pdo->prepare("SELECT * FROM onebd_verified_documents WHERE reference_number = :ref LIMIT 1");
            $stmt->execute([':ref' => trim($ref)]);
            $doc = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($doc) {
                echo json_encode([
                    'status' => 'success',
                    'verified' => true,
                    'record' => $doc
                ], JSON_UNESCAPED_UNICODE);
            } else {
                echo json_encode([
                    'status' => 'not_found',
                    'verified' => false,
                    'message' => 'No verified document found matching this reference number'
                ], JSON_UNESCAPED_UNICODE);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_blood_donors':
        try {
            $bg = $_GET['blood_group'] ?? null;
            $dist = $_GET['district_id'] ?? null;
            $sql = "SELECT id, full_name, blood_group, district_name_bn, upazila_name_bn, contact_number, is_available FROM onebd_blood_donors WHERE is_available = 1";
            $params = [];

            if ($bg && $bg !== 'all') {
                $sql .= " AND blood_group = :bg";
                $params[':bg'] = $bg;
            }
            if ($dist && $dist !== 'all') {
                $sql .= " AND district_id = :dist";
                $params[':dist'] = $dist;
            }
            $sql .= " ORDER BY registered_at DESC LIMIT 50";

            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $records = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                'status' => 'success',
                'count' => count($records),
                'data' => $records
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'search_institutions':
        try {
            $q = $_GET['q'] ?? '';
            $sql = "SELECT * FROM onebd_institutions_eiin WHERE 1=1";
            $params = [];

            if (!empty($q)) {
                $sql .= " AND (eiin_number LIKE :q OR name_bn LIKE :q OR name_en LIKE :q)";
                $params[':q'] = '%' . $q . '%';
            }
            $sql .= " ORDER BY name_bn ASC LIMIT 25";

            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $institutions = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                'status' => 'success',
                'count' => count($institutions),
                'data' => $institutions
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'register_blood_donor':
        try {
            $raw = file_get_contents('php://input');
            $data = json_decode($raw, true) ?? $_POST;

            if (empty($data['full_name']) || empty($data['blood_group']) || empty($data['contact_number'])) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Full name, blood group and phone required']);
                exit;
            }

            $id = 'bld-' . time() . '-' . rand(100, 999);
            $stmt = $pdo->prepare("INSERT INTO onebd_blood_donors 
                (id, full_name, blood_group, division_id, district_id, district_name_bn, upazila_name_bn, contact_number, is_available)
                VALUES
                (:id, :name, :bg, :div, :dist, :dist_bn, :upz_bn, :phone, 1)");

            $stmt->execute([
                ':id' => $id,
                ':name' => htmlspecialchars($data['full_name']),
                ':bg' => $data['blood_group'],
                ':div' => $data['division_id'] ?? 'rangpur',
                ':dist' => $data['district_id'] ?? 'gaibandha',
                ':dist_bn' => $data['district_name_bn'] ?? 'গাইবান্ধা',
                ':upz_bn' => $data['upazila_name_bn'] ?? 'গাইবান্ধা সদর',
                ':phone' => htmlspecialchars($data['contact_number']),
            ]);

            echo json_encode([
                'status' => 'success',
                'donor_id' => $id,
                'message' => 'Blood donor registered successfully'
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'generate_api_key':
        try {
            $raw = file_get_contents('php://input');
            $data = json_decode($raw, true) ?? $_POST;

            $devName = htmlspecialchars($data['name'] ?? 'Open Developer');
            $devEmail = filter_var($data['email'] ?? 'developer@onebd.gov.bd', FILTER_SANITIZE_EMAIL);
            $apiKey = 'onebd_' . bin2hex(random_bytes(16));

            $stmt = $pdo->prepare("INSERT INTO onebd_api_keys_registry (id, api_key, developer_name, developer_email) VALUES (:id, :key, :name, :email)");
            $stmt->execute([
                ':id' => 'key-' . time(),
                ':key' => $apiKey,
                ':name' => $devName,
                ':email' => $devEmail,
            ]);

            echo json_encode([
                'status' => 'success',
                'api_key' => $apiKey,
                'rate_limit' => '60 requests/minute',
                'message' => 'API Key generated successfully'
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_land_guides':
        try {
            $cat = $_GET['category'] ?? 'all';
            if ($cat !== 'all') {
                $stmt = $pdo->prepare("SELECT * FROM onebd_land_property_guides WHERE category = :cat");
                $stmt->execute([':cat' => $cat]);
            } else {
                $stmt = $pdo->query("SELECT * FROM onebd_land_property_guides");
            }
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['status' => 'success', 'count' => count($items), 'data' => $items], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_outages':
        try {
            $stmt = $pdo->query("SELECT * FROM onebd_service_outages ORDER BY start_time DESC LIMIT 50");
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['status' => 'success', 'count' => count($items), 'data' => $items], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_rfqs':
        try {
            $stmt = $pdo->query("SELECT * FROM onebd_quotation_rfqs ORDER BY created_at DESC LIMIT 50");
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['status' => 'success', 'count' => count($items), 'data' => $items], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_pension_schemes':
        try {
            $stmt = $pdo->query("SELECT * FROM onebd_pension_desk");
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['status' => 'success', 'count' => count($items), 'data' => $items], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    default:
        echo json_encode([
            'platform' => 'ONEBD Daily Citizen Extended REST API',
            'version' => '3.0.0',
            'developer' => 'Mehedi364',
            'modules_count' => 55,
            'actions_available' => [
                'verify_document',
                'get_blood_donors',
                'register_blood_donor',
                'search_institutions',
                'generate_api_key',
                'get_land_guides',
                'get_outages',
                'get_rfqs',
                'get_pension_schemes'
            ],
            'hosting_compatibility' => 'PHP 8+ MySQL PDO on InfinityFree / cPanel'
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
        break;
}
