<?php
/**
 * ONEBD — Complete Bangladesh Election Ecosystem REST API
 * PHP 8.2+ & MySQL PDO Compatible | InfinityFree / cPanel Ready
 * Security: Prepared Statements, CSRF Validation, Strict Upload Checks, RBAC, Audit Trail
 * Developer: Md. Mehedi Hasan (Mehedi364)
 */

declare(strict_types=1);

session_start();

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');

function getElectionDb(): ?PDO {
    $host = getenv('DB_HOST') ?: 'localhost';
    $db   = getenv('DB_NAME') ?: 'onebd_db';
    $user = getenv('DB_USER') ?: 'root';
    $pass = getenv('DB_PASS') ?: '';
    $dsn  = "mysql:host={$host};dbname={$db};charset=utf8mb4";

    try {
        return new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (\PDOException $e) {
        return null;
    }
}

function sendJson(array $payload, int $status = 200): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP);
    exit;
}

function ensureCsrfToken(): string {
    if (empty($_SESSION['onebd_csrf_token'])) {
        $_SESSION['onebd_csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['onebd_csrf_token'];
}

function verifyCsrfOrFail(): void {
    $provided = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($_POST['csrf_token'] ?? '');
    $expected = $_SESSION['onebd_csrf_token'] ?? '';
    if (!$expected || !$provided || !hash_equals($expected, $provided)) {
        sendJson(['error' => 'Invalid or missing CSRF token'], 403);
    }
}

function requireAdminRole(): array {
    $role = $_SESSION['onebd_user_role'] ?? 'viewer';
    $username = $_SESSION['onebd_username'] ?? 'guest';
    if (!in_array($role, ['super_admin', 'admin', 'editor'], true)) {
        sendJson(['error' => 'Forbidden: Admin or Editor role required'], 403);
    }
    return ['username' => $username, 'role' => $role];
}

function logElectionAudit(
    PDO $pdo,
    string $actorUsername,
    string $actorRole,
    string $actionType,
    string $targetTable,
    string $targetRecordId,
    ?string $previousStatus,
    ?string $newStatus,
    string $notesBn
): void {
    $stmt = $pdo->prepare(
        "INSERT INTO election_audit_logs
         (actor_username, actor_role, action_type, target_table, target_record_id, previous_status, new_status, notes_bn, ip_address)
         VALUES (:actor, :role, :action, :tbl, :rec_id, :prev_st, :new_st, :notes, :ip)"
    );
    $stmt->execute([
        ':actor'   => $actorUsername,
        ':role'    => $actorRole,
        ':action'  => $actionType,
        ':tbl'     => $targetTable,
        ':rec_id'  => $targetRecordId,
        ':prev_st' => $previousStatus,
        ':new_st'  => $newStatus,
        ':notes'   => $notesBn,
        ':ip'      => $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0',
    ]);
}

$action = $_GET['action'] ?? 'overview';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$limit  = max(1, min(100, (int)($_GET['limit'] ?? 25)));
$page   = max(1, (int)($_GET['page'] ?? 1));
$offset = ($page - 1) * $limit;
$q      = trim((string)($_GET['q'] ?? ''));

if ($action === 'csrf_token') {
    sendJson(['csrf_token' => ensureCsrfToken()]);
}

$pdo = getElectionDb();
if (!$pdo) {
    sendJson([
        'status' => 'degraded_offline_fallback',
        'message' => 'MySQL PDO connection not configured for this environment; Node/JSON backend serves live preview.',
        'sources' => ['https://ecs.gov.bd/', 'https://www.parliament.gov.bd/', 'https://cabinet.gov.bd/', 'https://bangladesh.gov.bd/'],
    ]);
}

if ($method === 'GET') {
    switch ($action) {
        case 'overview':
            $counts = [
                'elections'      => (int)$pdo->query("SELECT COUNT(*) FROM elections")->fetchColumn(),
                'by_elections'   => (int)$pdo->query("SELECT COUNT(*) FROM by_elections")->fetchColumn(),
                'candidates'     => (int)$pdo->query("SELECT COUNT(*) FROM candidates")->fetchColumn(),
                'parties'        => (int)$pdo->query("SELECT COUNT(*) FROM political_parties")->fetchColumn(),
                'constituencies' => (int)$pdo->query("SELECT COUNT(*) FROM constituencies")->fetchColumn(),
                'gazettes'       => (int)$pdo->query("SELECT COUNT(*) FROM election_gazettes")->fetchColumn(),
            ];
            sendJson(['status' => 'success', 'counts' => $counts, 'csrf_token' => ensureCsrfToken()]);

        case 'elections':
            $year = isset($_GET['year']) ? (int)$_GET['year'] : null;
            $type = trim((string)($_GET['type'] ?? ''));
            $sql = "SELECT e.*, et.code AS type_code, et.name_bn AS type_name_bn, et.name_en AS type_name_en
                    FROM elections e
                    JOIN election_types et ON et.id = e.election_type_id
                    WHERE 1=1";
            $params = [];
            if ($year) {
                $sql .= " AND e.election_year = :yr";
                $params[':yr'] = $year;
            }
            if ($type !== '') {
                $sql .= " AND et.code = :tp";
                $params[':tp'] = $type;
            }
            if ($q !== '') {
                $sql .= " AND (e.title_bn LIKE :q OR e.title_en LIKE :q)";
                $params[':q'] = "%{$q}%";
            }
            $sql .= " ORDER BY e.election_year DESC, e.voting_date DESC LIMIT :lim OFFSET :off";
            $stmt = $pdo->prepare($sql);
            foreach ($params as $k => $v) $stmt->bindValue($k, $v);
            $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
            $stmt->bindValue(':off', $offset, PDO::PARAM_INT);
            $stmt->execute();
            sendJson(['status' => 'success', 'page' => $page, 'items' => $stmt->fetchAll()]);

        case 'by_elections':
            $statusFilter = trim((string)($_GET['status'] ?? ''));
            $sql = "SELECT * FROM by_elections WHERE 1=1";
            $params = [];
            if ($statusFilter !== '') {
                $sql .= " AND current_status = :st";
                $params[':st'] = $statusFilter;
            }
            if ($q !== '') {
                $sql .= " AND (election_name_bn LIKE :q OR district_bn LIKE :q OR previous_officeholder_bn LIKE :q)";
                $params[':q'] = "%{$q}%";
            }
            $sql .= " ORDER BY voting_date DESC LIMIT :lim OFFSET :off";
            $stmt = $pdo->prepare($sql);
            foreach ($params as $k => $v) $stmt->bindValue($k, $v);
            $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
            $stmt->bindValue(':off', $offset, PDO::PARAM_INT);
            $stmt->execute();
            sendJson(['status' => 'success', 'page' => $page, 'items' => $stmt->fetchAll()]);

        case 'candidates':
            $sql = "SELECT c.*,
                    (SELECT COUNT(*) FROM election_candidates ec WHERE ec.candidate_id = c.id) AS elections_participated
                    FROM candidates c WHERE 1=1";
            $params = [];
            if ($q !== '') {
                $sql .= " AND (c.name_bn LIKE :q OR c.name_en LIKE :q OR c.home_district_bn LIKE :q)";
                $params[':q'] = "%{$q}%";
            }
            $sql .= " ORDER BY c.name_bn ASC LIMIT :lim OFFSET :off";
            $stmt = $pdo->prepare($sql);
            foreach ($params as $k => $v) $stmt->bindValue($k, $v);
            $stmt->bindValue(':lim', $limit, PDO::PARAM_INT);
            $stmt->bindValue(':off', $offset, PDO::PARAM_INT);
            $stmt->execute();
            sendJson(['status' => 'success', 'page' => $page, 'items' => $stmt->fetchAll()]);

        case 'export_csv':
            $actor = requireAdminRole();
            header('Content-Type: text/csv; charset=UTF-8');
            header('Content-Disposition: attachment; filename="onebd_elections_export_' . date('Ymd') . '.csv"');
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF");
            fputcsv($out, ['ID', 'Year', 'Title BN', 'Title EN', 'Voting Date', 'Turnout %', 'Status', 'Result Level']);
            $rows = $pdo->query("SELECT id, election_year, title_bn, title_en, voting_date, turnout_pct, status, result_verification_level FROM elections ORDER BY election_year DESC");
            while ($r = $rows->fetch()) {
                fputcsv($out, array_values($r));
            }
            fclose($out);
            exit;

        default:
            sendJson(['error' => 'Unsupported GET action'], 400);
    }
}

if ($method === 'POST') {
    verifyCsrfOrFail();
    $actor = requireAdminRole();
    $body = json_decode((string)file_get_contents('php://input'), true) ?: $_POST;

    if ($action === 'upload_gazette') {
        if (empty($_FILES['document']) || $_FILES['document']['error'] !== UPLOAD_ERR_OK) {
            sendJson(['error' => 'Valid gazette PDF/image upload required'], 400);
        }
        $file = $_FILES['document'];
        if ($file['size'] > 5 * 1024 * 1024) {
            sendJson(['error' => 'File exceeds 5MB limit'], 400);
        }
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($file['tmp_name']);
        $allowed = ['application/pdf' => 'pdf', 'image/png' => 'png', 'image/jpeg' => 'jpg'];
        if (!isset($allowed[$mime])) {
            sendJson(['error' => 'Only PDF, PNG, or JPG official documents are permitted'], 415);
        }
        $uploadDir = __DIR__ . '/../uploads/gazettes/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0750, true);
        }
        $safeName = 'gazette_' . bin2hex(random_bytes(8)) . '.' . $allowed[$mime];
        move_uploaded_file($file['tmp_name'], $uploadDir . $safeName);
        sendJson(['status' => 'success', 'file_url' => '/uploads/gazettes/' . $safeName]);
    }

    if ($action === 'verify_record') {
        $table = (string)($body['target_table'] ?? '');
        $recordId = (string)($body['record_id'] ?? '');
        $newStatus = (string)($body['new_status'] ?? 'VERIFIED');
        $allowedTables = ['elections', 'by_elections', 'candidate_affidavits', 'election_gazettes'];
        if (!in_array($table, $allowedTables, true) || $recordId === '') {
            sendJson(['error' => 'Invalid target_table or record_id'], 400);
        }

        $pdo->beginTransaction();
        try {
            $col = $table === 'elections' ? 'result_verification_level' : 'verification_status';
            $stmt = $pdo->prepare("UPDATE {$table} SET {$col} = :st WHERE id = :id");
            $stmt->execute([':st' => $newStatus, ':id' => $recordId]);
            logElectionAudit($pdo, $actor['username'], $actor['role'], 'VERIFY_RECORD', $table, $recordId, null, $newStatus, 'Verified via PHP Admin API');
            $pdo->commit();
            sendJson(['status' => 'success', 'record_id' => $recordId, 'new_status' => $newStatus]);
        } catch (\Throwable $e) {
            $pdo->rollBack();
            sendJson(['error' => 'Verification failed'], 500);
        }
    }

    sendJson(['error' => 'Unsupported POST action'], 400);
}
