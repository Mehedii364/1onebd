<?php
declare(strict_types=1);

/**
 * Shared RBAC Auth Gate for Railway PHP Admin Pages
 */

require_once __DIR__ . '/../includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

function onebd_require_railway_admin(): void
{
    $role = $_SESSION['onebd_user']['role'] ?? ($_SESSION['role'] ?? null);
    if (!in_array($role, ['super_admin', 'admin', 'editor'], true)) {
        http_response_code(403);
        die('Forbidden: ONEBD Admin/Editor session required.');
    }
}

function onebd_require_csrf(): void
{
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $submitted = $_POST['csrf_token'] ?? null;
        if (!RailwayValidator::verifyCsrfToken(is_string($submitted) ? $submitted : null)) {
            http_response_code(403);
            die('Invalid CSRF token.');
        }
    }
}
