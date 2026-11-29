import React, { useState } from 'react';
import {
  BellRing,
  Calendar,
  ExternalLink,
  FileText,
  Filter,
  Search,
  Building,
} from 'lucide-react';
import { PUBLIC_NOTICES } from '../data/bangladeshData';
import { Language, PublicNotice } from '../types';

interface PublicNoticesProps {
  language: Language;
  selectedLocationLabel?: string;
  localAlertsCount?: number;
  onOpenNotificationCenter?: () => void;
}

export const PublicNotices: React.FC<PublicNoticesProps> = ({
  language,
  selectedLocationLabel,
  localAlertsCount = 0,
  onOpenNotificationCenter,
}) => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', labelBn: 'সকল নোটিশ', labelEn: 'All Notices' },
    { id: 'holiday', labelBn: 'ছুটি ও গেজেট', labelEn: 'Gazette & Holidays' },
    { id: 'recruitment', labelBn: 'সরকারি নিয়োগ', labelEn: 'Recruitment' },
    { id: 'circular', labelBn: 'গণবিজ্ঞপ্তি', labelEn: 'Public Circulars' },
    { id: 'tender', labelBn: 'ই-টেন্ডার (e-GP)', labelEn: 'e-Tenders' },
  ];

  const filteredNotices = PUBLIC_NOTICES.filter((item) => {
    const matchesCat = selectedCat === 'all' || item.category === selectedCat;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.titleBn.toLowerCase().includes(q) ||
      item.titleEn.toLowerCase().includes(q) ||
      item.publisherBn.toLowerCase().includes(q) ||
      item.referenceNo.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Location-Aware Notification Alert Prompt */}
      {onOpenNotificationCenter && (
        <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/70 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <BellRing className="w-5 h-5 text-[#006A4E] dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? `আপনার এলাকার (${selectedLocationLabel || 'বাংলাদেশ'}) প্রাসঙ্গিক বিজ্ঞপ্তি`
                  : `Government Alerts for ${selectedLocationLabel || 'Your Location'}`}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {language === 'bn'
                  ? `বর্তমানে আপনার জেলা ও বিভাগের জন্য ${localAlertsCount}টি প্রাসঙ্গিক প্রজ্ঞাপন ও আঞ্চলিক আপডেট সক্রিয় রয়েছে।`
                  : `${localAlertsCount} regional & district-level government alerts are currently active for your area.`}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenNotificationCenter}
            className="px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {language === 'bn' ? 'বিজ্ঞপ্তি কেন্দ্র খুলুন' : 'Open Notification Center'}
          </button>
        </div>
      )}

      {/* Title Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'সরকারি প্রজ্ঞাপন ও নিয়োগ' : 'Official Notices & Gazettes'}</span>
              <span>·</span>
              <span>{PUBLIC_NOTICES.length} {language === 'bn' ? 'টি সক্রিয় নোটিশ' : 'Active Notices'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'সরকারি পরিপত্র, বিজ্ঞপ্তি ও নিয়োগ বিজ্ঞপ্তি' : 'Public Circulars, Recruitment & Tenders'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              {language === 'bn'
                ? 'জনপ্রশাসন মন্ত্রণালয়, কর্ম কমিশন, ভূমি মন্ত্রণালয় এবং সিপিটিইউ-এর অফিশিয়াল স্মারক নম্বর ও মূল প্রজ্ঞাপন।'
                : 'Verified public circulars, civil service recruitment notices, and e-GP tender references.'}
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'bn' ? 'বিজ্ঞপ্তি বা স্মারক নম্বর খুঁজুন...' : 'Search circular or reference...'}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Filter categories */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 dark:border-slate-800 pt-4">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                selectedCat === cat.id
                  ? 'bg-[#006A4E] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'bn' ? cat.labelBn : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Notices List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                  <Building className="w-3 h-3" />
                  {language === 'bn' ? notice.publisherBn : notice.publisherEn}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {notice.publishDate}
                </span>
              </div>

              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-3">
                {language === 'bn' ? notice.titleBn : notice.titleEn}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {language === 'bn' ? notice.summaryBn : notice.summaryEn}
              </p>

              <div className="mt-3 p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-400">
                <div>
                  <strong>{language === 'bn' ? 'স্মারক / রেফারেন্স নং:' : 'Reference No:'}</strong>{' '}
                  <span className="font-mono text-slate-800 dark:text-slate-200">{notice.referenceNo}</span>
                </div>
                {notice.deadline && (
                  <div className="mt-1 text-red-600 dark:text-red-400 font-semibold">
                    {language === 'bn' ? 'আবেদনের শেষ তারিখ:' : 'Application Deadline:'} {notice.deadline}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">
                {language === 'bn' ? 'যাচাইকৃত সরকারি নোটিশ' : 'Verified Circular'}
              </span>

              <a
                href={notice.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#006A4E] hover:bg-[#00523C] text-white transition"
              >
                <span>{language === 'bn' ? 'অফিশিয়াল সার্কুলার দেখুন' : 'View Circular'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
