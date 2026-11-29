import type { Language } from '../types';

export type BrowserPushPermissionState = NotificationPermission | 'unsupported';

export function isBrowserNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getBrowserNotificationPermission(): BrowserPushPermissionState {
  if (!isBrowserNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

export async function requestBrowserNotificationPermission(): Promise<BrowserPushPermissionState> {
  if (!isBrowserNotificationSupported()) return 'unsupported';
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission;
  }
}

export function playRailwayAlertTone(severity: 'info' | 'warning' | 'critical'): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes =
      severity === 'critical'
        ? [880, 660, 880]
        : severity === 'warning'
          ? [660, 880]
          : [587.33, 880];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.13);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.13 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.13 + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.13);
      osc.stop(now + idx * 0.13 + 0.12);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 650);
  } catch {
    // Ignore autoplay / audio context restrictions
  }
}

export async function dispatchBrowserPushNotification(params: {
  title: string;
  body: string;
  tag: string;
  trainId?: string | null;
  severity?: 'info' | 'warning' | 'critical';
  vibrate?: boolean;
  onSelectTrain?: (trainId: string | null) => void;
}): Promise<boolean> {
  if (!isBrowserNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }

  const options: NotificationOptions & { vibrate?: number[]; renotify?: boolean } = {
    body: params.body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: params.tag,
    renotify: true,
    requireInteraction: params.severity === 'critical',
    data: {
      url: '/railway',
      trainId: params.trainId || null,
    },
  };

  if (params.vibrate && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      options.vibrate = params.severity === 'critical' ? [200, 100, 200] : [140];
      navigator.vibrate(options.vibrate);
    } catch {}
  }

  // Prefer active PWA Service Worker registration for background/OS-native reliability
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration('/');
      if (reg && reg.active && typeof reg.showNotification === 'function') {
        await reg.showNotification(params.title, options);
        return true;
      }
    } catch {
      // Fallback to Window Notification API below
    }
  }

  try {
    const notif = new Notification(params.title, options);
    notif.onclick = () => {
      try {
        window.focus();
      } catch {}
      if (params.onSelectTrain) {
        params.onSelectTrain(params.trainId || null);
      } else {
        window.dispatchEvent(
          new CustomEvent('onebd-railway-open-train', {
            detail: { trainId: params.trainId || null },
          })
        );
      }
      notif.close();
    };
    return true;
  } catch {
    return false;
  }
}

export function formatPushTestContent(language: Language): { title: string; body: string } {
  if (language === 'bn') {
    return {
      title: 'বিডি ট্রেন ট্র্যাকার — ব্রাউজার পুশ পরীক্ষা সফল',
      body: 'আপনার পিন করা ট্রেনের বড় বিলম্ব, স্টেশন আপডেট বা সময়সূচি পরিবর্তন হলে এভাবে তাৎক্ষণিক অ্যালার্ট পাবেন।',
    };
  }
  return {
    title: 'BD Train Tracker — Browser Push Check Passed',
    body: 'Instant alerts are ready. You will be notified here when a pinned or subscribed train has a major delay, station update, or schedule change.',
  };
}
