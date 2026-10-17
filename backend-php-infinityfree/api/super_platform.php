<?php
/**
 * ONEBD: Super Platform REST API (PHP 8.x + MySQL PDO)
 * InfinityFree / cPanel Shared Hosting Compatible
 * Covers 15 Production Modules
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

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
    case 'get_prices':
        try {
            $cat = $_GET['category'] ?? null;
            $sql = "SELECT * FROM onebd_commodity_prices";
            $params = [];
            if ($cat && $cat !== 'all') {
                $sql .= " WHERE category = :cat";
                $params[':cat'] = $cat;
            }
            $sql .= " ORDER BY as_of_date DESC, item_bn ASC";
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $records = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode([
                'status' => 'success',
                'count' => count($records),
                'source' => 'TCB & DAM Verified',
                'data' => $records
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_legal_aid':
        try {
            $dist = $_GET['district_id'] ?? null;
            $sql = "SELECT * FROM onebd_legal_aid_centers";
            $params = [];
            if ($dist && $dist !== 'all') {
                $sql .= " WHERE district_id = :dist";
                $params[':dist'] = $dist;
            }
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $records = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode([
                'status' => 'success',
                'count' => count($records),
                'helpline' => '16430',
                'data' => $records
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'get_civic_reports':
        try {
            $status = $_GET['status'] ?? null;
            $sql = "SELECT * FROM onebd_civic_reports";
            $params = [];
            if ($status && $status !== 'all') {
                $sql .= " WHERE status = :status";
                $params[':status'] = $status;
            }
            $sql .= " ORDER BY reported_at DESC LIMIT 50";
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

    case 'submit_civic_report':
        try {
            $raw = file_get_contents('php://input');
            $data = json_decode($raw, true) ?? $_POST;

            if (empty($data['title_bn']) || empty($data['specific_location_bn']) || empty($data['description_bn'])) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Required fields missing']);
                exit;
            }

            $id = 'civ-' . time() . '-' . rand(100, 999);
            $token = 'BD-CR-2026-' . rand(1000, 9999);

            $stmt = $pdo->prepare("INSERT INTO onebd_civic_reports 
                (id, tracking_token, title_bn, title_en, category, category_bn, category_en, division_id, district_id, district_name_bn, upazila_name_bn, ward_or_union_bn, specific_location_bn, description_bn, severity, responsible_authority_bn, responsible_authority_en, status, status_update_bn, upvotes)
                VALUES
                (:id, :token, :title_bn, :title_en, :category, :category_bn, :category_en, :division_id, :district_id, :district_name_bn, :upazila_name_bn, :ward_or_union_bn, :specific_location_bn, :description_bn, :severity, :resp_bn, :resp_en, 'submitted', 'নাগরিক অভিযোগ গ্রহণ করা হয়েছে।', 1)");

            $stmt->execute([
                ':id' => $id,
                ':token' => $token,
                ':title_bn' => htmlspecialchars($data['title_bn']),
                ':title_en' => htmlspecialchars($data['title_en'] ?? $data['title_bn']),
                ':category' => $data['category'] ?? 'damaged_road',
                ':category_bn' => $data['category_bn'] ?? 'সড়ক সমস্যা',
                ':category_en' => $data['category_en'] ?? 'Road Issue',
                ':division_id' => $data['division_id'] ?? 'rangpur',
                ':district_id' => $data['district_id'] ?? 'gaibandha',
                ':district_name_bn' => $data['district_name_bn'] ?? 'গাইবান্ধা',
                ':upazila_name_bn' => $data['upazila_name_bn'] ?? 'গাইবান্ধা সদর',
                ':ward_or_union_bn' => $data['ward_or_union_bn'] ?? 'পৌরসভা',
                ':specific_location_bn' => htmlspecialchars($data['specific_location_bn']),
                ':description_bn' => htmlspecialchars($data['description_bn']),
                ':severity' => $data['severity'] ?? 'medium',
                ':resp_bn' => $data['responsible_authority_bn'] ?? 'স্থানীয় পৌরসভা ও সওজ',
                ':resp_en' => $data['responsible_authority_en'] ?? 'Local Municipality',
            ]);

            echo json_encode([
                'status' => 'success',
                'tracking_token' => $token,
                'message' => 'Civic report logged successfully'
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    case 'submit_ticket':
        try {
            $raw = file_get_contents('php://input');
            $data = json_decode($raw, true) ?? $_POST;

            if (empty($data['user_name']) || empty($data['user_email']) || empty($data['message'])) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Name, email, and message are required']);
                exit;
            }

            $id = 'TKT-' . rand(100000, 999999);
            $stmt = $pdo->prepare("INSERT INTO onebd_support_tickets 
                (id, user_name, user_email, user_phone, subject, category, priority, message, status)
                VALUES (:id, :name, :email, :phone, :subject, :category, :priority, :msg, 'open')");

            $stmt->execute([
                ':id' => $id,
                ':name' => htmlspecialchars($data['user_name']),
                ':email' => filter_var($data['user_email'], FILTER_SANITIZE_EMAIL),
                ':phone' => htmlspecialchars($data['user_phone'] ?? ''),
                ':subject' => htmlspecialchars($data['subject'] ?? 'Citizen Inquiry'),
                ':category' => $data['category'] ?? 'general_inquiry',
                ':priority' => $data['priority'] ?? 'medium',
                ':msg' => htmlspecialchars($data['message']),
            ]);

            echo json_encode([
                'status' => 'success',
                'ticket_id' => $id,
                'message' => 'Support ticket created successfully'
            ], JSON_UNESCAPED_UNICODE);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
        break;

    default:
        echo json_encode([
            'platform' => 'ONEBD Super Platform API',
            'version' => '1.0.0',
            'developer' => 'Mehedi364',
            'modules_supported' => 15,
            'available_actions' => [
                'get_prices',
                'get_legal_aid',
                'get_civic_reports',
                'submit_civic_report',
                'submit_ticket'
            ],
            'hosting_compatibility' => 'PHP 8+ MySQL PDO on InfinityFree / cPanel'
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
        break;
}
