<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$stations = $service->stations->findAll([
    'q' => RailwayValidator::cleanString($_GET['q'] ?? '', 80),
    'division' => RailwayValidator::cleanString($_GET['division'] ?? 'all', 48),
]);
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Station Directory - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a class="active" href="stations.php">Stations Directory</a>
      <a href="schedules.php">Schedules</a>
      <a href="notices.php">Notices</a>
    </nav>

    <div class="obd-railway-card">
      <h2>Verified Railway Stations (<?= count($stations) ?>)</h2>
      <table class="obd-railway-table">
        <thead><tr><th>Code</th><th>Station</th><th>District / Division</th><th>Zone</th><th>GPS</th></tr></thead>
        <tbody>
          <?php foreach ($stations as $st): ?>
            <tr>
              <td><strong><?= RailwayValidator::escapeHtml($st['code']) ?></strong></td>
              <td><?= RailwayValidator::escapeHtml($st['name_bn']) ?> · <?= RailwayValidator::escapeHtml($st['name_en']) ?></td>
              <td><?= RailwayValidator::escapeHtml($st['district_en']) ?>, <?= RailwayValidator::escapeHtml($st['division_en']) ?></td>
              <td><?= RailwayValidator::escapeHtml($st['zone']) ?></td>
              <td><?= RailwayValidator::escapeHtml((string) ($st['latitude'] ?? '—')) ?>, <?= RailwayValidator::escapeHtml((string) ($st['longitude'] ?? '—')) ?></td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>
