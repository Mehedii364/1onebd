<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$routes = $service->getRoutes();
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Manage Routes - ONEBD Admin</title><link rel="stylesheet" href="../assets/css/railway.css"></head>
<body>
<div class="obd-railway-wrap">
  <nav class="obd-railway-nav"><a href="dashboard.php">Dashboard</a><a class="active" href="routes.php">Routes (<?= count($routes) ?>)</a></nav>
  <div class="obd-railway-card">
    <table class="obd-railway-table">
      <thead><tr><th>Code</th><th>Route Name</th><th>Zone</th><th>Distance (km)</th></tr></thead>
      <tbody>
        <?php foreach ($routes as $rt): ?>
          <tr>
            <td><?= RailwayValidator::escapeHtml($rt['code']) ?></td>
            <td><?= RailwayValidator::escapeHtml($rt['name_en']) ?></td>
            <td><?= RailwayValidator::escapeHtml($rt['zone']) ?></td>
            <td><?= RailwayValidator::escapeHtml((string) ($rt['distance_km'] ?? '—')) ?></td>
          </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
</body>
</html>
