import React, { useState } from 'react';
import {
  Award,
  Users,
  Briefcase,
  GraduationCap,
  Plus,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { FamilyOrganizerItem } from '../../types/extendedPlatform';
import { Language } from '../../types';

interface OpportunityMatchViewProps {
  language: Language;
  feature: 'oppmatch' | 'family';
}

export const OpportunityMatchView: React.FC<OpportunityMatchViewProps> = ({
  language,
  feature,
}) => {
  // Opp match state
  const [eduLevel, setEduLevel] = useState<'hsc' | 'graduate' | 'postgraduate' | 'diploma'>('graduate');
  const [district, setDistrict] = useState<string>('ঢাকা');
  const [interest, setInterest] = useState<'it_coding' | 'banking_finance' | 'civil_service' | 'freelancing' | 'agriculture'>('it_coding');

  const matches = extendedPlatformService.matchOpportunities({
    educationLevel: eduLevel,
    preferredDistrict: district,
    careerInterest: interest,
  });

  // Family state
  const [familyList, setFamilyList] = useState<FamilyOrganizerItem[]>(() =>
    extendedPlatformService.getFamilyOrganizer()
  );
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('পিতা');
  const [nidOrBrn, setNidOrBrn] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [renewalNotice, setRenewalNotice] = useState('এনআইডি স্মার্ট কার্ড হালনাগাদ');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const added = extendedPlatformService.addFamilyMember({
      memberName: name.trim(),
      relationBn: relationship,
      nidOrBrn: nidOrBrn.trim() || 'প্রযোজ্য নয়',
      bloodGroup,
      upcomingRenewals: renewalNotice ? [renewalNotice] : ['এনআইডি হালনাগাদ ২০২৬'],
    });
    setFamilyList([...familyList, added]);
    setName('');
    setNidOrBrn('');
    setShowAddForm(false);
  };

  const handleDeleteMember = (id: string) => {
    extendedPlatformService.deleteFamilyMember(id);
    setFamilyList(familyList.filter((m) => m.id !== id));
  };

  if (feature === 'oppmatch') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'সুযোগ ম্যাচিং ইঞ্জিন (Opportunity Match)' : 'Opportunity Match Engine'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আপনার শিক্ষাগত যোগ্যতা, জেলা ও পছন্দের ভিত্তিতে সরকারি প্রশিক্ষণ, বৃত্তি ও ক্যারিয়ার সুযোগ ফিল্টার করুন।'
                  : 'Filter verified government training, scholarships, and career programs tailored to your profile.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'শিক্ষাগত যোগ্যতা' : 'Education Level'}
              </label>
              <select
                value={eduLevel}
                onChange={(e) => setEduLevel(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                <option value="hsc">এইচএসসি / আলিম (HSC)</option>
                <option value="diploma">পলিটেকনিক ডিপ্লোমা (Diploma)</option>
                <option value="graduate">স্নাতক / অনার্স (Graduate)</option>
                <option value="postgraduate">মাস্টার্স (Postgraduate)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'বর্তমান জেলা' : 'District'}
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                <option value="ঢাকা">ঢাকা</option>
                <option value="চট্টগ্রাম">চট্টগ্রাম</option>
                <option value="রাজশাহী">রাজশাহী</option>
                <option value="খুলনা">খুলনা</option>
                <option value="সিলেট">সিলেট</option>
                <option value="বরিশাল">বরিশাল</option>
                <option value="রংপুর">রংপুর</option>
                <option value="ময়মনসিংহ">ময়মনসিংহ</option>
                <option value="গাইবান্ধা">গাইবান্ধা</option>
                <option value="বগুড়া">বগুড়া</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'আগ্রহের ক্ষেত্র' : 'Career Focus'}
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                <option value="it_coding">আইটি ও সফটওয়্যার (IT/Software)</option>
                <option value="freelancing">গ্লোবাল ফ্রিল্যান্সিং</option>
                <option value="civil_service">বিসিএস ও সরকারি চাকরি</option>
                <option value="banking_finance">ব্যাংকিং ও ফাইন্যান্স</option>
                <option value="agriculture">কৃষি ও ডেইরি উদ্যোক্তা</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results summary */}
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 text-xs text-emerald-950 dark:text-emerald-200">
          <span className="font-bold block text-sm mb-1">অ্যাডভাইজরি ও সুপারিশ:</span>
          <p>{matches.advisoryBn}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-600" />
              <span>প্রস্তাবিত প্রশিক্ষণ ও কোর্স ({matches.matchedCourses.length} টি)</span>
            </h3>
            <div className="space-y-2">
              {matches.matchedCourses.map((c, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{c}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800 font-bold">অনুমোদিত</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-purple-600" />
              <span>উপযুক্ত বৃত্তি ও সহায়তা ফান্ড ({matches.matchedScholarships.length} টি)</span>
            </h3>
            <div className="space-y-2">
              {matches.matchedScholarships.map((s, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{s}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-purple-100 text-purple-800 font-bold">ফুল ফান্ডেড</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Family Organizer Feature
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'পারিবারিক অর্গানাইজার (Family Organizer)' : 'Family Organizer'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'পরিবারের সদস্যদের এনআইডি, জন্মনিবন্ধন, রক্তের গ্রুপ ও জরুরি মেয়াদ ট্র্যাকিং। ১০০% লোকাল ব্রাউজারে সুরক্ষিত।'
                  : 'Manage family NIDs, birth certificates, blood groups, and renewal deadlines securely in browser.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'বাতিল' : 'নতুন সদস্য যোগ করুন'}</span>
          </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <form onSubmit={handleAddMember} className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">সদস্যের নাম *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">সম্পর্ক</label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="পিতা">পিতা (Father)</option>
                <option value="মাতা">মাতা (Mother)</option>
                <option value="স্বামী/স্ত্রী">স্বামী / স্ত্রী (Spouse)</option>
                <option value="সন্তান">সন্তান (Child)</option>
                <option value="ভাই/বোন">ভাই / বোন (Sibling)</option>
                <option value="অন্যান্য">অন্যান্য (Other)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">রক্তের গ্রুপ</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">এনআইডি বা জন্মনিবন্ধন নম্বর</label>
              <input
                type="text"
                value={nidOrBrn}
                onChange={(e) => setNidOrBrn(e.target.value)}
                placeholder="১০, ১৭ সংখ্যার এনআইডি বা বিআরএন"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">আসন্ন রিমাইন্ডার</label>
              <input
                type="text"
                value={renewalNotice}
                onChange={(e) => setRenewalNotice(e.target.value)}
                placeholder="যেমন: পাসপোর্ট নবায়ন ২০২৬"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div className="sm:col-span-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs transition"
              >
                সংরক্ষণ করুন
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Member Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {familyList.map((m) => (
          <div
            key={m.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{m.memberName}</h4>
                <span className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold">{m.relationBn}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                {m.bloodGroup}
              </span>
            </div>

            <div className="space-y-1.5 text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">এনআইডি/বিআরএন:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{m.nidOrBrn}</span>
              </div>
            </div>

            {m.upcomingRenewals && m.upcomingRenewals.length > 0 && (
              <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 text-[11px] text-amber-800 dark:text-amber-300">
                <span className="font-bold block">🔔 রিমাইন্ডার:</span>
                <span>{m.upcomingRenewals.join(', ')}</span>
              </div>
            )}

            <button
              onClick={() => handleDeleteMember(m.id)}
              className="text-rose-500 hover:text-rose-700 text-[11px] flex items-center gap-1 pt-1 opacity-80 hover:opacity-100 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>মুছে ফেলুন</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
