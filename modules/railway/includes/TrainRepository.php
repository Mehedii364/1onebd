<?php
/**
 * ONEBD BD Train Tracker - Train Repository (PDO Prepared Statements)
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

use PDO;

class TrainRepository
{
    public function __construct(private PDO $pdo)
    {
    }

    public function findAll(array $filters = []): array
    {
        $sql = "SELECT t.*, r.name_bn AS route_name_bn, r.name_en AS route_name_en,
                       os.name_bn AS origin_name_bn, os.name_en AS origin_name_en, os.code AS origin_code,
                       ds.name_bn AS dest_name_bn, ds.name_en AS dest_name_en, ds.code AS dest_code
                FROM railway_trains t
                LEFT JOIN railway_routes r ON r.id = t.route_id
                LEFT JOIN railway_stations os ON os.id = t.origin_station_id
                LEFT JOIN railway_stations ds ON ds.id = t.destination_station_id
                WHERE t.is_active = 1";
        $params = [];

        if (!empty($filters['category']) && $filters['category'] !== 'all') {
            $sql .= " AND t.category = :category";
            $params[':category'] = $filters['category'];
        }
        if (!empty($filters['zone']) && $filters['zone'] !== 'all') {
            $sql .= " AND t.zone = :zone";
            $params[':zone'] = $filters['zone'];
        }
        if (!empty($filters['q'])) {
            $sql .= " AND (t.train_number LIKE :q OR t.name_bn LIKE :q OR t.name_en LIKE :q OR os.name_en LIKE :q OR ds.name_en LIKE :q)";
            $params[':q'] = '%' . $filters['q'] . '%';
        }

        $sql .= " ORDER BY t.is_popular DESC, t.train_number ASC";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findByIdOrNumber(string $idOrNumber): ?array
    {
        $stmt = $this->pdo->prepare(
            "SELECT t.*, r.name_bn AS route_name_bn, r.name_en AS route_name_en,
                    os.name_bn AS origin_name_bn, os.name_en AS origin_name_en, os.code AS origin_code,
                    ds.name_bn AS dest_name_bn, ds.name_en AS dest_name_en, ds.code AS dest_code
             FROM railway_trains t
             LEFT JOIN railway_routes r ON r.id = t.route_id
             LEFT JOIN railway_stations os ON os.id = t.origin_station_id
             LEFT JOIN railway_stations ds ON ds.id = t.destination_station_id
             WHERE t.id = :id OR t.train_number = :num
             LIMIT 1"
        );
        $stmt->execute([':id' => $idOrNumber, ':num' => $idOrNumber]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row ?: null;
    }

    public function getStoppages(string $trainId): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT rs.*, s.code AS station_code, s.name_bn AS station_name_bn, s.name_en AS station_name_en,
                    s.latitude, s.longitude
             FROM railway_route_stations rs
             INNER JOIN railway_stations s ON s.id = rs.station_id
             WHERE rs.train_id = :train_id
             ORDER BY rs.stop_order ASC"
        );
        $stmt->execute([':train_id' => $trainId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create(array $data): bool
    {
        $stmt = $this->pdo->prepare(
            "INSERT INTO railway_trains
            (id, train_number, pair_number, name_bn, name_en, category, zone, route_id, origin_station_id, destination_station_id,
             departure_time, arrival_time, duration_text_bn, duration_text_en, operating_days_json, off_day_bn, off_day_en,
             sms_tracking_code, official_booking_url, is_active, source_name, source_url, verification_status)
             VALUES
            (:id, :train_number, :pair_number, :name_bn, :name_en, :category, :zone, :route_id, :origin_station_id, :destination_station_id,
             :departure_time, :arrival_time, :duration_text_bn, :duration_text_en, :operating_days_json, :off_day_bn, :off_day_en,
             :sms_tracking_code, :official_booking_url, 1, :source_name, :source_url, 'officially_verified')"
        );
        return $stmt->execute($data);
    }
}
