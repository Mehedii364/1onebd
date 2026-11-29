<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$trains = $service->trains->findAll();
$stations = $service->stations->findAll();
$routes = $service->getRoutes();
$notices = $service->getNotices();
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BD Train Tracker - ONEBD Bangladesh Railway</title>
  <link rel="stylesheet" href="assets/css/railway.css">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <div class="obd-railway-header">
      <h1>BD Train Tracker — ONEBD Bangladesh Railway</h1>
      <p>Verified Trains: <?= count($trains) ?> · Stations: <?= count($stations) ?> · Corridors: <?= count($routes) ?> · Official SMS: TR &lt;Train No&gt; → 16318</p>
    </div>

    <nav class="obd-railway-nav">
      <a class="active" href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a href="live-tracking.php">Live Tracking &amp; Map</a>
      <a href="journey-planner.php">Journey Planner</a>
      <a href="stations.php">Stations Directory</a>
      <a href="schedules.php">Schedules</a>
      <a href="notices.php">Notices</a>
      <a href="admin/dashboard.php">Admin</a>
    </nav>

    <div class="obd-railway-card" style="margin-bottom:18px;">
      <div id="onebd-php-railway-map" class="obd-railway-map"></div>
    </div>

    <div class="obd-railway-grid">
      <?php foreach (array_slice($trains, 0, 6) as $tr): ?>
        <div class="obd-railway-card">
          <div style="font-size:12px;font-weight:700;color:#006a4e;">#<?= RailwayValidator::escapeHtml($tr['train_number']) ?> · <?= RailwayValidator::escapeHtml(strtoupper($tr['category'])) ?></div>
          <h3 style="margin:4px 0;"><?= RailwayValidator::escapeHtml($tr['name_bn']) ?> (<?= RailwayValidator::escapeHtml($tr['name_en']) ?>)</h3>
          <p style="font-size:13px;color:#475569;">
            <?= RailwayValidator::escapeHtml($tr['origin_name_en']) ?> (<?= RailwayValidator::escapeHtml($tr['departure_time']) ?>)
            → <?= RailwayValidator::escapeHtml($tr['dest_name_en']) ?> (<?= RailwayValidator::escapeHtml($tr['arrival_time']) ?>)
          </p>
          <a href="train-details.php?id=<?= urlencode($tr['id']) ?>" style="font-size:12px;font-weight:700;color:#006a4e;">View Stoppages &amp; Tracking →</a>
        </div>
      <?php endforeach; ?>
    </div>
  </div>

  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="assets/js/railway.js"></script>
  <script>
    window.OneBDRailway.initRailwayMap(
      'onebd-php-railway-map',
      <?= json_encode($stations, JSON_UNESCAPED_UNICODE) ?>,
      [],
      null
    );
  </script>
</body>
</html>
