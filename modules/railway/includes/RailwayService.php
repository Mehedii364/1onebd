<?php
/**
 * ONEBD BD Train Tracker - Main Orchestrator Service
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

use PDO;

require_once __DIR__ . '/RailwayValidator.php';
require_once __DIR__ . '/TrackingProviderInterface.php';
require_once __DIR__ . '/TrainRepository.php';
require_once __DIR__ . '/StationRepository.php';
require_once __DIR__ . '/ScheduleService.php';
require_once __DIR__ . '/TrackingService.php';

class RailwayService
{
    public TrainRepository $trains;
    public StationRepository $stations;
    public ScheduleService $schedules;
    public TrackingService $tracking;

    public function __construct(private PDO $pdo)
    {
        $this->trains = new TrainRepository($pdo);
        $this->stations = new StationRepository($pdo);
        $this->schedules = new ScheduleService($pdo);
        $this->tracking = new TrackingService($pdo);
    }

    public function getRoutes(): array
    {
        $stmt = $this->pdo->query(
            "SELECT r.*, os.name_en AS origin_name_en, ds.name_en AS dest_name_en
             FROM railway_routes r
             LEFT JOIN railway_stations os ON os.id = r.origin_station_id
             LEFT JOIN railway_stations ds ON ds.id = r.destination_station_id
             ORDER BY r.name_en ASC"
        );
        return $stmt ? $stmt->fetchAll(PDO::FETCH_ASSOC) : [];
    }

    public function getDelays(?string $trainId = null): array
    {
        $sql = "SELECT d.*, t.train_number, t.name_en AS train_name_en, s.name_en AS station_name_en
                FROM railway_delay_reports d
                LEFT JOIN railway_trains t ON t.id = d.train_id
                LEFT JOIN railway_stations s ON s.id = d.station_id";
        $params = [];
        if ($trainId !== null && $trainId !== '') {
            $sql .= " WHERE d.train_id = :train_id";
            $params[':train_id'] = $trainId;
        }
        $sql .= " ORDER BY d.reported_at DESC LIMIT 100";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getNotices(): array
    {
        $stmt = $this->pdo->query("SELECT * FROM railway_notices WHERE is_active = 1 ORDER BY published_at DESC");
        return $stmt ? $stmt->fetchAll(PDO::FETCH_ASSOC) : [];
    }
}
