<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();
onebd_require_csrf();

use OneBD\App\Database;
use OneBD\Railway\Includes\ExternalJsonTrackingProvider;
use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$pdo = Database::getConnection();
$csrf = RailwayValidator::getOrCreateCsrfToken();
$syncOutput = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $provider = new ExternalJsonTrackingProvider();
    $syncOutput = $service->tracking->syncFromProvider($provider, 'trk-src-br-official');
}

$logs = $pdo->query("SELECT * FROM railway_api_logs ORDER BY created_at DESC LIMIT 20")->fetchAll(PDO::FETCH_ASSOC);
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Telemetry Synchronization - ONEBD Admin</title><link rel="stylesheet" href="../assets/css/railway.css"></head>
<body>
<div class="obd-railway-wrap">
  <nav class="obd-railway-nav"><a href="dashboard.php">Dashboard</a><a href="providers.php">Providers</a><a class="active" href="synchronization.php">Synchronization</a></nav>
  <form method="post" class="obd-railway-card" style="margin-bottom:16px;">
    <input type="hidden" name="csrf_token" value="<?= RailwayValidator::escapeHtml($csrf) ?>">
    <button type="submit" style="padding:10px 18px;background:#006a4e;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer;">Run Telemetry Sync Now</button>
    <?php if ($syncOutput): ?>
      <p style="margin-top:10px;"><?= RailwayValidator::escapeHtml($syncOutput['message']) ?></p>
    <?php endif; ?>
  </form>
  <div class="obd-railway-card">
    <h3>API Sync Logs</h3>
    <table class="obd-railway-table">
      <thead><tr><th>Outcome</th><th>HTTP</th><th>Latency</th><th>URL</th><th>Message</th></tr></thead>
      <tbody>
        <?php foreach ($logs as $log): ?>
          <tr>
            <td><?= RailwayValidator::escapeHtml($log['outcome']) ?></td>
            <td><?= RailwayValidator::escapeHtml((string) ($log['http_status'] ?? '—')) ?></td>
            <td><?= (int) $log['latency_ms'] ?> ms</td>
            <td><?= RailwayValidator::escapeHtml($log['request_url']) ?></td>
            <td><?= RailwayValidator::escapeHtml((string) ($log['error_message'] ?? '')) ?></td>
          </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
</body>
</html>
