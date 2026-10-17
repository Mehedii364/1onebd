import React, { useState } from 'react';
import {
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  Shield,
  FileText,
} from 'lucide-react';
import { GOV_AGENCIES } from '../data/bangladeshData';
import { GovAgency, Language } from '../types';

interface GovernmentDirectoryProps {
  language: Language;
}

export const GovernmentDirectory: React.FC<GovernmentDirectoryProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredAgencies = GOV_AGENCIES.filter((agency) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      agency.nameBn.toLowerCase().includes(q) ||
      agency.nameEn.toLowerCase().includes(q) ||
      agency.shortCode.toLowerCase().includes(q) ||
      agency.parentMinistryBn.toLowerCase().includes(q) ||
      agency.parentMinistryEn.toLowerCase().includes(q);

    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Directory Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'সরকারি দপ্তর ও প্রশাসন' : 'Government Directory'}</span>
              <span>·</span>
              <span>{GOV_AGENCIES.length} {language === 'bn' ? 'টি প্রধান অধিদপ্তর ও কমিশন' : 'Directorates & Commissions'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'মন্ত্রণালয়, অধিদপ্তর ও সরকারি সংস্থা ডিরেক্টরি' : 'Ministries, Directorates & Statutory Agencies'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              {language === 'bn'
                ? 'সরাসরি অফিশিয়াল ওয়েবসাইট, সিটিজেন চার্টার, যোগাযোগের ঠিকানা ও জাতীয় হটলাইনসমূহ।'
                : 'Direct official portals, citizen charters, contact physical addresses, and verified helpdesk lines.'}
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'bn' ? 'সংস্থা বা মন্ত্রণালয় লিখুন...' : 'Search agency or ministry...'}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>
      </div>

      {/* Agencies Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredAgencies.map((agency) => (
          <div
            key={agency.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {agency.shortCode}
                </span>
              </div>

              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-3">
                {language === 'bn' ? agency.nameBn : agency.nameEn}
              </h3>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium mt-0.5">
                {language === 'bn' ? agency.parentMinistryBn : agency.parentMinistryEn}
              </p>

              {/* Contact Details */}
              <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{language === 'bn' ? agency.addressBn : agency.addressEn}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{agency.hotline}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{agency.email}</span>
                  </div>
                </div>
              </div>

              {/* Services List preview */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                  {language === 'bn' ? 'প্রধান নাগরিক সেবাসমূহ:' : 'Key Services Provided:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(language === 'bn' ? agency.servicesOfferedBn : agency.servicesOfferedEn).map(
                    (svc, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[11px] bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300"
                      >
                        {svc}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Links Footer */}
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              {agency.citizenCharterUrl ? (
                <a
                  href={agency.citizenCharterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-slate-500 hover:text-emerald-600 flex items-center gap-1"
                >
                  <FileText className="w-3 h-3" />
                  <span>{language === 'bn' ? 'সিটিজেন চার্টার' : 'Citizen Charter'}</span>
                </a>
              ) : (
                <span className="text-[10px] text-slate-400">
                  {language === 'bn' ? 'যাচাইকৃত প্রোফাইল' : 'Verified Agency'}
                </span>
              )}

              <a
                href={agency.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold rounded-lg transition"
              >
                <span>{language === 'bn' ? 'অফিশিয়াল পোর্টাল' : 'Official Portal'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
