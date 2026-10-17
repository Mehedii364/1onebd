import crypto from 'crypto';
import { readJsonFile, writeJsonFile } from './db.js';

export interface ClickEvent {
  id: string;
  featureId: string;
  category: string;
  route: string;
  timestamp: string;
  sessionToken?: string;
  metadata?: Record<string, any>;
}

export interface VisitSession {
  token: string;
  ipHash: string;
  route: string;
  device: 'mobile' | 'desktop' | 'tablet';
  browser: string;
  timestamp: string;
  lastActiveAt: number;
}

export interface AnalyticsAggregate {
  totalVisits: number;
  totalPageViews: number;
  totalClicks: number;
  uniqueVisitorsCount: number;
  activeVisitorsWindow: number;
  todayVisits: number;
  todayClicks: number;
  routeVisits: Record<string, number>;
  featureClicks: Record<string, number>;
  categoryClicks: Record<string, number>;
  deviceBreakdown: { mobile: number; desktop: number; tablet: number };
  browserBreakdown: Record<string, number>;
  hourlyVisits: { hour: string; visits: number; clicks: number }[];
  dailyTrends: { date: string; visits: number; unique: number; clicks: number }[];
}

// In-memory visit deduplication map (token -> last recorded timestamp)
const recentVisitDeduplication = new Map<string, number>();
const recentClickDeduplication = new Map<string, number>();

// Active visitors window: 15 minutes
const ACTIVE_WINDOW_MS = 15 * 60 * 1000;

export function recordVisit(data: {
  token?: string;
  route: string;
  userAgent?: string;
  ip?: string;
  referrer?: string;
}): { success: boolean; sessionToken: string; isNewVisit: boolean } {
  const now = Date.now();
  const sessionToken = data.token || crypto.randomBytes(16).toString('hex');

  // Avoid duplicate counting within 30 seconds for the same route & session (e.g. React StrictMode)
  const dedupKey = `${sessionToken}:${data.route || '/'}`;
  const lastRecorded = recentVisitDeduplication.get(dedupKey);
  if (lastRecorded && now - lastRecorded < 30000) {
    return { success: true, sessionToken, isNewVisit: false };
  }
  recentVisitDeduplication.set(dedupKey, now);

  const cleanIp = (data.ip || '127.0.0.1').replace(/^.*:/, '');
  const ipHash = crypto
    .createHash('sha256')
    .update(`${cleanIp}-${new Date().toISOString().slice(0, 10)}`)
    .digest('hex')
    .slice(0, 16);

  // Parse User Agent device & browser
  const ua = (data.userAgent || '').toLowerCase();
  let device: 'mobile' | 'desktop' | 'tablet' = 'desktop';
  if (/mobile|android|iphone/i.test(ua)) {
    device = 'mobile';
  } else if (/ipad|tablet/i.test(ua)) {
    device = 'tablet';
  }

  let browser = 'Chrome';
  if (/firefox/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = 'Safari';
  else if (/edg/i.test(ua)) browser = 'Edge';
  else if (/opera|opr/i.test(ua)) browser = 'Opera';

  // Read current visits
  const visits = readJsonFile<VisitSession[]>('visits.json', []);
  const newVisit: VisitSession = {
    token: sessionToken,
    ipHash,
    route: data.route || '/',
    device,
    browser,
    timestamp: new Date().toISOString(),
    lastActiveAt: now,
  };

  // Keep last 5000 visits to avoid unbounded growth
  const updated = [newVisit, ...visits].slice(0, 5000);
  writeJsonFile('visits.json', updated);

  return { success: true, sessionToken, isNewVisit: true };
}

export function recordClick(data: {
  featureId: string;
  category?: string;
  route?: string;
  sessionToken?: string;
  metadata?: Record<string, any>;
}): { success: boolean; eventId: string } {
  const now = Date.now();
  const dedupKey = `${data.sessionToken || 'anon'}:${data.featureId}`;
  const lastClick = recentClickDeduplication.get(dedupKey);
  // Avoid duplicate clicks within 350ms (double clicks)
  if (lastClick && now - lastClick < 350) {
    return { success: true, eventId: 'deduped' };
  }
  recentClickDeduplication.set(dedupKey, now);

  const clicks = readJsonFile<ClickEvent[]>('clicks.json', []);
  const eventId = `clk-${now}-${crypto.randomBytes(3).toString('hex')}`;
  const newClick: ClickEvent = {
    id: eventId,
    featureId: data.featureId || 'unknown.button',
    category: data.category || 'general',
    route: data.route || '/',
    timestamp: new Date().toISOString(),
    sessionToken: data.sessionToken,
    metadata: data.metadata,
  };

  // Keep last 10,000 clicks
  const updated = [newClick, ...clicks].slice(0, 10000);
  writeJsonFile('clicks.json', updated);

  return { success: true, eventId };
}

export function getAnalyticsOverview(startDate?: string, endDate?: string): AnalyticsAggregate {
  let visits = readJsonFile<VisitSession[]>('visits.json', []);
  let clicks = readJsonFile<ClickEvent[]>('clicks.json', []);

  if (startDate) {
    visits = visits.filter((v) => v.timestamp >= startDate);
    clicks = clicks.filter((c) => c.timestamp >= startDate);
  }
  if (endDate) {
    visits = visits.filter((v) => v.timestamp <= endDate);
    clicks = clicks.filter((c) => c.timestamp <= endDate);
  }

  const now = Date.now();
  const todayStr = new Date().toISOString().slice(0, 10);

  const uniqueIps = new Set<string>();
  let activeCount = 0;
  let todayVisits = 0;
  const routeVisits: Record<string, number> = {};
  const deviceBreakdown = { mobile: 0, desktop: 0, tablet: 0 };
  const browserBreakdown: Record<string, number> = {};

  visits.forEach((v) => {
    uniqueIps.add(v.ipHash);
    if (now - v.lastActiveAt < ACTIVE_WINDOW_MS) {
      activeCount++;
    }
    if (v.timestamp.startsWith(todayStr)) {
      todayVisits++;
    }
    routeVisits[v.route] = (routeVisits[v.route] || 0) + 1;
    if (v.device in deviceBreakdown) {
      deviceBreakdown[v.device]++;
    }
    browserBreakdown[v.browser] = (browserBreakdown[v.browser] || 0) + 1;
  });

  let todayClicks = 0;
  const featureClicks: Record<string, number> = {};
  const categoryClicks: Record<string, number> = {};

  clicks.forEach((c) => {
    if (c.timestamp.startsWith(todayStr)) {
      todayClicks++;
    }
    featureClicks[c.featureId] = (featureClicks[c.featureId] || 0) + 1;
    categoryClicks[c.category] = (categoryClicks[c.category] || 0) + 1;
  });

  // Calculate past 7 days daily trends (or span of dates)
  const dailyTrends: { date: string; visits: number; unique: number; clicks: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now - i * 86400000);
    const dateStr = d.toISOString().slice(0, 10);
    const dayVisits = visits.filter((v) => v.timestamp.startsWith(dateStr));
    const dayClicks = clicks.filter((c) => c.timestamp.startsWith(dateStr));
    const dayUniques = new Set(dayVisits.map((v) => v.ipHash)).size;

    dailyTrends.push({
      date: dateStr,
      visits: dayVisits.length,
      unique: dayUniques,
      clicks: dayClicks.length,
    });
  }

  // Hourly visits for today
  const hourlyVisits: { hour: string; visits: number; clicks: number }[] = [];
  for (let h = 0; h < 24; h++) {
    const hourLabel = `${h.toString().padStart(2, '0')}:00`;
    const hourPrefix = `${todayStr}T${h.toString().padStart(2, '0')}`;
    const hVisits = visits.filter((v) => v.timestamp.startsWith(hourPrefix)).length;
    const hClicks = clicks.filter((c) => c.timestamp.startsWith(hourPrefix)).length;
    hourlyVisits.push({ hour: hourLabel, visits: hVisits, clicks: hClicks });
  }

  return {
    totalVisits: visits.length,
    totalPageViews: visits.length,
    totalClicks: clicks.length,
    uniqueVisitorsCount: uniqueIps.size,
    activeVisitorsWindow: Math.max(activeCount, 1),
    todayVisits,
    todayClicks,
    routeVisits,
    featureClicks,
    categoryClicks,
    deviceBreakdown,
    browserBreakdown,
    hourlyVisits,
    dailyTrends,
  };
}

export function getClickEventsList(
  limit = 100,
  category?: string,
  startDate?: string,
  endDate?: string
): ClickEvent[] {
  let clicks = readJsonFile<ClickEvent[]>('clicks.json', []);
  if (category && category !== 'all') {
    clicks = clicks.filter((c) => c.category === category);
  }
  if (startDate) {
    clicks = clicks.filter((c) => c.timestamp >= startDate);
  }
  if (endDate) {
    clicks = clicks.filter((c) => c.timestamp <= endDate);
  }
  return clicks.slice(0, limit);
}
