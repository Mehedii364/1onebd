<?php
declare(strict_types=1);

require_once __DIR__ . '/../includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

try {
    $service = onebd_railway_service();
    $id = RailwayValidator::cleanString($_GET['id'] ?? '', 64);

    if ($id !== '') {
        $train = $service->trains->findByIdOrNumber($id);
        if (!$train) {
            onebd_json_response(['success' => false, 'error' => 'Train not found'], 404);
        }
        $train['stoppages'] = $service->trains->getStoppages($train['id']);
        $train['live_position'] = $service->tracking->getTrainPosition($train);
        onebd_json_response(['success' => true, 'train' => $train]);
    }

    $trains = $service->trains->findAll([
        'q' => RailwayValidator::cleanString($_GET['q'] ?? '', 80),
        'category' => RailwayValidator::cleanString($_GET['category'] ?? 'all', 24),
        'zone' => RailwayValidator::cleanString($_GET['zone'] ?? 'all', 12),
    ]);

    onebd_json_response([
        'success' => true,
        'count' => count($trains),
        'trains' => $trains,
    ]);
} catch (\Throwable $e) {
    onebd_json_response(['success' => false, 'error' => 'Unable to load railway trains.'], 500);
}
