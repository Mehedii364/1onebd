import React, { useState } from 'react';
import {
  BarChart3,
  ExternalLink,
  Info,
  TrendingUp,
  Users,
  Wheat,
  GraduationCap,
  HeartPulse,
  BookOpen,
  FileText,
  Download,
  Building,
  MapPin,
  ShieldCheck,
  Globe,
  Layers,
  Database,
  ChevronRight,
} from 'lucide-react';
import { GaibandhaCensusHub } from './GaibandhaCensusHub';
import { UnionPopulationDensityChart } from './UnionPopulationDensityChart';
import { CitizenFeedbackTrendsVisualizer } from './CitizenFeedbackTrendsVisualizer';
import { BBS_STATISTICS, DIVISIONS } from '../data/bangladeshData';
import { Language, StatisticMetric } from '../types';

interface PublicDataModuleProps {
  language: Language;
  onNavigateToTab?: (tab: string) => void;
}

export const PublicDataModule: React.FC<PublicDataModuleProps> = ({ language, onNavigateToTab }) => {
  const [activeTab, setActiveTab] = useState<
    'indicators' | 'publications' | 'divisions' | 'density' | 'gaibandha' | 'feedback-trends'
  >('indicators');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelBn: 'সকল সূচক', labelEn: 'All Indicators' },
    { id: 'demographic', labelBn: 'জনমিতি ও শুমারি', labelEn: 'Demographics' },
    { id: 'economic', labelBn: 'অর্থনীতি ও রেমিট্যান্স', labelEn: 'Economy' },
    { id: 'education', labelBn: 'শিক্ষা ও সাক্ষরতা', labelEn: 'Education' },
    { id: 'agriculture', labelBn: 'কৃষি ও খাদ্যশস্য', labelEn: 'Agriculture' },
    { id: 'health', labelBn: 'জনস্বাস্থ্য ও হাসপাতাল', labelEn: 'Public Health' },
  ];

  const filteredMetrics = BBS_STATISTICS.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  // Official BBS Population & Housing Census 2022 Publications
  // Source: https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220
  const censusPublications = [
    {
      id: 'bbs-nat-report-vol1',
      titleBn: 'জনশুমারি ও গৃহগণনা ২০২২: ন্যাশনাল রিপোর্ট (ভলিউম ১)',
      titleEn: 'Population and Housing Census 2022: National Report (Volume 1)',
      typeBn: 'চূড়ান্ত জাতীয় রিপোর্ট',
      typeEn: 'Final National Report',
      docSize: 'PDF (Official Release)',
      publisherBn: 'বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS)',
      publisherEn: 'Bangladesh Bureau of Statistics',
      pdfUrl:
        'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/ad6c94d02722448f92690a27c4313ec9.pdf',
      summaryBn:
        'সারাদেশের চূড়ান্ত মোট জনসংখ্যা (১৬ কোটি ৯৮ লাখ ২৮ হাজার ৯১১ জন), নারী-পুরুষের অনুপাত, পরিবার/খানা সংখ্যা, ধর্মভিত্তিক জনমিতি এবং সাক্ষরতার হারের আনুষ্ঠানিক পরিসংখ্যান।',
      summaryEn:
        'Final official census metrics covering national population (169,828,911), household counts, gender ratios, religious distributions, and verified literacy rates.',
      date: 'ডিসেম্বর ২০২৪ / ২০২৬ সংস্করণ',
      isPrimary: true,
    },
    {
      id: 'bbs-union-stats',
      titleBn: 'জনশুমারি ও গৃহগণনা ২০২২: ইউনিয়ন পরিসংখ্যান প্রতিবেদন',
      titleEn: 'Population and Housing Census 2022: Union Statistics Report',
      typeBn: 'তৃণমূল ইউনিয়ন উপাত্ত',
      typeEn: 'Grassroots Union Census',
      docSize: 'PDF (Complete Book)',
      publisherBn: 'বিবিএস সেন্সাস উইং',
      publisherEn: 'BBS Census Wing',
      pdfUrl:
        'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/f376ca7e7ee5405f8311de650415b9d8.pdf',
      summaryBn:
        'বাংলাদেশের প্রতিটি ইউনিয়ন পরিষদের ওয়ার্ডভিত্তিক জনসংখ্যা, খানা সংখ্যা, স্বাক্ষরতা ও জনতাত্ত্বিক নির্দেশক। তৃণমূল পর্যায়ের উন্নয়ন পরিকল্পনায় অপরিহার্য।',
      summaryEn:
        'Comprehensive union-level statistical tabulation covering all 4,500+ Union Parishads, ward-level demographics, households, and literacy metrics.',
      date: 'ডিসেম্বর ২০২৪',
      isPrimary: true,
    },
    {
      id: 'bbs-urban-area-report',
      titleBn: 'জনশুমারি ও গৃহগণনা ২০২২: শহরাঞ্চল প্রতিবেদন (Urban Area Report)',
      titleEn: 'Population and Housing Census 2022: Urban Area Report',
      typeBn: 'সিটি ও পৌর প্রতিবেদন',
      typeEn: 'Urban Centers Report',
      docSize: 'PDF (Urban Statistics)',
      publisherBn: 'বিবিএস সেন্সাস উইং',
      publisherEn: 'BBS Census Wing',
      pdfUrl:
        'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/fe6eeb0c1f364676877a4a7ef77989cc.pdf',
      summaryBn:
        'সকল সিটি কর্পোরেশন ও ৩৩০টি পৌরসভার নগর জনসংখ্যা, ঘনবসতি এলাকা, বস্তি খানা এবং নগর অবকাঠামো সংক্রান্ত বিশেষায়িত প্রতিবেদন।',
      summaryEn:
        'In-depth urban analysis detailing all City Corporations, Pourashavas, urban population densities, informal settlements, and metropolitan amenities.',
      date: 'ডিসেম্বর ২০২৪',
      isPrimary: false,
    },
    {
      id: 'bbs-admin-report',
      titleBn: 'জনশুমারি ও গৃহগণনা ২০২২: প্রশাসনিক প্রতিবেদন (Administrative Report)',
      titleEn: 'Population and Housing Census 2022: Administrative Report',
      typeBn: 'প্রশাসনিক পরিক্রমা',
      typeEn: 'Administrative Report',
      docSize: 'Official Report',
      publisherBn: 'বিবিএস সেন্সাস উইং',
      publisherEn: 'BBS Census Wing',
      pdfUrl: 'https://bbs.gov.bd/pages/files/6a7806608d331346e9c8aaf6',
      summaryBn:
        'বাংলাদেশের প্রথম ডিজিটাল জনশুমারির ফিল্ড অপারেশন, ট্যাব ব্যবস্থাপনা, জিআইএস ম্যাপিং ফ্রেমওয়ার্ক ও মাঠপর্যায়ের জনবল ব্যবস্থাপনার সরকারি প্রতিবেদন।',
      summaryEn:
        'Administrative implementation report documenting digital tablet operations, CAPI data collection, GIS boundaries, and nationwide field execution.',
      date: '২০২৪-২০২৬',
      isPrimary: false,
    },
    {
      id: 'bbs-pec-report',
      titleBn: 'শুমারি পরবর্তী যাচাই জরিপ (Post Enumeration Check - PEC Report)',
      titleEn: 'Report on Post Enumeration Check (PEC) of Census 2022',
      typeBn: 'স্বতন্ত্র মূল্যায়ন রিপোর্ট',
      typeEn: 'Independent Validation',
      docSize: 'PDF (BIDS Evaluation)',
      publisherBn: 'বাংলাদেশ উন্নয়ন গবেষণা প্রতিষ্ঠান (BIDS) ও BBS',
      publisherEn: 'BIDS & BBS',
      pdfUrl:
        'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/e7fe490a5b0e45638e4d3695f6cbd3ed.pdf',
      summaryBn:
        'স্বতন্ত্র গবেষণা সংস্থা BIDS কর্তৃক পরিচালিত আন্ডারকাউন্ট ও ওভারকাউন্ট সমীক্ষা (২.৭৫% সমন্বয়) যার ভিত্তিতে চূড়ান্ত জনসংখ্যার গ্যাজেট তৈরি হয়েছে।',
      summaryEn:
        'Independent statistical post-enumeration validation survey by BIDS reconciling net undercount (2.75%) to determine official final population statistics.',
      date: '২০২৪',
      isPrimary: false,
    },
    {
      id: 'bbs-metadata-doc',
      titleBn: 'জনশুমারি ও গৃহগণনা ২০২২: মেটাডাটা ও প্রযুক্তিগত ডকুমেন্টেশন',
      titleEn: 'Population and Housing Census 2022: Metadata Documentation',
      typeBn: 'মেটাডাটা ও ফ্রেমওয়ার্ক',
      typeEn: 'Methodology & Metadata',
      docSize: 'PDF (UN Standards)',
      publisherBn: 'পরিসংখ্যান ও তথ্য ব্যবস্থাপনা বিভাগ (SID)',
      publisherEn: 'Statistics and Informatics Division',
      pdfUrl:
        'https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/d7eb3666cd3647709353b86b9367d31a.pdf',
      summaryBn:
        'জাতিসংঘের মানদণ্ড অনুযায়ী শুমারি প্রশ্নমালা, জিওকোডিং ক্লাসিফিকেশন, ডেটা এনক্রিপশন ও পরিসংখ্যানগত ফ্রেমওয়ার্ক নির্দেশিকা।',
      summaryEn:
        'Technical documentation outlining United Nations census standards, geocoding nomenclatures, data dictionary, and privacy protocols.',
      date: '২০২৪',
      isPrimary: false,
    },
    {
      id: 'bbs-district-community',
      titleBn: '৬৪ জেলার কমিউনিটি রিপোর্ট সংগ্রহ (District Community Reports)',
      titleEn: 'District Community Reports (All 64 Districts)',
      typeBn: 'জেলা ভিত্তিক ভলিউম',
      typeEn: 'District Volumes',
      docSize: 'Portal Repository',
      publisherBn: 'বিবিএস বিভাগীয় সেন্সাস সেল',
      publisherEn: 'BBS Divisional Census Cells',
      pdfUrl: 'https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220',
      summaryBn:
        'ঢাকা, চট্টগ্রাম, রাজশাহী, খুলনা, বরিশাল, সিলেট, রংপুর ও ময়মনসিংহ বিভাগের সকল ৬৪ জেলার পৃথক কমিউনিটি ও উপজেলাভিত্তিক প্রতিবেদন।',
      summaryEn:
        'Official district-level community publications covering all 64 districts with upazila, mauza, and village level breakdowns across Bangladesh.',
      date: '২০২৪-২০২৬',
      isPrimary: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Module Title Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'জাতীয় ডেটাসেট ও অফিশিয়াল তথ্যভাণ্ডার' : 'Official Statistics & Datasets'}</span>
              <span>·</span>
              <span>বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
              {language === 'bn'
                ? 'বাংলাদেশ জাতীয় পরিসংখ্যান ও জনশুমারি ২০২২ রিপোর্ট হাব'
                : 'National Statistics & BBS Census 2022 Publication Hub'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'বিবিএস এর অফিশিয়াল জনশুমারি ও গৃহগণনা ২০২২ পোর্টাল থেকে সরাসরি প্রাপ্ত জাতীয় প্রতিবেদন, ইউনিয়ন পরিসংখ্যান, শহরাঞ্চল উপাত্ত এবং ম্যাক্রো-ইকোনমিক সূচক।'
                : 'Directly grounded in the official Bangladesh Bureau of Statistics (BBS) Census 2022 publications, national reports, union statistics, and macro indicators.'}
            </p>
          </div>

          {/* Direct Link to Official BBS Census Page */}
          <div className="flex items-center gap-2">
            <a
              href="https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-bold hover:bg-emerald-100 transition shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'bn' ? 'বিবিএস অফিশিয়াল জনশুমারি পোর্টাল' : 'BBS Official Census Portal'}</span>
              <ExternalLink className="w-3 h-3 text-emerald-500" />
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-4 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('indicators')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'indicators'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{language === 'bn' ? 'জাতীয় জনমিতি ও অর্থনৈতিক সূচক' : 'Key National Indicators'}</span>
          </button>

          <button
            onClick={() => setActiveTab('publications')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'publications'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'bn' ? 'জনশুমারি ২০২২ অফিশিয়াল রিপোর্ট ও ইউনিয়ন উপাত্ত' : 'BBS Census 2022 Reports'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-200 text-emerald-900 font-extrabold">
              {censusPublications.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('divisions')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'divisions'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{language === 'bn' ? 'বিভাগভিত্তিক তুলনামূলক সারণী' : 'Divisional Breakdown'}</span>
          </button>

          <button
            onClick={() => setActiveTab('density')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'density'
                ? 'bg-[#006A4E] text-white shadow-sm ring-2 ring-emerald-400'
                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{language === 'bn' ? '📊 ইউনিয়ন ঘনত্ব বিশ্লেষণ (D3 Chart)' : '📊 Union Density (D3 Chart)'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-600 text-white font-extrabold">
              D3.js
            </span>
          </button>

          <button
            onClick={() => setActiveTab('gaibandha')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'gaibandha'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Database className="w-4 h-4 text-emerald-400" />
            <span>{language === 'bn' ? 'গাইবান্ধা জেলা ডেটাহাব (BBS PDF)' : 'Gaibandha Census Hub (PDF)'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-200 text-emerald-900 font-extrabold">
              83
            </span>
          </button>

          <button
            onClick={() => setActiveTab('feedback-trends')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'feedback-trends'
                ? 'bg-[#006A4E] text-white shadow-sm ring-2 ring-emerald-400'
                : 'bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 border border-teal-300 dark:border-teal-800 hover:bg-teal-100'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>{language === 'bn' ? '📊 নাগরিক ফিডব্যাক ট্রেন্ডস (Recharts)' : '📊 Citizen Feedback Trends (Recharts)'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-teal-600 text-white font-extrabold">
              Recharts
            </span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: NATIONAL INDICATORS */}
      {/* ========================================================================= */}
      {activeTab === 'indicators' && (
        <div className="space-y-6">
          {/* Filter Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 font-semibold rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                }`}
              >
                {language === 'bn' ? cat.labelBn : cat.labelEn}
              </button>
            ))}
          </div>

          {/* D3 Union Population Density Callout */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-950 text-white border border-emerald-700/60 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold mb-1 border border-emerald-400/30">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'নতুন D3 ভিজ্যুয়ালাইজেশন' : 'New D3 Visualization'}</span>
              </div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">
                {language === 'bn'
                  ? 'বাংলাদেশের ৪,৫৭১টি ইউনিয়নের জনসংখ্যার ঘনত্ব ও বিস্তৃতি চার্ট (D3.js)'
                  : 'Union-Level Population Density & Distribution Curves across 64 Districts'}
              </h3>
              <p className="text-xs text-emerald-200/80 mt-0.5">
                {language === 'bn'
                  ? 'বিভাগ ও জেলাভিত্তিক ফিল্টারিং, কার্নেল ডেনসিটি কার্ভ এবং গড় জনসংখ্যা র‍্যাংকিং দেখুন।'
                  : 'Filter by district, explore distribution histograms, and inspect grassroots demographics.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('density')}
              className="px-4 py-2 rounded-xl bg-white text-emerald-950 font-bold text-xs hover:bg-emerald-50 transition shadow shrink-0 flex items-center gap-1.5"
            >
              <span>{language === 'bn' ? 'D3 চার্ট দেখুন' : 'Explore D3 Chart'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Recharts Citizen Feedback Trends Callout */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 text-white border border-teal-700/50 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[11px] font-bold mb-1 border border-teal-400/30">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'নাগরিক সেবা ডেটা বিশ্লেষণ (Recharts)' : 'Citizen Feedback Analytics (Recharts)'}</span>
              </div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">
                {language === 'bn'
                  ? '১১টি খাতের নাগরিক মতামত, প্রস্তাবনা ও চাহিদা বিশ্লেষণ চার্ট (Recharts)'
                  : 'Anonymized Citizen Feedback Trends Across 11 Public Service Sectors'}
              </h3>
              <p className="text-xs text-teal-200/80 mt-0.5">
                {language === 'bn'
                  ? 'স্বাস্থ্য, ভূমি, পুলিশ ও কৃষিসহ বিভিন্ন খাতের লাইভ ডেটা, রেজোলিউশন রেট এবং রংপুর বিভাগের বিশেষ বিশ্লেষণ দেখুন।'
                  : 'Stacked category distributions, monthly resolution velocity, and divisional citizen participation trends.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('feedback-trends')}
              className="px-4 py-2 rounded-xl bg-teal-400 text-teal-950 font-bold text-xs hover:bg-teal-300 transition shadow shrink-0 flex items-center gap-1.5"
            >
              <span>{language === 'bn' ? 'Recharts চার্ট দেখুন' : 'View Recharts'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* BBS Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMetrics.map((metric) => (
              <div
                key={metric.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{metric.referenceYear}</span>
                    <span className="font-semibold text-emerald-600">{metric.source}</span>
                  </div>

                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-2">
                    {language === 'bn' ? metric.indicatorBn : metric.indicatorEn}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-black text-[#006A4E] dark:text-emerald-400 tracking-tight">
                      {metric.value}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {language === 'bn' ? metric.unitBn : metric.unitEn}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === 'bn' ? metric.detailsBn : metric.detailsEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">
                    {language === 'bn' ? 'অফিশিয়াল ডেটাসেট' : 'Verified Dataset'}
                  </span>
                  <a
                    href={metric.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <span>{language === 'bn' ? 'বিবিএস পোর্টাল' : 'Source'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: OFFICIAL CENSUS 2022 PUBLICATIONS & REPORTS */}
      {/* ========================================================================= */}
      {activeTab === 'publications' && (
        <div className="space-y-6">
          {/* Informational Citation Banner */}
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 leading-relaxed">
              <strong>{language === 'bn' ? 'তথ্যসূত্র ও অফিশিয়াল রিপোজিটরি:' : 'Official Reference:'}</strong>{' '}
              {language === 'bn'
                ? 'এখানে প্রদর্শিত সকল জনশুমারি প্রকাশনা ও প্রতিবেদন সরাসরি বাংলাদেশ পরিসংখ্যান ব্যুরোর (BBS) অফিশিয়াল ওয়েবপেজ https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220 এবং বাংলাদেশ জাতীয় ক্লাউড স্টোরেজ থেকে সংগৃহীত। প্রতিটি প্রতিবেদনের মূল PDF সরকারি সার্ভারে হোস্ট করা।'
                : 'All census publications listed below are sourced from the official Bangladesh Bureau of Statistics (BBS) portal https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220 and verified against national gazettes.'}
            </div>
          </div>

          {/* Publications Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {censusPublications.map((pub) => (
              <div
                key={pub.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-emerald-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {language === 'bn' ? pub.typeBn : pub.typeEn}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">{pub.date}</span>
                  </div>

                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-2.5 leading-snug">
                    {language === 'bn' ? pub.titleBn : pub.titleEn}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {language === 'bn' ? pub.summaryBn : pub.summaryEn}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Building className="w-3 h-3 text-slate-400" />
                      <span>{language === 'bn' ? pub.publisherBn : pub.publisherEn}</span>
                    </span>
                    <span className="font-mono text-emerald-600 font-semibold">{pub.docSize}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <a
                    href="https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-slate-500 hover:text-emerald-700 flex items-center gap-1"
                  >
                    <span>{language === 'bn' ? 'BBS পেজ ভিউ' : 'BBS Page'}</span>
                    <Globe className="w-3 h-3" />
                  </a>

                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-bold shadow-sm transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'অফিশিয়াল রিপোর্ট দেখুন / ডাউনলোড' : 'Download / View'}</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: DIVISIONAL POPULATION COMPARISON TABLE */}
      {/* ========================================================================= */}
      {activeTab === 'divisions' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? 'বিভাগভিত্তিক জনসংখ্যা ও আয়তন তুলনা (জনশুমারি ২০২২ চূড়ান্ত প্রতিবেদন)'
                  : 'Divisional Population & Area Comparison (Census 2022 Final Report)'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'বাংলাদেশ পরিসংখ্যান ব্যুরোর চূড়ান্ত গ্যাজেট অনুসারে ৮টি প্রশাসনিক বিভাগের তুলনামূলক সারণী।'
                  : 'Comparative breakdown across all 8 administrative divisions per BBS official release.'}
              </p>
            </div>

            <a
              href="https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-700 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>{language === 'bn' ? 'মূল বিবিএস সারণী' : 'Original BBS Table'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'বিভাগ' : 'Division'}</th>
                  <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'সদর দপ্তর' : 'Headquarters'}</th>
                  <th className="py-2.5 px-3 font-semibold text-right">{language === 'bn' ? 'জনসংখ্যা (২০২২)' : 'Population (2022)'}</th>
                  <th className="py-2.5 px-3 font-semibold text-right">{language === 'bn' ? 'আয়তন (বর্গকিমি)' : 'Area (sq km)'}</th>
                  <th className="py-2.5 px-3 font-semibold text-center">{language === 'bn' ? 'জেলা' : 'Districts'}</th>
                  <th className="py-2.5 px-3 font-semibold text-center">{language === 'bn' ? 'উপজেলা' : 'Upazilas'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {DIVISIONS.map((div) => (
                  <tr key={div.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                      {language === 'bn' ? div.nameBn : div.nameEn}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">
                      {language === 'bn' ? div.headquartersBn : div.headquartersEn}
                    </td>
                    <td className="py-2.5 px-3 text-right font-medium text-slate-900 dark:text-slate-200">
                      {div.population2022.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-300">
                      {div.areaSqKm.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-3 text-center text-slate-600 dark:text-slate-300">
                      {div.districtsCount}
                    </td>
                    <td className="py-2.5 px-3 text-center text-slate-600 dark:text-slate-300">
                      {div.upazilasCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: D3 UNION POPULATION DENSITY DISTRIBUTION CHART */}
      {/* ========================================================================= */}
      {activeTab === 'density' && (
        <UnionPopulationDensityChart language={language} />
      )}

      {/* ========================================================================= */}
      {/* TAB 5: GAIBANDHA DISTRICT CENSUS 2022 DATA HUB (PDF EXTRACTION) */}
      {/* ========================================================================= */}
      {activeTab === 'gaibandha' && (
        <GaibandhaCensusHub language={language} />
      )}

      {/* ========================================================================= */}
      {/* TAB 6: CITIZEN FEEDBACK TRENDS VISUALIZATION (RECHARTS) */}
      {/* ========================================================================= */}
      {activeTab === 'feedback-trends' && (
        <CitizenFeedbackTrendsVisualizer
          language={language}
          onNavigateToFeedback={() => onNavigateToTab?.('feedback')}
        />
      )}
    </div>
  );
};
