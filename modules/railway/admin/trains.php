<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth_guard.php';
onebd_require_railway_admin();
onebd_require_csrf();

use OneBD\Railway\Includes\RailwayValidator;

$service = onebd_railway_service();
$csrf = RailwayValidator::getOrCreateCsrfToken();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $num = RailwayValidator::cleanString($_POST['train_number'] ?? '', 16);
    $nameBn = RailwayValidator::cleanString($_POST['name_bn'] ?? '', 120);
    $nameEn = RailwayValidator::cleanString($_POST['name_en'] ?? '', 120);
    $dep = RailwayValidator::cleanString($_POST['departure_time'] ?? '', 5);
    $arr = RailwayValidator::cleanString($_POST['arrival_time'] ?? '', 5);
    if ($num !== '' && $nameBn !== '' && $nameEn !== '' && RailwayValidator::isValidTime($dep) && RailwayValidator::isValidTime($arr)) {
        $service->trains->create([
            ':id' => 'tr-' . strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $num)),
            ':train_number' => $num,
            ':pair_number' => null,
            ':name_bn' => $nameBn,
            ':name_en' => $nameEn,
            ':category' => RailwayValidator::cleanString($_POST['category'] ?? 'intercity', 20),
            ':zone' => ($_POST['zone'] ?? 'East') === 'West' ? 'West' : 'East',
            ':route_id' => RailwayValidator::cleanString($_POST['route_id'] ?? 'rt-dhaka-ctg', 64),
            ':origin_station_id' => RailwayValidator::cleanString($_POST['origin_station_id'] ?? 'st-da', 64),
            ':destination_station_id' => RailwayValidator::cleanString($_POST['destination_station_id'] ?? 'st-ctg', 64),
            ':departure_time' => $dep,
            ':arrival_time' => $arr,
            ':duration_text_bn' => 'নির্ধারিত সময়সূচি',
            ':duration_text_en' => 'Scheduled',
            ':operating_days_json' => '[0,1,2,3,4,5,6]',
            ':off_day_bn' => RailwayValidator::cleanString($_POST['off_day_bn'] ?? 'কোনো ছুটি নেই', 64),
            ':off_day_en' => RailwayValidator::cleanString($_POST['off_day_en'] ?? 'Daily', 64),
            ':sms_tracking_code' => 'TR ' . $num,
            ':official_booking_url' => 'https://eticket.railway.gov.bd/',
            ':source_name' => 'Bangladesh Railway Official Portal',
            ':source_url' => 'https://railway.gov.bd/',
        ]);
    }
}
$trains = $service->trains->findAll();
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Manage Trains - ONEBD Admin</title><link rel="stylesheet" href="../assets/css/railway.css"></head>
<body>
<div class="obd-railway-wrap">
  <nav class="obd-railway-nav"><a href="dashboard.php">Dashboard</a><a class="active" href="trains.php">Trains (<?= count($trains) ?>)</a></nav>
  <form method="post" class="obd-railway-card" style="display:grid;gap:10px;max-width:560px;">
    <input type="hidden" name="csrf_token" value="<?= RailwayValidator::escapeHtml($csrf) ?>">
    <input type="text" name="train_number" placeholder="Train Number" required>
    <input type="text" name="name_bn" placeholder="Bangla Name" required>
    <input type="text" name="name_en" placeholder="English Name" required>
    <input type="text" name="departure_time" placeholder="Departure HH:mm" required>
    <input type="text" name="arrival_time" placeholder="Arrival HH:mm" required>
    <button type="submit" style="padding:10px;background:#006a4e;color:#fff;border:0;border-radius:8px;font-weight:700;">Add Train</button>
  </form>
</div>
</body>
</html>
