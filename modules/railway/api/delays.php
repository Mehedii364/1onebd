<?php
declare(strict_types=1);

require_once __DIR__ . '/../includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

try {
    $service = onebd_railway_service();
    $trainId = RailwayValidator::cleanString($_GET['train_id'] ?? '', 64);
    $delays = $service->getDelays($trainId !== '' ? $trainId : null);
    onebd_json_response([
        'success' => true,
        'count' => count($delays),
        'delays' => $delays,
    ]);
} catch (\Throwable $e) {
    onebd_json_response(['success' => false, 'error' => 'Unable to load delay reports.'], 500);
}
