import crypto from 'crypto';
import express, { type Request, type Response, type Router } from 'express';
import { requireAuth, requireRole } from '../auth.ts';
import { recordAuditLog } from '../security.ts';
import type {
  RailwayAlert,
  RailwayCitizenReport,
  RailwayDelayReport,
  RailwayLivePosition,
  RailwayNotice,
  RailwayStation,
  RailwayStatusEvent,
  RailwayTrackingHistoryItem,
  RailwayTrain,
  RailwayWatchedTrainSnapshot,
  TrackingState,
  TrainCategory,
  VerificationStatus,
} from '../../src/types/railwayTypes.ts';
import {
  createNoticeStatusEvent,
  createScheduleChangeEvent,
  detectTrainPositionChangeEvent,
  emitRailwayStatusEvents,
  subscribeRailwayEvents,
} from './events.ts';
import { ExternalJsonTrackingProvider, validateExternalUrlSsrf } from './providers.ts';
import {
  appendRailwayAudit,
  buildUnavailableLivePosition,
  calculateHaversineKm,
  checkRailwayRateLimit,
  enrichTrain,
  evaluateLivePosition,
  getDhakaWeekdayAndDate,
  getRailwayDb,
  redactTrackingSource,
  sanitizeText,
  saveRailwayDb,
} from './store.ts';

function getOwnerKey(req: Request): string {
  if (req.user?.userId) return `user:${req.user.userId}`;
  const headerId = sanitizeText(req.headers['x-onebd-client-id'], 64);
  if (headerId && /^[a-zA-Z0-9_-]{8,64}$/.test(headerId)) {
    return `client:${headerId}`;
  }
  return `ip:${(req.ip || 'anonymous').replace(/[^a-zA-Z0-9.:_-]/g, '')}`;
}

function checkAdminCsrfOrigin(req: Request): boolean {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return true;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

export function createRailwayPublicRouter(): Router {
  const router = express.Router();

  // GET /api/railway/overview
  router.get('/overview', (_req: Request, res: Response) => {
    const db = getRailwayDb();
    const activeTrains = db.trains.filter((t) => t.isActive);
    const enriched = activeTrains.map((t) => enrichTrain(t, db));
    const liveTrackedCount = enriched.filter((t) => t.livePosition.trackingAvailable).length;
    const enabledSource = db.trackingSources.find((s) => s.isEnabled && Boolean(s.endpointUrl));

    res.json({
      success: true,
      lastUpdated: db.lastUpdated,
      stats: {
        totalTrains: activeTrains.length,
        intercityTrains: activeTrains.filter((t) => t.category === 'intercity').length,
        mailAndCommuterTrains: activeTrains.filter((t) => t.category !== 'intercity').length,
        totalStations: db.stations.length,
        totalRoutes: db.routes.length,
        liveTrackedTrains: liveTrackedCount,
        activeNotices: db.notices.filter((n) => n.isActive).length,
        delayReportsCount: db.delayReports.length,
      },
      trackingStatus: {
        liveTrackingConfigured: Boolean(enabledSource),
        primarySource: db.trackingSources[0] ? redactTrackingSource(db.trackingSources[0]) : null,
        disclaimerBn:
          'বাংলাদেশ রেলওয়ের অনুমোদিত লাইভ জিপিএস এপিআই সংযুক্ত না থাকলে সময়সূচিভিত্তিক তথ্য প্রদর্শন করা হয়। কোনো কাল্পনিক অবস্থান দেখানো হয় না।',
        disclaimerEn:
          'When no authorized live Bangladesh Railway GPS API is connected, verified schedule-based information is displayed explicitly without fabricating coordinates.',
      },
      notices: db.notices.filter((n) => n.isActive).slice(0, 5),
      popularTrains: enriched.filter((t) => t.isPopular).slice(0, 6),
    });
  });

  // GET /api/railway/trains
  router.get('/trains', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const q = sanitizeText(req.query.q, 100).toLowerCase();
    const category = sanitizeText(req.query.category, 32).toLowerCase();
    const zone = sanitizeText(req.query.zone, 16).toLowerCase();
    const from = sanitizeText(req.query.from, 64).toLowerCase();
    const to = sanitizeText(req.query.to, 64).toLowerCase();
    const routeId = sanitizeText(req.query.routeId, 64);
    const operatingDayStr = sanitizeText(req.query.operatingDay, 4);

    let trains = db.trains.filter((t) => t.isActive).map((t) => enrichTrain(t, db));

    if (category && category !== 'all') {
      trains = trains.filter((t) => t.category === category);
    }
    if (zone && zone !== 'all') {
      trains = trains.filter((t) => t.zone.toLowerCase() === zone);
    }
    if (routeId && routeId !== 'all') {
      trains = trains.filter((t) => t.routeId === routeId);
    }
    if (operatingDayStr !== '' && /^[0-6]$/.test(operatingDayStr)) {
      const dayNum = Number(operatingDayStr);
      trains = trains.filter((t) => t.operatingDays.includes(dayNum));
    }

    if (from) {
      trains = trains.filter((t) => {
        const stopMatch = t.stoppages.some((st) => {
          const s = st.station;
          if (!s) return false;
          return (
            s.id.toLowerCase() === from ||
            s.code.toLowerCase() === from ||
            s.nameEn.toLowerCase().includes(from) ||
            s.nameBn.toLowerCase().includes(from)
          );
        });
        const origMatch =
          t.originStation &&
          (t.originStation.id.toLowerCase() === from ||
            t.originStation.code.toLowerCase() === from ||
            t.originStation.nameEn.toLowerCase().includes(from) ||
            t.originStation.nameBn.toLowerCase().includes(from));
        return stopMatch || Boolean(origMatch);
      });
    }

    if (to) {
      trains = trains.filter((t) => {
        const stopMatch = t.stoppages.some((st) => {
          const s = st.station;
          if (!s) return false;
          return (
            s.id.toLowerCase() === to ||
            s.code.toLowerCase() === to ||
            s.nameEn.toLowerCase().includes(to) ||
            s.nameBn.toLowerCase().includes(to)
          );
        });
        const destMatch =
          t.destinationStation &&
          (t.destinationStation.id.toLowerCase() === to ||
            t.destinationStation.code.toLowerCase() === to ||
            t.destinationStation.nameEn.toLowerCase().includes(to) ||
            t.destinationStation.nameBn.toLowerCase().includes(to));
        return stopMatch || Boolean(destMatch);
      });
    }

    if (q) {
      trains = trains.filter((t) => {
        return (
          t.trainNumber.toLowerCase().includes(q) ||
          (t.pairNumber || '').toLowerCase().includes(q) ||
          t.nameEn.toLowerCase().includes(q) ||
          t.nameBn.toLowerCase().includes(q) ||
          (t.route?.nameEn.toLowerCase().includes(q) ?? false) ||
          (t.route?.nameBn.toLowerCase().includes(q) ?? false) ||
          (t.originStation?.nameEn.toLowerCase().includes(q) ?? false) ||
          (t.originStation?.nameBn.toLowerCase().includes(q) ?? false) ||
          (t.destinationStation?.nameEn.toLowerCase().includes(q) ?? false) ||
          (t.destinationStation?.nameBn.toLowerCase().includes(q) ?? false) ||
          t.stoppages.some(
            (st) =>
              st.station &&
              (st.station.nameEn.toLowerCase().includes(q) ||
                st.station.nameBn.toLowerCase().includes(q) ||
                st.station.code.toLowerCase().includes(q))
          )
        );
      });

      // Record bounded recent search history if query >= 2 chars
      if (q.length >= 2) {
        const ownerKey = getOwnerKey(req);
        const updatedHistory = [
          {
            id: `srch-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
            ownerKey,
            queryText: sanitizeText(req.query.q, 80),
            filterCategory: category || 'all',
            resultCount: trains.length,
            createdAt: new Date().toISOString(),
          },
          ...db.searchHistory.filter(
            (item) => !(item.ownerKey === ownerKey && item.queryText.toLowerCase() === q)
          ),
        ].slice(0, 120);
        saveRailwayDb({ ...db, searchHistory: updatedHistory });
      }
    }

    res.json({
      success: true,
      count: trains.length,
      trains,
    });
  });

  // GET /api/railway/trains/:id
  router.get('/trains/:id', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const idParam = sanitizeText(req.params.id, 64);
    const train = db.trains.find(
      (t) => t.id === idParam || t.trainNumber.toLowerCase() === idParam.toLowerCase()
    );
    if (!train) {
      res.status(404).json({ success: false, error: 'Train record not found' });
      return;
    }

    const enriched = enrichTrain(train, db);
    const schedules = db.schedules.filter((s) => s.trainId === train.id);
    const delayReports = db.delayReports
      .filter((d) => d.trainId === train.id)
      .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
    const trackingHistory = db.trackingHistory
      .filter((h) => h.trainId === train.id)
      .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));

    res.json({
      success: true,
      train: enriched,
      schedules,
      delayReports,
      trackingHistory,
    });
  });

  // GET /api/railway/stations
  router.get('/stations', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const q = sanitizeText(req.query.q, 100).toLowerCase();
    const division = sanitizeText(req.query.division, 64).toLowerCase();
    const zone = sanitizeText(req.query.zone, 16).toLowerCase();
    const junctionOnly = req.query.junction === 'true';
    const userLat = req.query.lat ? Number(req.query.lat) : NaN;
    const userLng = req.query.lng ? Number(req.query.lng) : NaN;
    const hasCoords =
      Number.isFinite(userLat) &&
      Number.isFinite(userLng) &&
      userLat >= -90 &&
      userLat <= 90 &&
      userLng >= -180 &&
      userLng <= 180;

    let stations = db.stations.map((st) => {
      const connectedTrainIds = new Set<string>();
      for (const rs of db.routeStations) {
        if (rs.stationId === st.id) connectedTrainIds.add(rs.trainId);
      }
      for (const tr of db.trains) {
        if (tr.originStationId === st.id || tr.destinationStationId === st.id) {
          connectedTrainIds.add(tr.id);
        }
      }
      const distanceKm =
        hasCoords && st.latitude !== null && st.longitude !== null
          ? calculateHaversineKm(userLat, userLng, st.latitude, st.longitude)
          : null;

      return {
        ...st,
        connectedTrainsCount: connectedTrainIds.size,
        distanceKm,
      };
    });

    if (division && division !== 'all') {
      stations = stations.filter(
        (s) => s.divisionEn.toLowerCase() === division || s.divisionBn.toLowerCase() === division
      );
    }
    if (zone && zone !== 'all') {
      stations = stations.filter((s) => s.zone.toLowerCase() === zone);
    }
    if (junctionOnly) {
      stations = stations.filter((s) => s.isJunction);
    }
    if (q) {
      stations = stations.filter(
        (s) =>
          s.code.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.nameBn.toLowerCase().includes(q) ||
          s.districtEn.toLowerCase().includes(q) ||
          s.districtBn.toLowerCase().includes(q) ||
          s.divisionEn.toLowerCase().includes(q) ||
          s.divisionBn.toLowerCase().includes(q)
      );
    }

    if (hasCoords) {
      stations.sort((a, b) => (a.distanceKm ?? 99999) - (b.distanceKm ?? 99999));
    }

    res.json({
      success: true,
      count: stations.length,
      stations,
    });
  });

  // GET /api/railway/stations/:id
  router.get('/stations/:id', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const idParam = sanitizeText(req.params.id, 64);
    const station = db.stations.find(
      (s) => s.id === idParam || s.code.toLowerCase() === idParam.toLowerCase()
    );
    if (!station) {
      res.status(404).json({ success: false, error: 'Station record not found' });
      return;
    }

    const passingTrainIds = new Set<string>();
    for (const rs of db.routeStations) {
      if (rs.stationId === station.id) passingTrainIds.add(rs.trainId);
    }
    for (const tr of db.trains) {
      if (tr.originStationId === station.id || tr.destinationStationId === station.id) {
        passingTrainIds.add(tr.id);
      }
    }

    const connectedTrains = db.trains
      .filter((t) => t.isActive && passingTrainIds.has(t.id))
      .map((t) => enrichTrain(t, db));

    const connectedRoutes = db.routes.filter((r) =>
      connectedTrains.some((t) => t.routeId === r.id) ||
      r.originStationId === station.id ||
      r.destinationStationId === station.id
    );

    const todayInfo = getDhakaWeekdayAndDate();
    const stationBoard = connectedTrains
      .map((tr) => {
        const stop = tr.stoppages.find((st) => st.stationId === station.id);
        const isOrigin = tr.originStationId === station.id;
        const isDestination = tr.destinationStationId === station.id;
        const arrivalTime = stop?.arrivalTime ?? (isDestination ? tr.arrivalTime : null);
        const departureTime = stop?.departureTime ?? (isOrigin ? tr.departureTime : null);
        const sortTime = departureTime || arrivalTime || tr.departureTime;
        return {
          trainId: tr.id,
          trainNumber: tr.trainNumber,
          pairNumber: tr.pairNumber,
          nameBn: tr.nameBn,
          nameEn: tr.nameEn,
          category: tr.category,
          role: isOrigin ? 'origin' : isDestination ? 'terminating' : 'halt',
          arrivalTime,
          departureTime,
          haltMinutes: stop?.haltMinutes ?? 0,
          sortTime,
          originStationNameBn: tr.originStation?.nameBn || '',
          originStationNameEn: tr.originStation?.nameEn || '',
          destinationStationNameBn: tr.destinationStation?.nameBn || '',
          destinationStationNameEn: tr.destinationStation?.nameEn || '',
          operatesToday: tr.operatingDays.includes(todayInfo.weekday),
          offDayBn: tr.offDayBn,
          offDayEn: tr.offDayEn,
        };
      })
      .sort((a, b) => a.sortTime.localeCompare(b.sortTime));

    const nearbyStations =
      station.latitude !== null && station.longitude !== null
        ? db.stations
            .filter((other) => other.id !== station.id && other.latitude !== null && other.longitude !== null)
            .map((other) => ({
              ...other,
              distanceKm: calculateHaversineKm(
                station.latitude!,
                station.longitude!,
                other.latitude!,
                other.longitude!
              ),
            }))
            .sort((a, b) => a.distanceKm - b.distanceKm)
            .slice(0, 5)
        : [];

    res.json({
      success: true,
      station,
      connectedRoutes,
      connectedTrains,
      stationBoard,
      nearbyStations,
    });
  });

  // GET /api/railway/routes
  router.get('/routes', (_req: Request, res: Response) => {
    const db = getRailwayDb();
    const stationMap = new Map(db.stations.map((s) => [s.id, s]));
    const routes = db.routes.map((r) => ({
      ...r,
      originStation: stationMap.get(r.originStationId) || null,
      destinationStation: stationMap.get(r.destinationStationId) || null,
      trainsCount: db.trains.filter((t) => t.isActive && t.routeId === r.id).length,
    }));

    res.json({ success: true, count: routes.length, routes });
  });

  // GET /api/railway/schedules
  router.get('/schedules', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const trainId = sanitizeText(req.query.trainId, 64);
    const category = sanitizeText(req.query.category, 32).toLowerCase();
    const dayStr = sanitizeText(req.query.day, 4);

    let schedules = db.schedules.map((sch) => {
      const train = db.trains.find((t) => t.id === sch.trainId) || null;
      return {
        ...sch,
        train: train ? enrichTrain(train, db) : null,
      };
    });

    if (trainId) {
      schedules = schedules.filter((s) => s.trainId === trainId);
    }
    if (category && category !== 'all') {
      schedules = schedules.filter((s) => s.train?.category === category);
    }
    if (dayStr !== '' && /^[0-6]$/.test(dayStr)) {
      const dayNum = Number(dayStr);
      schedules = schedules.filter((s) => s.operatingDays.includes(dayNum));
    }

    res.json({ success: true, count: schedules.length, schedules });
  });

  // GET /api/railway/tracking/:trainId
  router.get('/tracking/:trainId', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const idParam = sanitizeText(req.params.trainId, 64);
    const train = db.trains.find(
      (t) => t.id === idParam || t.trainNumber.toLowerCase() === idParam.toLowerCase()
    );
    if (!train) {
      res.status(404).json({ success: false, error: 'Train not found' });
      return;
    }

    const staleMins = db.trackingSources[0]?.staleThresholdMinutes || 15;
    const livePosition = evaluateLivePosition(train, db.livePositions[train.id], staleMins);
    const history = db.trackingHistory
      .filter((h) => h.trainId === train.id)
      .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt))
      .slice(0, 30);

    res.json({
      success: true,
      trainId: train.id,
      trainNumber: train.trainNumber,
      livePosition,
      history,
    });
  });

  // GET /api/railway/delays
  router.get('/delays', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const trainId = sanitizeText(req.query.trainId, 64);
    const stationMap = new Map(db.stations.map((s) => [s.id, s]));
    const trainMap = new Map(db.trains.map((t) => [t.id, t]));

    let reports = db.delayReports;
    if (trainId) {
      reports = reports.filter((r) => r.trainId === trainId);
    }

    const enriched = [...reports]
      .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt))
      .map((r) => ({
        ...r,
        train: trainMap.get(r.trainId) || null,
        station: stationMap.get(r.stationId) || null,
      }));

    res.json({
      success: true,
      count: enriched.length,
      delays: enriched,
      disclaimerBn: 'শুধুমাত্র যাচাইকৃত প্রোভাইডার বা অ্যাডমিন অপারেশন থেকে প্রাপ্ত বিলম্বের তথ্য এখানে দেখানো হয়।',
      disclaimerEn: 'Only delay reports submitted by an authorized tracking provider or operations verification console appear here.',
    });
  });

  // GET /api/railway/notices
  router.get('/notices', (_req: Request, res: Response) => {
    const db = getRailwayDb();
    const notices = db.notices
      .filter((n) => n.isActive)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    res.json({ success: true, count: notices.length, notices });
  });

  // GET /api/railway/search (suggestions + recent searches)
  router.get('/search', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const q = sanitizeText(req.query.q, 80).toLowerCase();
    const ownerKey = getOwnerKey(req);

    const trainSuggestions = q
      ? db.trains
          .filter(
            (t) =>
              t.isActive &&
              (t.trainNumber.toLowerCase().includes(q) ||
                t.nameEn.toLowerCase().includes(q) ||
                t.nameBn.toLowerCase().includes(q))
          )
          .slice(0, 6)
          .map((t) => ({
            type: 'train' as const,
            id: t.id,
            code: t.trainNumber,
            titleBn: `${t.nameBn} (${t.trainNumber})`,
            titleEn: `${t.nameEn} (${t.trainNumber})`,
          }))
      : [];

    const stationSuggestions = q
      ? db.stations
          .filter(
            (s) =>
              s.code.toLowerCase().includes(q) ||
              s.nameEn.toLowerCase().includes(q) ||
              s.nameBn.toLowerCase().includes(q) ||
              s.districtEn.toLowerCase().includes(q)
          )
          .slice(0, 6)
          .map((s) => ({
            type: 'station' as const,
            id: s.id,
            code: s.code,
            titleBn: `${s.nameBn} (${s.code})`,
            titleEn: `${s.nameEn} (${s.code})`,
          }))
      : [];

    const recentSearches = db.searchHistory
      .filter((h) => h.ownerKey === ownerKey)
      .slice(0, 8);

    res.json({
      success: true,
      suggestions: [...trainSuggestions, ...stationSuggestions],
      recentSearches,
    });
  });

  // GET /api/railway/planner?from=...&to=...&date=YYYY-MM-DD
  router.get('/planner', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const fromId = sanitizeText(req.query.from, 64);
    const toId = sanitizeText(req.query.to, 64);
    const dateStr = sanitizeText(req.query.date, 20);

    if (!fromId || !toId) {
      res.status(400).json({ success: false, error: 'Both origin (from) and destination (to) stations are required.' });
      return;
    }

    if (fromId === toId) {
      res.status(400).json({ success: false, error: 'Origin and destination stations cannot be the same.' });
      return;
    }

    const fromStation = db.stations.find(
      (s) => s.id === fromId || s.code.toLowerCase() === fromId.toLowerCase()
    );
    const toStation = db.stations.find(
      (s) => s.id === toId || s.code.toLowerCase() === toId.toLowerCase()
    );

    if (!fromStation || !toStation) {
      res.status(404).json({ success: false, error: 'Specified origin or destination station not found.' });
      return;
    }

    const dayInfo = getDhakaWeekdayAndDate(dateStr || undefined);
    if (!dayInfo.valid) {
      res.status(400).json({ success: false, error: 'Invalid journey date format. Expected YYYY-MM-DD.' });
      return;
    }

    const operatingOptions: any[] = [];
    const offDayExcluded: any[] = [];

    for (const train of db.trains.filter((t) => t.isActive)) {
      const enriched = enrichTrain(train, db);
      const fromStop = enriched.stoppages.find((st) => st.stationId === fromStation.id);
      const toStop = enriched.stoppages.find((st) => st.stationId === toStation.id);

      let matchesDirection = false;
      let boardTime = train.departureTime;
      let arriveTime = train.arrivalTime;
      let intermediateStopsCount = Math.max(0, enriched.stoppages.length - 2);
      let segmentDistanceKm: number | null = enriched.route?.distanceKm ?? null;

      if (fromStop && toStop && fromStop.stopOrder < toStop.stopOrder) {
        matchesDirection = true;
        boardTime = fromStop.departureTime || fromStop.arrivalTime || train.departureTime;
        arriveTime = toStop.arrivalTime || toStop.departureTime || train.arrivalTime;
        intermediateStopsCount = Math.max(0, toStop.stopOrder - fromStop.stopOrder - 1);
        if (fromStop.distanceFromOriginKm !== null && toStop.distanceFromOriginKm !== null) {
          segmentDistanceKm = Math.max(0, toStop.distanceFromOriginKm - fromStop.distanceFromOriginKm);
        }
      } else if (train.originStationId === fromStation.id && train.destinationStationId === toStation.id) {
        matchesDirection = true;
      }

      if (!matchesDirection) continue;

      const entry = {
        train: enriched,
        boardingStation: fromStation,
        alightingStation: toStation,
        boardingTime: boardTime,
        alightingTime: arriveTime,
        intermediateStopsCount,
        segmentDistanceKm,
        operatingOnSelectedDate: train.operatingDays.includes(dayInfo.weekday),
        officialBookingUrl: train.officialBookingUrl,
        availabilityNoteBn: 'আসন ও ভাড়ার লাইভ তথ্য বাংলাদেশ রেলওয়ের অফিশিয়াল ই-টিকিট পোর্টালে (eticket.railway.gov.bd) যাচাই করুন।',
        availabilityNoteEn: 'Verify real-time seat availability and exact fares directly on the official Bangladesh Railway e-Ticket portal.',
      };

      if (entry.operatingOnSelectedDate) {
        operatingOptions.push(entry);
      } else {
        offDayExcluded.push(entry);
      }
    }

    operatingOptions.sort((a, b) => a.boardingTime.localeCompare(b.boardingTime));

    res.json({
      success: true,
      journeyDate: dayInfo.dateIso,
      weekday: dayInfo.weekday,
      fromStation,
      toStation,
      operatingTrainsCount: operatingOptions.length,
      operatingOptions,
      offDayExcluded,
    });
  });

  // GET /api/railway/alerts
  router.get('/alerts', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const ownerKey = getOwnerKey(req);
    const alerts = db.alerts
      .filter((a) => a.ownerKey === ownerKey && a.isActive)
      .map((a) => ({
        ...a,
        train: db.trains.find((t) => t.id === a.trainId) || null,
        station: a.stationId ? db.stations.find((s) => s.id === a.stationId) || null : null,
      }));
    res.json({ success: true, count: alerts.length, alerts });
  });

  // POST /api/railway/alerts
  router.post('/alerts', (req: Request, res: Response) => {
    const ownerKey = getOwnerKey(req);
    if (!checkRailwayRateLimit(`alerts:${ownerKey}`, 20, 60_000)) {
      res.status(429).json({ success: false, error: 'Too many alert subscription requests. Please wait a minute.' });
      return;
    }

    const trainId = sanitizeText(req.body?.trainId, 64);
    const stationId = sanitizeText(req.body?.stationId, 64) || null;
    const alertType = sanitizeText(req.body?.alertType, 40) as RailwayAlert['alertType'];
    const browserPushConsented = Boolean(req.body?.browserPushConsented);

    const validAlertTypes = new Set([
      'delay_update',
      'departure_reminder',
      'arrival_notice',
      'platform_change',
      'service_interruption',
    ]);

    if (!trainId || !validAlertTypes.has(alertType)) {
      res.status(400).json({ success: false, error: 'Valid trainId and alertType are required.' });
      return;
    }

    const db = getRailwayDb();
    const train = db.trains.find((t) => t.id === trainId);
    if (!train) {
      res.status(404).json({ success: false, error: 'Train not found.' });
      return;
    }

    if (stationId && !db.stations.some((s) => s.id === stationId)) {
      res.status(404).json({ success: false, error: 'Station not found.' });
      return;
    }

    const alert: RailwayAlert = {
      id: `alrt-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      ownerKey,
      trainId,
      stationId,
      alertType,
      browserPushConsented,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    const nextDb = saveRailwayDb({
      ...db,
      alerts: [alert, ...db.alerts.filter((a) => !(a.ownerKey === ownerKey && a.trainId === trainId && a.alertType === alertType))],
    });

    res.status(201).json({ success: true, alert, count: nextDb.alerts.filter((a) => a.ownerKey === ownerKey && a.isActive).length });
  });

  // DELETE /api/railway/alerts/:id
  router.delete('/alerts/:id', (req: Request, res: Response) => {
    const ownerKey = getOwnerKey(req);
    const idParam = sanitizeText(req.params.id, 64);
    const db = getRailwayDb();
    const existing = db.alerts.find((a) => a.id === idParam && a.ownerKey === ownerKey);
    if (!existing) {
      res.status(404).json({ success: false, error: 'Alert subscription not found.' });
      return;
    }
    saveRailwayDb({
      ...db,
      alerts: db.alerts.filter((a) => a.id !== idParam),
    });
    res.json({ success: true });
  });

  // GET /api/railway/favorites
  router.get('/favorites', (req: Request, res: Response) => {
    const ownerKey = getOwnerKey(req);
    const db = getRailwayDb();
    const favIds = db.favorites.filter((f) => f.ownerKey === ownerKey).map((f) => f.trainId);
    res.json({ success: true, trainIds: favIds });
  });

  // POST /api/railway/favorites
  router.post('/favorites', (req: Request, res: Response) => {
    const ownerKey = getOwnerKey(req);
    const trainId = sanitizeText(req.body?.trainId, 64);
    if (!trainId) {
      res.status(400).json({ success: false, error: 'trainId is required.' });
      return;
    }
    const db = getRailwayDb();
    if (!db.trains.some((t) => t.id === trainId)) {
      res.status(404).json({ success: false, error: 'Train not found.' });
      return;
    }

    const exists = db.favorites.some((f) => f.ownerKey === ownerKey && f.trainId === trainId);
    const nextFavorites = exists
      ? db.favorites.filter((f) => !(f.ownerKey === ownerKey && f.trainId === trainId))
      : [
          {
            id: `fav-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
            ownerKey,
            trainId,
            createdAt: new Date().toISOString(),
          },
          ...db.favorites,
        ];

    saveRailwayDb({ ...db, favorites: nextFavorites });
    res.json({
      success: true,
      favorited: !exists,
      trainIds: nextFavorites.filter((f) => f.ownerKey === ownerKey).map((f) => f.trainId),
    });
  });

  // POST /api/railway/reports (citizen discrepancy reporting)
  router.post('/reports', (req: Request, res: Response) => {
    const ownerKey = getOwnerKey(req);
    if (!checkRailwayRateLimit(`report:${ownerKey}`, 10, 60_000)) {
      res.status(429).json({ success: false, error: 'Rate limit exceeded for discrepancy reports.' });
      return;
    }

    const entityType = sanitizeText(req.body?.entityType, 24) as RailwayCitizenReport['entityType'];
    const entityId = sanitizeText(req.body?.entityId, 64);
    const entityTitle = sanitizeText(req.body?.entityTitle, 160);
    const issueDescription = sanitizeText(req.body?.issueDescription, 600);
    const suggestedCorrection = sanitizeText(req.body?.suggestedCorrection, 600);
    const sourceReference = sanitizeText(req.body?.sourceReference, 300);

    if (!['train', 'station', 'schedule', 'delay'].includes(entityType) || !issueDescription || issueDescription.length < 5) {
      res.status(400).json({ success: false, error: 'Valid entityType and descriptive issueDescription are required.' });
      return;
    }

    const report: RailwayCitizenReport = {
      id: `rwr-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      entityType,
      entityId: entityId || 'general',
      entityTitle: entityTitle || 'Bangladesh Railway Record',
      issueDescription,
      suggestedCorrection,
      sourceReference,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const db = getRailwayDb();
    saveRailwayDb({
      ...db,
      citizenReports: [report, ...db.citizenReports].slice(0, 300),
    });

    res.status(201).json({ success: true, report });
  });

  // GET /api/railway/notifications/feed?since=...&trainIds=...&includeNotices=true
  router.get('/notifications/feed', (req: Request, res: Response) => {
    const db = getRailwayDb();
    const ownerKey = getOwnerKey(req);
    const sinceParam = sanitizeText(req.query.since, 40);
    const trainIdsParam = sanitizeText(req.query.trainIds, 1200);
    const includeNotices = req.query.includeNotices !== 'false';
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));

    const watchedSet = new Set<string>();
    if (trainIdsParam) {
      for (const rawId of trainIdsParam.split(',')) {
        const cleanId = sanitizeText(rawId, 64);
        if (cleanId) watchedSet.add(cleanId);
      }
    } else {
      for (const fav of db.favorites) {
        if (fav.ownerKey === ownerKey) watchedSet.add(fav.trainId);
      }
      for (const al of db.alerts) {
        if (al.ownerKey === ownerKey && al.isActive) watchedSet.add(al.trainId);
      }
    }

    const stationMap = new Map(db.stations.map((s) => [s.id, s]));
    const staleMins = db.trackingSources[0]?.staleThresholdMinutes || 15;
    const newlyDetectedEvents: RailwayStatusEvent[] = [];

    const watchedTrains: RailwayWatchedTrainSnapshot[] = [];
    for (const train of db.trains) {
      if (!watchedSet.has(train.id)) continue;
      const rawPos = db.livePositions[train.id];
      const evaluated = evaluateLivePosition(train, rawPos, staleMins);

      // Detect passive STALE_DATA transition once per stale timestamp
      if (
        rawPos &&
        rawPos.trackingState !== 'STALE_DATA' &&
        rawPos.trackingState !== 'DATA_UNAVAILABLE' &&
        evaluated.trackingState === 'STALE_DATA'
      ) {
        const alreadyLogged = db.statusEvents.some(
          (ev) =>
            ev.trainId === train.id &&
            ev.eventType === 'stale_or_unavailable' &&
            ev.newState === 'STALE_DATA' &&
            rawPos.lastUpdatedAt &&
            ev.createdAt >= rawPos.lastUpdatedAt
        );
        if (!alreadyLogged) {
          const ev = detectTrainPositionChangeEvent({
            train,
            stationsMap: stationMap,
            prevPos: rawPos,
            nextPos: evaluated,
          });
          if (ev) newlyDetectedEvents.push(ev);
        }
      }

      const currSt = evaluated.currentStationId ? stationMap.get(evaluated.currentStationId) || null : null;
      const nextSt = evaluated.nextStationId ? stationMap.get(evaluated.nextStationId) || null : null;

      watchedTrains.push({
        trainId: train.id,
        trainNumber: train.trainNumber,
        nameBn: train.nameBn,
        nameEn: train.nameEn,
        trackingState: evaluated.trackingState,
        trackingAvailable: evaluated.trackingAvailable,
        delayMinutes: evaluated.delayMinutes,
        currentStationId: evaluated.currentStationId,
        currentStationNameBn: currSt?.nameBn || null,
        currentStationNameEn: currSt?.nameEn || null,
        nextStationId: evaluated.nextStationId,
        nextStationNameBn: nextSt?.nameBn || null,
        nextStationNameEn: nextSt?.nameEn || null,
        lastReportedLocation: evaluated.lastReportedLocation,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        lastUpdatedAt: evaluated.lastUpdatedAt,
      });
    }

    let eventsPool = db.statusEvents;
    if (newlyDetectedEvents.length > 0) {
      eventsPool = [...newlyDetectedEvents, ...db.statusEvents].slice(0, 400);
      saveRailwayDb({ ...db, statusEvents: eventsPool });
      emitRailwayStatusEvents(newlyDetectedEvents);
    }

    const sinceMs = sinceParam && !Number.isNaN(Date.parse(sinceParam)) ? Date.parse(sinceParam) : null;

    const matchingEvents = eventsPool
      .filter((ev) => {
        if (sinceMs !== null && Date.parse(ev.createdAt) <= sinceMs) {
          return false;
        }
        if (ev.trainId === null) {
          return includeNotices;
        }
        return watchedSet.size === 0 ? true : watchedSet.has(ev.trainId);
      })
      .slice(0, limit);

    res.json({
      success: true,
      serverTime: new Date().toISOString(),
      watchedTrainIds: Array.from(watchedSet),
      watchedTrains,
      events: matchingEvents,
    });
  });

  // GET /api/railway/notifications/stream (Server-Sent Events for instant push notifications)
  router.get('/notifications/stream', (req: Request, res: Response) => {
    const ownerKey = getOwnerKey(req);
    const trainIdsParam = sanitizeText(req.query.trainIds, 1200);
    const includeNotices = req.query.includeNotices !== 'false';

    const resolveWatchedSet = (): Set<string> => {
      if (trainIdsParam) {
        return new Set(
          trainIdsParam
            .split(',')
            .map((id) => sanitizeText(id, 64))
            .filter(Boolean)
        );
      }
      const db = getRailwayDb();
      const set = new Set<string>();
      for (const fav of db.favorites) {
        if (fav.ownerKey === ownerKey) set.add(fav.trainId);
      }
      for (const al of db.alerts) {
        if (al.ownerKey === ownerKey && al.isActive) set.add(al.trainId);
      }
      return set;
    };

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof res.flushHeaders === 'function') {
      res.flushHeaders();
    }

    res.write(
      `event: connected\ndata: ${JSON.stringify({ serverTime: new Date().toISOString() })}\n\n`
    );

    const unsubscribe = subscribeRailwayEvents((ev) => {
      const watchedSet = resolveWatchedSet();
      const matches =
        ev.trainId === null
          ? includeNotices
          : watchedSet.size === 0 || watchedSet.has(ev.trainId);
      if (!matches) return;
      res.write(`event: status_change\ndata: ${JSON.stringify(ev)}\n\n`);
    });

    const keepAliveTimer = setInterval(() => {
      res.write(`: ping ${Date.now()}\n\n`);
    }, 25_000);

    req.on('close', () => {
      clearInterval(keepAliveTimer);
      unsubscribe();
      res.end();
    });
  });

  return router;
}

export function createRailwayAdminRouter(): Router {
  const router = express.Router();
  const provider = new ExternalJsonTrackingProvider();

  // CSRF Origin Check on admin mutating routes
  router.use((req: Request, res: Response, next) => {
    if (req.method !== 'GET' && !checkAdminCsrfOrigin(req)) {
      res.status(403).json({ success: false, error: 'Cross-origin request rejected.' });
      return;
    }
    next();
  });

  // GET /api/admin/railway/overview
  router.get(
    '/overview',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor', 'analyst']),
    (_req: Request, res: Response) => {
      const db = getRailwayDb();
      res.json({
        success: true,
        lastUpdated: db.lastUpdated,
        trainsCount: db.trains.length,
        stationsCount: db.stations.length,
        routesCount: db.routes.length,
        schedulesCount: db.schedules.length,
        trackingSources: db.trackingSources.map(redactTrackingSource),
        apiLogs: db.apiLogs.slice(0, 40),
        citizenReports: db.citizenReports.slice(0, 60),
        auditLogs: db.auditLogs.slice(0, 60),
        delayReports: db.delayReports.slice(0, 40),
      });
    }
  );

  // POST /api/admin/railway/trains
  router.post(
    '/trains',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    (req: Request, res: Response) => {
      const trainNumber = sanitizeText(req.body?.trainNumber, 16);
      const nameBn = sanitizeText(req.body?.nameBn, 120);
      const nameEn = sanitizeText(req.body?.nameEn, 120);
      const category = sanitizeText(req.body?.category, 20) as TrainCategory;
      const zone = sanitizeText(req.body?.zone, 10) === 'West' ? 'West' : 'East';
      const routeId = sanitizeText(req.body?.routeId, 64);
      const originStationId = sanitizeText(req.body?.originStationId, 64);
      const destinationStationId = sanitizeText(req.body?.destinationStationId, 64);
      const departureTime = sanitizeText(req.body?.departureTime, 10);
      const arrivalTime = sanitizeText(req.body?.arrivalTime, 10);

      if (
        !trainNumber ||
        !nameBn ||
        !nameEn ||
        !['intercity', 'mail', 'commuter', 'local'].includes(category) ||
        !originStationId ||
        !destinationStationId ||
        !/^\d{2}:\d{2}$/.test(departureTime) ||
        !/^\d{2}:\d{2}$/.test(arrivalTime)
      ) {
        res.status(400).json({ success: false, error: 'Missing or invalid required train fields (HH:mm times required).' });
        return;
      }

      const db = getRailwayDb();
      if (db.trains.some((t) => t.trainNumber.toLowerCase() === trainNumber.toLowerCase())) {
        res.status(409).json({ success: false, error: `Train number ${trainNumber} already exists.` });
        return;
      }

      const operatingDays = Array.isArray(req.body?.operatingDays)
        ? req.body.operatingDays.map(Number).filter((d: number) => Number.isInteger(d) && d >= 0 && d <= 6)
        : [0, 1, 2, 3, 4, 5, 6];

      const newTrain: RailwayTrain = {
        id: `tr-${trainNumber.toLowerCase().replace(/[^a-z0-9]/g, '')}-${crypto.randomBytes(2).toString('hex')}`,
        trainNumber,
        pairNumber: sanitizeText(req.body?.pairNumber, 16) || null,
        nameBn,
        nameEn,
        category,
        zone,
        routeId: routeId || db.routes[0]?.id || 'rt-dhaka-ctg',
        originStationId,
        destinationStationId,
        departureTime,
        arrivalTime,
        durationTextBn: sanitizeText(req.body?.durationTextBn, 40) || 'নির্ধারিত সময়সূচি',
        durationTextEn: sanitizeText(req.body?.durationTextEn, 40) || 'Scheduled duration',
        operatingDays: operatingDays.length > 0 ? operatingDays : [0, 1, 2, 3, 4, 5, 6],
        offDayBn: sanitizeText(req.body?.offDayBn, 60) || 'কোনো সাপ্তাহিক ছুটি নেই',
        offDayEn: sanitizeText(req.body?.offDayEn, 60) || 'Daily (No off-day)',
        classesAvailable: Array.isArray(req.body?.classesAvailable)
          ? req.body.classesAvailable.map((c: unknown) => sanitizeText(c, 24)).filter(Boolean)
          : ['S_CHAIR', 'SHOVAN'],
        smsTrackingCode: `TR ${trainNumber}`,
        officialBookingUrl: 'https://eticket.railway.gov.bd/',
        isPopular: Boolean(req.body?.isPopular),
        isActive: true,
        sourceName: sanitizeText(req.body?.sourceName, 120) || 'Bangladesh Railway Official Portal',
        sourceUrl: sanitizeText(req.body?.sourceUrl, 240) || 'https://railway.gov.bd/',
        verificationStatus: 'officially_verified',
        lastUpdatedAt: new Date().toISOString(),
      };

      const nextDb = appendRailwayAudit(
        {
          ...db,
          trains: [newTrain, ...db.trains],
          schedules: [
            {
              id: `sch-${newTrain.id}`,
              trainId: newTrain.id,
              direction: 'up',
              effectiveFrom: new Date().toISOString().slice(0, 10),
              effectiveTo: null,
              operatingDays: newTrain.operatingDays,
              notesBn: `অফিশিয়াল সময়সূচি। ছুটি: ${newTrain.offDayBn}।`,
              notesEn: `Schedule-based timetable. Off-day: ${newTrain.offDayEn}.`,
              sourceName: newTrain.sourceName,
              sourceUrl: newTrain.officialBookingUrl,
              verificationStatus: 'schedule_based',
              lastUpdatedAt: newTrain.lastUpdatedAt,
            },
            ...db.schedules,
          ],
        },
        { username: req.user!.username, role: req.user!.role },
        'CREATE_TRAIN',
        'train',
        newTrain.id,
        `Added verified train ${newTrain.nameEn} (${newTrain.trainNumber})`
      );

      saveRailwayDb(nextDb);
      recordAuditLog(
        { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
        'RAILWAY_TRAIN_CREATED',
        `trains/${newTrain.id}`,
        'success',
        req.ip || '127.0.0.1',
        `Created train ${newTrain.trainNumber}`
      );

      res.status(201).json({ success: true, train: enrichTrain(newTrain, nextDb) });
    }
  );

  // PUT /api/admin/railway/trains/:id
  router.put(
    '/trains/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    (req: Request, res: Response) => {
      const idParam = sanitizeText(req.params.id, 64);
      const db = getRailwayDb();
      const idx = db.trains.findIndex((t) => t.id === idParam);
      if (idx < 0) {
        res.status(404).json({ success: false, error: 'Train not found.' });
        return;
      }

      const current = db.trains[idx];
      const updated: RailwayTrain = {
        ...current,
        nameBn: sanitizeText(req.body?.nameBn, 120) || current.nameBn,
        nameEn: sanitizeText(req.body?.nameEn, 120) || current.nameEn,
        departureTime:
          typeof req.body?.departureTime === 'string' && /^\d{2}:\d{2}$/.test(req.body.departureTime)
            ? req.body.departureTime
            : current.departureTime,
        arrivalTime:
          typeof req.body?.arrivalTime === 'string' && /^\d{2}:\d{2}$/.test(req.body.arrivalTime)
            ? req.body.arrivalTime
            : current.arrivalTime,
        offDayBn: sanitizeText(req.body?.offDayBn, 60) || current.offDayBn,
        offDayEn: sanitizeText(req.body?.offDayEn, 60) || current.offDayEn,
        isActive: typeof req.body?.isActive === 'boolean' ? req.body.isActive : current.isActive,
        verificationStatus:
          (['officially_verified', 'schedule_based', 'needs_review'].includes(req.body?.verificationStatus)
            ? req.body.verificationStatus
            : current.verificationStatus) as VerificationStatus,
        lastUpdatedAt: new Date().toISOString(),
      };

      const nextTrains = [...db.trains];
      nextTrains[idx] = updated;

      const scheduleEvent = createScheduleChangeEvent({
        prevTrain: current,
        nextTrain: updated,
      });

      const nextDb = appendRailwayAudit(
        {
          ...db,
          trains: nextTrains,
          statusEvents: scheduleEvent
            ? [scheduleEvent, ...db.statusEvents].slice(0, 400)
            : db.statusEvents,
        },
        { username: req.user!.username, role: req.user!.role },
        'UPDATE_TRAIN',
        'train',
        updated.id,
        `Updated train ${updated.nameEn} (${updated.trainNumber})`
      );

      saveRailwayDb(nextDb);
      if (scheduleEvent) {
        emitRailwayStatusEvents([scheduleEvent]);
      }
      res.json({ success: true, train: enrichTrain(updated, nextDb) });
    }
  );

  // DELETE /api/admin/railway/trains/:id
  router.delete(
    '/trains/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    (req: Request, res: Response) => {
      const idParam = sanitizeText(req.params.id, 64);
      const db = getRailwayDb();
      const target = db.trains.find((t) => t.id === idParam);
      if (!target) {
        res.status(404).json({ success: false, error: 'Train not found.' });
        return;
      }

      const nextDb = appendRailwayAudit(
        {
          ...db,
          trains: db.trains.filter((t) => t.id !== idParam),
          schedules: db.schedules.filter((s) => s.trainId !== idParam),
        },
        { username: req.user!.username, role: req.user!.role },
        'DELETE_TRAIN',
        'train',
        idParam,
        `Deleted train ${target.nameEn} (${target.trainNumber})`
      );
      saveRailwayDb(nextDb);
      res.json({ success: true });
    }
  );

  // POST /api/admin/railway/stations
  router.post(
    '/stations',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    (req: Request, res: Response) => {
      const code = sanitizeText(req.body?.code, 16).toUpperCase();
      const nameBn = sanitizeText(req.body?.nameBn, 120);
      const nameEn = sanitizeText(req.body?.nameEn, 120);
      const districtBn = sanitizeText(req.body?.districtBn, 64);
      const districtEn = sanitizeText(req.body?.districtEn, 64);
      const divisionBn = sanitizeText(req.body?.divisionBn, 64);
      const divisionEn = sanitizeText(req.body?.divisionEn, 64);
      const lat = req.body?.latitude !== undefined && req.body?.latitude !== null ? Number(req.body.latitude) : null;
      const lng = req.body?.longitude !== undefined && req.body?.longitude !== null ? Number(req.body.longitude) : null;

      if (!code || !nameBn || !nameEn || !districtEn || !divisionEn) {
        res.status(400).json({ success: false, error: 'Required station metadata missing.' });
        return;
      }

      if (lat !== null && (!Number.isFinite(lat) || lat < 20.3 || lat > 26.8)) {
        res.status(400).json({ success: false, error: 'Latitude must fall within verified Bangladesh bounds (20.3 - 26.8).' });
        return;
      }
      if (lng !== null && (!Number.isFinite(lng) || lng < 87.9 || lng > 92.9)) {
        res.status(400).json({ success: false, error: 'Longitude must fall within verified Bangladesh bounds (87.9 - 92.9).' });
        return;
      }

      const db = getRailwayDb();
      if (db.stations.some((s) => s.code.toUpperCase() === code)) {
        res.status(409).json({ success: false, error: `Station code ${code} already exists.` });
        return;
      }

      const station: RailwayStation = {
        id: `st-${code.toLowerCase()}`,
        code,
        nameBn,
        nameEn,
        districtBn: districtBn || districtEn,
        districtEn,
        divisionBn: divisionBn || divisionEn,
        divisionEn,
        latitude: lat,
        longitude: lng,
        isJunction: Boolean(req.body?.isJunction),
        zone: sanitizeText(req.body?.zone, 10) === 'West' ? 'West' : 'East',
        facilitiesBn: Array.isArray(req.body?.facilitiesBn) ? req.body.facilitiesBn : ['টিকিট কাউন্টার'],
        facilitiesEn: Array.isArray(req.body?.facilitiesEn) ? req.body.facilitiesEn : ['Ticket Counter'],
        sourceName: sanitizeText(req.body?.sourceName, 120) || 'Bangladesh Railway Official Portal',
        sourceUrl: sanitizeText(req.body?.sourceUrl, 240) || 'https://railway.gov.bd/',
        verificationStatus: 'officially_verified',
        lastUpdatedAt: new Date().toISOString(),
      };

      const nextDb = appendRailwayAudit(
        { ...db, stations: [station, ...db.stations] },
        { username: req.user!.username, role: req.user!.role },
        'CREATE_STATION',
        'station',
        station.id,
        `Added station ${station.nameEn} (${station.code})`
      );
      saveRailwayDb(nextDb);
      res.status(201).json({ success: true, station });
    }
  );

  // PUT /api/admin/railway/tracking-sources/:id
  router.put(
    '/tracking-sources/:id',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    (req: Request, res: Response) => {
      const idParam = sanitizeText(req.params.id, 64);
      const db = getRailwayDb();
      const idx = db.trackingSources.findIndex((s) => s.id === idParam);
      if (idx < 0) {
        res.status(404).json({ success: false, error: 'Tracking source not found.' });
        return;
      }

      const endpointRaw = typeof req.body?.endpointUrl === 'string' ? req.body.endpointUrl.trim() : db.trackingSources[idx].endpointUrl;
      const ssrfCheck = validateExternalUrlSsrf(endpointRaw);
      if (!ssrfCheck.valid) {
        res.status(400).json({ success: false, error: ssrfCheck.reason || 'Endpoint URL rejected by SSRF security policy.' });
        return;
      }

      const current = db.trackingSources[idx];
      const nextApiKey =
        typeof req.body?.apiKey === 'string' && req.body.apiKey.trim().length > 0
          ? req.body.apiKey.trim()
          : req.body?.clearApiKey === true
            ? undefined
            : current.apiKeySecret;

      const updatedSource = {
        ...current,
        name: sanitizeText(req.body?.name, 140) || current.name,
        endpointUrl: ssrfCheck.normalizedUrl ?? current.endpointUrl,
        authHeaderName: sanitizeText(req.body?.authHeaderName, 64) || current.authHeaderName,
        pollIntervalSeconds:
          typeof req.body?.pollIntervalSeconds === 'number' && req.body.pollIntervalSeconds >= 15
            ? Math.min(3600, Math.round(req.body.pollIntervalSeconds))
            : current.pollIntervalSeconds,
        staleThresholdMinutes:
          typeof req.body?.staleThresholdMinutes === 'number' && req.body.staleThresholdMinutes >= 1
            ? Math.min(180, Math.round(req.body.staleThresholdMinutes))
            : current.staleThresholdMinutes,
        isEnabled: typeof req.body?.isEnabled === 'boolean' ? req.body.isEnabled : current.isEnabled,
        apiKeySecret: nextApiKey,
        hasApiKeyConfigured: Boolean(nextApiKey),
        healthStatus:
          (typeof req.body?.isEnabled === 'boolean' ? req.body.isEnabled : current.isEnabled) &&
          (ssrfCheck.normalizedUrl || current.endpointUrl)
            ? ('degraded' as const)
            : ('unconfigured' as const),
      };

      const nextSources = [...db.trackingSources];
      nextSources[idx] = updatedSource;

      const nextDb = appendRailwayAudit(
        { ...db, trackingSources: nextSources },
        { username: req.user!.username, role: req.user!.role },
        'UPDATE_TRACKING_SOURCE',
        'tracking_source',
        updatedSource.id,
        `Updated telemetry gateway configuration (${updatedSource.isEnabled ? 'enabled' : 'disabled'})`
      );
      saveRailwayDb(nextDb);

      res.json({ success: true, source: redactTrackingSource(updatedSource) });
    }
  );

  // POST /api/admin/railway/tracking-sources/:id/sync
  router.post(
    '/tracking-sources/:id/sync',
    requireAuth,
    requireRole(['super_admin', 'admin']),
    async (req: Request, res: Response) => {
      if (!checkRailwayRateLimit(`sync:${req.user!.userId}`, 12, 60_000)) {
        res.status(429).json({ success: false, error: 'Telemetry sync rate limit reached.' });
        return;
      }

      const idParam = sanitizeText(req.params.id, 64);
      const db = getRailwayDb();
      const idx = db.trackingSources.findIndex((s) => s.id === idParam);
      if (idx < 0) {
        res.status(404).json({ success: false, error: 'Tracking source not found.' });
        return;
      }

      const source = db.trackingSources[idx];
      const result = await provider.sync(source, db.trains);
      const nowIso = new Date().toISOString();

      const nextSources = [...db.trackingSources];
      nextSources[idx] = {
        ...source,
        healthStatus: result.healthStatus,
        lastSyncAt: nowIso,
        lastSuccessAt: result.success ? nowIso : source.lastSuccessAt,
        lastErrorMessage: result.success ? null : result.message,
      };

      const nextPositions = { ...db.livePositions };
      const newHistoryItems: RailwayTrackingHistoryItem[] = [];
      const emittedEvents: RailwayStatusEvent[] = [];
      const trainMap = new Map(db.trains.map((t) => [t.id, t]));
      const stationMap = new Map(db.stations.map((s) => [s.id, s]));

      for (const pos of result.positions) {
        const prevPos = db.livePositions[pos.trainId];
        nextPositions[pos.trainId] = pos;
        const trainObj = trainMap.get(pos.trainId);
        if (trainObj) {
          const ev = detectTrainPositionChangeEvent({
            train: trainObj,
            stationsMap: stationMap,
            prevPos,
            nextPos: pos,
          });
          if (ev) emittedEvents.push(ev);
        }
        newHistoryItems.push({
          id: `hist-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
          trainId: pos.trainId,
          stationId: pos.currentStationId,
          trackingState: pos.trackingState,
          latitude: pos.latitude,
          longitude: pos.longitude,
          delayMinutes: pos.delayMinutes,
          progressPercentage: pos.progressPercentage,
          reportedLocationText: pos.lastReportedLocation || 'Telemetry Sync Report',
          sourceName: pos.sourceName,
          sourceUrl: pos.sourceUrl,
          reportedAt: pos.lastUpdatedAt || nowIso,
          recordedAt: nowIso,
          verificationStatus: 'provider_reported',
        });
      }

      const nextDb = appendRailwayAudit(
        {
          ...db,
          trackingSources: nextSources,
          livePositions: nextPositions,
          trackingHistory: [...newHistoryItems, ...db.trackingHistory].slice(0, 500),
          delayReports: [...result.delayReports, ...db.delayReports].slice(0, 300),
          apiLogs: [result.apiLog, ...db.apiLogs].slice(0, 200),
          statusEvents:
            emittedEvents.length > 0
              ? [...emittedEvents, ...db.statusEvents].slice(0, 400)
              : db.statusEvents,
        },
        { username: req.user!.username, role: req.user!.role },
        'SYNC_TRACKING_SOURCE',
        'tracking_source',
        source.id,
        result.message
      );
      saveRailwayDb(nextDb);
      if (emittedEvents.length > 0) {
        emitRailwayStatusEvents(emittedEvents);
      }

      res.json({
        success: result.success,
        message: result.message,
        syncedPositionsCount: result.positions.length,
        source: redactTrackingSource(nextSources[idx]),
        apiLog: result.apiLog,
      });
    }
  );

  // POST /api/admin/railway/tracking/report (verified ops update or reset to unavailable)
  router.post(
    '/tracking/report',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    (req: Request, res: Response) => {
      const trainId = sanitizeText(req.body?.trainId, 64);
      const trackingState = sanitizeText(req.body?.trackingState, 32).toUpperCase() as TrackingState;
      const currentStationId = sanitizeText(req.body?.currentStationId, 64) || null;
      const nextStationId = sanitizeText(req.body?.nextStationId, 64) || null;
      const lastReportedLocation = sanitizeText(req.body?.lastReportedLocation, 160) || null;
      const sourceName = sanitizeText(req.body?.sourceName, 140);
      const sourceUrl = sanitizeText(req.body?.sourceUrl, 240);
      const clearToUnavailable = Boolean(req.body?.clearToUnavailable);

      const db = getRailwayDb();
      const train = db.trains.find((t) => t.id === trainId);
      if (!train) {
        res.status(404).json({ success: false, error: 'Train not found.' });
        return;
      }

      if (clearToUnavailable || trackingState === 'DATA_UNAVAILABLE') {
        const prevPos = db.livePositions[train.id];
        const nextPositions = { ...db.livePositions };
        const unavailablePos = buildUnavailableLivePosition(train);
        nextPositions[train.id] = unavailablePos;
        const stationMap = new Map(db.stations.map((s) => [s.id, s]));
        const resetEvent = detectTrainPositionChangeEvent({
          train,
          stationsMap: stationMap,
          prevPos,
          nextPos: unavailablePos,
        });
        const nextDb = appendRailwayAudit(
          {
            ...db,
            livePositions: nextPositions,
            statusEvents: resetEvent
              ? [resetEvent, ...db.statusEvents].slice(0, 400)
              : db.statusEvents,
          },
          { username: req.user!.username, role: req.user!.role },
          'RESET_TRACKING_UNAVAILABLE',
          'train',
          train.id,
          `Cleared telemetry for ${train.trainNumber} to DATA_UNAVAILABLE`
        );
        saveRailwayDb(nextDb);
        if (resetEvent) {
          emitRailwayStatusEvents([resetEvent]);
        }
        res.json({ success: true, livePosition: nextPositions[train.id] });
        return;
      }

      if (!sourceName || !sourceUrl) {
        res.status(400).json({
          success: false,
          error: 'Source name and verifiable source URL are mandatory for verified telemetry reporting.',
        });
        return;
      }

      const lat =
        req.body?.latitude !== undefined && req.body?.latitude !== null && req.body?.latitude !== ''
          ? Number(req.body.latitude)
          : null;
      const lng =
        req.body?.longitude !== undefined && req.body?.longitude !== null && req.body?.longitude !== ''
          ? Number(req.body.longitude)
          : null;

      if (lat !== null && (!Number.isFinite(lat) || lat < 20.3 || lat > 26.8)) {
        res.status(400).json({ success: false, error: 'Invalid latitude outside Bangladesh bounds.' });
        return;
      }
      if (lng !== null && (!Number.isFinite(lng) || lng < 87.9 || lng > 92.9)) {
        res.status(400).json({ success: false, error: 'Invalid longitude outside Bangladesh bounds.' });
        return;
      }

      const delayMinutes =
        req.body?.delayMinutes !== undefined && req.body?.delayMinutes !== null && req.body?.delayMinutes !== ''
          ? Math.max(0, Math.round(Number(req.body.delayMinutes)))
          : null;

      const progressPercentage =
        req.body?.progressPercentage !== undefined && req.body?.progressPercentage !== null && req.body?.progressPercentage !== ''
          ? Math.max(0, Math.min(100, Math.round(Number(req.body.progressPercentage))))
          : null;

      const reportedAt =
        typeof req.body?.reportedAt === 'string' && !Number.isNaN(Date.parse(req.body.reportedAt))
          ? req.body.reportedAt
          : new Date().toISOString();

      const nowIso = new Date().toISOString();
      const position: RailwayLivePosition = {
        trainId: train.id,
        trackingState: (['LIVE', 'DELAYED', 'ON_TIME', 'APPROACHING_STATION', 'AT_STATION'].includes(trackingState)
          ? trackingState
          : 'LIVE') as TrackingState,
        latitude: lat,
        longitude: lng,
        currentStationId,
        nextStationId,
        lastReportedLocation,
        estimatedArrival: sanitizeText(req.body?.estimatedArrival, 32) || null,
        estimatedDeparture: sanitizeText(req.body?.estimatedDeparture, 32) || null,
        delayMinutes,
        progressPercentage,
        directionBearing: null,
        speedKmh: null,
        trackingAvailable: true,
        isStale: false,
        reliabilityLabel: 'Officially Verified',
        sourceId: 'ops-manual',
        sourceName,
        sourceUrl,
        fetchedAt: nowIso,
        lastUpdatedAt: reportedAt,
        unavailableReasonBn: '',
        unavailableReasonEn: '',
      };

      const historyItem: RailwayTrackingHistoryItem = {
        id: `hist-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        trainId: train.id,
        stationId: currentStationId,
        trackingState: position.trackingState,
        latitude: lat,
        longitude: lng,
        delayMinutes,
        progressPercentage,
        reportedLocationText: lastReportedLocation || 'Verified Operational Report',
        sourceName,
        sourceUrl,
        reportedAt,
        recordedAt: nowIso,
        verificationStatus: 'officially_verified',
      };

      const nextDelays = [...db.delayReports];
      if (delayMinutes !== null && currentStationId) {
        const delayEntry: RailwayDelayReport = {
          id: `dly-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
          trainId: train.id,
          stationId: currentStationId,
          scheduledArrival: sanitizeText(req.body?.scheduledArrival, 20) || train.arrivalTime,
          estimatedArrival: position.estimatedArrival,
          actualArrival: sanitizeText(req.body?.actualArrival, 20) || null,
          delayMinutes,
          reasonBn: sanitizeText(req.body?.delayReasonBn, 240) || 'অফিশিয়াল অপারেশন আপডেট',
          reasonEn: sanitizeText(req.body?.delayReasonEn, 240) || 'Verified operational delay report',
          reportedAt,
          sourceName,
          sourceUrl,
          verificationStatus: 'officially_verified',
        };
        nextDelays.unshift(delayEntry);
      }

      const staleMins = db.trackingSources[0]?.staleThresholdMinutes || 15;
      const prevPos = db.livePositions[train.id];
      const evaluated = evaluateLivePosition(train, position, staleMins);
      const stationMap = new Map(db.stations.map((s) => [s.id, s]));
      const statusEvent = detectTrainPositionChangeEvent({
        train,
        stationsMap: stationMap,
        prevPos,
        nextPos: evaluated,
      });

      const nextDb = appendRailwayAudit(
        {
          ...db,
          livePositions: { ...db.livePositions, [train.id]: evaluated },
          trackingHistory: [historyItem, ...db.trackingHistory].slice(0, 500),
          delayReports: nextDelays.slice(0, 300),
          statusEvents: statusEvent
            ? [statusEvent, ...db.statusEvents].slice(0, 400)
            : db.statusEvents,
        },
        { username: req.user!.username, role: req.user!.role },
        'RECORD_VERIFIED_TELEMETRY',
        'train',
        train.id,
        `Recorded ${evaluated.trackingState} status for ${train.trainNumber} from ${sourceName}`
      );
      saveRailwayDb(nextDb);
      if (statusEvent) {
        emitRailwayStatusEvents([statusEvent]);
      }

      res.json({ success: true, livePosition: evaluated, statusEvent });
    }
  );

  // POST /api/admin/railway/notices
  router.post(
    '/notices',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    (req: Request, res: Response) => {
      const titleBn = sanitizeText(req.body?.titleBn, 200);
      const titleEn = sanitizeText(req.body?.titleEn, 200);
      const summaryBn = sanitizeText(req.body?.summaryBn, 800);
      const summaryEn = sanitizeText(req.body?.summaryEn, 800);
      const noticeType = sanitizeText(req.body?.noticeType, 32) as RailwayNotice['noticeType'];
      const severity = sanitizeText(req.body?.severity, 16) as RailwayNotice['severity'];

      if (!titleBn || !titleEn || !summaryBn || !summaryEn) {
        res.status(400).json({ success: false, error: 'Bilingual title and summary are required.' });
        return;
      }

      const notice: RailwayNotice = {
        id: `ntc-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        titleBn,
        titleEn,
        summaryBn,
        summaryEn,
        noticeType: ['schedule_change', 'special_train', 'interruption', 'ticketing_advisory', 'safety'].includes(noticeType)
          ? noticeType
          : 'schedule_change',
        severity: ['info', 'warning', 'critical'].includes(severity) ? severity : 'info',
        publishedAt: new Date().toISOString(),
        expiresAt: null,
        sourceName: sanitizeText(req.body?.sourceName, 140) || 'Bangladesh Railway Official Portal',
        sourceUrl: sanitizeText(req.body?.sourceUrl, 240) || 'https://railway.gov.bd/',
        verificationStatus: 'officially_verified',
        isActive: true,
      };

      const db = getRailwayDb();
      const noticeEvent = createNoticeStatusEvent(notice);
      const nextDb = appendRailwayAudit(
        {
          ...db,
          notices: [notice, ...db.notices],
          statusEvents: [noticeEvent, ...db.statusEvents].slice(0, 400),
        },
        { username: req.user!.username, role: req.user!.role },
        'PUBLISH_NOTICE',
        'notice',
        notice.id,
        `Published railway notice: ${notice.titleEn}`
      );
      saveRailwayDb(nextDb);
      emitRailwayStatusEvents([noticeEvent]);

      res.status(201).json({ success: true, notice });
    }
  );

  // PUT /api/admin/railway/reports/:id
  router.put(
    '/reports/:id',
    requireAuth,
    requireRole(['super_admin', 'admin', 'editor']),
    (req: Request, res: Response) => {
      const idParam = sanitizeText(req.params.id, 64);
      const status = sanitizeText(req.body?.status, 24) as RailwayCitizenReport['status'];
      const reviewerNotes = sanitizeText(req.body?.reviewerNotes, 300);

      if (!['pending', 'verified_fixed', 'rejected'].includes(status)) {
        res.status(400).json({ success: false, error: 'Invalid report review status.' });
        return;
      }

      const db = getRailwayDb();
      const idx = db.citizenReports.findIndex((r) => r.id === idParam);
      if (idx < 0) {
        res.status(404).json({ success: false, error: 'Citizen report not found.' });
        return;
      }

      const nextReports = [...db.citizenReports];
      nextReports[idx] = {
        ...nextReports[idx],
        status,
        reviewerNotes,
      };

      const nextDb = appendRailwayAudit(
        { ...db, citizenReports: nextReports },
        { username: req.user!.username, role: req.user!.role },
        'MODERATE_CITIZEN_REPORT',
        'citizen_report',
        idParam,
        `Updated report status to ${status}`
      );
      saveRailwayDb(nextDb);

      res.json({ success: true, report: nextReports[idx] });
    }
  );

  return router;
}
