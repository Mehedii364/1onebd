import type {
  RailwayAlert,
  RailwayApiLog,
  RailwayAuditLog,
  RailwayCitizenReport,
  RailwayDelayReport,
  RailwayEnrichedTrain,
  RailwayLivePosition,
  RailwayNotice,
  RailwayNotificationFeedResponse,
  RailwayRoute,
  RailwayRouteWithMeta,
  RailwaySchedule,
  RailwaySearchHistoryItem,
  RailwayStation,
  RailwayStationBoardItem,
  RailwayTrackingHistoryItem,
  RailwayTrackingSource,
  RailwayTrain,
  TrackingState,
  TrainCategory,
} from '../types/railwayTypes';

const CLIENT_ID_STORAGE_KEY = 'onebd_railway_client_id_v1';

function getClientId(): string {
  if (typeof window === 'undefined') return 'ssr-client-id';
  try {
    let existing = window.localStorage.getItem(CLIENT_ID_STORAGE_KEY);
    if (!existing || existing.length < 8) {
      existing = `obd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(CLIENT_ID_STORAGE_KEY, existing);
    }
    return existing;
  } catch {
    return 'anonymous-browser';
  }
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set('X-OneBD-Client-Id', getClientId());
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, {
    ...options,
    headers,
    credentials: 'include',
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export interface RailwayOverviewResponse {
  success: boolean;
  lastUpdated: string;
  stats: {
    totalTrains: number;
    intercityTrains: number;
    mailAndCommuterTrains: number;
    totalStations: number;
    totalRoutes: number;
    liveTrackedTrains: number;
    activeNotices: number;
    delayReportsCount: number;
  };
  trackingStatus: {
    liveTrackingConfigured: boolean;
    primarySource: RailwayTrackingSource | null;
    disclaimerBn: string;
    disclaimerEn: string;
  };
  notices: RailwayNotice[];
  popularTrains: RailwayEnrichedTrain[];
}

export interface RailwayStationWithMeta extends RailwayStation {
  connectedTrainsCount: number;
  distanceKm: number | null;
}

export interface RailwayPlannerOption {
  train: RailwayEnrichedTrain;
  boardingStation: RailwayStation;
  alightingStation: RailwayStation;
  boardingTime: string;
  alightingTime: string;
  intermediateStopsCount: number;
  segmentDistanceKm: number | null;
  operatingOnSelectedDate: boolean;
  officialBookingUrl: string;
  availabilityNoteBn: string;
  availabilityNoteEn: string;
}

export interface RailwayPlannerResponse {
  success: boolean;
  journeyDate: string;
  weekday: number;
  fromStation: RailwayStation;
  toStation: RailwayStation;
  operatingTrainsCount: number;
  operatingOptions: RailwayPlannerOption[];
  offDayExcluded: RailwayPlannerOption[];
}

export interface RailwayAdminOverviewResponse {
  success: boolean;
  lastUpdated: string;
  trainsCount: number;
  stationsCount: number;
  routesCount: number;
  schedulesCount: number;
  trackingSources: RailwayTrackingSource[];
  apiLogs: RailwayApiLog[];
  citizenReports: RailwayCitizenReport[];
  auditLogs: RailwayAuditLog[];
  delayReports: RailwayDelayReport[];
}

export const railwayService = {
  getOverview: () => apiFetch<RailwayOverviewResponse>('/api/railway/overview'),

  getTrains: (params?: {
    q?: string;
    category?: TrainCategory | 'all';
    zone?: 'East' | 'West' | 'all';
    from?: string;
    to?: string;
    routeId?: string;
    operatingDay?: string;
  }) => {
    const sp = new URLSearchParams();
    if (params?.q) sp.set('q', params.q);
    if (params?.category && params.category !== 'all') sp.set('category', params.category);
    if (params?.zone && params.zone !== 'all') sp.set('zone', params.zone);
    if (params?.from) sp.set('from', params.from);
    if (params?.to) sp.set('to', params.to);
    if (params?.routeId) sp.set('routeId', params.routeId);
    if (params?.operatingDay) sp.set('operatingDay', params.operatingDay);
    const qs = sp.toString();
    return apiFetch<{ success: boolean; count: number; trains: RailwayEnrichedTrain[] }>(
      `/api/railway/trains${qs ? `?${qs}` : ''}`
    );
  },

  getTrainDetails: (id: string) =>
    apiFetch<{
      success: boolean;
      train: RailwayEnrichedTrain;
      schedules: RailwaySchedule[];
      delayReports: RailwayDelayReport[];
      trackingHistory: RailwayTrackingHistoryItem[];
    }>(`/api/railway/trains/${encodeURIComponent(id)}`),

  getStations: (params?: {
    q?: string;
    division?: string;
    zone?: string;
    junction?: boolean;
    lat?: number;
    lng?: number;
  }) => {
    const sp = new URLSearchParams();
    if (params?.q) sp.set('q', params.q);
    if (params?.division && params.division !== 'all') sp.set('division', params.division);
    if (params?.zone && params.zone !== 'all') sp.set('zone', params.zone);
    if (params?.junction) sp.set('junction', 'true');
    if (typeof params?.lat === 'number' && typeof params?.lng === 'number') {
      sp.set('lat', String(params.lat));
      sp.set('lng', String(params.lng));
    }
    const qs = sp.toString();
    return apiFetch<{ success: boolean; count: number; stations: RailwayStationWithMeta[] }>(
      `/api/railway/stations${qs ? `?${qs}` : ''}`
    );
  },

  getStationDetails: (id: string) =>
    apiFetch<{
      success: boolean;
      station: RailwayStation;
      connectedRoutes: RailwayRoute[];
      connectedTrains: RailwayEnrichedTrain[];
      stationBoard: RailwayStationBoardItem[];
      nearbyStations: Array<RailwayStation & { distanceKm: number }>;
    }>(`/api/railway/stations/${encodeURIComponent(id)}`),

  getRoutes: () =>
    apiFetch<{
      success: boolean;
      count: number;
      routes: RailwayRouteWithMeta[];
    }>('/api/railway/routes'),

  getTracking: (trainId: string) =>
    apiFetch<{
      success: boolean;
      trainId: string;
      trainNumber: string;
      livePosition: RailwayLivePosition;
      history: RailwayTrackingHistoryItem[];
    }>(`/api/railway/tracking/${encodeURIComponent(trainId)}`),

  getDelays: (trainId?: string) => {
    const qs = trainId ? `?trainId=${encodeURIComponent(trainId)}` : '';
    return apiFetch<{
      success: boolean;
      count: number;
      delays: Array<
        RailwayDelayReport & {
          train: RailwayTrain | null;
          station: RailwayStation | null;
        }
      >;
      disclaimerBn: string;
      disclaimerEn: string;
    }>(`/api/railway/delays${qs}`);
  },

  getNotices: () =>
    apiFetch<{ success: boolean; count: number; notices: RailwayNotice[] }>('/api/railway/notices'),

  searchSuggestions: (q: string) =>
    apiFetch<{
      success: boolean;
      suggestions: Array<{
        type: 'train' | 'station';
        id: string;
        code: string;
        titleBn: string;
        titleEn: string;
      }>;
      recentSearches: RailwaySearchHistoryItem[];
    }>(`/api/railway/search?q=${encodeURIComponent(q)}`),

  planJourney: (from: string, to: string, date: string) =>
    apiFetch<RailwayPlannerResponse>(
      `/api/railway/planner?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`
    ),

  getAlerts: () =>
    apiFetch<{
      success: boolean;
      count: number;
      alerts: Array<RailwayAlert & { train: RailwayTrain | null; station: RailwayStation | null }>;
    }>('/api/railway/alerts'),

  getNotificationFeed: (params?: {
    since?: string | null;
    trainIds?: string[];
    includeNotices?: boolean;
    limit?: number;
  }) => {
    const sp = new URLSearchParams();
    if (params?.since) sp.set('since', params.since);
    if (params?.trainIds && params.trainIds.length > 0) {
      sp.set('trainIds', params.trainIds.join(','));
    }
    if (params?.includeNotices !== undefined) {
      sp.set('includeNotices', params.includeNotices ? 'true' : 'false');
    }
    if (params?.limit) sp.set('limit', String(params.limit));
    const qs = sp.toString();
    return apiFetch<RailwayNotificationFeedResponse>(
      `/api/railway/notifications/feed${qs ? `?${qs}` : ''}`
    );
  },

  getNotificationStreamUrl: (params?: { trainIds?: string[]; includeNotices?: boolean }) => {
    const sp = new URLSearchParams();
    if (params?.trainIds && params.trainIds.length > 0) {
      sp.set('trainIds', params.trainIds.join(','));
    }
    if (params?.includeNotices !== undefined) {
      sp.set('includeNotices', params.includeNotices ? 'true' : 'false');
    }
    const qs = sp.toString();
    return `/api/railway/notifications/stream${qs ? `?${qs}` : ''}`;
  },

  createAlert: (payload: {
    trainId: string;
    stationId?: string | null;
    alertType: RailwayAlert['alertType'];
    browserPushConsented: boolean;
  }) =>
    apiFetch<{ success: boolean; alert: RailwayAlert; count: number }>('/api/railway/alerts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteAlert: (id: string) =>
    apiFetch<{ success: boolean }>(`/api/railway/alerts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  getFavorites: () => apiFetch<{ success: boolean; trainIds: string[] }>('/api/railway/favorites'),

  toggleFavorite: (trainId: string) =>
    apiFetch<{ success: boolean; favorited: boolean; trainIds: string[] }>('/api/railway/favorites', {
      method: 'POST',
      body: JSON.stringify({ trainId }),
    }),

  submitReport: (payload: {
    entityType: 'train' | 'station' | 'schedule' | 'delay';
    entityId: string;
    entityTitle: string;
    issueDescription: string;
    suggestedCorrection: string;
    sourceReference: string;
  }) =>
    apiFetch<{ success: boolean; report: RailwayCitizenReport }>('/api/railway/reports', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth & Admin Operations
  getAuthMe: () =>
    apiFetch<{ authenticated: boolean; user?: { userId: string; username: string; role: string; displayName: string } }>(
      '/api/auth/me'
    ),

  loginAuth: (username: string, password: string) =>
    apiFetch<{ success: boolean; user: { id: string; username: string; role: string; displayName: string } }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      }
    ),

  logoutAuth: () => apiFetch<{ success: boolean }>('/api/auth/logout', { method: 'POST' }),

  getAdminOverview: () => apiFetch<RailwayAdminOverviewResponse>('/api/admin/railway/overview'),

  createTrain: (payload: {
    trainNumber: string;
    pairNumber?: string;
    nameBn: string;
    nameEn: string;
    category: TrainCategory;
    zone: 'East' | 'West';
    routeId: string;
    originStationId: string;
    destinationStationId: string;
    departureTime: string;
    arrivalTime: string;
    offDayBn: string;
    offDayEn: string;
    operatingDays: number[];
    sourceName: string;
    sourceUrl: string;
  }) =>
    apiFetch<{ success: boolean; train: RailwayEnrichedTrain }>('/api/admin/railway/trains', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteTrain: (id: string) =>
    apiFetch<{ success: boolean }>(`/api/admin/railway/trains/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  createStation: (payload: {
    code: string;
    nameBn: string;
    nameEn: string;
    districtBn: string;
    districtEn: string;
    divisionBn: string;
    divisionEn: string;
    latitude: number | null;
    longitude: number | null;
    isJunction: boolean;
    zone: 'East' | 'West';
  }) =>
    apiFetch<{ success: boolean; station: RailwayStation }>('/api/admin/railway/stations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateTrackingSource: (
    id: string,
    payload: {
      name?: string;
      endpointUrl?: string;
      authHeaderName?: string;
      apiKey?: string;
      clearApiKey?: boolean;
      pollIntervalSeconds?: number;
      staleThresholdMinutes?: number;
      isEnabled?: boolean;
    }
  ) =>
    apiFetch<{ success: boolean; source: RailwayTrackingSource }>(
      `/api/admin/railway/tracking-sources/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      }
    ),

  syncTrackingSource: (id: string) =>
    apiFetch<{
      success: boolean;
      message: string;
      syncedPositionsCount: number;
      source: RailwayTrackingSource;
      apiLog: RailwayApiLog;
    }>(`/api/admin/railway/tracking-sources/${encodeURIComponent(id)}/sync`, {
      method: 'POST',
    }),

  recordOperationalTelemetry: (payload: {
    trainId: string;
    trackingState: TrackingState;
    currentStationId?: string | null;
    nextStationId?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    delayMinutes?: number | null;
    progressPercentage?: number | null;
    lastReportedLocation?: string;
    estimatedArrival?: string;
    delayReasonBn?: string;
    delayReasonEn?: string;
    sourceName: string;
    sourceUrl: string;
    clearToUnavailable?: boolean;
  }) =>
    apiFetch<{ success: boolean; livePosition: RailwayLivePosition }>('/api/admin/railway/tracking/report', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  createNotice: (payload: {
    titleBn: string;
    titleEn: string;
    summaryBn: string;
    summaryEn: string;
    noticeType: RailwayNotice['noticeType'];
    severity: RailwayNotice['severity'];
    sourceName: string;
    sourceUrl: string;
  }) =>
    apiFetch<{ success: boolean; notice: RailwayNotice }>('/api/admin/railway/notices', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  moderateReport: (id: string, status: 'pending' | 'verified_fixed' | 'rejected', reviewerNotes: string) =>
    apiFetch<{ success: boolean; report: RailwayCitizenReport }>(
      `/api/admin/railway/reports/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify({ status, reviewerNotes }),
      }
    ),
};
