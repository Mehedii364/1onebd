import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  RailwayAlert,
  RailwayApiLog,
  RailwayAuditLog,
  RailwayCitizenReport,
  RailwayDelayReport,
  RailwayEnrichedTrain,
  RailwayLivePosition,
  RailwayNotice,
  RailwayRoute,
  RailwayRouteStation,
  RailwaySchedule,
  RailwaySearchHistoryItem,
  RailwayStation,
  RailwayStatusEvent,
  RailwayTrackingHistoryItem,
  RailwayTrackingSource,
  RailwayTrain,
} from '../../src/types/railwayTypes.ts';
import {
  SEED_NOTICES,
  SEED_ROUTES,
  SEED_ROUTE_STATIONS,
  SEED_SCHEDULES,
  SEED_STATIONS,
  SEED_TRACKING_SOURCES,
  SEED_TRAINS,
} from './seedData.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'onebd_railway_db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface RailwayFavorite {
  id: string;
  ownerKey: string;
  trainId: string;
  createdAt: string;
}

export interface StoredTrackingSource extends RailwayTrackingSource {
  apiKeySecret?: string;
}

export const CURRENT_RAILWAY_SEED_VERSION = 2;

export interface RailwayDatabase {
  seedVersion?: number;
  lastUpdated: string;
  stations: RailwayStation[];
  routes: RailwayRoute[];
  routeStations: RailwayRouteStation[];
  trains: RailwayTrain[];
  schedules: RailwaySchedule[];
  trackingSources: StoredTrackingSource[];
  livePositions: Record<string, RailwayLivePosition>;
  trackingHistory: RailwayTrackingHistoryItem[];
  delayReports: RailwayDelayReport[];
  alerts: RailwayAlert[];
  notices: RailwayNotice[];
  favorites: RailwayFavorite[];
  searchHistory: RailwaySearchHistoryItem[];
  apiLogs: RailwayApiLog[];
  citizenReports: RailwayCitizenReport[];
  auditLogs: RailwayAuditLog[];
  statusEvents: RailwayStatusEvent[];
}

function createInitialDb(): RailwayDatabase {
  const envApiUrl = (process.env.RAILWAY_TRACKING_API_URL || '').trim();
  const envApiKey = (process.env.RAILWAY_TRACKING_API_KEY || '').trim();

  const trackingSources: StoredTrackingSource[] = SEED_TRACKING_SOURCES.map((src) => ({
    ...src,
    endpointUrl: envApiUrl || src.endpointUrl,
    hasApiKeyConfigured: Boolean(envApiKey),
    apiKeySecret: envApiKey || undefined,
  }));

  return {
    seedVersion: CURRENT_RAILWAY_SEED_VERSION,
    lastUpdated: new Date().toISOString(),
    stations: SEED_STATIONS,
    routes: SEED_ROUTES,
    routeStations: SEED_ROUTE_STATIONS,
    trains: SEED_TRAINS,
    schedules: SEED_SCHEDULES,
    trackingSources,
    livePositions: {},
    trackingHistory: [],
    delayReports: [],
    alerts: [],
    notices: SEED_NOTICES,
    favorites: [],
    searchHistory: [],
    apiLogs: [],
    citizenReports: [],
    auditLogs: [],
    statusEvents: [],
  };
}

function mergeMissingById<T extends { id: string }>(existing: T[], seedItems: T[]): T[] {
  const seen = new Set(existing.map((item) => item.id));
  const missing = seedItems.filter((item) => !seen.has(item.id));
  return missing.length > 0 ? [...existing, ...missing] : existing;
}

export function getRailwayDb(): RailwayDatabase {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initial = createInitialDb();
      saveRailwayDb(initial);
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<RailwayDatabase>;
    const initial = createInitialDb();

    const baseStations =
      Array.isArray(parsed.stations) && parsed.stations.length > 0 ? parsed.stations : initial.stations;
    const baseRoutes =
      Array.isArray(parsed.routes) && parsed.routes.length > 0 ? parsed.routes : initial.routes;
    const baseRouteStations =
      Array.isArray(parsed.routeStations) && parsed.routeStations.length > 0
        ? parsed.routeStations
        : initial.routeStations;
    const baseTrains =
      Array.isArray(parsed.trains) && parsed.trains.length > 0 ? parsed.trains : initial.trains;
    const baseSchedules =
      Array.isArray(parsed.schedules) && parsed.schedules.length > 0 ? parsed.schedules : initial.schedules;
    const baseNotices =
      Array.isArray(parsed.notices) && parsed.notices.length > 0 ? parsed.notices : initial.notices;

    const needsSeedSync = parsed.seedVersion !== CURRENT_RAILWAY_SEED_VERSION;

    const nextDb: RailwayDatabase = {
      seedVersion: CURRENT_RAILWAY_SEED_VERSION,
      lastUpdated: parsed.lastUpdated || initial.lastUpdated,
      stations: needsSeedSync ? mergeMissingById(baseStations, initial.stations) : baseStations,
      routes: needsSeedSync ? mergeMissingById(baseRoutes, initial.routes) : baseRoutes,
      routeStations: needsSeedSync
        ? mergeMissingById(baseRouteStations, initial.routeStations)
        : baseRouteStations,
      trains: needsSeedSync ? mergeMissingById(baseTrains, initial.trains) : baseTrains,
      schedules: needsSeedSync ? mergeMissingById(baseSchedules, initial.schedules) : baseSchedules,
      trackingSources:
        Array.isArray(parsed.trackingSources) && parsed.trackingSources.length > 0
          ? parsed.trackingSources
          : initial.trackingSources,
      livePositions: parsed.livePositions && typeof parsed.livePositions === 'object' ? parsed.livePositions : {},
      trackingHistory: Array.isArray(parsed.trackingHistory) ? parsed.trackingHistory : [],
      delayReports: Array.isArray(parsed.delayReports) ? parsed.delayReports : [],
      alerts: Array.isArray(parsed.alerts) ? parsed.alerts : [],
      notices: needsSeedSync ? mergeMissingById(baseNotices, initial.notices) : baseNotices,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      searchHistory: Array.isArray(parsed.searchHistory) ? parsed.searchHistory : [],
      apiLogs: Array.isArray(parsed.apiLogs) ? parsed.apiLogs : [],
      citizenReports: Array.isArray(parsed.citizenReports) ? parsed.citizenReports : [],
      auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
      statusEvents: Array.isArray(parsed.statusEvents) ? parsed.statusEvents : [],
    };

    if (needsSeedSync) {
      saveRailwayDb(nextDb);
    }

    return nextDb;
  } catch (err) {
    console.error('[Railway DB] Failed reading database, falling back to verified seed:', err);
    return createInitialDb();
  }
}

export function saveRailwayDb(db: RailwayDatabase): RailwayDatabase {
  const nextDb: RailwayDatabase = {
    ...db,
    lastUpdated: new Date().toISOString(),
  };
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(nextDb, null, 2), 'utf-8');
  fs.renameSync(tmpPath, DB_PATH);
  return nextDb;
}

export function sanitizeText(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export function redactTrackingSource(source: StoredTrackingSource): RailwayTrackingSource {
  const { apiKeySecret, ...safe } = source;
  return {
    ...safe,
    hasApiKeyConfigured: Boolean(apiKeySecret && apiKeySecret.trim().length > 0),
  };
}

export function calculateHaversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function getDhakaWeekdayAndDate(dateStr?: string): { valid: boolean; weekday: number; dateIso: string } {
  if (dateStr && dateStr.trim()) {
    const trimmed = dateStr.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return { valid: false, weekday: 0, dateIso: '' };
    }
    const [y, m, d] = trimmed.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 6, 0, 0));
    if (Number.isNaN(dt.getTime()) || dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
      return { valid: false, weekday: 0, dateIso: '' };
    }
    return { valid: true, weekday: dt.getUTCDay(), dateIso: trimmed };
  }

  // Current Asia/Dhaka (UTC+6)
  const nowUtcMs = Date.now();
  const dhakaMs = nowUtcMs + 6 * 60 * 60 * 1000;
  const dhakaDate = new Date(dhakaMs);
  const yyyy = dhakaDate.getUTCFullYear();
  const mm = String(dhakaDate.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dhakaDate.getUTCDate()).padStart(2, '0');
  return {
    valid: true,
    weekday: dhakaDate.getUTCDay(),
    dateIso: `${yyyy}-${mm}-${dd}`,
  };
}

export function buildUnavailableLivePosition(
  train: RailwayTrain,
  reasonBn?: string,
  reasonEn?: string
): RailwayLivePosition {
  return {
    trainId: train.id,
    trackingState: 'DATA_UNAVAILABLE',
    latitude: null,
    longitude: null,
    currentStationId: null,
    nextStationId: null,
    lastReportedLocation: null,
    estimatedArrival: null,
    estimatedDeparture: null,
    delayMinutes: null,
    progressPercentage: null,
    directionBearing: null,
    speedKmh: null,
    trackingAvailable: false,
    isStale: false,
    reliabilityLabel: 'Live Data Unavailable',
    sourceId: null,
    sourceName: 'Bangladesh Railway Schedule & SMS 16318 Notice',
    sourceUrl: 'https://railway.gov.bd/',
    fetchedAt: null,
    lastUpdatedAt: null,
    unavailableReasonBn:
      reasonBn ||
      `অনুমোদিত লাইভ জিপিএস এপিআই সংযুক্ত না থাকায় এই মুহূর্তে লাইভ অবস্থান অনুপলব্ধ। সময়সূচি দেখানো হচ্ছে অথবা মোবাইল থেকে TR ${train.trainNumber} লিখে 16318 নম্বরে এসএমএস করুন।`,
    unavailableReasonEn:
      reasonEn ||
      `Live GPS telemetry is unavailable because no authorized live tracking feed is active. Showing verified schedule; SMS "TR ${train.trainNumber}" to 16318 for official SMS status.`,
  };
}

export function evaluateLivePosition(
  train: RailwayTrain,
  rawPos: RailwayLivePosition | undefined,
  staleThresholdMinutes = 15
): RailwayLivePosition {
  if (!rawPos) {
    return buildUnavailableLivePosition(train);
  }

  if (rawPos.trackingState === 'DATA_UNAVAILABLE') {
    return rawPos;
  }

  const refTimeStr = rawPos.lastUpdatedAt || rawPos.fetchedAt;
  if (!refTimeStr) {
    return {
      ...rawPos,
      trackingState: 'STALE_DATA',
      trackingAvailable: false,
      isStale: true,
      unavailableReasonBn: 'টেলিমেট্রি রিপোর্টের সময় অনুপস্থিত হওয়ায় ডেটাটি পুরোনো হিসেবে চিহ্নিত।',
      unavailableReasonEn: 'Telemetry timestamp is missing; marked as stale data.',
    };
  }

  const ageMs = Date.now() - new Date(refTimeStr).getTime();
  const maxAgeMs = Math.max(1, staleThresholdMinutes) * 60 * 1000;
  if (Number.isNaN(ageMs) || ageMs > maxAgeMs) {
    return {
      ...rawPos,
      trackingState: 'STALE_DATA',
      trackingAvailable: false,
      isStale: true,
      unavailableReasonBn: `সর্বশেষ অবস্থান ${staleThresholdMinutes} মিনিটের বেশি পুরোনো হওয়ায় এটি লাইভ নয় (Stale Data)।`,
      unavailableReasonEn: `Last reported position is older than ${staleThresholdMinutes} minutes and is marked as stale data.`,
    };
  }

  return rawPos;
}

export function enrichTrain(train: RailwayTrain, db: RailwayDatabase): RailwayEnrichedTrain {
  const stationMap = new Map(db.stations.map((s) => [s.id, s]));
  const route = db.routes.find((r) => r.id === train.routeId) || null;
  const originStation = stationMap.get(train.originStationId) || null;
  const destinationStation = stationMap.get(train.destinationStationId) || null;

  const stoppages = db.routeStations
    .filter((rs) => rs.trainId === train.id)
    .sort((a, b) => a.stopOrder - b.stopOrder)
    .map((rs) => ({
      ...rs,
      station: stationMap.get(rs.stationId) || null,
    }));

  const primarySource = db.trackingSources[0];
  const staleMins = primarySource?.staleThresholdMinutes || 15;
  const livePosition = evaluateLivePosition(train, db.livePositions[train.id], staleMins);

  return {
    ...train,
    route,
    originStation,
    destinationStation,
    stoppages,
    livePosition,
  };
}

export function appendRailwayAudit(
  db: RailwayDatabase,
  actor: { username: string; role: string },
  action: string,
  targetType: string,
  targetId: string,
  details: string
): RailwayDatabase {
  const entry: RailwayAuditLog = {
    id: `rwa-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    actorUsername: actor.username,
    actorRole: actor.role,
    action,
    targetType,
    targetId,
    details,
    createdAt: new Date().toISOString(),
  };
  return {
    ...db,
    auditLogs: [entry, ...db.auditLogs].slice(0, 500),
  };
}

// Lightweight sliding-window rate limiter for railway write/sync routes
const rateBuckets = new Map<string, number[]>();

export function checkRailwayRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const windowStart = now - windowMs;
  const hits = (rateBuckets.get(key) || []).filter((ts) => ts > windowStart);
  if (hits.length >= maxRequests) {
    rateBuckets.set(key, hits);
    return false;
  }
  hits.push(now);
  rateBuckets.set(key, hits);
  return true;
}
