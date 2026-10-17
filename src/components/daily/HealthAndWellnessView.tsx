import React, { useState } from 'react';
import {
  Activity,
  Heart,
  LifeBuoy,
  Phone,
  MapPin,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { Language } from '../../types';

interface HealthAndWellnessViewProps {
  language: Language;
  feature: 'diagnostic' | 'mentalhealth' | 'animalcare';
}

export const HealthAndWellnessView: React.FC<HealthAndWellnessViewProps> = ({
  language,
  feature,
}) => {
  // Diagnostic state
  const [diagCat, setDiagCat] = useState('all');
  const diagnosticTests = extendedPlatformService.getDiagnosticTests(
    diagCat === 'all' ? undefined : diagCat
  );

  // Mental wellbeing state
  const mentalResources = extendedPlatformService.getMentalWellbeingResources();

  // Animal care state
  const [vetDistrict, setVetDistrict] = useState('all');
  const vetClinics = extendedPlatformService.getVeterinaryClinics(
    vetDistrict === 'all' ? undefined : vetDistrict
  );

  if (feature === 'diagnostic') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'ডায়াগনস্টিক ও প্যাথলজি টেস্ট নির্দেশিকা' : 'Diagnostic & Pathology Test Guide'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'রক্ত, প্রস্রাব ও আল্ট্রাসাউন্ড পরীক্ষার পূর্বপ্রস্তুতি, খালি পেটের নিয়ম, আদর্শ মাত্রা ও সম্ভাব্য সরকারি খরচ।'
                  : 'Pre-test preparations, fasting protocols, normal reference ranges, and standard costs.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 text-xs">
            <select
              value={diagCat}
              onChange={(e) => setDiagCat(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="all">সকল টেস্ট (All Tests)</option>
              <option value="blood_pathology">রক্ত পরীক্ষা (CBC, Sugar, Lipid)</option>
              <option value="imaging_xray">এক্স-রে ও ইমেজিং</option>
              <option value="ultrasound">আল্ট্রাসনোগ্রাম (USG)</option>
              <option value="ecg_cardio">ইসিজি ও কার্ডিয়াক</option>
              <option value="mri_ct_scan">এমআরআই ও সিটি স্ক্যান</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {diagnosticTests.map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t.testNameBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{t.testNameEn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                  {t.category}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <div className="p-2.5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 rounded-xl text-amber-900 dark:text-amber-300">
                  <strong>⚠️ পূর্বপ্রস্তুতি ও নিয়ম:</strong> {t.standardPreparationBn}
                </div>
                <p><strong>হাসপাতালের ধরন:</strong> {t.availableHospitalTypesBn}</p>
                <p><strong>রিপোর্ট পেতে সময়:</strong> {t.reportDeliveryTimeBn}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  আনুমানিক ফি: {t.approxCostRangeBn}
                </span>
                <span className="text-slate-400">সরকারি ও বেসরকারি রেঞ্জ</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'mentalhealth') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'মানসিক স্বাস্থ্য ও সহায়তা হেল্পলাইন' : 'Mental Wellbeing & Crisis Hotlines'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'মানসিক অবসাদ, একাকীত্ব ও সংকটে পাশে থাকা পেশাদার কাউন্সিলিং হটলাইন ও জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট।'
                  : 'Confidential emotional support, suicide prevention hotlines, and psychiatric care centers.'}
              </p>
            </div>
          </div>
        </div>

        {/* Emergency Alert Banner */}
        <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-2xl border border-rose-200 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
          <div>
            <span className="font-bold block">জরুরি মানসিক সংকটে এখনই কল করুন:</span>
            <span>কান পেতে রই (Kaan Pete Roi): <strong>০১৭৭৯-৫৫৪৩৯১</strong> | জাতীয় হেল্পলাইন: <strong>১৬৪৩০ / ৯৯৯</strong></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mentalResources.map((res) => (
            <div
              key={res.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{res.centerNameBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{res.centerNameEn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                  {res.serviceType}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <p><strong>ঠিকানা:</strong> {res.addressBn}</p>
                <p><strong>সময়সূচি:</strong> {res.hoursBn}</p>
                <p className="text-[11px] text-teal-600 dark:text-teal-400 italic">
                  গোপনীয়তা নীতি: {res.confidentialityPolicyBn}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-emerald-600 font-bold font-mono text-sm">
                  <Phone className="w-4 h-4" />
                  <span>{res.helpline}</span>
                </div>
                <span className="text-slate-400 text-[11px]">
                  {res.isGovernmentEndorsed ? 'সরকারি সনদপ্রাপ্ত' : 'বেসরকারি সংস্থা'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Animal Care
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <LifeBuoy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'উপজেলা প্রাণিসম্পদ দপ্তর ও পেট কেয়ার' : 'Livestock Hospital & Pet Healthcare'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'গবাদি পশু ও পোষা প্রাণীর সরকারি উপজেলা হাসপাতাল, জলাতঙ্ক ও পিপিআর ভ্যাকসিন, এবং কৃমিনাশক সেবা।'
                : 'Upazila veterinary hospitals, Rabies/PPR vaccines, and veterinary services.'}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 text-xs">
          <select
            value={vetDistrict}
            onChange={(e) => setVetDistrict(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          >
            <option value="all">সকল জেলা (All Districts)</option>
            <option value="ঢাকা">ঢাকা</option>
            <option value="গাইবান্ধা">গাইবান্ধা</option>
            <option value="ময়মনসিংহ">ময়মনসিংহ</option>
            <option value="চট্টগ্রাম">চট্টগ্রাম</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vetClinics.map((clinic) => (
          <div
            key={clinic.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{clinic.hospitalNameBn}</h3>
                <span className="text-slate-400 text-[11px] flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {clinic.districtNameBn}, {clinic.upazilaNameBn}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {clinic.category}
              </span>
            </div>

            <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
              <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/50 rounded-xl text-emerald-900 dark:text-emerald-300">
                <strong>💉 সেবাসমূহ:</strong>
                <ul className="list-disc list-inside mt-0.5 space-y-0.5">
                  {clinic.servicesOfferedBn.map((svc, idx) => (
                    <li key={idx}>{svc}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">সময়: {clinic.visitingHoursBn}</span>
              <div className="flex items-center gap-1 text-emerald-600 font-bold font-mono">
                <Phone className="w-3.5 h-3.5" />
                <span>{clinic.doctorContact}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
