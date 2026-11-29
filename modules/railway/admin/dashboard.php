<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();

$service = onebd_railway_service();
$trains = $service->trains->findAll();
$stations = $service->stations->findAll();
$routes = $service->getRoutes();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Railway Admin Dashboard - ONEBD</title>
  <link rel="stylesheet" href="../assets/css/railway.css">
</head>
<body>
  <div class="obd-railway-wrap">
    <div class="obd-railway-header">
      <h1>BD Train Tracker — Admin Dashboard</h1>
      <p>Active Trains: <?= count($trains) ?> · Stations: <?= count($stations) ?> · Corridors: <?= count($routes) ?></p>
    </div>
    <nav class="obd-railway-nav">
      <a class="active" href="dashboard.php">Dashboard</a>
      <a href="trains.php">Trains</a>
      <a href="stations.php">Stations</a>
      <a href="routes.php">Routes</a>
      <a href="schedules.php">Schedules</a>
      <a href="providers.php">Telemetry Providers</a>
      <a href="synchronization.php">Synchronization</a>
    </nav>
  </div>
</body>
</html>
