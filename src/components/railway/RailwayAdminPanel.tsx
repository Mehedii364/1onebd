import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  FileWarning,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Server,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type { Language } from '../../types';
import type {
  RailwayEnrichedTrain,
  RailwayRoute,
  RailwayStation,
  TrackingState,
  TrainCategory,
} from '../../types/railwayTypes';
import { railwayService, type RailwayAdminOverviewResponse } from '../../services/railwayService';

interface RailwayAdminPanelProps {
  language: Language;
  trains: RailwayEnrichedTrain[];
  stations: RailwayStation[];
  routes: RailwayRoute[];
  onDataUpdated: () => void;
}

export const RailwayAdminPanel: React.FC<RailwayAdminPanelProps> = ({
  language,
  trains,
  stations,
  routes,
  onDataUpdated,
}) => {
  const [authUser, setAuthUser] = useState<{
    username: string;
    role: string;
    displayName: string;
  } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [adminTab, setAdminTab] = useState<'providers' | 'telemetry' | 'trains' | 'notices'>('providers');
  const [overview, setOverview] = useState<RailwayAdminOverviewResponse | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Provider config state
  const [endpointUrl, setEndpointUrl] = useState('');
  const [authHeaderName, setAuthHeaderName] = useState('Authorization');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [pollInterval, setPollInterval] = useState(60);
  const [staleMinutes, setStaleMinutes] = useState(15);
  const [providerEnabled, setProviderEnabled] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Operational telemetry form
  const [opsTrainId, setOpsTrainId] = useState(trains[0]?.id || '');
  const [opsState, setOpsState] = useState<TrackingState>('LIVE');
  const [opsCurrStationId, setOpsCurrStationId] = useState('');
  const [opsNextStationId, setOpsNextStationId] = useState('');
  const [opsLocationText, setOpsLocationText] = useState('');
  const [opsDelayMins, setOpsDelayMins] = useState('');
  const [opsProgressPct, setOpsProgressPct] = useState('');
  const [opsLat, setOpsLat] = useState('');
  const [opsLng, setOpsLng] = useState('');
  const [opsSourceName, setOpsSourceName] = useState('Bangladesh Railway Operations Desk');
  const [opsSourceUrl, setOpsSourceUrl] = useState('https://railway.gov.bd/');

  // Create train form
  const [newTrainNumber, setNewTrainNumber] = useState('');
  const [newTrainNameBn, setNewTrainNameBn] = useState('');
  const [newTrainNameEn, setNewTrainNameEn] = useState('');
  const [newTrainCategory, setNewTrainCategory] = useState<TrainCategory>('intercity');
  const [newTrainZone, setNewTrainZone] = useState<'East' | 'West'>('East');
  const [newTrainRouteId, setNewTrainRouteId] = useState(routes[0]?.id || '');
  const [newTrainOriginId, setNewTrainOriginId] = useState(stations[0]?.id || '');
  const [newTrainDestId, setNewTrainDestId] = useState(stations[1]?.id || '');
  const [newTrainDep, setNewTrainDep] = useState('07:00');
  const [newTrainArr, setNewTrainArr] = useState('12:30');
  const [newTrainOffBn, setNewTrainOffBn] = useState('কোনো সাপ্তাহিক ছুটি নেই');
  const [newTrainOffEn, setNewTrainOffEn] = useState('Daily');

  // Create notice form
  const [noticeTitleBn, setNoticeTitleBn] = useState('');
  const [noticeTitleEn, setNoticeTitleEn] = useState('');
  const [noticeSummaryBn, setNoticeSummaryBn] = useState('');
  const [noticeSummaryEn, setNoticeSummaryEn] = useState('');
  const [noticeSeverity, setNoticeSeverity] = useState<'info' | 'warning' | 'critical'>('info');

  const checkSession = async () => {
    try {
      const res = await railwayService.getAuthMe();
      if (res.authenticated && res.user) {
        setAuthUser({
          username: res.user.username,
          role: res.user.role,
          displayName: res.user.displayName,
        });
      } else {
        setAuthUser(null);
      }
    } catch {
      setAuthUser(null);
    } finally {
      setAuthChecked(true);
    }
  };

  const loadAdminData = async () => {
    setLoadingOverview(true);
    try {
      const data = await railwayService.getAdminOverview();
      setOverview(data);
      const src = data.trackingSources[0];
      if (src) {
        setEndpointUrl(src.endpointUrl || '');
        setAuthHeaderName(src.authHeaderName || 'Authorization');
        setPollInterval(src.pollIntervalSeconds || 60);
        setStaleMinutes(src.staleThresholdMinutes || 15);
        setProviderEnabled(src.isEnabled);
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setLoadingOverview(false);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (authUser && ['super_admin', 'admin', 'editor', 'analyst'].includes(authUser.role)) {
      loadAdminData();
    }
  }, [authUser]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const res = await railwayService.loginAuth(loginUsername.trim(), loginPassword);
      setAuthUser({
        username: res.user.username,
        role: res.user.role,
        displayName: res.user.displayName,
      });
      setLoginPassword('');
    } catch (err: any) {
      setLoginError(err.message || 'Authentication failed.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await railwayService.logoutAuth().catch(() => {});
    setAuthUser(null);
    setOverview(null);
  };

  const handleSaveProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!overview?.trackingSources[0]) return;
    setStatusMessage(null);
    try {
      await railwayService.updateTrackingSource(overview.trackingSources[0].id, {
        endpointUrl: endpointUrl.trim(),
        authHeaderName: authHeaderName.trim() || 'Authorization',
        ...(apiKeyInput.trim() ? { apiKey: apiKeyInput.trim() } : {}),
        pollIntervalSeconds: pollInterval,
        staleThresholdMinutes: staleMinutes,
        isEnabled: providerEnabled,
      });
      setApiKeyInput('');
      setStatusMessage({
        type: 'success',
        text:
          language === 'bn'
            ? 'টেলিমেট্রি গেটওয়ে কনফিগারেশন নিরাপদে সংরক্ষিত হয়েছে।'
            : 'Telemetry gateway configuration saved server-side.',
      });
      await loadAdminData();
      onDataUpdated();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleSyncProvider = async () => {
    if (!overview?.trackingSources[0]) return;
    setIsSyncing(true);
    setStatusMessage(null);
    try {
      const res = await railwayService.syncTrackingSource(overview.trackingSources[0].id);
      setStatusMessage({
        type: res.success ? 'success' : 'error',
        text: res.message,
      });
      await loadAdminData();
      onDataUpdated();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleRecordTelemetry = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    try {
      await railwayService.recordOperationalTelemetry({
        trainId: opsTrainId,
        trackingState: opsState,
        currentStationId: opsCurrStationId || null,
        nextStationId: opsNextStationId || null,
        lastReportedLocation: opsLocationText.trim() || undefined,
        delayMinutes: opsDelayMins !== '' ? Number(opsDelayMins) : null,
        progressPercentage: opsProgressPct !== '' ? Number(opsProgressPct) : null,
        latitude: opsLat !== '' ? Number(opsLat) : null,
        longitude: opsLng !== '' ? Number(opsLng) : null,
        sourceName: opsSourceName.trim(),
        sourceUrl: opsSourceUrl.trim(),
        clearToUnavailable: opsState === 'DATA_UNAVAILABLE',
      });
      setStatusMessage({
        type: 'success',
        text:
          language === 'bn'
            ? 'অপারেশনাল অবস্থান ও সোর্স রেকর্ড আপডেট হয়েছে।'
            : 'Operational position report recorded and verified.',
      });
      await loadAdminData();
      onDataUpdated();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleCreateTrain = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    try {
      await railwayService.createTrain({
        trainNumber: newTrainNumber.trim(),
        nameBn: newTrainNameBn.trim(),
        nameEn: newTrainNameEn.trim(),
        category: newTrainCategory,
        zone: newTrainZone,
        routeId: newTrainRouteId,
        originStationId: newTrainOriginId,
        destinationStationId: newTrainDestId,
        departureTime: newTrainDep,
        arrivalTime: newTrainArr,
        offDayBn: newTrainOffBn.trim(),
        offDayEn: newTrainOffEn.trim(),
        operatingDays: [0, 1, 2, 3, 4, 5, 6],
        sourceName: 'Bangladesh Railway Official Timetable',
        sourceUrl: 'https://railway.gov.bd/',
      });
      setNewTrainNumber('');
      setNewTrainNameBn('');
      setNewTrainNameEn('');
      setStatusMessage({
        type: 'success',
        text: language === 'bn' ? 'নতুন ট্রেন রেকর্ড যুক্ত হয়েছে।' : 'New verified train created.',
      });
      await loadAdminData();
      onDataUpdated();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleDeleteTrain = async (id: string) => {
    setStatusMessage(null);
    try {
      await railwayService.deleteTrain(id);
      setStatusMessage({
        type: 'success',
        text: language === 'bn' ? 'ট্রেন রেকর্ড মুছে ফেলা হয়েছে।' : 'Train deleted.',
      });
      await loadAdminData();
      onDataUpdated();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleCreateNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    try {
      await railwayService.createNotice({
        titleBn: noticeTitleBn.trim(),
        titleEn: noticeTitleEn.trim(),
        summaryBn: noticeSummaryBn.trim(),
        summaryEn: noticeSummaryEn.trim(),
        noticeType: 'schedule_change',
        severity: noticeSeverity,
        sourceName: 'Bangladesh Railway Official Portal',
        sourceUrl: 'https://railway.gov.bd/',
      });
      setNoticeTitleBn('');
      setNoticeTitleEn('');
      setNoticeSummaryBn('');
      setNoticeSummaryEn('');
      setStatusMessage({
        type: 'success',
        text: language === 'bn' ? 'নতুন রেলওয়ে বিজ্ঞপ্তি প্রকাশিত হয়েছে।' : 'Official railway notice published.',
      });
      await loadAdminData();
      onDataUpdated();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleModerateReport = async (id: string, status: 'verified_fixed' | 'rejected') => {
    setStatusMessage(null);
    try {
      await railwayService.moderateReport(id, status, `Reviewed by ${authUser?.username || 'admin'}`);
      await loadAdminData();
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  if (!authChecked) {
    return (
      <div className="p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm text-slate-500">
        {language === 'bn' ? 'সেশন যাচাই করা হচ্ছে...' : 'Verifying operator session...'}
      </div>
    );
  }

  if (!authUser || !['super_admin', 'admin', 'editor', 'analyst'].includes(authUser.role)) {
    return (
      <div className="max-w-lg mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#006A4E] dark:text-emerald-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? 'রেলওয়ে অপারেশনস ও অ্যাডমিন প্যানেল' : 'Railway Operations & Admin Console'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'bn'
                ? 'অনুমোদিত ONEBD সুপার অ্যাডমিন / এডিটর অ্যাকাউন্ট দিয়ে সাইন-ইন করুন'
                : 'Sign in with an authorized ONEBD Super Admin, Admin, or Editor account'}
            </p>
          </div>
        </div>

        {loginError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {loginError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {language === 'bn' ? 'ইউজারনেম বা ইমেইল' : 'Username or Email'}
            </label>
            <input
              type="text"
              required
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              placeholder="superadmin"
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {language === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
            />
          </div>
          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-sm font-bold transition cursor-pointer disabled:opacity-60"
          >
            {isLoggingIn
              ? language === 'bn'
                ? 'যাচাই চলছে...'
                : 'Authenticating...'
              : language === 'bn'
                ? 'অ্যাডমিন কনসোলে প্রবেশ করুন'
                : 'Sign In to Railway Admin'}
          </button>
        </form>
      </div>
    );
  }

  const primarySource = overview?.trackingSources[0];

  return (
    <div className="space-y-6">
      {/* Top Operator Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#006A4E] dark:text-emerald-400 shrink-0" />
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {authUser.displayName} ({authUser.username})
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {language === 'bn' ? 'ভূমিকা' : 'Role'}: {authUser.role} · {overview?.trainsCount ?? trains.length}{' '}
              {language === 'bn' ? 'ট্রেন' : 'trains'} · {overview?.stationsCount ?? stations.length}{' '}
              {language === 'bn' ? 'স্টেশন' : 'stations'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadAdminData}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingOverview ? 'animate-spin' : ''}`} />
            <span>{language === 'bn' ? 'রিফ্রেশ' : 'Refresh'}</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold rounded-xl border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'লগআউট' : 'Sign Out'}</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200'
              : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'providers', icon: Server, labelBn: 'এপিআই গেটওয়ে ও সিঙ্ক', labelEn: 'Telemetry API & Sync' },
          { id: 'telemetry', icon: Activity, labelBn: 'অপারেশনাল পজিশন ও বিলম্ব', labelEn: 'Ops Position & Delays' },
          { id: 'trains', icon: Database, labelBn: 'ট্রেন ম্যানেজমেন্ট', labelEn: 'Manage Trains' },
          { id: 'notices', icon: FileWarning, labelBn: 'বিজ্ঞপ্তি ও নাগরিক রিপোর্ট', labelEn: 'Notices & Reports' },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = adminTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAdminTab(tab.id as any)}
              className={`inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                active
                  ? 'bg-[#006A4E] text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{language === 'bn' ? tab.labelBn : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: External Provider & SSRF-Safe Sync */}
      {adminTab === 'providers' && primarySource && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleSaveProvider}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4"
          >
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? 'অনুমোদিত লাইভ ট্র্যাকিং প্রোভাইডার কনফিগারেশন'
                  : 'Authorized Live Tracking Gateway Config'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'শুধুমাত্র HTTPS পাবলিক এন্ডপয়েন্ট সমর্থিত (SSRF সুরক্ষিত)। API Key সার্ভার-সাইডে সংরক্ষিত থাকে, ব্রাউজারে প্রকাশ করা হয় না।'
                  : 'HTTPS public endpoints only (SSRF protected). API credentials remain server-side and are never returned to the browser.'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'HTTPS ফিড URL' : 'External Telemetry HTTPS URL'}
              </label>
              <input
                type="url"
                value={endpointUrl}
                onChange={(e) => setEndpointUrl(e.target.value)}
                placeholder="https://api.example.gov.bd/railway/live"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'Auth হেডার' : 'Auth Header Name'}
                </label>
                <input
                  type="text"
                  value={authHeaderName}
                  onChange={(e) => setAuthHeaderName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'নতুন API Key (ঐচ্ছিক)' : 'Write-only API Key'}
                </label>
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder={primarySource.hasApiKeyConfigured ? 'Configured on server' : 'Not configured'}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'পোল বিরতি (সেকেন্ড)' : 'Poll Interval (sec)'}
                </label>
                <input
                  type="number"
                  min={15}
                  max={3600}
                  value={pollInterval}
                  onChange={(e) => setPollInterval(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'স্টেল থ্রেশহোল্ড (মিনিট)' : 'Stale Threshold (min)'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={staleMinutes}
                  onChange={(e) => setStaleMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white tabular-nums"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={providerEnabled}
                onChange={(e) => setProviderEnabled(e.target.checked)}
                className="w-4 h-4 accent-[#006A4E]"
              />
              <span>
                {language === 'bn' ? 'বাহ্যিক টেলিমেট্রি সিঙ্ক সক্রিয় করুন' : 'Enable external telemetry feed'}
              </span>
            </label>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="submit"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
              >
                {language === 'bn' ? 'কনফিগারেশন সংরক্ষণ' : 'Save Gateway Config'}
              </button>
              <button
                type="button"
                disabled={isSyncing}
                onClick={handleSyncProvider}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{language === 'bn' ? 'এখনই সিঙ্ক টেস্ট করুন' : 'Run Sync Now'}</span>
              </button>
            </div>
          </form>

          {/* API Logs */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              {language === 'bn' ? 'সাম্প্রতিক API সিঙ্ক ও ত্রুটি লগ' : 'Recent API Sync & Error Logs'}
            </h4>
            {!overview || overview.apiLogs.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'bn' ? 'এখনো কোনো বাহ্যিক এপিআই কল রেকর্ড হয়নি।' : 'No external sync calls logged yet.'}
              </p>
            ) : (
              <div className="space-y-2 max-h-[320px] overflow-y-auto">
                {overview.apiLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold text-slate-800 dark:text-slate-200">
                      <span>{log.outcome.toUpperCase()}</span>
                      <span className="tabular-nums text-slate-500">
                        {log.latencyMs}ms · {log.createdAt.slice(0, 19).replace('T', ' ')}
                      </span>
                    </div>
                    <div className="text-slate-500 truncate">{log.requestUrl}</div>
                    {log.errorMessage && <div className="text-red-600 dark:text-red-400">{log.errorMessage}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Operational Telemetry Update */}
      {adminTab === 'telemetry' && (
        <form
          onSubmit={handleRecordTelemetry}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4"
        >
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'bn'
                ? 'যাচাইকৃত অপারেশনাল অবস্থান ও বিলম্ব আপডেট'
                : 'Verified Operational Position & Delay Report'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'শুধুমাত্র যাচাইকৃত সোর্স নাম ও URL সহ প্রকৃত অবস্থান রেকর্ড করুন অথবা DATA_UNAVAILABLE এ রিসেট করুন।'
                : 'Record verified operational reports with mandatory provenance source, or reset a train to DATA_UNAVAILABLE.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">{language === 'bn' ? 'ট্রেন' : 'Train'}</label>
              <select
                value={opsTrainId}
                onChange={(e) => setOpsTrainId(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {trains.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.trainNumber} · {language === 'bn' ? t.nameBn : t.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'ট্র্যাকিং অবস্থা' : 'Tracking State'}
              </label>
              <select
                value={opsState}
                onChange={(e) => setOpsState(e.target.value as TrackingState)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="LIVE">LIVE</option>
                <option value="ON_TIME">ON_TIME</option>
                <option value="DELAYED">DELAYED</option>
                <option value="AT_STATION">AT_STATION</option>
                <option value="APPROACHING_STATION">APPROACHING_STATION</option>
                <option value="DATA_UNAVAILABLE">DATA_UNAVAILABLE (Clear)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'সর্বশেষ রিপোর্টকৃত স্থান' : 'Reported Location Text'}
              </label>
              <input
                type="text"
                value={opsLocationText}
                onChange={(e) => setOpsLocationText(e.target.value)}
                placeholder="e.g. Passing Bhairab Bazar Junction"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'বর্তমান/নিকটতম স্টেশন' : 'Current Station'}
              </label>
              <select
                value={opsCurrStationId}
                onChange={(e) => setOpsCurrStationId(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="">-- Select --</option>
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} · {language === 'bn' ? s.nameBn : s.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'পরবর্তী স্টেশন' : 'Next Station'}
              </label>
              <select
                value={opsNextStationId}
                onChange={(e) => setOpsNextStationId(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="">-- Select --</option>
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} · {language === 'bn' ? s.nameBn : s.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'বিলম্ব (মিনিট)' : 'Delay (min)'}
              </label>
              <input
                type="number"
                min={0}
                value={opsDelayMins}
                onChange={(e) => setOpsDelayMins(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'অগ্রগতি (%)' : 'Progress (%)'}
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={opsProgressPct}
                onChange={(e) => setOpsProgressPct(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Latitude (optional)</label>
              <input
                type="text"
                value={opsLat}
                onChange={(e) => setOpsLat(e.target.value)}
                placeholder="23.8515"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Longitude (optional)</label>
              <input
                type="text"
                value={opsLng}
                onChange={(e) => setOpsLng(e.target.value)}
                placeholder="90.4083"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'তথ্যসূত্রের নাম' : 'Source Name'}
              </label>
              <input
                type="text"
                required
                value={opsSourceName}
                onChange={(e) => setOpsSourceName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                {language === 'bn' ? 'সোর্স URL' : 'Source URL'}
              </label>
              <input
                type="url"
                required
                value={opsSourceUrl}
                onChange={(e) => setOpsSourceUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold cursor-pointer"
          >
            {language === 'bn' ? 'যাচাইকৃত স্ট্যাটাস সংরক্ষণ করুন' : 'Submit Verified Position Update'}
          </button>
        </form>
      )}

      {/* Tab 3: Train Management */}
      {adminTab === 'trains' && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateTrain}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4"
          >
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#006A4E]" />
              <span>{language === 'bn' ? 'নতুন ট্রেন যুক্ত করুন' : 'Add Verified Train Record'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Train Number (e.g. 795)"
                value={newTrainNumber}
                onChange={(e) => setNewTrainNumber(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="text"
                required
                placeholder="বাংলা নাম (যেমন: বেনাপোল এক্সপ্রেস)"
                value={newTrainNameBn}
                onChange={(e) => setNewTrainNameBn(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="text"
                required
                placeholder="English Name"
                value={newTrainNameEn}
                onChange={(e) => setNewTrainNameEn(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <select
                value={newTrainCategory}
                onChange={(e) => setNewTrainCategory(e.target.value as TrainCategory)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="intercity">Intercity</option>
                <option value="mail">Mail</option>
                <option value="commuter">Commuter</option>
                <option value="local">Local</option>
              </select>
              <select
                value={newTrainZone}
                onChange={(e) => setNewTrainZone(e.target.value as 'East' | 'West')}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="East">East Zone</option>
                <option value="West">West Zone</option>
              </select>
              <select
                value={newTrainRouteId}
                onChange={(e) => setNewTrainRouteId(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {routes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nameEn}
                  </option>
                ))}
              </select>
              <select
                value={newTrainOriginId}
                onChange={(e) => setNewTrainOriginId(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    From: {s.code} ({s.nameEn})
                  </option>
                ))}
              </select>
              <select
                value={newTrainDestId}
                onChange={(e) => setNewTrainDestId(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    To: {s.code} ({s.nameEn})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                value={newTrainDep}
                onChange={(e) => setNewTrainDep(e.target.value)}
                placeholder="Departure HH:mm"
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
              <input
                type="text"
                required
                value={newTrainArr}
                onChange={(e) => setNewTrainArr(e.target.value)}
                placeholder="Arrival HH:mm"
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 tabular-nums"
              />
              <input
                type="text"
                value={newTrainOffBn}
                onChange={(e) => setNewTrainOffBn(e.target.value)}
                placeholder="ছুটির দিন (বাংলা)"
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="text"
                value={newTrainOffEn}
                onChange={(e) => setNewTrainOffEn(e.target.value)}
                placeholder="Off-day (English)"
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <button
              type="submit"
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold cursor-pointer"
            >
              {language === 'bn' ? 'ট্রেন সংরক্ষণ করুন' : 'Create Train Record'}
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
              {language === 'bn' ? `সক্রিয় ট্রেন তালিকা (${trains.length})` : `Active Trains (${trains.length})`}
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-[360px] overflow-y-auto">
              {trains.map((tr) => (
                <div key={tr.id} className="px-5 py-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {tr.trainNumber} · {language === 'bn' ? tr.nameBn : tr.nameEn}
                    </div>
                    <div className="text-slate-500 tabular-nums">
                      {tr.originStation?.nameEn} ({tr.departureTime}) → {tr.destinationStation?.nameEn} ({tr.arrivalTime}) ·{' '}
                      {tr.category.toUpperCase()}
                    </div>
                  </div>
                  {(authUser.role === 'super_admin' || authUser.role === 'admin') && (
                    <button
                      type="button"
                      onClick={() => handleDeleteTrain(tr.id)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      aria-label={`Delete ${tr.nameEn}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Notices & Citizen Reports + Audit Logs */}
      {adminTab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleCreateNotice}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
          >
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? 'অফিশিয়াল রেলওয়ে বিজ্ঞপ্তি প্রকাশ' : 'Publish Official Railway Notice'}
            </h4>
            <input
              type="text"
              required
              placeholder="শিরোনাম (বাংলা)"
              value={noticeTitleBn}
              onChange={(e) => setNoticeTitleBn(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <input
              type="text"
              required
              placeholder="Title (English)"
              value={noticeTitleEn}
              onChange={(e) => setNoticeTitleEn(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <textarea
              required
              rows={2}
              placeholder="বিবরণ (বাংলা)"
              value={noticeSummaryBn}
              onChange={(e) => setNoticeSummaryBn(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <textarea
              required
              rows={2}
              placeholder="Summary (English)"
              value={noticeSummaryEn}
              onChange={(e) => setNoticeSummaryEn(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <select
              value={noticeSeverity}
              onChange={(e) => setNoticeSeverity(e.target.value as any)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
            <button
              type="submit"
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#006A4E] text-white text-xs font-bold cursor-pointer"
            >
              {language === 'bn' ? 'বিজ্ঞপ্তি প্রকাশ করুন' : 'Publish Notice'}
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? 'নাগরিক তথ্য-সংশোধন রিপোর্ট' : 'Citizen Discrepancy Reports'}
            </h4>
            {!overview || overview.citizenReports.length === 0 ? (
              <p className="text-xs text-slate-500">
                {language === 'bn' ? 'কোনো অমীমাংসিত নাগরিক রিপোর্ট নেই।' : 'No citizen discrepancy reports submitted yet.'}
              </p>
            ) : (
              <div className="space-y-2 max-h-[260px] overflow-y-auto">
                {overview.citizenReports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 font-bold">
                      <span>{rep.entityTitle}</span>
                      <span className="text-slate-500 uppercase">{rep.status}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">{rep.issueDescription}</p>
                    {rep.status === 'pending' && (
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleModerateReport(rep.id, 'verified_fixed')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                        >
                          Verify & Fix
                        </button>
                        <button
                          type="button"
                          onClick={() => handleModerateReport(rep.id, 'rejected')}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {language === 'bn' ? 'অডিট লগ' : 'Recent Audit Trail'}
              </h5>
              <div className="space-y-1.5 max-h-[160px] overflow-y-auto text-[11px] text-slate-500">
                {(overview?.auditLogs || []).slice(0, 10).map((log) => (
                  <div key={log.id} className="tabular-nums">
                    {log.createdAt.slice(0, 16).replace('T', ' ')} · {log.actorUsername} · {log.action} · {log.details}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
