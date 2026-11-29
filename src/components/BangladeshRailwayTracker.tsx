import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Bell,
  BellRing,
  Bookmark,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FileWarning,
  Filter,
  GitBranch,
  History,
  Info,
  LocateFixed,
  MapPin,
  Navigation,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  TrainFront,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { Language } from '../types';
import type { UseRailwayPushNotificationsResult } from '../hooks/useRailwayPushNotifications';
import type {
  RailwayAlert,
  RailwayDelayReport,
  RailwayEnrichedTrain,
  RailwayNotice,
  RailwayRouteWithMeta,
  RailwaySearchHistoryItem,
  RailwayStation,
  RailwayStationBoardItem,
  RailwayTrackingHistoryItem,
  TrackingState,
  TrainCategory,
} from '../types/railwayTypes';
import {
  railwayService,
  type RailwayOverviewResponse,
  type RailwayPlannerResponse,
  type RailwayStationWithMeta,
} from '../services/railwayService';
import { BangladeshRailwayMap } from './railway/BangladeshRailwayMap';
import { RailwayAdminPanel } from './railway/RailwayAdminPanel';

interface BangladeshRailwayTrackerProps {
  language: Language;
  railwayPush: UseRailwayPushNotificationsResult;
  requestedTrainId?: string | null;
  requestedSection?: TrackerSection | null;
  onRequestedHandled?: () => void;
}

type TrackerSection =
  | 'search'
  | 'tracking'
  | 'planner'
  | 'corridors'
  | 'stations'
  | 'delays'
  | 'alerts'
  | 'admin';

const WEEKDAYS_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getTodayDhakaIso(): string {
  const now = new Date(Date.now() + 6 * 3600 * 1000);
  return now.toISOString().slice(0, 10);
}

function getTrackingStateLabel(state: TrackingState, language: Language): string {
  const map: Record<TrackingState, { bn: string; en: string }> = {
    LIVE: { bn: 'লাইভ অবস্থান', en: 'LIVE' },
    ON_TIME: { bn: 'নির্ধারিত সময়ে', en: 'ON TIME' },
    DELAYED: { bn: 'বিলম্বিত', en: 'DELAYED' },
    APPROACHING_STATION: { bn: 'স্টেশনের নিকটবর্তী', en: 'APPROACHING STATION' },
    AT_STATION: { bn: 'স্টেশনে অবস্থানরত', en: 'AT STATION' },
    STALE_DATA: { bn: 'পুরোনো তথ্য (স্টেল)', en: 'STALE DATA' },
    DATA_UNAVAILABLE: { bn: 'লাইভ ডেটা অনুপলব্ধ', en: 'DATA UNAVAILABLE' },
  };
  return language === 'bn' ? map[state].bn : map[state].en;
}

function getTrackingStateTone(state: TrackingState): string {
  switch (state) {
    case 'LIVE':
    case 'ON_TIME':
    case 'AT_STATION':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'APPROACHING_STATION':
      return 'text-blue-700 dark:text-blue-400';
    case 'DELAYED':
      return 'text-amber-700 dark:text-amber-400';
    case 'STALE_DATA':
      return 'text-orange-700 dark:text-orange-400';
    default:
      return 'text-slate-600 dark:text-slate-400';
  }
}

function getCategoryLabel(category: TrainCategory, language: Language): string {
  const map: Record<TrainCategory, { bn: string; en: string }> = {
    intercity: { bn: 'আন্তঃনগর', en: 'Intercity' },
    mail: { bn: 'মেইল / এক্সপ্রেস', en: 'Mail / Express' },
    commuter: { bn: 'কমিউটার', en: 'Commuter' },
    local: { bn: 'লোকাল', en: 'Local' },
  };
  return language === 'bn' ? map[category].bn : map[category].en;
}

export const BangladeshRailwayTracker: React.FC<BangladeshRailwayTrackerProps> = ({
  language,
  railwayPush,
  requestedTrainId,
  requestedSection,
  onRequestedHandled,
}) => {
  const [section, setSection] = useState<TrackerSection>('search');

  // Core loaded state
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [overview, setOverview] = useState<RailwayOverviewResponse | null>(null);
  const [trains, setTrains] = useState<RailwayEnrichedTrain[]>([]);
  const [stations, setStations] = useState<RailwayStationWithMeta[]>([]);
  const [routes, setRoutes] = useState<RailwayRouteWithMeta[]>([]);
  const [corridorZoneFilter, setCorridorZoneFilter] = useState<'all' | 'East' | 'West'>('all');
  const [copiedSmsId, setCopiedSmsId] = useState<string | null>(null);
  const [notices, setNotices] = useState<RailwayNotice[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<TrainCategory | 'all'>('all');
  const [zoneFilter, setZoneFilter] = useState<'East' | 'West' | 'all'>('all');
  const [routeFilter, setRouteFilter] = useState<string>('all');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<
    Array<{ type: 'train' | 'station'; id: string; code: string; titleBn: string; titleEn: string }>
  >([]);
  const [recentSearches, setRecentSearches] = useState<RailwaySearchHistoryItem[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Selected Train & Details
  const [selectedTrainId, setSelectedTrainId] = useState<string | null>(null);
  const [selectedTrainHistory, setSelectedTrainHistory] = useState<RailwayTrackingHistoryItem[]>([]);
  const [selectedTrainDelays, setSelectedTrainDelays] = useState<RailwayDelayReport[]>([]);

  // Station Directory state
  const [stationSearch, setStationSearch] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [junctionOnly, setJunctionOnly] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [selectedStationDetail, setSelectedStationDetail] = useState<{
    station: RailwayStation;
    connectedTrains: RailwayEnrichedTrain[];
    stationBoard: RailwayStationBoardItem[];
    nearbyStations: Array<RailwayStation & { distanceKm: number }>;
  } | null>(null);
  const [geoStatus, setGeoStatus] = useState<string | null>(null);

  // Journey Planner state
  const [planFrom, setPlanFrom] = useState('st-da');
  const [planTo, setPlanTo] = useState('st-ctg');
  const [planDate, setPlanDate] = useState(getTodayDhakaIso());
  const [planResult, setPlanResult] = useState<RailwayPlannerResponse | null>(null);
  const [planError, setPlanError] = useState<string | null>(null);
  const [planning, setPlanning] = useState(false);

  // Delays, Alerts & Push Inbox state
  const [allDelays, setAllDelays] = useState<
    Array<RailwayDelayReport & { train: any; station: RailwayStation | null }>
  >([]);
  const [alerts, setAlerts] = useState<Array<RailwayAlert & { train: any; station: RailwayStation | null }>>([]);
  const [alertTrainId, setAlertTrainId] = useState('');
  const [alertStationId, setAlertStationId] = useState('');
  const [alertType, setAlertType] = useState<RailwayAlert['alertType']>('delay_update');
  const [inboxFilter, setInboxFilter] = useState<'all' | 'unread'>('all');
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Discrepancy Report Modal
  const [reportModal, setReportModal] = useState<{
    open: boolean;
    entityType: 'train' | 'station' | 'schedule' | 'delay';
    entityId: string;
    entityTitle: string;
  }>({ open: false, entityType: 'train', entityId: '', entityTitle: '' });
  const [reportIssue, setReportIssue] = useState('');
  const [reportCorrection, setReportCorrection] = useState('');
  const [reportSource, setReportSource] = useState('');
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const [ov, trRes, stRes, rtRes, ntcRes, favRes, dlyRes, alRes, srchRes] = await Promise.all([
        railwayService.getOverview(),
        railwayService.getTrains(),
        railwayService.getStations(),
        railwayService.getRoutes(),
        railwayService.getNotices(),
        railwayService.getFavorites(),
        railwayService.getDelays(),
        railwayService.getAlerts(),
        railwayService.searchSuggestions(''),
      ]);
      setOverview(ov);
      setTrains(trRes.trains);
      setStations(stRes.stations);
      setRoutes(rtRes.routes);
      setNotices(ntcRes.notices);
      setFavoriteIds(favRes.trainIds);
      setAllDelays(dlyRes.delays);
      setAlerts(alRes.alerts);
      setRecentSearches(srchRes.recentSearches);

      if (!selectedTrainId && trRes.trains.length > 0) {
        setSelectedTrainId(trRes.trains[0].id);
        setAlertTrainId(trRes.trains[0].id);
      }
    } catch (err: any) {
      setLoadError(err.message || 'Failed to load Bangladesh Railway data.');
    } finally {
      setLoading(false);
    }
  }, [selectedTrainId]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Keep global push engine watch list synchronized with pinned trains & alert subscriptions
  useEffect(() => {
    railwayPush.syncWatchList(
      favoriteIds,
      alerts.map((a) => a.trainId)
    );
  }, [alerts, favoriteIds, railwayPush.syncWatchList]);

  // Handle incoming deep-link selection from browser push notification click or toast CTA
  useEffect(() => {
    if (!requestedTrainId && !requestedSection) return;
    if (requestedTrainId) {
      setSelectedTrainId(requestedTrainId);
    }
    if (requestedSection) {
      setSection(requestedSection);
    } else if (requestedTrainId) {
      setSection('tracking');
    }
    onRequestedHandled?.();
  }, [onRequestedHandled, requestedSection, requestedTrainId]);

  // Suggestions fetch
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      railwayService
        .searchSuggestions(trimmed)
        .then((res) => {
          setSuggestions(res.suggestions);
          setRecentSearches(res.recentSearches);
        })
        .catch(() => {});
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load train details whenever selectedTrainId changes
  useEffect(() => {
    if (!selectedTrainId) return;
    railwayService
      .getTrainDetails(selectedTrainId)
      .then((res) => {
        setSelectedTrainHistory(res.trackingHistory);
        setSelectedTrainDelays(res.delayReports);
      })
      .catch(() => {});
  }, [selectedTrainId]);

  // Load station details when selectedStationId changes
  useEffect(() => {
    if (!selectedStationId) {
      setSelectedStationDetail(null);
      return;
    }
    railwayService
      .getStationDetails(selectedStationId)
      .then((res) => {
        setSelectedStationDetail({
          station: res.station,
          connectedTrains: res.connectedTrains,
          stationBoard: res.stationBoard || [],
          nearbyStations: res.nearbyStations,
        });
      })
      .catch(() => {});
  }, [selectedStationId]);

  const selectedTrain = useMemo(
    () => trains.find((t) => t.id === selectedTrainId) || trains[0] || null,
    [trains, selectedTrainId]
  );

  const returnPairTrain = useMemo(() => {
    if (!selectedTrain?.pairNumber) return null;
    return trains.find((t) => t.trainNumber === selectedTrain.pairNumber) || null;
  }, [selectedTrain, trains]);

  const filteredCorridors = useMemo(() => {
    if (corridorZoneFilter === 'all') return routes;
    return routes.filter((r) => r.zone === corridorZoneFilter);
  }, [corridorZoneFilter, routes]);

  const handleCopySmsCode = async (train: RailwayEnrichedTrain) => {
    try {
      await navigator.clipboard.writeText(train.smsTrackingCode);
      setCopiedSmsId(train.id);
      setTimeout(() => setCopiedSmsId((prev) => (prev === train.id ? null : prev)), 2000);
    } catch {}
  };

  const handleDownloadTimetable = (train: RailwayEnrichedTrain) => {
    const lines = [
      `ONEBD - BD TRAIN TRACKER (Verified Schedule Summary)`,
      `==================================================`,
      `Train: ${train.nameEn} / ${train.nameBn}`,
      `Number: #${train.trainNumber}${train.pairNumber ? ` (Pair #${train.pairNumber})` : ''} | ${train.category.toUpperCase()} | ${train.zone} Zone`,
      `Route: ${train.route?.nameEn || ''}`,
      `Origin: ${train.originStation?.nameEn || ''} (${train.departureTime})`,
      `Destination: ${train.destinationStation?.nameEn || ''} (${train.arrivalTime})`,
      `Duration: ${train.durationTextEn} | Weekly Off-Day: ${train.offDayEn}`,
      `Official SMS Code: Send "${train.smsTrackingCode}" to 16318`,
      `Official Booking: ${train.officialBookingUrl}`,
      ``,
      `STOPPAGES & SCHEDULE (Asia/Dhaka UTC+6):`,
      `--------------------------------------------------`,
      ...train.stoppages.map(
        (st) =>
          `${String(st.stopOrder).padStart(2, ' ')}. ${(st.station?.nameEn || st.stationId).padEnd(28, ' ')} | Arr: ${st.arrivalTime || 'Start'} | Dep: ${st.departureTime || 'End  '} | Halt: ${st.haltMinutes}m | ${st.distanceFromOriginKm ?? '-'} km`
      ),
      ``,
      `Source: ${train.sourceName} (${train.sourceUrl})`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onebd-train-${train.trainNumber}-timetable.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredTrains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return trains.filter((t) => {
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (zoneFilter !== 'all' && t.zone !== zoneFilter) return false;
      if (routeFilter !== 'all' && t.routeId !== routeFilter) return false;
      if (onlyFavorites && !favoriteIds.includes(t.id)) return false;
      if (!q) return true;
      return (
        t.trainNumber.toLowerCase().includes(q) ||
        (t.pairNumber || '').toLowerCase().includes(q) ||
        t.nameBn.toLowerCase().includes(q) ||
        t.nameEn.toLowerCase().includes(q) ||
        (t.originStation?.nameEn.toLowerCase().includes(q) ?? false) ||
        (t.originStation?.nameBn.toLowerCase().includes(q) ?? false) ||
        (t.destinationStation?.nameEn.toLowerCase().includes(q) ?? false) ||
        (t.destinationStation?.nameBn.toLowerCase().includes(q) ?? false) ||
        (t.route?.nameEn.toLowerCase().includes(q) ?? false) ||
        t.stoppages.some(
          (st) =>
            st.station &&
            (st.station.nameEn.toLowerCase().includes(q) ||
              st.station.nameBn.toLowerCase().includes(q) ||
              st.station.code.toLowerCase().includes(q))
        )
      );
    });
  }, [categoryFilter, favoriteIds, onlyFavorites, routeFilter, searchQuery, trains, zoneFilter]);

  const divisionsList = useMemo(() => {
    const set = new Set<string>();
    stations.forEach((s) => set.add(s.divisionEn));
    return Array.from(set).sort();
  }, [stations]);

  const filteredStations = useMemo(() => {
    const q = stationSearch.trim().toLowerCase();
    return stations.filter((s) => {
      if (divisionFilter !== 'all' && s.divisionEn !== divisionFilter) return false;
      if (junctionOnly && !s.isJunction) return false;
      if (!q) return true;
      return (
        s.code.toLowerCase().includes(q) ||
        s.nameBn.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.districtBn.toLowerCase().includes(q) ||
        s.districtEn.toLowerCase().includes(q)
      );
    });
  }, [divisionFilter, junctionOnly, stationSearch, stations]);

  const handleToggleFavorite = async (trainId: string) => {
    try {
      const res = await railwayService.toggleFavorite(trainId);
      setFavoriteIds(res.trainIds);
    } catch {}
  };

  const handleFindNearestStations = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus(
        language === 'bn' ? 'এই ব্রাউজারে জিওলোকেশন সমর্থিত নয়।' : 'Geolocation is not supported in this browser.'
      );
      return;
    }
    setGeoStatus(language === 'bn' ? 'আপনার অবস্থান যাচাই করা হচ্ছে...' : 'Locating nearest stations...');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await railwayService.getStations({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setStations(res.stations);
          setGeoStatus(
            language === 'bn'
              ? 'আপনার বর্তমান অবস্থান অনুযায়ী নিকটতম স্টেশন সাজানো হয়েছে।'
              : 'Stations sorted by distance from your location.'
          );
        } catch {
          setGeoStatus(language === 'bn' ? 'নিকটতম স্টেশন লোড ব্যর্থ হয়েছে।' : 'Failed to sort nearest stations.');
        }
      },
      () => {
        setGeoStatus(
          language === 'bn'
            ? 'অবস্থানের অনুমতি পাওয়া যায়নি — অনুগ্রহ করে ম্যানুয়ালি স্টেশন খুঁজুন।'
            : 'Location permission denied — browse stations manually below.'
        );
      },
      { timeout: 8000 }
    );
  };

  const handlePlanJourney = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlanError(null);
    setPlanning(true);
    try {
      const res = await railwayService.planJourney(planFrom, planTo, planDate);
      setPlanResult(res);
    } catch (err: any) {
      setPlanError(err.message || 'Unable to compute route options.');
      setPlanResult(null);
    } finally {
      setPlanning(false);
    }
  };

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMsg(null);
    try {
      await railwayService.createAlert({
        trainId: alertTrainId || trains[0]?.id,
        stationId: alertStationId || null,
        alertType,
        browserPushConsented: railwayPush.permission === 'granted',
      });
      const updated = await railwayService.getAlerts();
      setAlerts(updated.alerts);
      setAlertMsg(
        language === 'bn' ? 'ট্রেন অ্যালার্ট সাবস্ক্রিপশন সংরক্ষিত হয়েছে।' : 'Train alert subscription saved.'
      );
    } catch (err: any) {
      setAlertMsg(err.message);
    }
  };

  const handleDeleteAlert = async (id: string) => {
    try {
      await railwayService.deleteAlert(id);
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    } catch {}
  };

  const handleSubmitDiscrepancy = async (e: React.FormEvent) => {
    e.preventDefault();
    setReportFeedback(null);
    try {
      await railwayService.submitReport({
        entityType: reportModal.entityType,
        entityId: reportModal.entityId,
        entityTitle: reportModal.entityTitle,
        issueDescription: reportIssue,
        suggestedCorrection: reportCorrection,
        sourceReference: reportSource,
      });
      setReportIssue('');
      setReportCorrection('');
      setReportSource('');
      setReportFeedback(
        language === 'bn'
          ? 'ধন্যবাদ! আপনার রিপোর্ট যাচাইয়ের জন্য সংরক্ষিত হয়েছে।'
          : 'Submitted! Your discrepancy report is queued for admin verification.'
      );
    } catch (err: any) {
      setReportFeedback(err.message);
    }
  };

  if (loading && trains.length === 0) {
    return (
      <div className="space-y-4">
        <div className="h-28 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="h-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
          <div className="lg:col-span-2 h-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 rounded-2xl p-6 text-center space-y-3">
        <AlertTriangle className="w-8 h-8 text-red-600 mx-auto" />
        <h3 className="text-base font-bold text-slate-900 dark:text-white">{loadError}</h3>
        <button
          type="button"
          onClick={loadAllData}
          className="inline-flex items-center gap-2 px-4 min-h-[40px] rounded-xl bg-[#006A4E] text-white text-xs font-bold cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{language === 'bn' ? 'পুনরায় চেষ্টা করুন' : 'Retry'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#006A4E] text-white flex items-center justify-center shrink-0">
                <TrainFront className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {language === 'bn'
                    ? 'বিডি ট্রেন ট্র্যাকার — বাংলাদেশ রেলওয়ে তথ্য ও ট্র্যাকিং'
                    : 'BD Train Tracker — Bangladesh Railway & Live Tracking'}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {language === 'bn'
                    ? 'যাচাইকৃত সময়সূচি, স্টেশন ডিরেক্টরি, ইন্টারেক্টিভ মানচিত্র ও অনুমোদিত লাইভ টেলিমেট্রি'
                    : 'Verified schedules, station directory, interactive Leaflet map & authorized telemetry gateway'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSection('alerts')}
              className={`inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                railwayPush.unreadCount > 0
                  ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : railwayPush.permission === 'granted' && railwayPush.preferences.enabled
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-[#006A4E] dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {railwayPush.permission === 'granted' && railwayPush.preferences.enabled ? (
                <BellRing className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Bell className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>
                {language === 'bn' ? 'পুশ অ্যালার্ট' : 'Push Alerts'}
                {railwayPush.unreadCount > 0
                  ? ` · ${railwayPush.unreadCount}`
                  : railwayPush.watchedTrainIds.length > 0
                    ? ` · ${railwayPush.watchedTrainIds.length}`
                    : ''}
              </span>
            </button>
            <a
              href="https://eticket.railway.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold whitespace-nowrap shrink-0 transition"
            >
              <span>{language === 'bn' ? 'অফিশিয়াল ই-টিকিট' : 'Official e-Ticket'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={loadAllData}
              className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{language === 'bn' ? 'রিফ্রেশ' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Clean Unboxed Telemetry & Provenance Summary Strip */}
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
          <span>
            <strong className="text-slate-900 dark:text-white">{overview?.stats.totalTrains ?? trains.length}</strong>{' '}
            {language === 'bn' ? 'যাচাইকৃত ট্রেন' : 'Verified Trains'}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span>
            <strong className="text-slate-900 dark:text-white">{overview?.stats.totalStations ?? stations.length}</strong>{' '}
            {language === 'bn' ? 'রেলওয়ে স্টেশন' : 'Railway Stations'}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span>
            <strong className="text-slate-900 dark:text-white">{overview?.stats.totalRoutes ?? routes.length}</strong>{' '}
            {language === 'bn' ? 'রেলপথ করিডোর' : 'Corridors'}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span className="font-semibold">
            {overview?.trackingStatus.liveTrackingConfigured ? (
              <span className="text-emerald-700 dark:text-emerald-400">
                {language === 'bn'
                  ? `লাইভ টেলিমেট্রি সক্রিয় (${overview.stats.liveTrackedTrains}টি ট্রেন)`
                  : `Live Telemetry Active (${overview.stats.liveTrackedTrains} trains)`}
              </span>
            ) : (
              <span className="text-amber-700 dark:text-amber-400">
                {language === 'bn'
                  ? 'লাইভ জিপিএস এপিআই সংযুক্ত নয় — সময়সূচিভিত্তিক মোড সক্রিয়'
                  : 'Live GPS Feed Unconfigured — Schedule-Based Mode'}
              </span>
            )}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span>
            {language === 'bn' ? 'এসএমএস ট্র্যাকিং: ' : 'Official SMS: '}
            <strong className="text-slate-900 dark:text-white">TR &lt;Train No&gt; → 16318</strong>
          </span>
        </div>
      </section>

      {/* Sub-Navigation Tabs */}
      <nav className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {[
          { id: 'search', icon: Search, labelBn: 'ট্রেন অনুসন্ধান ও সময়সূচি', labelEn: 'Trains & Schedules' },
          { id: 'tracking', icon: Compass, labelBn: 'লাইভ ট্র্যাকিং ও মানচিত্র', labelEn: 'Tracking & Map' },
          { id: 'planner', icon: Navigation, labelBn: 'যাত্রা পরিকল্পনা', labelEn: 'Journey Planner' },
          { id: 'corridors', icon: GitBranch, labelBn: 'রুট ও করিডোর', labelEn: 'Corridors' },
          { id: 'stations', icon: MapPin, labelBn: 'স্টেশন ডিরেক্টরি', labelEn: 'Stations Directory' },
          { id: 'delays', icon: History, labelBn: 'বিলম্ব ও ইতিহাস', labelEn: 'Delays & History' },
          { id: 'alerts', icon: Bell, labelBn: 'অ্যালার্ট ও বিজ্ঞপ্তি', labelEn: 'Alerts & Notices' },
          { id: 'admin', icon: ShieldCheck, labelBn: 'অ্যাডমিন ও এপিআই', labelEn: 'Admin & API' },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id as TrackerSection)}
              className={`inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                active
                  ? 'bg-[#006A4E] text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>
                {language === 'bn' ? tab.labelBn : tab.labelEn}
                {tab.id === 'alerts' && railwayPush.unreadCount > 0 ? ` · ${railwayPush.unreadCount}` : ''}
              </span>
            </button>
          );
        })}
      </nav>

      {/* SECTION 1: SEARCH & TRAIN DETAILS */}
      {section === 'search' && (
        <div className="space-y-6">
          {/* Search & Filters Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-5 relative">
                <label className="sr-only" htmlFor="railway-train-search">
                  Search trains
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="railway-train-search"
                    type="text"
                    value={searchQuery}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      language === 'bn'
                        ? 'ট্রেনের নাম, নম্বর (যেমন 701) বা স্টেশন লিখুন...'
                        : 'Search train name, number (e.g. 701), or station...'
                    }
                    className="w-full pl-10 pr-9 min-h-[44px] text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Live Suggestions & Recent Searches */}
                {showSuggestions && (suggestions.length > 0 || recentSearches.length > 0) && (
                  <div className="absolute left-0 right-0 mt-1.5 z-30 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {suggestions.map((sg) => (
                      <button
                        key={`${sg.type}-${sg.id}`}
                        type="button"
                        onMouseDown={() => {
                          if (sg.type === 'train') {
                            setSelectedTrainId(sg.id);
                            setSearchQuery(sg.code);
                          } else {
                            setSearchQuery(language === 'bn' ? sg.titleBn.split(' (')[0] : sg.titleEn.split(' (')[0]);
                          }
                          setShowSuggestions(false);
                        }}
                        className="w-full px-3.5 py-2.5 text-left text-xs hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {language === 'bn' ? sg.titleBn : sg.titleEn}
                        </span>
                        <span className="text-[11px] uppercase text-slate-400">{sg.type}</span>
                      </button>
                    ))}
                    {recentSearches.length > 0 && !searchQuery && (
                      <div className="p-2.5 text-[11px] text-slate-500 space-y-1">
                        <div className="font-semibold px-1">
                          {language === 'bn' ? 'সাম্প্রতিক অনুসন্ধান' : 'Recent Searches'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((rc) => (
                            <button
                              key={rc.id}
                              type="button"
                              onMouseDown={() => setSearchQuery(rc.queryText)}
                              className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
                            >
                              {rc.queryText}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="lg:col-span-2">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as any)}
                  className="w-full px-3 min-h-[44px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                >
                  <option value="all">{language === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>
                  <option value="intercity">{language === 'bn' ? 'আন্তঃনগর' : 'Intercity'}</option>
                  <option value="mail">{language === 'bn' ? 'মেইল / এক্সপ্রেস' : 'Mail / Express'}</option>
                  <option value="commuter">{language === 'bn' ? 'কমিউটার' : 'Commuter'}</option>
                  <option value="local">{language === 'bn' ? 'লোকাল' : 'Local'}</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <select
                  value={zoneFilter}
                  onChange={(e) => setZoneFilter(e.target.value as any)}
                  className="w-full px-3 min-h-[44px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                >
                  <option value="all">{language === 'bn' ? 'সকল জোন' : 'All Zones'}</option>
                  <option value="East">{language === 'bn' ? 'পূর্বাঞ্চল (East)' : 'East Zone'}</option>
                  <option value="West">{language === 'bn' ? 'পশ্চিমাঞ্চল (West)' : 'West Zone'}</option>
                </select>
              </div>

              <div className="lg:col-span-3 flex items-center gap-2">
                <select
                  value={routeFilter}
                  onChange={(e) => setRouteFilter(e.target.value)}
                  className="flex-1 min-w-0 px-3 min-h-[44px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                >
                  <option value="all">{language === 'bn' ? 'সকল রুট' : 'All Routes'}</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {language === 'bn' ? r.nameBn : r.nameEn}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setOnlyFavorites((p) => !p)}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    onlyFavorites
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{favoriteIds.length}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Split Layout: Train List + Selected Train Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Filtered Trains List */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-[#006A4E]" />
                  <span>
                    {language === 'bn' ? `ট্রেন ফলাফল (${filteredTrains.length})` : `Trains Found (${filteredTrains.length})`}
                  </span>
                </span>
                <span className="text-slate-400 font-normal">
                  {language === 'bn' ? 'বিস্তারিত দেখতে ক্লিক করুন' : 'Select a train'}
                </span>
              </div>

              {filteredTrains.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <TrainFront className="w-7 h-7 text-slate-400 mx-auto" />
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {language === 'bn' ? 'কোনো ট্রেন খুঁজে পাওয়া যায়নি' : 'No matching trains found'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                      setZoneFilter('all');
                      setRouteFilter('all');
                      setOnlyFavorites(false);
                    }}
                    className="text-xs font-bold text-[#006A4E] hover:underline cursor-pointer"
                  >
                    {language === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset all filters'}
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[680px] overflow-y-auto">
                  {filteredTrains.map((tr) => {
                    const isSelected = selectedTrain?.id === tr.id;
                    const isFav = favoriteIds.includes(tr.id);
                    return (
                      <div
                        key={tr.id}
                        onClick={() => setSelectedTrainId(tr.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && setSelectedTrainId(tr.id)}
                        className={`p-4 cursor-pointer transition ${
                          isSelected
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-xs font-extrabold text-[#006A4E] dark:text-emerald-400 tabular-nums">
                                {tr.trainNumber}
                                {tr.pairNumber ? `/${tr.pairNumber}` : ''}
                              </span>
                              <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                                {language === 'bn' ? tr.nameBn : tr.nameEn}
                              </h3>
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 tabular-nums">
                              {language === 'bn' ? tr.originStation?.nameBn : tr.originStation?.nameEn} ({tr.departureTime}) →{' '}
                              {language === 'bn' ? tr.destinationStation?.nameBn : tr.destinationStation?.nameEn} ({tr.arrivalTime})
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleFavorite(tr.id);
                            }}
                            aria-label="Toggle favorite"
                            className={`p-1.5 rounded-lg shrink-0 cursor-pointer ${
                              isFav ? 'text-[#006A4E] dark:text-emerald-400' : 'text-slate-400 hover:text-slate-600'
                            }`}
                          >
                            <Bookmark className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                          </button>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>{getCategoryLabel(tr.category, language)}</span>
                          <span>·</span>
                          <span>{tr.zone} Zone</span>
                          <span>·</span>
                          <span className={`font-semibold ${getTrackingStateTone(tr.livePosition.trackingState)}`}>
                            {getTrackingStateLabel(tr.livePosition.trackingState, language)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Selected Train Full Details Panel */}
            <div className="lg:col-span-7 space-y-5">
              {selectedTrain ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
                  {/* Train Detail Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                    <div>
                      <div className="text-xs font-bold text-[#006A4E] dark:text-emerald-400 tabular-nums">
                        {getCategoryLabel(selectedTrain.category, language)} · #{selectedTrain.trainNumber}
                        {selectedTrain.pairNumber ? ` / ${selectedTrain.pairNumber}` : ''} · {selectedTrain.zone} Zone
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                        {language === 'bn' ? selectedTrain.nameBn : selectedTrain.nameEn}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {language === 'bn' ? selectedTrain.route?.nameBn : selectedTrain.route?.nameEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleFavorite(selectedTrain.id)}
                        className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                          favoriteIds.includes(selectedTrain.id)
                            ? 'bg-[#006A4E] border-[#006A4E] text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Bookmark
                          className="w-3.5 h-3.5 shrink-0"
                          fill={favoriteIds.includes(selectedTrain.id) ? 'currentColor' : 'none'}
                        />
                        <span>
                          {favoriteIds.includes(selectedTrain.id)
                            ? language === 'bn'
                              ? 'পিনকৃত · পুশ চালু'
                              : 'Pinned · Push On'
                            : language === 'bn'
                              ? 'পিন ও পুশ অ্যালার্ট'
                              : 'Pin & Notify'}
                        </span>
                      </button>
                      {returnPairTrain && (
                        <button
                          type="button"
                          onClick={() => setSelectedTrainId(returnPairTrain.id)}
                          className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[#006A4E] dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 whitespace-nowrap cursor-pointer"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5" />
                          <span>
                            {language === 'bn'
                              ? `ফিরতি #${returnPairTrain.trainNumber}`
                              : `Return #${returnPairTrain.trainNumber}`}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopySmsCode(selectedTrain)}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                      >
                        {copiedSmsId === selectedTrain.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span className="font-mono">
                          {copiedSmsId === selectedTrain.id
                            ? language === 'bn'
                              ? 'কপি হয়েছে'
                              : 'Copied'
                            : `${selectedTrain.smsTrackingCode} → 16318`}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadTimetable(selectedTrain)}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'সময়সূচি ডাউনলোড' : 'Export Timetable'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSection('tracking')}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'মানচিত্রে দেখুন' : 'View on Map'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReportModal({
                            open: true,
                            entityType: 'train',
                            entityId: selectedTrain.id,
                            entityTitle: `${selectedTrain.nameEn} (${selectedTrain.trainNumber})`,
                          });
                          setReportFeedback(null);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                      >
                        <FileWarning className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'তথ্য সংশোধন' : 'Report Issue'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Schedule Key Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-slate-500">{language === 'bn' ? 'প্রস্থান' : 'Departure'}</div>
                      <div className="text-base font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                        {selectedTrain.departureTime}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                        {language === 'bn' ? selectedTrain.originStation?.nameBn : selectedTrain.originStation?.nameEn}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-slate-500">{language === 'bn' ? 'গন্তব্যে আগমন' : 'Arrival'}</div>
                      <div className="text-base font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                        {selectedTrain.arrivalTime}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                        {language === 'bn'
                          ? selectedTrain.destinationStation?.nameBn
                          : selectedTrain.destinationStation?.nameEn}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-slate-500">{language === 'bn' ? 'আনুমানিক সময়' : 'Scheduled Duration'}</div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                        {language === 'bn' ? selectedTrain.durationTextBn : selectedTrain.durationTextEn}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {language === 'bn' ? 'সময়সূচিভিত্তিক' : 'Schedule Based'}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-slate-500">{language === 'bn' ? 'সাপ্তাহিক ছুটি' : 'Weekly Off-Day'}</div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {language === 'bn' ? selectedTrain.offDayBn : selectedTrain.offDayEn}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        SMS: <span className="font-mono font-bold">{selectedTrain.smsTrackingCode}</span> → 16318
                      </div>
                    </div>
                  </div>

                  {/* Operating Days Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-slate-600 dark:text-slate-400 mr-1">
                        {language === 'bn' ? 'চলাচলের দিন:' : 'Operating Days:'}
                      </span>
                      {[0, 1, 2, 3, 4, 5, 6].map((d) => {
                        const runs = selectedTrain.operatingDays.includes(d);
                        return (
                          <span
                            key={d}
                            className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              runs
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 line-through'
                            }`}
                          >
                            {language === 'bn' ? WEEKDAYS_BN[d] : WEEKDAYS_EN[d]}
                          </span>
                        );
                      })}
                    </div>

                    <div className="text-slate-500">
                      {language === 'bn' ? 'আসন শ্রেণি: ' : 'Classes: '}
                      <strong className="text-slate-800 dark:text-slate-200">
                        {selectedTrain.classesAvailable.join(', ')}
                      </strong>
                    </div>
                  </div>

                  {/* Live Tracking Status Box (Strict Provenance, Never Fake) */}
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-extrabold">
                        <Activity className={`w-4 h-4 ${getTrackingStateTone(selectedTrain.livePosition.trackingState)}`} />
                        <span className={getTrackingStateTone(selectedTrain.livePosition.trackingState)}>
                          {getTrackingStateLabel(selectedTrain.livePosition.trackingState, language)}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {selectedTrain.livePosition.reliabilityLabel}
                      </span>
                    </div>

                    {selectedTrain.livePosition.trackingAvailable ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700 dark:text-slate-300 pt-1 tabular-nums">
                        <div>
                          <span className="text-slate-500">{language === 'bn' ? 'রিপোর্টকৃত অবস্থান: ' : 'Location: '}</span>
                          <strong>{selectedTrain.livePosition.lastReportedLocation || 'Verified Signal'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500">{language === 'bn' ? 'বিলম্ব: ' : 'Delay: '}</span>
                          <strong>
                            {selectedTrain.livePosition.delayMinutes !== null
                              ? `${selectedTrain.livePosition.delayMinutes} min`
                              : 'N/A'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500">{language === 'bn' ? 'হালনাগাদ: ' : 'Updated: '}</span>
                          <strong>
                            {selectedTrain.livePosition.lastUpdatedAt
                              ? selectedTrain.livePosition.lastUpdatedAt.slice(0, 19).replace('T', ' ')
                              : '—'}
                          </strong>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {language === 'bn'
                          ? selectedTrain.livePosition.unavailableReasonBn
                          : selectedTrain.livePosition.unavailableReasonEn}
                      </p>
                    )}

                    <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-2 pt-1">
                      <span>{language === 'bn' ? 'তথ্যসূত্র:' : 'Source:'}</span>
                      <a
                        href={selectedTrain.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#006A4E] dark:text-emerald-400 font-semibold hover:underline inline-flex items-center gap-1"
                      >
                        <span>{selectedTrain.sourceName}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Intermediate Station Stoppages Table */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5 flex items-center justify-between">
                      <span>
                        {language === 'bn'
                          ? `যাত্রাপথের স্টেশন ও সময়সূচি (${selectedTrain.stoppages.length}টি স্টপেজ)`
                          : `Route Stoppages & Timetable (${selectedTrain.stoppages.length} stops)`}
                      </span>
                      <a
                        href={selectedTrain.officialBookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#006A4E] dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{language === 'bn' ? 'টিকিট যাচাই (eticket.railway.gov.bd)' : 'Book on Railway Portal'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </h4>

                    {selectedTrain.stoppages.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        {language === 'bn'
                          ? 'এই ট্রেনের মধ্যবর্তী স্টপেজ তালিকা এখনো বিস্তারিতভাবে যোগ করা হয়নি; প্রারম্ভিক ও গন্তব্যের সময়সূচি প্রদর্শিত হচ্ছে।'
                          : 'Detailed intermediate stoppages are pending verification; origin and destination timetable shown above.'}
                      </p>
                    ) : (
                      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                              <th className="px-3 py-2.5 font-bold">#</th>
                              <th className="px-3 py-2.5 font-bold">{language === 'bn' ? 'স্টেশন' : 'Station'}</th>
                              <th className="px-3 py-2.5 font-bold">{language === 'bn' ? 'আগমন' : 'Arrival'}</th>
                              <th className="px-3 py-2.5 font-bold">{language === 'bn' ? 'প্রস্থান' : 'Departure'}</th>
                              <th className="px-3 py-2.5 font-bold">{language === 'bn' ? 'বিরতি' : 'Halt'}</th>
                              <th className="px-3 py-2.5 font-bold">{language === 'bn' ? 'দূরত্ব' : 'Dist.'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                            {selectedTrain.stoppages.map((stop) => (
                              <tr key={stop.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                                <td className="px-3 py-2 text-slate-500">{stop.stopOrder}</td>
                                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-white">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedStationId(stop.stationId);
                                      setSection('stations');
                                    }}
                                    className="hover:text-[#006A4E] dark:hover:text-emerald-400 text-left cursor-pointer"
                                  >
                                    {language === 'bn' ? stop.station?.nameBn : stop.station?.nameEn}{' '}
                                    <span className="text-[11px] font-mono text-slate-500">({stop.station?.code})</span>
                                  </button>
                                </td>
                                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{stop.arrivalTime || '—'}</td>
                                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{stop.departureTime || '—'}</td>
                                <td className="px-3 py-2 text-slate-500">
                                  {stop.haltMinutes > 0 ? `${stop.haltMinutes}m` : '—'}
                                </td>
                                <td className="px-3 py-2 text-slate-500">
                                  {stop.distanceFromOriginKm !== null ? `${stop.distanceFromOriginKm} km` : '—'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: LIVE TRACKING & INTERACTIVE LEAFLET MAP */}
      {section === 'tracking' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {language === 'bn' ? 'ট্র্যাকিংয়ের জন্য ট্রেন নির্বাচন করুন' : 'Select Train to Track'}
              </label>
              <select
                value={selectedTrain?.id || ''}
                onChange={(e) => setSelectedTrainId(e.target.value)}
                className="w-full px-3 min-h-[42px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                {trains.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.trainNumber} · {language === 'bn' ? t.nameBn : t.nameEn}
                  </option>
                ))}
              </select>
              {selectedTrain && (
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite(selectedTrain.id)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                      favoriteIds.includes(selectedTrain.id)
                        ? 'bg-[#006A4E] border-[#006A4E] text-white'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5 shrink-0"
                      fill={favoriteIds.includes(selectedTrain.id) ? 'currentColor' : 'none'}
                    />
                    <span>
                      {favoriteIds.includes(selectedTrain.id)
                        ? language === 'bn'
                          ? 'পিনকৃত · পুশ অ্যালার্ট সক্রিয়'
                          : 'Pinned · Watch Push On'
                        : language === 'bn'
                          ? 'পিন করুন ও স্ট্যাটাস অ্যালার্ট পান'
                          : 'Pin & Watch Status Alerts'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection('alerts')}
                    className="px-3 min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {language === 'bn' ? 'অ্যালার্ট নিয়ম' : 'Rules'}
                  </button>
                </div>
              )}
            </div>

            {selectedTrain && (
              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-500">
                      {language === 'bn' ? 'বর্তমান স্ট্যাটাস' : 'Tracking State'}
                    </span>
                    <span className={`font-extrabold ${getTrackingStateTone(selectedTrain.livePosition.trackingState)}`}>
                      {getTrackingStateLabel(selectedTrain.livePosition.trackingState, language)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">{language === 'bn' ? 'নির্ভরযোগ্যতা' : 'Reliability'}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedTrain.livePosition.reliabilityLabel}
                    </span>
                  </div>

                  {selectedTrain.livePosition.trackingAvailable ? (
                    <>
                      <div className="flex items-center justify-between tabular-nums">
                        <span className="text-slate-500">{language === 'bn' ? 'সর্বশেষ অবস্থান' : 'Last Location'}</span>
                        <span className="font-semibold">{selectedTrain.livePosition.lastReportedLocation || 'Verified GPS'}</span>
                      </div>
                      <div className="flex items-center justify-between tabular-nums">
                        <span className="text-slate-500">{language === 'bn' ? 'যাত্রার অগ্রগতি' : 'Journey Progress'}</span>
                        <span className="font-semibold">
                          {selectedTrain.livePosition.progressPercentage !== null
                            ? `${selectedTrain.livePosition.progressPercentage}%`
                            : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between tabular-nums">
                        <span className="text-slate-500">{language === 'bn' ? 'বিলম্ব' : 'Delay Duration'}</span>
                        <span className="font-semibold">
                          {selectedTrain.livePosition.delayMinutes !== null
                            ? `${selectedTrain.livePosition.delayMinutes} min`
                            : 'On Time / N/A'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between tabular-nums">
                        <span className="text-slate-500">{language === 'bn' ? 'সর্বশেষ আপডেট' : 'Last Updated'}</span>
                        <span className="font-semibold">
                          {selectedTrain.livePosition.lastUpdatedAt
                            ? selectedTrain.livePosition.lastUpdatedAt.slice(0, 19).replace('T', ' ')
                            : '—'}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 space-y-2">
                      <p>
                        {language === 'bn'
                          ? selectedTrain.livePosition.unavailableReasonBn
                          : selectedTrain.livePosition.unavailableReasonEn}
                      </p>
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-[#006A4E] shrink-0" />
                        <span>
                          SMS: <strong className="font-mono">{selectedTrain.smsTrackingCode}</strong> →{' '}
                          <strong className="font-mono">16318</strong>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    {language === 'bn' ? 'নির্ধারিত সূচি ও করিডোর' : 'Scheduled Corridor'}
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 tabular-nums">
                    {language === 'bn' ? selectedTrain.originStation?.nameBn : selectedTrain.originStation?.nameEn} (
                    {selectedTrain.departureTime}) →{' '}
                    {language === 'bn'
                      ? selectedTrain.destinationStation?.nameBn
                      : selectedTrain.destinationStation?.nameEn}{' '}
                    ({selectedTrain.arrivalTime})
                  </div>
                  <div className="text-slate-500">
                    {language === 'bn' ? 'স্টপেজ সংখ্যা: ' : 'Verified Stops: '}
                    {selectedTrain.stoppages.length} ·{' '}
                    {language === 'bn' ? selectedTrain.offDayBn : selectedTrain.offDayEn}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            <BangladeshRailwayMap
              language={language}
              stations={stations}
              selectedTrain={selectedTrain}
              selectedStationId={selectedStationId}
              onSelectStation={(stId) => setSelectedStationId(stId)}
            />
          </div>
        </div>
      )}

      {/* SECTION 3: JOURNEY PLANNER */}
      {section === 'planner' && (
        <div className="space-y-6">
          <form
            onSubmit={handlePlanJourney}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4"
          >
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {language === 'bn' ? 'রেলওয়ে যাত্রা পরিকল্পনা ও সময়সূচি তুলনা' : 'Bangladesh Railway Journey Planner'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'bn'
                  ? 'প্রস্থান ও গন্তব্য স্টেশন এবং তারিখ নির্বাচন করে সাপ্তাহিক ছুটি যাচাইকৃত ট্রেন খুঁজুন'
                  : 'Select origin, destination, and journey date to filter trains operating on that day'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'যাত্রা শুরুর স্টেশন' : 'From Station'}
                </label>
                <select
                  value={planFrom}
                  onChange={(e) => setPlanFrom(e.target.value)}
                  className="w-full px-3 min-h-[44px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {stations.map((s) => (
                    <option key={s.id} value={s.id}>
                      {language === 'bn' ? s.nameBn : s.nameEn} ({s.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    const prevFrom = planFrom;
                    setPlanFrom(planTo);
                    setPlanTo(prevFrom);
                  }}
                  title={language === 'bn' ? 'স্টেশন বদল করুন' : 'Swap origin & destination'}
                  aria-label="Swap stations"
                  className="w-full md:w-10 min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'গন্তব্য স্টেশন' : 'To Station'}
                </label>
                <select
                  value={planTo}
                  onChange={(e) => setPlanTo(e.target.value)}
                  className="w-full px-3 min-h-[44px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {stations.map((s) => (
                    <option key={s.id} value={s.id}>
                      {language === 'bn' ? s.nameBn : s.nameEn} ({s.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'যাত্রার তারিখ' : 'Journey Date'}
                </label>
                <input
                  type="date"
                  value={planDate}
                  onChange={(e) => setPlanDate(e.target.value)}
                  className="w-full px-3 min-h-[44px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
                />
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={planning}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold cursor-pointer transition whitespace-nowrap"
                >
                  {planning
                    ? language === 'bn'
                      ? 'অনুসন্ধান চলছে...'
                      : 'Searching...'
                    : language === 'bn'
                      ? 'ট্রেন খুঁজুন'
                      : 'Find Trains'}
                </button>
              </div>
            </div>

            {planError && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                {planError}
              </div>
            )}
          </form>

          {planResult && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  <strong className="text-slate-900 dark:text-white">
                    {language === 'bn' ? planResult.fromStation.nameBn : planResult.fromStation.nameEn}
                  </strong>{' '}
                  →{' '}
                  <strong className="text-slate-900 dark:text-white">
                    {language === 'bn' ? planResult.toStation.nameBn : planResult.toStation.nameEn}
                  </strong>{' '}
                  · {planResult.journeyDate} ({language === 'bn' ? WEEKDAYS_BN[planResult.weekday] : WEEKDAYS_EN[planResult.weekday]})
                </span>
                <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                  {language === 'bn'
                    ? `${planResult.operatingTrainsCount}টি ট্রেন চালু রয়েছে`
                    : `${planResult.operatingTrainsCount} operating train(s)`}
                </span>
              </div>

              {planResult.operatingOptions.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center space-y-2">
                  <Calendar className="w-7 h-7 text-slate-400 mx-auto" />
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {language === 'bn'
                      ? 'নির্বাচিত তারিখে এই দুই স্টেশনের সরাসরি কোনো সক্রিয় ট্রেন পাওয়া যায়নি।'
                      : 'No direct scheduled trains operate between these stations on the selected date.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {planResult.operatingOptions.map((opt) => (
                    <div
                      key={opt.train.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-[#006A4E] dark:text-emerald-400 tabular-nums">
                            #{opt.train.trainNumber} · {getCategoryLabel(opt.train.category, language)}
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                            {language === 'bn' ? opt.train.nameBn : opt.train.nameEn}
                          </h3>
                        </div>
                        <a
                          href={opt.officialBookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 min-h-[34px] rounded-xl bg-[#006A4E] text-white text-xs font-bold whitespace-nowrap"
                        >
                          <span>{language === 'bn' ? 'ই-টিকিট' : 'e-Ticket'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex items-center justify-between text-sm font-extrabold text-slate-900 dark:text-white tabular-nums bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div>
                          <div>{opt.boardingTime}</div>
                          <div className="text-[11px] font-normal text-slate-500">{opt.boardingStation.code}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                        <div className="text-right">
                          <div>{opt.alightingTime}</div>
                          <div className="text-[11px] font-normal text-slate-500">{opt.alightingStation.code}</div>
                        </div>
                      </div>

                      <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                        {language === 'bn' ? 'মধ্যবর্তী স্টপেজ: ' : 'Intermediate stops: '}
                        <strong>{opt.intermediateStopsCount}</strong>
                        {opt.segmentDistanceKm !== null && (
                          <>
                            {' · '}
                            {language === 'bn' ? 'দূরত্ব: ' : 'Distance: '}
                            <strong>{opt.segmentDistanceKm} km</strong>
                          </>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-500">
                        {language === 'bn' ? opt.availabilityNoteBn : opt.availabilityNoteEn}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {planResult.offDayExcluded.length > 0 && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300 space-y-1">
                  <div className="font-bold">
                    {language === 'bn'
                      ? 'সাপ্তাহিক ছুটির কারণে নির্বাচিত তারিখে বন্ধ থাকা ট্রেন:'
                      : 'Trains on this corridor excluded due to weekly off-day:'}
                  </div>
                  {planResult.offDayExcluded.map((ex) => (
                    <div key={ex.train.id}>
                      #{ex.train.trainNumber} {language === 'bn' ? ex.train.nameBn : ex.train.nameEn} (
                      {language === 'bn' ? ex.train.offDayBn : ex.train.offDayEn})
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3B: RAILWAYS ROUTES & CORRIDORS EXPLORER */}
      {section === 'corridors' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? `বাংলাদেশ রেলওয়ের প্রধান করিডোর (${filteredCorridors.length})`
                  : `Bangladesh Railway Network Corridors (${filteredCorridors.length})`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'bn'
                  ? 'পূর্বাঞ্চল (East Zone) ও পশ্চিমাঞ্চল (West Zone) রেলপথ করিডোর ও সংযুক্ত ট্রেন তালিকা'
                  : 'Verified East Zone and West Zone rail corridors with distance and active scheduled services'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {(['all', 'East', 'West'] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setCorridorZoneFilter(z)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap cursor-pointer transition ${
                    corridorZoneFilter === z
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {z === 'all'
                    ? language === 'bn'
                      ? 'সকল জোন'
                      : 'All Zones'
                    : z === 'East'
                      ? language === 'bn'
                        ? 'পূর্বাঞ্চল (East)'
                        : 'East Zone'
                      : language === 'bn'
                        ? 'পশ্চিমাঞ্চল (West)'
                        : 'West Zone'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCorridors.map((rt) => {
              const firstTrain = trains.find((t) => t.routeId === rt.id);
              return (
                <div
                  key={rt.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-mono font-bold text-[#006A4E] dark:text-emerald-400">
                        {rt.code} · {rt.zone} Zone
                      </span>
                      <span>
                        {rt.distanceKm !== null ? `${rt.distanceKm} km` : '—'} · {rt.trainsCount}{' '}
                        {language === 'bn' ? 'টি ট্রেন' : 'trains'}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {language === 'bn' ? rt.nameBn : rt.nameEn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {language === 'bn' ? rt.corridorNoteBn : rt.corridorNoteEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {language === 'bn' ? rt.originStation?.nameBn : rt.originStation?.nameEn} →{' '}
                      {language === 'bn' ? rt.destinationStation?.nameBn : rt.destinationStation?.nameEn}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setRouteFilter(rt.id);
                          setCategoryFilter('all');
                          setZoneFilter('all');
                          if (firstTrain) setSelectedTrainId(firstTrain.id);
                          setSection('search');
                        }}
                        className="px-3 min-h-[36px] rounded-xl bg-[#006A4E] text-white text-xs font-bold whitespace-nowrap cursor-pointer hover:bg-[#00553e]"
                      >
                        {language === 'bn' ? 'ট্রেন দেখুন' : 'View Trains'}
                      </button>
                      {firstTrain && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTrainId(firstTrain.id);
                            setSection('tracking');
                          }}
                          className="px-3 min-h-[36px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          {language === 'bn' ? 'মানচিত্র' : 'Map'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 4: STATIONS DIRECTORY */}
      {section === 'stations' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[220px] relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={stationSearch}
                onChange={(e) => setStationSearch(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'স্টেশনের নাম, কোড (DA, CTG) বা জেলা লিখুন...'
                    : 'Search station name, code (DA, CTG), or district...'
                }
                className="w-full pl-9 pr-3 min-h-[42px] text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <select
              value={divisionFilter}
              onChange={(e) => setDivisionFilter(e.target.value)}
              className="px-3 min-h-[42px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="all">{language === 'bn' ? 'সকল বিভাগ' : 'All 8 Divisions'}</option>
              {divisionsList.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer px-2">
              <input
                type="checkbox"
                checked={junctionOnly}
                onChange={(e) => setJunctionOnly(e.target.checked)}
                className="w-4 h-4 accent-[#006A4E]"
              />
              <span>{language === 'bn' ? 'শুধু জংশন' : 'Junctions Only'}</span>
            </label>

            <button
              type="button"
              onClick={handleFindNearestStations}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            >
              <LocateFixed className="w-4 h-4 text-[#006A4E]" />
              <span>{language === 'bn' ? 'নিকটতম স্টেশন খুঁজুন' : 'Nearest Stations'}</span>
            </button>
          </div>

          {geoStatus && (
            <div className="text-xs text-slate-600 dark:text-slate-400 px-1 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#006A4E]" />
              <span>{geoStatus}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredStations.map((st) => (
                <div
                  key={st.id}
                  onClick={() => setSelectedStationId(st.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedStationId(st.id)}
                  className={`bg-white dark:bg-slate-900 border rounded-2xl p-4 cursor-pointer transition ${
                    selectedStationId === st.id
                      ? 'border-[#006A4E] ring-1 ring-[#006A4E]'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-extrabold text-[#006A4E] dark:text-emerald-400">
                        {st.code}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {language === 'bn' ? st.nameBn : st.nameEn}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {language === 'bn' ? `${st.districtBn}, ${st.divisionBn}` : `${st.districtEn}, ${st.divisionEn}`}
                      </p>
                    </div>
                    {st.isJunction && (
                      <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Junction</span>
                    )}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                    <span>
                      {st.connectedTrainsCount} {language === 'bn' ? 'সংযুক্ত ট্রেন' : 'trains'} · {st.zone}
                    </span>
                    {st.distanceKm !== null ? (
                      <span className="font-bold text-[#006A4E] dark:text-emerald-400">{st.distanceKm} km</span>
                    ) : (
                      <span>
                        {st.latitude?.toFixed(3)}, {st.longitude?.toFixed(3)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              {selectedStationDetail ? (
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-mono font-bold text-[#006A4E] dark:text-emerald-400">
                      {selectedStationDetail.station.code} · {selectedStationDetail.station.zone} Zone
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {language === 'bn'
                        ? selectedStationDetail.station.nameBn
                        : selectedStationDetail.station.nameEn}
                    </h3>
                    <p className="text-xs text-slate-500 tabular-nums">
                      GPS: {selectedStationDetail.station.latitude}, {selectedStationDetail.station.longitude}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      {language === 'bn' ? 'যাত্রী সুবিধা' : 'Station Facilities'}
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {(language === 'bn'
                        ? selectedStationDetail.station.facilitiesBn
                        : selectedStationDetail.station.facilitiesEn
                      ).join(' · ')}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                      {language === 'bn'
                        ? `স্টেশন সময়সূচি বোর্ড (${selectedStationDetail.stationBoard.length}টি ট্রেন)`
                        : `Station Departure & Arrival Board (${selectedStationDetail.stationBoard.length})`}
                    </div>
                    {selectedStationDetail.stationBoard.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        {language === 'bn' ? 'কোনো নির্ধারিত ট্রেন তালিকাভুক্ত নেই।' : 'No scheduled trains listed at this station.'}
                      </p>
                    ) : (
                      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl max-h-[320px] overflow-y-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 border-b border-slate-200 dark:border-slate-800 sticky top-0">
                            <tr>
                              <th className="px-2.5 py-2 font-bold">{language === 'bn' ? 'ট্রেন' : 'Train'}</th>
                              <th className="px-2.5 py-2 font-bold">{language === 'bn' ? 'আগমন' : 'Arr'}</th>
                              <th className="px-2.5 py-2 font-bold">{language === 'bn' ? 'প্রস্থান' : 'Dep'}</th>
                              <th className="px-2.5 py-2 font-bold">{language === 'bn' ? 'আজ' : 'Today'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                            {selectedStationDetail.stationBoard.map((row) => (
                              <tr
                                key={row.trainId}
                                onClick={() => {
                                  setSelectedTrainId(row.trainId);
                                  setSection('search');
                                }}
                                className="hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                              >
                                <td className="px-2.5 py-2">
                                  <div className="font-bold text-slate-900 dark:text-white">
                                    #{row.trainNumber} · {language === 'bn' ? row.nameBn : row.nameEn}
                                  </div>
                                  <div className="text-[11px] text-slate-500 truncate max-w-[200px]">
                                    {language === 'bn' ? row.originStationNameBn : row.originStationNameEn} →{' '}
                                    {language === 'bn' ? row.destinationStationNameBn : row.destinationStationNameEn}
                                  </div>
                                </td>
                                <td className="px-2.5 py-2 text-slate-700 dark:text-slate-300">
                                  {row.arrivalTime || '—'}
                                </td>
                                <td className="px-2.5 py-2 font-bold text-[#006A4E] dark:text-emerald-400">
                                  {row.departureTime || '—'}
                                </td>
                                <td className="px-2.5 py-2 font-semibold">
                                  {row.operatesToday ? (
                                    <span className="text-emerald-700 dark:text-emerald-400">
                                      {language === 'bn' ? 'চালু' : 'Runs'}
                                    </span>
                                  ) : (
                                    <span className="text-amber-700 dark:text-amber-400">
                                      {language === 'bn' ? 'ছুটি' : 'Off'}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {selectedStationDetail.nearbyStations.length > 0 && (
                    <div>
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        {language === 'bn' ? 'নিকটবর্তী রেলওয়ে স্টেশন (Haversine)' : 'Nearby Stations (Haversine km)'}
                      </div>
                      <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                        {selectedStationDetail.nearbyStations.map((nb) => (
                          <div key={nb.id} className="flex justify-between">
                            <span>{language === 'bn' ? nb.nameBn : nb.nameEn}</span>
                            <span className="font-semibold">{nb.distanceKm} km</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-slate-500 space-y-2">
                  <MapPin className="w-7 h-7 text-slate-400 mx-auto" />
                  <p>
                    {language === 'bn'
                      ? 'যেকোনো স্টেশনের বিস্তারিত, সংযুক্ত ট্রেন ও নিকটবর্তী স্টেশন দেখতে বাম দিক থেকে নির্বাচন করুন।'
                      : 'Select any station to inspect connected trains, facilities, and nearby stations.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5: DELAY INTELLIGENCE & TRAIN HISTORY */}
      {section === 'delays' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>{language === 'bn' ? 'বিলম্ব ইন্টেলিজেন্স ও রিপোর্ট' : 'Delay Intelligence'}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'অনুপস্থিত ডেটা থেকে কোনো কাল্পনিক বিলম্ব হিসাব করা হয় না। শুধু যাচাইকৃত সোর্সের বিলম্ব এখানে প্রদর্শিত হয়।'
                  : 'Delay durations are never guessed from missing data. Only provider or operations-verified reports appear here.'}
              </p>
            </div>

            {allDelays.length === 0 && selectedTrainDelays.length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 space-y-1.5">
                <Clock className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'বর্তমানে কোনো যাচাইকৃত বিলম্ব রিপোর্ট নেই' : 'No verified delay reports recorded yet'}
                </p>
                <p>
                  {language === 'bn'
                    ? 'লাইভ টেলিমেট্রি বা অপারেশনস কনসোল থেকে রিপোর্ট যুক্ত হলে নির্ধারিত ও অনুমিত সময়সহ এখানে দেখা যাবে।'
                    : 'When live telemetry or verified operations logs report delays, scheduled vs. actual timings will appear here.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {allDelays.map((d) => (
                  <div key={d.id} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                      <span>
                        #{d.train?.trainNumber} {language === 'bn' ? d.train?.nameBn : d.train?.nameEn}
                      </span>
                      <span className="text-amber-700 dark:text-amber-400 tabular-nums">
                        {d.delayMinutes !== null ? `+${d.delayMinutes} min` : 'Unconfirmed'}
                      </span>
                    </div>
                    <div className="text-slate-500 tabular-nums">
                      {language === 'bn' ? d.station?.nameBn : d.station?.nameEn} · Scheduled: {d.scheduledArrival} · Est:{' '}
                      {d.estimatedArrival || '—'}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">
                      {language === 'bn' ? d.reasonBn : d.reasonEn}
                    </div>
                    <div className="text-[11px] text-slate-400 tabular-nums">
                      {d.sourceName} · {d.reportedAt.slice(0, 19).replace('T', ' ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <History className="w-4 h-4 text-[#006A4E]" />
                <span>{language === 'bn' ? 'ঐতিহাসিক ট্র্যাকিং লগ' : 'Historical Telemetry Archive'}</span>
              </h2>
              <select
                value={selectedTrain?.id || ''}
                onChange={(e) => setSelectedTrainId(e.target.value)}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {trains.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.trainNumber} · {t.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {selectedTrainHistory.length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 space-y-1.5">
                <History className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  {language === 'bn'
                    ? 'নির্বাচিত ট্রেনের কোনো ঐতিহাসিক টেলিমেট্রি রেকর্ড নেই'
                    : 'No historical telemetry entries for selected train'}
                </p>
                <p>
                  {language === 'bn'
                    ? 'অতীতের অবস্থান প্রতিবেদন ও বর্তমান লাইভ অবস্থান সবসময় আলাদাভাবে সংরক্ষণ করা হয়।'
                    : 'Historical movement logs are strictly separated from live state and never fabricated.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
                {selectedTrainHistory.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>{getTrackingStateLabel(item.trackingState, language)}</span>
                      <span className="tabular-nums text-slate-500">{item.reportedAt.slice(0, 19).replace('T', ' ')}</span>
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">{item.reportedLocationText}</div>
                    <div className="text-[11px] text-slate-400">{item.sourceName}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 6: BROWSER PUSH ALERTS, WATCHLIST, TRIGGERED INBOX & OFFICIAL NOTICES */}
      {section === 'alerts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Browser Push Controls, Rules, Watchlist & Custom Subscriptions */}
          <div className="lg:col-span-5 space-y-5">
            {/* Browser Push Engine & Trigger Rules */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <BellRing className="w-4 h-4 text-[#006A4E] dark:text-emerald-400" />
                    <span>
                      {language === 'bn'
                        ? 'ব্রাউজার পুশ ও লাইভ অ্যালার্ট ইঞ্জিন'
                        : 'Browser Push Notification Engine'}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {language === 'bn'
                      ? 'আপনার পিনকৃত বা সাবস্ক্রাইব করা ট্রেনের বিলম্ব, স্টেশন আপডেট বা সময়সূচি বদলালে তাৎক্ষণিক ব্রাউজার পুশ ও অ্যাপ টোস্ট পাবেন।'
                      : 'Receive native browser push notifications and live alerts whenever your pinned or subscribed train status changes.'}
                  </p>
                </div>
              </div>

              {/* Unboxed Inline Diagnostic Strip */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600 dark:text-slate-400 tabular-nums">
                  <span>
                    {language === 'bn' ? 'অনুমতি:' : 'Browser:'}{' '}
                    <strong
                      className={
                        railwayPush.permission === 'granted'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : railwayPush.permission === 'denied'
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-slate-900 dark:text-white'
                      }
                    >
                      {railwayPush.permission.toUpperCase()}
                    </strong>
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span>
                    Service Worker:{' '}
                    <strong className="text-slate-900 dark:text-white">
                      {railwayPush.swReady ? 'Active' : 'Window Fallback'}
                    </strong>
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Radio className="w-3.5 h-3.5 text-[#006A4E] dark:text-emerald-400" />
                    <span>
                      {railwayPush.streamState === 'connected'
                        ? 'Live SSE'
                        : railwayPush.streamState === 'polling'
                          ? '25s Poll'
                          : 'Paused'}
                    </span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {railwayPush.permission !== 'granted' && railwayPush.permission !== 'unsupported' && (
                    <button
                      type="button"
                      onClick={() => railwayPush.requestPermission()}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white font-bold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BellRing className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'ব্রাউজার পুশ চালু করুন' : 'Enable Browser Push'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => railwayPush.checkNow()}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'এখনই যাচাই করুন' : 'Check Updates Now'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => railwayPush.sendTestNotification()}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'টেস্ট পুশ (ডায়াগনস্টিক)' : 'Test Push Delivery'}</span>
                  </button>
                </div>

                {railwayPush.testFeedback && (
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {railwayPush.testFeedback}
                  </p>
                )}
              </div>

              {/* Preferences & Major Delay Threshold */}
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <label className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? 'পুশ ওয়াচার সক্রিয়' : 'Push Watcher Active'}
                    </span>
                    <input
                      type="checkbox"
                      checked={railwayPush.preferences.enabled}
                      onChange={(e) => railwayPush.updatePreferences({ enabled: e.target.checked })}
                      className="w-4 h-4 accent-[#006A4E]"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? 'পিনকৃত ট্রেন অটো-ওয়াচ' : 'Auto-Watch Pinned'}
                    </span>
                    <input
                      type="checkbox"
                      checked={railwayPush.preferences.autoWatchPinned}
                      onChange={(e) =>
                        railwayPush.updatePreferences({ autoWatchPinned: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#006A4E]"
                    />
                  </label>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn'
                      ? 'প্রধান বিলম্ব থ্রেশহোল্ড (মিনিট)'
                      : 'Major Delay Notification Threshold'}
                  </label>
                  <select
                    value={railwayPush.preferences.minDelayThresholdMinutes}
                    onChange={(e) =>
                      railwayPush.updatePreferences({
                        minDelayThresholdMinutes: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 min-h-[40px] text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    <option value={1}>
                      {language === 'bn' ? 'যেকোনো বিলম্ব (>= ১ মিনিট)' : 'Any Delay (>= 1 min)'}
                    </option>
                    <option value={10}>
                      {language === 'bn' ? 'মাঝারি বিলম্ব (>= ১০ মিনিট)' : 'Moderate Delay (>= 10 min)'}
                    </option>
                    <option value={15}>
                      {language === 'bn' ? 'বড় বিলম্ব (>= ১৫ মিনিট)' : 'Major Delay (>= 15 min · Default)'}
                    </option>
                    <option value={30}>
                      {language === 'bn' ? 'গুরুতর বিলম্ব (>= ৩০ মিনিট)' : 'Severe Delay (>= 30 min)'}
                    </option>
                    <option value={60}>
                      {language === 'bn' ? 'অতিরিক্ত বিলম্ব (>= ৬০ মিনিট)' : 'Extended Delay (>= 60 min)'}
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {[
                    {
                      key: 'notifyOnDelay' as const,
                      bn: 'বিলম্ব / প্রস্থান পরিবর্তন',
                      en: 'Delays & Departures',
                    },
                    {
                      key: 'notifyOnStationUpdate' as const,
                      bn: 'স্টেশন আগমন / অতিক্রম',
                      en: 'Station & Approaching',
                    },
                    {
                      key: 'notifyOnStatusRecovery' as const,
                      bn: 'লাইভ / নির্ধারিত সময়ে ফেরা',
                      en: 'Live / On-Time Recovery',
                    },
                    {
                      key: 'notifyOnStaleOrUnavailable' as const,
                      bn: 'সিগন্যাল বিচ্ছিন্ন / স্টেল সতর্কতা',
                      en: 'Stale / Lost Telemetry',
                    },
                    {
                      key: 'notifyOnScheduleChange' as const,
                      bn: 'সময়সূচি পরিবর্তন',
                      en: 'Timetable Changes',
                    },
                    {
                      key: 'notifyOnOfficialNotices' as const,
                      bn: 'অফিশিয়াল রেলওয়ে বিজ্ঞপ্তি',
                      en: 'Official Notices',
                    },
                  ].map((rule) => (
                    <label
                      key={rule.key}
                      className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer py-1"
                    >
                      <input
                        type="checkbox"
                        checked={railwayPush.preferences[rule.key]}
                        onChange={(e) =>
                          railwayPush.updatePreferences({ [rule.key]: e.target.checked } as any)
                        }
                        className="w-4 h-4 accent-[#006A4E]"
                      />
                      <span>{language === 'bn' ? rule.bn : rule.en}</span>
                    </label>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      railwayPush.updatePreferences({
                        soundEnabled: !railwayPush.preferences.soundEnabled,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer"
                  >
                    {railwayPush.preferences.soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-[#006A4E] dark:text-emerald-400" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-slate-400" />
                    )}
                    <span>
                      {railwayPush.preferences.soundEnabled
                        ? language === 'bn'
                          ? 'অ্যালার্ট সাউন্ড চালু'
                          : 'Alert Tone On'
                        : language === 'bn'
                          ? 'অ্যালার্ট সাউন্ড বন্ধ'
                          : 'Alert Tone Muted'}
                    </span>
                  </button>
                  {railwayPush.lastCheckedAt && (
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      {language === 'bn' ? 'সর্বশেষ যাচাই: ' : 'Synced '}
                      {railwayPush.lastCheckedAt.slice(11, 19)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Pinned & Watched Trains Watchlist */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[#006A4E] dark:text-emerald-400" />
                  <span>
                    {language === 'bn'
                      ? `পিনকৃত ও পর্যবেক্ষিত ট্রেন (${railwayPush.watchedTrainIds.length})`
                      : `Pinned & Watched Trains (${railwayPush.watchedTrainIds.length})`}
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => setSection('search')}
                  className="text-xs font-bold text-[#006A4E] dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  {language === 'bn' ? '+ আরও পিন করুন' : '+ Pin Trains'}
                </button>
              </div>

              {railwayPush.watchedTrainIds.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'bn'
                    ? 'কোনো ট্রেন পিন করা নেই। ট্রেন তালিকা বা মানচিত্র থেকে যেকোনো ট্রেনের বুকমার্ক আইকনে ক্লিক করলে সেটি স্বয়ংক্রিয়ভাবে ব্রাউজার পুশ ওয়াচলিস্টে যুক্ত হবে।'
                    : 'No trains watched yet. Pin any train using the bookmark toggle in Train Search or Tracking Map to monitor live delays and station updates automatically.'}
                </p>
              ) : (
                <div className="space-y-2 max-h-[280px] overflow-y-auto">
                  {railwayPush.watchedTrainIds.map((tId) => {
                    const tr = trains.find((item) => item.id === tId);
                    const snap = railwayPush.watchedSnapshots.find((s) => s.trainId === tId);
                    const state = snap?.trackingState || tr?.livePosition.trackingState || 'DATA_UNAVAILABLE';
                    const delay = snap?.delayMinutes ?? tr?.livePosition.delayMinutes ?? null;
                    const isPinned = favoriteIds.includes(tId);
                    if (!tr && !snap) return null;
                    return (
                      <div
                        key={tId}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 dark:text-white truncate">
                            #{snap?.trainNumber || tr?.trainNumber}{' '}
                            {language === 'bn'
                              ? snap?.nameBn || tr?.nameBn
                              : snap?.nameEn || tr?.nameEn}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums flex flex-wrap items-center gap-x-2">
                            <span className={`font-semibold ${getTrackingStateTone(state)}`}>
                              {getTrackingStateLabel(state, language)}
                            </span>
                            {delay !== null && (
                              <>
                                <span>·</span>
                                <span className="font-bold text-amber-700 dark:text-amber-400">
                                  +{delay} min
                                </span>
                              </>
                            )}
                            {snap?.currentStationNameEn && (
                              <>
                                <span>·</span>
                                <span>
                                  {language === 'bn' ? snap.currentStationNameBn : snap.currentStationNameEn}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTrainId(tId);
                              setSection('tracking');
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                          >
                            {language === 'bn' ? 'দেখুন' : 'Track'}
                          </button>
                          {isPinned && (
                            <button
                              type="button"
                              onClick={() => handleToggleFavorite(tId)}
                              title={language === 'bn' ? 'আনপিন করুন' : 'Unpin train'}
                              aria-label="Unpin train"
                              className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Custom Train & Station Alert Subscriptions */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#006A4E] dark:text-emerald-400" />
                  <span>
                    {language === 'bn' ? 'কাস্টম ট্রেন ও স্টেশন সাবস্ক্রিপশন' : 'Custom Train & Station Alerts'}
                  </span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {language === 'bn'
                    ? 'নির্দিষ্ট ট্রেন এবং স্টেশনের জন্য সার্ভার-সংরক্ষিত অ্যালার্ট যুক্ত করুন।'
                    : 'Register server-persisted alerts for specific trains and optional target stations.'}
                </p>
              </div>

              <form onSubmit={handleCreateAlert} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">{language === 'bn' ? 'ট্রেন নির্বাচন' : 'Train'}</label>
                  <select
                    value={alertTrainId}
                    onChange={(e) => setAlertTrainId(e.target.value)}
                    className="w-full px-3 min-h-[40px] text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    {trains.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.trainNumber} · {language === 'bn' ? t.nameBn : t.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {language === 'bn' ? 'অ্যালার্টের ধরন' : 'Alert Type'}
                    </label>
                    <select
                      value={alertType}
                      onChange={(e) => setAlertType(e.target.value as any)}
                      className="w-full px-3 min-h-[40px] text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    >
                      <option value="delay_update">{language === 'bn' ? 'বিলম্বের আপডেট' : 'Delay Update'}</option>
                      <option value="departure_reminder">{language === 'bn' ? 'প্রস্থান রিমাইন্ডার' : 'Departure Reminder'}</option>
                      <option value="arrival_notice">{language === 'bn' ? 'আগমন নোটিশ' : 'Arrival Notice'}</option>
                      <option value="platform_change">{language === 'bn' ? 'প্ল্যাটফর্ম পরিবর্তন' : 'Platform Change'}</option>
                      <option value="service_interruption">{language === 'bn' ? 'সেবা বিঘ্নিত নোটিশ' : 'Service Interruption'}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {language === 'bn' ? 'স্টেশন (ঐচ্ছিক)' : 'Target Station (Optional)'}
                    </label>
                    <select
                      value={alertStationId}
                      onChange={(e) => setAlertStationId(e.target.value)}
                      className="w-full px-3 min-h-[40px] text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    >
                      <option value="">{language === 'bn' ? 'সকল স্টেশন' : 'All Route Stations'}</option>
                      {stations.map((st) => (
                        <option key={st.id} value={st.id}>
                          {language === 'bn' ? st.nameBn : st.nameEn} ({st.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[40px] rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold cursor-pointer"
                >
                  {language === 'bn' ? 'অ্যালার্ট সাবস্ক্রাইব করুন' : 'Subscribe to Alert'}
                </button>
                {alertMsg && <p className="text-xs text-emerald-700 dark:text-emerald-400">{alertMsg}</p>}
              </form>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? `সক্রিয় সাবস্ক্রিপশন (${alerts.length})` : `Active Subscriptions (${alerts.length})`}
                </div>
                {alerts.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    {language === 'bn' ? 'কোনো কাস্টম অ্যালার্ট সংরক্ষিত নেই।' : 'No custom alert subscriptions yet.'}
                  </p>
                ) : (
                  alerts.map((al) => (
                    <div
                      key={al.id}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold truncate">
                          #{al.train?.trainNumber} {language === 'bn' ? al.train?.nameBn : al.train?.nameEn}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {al.alertType.replace('_', ' ')}
                          {al.station ? ` · ${language === 'bn' ? al.station.nameBn : al.station.nameEn}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteAlert(al.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg cursor-pointer shrink-0"
                        aria-label="Remove alert"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Triggered Push Notification Inbox & Official Railway Notices */}
          <div className="lg:col-span-7 space-y-5">
            {/* Triggered Push Notification Inbox */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {language === 'bn' ? 'রেলওয়ে পুশ নোটিফিকেশন ইনবক্স' : 'Triggered Push Notification Inbox'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'bn'
                      ? 'আপনার পিনকৃত বা সাবস্ক্রাইব করা ট্রেনের শনাক্তকৃত সব স্ট্যাটাস পরিবর্তন'
                      : 'Verified status transitions detected across your pinned and subscribed trains'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs">
                    <button
                      type="button"
                      onClick={() => setInboxFilter('all')}
                      className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap cursor-pointer ${
                        inboxFilter === 'all'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {language === 'bn' ? `সব (${railwayPush.inbox.length})` : `All (${railwayPush.inbox.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInboxFilter('unread')}
                      className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap cursor-pointer ${
                        inboxFilter === 'unread'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {language === 'bn' ? `অপঠিত (${railwayPush.unreadCount})` : `Unread (${railwayPush.unreadCount})`}
                    </button>
                  </div>

                  {railwayPush.unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={railwayPush.markAllInboxRead}
                      className="inline-flex items-center gap-1 px-2.5 min-h-[34px] rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'সব পঠিত' : 'Mark all read'}</span>
                    </button>
                  )}

                  {railwayPush.inbox.length > 0 && (
                    <button
                      type="button"
                      onClick={railwayPush.clearInbox}
                      className="px-2.5 min-h-[34px] rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 whitespace-nowrap cursor-pointer"
                    >
                      {language === 'bn' ? 'মুছুন' : 'Clear'}
                    </button>
                  )}
                </div>
              </div>

              {(() => {
                const visibleInbox =
                  inboxFilter === 'unread'
                    ? railwayPush.inbox.filter((item) => !item.isRead)
                    : railwayPush.inbox;

                if (visibleInbox.length === 0) {
                  return (
                    <div className="p-8 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 space-y-1.5">
                      <Bell className="w-6 h-6 text-slate-400 mx-auto" />
                      <p className="font-bold text-slate-700 dark:text-slate-300">
                        {inboxFilter === 'unread'
                          ? language === 'bn'
                            ? 'কোনো অপঠিত ট্রেন নোটিফিকেশন নেই'
                            : 'No unread train notifications'
                          : language === 'bn'
                            ? 'এখনো কোনো ট্রেন স্ট্যাটাস পরিবর্তন রেকর্ড হয়নি'
                            : 'No status change notifications captured yet'}
                      </p>
                      <p>
                        {language === 'bn'
                          ? 'পিনকৃত ট্রেনে নতুন বিলম্ব, স্টেশন আপডেট, সময়সূচি সংশোধন বা অফিশিয়াল বিজ্ঞপ্তি প্রকাশ হলে এখানে এবং আপনার ব্রাউজারে তাৎক্ষণিক অ্যালার্ট আসবে।'
                          : 'When live telemetry, operations updates, schedule changes, or official notices affect your pinned trains, alerts appear here and via browser push.'}
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-2.5 max-h-[460px] overflow-y-auto">
                    {visibleInbox.map((ev) => (
                      <div
                        key={ev.id}
                        className={`p-4 rounded-xl border space-y-1.5 text-xs ${
                          !ev.isRead
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums">
                          <span
                            className={`font-extrabold uppercase ${
                              ev.severity === 'critical'
                                ? 'text-red-600 dark:text-red-400'
                                : ev.severity === 'warning'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-[#006A4E] dark:text-emerald-400'
                            }`}
                          >
                            {ev.eventType.replace(/_/g, ' ')}
                            {ev.delayMinutes !== null ? ` · +${ev.delayMinutes}m` : ''}
                            {ev.deliveredViaBrowserPush ? ' · Browser Push Sent' : ''}
                          </span>
                          <span className="text-slate-500">
                            {ev.createdAt.slice(0, 19).replace('T', ' ')}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {language === 'bn' ? ev.titleBn : ev.titleEn}
                        </h4>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {language === 'bn' ? ev.messageBn : ev.messageEn}
                        </p>

                        <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="text-slate-500">{ev.sourceName}</span>
                          <div className="flex items-center gap-2">
                            {!ev.isRead && (
                              <button
                                type="button"
                                onClick={() => railwayPush.markInboxRead(ev.id)}
                                className="font-semibold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                              >
                                {language === 'bn' ? 'পঠিত চিহ্নিত' : 'Mark read'}
                              </button>
                            )}
                            {ev.trainId && (
                              <button
                                type="button"
                                onClick={() => {
                                  railwayPush.markInboxRead(ev.id);
                                  setSelectedTrainId(ev.trainId);
                                  setSection('tracking');
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#006A4E] text-white font-bold whitespace-nowrap cursor-pointer hover:bg-[#00553e]"
                              >
                                {language === 'bn' ? 'মানচিত্রে দেখুন' : 'Inspect on Map'}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Official Notices Feed */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {language === 'bn' ? 'বাংলাদেশ রেলওয়ে অফিশিয়াল বিজ্ঞপ্তি' : 'Official Bangladesh Railway Notices'}
              </h2>
              <div className="space-y-3">
                {notices.map((n) => (
                  <div key={n.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
                      <span className="uppercase font-bold text-[#006A4E] dark:text-emerald-400">
                        {n.noticeType.replace('_', ' ')}
                      </span>
                      <span>{n.publishedAt.slice(0, 10)}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {language === 'bn' ? n.titleBn : n.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {language === 'bn' ? n.summaryBn : n.summaryEn}
                    </p>
                    <a
                      href={n.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#006A4E] dark:text-emerald-400 hover:underline"
                    >
                      <span>{n.sourceName}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: ADMIN & OPERATIONS CONSOLE */}
      {section === 'admin' && (
        <RailwayAdminPanel
          language={language}
          trains={trains}
          stations={stations}
          routes={routes}
          onDataUpdated={loadAllData}
        />
      )}

      {/* Citizen Discrepancy Report Modal */}
      {reportModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {language === 'bn' ? 'রেলওয়ে তথ্য অসঙ্গতি রিপোর্ট' : 'Report Railway Data Discrepancy'}
              </h3>
              <button
                type="button"
                onClick={() => setReportModal((p) => ({ ...p, open: false }))}
                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs font-semibold text-[#006A4E] dark:text-emerald-400">{reportModal.entityTitle}</div>
            <form onSubmit={handleSubmitDiscrepancy} className="space-y-3">
              <textarea
                required
                rows={3}
                value={reportIssue}
                onChange={(e) => setReportIssue(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'কোন সময়সূচি বা স্টেশনের তথ্য পরিবর্তন প্রয়োজন তা লিখুন...'
                    : 'Describe the discrepancy in timetable, off-day, or station data...'
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="text"
                value={reportCorrection}
                onChange={(e) => setReportCorrection(e.target.value)}
                placeholder={language === 'bn' ? 'সঠিক তথ্য (যদি জানা থাকে)' : 'Suggested correction (optional)'}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="text"
                value={reportSource}
                onChange={(e) => setReportSource(e.target.value)}
                placeholder={language === 'bn' ? 'রেফারেন্স লিংক বা নোটিশ নম্বর' : 'Official notice/source link (optional)'}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              {reportFeedback && <p className="text-xs text-emerald-700 dark:text-emerald-400">{reportFeedback}</p>}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportModal((p) => ({ ...p, open: false }))}
                  className="px-4 min-h-[38px] rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  {language === 'bn' ? 'বন্ধ করুন' : 'Close'}
                </button>
                <button
                  type="submit"
                  className="px-4 min-h-[38px] rounded-xl bg-[#006A4E] text-white text-xs font-bold cursor-pointer"
                >
                  {language === 'bn' ? 'রিপোর্ট জমা দিন' : 'Submit Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
