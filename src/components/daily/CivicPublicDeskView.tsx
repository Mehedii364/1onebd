import React, { useState } from 'react';
import {
  Clock,
  Navigation,
  Heart,
  ShieldAlert,
  HeartPulse,
  Search,
  ExternalLink,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { Language } from '../../types';

interface CivicPublicDeskViewProps {
  language: Language;
  feature: 'queue' | 'vehicle' | 'benefits' | 'consumer' | 'charity';
}

export const CivicPublicDeskView: React.FC<CivicPublicDeskViewProps> = ({
  language,
  feature,
}) => {
  // Queue state
  const [queueCat, setQueueCat] = useState('all');
  const queueGuides = extendedPlatformService.getQueueGuides(
    queueCat === 'all' ? undefined : queueCat
  );

  // Vehicle state
  const [vehicleQuery, setVehicleQuery] = useState('');
  const vehicleItems = extendedPlatformService.getVehicleDeskItems(undefined, vehicleQuery);

  // Benefits state
  const [benefitQuery, setBenefitQuery] = useState('');
  const socialBenefits = extendedPlatformService.getSocialBenefits(benefitQuery);

  // Consumer protection state
  const consumerHelp = extendedPlatformService.getConsumerHelp();

  // Charity state
  const [charityQuery, setCharityQuery] = useState('');
  const charities = extendedPlatformService.getVerifiedCharities(charityQuery);

  if (feature === 'queue') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'সরকারি অফিস সিরিয়াল ও কিউ গাইড' : 'Office Queue, Peak Hours & Token Guide'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'পাসপোর্ট অফিস, বিআরটিএ, নির্বাচন কমিশন ও ভূমি অফিসের ভিড় এড়ানোর সময়সূচি ও টোকেন নির্দেশিকা।'
                  : 'Avoid peak hours at passport, BRTA, EC, and land offices with official token guidelines.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 text-xs">
            <select
              value={queueCat}
              onChange={(e) => setQueueCat(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="all">সকল অফিস (All Offices)</option>
              <option value="passport_office">পাসপোর্ট অফিস (Passport)</option>
              <option value="brta">বিআরটিএ (BRTA)</option>
              <option value="nid_office">এনআইডি অফিস (NID)</option>
              <option value="land_office">ভূমি অফিস (AC Land)</option>
              <option value="hospital_opd">সরকারি হাসপাতাল বহির্বিভাগ (OPD)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {queueGuides.map((q) => (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{q.officeTypeBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">কাউন্টার খোলার সময়: {q.counterOpeningTime}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {q.appointmentSystem}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p className="text-rose-600 dark:text-rose-400 font-semibold">
                  ⚠️ সবচেয়ে ভিড়ের সময় (Peak Hours): {q.peakHoursBn}
                </p>
                <p className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  গড় অপেক্ষার সময়: {q.averageWaitTimeBn}
                </p>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                  <strong>জরুরি পরামর্শ:</strong>
                  <p>{q.tipsBn}</p>
                </div>
                <div>
                  <strong>প্রয়োজনীয় চেকলিস্ট:</strong>
                  <ul className="list-disc list-inside mt-0.5 space-y-0.5">
                    {q.requiredDocumentsChecklistBn.map((doc, idx) => (
                      <li key={idx}>{doc}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {q.tokenBookingPortalUrl && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <a
                    href={q.tokenBookingPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-bold inline-flex items-center gap-1"
                  >
                    <span>অনলাইন টোকেন বুকিং</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'vehicle') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <Navigation className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'বিআরটিএ মোটরযান ও ড্রাইভিং লাইসেন্স ডেস্ক' : 'BRTA Motor Vehicle & Driving License Desk'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'স্মার্ট কার্ড ড্রাইভিং লাইসেন্স, মোটরসাইকেল/গাড়ির রেজিস্ট্রেশন, ফিটনেস নবায়ন ও বিআরটিএ সার্ভিস পোর্টাল (BSP)।'
                  : 'Smart driving license status, vehicle registration, and BSP online portal instructions.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={vehicleQuery}
                onChange={(e) => setVehicleQuery(e.target.value)}
                placeholder={language === 'bn' ? 'লাইসেন্স, রেজিস্ট্রেশন বা ট্যাক্স টোকেন...' : 'Search license or registration...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vehicleItems.map((v) => (
            <div
              key={v.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{v.titleBn}</h3>
                  <span className="text-slate-400 text-[11px]">{v.serviceTypeBn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {v.estimatedTimelineBn}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p><strong>সরকারি ফি:</strong> <span className="font-semibold text-emerald-600 dark:text-emerald-400">{v.feeStructureBn}</span></p>
                <div>
                  <strong>প্রয়োজনীয় কাগজপত্র:</strong>
                  <ul className="list-disc list-inside mt-0.5 space-y-0.5">
                    {v.requiredDocumentsBn.map((doc, idx) => (
                      <li key={idx}>{doc}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                  <strong>আবেদন ও ধাপসমূহ:</strong>
                  <ul className="list-decimal list-inside space-y-0.5">
                    {v.stepsBn.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 text-[11px]">বিআরটিএ সার্ভিস পোর্টাল (BSP)</span>
                <a
                  href={v.officialBspPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1 transition"
                >
                  <span>বিএসপি পোর্টালে যান</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'benefits') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'সামাজিক নিরাপত্তা ও সরকারি ভাতা বাতায়ন' : 'Social Safety Net Allowances Portal'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'বয়স্ক ভাতা, বিধবা ভাতা, অসচ্ছল প্রতিবন্ধী ভাতা ও মুক্তিযোদ্ধা সম্মানী ভাতা প্রাপ্তির যোগ্যতা ও আবেদন প্রক্রিয়া।'
                  : 'Official eligibility and disbursement portal for Elderly, Widow, and Disability allowances.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={benefitQuery}
                onChange={(e) => setBenefitQuery(e.target.value)}
                placeholder={language === 'bn' ? 'ভাতা অনুসন্ধান (যেমন: বয়স্ক, বিধবা, প্রতিবন্ধী)...' : 'Search allowance...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialBenefits.map((b) => (
            <div
              key={b.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{b.schemeNameBn}</h3>
                  <span className="text-slate-400 text-[11px]">{b.ministryBn}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                  {b.benefitAmountBn}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p><strong>লক্ষ্যভুক্ত গোষ্ঠী:</strong> {b.targetGroupBn}</p>
                <div>
                  <strong>যোগ্যতার শর্তাবলী:</strong>
                  <ul className="list-disc list-inside mt-0.5 space-y-0.5">
                    {b.eligibilityConditionsBn.map((cond, idx) => (
                      <li key={idx}>{cond}</li>
                    ))}
                  </ul>
                </div>
                <p><strong>আবেদন ও বিতরণ চ্যানেল:</strong> {b.applicationChannelBn}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 text-[11px]">হটলাইন: {b.helpline}</span>
                <a
                  href={b.officialCircularUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 hover:text-rose-700 font-bold inline-flex items-center gap-1"
                >
                  <span>অনলাইন সার্কুলার লিংক</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'consumer') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'ভোক্তা অধিকার সংরক্ষণ ও অভিযোগ ডেস্ক' : 'Consumer Rights Protection & Complaints'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'অতিরিক্ত দাম, ভেজাল, প্রতারণা ও ওজনে কম দিলে অভিযোগ দায়েরের নিয়ম এবং জরিমানার ২৫% পুরস্কার নীতি।'
                  : 'Official guide to filing formal consumer complaints with DNCRP (16121) and 25% penalty rewards.'}
              </p>
            </div>
          </div>
        </div>

        {/* 16121 Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-bold text-sm block">জাতীয় ভোক্তা অধিকার হটলাইন: ১৬১২১</span>
            <p>সকাল ৯টা থেকে রাত ৮টা পর্যন্ত যেকোনো প্রতারণার বিরুদ্ধে সরাসরি কল করে অভিযোগ দায়ের করতে পারেন।</p>
          </div>
          <a
            href="tel:16121"
            className="px-4 py-2 bg-amber-600 text-white rounded-xl font-bold inline-flex items-center gap-1.5 shrink-0 hover:bg-amber-700 transition"
          >
            <Phone className="w-4 h-4" />
            <span>কল করুন ১৬১২১</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {consumerHelp.map((guide) => (
            <div
              key={guide.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{guide.topicBn}</h3>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p><strong>ভোক্তা অধিকার আইন ও সারসংক্ষেপ:</strong> {guide.rulesSummaryBn}</p>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                  <strong>অভিযোগ করার ধাপসমূহ:</strong>
                  <ul className="list-decimal list-inside space-y-0.5">
                    {guide.stepsToComplainBn.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">হটলাইন: {guide.dncrpHelpline}</span>
                <span className="text-emerald-600 font-semibold">অভিযোগকারীর জন্য ২৫% পুরস্কার নীতি</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Charity Directory
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'এনজিও অনুমোদিত ও যাচাইকৃত দাতব্য প্রতিষ্ঠান' : 'Verified Relief & Charity Directory'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'এনজিও বিষয়ক ব্যুরো ও সমাজসেবা অনুমোদিত প্রতিষ্ঠান, অনুদান ব্যাংক হিসাব ও স্বচ্ছ অডিট রিপোর্ট।'
                : 'Audited charitable foundations, official bank accounts, and relief programs.'}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={charityQuery}
              onChange={(e) => setCharityQuery(e.target.value)}
              placeholder={language === 'bn' ? 'প্রতিষ্ঠান বা তহবিল অনুসন্ধান...' : 'Search foundation...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {charities.map((ch) => (
          <div
            key={ch.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{ch.orgNameBn}</h3>
                <span className="text-slate-400 text-[11px] font-mono">NGOAB রেজি: {ch.ngoabRegNumber}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>যাচাইকৃত</span>
              </span>
            </div>

            <div className="space-y-1 text-slate-600 dark:text-slate-300">
              <p><strong>কাজের ক্ষেত্র:</strong> {ch.focusAreasBn.join(', ')}</p>
              <p><strong>কার্যরত জেলাসমূহ:</strong> {ch.operatingDistrictsBn.join(', ')}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 text-[11px]">প্রতিষ্ঠা: {ch.establishedYear}</span>
              <a
                href={ch.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:text-emerald-700 font-bold inline-flex items-center gap-1"
              >
                <span>অফিসিয়াল ওয়েবসাইট</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
