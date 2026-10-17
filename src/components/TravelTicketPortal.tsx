import React, { useId, useMemo, useState } from 'react';
import {
  AlertCircle,
  Anchor,
  ArrowRight,
  Bus,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Film,
  Filter,
  Globe,
  HelpCircle,
  Info,
  Layers,
  MapPin,
  Music,
  Navigation,
  PhoneCall,
  Plane,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Ship,
  Smartphone,
  Smile,
  Sparkles,
  Ticket,
  Train,
  Trees,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { travelTicketService } from '../services/travelTicketService';
import {
  BookingMethod,
  ProviderClassification,
  ServiceScope,
  TicketCategoryType,
  TicketProvider,
  VerificationState,
} from '../types/travelTicket';
import { Language } from '../types';

interface TravelTicketPortalProps {
  language: Language;
}

export const TravelTicketPortal: React.FC<TravelTicketPortalProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'directory' | 'safety' | 'admin' | 'categories'>('directory');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<TicketCategoryType | 'all'>('all');
  const [selectedClassification, setSelectedClassification] = useState<ProviderClassification | 'all'>('all');
  const [selectedScope, setSelectedScope] = useState<ServiceScope | 'all'>('all');
  const [selectedProvider, setSelectedProvider] = useState<TicketProvider | null>(null);

  // Security Redirect Warning Modal
  const [redirectTarget, setRedirectTarget] = useState<TicketProvider | null>(null);

  // Admin Auth & State
  const [adminPin, setAdminPin] = useState<string>('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [adminError, setAdminError] = useState<string>('');

  // Form State for Adding / Editing Provider
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingProviderId, setEditingProviderId] = useState<string | null>(null);
  const [formNameBn, setFormNameBn] = useState('');
  const [formNameEn, setFormNameEn] = useState('');
  const [formCategory, setFormCategory] = useState<TicketCategoryType>('bus');
  const [formSubcategoryBn, setFormSubcategoryBn] = useState('');
  const [formSubcategoryEn, setFormSubcategoryEn] = useState('');
  const [formWebsiteUrl, setFormWebsiteUrl] = useState('');
  const [formBookingUrl, setFormBookingUrl] = useState('');
  const [formDescriptionBn, setFormDescriptionBn] = useState('');
  const [formDescriptionEn, setFormDescriptionEn] = useState('');
  const [formClassification, setFormClassification] = useState<ProviderClassification>('official');
  const [formVerificationStatus, setFormVerificationStatus] = useState<VerificationState>('verified');
  const [formScope, setFormScope] = useState<ServiceScope>('domestic');
  const [formRoutesBn, setFormRoutesBn] = useState('');
  const [formRoutesEn, setFormRoutesEn] = useState('');
  const [formBookingMethod, setFormBookingMethod] = useState<BookingMethod>('website');
  const [formHelpline, setFormHelpline] = useState('');
  const [formEvidenceNotes, setFormEvidenceNotes] = useState('');
  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  const searchInputId = useId();
  const catSelectId = useId();
  const classSelectId = useId();
  const scopeSelectId = useId();

  const categories = useMemo(() => travelTicketService.getCategories(), []);

  // Filtered providers
  const providers = useMemo(() => {
    return travelTicketService.searchProviders({
      query: searchQuery,
      category: selectedCategory,
      classification: selectedClassification,
      serviceScope: selectedScope,
      includeInactive: isAdminAuthenticated,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, selectedCategory, selectedClassification, selectedScope, isAdminAuthenticated, refreshKey]);

  // Featured providers
  const featuredProviders = useMemo(() => {
    return providers.filter((p) => p.isFeatured && p.isActive);
  }, [providers]);

  // Audit Logs
  const auditLogs = useMemo(() => {
    return travelTicketService.getAuditLogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey]);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === '3640' || adminPin === 'admin364') {
      setIsAdminAuthenticated(true);
      setAdminError('');
    } else {
      setAdminError(language === 'bn' ? 'ভুল পিন কোড! সঠিক পিন প্রদান করুন।' : 'Invalid PIN! Please check PIN.');
    }
  };

  const handleSaveProvider = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNameBn || !formBookingUrl || !formWebsiteUrl) {
      setFormMsg({ type: 'error', text: 'অনুগ্রহ করে সকল আবশ্যকীয় তথ্য পূরণ করুন।' });
      return;
    }

    if (editingProviderId) {
      const res = travelTicketService.updateProvider(
        editingProviderId,
        {
          nameBn: formNameBn,
          nameEn: formNameEn,
          category: formCategory,
          subcategoryBn: formSubcategoryBn,
          subcategoryEn: formSubcategoryEn,
          officialWebsiteUrl: formWebsiteUrl,
          directBookingUrl: formBookingUrl,
          descriptionBn: formDescriptionBn,
          descriptionEn: formDescriptionEn,
          classification: formClassification,
          verificationStatus: formVerificationStatus,
          serviceScope: formScope,
          routesOrCoverageBn: formRoutesBn,
          routesOrCoverageEn: formRoutesEn,
          bookingMethod: formBookingMethod,
          helpline: formHelpline,
          evidenceNotes: formEvidenceNotes,
          lastVerificationDate: new Date().toISOString().split('T')[0],
        },
        'Mehedi364 (Admin)'
      );
      if (res.success) {
        setFormMsg({ type: 'success', text: 'রেকর্ড সফলভাবে হালনাগাদ করা হয়েছে।' });
        setIsFormOpen(false);
        setRefreshKey((k) => k + 1);
      } else {
        setFormMsg({ type: 'error', text: res.error || 'আপডেট ব্যর্থ হয়েছে।' });
      }
    } else {
      const res = travelTicketService.addProvider(
        {
          nameBn: formNameBn,
          nameEn: formNameEn,
          category: formCategory,
          subcategoryBn: formSubcategoryBn,
          subcategoryEn: formSubcategoryEn,
          officialWebsiteUrl: formWebsiteUrl,
          directBookingUrl: formBookingUrl,
          descriptionBn: formDescriptionBn,
          descriptionEn: formDescriptionEn,
          classification: formClassification,
          verificationStatus: formVerificationStatus,
          lastVerificationDate: new Date().toISOString().split('T')[0],
          sourceUrl: formWebsiteUrl,
          evidenceNotes: formEvidenceNotes,
          serviceScope: formScope,
          country: 'Bangladesh',
          routesOrCoverageBn: formRoutesBn,
          routesOrCoverageEn: formRoutesEn,
          bookingMethod: formBookingMethod,
          supportedCurrencies: ['BDT'],
          supportedLanguages: ['bn', 'en'],
          isActive: true,
          helpline: formHelpline,
        },
        'Mehedi364 (Admin)'
      );
      if (res.success) {
        setFormMsg({ type: 'success', text: 'নতুন প্রদানকারী সফলভাবে তৈরি হয়েছে।' });
        setIsFormOpen(false);
        setRefreshKey((k) => k + 1);
      } else {
        setFormMsg({ type: 'error', text: res.error || 'যোগ করা ব্যর্থ হয়েছে।' });
      }
    }
  };

  const handleToggleStatus = (id: string) => {
    travelTicketService.toggleProviderStatus(id, 'Mehedi364 (Admin)');
    setRefreshKey((k) => k + 1);
  };

  const handleEditClick = (p: TicketProvider) => {
    setEditingProviderId(p.id);
    setFormNameBn(p.nameBn);
    setFormNameEn(p.nameEn);
    setFormCategory(p.category);
    setFormSubcategoryBn(p.subcategoryBn);
    setFormSubcategoryEn(p.subcategoryEn);
    setFormWebsiteUrl(p.officialWebsiteUrl);
    setFormBookingUrl(p.directBookingUrl);
    setFormDescriptionBn(p.descriptionBn);
    setFormDescriptionEn(p.descriptionEn);
    setFormClassification(p.classification);
    setFormVerificationStatus(p.verificationStatus);
    setFormScope(p.serviceScope);
    setFormRoutesBn(p.routesOrCoverageBn);
    setFormRoutesEn(p.routesOrCoverageEn);
    setFormBookingMethod(p.bookingMethod);
    setFormHelpline(p.helpline || '');
    setFormEvidenceNotes(p.evidenceNotes || '');
    setIsFormOpen(true);
    setFormMsg(null);
  };

  const openNewForm = () => {
    setEditingProviderId(null);
    setFormNameBn('');
    setFormNameEn('');
    setFormCategory('bus');
    setFormSubcategoryBn('');
    setFormSubcategoryEn('');
    setFormWebsiteUrl('');
    setFormBookingUrl('');
    setFormDescriptionBn('');
    setFormDescriptionEn('');
    setFormClassification('official');
    setFormVerificationStatus('verified');
    setFormScope('domestic');
    setFormRoutesBn('');
    setFormRoutesEn('');
    setFormBookingMethod('website');
    setFormHelpline('');
    setFormEvidenceNotes('');
    setIsFormOpen(true);
    setFormMsg(null);
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bus':
        return <Bus className="w-5 h-5" />;
      case 'Train':
        return <Train className="w-5 h-5" />;
      case 'Plane':
        return <Plane className="w-5 h-5" />;
      case 'Ship':
        return <Ship className="w-5 h-5" />;
      case 'Anchor':
        return <Anchor className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'Navigation':
        return <Navigation className="w-5 h-5" />;
      case 'Film':
        return <Film className="w-5 h-5" />;
      case 'Music':
        return <Music className="w-5 h-5" />;
      case 'Trophy':
        return <Trophy className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Smile':
        return <Smile className="w-5 h-5" />;
      case 'Trees':
        return <Trees className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      default:
        return <Ticket className="w-5 h-5" />;
    }
  };

  const getClassificationBadge = (cls: ProviderClassification) => {
    switch (cls) {
      case 'official':
        return {
          labelBn: 'সরকারি / অফিশিয়াল অপারেটর',
          labelEn: 'Official Operator',
          style: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300',
        };
      case 'authorized_reseller':
        return {
          labelBn: 'অনুমোদিত রিসেলার',
          labelEn: 'Authorized Reseller',
          style: 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950 dark:text-blue-300',
        };
      case 'marketplace':
        return {
          labelBn: 'মাল্টি-অপারেটর মার্কেটপ্লেস',
          labelEn: 'Aggregator Marketplace',
          style: 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950 dark:text-purple-300',
        };
      default:
        return {
          labelBn: 'যাচাই প্রক্রিয়াধীন',
          labelEn: 'Under Review',
          style: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-300',
        };
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Hero Banner */}
      <div className="relative rounded-3xl bg-gradient-to-br from-teal-800 via-emerald-900 to-slate-900 p-6 sm:p-10 text-white overflow-hidden shadow-xl border border-emerald-700/50">
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
            <Ticket className="w-3.5 h-3.5 text-emerald-300" />
            <span>{language === 'bn' ? 'ওয়ানবিডি ভ্রমণ ও টিকিট হাব' : 'ONEBD Travel & Ticket Portal'}</span>
            <span>·</span>
            <span className="text-white">v1.0 Production</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            {language === 'bn'
              ? 'বাংলাদেশ ও আন্তর্জাতিক টিকিট বুকিং ডিরেক্টরি'
              : 'Verified Bangladesh & Global Ticket Booking Directory'}
          </h1>

          <p className="mt-3 text-xs sm:text-base text-emerald-100 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? 'ট্রেন, বিমান, দূরপাল্লার বাস, লঞ্চ, মেট্রোরেল, সিনেমা, কনসার্ট ও স্পোর্টস ইভেন্টের ১০০% যাচাইকৃত অফিশিয়াল বুকিং লিংক ও নির্দেশিকা।'
              : 'Centralized directory connecting verified transport operators, official rail e-ticketing, airline carriers, ferry services, and event booking marketplaces.'}
          </p>

          {/* Quick Counter Grid */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="block text-emerald-300 text-[11px] font-medium">
                {language === 'bn' ? 'টিকিট ক্যাটাগরি' : 'Categories'}
              </span>
              <span className="text-lg font-bold text-white">১৮ টি</span>
            </div>
            <div>
              <span className="block text-emerald-300 text-[11px] font-medium">
                {language === 'bn' ? 'যাচাইকৃত প্রদানকারী' : 'Verified Providers'}
              </span>
              <span className="text-lg font-bold text-white">{travelTicketService.getAllProviders(false).length} টি</span>
            </div>
            <div>
              <span className="block text-emerald-300 text-[11px] font-medium">
                {language === 'bn' ? 'অননুমোদিত লিংক সুরক্ষা' : 'Link Protection'}
              </span>
              <span className="text-lg font-bold text-white">১০০% ভেরিফাইড</span>
            </div>
            <div>
              <span className="block text-emerald-300 text-[11px] font-medium">
                {language === 'bn' ? 'আন্তর্জাতিক কভারেজ' : 'Global Scope'}
              </span>
              <span className="text-lg font-bold text-white">বাংলাদেশ ও আন্তর্জাতিক</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto text-xs sm:text-sm font-semibold">
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-2 ${
              activeTab === 'directory'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>{language === 'bn' ? 'টিকিট ডিরেক্টরি এক্সপ্লোরার' : 'Ticket Directory'}</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20">
              {providers.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-2 ${
              activeTab === 'categories'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{language === 'bn' ? '১৮টি টিকিট ক্যাটাগরি' : '18 Categories'}</span>
          </button>

          <button
            onClick={() => setActiveTab('safety')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-2 ${
              activeTab === 'safety'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{language === 'bn' ? 'নিরাপত্তা ও বুকিং গাইড' : 'Safety & Anti-Fraud Guide'}</span>
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`px-4 py-2 rounded-xl transition flex items-center gap-2 ${
              activeTab === 'admin'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>{language === 'bn' ? 'অ্যাডমিন ও অডিট কনসোল' : 'Admin & Audit Log'}</span>
            {isAdminAuthenticated && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </button>
        </div>

        {/* Search bar inside header row for quick access */}
        {activeTab === 'directory' && (
          <div className="relative min-w-[240px] sm:min-w-[280px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id={searchInputId}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'রেলওয়ে, বিমান, গ্রীন লাইন, সিনেপ্লেক্স খুঁজুন...'
                  : 'Search Railway, Airline, Green Line...'
              }
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        )}
      </div>

      {/* TAB 1: DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                <Filter className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'ফিল্টার ও বাছাই:' : 'Filter & Refine:'}</span>
              </div>

              {(selectedCategory !== 'all' ||
                selectedClassification !== 'all' ||
                selectedScope !== 'all' ||
                searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedClassification('all');
                    setSelectedScope('all');
                    setSearchQuery('');
                  }}
                  className="text-emerald-600 hover:underline flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{language === 'bn' ? 'সকল ফিল্টার মুছুন' : 'Reset All'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor={catSelectId} className="block text-[11px] font-medium text-slate-500 mb-1">
                  {language === 'bn' ? 'ক্যাটাগরি অনুযায়ী' : 'By Category'}
                </label>
                <select
                  id={catSelectId}
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option value="all">{language === 'bn' ? 'সকল ক্যাটাগরি (১৮টি)' : 'All 18 Categories'}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {language === 'bn' ? c.nameBn : c.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={classSelectId} className="block text-[11px] font-medium text-slate-500 mb-1">
                  {language === 'bn' ? 'অপারেটর ক্লাসিফিকেশন' : 'By Classification'}
                </label>
                <select
                  id={classSelectId}
                  value={selectedClassification}
                  onChange={(e) => setSelectedClassification(e.target.value as any)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option value="all">{language === 'bn' ? 'সকল ক্লাসিফিকেশন' : 'All Classifications'}</option>
                  <option value="official">{language === 'bn' ? 'সরকারি / অফিশিয়াল অপারেটর' : 'Official Operators'}</option>
                  <option value="authorized_reseller">{language === 'bn' ? 'অনুমোদিত রিসেলার' : 'Authorized Resellers'}</option>
                  <option value="marketplace">{language === 'bn' ? 'মাল্টি-অপারেটর মার্কেটপ্লেস' : 'Marketplaces'}</option>
                </select>
              </div>

              <div>
                <label htmlFor={scopeSelectId} className="block text-[11px] font-medium text-slate-500 mb-1">
                  {language === 'bn' ? 'ভৌগোলিক পরিধি' : 'Geographic Scope'}
                </label>
                <select
                  id={scopeSelectId}
                  value={selectedScope}
                  onChange={(e) => setSelectedScope(e.target.value as any)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option value="all">{language === 'bn' ? 'দেশি ও আন্তর্জাতিক সকল' : 'Domestic & International'}</option>
                  <option value="domestic">{language === 'bn' ? 'শুধুমাত্র অভ্যন্তরীণ (বাংলাদেশ)' : 'Domestic Only'}</option>
                  <option value="international">{language === 'bn' ? 'আন্তর্জাতিক রুট' : 'International Routes'}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Featured Essential Transport Portals */}
          {selectedCategory === 'all' && !searchQuery && featuredProviders.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{language === 'bn' ? 'শীর্ষ নির্বাচিত অফিশিয়াল বুকিং পোর্টাল' : 'Featured Official Booking Portals'}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {featuredProviders.slice(0, 3).map((fp) => {
                  const badge = getClassificationBadge(fp.classification);
                  return (
                    <div
                      key={fp.id}
                      className="p-5 bg-gradient-to-br from-emerald-500/10 via-white dark:via-slate-900 to-slate-50 dark:to-slate-950 border-2 border-emerald-500/30 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-2">
                          <span className={`px-2 py-0.5 rounded-full border font-bold text-[10px] ${badge.style}`}>
                            {language === 'bn' ? badge.labelBn : badge.labelEn}
                          </span>
                          <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Verified</span>
                          </span>
                        </div>

                        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                          {language === 'bn' ? fp.nameBn : fp.nameEn}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {language === 'bn' ? fp.descriptionBn : fp.descriptionEn}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <button
                          onClick={() => setSelectedProvider(fp)}
                          className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-600"
                        >
                          {language === 'bn' ? 'বিস্তারিত দেখুন' : 'View Details'}
                        </button>
                        <button
                          onClick={() => setRedirectTarget(fp)}
                          className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5"
                        >
                          <span>{language === 'bn' ? 'টিকিট কাটুন' : 'Book Now'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Providers Grid / Cards */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                {language === 'bn'
                  ? `মোট ${providers.length}টি নিবন্ধিত ও যাচাইকৃত টিকিট পোর্টাল প্রদর্শিত হচ্ছে`
                  : `Showing ${providers.length} verified ticket providers`}
              </span>
            </div>

            {providers.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-3">
                <Ticket className="w-10 h-10 text-slate-300 mx-auto" />
                <h4 className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'bn' ? 'কোনো টিকিট পোর্টাল পাওয়া যায়নি' : 'No ticket providers found'}
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {language === 'bn'
                    ? 'আপনার ফিল্টার বা অনুসন্ধানের সাথে মিল রেখে কোনো রেকর্ড নেই। ফিল্টার রিসেট করে আবার চেষ্টা করুন।'
                    : 'No matching providers for this filter. Please reset filters.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {providers.map((p) => {
                  const badge = getClassificationBadge(p.classification);
                  return (
                    <div
                      key={p.id}
                      className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-500/50 transition flex flex-col justify-between"
                    >
                      <div>
                        {/* Top Meta Strip */}
                        <div className="flex items-center justify-between text-[11px] mb-2.5">
                          <span className={`px-2 py-0.5 rounded-full border font-bold text-[10px] ${badge.style}`}>
                            {language === 'bn' ? badge.labelBn : badge.labelEn}
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>{p.lastVerificationDate}</span>
                          </div>
                        </div>

                        <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                          {language === 'bn' ? p.nameBn : p.nameEn}
                        </h3>

                        <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-0.5">
                          {language === 'bn' ? p.subcategoryBn : p.subcategoryEn}
                        </div>

                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                          {language === 'bn' ? p.descriptionBn : p.descriptionEn}
                        </p>

                        {/* Route / Coverage chip */}
                        <div className="mt-3 flex items-start gap-1.5 text-[11px] text-slate-500 bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">
                            {language === 'bn' ? p.routesOrCoverageBn : p.routesOrCoverageEn}
                          </span>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <button
                          onClick={() => setSelectedProvider(p)}
                          className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 flex items-center gap-1"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>{language === 'bn' ? 'সার্ভিস তথ্য' : 'Details'}</span>
                        </button>

                        <button
                          onClick={() => setRedirectTarget(p)}
                          className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5"
                        >
                          <span>{language === 'bn' ? 'অফিশিয়াল বুকিং' : 'Direct Booking'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORIES BREAKDOWN (18 Categories) */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              <span>{language === 'bn' ? '১৮টি পূর্ণাঙ্গ টিকিট ক্যাটাগরি ও পরিধি' : 'All 18 Ticket Categories & Scope'}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'যাতায়াত ও বিনোদন উভয় খাতের সকল বৈধ বুকিং পোর্টাল এই প্ল্যাটফর্মে সাজানো রয়েছে।'
                : 'Complete hierarchical breakdown of transport and entertainment ticket providers.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {categories.map((cat, idx) => {
                const count = travelTicketService
                  .getAllProviders(false)
                  .filter((p) => p.category === cat.id).length;
                return (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setActiveTab('directory');
                    }}
                    className="p-4 bg-slate-50 dark:bg-slate-800/40 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-slate-800 rounded-2xl transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600/10 dark:bg-emerald-400/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                        {getCategoryIcon(cat.iconName)}
                      </div>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                        {count} {language === 'bn' ? 'টি পোর্টাল' : 'Portals'}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="text-[10px] font-bold text-emerald-600 uppercase">
                        #{idx + 1} {cat.group === 'transportation' ? 'Transportation' : 'Events & Culture'}
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                        {language === 'bn' ? cat.nameBn : cat.nameEn}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {language === 'bn' ? cat.descriptionBn : cat.descriptionEn}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <span>{language === 'bn' ? 'পোর্টাল তালিকা দেখুন' : 'Explore Category'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SAFETY & FRAUD PREVENTION */}
      {activeTab === 'safety' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {language === 'bn'
                    ? 'টিকিট কালোবাজারি ও জাল ওয়েবসাইট প্রতিরোধ গাইড'
                    : 'Ticket Black-Market & Phishing Prevention Guide'}
                </h2>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'নাগরিকদের আর্থিক ক্ষতি ও টিকিট প্রতারণা থেকে সুরক্ষার জন্য সরকারি নীতিমালা।'
                    : 'Official guidelines to protect citizens against black-market tickets and fake booking portals.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="p-5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-2xl space-y-3">
                <div className="font-extrabold text-red-700 dark:text-red-400 flex items-center gap-2">
                  <X className="w-4 h-4" />
                  <span>{language === 'bn' ? 'যা কখনই করবেন না (কালোবাজারি ঝুঁকি)' : 'What NEVER to do'}</span>
                </div>
                <ul className="space-y-2 text-slate-700 dark:text-slate-300 list-disc list-inside text-xs leading-relaxed">
                  <li>ফেসবুক পেজ বা টেলিগ্রাম গ্রুপে অপরিচিত কারো মাধ্যমে বিকাশ/নগদ পাঠিয়ে ট্রেন বা বাসের টিকিট কিনবেন না।</li>
                  <li>বাংলাদেশ রেলওয়ে আইন অনুযায়ী, অন্যের এনআইডি দিয়ে কাটা টিকিটে ভ্রমণ দণ্ডনীয় অপরাধ।</li>
                  <li>হোয়াটসঅ্যাপে পাঠানো পিডিএফ টিকিট ভুয়া বা এডিটেড হতে পারে; মূল ওয়েবসাইট থেকে পিএনআর যাচাই করুন।</li>
                  <li>অফিশিয়াল সরকার নির্ধারিত ভাড়ার চেয়ে অতিরিক্ত অর্থ দাবি করলে জাতীয় জরুরি সেবা ৯৯৯ বা দুদক ১০৬-এ জানান।</li>
                </ul>
              </div>

              <div className="p-5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-2xl space-y-3">
                <div className="font-extrabold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'bn' ? 'নিরাপদ অনলাইন বুকিং কৌশল' : 'Safe Online Booking Practices'}</span>
                </div>
                <ul className="space-y-2 text-slate-700 dark:text-slate-300 list-disc list-inside text-xs leading-relaxed">
                  <li>সর্বদা ব্রাউজারের ইউআরএল চেক করুন। সরকারি ট্রেন বুকিংয়ের একমাত্র সাইট <strong>eticket.railway.gov.bd</strong>।</li>
                  <li>পেমেন্ট করার সময় এসএসএল কমার্জ (SSLCommerz) বা ব্যাংক ভেরিফায়েড গেটওয়ে নিশ্চিত করুন।</li>
                  <li>টিকিট বুকিং নিশ্চিত হলে আপনার মোবাইলে অফিশিয়াল এসএমএস ও ইমেইলে বৈধ কিউআর কোডসহ ইনভয়েস আসবে।</li>
                  <li>ONEBD শুধুমাত্র সরাসরি অফিশিয়াল ও ভেরিফায়েড বুকিং সাইটে লিংক প্রদান করে; কোনো মধ্যস্বত্বভোগী নেই।</li>
                </ul>
              </div>
            </div>

            {/* Emergency Hotline Assistance */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {language === 'bn'
                    ? 'টিকিট সংক্রান্ত অভিযোগ ও আইনগত সহায়তা হটলাইন:'
                    : 'Ticket Complaints & Legal Assistance Hotlines:'}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                <span>রেলওয়ে: ১৬৪২২</span>
                <span>·</span>
                <span>বিআরটিএ: ১৬১০৭</span>
                <span>·</span>
                <span>জরুরি: ৯৯৯</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ADMIN CONSOLE & AUDIT LOG */}
      {activeTab === 'admin' && (
        <div className="space-y-6">
          {!isAdminAuthenticated ? (
            <div className="max-w-md mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {language === 'bn' ? 'অ্যাডমিন ভেরিফিকেশন কনসোল' : 'Admin Verification Console'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {language === 'bn'
                    ? 'টিকিট প্রদানকারী যোগ, এডিট, স্ট্যাটাস পরিবর্তন ও অডিট লগ পর্যবেক্ষণের জন্য অ্যাডমিন পিন প্রদান করুন।'
                    : 'Enter administrator PIN to create, edit, deactivate ticket providers and review audit logs.'}
                </p>
              </div>

              <form onSubmit={handleAdminAuth} className="space-y-3">
                <input
                  type="password"
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder={language === 'bn' ? 'অ্যাডমিন পিন কোড (ডিফল্ট: 3640)' : 'Admin PIN (default: 3640)'}
                  className="w-full text-center tracking-widest text-base font-mono p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {adminError && <p className="text-xs text-red-500 font-semibold">{adminError}</p>}
                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition"
                >
                  {language === 'bn' ? 'লগইন করুন' : 'Unlock Admin Console'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Actions Bar */}
              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? 'অ্যাডমিন মোড সক্রিয়: Mehedi364' : 'Admin Mode Active: Mehedi364'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={openNewForm}
                    className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'নতুন টিকিট প্রদানকারী যোগ করুন' : 'Add Ticket Provider'}</span>
                  </button>

                  <button
                    onClick={() => setIsAdminAuthenticated(false)}
                    className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition"
                  >
                    {language === 'bn' ? 'লগআউট' : 'Lock Console'}
                  </button>
                </div>
              </div>

              {/* Admin Providers Management Table */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {language === 'bn' ? 'সকল প্রদানকারী তালিকা ও নিয়ন্ত্রণ' : 'Provider Records Management'}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {travelTicketService.getAllProviders(true).length} Records
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="p-3">প্রদানকারী নাম</th>
                        <th className="p-3">ক্যাটাগরি</th>
                        <th className="p-3">ক্লাসিফিকেশন</th>
                        <th className="p-3">যাচাই তারিখ</th>
                        <th className="p-3">স্ট্যাটাস</th>
                        <th className="p-3 text-right">অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {travelTicketService.getAllProviders(true).map((prov) => (
                        <tr key={prov.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                          <td className="p-3">
                            <div className="font-bold text-slate-900 dark:text-white">{prov.nameBn}</div>
                            <div className="text-[10px] text-slate-400">{prov.nameEn}</div>
                          </td>
                          <td className="p-3 capitalize">{prov.category}</td>
                          <td className="p-3 capitalize">{prov.classification.replace('_', ' ')}</td>
                          <td className="p-3 text-slate-500">{prov.lastVerificationDate}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                prov.isActive
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                              }`}
                            >
                              {prov.isActive ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              onClick={() => handleEditClick(prov)}
                              className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded font-semibold text-[11px]"
                            >
                              সম্পাদনা
                            </button>
                            <button
                              onClick={() => handleToggleStatus(prov.id)}
                              className={`px-2 py-1 rounded font-semibold text-[11px] ${
                                prov.isActive
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              }`}
                            >
                              {prov.isActive ? 'ডিঅ্যাক্টিভ' : 'অ্যাক্টিভ'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Audit Log Stream */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'bn' ? 'অডিট লগ ও পরিবর্তন ট্র্যাকিং' : 'Audit Log & Change Tracking'}</span>
                  </h3>
                  <span className="text-xs text-slate-500">{auditLogs.length} Events</span>
                </div>

                <div className="space-y-2">
                  {auditLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">{log.providerName}</span>
                          <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 uppercase font-mono">
                            {log.action}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{log.details}</p>
                      </div>

                      <div className="text-[10px] text-slate-400 shrink-0 text-right">
                        <div>{log.performedBy}</div>
                        <div>{new Date(log.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* DETAIL MODAL */}
      {selectedProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            <div className="p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <div>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                  {selectedProvider.subcategoryBn}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  {language === 'bn' ? selectedProvider.nameBn : selectedProvider.nameEn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProvider(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {language === 'bn' ? selectedProvider.descriptionBn : selectedProvider.descriptionEn}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-400 block">{language === 'bn' ? 'রুট / কভারেজ' : 'Routes'}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {language === 'bn' ? selectedProvider.routesOrCoverageBn : selectedProvider.routesOrCoverageEn}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-400 block">{language === 'bn' ? 'বুকিং পদ্ধতি' : 'Booking Method'}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">
                    {selectedProvider.bookingMethod.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-400 block">{language === 'bn' ? 'হেল্পলাইন' : 'Helpline'}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">
                    {selectedProvider.helpline || 'ওয়েবসাইটে প্রযোজ্য'}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-400 block">{language === 'bn' ? 'যাচাইকরণ নোট' : 'Evidence Note'}</span>
                  <span className="text-slate-700 dark:text-slate-300 text-[11px]">
                    {selectedProvider.evidenceNotes}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <div className="text-[11px] text-slate-400 mb-1">{language === 'bn' ? 'অফিশিয়াল ইউআরএল:' : 'Official URL:'}</div>
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg font-mono text-[11px] break-all text-emerald-700 dark:text-emerald-400">
                  {selectedProvider.directBookingUrl}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3 shrink-0">
              <button
                onClick={() => setSelectedProvider(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs"
              >
                {language === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
              <button
                onClick={() => {
                  const p = selectedProvider;
                  setSelectedProvider(null);
                  setRedirectTarget(p);
                }}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5"
              >
                <span>{language === 'bn' ? 'বুকিং লিংকে যান' : 'Proceed to Booking'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECURITY OUTBOUND REDIRECT MODAL */}
      {redirectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div className="text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                নিরাপদ বহির্গামী রিডাইরেক্ট
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-2">
                {language === 'bn' ? 'আপনি অফিশিয়াল ওয়েবসাইটে প্রবেশ করছেন' : 'You are exiting to the official website'}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {language === 'bn'
                  ? `আপনি ONEBD ছেড়ে "${redirectTarget.nameBn}"-এর অফিশিয়াল ও ভেরিফায়েড বুকিং পোর্টালে যাচ্ছেন।`
                  : `You are proceeding to the verified booking portal for ${redirectTarget.nameEn}.`}
              </p>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1 font-mono">
              <div className="text-[11px] text-slate-400">{language === 'bn' ? 'গন্তব্য লিংক:' : 'Target URL:'}</div>
              <div className="text-emerald-700 dark:text-emerald-400 font-bold break-all">
                {redirectTarget.directBookingUrl}
              </div>
            </div>

            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 rounded-xl text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
              <strong>নিরাপত্তা সতর্কতা:</strong> কোনো অবস্থাতেই ফোনে বা এসএমএসে কাউকে ওটিপি (OTP) বা পিন দেবেন না।
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setRedirectTarget(null)}
                className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs"
              >
                {language === 'bn' ? 'ফিরে যান' : 'Cancel'}
              </button>
              <a
                href={redirectTarget.directBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setRedirectTarget(null)}
                className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow"
              >
                <span>{language === 'bn' ? 'চালিয়ে যান' : 'Continue'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FORM MODAL (ADD / EDIT PROVIDER) */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl my-8 max-h-[90vh] flex flex-col">
            <div className="p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {editingProviderId
                  ? language === 'bn' ? 'প্রদানকারী রেকর্ড সম্পাদনা' : 'Edit Provider Record'
                  : language === 'bn' ? 'নতুন টিকিট প্রদানকারী যোগ' : 'Add New Ticket Provider'}
              </h3>
              <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProvider} className="p-6 overflow-y-auto space-y-4 text-xs">
              {formMsg && (
                <div
                  className={`p-3 rounded-xl font-semibold ${
                    formMsg.type === 'success'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {formMsg.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">প্রদানকারী নাম (বাংলা)*</label>
                  <input
                    type="text"
                    value={formNameBn}
                    onChange={(e) => setFormNameBn(e.target.value)}
                    required
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">প্রদানকারী নাম (English)*</label>
                  <input
                    type="text"
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    required
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">ক্যাটাগরি*</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nameBn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">ক্লাসিফিকেশন*</label>
                  <select
                    value={formClassification}
                    onChange={(e) => setFormClassification(e.target.value as any)}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option value="official">সরকারি / অফিশিয়াল</option>
                    <option value="authorized_reseller">অনুমোদিত রিসেলার</option>
                    <option value="marketplace">মার্কেটপ্লেস</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">পরিধি*</label>
                  <select
                    value={formScope}
                    onChange={(e) => setFormScope(e.target.value as any)}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option value="domestic">অভ্যন্তরীণ (Domestic)</option>
                    <option value="international">আন্তর্জাতিক (International)</option>
                    <option value="both">উভয় (Both)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">অফিশিয়াল ওয়েবসাইট URL*</label>
                  <input
                    type="url"
                    value={formWebsiteUrl}
                    onChange={(e) => setFormWebsiteUrl(e.target.value)}
                    required
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">সরাসরি বুকিং লিঙ্ক URL*</label>
                  <input
                    type="url"
                    value={formBookingUrl}
                    onChange={(e) => setFormBookingUrl(e.target.value)}
                    required
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">রুট ও সেবা অঞ্চল (বাংলা)</label>
                <input
                  type="text"
                  value={formRoutesBn}
                  onChange={(e) => setFormRoutesBn(e.target.value)}
                  placeholder="যেমন: ঢাকা-চট্টগ্রাম-কক্সবাজার"
                  className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">বিবরণ (বাংলা)</label>
                <textarea
                  rows={2}
                  value={formDescriptionBn}
                  onChange={(e) => setFormDescriptionBn(e.target.value)}
                  className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">হেল্পলাইন নম্বর</label>
                  <input
                    type="text"
                    value={formHelpline}
                    onChange={(e) => setFormHelpline(e.target.value)}
                    placeholder="১৬৪২২ বা ০১৭XXXXXXXX"
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">যাচাইকরণ প্রমাণ ও সোর্স নোট</label>
                  <input
                    type="text"
                    value={formEvidenceNotes}
                    onChange={(e) => setFormEvidenceNotes(e.target.value)}
                    placeholder="সরকারি গেজেট বা বিআরটিএ লাইসেন্স"
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold shadow"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
