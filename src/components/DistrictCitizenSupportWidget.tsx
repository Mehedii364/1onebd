import React, { useMemo, useState } from 'react';
import {
  Building2,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Globe,
  ExternalLink,
  ShieldCheck,
  Check,
  Copy,
  Search,
  Filter,
  Sparkles,
  Phone,
  HelpCircle,
  FileText,
  BadgeAlert,
  Award,
  ChevronRight,
} from 'lucide-react';
import { getDistrictSupportProfile, DistrictGovOfficeContact } from '../data/districtSupportData';
import { Language } from '../types';

interface DistrictCitizenSupportWidgetProps {
  language: Language;
  districtId: string;
  districtNameBn?: string;
  districtNameEn?: string;
  onNavigateToTab?: (tab: string) => void;
}

export const DistrictCitizenSupportWidget: React.FC<DistrictCitizenSupportWidgetProps> = ({
  language,
  districtId,
  districtNameBn,
  districtNameEn,
  onNavigateToTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Resolve district support profile dynamically based on districtId / districtName
  const profile = useMemo(() => {
    const query = districtNameBn || districtId || 'গাজীপুর';
    return getDistrictSupportProfile(query);
  }, [districtId, districtNameBn]);

  const filteredOffices = useMemo(() => {
    return profile.offices.filter((office) => {
      const matchCat = selectedCategory === 'all' || office.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        office.officeTitleBn.toLowerCase().includes(q) ||
        office.officeTitleEn.toLowerCase().includes(q) ||
        office.designationBn.toLowerCase().includes(q) ||
        office.phone.includes(q) ||
        office.keyServicesBn.some((s) => s.toLowerCase().includes(q));

      return matchCat && matchSearch;
    });
  }, [profile, selectedCategory, searchQuery]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      {/* Widget Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>{language === 'bn' ? 'সিটিজেন সাপোর্ট ও সরকারি দপ্তর' : 'Citizen Support & Local Admin'}</span>
            <span>·</span>
            <span className="text-slate-500">
              {language === 'bn' ? 'জেলা ভিত্তিক অফিশিয়াল ডিরেক্টরি' : 'District Government Directory'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span>
              {language === 'bn'
                ? `${profile.districtBn} জেলা প্রশাসন ও সরকারি অফিস সহায়িকা`
                : `${profile.districtEn} District Government Support Desk`}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
              {language === 'bn' ? 'সরাসরি হেল্পলাইন' : 'Direct Helpline'}
            </span>
          </h2>

          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? `জেলা প্রশাসকের কার্যালয় (DC), পুলিশ সুপার (SP), সিভিল সার্জন, নির্বাচন ও লিগ্যাল এইড অফিসের অফিশিয়াল ফোন, ইমেইল ও নাগরিক সেবাসমূহ।`
              : `Official contact numbers, emails, and citizen charters for Deputy Commissioner, SP, Civil Surgeon, and Election offices in ${profile.districtEn}.`}
          </p>
        </div>

        {/* District Official Portal CTA */}
        {profile.districtPortalUrl && (
          <a
            href={profile.districtPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 transition shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {language === 'bn'
                ? `${profile.districtBn} জেলা ওয়েব পোর্টাল`
                : `${profile.districtEn} District Portal`}
            </span>
            <ExternalLink className="w-3 h-3 text-slate-400 ml-0.5" />
          </a>
        )}
      </div>

      {/* Quick Direct-Dial Helpline Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <a
          href={`tel:${profile.dcOfficePhone}`}
          className="p-3 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/50 dark:from-emerald-950/40 dark:to-slate-800/80 border border-emerald-200/80 dark:border-emerald-800/60 hover:shadow-sm transition flex items-center justify-between group"
        >
          <div>
            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase block">
              {language === 'bn' ? 'জেলা প্রশাসক (DC) অফিস' : 'DC Office'}
            </span>
            <span className="text-sm font-black text-slate-900 dark:text-white font-mono mt-0.5 block">
              {profile.dcOfficePhone}
            </span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <PhoneCall className="w-3.5 h-3.5" />
          </div>
        </a>

        <a
          href={`tel:${profile.spOfficePhone}`}
          className="p-3 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-blue-950/40 dark:to-slate-800/80 border border-blue-200/80 dark:border-blue-800/60 hover:shadow-sm transition flex items-center justify-between group"
        >
          <div>
            <span className="text-[10px] font-bold text-blue-800 dark:text-blue-300 uppercase block">
              {language === 'bn' ? 'পুলিশ সুপার (SP) কন্ট্রোল' : 'SP Control'}
            </span>
            <span className="text-sm font-black text-slate-900 dark:text-white font-mono mt-0.5 block">
              {profile.spOfficePhone}
            </span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <PhoneCall className="w-3.5 h-3.5" />
          </div>
        </a>

        <a
          href={`tel:${profile.civilSurgeonPhone}`}
          className="p-3 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50/50 dark:from-rose-950/40 dark:to-slate-800/80 border border-rose-200/80 dark:border-rose-800/60 hover:shadow-sm transition flex items-center justify-between group"
        >
          <div>
            <span className="text-[10px] font-bold text-rose-800 dark:text-rose-300 uppercase block">
              {language === 'bn' ? 'সিভিল সার্জন (স্বাস্থ্য)' : 'Civil Surgeon'}
            </span>
            <span className="text-sm font-black text-slate-900 dark:text-white font-mono mt-0.5 block">
              {profile.civilSurgeonPhone}
            </span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <PhoneCall className="w-3.5 h-3.5" />
          </div>
        </a>

        <a
          href={`tel:${profile.legalAidPhone}`}
          className="p-3 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/50 dark:from-amber-950/40 dark:to-slate-800/80 border border-amber-200/80 dark:border-amber-800/60 hover:shadow-sm transition flex items-center justify-between group"
        >
          <div>
            <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase block">
              {language === 'bn' ? 'সরকারি লিগ্যাল এইড' : 'Legal Aid (16430)'}
            </span>
            <span className="text-sm font-black text-slate-900 dark:text-white font-mono mt-0.5 block">
              {profile.legalAidPhone}
            </span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition">
            <PhoneCall className="w-3.5 h-3.5" />
          </div>
        </a>
      </div>

      {/* Controls: Search & Category Filters */}
      <div className="space-y-3 pt-1">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'দপ্তর, কর্মকর্তা বা সেবা খুঁজুন (যেমন: এনআইডি, ভাতা, ডিসি, স্বাস্থ্য, মামলা)...'
                  : 'Search by office, officer, or service (e.g. NID, DC, Health, Legal)...'
              }
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
            {[
              { id: 'all', labelBn: 'সকল দপ্তর', labelEn: 'All Offices' },
              { id: 'dc', labelBn: '🏛️ ডিসি অফিস', labelEn: 'DC Office' },
              { id: 'sp', labelBn: '👮 পুলিশ', labelEn: 'Police' },
              { id: 'health', labelBn: '🏥 স্বাস্থ্য', labelEn: 'Health' },
              { id: 'election', labelBn: '🗳️ এনআইডি', labelEn: 'NID' },
              { id: 'legal_aid', labelBn: '⚖️ লিগ্যাল এইড', labelEn: 'Legal Aid' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {language === 'bn' ? cat.labelBn : cat.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Offices Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredOffices.length === 0 ? (
          <div className="col-span-2 text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
              {language === 'bn' ? 'কোনো সরকারি দপ্তর পাওয়া যায়নি।' : 'No government offices found matching criteria.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-2 text-xs text-emerald-600 font-bold hover:underline"
            >
              {language === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset filters'}
            </button>
          </div>
        ) : (
          filteredOffices.map((office) => (
            <div
              key={office.id}
              className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:border-emerald-400 dark:hover:border-emerald-600 transition flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                      {language === 'bn' ? office.badgeBn : office.badgeEn}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {language === 'bn' ? office.officeTitleBn : office.officeTitleEn}
                    </h3>
                    <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold block mt-0.5">
                      {language === 'bn' ? office.designationBn : office.designationEn}
                    </span>
                  </div>
                </div>

                {/* Primary Contacts & Address Box */}
                <div className="space-y-1.5 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <span className="text-slate-500 font-medium">{language === 'bn' ? 'টেলিফোন / হেল্পলাইন:' : 'Phone Hotline:'}</span>
                    <div className="flex items-center gap-1.5 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      <span>{office.phone}</span>
                      <button
                        onClick={() => handleCopy(office.phone)}
                        className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
                        title="Copy number"
                      >
                        {copiedText === office.phone ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>

                  {office.email && (
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <span className="text-slate-500 font-medium">{language === 'bn' ? 'ইমেইল:' : 'Official Email:'}</span>
                      <a
                        href={`mailto:${office.email}`}
                        className="text-slate-700 dark:text-slate-300 hover:text-emerald-600 underline font-mono text-[11px]"
                      >
                        {office.email}
                      </a>
                    </div>
                  )}

                  <div className="flex items-start gap-1.5 text-[11px] text-slate-500 pt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{language === 'bn' ? office.addressBn : office.addressEn}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{language === 'bn' ? office.operatingHoursBn : office.operatingHoursEn}</span>
                  </div>
                </div>

                {/* Key Citizen Services Tags */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    {language === 'bn' ? 'প্রধান নাগরিক সেবাসমূহ:' : 'Key Citizen Services:'}
                  </span>
                  <div className="flex flex-wrap gap-1 text-[11px]">
                    {(language === 'bn' ? office.keyServicesBn : office.keyServicesEn).map((svc, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        • {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2">
                <a
                  href={`tel:${office.phone}`}
                  className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'সরাসরি কল করুন' : 'Direct Call'}</span>
                </a>

                {office.webUrl && (
                  <a
                    href={office.webUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 bg-white dark:bg-slate-900 hover:bg-slate-100 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                  >
                    <span>{language === 'bn' ? 'পোর্টাল' : 'Portal'}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Citizen Grievance & Public Hearing Information Callout */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-900 dark:text-amber-200">
        <div className="flex items-start gap-2.5">
          <BadgeAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {language === 'bn'
              ? 'নাগরিক তথ্য ও গণশুনানি: প্রতি বুধবার জেলা প্রশাসকের কার্যালয়ে জনগণের সমস্যা সমাধানে উন্মুক্ত গণশুনানি অনুষ্ঠিত হয়। সরকারি তথ্য ও পরামর্শে কল করুন ৩৩৩ নম্বরে।'
              : 'Public Hearing Notice: Open citizen grievance hearings are held every Wednesday at the DC Office. For government service info dial 333.'}
          </p>
        </div>
        <a
          href="tel:333"
          className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-xs shrink-0 inline-flex items-center gap-1.5 shadow-sm transition"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>{language === 'bn' ? '৩৩৩ এ কল করুন' : 'Call 333'}</span>
        </a>
      </div>
    </div>
  );
};
