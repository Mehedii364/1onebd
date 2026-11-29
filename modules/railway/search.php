<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$q = RailwayValidator::cleanString($_GET['q'] ?? '', 80);
$category = RailwayValidator::cleanString($_GET['category'] ?? 'all', 24);
$zone = RailwayValidator::cleanString($_GET['zone'] ?? 'all', 12);
$trains = $service->trains->findAll(['q' => $q, 'category' => $category, 'zone' => $zone]);
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Train Search - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a class="active" href="search.php">Train Search</a>
      <a href="live-tracking.php">Live Tracking &amp; Map</a>
      <a href="journey-planner.php">Journey Planner</a>
      <a href="stations.php">Stations Directory</a>
      <a href="schedules.php">Schedules</a>
      <a href="notices.php">Notices</a>
    </nav>

    <form method="get" class="obd-railway-card" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px;">
      <input type="text" name="q" value="<?= RailwayValidator::escapeHtml($q) ?>" placeholder="Train number, name, station..." style="flex:1;min-width:200px;padding:10px;border:1px solid #cbd5e1;border-radius:10px;">
      <select name="category" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;">
        <option value="all">All Categories</option>
        <option value="intercity" <?= $category === 'intercity' ? 'selected' : '' ?>>Intercity</option>
        <option value="mail" <?= $category === 'mail' ? 'selected' : '' ?>>Mail</option>
        <option value="commuter" <?= $category === 'commuter' ? 'selected' : '' ?>>Commuter</option>
        <option value="local" <?= $category === 'local' ? 'selected' : '' ?>>Local</option>
      </select>
      <button type="submit" style="padding:10px 18px;border:0;border-radius:10px;background:#006a4e;color:#fff;font-weight:700;cursor:pointer;">Search</button>
    </form>

    <div class="obd-railway-card">
      <table class="obd-railway-table">
        <thead>
          <tr><th>Train #</th><th>Name</th><th>Category</th><th>Origin → Destination</th><th>Off-Day</th><th>Details</th></tr>
        </thead>
        <tbody>
          <?php foreach ($trains as $tr): ?>
            <tr>
              <td><strong><?= RailwayValidator::escapeHtml($tr['train_number']) ?></strong></td>
              <td><?= RailwayValidator::escapeHtml($tr['name_bn']) ?> · <?= RailwayValidator::escapeHtml($tr['name_en']) ?></td>
              <td><?= RailwayValidator::escapeHtml(strtoupper($tr['category'])) ?></td>
              <td><?= RailwayValidator::escapeHtml($tr['origin_name_en']) ?> (<?= RailwayValidator::escapeHtml($tr['departure_time']) ?>) → <?= RailwayValidator::escapeHtml($tr['dest_name_en']) ?> (<?= RailwayValidator::escapeHtml($tr['arrival_time']) ?>)</td>
              <td><?= RailwayValidator::escapeHtml($tr['off_day_en']) ?></td>
              <td><a href="train-details.php?id=<?= urlencode($tr['id']) ?>">Open</a></td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>
