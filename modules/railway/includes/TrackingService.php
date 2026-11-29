<?php
/**
 * ONEBD BD Train Tracker - Live Tracking & Staleness Evaluation Service
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

use PDO;

class TrackingService
{
    public function __construct(private PDO $pdo)
    {
    }

    public function getTrainPosition(array $train, int $staleThresholdMinutes = 15): array
    {
        $stmt = $this->pdo->prepare("SELECT * FROM railway_live_positions WHERE train_id = :id LIMIT 1");
        $stmt->execute([':id' => $train['id']]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row || $row['tracking_state'] === 'DATA_UNAVAILABLE') {
            return [
                'train_id' => $train['id'],
                'tracking_state' => 'DATA_UNAVAILABLE',
                'tracking_available' => false,
                'is_stale' => false,
                'latitude' => null,
                'longitude' => null,
                'reliability_label' => 'Live Data Unavailable',
                'source_name' => 'Bangladesh Railway Schedule & SMS 16318 Notice',
                'source_url' => 'https://railway.gov.bd/',
                'unavailable_reason' => sprintf(
                    'No authorized live telemetry API is active. Showing verified schedule; SMS "TR %s" to 16318.',
                    $train['train_number']
                ),
            ];
        }

        $updatedTs = $row['last_updated_at'] ? strtotime((string) $row['last_updated_at']) : false;
        if ($updatedTs === false || (time() - $updatedTs) > ($staleThresholdMinutes * 60)) {
            $row['tracking_state'] = 'STALE_DATA';
            $row['tracking_available'] = false;
            $row['is_stale'] = true;
            return $row;
        }

        $row['tracking_available'] = (bool) $row['tracking_available'];
        $row['is_stale'] = false;
        return $row;
    }

    public function syncFromProvider(TrackingProviderInterface $provider, string $sourceId): array
    {
        $srcStmt = $this->pdo->prepare("SELECT * FROM railway_tracking_sources WHERE id = :id LIMIT 1");
        $srcStmt->execute([':id' => $sourceId]);
        $source = $srcStmt->fetch(PDO::FETCH_ASSOC);
        if (!$source) {
            return ['success' => false, 'message' => 'Tracking source not found.'];
        }

        $trains = (new TrainRepository($this->pdo))->findAll();
        $result = $provider->sync($source, $trains);

        // Record API sync log
        $log = $result['log'];
        $logStmt = $this->pdo->prepare(
            "INSERT INTO railway_api_logs (id, source_id, request_url, http_status, outcome, latency_ms, error_message)
             VALUES (:id, :source_id, :request_url, :http_status, :outcome, :latency_ms, :error_message)"
        );
        $logStmt->execute([
            ':id' => 'apilog-' . bin2hex(random_bytes(6)),
            ':source_id' => $log['source_id'],
            ':request_url' => $log['request_url'],
            ':http_status' => $log['http_status'],
            ':outcome' => $log['outcome'],
            ':latency_ms' => $log['latency_ms'],
            ':error_message' => $log['error_message'],
        ]);

        // Persist valid live positions and history
        if (!empty($result['positions'])) {
            $upsert = $this->pdo->prepare(
                "INSERT INTO railway_live_positions
                (train_id, tracking_state, latitude, longitude, current_station_id, next_station_id, last_reported_location,
                 estimated_arrival, estimated_departure, delay_minutes, progress_percentage, tracking_available,
                 reliability_label, source_id, source_name, source_url, fetched_at, last_updated_at)
                 VALUES
                (:train_id, :tracking_state, :latitude, :longitude, :current_station_id, :next_station_id, :last_reported_location,
                 :estimated_arrival, :estimated_departure, :delay_minutes, :progress_percentage, :tracking_available,
                 :reliability_label, :source_id, :source_name, :source_url, NOW(), :last_updated_at)
                 ON DUPLICATE KEY UPDATE
                 tracking_state = VALUES(tracking_state), latitude = VALUES(latitude), longitude = VALUES(longitude),
                 current_station_id = VALUES(current_station_id), next_station_id = VALUES(next_station_id),
                 last_reported_location = VALUES(last_reported_location), delay_minutes = VALUES(delay_minutes),
                 progress_percentage = VALUES(progress_percentage), tracking_available = VALUES(tracking_available),
                 fetched_at = NOW(), last_updated_at = VALUES(last_updated_at)"
            );
            foreach ($result['positions'] as $pos) {
                $upsert->execute([
                    ':train_id' => $pos['train_id'],
                    ':tracking_state' => $pos['tracking_state'],
                    ':latitude' => $pos['latitude'],
                    ':longitude' => $pos['longitude'],
                    ':current_station_id' => $pos['current_station_id'],
                    ':next_station_id' => $pos['next_station_id'],
                    ':last_reported_location' => $pos['last_reported_location'],
                    ':estimated_arrival' => $pos['estimated_arrival'],
                    ':estimated_departure' => $pos['estimated_departure'],
                    ':delay_minutes' => $pos['delay_minutes'],
                    ':progress_percentage' => $pos['progress_percentage'],
                    ':tracking_available' => $pos['tracking_available'],
                    ':reliability_label' => $pos['reliability_label'],
                    ':source_id' => $pos['source_id'],
                    ':source_name' => $pos['source_name'],
                    ':source_url' => $pos['source_url'],
                    ':last_updated_at' => $pos['last_updated_at'],
                ]);
            }
        }

        return $result;
    }
}
