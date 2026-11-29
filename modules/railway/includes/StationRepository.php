<?php
/**
 * ONEBD BD Train Tracker - Station Repository (PDO Prepared Statements)
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

use PDO;

class StationRepository
{
    public function __construct(private PDO $pdo)
    {
    }

    public function findAll(array $filters = []): array
    {
        $sql = "SELECT * FROM railway_stations WHERE 1=1";
        $params = [];

        if (!empty($filters['division']) && $filters['division'] !== 'all') {
            $sql .= " AND (division_en = :division OR division_bn = :division)";
            $params[':division'] = $filters['division'];
        }
        if (!empty($filters['zone']) && $filters['zone'] !== 'all') {
            $sql .= " AND zone = :zone";
            $params[':zone'] = $filters['zone'];
        }
        if (!empty($filters['junction'])) {
            $sql .= " AND is_junction = 1";
        }
        if (!empty($filters['q'])) {
            $sql .= " AND (code LIKE :q OR name_bn LIKE :q OR name_en LIKE :q OR district_en LIKE :q OR district_bn LIKE :q)";
            $params[':q'] = '%' . $filters['q'] . '%';
        }

        $sql .= " ORDER BY is_junction DESC, name_en ASC";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $stations = $stmt->fetchAll(PDO::FETCH_ASSOC);

        if (isset($filters['lat'], $filters['lng']) && is_numeric($filters['lat']) && is_numeric($filters['lng'])) {
            $uLat = (float) $filters['lat'];
            $uLng = (float) $filters['lng'];
            foreach ($stations as &$st) {
                $st['distance_km'] = ($st['latitude'] !== null && $st['longitude'] !== null)
                    ? RailwayValidator::haversineKm($uLat, $uLng, (float) $st['latitude'], (float) $st['longitude'])
                    : null;
            }
            unset($st);
            usort($stations, static fn ($a, $b) => ($a['distance_km'] ?? 99999) <=> ($b['distance_km'] ?? 99999));
        }

        return $stations;
    }

    public function findByIdOrCode(string $idOrCode): ?array
    {
        $stmt = $this->pdo->prepare(
            "SELECT * FROM railway_stations WHERE id = :id OR code = :code LIMIT 1"
        );
        $stmt->execute([':id' => $idOrCode, ':code' => strtoupper($idOrCode)]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row ?: null;
    }
}
