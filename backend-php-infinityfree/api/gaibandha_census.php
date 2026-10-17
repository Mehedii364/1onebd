<?php
/**
 * ONEBD: Gaibandha District Census API
 * Platform: ONEBD | Developer: Mehedi364
 * Hosting: InfinityFree / cPanel (PHP 8+, MySQL PDO)
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Load database configuration
$configFile = __DIR__ . '/../config/db.php';
$db_host = 'localhost';
$db_name = 'onebd_db';
$db_user = 'root';
$db_pass = '';

if (file_exists($configFile)) {
    include_once $configFile;
}

try {
    $pdo = new PDO("mysql:host={$db_host};dbname={$db_name};charset=utf8mb4", $db_user, $db_pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
    ]);

    $upazila = isset($_GET['upazila']) ? trim($_GET['upazila']) : null;
    $unit = isset($_GET['unit']) ? trim($_GET['unit']) : null;
    $search = isset($_GET['search']) ? trim($_GET['search']) : null;

    $query = "SELECT * FROM gaibandha_census_indicators WHERE 1=1";
    $params = [];

    if ($upazila) {
        $query .= " AND (upazila_name_en = :upazila OR upazila_name_bn = :upazila)";
        $params[':upazila'] = $upazila;
    }

    if ($unit) {
        $query .= " AND administrative_unit = :unit";
        $params[':unit'] = $unit;
    }

    if ($search) {
        $query .= " AND (indicator_name LIKE :search OR verification_notes LIKE :search)";
        $params[':search'] = "%{$search}%";
    }

    $query .= " ORDER BY pdf_page_number ASC, record_id ASC";

    $stmt = $pdo->prepare($query);
    $stmt->execute($params);
    $results = $stmt->fetchAll();

    echo json_encode([
        'status' => 'success',
        'district' => 'Gaibandha',
        'source' => 'BBS Population and Housing Census 2022, District Report: Gaibandha',
        'publication_date' => 'June 2024',
        'total_records' => count($results),
        'data' => $results
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

} catch (PDOException $e) {
    // If DB is offline, return fallback JSON from public folder
    $fallbackJson = __DIR__ . '/../../public/data/gaibandha_census_2022.json';
    if (file_exists($fallbackJson)) {
        $data = json_decode(file_get_contents($fallbackJson), true);
        echo json_encode([
            'status' => 'fallback_json',
            'district' => 'Gaibandha',
            'source' => 'BBS Population and Housing Census 2022, District Report: Gaibandha',
            'total_records' => count($data),
            'data' => $data
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    } else {
        http_response_code(500);
        echo json_encode([
            'status' => 'error',
            'message' => 'Database connection failed: ' . $e->getMessage()
        ], JSON_UNESCAPED_UNICODE);
    }
}
