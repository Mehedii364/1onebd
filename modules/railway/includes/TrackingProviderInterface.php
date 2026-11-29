<?php
/**
 * ONEBD BD Train Tracker - Live Telemetry Provider Interface & Adapter
 * Never fabricates coordinates. Explicitly logs sync failures and returns DATA_UNAVAILABLE.
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

interface TrackingProviderInterface
{
    public function getAdapterName(): string;

    /**
     * @param array<string, mixed> $source
     * @param array<int, array<string, mixed>> $trains
     * @return array<string, mixed>
     */
    public function sync(array $source, array $trains): array;
}

class ExternalJsonTrackingProvider implements TrackingProviderInterface
{
    public function getAdapterName(): string
    {
        return 'ExternalJsonTrackingProvider';
    }

    public function sync(array $source, array $trains): array
    {
        $started = microtime(true);
        $endpoint = trim((string) ($source['endpoint_url'] ?? ''));
        $isEnabled = !empty($source['is_enabled']);

        if ($endpoint === '' || !$isEnabled) {
            return [
                'success' => false,
                'message' => 'No enabled authorized live tracking API is configured.',
                'positions' => [],
                'log' => [
                    'source_id' => $source['id'] ?? 'unknown',
                    'request_url' => $endpoint !== '' ? $endpoint : 'unconfigured',
                    'http_status' => null,
                    'outcome' => 'unconfigured',
                    'latency_ms' => (int) round((microtime(true) - $started) * 1000),
                    'error_message' => 'Provider unconfigured or disabled.',
                ],
            ];
        }

        $ssrf = RailwayValidator::validateExternalUrlSsrf($endpoint);
        if (!$ssrf['valid']) {
            return [
                'success' => false,
                'message' => $ssrf['reason'],
                'positions' => [],
                'log' => [
                    'source_id' => $source['id'] ?? 'unknown',
                    'request_url' => $endpoint,
                    'http_status' => null,
                    'outcome' => 'ssrf_blocked',
                    'latency_ms' => (int) round((microtime(true) - $started) * 1000),
                    'error_message' => $ssrf['reason'],
                ],
            ];
        }

        if (!function_exists('curl_init')) {
            return [
                'success' => false,
                'message' => 'cURL extension is required for external telemetry sync.',
                'positions' => [],
                'log' => [
                    'source_id' => $source['id'] ?? 'unknown',
                    'request_url' => $endpoint,
                    'http_status' => null,
                    'outcome' => 'error',
                    'latency_ms' => (int) round((microtime(true) - $started) * 1000),
                    'error_message' => 'PHP cURL extension missing.',
                ],
            ];
        }

        $headers = ['Accept: application/json', 'User-Agent: ONEBD-Railway-PHP/1.0'];
        $apiKey = trim((string) ($source['api_key_encrypted'] ?? ''));
        if ($apiKey !== '') {
            $headerName = trim((string) ($source['auth_header_name'] ?? 'Authorization'));
            $headerValue = strtolower($headerName) === 'authorization' && !str_starts_with($apiKey, 'Bearer ')
                ? "Bearer {$apiKey}"
                : $apiKey;
            $headers[] = "{$headerName}: {$headerValue}";
        }

        $ch = curl_init($ssrf['normalized']);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 7,
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2,
            CURLOPT_HTTPHEADER => $headers,
        ]);

        $rawBody = curl_exec($ch);
        $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr = curl_error($ch);
        $curlErrNo = curl_errno($ch);
        curl_close($ch);

        $latencyMs = (int) round((microtime(true) - $started) * 1000);

        if ($rawBody === false || $httpCode >= 400 || $httpCode === 0) {
            return [
                'success' => false,
                'message' => $curlErr !== '' ? $curlErr : "Upstream provider returned HTTP {$httpCode}",
                'positions' => [],
                'log' => [
                    'source_id' => $source['id'] ?? 'unknown',
                    'request_url' => $endpoint,
                    'http_status' => $httpCode > 0 ? $httpCode : null,
                    'outcome' => $curlErrNo === CURLE_OPERATION_TIMEDOUT ? 'timeout' : 'error',
                    'latency_ms' => $latencyMs,
                    'error_message' => $curlErr !== '' ? $curlErr : "HTTP {$httpCode}",
                ],
            ];
        }

        $decoded = json_decode((string) $rawBody, true);
        if (!is_array($decoded)) {
            return [
                'success' => false,
                'message' => 'Malformed JSON payload received from telemetry provider.',
                'positions' => [],
                'log' => [
                    'source_id' => $source['id'] ?? 'unknown',
                    'request_url' => $endpoint,
                    'http_status' => $httpCode,
                    'outcome' => 'error',
                    'latency_ms' => $latencyMs,
                    'error_message' => 'Invalid JSON telemetry response.',
                ],
            ];
        }

        $items = $decoded['trains'] ?? $decoded['data'] ?? $decoded;
        if (!is_array($items)) {
            $items = [];
        }

        $trainIndex = [];
        foreach ($trains as $tr) {
            $trainIndex[$tr['id']] = $tr;
            $trainIndex[(string) $tr['train_number']] = $tr;
        }

        $validStates = ['LIVE', 'DELAYED', 'ON_TIME', 'APPROACHING_STATION', 'AT_STATION', 'DATA_UNAVAILABLE', 'STALE_DATA'];
        $positions = [];
        foreach ($items as $item) {
            if (!is_array($item)) {
                continue;
            }
            $key = (string) ($item['trainId'] ?? $item['trainNumber'] ?? '');
            if ($key === '' || !isset($trainIndex[$key])) {
                continue;
            }
            $matchedTrain = $trainIndex[$key];
            $lat = isset($item['latitude']) && is_numeric($item['latitude']) ? (float) $item['latitude'] : null;
            $lng = isset($item['longitude']) && is_numeric($item['longitude']) ? (float) $item['longitude'] : null;
            $hasValidCoords = RailwayValidator::isWithinBangladeshCoords($lat, $lng);

            $rawState = strtoupper((string) ($item['trackingState'] ?? ($hasValidCoords ? 'LIVE' : 'DATA_UNAVAILABLE')));
            $state = in_array($rawState, $validStates, true) ? $rawState : 'DATA_UNAVAILABLE';

            $positions[] = [
                'train_id' => $matchedTrain['id'],
                'tracking_state' => $state,
                'latitude' => $hasValidCoords ? $lat : null,
                'longitude' => $hasValidCoords ? $lng : null,
                'current_station_id' => $item['currentStationId'] ?? null,
                'next_station_id' => $item['nextStationId'] ?? null,
                'last_reported_location' => RailwayValidator::cleanString($item['lastReportedLocation'] ?? '', 160) ?: null,
                'estimated_arrival' => RailwayValidator::cleanString($item['estimatedArrival'] ?? '', 32) ?: null,
                'estimated_departure' => RailwayValidator::cleanString($item['estimatedDeparture'] ?? '', 32) ?: null,
                'delay_minutes' => isset($item['delayMinutes']) && is_numeric($item['delayMinutes']) ? max(0, (int) $item['delayMinutes']) : null,
                'progress_percentage' => isset($item['progressPercentage']) && is_numeric($item['progressPercentage']) ? max(0, min(100, (int) $item['progressPercentage'])) : null,
                'tracking_available' => ($state !== 'DATA_UNAVAILABLE' && $state !== 'STALE_DATA') ? 1 : 0,
                'reliability_label' => ($source['provider_type'] ?? '') === 'official_api' ? 'Officially Verified' : 'Provider Reported',
                'source_id' => $source['id'],
                'source_name' => $source['name'],
                'source_url' => $ssrf['normalized'],
                'last_updated_at' => $item['lastUpdatedAt'] ?? date('Y-m-d H:i:s'),
            ];
        }

        return [
            'success' => true,
            'message' => sprintf('Synchronized %d train telemetry record(s).', count($positions)),
            'positions' => $positions,
            'log' => [
                'source_id' => $source['id'],
                'request_url' => $endpoint,
                'http_status' => $httpCode,
                'outcome' => 'success',
                'latency_ms' => $latencyMs,
                'error_message' => null,
            ],
        ];
    }
}
