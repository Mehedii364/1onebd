import React, { useState } from 'react';
import {
  ShieldCheck,
  FileText,
  GraduationCap,
  ExternalLink,
  Search,
  Calendar,
  Building,
  Download,
  MessageSquare,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { Language } from '../../types';

interface VerifiedNoticeAndResultViewProps {
  language: Language;
  feature: 'trustscore' | 'notices' | 'results';
}

export const VerifiedNoticeAndResultView: React.FC<VerifiedNoticeAndResultViewProps> = ({
  language,
  feature,
}) => {
  // Notices state
  const [noticeCat, setNoticeCat] = useState('all');
  const [noticeQuery, setNoticeQuery] = useState('');

  const notices = extendedPlatformService.getNoticeFeed(
    noticeCat === 'all' ? undefined : noticeCat,
    noticeQuery
  );

  // Results state
  const [resultCat, setResultCat] = useState('all');
  const [resultQuery, setResultQuery] = useState('');

  const results = extendedPlatformService.getResultPortals(
    resultCat === 'all' ? undefined : resultCat,
    resultQuery
  );

  // Trust score data
  const trustScores = extendedPlatformService.getTrustScores();

  if (feature === 'trustscore') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'স্বচ্ছ ট্রাস্ট স্কোর ও সত্যতা সূচক' : 'Platform Trust Scores & Verification Index'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'ওয়ানবিডি প্ল্যাটফর্মের প্রতিটি মডিউলের তথ্যের সত্যতা, সরকারি গেজেট উৎস এবং জিরো টেলিমেট্রি অডিট রিপোর্ট।'
                  : 'Audited veracity metrics, statutory gazette sourcing, and zero-telemetry privacy grades.'}
              </p>
            </div>
          </div>
        </div>

        {/* Global Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 text-xs">
            <span className="text-emerald-700 font-semibold block">গড় সত্যতা সূচক</span>
            <span className="text-2xl font-black text-emerald-900 dark:text-emerald-200">৯৮.৫%</span>
            <span className="text-[11px] text-emerald-600 block mt-1">গেজেট ও আইন মন্ত্রণালয় সমর্থিত</span>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-200 text-xs">
            <span className="text-blue-700 font-semibold block">গোপনীয়তা ও অডিট</span>
            <span className="text-2xl font-black text-blue-900 dark:text-blue-200">A+ গ্রেড</span>
            <span className="text-[11px] text-blue-600 block mt-1">০% বহিরাগত ট্র্যাকার বা কুকি</span>
          </div>

          <div className="bg-purple-50 dark:bg-purple-950/40 p-4 rounded-2xl border border-purple-200 text-xs">
            <span className="text-purple-700 font-semibold block">যাচাইকৃত অফিসিয়াল সূত্র</span>
            <span className="text-2xl font-black text-purple-900 dark:text-purple-200">৮৪+ পোর্টাল</span>
            <span className="text-[11px] text-purple-600 block mt-1">*.gov.bd ডোমেইন লিঙ্কড</span>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200 text-xs">
            <span className="text-amber-700 font-semibold block">সর্বশেষ ভেরিফিকেশন</span>
            <span className="text-2xl font-black text-amber-900 dark:text-amber-200">২৪ ঘণ্টা আগে</span>
            <span className="text-[11px] text-amber-600 block mt-1">নিয়মিত হালনাগাদকৃত</span>
          </div>
        </div>

        {/* Detailed Trust Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trustScores.map((ts) => (
            <div
              key={ts.entityId}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{ts.entityName}</h3>
                  <span className="text-[11px] text-slate-400 font-mono">{ts.entityId}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-100 text-emerald-800">
                    {ts.trustGrade} ({ts.totalScore}%)
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>সরকারি গেজেট ও আইনগত ভিত্তি (৪০%):</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{ts.sourceAuthorityWeight} / 40</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(ts.sourceAuthorityWeight / 40) * 100}%` }} />
                </div>

                <div className="flex items-center justify-between">
                  <span>সাম্প্রতিক ভেরিফিকেশন স্কোর (৩০%):</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{ts.recentVerificationWeight} / 30</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(ts.recentVerificationWeight / 30) * 100}%` }} />
                </div>

                <div className="flex items-center justify-between">
                  <span>ইউআরএল ও সিস্টেম স্বাস্থ্য (২০%):</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{ts.urlHealthWeight} / 20</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: `${(ts.urlHealthWeight / 20) * 100}%` }} />
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                <span>সম্পূর্ণতা: {ts.dataCompletenessWeight}/১০</span>
                <span className="text-emerald-600 font-semibold">ভেরিফায়েড সোর্স</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'notices') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'সরকারি লাইভ নোটিশ ও প্রজ্ঞাপন ফিড' : 'Official Public Notices & Gazettes'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'মন্ত্রিপরিষদ বিভাগ, জনপ্রশাসন মন্ত্রণালয়, বিপিএসসি ও বোর্ডসমূহের অফিশিয়াল সার্কুলার ও গেজেট।'
                  : 'Official government circulars, BPSC recruitment notices, and gazette notifications.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={noticeQuery}
                onChange={(e) => setNoticeQuery(e.target.value)}
                placeholder={language === 'bn' ? 'নোটিশ, সার্কুলার বা সংস্থা খুঁজুন...' : 'Search circular or ministry...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={noticeCat}
                onChange={(e) => setNoticeCat(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="all">সকল ক্যাটাগরি (All Notices)</option>
                <option value="recruitment">নিয়োগ বিজ্ঞপ্তি (Recruitment)</option>
                <option value="education">শিক্ষা ও পরীক্ষা (Education)</option>
                <option value="gazette">জাতীয় গেজেট (Gazette)</option>
                <option value="health">স্বাস্থ্য ও জনসেবা (Health)</option>
                <option value="procurement">দরপত্র ও প্রকিউরমেন্ট (Procurement)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notices list */}
        <div className="space-y-3">
          {notices.map((n) => (
            <div
              key={n.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      {n.categoryBn || n.category}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Calendar className="w-3 h-3" />
                      {n.publishDate}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Building className="w-3 h-3" />
                      {n.sourceOrgBn}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {n.titleBn}
                  </h3>
                </div>

                <a
                  href={n.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 font-bold inline-flex items-center gap-1.5 self-start shrink-0 transition"
                >
                  <span>মূল নোটিশ দেখুন</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {n.summaryBn}
              </p>

              {n.attachmentUrl && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">সংযুক্তি: সরকারি নোটিশ পিডিএফ</span>
                  <a
                    href={n.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold inline-flex items-center gap-1 text-xs hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>পিডিএফ ডাউনলোড</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Feature Results Center
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'পাবলিক পরীক্ষার রেজাল্ট সেন্টার' : 'Public Exam Result Portals'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'এসএসসি, এইচএসসি, ডিগ্রি, বিসিএস ও বিশ্ববিদ্যালয় ভর্তির অফিশিয়াল ফলাফল সার্ভার ও এসএমএস পদ্ধতি।'
                : 'Direct official servers for SSC, HSC, Degree, Honors, Medical admission & BCS exams.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={resultQuery}
              onChange={(e) => setResultQuery(e.target.value)}
              placeholder={language === 'bn' ? 'পরীক্ষা বা ফলাফল অনুসন্ধান...' : 'Search exam or board...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <select
              value={resultCat}
              onChange={(e) => setResultCat(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="all">সকল ফলাফল (All Exams)</option>
              <option value="ssc_hsc">এসএসসি ও এইচএসসি (SSC/HSC)</option>
              <option value="university_admission">বিশ্ববিদ্যালয় ভর্তি</option>
              <option value="medical_admission">মেডিকেল ভর্তি (DGHS)</option>
              <option value="bcs_recruitment">বিসিএস ও সরকারি চাকরি (BPSC)</option>
              <option value="primary_teacher">প্রাথমিক শিক্ষক নিয়োগ</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((r) => (
          <div
            key={r.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{r.examNameBn}</h3>
                <span className="text-slate-400 text-[11px]">{r.governingBodyBn}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                {r.categoryBn || r.category}
              </span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1 text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {language === 'bn' ? 'ফলাফল দেখার নির্দেশনা:' : 'Instructions:'}
              </p>
              <ul className="list-disc list-inside space-y-0.5">
                {r.instructionsBn.map((ins, idx) => (
                  <li key={idx}>{ins}</li>
                ))}
              </ul>
            </div>

            {r.smsInstructionsBn && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-950 dark:text-emerald-300 space-y-1">
                <span className="font-bold flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>এসএমএস ফরম্যাট:</span>
                </span>
                <p className="font-mono text-xs">{r.smsInstructionsBn}</p>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 text-[11px]">অফিসিয়াল সার্ভার</span>
              <a
                href={r.officialResultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold inline-flex items-center gap-1.5 transition"
              >
                <span>ফলাফল দেখুন</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
