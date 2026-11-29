<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$notices = $service->getNotices();
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Railway Notices - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a href="stations.php">Stations Directory</a>
      <a href="schedules.php">Schedules</a>
      <a class="active" href="notices.php">Notices</a>
    </nav>

    <div class="obd-railway-grid">
      <?php foreach ($notices as $ntc): ?>
        <div class="obd-railway-card">
          <div style="font-size:11px;font-weight:700;color:#006a4e;"><?= RailwayValidator::escapeHtml(strtoupper($ntc['notice_type'])) ?></div>
          <h3><?= RailwayValidator::escapeHtml($ntc['title_bn']) ?></h3>
          <p style="font-size:13px;color:#475569;"><?= RailwayValidator::escapeHtml($ntc['summary_bn']) ?></p>
          <a href="<?= RailwayValidator::escapeHtml($ntc['source_url']) ?>" target="_blank" rel="noopener noreferrer"><?= RailwayValidator::escapeHtml($ntc['source_name']) ?></a>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</body>
</html>
