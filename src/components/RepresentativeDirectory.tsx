import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Phone,
  PhoneCall,
  Mail,
  MapPin,
  Building,
  Award,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  Filter,
} from 'lucide-react';
import {
  REPRESENTATIVES_DATA,
  Representative,
  RepresentativeType,
} from '../data/representativeData';
import { Language } from '../types';

interface RepresentativeDirectoryProps {
  language: Language;
  initialType?: RepresentativeType | 'all';
}

export const RepresentativeDirectory: React.FC<RepresentativeDirectoryProps> = ({
  language,
  initialType = 'all',
}) => {
  const [selectedType, setSelectedType] = useState<RepresentativeType | 'all'>(initialType);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const divisions = [
    { id: 'all', nameBn: 'সকল বিভাগ', nameEn: 'All Divisions' },
    { id: 'ঢাকা', nameBn: 'ঢাকা বিভাগ', nameEn: 'Dhaka Division' },
    { id: 'চট্টগ্রাম', nameBn: 'চট্টগ্রাম বিভাগ', nameEn: 'Chattogram Division' },
    { id: 'রাজশাহী', nameBn: 'রাজশাহী বিভাগ', nameEn: 'Rajshahi Division' },
    { id: 'খুলনা', nameBn: 'খুলনা বিভাগ', nameEn: 'Khulna Division' },
    { id: 'সিলেট', nameBn: 'সিলেট বিভাগ', nameEn: 'Sylhet Division' },
    { id: 'রংপুর', nameBn: 'রংপুর বিভাগ', nameEn: 'Rangpur Division' },
  ];

  const filteredRepresentatives = useMemo(() => {
    return REPRESENTATIVES_DATA.filter((rep) => {
      // Type filter
      if (selectedType !== 'all' && rep.type !== selectedType) {
        return false;
      }
      // Division filter
      if (selectedDivision !== 'all' && rep.divisionBn !== selectedDivision) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = rep.nameBn.toLowerCase().includes(q) || rep.nameEn.toLowerCase().includes(q);
        const matchConstituency = rep.constituencyBn.toLowerCase().includes(q) || rep.constituencyEn.toLowerCase().includes(q);
        const matchDistrict = rep.districtBn.toLowerCase().includes(q) || rep.districtEn.toLowerCase().includes(q);
        const matchPhone = rep.phone.includes(q);
        const matchCovered = rep.coveredAreasBn.toLowerCase().includes(q);
        return matchName || matchConstituency || matchDistrict || matchPhone || matchCovered;
      }
      return true;
    });
  }, [selectedType, selectedDivision, searchQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl overflow-hidden border border-emerald-700/40">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-bold">
            <Users className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'জাতীয় সংসদ ও স্থানীয় সরকার জনপ্রতিনিধি ডিরেক্টরি' : 'Elected Public Representatives Directory'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'সংসদ সদস্য (MP) ও মেয়র-চেয়ারম্যানদের যোগাযোগের ডিরেক্টরি'
              : 'Members of Parliament (MP) & Local Government Representatives'}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            {language === 'bn'
              ? 'বাংলাদেশের ৩০০ সংসদীয় আসনের মাননীয় সংসদ সদস্য (এমপি), ১২টি সিটি কর্পোরেশনের মেয়র, উপজেলা পরিষদ ও জেলা পরিষদ চেয়ারম্যানদের নির্বাচনী আসন, মোবাইল নম্বর, ইমেইল ও কার্যালয়ের ঠিকানা।'
              : 'Constituencies, official mobile contacts, email addresses, and headquarters offices of Members of Parliament (MPs), City Mayors, and Upazila Parishad Chairmen.'}
          </p>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        {/* Type Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
          {[
            { id: 'all', labelBn: 'সকল জনপ্রতিনিধি', labelEn: 'All Representatives' },
            { id: 'mp', labelBn: '🏛️ সংসদ সদস্য (MP)', labelEn: '🏛️ Members of Parliament (MP)' },
            { id: 'city_mayor', labelBn: '🏙️ সিটি কর্পোরেশন মেয়র', labelEn: '🏙️ City Mayors' },
            { id: 'upazila_chairman', labelBn: '🌾 উপজেলা পরিষদ চেয়ারম্যান', labelEn: '🌾 Upazila Chairmen' },
            { id: 'zila_chairman', labelBn: '🏢 জেলা পরিষদ চেয়ারম্যান', labelEn: '🏢 Zila Chairmen' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition ${
                selectedType === tab.id
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {language === 'bn' ? tab.labelBn : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Search bar & Division dropdown */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'প্রতিনিধির নাম, নির্বাচনী আসন (যেমন: ঢাকা-১০, চট্টগ্রাম-৯), উপজেলা বা ফোন দিয়ে খুঁজুন...'
                  : 'Search by MP name, constituency (e.g. Dhaka-10), upazila, or phone...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {divisions.map((d) => (
                <option key={d.id} value={d.id}>
                  {language === 'bn' ? d.nameBn : d.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          {language === 'bn'
            ? `মোট ফলাফল: ${filteredRepresentatives.length} জন জনপ্রতিনিধি`
            : `Showing: ${filteredRepresentatives.length} representatives`}
        </span>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRepresentatives.map((rep) => {
          const isCopied = copiedId === rep.id;
          return (
            <div
              key={rep.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header: Badge & Designation */}
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      rep.type === 'mp'
                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                        : rep.type === 'city_mayor'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {language === 'bn' ? rep.designationBn : rep.designationEn}
                  </span>

                  {rep.constituencyNo && (
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                      আসন নং {rep.constituencyNo}
                    </span>
                  )}
                </div>

                {/* Name */}
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100 leading-tight">
                    {language === 'bn' ? rep.nameBn : rep.nameEn}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{language === 'bn' ? rep.constituencyBn : rep.constituencyEn}</span>
                  </div>
                </div>

                {/* Covered Areas & Committee */}
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-850 p-3 rounded-xl">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      {language === 'bn' ? 'আওতাভুক্ত এলাকা:' : 'Covered Areas:'}
                    </span>
                    <p className="text-[11px] leading-relaxed">
                      {language === 'bn' ? rep.coveredAreasBn : rep.coveredAreasEn}
                    </p>
                  </div>

                  {rep.committeeBn && (
                    <div className="pt-1 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        {language === 'bn' ? 'সংসদীয় কমিটি:' : 'Parliament Committee:'}
                      </span>
                      <p className="text-[11px] text-slate-700 dark:text-slate-200 font-medium">
                        {rep.committeeBn}
                      </p>
                    </div>
                  )}

                  <div className="pt-1 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      {language === 'bn' ? 'কার্যালয়ের ঠিকানা:' : 'Office Address:'}
                    </span>
                    <p className="text-[11px] text-slate-500">
                      {language === 'bn' ? rep.officeAddressBn : rep.officeAddressEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Call, SMS, Email, Copy */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center gap-2">
                  {/* Call Direct */}
                  <a
                    href={`tel:${rep.phone}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition active:scale-95"
                    title={language === 'bn' ? 'সরাসরি কল করুন' : 'Call Direct'}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{rep.phone}</span>
                  </a>

                  {/* SMS Shortcut */}
                  <a
                    href={`sms:${rep.phone}`}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition"
                    title={language === 'bn' ? 'এসএমএস পাঠান' : 'Send SMS'}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                    <span>SMS</span>
                  </a>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(rep.id, `${rep.nameBn} - ${rep.phone}`)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
                    title="Copy info"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {rep.email && (
                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
                    <span className="flex items-center gap-1 truncate">
                      <Mail className="w-3 h-3 text-slate-400" />
                      <a href={`mailto:${rep.email}`} className="hover:underline truncate">
                        {rep.email}
                      </a>
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">
                      যাচাইকৃত
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
