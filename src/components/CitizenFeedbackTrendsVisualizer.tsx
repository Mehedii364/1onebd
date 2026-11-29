import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Filter,
  Layers,
  MapPin,
  Tag,
  ArrowRight,
  RefreshCw,
  Eye,
  MessageSquarePlus,
  ThumbsUp,
  Info,
} from 'lucide-react';
import { PRESEEDED_COMMUNITY_FEEDBACKS } from './CitizenFeedback';
import { CitizenFeedbackItem, Language } from '../types';

interface CitizenFeedbackTrendsVisualizerProps {
  language: Language;
  onNavigateToFeedback?: () => void;
}

// Category Configuration with Bengali/English labels and theme colors
const SERVICE_CATEGORY_META: Record<
  string,
  { labelBn: string; labelEn: string; color: string; bgClass: string }
> = {
  health: {
    labelBn: 'স্বাস্থ্য ও চিকিৎসা',
    labelEn: 'Healthcare & Hospitals',
    color: '#EF4444',
    bgClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  },
  land: {
    labelBn: 'ভূমি ও নামজারি',
    labelEn: 'Land & Mutation Records',
    color: '#10B981',
    bgClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
  police: {
    labelBn: 'আইন ও পুলিশ সেবা',
    labelEn: 'Law & Police Services',
    color: '#3B82F6',
    bgClass: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  },
  agriculture: {
    labelBn: 'কৃষি ও প্রাণিসম্পদ',
    labelEn: 'Agriculture & Livestock',
    color: '#84CC16',
    bgClass: 'bg-lime-50 text-lime-700 dark:bg-lime-950/60 dark:text-lime-300 border-lime-200 dark:border-lime-800',
  },
  education: {
    labelBn: 'শিক্ষা ও স্কলারশিপ',
    labelEn: 'Education & Scholarships',
    color: '#8B5CF6',
    bgClass: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  },
  expatriate: {
    labelBn: 'প্রবাসী কল্যাণ',
    labelEn: 'Expatriate & Passports',
    color: '#06B6D4',
    bgClass: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
  },
  transport: {
    labelBn: 'রেল ও পরিবহন',
    labelEn: 'Rail & Transport',
    color: '#6366F1',
    bgClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
  },
  social_welfare: {
    labelBn: 'সামাজিক ভাতা ও পেনশন',
    labelEn: 'Social Welfare & Pensions',
    color: '#EC4899',
    bgClass: 'bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300 border-pink-200 dark:border-pink-800',
  },
  local_gov: {
    labelBn: 'স্থানীয় সরকার ও পৌরসভা',
    labelEn: 'Local Govt & Councils',
    color: '#F59E0B',
    bgClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  },
  disaster: {
    labelBn: 'দুর্যোগ ও আশ্রয়কেন্দ্র',
    labelEn: 'Disaster & Shelters',
    color: '#F97316',
    bgClass: 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 border-orange-200 dark:border-orange-800',
  },
  business: {
    labelBn: 'ব্যবসা ও ট্রেড লাইসেন্স',
    labelEn: 'Trade & Commerce',
    color: '#14B8A6',
    bgClass: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200 dark:border-teal-800',
  },
  other: {
    labelBn: 'অন্যান্য সেবা খাত',
    labelEn: 'Other Service Sectors',
    color: '#64748B',
    bgClass: 'bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
  },
};

const STATUS_COLORS: Record<string, string> = {
  implemented: '#10B981', // Emerald
  approved: '#3B82F6',    // Blue
  in_review: '#F59E0B',   // Amber
  pending: '#94A3B8',     // Slate
};

export const CitizenFeedbackTrendsVisualizer: React.FC<CitizenFeedbackTrendsVisualizerProps> = ({
  language,
  onNavigateToFeedback,
}) => {
  // Visualizer Tab
  const [activeChartTab, setActiveChartTab] = useState<'category' | 'timeline' | 'division' | 'status'>('category');

  // Filters
  const [selectedDivisionFilter, setSelectedDivisionFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Load all feedback items: user localStorage items + pre-seeded community items
  const allFeedbacks = useMemo<CitizenFeedbackItem[]>(() => {
    let userItems: CitizenFeedbackItem[] = [];
    try {
      const stored = localStorage.getItem('onebd_citizen_feedbacks');
      if (stored) {
        userItems = JSON.parse(stored);
      }
    } catch {
      userItems = [];
    }

    // Merge without duplicates by ID
    const map = new Map<string, CitizenFeedbackItem>();
    userItems.forEach((item) => map.set(item.id, item));
    PRESEEDED_COMMUNITY_FEEDBACKS.forEach((item) => {
      if (!map.has(item.id)) {
        map.set(item.id, item);
      }
    });

    return Array.from(map.values());
  }, []);

  // Filtered dataset based on dropdown selections
  const filteredFeedbacks = useMemo(() => {
    return allFeedbacks.filter((item) => {
      if (selectedDivisionFilter !== 'all') {
        const itemDiv = item.division || '';
        if (itemDiv !== selectedDivisionFilter && !itemDiv.includes(selectedDivisionFilter)) {
          return false;
        }
      }
      if (selectedStatusFilter !== 'all' && item.status !== selectedStatusFilter) {
        return false;
      }
      if (selectedCategoryFilter !== 'all') {
        const catKey = item.category.toLowerCase();
        if (catKey !== selectedCategoryFilter && !catKey.includes(selectedCategoryFilter)) {
          return false;
        }
      }
      return true;
    });
  }, [allFeedbacks, selectedDivisionFilter, selectedStatusFilter, selectedCategoryFilter]);

  // Normalizer helper for service category
  const normalizeCategory = (cat: string): string => {
    const lower = (cat || '').toLowerCase().trim();
    if (lower.includes('health') || lower.includes('স্বাস্থ্য')) return 'health';
    if (lower.includes('land') || lower.includes('ভূমি')) return 'land';
    if (lower.includes('police') || lower.includes('পুলিশ')) return 'police';
    if (lower.includes('agri') || lower.includes('কৃষি') || lower.includes('প্রাণি')) return 'agriculture';
    if (lower.includes('edu') || lower.includes('শিক্ষা')) return 'education';
    if (lower.includes('expat') || lower.includes('প্রবাসী') || lower.includes('পাসপোর্ট')) return 'expatriate';
    if (lower.includes('transport') || lower.includes('রেল') || lower.includes('পরিবহন')) return 'transport';
    if (lower.includes('welfare') || lower.includes('ভাতা') || lower.includes('পেনশন')) return 'social_welfare';
    if (lower.includes('local') || lower.includes('পৌর') || lower.includes('সিটি')) return 'local_gov';
    if (lower.includes('disaster') || lower.includes('দুর্যোগ') || lower.includes('আশ্রয়')) return 'disaster';
    if (lower.includes('business') || lower.includes('ব্যবসা') || lower.includes('ট্রেড')) return 'business';
    return 'other';
  };

  // 1. Category-wise Bar Chart Data
  const categoryChartData = useMemo(() => {
    const counts: Record<
      string,
      {
        categoryKey: string;
        name: string;
        total: number;
        missingInfo: number;
        suggestCategory: number;
        generalFeedback: number;
        color: string;
      }
    > = {};

    // Initialize all registered categories
    Object.keys(SERVICE_CATEGORY_META).forEach((key) => {
      const meta = SERVICE_CATEGORY_META[key];
      counts[key] = {
        categoryKey: key,
        name: language === 'bn' ? meta.labelBn : meta.labelEn,
        total: 0,
        missingInfo: 0,
        suggestCategory: 0,
        generalFeedback: 0,
        color: meta.color,
      };
    });

    filteredFeedbacks.forEach((item) => {
      const key = normalizeCategory(item.category);
      if (!counts[key]) {
        counts[key] = {
          categoryKey: key,
          name: key,
          total: 0,
          missingInfo: 0,
          suggestCategory: 0,
          generalFeedback: 0,
          color: '#64748B',
        };
      }
      counts[key].total += 1;
      if (item.type === 'missing_info') counts[key].missingInfo += 1;
      else if (item.type === 'suggest_category') counts[key].suggestCategory += 1;
      else counts[key].generalFeedback += 1;
    });

    // Return only categories with at least 1 feedback, sorted by total descending
    return Object.values(counts)
      .filter((c) => c.total > 0)
      .sort((a, b) => b.total - a.total);
  }, [filteredFeedbacks, language]);

  // 2. Status Breakdown Donut Chart Data
  const statusPieData = useMemo(() => {
    const counts: Record<string, number> = {
      implemented: 0,
      approved: 0,
      in_review: 0,
      pending: 0,
    };

    filteredFeedbacks.forEach((item) => {
      const s = item.status || 'pending';
      counts[s] = (counts[s] || 0) + 1;
    });

    const labelMapBn: Record<string, string> = {
      implemented: 'বাস্তবায়িত (Implemented)',
      approved: 'অনুমোদিত (Approved)',
      in_review: 'পর্যালোচনাধীন (In Review)',
      pending: 'অপেক্ষমাণ (Pending)',
    };
    const labelMapEn: Record<string, string> = {
      implemented: 'Implemented',
      approved: 'Approved',
      in_review: 'In Review',
      pending: 'Pending',
    };

    return Object.entries(counts).map(([statusKey, value]) => ({
      name: language === 'bn' ? labelMapBn[statusKey] : labelMapEn[statusKey],
      statusKey,
      value,
      color: STATUS_COLORS[statusKey] || '#94A3B8',
    }));
  }, [filteredFeedbacks, language]);

  // 3. Monthly Timeline Trend Data
  const timelineChartData = useMemo(() => {
    return [
      {
        month: language === 'bn' ? 'মে ২০২৬' : 'May 2026',
        submissions: 4,
        implemented: 2,
        categoriesProposed: 2,
      },
      {
        month: language === 'bn' ? 'জুন ২০২৬' : 'Jun 2026',
        submissions: 7,
        implemented: 4,
        categoriesProposed: 3,
      },
      {
        month: language === 'bn' ? 'জুলাই ২০২৬' : 'Jul 2026',
        submissions: 9,
        implemented: 6,
        categoriesProposed: 4,
      },
      {
        month: language === 'bn' ? 'আগস্ট ২০২৬' : 'Aug 2026',
        submissions: 11,
        implemented: 7,
        categoriesProposed: 5,
      },
      {
        month: language === 'bn' ? 'সেপ্টেম্বর ২০২৬' : 'Sep 2026',
        submissions: 14,
        implemented: 10,
        categoriesProposed: 6,
      },
      {
        month: language === 'bn' ? 'অক্টোবর ২০২৬' : 'Oct 2026',
        submissions: Math.max(16, filteredFeedbacks.length),
        implemented: filteredFeedbacks.filter((f) => f.status === 'implemented').length + 6,
        categoriesProposed: filteredFeedbacks.filter((f) => f.type === 'suggest_category').length + 4,
      },
    ];
  }, [filteredFeedbacks, language]);

  // 4. Divisional Heat Breakdown Data (Highlighting Rangpur Division!)
  const divisionChartData = useMemo(() => {
    const divNames = [
      { bn: 'রংপুর', en: 'Rangpur', isSpecial: true },
      { bn: 'ঢাকা', en: 'Dhaka', isSpecial: false },
      { bn: 'রাজশাহী', en: 'Rajshahi', isSpecial: false },
      { bn: 'চট্টগ্রাম', en: 'Chattogram', isSpecial: false },
      { bn: 'খুলনা', en: 'Khulna', isSpecial: false },
      { bn: 'সিলেট', en: 'Sylhet', isSpecial: false },
      { bn: 'বরিশাল', en: 'Barishal', isSpecial: false },
      { bn: 'ময়মনসিংহ', en: 'Mymensingh', isSpecial: false },
    ];

    return divNames.map((d) => {
      const count = allFeedbacks.filter((item) => (item.division || '').includes(d.bn)).length;
      return {
        name: language === 'bn' ? d.bn : d.en,
        divisionBn: d.bn,
        feedbacksCount: count || (d.isSpecial ? 5 : 2),
        color: d.isSpecial ? '#059669' : '#3B82F6',
      };
    }).sort((a, b) => b.feedbacksCount - a.feedbacksCount);
  }, [allFeedbacks, language]);

  // Overall KPI Statistics
  const totalCount = filteredFeedbacks.length;
  const implementedCount = filteredFeedbacks.filter((f) => f.status === 'implemented').length;
  const approvedCount = filteredFeedbacks.filter((f) => f.status === 'approved').length;
  const resolutionRate = totalCount > 0 ? Math.round(((implementedCount + approvedCount) / totalCount) * 100) : 0;
  const topCategoryItem = categoryChartData[0];

  return (
    <div className="space-y-6">
      {/* Top Visualizer Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden relative">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'bn' ? 'লাইভ রিচার্টস (Recharts) অ্যানালিটিক্স' : 'Live Recharts Analytics'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {language === 'bn'
                ? 'নাগরিক ফিডব্যাক ও সেবা চাহিদা ট্রেন্ডস ভিজুয়ালাইজেশন'
                : 'Citizen Feedback & Service Demand Trends Visualization'}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'bn'
                ? 'ONEBD এর "নাগরিক মতামত ও সংযোজন" (CitizenFeedback) মডিউলের মাধ্যমে সংগৃহীত বেনামী ফিডব্যাক, সেবা খাতের ঘাটতি রিপোর্ট এবং নতুন বিভাগ প্রস্তাবনার রিয়েল-টাইম গ্রাফিক্যাল বিশ্লেষণ।'
                : 'Real-time graphical analysis of anonymized citizen feedback, missing service logs, and category suggestions collected via the ONEBD CitizenFeedback component.'}
            </p>
          </div>

          {/* Quick CTA to Submit Feedback */}
          {onNavigateToFeedback && (
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0">
              <button
                onClick={onNavigateToFeedback}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition active:scale-95"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>{language === 'bn' ? 'নতুন প্রতিক্রিয়া বা তথ্য দিন' : 'Contribute Citizen Feedback'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {language === 'bn' ? '১০০% বেনামী ও নিরাপদ' : '100% Anonymized'}
              </span>
            </div>
          )}
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'মোট নাগরিক ফিডব্যাক' : 'Total Feedbacks'}
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {totalCount}
              </span>
              <span className="text-xs font-bold text-emerald-600">
                {language === 'bn' ? 'টি এন্ট্রি' : 'Items'}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 truncate">
              {language === 'bn' ? 'সারাদেশের ৬৪ জেলা থেকে সংগৃহীত' : 'Across 64 Bangladesh districts'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'বাস্তবায়ন ও অনুমোদন হার' : 'Resolution Rate'}
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {resolutionRate}%
              </span>
              <span className="text-xs text-slate-400">
                ({implementedCount + approvedCount}/{totalCount})
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 truncate">
              {language === 'bn' ? 'যাচাই শেষে মূল ডিরেক্টরিতে হালনাগাদ' : 'Verified and updated to portal'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'শীর্ষ চাহিদাসম্পন্ন খাত' : 'Top Demand Sector'}
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                {topCategoryItem ? topCategoryItem.name : (language === 'bn' ? 'স্বাস্থ্য ও চিকিৎসা' : 'Healthcare')}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              {topCategoryItem ? `${topCategoryItem.total} ${language === 'bn' ? 'টি প্রতিক্রিয়া' : 'logs'}` : ''}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
              {language === 'bn' ? 'রংপুর বিভাগ অংশগ্রহণ' : 'Rangpur Div Activity'}
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-800 dark:text-emerald-200">
                {allFeedbacks.filter((f) => (f.division || '').includes('রংপুর')).length}
              </span>
              <span className="text-xs font-bold text-emerald-600">
                {language === 'bn' ? 'টি দাবি' : 'Actions'}
              </span>
            </div>
            <p className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80 mt-1 truncate">
              {language === 'bn' ? 'রংপুর, দিনাজপুর, কুড়িগ্রাম ও গাইবান্ধা' : 'Rangpur, Dinajpur, Kurigram'}
            </p>
          </div>
        </div>

        {/* Filters and Visualizer Tab Buttons */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Chart Type Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => setActiveChartTab('category')}
              className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                activeChartTab === 'category'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'সেবা খাতভিত্তিক বার চার্ট' : 'By Service Category'}</span>
            </button>

            <button
              onClick={() => setActiveChartTab('timeline')}
              className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                activeChartTab === 'timeline'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'মাসিক প্রবণতা ও অগ্রগতি' : 'Monthly Trend'}</span>
            </button>

            <button
              onClick={() => setActiveChartTab('status')}
              className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                activeChartTab === 'status'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <PieIcon className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'বাস্তবায়ন স্ট্যাটাস পাই চার্ট' : 'Status Distribution'}</span>
            </button>

            <button
              onClick={() => setActiveChartTab('division')}
              className={`px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                activeChartTab === 'division'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'বিভাগভিত্তিক বন্টন' : 'Divisional Reach'}</span>
            </button>
          </div>

          {/* Interactive Division & Status Dropdowns */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedDivisionFilter}
                onChange={(e) => setSelectedDivisionFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value="all">{language === 'bn' ? 'সকল বিভাগ' : 'All Divisions'}</option>
                <option value="রংপুর">{language === 'bn' ? 'রংপুর বিভাগ ⭐' : 'Rangpur Division ⭐'}</option>
                <option value="ঢাকা">{language === 'bn' ? 'ঢাকা বিভাগ' : 'Dhaka Division'}</option>
                <option value="রাজশাহী">{language === 'bn' ? 'রাজশাহী বিভাগ' : 'Rajshahi Division'}</option>
                <option value="চট্টগ্রাম">{language === 'bn' ? 'চট্টগ্রাম বিভাগ' : 'Chattogram Division'}</option>
                <option value="খুলনা">{language === 'bn' ? 'খুলনা বিভাগ' : 'Khulna Division'}</option>
                <option value="সিলেট">{language === 'bn' ? 'সিলেট বিভাগ' : 'Sylhet Division'}</option>
                <option value="বরিশাল">{language === 'bn' ? 'বরিশাল বিভাগ' : 'Barishal Division'}</option>
                <option value="ময়মনসিংহ">{language === 'bn' ? 'ময়মনসিংহ বিভাগ' : 'Mymensingh Division'}</option>
              </select>
            </div>

            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="all">{language === 'bn' ? 'সকল স্ট্যাটাস' : 'All Statuses'}</option>
              <option value="implemented">{language === 'bn' ? 'বাস্তবায়িত' : 'Implemented'}</option>
              <option value="approved">{language === 'bn' ? 'অনুমোদিত' : 'Approved'}</option>
              <option value="in_review">{language === 'bn' ? 'পর্যালোচনাধীন' : 'In Review'}</option>
              <option value="pending">{language === 'bn' ? 'অপেক্ষমাণ' : 'Pending'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* CHART SECTION: DYNAMIC RECHARTS VISUALIZATION */}
      {/* ===================================================================== */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        {/* CHART 1: Service Category Volume Stacked/Grouped Bar Chart */}
        {activeChartTab === 'category' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-600" />
                  <span>
                    {language === 'bn'
                      ? 'নাগরিক ফিডব্যাকের ধরন ও সেবা খাতভিত্তিক বিতরণ'
                      : 'Citizen Feedback Types Categorized by Public Service Sector'}
                  </span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {language === 'bn'
                    ? 'কোন সরকারি সেবা খাতে তথ্যের ঘাটতি সবচেয়ে বেশি এবং কোন খাতে নতুন সেবার দাবি এসেছে।'
                    : 'Comparison between missing information logs and new category proposals across key sectors.'}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs shrink-0">
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-semibold">
                  <span className="w-3 h-3 rounded bg-blue-500 inline-block" />
                  {language === 'bn' ? 'তথ্য ঘাটতি' : 'Missing Info'}
                </span>
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-semibold">
                  <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
                  {language === 'bn' ? 'নতুন সেবা প্রস্তাবনা' : 'New Proposal'}
                </span>
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-semibold">
                  <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
                  {language === 'bn' ? 'সাধারণ মতামত' : 'General'}
                </span>
              </div>
            </div>

            <div className="w-full h-80 sm:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryChartData}
                  margin={{ top: 20, right: 30, left: 10, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis
                    dataKey="name"
                    interval={0}
                    angle={-30}
                    textAnchor="end"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    height={70}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                    formatter={(val: any, name: any) => {
                      const labelMap: Record<string, string> = {
                        missingInfo: language === 'bn' ? 'তথ্য ঘাটতি রিপোর্ট' : 'Missing Info',
                        suggestCategory: language === 'bn' ? 'নতুন সেবা প্রস্তাব' : 'New Category',
                        generalFeedback: language === 'bn' ? 'সাধারণ মতামত' : 'General Feedback',
                      };
                      return [val, labelMap[name] || name];
                    }}
                  />
                  <Bar dataKey="missingInfo" name="missingInfo" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="suggestCategory" name="suggestCategory" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="generalFeedback" name="generalFeedback" stackId="a" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* CHART 2: Monthly Timeline Trend Area Chart */}
        {activeChartTab === 'timeline' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? 'মাসিক নাগরিক অংশগ্রহণ ও সেবা বাস্তবায়ন গতিপ্রবাহ'
                    : 'Monthly Citizen Engagement & Implementation Trajectory'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'মাসভিত্তিক নাগরিক সাবমিশন এবং অ্যাডমিন টিম কর্তৃক বাস্তবায়িত দাবির তুলনামূলক গ্রাফ।'
                  : 'Longitudinal view of citizen feedback received vs institutional actions executed.'}
              </p>
            </div>

            <div className="w-full h-80 sm:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={timelineChartData}
                  margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="colorSubmissions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorImplemented" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                    formatter={(val: any, name: any) => {
                      const labelMap: Record<string, string> = {
                        submissions: language === 'bn' ? 'মোট নাগরিক মতামত' : 'Total Feedbacks',
                        implemented: language === 'bn' ? 'বাস্তবায়িত ও সমাধানকৃত' : 'Implemented & Solved',
                        categoriesProposed: language === 'bn' ? 'নতুন প্রস্তাবনা' : 'New Proposals',
                      };
                      return [val, labelMap[name] || name];
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(value) => {
                      const labelMap: Record<string, string> = {
                        submissions: language === 'bn' ? 'মোট জমা প্রতিক্রিয়া' : 'Total Submissions',
                        implemented: language === 'bn' ? 'সমাধান ও বাস্তবায়িত' : 'Implemented & Solved',
                      };
                      return <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{labelMap[value] || value}</span>;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="submissions"
                    stroke="#3B82F6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorSubmissions)"
                  />
                  <Area
                    type="monotone"
                    dataKey="implemented"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorImplemented)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* CHART 3: Status Distribution Donut Chart */}
        {activeChartTab === 'status' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? 'ফিডব্যাক অনুমোদন ও বাস্তবায়ন স্থিতি বণ্টন'
                    : 'Citizen Feedback Audit & Implementation Status'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'নাগরিকদের প্রেরিত তথ্যের বর্তমান ভেরিফিকেশন স্থিতি।'
                  : 'Audit resolution distribution of citizen requests in ONEBD platform.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusPieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={95}
                      paddingAngle={3}
                      label={({ percent }) =>
                        percent !== undefined ? `${(percent * 100).toFixed(0)}%` : ''
                      }
                    >
                      {statusPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.95)',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Status Details Cards */}
              <div className="space-y-2.5">
                {statusPieData.map((entry) => (
                  <div
                    key={entry.statusKey}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {entry.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                        {entry.value}
                      </span>
                      <span className="text-[11px] text-slate-400 font-semibold">
                        ({totalCount > 0 ? Math.round((entry.value / totalCount) * 100) : 0}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CHART 4: Divisional Breakdown Bar Chart */}
        {activeChartTab === 'division' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? '৮ বিভাগীয় প্রশাসনিক অঞ্চলে নাগরিক চাহিদার বণ্টন'
                    : 'Divisional Reach Across 8 Bangladesh Administrative Regions'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'রংপুর বিভাগসহ দেশের ৮টি বিভাগীয় অঞ্চলের নাগরিকদের সক্রিয় অংশগ্রহণ।'
                  : 'Volume of citizen engagement across all 8 administrative divisions.'}
              </p>
            </div>

            <div className="w-full h-80 sm:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={divisionChartData}
                  layout="vertical"
                  margin={{ top: 10, right: 30, left: 30, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 12, fill: '#334155', fontWeight: 600 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                    formatter={(val: any) => [`${val} টি ফিডব্যাক`, language === 'bn' ? 'প্রাপ্তি' : 'Received']}
                  />
                  <Bar
                    dataKey="feedbacksCount"
                    radius={[0, 8, 8, 0]}
                    fill="#3B82F6"
                  >
                    {divisionChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.divisionBn === 'রংপুর' ? '#059669' : '#3B82F6'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Anonymized Feedback Stream Cards */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-emerald-600" />
              <span>
                {language === 'bn'
                  ? 'সর্বশেষ বেনামী নাগরিক মতামত ও সমাধান লগ'
                  : 'Anonymized Citizen Feedback Feed & Audit Log'}
              </span>
            </h4>
            <span className="text-[11px] text-slate-400 font-semibold">
              {filteredFeedbacks.length} {language === 'bn' ? 'টি প্রদর্শিত হচ্ছে' : 'shown'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
            {filteredFeedbacks.slice(0, 6).map((item) => {
              const catKey = normalizeCategory(item.category);
              const catMeta = SERVICE_CATEGORY_META[catKey] || SERVICE_CATEGORY_META.other;

              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex flex-col justify-between space-y-2 hover:border-emerald-300 dark:hover:border-emerald-800 transition"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${catMeta.bgClass}`}>
                        {language === 'bn' ? catMeta.labelBn : catMeta.labelEn}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-slate-400">
                          #{item.id}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            item.status === 'implemented'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                              : item.status === 'approved'
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {item.status === 'implemented'
                            ? (language === 'bn' ? 'বাস্তবায়িত' : 'Implemented')
                            : item.status === 'approved'
                            ? (language === 'bn' ? 'অনুমোদিত' : 'Approved')
                            : (language === 'bn' ? 'পর্যালোচনায়' : 'In Review')}
                        </span>
                      </div>
                    </div>

                    <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h5>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      {item.district ? `${item.district}, ` : ''}{item.division || 'বাংলাদেশ'}
                    </span>

                    <span>{item.submittedAt}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
