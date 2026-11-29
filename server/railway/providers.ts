import crypto from 'crypto';
import net from 'net';
import type {
  RailwayApiLog,
  RailwayDelayReport,
  RailwayLivePosition,
  RailwayTrain,
  TrackingState,
} from '../../src/types/railwayTypes.ts';
import type { StoredTrackingSource } from './store.ts';

export interface TrackingSyncResult {
  success: boolean;
  message: string;
  positions: RailwayLivePosition[];
  delayReports: RailwayDelayReport[];
  apiLog: RailwayApiLog;
  healthStatus: 'healthy' | 'degraded' | 'unavailable' | 'unconfigured';
}

export interface TrackingProviderInterface {
  readonly adapterName: string;
  sync(source: StoredTrackingSource, trains: RailwayTrain[]): Promise<TrackingSyncResult>;
}

const VALID_TRACKING_STATES: ReadonlySet<TrackingState> = new Set([
  'LIVE',
  'DELAYED',
  'ON_TIME',
  'APPROACHING_STATION',
  'AT_STATION',
  'DATA_UNAVAILABLE',
  'STALE_DATA',
]);

function isPrivateOrBlockedIp(ip: string): boolean {
  const cleaned = ip.replace(/^\[|\]$/g, '').toLowerCase();

  if (
    cleaned === '::1' ||
    cleaned === '::' ||
    cleaned.startsWith('fc') ||
    cleaned.startsWith('fd') ||
    cleaned.startsWith('fe80:')
  ) {
    return true;
  }

  // IPv4-mapped IPv6 e.g. ::ffff:127.0.0.1
  const ipv4 = cleaned.startsWith('::ffff:') ? cleaned.slice(7) : cleaned;
  const parts = ipv4.split('.').map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return false;
  }

  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true; // link-local / cloud metadata 169.254.169.254
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  return false;
}

export function validateExternalUrlSsrf(rawUrl: string): { valid: boolean; reason?: string; normalizedUrl?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, normalizedUrl: '' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'Invalid endpoint URL syntax.' };
  }

  if (parsed.protocol !== 'https:') {
    return {
      valid: false,
      reason: 'Only HTTPS endpoints are permitted for external railway telemetry feeds.',
    };
  }

  if (parsed.username || parsed.password) {
    return { valid: false, reason: 'Embedded credentials in URL are not allowed.' };
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    return { valid: false, reason: 'Loopback, local, and internal metadata hostnames are blocked (SSRF guard).' };
  }

  if (net.isIP(host.replace(/^\[|\]$/g, '')) && isPrivateOrBlockedIp(host)) {
    return { valid: false, reason: 'Private, loopback, or link-local IP addresses are blocked (SSRF guard).' };
  }

  return { valid: true, normalizedUrl: parsed.toString() };
}

function isWithinBangladeshCoords(lat: unknown, lng: unknown): lat is number {
  if (typeof lat !== 'number' || typeof lng !== 'number') return false;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  return lat >= 20.3 && lat <= 26.8 && lng >= 87.9 && lng <= 92.9;
}

export class ExternalJsonTrackingProvider implements TrackingProviderInterface {
  readonly adapterName = 'ExternalJsonTrackingProvider';

  async sync(source: StoredTrackingSource, trains: RailwayTrain[]): Promise<TrackingSyncResult> {
    const startedAt = Date.now();
    const endpoint = (source.endpointUrl || '').trim();

    if (!endpoint || !source.isEnabled) {
      const apiLog: RailwayApiLog = {
        id: `apilog-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        sourceId: source.id,
        requestUrl: endpoint || 'unconfigured',
        httpStatus: null,
        outcome: 'unconfigured',
        latencyMs: Date.now() - startedAt,
        errorMessage: 'No enabled authorized live railway tracking API endpoint is configured.',
        createdAt: new Date().toISOString(),
      };
      return {
        success: false,
        message: 'Live tracking gateway is unconfigured or disabled. Schedule-based data remains active.',
        positions: [],
        delayReports: [],
        apiLog,
        healthStatus: 'unconfigured',
      };
    }

    const ssrfCheck = validateExternalUrlSsrf(endpoint);
    if (!ssrfCheck.valid) {
      const apiLog: RailwayApiLog = {
        id: `apilog-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        sourceId: source.id,
        requestUrl: endpoint,
        httpStatus: null,
        outcome: 'ssrf_blocked',
        latencyMs: Date.now() - startedAt,
        errorMessage: ssrfCheck.reason || 'Blocked by SSRF policy',
        createdAt: new Date().toISOString(),
      };
      return {
        success: false,
        message: ssrfCheck.reason || 'Endpoint URL rejected by SSRF guard.',
        positions: [],
        delayReports: [],
        apiLog,
        healthStatus: 'unavailable',
      };
    }

    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': 'ONEBD-Railway-Telemetry/1.0',
    };
    if (source.apiKeySecret && source.apiKeySecret.trim()) {
      const headerName = (source.authHeaderName || 'Authorization').trim();
      headers[headerName] =
        headerName.toLowerCase() === 'authorization' && !source.apiKeySecret.startsWith('Bearer ')
          ? `Bearer ${source.apiKeySecret}`
          : source.apiKeySecret;
    }

    let response: Response | null = null;
    let lastErr: string | null = null;

    // 1 initial attempt + 1 retry on transient network/5xx failure
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        response = await fetch(ssrfCheck.normalizedUrl!, {
          method: 'GET',
          headers,
          redirect: 'error',
          signal: AbortSignal.timeout(7000),
        });
        if (response.status < 500) break;
        lastErr = `Provider HTTP ${response.status}`;
      } catch (err: any) {
        lastErr = err?.name === 'TimeoutError' ? 'Upstream telemetry request timed out' : err?.message || 'Network failure';
      }
    }

    if (!response) {
      const isTimeout = Boolean(lastErr && lastErr.toLowerCase().includes('timed out'));
      const apiLog: RailwayApiLog = {
        id: `apilog-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        sourceId: source.id,
        requestUrl: ssrfCheck.normalizedUrl!,
        httpStatus: null,
        outcome: isTimeout ? 'timeout' : 'error',
        latencyMs: Date.now() - startedAt,
        errorMessage: lastErr || 'Upstream fetch failed',
        createdAt: new Date().toISOString(),
      };
      return {
        success: false,
        message: apiLog.errorMessage || 'Upstream telemetry provider unreachable.',
        positions: [],
        delayReports: [],
        apiLog,
        healthStatus: 'unavailable',
      };
    }

    if (!response.ok) {
      const apiLog: RailwayApiLog = {
        id: `apilog-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        sourceId: source.id,
        requestUrl: ssrfCheck.normalizedUrl!,
        httpStatus: response.status,
        outcome: 'error',
        latencyMs: Date.now() - startedAt,
        errorMessage: `Provider returned HTTP ${response.status}`,
        createdAt: new Date().toISOString(),
      };
      return {
        success: false,
        message: `Provider responded with HTTP ${response.status}.`,
        positions: [],
        delayReports: [],
        apiLog,
        healthStatus: 'degraded',
      };
    }

    let payload: any;
    try {
      payload = await response.json();
    } catch {
      const apiLog: RailwayApiLog = {
        id: `apilog-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        sourceId: source.id,
        requestUrl: ssrfCheck.normalizedUrl!,
        httpStatus: response.status,
        outcome: 'error',
        latencyMs: Date.now() - startedAt,
        errorMessage: 'Provider returned invalid JSON payload.',
        createdAt: new Date().toISOString(),
      };
      return {
        success: false,
        message: 'Invalid JSON response from tracking provider.',
        positions: [],
        delayReports: [],
        apiLog,
        healthStatus: 'degraded',
      };
    }

    const rawItems: any[] = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.trains)
        ? payload.trains
        : Array.isArray(payload?.data)
          ? payload.data
          : [];

    const trainByNumber = new Map(trains.map((t) => [t.trainNumber.trim(), t]));
    const trainById = new Map(trains.map((t) => [t.id, t]));
    const nowIso = new Date().toISOString();
    const positions: RailwayLivePosition[] = [];
    const delayReports: RailwayDelayReport[] = [];

    for (const item of rawItems) {
      if (!item || typeof item !== 'object') continue;
      const matchedTrain =
        trainById.get(String(item.trainId || '')) || trainByNumber.get(String(item.trainNumber || '').trim());
      if (!matchedTrain) continue;

      const hasCoords = isWithinBangladeshCoords(item.latitude, item.longitude);
      const rawState = String(item.trackingState || (hasCoords ? 'LIVE' : 'DATA_UNAVAILABLE')).toUpperCase() as TrackingState;
      const trackingState: TrackingState = VALID_TRACKING_STATES.has(rawState) ? rawState : 'DATA_UNAVAILABLE';
      const delayMinutes =
        typeof item.delayMinutes === 'number' && Number.isFinite(item.delayMinutes) && item.delayMinutes >= 0
          ? Math.round(item.delayMinutes)
          : null;

      const reportedAt =
        typeof item.lastUpdatedAt === 'string' && !Number.isNaN(Date.parse(item.lastUpdatedAt))
          ? item.lastUpdatedAt
          : nowIso;

      positions.push({
        trainId: matchedTrain.id,
        trackingState,
        latitude: hasCoords ? item.latitude : null,
        longitude: hasCoords ? item.longitude : null,
        currentStationId: typeof item.currentStationId === 'string' ? item.currentStationId : null,
        nextStationId: typeof item.nextStationId === 'string' ? item.nextStationId : null,
        lastReportedLocation:
          typeof item.lastReportedLocation === 'string' ? item.lastReportedLocation.slice(0, 160) : null,
        estimatedArrival: typeof item.estimatedArrival === 'string' ? item.estimatedArrival.slice(0, 32) : null,
        estimatedDeparture: typeof item.estimatedDeparture === 'string' ? item.estimatedDeparture.slice(0, 32) : null,
        delayMinutes,
        progressPercentage:
          typeof item.progressPercentage === 'number' && Number.isFinite(item.progressPercentage)
            ? Math.max(0, Math.min(100, Math.round(item.progressPercentage)))
            : null,
        directionBearing:
          typeof item.directionBearing === 'number' && Number.isFinite(item.directionBearing)
            ? item.directionBearing
            : null,
        speedKmh:
          typeof item.speedKmh === 'number' && Number.isFinite(item.speedKmh) && item.speedKmh >= 0
            ? Math.round(item.speedKmh)
            : null,
        trackingAvailable: trackingState !== 'DATA_UNAVAILABLE' && trackingState !== 'STALE_DATA',
        isStale: trackingState === 'STALE_DATA',
        reliabilityLabel: source.providerType === 'official_api' ? 'Officially Verified' : 'Provider Reported',
        sourceId: source.id,
        sourceName: source.name,
        sourceUrl: ssrfCheck.normalizedUrl!,
        fetchedAt: nowIso,
        lastUpdatedAt: reportedAt,
        unavailableReasonBn: '',
        unavailableReasonEn: '',
      });

      if (delayMinutes !== null && typeof item.currentStationId === 'string' && item.scheduledArrival) {
        delayReports.push({
          id: `dly-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
          trainId: matchedTrain.id,
          stationId: item.currentStationId,
          scheduledArrival: String(item.scheduledArrival),
          estimatedArrival: typeof item.estimatedArrival === 'string' ? item.estimatedArrival : null,
          actualArrival: typeof item.actualArrival === 'string' ? item.actualArrival : null,
          delayMinutes,
          reasonBn: typeof item.delayReasonBn === 'string' ? item.delayReasonBn : 'টেলিমেট্রি প্রোভাইডার কর্তৃক রিপোর্টকৃত।',
          reasonEn: typeof item.delayReasonEn === 'string' ? item.delayReasonEn : 'Reported by telemetry provider.',
          reportedAt,
          sourceName: source.name,
          sourceUrl: ssrfCheck.normalizedUrl!,
          verificationStatus: source.providerType === 'official_api' ? 'officially_verified' : 'provider_reported',
        });
      }
    }

    const apiLog: RailwayApiLog = {
      id: `apilog-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      sourceId: source.id,
      requestUrl: ssrfCheck.normalizedUrl!,
      httpStatus: response.status,
      outcome: 'success',
      latencyMs: Date.now() - startedAt,
      errorMessage: null,
      createdAt: nowIso,
    };

    return {
      success: true,
      message: `Synchronized ${positions.length} train position record(s) from ${source.name}.`,
      positions,
      delayReports,
      apiLog,
      healthStatus: 'healthy',
    };
  }
}
