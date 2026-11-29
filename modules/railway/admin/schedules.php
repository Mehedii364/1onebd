<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$trains = $service->trains->findAll();
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Manage Schedules - ONEBD Admin</title><link rel="stylesheet" href="../assets/css/railway.css"></head>
<body>
<div class="obd-railway-wrap">
  <nav class="obd-railway-nav"><a href="dashboard.php">Dashboard</a><a class="active" href="schedules.php">Schedules</a></nav>
  <div class="obd-railway-card">
    <table class="obd-railway-table">
      <thead><tr><th>Train #</th><th>Name</th><th>Departure</th><th>Arrival</th><th>Off-Day</th></tr></thead>
      <tbody>
        <?php foreach ($trains as $tr): ?>
          <tr>
            <td><?= RailwayValidator::escapeHtml($tr['train_number']) ?></td>
            <td><?= RailwayValidator::escapeHtml($tr['name_en']) ?></td>
            <td><?= RailwayValidator::escapeHtml($tr['departure_time']) ?></td>
            <td><?= RailwayValidator::escapeHtml($tr['arrival_time']) ?></td>
            <td><?= RailwayValidator::escapeHtml($tr['off_day_en']) ?></td>
          </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
</body>
</html>
