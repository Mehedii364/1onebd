<?php
declare(strict_types=1);

require_once __DIR__ . '/../includes/bootstrap.php';

try {
    $service = onebd_railway_service();
    $routes = $service->getRoutes();
    onebd_json_response(['success' => true, 'count' => count($routes), 'routes' => $routes]);
} catch (\Throwable $e) {
    onebd_json_response(['success' => false, 'error' => 'Unable to load railway routes.'], 500);
}
