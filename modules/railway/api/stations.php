<?php
declare(strict_types=1);

require_once __DIR__ . '/../includes/bootstrap.php';

use OneBD\Railway\Includes\RailwayValidator;

try {
    $service = onebd_railway_service();
    $id = RailwayValidator::cleanString($_GET['id'] ?? '', 64);

    if ($id !== '') {
        $station = $service->stations->findByIdOrCode($id);
        if (!$station) {
            onebd_json_response(['success' => false, 'error' => 'Station not found'], 404);
        }
        onebd_json_response(['success' => true, 'station' => $station]);
    }

    $stations = $service->stations->findAll([
        'q' => RailwayValidator::cleanString($_GET['q'] ?? '', 80),
        'division' => RailwayValidator::cleanString($_GET['division'] ?? 'all', 48),
        'zone' => RailwayValidator::cleanString($_GET['zone'] ?? 'all', 12),
        'junction' => ($_GET['junction'] ?? '') === 'true',
        'lat' => $_GET['lat'] ?? null,
        'lng' => $_GET['lng'] ?? null,
    ]);

    onebd_json_response([
        'success' => true,
        'count' => count($stations),
        'stations' => $stations,
    ]);
} catch (\Throwable $e) {
    onebd_json_response(['success' => false, 'error' => 'Unable to load railway stations.'], 500);
}
