import React, { useState, useMemo } from 'react';
import {
  ShieldAlert,
  Search,
  Phone,
  PhoneCall,
  Copy,
  Check,
  Building2,
  MapPin,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  Radio,
  MessageSquare,
  X,
} from 'lucide-react';
import { Language } from '../types';
import { POLICE_STATION_CONTACTS, PoliceStationContact } from '../data/policeDirectoryData';

interface PoliceDirectoryProps {
  language: Language;
  initialSearchQuery?: string;
  onNavigateToCivic?: (locationContext?: { districtBn?: string; upazilaBn?: string; landmarkBn?: string }) => void;
  onNavigateToDrafts?: () => void;
  onNavigateToEmergency?: () => void;
}

export const PoliceDirectory: React.FC<PoliceDirectoryProps> = ({
  language,
  initialSearchQuery = '',
  onNavigateToCivic,
  onNavigateToDrafts,
  onNavigateToEmergency,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [activeZone, setActiveZone] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialSearchQuery) {
      setSearchQuery(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  const allDistricts = useMemo(() => {
    const set = new Set<string>();
    POLICE_STATION_CONTACTS.forEach((c) => {
      if (c.districtBn) set.add(c.districtBn);
    });
    return Array.from(set).sort();
  }, []);

  const zones = [
    { id: 'all', labelBn: 'সকল থানা', labelEn: 'All Stations' },
    { id: 'dmp', labelBn: 'ডিএমপি ঢাকা', labelEn: 'DMP Dhaka' },
    { id: 'cmp', labelBn: 'সিএমপি চট্টগ্রাম', labelEn: 'CMP Chattogram' },
    { id: 'kmp', labelBn: 'কেএমপি খুলনা', labelEn: 'KMP Khulna' },
    { id: 'rmp', labelBn: 'আরএমপি রাজশাহী', labelEn: 'RMP Rajshahi' },
    { id: 'dhaka', labelBn: 'ঢাকা বিভাগ', labelEn: 'Dhaka Div' },
    { id: 'chattogram', labelBn: 'চট্টগ্রাম বিভাগ', labelEn: 'Chattogram Div' },
    { id: 'rajshahi', labelBn: 'রাজশাহী বিভাগ', labelEn: 'Rajshahi Div' },
    { id: 'rangpur', labelBn: 'রংপুর বিভাগ', labelEn: 'Rangpur Div' },
    { id: 'khulna', labelBn: 'খুলনা বিভাগ', labelEn: 'Khulna Div' },
    { id: 'barishal', labelBn: 'বরিশাল বিভাগ', labelEn: 'Barishal Div' },
    { id: 'sylhet', labelBn: 'সিলেট বিভাগ', labelEn: 'Sylhet Div' },
  ];

  const handleCopyNumber = (contact: PoliceStationContact) => {
    navigator.clipboard.writeText(contact.phone);
    setCopiedId(contact.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const filteredStations = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return POLICE_STATION_CONTACTS.filter((station) => {
      // Zone filter
      if (activeZone !== 'all' && station.zoneCode !== activeZone) {
        return false;
      }

      // District filter
      if (selectedDistrict !== 'all' && station.districtBn !== selectedDistrict) {
        return false;
      }

      // Search query
      if (q) {
        const matchNameBn = station.stationBn.toLowerCase().includes(q);
        const matchNameEn = station.stationEn.toLowerCase().includes(q);
        const matchDesig = station.designationBn.toLowerCase().includes(q);
        const matchPhone = station.phone.includes(q);
        const matchDistrict =
          station.districtBn.toLowerCase().includes(q) ||
          station.districtEn.toLowerCase().includes(q);
        const matchZone =
          station.divisionOrZoneBn.toLowerCase().includes(q) ||
          station.divisionOrZoneEn.toLowerCase().includes(q);

        return matchNameBn || matchNameEn || matchDesig || matchPhone || matchDistrict || matchZone;
      }

      return true;
    });
  }, [searchQuery, activeZone, selectedDistrict]);

  return (
    <div className="space-y-6">
      {/* Top Banner: Police Emergency & Info */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white p-6 shadow-md border border-blue-800/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-2 border border-blue-400/30">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>{language === 'bn' ? 'বাংলাদেশ পুলিশ অফিশিয়াল ডিরেক্টরি' : 'Official Bangladesh Police Directory'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {language === 'bn' ? 'সকল থানার ওসির সরকারি মোবাইল নম্বর' : 'OC Official Mobile Contacts of All Police Stations'}
            </h1>
            <p className="text-xs sm:text-sm text-blue-200/90 mt-1.5 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'ডিএমপি ঢাকা, সিএমপি চট্টগ্রাম, কেএমপি খুলনা, আরএমপি রাজশাহীসহ সারা দেশের সকল থানার ভারপ্রাপ্ত কর্মকর্তার (ওসি) সরকারি নম্বর। জরুরি মুহূর্তে সরাসরি কল করুন।'
                : 'Verified official government mobile phone directory of Officers-in-Charge (OC) for all police stations across metropolitan and divisional zones.'}
            </p>
          </div>

          {/* Quick Emergency 999 Call Box */}
          <div className="flex items-center gap-3 bg-red-950/80 border border-red-500/40 p-4 rounded-xl shrink-0">
            <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center shrink-0 animate-pulse">
              <Radio className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-[11px] text-red-200 font-bold uppercase tracking-wider">
                {language === 'bn' ? 'জাতীয় জরুরি হেল্পলাইন' : 'National Emergency'}
              </div>
              <a
                href="tel:999"
                className="text-2xl font-black text-white hover:text-red-300 flex items-center gap-1.5 transition"
              >
                <span>৯৯৯ (999)</span>
                <PhoneCall className="w-4 h-4 text-red-400 inline" />
              </a>
              <div className="text-[10px] text-red-300/80">
                {language === 'bn' ? '২৪ ঘণ্টা সম্পূর্ণ ফ্রি কল' : '24/7 Toll-Free Immediate Help'}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Cross-Navigation Bar */}
        <div className="mt-4 pt-3 border-t border-blue-800/60 flex flex-wrap items-center gap-2.5 text-xs">
          {onNavigateToDrafts && (
            <button
              onClick={onNavigateToDrafts}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition"
            >
              <span>📝</span>
              <span>{language === 'bn' ? 'মোবাইল / এনআইডি হারানোর জিডি ড্রাফটার' : 'Lost Mobile / NID GD Drafter'}</span>
            </button>
          )}

          {onNavigateToEmergency && (
            <button
              onClick={onNavigateToEmergency}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/60 hover:bg-red-600/80 text-white font-semibold transition"
            >
              <span>🚨</span>
              <span>{language === 'bn' ? 'জরুরি লাইভ এসওএস ও ১৬টি হটলাইন' : 'Live SOS SMS & 16 Hotlines'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Search and Filter Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        {/* Search Input Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'থানার নাম (যেমন: রমনা, ধানমন্ডি, সাভার, কোতয়ালী), জেলা বা নম্বর দিয়ে খুঁজুন...'
                  : 'Search by station name (e.g. Ramna, Savar, Kotwali), district, or phone...'
              }
              className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="text-xs font-semibold text-slate-500 shrink-0 bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
            {language === 'bn' ? 'মোট থানা:' : 'Found:'}{' '}
            <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">
              {filteredStations.length}
            </span>
          </div>
        </div>

        {/* District Selector & Zone Filter Chips */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold shrink-0">
              {language === 'bn' ? 'জেলা ভিত্তিক ফিল্টার:' : 'Filter District:'}
            </span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">{language === 'bn' ? '-- সকল জেলা --' : '-- All Districts --'}</option>
              {allDistricts.map((d) => (
                <option key={d} value={d}>
                  {d} {language === 'bn' ? 'জেলা' : ''}
                </option>
              ))}
            </select>

            {selectedDistrict !== 'all' && (
              <button
                onClick={() => setSelectedDistrict('all')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                {language === 'bn' ? 'রিসেট' : 'Reset'}
              </button>
            )}
          </div>

          {/* Zone Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            {zones.map((zone) => {
              const isActive = activeZone === zone.id;
              return (
                <button
                  key={zone.id}
                  onClick={() => setActiveZone(zone.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {language === 'bn' ? zone.labelBn : zone.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Police Stations Grid */}
      {filteredStations.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            {language === 'bn' ? 'কোনো থানা পাওয়া যায়নি' : 'No Police Station Found'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {language === 'bn'
              ? 'অনুগ্রহ করে অনুসন্ধানের শব্দ পরিবর্তন করে চেষ্টা করুন অথবা ওপরের ফিল্টার থেকে "সকল থানা" নির্বাচন করুন।'
              : 'Please refine your search query or clear the filter to see all stations.'}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveZone('all');
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition"
          >
            {language === 'bn' ? 'অনুসন্ধান রিসেট করুন' : 'Reset Search'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredStations.map((contact) => {
            const isCopied = copiedId === contact.id;
            return (
              <div
                key={contact.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-700 rounded-2xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  {/* Card Header: Zone badge & District */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                      {language === 'bn' ? contact.divisionOrZoneBn : contact.divisionOrZoneEn}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{language === 'bn' ? contact.districtBn : contact.districtEn}</span>
                    </span>
                  </div>

                  {/* Station Name & OC Designation */}
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {language === 'bn' ? contact.stationBn : contact.stationEn} {language === 'bn' && !contact.stationBn.includes('থানা') ? 'থানা' : ''}
                  </h3>
                  <div className="text-xs text-slate-500 font-semibold mt-0.5">
                    {language === 'bn' ? contact.designationBn : contact.designationEn}
                  </div>
                </div>

                {/* Contact Phone & Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${contact.phone}`}
                    title={
                      language === 'bn'
                        ? `${contact.stationBn} থানার ওসিকে সরাসরি কল করুন (${contact.phone})`
                        : `Call OC of ${contact.stationEn} directly (${contact.phone})`
                    }
                    className="flex items-center gap-1.5 font-mono font-bold text-sm text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 group/phone transition-colors focus:outline-none focus:underline"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600 group-hover/phone:scale-110 transition-transform" />
                    <span className="underline decoration-dotted underline-offset-4 hover:decoration-solid">
                      {contact.phone}
                    </span>
                  </a>

                  <div className="flex items-center gap-1.5">
                    {/* Copy Button */}
                    <button
                      onClick={() => handleCopyNumber(contact)}
                      title={language === 'bn' ? 'নম্বর কপি করুন' : 'Copy Number'}
                      aria-label={language === 'bn' ? 'ফোন নম্বর কপি করুন' : 'Copy phone number'}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {/* SMS Shortcut Button */}
                    <a
                      href={`sms:${contact.phone}`}
                      title={
                        language === 'bn'
                          ? `${contact.phone} নম্বরে সরাসরি এসএমএস (SMS) পাঠান`
                          : `Send SMS to ${contact.phone}`
                      }
                      aria-label={
                        language === 'bn'
                          ? `${contact.phone} নম্বরে এসএমএস পাঠান`
                          : `Send SMS to ${contact.phone}`
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs shadow-sm hover:shadow transition"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'এসএমএস' : 'SMS'}</span>
                    </a>

                    {/* Direct Call Button */}
                    <a
                      href={`tel:${contact.phone}`}
                      title={language === 'bn' ? `${contact.phone} নম্বরে সরাসরি কল করুন` : `Call ${contact.phone} directly`}
                      aria-label={language === 'bn' ? `${contact.phone} নম্বরে সরাসরি কল করুন` : `Call ${contact.phone} directly`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs shadow-sm hover:shadow transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'কল করুন' : 'Call'}</span>
                    </a>
                  </div>
                </div>

                {onNavigateToCivic && (
                  <button
                    onClick={() =>
                      onNavigateToCivic({
                        districtBn: contact.districtBn,
                        upazilaBn: contact.stationBn,
                        landmarkBn: `${contact.stationBn} থানা এলাকা`,
                      })
                    }
                    className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between w-full text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition"
                  >
                    <span className="flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 text-rose-500" />
                      <span>{language === 'bn' ? 'এই থানার এলাকায় নাগরিক সমস্যার অভিযোগ জানান' : 'Report Civic Grievance in this Area'}</span>
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Emergency Disclaimer & Guide */}
      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-blue-600" />
          <span>{language === 'bn' ? 'জরুরি নির্দেশনা ও সেবা সতর্কতা:' : 'Emergency Instructions & Advice:'}</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-slate-500 dark:text-slate-400 pl-1">
          <li>
            {language === 'bn' ? (
              <>
                যেকোনো তাৎক্ষণিক পুলিশ সহায়তা, দুর্ঘটনা, অগ্নিদুর্ঘটনা বা অ্যাম্বুলেন্সের জন্য সবার আগে{' '}
                <a href="tel:999" className="font-bold text-red-600 dark:text-red-400 underline hover:text-red-700">
                  ৯৯৯
                </a>{' '}
                নম্বরে কল করুন।
              </>
            ) : (
              <>
                For immediate emergencies, fire, medical or crime in progress, dial{' '}
                <a href="tel:999" className="font-bold text-red-600 dark:text-red-400 underline hover:text-red-700">
                  999
                </a>{' '}
                directly.
              </>
            )}
          </li>
          <li>{language === 'bn' ? 'প্রদত্ত নম্বরসমূহ সংশ্লিষ্ট থানার ভারপ্রাপ্ত কর্মকর্তা (ওসি)-এর অফিশিয়াল সরকারি সরকারি মোবাইল নম্বর।' : 'These contacts are official designated government mobile phones assigned to the Officers-in-Charge.'}</li>
          <li>{language === 'bn' ? 'অনলাইন জিডি (GD) করার জন্য বাংলাদেশ পুলিশের অফিসিয়াল অ্যাপ "Online GD" অথবা gd.police.gov.bd ব্যবহার করুন।' : 'For online General Diary, visit the official portal at gd.police.gov.bd or download the Online GD mobile app.'}</li>
        </ul>
      </div>
    </div>
  );
};
