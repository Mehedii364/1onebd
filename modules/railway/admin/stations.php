<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$stations = $service->stations->findAll();
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Manage Stations - ONEBD Admin</title><link rel="stylesheet" href="../assets/css/railway.css"></head>
<body>
<div class="obd-railway-wrap">
  <nav class="obd-railway-nav"><a href="dashboard.php">Dashboard</a><a class="active" href="stations.php">Stations (<?= count($stations) ?>)</a></nav>
  <div class="obd-railway-card">
    <table class="obd-railway-table">
      <thead><tr><th>Code</th><th>Name</th><th>Division</th><th>GPS</th></tr></thead>
      <tbody>
        <?php foreach ($stations as $st): ?>
          <tr>
            <td><?= RailwayValidator::escapeHtml($st['code']) ?></td>
            <td><?= RailwayValidator::escapeHtml($st['name_en']) ?></td>
            <td><?= RailwayValidator::escapeHtml($st['division_en']) ?></td>
            <td><?= RailwayValidator::escapeHtml((string) $st['latitude']) ?>, <?= RailwayValidator::escapeHtml((string) $st['longitude']) ?></td>
          </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
</body>
</html>
