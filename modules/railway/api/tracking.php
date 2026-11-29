<?php
declare(strict_types=1);

require_once __DIR__ . '/../includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

try {
    $service = onebd_railway_service();
    $trainId = RailwayValidator::cleanString($_GET['train_id'] ?? '', 64);
    if ($trainId === '') {
        onebd_json_response(['success' => false, 'error' => 'train_id parameter is required.'], 400);
    }

    $train = $service->trains->findByIdOrNumber($trainId);
    if (!$train) {
        onebd_json_response(['success' => false, 'error' => 'Train not found.'], 404);
    }

    $position = $service->tracking->getTrainPosition($train);
    onebd_json_response([
        'success' => true,
        'train_id' => $train['id'],
        'train_number' => $train['train_number'],
        'live_position' => $position,
    ]);
} catch (\Throwable $e) {
    onebd_json_response(['success' => false, 'error' => 'Unable to retrieve tracking telemetry.'], 500);
}
