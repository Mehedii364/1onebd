<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$trains = $service->trains->findAll();
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Train Schedules - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a href="stations.php">Stations Directory</a>
      <a class="active" href="schedules.php">Schedules</a>
      <a href="notices.php">Notices</a>
    </nav>

    <div class="obd-railway-card">
      <h2>Bangladesh Railway Timetables (Schedule-Based)</h2>
      <table class="obd-railway-table">
        <thead><tr><th>Train #</th><th>Train Name</th><th>Route</th><th>Departure</th><th>Arrival</th><th>Weekly Off-Day</th></tr></thead>
        <tbody>
          <?php foreach ($trains as $tr): ?>
            <tr>
              <td><strong><?= RailwayValidator::escapeHtml($tr['train_number']) ?></strong></td>
              <td><a href="train-details.php?id=<?= urlencode($tr['id']) ?>"><?= RailwayValidator::escapeHtml($tr['name_bn']) ?> (<?= RailwayValidator::escapeHtml($tr['name_en']) ?>)</a></td>
              <td><?= RailwayValidator::escapeHtml($tr['route_name_en'] ?? '') ?></td>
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
