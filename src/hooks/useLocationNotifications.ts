import { useState, useEffect, useMemo, useCallback } from 'react';
import { DISTRICTS, DIVISIONS } from '../data/bangladeshData';
import {
  STATIC_GOVERNMENT_ALERTS,
  GovernmentLocationAlert,
  NotificationCategory,
  buildSelectedDistrictPortalAlert,
  getDistrictById,
  getDivisionById,
} from '../data/locationNotificationsData';

export interface UserNotificationLocation {
  divisionId: string;
  districtId: string;
  upazilaName?: string;
}

export interface NotificationPreferences {
  enabledCategories: Record<NotificationCategory, boolean>;
  includeNationalAlerts: boolean;
}

const STORAGE_KEYS = {
  LOCATION: 'onebd_user_location_v1',
  READ_IDS: 'onebd_notif_read_ids_v1',
  PINNED_IDS: 'onebd_notif_pinned_ids_v1',
  DISMISSED_IDS: 'onebd_notif_dismissed_ids_v1',
  PREFS: 'onebd_notif_prefs_v1',
};

const DEFAULT_LOCATION: UserNotificationLocation = {
  divisionId: 'dhaka',
  districtId: 'gazipur',
  upazilaName: 'গাজীপুর সদর',
};

const DEFAULT_PREFS: NotificationPreferences = {
  enabledCategories: {
    urgent: true,
    circular: true,
    service_update: true,
    recruitment: true,
    utility_infra: true,
  },
  includeNationalAlerts: true,
};

function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function readJsonFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface EnrichedLocationAlert extends GovernmentLocationAlert {
  relevanceType: 'district_exact' | 'division_match' | 'national';
  isRead: boolean;
  isPinned: boolean;
}

export function useLocationNotifications() {
  const [location, setLocationState] = useState<UserNotificationLocation>(() =>
    readJsonFromStorage<UserNotificationLocation>(STORAGE_KEYS.LOCATION, DEFAULT_LOCATION)
  );
  const [readIds, setReadIds] = useState<string[]>(() =>
    readJsonFromStorage<string[]>(STORAGE_KEYS.READ_IDS, [])
  );
  const [pinnedIds, setPinnedIds] = useState<string[]>(() =>
    readJsonFromStorage<string[]>(STORAGE_KEYS.PINNED_IDS, [])
  );
  const [dismissedIds, setDismissedIds] = useState<string[]>(() =>
    readJsonFromStorage<string[]>(STORAGE_KEYS.DISMISSED_IDS, [])
  );
  const [preferences, setPreferencesState] = useState<NotificationPreferences>(() =>
    readJsonFromStorage<NotificationPreferences>(STORAGE_KEYS.PREFS, DEFAULT_PREFS)
  );
  const [isDetectingGeo, setIsDetectingGeo] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const selectedDivision = useMemo(
    () => getDivisionById(location.divisionId) || DIVISIONS[0],
    [location.divisionId]
  );

  const selectedDistrict = useMemo(() => {
    const found = getDistrictById(location.districtId);
    if (found && found.divisionId === selectedDivision.id) return found;
    return DISTRICTS.find((d) => d.divisionId === selectedDivision.id) || DISTRICTS[0];
  }, [location.districtId, selectedDivision.id]);

  // Persist changes safely to localStorage
  const setLocation = useCallback((next: UserNotificationLocation) => {
    setLocationState(next);
    setGeoError(null);
    try {
      localStorage.setItem(STORAGE_KEYS.LOCATION, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('onebd-location-updated', { detail: next }));
    } catch {}
  }, []);

  // Listen to external location updates (e.g., from HomeOverview quick location picker)
  useEffect(() => {
    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<UserNotificationLocation>;
      if (custom.detail && custom.detail.divisionId && custom.detail.districtId) {
        setLocationState(custom.detail);
      }
    };
    window.addEventListener('onebd-location-updated', handleSync);
    return () => window.removeEventListener('onebd-location-updated', handleSync);
  }, []);

  const persistArray = (key: string, value: string[]) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };

  const setPreferences = useCallback((next: NotificationPreferences) => {
    setPreferencesState(next);
    try {
      localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(next));
    } catch {}
  }, []);

  const toggleCategoryPreference = useCallback(
    (cat: NotificationCategory) => {
      setPreferences({
        ...preferences,
        enabledCategories: {
          ...preferences.enabledCategories,
          [cat]: !preferences.enabledCategories[cat],
        },
      });
    },
    [preferences, setPreferences]
  );

  const toggleIncludeNational = useCallback(() => {
    setPreferences({
      ...preferences,
      includeNationalAlerts: !preferences.includeNationalAlerts,
    });
  }, [preferences, setPreferences]);

  // Real browser geolocation -> nearest Bangladesh district via Haversine distance
  const detectUserLocation = useCallback(
    (language: 'bn' | 'en' = 'bn') => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        setGeoError(
          language === 'bn'
            ? 'আপনার ব্রাউজার জিওলোকেশন সমর্থন করে না। অনুগ্রহ করে ম্যানুয়ালি জেলা নির্বাচন করুন।'
            : 'Geolocation is not supported by your browser. Please select your district manually.'
        );
        return;
      }

      setIsDetectingGeo(true);
      setGeoError(null);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          let nearest = DISTRICTS[0];
          let minDist = Infinity;

          for (const d of DISTRICTS) {
            const dist = haversineDistanceKm(latitude, longitude, d.lat, d.lng);
            if (dist < minDist) {
              minDist = dist;
              nearest = d;
            }
          }

          setLocation({
            divisionId: nearest.divisionId,
            districtId: nearest.id,
            upazilaName: nearest.upazilas[0] || '',
          });
          setIsDetectingGeo(false);
        },
        () => {
          setIsDetectingGeo(false);
          setGeoError(
            language === 'bn'
              ? 'লোকেশন অনুমতি পাওয়া যায়নি। নিচের তালিকা থেকে আপনার বিভাগ ও জেলা নির্বাচন করুন।'
              : 'Location permission denied. Select your division and district below.'
          );
        },
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
      );
    },
    [setLocation]
  );

  // Combine static location-targeted alerts + dynamic district DC portal alert
  const allRelevantAlerts: EnrichedLocationAlert[] = useMemo(() => {
    const readSet = new Set(readIds);
    const pinnedSet = new Set(pinnedIds);
    const dismissedSet = new Set(dismissedIds);

    const districtPortalAlert = buildSelectedDistrictPortalAlert(selectedDistrict, selectedDivision);
    const combined = [districtPortalAlert, ...STATIC_GOVERNMENT_ALERTS];

    const matched: EnrichedLocationAlert[] = [];

    for (const alert of combined) {
      if (dismissedSet.has(alert.id)) continue;
      if (!preferences.enabledCategories[alert.category]) continue;

      let relevanceType: EnrichedLocationAlert['relevanceType'] | null = null;

      if (alert.targetDistrictIds?.includes(selectedDistrict.id)) {
        relevanceType = 'district_exact';
      } else if (alert.targetDivisionIds?.includes(selectedDivision.id)) {
        relevanceType = 'division_match';
      } else if (alert.scope === 'national' && preferences.includeNationalAlerts) {
        relevanceType = 'national';
      }

      if (!relevanceType) continue;

      matched.push({
        ...alert,
        relevanceType,
        isRead: readSet.has(alert.id),
        isPinned: pinnedSet.has(alert.id),
      });
    }

    // Rank: Pinned first -> Unread -> District Exact -> Division Match -> Critical -> Recent Date
    const relevanceRank = { district_exact: 3, division_match: 2, national: 1 };
    const severityRank = { critical: 3, important: 2, standard: 1 };

    matched.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      if (a.isRead !== b.isRead) return a.isRead ? 1 : -1;
      if (relevanceRank[a.relevanceType] !== relevanceRank[b.relevanceType]) {
        return relevanceRank[b.relevanceType] - relevanceRank[a.relevanceType];
      }
      if (severityRank[a.severity] !== severityRank[b.severity]) {
        return severityRank[b.severity] - severityRank[a.severity];
      }
      return b.publishedDate.localeCompare(a.publishedDate);
    });

    return matched;
  }, [
    selectedDistrict,
    selectedDivision,
    readIds,
    pinnedIds,
    dismissedIds,
    preferences,
  ]);

  const unreadCount = useMemo(
    () => allRelevantAlerts.filter((a) => !a.isRead).length,
    [allRelevantAlerts]
  );

  const localUnreadCount = useMemo(
    () =>
      allRelevantAlerts.filter(
        (a) => !a.isRead && (a.relevanceType === 'district_exact' || a.relevanceType === 'division_match')
      ).length,
    [allRelevantAlerts]
  );

  const localTotalCount = useMemo(
    () =>
      allRelevantAlerts.filter(
        (a) => a.relevanceType === 'district_exact' || a.relevanceType === 'division_match'
      ).length,
    [allRelevantAlerts]
  );

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      persistArray(STORAGE_KEYS.READ_IDS, next);
      return next;
    });
  }, []);

  const toggleReadStatus = useCallback((id: string) => {
    setReadIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      persistArray(STORAGE_KEYS.READ_IDS, next);
      return next;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    const allIds = Array.from(new Set([...readIds, ...allRelevantAlerts.map((a) => a.id)]));
    setReadIds(allIds);
    persistArray(STORAGE_KEYS.READ_IDS, allIds);
  }, [readIds, allRelevantAlerts]);

  const togglePin = useCallback((id: string) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      persistArray(STORAGE_KEYS.PINNED_IDS, next);
      return next;
    });
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setDismissedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      persistArray(STORAGE_KEYS.DISMISSED_IDS, next);
      return next;
    });
  }, []);

  const restoreDismissedAlerts = useCallback(() => {
    setDismissedIds([]);
    persistArray(STORAGE_KEYS.DISMISSED_IDS, []);
  }, []);

  return {
    location,
    setLocation,
    selectedDivision,
    selectedDistrict,
    allRelevantAlerts,
    unreadCount,
    localUnreadCount,
    localTotalCount,
    dismissedCount: dismissedIds.length,
    preferences,
    toggleCategoryPreference,
    toggleIncludeNational,
    isDetectingGeo,
    geoError,
    detectUserLocation,
    markAsRead,
    toggleReadStatus,
    markAllAsRead,
    togglePin,
    dismissAlert,
    restoreDismissedAlerts,
  };
}
