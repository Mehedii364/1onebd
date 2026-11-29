import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  Building,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  Copy,
  DollarSign,
  Download,
  Droplet,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  Filter,
  Flame,
  Globe,
  Heart,
  HeartPulse,
  HelpCircle,
  Info,
  MapPin,
  Maximize2,
  Navigation,
  Phone,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  Send,
  Share2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Train,
  TrendingDown,
  TrendingUp,
  User,
  Users,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import {
  BANGLADESH_RAILWAY_TRAINS,
  calculateElectricityBill,
  calculatePensionEstimate,
  DAILY_COMMODITY_PRICES,
  DailyCommodityItem,
  ELECTRICITY_DISTRIBUTORS,
  EMERGENCY_BLOOD_NETWORKS,
  IntercityTrain,
  LAND_DEVELOPMENT_TAX_SLABS,
  LandTaxSlab,
  MEDICAL_OXYGEN_PROVIDERS,
  PUBLIC_ICU_DIRECTORY,
  RESIDENTIAL_ELECTRICITY_SLABS,
  STATUTORY_LAND_MUTATION_FEES,
  TCB_FAIR_PRICE_PACKAGES,
  UNIVERSAL_PENSION_SCHEMES,
} from '../data/newUtilityData';
import { Language } from '../types';

interface CitizenDailyUtilitySuperHubProps {
  language: Language;
  initialTab?: 'bazar' | 'railway' | 'blood-icu' | 'pension' | 'mutation' | 'electricity';
}

export const CitizenDailyUtilitySuperHub: React.FC<CitizenDailyUtilitySuperHubProps> = ({
  language,
  initialTab = 'bazar',
}) => {
  const [activeModule, setActiveModule] = useState<
    'bazar' | 'railway' | 'blood-icu' | 'pension' | 'mutation' | 'electricity'
  >(initialTab);

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // =========================================================================
  // 1. BAZAR MODULE STATES
  // =========================================================================
  const [bazarSearch, setBazarSearch] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<
    'dhaka' | 'chattogram' | 'rajshahi' | 'khulna' | 'barishal' | 'sylhet' | 'rangpur' | 'mymensingh'
  >('dhaka');
  const [bazarCategory, setBazarCategory] = useState<string>('all');
  const [familyMembersCount, setFamilyMembersCount] = useState<number>(4);

  const filteredCommodities = useMemo(() => {
    return DAILY_COMMODITY_PRICES.filter((item) => {
      const matchSearch =
        item.nameBn.toLowerCase().includes(bazarSearch.toLowerCase()) ||
        item.nameEn.toLowerCase().includes(bazarSearch.toLowerCase());
      const matchCategory = bazarCategory === 'all' || item.category === bazarCategory;
      return matchSearch && matchCategory;
    });
  }, [bazarSearch, bazarCategory]);

  // =========================================================================
  // 2. RAILWAY MODULE STATES
  // =========================================================================
  const [trainSearch, setTrainSearch] = useState('');
  const [fromStationFilter, setFromStationFilter] = useState('all');
  const [toStationFilter, setToStationFilter] = useState('all');
  const [trainZoneFilter, setTrainZoneFilter] = useState<'all' | 'East' | 'West'>('all');
  const [passengersCount, setPassengersCount] = useState<number>(1);

  const uniqueFromStations = useMemo(() => {
    const set = new Set<string>();
    BANGLADESH_RAILWAY_TRAINS.forEach((t) => set.add(language === 'bn' ? t.fromStationBn : t.fromStationEn));
    return Array.from(set);
  }, [language]);

  const uniqueToStations = useMemo(() => {
    const set = new Set<string>();
    BANGLADESH_RAILWAY_TRAINS.forEach((t) => set.add(language === 'bn' ? t.toStationBn : t.toStationEn));
    return Array.from(set);
  }, [language]);

  const filteredTrains = useMemo(() => {
    return BANGLADESH_RAILWAY_TRAINS.filter((train) => {
      const matchSearch =
        train.nameBn.toLowerCase().includes(trainSearch.toLowerCase()) ||
        train.nameEn.toLowerCase().includes(trainSearch.toLowerCase()) ||
        train.trainNumber.includes(trainSearch);
      const matchZone = trainZoneFilter === 'all' || train.zone === trainZoneFilter;
      const currentFrom = language === 'bn' ? train.fromStationBn : train.fromStationEn;
      const currentTo = language === 'bn' ? train.toStationBn : train.toStationEn;
      const matchFrom = fromStationFilter === 'all' || currentFrom.includes(fromStationFilter);
      const matchTo = toStationFilter === 'all' || currentTo.includes(toStationFilter);
      return matchSearch && matchZone && matchFrom && matchTo;
    });
  }, [trainSearch, trainZoneFilter, fromStationFilter, toStationFilter, language]);

  // =========================================================================
  // 3. BLOOD & ICU MODULE STATES
  // =========================================================================
  const [bloodSubTab, setBloodSubTab] = useState<'blood' | 'icu' | 'oxygen'>('blood');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>('all');
  const [selectedHealthDistrict, setSelectedHealthDistrict] = useState<string>('all');

  const filteredBloodOrgs = useMemo(() => {
    return EMERGENCY_BLOOD_NETWORKS.filter((org) => {
      const matchGroup =
        selectedBloodGroup === 'all' || org.bloodGroupsAvailable.includes(selectedBloodGroup);
      const matchDist =
        selectedHealthDistrict === 'all' ||
        org.districtBn.includes(selectedHealthDistrict) ||
        org.districtEn.toLowerCase().includes(selectedHealthDistrict.toLowerCase());
      return matchGroup && matchDist;
    });
  }, [selectedBloodGroup, selectedHealthDistrict]);

  const filteredIcuDesks = useMemo(() => {
    return PUBLIC_ICU_DIRECTORY.filter((icu) => {
      return (
        selectedHealthDistrict === 'all' ||
        icu.divisionBn.includes(selectedHealthDistrict) ||
        icu.districtBn.includes(selectedHealthDistrict) ||
        icu.divisionEn.toLowerCase().includes(selectedHealthDistrict.toLowerCase())
      );
    });
  }, [selectedHealthDistrict]);

  // =========================================================================
  // 4. PENSION CALCULATOR STATES
  // =========================================================================
  const [selectedSchemeId, setSelectedSchemeId] = useState<'probash' | 'progoti' | 'surokkha' | 'samata'>('progoti');
  const [pensionJoiningAge, setPensionJoiningAge] = useState<number>(30);
  const [pensionMonthlyDeposit, setPensionMonthlyDeposit] = useState<number>(2000);

  const selectedSchemeObj = useMemo(() => {
    return UNIVERSAL_PENSION_SCHEMES.find((s) => s.id === selectedSchemeId) || UNIVERSAL_PENSION_SCHEMES[0];
  }, [selectedSchemeId]);

  const pensionEstimate = useMemo(() => {
    return calculatePensionEstimate(pensionJoiningAge, pensionMonthlyDeposit, selectedSchemeId);
  }, [pensionJoiningAge, pensionMonthlyDeposit, selectedSchemeId]);

  // =========================================================================
  // 5. LAND MUTATION & LD TAX STATES
  // =========================================================================
  const [landAreaDecimals, setLandAreaDecimals] = useState<number>(10);
  const [selectedLandType, setSelectedLandType] = useState<LandTaxSlab['type']>('residential_urban');

  const calculatedLandTax = useMemo(() => {
    const slab = LAND_DEVELOPMENT_TAX_SLABS.find((s) => s.type === selectedLandType);
    if (!slab) return 0;
    if (selectedLandType === 'agricultural') {
      // 25 bighas = 825 decimals
      if (landAreaDecimals <= 825) {
        return 10; // Nominal Dakhila renewal
      }
      return 10 + Math.round((landAreaDecimals - 825) * 0.5);
    }
    return Math.max(20, Math.round(landAreaDecimals * slab.ratePerDecimal));
  }, [landAreaDecimals, selectedLandType]);

  // =========================================================================
  // 6. ELECTRICITY SLAB CALCULATOR STATES
  // =========================================================================
  const [unitsConsumed, setUnitsConsumed] = useState<number>(240);
  const [sanctionedLoad, setSanctionedLoad] = useState<number>(2);
  const [isPrepaidMeter, setIsPrepaidMeter] = useState<boolean>(false);
  const [selectedDistributorId, setSelectedDistributorId] = useState<string>('desco');

  const electricityBill = useMemo(() => {
    return calculateElectricityBill(unitsConsumed, sanctionedLoad, isPrepaidMeter);
  }, [unitsConsumed, sanctionedLoad, isPrepaidMeter]);

  const selectedDistributor = useMemo(() => {
    return (
      ELECTRICITY_DISTRIBUTORS.find((d) => d.id === selectedDistributorId) ||
      ELECTRICITY_DISTRIBUTORS[0]
    );
  }, [selectedDistributorId]);

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Card */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-500/20 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'আজকের নতুন সংযোজন — ওয়ানবিডি সুপার হাব' : "Today's New Addition — ONEBD Super Hub"}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            {language === 'bn'
              ? 'নিত্যপ্রয়োজনীয় বাজার দর, রেলওয়ে শিডিউল ও স্মার্ট নাগরিক সেবা'
              : 'Daily Bazar Commodity Rates, Railway Hub & Smart Utilities'}
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 max-w-3xl leading-relaxed">
            {language === 'bn'
              ? 'কৃষি বিপণন অধিদপ্তর ও টিসিবির খুচরা বাজার দর, বাংলাদেশ রেলওয়ের সঠিক ট্রেনের সময়সূচি ও ভাড়া, জেলাভিত্তিক ব্লাড ব্যাংক ও আইসিইউ, সর্বজনীন পেনশন হিসাব, ১,১৭০ টাকার ই-নামজারি ও বিদ্যুৎ বিল স্ল্যাব ক্যালকুলেটর।'
              : 'Official DAM & TCB market prices, Bangladesh Railway train itineraries & fares, blood banks, ICU beds, U-Pension, statutory land mutation, and stepped electricity tariff calculators.'}
          </p>

          {/* Module Selector Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/10">
            {[
              {
                id: 'bazar',
                labelBn: '🛒 নিত্যপ্রয়োজনীয় বাজার দর',
                labelEn: '🛒 Daily Bazar & TCB',
                badgeBn: 'লাইভ রেট',
                badgeEn: 'Live Rates',
              },
              {
                id: 'railway',
                labelBn: '🚆 রেলওয়ে ট্রেন শিডিউল ও ভাড়া',
                labelEn: '🚆 Railway Schedules & Fares',
                badgeBn: '২০+ ট্রেন',
                badgeEn: '20+ Trains',
              },
              {
                id: 'blood-icu',
                labelBn: '🩸 জরুরি রক্ত, আইসিইউ ও অক্সিজেন',
                labelEn: '🩸 Blood, ICU & Oxygen',
                badgeBn: '২৪/৭ ডিরেক্টরি',
                badgeEn: '24/7 Hotlines',
              },
              {
                id: 'pension',
                labelBn: '👴 সর্বজনীন পেনশন হিসাবক',
                labelEn: '👴 Universal Pension Calculator',
                badgeBn: '৪টি স্কিম',
                badgeEn: '4 Schemes',
              },
              {
                id: 'mutation',
                labelBn: '📜 ই-নামজারি ও ভূমি কর',
                labelEn: '📜 Land Mutation & Tax',
                badgeBn: '১,১৭০৳ গেজেট',
                badgeEn: '1,170 BDT Cap',
              },
              {
                id: 'electricity',
                labelBn: '⚡ বিদ্যুৎ বিল ও স্ল্যাব হিসাব',
                labelEn: '⚡ Electricity Bill Calculator',
                badgeBn: 'বের্ক ট্যারিফ',
                badgeEn: 'BERC Slabs',
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveModule(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm ${
                  activeModule === tab.id
                    ? 'bg-emerald-500 text-white shadow-emerald-500/25 ring-2 ring-emerald-400'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/15'
                }`}
              >
                <span>{language === 'bn' ? tab.labelBn : tab.labelEn}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 font-semibold">
                  {language === 'bn' ? tab.badgeBn : tab.badgeEn}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 1. MODULE: DAILY BAZAR & TCB COMMODITY TRACKER                     */}
      {/* =================================================================== */}
      {activeModule === 'bazar' && (
        <div className="space-y-6">
          {/* TCB Fair Price Feature Callout Banner */}
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 border border-amber-500/30 dark:border-amber-500/20 rounded-2xl p-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wide">
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {language === 'bn'
                      ? 'টিসিবি ন্যায্যমূল্য ও ওএমএস ট্রাক সেল সহায়তা'
                      : 'TCB Fair Price & OMS Truck Sale Assistance'}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100">
                  {language === 'bn'
                    ? 'ফ্যামিলি কার্ড ও খোলা ট্রাকে ভর্তুকি মূল্যে নিত্যপণ্য প্যাকেজ'
                    : 'Subsidized Essential Food Packages for Family Cardholders'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {language === 'bn'
                    ? 'সয়াবিন তেল প্রতি লিটার ১০০ টাকা, মসুর ডাল ৬০ টাকা, চিনি ৭০ টাকা এবং ওএমএস চাল ৩০ টাকা।'
                    : 'Soybean oil 100 BDT/L, Mosur dal 60 BDT/Kg, Sugar 70 BDT/Kg, OMS rice 30 BDT/Kg.'}
                </p>
              </div>

              {/* TCB Package Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TCB_FAIR_PRICE_PACKAGES.map((pkg, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 text-xs shadow-sm"
                  >
                    <span className="font-bold text-slate-800 dark:text-slate-200 block truncate">
                      {language === 'bn' ? pkg.itemBn : pkg.itemEn}
                    </span>
                    <span className="text-amber-600 dark:text-amber-400 font-extrabold block text-sm">
                      {language === 'bn' ? pkg.rateBn : pkg.rateEn}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                      {language === 'bn' ? pkg.marketDiffBn : pkg.marketDiffEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls: Search, Division Selector & Category Filters */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={bazarSearch}
                  onChange={(e) => setBazarSearch(e.target.value)}
                  placeholder={
                    language === 'bn'
                      ? 'পণ্য খুঁজুন (যেমন: চাল, তেল, ডিম, আলু, পেঁয়াজ, গরুর মাংস)...'
                      : 'Search items (e.g., Rice, Oil, Egg, Potato, Onion)...'
                  }
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Division Selector */}
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <select
                  value={selectedDivision}
                  onChange={(e) => setSelectedDivision(e.target.value as any)}
                  className="px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="dhaka">{language === 'bn' ? 'ঢাকা বিভাগ' : 'Dhaka Division'}</option>
                  <option value="chattogram">{language === 'bn' ? 'চট্টগ্রাম বিভাগ' : 'Chattogram Division'}</option>
                  <option value="rajshahi">{language === 'bn' ? 'রাজশাহী বিভাগ' : 'Rajshahi Division'}</option>
                  <option value="khulna">{language === 'bn' ? 'খুলনা বিভাগ' : 'Khulna Division'}</option>
                  <option value="barishal">{language === 'bn' ? 'বরিশাল বিভাগ' : 'Barishal Division'}</option>
                  <option value="sylhet">{language === 'bn' ? 'সিলেট বিভাগ' : 'Sylhet Division'}</option>
                  <option value="rangpur">{language === 'bn' ? 'রংপুর বিভাগ' : 'Rangpur Division'}</option>
                  <option value="mymensingh">{language === 'bn' ? 'ময়মনসিংহ বিভাগ' : 'Mymensingh Division'}</option>
                </select>
              </div>
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              {[
                { id: 'all', labelBn: 'সকল পণ্য', labelEn: 'All Commodities' },
                { id: 'grain', labelBn: 'চাল ও আটা', labelEn: 'Rice & Flour' },
                { id: 'oil', labelBn: 'ভোজ্যতেল', labelEn: 'Edible Oils' },
                { id: 'vegetable', labelBn: 'আলু ও পেঁয়াজ', labelEn: 'Potato & Onion' },
                { id: 'protein', labelBn: 'ডিম, মাছ ও মাংস', labelEn: 'Egg, Fish & Meat' },
                { id: 'sweet', labelBn: 'চিনি ও অন্যান্য', labelEn: 'Sugar & Others' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setBazarCategory(cat.id)}
                  className={`px-3 py-1 rounded-lg font-medium transition ${
                    bazarCategory === cat.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {language === 'bn' ? cat.labelBn : cat.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Commodity Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCommodities.map((item) => {
              const localDivisionRate = item.divisionRates[selectedDivision];
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                          {language === 'bn' ? item.nameBn : item.nameEn}
                        </h4>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {language === 'bn' ? item.unitBn : item.unitEn}
                        </span>
                      </div>

                      {/* Trend Badge */}
                      <div
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          item.priceTrend === 'down'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                            : item.priceTrend === 'up'
                            ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {item.priceTrend === 'down' && <TrendingDown className="w-3 h-3" />}
                        {item.priceTrend === 'up' && <TrendingUp className="w-3 h-3" />}
                        <span>
                          {item.priceTrend === 'down'
                            ? language === 'bn'
                              ? `${Math.abs(item.changeAmount7Days)}৳ কমেছে`
                              : `-${Math.abs(item.changeAmount7Days)} BDT`
                            : item.priceTrend === 'up'
                            ? language === 'bn'
                              ? `${item.changeAmount7Days}৳ বৃদ্ধি`
                              : `+${item.changeAmount7Days} BDT`
                            : language === 'bn'
                            ? 'স্থিতিশীল'
                            : 'Stable'}
                        </span>
                      </div>
                    </div>

                    {/* Price Rates Comparison Box */}
                    <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-500 font-medium block">
                          {language === 'bn' ? 'স্থানীয় বিভাগের খুচরা দর' : 'Division Retail Rate'}
                        </span>
                        <span className="text-base font-black text-emerald-700 dark:text-emerald-400">
                          ৳ {localDivisionRate}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-medium block">
                          {language === 'bn' ? 'সরকারি নির্দেশক (DAM)' : 'Official Ceiling (DAM)'}
                        </span>
                        <span className="text-base font-extrabold text-slate-700 dark:text-slate-300">
                          ৳ {item.damOfficialRetailPrice}
                        </span>
                      </div>

                      {item.tcbFairPrice && (
                        <div className="col-span-2 pt-1 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-[11px]">
                          <span className="text-amber-700 dark:text-amber-400 font-bold">
                            {language === 'bn' ? 'টিসিবি ভর্তুকি দর:' : 'TCB Quota Rate:'}
                          </span>
                          <span className="font-extrabold text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded">
                            ৳ {item.tcbFairPrice} / {language === 'bn' ? 'কেজি বা লিটার' : 'unit'}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Market Note */}
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed italic">
                      {language === 'bn' ? item.noteBn : item.noteEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Household Monthly Grocery Budget Estimator */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2 text-white">
                  <Coins className="w-5 h-5 text-emerald-400" />
                  <span>
                    {language === 'bn'
                      ? 'পারিবারিক মাসিক বাজার বাজেট পরিমাপক'
                      : 'Monthly Household Grocery Budget Calculator'}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {language === 'bn'
                    ? 'আপনার পরিবারের সদস্য সংখ্যা নির্বাচন করে চাল, ডাল, তেল, ডিম, আলু ও পেঁয়াজের সম্ভাব্য মাসিক ব্যয় ও টিসিবি সাশ্রয় হিসাব করুন।'
                    : 'Estimate monthly staples cost for your household size and potential TCB savings.'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-300">
                  {language === 'bn' ? 'পরিবারের সদস্য:' : 'Family Members:'}
                </span>
                <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
                  {[2, 4, 6, 8].map((num) => (
                    <button
                      key={num}
                      onClick={() => setFamilyMembersCount(num)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                        familyMembersCount === num
                          ? 'bg-emerald-500 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {num} {language === 'bn' ? 'জন' : 'P'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimated Budget Cards */}
            {(() => {
              // Approx monthly consumption per person in BD:
              // Rice: 10kg/person, Oil: 1.25L, Dal: 1kg, Potato: 3kg, Onion: 2kg, Eggs: 15pcs
              const monthlyRice = familyMembersCount * 10 * 70;
              const monthlyOil = familyMembersCount * 1.25 * 167;
              const monthlyDal = familyMembersCount * 1 * 140;
              const monthlyPotato = familyMembersCount * 3 * 35;
              const monthlyOnion = familyMembersCount * 2 * 70;
              const monthlyEggs = familyMembersCount * (15 / 4) * 48;
              const monthlyTotal = Math.round(
                monthlyRice + monthlyOil + monthlyDal + monthlyPotato + monthlyOnion + monthlyEggs
              );

              // TCB savings estimate (approx 35% on oil, dal, rice)
              const tcbSavings = Math.round(monthlyTotal * 0.28);

              return (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                    <span className="text-slate-400 block text-[11px]">
                      {language === 'bn' ? 'মূল নিত্যপণ্যের আনুমানিক ব্যয়' : 'Estimated Staple Cost'}
                    </span>
                    <span className="text-2xl font-black text-white mt-1 block">
                      ৳ {monthlyTotal.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      {language === 'bn' ? 'চাল, তেল, ডাল, ডিম, আলু ও পেঁয়াজ' : 'Rice, oil, pulses, eggs & vegetables'}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/30">
                    <span className="text-emerald-300 block text-[11px] font-semibold">
                      {language === 'bn' ? 'টিসিবি ফ্যামিলি কার্ডে সম্ভাব্য সাশ্রয়' : 'Potential TCB Card Savings'}
                    </span>
                    <span className="text-2xl font-black text-emerald-400 mt-1 block">
                      ৳ {tcbSavings.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-emerald-300/80 block mt-1">
                      {language === 'bn' ? 'মাসিক প্রায় ২৮% পর্যন্ত খরচ কমবে' : 'Up to 28% reduction via TCB'}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
                    <span className="text-slate-400 block text-[11px]">
                      {language === 'bn' ? 'টিসিবি কার্ড ও ওএমএস সাহায্য' : 'TCB Card & OMS Helpline'}
                    </span>
                    <span className="text-sm font-bold text-amber-400 mt-1 block">
                      ১৬১২১ বা ১৬৫৭৫
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      {language === 'bn' ? 'ভোক্তা অধিকার ও বাণিজ্য মন্ত্রণালয়' : 'Consumer Rights & Commerce Ministry'}
                    </span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 2. MODULE: BANGLADESH RAILWAY (BR) TRAIN SCHEDULES & FARES         */}
      {/* =================================================================== */}
      {activeModule === 'railway' && (
        <div className="space-y-6">
          {/* Header & SMS Tracking Tip */}
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-extrabold text-sm">
                <Train className="w-5 h-5 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? 'বাংলাদেশ রেলওয়ে আন্তঃনগর ট্রেন সময়সূচি ও অফিশিয়াল ভাড়া'
                    : 'Bangladesh Railway Intercity Timetable & Fares'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'bn'
                  ? 'ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা ও রংপুরের সকল আন্তঃনগর ট্রেনের রুট, ছুটির দিন ও ক্লাস অনুযায়ী সিট ভাড়া।'
                  : 'Complete schedules, stoppage lists, and class fares across Eastern & Western railway zones.'}
              </p>
            </div>

            {/* SMS Tracking helper box */}
            <div className="bg-white dark:bg-slate-900 px-4 py-2.5 rounded-xl border border-emerald-300 dark:border-emerald-700 shrink-0 text-xs shadow-sm">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">
                {language === 'bn' ? 'এসএমএস লাইভ ট্রেন ট্র্যাকিং' : 'SMS Train Tracker'}
              </span>
              <span className="font-extrabold text-emerald-700 dark:text-emerald-400 block text-sm">
                TR &lt;ট্রেন নং&gt; Send to 16318
              </span>
              <span className="text-[10px] text-slate-500 block">
                {language === 'bn' ? 'যেমন: TR 701 লিখে পাঠান ১৬৩১৮ তে' : 'e.g. TR 701 sent to 16318'}
              </span>
            </div>
          </div>

          {/* Filter Bar: Station Search, Zone, Passenger Count */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {language === 'bn' ? 'যাত্রা শুরুর স্টেশন (From)' : 'Origin Station (From)'}
                </label>
                <select
                  value={fromStationFilter}
                  onChange={(e) => setFromStationFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">{language === 'bn' ? 'সকল স্টেশন' : 'All Origin Stations'}</option>
                  {uniqueFromStations.map((st, i) => (
                    <option key={i} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {language === 'bn' ? 'গন্তব্য স্টেশন (To)' : 'Destination Station (To)'}
                </label>
                <select
                  value={toStationFilter}
                  onChange={(e) => setToStationFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">{language === 'bn' ? 'সকল গন্তব্য' : 'All Destinations'}</option>
                  {uniqueToStations.map((st, i) => (
                    <option key={i} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {language === 'bn' ? 'রেলওয়ে জোন' : 'Railway Zone'}
                </label>
                <select
                  value={trainZoneFilter}
                  onChange={(e) => setTrainZoneFilter(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">{language === 'bn' ? 'উভয় জোন (পূর্ব ও পশ্চিম)' : 'All Zones (East & West)'}</option>
                  <option value="East">{language === 'bn' ? 'পূর্বাঞ্চল (ঢাকা-চট্টগ্রাম-সিলেট)' : 'Eastern Zone'}</option>
                  <option value="West">{language === 'bn' ? 'পশ্চিমাঞ্চল (রাজশাহী-খুলনা-রংপুর)' : 'Western Zone'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {language === 'bn' ? 'যাত্রী সংখ্যা (ভাড়া হিসাবের জন্য)' : 'Passengers (for Fare Total)'}
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 4, 6].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPassengersCount(p)}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition ${
                        passengersCount === p
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Train Name Search */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={trainSearch}
                onChange={(e) => setTrainSearch(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'ট্রেনের নাম বা নম্বর দিয়ে খুঁজুন (যেমন: সুবর্ণ, সোনার বাংলা, চিত্রা, 701, 763)...'
                    : 'Search train name or number (e.g. Subarna, Chitra, 701)...'
                }
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Trains List Cards */}
          <div className="space-y-4">
            {filteredTrains.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <Train className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                  {language === 'bn' ? 'কোনো ট্রেন পাওয়া যায়নি।' : 'No trains found for selected filters.'}
                </p>
                <button
                  onClick={() => {
                    setTrainSearch('');
                    setFromStationFilter('all');
                    setToStationFilter('all');
                    setTrainZoneFilter('all');
                  }}
                  className="mt-3 px-4 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-bold"
                >
                  {language === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
                </button>
              </div>
            ) : (
              filteredTrains.map((train) => (
                <div
                  key={train.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-400 transition space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-black text-sm shrink-0">
                        <Train className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                            {language === 'bn' ? train.nameBn : train.nameEn}
                          </h4>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-bold">
                            {train.trainNumber}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500 font-medium">
                          {language === 'bn' ? train.fromStationBn : train.fromStationEn} ⇄{' '}
                          {language === 'bn' ? train.toStationBn : train.toStationEn}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-900">
                        {language === 'bn' ? `ছুটি: ${train.offDayBn}` : `Off: ${train.offDayEn}`}
                      </span>
                      <button
                        onClick={() => handleCopy(train.smsTrackingCode, train.id)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>
                          {copiedId === train.id
                            ? language === 'bn'
                              ? 'কপি হয়েছে'
                              : 'Copied'
                            : train.smsTrackingCode}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Timings Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-slate-400 text-[10px] block font-medium">
                        {language === 'bn' ? 'ছাড়ার সময়' : 'Departure Time'}
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {train.departureTime}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block font-medium">
                        {language === 'bn' ? 'পৌঁছানোর সময়' : 'Arrival Time'}
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {train.arrivalTime}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block font-medium">
                        {language === 'bn' ? 'মোট সময়কাল' : 'Duration'}
                      </span>
                      <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                        {train.travelDuration}
                      </span>
                    </div>
                  </div>

                  {/* Seat Class Fares Grid */}
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase block mb-2">
                      {language === 'bn'
                        ? `শ্রেণি অনুযায়ী টিকিট মূল্য (${passengersCount} জন যাত্রী)`
                        : `Class Fares for ${passengersCount} Passenger(s)`}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <span className="text-slate-500 block text-[10px]">
                          {language === 'bn' ? 'শোভন চেয়ার (S_CHAIR)' : 'Shovon Chair'}
                        </span>
                        <span className="text-base font-black text-slate-900 dark:text-slate-100">
                          ৳ {train.fares.shovonChair * passengersCount}
                        </span>
                        <span className="text-[10px] text-slate-400 block">
                          (৳{train.fares.shovonChair} / {language === 'bn' ? 'সিট' : 'seat'})
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900">
                        <span className="text-teal-700 dark:text-teal-300 block text-[10px] font-bold">
                          {language === 'bn' ? 'স্নিগ্ধা এসি চেয়ার (SNIGDHA)' : 'Snigdha AC Chair'}
                        </span>
                        <span className="text-base font-black text-teal-800 dark:text-teal-200">
                          ৳ {train.fares.snigdhaAc * passengersCount}
                        </span>
                        <span className="text-[10px] text-teal-600 dark:text-teal-400 block">
                          (৳{train.fares.snigdhaAc} / {language === 'bn' ? 'সিট' : 'seat'})
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
                        <span className="text-emerald-700 dark:text-emerald-300 block text-[10px] font-bold">
                          {language === 'bn' ? 'এসি সিট (AC_S)' : 'AC Seat Cabin'}
                        </span>
                        <span className="text-base font-black text-emerald-800 dark:text-emerald-200">
                          ৳ {train.fares.acSeat * passengersCount}
                        </span>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">
                          (৳{train.fares.acSeat} / {language === 'bn' ? 'সিট' : 'seat'})
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900">
                        <span className="text-indigo-700 dark:text-indigo-300 block text-[10px] font-bold">
                          {language === 'bn' ? 'এসি বার্থ স্লিপার (AC_B)' : 'AC Berth Sleeper'}
                        </span>
                        <span className="text-base font-black text-indigo-800 dark:text-indigo-200">
                          ৳ {train.fares.acBerth * passengersCount}
                        </span>
                        <span className="text-[10px] text-indigo-600 dark:text-indigo-400 block">
                          (৳{train.fares.acBerth} / {language === 'bn' ? 'সিট' : 'seat'})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stoppages List */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      {language === 'bn' ? 'যাত্রাবিরতি ও প্রধান স্টেশনসমূহ' : 'Route Stoppages & Halts'}
                    </span>
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      {(language === 'bn' ? train.stoppagesBn : train.stoppagesEn).map((stop, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px]"
                        >
                          • {stop}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 3. MODULE: EMERGENCY BLOOD, ICU & OXYGEN DIRECTORY                 */}
      {/* =================================================================== */}
      {activeModule === 'blood-icu' && (
        <div className="space-y-6">
          {/* Sub-Tabs: Blood vs ICU vs Oxygen */}
          <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
            {[
              { id: 'blood', labelBn: '🩸 রক্তদাতা ও ব্লাড ব্যাংক', labelEn: '🩸 Blood Banks' },
              { id: 'icu', labelBn: '🏥 সরকারি আইসিইউ ও সিসিইউ শয্যা', labelEn: '🏥 Government ICU Beds' },
              { id: 'oxygen', labelBn: '🫁 মেডিকেল অক্সিজেন সিলিন্ডার', labelEn: '🫁 Medical Oxygen' },
            ].map((sub) => (
              <button
                key={sub.id}
                onClick={() => setBloodSubTab(sub.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                  bloodSubTab === sub.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {language === 'bn' ? sub.labelBn : sub.labelEn}
              </button>
            ))}
          </div>

          {/* Blood Banks View */}
          {bloodSubTab === 'blood' && (
            <div className="space-y-4">
              {/* Group & District Filter */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'bn' ? 'প্রয়োজনীয় রক্তের গ্রুপ' : 'Select Blood Group'}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {['all', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((grp) => (
                        <button
                          key={grp}
                          onClick={() => setSelectedBloodGroup(grp)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition ${
                            selectedBloodGroup === grp
                              ? 'bg-rose-600 text-white shadow-rose-500/20 shadow-md'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          {grp === 'all' ? (language === 'bn' ? 'সকল গ্রুপ' : 'All') : grp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="w-full sm:w-64">
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'bn' ? 'জেলা ভিত্তিক ফিল্টার' : 'Filter by District'}
                    </label>
                    <select
                      value={selectedHealthDistrict}
                      onChange={(e) => setSelectedHealthDistrict(e.target.value)}
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="all">{language === 'bn' ? 'সকল জেলা' : 'All Districts'}</option>
                      <option value="ঢাকা">{language === 'bn' ? 'ঢাকা' : 'Dhaka'}</option>
                      <option value="চট্টগ্রাম">{language === 'bn' ? 'চট্টগ্রাম' : 'Chattogram'}</option>
                      <option value="রাজশাহী">{language === 'bn' ? 'রাজশাহী' : 'Rajshahi'}</option>
                      <option value="খুলনা">{language === 'bn' ? 'খুলনা' : 'Khulna'}</option>
                      <option value="সিলেট">{language === 'bn' ? 'সিলেট' : 'Sylhet'}</option>
                      <option value="বরিশাল">{language === 'bn' ? 'বরিশাল' : 'Barishal'}</option>
                      <option value="রংপুর">{language === 'bn' ? 'রংপুর' : 'Rangpur'}</option>
                      <option value="ময়মনসিংহ">{language === 'bn' ? 'ময়মনসিংহ' : 'Mymensingh'}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredBloodOrgs.map((org) => (
                  <div
                    key={org.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-rose-400 transition flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                            {language === 'bn' ? `জেলা: ${org.districtBn}` : `District: ${org.districtEn}`}
                          </span>
                          <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-snug">
                            {language === 'bn' ? org.nameBn : org.nameEn}
                          </h4>
                        </div>
                        {org.isVerified && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                            {language === 'bn' ? 'ভেরিফায়েড' : 'Verified'}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{language === 'bn' ? org.addressBn : org.addressEn}</span>
                      </p>

                      <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{language === 'bn' ? org.operatingHoursBn : org.operatingHoursEn}</span>
                      </div>

                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed italic bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                        {language === 'bn' ? org.notesBn : org.notesEn}
                      </p>
                    </div>

                    {/* Calling CTA Buttons */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                      <a
                        href={`tel:${org.hotline}`}
                        className="flex-1 py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{org.hotline}</span>
                      </a>
                      <button
                        onClick={() => handleCopy(org.hotline, org.id)}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                        title="Copy Hotline"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ICU Desks View */}
          {bloodSubTab === 'icu' && (
            <div className="space-y-4">
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {language === 'bn'
                    ? 'সরকারি মেডিকেল কলেজ ও বিশেষায়িত হাসপাতালের আইসিইউ (ICU), সিসিইউ (CCU) ও এনআইসিইউ (NICU) কন্ট্রোল রুম নম্বর। ভর্তির পূর্বে অবশ্যই সরাসরি ফোন করে শয্যা খালি থাকার বিষয়ে নিশ্চিত হোন।'
                    : 'Emergency contact numbers for public medical college ICU, CCU & NICU control rooms. Call beforehand to confirm vacant bed availability.'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredIcuDesks.map((icu) => (
                  <div
                    key={icu.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                          {language === 'bn' ? `${icu.divisionBn} বিভাগ` : `${icu.divisionEn} Division`}
                        </span>
                        <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                          {language === 'bn' ? icu.hospitalNameBn : icu.hospitalNameEn}
                        </h4>
                      </div>
                      {icu.hasCentralOxygen && (
                        <span className="px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[10px] font-bold shrink-0">
                          {language === 'bn' ? 'সেন্ট্রাল অক্সিজেন প্ল্যান্ট' : 'Central O₂ Plant'}
                        </span>
                      )}
                    </div>

                    {/* Bed Capacity Chips */}
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
                        <span className="text-[10px] text-slate-500 block">আইসিইউ (ICU)</span>
                        <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                          {icu.icuBedCapacity}
                        </span>
                      </div>
                      <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
                        <span className="text-[10px] text-slate-500 block">সিসিইউ (CCU)</span>
                        <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                          {icu.ccuBedCapacity}
                        </span>
                      </div>
                      <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-center">
                        <span className="text-[10px] text-slate-500 block">এনআইসিইউ (NICU)</span>
                        <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                          {icu.nicuBedCapacity}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-600 dark:text-slate-400 italic">
                      {language === 'bn' ? icu.notesBn : icu.notesEn}
                    </p>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                      <a
                        href={`tel:${icu.icuHotline}`}
                        className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? `আইসিইউ: ${icu.icuHotline}` : `ICU: ${icu.icuHotline}`}</span>
                      </a>
                      <a
                        href={`tel:${icu.directorateHotline}`}
                        className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'অফিস' : 'Desk'}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Medical Oxygen View */}
          {bloodSubTab === 'oxygen' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MEDICAL_OXYGEN_PROVIDERS.map((oxy) => (
                <div
                  key={oxy.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wide">
                        {language === 'bn' ? `জেলা: ${oxy.districtBn}` : `District: ${oxy.districtEn}`}
                      </span>
                      <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                        {language === 'bn' ? oxy.companyNameBn : oxy.companyNameEn}
                      </h4>
                    </div>
                    {oxy.isHomeDelivery && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                        {language === 'bn' ? 'হোম ডেলিভারি' : 'Home Delivery'}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
                    <div>
                      <span className="text-[10px] text-slate-500 block">
                        {language === 'bn' ? 'জামানত (ফেরতযোগ্য)' : 'Deposit (Refundable)'}
                      </span>
                      <span className="font-extrabold text-slate-800 dark:text-slate-200">
                        {language === 'bn' ? oxy.depositAmountBn : oxy.depositAmountEn}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">
                        {language === 'bn' ? 'রিফিল চার্জ' : 'Refill Cost'}
                      </span>
                      <span className="font-extrabold text-teal-600 dark:text-teal-400">
                        {language === 'bn' ? oxy.refillCostBn : oxy.refillCostEn}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                    <a
                      href={`tel:${oxy.hotline}`}
                      className="flex-1 py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{oxy.hotline}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* 4. MODULE: UNIVERSAL PENSION SCHEME (U-PENSION) CALCULATOR         */}
      {/* =================================================================== */}
      {activeModule === 'pension' && (
        <div className="space-y-6">
          {/* Scheme Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {UNIVERSAL_PENSION_SCHEMES.map((scheme) => (
              <button
                key={scheme.id}
                onClick={() => {
                  setSelectedSchemeId(scheme.id);
                  setPensionMonthlyDeposit(scheme.monthlyTiers[0]);
                }}
                className={`p-3 rounded-2xl text-left border transition ${
                  selectedSchemeId === scheme.id
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md ring-2 ring-emerald-400'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="font-extrabold text-sm block">
                  {language === 'bn' ? scheme.nameBn : scheme.nameEn}
                </span>
                <span
                  className={`text-[10px] mt-1 block truncate ${
                    selectedSchemeId === scheme.id ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  {language === 'bn' ? scheme.targetGroupBn : scheme.targetGroupEn}
                </span>
              </button>
            ))}
          </div>

          {/* Calculator Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Input Controls */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? `${selectedSchemeObj.nameBn} - পেনশন পরিমাপক`
                    : `${selectedSchemeObj.nameEn} Calculator`}
                </span>
              </h3>

              {/* Age Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-700 dark:text-slate-300">
                    {language === 'bn' ? 'স্কিমে যোগদানের বর্তমান বয়স:' : 'Current Joining Age:'}
                  </label>
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
                    {pensionJoiningAge} {language === 'bn' ? 'বছর' : 'Years'}
                  </span>
                </div>
                <input
                  type="range"
                  min="18"
                  max="50"
                  step="1"
                  value={pensionJoiningAge}
                  onChange={(e) => setPensionJoiningAge(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>১৮ বছর</span>
                  <span>৩৪ বছর</span>
                  <span>৫০ বছর</span>
                </div>
              </div>

              {/* Monthly Deposit Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'মাসিক কিস্তির পরিমাণ (টাকা):' : 'Monthly Contribution Amount (BDT):'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {selectedSchemeObj.monthlyTiers.map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setPensionMonthlyDeposit(tier)}
                      className={`py-2 px-3 rounded-xl text-xs font-black transition ${
                        pensionMonthlyDeposit === tier
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      ৳ {tier.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Features List for Scheme */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                  {language === 'bn' ? 'স্কিমের মূল সুবিধাসমূহ:' : 'Key Scheme Highlights:'}
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {(language === 'bn' ? selectedSchemeObj.featuresBn : selectedSchemeObj.featuresEn).map(
                    (feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            {/* Results Presentation Card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-3xl p-6 border border-teal-800/40 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>
                    {language === 'bn'
                      ? 'বাংলাদেশ জাতীয় পেনশন কর্তৃপক্ষ গেজেট অনুমোদিত'
                      : 'National Pension Authority Approved'}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                    {language === 'bn'
                      ? '৬০ বছর বয়সের পর নিশ্চিত আজীবন পেনশন'
                      : 'Guaranteed Lifetime Monthly Pension (After Age 60)'}
                  </span>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-400 mt-1">
                    ৳ {pensionEstimate.expectedMonthlyPension.toLocaleString('en-IN')}
                    <span className="text-xs sm:text-sm font-semibold text-slate-300 ml-2">
                      / {language === 'bn' ? 'প্রতি মাসে' : 'Month'}
                    </span>
                  </div>
                </div>

                {/* Metrics Breakdown Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                    <span className="text-slate-300 block text-[11px]">
                      {language === 'bn' ? 'কিস্তি প্রদানের সময়কাল' : 'Total Contribution Period'}
                    </span>
                    <span className="text-lg font-bold text-white mt-0.5 block">
                      {pensionEstimate.yearsOfContribution} {language === 'bn' ? 'বছর' : 'Years'}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      ({pensionEstimate.yearsOfContribution * 12} {language === 'bn' ? 'টি কিস্তি' : 'installments'})
                    </span>
                  </div>

                  <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                    <span className="text-slate-300 block text-[11px]">
                      {language === 'bn' ? 'আপনার মোট জমাকৃত টাকা' : 'Total Self Deposited'}
                    </span>
                    <span className="text-lg font-bold text-white mt-0.5 block">
                      ৳ {pensionEstimate.totalSelfDeposit.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-emerald-300">
                      {language === 'bn' ? 'সম্পূর্ণ আয়করমুক্ত' : '100% Tax Free'}
                    </span>
                  </div>

                  {selectedSchemeId === 'samata' && (
                    <div className="col-span-2 p-3 bg-emerald-500/20 rounded-2xl border border-emerald-400/30">
                      <span className="text-emerald-200 block text-[11px] font-bold">
                        {language === 'bn'
                          ? 'সরকারি ৫০% সরাসরি ভর্তুকি অনুদান'
                          : 'Government 50% Matching Subsidy'}
                      </span>
                      <span className="text-lg font-black text-emerald-300 mt-0.5 block">
                        ৳ {pensionEstimate.totalGovtSubsidy.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Registration Portal Action Link */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-slate-300 text-[11px]">
                  {language === 'bn'
                    ? 'আবেদন ওয়েবসাইট: upension.gov.bd'
                    : 'Official Registration: upension.gov.bd'}
                </span>
                <a
                  href="https://www.upension.gov.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl flex items-center justify-center gap-1.5 shadow-md transition"
                >
                  <span>{language === 'bn' ? 'ইউ-পেনশন পোর্টালে যান' : 'Open UPension Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 5. MODULE: LAND MUTATION & LD TAX CALCULATOR                        */}
      {/* =================================================================== */}
      {activeModule === 'mutation' && (
        <div className="space-y-6">
          {/* Statutory Fee Guarantee Box */}
          <div className="bg-gradient-to-r from-teal-900 to-emerald-950 text-white rounded-3xl p-6 shadow-xl border border-teal-700/60 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-emerald-300" />
                  <span>
                    {language === 'bn'
                      ? 'ভূমি মন্ত্রণালয় গেজেট: সর্বোচ্চ আইনি ফি নিশ্চয়তা'
                      : 'Ministry of Land Official Statutory Cap'}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black">
                  {language === 'bn'
                    ? 'ই-নামজারি (Mutation) সরকারি সর্বমোট খরচ মাত্র ১,১৭০ টাকা'
                    : 'Official e-Namjari Statutory Fee is strictly 1,170 BDT'}
                </h3>
              </div>
              <div className="bg-white/10 px-5 py-3 rounded-2xl border border-white/20 text-center shrink-0">
                <span className="text-[11px] text-emerald-200 block">
                  {language === 'bn' ? 'মোট সরকারি ফি' : 'Total Statutory Fee'}
                </span>
                <span className="text-3xl font-black text-emerald-300">১,১৭০ ৳</span>
              </div>
            </div>

            {/* 4 Fee Steps Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs">
              {STATUTORY_LAND_MUTATION_FEES.breakdown.map((fee, fIdx) => (
                <div
                  key={fee.code}
                  className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1"
                >
                  <span className="text-emerald-300 font-bold block text-[11px]">
                    ধাপ {fIdx + 1}: {language === 'bn' ? fee.titleBn : fee.titleEn}
                  </span>
                  <span className="text-xl font-extrabold text-white block">৳ {fee.amount}</span>
                  <span className="text-[10px] text-slate-300 block">
                    {language === 'bn' ? fee.paymentStageBn : fee.paymentStageEn}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-amber-200 bg-amber-950/40 p-3 rounded-xl border border-amber-500/30 leading-relaxed">
              {language === 'bn'
                ? STATUTORY_LAND_MUTATION_FEES.warningNoticeBn
                : STATUTORY_LAND_MUTATION_FEES.warningNoticeEn}
            </p>
          </div>

          {/* Land Development Tax (LD Tax) Calculator */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div>
              <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
                <Coins className="w-5 h-5 text-emerald-600" />
                <span>
                  {language === 'bn'
                    ? 'ভূমি উন্নয়ন কর (খাজনা / LD Tax) পরিমাপক'
                    : 'Land Development Tax (LD Tax) Estimator'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'আপনার জমির পরিমাণ ও শ্রেণি নির্বাচন করে বার্ষিক সরকারি খাজনার সঠিক হিসাব বের করুন।'
                  : 'Calculate statutory annual land holding tax based on your plot area and classification.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                {/* Land Classification Buttons */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'bn' ? 'জমির শ্রেণি / ব্যবহার:' : 'Land Category / Purpose:'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {LAND_DEVELOPMENT_TAX_SLABS.map((slab) => (
                      <button
                        key={slab.type}
                        onClick={() => setSelectedLandType(slab.type)}
                        className={`p-3 rounded-2xl text-left border transition ${
                          selectedLandType === slab.type
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold'
                            : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="block font-extrabold">
                          {language === 'bn' ? slab.categoryTitleBn : slab.categoryTitleEn}
                        </span>
                        <span className="block text-[10px] text-slate-500 mt-1">
                          {language === 'bn' ? slab.exemptionRuleBn : slab.exemptionRuleEn}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Land Area Decimal Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label className="font-bold text-slate-700 dark:text-slate-300">
                      {language === 'bn' ? 'জমির পরিমাণ (শতাংশ / ডেসিমাল):' : 'Land Area in Decimals:'}
                    </label>
                    <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
                      {landAreaDecimals} {language === 'bn' ? 'শতাংশ' : 'Decimals'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    step="1"
                    value={landAreaDecimals}
                    onChange={(e) => setLandAreaDecimals(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">
                      {language === 'bn' ? 'বা ম্যানুয়ালি টাইপ করুন:' : 'Or enter manually:'}
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={landAreaDecimals}
                      onChange={(e) => setLandAreaDecimals(Math.max(1, Number(e.target.value)))}
                      className="w-24 px-3 py-1 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Result Preview Box */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                    {language === 'bn' ? 'বার্ষিক আনুমানিক খাজনা' : 'Estimated Annual LD Tax'}
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                    ৳ {calculatedLandTax.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    {selectedLandType === 'agricultural' && landAreaDecimals <= 825
                      ? language === 'bn'
                        ? '২৫ বিঘা পর্যন্ত হোল্ডিং হওয়ায় সম্পূর্ণ করমুক্ত (শুধু দাখিলা নবায়ন ফি ১০ টাকা)'
                        : 'Exempt up to 25 bighas (10 BDT nominal Dakhila renewal applies)'
                      : language === 'bn'
                      ? 'অনলাইনে ldtax.gov.bd পোর্টাল বা ইউএলএও অফিসে প্রদেয়'
                      : 'Payable online at ldtax.gov.bd'}
                  </span>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">
                      {language === 'bn' ? 'খতিয়ান অনুসন্ধান পোর্টাল:' : 'Khatian Search:'}
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">eporcha.gov.bd</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">
                      {language === 'bn' ? 'ই-নামজারি ট্র্যাকিং:' : 'Mutation Tracker:'}
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">mutation.land.gov.bd</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 6. MODULE: ELECTRICITY SLAB & TARIFF CALCULATOR                     */}
      {/* =================================================================== */}
      {activeModule === 'electricity' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Calculator Form */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                <span>
                  {language === 'bn'
                    ? 'আবাসিক বিদ্যুৎ বিল ও স্ল্যাব হিসাবক (BERC ট্যারিফ)'
                    : 'Residential Electricity Bill & Slab Calculator'}
                </span>
              </h3>

              {/* Distributor Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'বিদ্যুৎ বিতরণ কোম্পানি / সংস্থা:' : 'Distribution Company / Zone:'}
                </label>
                <select
                  value={selectedDistributorId}
                  onChange={(e) => setSelectedDistributorId(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
                >
                  {ELECTRICITY_DISTRIBUTORS.map((dist) => (
                    <option key={dist.id} value={dist.id}>
                      {language === 'bn' ? dist.nameBn : dist.nameEn}
                    </option>
                  ))}
                </select>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  {language === 'bn' ? selectedDistributor.coverageAreaBn : selectedDistributor.coverageAreaEn}
                </span>
              </div>

              {/* Meter Type Toggle */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'মিটারের ধরন:' : 'Meter Type:'}
                </span>
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => setIsPrepaidMeter(false)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                      !isPrepaidMeter
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {language === 'bn' ? 'পোস্টপেইড (বিলিং মিটার)' : 'Postpaid Meter'}
                  </button>
                  <button
                    onClick={() => setIsPrepaidMeter(true)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                      isPrepaidMeter
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {language === 'bn' ? 'স্মার্ট প্রিপেইড মিটার' : 'Prepaid Meter'}
                  </button>
                </div>
              </div>

              {/* Units Input & Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-700 dark:text-slate-300">
                    {language === 'bn' ? 'মাসিক ব্যবহৃত বিদ্যুৎ ইউনিট (kWh):' : 'Monthly Consumed Units (kWh):'}
                  </label>
                  <span className="text-lg font-black text-amber-600 dark:text-amber-400">
                    {unitsConsumed} {language === 'bn' ? 'ইউনিট' : 'Units'}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="800"
                  step="5"
                  value={unitsConsumed}
                  onChange={(e) => setUnitsConsumed(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    {language === 'bn' ? 'সরাসরি ইউনিট লিখুন:' : 'Or enter exact units:'}
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={unitsConsumed}
                    onChange={(e) => setUnitsConsumed(Math.max(0, Number(e.target.value)))}
                    className="w-28 px-3 py-1 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-black"
                  />
                </div>
              </div>

              {/* Sanctioned Load Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'অনুমোদিত লোড (Sanctioned Load - KW):' : 'Sanctioned Load (KW):'}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 5].map((kw) => (
                    <button
                      key={kw}
                      onClick={() => setSanctionedLoad(kw)}
                      className={`px-3 py-1 text-xs font-bold rounded-xl transition ${
                        sanctionedLoad === kw
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {kw} KW
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {language === 'bn'
                    ? 'সাধারণ ফ্ল্যাটে ২ থেকে ৩ কিলোওয়াট বরাদ্দ থাকে (ডিমান্ড চার্জ প্রতি কিলোওয়াটে ৩৫ টাকা)'
                    : 'Typical residential flats have 2-3 KW load (35 BDT/KW demand charge)'}
                </span>
              </div>
            </div>

            {/* Bill Summary & Slab Breakdown */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-amber-950 text-white rounded-3xl p-6 border border-amber-900/40 shadow-xl flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
                  {language === 'bn' ? 'মোট প্রদেয় আনুমানিক বিল' : 'Estimated Total Electricity Bill'}
                </span>

                <div className="text-4xl font-black text-amber-400">
                  ৳ {electricityBill.totalPayable.toLocaleString('en-IN')}
                </div>

                {/* Slabs Breakdown List */}
                <div className="space-y-1.5 pt-2 border-t border-white/10 text-xs">
                  <span className="text-[11px] font-bold text-slate-300 block mb-1">
                    {language === 'bn' ? 'স্ল্যাব অনুযায়ী জ্বালানি খরচ:' : 'Slab Energy Charge Breakdown:'}
                  </span>
                  {electricityBill.slabBreakdown.map((sb, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between py-1 border-b border-white/5 text-[11px]"
                    >
                      <span className="text-slate-300">
                        {language === 'bn' ? sb.slabNameBn : sb.slabNameEn} ({sb.unitsInSlab} × ৳{sb.ratePerUnit})
                      </span>
                      <span className="font-extrabold text-white">৳ {sb.slabCost.toFixed(1)}</span>
                    </div>
                  ))}
                </div>

                {/* Demand, Meter & VAT */}
                <div className="space-y-1 pt-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between text-[11px]">
                    <span>{language === 'bn' ? 'জ্বালানি চার্জ মোট:' : 'Energy Charge Total:'}</span>
                    <span className="font-bold text-white">৳ {electricityBill.energyChargeTotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span>
                      {language === 'bn' ? `ডিমান্ড চার্জ (${sanctionedLoad} KW):` : `Demand Charge (${sanctionedLoad} KW):`}
                    </span>
                    <span className="font-bold text-white">৳ {electricityBill.demandCharge}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span>{language === 'bn' ? 'মিটার ভাড়া:' : 'Meter Rent:'}</span>
                    <span className="font-bold text-white">
                      {isPrepaidMeter ? (language === 'bn' ? '০ টাকা (প্রিপেইড)' : '0 BDT (Prepaid)') : `৳ ${electricityBill.meterRent}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-amber-300">
                    <span>{language === 'bn' ? 'সরকারি ভ্যাট (৫%):' : 'Govt VAT (5%):'}</span>
                    <span className="font-bold">৳ {electricityBill.vatAmount}</span>
                  </div>
                </div>
              </div>

              {/* Energy Saving Notice */}
              <div className="p-3 rounded-xl bg-white/10 border border-white/10 text-[11px] text-amber-200">
                💡{' '}
                {language === 'bn'
                  ? 'টিপস: ইউনিট ২০০-এর নিচে রাখতে পারলে প্রতি ইউনিটে খরচ প্রায় ৭.২০ টাকা। ৩০০ ইউনিট পার হলেই খরচ লাফিয়ে ৮.০২ থেকে ১২.৬৭ টাকা হয়ে যায়।'
                  : 'Keeping usage below 200 units saves steeply; usage above 300 triggers high 8.02 - 12.67 BDT tariffs.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
