<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$trains = $service->trains->findAll();
$stations = $service->stations->findAll();
$selectedId = RailwayValidator::cleanString($_GET['train'] ?? ($trains[0]['id'] ?? ''), 64);
$selectedTrain = $selectedId !== '' ? $service->trains->findByIdOrNumber($selectedId) : null;
$livePos = $selectedTrain ? $service->tracking->getTrainPosition($selectedTrain) : null;
$stoppages = $selectedTrain ? $service->trains->getStoppages($selectedTrain['id']) : [];
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Live Train Tracking - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a class="active" href="live-tracking.php">Live Tracking &amp; Map</a>
      <a href="journey-planner.php">Journey Planner</a>
    </nav>

    <form method="get" class="obd-railway-card" style="margin-bottom:16px;display:flex;gap:10px;flex-wrap:wrap;">
      <select name="train" style="flex:1;min-width:220px;padding:10px;border:1px solid #cbd5e1;border-radius:10px;">
        <?php foreach ($trains as $tr): ?>
          <option value="<?= RailwayValidator::escapeHtml($tr['id']) ?>" <?= $tr['id'] === $selectedId ? 'selected' : '' ?>>
            #<?= RailwayValidator::escapeHtml($tr['train_number']) ?> · <?= RailwayValidator::escapeHtml($tr['name_en']) ?>
          </option>
        <?php endforeach; ?>
      </select>
      <button type="submit" style="padding:10px 18px;border:0;border-radius:10px;background:#006a4e;color:#fff;font-weight:700;cursor:pointer;">Check Tracking</button>
    </form>

    <?php if ($livePos): ?>
      <div class="obd-railway-card" style="margin-bottom:16px;">
        <h3>Status: <?= RailwayValidator::escapeHtml($livePos['tracking_state']) ?> (<?= RailwayValidator::escapeHtml($livePos['reliability_label']) ?>)</h3>
        <?php if (empty($livePos['tracking_available'])): ?>
          <p><?= RailwayValidator::escapeHtml($livePos['unavailable_reason'] ?? 'Live tracking unavailable.') ?></p>
        <?php endif; ?>
      </div>
    <?php endif; ?>

    <div class="obd-railway-card">
      <div id="live-tracking-map" class="obd-railway-map"></div>
    </div>
  </div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="assets/js/railway.js"></script>
  <script>
    window.OneBDRailway.initRailwayMap(
      'live-tracking-map',
      <?= json_encode($stations, JSON_UNESCAPED_UNICODE) ?>,
      <?= json_encode($stoppages, JSON_UNESCAPED_UNICODE) ?>,
      <?= json_encode($livePos, JSON_UNESCAPED_UNICODE) ?>
    );
  </script>
</body>
</html>
