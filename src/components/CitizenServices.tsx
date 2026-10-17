import React, { useId, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Building,
  Check,
  CheckCircle2,
  CheckSquare,
  Clock,
  Coins,
  Copy,
  ExternalLink,
  FileCheck2,
  FileText,
  Filter,
  Flag,
  Globe,
  HelpCircle,
  MapPin,
  PhoneCall,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import { CITIZEN_SERVICES } from '../data/bangladeshData';
import { CitizenService, Language, ServiceCategory } from '../types';

interface CitizenServicesProps {
  language: Language;
  onOpenCorrection: (entityType: string, entityTitle: string) => void;
}

export const CitizenServices: React.FC<CitizenServicesProps> = ({
  language,
  onOpenCorrection,
}) => {
  const [activeMainTab, setActiveMainTab] = useState<
    'all-services' | 'where-to-get' | 'doc-checklist' | 'hotlines'
  >('all-services');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [feeFilter, setFeeFilter] = useState<'all' | 'free' | 'online' | 'bookmarked'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeService, setActiveService] = useState<CitizenService | null>(null);
  const [selectedChecklistServiceId, setSelectedChecklistServiceId] = useState<string>(
    CITIZEN_SERVICES[0]?.id || 'nid-correction-reissue'
  );
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const checklistSelectId = useId();

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('onebd_bookmarked_services');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter((item) => item !== id)
      : [...bookmarkedIds, id];
    setBookmarkedIds(updated);
    try {
      localStorage.setItem('onebd_bookmarked_services', JSON.stringify(updated));
    } catch {}
  };

  const toggleDocCheck = (docKey: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docKey]: !prev[docKey],
    }));
  };

  const categories: { id: ServiceCategory | 'all'; labelBn: string; labelEn: string }[] = [
    { id: 'all', labelBn: 'সকল সেবা', labelEn: 'All Services' },
    { id: 'nid', labelBn: 'এনআইডি ও পরিচয়', labelEn: 'NID & Identity' },
    { id: 'passport', labelBn: 'ই-পাসপোর্ট', labelEn: 'e-Passport' },
    { id: 'birth_death', labelBn: 'জন্ম-মৃত্যু নিবন্ধন', labelEn: 'Birth & Death' },
    { id: 'land', labelBn: 'ভূমি ও খাজনা', labelEn: 'Land & Khajna' },
    { id: 'tax_revenue', labelBn: 'আয়কর ও টিআইএন', labelEn: 'Tax & e-TIN' },
    { id: 'pension', labelBn: 'সর্বজনীন পেনশন', labelEn: 'Universal Pension' },
    { id: 'transport', labelBn: 'বিআরটিএ ও লাইসেন্স', labelEn: 'BRTA & Transport' },
    { id: 'police_security', labelBn: 'পুলিশ ও অনলাইন জিডি', labelEn: 'Police & Online GD' },
    { id: 'business', labelBn: 'ট্রেড লাইসেন্স ও RJSC', labelEn: 'Business & RJSC' },
    { id: 'education', labelBn: 'শিক্ষা ও বোর্ড সেবা', labelEn: 'Education & Board' },
    { id: 'healthcare', labelBn: 'স্বাস্থ্য ও টিকাদান (EPI)', labelEn: 'Healthcare & EPI' },
    { id: 'agriculture', labelBn: 'কৃষি ও স্মার্ট কার্ড', labelEn: 'Agriculture & Subsidy' },
    { id: 'legal_aid', labelBn: 'আইনি সহায়তা (১৬৪৩০)', labelEn: 'National Legal Aid' },
    { id: 'freedom_fighter', labelBn: 'মুক্তিযোদ্ধা ভাতা ও সনদ', labelEn: 'Freedom Fighter' },
    { id: 'postal_financial', labelBn: 'সঞ্চয়পত্র ও ডাক বিভাগ', labelEn: 'Savings & Postal' },
    { id: 'telecom_cyber', labelBn: 'মোবাইল IMEI ও সাইবার', labelEn: 'NEIR & Cyber' },
    { id: 'utility', labelBn: 'ওয়াসা ও বিদ্যুৎ', labelEn: 'WASA & Electricity' },
    { id: 'social_welfare', labelBn: 'সামাজিক নিরাপত্তা ভাতা', labelEn: 'Social Welfare' },
    { id: 'overseas_employment', labelBn: 'প্রবাসী কল্যাণ ও BMET', labelEn: 'Overseas & BMET' },
    { id: 'recruitment', labelBn: 'সরকারি নিয়োগ (BPSC)', labelEn: 'Govt Jobs & BPSC' },
    { id: 'tenders', labelBn: 'ই-জিপি সরকারি টেন্ডার', labelEn: 'e-GP Tenders' },
  ];

  // Filtering services
  const filteredServices = CITIZEN_SERVICES.filter((svc) => {
    const matchesCat = selectedCategory === 'all' || svc.category === selectedCategory;

    let matchesFee = true;
    if (feeFilter === 'free') {
      matchesFee =
        svc.officialFeeBn.includes('বিনামূল্যে') ||
        svc.officialFeeBn.includes('০ টাকা') ||
        svc.officialFeeEn.toLowerCase().includes('free') ||
        svc.officialFeeEn.includes('0');
    } else if (feeFilter === 'online') {
      matchesFee = !!svc.officialPortalUrl;
    } else if (feeFilter === 'bookmarked') {
      matchesFee = bookmarkedIds.includes(svc.id);
    }

    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      svc.nameBn.toLowerCase().includes(q) ||
      svc.nameEn.toLowerCase().includes(q) ||
      svc.agencyBn.toLowerCase().includes(q) ||
      svc.agencyEn.toLowerCase().includes(q) ||
      svc.descriptionBn.toLowerCase().includes(q) ||
      svc.descriptionEn.toLowerCase().includes(q) ||
      svc.whereObtainedBn.toLowerCase().includes(q) ||
      svc.whereObtainedEn.toLowerCase().includes(q) ||
      svc.documentsBn.some((d) => d.toLowerCase().includes(q)) ||
      svc.documentsEn.some((d) => d.toLowerCase().includes(q));

    return matchesCat && matchesFee && matchesQuery;
  });

  // Active service for checklist generator tab
  const checklistService =
    CITIZEN_SERVICES.find((s) => s.id === selectedChecklistServiceId) || CITIZEN_SERVICES[0];

  const handleCopyChecklist = () => {
    if (!checklistService) return;
    const title = language === 'bn' ? checklistService.nameBn : checklistService.nameEn;
    const agency = language === 'bn' ? checklistService.agencyBn : checklistService.agencyEn;
    const where = language === 'bn' ? checklistService.whereObtainedBn : checklistService.whereObtainedEn;
    const fee = language === 'bn' ? checklistService.officialFeeBn : checklistService.officialFeeEn;
    const timeline = language === 'bn' ? checklistService.officialTimelineBn : checklistService.officialTimelineEn;
    const docs = language === 'bn' ? checklistService.documentsBn : checklistService.documentsEn;

    const text = `ONEBD — প্রয়োজনীয় কাগজপত্র ও সেবা গাইড
------------------------------------------
সেবা: ${title}
কর্তৃপক্ষ: ${agency}
কোথায় পাওয়া যাবে: ${where}
সরকারি ফি: ${fee}
সময়সীমা: ${timeline}
সরকারি পোর্টাল: ${checklistService.officialPortalUrl}
হেল্পলাইন: ${checklistService.helpline}

প্রয়োজনীয় কাগজপত্র:
${docs.map((d, i) => `[ ] ${i + 1}. ${d}`).join('\n')}

উৎস: ONEBD নাগরিক সেবা প্ল্যাটফর্ম (https://onebd.gov.bd)`;

    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handlePrintChecklist = () => {
    window.print();
  };

  // Office Directory Structure (Where to get which service)
  const officeHubs = [
    {
      id: 'udc',
      titleBn: 'ইউনিয়ন ডিজিটাল সেন্টার (UDC) ও পৌর ডিজিটাল সেন্টার',
      titleEn: 'Union Digital Center (UDC) & Pourashava Digital Center',
      tagBn: 'তৃণমূল পর্যায়ে প্রতিটি ইউনিয়ন পরিষদে অবস্থিত',
      tagEn: 'Located at every Union Parishad in Bangladesh',
      servicesBn: [
        'অনলাইন জন্ম ও মৃত্যু নিবন্ধন আবেদন',
        'ই-নামজারি ও জমির খতিয়ান (পর্চা) আবেদন',
        'সর্বজনীন পেনশন স্কিম নিবন্ধন ও সহায়তা',
        'নাগরিক সনদ, ওয়ারিশন সনদ ও প্রত্যয়ন আবেদন',
        'কৃষি ও স্বাস্থ্য পরামর্শ প্রাপ্তি',
      ],
      servicesEn: [
        'Online Birth & Death Registration',
        'e-Mutation & Khatian Application',
        'Universal Pension Registration',
        'Citizenship & Inheritance Certificate',
        'Agriculture & Health Consultation',
      ],
      bringDocsBn: 'মূল এনআইডি, মোবাইল নম্বর ও প্রয়োজনীয় দলিলের মূল কপি',
      bringDocsEn: 'Original NID, Mobile Phone, and original deeds/certificates',
    },
    {
      id: 'ac_land',
      titleBn: 'উপজেলা ভূমি অফিস ও সহকারী কমিশনার (ভূমি) কার্যালয়',
      titleEn: 'Upazila Land Office & Assistant Commissioner (Land)',
      tagBn: 'উপজেলা প্রশাসন কমপ্লেক্স',
      tagEn: 'Upazila Administrative Complex',
      servicesBn: [
        'ই-নামজারি (মিউটেশন) শুনানি ও অনুমোদন',
        'অনলাইন ভূমি উন্নয়ন কর (খাজনা) হোল্ডিং সংশোধন',
        'খাস জমি বন্দোবস্ত ও অর্পিত সম্পত্তি সংক্রান্ত সেবা',
        'জমির সীমানা নির্ধারণ ও মিসকেস নিষ্পত্তি',
      ],
      servicesEn: [
        'e-Mutation Hearing & Clearance',
        'Land Development Tax Holding Correction',
        'Khas Land Settlement',
        'Land Demarcation & Dispute Resolution',
      ],
      bringDocsBn: 'মূল ক্রয় দলিল, বায়া দলিল, পিঠ দলিল, সিএস/এসএ/আরএস খতিয়ান ও হালনাগাদ দাখিলা',
      bringDocsEn: 'Original Title Deed, Parent Deeds, CS/SA/RS Khatians, and updated Dakhila',
    },
    {
      id: 'election_office',
      titleBn: 'উপজেলা / থানা নির্বাচন কর্মকর্তার কার্যালয়',
      titleEn: 'Upazila / Thana Election Commission Office',
      tagBn: 'প্রত্যেক উপজেলা পরিষদ ও মেট্রোপলিটন থানা',
      tagEn: 'All Upazila Parishads & Metropolitan Thanas',
      servicesBn: [
        'নতুন ভোটার অন্তর্ভুক্তি ও বায়োমেট্রিক গ্রহণ',
        'এনআইডি নাম, বয়স ও পিতা-মাতার নাম জটিল সংশোধন',
        'হারানো এনআইডি দ্রুত রি-ইস্যু আবেদন যাচাই',
        'ভোটার এলাকা স্থানান্তর আবেদন',
      ],
      servicesEn: [
        'New Voter Enrollment & Biometrics',
        'Major NID Amendment & Hearing',
        'Lost NID Re-issue Verification',
        'Voter Area Transfer Application',
      ],
      bringDocsBn: 'এসএসসি সনদ, অনলাইন জন্ম সনদ, পিতা-মাতার এনআইডি ও মূল সার্টিফিকেট',
      bringDocsEn: 'SSC Certificate, Online Birth Certificate, Parents NIDs',
    },
    {
      id: 'passport_office',
      titleBn: 'আঞ্চলিক পাসপোর্ট অফিস (RPO)',
      titleEn: 'Regional Passport Office (RPO)',
      tagBn: 'সকল জেলা সদর ও বিভাগীয় শহরে অবস্থিত',
      tagEn: 'Located across all 64 district headquarters',
      servicesBn: [
        'ই-পাসপোর্টের বায়োমেট্রিক (১০ আঙুলের ছাপ, আইরিশ ও ছবি) গ্রহণ',
        'পুরোনো এমআরপি থেকে ই-পাসপোর্টে রূপান্তর',
        'জরুরি ও এক্সপ্রেস পাসপোর্ট ডেলিভারি',
        'অফিশিয়াল ও কূটনৈতিক পাসপোর্ট সেবা',
      ],
      servicesEn: [
        'e-Passport Biometric Capture (Fingerprints & Iris)',
        'MRP to e-Passport Conversion',
        'Express & Urgent Passport Delivery',
        'Official & Diplomatic Services',
      ],
      bringDocsBn: 'আবেদন সারসংক্ষেপ (Application Summary), পেমেন্ট স্লিপ, মূল এনআইডি/জন্ম সনদ ও পূর্বের পাসপোর্ট (যদি থাকে)',
      bringDocsEn: 'Application Summary, Bank Chalan Slip, Original NID/Birth Certificate, Previous Passport',
    },
    {
      id: 'police_station',
      titleBn: 'মডেল থানা ও মেট্রোপলিটন পুলিশ স্টেশন',
      titleEn: 'Model Thana & Police Station',
      tagBn: 'সংশ্লিষ্ট অধিক্ষেত্রাধীন থানা',
      tagEn: 'Jurisdictional police station',
      servicesBn: [
        'হারানো জিনিসের সাধারণ ডায়েরি (অনলাইন জিডি) যাচাই',
        'অনলাইন পুলিশ ক্লিয়ারেন্স সার্টিফিকেটের ফিজিক্যাল ভেরিফিকেশন',
        'আইনি সহায়তা ও জরুরি ফৌজদারি এজাহার (FIR)',
        'ভাড়াটিয়া নিবন্ধন ফরম জমা ও যাচাই',
      ],
      servicesEn: [
        'Lost Property General Diary (GD) Verification',
        'Police Clearance Certificate Inquiry',
        'Emergency Legal Assistance & FIR',
        'Tenant Verification Ledger',
      ],
      bringDocsBn: 'অনলাইন জিডি প্রিন্ট কপি, জাতীয় পরিচয়পত্র ও চালানের মূল কপি',
      bringDocsEn: 'Printed GD copy, National ID, Original Police Clearance Chalan',
    },
    {
      id: 'brta_circle',
      titleBn: 'বিআরটিএ সার্কেল অফিস (বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ)',
      titleEn: 'BRTA Circle Office (Road Transport Authority)',
      tagBn: 'প্রতিটি জেলা সদরের বিআরটিএ কমপ্লেক্স',
      tagEn: 'District BRTA transport complex',
      servicesBn: [
        'স্মার্ট কার্ড ড্রাইভিং লাইসেন্স বায়োমেট্রিক ও প্র্যাকটিক্যাল পরীক্ষা',
        'মোটরযান ডিজিটাল রেজিস্ট্রেশন ও নম্বর প্লেট সংযোজন',
        'ফিটনেস ও ট্যাক্স টোকেন নবায়ন',
        'মালিকানা বদল ও রুট পারমিট সেবা',
      ],
      servicesEn: [
        'Smart Driving License Biometrics & Driving Test',
        'Motor Vehicle Digital Registration & Retro-reflective Plate',
        'Fitness & Tax Token Renewal',
        'Vehicle Ownership Transfer',
      ],
      bringDocsBn: 'লার্নার কার্ড, মেডিকেল সার্টিফিকেট, এনআইডি ও ফি জমার রসিদ',
      bringDocsEn: 'Learner License, Medical Certificate, NID, and Bank Payment Receipt',
    },
    {
      id: 'tax_zone',
      titleBn: 'কর অঞ্চল ও সার্কেল অফিস (জাতীয় রাজস্ব বোর্ড - NBR)',
      titleEn: 'Taxes Zone & Circle Office (NBR)',
      tagBn: 'সকল জেলা ও বিভাগীয় রাজস্ব ভবন',
      tagEn: 'Divisional & District Revenue Complexes',
      servicesBn: [
        'ই-টিআইএন সংক্রান্ত অসঙ্গতি ও সার্কেল স্থানান্তর',
        'ম্যানুয়াল ও অনলাইন আয়কর রিটার্ন দাখিলের প্রত্যয়নপত্র সংগ্রহ',
        'কর নির্ধারণ ও ট্যাক্স ক্লিয়ারেন্স সার্টিফিকেট',
      ],
      servicesEn: [
        'e-TIN Circle Transfer & Rectification',
        'Income Tax Return Acknowledgment Slip',
        'Tax Assessment & Tax Clearance Certificate',
      ],
      bringDocsBn: '১২ ডিজিটের টিআইএন সনদ, ব্যাংক স্টেটমেন্ট, বেতন বিবরণী ও আয়ের প্রমাণক',
      bringDocsEn: '12-digit e-TIN Certificate, Bank Statement, Salary Statement & Assets Proof',
    },
    {
      id: 'health_complex',
      titleBn: 'উপজেলা স্বাস্থ্য কমপ্লেক্স ও ওয়ার্ড টিকাদান কেন্দ্র',
      titleEn: 'Upazila Health Complex & Ward Vaccination Centre',
      tagBn: 'উপজেলা ও ইউনিয়ন স্বাস্থ্য কাঠামো',
      tagEn: 'Primary and secondary public healthcare network',
      servicesBn: [
        'শিশুদের বিনামূল্যে ১০টি সংক্রামক রোগের ইপিআই টিকা ও ডিজিটাল কার্ড',
        'গর্ভবতী মায়েদের প্রসবপূর্ব ও প্রসবোত্তর সেবা (ANC/PNC)',
        'জরুরি চিকিৎসা ও বিনামূল্যে সরকারি ওষুধ প্রাপ্তি',
        'টেলিমেডিসিন সেবা ও স্বাস্থ্য বাতায়ন (১৬২৬৩)',
      ],
      servicesEn: [
        'Free childhood EPI Immunization against 10 diseases',
        'Maternal Healthcare (ANC/PNC)',
        'Emergency Treatment & Subsidized Medicine',
        'Telemedicine Services & Shastho Batayon 16263',
      ],
      bringDocsBn: 'শিশুর অনলাইন জন্ম সনদ ও পিতা-মাতার এনআইডি',
      bringDocsEn: 'Child Online Birth Certificate & Parents NID',
    },
  ];

  // Hotlines Directory
  const emergencyHotlines = [
    {
      number: '999',
      titleBn: 'জাতীয় জরুরি সেবা (পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স)',
      titleEn: 'National Emergency Service (Police, Fire & Ambulance)',
      descBn: 'যেকোনো জরুরি দুর্ঘটনা, অপরাধ, অগ্নিকাণ্ড বা তাৎক্ষণিক অ্যাম্বুলেন্স সহায়তায় টোল-ফ্রি ২৪ ঘণ্টা সেবা।',
      descEn: 'Toll-free 24/7 emergency dispatch for crime, accidents, fire, and medical ambulances.',
      badgeBn: '২৪ ঘণ্টা টোল-ফ্রি',
      badgeEn: '24/7 Toll-Free',
      color: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border-red-200 dark:border-red-900',
    },
    {
      number: '333',
      titleBn: 'জাতীয় তথ্য ও নাগরিক সেবা বাতায়ন',
      titleEn: 'National Citizen Information Hotline (333)',
      descBn: 'সরকারি কর্মকর্তা-কর্মচারীদের যোগাযোগ, সামাজিক সমস্যা, সামাজিক নিরাপত্তা ভাতা ও তথ্য পরামর্শ।',
      descEn: 'Government directories, official guides, public grievances, and social welfare support.',
      badgeBn: '২৪ ঘণ্টা সেবা',
      badgeEn: '24/7 Service',
      color: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900',
    },
    {
      number: '105',
      titleBn: 'জাতীয় পরিচয় নিবন্ধন হেল্পলাইন (এনআইডি উইং)',
      titleEn: 'National ID Helpdesk (105)',
      descBn: 'এনআইডি সংশোধন, হারানো কার্ড, নতুন ভোটার অন্তর্ভুক্তি ও এনআইডি ওয়ালেট সংক্রান্ত তথ্য।',
      descEn: 'Inquiries regarding NID correction, smart card status, lost card reissue, and NID Wallet.',
      badgeBn: 'অফিস সময়ে',
      badgeEn: 'Office Hours',
      color: 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900',
    },
    {
      number: '16122',
      titleBn: 'ভূমি সেবা ও খাজনা কল সেন্টার (মিনিস্ট্রি অব ল্যান্ড)',
      titleEn: 'Land Service Hotline (16122)',
      descBn: 'অনলাইন ভূমি উন্নয়ন কর (খাজনা), ই-নামজারি, খতিয়ান সংগ্রহ ও ভূমি সংক্রান্ত আইনি তথ্য।',
      descEn: 'Guidance on Land Development Tax (LDTAX), e-Mutation, digital khatian, and deeds.',
      badgeBn: '২৪ ঘণ্টা সেবা',
      badgeEn: '24/7 Service',
      color: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900',
    },
    {
      number: '16430',
      titleBn: 'জাতীয় আইনগত সহায়তা (লিগ্যাল এইড)',
      titleEn: 'National Legal Aid Toll-Free Helpline (16430)',
      descBn: 'দরিদ্র ও বিচারপ্রার্থী নাগরিকদের জন্য সম্পূর্ণ সরকারি খরচে আইনজীবী ও আইনি পরামর্শ।',
      descEn: 'Free government legal aid consultation and panel lawyer assistance for insolvent citizens.',
      badgeBn: 'টোল-ফ্রি ২৪ ঘণ্টা',
      badgeEn: 'Toll-Free 24/7',
      color: 'bg-purple-50 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900',
    },
    {
      number: '109',
      titleBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ হেল্পলাইন',
      titleEn: 'Violence Against Women & Children Helpline (109)',
      descBn: 'বাল্যবিয়ে প্রতিরোধ, পারিবারিক সহিংসতা ও জরুরি আইনগত সুরক্ষায় সরাসরি সহায়তা।',
      descEn: 'Child marriage prevention, domestic violence rescue, and immediate legal protection.',
      badgeBn: 'টোল-ফ্রি ২৪ ঘণ্টা',
      badgeEn: 'Toll-Free 24/7',
      color: 'bg-pink-50 text-pink-800 dark:bg-pink-950/60 dark:text-pink-300 border-pink-200 dark:border-pink-900',
    },
    {
      number: '106',
      titleBn: 'দুর্নীতি দমন কমিশন (দুদক) হটলাইন',
      titleEn: 'Anti-Corruption Commission Helpline (106)',
      descBn: 'সরকারি দপ্তরে ঘুষ, অনিয়ম, দুর্নীতি ও অর্থ আত্মসাতের তথ্য সরাসরি দুদকে অবহিত করার কল সেন্টার।',
      descEn: 'Report corruption, bribery, illegal gratification, and public resource embezzlement.',
      badgeBn: 'টোল-ফ্রি',
      badgeEn: 'Toll-Free',
      color: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700',
    },
    {
      number: '16263',
      titleBn: 'স্বাস্থ্য বাতায়ন ও সরকারি টেলিমেডিসিন',
      titleEn: 'Shastho Batayon Healthcare (16263)',
      descBn: 'এমবিবিএস চিকিৎসকের সরাসরি স্বাস্থ্য পরামর্শ, অ্যাম্বুলেন্স তথ্য ও সরকারি হাসপাতালের ঠিকানা।',
      descEn: '24/7 certified MBBS doctor consultation, ambulance directory, and hospital referrals.',
      badgeBn: '২৪ ঘণ্টা সেবা',
      badgeEn: '24/7 Healthcare',
      color: 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200 dark:border-teal-900',
    },
    {
      number: '16123',
      titleBn: 'কৃষি কল সেন্টার (কৃষি মন্ত্রণালয়)',
      titleEn: 'Krishi Call Centre (16123)',
      descBn: 'ফসলের রোগবালাই, সার-কীটনাশক প্রয়োগ, মৎস্য চাষ ও প্রাণিসম্পদ বিষয়ে কৃষিবিদদের পরামর্শ।',
      descEn: 'Direct agricultural expert guidance on crop diseases, fertilizers, and livestock.',
      badgeBn: 'অফিস সময়ে',
      badgeEn: 'Office Hours',
      color: 'bg-lime-50 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300 border-lime-200 dark:border-lime-900',
    },
    {
      number: '100',
      titleBn: 'বিটিআরসি টেলিকম ও সাইবার হেল্পলাইন',
      titleEn: 'BTRC Telecom & Cyber Safety Helpline (100)',
      descBn: 'মোবাইল অপারেটরদের সেবা সংক্রান্ত অভিযোগ, নেটওয়ার্ক সমস্যা ও সাইবার অপরাধ প্রতিকার।',
      descEn: 'Telecom consumer dispute resolution, billing issues, and cyber harassment hotline.',
      badgeBn: 'টোল-ফ্রি',
      badgeEn: 'Toll-Free',
      color: 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-900',
    },
    {
      number: '1090',
      titleBn: 'দুর্যোগের আগাম সতর্কবার্তা ও আবহাওয়া (আইভিআর)',
      titleEn: 'Disaster Early Warning System (1090)',
      descBn: 'বন্যা, ঘূর্ণিঝড়, সাইক্লোন ও সমুদ্র সতর্কবার্তা জানার স্বয়ংক্রিয় টোল-ফ্রি আইভিআর সেবা।',
      descEn: 'Automated cyclone, flood, and sea storm warning IVR service operated by Ministry of Disaster.',
      badgeBn: 'টোল-ফ্রি ২৪ ঘণ্টা',
      badgeEn: 'Toll-Free 24/7',
      color: 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300 border-cyan-200 dark:border-cyan-900',
    },
    {
      number: '16575',
      titleBn: 'কেন্দ্রীয় ই-জিপি হেল্পডেস্ক (সরকারি টেন্ডার)',
      titleEn: 'Central e-GP Helpdesk (16575)',
      descBn: 'সরকারি ইলেকট্রনিক দরপত্র দাখিল, ঠিকাদার প্রোফাইল ও ই-জিপি টেকনিক্যাল সহায়তা।',
      descEn: 'Official technical helpdesk for government procurement bidders and registered suppliers.',
      badgeBn: 'অফিস সময়ে',
      badgeEn: 'Office Hours',
      color: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Super Hub Top Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'এক ঠিকানায় সকল সরকারি কার্যক্রম' : 'One Place for All Govt Services'}</span>
              <span>·</span>
              <span className="font-bold">{CITIZEN_SERVICES.length} {language === 'bn' ? 'টি যাচাইকৃত সেবা' : 'Verified Services'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'বাংলাদেশ নাগরিক সেবা ও সরকারি কার্যক্রম হাব' : 'Bangladesh Citizen Services & Government Hub'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'কোন সেবা কীভাবে ও কোথায় পাওয়া যাবে, কি কি কাগজপত্র লাগবে, সরকারি ফি কত এবং আবেদনের সরাসরি লিংক — সবকিছু এক নজরে।'
                : 'Verified guides on where and how to obtain public services, exact document checklists, statutory fees, and direct official portal links.'}
            </p>
          </div>

          {/* Quick Global Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'bn' ? 'সেবার নাম, কাগজপত্র বা অফিস খুঁজুন...' : 'Search service, documents, or office...'}
              className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 4 Core Pillars Navigation Tabs */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setActiveMainTab('all-services')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeMainTab === 'all-services'
                ? 'bg-[#006A4E] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{language === 'bn' ? 'সকল সরকারি সেবা' : 'All Services'}</span>
          </button>

          <button
            onClick={() => setActiveMainTab('where-to-get')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeMainTab === 'where-to-get'
                ? 'bg-[#006A4E] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>{language === 'bn' ? 'কোথায় পাওয়া যাবে?' : 'Where to Obtain'}</span>
          </button>

          <button
            onClick={() => setActiveMainTab('doc-checklist')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeMainTab === 'doc-checklist'
                ? 'bg-[#006A4E] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>{language === 'bn' ? 'কাগজপত্রের চেকলিস্ট' : 'Doc Checklist'}</span>
          </button>

          <button
            onClick={() => setActiveMainTab('hotlines')}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeMainTab === 'hotlines'
                ? 'bg-[#006A4E] text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>{language === 'bn' ? 'জরুরি হেল্পলাইন' : 'Hotlines'}</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: ALL CITIZEN SERVICES (ALL DIRECTORY) */}
      {/* ========================================================================= */}
      {activeMainTab === 'all-services' && (
        <div className="space-y-6">
          {/* Sub Filters Row */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
            {/* Quick Status Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-500 font-semibold mr-1 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" />
                  {language === 'bn' ? 'ফিল্টার:' : 'Filter:'}
                </span>

                <button
                  onClick={() => setFeeFilter('all')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition ${
                    feeFilter === 'all'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {language === 'bn' ? 'সকল সেবা' : 'All'}
                </button>

                <button
                  onClick={() => setFeeFilter('free')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition ${
                    feeFilter === 'free'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {language === 'bn' ? 'সম্পূর্ণ ফ্রি সেবা (০ টাকা)' : 'Free Services (BDT 0)'}
                </button>

                <button
                  onClick={() => setFeeFilter('online')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition ${
                    feeFilter === 'online'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {language === 'bn' ? 'অনলাইনে সরাসরি আবেদনযোগ্য' : 'Online Portals'}
                </button>

                <button
                  onClick={() => setFeeFilter('bookmarked')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1 ${
                    feeFilter === 'bookmarked'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  <Bookmark className="w-3 h-3 fill-current" />
                  <span>
                    {language === 'bn' ? 'বুকমার্ককৃত' : 'Bookmarked'} ({bookmarkedIds.length})
                  </span>
                </button>
              </div>

              <div className="text-slate-500 font-medium">
                {language === 'bn'
                  ? `মোট ${filteredServices.length} টি সেবা প্রদর্শিত হচ্ছে`
                  : `Showing ${filteredServices.length} services`}
              </div>
            </div>

            {/* Category Pills Slider */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 dark:border-slate-800 pt-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#006A4E] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {language === 'bn' ? cat.labelBn : cat.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((svc) => {
              const isSaved = bookmarkedIds.includes(svc.id);
              const isFree =
                svc.officialFeeBn.includes('বিনামূল্যে') ||
                svc.officialFeeBn.includes('০ টাকা') ||
                svc.officialFeeEn.toLowerCase().includes('free');

              return (
                <div
                  key={svc.id}
                  onClick={() => setActiveService(svc)}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition flex flex-col justify-between cursor-pointer relative"
                >
                  <div>
                    {/* Top Row: Agency + Category + Bookmark */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                          {language === 'bn' ? svc.categoryBn : svc.categoryEn}
                        </span>
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 line-clamp-1">
                          <Building className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                          <span>{language === 'bn' ? svc.agencyBn : svc.agencyEn}</span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => toggleBookmark(svc.id, e)}
                        className="text-slate-400 hover:text-amber-500 transition p-1"
                        title={isSaved ? 'Remove Bookmark' : 'Bookmark Service'}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`}
                        />
                      </button>
                    </div>

                    {/* Title */}
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white mt-2.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                      {language === 'bn' ? svc.nameBn : svc.nameEn}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {language === 'bn' ? svc.descriptionBn : svc.descriptionEn}
                    </p>

                    {/* Key Highlights: Where to Obtain & Documents Count */}
                    <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2 text-[11px]">
                      {/* Where obtained */}
                      <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="line-clamp-2 leading-tight">
                          <strong className="text-slate-900 dark:text-white mr-1">
                            {language === 'bn' ? 'কোথায় পাবেন:' : 'Where to Get:'}
                          </strong>
                          {language === 'bn' ? svc.whereObtainedBn : svc.whereObtainedEn}
                        </div>
                      </div>

                      {/* Documents Checklist Count */}
                      <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                          <span>
                            <strong>{svc.documentsBn.length}</strong>{' '}
                            {language === 'bn' ? 'টি প্রয়োজনীয় কাগজপত্র' : 'required documents'}
                          </span>
                        </span>
                        <span className="text-[10px] text-emerald-600 font-semibold">
                          {language === 'bn' ? 'চেকলিস্ট দেখুন' : 'View checklist'}
                        </span>
                      </div>

                      {/* Fee Badge */}
                      <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 pt-1">
                        <span className="flex items-center gap-1.5">
                          <Coins className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span className="line-clamp-1">
                            {language === 'bn' ? svc.officialFeeBn : svc.officialFeeEn}
                          </span>
                        </span>
                        {isFree && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            {language === 'bn' ? 'বিনামূল্যে' : 'FREE'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>{language === 'bn' ? 'আবেদন পদ্ধতি ও নিয়ম' : 'Step-by-Step Guide'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>

                    <span className="text-[10px] text-slate-400">
                      {language === 'bn' ? 'যাচাই:' : 'Verified:'} {svc.lastVerifiedDate}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                {language === 'bn' ? 'কোনো সেবা পাওয়া যায়নি' : 'No Services Found'}
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                {language === 'bn'
                  ? 'আপনার অনুসন্ধান শব্দ বা নির্বাচিত ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।'
                  : 'Try adjusting your search query or selecting a different category filter.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: WHERE TO OBTAIN SERVICES (OFFICE DIRECTORY & HUBS) */}
      {/* ========================================================================= */}
      {activeMainTab === 'where-to-get' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <span>
                {language === 'bn'
                  ? 'কোন সেবা কোথায় পাওয়া যাবে? (বাংলাদেশ সরকারি অফিস ও সেবাকেন্দ্র গাইড)'
                  : 'Where to Obtain Services: Bangladesh Public Office Directory'}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {language === 'bn'
                ? 'ইউনিয়ন ডিজিটাল সেন্টার থেকে শুরু করে জেলা প্রশাসকের কার্যালয় পর্যন্ত কোন দপ্তরে নাগরিকরা সরাসরি কী কী সেবা পাবেন এবং কী কী কাগজপত্র সঙ্গে নিতে হবে তার পূর্ণাঙ্গ তালিকা।'
                : 'Complete directory of services delivered at grassroots Union Digital Centers, Upazila offices, and District collectorates, with required physical documents.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {officeHubs.map((hub) => (
              <div
                key={hub.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-emerald-500/40 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                    <Building className="w-4 h-4 shrink-0" />
                    <span>{language === 'bn' ? hub.tagBn : hub.tagEn}</span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? hub.titleBn : hub.titleEn}
                  </h4>

                  {/* List of services obtained here */}
                  <div className="mt-3 space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      {language === 'bn' ? 'এখানে প্রদত্ত প্রধান সেবাসমূহ:' : 'Services Available Here:'}
                    </span>
                    <ul className="space-y-1.5 pl-1">
                      {(language === 'bn' ? hub.servicesBn : hub.servicesEn).map((svcItem, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{svcItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bring Documents */}
                  <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 rounded-xl text-xs text-amber-900 dark:text-amber-200">
                    <strong>{language === 'bn' ? 'সঙ্গে যা নেওয়া আবশ্যক:' : 'Documents to Bring:'}</strong>{' '}
                    {language === 'bn' ? hub.bringDocsBn : hub.bringDocsEn}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {language === 'bn' ? 'কার্যদিবস: রবিবার-বৃহস্পতিবার (সকাল ৯টা-বিকাল ৫টা)' : 'Sun - Thu (9:00 AM - 5:00 PM)'}
                  </span>
                  <button
                    onClick={() => {
                      setActiveMainTab('all-services');
                      setSearchQuery(hub.titleBn.split(' ')[0]);
                    }}
                    className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline"
                  >
                    {language === 'bn' ? 'সংশ্লিষ্ট সেবা দেখুন' : 'View Services'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: DOCUMENT CHECKLIST GENERATOR & PRINT */}
      {/* ========================================================================= */}
      {activeMainTab === 'doc-checklist' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-emerald-600" />
                  <span>
                    {language === 'bn'
                      ? 'প্রয়োজনীয় কাগজপত্র ডিজিটাল চেকলিস্ট ও প্রিন্টার'
                      : 'Interactive Document Checklist & Print Utility'}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {language === 'bn'
                    ? 'যেকোনো সেবা নির্বাচন করুন, প্রয়োজনীয় কাগজপত্র সংগ্রহ করেছেন কি না টিক দিন এবং সহজেই প্রিন্ট বা কপি করে সাথে রাখুন।'
                    : 'Select any service, tick off prepared documents, and print or copy a personalized checklist before visiting government offices.'}
                </p>
              </div>

              {/* Action Buttons: Copy & Print */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleCopyChecklist}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                >
                  {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedText ? (language === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (language === 'bn' ? 'চেকলিস্ট কপি করুন' : 'Copy Text')}</span>
                </button>

                <button
                  onClick={handlePrintChecklist}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-bold shadow-sm transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'চেকলিস্ট প্রিন্ট / সেভ করুন' : 'Print Checklist'}</span>
                </button>
              </div>
            </div>

            {/* Service Selector Dropdown */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <label htmlFor={checklistSelectId} className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {language === 'bn' ? '১. কাঙ্ক্ষিত সরকারি সেবাটি নির্বাচন করুন:' : '1. Select Target Citizen Service:'}
              </label>
              <select
                id={checklistSelectId}
                value={selectedChecklistServiceId}
                onChange={(e) => {
                  setSelectedChecklistServiceId(e.target.value);
                  setCheckedDocs({});
                }}
                className="w-full sm:w-auto min-w-[320px] px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-sm"
              >
                {CITIZEN_SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {language === 'bn' ? s.nameBn : s.nameEn} ({language === 'bn' ? s.categoryBn : s.categoryEn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Checklist Card */}
          {checklistService && (
            <div className="bg-white dark:bg-slate-900 border-2 border-emerald-500/30 rounded-2xl p-6 shadow-sm space-y-6">
              {/* Service Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <span>{language === 'bn' ? checklistService.agencyBn : checklistService.agencyEn}</span>
                    <span>·</span>
                    <span>{language === 'bn' ? checklistService.ministryBn : checklistService.ministryEn}</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {language === 'bn' ? checklistService.nameBn : checklistService.nameEn}
                  </h4>
                </div>

                <a
                  href={checklistService.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold shrink-0 hover:bg-emerald-100 transition"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'অফিশিয়াল পোর্টালে যান' : 'Official Portal'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Where Obtained Notice */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'bn' ? 'কোথায় পাওয়া যাবে (Where to Get):' : 'Where to Obtain:'}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                    {language === 'bn' ? checklistService.whereObtainedBn : checklistService.whereObtainedEn}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'bn' ? 'সরকারি ফি ও সময়সীমা:' : 'Statutory Fee & Timeline:'}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                    {language === 'bn' ? checklistService.officialFeeBn : checklistService.officialFeeEn} ·{' '}
                    {language === 'bn' ? checklistService.officialTimelineBn : checklistService.officialTimelineEn}
                  </p>
                </div>
              </div>

              {/* Interactive Checklist Items */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'bn' ? 'প্রয়োজনীয় কাগজপত্রের তালিকা (ক্লিক করে টিক দিন):' : 'Required Documents Checklist (Click to Tick):'}</span>
                  </h5>

                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {Object.values(checkedDocs).filter(Boolean).length} / {checklistService.documentsBn.length}{' '}
                    {language === 'bn' ? 'টি প্রস্তুত' : 'ready'}
                  </span>
                </div>

                <div className="space-y-2">
                  {(language === 'bn' ? checklistService.documentsBn : checklistService.documentsEn).map(
                    (doc, idx) => {
                      const docKey = `${checklistService.id}_doc_${idx}`;
                      const isChecked = !!checkedDocs[docKey];

                      return (
                        <div
                          key={idx}
                          onClick={() => toggleDocCheck(docKey)}
                          className={`p-3.5 rounded-xl border transition cursor-pointer flex items-start gap-3 ${
                            isChecked
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-950 dark:text-emerald-200'
                              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <button
                            type="button"
                            className="mt-0.5 text-emerald-600 shrink-0 focus:outline-none"
                          >
                            {isChecked ? (
                              <CheckSquare className="w-4 h-4 text-emerald-600 fill-emerald-100 dark:fill-emerald-900" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-400" />
                            )}
                          </button>

                          <div className="flex-1 text-xs sm:text-sm leading-relaxed">
                            <span className={isChecked ? 'line-through opacity-75' : ''}>{doc}</span>
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Document Preparation Tips */}
              {checklistService.documentTipsBn && checklistService.documentTipsBn.length > 0 && (
                <div className="p-4 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/50 rounded-xl space-y-2 text-xs text-sky-900 dark:text-sky-200">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-4 h-4 text-sky-600" />
                    <span>{language === 'bn' ? 'বিশেষ সতর্কতা ও কাগজপত্র প্রস্তুতের টিপস:' : 'Important Preparation Tips:'}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    {(language === 'bn' ? checklistService.documentTipsBn : checklistService.documentTipsEn || []).map(
                      (tip, tIdx) => (
                        <li key={tIdx}>{tip}</li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {/* Procedure Step-by-Step Walkthrough */}
              <div>
                <h5 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white mb-3">
                  {language === 'bn' ? 'আবেদনের ধারাবাহিক পদ্ধতি (Step-by-Step Procedure):' : 'Step-by-Step Application Procedure:'}
                </h5>

                <div className="space-y-2">
                  {(language === 'bn' ? checklistService.procedureStepsBn : checklistService.procedureStepsEn).map(
                    (step, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-700 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: OFFICIAL HOTLINES & EMERGENCY */}
      {/* ========================================================================= */}
      {activeMainTab === 'hotlines' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-emerald-600" />
              <span>
                {language === 'bn'
                  ? 'জরুরি সরকারি হটলাইন ও জাতীয় তথ্য বাতায়ন'
                  : 'Official Emergency Hotlines & Government Call Centers'}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'আইনশৃঙ্খলা, জরুরি স্বাস্থ্য, তথ্য বাতায়ন, আইনি সহায়তা, দুর্যোগ ও দুর্নীতির অভিযোগ দায়েরের অফিশিয়াল টোল-ফ্রি ও শর্টকোড নম্বর।'
                : 'Direct official call center shortcodes for emergency response, legal aid, healthcare, cyber harassment, and disaster warnings.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergencyHotlines.map((hl) => (
              <div
                key={hl.number}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-emerald-500/50 transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-2xl font-black font-mono text-emerald-700 dark:text-emerald-400 tracking-tight">
                      {hl.number}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${hl.color}`}>
                      {language === 'bn' ? hl.badgeBn : hl.badgeEn}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">
                    {language === 'bn' ? hl.titleBn : hl.titleEn}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {language === 'bn' ? hl.descBn : hl.descEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <a
                    href={`tel:${hl.number}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-bold shadow-sm transition"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'সরাসরি কল করুন' : 'Dial Now'}</span>
                  </a>

                  <span className="text-[11px] text-slate-400 font-mono">
                    {language === 'bn' ? 'শর্টকোড:' : 'Shortcode:'} {hl.number}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SERVICE DETAILED MODAL / INSPECTION SHEET */}
      {/* ========================================================================= */}
      {activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300">
                      {language === 'bn' ? activeService.categoryBn : activeService.categoryEn}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      {language === 'bn' ? 'অফিশিয়াল সরকারি সেবা' : 'Verified Service'}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                    {language === 'bn' ? activeService.nameBn : activeService.nameEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {language === 'bn' ? activeService.agencyBn : activeService.agencyEn} (
                    {language === 'bn' ? activeService.ministryBn : activeService.ministryEn})
                  </p>
                </div>

                <button
                  onClick={() => setActiveService(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
              {/* Disclaimer */}
              <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 rounded-xl text-amber-900 dark:text-amber-300 text-xs leading-relaxed flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>{language === 'bn' ? 'সতর্কীকরণ ও অফিশিয়াল তথ্য:' : 'Official Disclaimer:'}</strong>{' '}
                  {language === 'bn'
                    ? 'ONEBD একটি স্বাধীন নাগরিক তথ্য নির্দেশিকা প্ল্যাটফর্ম। মূল আবেদন, ফি প্রদান ও সনদ ইস্যু সংশ্লিষ্ট সরকারি কর্তৃপক্ষের অফিশিয়াল পোর্টালে অথবা শারীরিক দপ্তরে সম্পন্ন হবে।'
                    : 'ONEBD is an independent informational guide. Application filing, fee submission, and issuance take place on the official government agency server or designated physical office.'}
                </div>
              </div>

              {/* 1. সেবার বিবরণ (Description) */}
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 text-sm sm:text-base">
                  {language === 'bn' ? 'সেবার বিবরণ ও উদ্দেশ্য' : 'Description & Objective'}
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'bn' ? activeService.descriptionBn : activeService.descriptionEn}
                </p>
              </div>

              {/* 2. কোথায় পাওয়া যাবে (Where Obtained: Online + Physical Office) */}
              <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl space-y-3">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>{language === 'bn' ? 'সেবাটি কোথায় পাওয়া যাবে?' : 'Where to Obtain This Service'}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  {/* Online Portal */}
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-100 dark:border-slate-800">
                    <span className="block text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5" />
                      {language === 'bn' ? 'অনলাইন পোর্টাল:' : 'Online Portal:'}
                    </span>
                    <p className="font-semibold text-slate-900 dark:text-white mt-1">
                      {language === 'bn' ? activeService.whereObtainedBn : activeService.whereObtainedEn}
                    </p>
                    <a
                      href={activeService.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 font-bold hover:underline mt-2"
                    >
                      <span>{activeService.officialPortalUrl}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Physical Office */}
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-100 dark:border-slate-800">
                    <span className="block text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1">
                      <Building className="w-3.5 h-3.5" />
                      {language === 'bn' ? 'সরাসরি দপ্তর বা সেবাকেন্দ্র:' : 'Physical Office / Center:'}
                    </span>
                    <p className="font-semibold text-slate-900 dark:text-white mt-1">
                      {language === 'bn' ? activeService.physicalOfficeBn : activeService.physicalOfficeEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. সরকারি ফি, সময়সীমা ও পেমেন্ট মাধ্যম */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {language === 'bn' ? 'সরকারি ফি কাঠামো' : 'Statutory Official Fee'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                    {language === 'bn' ? activeService.officialFeeBn : activeService.officialFeeEn}
                  </span>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {language === 'bn' ? 'প্রক্রিয়াকরণ সময়সীমা' : 'Official Timeline'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                    {language === 'bn' ? activeService.officialTimelineBn : activeService.officialTimelineEn}
                  </span>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {language === 'bn' ? 'ফি পরিশোধের মাধ্যম' : 'Payment Methods'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                    {language === 'bn' ? activeService.paymentMethodsBn : activeService.paymentMethodsEn}
                  </span>
                </div>
              </div>

              {/* 4. কি কি কাগজপত্র লাগবে (Required Documents Checklist) */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-white dark:bg-slate-900">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'bn' ? 'কি কি কাগজপত্র লাগবে (প্রয়োজনীয় নথিপত্র):' : 'Required Documents Checklist:'}</span>
                  </h4>
                  <span className="text-xs font-semibold text-slate-500">
                    {activeService.documentsBn.length} {language === 'bn' ? 'টি নথি' : 'items'}
                  </span>
                </div>

                <ul className="space-y-2">
                  {(language === 'bn' ? activeService.documentsBn : activeService.documentsEn).map(
                    (doc, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{doc}</span>
                      </li>
                    )
                  )}
                </ul>

                {/* Tips */}
                {activeService.documentTipsBn && activeService.documentTipsBn.length > 0 && (
                  <div className="mt-4 p-3 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/40 rounded-xl text-xs text-sky-900 dark:text-sky-200">
                    <strong>{language === 'bn' ? 'কাগজপত্রের জন্য পরামর্শ:' : 'Document Tips:'}</strong>
                    <ul className="list-disc list-inside mt-1 space-y-0.5">
                      {(language === 'bn' ? activeService.documentTipsBn : activeService.documentTipsEn || []).map(
                        (tip, tIdx) => (
                          <li key={tIdx}>{tip}</li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>

              {/* 5. কিভাবে আবেদন করবেন (Step-by-Step Procedure) */}
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-white mb-3 text-sm sm:text-base">
                  {language === 'bn' ? 'কিভাবে সেবাটি পাবেন (আবেদনের ধারাবাহিক প্রক্রিয়া):' : 'How to Obtain (Application Procedure):'}
                </h4>
                <div className="space-y-2">
                  {(language === 'bn' ? activeService.procedureStepsBn : activeService.procedureStepsEn).map(
                    (step, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#006A4E] text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* 6. হেল্পলাইন ও রিপোর্ট অপশন */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                  <span>
                    <strong>{language === 'bn' ? 'অফিশিয়াল হটলাইন:' : 'Official Helpline:'}</strong>{' '}
                    <a href={`tel:${activeService.helpline}`} className="font-mono text-emerald-700 dark:text-emerald-400 font-bold hover:underline">
                      {activeService.helpline}
                    </a>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span>{language === 'bn' ? 'উৎস:' : 'Source:'} {activeService.sourceName}</span>
                  <button
                    onClick={() => onOpenCorrection('service', activeService.nameEn)}
                    className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <Flag className="w-3 h-3" />
                    <span>{language === 'bn' ? 'ভুল তথ্য রিপোর্ট করুন' : 'Report Error'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-500">
                {language === 'bn' ? 'সর্বশেষ যাচাই:' : 'Last Verified:'} {activeService.lastVerifiedDate}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveService(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  {language === 'bn' ? 'বন্ধ করুন' : 'Close'}
                </button>

                <a
                  href={activeService.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white shadow-sm transition"
                >
                  <span>{language === 'bn' ? 'অফিশিয়াল সরকারি পোর্টালে যান' : 'Go to Official Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
