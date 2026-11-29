export type TrainCategory = 'intercity' | 'mail' | 'commuter' | 'local';

export type RailwayZone = 'East' | 'West';

export type TrackingState =
  | 'LIVE'
  | 'DELAYED'
  | 'ON_TIME'
  | 'APPROACHING_STATION'
  | 'AT_STATION'
  | 'DATA_UNAVAILABLE'
  | 'STALE_DATA';

export type VerificationStatus =
  | 'officially_verified'
  | 'provider_reported'
  | 'schedule_based'
  | 'needs_review';

export interface RailwayStation {
  id: string;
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
  zone: RailwayZone;
  facilitiesBn: string[];
  facilitiesEn: string[];
  connectedRoutesCount?: number;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastUpdatedAt: string;
}

export interface RailwayRoute {
  id: string;
  code: string;
  nameBn: string;
  nameEn: string;
  originStationId: string;
  destinationStationId: string;
  zone: RailwayZone;
  distanceKm: number | null;
  corridorNoteBn: string;
  corridorNoteEn: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastUpdatedAt: string;
}

export interface RailwayRouteStation {
  id: string;
  routeId: string;
  trainId: string;
  stationId: string;
  stopOrder: number;
  arrivalTime: string | null; // HH:mm (Asia/Dhaka) or null for origin
  departureTime: string | null; // HH:mm (Asia/Dhaka) or null for destination
  haltMinutes: number;
  distanceFromOriginKm: number | null;
  platformNote: string | null;
}

export interface RailwayTrain {
  id: string;
  trainNumber: string;
  pairNumber: string | null;
  nameBn: string;
  nameEn: string;
  category: TrainCategory;
  zone: RailwayZone;
  routeId: string;
  originStationId: string;
  destinationStationId: string;
  departureTime: string; // HH:mm
  arrivalTime: string; // HH:mm
  durationTextBn: string;
  durationTextEn: string;
  operatingDays: number[]; // 0=Sun..6=Sat
  offDayBn: string;
  offDayEn: string;
  classesAvailable: string[];
  smsTrackingCode: string;
  officialBookingUrl: string;
  isPopular: boolean;
  isActive: boolean;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastUpdatedAt: string;
}

export interface RailwaySchedule {
  id: string;
  trainId: string;
  direction: 'up' | 'down';
  effectiveFrom: string;
  effectiveTo: string | null;
  operatingDays: number[];
  notesBn: string;
  notesEn: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  lastUpdatedAt: string;
}

export interface RailwayTrackingSource {
  id: string;
  name: string;
  providerType: 'official_api' | 'verified_partner_api' | 'manual_ops';
  adapterClass: string;
  endpointUrl: string;
  authHeaderName: string;
  hasApiKeyConfigured: boolean;
  pollIntervalSeconds: number;
  staleThresholdMinutes: number;
  isEnabled: boolean;
  healthStatus: 'healthy' | 'degraded' | 'unavailable' | 'unconfigured';
  lastSyncAt: string | null;
  lastSuccessAt: string | null;
  lastErrorMessage: string | null;
  provenanceNote: string;
}

export interface RailwayLivePosition {
  trainId: string;
  trackingState: TrackingState;
  latitude: number | null;
  longitude: number | null;
  currentStationId: string | null;
  nextStationId: string | null;
  lastReportedLocation: string | null;
  estimatedArrival: string | null;
  estimatedDeparture: string | null;
  delayMinutes: number | null;
  progressPercentage: number | null;
  directionBearing: number | null;
  speedKmh: number | null;
  trackingAvailable: boolean;
  isStale: boolean;
  reliabilityLabel: 'Officially Verified' | 'Provider Reported' | 'Schedule Based' | 'Live Data Unavailable';
  sourceId: string | null;
  sourceName: string;
  sourceUrl: string;
  fetchedAt: string | null;
  lastUpdatedAt: string | null;
  unavailableReasonBn: string;
  unavailableReasonEn: string;
}

export interface RailwayTrackingHistoryItem {
  id: string;
  trainId: string;
  stationId: string | null;
  trackingState: TrackingState;
  latitude: number | null;
  longitude: number | null;
  delayMinutes: number | null;
  progressPercentage: number | null;
  reportedLocationText: string;
  sourceName: string;
  sourceUrl: string;
  reportedAt: string;
  recordedAt: string;
  verificationStatus: VerificationStatus;
}

export interface RailwayDelayReport {
  id: string;
  trainId: string;
  stationId: string;
  scheduledArrival: string;
  estimatedArrival: string | null;
  actualArrival: string | null;
  delayMinutes: number | null;
  reasonBn: string;
  reasonEn: string;
  reportedAt: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
}

export interface RailwayAlert {
  id: string;
  ownerKey: string;
  trainId: string;
  stationId: string | null;
  alertType: 'delay_update' | 'departure_reminder' | 'arrival_notice' | 'platform_change' | 'service_interruption';
  browserPushConsented: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface RailwayNotice {
  id: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  noticeType: 'schedule_change' | 'special_train' | 'interruption' | 'ticketing_advisory' | 'safety';
  severity: 'info' | 'warning' | 'critical';
  publishedAt: string;
  expiresAt: string | null;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  isActive: boolean;
}

export interface RailwaySearchHistoryItem {
  id: string;
  ownerKey: string;
  queryText: string;
  filterCategory: string;
  resultCount: number;
  createdAt: string;
}

export interface RailwayApiLog {
  id: string;
  sourceId: string;
  requestUrl: string;
  httpStatus: number | null;
  outcome: 'success' | 'error' | 'timeout' | 'ssrf_blocked' | 'unconfigured';
  latencyMs: number;
  errorMessage: string | null;
  createdAt: string;
}

export interface RailwayCitizenReport {
  id: string;
  entityType: 'train' | 'station' | 'schedule' | 'delay';
  entityId: string;
  entityTitle: string;
  issueDescription: string;
  suggestedCorrection: string;
  sourceReference: string;
  status: 'pending' | 'verified_fixed' | 'rejected';
  reviewerNotes?: string;
  createdAt: string;
}

export interface RailwayAuditLog {
  id: string;
  actorUsername: string;
  actorRole: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string;
  createdAt: string;
}

export interface RailwayEnrichedTrain extends RailwayTrain {
  route: RailwayRoute | null;
  originStation: RailwayStation | null;
  destinationStation: RailwayStation | null;
  stoppages: Array<RailwayRouteStation & { station: RailwayStation | null }>;
  livePosition: RailwayLivePosition;
}

export interface RailwayRouteWithMeta extends RailwayRoute {
  originStation: RailwayStation | null;
  destinationStation: RailwayStation | null;
  trainsCount: number;
}

export interface RailwayStationBoardItem {
  trainId: string;
  trainNumber: string;
  pairNumber: string | null;
  nameBn: string;
  nameEn: string;
  category: TrainCategory;
  role: 'origin' | 'halt' | 'terminating';
  arrivalTime: string | null;
  departureTime: string | null;
  haltMinutes: number;
  sortTime: string;
  originStationNameBn: string;
  originStationNameEn: string;
  destinationStationNameBn: string;
  destinationStationNameEn: string;
  operatesToday: boolean;
  offDayBn: string;
  offDayEn: string;
}

export type RailwayStatusEventType =
  | 'major_delay'
  | 'delay_update'
  | 'station_update'
  | 'approaching_station'
  | 'live_active'
  | 'schedule_change'
  | 'stale_or_unavailable'
  | 'official_notice';

export interface RailwayStatusEvent {
  id: string;
  trainId: string | null;
  trainNumber: string | null;
  trainNameBn: string | null;
  trainNameEn: string | null;
  eventType: RailwayStatusEventType;
  severity: 'info' | 'warning' | 'critical';
  previousState: TrackingState | null;
  newState: TrackingState | null;
  delayMinutes: number | null;
  previousDelayMinutes: number | null;
  stationId: string | null;
  stationNameBn: string | null;
  stationNameEn: string | null;
  titleBn: string;
  titleEn: string;
  messageBn: string;
  messageEn: string;
  sourceName: string;
  sourceUrl: string;
  createdAt: string;
}

export interface RailwayWatchedTrainSnapshot {
  trainId: string;
  trainNumber: string;
  nameBn: string;
  nameEn: string;
  trackingState: TrackingState;
  trackingAvailable: boolean;
  delayMinutes: number | null;
  currentStationId: string | null;
  currentStationNameBn: string | null;
  currentStationNameEn: string | null;
  nextStationId: string | null;
  nextStationNameBn: string | null;
  nextStationNameEn: string | null;
  lastReportedLocation: string | null;
  departureTime: string;
  arrivalTime: string;
  lastUpdatedAt: string | null;
}

export interface RailwayNotificationFeedResponse {
  success: boolean;
  serverTime: string;
  watchedTrainIds: string[];
  watchedTrains: RailwayWatchedTrainSnapshot[];
  events: RailwayStatusEvent[];
}

export interface RailwayPushPreferences {
  enabled: boolean;
  autoWatchPinned: boolean;
  minDelayThresholdMinutes: number;
  notifyOnDelay: boolean;
  notifyOnStationUpdate: boolean;
  notifyOnStatusRecovery: boolean;
  notifyOnStaleOrUnavailable: boolean;
  notifyOnScheduleChange: boolean;
  notifyOnOfficialNotices: boolean;
  soundEnabled: boolean;
  vibrateEnabled: boolean;
}

export interface RailwayPushInboxItem extends RailwayStatusEvent {
  isRead: boolean;
  deliveredViaBrowserPush: boolean;
}

