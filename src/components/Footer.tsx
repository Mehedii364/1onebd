import React from 'react';
import {
  Heart,
  PhoneCall,
  Shield,
  ShieldCheck,
  ExternalLink,
  FileCode,
  Smartphone,
} from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  language: Language;
  onOpenExportModal?: () => void;
  onTabChange: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onOpenExportModal,
  onTabChange,
}) => {
  const emergencyHelplines = [
    { number: '999', nameBn: 'জাতীয় জরুরি সেবা', nameEn: 'National Emergency (Police/Fire/Ambulance)' },
    { number: '333', nameBn: 'জাতীয় তথ্য ও সেবা বাতায়ন', nameEn: 'National Citizen Service' },
    { number: '105', nameBn: 'এনআইডি হেল্পলাইন', nameEn: 'NID Citizen Helpline' },
    { number: '16122', nameBn: 'ভূমি সেবা হটলাইন', nameEn: 'Ministry of Land Helpdesk' },
    { number: '16263', nameBn: 'স্বাস্থ্য বাতায়ন (২৪/৭)', nameEn: 'Health Batayon Telemedicine' },
    { number: '16123', nameBn: 'কৃষি কল সেন্টার', nameEn: 'Krishi Agriculture Advisory' },
    { number: '106', nameBn: 'দুদক দুর্নীতি দমন অভিযোগ', nameEn: 'ACC Anti-Corruption' },
    { number: '109', nameBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ', nameEn: 'Women & Child Helpline' },
  ];

  return (
    <footer className="mt-16 bg-slate-900 text-slate-300 border-t border-slate-800 text-xs">
      {/* National Emergency Hotline Strip */}
      <div className="bg-slate-950/80 border-b border-slate-800/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1560px] mx-auto">
          <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'জরুরি জাতীয় টোল-ফ্রি হেল্পলাইনসমূহ' : 'National Emergency & Service Helplines'}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {emergencyHelplines.map((hl) => (
              <a
                key={hl.number}
                href={`tel:${hl.number}`}
                className="p-2 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl transition text-center group"
              >
                <div className="text-sm font-extrabold text-white group-hover:text-emerald-400">
                  {hl.number}
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  {language === 'bn' ? hl.nameBn : hl.nameEn}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Bio */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#006A4E] flex items-center justify-center font-black text-white text-xs">
                1BD
              </div>
              <span className="text-base font-extrabold text-white tracking-tight">ONEBD</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {language === 'bn'
                ? 'এক বাংলাদেশ · এক ঠিকানা। বাংলাদেশের নাগরিক সেবা, প্রশাসনিক ভূগোল, সরকারি নোটিশ ও উন্মুক্ত উপাত্তের সমন্বিত স্বাধীন প্ল্যাটফর্ম।'
                : 'One Bangladesh. One Place. Integrated citizen service guides, administrative geography, government directory, and public statistics.'}
            </p>
            <div className="text-slate-400 text-xs pt-2">
              <span>{language === 'bn' ? 'ডেভেলপার:' : 'Developer:'} </span>
              <strong className="text-white">Mehedi364</strong> (Md. Mehedi Hasan)
            </div>
          </div>

          {/* Citizen Services Quick Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-3">
              {language === 'bn' ? 'শীর্ষ নাগরিক সেবা' : 'Key Citizen Services'}
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onTabChange('emergency')} className="hover:text-red-400 transition font-medium text-red-300">
                  {language === 'bn' ? '🚨 জরুরি সেবা, লাইভ এসওএস ও ব্লাড ব্যাংক' : '🚨 Emergency Hotlines, Live SOS & Blood Bank'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('calculators')} className="hover:text-emerald-400 transition font-medium text-emerald-300">
                  {language === 'bn' ? '🧮 সরকারি ফি ও স্ট্যাম্প শুল্ক ক্যালকুলেটর' : '🧮 Citizen Fee & Stamp Duty Calculators'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('drafts')} className="hover:text-blue-400 transition font-medium text-blue-300">
                  {language === 'bn' ? '📝 থানায় জিডি ও নাগরিক দরখাস্ত ড্রাফটার' : '📝 Police GD & Application Draft Generator'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('megahub')} className="hover:text-cyan-400 transition font-medium text-cyan-300">
                  {language === 'bn' ? '🌟 মেগা সিটিজেন হাব (শ্রমিক, বাজারদর, ১০০ ফিচার)' : '🌟 Mega Citizen Hub (Labor, Market, 100 Features)'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('representatives')} className="hover:text-purple-400 transition font-medium text-purple-300">
                  {language === 'bn' ? '🏛️ জনপ্রতিনিধি ডিরেক্টরি (২০২৬ এমপি, মন্ত্রী ও মেয়র)' : '🏛️ Representatives Directory (2026 MPs, Ministers & Mayors)'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('feedback')} className="hover:text-teal-400 transition font-medium text-teal-300">
                  {language === 'bn' ? '💬 অনুপস্থিত তথ্য রিপোর্ট ও নতুন ক্যাটাগরি প্রস্তাব' : '💬 Report Missing Info & Suggest Category'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('services')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'এনআইডি সংশোধন ও রি-ইস্যু' : 'NID Correction & Re-issue'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('services')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'ইলেকট্রনিক পাসপোর্ট (ই-পাসপোর্ট)' : 'Electronic Passport (e-Passport)'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('services')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'ডিজিটাল জন্ম ও মৃত্যু নিবন্ধন' : 'Digital Birth Certificate'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('services')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'ই-নামজারি ও অনলাইন খতিয়ান' : 'e-Mutation & Land Records'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('bd-railway')} className="hover:text-emerald-400 transition font-medium text-emerald-300">
                  {language === 'bn' ? 'বিডি ট্রেন ট্র্যাকার ও রেলওয়ে' : 'BD Train Tracker & Railway'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('tickets')} className="hover:text-emerald-400 transition font-medium text-emerald-300">
                  {language === 'bn' ? 'ভ্রমণ ও টিকিট হাব (ট্রেন, বাস, বিমান)' : 'Travel & Ticket Portal (Train, Bus, Air)'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('dailyhub')} className="hover:text-emerald-400 transition font-medium text-emerald-300">
                  {language === 'bn' ? 'দৈনন্দিন নাগরিক হাব (৫৫টি টুলস ও সিস্টেম)' : 'Daily Citizen Hub (55 Tools & Systems)'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('newspapers')} className="hover:text-amber-400 transition font-medium text-amber-300">
                  {language === 'bn' ? '🗞️ ফ্রি ই-পেপার ও সংবাদপত্র (২১+ পত্রিকা)' : '🗞️ Free e-Papers & Newspapers (21+ Papers)'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('encyclopedia')} className="hover:text-emerald-400 transition font-medium text-emerald-300">
                  {language === 'bn' ? 'জাতীয় বিশ্বকোষ ও উপাত্ত ভাণ্ডার (১০টি ক্ষেত্র)' : 'National Encyclopedia & Data Vault'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('superhub')} className="hover:text-emerald-400 transition font-medium text-emerald-300">
                  {language === 'bn' ? 'সুপার প্ল্যাটফর্ম (১৫টি নাগরিক মডিউল ও ওয়ালেট)' : 'Super Platform (15 Citizen Modules)'}
                </button>
              </li>
            </ul>
          </div>

          {/* Geography & Governance */}
          <div>
            <h4 className="font-bold text-white text-sm mb-3">
              {language === 'bn' ? 'প্রশাসন ও ওপেন ডাটা' : 'Geography & Open Data'}
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onTabChange('elections')} className="hover:text-emerald-300 font-extrabold text-emerald-400 transition flex items-center gap-1">
                  <span>{language === 'bn' ? '🗳️ বাংলাদেশ নির্বাচন ইকোসিস্টেম (১৯৭৩–২০২৬)' : '🗳️ Bangladesh Election Ecosystem (1973–2026)'}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('gov-election')} className="hover:text-emerald-300 font-semibold text-slate-300 transition flex items-center gap-1">
                  <span>{language === 'bn' ? '🏛️ সরকার ও নির্বাচন ইন্টেলিজেন্স (৩০০ আসন)' : '🏛️ Gov & Election Intelligence (300 Seats)'}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('administration')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? '৮ প্রশাসনিক বিভাগ ও ডিজিটাল ম্যাপ' : '8 Divisions & Interactive Map'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('administration')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? '৬৪ জেলার তালিকা ও উপজেলা পরিক্রমা' : '64 Districts & 495 Upazilas'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('statistics')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'বিবিএস জনশুমারি ২০২২ সূচক' : 'BBS Population Census Indicators'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('directory')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'মন্ত্রণালয় ও সরকারি সংস্থা ডিরেক্টরি' : 'Ministries & Directorates'}
                </button>
              </li>
              <li>
                <button onClick={() => onTabChange('verifier')} className="hover:text-emerald-400 transition">
                  {language === 'bn' ? 'তথ্য যাচাই ও রিভিশন অডিট লগ' : 'Data Integrity & Audit Log'}
                </button>
              </li>
            </ul>
          </div>

          {/* Citizen Support & Helpdesk */}
          <div>
            <h4 className="font-bold text-white text-sm mb-3">
              {language === 'bn' ? 'নাগরিক সহায়তা ও প্রতিক্রিয়া' : 'Citizen Help & Feedback'}
            </h4>
            <p className="text-slate-400 text-xs mb-3 leading-relaxed">
              {language === 'bn'
                ? 'অনুপস্থিত কোনো সেবা বা তথ্যের অসঙ্গতি থাকলে সরাসরি আমাদের অবহিত করুন। যাচাইকৃত তথ্যের ভিত্তিতে প্ল্যাটফর্ম হালনাগাদ করা হয়।'
                : 'Report missing government information or suggest corrections. All updates are verified against official gazettes.'}
            </p>
            <button
              onClick={() => onTabChange('feedback')}
              className="w-full min-h-[42px] flex items-center justify-center gap-2 py-2.5 px-3 bg-[#006A4E] hover:bg-[#00543E] text-white rounded-xl font-semibold transition text-xs shadow-sm"
            >
              <Heart className="w-3.5 h-3.5 text-rose-300" />
              <span>{language === 'bn' ? 'মতামত বা তথ্য রিপোর্ট দিন' : 'Submit Feedback / Report'}</span>
            </button>
          </div>
        </div>

        {/* Legal & Non-Affiliation Disclaimers */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-2 leading-relaxed">
          <p>
            <strong className="text-slate-400">
              {language === 'bn' ? 'স্বতন্ত্র নাগরিক তথ্য প্ল্যাটফর্ম ঘোষণা:' : 'Non-Affiliation Notice:'}
            </strong>{' '}
            {language === 'bn'
              ? 'ONEBD একটি স্বাধীন নাগরিক তথ্য ও গাইড প্ল্যাটফর্ম। এটি গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের কোনো আনুষ্ঠানিক অঙ্গপ্রতিষ্ঠান বা অফিশিয়াল অঙ্গ নয়। এই প্ল্যাটফর্মে কোনো সংবেদনশীল ব্যক্তিগত এনআইডি, পাসওয়ার্ড বা আর্থিক তথ্য সংরক্ষিত হয় না। সকল মূল নাগরিক সেবা ও লেনদেন বাংলাদেশ সরকারের নির্ধারিত অফিশিয়াল ডোমেইন (.gov.bd) পোর্টালে সম্পন্ন হবে।'
              : 'ONEBD is an independent information service developed by Mehedi364. ONEBD is not an official organ of the Government of Bangladesh. No citizen NID numbers, passwords, or payment credentials are collected. Applications and legal transactions occur directly on official government (.gov.bd) portals.'}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2">
            <div>
              &copy; 2026 ONEBD · Developed by <strong>Mehedi364 (Md. Mehedi Hasan)</strong>. All rights reserved.
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PWA Ready</span>
              </span>
              <span>·</span>
              <span>Open-Meteo API</span>
              <span>·</span>
              <span>OpenStreetMap</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
