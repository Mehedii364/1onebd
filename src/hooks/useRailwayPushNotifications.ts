import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Language } from '../types';
import type {
  RailwayPushInboxItem,
  RailwayPushPreferences,
  RailwayStatusEvent,
  RailwayWatchedTrainSnapshot,
} from '../types/railwayTypes';
import { railwayService } from '../services/railwayService';
import {
  type BrowserPushPermissionState,
  dispatchBrowserPushNotification,
  formatPushTestContent,
  getBrowserNotificationPermission,
  playRailwayAlertTone,
  requestBrowserNotificationPermission,
} from '../services/railwayPushEngine';

const STORAGE_KEYS = {
  PREFS: 'onebd_railway_push_prefs_v1',
  INBOX: 'onebd_railway_push_inbox_v1',
  DELIVERED: 'onebd_railway_push_delivered_ids_v1',
  LAST_SYNC: 'onebd_railway_push_since_v1',
};

const DEFAULT_PREFS: RailwayPushPreferences = {
  enabled: true,
  autoWatchPinned: true,
  minDelayThresholdMinutes: 15,
  notifyOnDelay: true,
  notifyOnStationUpdate: true,
  notifyOnStatusRecovery: true,
  notifyOnStaleOrUnavailable: false,
  notifyOnScheduleChange: true,
  notifyOnOfficialNotices: true,
  soundEnabled: true,
  vibrateEnabled: true,
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function matchesPushRules(
  ev: RailwayStatusEvent,
  prefs: RailwayPushPreferences,
  watchedTrainIds: Set<string>
): boolean {
  if (ev.trainId !== null && watchedTrainIds.size > 0 && !watchedTrainIds.has(ev.trainId)) {
    return false;
  }
  switch (ev.eventType) {
    case 'major_delay':
    case 'delay_update': {
      const delayPass =
        prefs.notifyOnDelay &&
        (ev.delayMinutes === null || ev.delayMinutes >= prefs.minDelayThresholdMinutes);
      const stationPass = prefs.notifyOnStationUpdate && Boolean(ev.stationId);
      return delayPass || stationPass;
    }
    case 'station_update':
    case 'approaching_station':
      return prefs.notifyOnStationUpdate;
    case 'live_active':
      return prefs.notifyOnStatusRecovery;
    case 'stale_or_unavailable':
      return prefs.notifyOnStaleOrUnavailable;
    case 'schedule_change':
      return prefs.notifyOnScheduleChange;
    case 'official_notice':
      return prefs.notifyOnOfficialNotices;
    default:
      return true;
  }
}

export interface UseRailwayPushNotificationsResult {
  permission: BrowserPushPermissionState;
  swReady: boolean;
  streamState: 'connected' | 'polling' | 'paused';
  preferences: RailwayPushPreferences;
  pinnedTrainIds: string[];
  subscribedTrainIds: string[];
  watchedTrainIds: string[];
  watchedSnapshots: RailwayWatchedTrainSnapshot[];
  inbox: RailwayPushInboxItem[];
  unreadCount: number;
  activeToasts: RailwayPushInboxItem[];
  lastCheckedAt: string | null;
  testFeedback: string | null;
  requestPermission: () => Promise<BrowserPushPermissionState>;
  updatePreferences: (patch: Partial<RailwayPushPreferences>) => void;
  syncWatchList: (pinnedIds: string[], alertTrainIds: string[]) => void;
  checkNow: () => Promise<void>;
  sendTestNotification: () => Promise<void>;
  markInboxRead: (id: string) => void;
  markAllInboxRead: () => void;
  clearInbox: () => void;
  dismissToast: (id: string) => void;
}

export function useRailwayPushNotifications(
  language: Language,
  onOpenTrain?: (trainId: string | null) => void
): UseRailwayPushNotificationsResult {
  const [permission, setPermission] = useState<BrowserPushPermissionState>(() =>
    getBrowserNotificationPermission()
  );
  const [swReady, setSwReady] = useState<boolean>(false);
  const [streamState, setStreamState] = useState<'connected' | 'polling' | 'paused'>('paused');

  const [preferences, setPreferences] = useState<RailwayPushPreferences>(() => ({
    ...DEFAULT_PREFS,
    ...readStorage<Partial<RailwayPushPreferences>>(STORAGE_KEYS.PREFS, {}),
  }));

  const [inbox, setInbox] = useState<RailwayPushInboxItem[]>(() =>
    readStorage<RailwayPushInboxItem[]>(STORAGE_KEYS.INBOX, [])
  );
  const [activeToasts, setActiveToasts] = useState<RailwayPushInboxItem[]>([]);
  const [pinnedTrainIds, setPinnedTrainIds] = useState<string[]>([]);
  const [subscribedTrainIds, setSubscribedTrainIds] = useState<string[]>([]);
  const [watchedSnapshots, setWatchedSnapshots] = useState<RailwayWatchedTrainSnapshot[]>([]);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.LAST_SYNC, null)
  );
  const [testFeedback, setTestFeedback] = useState<string | null>(null);

  const deliveredIdsRef = useRef<Set<string>>(
    new Set(readStorage<string[]>(STORAGE_KEYS.DELIVERED, []))
  );
  const prefsRef = useRef(preferences);
  prefsRef.current = preferences;
  const languageRef = useRef(language);
  languageRef.current = language;
  const onOpenTrainRef = useRef(onOpenTrain);
  onOpenTrainRef.current = onOpenTrain;

  const watchedTrainIds = useMemo(() => {
    const set = new Set<string>(subscribedTrainIds);
    if (preferences.autoWatchPinned) {
      pinnedTrainIds.forEach((id) => set.add(id));
    }
    return Array.from(set);
  }, [pinnedTrainIds, preferences.autoWatchPinned, subscribedTrainIds]);

  const watchedSetRef = useRef<Set<string>>(new Set(watchedTrainIds));
  watchedSetRef.current = new Set(watchedTrainIds);

  // Sync Service Worker readiness + notification click deep-linking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOpenEvent = (e: Event) => {
      const custom = e as CustomEvent<{ trainId?: string | null }>;
      if (onOpenTrainRef.current) {
        onOpenTrainRef.current(custom.detail?.trainId || null);
      }
    };
    window.addEventListener('onebd-railway-open-train', handleOpenEvent);

    let swMessageHandler: ((e: MessageEvent) => void) | null = null;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistration('/')
        .then((reg) => {
          setSwReady(Boolean(reg && (reg.active || reg.waiting || reg.installing)));
        })
        .catch(() => setSwReady(false));

      swMessageHandler = (event: MessageEvent) => {
        if (event.data?.type === 'ONEBD_RAILWAY_OPEN_TRAIN' && onOpenTrainRef.current) {
          onOpenTrainRef.current(event.data?.trainId || null);
        }
      };
      navigator.serviceWorker.addEventListener('message', swMessageHandler);
    }

    // Check deep-link query param ?trainId=... on initial load
    try {
      const sp = new URLSearchParams(window.location.search);
      const qTrainId = sp.get('trainId');
      if (qTrainId && onOpenTrainRef.current) {
        onOpenTrainRef.current(qTrainId);
      }
    } catch {}

    return () => {
      window.removeEventListener('onebd-railway-open-train', handleOpenEvent);
      if (swMessageHandler && 'serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', swMessageHandler);
      }
    };
  }, []);

  // Load initial favorites & alert subscriptions so background watcher starts immediately across all tabs
  useEffect(() => {
    let cancelled = false;
    Promise.all([railwayService.getFavorites(), railwayService.getAlerts()])
      .then(([favRes, alRes]) => {
        if (cancelled) return;
        setPinnedTrainIds(favRes.trainIds || []);
        setSubscribedTrainIds(
          Array.from(new Set((alRes.alerts || []).map((a) => a.trainId).filter(Boolean)))
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const syncWatchList = useCallback((pinnedIds: string[], alertTrainIds: string[]) => {
    setPinnedTrainIds(Array.from(new Set(pinnedIds)));
    setSubscribedTrainIds(Array.from(new Set(alertTrainIds)));
  }, []);

  const updatePreferences = useCallback((patch: Partial<RailwayPushPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.PREFS, next);
      return next;
    });
  }, []);

  const requestPermission = useCallback(async () => {
    const nextPerm = await requestBrowserNotificationPermission();
    setPermission(nextPerm);
    if (nextPerm === 'granted') {
      updatePreferences({ enabled: true });
    }
    return nextPerm;
  }, [updatePreferences]);

  const dismissToast = useCallback((id: string) => {
    setActiveToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const processIncomingEvents = useCallback(
    async (events: RailwayStatusEvent[], suppressNativeOnInitialBackfill = false) => {
      if (!events || events.length === 0) return;
      const prefs = prefsRef.current;
      const watchedSet = watchedSetRef.current;
      const lang = languageRef.current;

      const freshMatched: RailwayPushInboxItem[] = [];

      // Process oldest-to-newest so inbox preserves latest-first ordering cleanly
      const sortedAsc = [...events].sort((a, b) => a.createdAt.localeCompare(b.createdAt));

      for (const ev of sortedAsc) {
        if (deliveredIdsRef.current.has(ev.id)) continue;
        if (!matchesPushRules(ev, prefs, watchedSet)) continue;

        deliveredIdsRef.current.add(ev.id);

        let deliveredViaBrowser = false;
        if (!suppressNativeOnInitialBackfill && getBrowserNotificationPermission() === 'granted') {
          deliveredViaBrowser = await dispatchBrowserPushNotification({
            title: lang === 'bn' ? ev.titleBn : ev.titleEn,
            body: lang === 'bn' ? ev.messageBn : ev.messageEn,
            tag: `onebd-rail-${ev.trainId || ev.eventType}`,
            trainId: ev.trainId,
            severity: ev.severity,
            vibrate: prefs.vibrateEnabled,
            onSelectTrain: (tId) => onOpenTrainRef.current?.(tId),
          });
        }

        const item: RailwayPushInboxItem = {
          ...ev,
          isRead: false,
          deliveredViaBrowserPush: deliveredViaBrowser,
        };
        freshMatched.unshift(item);
      }

      if (freshMatched.length === 0) return;

      const trimmedIds = Array.from(deliveredIdsRef.current).slice(-300);
      deliveredIdsRef.current = new Set(trimmedIds);
      writeStorage(STORAGE_KEYS.DELIVERED, trimmedIds);

      setInbox((prev) => {
        const merged = [...freshMatched, ...prev].slice(0, 100);
        writeStorage(STORAGE_KEYS.INBOX, merged);
        return merged;
      });

      if (!suppressNativeOnInitialBackfill) {
        if (prefs.soundEnabled) {
          const topSeverity = freshMatched.some((m) => m.severity === 'critical')
            ? 'critical'
            : freshMatched.some((m) => m.severity === 'warning')
              ? 'warning'
              : 'info';
          playRailwayAlertTone(topSeverity);
        }

        setActiveToasts((prev) => [...freshMatched.slice(0, 2), ...prev].slice(0, 3));
        for (const item of freshMatched.slice(0, 2)) {
          setTimeout(() => {
            setActiveToasts((prev) => prev.filter((t) => t.id !== item.id));
          }, 11_000);
        }
      }
    },
    []
  );

  const checkNow = useCallback(async () => {
    const prefs = prefsRef.current;
    if (!prefs.enabled) return;

    const currentWatched = Array.from(watchedSetRef.current);
    if (currentWatched.length === 0 && !prefs.notifyOnOfficialNotices) {
      setWatchedSnapshots([]);
      return;
    }

    const storedSince = readStorage<string | null>(STORAGE_KEYS.LAST_SYNC, null);
    try {
      const res = await railwayService.getNotificationFeed({
        since: storedSince,
        trainIds: currentWatched,
        includeNotices: prefs.notifyOnOfficialNotices,
      });
      setWatchedSnapshots(res.watchedTrains || []);
      const isInitialBaseline = storedSince === null;
      await processIncomingEvents(res.events || [], isInitialBaseline);
      writeStorage(STORAGE_KEYS.LAST_SYNC, res.serverTime);
      setLastCheckedAt(res.serverTime);
    } catch {
      // Keep quiet on transient offline poll failure
    }
  }, [processIncomingEvents]);

  // Real-time SSE stream + fallback 20s polling whenever watching >=1 train or notices
  useEffect(() => {
    const shouldWatch =
      preferences.enabled && (watchedTrainIds.length > 0 || preferences.notifyOnOfficialNotices);

    if (!shouldWatch) {
      setStreamState('paused');
      return;
    }

    // Immediate baseline/delta sync
    checkNow();

    let es: EventSource | null = null;
    if (typeof window !== 'undefined' && typeof EventSource !== 'undefined') {
      const url = railwayService.getNotificationStreamUrl({
        trainIds: watchedTrainIds,
        includeNotices: preferences.notifyOnOfficialNotices,
      });
      es = new EventSource(url);
      es.addEventListener('connected', () => {
        setStreamState('connected');
      });
      es.addEventListener('status_change', (e: MessageEvent) => {
        try {
          const ev = JSON.parse(e.data) as RailwayStatusEvent;
          processIncomingEvents([ev], false);
          writeStorage(STORAGE_KEYS.LAST_SYNC, ev.createdAt);
          setLastCheckedAt(new Date().toISOString());
          // Refresh watched snapshots cleanly
          railwayService
            .getNotificationFeed({
              since: ev.createdAt,
              trainIds: watchedTrainIds,
              includeNotices: preferences.notifyOnOfficialNotices,
            })
            .then((res) => setWatchedSnapshots(res.watchedTrains || []))
            .catch(() => {});
        } catch {}
      });
      es.onerror = () => {
        setStreamState('polling');
      };
    } else {
      setStreamState('polling');
    }

    // Periodic 25s poll also catches passive STALE_DATA transitions & offline recovery
    const interval = setInterval(() => {
      checkNow();
    }, 25_000);

    const handleOnline = () => checkNow();
    window.addEventListener('online', handleOnline);

    return () => {
      if (es) es.close();
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
    };
  }, [
    checkNow,
    preferences.enabled,
    preferences.notifyOnOfficialNotices,
    processIncomingEvents,
    watchedTrainIds,
  ]);

  const sendTestNotification = useCallback(async () => {
    setTestFeedback(null);
    let perm = getBrowserNotificationPermission();
    if (perm === 'default') {
      perm = await requestPermission();
    }
    if (perm === 'unsupported') {
      setTestFeedback(
        language === 'bn'
          ? 'এই ব্রাউজারে Web Notification API সমর্থিত নয়।'
          : 'Web Notification API is not supported in this browser.'
      );
      return;
    }
    if (perm !== 'granted') {
      setTestFeedback(
        language === 'bn'
          ? 'ব্রাউজার নোটিফিকেশন অনুমতি ব্লক করা আছে। ব্রাউজার সেটিংস থেকে অনুমতি দিন।'
          : 'Notification permission is denied. Please allow notifications in browser site settings.'
      );
      return;
    }

    const content = formatPushTestContent(language);
    const ok = await dispatchBrowserPushNotification({
      title: content.title,
      body: content.body,
      tag: `onebd-rail-test-${Date.now()}`,
      severity: 'info',
      vibrate: preferences.vibrateEnabled,
      onSelectTrain: (tId) => onOpenTrainRef.current?.(tId),
    });

    if (preferences.soundEnabled) {
      playRailwayAlertTone('info');
    }

    setTestFeedback(
      ok
        ? language === 'bn'
          ? 'ব্রাউজার টেস্ট পুশ পাঠানো হয়েছে! আপনার ডিভাইস/ব্রাউজার পপআপ পরীক্ষা করুন।'
          : 'Browser test push dispatched! Check your browser/OS notification popup.'
        : language === 'bn'
          ? 'নোটিফিকেশন ডিসপ্যাচ ব্যর্থ হয়েছে।'
          : 'Notification dispatch was blocked by browser policy.'
    );
  }, [language, preferences.soundEnabled, preferences.vibrateEnabled, requestPermission]);

  const markInboxRead = useCallback((id: string) => {
    setInbox((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, isRead: true } : item));
      writeStorage(STORAGE_KEYS.INBOX, next);
      return next;
    });
  }, []);

  const markAllInboxRead = useCallback(() => {
    setInbox((prev) => {
      const next = prev.map((item) => ({ ...item, isRead: true }));
      writeStorage(STORAGE_KEYS.INBOX, next);
      return next;
    });
  }, []);

  const clearInbox = useCallback(() => {
    setInbox([]);
    writeStorage(STORAGE_KEYS.INBOX, []);
  }, []);

  const unreadCount = useMemo(() => inbox.filter((i) => !i.isRead).length, [inbox]);

  return {
    permission,
    swReady,
    streamState,
    preferences,
    pinnedTrainIds,
    subscribedTrainIds,
    watchedTrainIds,
    watchedSnapshots,
    inbox,
    unreadCount,
    activeToasts,
    lastCheckedAt,
    testFeedback,
    requestPermission,
    updatePreferences,
    syncWatchList,
    checkNow,
    sendTestNotification,
    markInboxRead,
    markAllInboxRead,
    clearInbox,
    dismissToast,
  };
}
