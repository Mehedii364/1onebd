import { District, Division } from '../types';
import { DISTRICTS, DIVISIONS } from './bangladeshData';

export type NotificationScope = 'national' | 'division' | 'district';

export type NotificationCategory =
  | 'urgent'
  | 'circular'
  | 'service_update'
  | 'recruitment'
  | 'utility_infra';

export type NotificationSeverity = 'critical' | 'important' | 'standard';

export interface GovernmentLocationAlert {
  id: string;
  scope: NotificationScope;
  category: NotificationCategory;
  severity: NotificationSeverity;
  targetDivisionIds?: string[];
  targetDistrictIds?: string[];
  areaLabelBn: string;
  areaLabelEn: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  publisherBn: string;
  publisherEn: string;
  referenceNo: string;
  publishedDate: string;
  deadline?: string;
  officialPortalUrl: string;
  internalTab?: string;
  helpline?: string;
}

export const STATIC_GOVERNMENT_ALERTS: GovernmentLocationAlert[] = [
  // =========================================================================
  // 1. NATIONAL ALERTS (সারা বাংলাদেশের সকল নাগরিকের জন্য প্রযোজ্য)
  // =========================================================================
  {
    id: 'alert-nat-enamjari-1170',
    scope: 'national',
    category: 'circular',
    severity: 'important',
    areaLabelBn: 'সারা বাংলাদেশ (৬৪ জেলা ও ৪৯৫ উপজেলা ভূমি অফিস)',
    areaLabelEn: 'Nationwide (All 64 Districts & AC Land Offices)',
    titleBn: 'ই-নামজারি ও অনলাইন খতিয়ানের সরকারি ফি ১,১৭০ টাকা নির্ধারিত — অতিরিক্ত ফি দাবি করলে ১৬১২২ নম্বরে অভিযোগ',
    titleEn: 'Statutory e-Namjari Fee Strictly BDT 1,170 — Report Overcharging to 16122',
    summaryBn: 'আবেদন কোর্ট ফি ২০ টাকা, নোটিশ জারি ৫০ টাকা, রেকর্ড সংশোধন ১,০০০ টাকা ও ডিসিআর ফি ১০০ টাকাসহ মোট সরকারি ফি ১,১৭০ টাকা। ২৮ কর্মদিবসের মধ্যে দালালমুক্ত ই-নামজারি ও ডিজিটাল খতিয়ান নিশ্চিতকরণের প্রজ্ঞাপন।',
    summaryEn: 'Total statutory mutation fee is strictly 1,170 BDT (20 application + 50 notice + 1,000 record + 100 DCR). Applications are processed within 28 working days via mutation.land.gov.bd.',
    publisherBn: 'ভূমি মন্ত্রণালয়',
    publisherEn: 'Ministry of Land',
    referenceNo: '৩১.০০.০০০০.০৪৬.৬৮.০০৫.২৬-৮৮',
    publishedDate: '2026-11-05',
    officialPortalUrl: 'https://mutation.land.gov.bd',
    internalTab: 'services',
    helpline: '16122',
  },
  {
    id: 'alert-nat-smart-nid-2026',
    scope: 'national',
    category: 'service_update',
    severity: 'important',
    areaLabelBn: 'সারা বাংলাদেশ (উপজেলা ও থানা নির্বাচন কার্যালয়)',
    areaLabelEn: 'Nationwide (All Upazila & Thana Election Offices)',
    titleBn: 'স্মার্ট জাতীয় পরিচয়পত্র (Smart NID) বিতরণ ও ভোটার এলাকা স্থানান্তর কার্যক্রম চলমান',
    titleEn: 'Nationwide Smart NID Distribution & Voter Area Transfer Camp Active',
    summaryBn: 'নতুন নিবন্ধিত ভোটারদের চিপযুক্ত স্মার্ট এনআইডি কার্ড বিতরণ এবং অনলাইন পোর্টাল services.nidw.gov.bd-এর মাধ্যমে তথ্য সংশোধন ও ভোটার স্থানান্তর আবেদন গ্রহণ করা হচ্ছে।',
    summaryEn: 'Biometric chip Smart NID card distribution and online NID correction / voter transfer applications are active at Upazila Election Offices.',
    publisherBn: 'বাংলাদেশ নির্বাচন কমিশন সচিবালয় (NIDW)',
    publisherEn: 'Bangladesh Election Commission (NIDW)',
    referenceNo: '১৭.০০.০০০০.০৭৯.৪৩.০১৯.২৬-১৫১',
    publishedDate: '2026-11-01',
    deadline: '2027-03-31',
    officialPortalUrl: 'https://services.nidw.gov.bd',
    internalTab: 'services',
    helpline: '105',
  },
  {
    id: 'alert-nat-emergency-999-gd',
    scope: 'national',
    category: 'urgent',
    severity: 'critical',
    areaLabelBn: 'সারা বাংলাদেশ (সকল মেট্রোপলিটন ও জেলা থানা)',
    areaLabelEn: 'Nationwide (All Metropolitan & District Police Stations)',
    titleBn: 'হারানো ডকুমেন্ট বা জরুরি নিরাপত্তায় সম্পূর্ণ বিনামূল্যে অনলাইন পুলিশ জিডি (GD) ও ৯৯৯ সেবা',
    titleEn: '100% Free Online Police General Diary (GD) & 24/7 Emergency 999 Dispatch',
    summaryBn: 'জাতীয় পরিচয়পত্র, পাসপোর্ট, মোবাইল ফোন বা সার্টিফিকেট হারিয়ে গেলে থানায় না গিয়েই gd.police.gov.bd থেকে বিনামূল্যে সাধারণ ডায়েরি (জিডি) করা যাচ্ছে। জরুরি সহায়তায় ২৪ ঘণ্টা ৯৯৯ ডায়াল করুন।',
    summaryEn: 'File General Diary (GD) online for lost documents or mobile phones completely free of charge at gd.police.gov.bd, or dial 999 for 24/7 emergency dispatch.',
    publisherBn: 'বাংলাদেশ পুলিশ ও স্বরাষ্ট্র মন্ত্রণালয়',
    publisherEn: 'Bangladesh Police & Ministry of Home Affairs',
    referenceNo: '৪৪.০০.০০০০.০৭৭.০৪.০১২.২৬-১৪',
    publishedDate: '2026-10-28',
    officialPortalUrl: 'https://gd.police.gov.bd',
    internalTab: 'drafts',
    helpline: '999',
  },
  {
    id: 'alert-nat-bcs-47-deadline',
    scope: 'national',
    category: 'recruitment',
    severity: 'important',
    areaLabelBn: 'সারা বাংলাদেশ (কেন্দ্রীয় ও বিভাগীয় পরীক্ষা কেন্দ্র)',
    areaLabelEn: 'Nationwide (All Divisional Examination Centers)',
    titleBn: '৪৭তম বিসিএস ও সরকারি নন-ক্যাডার নিয়োগ পরীক্ষার অনলাইন আবেদন সময়সীমা বিজ্ঞপ্তি',
    titleEn: '47th BCS & Non-Cadre Civil Service Application Window Reminder',
    summaryBn: 'বিসিএস সাধারণ, কারিগরি ও পেশাগত ক্যাডার পদে নিয়োগের জন্য bpsc.teletalk.com.bd পোর্টালে অনলাইন আবেদন ও ফি পরিশোধের শেষ তারিখ ২০ ডিসেম্বর ২০২৬।',
    summaryEn: 'Online filing and Teletalk fee submission for 47th BCS General and Technical cadres closes on December 20, 2026.',
    publisherBn: 'বাংলাদেশ সরকারি কর্ম কমিশন (BPSC)',
    publisherEn: 'Bangladesh Public Service Commission (BPSC)',
    referenceNo: '৮০.১১০.০৩৮.০০.০০.০১৮.২০২৬-৯২',
    publishedDate: '2026-10-25',
    deadline: '2026-12-20',
    officialPortalUrl: 'https://bpsc.teletalk.com.bd',
    internalTab: 'notices',
    helpline: '333',
  },
  {
    id: 'alert-nat-hajj-2027',
    scope: 'national',
    category: 'circular',
    severity: 'standard',
    areaLabelBn: 'সারা বাংলাদেশ (জেলা প্রশাসকের কার্যালয় ও ইসলামিক ফাউন্ডেশন)',
    areaLabelEn: 'Nationwide (DC Offices & Islamic Foundation)',
    titleBn: '২০২৭ সালের পবিত্র হজ্ব প্রাক-নিবন্ধন, পাসপোর্ট মেয়াদ ও বায়োমেট্রিক যাচাই নির্দেশনা',
    titleEn: 'Hajj 2027 Electronic Pre-Registration & Passport Validity Notice',
    summaryBn: 'হজ্বে গমনেচ্ছু নাগরিকদের বৈধ ই-পাসপোর্টসহ অফিসিয়াল ই-হজ্ব পোর্টাল hajj.gov.bd-এ প্রাক-নিবন্ধন ও বায়োমেট্রিক সম্পন্ন করার আহ্বান।',
    summaryEn: 'Prospective pilgrims must complete electronic pre-registration and biometric verification via hajj.gov.bd before deadline.',
    publisherBn: 'ধর্ম বিষয়ক মন্ত্রণালয়',
    publisherEn: 'Ministry of Religious Affairs',
    referenceNo: '১৬.০০.০০০০.০০২.১৬.০১১.২৬-২০৪',
    publishedDate: '2026-10-18',
    deadline: '2026-12-31',
    officialPortalUrl: 'https://hajj.gov.bd',
    internalTab: 'notices',
    helpline: '16136',
  },

  // =========================================================================
  // 2. DHAKA DIVISION & DISTRICTS (ঢাকা বিভাগ ও জেলাসমূহ)
  // =========================================================================
  {
    id: 'alert-div-dhaka-passport-brta',
    scope: 'division',
    category: 'service_update',
    severity: 'important',
    targetDivisionIds: ['dhaka'],
    areaLabelBn: 'ঢাকা বিভাগ (ঢাকা, গাজীপুর, নারায়ণগঞ্জ, টাঙ্গাইল ও ১৩ জেলা)',
    areaLabelEn: 'Dhaka Division (13 Districts incl. Dhaka, Gazipur, Narayanganj)',
    titleBn: 'ঢাকা বিভাগীয় আঞ্চলিক পাসপোর্ট ও বিআরটিএ (BRTA) ডিজিটাল স্মার্ট কার্ড বায়োমেট্রিক সূচি',
    titleEn: 'Dhaka Division Regional e-Passport & BRTA Smart Card Biometric Desk Update',
    summaryBn: 'আগারগাঁও, উত্তরা, যাত্রাবাড়ী, কেরানীগঞ্জ ও গাজীপুর আঞ্চলিক পাসপোর্ট অফিসে ই-চালান নিশ্চিত করে সরাসরি নির্ধারিত স্লটে বায়োমেট্রিক এনরোলমেন্ট সম্পন্ন করা যাচ্ছে।',
    summaryEn: 'Confirmed e-Challan applicants at Agargaon, Uttara, Jatrabari, Keraniganj, and Gazipur passport offices are processed strictly per scheduled biometric slot.',
    publisherBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (ঢাকা জোন)',
    publisherEn: 'Department of Immigration & Passports (Dhaka Zone)',
    referenceNo: '৫৮.০১.০০০০.২০৩.১৪.০২১.২৬-১১৪',
    publishedDate: '2026-11-08',
    officialPortalUrl: 'https://epassport.gov.bd',
    internalTab: 'services',
    helpline: '16445',
  },
  {
    id: 'alert-dist-dhaka-metro-utility',
    scope: 'district',
    category: 'utility_infra',
    severity: 'important',
    targetDivisionIds: ['dhaka'],
    targetDistrictIds: ['dhaka', 'narayanganj'],
    areaLabelBn: 'ঢাকা মহানগর ও নারায়ণগঞ্জ এলাকা',
    areaLabelEn: 'Dhaka Metropolitan & Narayanganj Area',
    titleBn: 'ঢাকা ও নারায়ণগঞ্জে ডেসকো/ডিপিডিসি প্রিপেইড স্মার্ট মিটার আপডেট ও তিতাস গ্যাস জরুরি সংযোগ নির্দেশনা',
    titleEn: 'DESCO / DPDC Prepaid Smart Meter Update & Titas Gas Safety Advisory',
    summaryBn: 'ঢাকা ও নারায়ণগঞ্জের আবাসিক গ্রাহকগণ প্রিপেইড মিটার রিচার্জ, স্ল্যাব ট্যারিফ হিসাব ও জরুরি গ্যাস লিকেজ অভিযোগ জানাতে ১৬৯৯৯ বা ১৬৪৯৬ হটলাইনে যোগাযোগ করুন।',
    summaryEn: 'Residential electricity and gas consumers in Dhaka & Narayanganj can verify stepped tariffs or report urgent outages and gas leaks via 16999 / 16496.',
    publisherBn: 'বিদ্যুৎ ও জ্বালানি বিভাগ (ঢাকা মেট্রো ডেস্ক)',
    publisherEn: 'Power & Energy Distribution Desk (Dhaka Metro)',
    referenceNo: '২৭.০০.০০০০.০৭৩.১৬.০০৯.২৬-৬২',
    publishedDate: '2026-11-09',
    officialPortalUrl: 'https://dhaka.gov.bd',
    internalTab: 'bazar-utility',
    helpline: '16999',
  },
  {
    id: 'alert-dist-gazipur-industrial-health',
    scope: 'district',
    category: 'service_update',
    severity: 'important',
    targetDivisionIds: ['dhaka'],
    targetDistrictIds: ['gazipur'],
    areaLabelBn: 'গাজীপুর জেলা (জয়দেবপুর, টঙ্গী, কালিয়াকৈর, শ্রীপুর, কাপাসিয়া, কালীগঞ্জ)',
    areaLabelEn: 'Gazipur District (Joydebpur, Tongi, Kaliakair, Sreepur, Kapasia)',
    titleBn: 'গাজীপুর জেলা প্রশাসন: শিল্পাঞ্চল শ্রমিক কল্যাণ ডেস্ক, ই-নামজারি সহায়তা ও শহীদ তাজউদ্দীন মেডিকেল জরুরি সেবা',
    titleEn: 'Gazipur District Admin: Industrial Worker Welfare Desk, e-Mutation & Medical Emergency Hub',
    summaryBn: 'গাজীপুর সদর, টঙ্গী ও কালিয়াকৈরের শ্রমজীবী ও নাগরিকদের মজুরি সংক্রান্ত অভিযোগ, বিনামূল্যে আইনি সহায়তা (১৬৪৩০) এবং গাজীপুর ডিসি অফিসের ফ্রন্ট ডেস্ক সেবা চলমান।',
    summaryEn: 'Gazipur DC Office Citizen Helpdesk, free Legal Aid (16430), and industrial worker dispute resolution desks are active across Joydebpur, Tongi & Kaliakair.',
    publisherBn: 'জেলা প্রশাসকের কার্যালয়, গাজীপুর',
    publisherEn: 'Office of the Deputy Commissioner, Gazipur',
    referenceNo: '০৫.৪১.৩৩০০.০১০.১৮.০০৪.২৬-৮১',
    publishedDate: '2026-11-10',
    officialPortalUrl: 'https://gazipur.gov.bd',
    internalTab: 'locations',
    helpline: '16430',
  },

  // =========================================================================
  // 3. RANGPUR DIVISION & DISTRICTS (রংপুর বিভাগ ও ৮ জেলা)
  // =========================================================================
  {
    id: 'alert-div-rangpur-agro-oms',
    scope: 'division',
    category: 'circular',
    severity: 'important',
    targetDivisionIds: ['rangpur'],
    areaLabelBn: 'রংপুর বিভাগ (রংপুর, গাইবান্ধা, কুড়িগ্রাম, লালমনিরহাট, নীলফামারী, দিনাজপুর, ঠাকুরগাঁও, পঞ্চগড়)',
    areaLabelEn: 'Rangpur Division (All 8 Districts incl. Rangpur, Gaibandha, Kurigram, Dinajpur)',
    titleBn: 'রংপুর বিভাগীয় কৃষি সুরক্ষা, আলু-ধান হিমাগার সংরক্ষণ ও তিস্তা অববাহিকা প্রণোদনা বিজ্ঞপ্তি ২০২৬-২৭',
    titleEn: 'Rangpur Division Teesta Basin Agriculture Support, Cold Storage & OMS Allocation 2026-27',
    summaryBn: 'রংপুর বিভাগের ৮ জেলার ক্ষুদ্র ও প্রান্তিক কৃষকদের জন্য রবি মৌসুমের বীজ-সার ভর্তুকি, আধুনিক কোল্ড স্টোরেজ স্লট বুকিং এবং ন্যায্যমূল্যে ওএমএস খাদ্যশস্য বিতরণ সূচি প্রকাশিত।',
    summaryEn: 'Rabi season seed-fertilizer subsidies, cold storage slot reservations, and OMS allocation guidelines active across all 8 districts of Rangpur Division.',
    publisherBn: 'রংপুর বিভাগীয় কমিশনার কার্যালয় ও কৃষি সম্প্রসারণ অধিদপ্তর',
    publisherEn: 'Divisional Commissioner Office, Rangpur & DAE',
    referenceNo: '১২.০১.৫৫০০.০১৫.২৩.০৮৮.২৬-৪৫',
    publishedDate: '2026-11-06',
    deadline: '2027-01-31',
    officialPortalUrl: 'https://rangpurdiv.gov.bd',
    internalTab: 'notices',
    helpline: '16123',
  },
  {
    id: 'alert-div-rangpur-highway-egp',
    scope: 'division',
    category: 'utility_infra',
    severity: 'standard',
    targetDivisionIds: ['rangpur'],
    targetDistrictIds: ['rangpur_district', 'gaibandha', 'kurigram', 'lalmonirhat', 'bogra'],
    areaLabelBn: 'রংপুর ও উত্তরাঞ্চলীয় মহাসড়ক করিডোর (রংপুর-গাইবান্ধা-কুড়িগ্রাম)',
    areaLabelEn: 'Rangpur & Northern Highway Corridor',
    titleBn: 'রংপুর ও উত্তরাঞ্চলীয় আন্তঃজেলা মহাসড়ক ও বাইপাস উন্নয়ন প্রকল্প — ট্রাফিক ও টেন্ডার আপডেট',
    titleEn: 'Northern Highway Expansion & Rangpur-Kurigram Link Road Modernization Update',
    summaryBn: 'রংপুর-গাইবান্ধা ও কুড়িগ্রাম-লালমনিরহাট সংযোগ সড়কে চারলেন ও কালভার্ট সংস্কার কাজ চলমান; ভারী যানবাহনের জন্য বিকল্প বাইপাস ব্যবহারের অনুরোধ।',
    summaryEn: 'Four-lane expansion and bridge/culvert works active along Rangpur-Gaibandha-Kurigram routes; e-GP Tender ID 987412 active.',
    publisherBn: 'সড়ক ও জনপথ অধিদপ্তর (রংপুর জোন)',
    publisherEn: 'Roads & Highways Department (Rangpur Zone)',
    referenceNo: 'e-GP/RHD/RANGPUR/2026/W-18',
    publishedDate: '2026-10-29',
    deadline: '2026-12-15',
    officialPortalUrl: 'https://eprocure.gov.bd',
    internalTab: 'notices',
    helpline: '333',
  },

  // =========================================================================
  // 4. CHATTOGRAM DIVISION & DISTRICTS (চট্টগ্রাম বিভাগ)
  // =========================================================================
  {
    id: 'alert-div-ctg-cyclone-port',
    scope: 'division',
    category: 'urgent',
    severity: 'critical',
    targetDivisionIds: ['chattogram'],
    targetDistrictIds: ['chattogram_district', 'coxsbazar', 'noakhali', 'feni', 'lakshmipur', 'chandpur'],
    areaLabelBn: 'চট্টগ্রাম বিভাগ ও উপকূলীয় জেলাসমূহ (চট্টগ্রাম, কক্সবাজার, নোয়াখালী, ফেনী, লক্ষ্মীপুর, চাঁদপুর)',
    areaLabelEn: 'Chattogram Division & Coastal Districts (Chattogram, Cox’s Bazar, Noakhali, Feni)',
    titleBn: 'বঙ্গোপসাগর উপকূলীয় আবহাওয়া সতর্কতা, সিপিপি (CPP) আশ্রয়কেন্দ্র প্রস্তুতি ও জরুরি যোগাযোগ কেন্দ্র',
    titleEn: 'Bay of Bengal Coastal Weather Advisory & Cyclone Preparedness (CPP) Readiness',
    summaryBn: 'চট্টগ্রাম ও কক্সবাজার উপকূলীয় মৎস্যজীবী ও বাসিন্দাদের জন্য দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়ের ২৪/৭ কন্ট্রোল রুম ও ঘূর্ণিঝড় আশ্রয়কেন্দ্র নির্দেশিকা সক্রিয়। জরুরি প্রয়োজনে ১০৯০ (বিনামূল্যে আবহাওয়া বার্তা) বা ৯৯৯ নম্বরে কল করুন।',
    summaryEn: '24/7 Disaster Control Room and Cyclone Preparedness Programme (CPP) shelter advisories active across coastal Chattogram & Cox’s Bazar. Dial 1090 or 999.',
    publisherBn: 'দুর্যোগ ব্যবস্থাপনা অধিদপ্তর ও চট্টগ্রাম বিভাগীয় প্রশাসন',
    publisherEn: 'Department of Disaster Management & Chattogram Admin',
    referenceNo: '৫১.০১.০০০০.০১২.১৪.০১০.২৬-৭৪',
    publishedDate: '2026-11-11',
    officialPortalUrl: 'https://chittagongdiv.gov.bd',
    internalTab: 'emergency',
    helpline: '1090',
  },
  {
    id: 'alert-dist-ctg-hill-tracts',
    scope: 'district',
    category: 'circular',
    severity: 'important',
    targetDivisionIds: ['chattogram'],
    targetDistrictIds: ['rangamati', 'khagrachhari', 'bandarban'],
    areaLabelBn: 'পার্বত্য চট্টগ্রাম জেলাসমূহ (রাঙ্গামাটি, খাগড়াছড়ি, বান্দরবান)',
    areaLabelEn: 'Chattogram Hill Tracts (Rangamati, Khagrachhari, Bandarban)',
    titleBn: 'পার্বত্য জেলা পর্যটন নিরাপত্তা ও স্থানীয় প্রশাসন সমন্বয় নির্দেশিকা',
    titleEn: 'CHT Hill Districts Travel Safety & District Administration Coordination Notice',
    summaryBn: 'রাঙ্গামাটি, বান্দরবান ও খাগড়াছড়ির দুর্গম পাহাড়ি পর্যটন এলাকায় ভ্রমণের পূর্বে স্থানীয় থানা ও উপজেলা প্রশাসনের সর্বশেষ আবহাওয়া ও নিরাপত্তা নির্দেশিকা অনুসরণ করার অনুরোধ।',
    summaryEn: 'Travelers visiting remote peaks in Rangamati, Bandarban & Khagrachhari are advised to verify local police & UNO travel advisories before departure.',
    publisherBn: 'পার্বত্য চট্টগ্রাম বিষয়ক মন্ত্রণালয় ও জেলা প্রশাসন',
    publisherEn: 'Ministry of CHT Affairs & Hill District Admin',
    referenceNo: '২৯.০০.০০০০.২১৬.১৮.০০৫.২৬-৩৩',
    publishedDate: '2026-11-04',
    officialPortalUrl: 'https://mochta.gov.bd',
    internalTab: 'police',
    helpline: '999',
  },

  // =========================================================================
  // 5. SYLHET DIVISION & HAOR BASIN (সিলেট ও হাওর অঞ্চল)
  // =========================================================================
  {
    id: 'alert-div-sylhet-haor-agro',
    scope: 'division',
    category: 'urgent',
    severity: 'important',
    targetDivisionIds: ['sylhet'],
    targetDistrictIds: ['sylhet_district', 'sunamganj', 'moulvibazar', 'habiganj'],
    areaLabelBn: 'সিলেট বিভাগ ও হাওরাঞ্চল (সিলেট, সুনামগঞ্জ, মৌলভীবাজার, হবিগঞ্জ)',
    areaLabelEn: 'Sylhet Division & Haor Basin (Sylhet, Sunamganj, Moulvibazar, Habiganj)',
    titleBn: 'সিলেট ও সুনামগঞ্জ হাওর ফসল রক্ষা বাঁধ তদারকি, বোরো আবাদ ও জলমহাল ব্যবস্থাপনা বিজ্ঞপ্তি',
    titleEn: 'Sylhet & Sunamganj Haor Crop Embankment Monitoring & Boro Cultivation Circular',
    summaryBn: 'সুনামগঞ্জ, হবিগঞ্জ, মৌলভীবাজার ও সিলেট জেলার হাওর অঞ্চলের ডুবন্ত বাঁধ সংস্কার তদারকি এবং বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্রের (FFWC) পানি স্তর পর্যবেক্ষণ সক্রিয়।',
    summaryEn: 'Submersible embankment monitoring for Boro rice protection and real-time FFWC river-level alerts active across Sylhet & Sunamganj districts.',
    publisherBn: 'সিলেট বিভাগীয় কমিশনার কার্যালয় ও পাউবো (BWDB)',
    publisherEn: 'Divisional Commissioner Office, Sylhet & BWDB',
    referenceNo: '৪২.০১.৬০০০.০০৮.১২.০১৯.২৬-৫২',
    publishedDate: '2026-11-07',
    officialPortalUrl: 'https://sylhetdiv.gov.bd',
    internalTab: 'locations',
    helpline: '16123',
  },

  // =========================================================================
  // 6. RAJSHAHI DIVISION (রাজশাহী বিভাগ)
  // =========================================================================
  {
    id: 'alert-div-rajshahi-barind-agro',
    scope: 'division',
    category: 'circular',
    severity: 'important',
    targetDivisionIds: ['rajshahi'],
    targetDistrictIds: ['rajshahi_district', 'chapainawabganj', 'naogaon', 'natore', 'bogra', 'pabna', 'sirajganj', 'joypurhat'],
    areaLabelBn: 'রাজশাহী বিভাগ (বরেন্দ্র অঞ্চল ও ৮ জেলা)',
    areaLabelEn: 'Rajshahi Division (Barind Tract & All 8 Districts)',
    titleBn: 'বরেন্দ্র বহুমুখী উন্নয়ন কর্তৃপক্ষ (BMDA): স্মার্ট সেচ কার্ড রিচার্জ ও ভর্তুকিযুক্ত কৃষি বিদ্যুৎ বিল সূচি',
    titleEn: 'Barind Multipurpose Development Authority (BMDA): Prepaid Irrigation Card & Agro Tariff',
    summaryBn: 'রাজশাহী, চাঁপাইনবাবগঞ্জ, নওগাঁ ও নাটোরের কৃষকদের জন্য বিএমডিএ গভীর নলকূপ স্মার্ট সেচ কার্ডে অনলাইন রিচার্জ এবং রপ্তানিযোগ্য ফল-ফসল সংরক্ষণ সহায়তা।',
    summaryEn: 'BMDA smart prepaid irrigation card top-up and agricultural electricity tariff rebates active across Rajshahi, Naogaon, Natore & Chapainawabganj.',
    publisherBn: 'বরেন্দ্র বহুমুখী উন্নয়ন কর্তৃপক্ষ ও রাজশাহী বিভাগীয় প্রশাসন',
    publisherEn: 'BMDA & Rajshahi Divisional Administration',
    referenceNo: '১২.০৮.৮১০০.০১১.০৬.০৩৩.২৬-১৯',
    publishedDate: '2026-11-03',
    officialPortalUrl: 'https://rajshahidiv.gov.bd',
    internalTab: 'bazar-utility',
    helpline: '16123',
  },

  // =========================================================================
  // 7. KHULNA & BARISHAL COASTAL DIVISIONS (খুলনা ও বরিশাল বিভাগ)
  // =========================================================================
  {
    id: 'alert-div-khulna-coastal-salinity',
    scope: 'division',
    category: 'urgent',
    severity: 'important',
    targetDivisionIds: ['khulna'],
    targetDistrictIds: ['khulna_district', 'satkhira', 'bagerhat', 'jashore', 'kushtia'],
    areaLabelBn: 'খুলনা বিভাগ (খুলনা, সাতক্ষীরা, বাগেরহাট, যশোরসহ ১০ জেলা)',
    areaLabelEn: 'Khulna Division (10 Districts incl. Khulna, Satkhira, Bagerhat, Jashore)',
    titleBn: 'খুলনা, সাতক্ষীরা ও বাগেরহাট উপকূলীয় পোল্ডার বাঁধ সুরক্ষা, লবণাক্ততা ও সুন্দরবন জীববৈচিত্র্য নির্দেশিকা',
    titleEn: 'Khulna, Satkhira & Bagerhat Coastal Embankment Safety & Sundarbans Advisory',
    summaryBn: 'উপকূলীয় পোল্ডার এলাকায় সুপেয় পানির প্ল্যান্ট সচল রাখা, মৎস্য ও চিংড়ি খামারিদের ডিজিটাল নিবন্ধন এবং সুন্দরবন প্রবেশের অফিশিয়াল ই-পাস নীতিমালা।',
    summaryEn: 'Coastal freshwater plant maintenance, aquaculture registration, and official Sundarbans entry permit guidelines active for Khulna Division.',
    publisherBn: 'খুলনা বিভাগীয় কমিশনার কার্যালয় ও বন অধিদপ্তর',
    publisherEn: 'Divisional Commissioner Office, Khulna & Forest Dept',
    referenceNo: '২২.০১.৪০০০.০১৪.০৯.০২২.২৬-৬১',
    publishedDate: '2026-11-02',
    officialPortalUrl: 'https://khulnadiv.gov.bd',
    internalTab: 'emergency',
    helpline: '1090',
  },
  {
    id: 'alert-div-barishal-river-transport',
    scope: 'division',
    category: 'urgent',
    severity: 'important',
    targetDivisionIds: ['barishal'],
    targetDistrictIds: ['barishal_district', 'bhola', 'patuakhali', 'barguna', 'pirojpur', 'jhalokati'],
    areaLabelBn: 'বরিশাল বিভাগ (বরিশাল, ভোলা, পটুয়াখালী, বরগুনা, পিরোজপুর, ঝালকাঠি)',
    areaLabelEn: 'Barishal Division (All 6 Riverine & Coastal Districts)',
    titleBn: 'বিআইডব্লিউটিএ (BIWTA) নৌ-নিরাপত্তা, শীতকালীন কুয়াশা সতর্কতা ও উপকূলীয় জরুরি লঞ্চ সূচি',
    titleEn: 'BIWTA Inland River Safety, Winter Fog Navigation & Coastal Launch Advisory',
    summaryBn: 'বরিশাল-ঢাকা, ভোলা ও পটুয়াখালী নৌরুটে ঘন কুয়াশা ও আবহাওয়া সতর্কতা সংকেত মেনে নৌযান চলাচল, লাইফ জ্যাকেট বাধ্যতামূলক ও নদী-পুলিশ হেল্পলাইন সক্রিয়।',
    summaryEn: 'Mandatory BIWTA navigation & fog safety rules active across Barishal, Bhola, Patuakhali & Barguna inland water routes.',
    publisherBn: 'বিআইডব্লিউটিএ ও বরিশাল বিভাগীয় প্রশাসন',
    publisherEn: 'BIWTA & Barishal Divisional Administration',
    referenceNo: '১৮.১১.০০০০.৩১০.০৮.০০৭.২৬-৪৯',
    publishedDate: '2026-11-08',
    officialPortalUrl: 'https://barisaldiv.gov.bd',
    internalTab: 'tickets',
    helpline: '16113',
  },

  // =========================================================================
  // 8. MYMENSINGH DIVISION (ময়মনসিংহ বিভাগ)
  // =========================================================================
  {
    id: 'alert-div-mymensingh-agro-river',
    scope: 'division',
    category: 'service_update',
    severity: 'standard',
    targetDivisionIds: ['mymensingh'],
    targetDistrictIds: ['mymensingh_district', 'jamalpur', 'netrokona', 'sherpur'],
    areaLabelBn: 'ময়মনসিংহ বিভাগ (ময়মনসিংহ, জামালপুর, নেত্রকোণা, শেরপুর)',
    areaLabelEn: 'Mymensingh Division (Mymensingh, Jamalpur, Netrokona, Sherpur)',
    titleBn: 'ময়মনসিংহ ও নেত্রকোণা সীমান্ত/হাওর অঞ্চলে মৎস্য-কৃষি খামার নিবন্ধন ও জেলা তথ্য বাতায়ন ডিজিটাল সেবা',
    titleEn: 'Mymensingh Division Fisheries & Agriculture Desk + District Portal Citizen Services',
    summaryBn: 'ময়মনসিংহ, জামালপুর, শেরপুর ও নেত্রকোণার মৎস্যচাষি ও কৃষকদের জন্য সরকারি কৃষি ঋণ সহায়িকা এবং ইউনিয়ন ডিজিটাল সেন্টারে (UDC) জন্ম নিবন্ধন ও ভাতা আবেদন সেবা।',
    summaryEn: 'Dedicated farmer/fishery credit assistance and Union Digital Center (UDC) birth/allowance services active across all 4 districts of Mymensingh.',
    publisherBn: 'ময়মনসিংহ বিভাগীয় কমিশনার কার্যালয়',
    publisherEn: 'Divisional Commissioner Office, Mymensingh',
    referenceNo: '০৫.৪৫.০০০০.০১২.০৩.০১৪.২৬-৩৭',
    publishedDate: '2026-11-01',
    officialPortalUrl: 'https://mymensinghdiv.gov.bd',
    internalTab: 'services',
    helpline: '333',
  },
];

/**
 * Generates an authoritative local Deputy Commissioner (DC) Office & District Portal alert
 * tailored dynamically for the user's selected District out of all 64 Bangladesh districts.
 */
export function buildSelectedDistrictPortalAlert(
  district: District,
  division?: Division
): GovernmentLocationAlert {
  const upazilaSample = district.upazilas.slice(0, 4).join(', ');
  const totalUpazilas = district.upazilas.length;

  return {
    id: `alert-dc-portal-${district.id}`,
    scope: 'district',
    category: 'service_update',
    severity: 'standard',
    targetDivisionIds: [district.divisionId],
    targetDistrictIds: [district.id],
    areaLabelBn: `${district.nameBn} জেলা (${division ? division.nameBn + ' বিভাগ' : ''})`,
    areaLabelEn: `${district.nameEn} District (${division ? division.nameEn + ' Division' : ''})`,
    titleBn: `${district.nameBn} জেলা প্রশাসকের কার্যালয়: গণশুনানি (প্রতি বুধবার) ও ই-সেবা কেন্দ্র সক্রিয়`,
    titleEn: `${district.nameEn} DC Office: Weekly Public Hearing & District e-Service Portal Active`,
    summaryBn: `${district.nameBn} জেলার ${totalUpazilas}টি উপজেলা/থানার (${upazilaSample} ও অন্যান্য) নাগরিকগণ ভূমিসেবা, ই-নামজারি আপিল, পাসপোর্ট পুলিশ ভেরিফিকেশন ও সরাসরি গণশুনানির জন্য জেলা ওয়েব পোর্টাল এবং ৩৩৩ হেল্পলাইন ব্যবহার করতে পারবেন।`,
    summaryEn: `Citizens across ${district.nameEn}'s ${totalUpazilas} upazilas/thanas (${district.upazilas.slice(0, 3).join(', ')}) can access land appeals, DC public hearings (Wednesdays), and district circulars directly via the verified district portal.`,
    publisherBn: `জেলা প্রশাসকের কার্যালয়, ${district.nameBn}`,
    publisherEn: `Office of the Deputy Commissioner, ${district.nameEn}`,
    referenceNo: `DC/${district.nameEn.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6)}/PORTAL/2026`,
    publishedDate: '2026-11-12',
    officialPortalUrl: district.website,
    internalTab: 'locations',
    helpline: '333',
  };
}

export function getDivisionById(divisionId: string): Division | undefined {
  return DIVISIONS.find((d) => d.id === divisionId);
}

export function getDistrictById(districtId: string): District | undefined {
  return DISTRICTS.find((d) => d.id === districtId);
}
