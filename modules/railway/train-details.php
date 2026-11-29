<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$id = RailwayValidator::cleanString($_GET['id'] ?? 'tr-701', 64);
$train = $service->trains->findByIdOrNumber($id);
if (!$train) {
    http_response_code(404);
    die('Train record not found.');
}
$stoppages = $service->trains->getStoppages($train['id']);
$livePos = $service->tracking->getTrainPosition($train);
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= RailwayValidator::escapeHtml($train['name_en']) ?> - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a href="live-tracking.php?train=<?= urlencode($train['id']) ?>">Live Tracking</a>
    </nav>

    <div class="obd-railway-header">
      <h1>#<?= RailwayValidator::escapeHtml($train['train_number']) ?> <?= RailwayValidator::escapeHtml($train['name_bn']) ?> (<?= RailwayValidator::escapeHtml($train['name_en']) ?>)</h1>
      <p>
        Tracking Status:
        <span class="<?= !empty($livePos['tracking_available']) ? 'obd-status-live' : 'obd-status-unavailable' ?>">
          <?= RailwayValidator::escapeHtml($livePos['tracking_state']) ?> (<?= RailwayValidator::escapeHtml($livePos['reliability_label']) ?>)
        </span>
      </p>
      <?php if (empty($livePos['tracking_available'])): ?>
        <p style="font-size:13px;color:#475569;"><?= RailwayValidator::escapeHtml($livePos['unavailable_reason'] ?? 'Live tracking unavailable.') ?></p>
      <?php endif; ?>
    </div>

    <div class="obd-railway-card" style="margin-bottom:18px;">
      <div id="train-detail-map" class="obd-railway-map"></div>
    </div>

    <div class="obd-railway-card">
      <h3>Stoppages &amp; Timetable</h3>
      <table class="obd-railway-table">
        <thead><tr><th>#</th><th>Station</th><th>Arrival</th><th>Departure</th><th>Halt (min)</th></tr></thead>
        <tbody>
          <?php foreach ($stoppages as $stop): ?>
            <tr>
              <td><?= (int) $stop['stop_order'] ?></td>
              <td><?= RailwayValidator::escapeHtml($stop['station_name_bn']) ?> (<?= RailwayValidator::escapeHtml($stop['station_code']) ?>)</td>
              <td><?= RailwayValidator::escapeHtml($stop['arrival_time'] ?? '—') ?></td>
              <td><?= RailwayValidator::escapeHtml($stop['departure_time'] ?? '—') ?></td>
              <td><?= (int) $stop['halt_minutes'] ?></td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="assets/js/railway.js"></script>
  <script>
    window.OneBDRailway.initRailwayMap('train-detail-map', [], <?= json_encode($stoppages, JSON_UNESCAPED_UNICODE) ?>, <?= json_encode($livePos, JSON_UNESCAPED_UNICODE) ?>);
  </script>
</body>
</html>
