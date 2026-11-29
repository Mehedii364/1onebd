<?php
/**
 * ONEBD BD Train Tracker - Schedule & Journey Planning Service
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

use PDO;

class ScheduleService
{
    public function __construct(private PDO $pdo)
    {
    }

    public function planJourney(string $fromId, string $toId, string $dateIso): array
    {
        $dt = \DateTimeImmutable::createFromFormat('Y-m-d', $dateIso, new \DateTimeZone('Asia/Dhaka'));
        if (!$dt) {
            return ['error' => 'Invalid journey date. Expected YYYY-MM-DD.'];
        }
        $weekday = (int) $dt->format('w'); // 0=Sun..6=Sat

        $trainRepo = new TrainRepository($this->pdo);
        $allTrains = $trainRepo->findAll();
        $operating = [];
        $offDayExcluded = [];

        foreach ($allTrains as $tr) {
            $stops = $trainRepo->getStoppages($tr['id']);
            $fromOrder = null;
            $toOrder = null;
            foreach ($stops as $stop) {
                if ($stop['station_id'] === $fromId) {
                    $fromOrder = (int) $stop['stop_order'];
                }
                if ($stop['station_id'] === $toId) {
                    $toOrder = (int) $stop['stop_order'];
                }
            }

            $matches = ($fromOrder !== null && $toOrder !== null && $fromOrder < $toOrder)
                || ($tr['origin_station_id'] === $fromId && $tr['destination_station_id'] === $toId);

            if (!$matches) {
                continue;
            }

            $days = json_decode((string) $tr['operating_days_json'], true) ?: [0, 1, 2, 3, 4, 5, 6];
            if (in_array($weekday, $days, true)) {
                $operating[] = $tr;
            } else {
                $offDayExcluded[] = $tr;
            }
        }

        return [
            'journey_date' => $dateIso,
            'weekday' => $weekday,
            'operating' => $operating,
            'off_day_excluded' => $offDayExcluded,
        ];
    }
}
