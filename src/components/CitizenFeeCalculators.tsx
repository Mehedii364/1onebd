import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Coins,
  FileText,
  CreditCard,
  Building,
  HelpCircle,
  Printer,
  Copy,
  Check,
  ChevronRight,
  Sparkles,
  Info,
  Car,
  FileCheck,
  ExternalLink,
} from 'lucide-react';
import { Language } from '../types';

interface CitizenFeeCalculatorsProps {
  language: Language;
}

export const CitizenFeeCalculators: React.FC<CitizenFeeCalculatorsProps> = ({ language }) => {
  const [activeCalculator, setActiveCalculator] = useState<'land' | 'passport' | 'brta' | 'trade'>('land');

  // LAND REGISTRATION CALCULATOR STATE
  const [deedValue, setDeedValue] = useState<number>(1000000); // 10 Lakh BDT
  const [deedType, setDeedType] = useState<'sale' | 'heba' | 'gift' | 'partition'>('sale');
  const [areaType, setAreaType] = useState<'city_dhaka' | 'city_other' | 'municipality_dist' | 'municipality_upz' | 'union'>('city_dhaka');
  const [landCopied, setLandCopied] = useState(false);

  // E-PASSPORT CALCULATOR STATE
  const [passportPages, setPassportPages] = useState<'48' | '64'>('48');
  const [passportYears, setPassportYears] = useState<'5' | '10'>('10');
  const [deliveryType, setDeliveryType] = useState<'regular' | 'express' | 'super'>('regular');
  const [passportCopied, setPassportCopied] = useState(false);

  // BRTA CALCULATOR STATE
  const [licenseType, setLicenseType] = useState<'learner' | 'non_prof' | 'prof' | 'bike_reg'>('non_prof');
  const [learnerCategory, setLearnerCategory] = useState<'single' | 'dual'>('single');
  const [bikeCc, setBikeCc] = useState<'under100' | 'above100'>('above100');

  // TRADE LICENSE CALCULATOR STATE
  const [bizTier, setBizTier] = useState<'retail' | 'medium' | 'corporate' | 'it'>('retail');
  const [bizArea, setBizArea] = useState<'city' | 'pauro' | 'union'>('city');
  const [signboardSqFt, setSignboardSqFt] = useState<number>(20);

  // Land Calculations Logic
  const landCalc = useMemo(() => {
    const value = Math.max(0, deedValue || 0);

    // Heba (blood relatives): Flat minimal nominal fees
    if (deedType === 'heba') {
      return {
        deedValue: value,
        regFee: 200,
        stampDuty: 100,
        localTax: 0,
        aitTax: 0,
        affidavit: 300,
        eFee: 100,
        nFee: 240,
        total: 940,
        breakdownText:
          language === 'bn'
            ? 'রক্তের সম্পর্কের মুসলিম হেবা দলিলে নামমাত্র সরকারি ফি প্রযোজ্য (স্ট্যাম্প ১০০ টাকা, রেজিস্ট্রেশন ২০০ টাকা, হলফনামা ৩০০ টাকা)।'
            : 'Blood relative Heba deed incurs nominal flat statutory fees (Stamp 100, Reg 200, Affidavit 300).',
      };
    }

    // Partition
    if (deedType === 'partition') {
      const reg = 500;
      const stamp = 1000;
      return {
        deedValue: value,
        regFee: reg,
        stampDuty: stamp,
        localTax: 0,
        aitTax: 0,
        affidavit: 300,
        eFee: 100,
        nFee: 240,
        total: reg + stamp + 300 + 100 + 240,
        breakdownText:
          language === 'bn'
            ? 'বণ্টননামা বা আপস বণ্টন দলিলের ক্ষেত্রে নির্দিষ্ট স্ট্যাম্প ও কোর্ট ফি ধার্য হয়।'
            : 'Partition deed incurs specific statutory flat fees.',
      };
    }

    // Standard Sale (সাফ-কবলা) or Gift (দানপত্র)
    // 1. Registration Fee: 1% of deed value
    const regFee = Math.round(value * 0.01);

    // 2. Stamp Duty: 1.5% of deed value
    const stampDuty = Math.round(value * 0.015);

    // 3. Local Government Tax
    let localTaxRate = 0.01;
    if (areaType === 'city_dhaka') localTaxRate = 0.03; // 3%
    else if (areaType === 'city_other') localTaxRate = 0.02; // 2%
    else if (areaType === 'municipality_dist' || areaType === 'municipality_upz') localTaxRate = 0.02; // 2%
    else localTaxRate = 0.01; // 1% Union Parishad
    const localTax = Math.round(value * localTaxRate);

    // 4. Advance Income Tax (AIT under Section 53H)
    let aitRate = 0.01;
    if (areaType === 'city_dhaka') aitRate = 0.04; // 4% average (varies by mouza 4-5%)
    else if (areaType === 'city_other') aitRate = 0.03; // 3%
    else if (areaType === 'municipality_dist') aitRate = 0.02; // 2%
    else if (areaType === 'municipality_upz') aitRate = 0.02; // 2%
    else aitRate = 0.01; // 1%
    const aitTax = Math.round(value * aitRate);

    const affidavit = 300;
    const eFee = 100;
    const nFee = 240;

    const total = regFee + stampDuty + localTax + aitTax + affidavit + eFee + nFee;

    return {
      deedValue: value,
      regFee,
      stampDuty,
      localTax,
      localTaxRate: localTaxRate * 100,
      aitTax,
      aitRate: aitRate * 100,
      affidavit,
      eFee,
      nFee,
      total,
      breakdownText:
        language === 'bn'
          ? 'রেজিস্ট্রেশন ফি ১%, স্ট্যাম্প শুল্ক ১.৫%, এলাকাভিত্তিক স্থানীয় সরকার কর ও উৎসে আয়কর (AIT) সমন্বিত।'
          : 'Standard sale deed: 1% registration, 1.5% stamp duty, local council tax & advance income tax (AIT).',
    };
  }, [deedValue, deedType, areaType, language]);

  // E-Passport Calculations
  const passportCalc = useMemo(() => {
    // Exact official Bangladesh E-Passport fees (VAT inclusive)
    let totalWithVat = 4025;
    let baseFee = 3500;
    let vat = 525;
    let days = '২১ কার্যদিবস';

    if (passportPages === '48' && passportYears === '5') {
      if (deliveryType === 'regular') {
        totalWithVat = 4025;
        baseFee = 3500;
        days = language === 'bn' ? '২১ কার্যদিবস' : '21 working days';
      } else if (deliveryType === 'express') {
        totalWithVat = 6325;
        baseFee = 5500;
        days = language === 'bn' ? '১০ কার্যদিবস' : '10 working days';
      } else {
        totalWithVat = 8625;
        baseFee = 7500;
        days = language === 'bn' ? '২ কার্যদিবস' : '2 working days';
      }
    } else if (passportPages === '48' && passportYears === '10') {
      if (deliveryType === 'regular') {
        totalWithVat = 5750;
        baseFee = 5000;
        days = language === 'bn' ? '২১ কার্যদিবস' : '21 working days';
      } else if (deliveryType === 'express') {
        totalWithVat = 8050;
        baseFee = 7000;
        days = language === 'bn' ? '১০ কার্যদিবস' : '10 working days';
      } else {
        totalWithVat = 12075;
        baseFee = 10500;
        days = language === 'bn' ? '২ কার্যদিবস' : '2 working days';
      }
    } else if (passportPages === '64' && passportYears === '5') {
      if (deliveryType === 'regular') {
        totalWithVat = 6325;
        baseFee = 5500;
        days = language === 'bn' ? '২১ কার্যদিবস' : '21 working days';
      } else if (deliveryType === 'express') {
        totalWithVat = 8625;
        baseFee = 7500;
        days = language === 'bn' ? '১০ কার্যদিবস' : '10 working days';
      } else {
        totalWithVat = 12075;
        baseFee = 10500;
        days = language === 'bn' ? '২ কার্যদিবস' : '2 working days';
      }
    } else {
      // 64 pages, 10 years
      if (deliveryType === 'regular') {
        totalWithVat = 8050;
        baseFee = 7000;
        days = language === 'bn' ? '২১ কার্যদিবস' : '21 working days';
      } else if (deliveryType === 'express') {
        totalWithVat = 10350;
        baseFee = 9000;
        days = language === 'bn' ? '১০ কার্যদিবস' : '10 working days';
      } else {
        totalWithVat = 13800;
        baseFee = 12000;
        days = language === 'bn' ? '২ কার্যদিবস' : '2 working days';
      }
    }
    vat = totalWithVat - baseFee;

    return { totalWithVat, baseFee, vat, days };
  }, [passportPages, passportYears, deliveryType, language]);

  // BRTA Calculations
  const brtaCalc = useMemo(() => {
    if (licenseType === 'learner') {
      const fee = learnerCategory === 'single' ? 345 : 518;
      return {
        title: language === 'bn' ? 'লার্নার / শিক্ষানবিস ড্রাইভিং লাইসেন্স' : 'Learner Driving License',
        fee,
        breakdown:
          learnerCategory === 'single'
            ? (language === 'bn' ? '১টি ক্যাটাগরি (শুধুমাত্র বাইক অথবা হালকা মোটরযান) — সরকারি ফি ৩৪৫ টাকা।' : 'Single Category — Fee 345 BDT.')
            : (language === 'bn' ? '২টি ক্যাটাগরি (মোটরসাইকেল এবং হালকা মোটরযান উভয়ই) — সরকারি ফি ৫১৮ টাকা।' : 'Dual Category — Fee 518 BDT.'),
        validity: language === 'bn' ? '৩ মাস' : '3 Months',
      };
    } else if (licenseType === 'prof') {
      return {
        title: language === 'bn' ? 'স্মার্টকার্ড ড্রাইভিং লাইসেন্স (পেশাদার)' : 'Smart Card License (Professional)',
        fee: 2827,
        breakdown:
          language === 'bn'
            ? 'পরীক্ষা ফি ও বায়োমেট্রিক স্মার্টকার্ড অন্তর্ভুক্ত (৫ বছর মেয়াদ)।'
            : 'Includes exam fee & digital smart card (5-year validity).',
        validity: language === 'bn' ? '৫ বছর' : '5 Years',
      };
    } else if (licenseType === 'non_prof') {
      return {
        title: language === 'bn' ? 'স্মার্টকার্ড ড্রাইভিং লাইসেন্স (অপেশাদার)' : 'Smart Card License (Non-Professional)',
        fee: 4577,
        breakdown:
          language === 'bn'
            ? 'পরীক্ষা ফি, চিপযুক্ত স্মার্টকার্ড ও লাইসেন্স ফি সমন্বিত (১০ বছর মেয়াদ)।'
            : 'Includes driving test, chip smart card, and licensing fee (10-year validity).',
        validity: language === 'bn' ? '১০ বছর' : '10 Years',
      };
    } else {
      const fee = bikeCc === 'under100' ? 9313 : 13913;
      return {
        title: language === 'bn' ? 'মোটরসাইকেল রেজিস্ট্রেশন (১০ বছর মেয়াদ)' : 'Motorcycle Registration (10 Years)',
        fee,
        breakdown:
          bikeCc === 'under100'
            ? (language === 'bn' ? '১০০ সিসি বা তার কম: ১০ বছরের রেজিস্ট্রেশন, ডিজিটাল নম্বর প্লেট ও ট্যাক্স টোকেন।' : '100cc or below: 10-year reg, number plate & tax token.')
            : (language === 'bn' ? '১০০ সিসির উপরে: ১০ বছরের রেজিস্ট্রেশন, রেট্রো-রিফ্লেক্টিভ প্লেট ও ট্যাক্স টোকেন।' : 'Above 100cc: 10-year reg, number plate & tax token.'),
        validity: language === 'bn' ? '১০ বছর' : '10 Years',
      };
    }
  }, [licenseType, learnerCategory, bikeCc, language]);

  // Trade License Calculations
  const tradeCalc = useMemo(() => {
    let base = 500;
    if (bizArea === 'city') {
      if (bizTier === 'retail') base = 3000;
      else if (bizTier === 'medium') base = 5000;
      else if (bizTier === 'corporate') base = 10000;
      else base = 4000;
    } else if (bizArea === 'pauro') {
      if (bizTier === 'retail') base = 1500;
      else if (bizTier === 'medium') base = 2500;
      else if (bizTier === 'corporate') base = 5000;
      else base = 2000;
    } else {
      // union
      if (bizTier === 'retail') base = 500;
      else if (bizTier === 'medium') base = 1000;
      else if (bizTier === 'corporate') base = 2000;
      else base = 800;
    }

    const vat = Math.round(base * 0.15);
    const signboardTax = Math.round((signboardSqFt || 0) * (bizArea === 'city' ? 100 : 60));
    const total = base + vat + signboardTax;

    return { base, vat, signboardTax, total };
  }, [bizTier, bizArea, signboardSqFt]);

  const formatBdt = (val: number) => {
    if (language === 'bn') {
      return val.toLocaleString('bn-BD') + ' ৳';
    }
    return 'BDT ' + val.toLocaleString('en-US');
  };

  const handleCopyLandSummary = () => {
    const text = `ওয়ানবিডি জমি রেজিস্ট্রেশন ফি হিসাব:
দলিলের মূল্য: ${formatBdt(landCalc.deedValue)}
রেজিস্ট্রেশন ফি (১%): ${formatBdt(landCalc.regFee)}
স্ট্যাম্প শুল্ক (১.৫%): ${formatBdt(landCalc.stampDuty)}
স্থানীয় সরকার কর: ${formatBdt(landCalc.localTax)}
উৎসে আয়কর (AIT): ${formatBdt(landCalc.aitTax)}
হলফনামা ও ই-ফি: ${formatBdt(landCalc.affidavit + landCalc.eFee + landCalc.nFee)}
--------------------------------
মোট সরকারি খরচ: ${formatBdt(landCalc.total)}`;
    navigator.clipboard.writeText(text);
    setLandCopied(true);
    setTimeout(() => setLandCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-emerald-100 mb-3 border border-white/20">
            <Calculator className="w-3.5 h-3.5 text-emerald-300" />
            <span>{language === 'bn' ? 'সরকারি ফি ও শুল্ক ক্যালকুলেটর হাব' : 'Statutory Fee & Stamp Duty Calculators'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'নাগরিক ফি, স্ট্যাম্প শুল্ক ও রেজিস্ট্রেশন খরচ ক্যালকুলেটর'
              : 'Citizen Fee, Stamp Duty & Registration Calculators'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-2xl">
            {language === 'bn'
              ? 'জমি ক্রয়-বিক্রয় ও হেবা রেজিস্ট্রেশনের নির্ভুল সরকারি খরচ, ই-পাসপোর্ট ফি, বিআরটিএ স্মার্টকার্ড লাইসেন্স এবং ট্রেড লাইসেন্স ফি হিসাব করুন এক ক্লিকে।'
              : 'Statutory calculation models for deed registration, stamp duty, 15% VAT e-passport tiers, BRTA driving smart card costs, and municipal trade license fees.'}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'land', labelBn: '📜 জমি রেজিস্ট্রেশন ও স্ট্যাম্প শুল্ক', labelEn: '📜 Land Registration & Stamp Duty' },
          { id: 'passport', labelBn: '🛂 ই-পাসপোর্ট সরকারি ফি', labelEn: '🛂 E-Passport Official Fee' },
          { id: 'brta', labelBn: '🚗 বিআরটিএ ড্রাইভিং লাইসেন্স ও মোটর ফি', labelEn: '🚗 BRTA License & Vehicle Fee' },
          { id: 'trade', labelBn: '🏢 ট্রেড লাইসেন্স ও সাইনবোর্ড ফি', labelEn: '🏢 Trade License & Signboard Fee' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCalculator(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeCalculator === tab.id
                ? 'bg-emerald-700 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {language === 'bn' ? tab.labelBn : tab.labelEn}
          </button>
        ))}
      </div>

      {/* 1. LAND REGISTRATION CALCULATOR */}
      {activeCalculator === 'land' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Coins className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'জমির তথ্য ও দলিলের ধরন নির্ধারণ' : 'Deed Parameters'}</span>
              </h3>

              {/* Deed Value */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'দলিলের মূল্য / বাজার মূল্য / মৌজা রেট (টাকা) *' : 'Deed Valuation / Mouza Rate (BDT) *'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="10000"
                    step="10000"
                    value={deedValue}
                    onChange={(e) => setDeedValue(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono font-bold text-emerald-700 dark:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    {language === 'bn' ? 'টাকা' : 'BDT'}
                  </span>
                </div>
                <div className="flex gap-1.5 mt-2 overflow-x-auto pb-1 text-[11px]">
                  {[500000, 1000000, 2500000, 5000000, 10000000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDeedValue(preset)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
                    >
                      {formatBdt(preset)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Deed Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'দলিলের প্রকৃতি / ধরন *' : 'Deed Classification *'}
                </label>
                <select
                  value={deedType}
                  onChange={(e) => setDeedType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="sale">
                    {language === 'bn' ? 'সাফ-কবলা (বিক্রয় দলিল) — স্ট্যান্ডার্ড সরকারি রেট' : 'Sale Deed (Saf-Kabla) — Standard'}
                  </option>
                  <option value="heba">
                    {language === 'bn' ? 'হেবা বিল এওয়াজ (মুসলিম রক্তের সম্পর্কে দান) — ১০০ টাকা স্ট্যাম্প ও ফিক্সড ফি' : 'Heba Deed (Blood Relatives) — Flat Nominal'}
                  </option>
                  <option value="gift">
                    {language === 'bn' ? 'দানপত্র দলিল (অন্যান্য আত্মীয় বা প্রতিষ্ঠান)' : 'Gift Deed'}
                  </option>
                  <option value="partition">
                    {language === 'bn' ? 'আপস বণ্টননামা (Partition Deed)' : 'Partition Deed'}
                  </option>
                </select>
              </div>

              {/* Area Type */}
              {deedType !== 'heba' && deedType !== 'partition' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'জমিটি কোন এলাকার অধীন? *' : 'Location Jurisdiction *'}
                  </label>
                  <select
                    value={areaType}
                    onChange={(e) => setAreaType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="city_dhaka">
                      {language === 'bn' ? 'ঢাকা ও চট্টগ্রাম সিটি কর্পোরেশন এলাকা (কর ৩%, AIT ৪%)' : 'Dhaka & Chattogram City Corp (Tax 3%, AIT 4%)'}
                    </option>
                    <option value="city_other">
                      {language === 'bn' ? 'অন্যান্য সিটি কর্পোরেশন এলাকা (কর ২%, AIT ৩%)' : 'Other City Corporations (Tax 2%, AIT 3%)'}
                    </option>
                    <option value="municipality_dist">
                      {language === 'bn' ? 'জেলা সদর পৌরসভা এলাকা (কর ২%, AIT ২%)' : 'District HQ Municipality (Tax 2%, AIT 2%)'}
                    </option>
                    <option value="municipality_upz">
                      {language === 'bn' ? 'উপজেলা পৌরসভা এলাকা (কর ২%, AIT ২%)' : 'Upazila Municipality (Tax 2%, AIT 2%)'}
                    </option>
                    <option value="union">
                      {language === 'bn' ? 'ইউনিয়ন পরিষদ (গ্রামীণ এলাকা) (কর ১%, AIT ১%)' : 'Union Parishad Rural (Tax 1%, AIT 1%)'}
                    </option>
                  </select>
                </div>
              )}
            </div>

            {/* Note & Guidelines */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1.5 text-amber-900 dark:text-amber-200">
              <div className="flex items-center gap-1.5 font-bold">
                <Info className="w-4 h-4 text-amber-600" />
                <span>{language === 'bn' ? 'গুরুত্বপূর্ণ সরকারি নিয়মাবলী:' : 'Important Guidelines:'}</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-[11px] text-amber-800 dark:text-amber-300">
                <li>
                  {language === 'bn'
                    ? 'দলিল রেজিস্ট্রেশনের সময় সরকারি মৌজা রেট বা প্রকৃত চুক্তি মূল্যের মধ্যে যেটি বেশি, তার উপর ভিত্তি করে শুল্ক গণনা করতে হয়।'
                    : 'Statutory fees are calculated on whichever is higher between the official mouza rate and deed transaction price.'}
                </li>
                <li>
                  {language === 'bn'
                    ? 'সকল সরকারি ফি সোনালী ব্যাংক বা বাংলাদেশ ব্যাংকে "এ-চালান" (A-Challan) এর মাধ্যমে জমা দিতে হয়।'
                    : 'All government fees must be deposited via automated Treasury Challan (A-Challan).'}
                </li>
                <li>
                  {language === 'bn'
                    ? 'দলিল লেখকের (মুহুরি) সরকারি ফি বাদে অতিরিক্ত কোনো অর্থ দাবি আইনত নিষিদ্ধ।'
                    : 'Any extra unauthorized facilitation fee demanded outside of treasury receipt is unlawful.'}
                </li>
              </ul>
            </div>
          </div>

          {/* Result Card (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-white to-emerald-50/50 dark:from-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-100 dark:border-emerald-900 pb-3">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                  {language === 'bn' ? 'খরচের সম্পূর্ণ রসিদ বিবরণ' : 'Cost Breakdown Receipt'}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">
                  {formatBdt(landCalc.deedValue)}
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? '১. রেজিস্ট্রেশন ফি (১%)' : '1. Registration Fee (1%)'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(landCalc.regFee)}
                  </span>
                </div>

                <div className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? '২. স্ট্যাম্প শুল্ক (১.৫%)' : '2. Stamp Duty (1.5%)'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(landCalc.stampDuty)}
                  </span>
                </div>

                {landCalc.localTax > 0 && (
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800">
                    <span className="text-slate-600 dark:text-slate-400">
                      {language === 'bn' ? `৩. স্থানীয় সরকার কর (${landCalc.localTaxRate}%)` : `3. Local Govt Tax (${landCalc.localTaxRate}%)`}
                    </span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                      {formatBdt(landCalc.localTax)}
                    </span>
                  </div>
                )}

                {landCalc.aitTax > 0 && (
                  <div className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800">
                    <span className="text-slate-600 dark:text-slate-400">
                      {language === 'bn' ? `৪. উৎসে আয়কর AIT (${landCalc.aitRate}%)` : `4. Advance Income Tax (${landCalc.aitRate}%)`}
                    </span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                      {formatBdt(landCalc.aitTax)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? '৫. হলফনামা স্ট্যাম্প' : '5. Affidavit Stamp'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(landCalc.affidavit)}
                  </span>
                </div>

                <div className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? '৬. ই-ফি ও নকল এন-ফি' : '6. E-Fee & N-Fee'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(landCalc.eFee + landCalc.nFee)}
                  </span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="p-4 rounded-2xl bg-emerald-600 text-white shadow-md space-y-1">
                <span className="text-xs uppercase font-semibold text-emerald-200 block">
                  {language === 'bn' ? 'সর্বমোট সরকারি প্রদেয় খরচ' : 'Grand Total Statutory Fee'}
                </span>
                <span className="text-2xl sm:text-3xl font-black font-mono tracking-tight block">
                  {formatBdt(landCalc.total)}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={handleCopyLandSummary}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs transition"
                >
                  {landCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>{language === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{language === 'bn' ? 'রসিদ কপি করুন' : 'Copy Breakdown'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs transition"
                  title="Print"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. E-PASSPORT CALCULATOR */}
      {activeCalculator === 'passport' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'ই-পাসপোর্ট অপশন নির্বাচন' : 'Passport Selection'}</span>
              </h3>

              {/* Pages */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'bn' ? 'পাতার সংখ্যা *' : 'Passport Pages *'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['48', '64'].map((pg) => (
                    <button
                      key={pg}
                      type="button"
                      onClick={() => setPassportPages(pg as any)}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${
                        passportPages === pg
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {pg} {language === 'bn' ? 'পাতা (Pages)' : 'Pages'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Validity */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'bn' ? 'মেয়াদ *' : 'Validity Duration *'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['5', '10'].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setPassportYears(yr as any)}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${
                        passportYears === yr
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {yr} {language === 'bn' ? 'বছর (Years)' : 'Years'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'bn' ? 'ডেলিভারির ধরন / গতি *' : 'Delivery Speed *'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'regular', nameBn: 'নিয়মিত (Regular)', subBn: '২১ কার্যদিবস' },
                    { id: 'express', nameBn: 'জরুরি (Express)', subBn: '১০ কার্যদিবস' },
                    { id: 'super', nameBn: 'অতি জরুরি (Super)', subBn: '২ কার্যদিবস' },
                  ].map((del) => (
                    <button
                      key={del.id}
                      type="button"
                      onClick={() => setDeliveryType(del.id as any)}
                      className={`p-3 rounded-xl border text-left text-xs font-bold transition ${
                        deliveryType === del.id
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div>{del.nameBn}</div>
                      <div className="text-[10px] text-slate-500 font-normal mt-0.5">{del.subBn}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Official Instructions */}
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 space-y-2">
              <h4 className="font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4 text-blue-600" />
                <span>{language === 'bn' ? 'পাসপোর্ট ফি জমার মাধ্যম ও তথ্য:' : 'Payment Gateways:'}</span>
              </h4>
              <p className="text-[11px] leading-relaxed">
                {language === 'bn'
                  ? 'ই-পাসপোর্ট অনলাইন পোর্টাল (epassport.gov.bd) অথবা বিকাশ, নগদ, রকেট, সোনালী ব্যাংক, ওয়ান ব্যাংক, প্রিমিয়ার ব্যাংক ও ট্রাস্ট ব্যাংকের মাধ্যমে এই অফিশিয়াল ফি সরাসরি জমা দেওয়া যায়।'
                  : 'Official fees payable via epassport.gov.bd, bKash, Nagad, Sonali Bank, One Bank, Premier Bank, and Trust Bank.'}
              </p>
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-white to-emerald-50/50 dark:from-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 shadow-md space-y-4">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
                {language === 'bn' ? 'ই-পাসপোর্ট ফি নির্ধারণ' : 'E-Passport Fee Breakdown'}
              </span>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? 'মূল সরকারি ফি (Base Fee)' : 'Base Statutory Fee'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(passportCalc.baseFee)}
                  </span>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? '১৫% সরকারি ভ্যাট (15% VAT)' : '15% Statutory VAT'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(passportCalc.vat)}
                  </span>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? 'আনুমানিক ডেলিভারি সময়' : 'Estimated Delivery'}
                  </span>
                  <span className="font-bold text-emerald-600">
                    {passportCalc.days}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-600 text-white shadow-md space-y-1">
                <span className="text-xs uppercase font-semibold text-emerald-200 block">
                  {language === 'bn' ? 'সর্বমোট প্রদেয় ফি (ভ্যাটসহ)' : 'Total Payable (VAT Inclusive)'}
                </span>
                <span className="text-3xl font-black font-mono tracking-tight block">
                  {formatBdt(passportCalc.totalWithVat)}
                </span>
              </div>

              <a
                href="https://www.epassport.gov.bd"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs transition"
              >
                <span>{language === 'bn' ? 'অফিশিয়াল ই-পাসপোর্ট পোর্টালে যান' : 'Go to epassport.gov.bd'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 3. BRTA CALCULATOR */}
      {activeCalculator === 'brta' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Car className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'লাইসেন্স ও মোটর ক্যাটাগরি' : 'BRTA Service Category'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { id: 'non_prof', labelBn: 'স্মার্টকার্ড অপেশাদার (১০ বছর)', labelEn: 'Non-Professional Smart Card' },
                  { id: 'prof', labelBn: 'স্মার্টকার্ড পেশাদার (৫ বছর)', labelEn: 'Professional Smart Card' },
                  { id: 'learner', labelBn: 'লার্নার / শিক্ষানবিস লাইসেন্স', labelEn: 'Learner License' },
                  { id: 'bike_reg', labelBn: 'মোটরসাইকেল রেজিস্ট্রেশন (১০ বছর)', labelEn: 'Motorcycle 10-Yr Reg' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setLicenseType(item.id as any)}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition ${
                      licenseType === item.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {language === 'bn' ? item.labelBn : item.labelEn}
                  </button>
                ))}
              </div>

              {licenseType === 'learner' && (
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'bn' ? 'ক্যাটাগরি সংখ্যা' : 'Category Count'}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setLearnerCategory('single')}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${
                        learnerCategory === 'single'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {language === 'bn' ? '১টি ক্যাটাগরি (৩৪৫ ৳)' : 'Single (345 BDT)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLearnerCategory('dual')}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${
                        learnerCategory === 'dual'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {language === 'bn' ? '২টি ক্যাটাগরি (৫১৮ ৳)' : 'Dual (518 BDT)'}
                    </button>
                  </div>
                </div>
              )}

              {licenseType === 'bike_reg' && (
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'bn' ? 'ইঞ্জিন ক্ষমতা (CC)' : 'Engine Capacity (CC)'}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setBikeCc('under100')}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${
                        bikeCc === 'under100'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {language === 'bn' ? '১০০ সিসি বা কম (৯,৩১৩ ৳)' : '100cc or below'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBikeCc('above100')}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${
                        bikeCc === 'above100'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {language === 'bn' ? '১০০ সিসির উপরে (১৩,৯১৩ ৳)' : 'Above 100cc'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-white to-emerald-50/50 dark:from-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 shadow-md space-y-4">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
                {language === 'bn' ? 'বিআরটিএ ফি সারাংশ' : 'BRTA Fee Summary'}
              </span>

              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                {brtaCalc.title}
              </h4>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {brtaCalc.breakdown}
              </p>

              <div className="p-4 rounded-2xl bg-emerald-600 text-white shadow-md space-y-1">
                <span className="text-xs uppercase font-semibold text-emerald-200 block">
                  {language === 'bn' ? 'মোট সরকারি প্রদেয়' : 'Total Official Fee'}
                </span>
                <span className="text-3xl font-black font-mono tracking-tight block">
                  {formatBdt(brtaCalc.fee)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. TRADE LICENSE CALCULATOR */}
      {activeCalculator === 'trade' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Building className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'ব্যবসার ধরন ও অঞ্চল' : 'Trade License Parameters'}</span>
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'প্রতিষ্ঠানের ধরন *' : 'Business Scale *'}
                </label>
                <select
                  value={bizTier}
                  onChange={(e) => setBizTier(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="retail">{language === 'bn' ? 'খুচরা দোকান / ক্ষুদ্র ব্যবসা' : 'Retail / Small Store'}</option>
                  <option value="medium">{language === 'bn' ? 'পাইকারি আড়ত / মাঝারি বাণিজ্যিক' : 'Wholesale / Commercial'}</option>
                  <option value="it">{language === 'bn' ? 'আইটি ফার্ম / সফটওয়্যার এজেন্সি' : 'IT Software / Digital Agency'}</option>
                  <option value="corporate">{language === 'bn' ? 'আমদানি-রপ্তানি / করপোরেট অফিস' : 'Import-Export / Corporate'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'এলাকার স্থানীয় সরকার সংস্থা *' : 'Local Governing Body *'}
                </label>
                <select
                  value={bizArea}
                  onChange={(e) => setBizArea(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="city">{language === 'bn' ? 'সিটি কর্পোরেশন (City Corporation)' : 'City Corporation'}</option>
                  <option value="pauro">{language === 'bn' ? 'পৌরসভা (Municipality)' : 'Municipality'}</option>
                  <option value="union">{language === 'bn' ? 'ইউনিয়ন পরিষদ (Union Parishad)' : 'Union Parishad'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'সাইনবোর্ডের আয়তন (বর্গফুট)' : 'Signboard Area (Sq. Ft.)'}
                </label>
                <input
                  type="number"
                  min="0"
                  max="500"
                  value={signboardSqFt}
                  onChange={(e) => setSignboardSqFt(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-white to-emerald-50/50 dark:from-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 shadow-md space-y-4">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
                {language === 'bn' ? 'ট্রেড লাইসেন্স ফি হিসাব' : 'Trade License Estimate'}
              </span>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? 'মূল লাইসেন্স ফি' : 'Base License Fee'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(tradeCalc.base)}
                  </span>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? '১৫% ভ্যাট' : '15% VAT'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(tradeCalc.vat)}
                  </span>
                </div>

                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? 'সাইনবোর্ড কর (Signboard Tax)' : 'Signboard Tax'}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {formatBdt(tradeCalc.signboardTax)}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-600 text-white shadow-md space-y-1">
                <span className="text-xs uppercase font-semibold text-emerald-200 block">
                  {language === 'bn' ? 'সর্বমোট আনুমানিক বার্ষিক ফি' : 'Total Estimated Annual Fee'}
                </span>
                <span className="text-3xl font-black font-mono tracking-tight block">
                  {formatBdt(tradeCalc.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
