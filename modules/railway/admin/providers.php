<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();
onebd_require_csrf();

use OneBD\App\Database;
use OneBD\Railway\Includes\RailwayValidator;

$pdo = Database::getConnection();
$csrf = RailwayValidator::getOrCreateCsrfToken();
$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $url = RailwayValidator::cleanString($_POST['endpoint_url'] ?? '', 250);
    $ssrf = RailwayValidator::validateExternalUrlSsrf($url);
    if (!$ssrf['valid']) {
        $message = 'SSRF Guard Rejected URL: ' . $ssrf['reason'];
    } else {
        $stmt = $pdo->prepare(
            "UPDATE railway_tracking_sources
             SET endpoint_url = :url, is_enabled = :enabled, stale_threshold_minutes = :stale
             WHERE id = 'trk-src-br-official'"
        );
        $stmt->execute([
            ':url' => $ssrf['normalized'],
            ':enabled' => !empty($_POST['is_enabled']) ? 1 : 0,
            ':stale' => max(1, min(180, (int) ($_POST['stale_threshold_minutes'] ?? 15))),
        ]);
        $message = 'Telemetry provider configuration updated safely.';
    }
}

$sources = $pdo->query("SELECT id, name, provider_type, endpoint_url, is_enabled, stale_threshold_minutes, health_status FROM railway_tracking_sources")->fetchAll(PDO::FETCH_ASSOC);
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Tracking Providers - ONEBD Admin</title><link rel="stylesheet" href="../assets/css/railway.css"></head>
<body>
<div class="obd-railway-wrap">
  <nav class="obd-railway-nav"><a href="dashboard.php">Dashboard</a><a class="active" href="providers.php">Providers</a><a href="synchronization.php">Synchronization</a></nav>
  <?php if ($message !== ''): ?><p class="obd-railway-card"><?= RailwayValidator::escapeHtml($message) ?></p><?php endif; ?>
  <?php foreach ($sources as $src): ?>
    <form method="post" class="obd-railway-card" style="display:grid;gap:10px;max-width:600px;">
      <input type="hidden" name="csrf_token" value="<?= RailwayValidator::escapeHtml($csrf) ?>">
      <strong><?= RailwayValidator::escapeHtml($src['name']) ?></strong>
      <input type="url" name="endpoint_url" value="<?= RailwayValidator::escapeHtml($src['endpoint_url']) ?>" placeholder="https://api.example.gov.bd/railway/live">
      <input type="number" name="stale_threshold_minutes" value="<?= (int) $src['stale_threshold_minutes'] ?>" min="1" max="180">
      <label><input type="checkbox" name="is_enabled" value="1" <?= !empty($src['is_enabled']) ? 'checked' : '' ?>> Enable external telemetry</label>
      <button type="submit" style="padding:10px;background:#006a4e;color:#fff;border:0;border-radius:8px;font-weight:700;">Save Provider</button>
    </form>
  <?php endforeach; ?>
</div>
</body>
</html>
