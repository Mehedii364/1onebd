<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$stations = $service->stations->findAll();
$from = RailwayValidator::cleanString($_GET['from'] ?? 'st-da', 64);
$to = RailwayValidator::cleanString($_GET['to'] ?? 'st-ctg', 64);
$date = RailwayValidator::cleanString($_GET['date'] ?? date('Y-m-d'), 12);
$plan = ($from !== '' && $to !== '' && $from !== $to && RailwayValidator::isValidDate($date))
    ? $service->schedules->planJourney($from, $to, $date)
    : null;
?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Journey Planner - BD Train Tracker</title>
  <link rel="stylesheet" href="assets/css/railway.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <nav class="obd-railway-nav">
      <a href="index.php">Overview</a>
      <a href="search.php">Train Search</a>
      <a class="active" href="journey-planner.php">Journey Planner</a>
      <a href="stations.php">Stations Directory</a>
    </nav>

    <form method="get" class="obd-railway-card" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px;">
      <select name="from" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;">
        <?php foreach ($stations as $st): ?>
          <option value="<?= RailwayValidator::escapeHtml($st['id']) ?>" <?= $st['id'] === $from ? 'selected' : '' ?>><?= RailwayValidator::escapeHtml($st['name_en']) ?></option>
        <?php endforeach; ?>
      </select>
      <select name="to" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;">
        <?php foreach ($stations as $st): ?>
          <option value="<?= RailwayValidator::escapeHtml($st['id']) ?>" <?= $st['id'] === $to ? 'selected' : '' ?>><?= RailwayValidator::escapeHtml($st['name_en']) ?></option>
        <?php endforeach; ?>
      </select>
      <input type="date" name="date" value="<?= RailwayValidator::escapeHtml($date) ?>" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;">
      <button type="submit" style="padding:10px 18px;border:0;border-radius:10px;background:#006a4e;color:#fff;font-weight:700;cursor:pointer;">Plan Journey</button>
    </form>

    <?php if ($plan): ?>
      <div class="obd-railway-card">
        <h3>Operating Trains on <?= RailwayValidator::escapeHtml($plan['journey_date']) ?> (<?= count($plan['operating']) ?>)</h3>
        <table class="obd-railway-table">
          <thead><tr><th>Train</th><th>Departure</th><th>Arrival</th><th>Official Portal</th></tr></thead>
          <tbody>
            <?php foreach ($plan['operating'] as $tr): ?>
              <tr>
                <td>#<?= RailwayValidator::escapeHtml($tr['train_number']) ?> <?= RailwayValidator::escapeHtml($tr['name_en']) ?></td>
                <td><?= RailwayValidator::escapeHtml($tr['departure_time']) ?></td>
                <td><?= RailwayValidator::escapeHtml($tr['arrival_time']) ?></td>
                <td><a href="https://eticket.railway.gov.bd/" target="_blank" rel="noopener noreferrer">Check Seats on e-Ticket</a></td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    <?php endif; ?>
  </div>
</body>
</html>
