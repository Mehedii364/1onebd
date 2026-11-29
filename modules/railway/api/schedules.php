<?php
declare(strict_types=1);

require_once __DIR__ . '/../includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

try {
    $service = onebd_railway_service();
    $from = RailwayValidator::cleanString($_GET['from'] ?? '', 64);
    $to = RailwayValidator::cleanString($_GET['to'] ?? '', 64);
    $date = RailwayValidator::cleanString($_GET['date'] ?? date('Y-m-d'), 12);

    if ($from !== '' && $to !== '') {
        if (!RailwayValidator::isValidDate($date)) {
            onebd_json_response(['success' => false, 'error' => 'Invalid journey date.'], 400);
        }
        $plan = $service->schedules->planJourney($from, $to, $date);
        onebd_json_response(['success' => true] + $plan);
    }

    $trains = $service->trains->findAll();
    onebd_json_response(['success' => true, 'count' => count($trains), 'schedules' => $trains]);
} catch (\Throwable $e) {
    onebd_json_response(['success' => false, 'error' => 'Unable to load railway schedules.'], 500);
}
