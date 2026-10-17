import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  TrendingUp,
  CloudRain,
  Building,
  Scale,
  Compass,
  Sparkles,
  PhoneCall,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  Search,
  Printer,
  Copy,
  Check,
  Plus,
  Trash2,
  DollarSign,
  Calculator,
  Navigation,
  Heart,
  Award,
  BookOpen,
  FileText,
  MapPin,
  Waves,
  Wind,
} from 'lucide-react';
import {
  LABOR_RIGHTS_DATA,
  COMMODITY_PRICES_DATA,
  CONSUMER_RIGHTS_DATA,
  CYCLONE_SIGNALS,
  RIVER_WATER_LEVELS,
  POSTAL_CODES_SAMPLE,
  BUS_ROUTES_DATA,
  INNOVATIVE_100_FEATURES,
  CommodityPriceItem,
  LaborRightItem,
} from '../data/megaPlatformData';
import { Language } from '../types';

interface CitizenMegaPlatformHubProps {
  language: Language;
  onNavigateToTab?: (tab: string) => void;
}

export const CitizenMegaPlatformHub: React.FC<CitizenMegaPlatformHubProps> = ({
  language,
  onNavigateToTab,
}) => {
  const [activeTab, setActiveTab] = useState<'labor' | 'market' | 'disaster' | 'business' | 'legal' | 'sectors' | 'catalog'>('labor');

  // 1. LABOR CALCULATOR STATE
  const [overtimeBasicWage, setOvertimeBasicWage] = useState<number>(6700);
  const [overtimeHours, setOvertimeHours] = useState<number>(10);
  const calculatedOtPay = useMemo(() => {
    // Basic per hour = basic / 208 hours, then double rate (2x)
    const hourlyRate = (overtimeBasicWage || 0) / 208;
    return Math.round(hourlyRate * 2 * (overtimeHours || 0));
  }, [overtimeBasicWage, overtimeHours]);

  // 2. MARKET FILTER STATE
  const [marketCategory, setMarketCategory] = useState<string>('all');
  const [marketSearch, setMarketSearch] = useState<string>('');
  const filteredCommodities = useMemo(() => {
    return COMMODITY_PRICES_DATA.filter((item) => {
      const matchCat = marketCategory === 'all' || item.category === marketCategory;
      const q = marketSearch.toLowerCase().trim();
      const matchQ = !q || item.nameBn.toLowerCase().includes(q) || item.nameEn.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [marketCategory, marketSearch]);

  // 3. BUSINESS CASH BOOK STATE
  interface CashEntry {
    id: string;
    description: string;
    type: 'income' | 'expense';
    amount: number;
    date: string;
  }
  const [cashEntries, setCashEntries] = useState<CashEntry[]>([
    { id: '1', description: 'দোকানের ক্যাশ বিক্রি', type: 'income', amount: 8500, date: '১৪ অক্টোবর ২০২৬' },
    { id: '2', description: 'পাইকারি মাল ক্রয় (চাল ও ডাল)', type: 'expense', amount: 5200, date: '১৪ অক্টোবর ২০২৬' },
    { id: '3', description: 'দোকান কর্মচারী দৈনিক মজুরি', type: 'expense', amount: 600, date: '১৪ অক্টোবর ২০২৬' },
  ]);
  const [newEntryDesc, setNewEntryDesc] = useState('');
  const [newEntryType, setNewEntryType] = useState<'income' | 'expense'>('income');
  const [newEntryAmount, setNewEntryAmount] = useState<string>('');

  const totalIncome = useMemo(() => {
    return cashEntries.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
  }, [cashEntries]);

  const totalExpense = useMemo(() => {
    return cashEntries.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);
  }, [cashEntries]);

  const netBalance = totalIncome - totalExpense;

  const handleAddCashEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newEntryAmount);
    if (!newEntryDesc || isNaN(amt) || amt <= 0) return;
    const newEntry: CashEntry = {
      id: Date.now().toString(),
      description: newEntryDesc,
      type: newEntryType,
      amount: amt,
      date: 'আজ',
    };
    setCashEntries([newEntry, ...cashEntries]);
    setNewEntryDesc('');
    setNewEntryAmount('');
  };

  const handleDeleteCashEntry = (id: string) => {
    setCashEntries(cashEntries.filter((e) => e.id !== id));
  };

  // 4. POSTAL CODE SEARCH STATE
  const [postcodeQuery, setPostcodeQuery] = useState('');
  const filteredPostcodes = useMemo(() => {
    const q = postcodeQuery.trim().toLowerCase();
    if (!q) return POSTAL_CODES_SAMPLE;
    return POSTAL_CODES_SAMPLE.filter(
      (p) =>
        p.districtBn.toLowerCase().includes(q) ||
        p.thanaBn.toLowerCase().includes(q) ||
        p.postOfficeBn.toLowerCase().includes(q) ||
        p.postCode.includes(q)
    );
  }, [postcodeQuery]);

  // 5. CATALOG 100 FILTER STATE
  const [catalogCat, setCatalogCat] = useState<string>('all');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const filteredCatalog = useMemo(() => {
    return INNOVATIVE_100_FEATURES.filter((item) => {
      const matchCat = catalogCat === 'all' || item.categoryBn === catalogCat;
      const q = catalogSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.titleBn.toLowerCase().includes(q) ||
        item.useCaseBn.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [catalogCat, catalogSearch]);

  const formatBdt = (val: number) => {
    if (language === 'bn') {
      return val.toLocaleString('bn-BD') + ' ৳';
    }
    return 'BDT ' + val.toLocaleString('en-US');
  };

  return (
    <div className="space-y-6">
      {/* Mega Hero Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl overflow-hidden border border-emerald-700/50">
        <div className="absolute -right-12 -top-12 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{language === 'bn' ? 'ওয়ানবিডি সমন্বিত নাগরিক মেগা প্ল্যাটফর্ম' : 'ONEBD Integrated Citizen Mega Platform'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'শ্রমিক অধিকার, বাজারদর, দুর্যোগ সতর্কতা, ব্যবসা হিসাব ও নাগরিক সেক্টর'
              : 'Labor Rights, Market Prices, Disaster Alert, Business Tools & 15 Citizen Sectors'}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-3xl">
            {language === 'bn'
              ? 'শ্রম আইন ও নূন্যতম মজুরি, নিত্যপ্রয়োজনীয় বাজারদর ও ভোক্তা প্রতিকার (১৬১২১), ঘূর্ণিঝড় মহাবিপদ সংকেত ও নদীর পানির স্তর, ক্ষুদ্র ব্যবসার ক্যাশ খাতা, সরকারি লিগ্যাল এইড (১৬৪৩০/১৬৬৯৯) এবং ১০০টি উদ্ভাবনী সেবার সমন্বয়।'
              : 'Labor rights & RMG wage calculator, live TCB commodity monitoring, 16121 consumer rights, cyclone warning signals, river gauges, daily cash book, and legal aid directory.'}
          </p>
        </div>
      </div>

      {/* Main Sub-Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'labor', labelBn: '👷 শ্রমিক ও কর্মজীবী সেবা', labelEn: '👷 Labor & Workers' },
          { id: 'market', labelBn: '🛒 বাজারদর ও ভোক্তা অধিকার', labelEn: '🛒 Market & Consumer' },
          { id: 'disaster', labelBn: '🌪️ দুর্যোগ, আবহাওয়া ও পরিবেশ', labelEn: '🌪️ Disaster & Environment' },
          { id: 'business', labelBn: '💼 ব্যবসা, হিসাব ও ইনভেন্টরি', labelEn: '💼 Business & Accounting' },
          { id: 'legal', labelBn: '⚖️ আইন, বিচার ও লিগ্যাল এইড', labelEn: '⚖️ Judiciary & Legal Aid' },
          { id: 'sectors', labelBn: '📮 ডাক, মেট্রো ও বিশেষ সেবা', labelEn: '📮 Post, Metro & Transit' },
          { id: 'catalog', labelBn: '🌟 ১০০টি নতুন ফিচার ক্যাটালগ', labelEn: '🌟 100 Features Master' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-emerald-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {language === 'bn' ? tab.labelBn : tab.labelEn}
          </button>
        ))}
      </div>

      {/* 1. LABOR & WORKERS SECTION */}
      {activeTab === 'labor' && (
        <div className="space-y-6">
          {/* Overtime Calculator and Minimum Wage Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {language === 'bn' ? 'শ্রম আইন অনুযায়ী দ্বিগুণ (2X) ওভারটাইম ক্যালকুলেটর' : 'Statutory Double-Rate Overtime Calculator'}
                  </h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  ধারা ১০৮
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'মূল মজুরি / বেসিক বেতন (টাকায়)' : 'Basic Wage (BDT)'}
                  </label>
                  <input
                    type="number"
                    value={overtimeBasicWage}
                    onChange={(e) => setOvertimeBasicWage(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                  <span className="text-[11px] text-slate-500 mt-0.5 block">
                    {language === 'bn' ? 'পোশাকশিল্পে ৭ম গ্রেডের মূল মজুরি ৬,৭০০ টাকা' : 'RMG Grade 7 basic is BDT 6,700'}
                  </span>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'মাসে মোট অতিরিক্ত কর্মঘণ্টা (OT Hours)' : 'Total Overtime Hours'}
                  </label>
                  <input
                    type="number"
                    value={overtimeHours}
                    onChange={(e) => setOvertimeHours(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold block">
                    {language === 'bn' ? 'প্রাপ্য ওভারটাইম মজুরি (দ্বিগুণ রেট)' : 'Earned Overtime Wage (2x Rate)'}
                  </span>
                  <span className="text-2xl font-black font-mono text-emerald-700 dark:text-emerald-400">
                    {formatBdt(calculatedOtPay)}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 text-right">
                  (প্রতি ঘণ্টা: {Math.round(((overtimeBasicWage || 0) / 208) * 2)} ৳)
                </span>
              </div>
            </div>

            {/* DIFE Helpline & Inspection */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white to-blue-50/40 dark:from-slate-900 dark:to-blue-950/20 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'সরকারি আইনি অভিযোগ নিষ্পত্তি' : 'Statutory Redress System'}</span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'কলকারখানা ও প্রতিষ্ঠান পরিদর্শন অধিদপ্তর (DIFE) সহায়তা' : 'Department of Inspection for Factories (DIFE)'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'bn'
                    ? 'মজুরি বকেয়া রাখা, মাতৃত্বকালীন সুবিধা অস্বীকার, অবৈধ চাকরিচ্যুতি বা অনিরাপদ কারখানার পরিবেশ সম্পর্কে সরাসরি সরকারি টোল-ফ্রি হেল্পলাইনে অভিযোগ করুন।'
                    : 'File grievance directly for unpaid wages, denied maternity leave, or unsafe factory conditions via toll-free helpline.'}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2.5">
                <a
                  href="tel:16199"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow transition active:scale-95"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'টোল-ফ্রি হেল্পলাইন ১৬১৯৯ কল করুন' : 'Call Toll-Free 16199'}</span>
                </a>
                <a
                  href="https://dife.gov.bd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs transition"
                >
                  <span>{language === 'bn' ? 'অনলাইন অভিযোগ পোর্টাল' : 'Online Grievance'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Core Labor Rights Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LABOR_RIGHTS_DATA.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    {item.lawReferenceBn}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {language === 'bn' ? item.titleBn : item.titleEn}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'bn' ? item.provisionBn : item.provisionEn}
                  </p>
                </div>

                {item.helpline && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{language === 'bn' ? 'সরকারি হেল্পলাইন:' : 'Helpline:'}</span>
                    <a
                      href={`tel:${item.helpline}`}
                      className="font-bold text-emerald-600 flex items-center gap-1 hover:underline"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{item.helpline}</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. MARKET PRICES & CONSUMER RIGHTS */}
      {activeTab === 'market' && (
        <div className="space-y-6">
          {/* Consumer Rights Banner */}
          <div className="rounded-2xl border border-rose-200 dark:border-rose-900 bg-gradient-to-r from-rose-50 to-amber-50 dark:from-rose-950/40 dark:to-amber-950/30 p-5 sm:p-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider block">
                  {language === 'bn' ? 'জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP)' : 'Consumer Rights Protection'}
                </span>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100 mt-1">
                  {CONSUMER_RIGHTS_DATA.topicBn}
                </h3>
              </div>
              <a
                href="tel:16121"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow shrink-0 transition"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{language === 'bn' ? 'ভোক্তা হটলাইন ১৬১২১' : 'Consumer Hotline 16121'}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 pt-2">
              {CONSUMER_RIGHTS_DATA.rightsBn.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Commodity Price Search & Table */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={language === 'bn' ? 'চাল, তেল, ডিম, আলু বা ডাল খুঁজুন...' : 'Search commodity items...'}
                  value={marketSearch}
                  onChange={(e) => setMarketSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                {[
                  { id: 'all', labelBn: 'সকল খাদ্যপণ্য' },
                  { id: 'grain', labelBn: 'চাল ও ডাল' },
                  { id: 'protein', labelBn: 'ডিম ও মাংস' },
                  { id: 'oil', labelBn: 'তেল' },
                  { id: 'spice', labelBn: 'পেঁয়াজ ও মসলা' },
                  { id: 'vegetable', labelBn: 'সবজি' },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setMarketCategory(c.id)}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                      marketCategory === c.id
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {c.labelBn}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredCommodities.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {language === 'bn' ? item.nameBn : item.nameEn}
                      </h4>
                      <span className="text-[11px] text-slate-500">{item.unitBn}</span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        item.trend === 'up'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950'
                          : item.trend === 'down'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800'
                      }`}
                    >
                      {item.trend === 'up' ? 'উর্ধ্বমুখী' : item.trend === 'down' ? 'নিম্নমুখী' : 'স্থিতিশীল'}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{language === 'bn' ? 'টিসিবি সরকারি রেঞ্জ:' : 'TCB Range:'}</span>
                      <span className="font-mono font-bold text-emerald-600">
                        {item.tcbMinPrice} - {item.tcbMaxPrice} ৳
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{language === 'bn' ? 'বাজার গড় মূল্য:' : 'Market Avg:'}</span>
                      <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                        {item.marketAvgPrice} ৳
                      </span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2 flex justify-between">
                    <span>{language === 'bn' ? 'যাচাইকৃত:' : 'Verified:'}</span>
                    <span>{item.verifiedDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. DISASTER, WEATHER & ENVIRONMENT */}
      {activeTab === 'disaster' && (
        <div className="space-y-6">
          {/* Cyclone Warning Signals */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Wind className="w-5 h-5 text-amber-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'ঘূর্ণিঝড় সতর্ক সংকেত নির্দেশিকা (১ থেকে ১০ নম্বর)' : 'Cyclone Warning Signals Guide'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {language === 'bn' ? 'বাংলাদেশ আবহাওয়া অধিদপ্তর অনুমোদিত সংকেতের অর্থ ও জীবনরক্ষাকারী পদক্ষেপ' : 'Approved BMD cyclone signals & required actions'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CYCLONE_SIGNALS.map((sig) => (
                <div
                  key={sig.signalNo}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-amber-700 dark:text-amber-400">
                      {sig.levelBn}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                      সংকেত নং {sig.signalNo}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {sig.meaningBn}
                  </p>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 p-2 rounded-lg">
                    🛡️ করণীয়: {sig.actionBn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* River Water Level Monitoring */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Waves className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'প্রধান নদীসমূহের পানির স্তর ও বিপদসীমা (BWDB)' : 'River Water Levels & Flood Watch (BWDB)'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {language === 'bn' ? 'বাংলাদেশ পানি উন্নয়ন বোর্ড বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্র' : 'Flood Forecasting & Warning Centre'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {RIVER_WATER_LEVELS.map((riv, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100">{riv.riverBn}</h4>
                      <span className="text-[11px] text-slate-500">{riv.stationBn}</span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        riv.status === 'warning'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950'
                      }`}
                    >
                      {riv.status === 'warning' ? 'সতর্কতা' : 'বিপদসীমার নিচে'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">বর্তমান পানির স্তর:</span>
                      <span className="font-mono font-bold">{riv.currentLevelMeters} মিটার</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">বিপদসীমা (Danger Mark):</span>
                      <span className="font-mono font-bold text-red-600">{riv.dangerLevelMeters} মিটার</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. BUSINESS & ACCOUNTING */}
      {activeTab === 'business' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Daily Cash Book Entry Form (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'ক্ষুদ্র ব্যবসার দৈনিক ক্যাশ খাতা (Daily Cash Book)' : 'Daily Cash Book Ledger'}
                </h3>
              </div>

              <form onSubmit={handleAddCashEntry} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1">বিবরণ / পণ্যের নাম</label>
                  <input
                    type="text"
                    value={newEntryDesc}
                    onChange={(e) => setNewEntryDesc(e.target.value)}
                    placeholder="যেমন: খুচরা মালামাল বিক্রি / বিদ্যুৎ বিল"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">লেনদেনের ধরন</label>
                    <select
                      value={newEntryType}
                      onChange={(e) => setNewEntryType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
                    >
                      <option value="income">জমা / বিক্রি (আয়)</option>
                      <option value="expense">খরচ / মাল ক্রয় (ব্যয়)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">পরিমাণ (টাকায়)</label>
                    <input
                      type="number"
                      value={newEntryAmount}
                      onChange={(e) => setNewEntryAmount(e.target.value)}
                      placeholder="৫০০"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow transition flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>ক্যাশ খাতায় যুক্ত করুন</span>
                </button>
              </form>
            </div>
          </div>

          {/* Ledger Summary and Transactions (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
                <span className="text-[11px] text-slate-500 block">মোট জমা / বিক্রি</span>
                <span className="text-lg font-black text-emerald-700 dark:text-emerald-400 font-mono">
                  {formatBdt(totalIncome)}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-center">
                <span className="text-[11px] text-slate-500 block">মোট খরচ / ক্রয়</span>
                <span className="text-lg font-black text-rose-700 dark:text-rose-400 font-mono">
                  {formatBdt(totalExpense)}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-center">
                <span className="text-[11px] text-slate-500 block">ক্যাশ ব্যালেন্স / উদ্বৃত্ত</span>
                <span className="text-lg font-black text-blue-700 dark:text-blue-400 font-mono">
                  {formatBdt(netBalance)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-xs font-bold border-b border-slate-100 dark:border-slate-800 pb-2">
                <span>আজকের লেনদেনের তালিকা</span>
                <span className="text-slate-400">{cashEntries.length} টি এন্ট্রি</span>
              </div>

              <div className="space-y-1.5 max-h-72 overflow-y-auto text-xs">
                {cashEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                        {entry.description}
                      </span>
                      <span className="text-[10px] text-slate-400">{entry.date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono font-bold ${
                          entry.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {entry.type === 'income' ? '+' : '-'} {formatBdt(entry.amount)}
                      </span>
                      <button
                        onClick={() => handleDeleteCashEntry(entry.id)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. JUDICIARY & LEGAL AID */}
      {activeTab === 'legal' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'জাতীয় আইনগত সহায়তা প্রদান সংস্থা (NLASO)' : 'National Legal Aid Services Organization'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'bn'
                  ? 'দরিদ্র, অসহায় ও অসচ্ছল বিচারপ্রার্থী জনগণকে সম্পূর্ণ সরকারি খরচে আইনজীবী প্রদান, মামলার খরচ বহন এবং বিকল্প বিরোধ নিষ্পত্তি (ADR) সেবা প্রদান করা হয়।'
                  : 'Free legal counseling, state-funded lawyer assignment, and alternative dispute resolution.'}
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href="tel:16430"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>জাতীয় লিগ্যাল এইড হটলাইন: ১৬৪৩০</span>
                </a>
                <a
                  href="tel:16699"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>সরকারি আইন সেবা: ১৬৬৯৯</span>
                </a>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'ইউনিয়ন পরিষদ গ্রাম আদালত (Village Court)' : 'Union Parishad Village Court'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'bn'
                  ? 'ছোটখাটো দেওয়ানি ও ফৌজদারি বিরোধ নিষ্পত্তিতে ৭৫,০০০ টাকা পর্যন্ত আর্থিক ক্ষতিপূরণ ও দাবি সংক্রান্ত বিরোধ স্থানীয়ভাবে মাত্র ১০-২০ টাকার ফিতে দ্রুত নিষ্পত্তি করা যায়।'
                  : 'Grassroots judicial resolution for civil and petty criminal disputes up to 75,000 BDT with minimal statutory fee.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 6. POSTAL CODES & TRANSIT SECTORS */}
      {activeTab === 'sectors' && (
        <div className="space-y-6">
          {/* Postcode Finder */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? 'বাংলাদেশ ডাকঘর পোস্টকোড ডিরেক্টরি' : 'Postal Code Directory'}
                </h3>
              </div>
              <input
                type="text"
                value={postcodeQuery}
                onChange={(e) => setPostcodeQuery(e.target.value)}
                placeholder="থানা, জেলা বা পোস্টকোড দিয়ে খুঁজুন..."
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs w-full sm:w-64"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
              {filteredPostcodes.map((pc, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center">
                  <span className="font-mono font-black text-sm text-red-600 dark:text-red-400 block">
                    {pc.postCode}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px] block truncate">
                    {pc.postOfficeBn}
                  </span>
                  <span className="text-[10px] text-slate-500 block truncate">
                    {pc.districtBn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bus and Metro Transit Routes */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Navigation className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {language === 'bn' ? 'মেট্রোরেল ও প্রধান বাস রুট এবং সরকারি ভাড়া' : 'Metro Rail & Major Bus Transit Routes'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {BUS_ROUTES_DATA.map((route) => (
                <div key={route.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-900 dark:text-slate-100">{route.routeCode}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950">
                      ভাড়া: {route.regularFare} ৳
                    </span>
                  </div>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">
                    {route.fromBn} ➔ {route.toBn}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    স্টপসমূহ: {route.stopsBn.slice(0, 4).join(', ')}...
                  </p>
                  <span className="text-[10px] text-slate-400 block pt-1 border-t border-slate-200 dark:border-slate-800">
                    {route.agencyBn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. INNOVATIVE 100 MASTER CATALOG */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="১০০টি নতুন ফিচারের মধ্যে খুঁজুন..."
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
              {[
                'all',
                'সরকারি ও প্রশাসনিক',
                'অর্থনীতি ও ব্যাংকিং',
                'কৃষি ও খাদ্য',
                'পরিবেশ ও জলবায়ু',
                'শিল্প ও শ্রম',
                'আইন ও বিচার',
                'ব্যবসা ও উদ্যোক্তা',
              ].map((c) => (
                <button
                  key={c}
                  onClick={() => setCatalogCat(c)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                    catalogCat === c
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {c === 'all' ? 'সকল খাত' : c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredCatalog.map((feat) => (
              <div
                key={feat.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-xs space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      #{feat.id} {feat.categoryBn}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                      সক্রিয় / লাইভ
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {feat.titleBn}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed text-[11px]">
                    {feat.useCaseBn}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={() => {
                      if (feat.categoryBn.includes('শ্রম')) setActiveTab('labor');
                      else if (feat.categoryBn.includes('অর্থ')) setActiveTab('business');
                      else if (feat.categoryBn.includes('আইন')) setActiveTab('legal');
                      else if (feat.categoryBn.includes('পরিবেশ')) setActiveTab('disaster');
                      else if (onNavigateToTab) onNavigateToTab('dailyhub');
                    }}
                    className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-1"
                  >
                    <span>ব্যবহার করুন</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
