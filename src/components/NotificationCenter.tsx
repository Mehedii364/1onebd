import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Bookmark,
  Briefcase,
  Check,
  CheckCheck,
  Crosshair,
  ExternalLink,
  FileText,
  Landmark,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { DISTRICTS, DIVISIONS } from '../data/bangladeshData';
import { NotificationCategory } from '../data/locationNotificationsData';
import {
  EnrichedLocationAlert,
  NotificationPreferences,
  UserNotificationLocation,
} from '../hooks/useLocationNotifications';
import { trackClick } from '../services/analyticsService';
import { District, Division, Language } from '../types';

export interface NotificationCenterProps {
  language: Language;
  variant?: 'drawer' | 'page';
  isOpen?: boolean;
  onClose?: () => void;
  onNavigateToTab: (tab: string) => void;
  location: UserNotificationLocation;
  setLocation: (next: UserNotificationLocation) => void;
  selectedDivision: Division;
  selectedDistrict: District;
  alerts: EnrichedLocationAlert[];
  unreadCount: number;
  localUnreadCount: number;
  dismissedCount: number;
  preferences: NotificationPreferences;
  toggleCategoryPreference: (cat: NotificationCategory) => void;
  toggleIncludeNational: () => void;
  isDetectingGeo: boolean;
  geoError: string | null;
  detectUserLocation: (lang: Language) => void;
  markAsRead: (id: string) => void;
  toggleReadStatus: (id: string) => void;
  markAllAsRead: () => void;
  togglePin: (id: string) => void;
  dismissAlert: (id: string) => void;
  restoreDismissedAlerts: () => void;
}

type ScopeFilter = 'all' | 'local' | 'national' | 'unread' | 'pinned';

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  language,
  variant = 'drawer',
  isOpen = true,
  onClose,
  onNavigateToTab,
  location,
  setLocation,
  selectedDivision,
  selectedDistrict,
  alerts,
  unreadCount,
  localUnreadCount,
  dismissedCount,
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
}) => {
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<NotificationCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showLocationPicker, setShowLocationPicker] = useState<boolean>(false);
  const [showPreferences, setShowPreferences] = useState<boolean>(false);

  // Close drawer on Escape key
  useEffect(() => {
    if (variant !== 'drawer' || !isOpen || !onClose) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [variant, isOpen, onClose]);

  const districtsInDivision = useMemo(
    () => DISTRICTS.filter((d) => d.divisionId === selectedDivision.id),
    [selectedDivision.id]
  );

  const filteredAlerts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return alerts.filter((alert) => {
      if (scopeFilter === 'local' && alert.relevanceType === 'national') return false;
      if (scopeFilter === 'national' && alert.relevanceType !== 'national') return false;
      if (scopeFilter === 'unread' && alert.isRead) return false;
      if (scopeFilter === 'pinned' && !alert.isPinned) return false;

      if (categoryFilter !== 'all' && alert.category !== categoryFilter) return false;

      if (q) {
        const matches =
          alert.titleBn.toLowerCase().includes(q) ||
          alert.titleEn.toLowerCase().includes(q) ||
          alert.summaryBn.toLowerCase().includes(q) ||
          alert.summaryEn.toLowerCase().includes(q) ||
          alert.publisherBn.toLowerCase().includes(q) ||
          alert.areaLabelBn.toLowerCase().includes(q) ||
          alert.referenceNo.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    });
  }, [alerts, scopeFilter, categoryFilter, searchQuery]);

  const categoryMeta: Record<
    NotificationCategory,
    { labelBn: string; labelEn: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    urgent: { labelBn: 'জরুরি সতর্কতা', labelEn: 'Urgent Alerts', icon: AlertTriangle },
    circular: { labelBn: 'সরকারি পরিপত্র', labelEn: 'Circulars & Gazettes', icon: FileText },
    service_update: { labelBn: 'নাগরিক সেবা আপডেট', labelEn: 'Citizen Service Updates', icon: Landmark },
    recruitment: { labelBn: 'সরকারি নিয়োগ', labelEn: 'Recruitment', icon: Briefcase },
    utility_infra: { labelBn: 'বিদ্যুৎ, গ্যাস ও সড়ক', labelEn: 'Utility & Infrastructure', icon: Wrench },
  };

  const getRelevanceText = (rel: EnrichedLocationAlert['relevanceType']) => {
    if (rel === 'district_exact') {
      return language === 'bn'
        ? `${selectedDistrict.nameBn} জেলাভিত্তিক`
        : `${selectedDistrict.nameEn} District`;
    }
    if (rel === 'division_match') {
      return language === 'bn'
        ? `${selectedDivision.nameBn} বিভাগীয়`
        : `${selectedDivision.nameEn} Division`;
    }
    return language === 'bn' ? 'জাতীয় পর্যায়' : 'Nationwide';
  };

  const handleOpenInternal = (alert: EnrichedLocationAlert) => {
    markAsRead(alert.id);
    trackClick(`notif.open.${alert.id}`, 'notifications', `/${alert.internalTab || 'notices'}`);
    onNavigateToTab(alert.internalTab || 'notices');
    if (variant === 'drawer' && onClose) onClose();
  };

  const handleDivisionChange = (divId: string) => {
    const firstDist = DISTRICTS.find((d) => d.divisionId === divId);
    setLocation({
      divisionId: divId,
      districtId: firstDist ? firstDist.id : '',
      upazilaName: firstDist?.upazilas[0] || '',
    });
  };

  const handleDistrictChange = (distId: string) => {
    const found = DISTRICTS.find((d) => d.id === distId);
    if (!found) return;
    setLocation({
      divisionId: found.divisionId,
      districtId: found.id,
      upazilaName: found.upazilas[0] || '',
    });
  };

  if (variant === 'drawer' && !isOpen) {
    return null;
  }

  const content = (
    <div
      className={`flex flex-col bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 ${
        variant === 'drawer'
          ? 'h-full w-full'
          : 'rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden'
      }`}
    >
      {/* Header Bar */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 shrink-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
              <Bell className="w-4 h-4 shrink-0" />
              <span>
                {language === 'bn' ? 'লোকেশনভিত্তিক বিজ্ঞপ্তি কেন্দ্র' : 'Location Notification Center'}
              </span>
              {unreadCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                    {unreadCount} {language === 'bn' ? 'টি অপঠিত' : 'unread'}
                  </span>
                </>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5 truncate">
              {language === 'bn'
                ? 'সরকারি প্রজ্ঞাপন ও আঞ্চলিক সতর্কতা'
                : 'Government Notices & Regional Alerts'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => {
                setShowPreferences((p) => !p);
                setShowLocationPicker(false);
              }}
              className={`p-2 rounded-lg text-xs font-medium transition-colors border ${
                showPreferences
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={language === 'bn' ? 'অ্যালার্ট পছন্দসমূহ' : 'Alert Preferences'}
              aria-label={language === 'bn' ? 'অ্যালার্ট পছন্দসমূহ' : 'Alert Preferences'}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {variant === 'drawer' && onClose && (
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={language === 'bn' ? 'বন্ধ করুন' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Active Location Strip */}
        <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-[#006A4E] dark:text-emerald-400 shrink-0" />
            <div className="truncate">
              <span className="text-slate-500 dark:text-slate-400">
                {language === 'bn' ? 'নির্বাচিত এলাকা: ' : 'Your Location: '}
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? `${location.upazilaName ? location.upazilaName + ', ' : ''}${selectedDistrict.nameBn} জেলা · ${selectedDivision.nameBn} বিভাগ`
                  : `${location.upazilaName ? location.upazilaName + ', ' : ''}${selectedDistrict.nameEn} District · ${selectedDivision.nameEn}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => detectUserLocation(language)}
              disabled={isDetectingGeo}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors disabled:opacity-50"
            >
              <Crosshair className={`w-3.5 h-3.5 ${isDetectingGeo ? 'animate-spin' : ''}`} />
              <span>
                {isDetectingGeo
                  ? language === 'bn'
                    ? 'শনাক্ত হচ্ছে...'
                    : 'Detecting...'
                  : language === 'bn'
                  ? 'অবস্থান শনাক্ত'
                  : 'Detect Area'}
              </span>
            </button>

            <button
              onClick={() => {
                setShowLocationPicker((p) => !p);
                setShowPreferences(false);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <span>{showLocationPicker ? (language === 'bn' ? 'সম্পন্ন' : 'Done') : language === 'bn' ? 'এলাকা বদলান' : 'Change Area'}</span>
            </button>
          </div>
        </div>

        {geoError && (
          <p className="mt-2 text-xs text-amber-700 dark:text-amber-400">
            {geoError}
          </p>
        )}

        {/* Inline Location Selector Panel */}
        {showLocationPicker && (
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                {language === 'bn' ? 'বিভাগ (৮টি)' : 'Division (8)'}
              </label>
              <select
                value={selectedDivision.id}
                onChange={(e) => handleDivisionChange(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
              >
                {DIVISIONS.map((div) => (
                  <option key={div.id} value={div.id}>
                    {language === 'bn' ? `${div.nameBn} বিভাগ` : `${div.nameEn} Division`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                {language === 'bn' ? 'জেলা (৬৪টি)' : 'District (64)'}
              </label>
              <select
                value={selectedDistrict.id}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
              >
                {districtsInDivision.map((dist) => (
                  <option key={dist.id} value={dist.id}>
                    {language === 'bn' ? dist.nameBn : dist.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                {language === 'bn' ? 'উপজেলা / থানা' : 'Upazila / Thana'}
              </label>
              <select
                value={location.upazilaName || ''}
                onChange={(e) =>
                  setLocation({
                    divisionId: selectedDivision.id,
                    districtId: selectedDistrict.id,
                    upazilaName: e.target.value,
                  })
                }
                className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
              >
                <option value="">
                  {language === 'bn' ? 'সমগ্র জেলা' : 'All Upazilas'}
                </option>
                {selectedDistrict.upazilas.map((upz) => (
                  <option key={upz} value={upz}>
                    {upz}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Inline Notification Preferences Panel */}
        {showPreferences && (
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <Settings2 className="w-3.5 h-3.5 text-[#006A4E] dark:text-emerald-400" />
                <span>
                  {language === 'bn'
                    ? 'কোন ধরনের বিজ্ঞপ্তি পেতে চান তা নির্ধারণ করুন'
                    : 'Customize Alert Categories'}
                </span>
              </div>
              <button
                onClick={toggleIncludeNational}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${
                  preferences.includeNationalAlerts
                    ? 'bg-[#006A4E] text-white border-[#006A4E]'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                {language === 'bn'
                  ? preferences.includeNationalAlerts
                    ? 'জাতীয় বিজ্ঞপ্তি: চালু'
                    : 'জাতীয় বিজ্ঞপ্তি: বন্ধ'
                  : preferences.includeNationalAlerts
                  ? 'National Alerts: On'
                  : 'National Alerts: Off'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(categoryMeta) as NotificationCategory[]).map((cat) => {
                const enabled = preferences.enabledCategories[cat];
                const meta = categoryMeta[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategoryPreference(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      enabled
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {enabled && <Check className="w-3 h-3" />}
                    <span>{language === 'bn' ? meta.labelBn : meta.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Filters & Search Toolbar */}
      <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5 shrink-0 bg-white dark:bg-slate-900">
        {/* Scope Segmented Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto scrollbar-none">
          {[
            { id: 'all', bn: `সকল (${alerts.length})`, en: `All (${alerts.length})` },
            {
              id: 'local',
              bn: `আমার এলাকা${localUnreadCount > 0 ? ` · ${localUnreadCount}` : ''}`,
              en: `My Area${localUnreadCount > 0 ? ` · ${localUnreadCount}` : ''}`,
            },
            { id: 'national', bn: 'জাতীয়', en: 'National' },
            { id: 'unread', bn: `অপঠিত (${unreadCount})`, en: `Unread (${unreadCount})` },
            { id: 'pinned', bn: 'সংরক্ষিত', en: 'Pinned' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setScopeFilter(tab.id as ScopeFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                scopeFilter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'bn' ? tab.bn : tab.en}
            </button>
          ))}
        </div>

        {/* Search + Quick Category + Mark All Read */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'বিজ্ঞপ্তি, স্মারক নং বা মন্ত্রণালয় খুঁজুন...'
                  : 'Search notices, reference no, or ministry...'
              }
              className="w-full min-h-[40px] pl-8 pr-3 py-1.5 text-base sm:text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as NotificationCategory | 'all')}
            className="min-h-[40px] px-2.5 py-1.5 text-base sm:text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
            aria-label={language === 'bn' ? 'ক্যাটাগরি ফিল্টার' : 'Filter by category'}
          >
            <option value="all">
              {language === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}
            </option>
            {(Object.keys(categoryMeta) as NotificationCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {language === 'bn' ? categoryMeta[cat].labelBn : categoryMeta[cat].labelEn}
              </option>
            ))}
          </select>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition-colors whitespace-nowrap"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'সব পঠিত' : 'Mark all read'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Notification Feed */}
      <div
        className={`flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 ${
          variant === 'page' ? 'max-h-none' : ''
        }`}
      >
        {filteredAlerts.length === 0 ? (
          <div className="py-14 px-6 text-center space-y-3">
            <Bell className="w-9 h-9 text-slate-300 dark:text-slate-600 mx-auto" />
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {language === 'bn'
                ? 'এই ফিল্টারে কোনো সক্রিয় বিজ্ঞপ্তি নেই'
                : 'No active notices match this filter'}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              {language === 'bn'
                ? 'অন্যান্য ক্যাটাগরি দেখতে ফিল্টার পরিবর্তন করুন অথবা বাতিল করা বিজ্ঞপ্তি পুনরায় দেখুন।'
                : 'Adjust your scope or category filter, or restore dismissed alerts below.'}
            </p>
            {dismissedCount > 0 && (
              <button
                onClick={restoreDismissedAlerts}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {language === 'bn'
                    ? `বাতিল করা ${dismissedCount}টি বিজ্ঞপ্তি ফিরিয়ে আনুন`
                    : `Restore ${dismissedCount} dismissed alerts`}
                </span>
              </button>
            )}
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const CatIcon = categoryMeta[alert.category].icon;
            const isCritical = alert.severity === 'critical';
            const isLocal =
              alert.relevanceType === 'district_exact' || alert.relevanceType === 'division_match';

            return (
              <article
                key={alert.id}
                className={`px-5 py-4 transition-colors ${
                  !alert.isRead
                    ? isCritical
                      ? 'bg-rose-50/40 dark:bg-rose-950/15'
                      : 'bg-emerald-50/35 dark:bg-emerald-950/15'
                    : 'bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                }`}
              >
                {/* Clean Unboxed Metadata Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCritical
                          ? 'text-rose-700 dark:text-rose-400'
                          : isLocal
                          ? 'text-[#006A4E] dark:text-emerald-400'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <CatIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{getRelevanceText(alert.relevanceType)}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {language === 'bn'
                        ? categoryMeta[alert.category].labelBn
                        : categoryMeta[alert.category].labelEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{alert.publishedDate}</span>
                    {!alert.isRead && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {language === 'bn' ? 'নতুন' : 'Unread'}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Quick Card Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => togglePin(alert.id)}
                      className={`min-w-[34px] min-h-[34px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1.5 rounded-md transition-colors ${
                        alert.isPinned
                          ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      title={
                        alert.isPinned
                          ? language === 'bn'
                            ? 'পিন সরান'
                            : 'Unpin'
                          : language === 'bn'
                          ? 'সংরক্ষণ / পিন করুন'
                          : 'Pin notice'
                      }
                      aria-label="Pin notification"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => toggleReadStatus(alert.id)}
                      className="min-w-[34px] min-h-[34px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1.5 rounded-md text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title={
                        alert.isRead
                          ? language === 'bn'
                            ? 'অপঠিত চিহ্নিত করুন'
                            : 'Mark as unread'
                          : language === 'bn'
                          ? 'পঠিত চিহ্নিত করুন'
                          : 'Mark as read'
                      }
                      aria-label="Toggle read status"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => dismissAlert(alert.id)}
                      className="min-w-[34px] min-h-[34px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1.5 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title={language === 'bn' ? 'বিজ্ঞপ্তি সরান' : 'Dismiss'}
                      aria-label="Dismiss notification"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Title & Summary */}
                <h3
                  onClick={() => markAsRead(alert.id)}
                  className={`mt-1.5 text-sm font-semibold leading-snug cursor-pointer ${
                    alert.isRead
                      ? 'text-slate-700 dark:text-slate-300'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {language === 'bn' ? alert.titleBn : alert.titleEn}
                </h3>

                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {language === 'bn' ? alert.summaryBn : alert.summaryEn}
                </p>

                {/* Publisher, Area & Reference Metadata */}
                <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {language === 'bn' ? alert.publisherBn : alert.publisherEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{alert.referenceNo}</span>
                  {alert.deadline && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-rose-700 dark:text-rose-400 font-medium tabular-nums">
                        {language === 'bn' ? 'শেষ সময়:' : 'Deadline:'} {alert.deadline}
                      </span>
                    </>
                  )}
                  {alert.helpline && (
                    <>
                      <span aria-hidden="true">·</span>
                      <a
                        href={`tel:${alert.helpline}`}
                        className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        <span className="tabular-nums">{alert.helpline}</span>
                      </a>
                    </>
                  )}
                </div>

                {/* Action Links */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {alert.internalTab && (
                    <button
                      onClick={() => handleOpenInternal(alert)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#006A4E] hover:bg-[#00523C] text-white transition-colors"
                    >
                      <span>{language === 'bn' ? 'সংশ্লিষ্ট সেবায় যান' : 'Open Service'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <a
                    href={alert.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markAsRead(alert.id)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <span>{language === 'bn' ? 'অফিশিয়াল পোর্টাল (.gov.bd)' : 'Official Portal'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Footer Verification Strip */}
      <div
        className={`px-4 sm:px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 shrink-0 ${
          variant === 'drawer' ? 'pb-[calc(0.75rem+env(safe-area-inset-bottom))]' : ''
        }`}
      >
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            {language === 'bn'
              ? 'সকল নোটিশ বাংলাদেশ সরকারের অফিশিয়াল ডোমেইন (.gov.bd) থেকে যাচাইকৃত'
              : 'Verified against official Bangladesh .gov.bd portals'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {dismissedCount > 0 && (
            <button
              onClick={restoreDismissedAlerts}
              className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>
                {language === 'bn' ? `বাতিলকৃত ফিরান (${dismissedCount})` : `Restore (${dismissedCount})`}
              </span>
            </button>
          )}
          {variant === 'drawer' && (
            <button
              onClick={() => {
                onNavigateToTab('notifications');
                if (onClose) onClose();
              }}
              className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold"
            >
              {language === 'bn' ? 'পূর্ণাঙ্গ ভিউ খুলুন →' : 'Open Full View →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (variant === 'page') {
    return <div className="max-w-5xl mx-auto">{content}</div>;
  }

  // Slide-over Drawer Variant
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={language === 'bn' ? 'বিজ্ঞপ্তি কেন্দ্র' : 'Notification Center'}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div className="w-full max-w-xl h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        {content}
      </div>
    </div>
  );
};
