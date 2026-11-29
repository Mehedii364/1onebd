import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  MousePointerClick,
  Activity,
  Calendar,
  Download,
  Filter,
  Search,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  RefreshCw,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileSpreadsheet,
  AlertCircle,
  Eye,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { Language, AnalyticsDataOverview, ClickEventRecord } from '../types';
import {
  getFilteredAnalyticsData,
  exportAnalyticsToCSV,
  KNOWN_FEATURES,
} from '../services/analyticsService';

interface AdminAnalyticsDashboardProps {
  language: Language;
  userRole: 'admin' | 'editor' | 'moderator' | 'user';
}

export const AdminAnalyticsDashboard: React.FC<AdminAnalyticsDashboardProps> = ({
  language,
  userRole,
}) => {
  // Date Range Filter States
  const [datePreset, setDatePreset] = useState<'today' | '7d' | '30d' | '90d' | 'all' | 'custom'>('7d');
  const [customStart, setCustomStart] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 14);
    return d.toISOString().slice(0, 10);
  });
  const [customEnd, setCustomEnd] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [showCustomPicker, setShowCustomPicker] = useState<boolean>(false);

  // Analytics Data State
  const [loading, setLoading] = useState<boolean>(true);
  const [analytics, setAnalytics] = useState<AnalyticsDataOverview | null>(null);
  const [exportNotice, setExportNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Click Log Filtering
  const [logSearchQuery, setLogSearchQuery] = useState<string>('');
  const [logCategoryFilter, setLogCategoryFilter] = useState<string>('all');
  const [logPageLimit, setLogPageLimit] = useState<number>(25);

  // Fetch / Compute Analytics
  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const data = await getFilteredAnalyticsData(
        datePreset,
        datePreset === 'custom' ? customStart : undefined,
        datePreset === 'custom' ? customEnd : undefined
      );
      setAnalytics(data);
    } catch (err) {
      console.error('Failed to load analytics data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, [datePreset]);

  // Apply custom date range
  const handleApplyCustomRange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customStart) return;
    setDatePreset('custom');
    loadAnalytics();
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    if (!analytics) return;
    setExportNotice(null);
    const result = exportAnalyticsToCSV(analytics, userRole);
    if (result.success) {
      setExportNotice({
        type: 'success',
        message:
          language === 'bn'
            ? `সফলভাবে ${result.rowsCount}টি ডেটা রেকর্ড সম্বলিত CSV ফাইল ডাউনলোড সম্পন্ন হয়েছে।`
            : `Successfully exported ${result.rowsCount} records to CSV file.`,
      });
    } else {
      setExportNotice({
        type: 'error',
        message: result.message,
      });
    }
    setTimeout(() => setExportNotice(null), 6000);
  };

  // Filtered Click Log Records
  const filteredClickLogs = useMemo(() => {
    if (!analytics) return [];
    let items = analytics.recentClicks;

    if (logCategoryFilter !== 'all') {
      items = items.filter((c) => c.category === logCategoryFilter);
    }

    if (logSearchQuery.trim()) {
      const q = logSearchQuery.toLowerCase().trim();
      items = items.filter(
        (c) =>
          c.featureId.toLowerCase().includes(q) ||
          (c.featureNameBn && c.featureNameBn.toLowerCase().includes(q)) ||
          (c.featureNameEn && c.featureNameEn.toLowerCase().includes(q)) ||
          c.route.toLowerCase().includes(q)
      );
    }

    return items.slice(0, logPageLimit);
  }, [analytics, logCategoryFilter, logSearchQuery, logPageLimit]);

  // Max visits & clicks for chart normalization
  const maxChartValue = useMemo(() => {
    if (!analytics || !analytics.dailyTrends.length) return 10;
    let max = 10;
    analytics.dailyTrends.forEach((t) => {
      if (t.visits > max) max = t.visits;
      if (t.clicks > max) max = t.clicks;
    });
    return Math.ceil(max * 1.15);
  }, [analytics]);

  // Sorted Top Features
  const topFeaturesList = useMemo(() => {
    if (!analytics) return [];
    const entries = Object.entries(analytics.featureClicks).map(([featureId, data]) => ({
      featureId,
      ...data,
    }));
    entries.sort((a, b) => b.count - a.count);
    return entries;
  }, [analytics]);

  // Total clicks for percentage calculations
  const totalClicksCount = analytics?.totalClicks || 1;

  return (
    <div className="space-y-6">
      {/* Analytics Header & Controls Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300">
                <BarChart3 className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {language === 'bn' ? 'অ্যানালিটিক্স ও ট্রাফিক ইনসাইটস' : 'Analytics & Traffic Insights'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {language === 'bn'
                    ? 'প্রকৃত ডাটাবেজ থেকে নাগরিক পরিদর্শন, বাটন ক্লিক এবং ডিজিটাল এনগেজমেন্টের রিয়েল-টাইম চিত্র।'
                    : 'Real-time database metrics for citizen visits, feature clicks, and service adoption across Bangladesh.'}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons: Refresh & CSV Export */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={loadAnalytics}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition"
              title="Refresh Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-teal-600' : ''}`} />
              <span>{language === 'bn' ? 'হালনাগাদ' : 'Refresh'}</span>
            </button>

            {/* CSV Export for Authorized Roles */}
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? '📥 CSV এক্সপোর্ট (রেকর্ডস)' : 'Export CSV'}</span>
            </button>
          </div>
        </div>

        {/* Date Range Presets & Filter Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setDatePreset('today');
                setShowCustomPicker(false);
              }}
              className={`px-3 py-1.5 rounded-xl transition ${
                datePreset === 'today'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {language === 'bn' ? 'আজ (Today)' : 'Today'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDatePreset('7d');
                setShowCustomPicker(false);
              }}
              className={`px-3 py-1.5 rounded-xl transition ${
                datePreset === '7d'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {language === 'bn' ? 'গত ৭ দিন' : 'Last 7 Days'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDatePreset('30d');
                setShowCustomPicker(false);
              }}
              className={`px-3 py-1.5 rounded-xl transition ${
                datePreset === '30d'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {language === 'bn' ? 'গত ৩০ দিন' : 'Last 30 Days'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDatePreset('90d');
                setShowCustomPicker(false);
              }}
              className={`px-3 py-1.5 rounded-xl transition ${
                datePreset === '90d'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {language === 'bn' ? 'গত ৯০ দিন' : 'Last 90 Days'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDatePreset('all');
                setShowCustomPicker(false);
              }}
              className={`px-3 py-1.5 rounded-xl transition ${
                datePreset === 'all'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {language === 'bn' ? 'সর্বকাল' : 'All Time'}
            </button>
            <button
              type="button"
              onClick={() => setShowCustomPicker(!showCustomPicker)}
              className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1 ${
                datePreset === 'custom' || showCustomPicker
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'কাস্টম তারিখ' : 'Custom'}</span>
              <ChevronDown className={`w-3 h-3 transition ${showCustomPicker ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Active Range Display */}
          {analytics && (
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {analytics.dateRange.startDate} {language === 'bn' ? 'থেকে' : 'to'} {analytics.dateRange.endDate}
              </span>
            </div>
          )}
        </div>

        {/* Custom Range Picker Drawer */}
        {showCustomPicker && (
          <form
            onSubmit={handleApplyCustomRange}
            className="mt-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-3 text-xs"
          >
            <div className="flex items-center gap-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'শুরুর তারিখ:' : 'Start Date:'}
              </label>
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'শেষ তারিখ:' : 'End Date:'}
              </label>
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                required
              />
            </div>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition shadow-sm"
            >
              {language === 'bn' ? 'ফিল্টার প্রয়োগ করুন' : 'Apply Range'}
            </button>
          </form>
        )}

        {/* Export Notification Toast */}
        {exportNotice && (
          <div
            className={`mt-4 p-3 rounded-2xl text-xs font-bold flex items-center justify-between gap-2 border ${
              exportNotice.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {exportNotice.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600" />
              )}
              <span>{exportNotice.message}</span>
            </div>
            <button
              onClick={() => setExportNotice(null)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Top Level Metric Cards */}
      {analytics && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Visits */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === 'bn' ? 'মোট পরিদর্শন (Visits)' : 'Total Page Visits'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {analytics.totalVisits.toLocaleString()}
              </span>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                {analytics.todayVisits} {language === 'bn' ? 'আজ' : 'today'}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-400" />
              <span>{language === 'bn' ? 'অনন্য আইপি:' : 'Unique Visitors:'} </span>
              <strong className="text-slate-800 dark:text-slate-200">{analytics.uniqueVisitorsCount}</strong>
            </div>
          </div>

          {/* Card 2: Total Feature Clicks */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === 'bn' ? 'মোট বাটন ও ফিচার ক্লিক' : 'Feature Clicks'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
                <MousePointerClick className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {analytics.totalClicks.toLocaleString()}
              </span>
              <span className="text-[11px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
                {analytics.todayClicks} {language === 'bn' ? 'আজ' : 'today'}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-blue-500" />
              <span>{language === 'bn' ? 'গড় ক্লিক/ভিজিট:' : 'Avg Clicks/Visit:'} </span>
              <strong className="text-slate-800 dark:text-slate-200">{analytics.engagementRate}</strong>
            </div>
          </div>

          {/* Card 3: Active Live Visitors */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === 'bn' ? 'সক্রিয় ব্যবহারকারী (১৫ মিনিট)' : 'Active Visitors (15m)'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center">
                <Activity className="w-4 h-4 animate-pulse text-teal-600" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400">
                {analytics.activeVisitorsWindow}
              </span>
              <span className="text-[11px] font-bold text-teal-700 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
                <span>Live</span>
              </span>
            </div>
            <div className="text-[11px] text-slate-500">
              {language === 'bn' ? 'লাইভ সেশন ও ব্রাউজিং পর্যবেক্ষণ' : 'Real-time active window monitoring'}
            </div>
          </div>

          {/* Card 4: Dominant Device & Platform */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === 'bn' ? 'ডিভাইস অনুপাত (মোবাইল/ডেস্কটপ)' : 'Device Distribution'}
              </span>
              <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center">
                <Smartphone className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {Math.round(
                  (analytics.deviceBreakdown.mobile /
                    Math.max(
                      1,
                      analytics.deviceBreakdown.mobile +
                        analytics.deviceBreakdown.desktop +
                        analytics.deviceBreakdown.tablet
                    )) *
                    100
                )}
                %
              </span>
              <span className="text-[11px] font-bold text-purple-600 bg-purple-50 dark:bg-purple-950 px-2 py-0.5 rounded-full">
                {language === 'bn' ? 'মোবাইল ফার্স্ট' : 'Mobile First'}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-2">
              <span>M: {analytics.deviceBreakdown.mobile}</span>
              <span>·</span>
              <span>D: {analytics.deviceBreakdown.desktop}</span>
              <span>·</span>
              <span>T: {analytics.deviceBreakdown.tablet}</span>
            </div>
          </div>
        </div>
      )}

      {/* Visual Interactive Daily Trends Chart */}
      {analytics && analytics.dailyTrends.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? 'দৈনিক ভিজিটর ও ক্লিক ট্র্যাকিং ট্রেন্ড'
                    : 'Daily Visitor & Click Activity Trends'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'প্রতিদিনের পরিদর্শন সংখ্যা (সবুজ) এবং ফিচার ক্লিকের (নীল) তুলনা গ্রাফ।'
                  : 'Comparison chart of daily citizen pageviews and feature clicks over time.'}
              </p>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 text-xs font-bold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500" />
                <span className="text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'ভিজিট (Visits)' : 'Visits'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-blue-500" />
                <span className="text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'ক্লিক (Clicks)' : 'Clicks'}
                </span>
              </div>
            </div>
          </div>

          {/* Bar Chart Container */}
          <div className="pt-4">
            <div className="h-56 sm:h-64 flex items-end gap-1 sm:gap-2 overflow-x-auto pb-4">
              {analytics.dailyTrends.map((point) => {
                const visitHeight = Math.max(6, Math.round((point.visits / maxChartValue) * 100));
                const clickHeight = Math.max(6, Math.round((point.clicks / maxChartValue) * 100));

                return (
                  <div
                    key={point.date}
                    className="flex-1 min-w-[28px] sm:min-w-[36px] flex flex-col items-center justify-end h-full group relative"
                  >
                    {/* Tooltip on Hover */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center z-30 pointer-events-none">
                      <div className="bg-slate-900 text-white text-[10px] p-2 rounded-xl shadow-xl whitespace-nowrap space-y-1">
                        <div className="font-bold text-slate-300 border-b border-slate-700 pb-0.5">
                          {point.date}
                        </div>
                        <div className="flex items-center justify-between gap-3 text-emerald-300">
                          <span>{language === 'bn' ? 'ভিজিট:' : 'Visits:'}</span>
                          <strong>{point.visits}</strong>
                        </div>
                        <div className="flex items-center justify-between gap-3 text-blue-300">
                          <span>{language === 'bn' ? 'ক্লিক:' : 'Clicks:'}</span>
                          <strong>{point.clicks}</strong>
                        </div>
                        <div className="flex items-center justify-between gap-3 text-slate-300">
                          <span>{language === 'bn' ? 'ইউনিক:' : 'Unique:'}</span>
                          <strong>{point.unique}</strong>
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
                    </div>

                    {/* Dual Bars */}
                    <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-full">
                      {/* Visits Bar */}
                      <div
                        style={{ height: `${visitHeight}%` }}
                        className="w-1/2 rounded-t bg-gradient-to-t from-emerald-600 to-emerald-400 group-hover:from-emerald-500 group-hover:to-emerald-300 transition-all duration-300"
                      />
                      {/* Clicks Bar */}
                      <div
                        style={{ height: `${clickHeight}%` }}
                        className="w-1/2 rounded-t bg-gradient-to-t from-blue-600 to-blue-400 group-hover:from-blue-500 group-hover:to-blue-300 transition-all duration-300"
                      />
                    </div>

                    {/* Date label */}
                    <span className="text-[9px] font-mono text-slate-400 mt-2 rotate-45 sm:rotate-0 origin-left">
                      {point.date.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Grid: Top Clicked Features & Device/Browser Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Clicked Features (2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MousePointerClick className="w-4 h-4 text-blue-600" />
                <span>
                  {language === 'bn'
                    ? 'জনপ্রিয় নাগরিক টুল ও বাটন ক্লিক র্যাঙ্কিং'
                    : 'Most Clicked Citizen Features & Services'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'কোন সেবাগুলোতে নাগরিকরা সবচেয়ে বেশি অনুসন্ধান ও অ্যাকশন নিচ্ছেন।'
                  : 'Highest engagement civic tools, direct emergency dials, and calculators.'}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-xl">
              {topFeaturesList.length} {language === 'bn' ? 'টি ফিচার' : 'Features'}
            </span>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {topFeaturesList.map((feat, idx) => {
              const percent = Math.round((feat.count / totalClicksCount) * 100);
              return (
                <div
                  key={feat.featureId}
                  className="p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs space-y-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          {language === 'bn' ? feat.nameBn : feat.nameEn}
                        </div>
                        <span className="font-mono text-[10px] text-slate-400">{feat.featureId}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-black text-blue-600 dark:text-blue-400">
                        {feat.count.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400 block">{percent}% {language === 'bn' ? 'অংশ' : 'share'}</span>
                    </div>
                  </div>

                  {/* Visual Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${Math.max(5, percent)}%` }}
                      className="h-full bg-gradient-to-r from-teal-500 to-blue-600 rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Device & Browser Distributions (1 col) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          {/* Device Distribution */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-purple-600" />
              <span>{language === 'bn' ? 'ব্যবহারকারী ডিভাইস' : 'Device Platforms'}</span>
            </h3>
            <p className="text-xs text-slate-500 mb-3">
              {language === 'bn' ? 'নাগরিকদের ব্যবহৃত যন্ত্রের অনুপাত' : 'User device breakdown'}
            </p>

            {analytics && (
              <div className="space-y-2.5 text-xs">
                {/* Mobile */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-purple-500" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? 'স্মার্টফোন (Mobile)' : 'Mobile'}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {analytics.deviceBreakdown.mobile}
                  </span>
                </div>

                {/* Desktop */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <div className="flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-blue-500" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? 'কম্পিউটার (Desktop)' : 'Desktop'}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {analytics.deviceBreakdown.desktop}
                  </span>
                </div>

                {/* Tablet */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <div className="flex items-center gap-2">
                    <Tablet className="w-4 h-4 text-emerald-500" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {language === 'bn' ? 'ট্যাবলেট (Tablet)' : 'Tablet'}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {analytics.deviceBreakdown.tablet}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Browser Distribution */}
          {analytics && (
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'জনপ্রিয় ব্রাউজার' : 'Web Browsers'}</span>
              </h3>
              <p className="text-xs text-slate-500 mb-3">
                {language === 'bn' ? 'পরিদর্শনকৃত শীর্ষ ব্রাউজার' : 'Browsers used by visitors'}
              </p>

              <div className="space-y-2 text-xs">
                {Object.entries(analytics.browserBreakdown).map(([bName, count]) => (
                  <div
                    key={bName}
                    className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-0"
                  >
                    <span className="text-slate-600 dark:text-slate-300 font-medium">{bName}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Real-time Detailed Click Log Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-teal-600" />
              <span>
                {language === 'bn'
                  ? 'রিয়েল-টাইম ক্লিক ইভেন্ট ডাটাবেজ হিস্ট্রি'
                  : 'Real-Time Click Event Database Log'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'bn'
                ? 'ডাটাবেজে সংরক্ষিত প্রতিটি বাটন প্রেস ও নাগরিক ইন্টারঅ্যাকশনের অডিট ট্রেইল।'
                : 'Granular audit trail of individual citizen actions, emergency clicks, and draft requests.'}
            </p>
          </div>

          {/* Table Filters: Search & Category */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'bn' ? 'ইভেন্ট / বাটন সার্চ...' : 'Filter events...'}
                value={logSearchQuery}
                onChange={(e) => setLogSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 w-44"
              />
            </div>

            {/* Category Dropdown */}
            <select
              value={logCategoryFilter}
              onChange={(e) => setLogCategoryFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium"
            >
              <option value="all">{language === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>
              <option value="emergency">{language === 'bn' ? 'জরুরি সেবা' : 'Emergency'}</option>
              <option value="law_security">{language === 'bn' ? 'আইন ও পুলিশ' : 'Law & Security'}</option>
              <option value="representatives">{language === 'bn' ? 'জনপ্রতিনিধি' : 'Representatives'}</option>
              <option value="calculators">{language === 'bn' ? 'ফি ক্যালকুলেটর' : 'Calculators'}</option>
              <option value="drafts">{language === 'bn' ? 'জিডি ও দরখাস্ত' : 'Drafts'}</option>
              <option value="market">{language === 'bn' ? 'বাজারদর' : 'Market'}</option>
              <option value="disaster">{language === 'bn' ? 'দুর্যোগ' : 'Disaster'}</option>
              <option value="feedback">{language === 'bn' ? 'ফিডব্যাক' : 'Feedback'}</option>
            </select>

            {/* Limit Selector */}
            <select
              value={logPageLimit}
              onChange={(e) => setLogPageLimit(Number(e.target.value))}
              className="px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium"
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        {/* Click Events Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'সময়কাল' : 'Timestamp'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'ইভেন্ট আইডি' : 'Event ID'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'ফিচার / অ্যাকশন' : 'Feature / Action'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'ক্যাটাগরি' : 'Category'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'রুট' : 'Route'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'ডিভাইস' : 'Device'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredClickLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    {language === 'bn' ? 'কোনো ক্লিক ইভেন্ট খুঁজে পাওয়া যায়নি।' : 'No matching click events found.'}
                  </td>
                </tr>
              ) : (
                filteredClickLogs.map((click) => {
                  const d = new Date(click.timestamp);
                  const timeFormatted = `${d.toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US')} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

                  return (
                    <tr key={click.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-3 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {timeFormatted}
                      </td>
                      <td className="py-3 px-3 font-mono text-[10px] text-slate-400 whitespace-nowrap">
                        {click.id}
                      </td>
                      <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                        {language === 'bn' ? click.featureNameBn : click.featureNameEn}
                        <span className="block text-[10px] font-mono font-normal text-slate-400">
                          {click.featureId}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {click.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-500 text-[11px]">
                        {click.route}
                      </td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-400 capitalize">
                        {click.device || 'desktop'} ({click.browser || 'Chrome'})
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
