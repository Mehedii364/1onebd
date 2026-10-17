export interface NationalHotline {
  id: string;
  number: string;
  nameBn: string;
  nameEn: string;
  departmentBn: string;
  departmentEn: string;
  category: 'emergency' | 'safety' | 'health' | 'civic' | 'legal' | 'agriculture' | 'finance';
  descriptionBn: string;
  descriptionEn: string;
  isTollFree: boolean;
  is24_7: boolean;
  supportsSms: boolean;
  priorityOrder: number;
}

export const NATIONAL_HOTLINES: NationalHotline[] = [
  {
    id: '999',
    number: '999',
    nameBn: 'জাতীয় জরুরি সেবা (পুলিশ, অ্যাম্বুলেন্স, ফায়ার)',
    nameEn: 'National Emergency Service (Police, Fire, Ambulance)',
    departmentBn: 'বাংলাদেশ পুলিশ ও স্বরাষ্ট্র মন্ত্রণালয়',
    departmentEn: 'Bangladesh Police & Ministry of Home Affairs',
    category: 'emergency',
    descriptionBn: 'যেকোনো আকস্মিক দুর্ঘটনা, অপরাধ, অগ্নিকাণ্ড বা জরুরি চিকিৎসার জন্য টোল-ফ্রি ২৪ ঘণ্টা চালু জাতীয় হেল্পলাইন।',
    descriptionEn: 'National toll-free 24/7 hotline for instant police dispatch, ambulance coordination, and fire service response.',
    isTollFree: true,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 1,
  },
  {
    id: '109',
    number: '109',
    nameBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ হেল্পলাইন',
    nameEn: 'National Helpline for Violence Against Women & Children',
    departmentBn: 'মহিলা ও শিশু বিষয়ক মন্ত্রণালয়',
    departmentEn: 'Ministry of Women and Children Affairs',
    category: 'safety',
    descriptionBn: 'নারী ও শিশুদের শারীরিক/মানসিক নির্যাতন, বাল্যবিয়ে প্রতিরোধ ও আইনি সহায়তায় টোল-ফ্রি জাতীয় সেবা।',
    descriptionEn: 'Toll-free 24/7 helpline to prevent domestic abuse, early child marriage, harassment, and arrange shelter/legal care.',
    isTollFree: true,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 2,
  },
  {
    id: '1090',
    number: '1090',
    nameBn: 'দুর্যোগের আগাম বার্তা ও আবহাওয়া সেবা',
    nameEn: 'Disaster Early Warning & Weather IVR',
    departmentBn: 'দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়',
    departmentEn: 'Ministry of Disaster Management & Relief',
    category: 'emergency',
    descriptionBn: 'ঘূর্ণিঝড়, বন্যা, নদীভাঙন ও আবহাওয়ার সতর্কতা পূর্বাভাস তাৎক্ষণিকভাবে ভয়েস কলের মাধ্যমে শুনুন।',
    descriptionEn: 'Interactive voice response (IVR) for cyclonic alerts, storm surges, river flood forecasts, and seasonal weather.',
    isTollFree: true,
    is24_7: true,
    supportsSms: false,
    priorityOrder: 3,
  },
  {
    id: '16263',
    number: '16263',
    nameBn: 'স্বাস্থ্য বাতায়ন (২৪/৭ ডাক্তার পরামর্শ)',
    nameEn: 'Shastho Batayon (24/7 Telemedicine & Doctor Advice)',
    departmentBn: 'স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় (DGHS)',
    departmentEn: 'Directorate General of Health Services (DGHS)',
    category: 'health',
    descriptionBn: 'যেকোনো শারীরিক অসুস্থতায় ২৪ ঘণ্টা বিএমডিসি নিবন্ধিত সরকারি চিকিৎসকদের সাথে সরাসরি ফ্রি বা স্ট্যান্ডার্ড টেলিমেডিসিন পরামর্শ।',
    descriptionEn: 'Round-the-clock telephone healthcare consultations with certified medical doctors and public hospital info.',
    isTollFree: false,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 4,
  },
  {
    id: '333',
    number: '333',
    nameBn: 'সরকারি তথ্য ও সেবা এবং সামাজিক সমস্যা প্রতিকার',
    nameEn: 'Citizen Service & Public Problem Redress Helpline',
    departmentBn: 'এটুআই (a2i) ও মন্ত্রিপরিষদ বিভাগ',
    departmentEn: 'Aspire to Innovate (a2i) & Cabinet Division',
    category: 'civic',
    descriptionBn: 'সরকারি সেবা সংক্রান্ত তথ্য, বাল্যবিয়ে রোধ, ভেজাল বিরোধী অভিযোগ ও ত্রাণ সমন্বয়ের সমন্বিত হটলাইন।',
    descriptionEn: 'Single window government information, local civic grievance escalation, and relief assistance.',
    isTollFree: false,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 5,
  },
  {
    id: '16122',
    number: '16122',
    nameBn: 'ভূমি সেবা হটলাইন (খাজনা, খতিয়ান ও মিউটেশন)',
    nameEn: 'Citizen Land Services Helpline',
    departmentBn: 'ভূমি মন্ত্রণালয়',
    departmentEn: 'Ministry of Land',
    category: 'civic',
    descriptionBn: 'ই-নামজারি, ভূমি উন্নয়ন কর (খাজনা), খতিয়ান ও রেকর্ড সংশোধন এবং দাখিলা সংক্রান্ত সার্বক্ষণিক সহায়তা।',
    descriptionEn: 'E-Mutation status, land development tax payments, Khatian records, and land registry resolution.',
    isTollFree: false,
    is24_7: false,
    supportsSms: true,
    priorityOrder: 6,
  },
  {
    id: '106',
    number: '106',
    nameBn: 'দুদক অভিযোগ ও তথ্য হটলাইন (দুর্নীতি দমন)',
    nameEn: 'Anti-Corruption Commission (ACC) Hotline',
    departmentBn: 'দুর্নীতি দমন কমিশন (দুদক)',
    departmentEn: 'Anti-Corruption Commission (ACC)',
    category: 'legal',
    descriptionBn: 'ঘুষ, দুর্নীতি, অর্থ আত্মসাৎ ও সরকারি অর্থ অপচয়ের বিরুদ্ধে গোপন তথ্য বা অভিযোগ দাখিলের টোল-ফ্রি লাইন।',
    descriptionEn: 'Toll-free hotline to report bribery, corruption, extortion, and fraudulent government tenders anonymously.',
    isTollFree: true,
    is24_7: false,
    supportsSms: false,
    priorityOrder: 7,
  },
  {
    id: '16430',
    number: '16430',
    nameBn: 'সরকারি আইনি সহায়তা (জাতীয় লিগ্যাল এইড)',
    nameEn: 'National Legal Aid Services Hotline (NLASO)',
    departmentBn: 'আইন, বিচার ও সংসদ বিষয়ক মন্ত্রণালয়',
    departmentEn: 'Ministry of Law, Justice & Parliamentary Affairs',
    category: 'legal',
    descriptionBn: 'অসচ্ছল, দরিদ্র ও বিচারপ্রার্থী নাগরিকদের সম্পূর্ণ সরকারি খরচে আইনজীবী ও আইনি সেবা পাওয়ার জাতীয় হটলাইন।',
    descriptionEn: 'Free legal advice, public court representation, and mediation support for underprivileged citizens.',
    isTollFree: true,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 8,
  },
  {
    id: '1098',
    number: '1098',
    nameBn: 'চাইল্ড হেল্পলাইন (শিশু সুরক্ষা ও সংকট)',
    nameEn: 'Child Helpline Bangladesh',
    departmentBn: 'সমাজসেবা অধিদপ্তর ও ইউনিসেফ',
    departmentEn: 'Department of Social Services & UNICEF',
    category: 'safety',
    descriptionBn: 'ঝুঁকিতে থাকা শিশুদের উদ্ধার, শিশুশ্রম প্রতিরোধ, হারিয়ে যাওয়া শিশু সন্ধান ও মানসিক কাউন্সিলিং সেবা।',
    descriptionEn: 'Child protection against violence, human trafficking, forced labor, mental trauma, and family tracing.',
    isTollFree: true,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 9,
  },
  {
    id: '16575',
    number: '16575',
    nameBn: 'জাতীয় পরিচয়পত্র ও এনআইডি সেবা',
    nameEn: 'NID Wing & Smart Card Helpline',
    departmentBn: 'বাংলাদেশ নির্বাচন কমিশন',
    departmentEn: 'Bangladesh Election Commission',
    category: 'civic',
    descriptionBn: 'জাতীয় পরিচয়পত্র সংশোধন, হারিয়ে যাওয়া এনআইডি পুনঃমুদ্রণ, বায়োমেট্রিক ও ভোটার তালিকা সংক্রান্ত সেবা।',
    descriptionEn: 'National ID card corrections, lost NID reprints, voter card transfer, and smart NID status.',
    isTollFree: false,
    is24_7: false,
    supportsSms: true,
    priorityOrder: 10,
  },
  {
    id: '16163',
    number: '16163',
    nameBn: 'কৃষি কল সেন্টার (কৃষক পরামর্শ বাতায়ন)',
    nameEn: 'Agriculture Call Center (Krishi Call Center)',
    departmentBn: 'কৃষি মন্ত্রণালয় (কৃষি তথ্য সার্ভিস)',
    departmentEn: 'Ministry of Agriculture (AIS)',
    category: 'agriculture',
    descriptionBn: 'ফসল, পশুপালন, হাঁস-মুরগি, মৎস্য চাষ ও কীটনাশক ব্যবহারের জন্য সরকারি কৃষি বিশেষজ্ঞদের সরাসরি পরামর্শ।',
    descriptionEn: 'Direct agronomy support for farmers, livestock health, fisheries, fertilizer dosage, and pest control.',
    isTollFree: false,
    is24_7: false,
    supportsSms: false,
    priorityOrder: 11,
  },
  {
    id: '16793',
    number: '16793',
    nameBn: 'সর্বজনীন পেনশন স্কিম হেল্পলাইন (UPension)',
    nameEn: 'Universal Pension Scheme Helpline',
    departmentBn: 'জাতীয় পেনশন কর্তৃপক্ষ, অর্থ বিভাগ',
    departmentEn: 'National Pension Authority, Finance Division',
    category: 'finance',
    descriptionBn: 'প্রবাস, প্রগতি, সুরক্ষা ও সমতা পেনশন স্কিমে নিবন্ধন, মাসিক চাঁদা প্রদান ও পেনশনার সহায়তার হটলাইন।',
    descriptionEn: 'Universal pension registration, installment tracking, fund withdrawal, and online verification assistance.',
    isTollFree: false,
    is24_7: false,
    supportsSms: false,
    priorityOrder: 12,
  },
  {
    id: '16444',
    number: '16444',
    nameBn: 'ট্যুরিস্ট পুলিশ বাংলাদেশ হেল্পলাইন',
    nameEn: 'Tourist Police Bangladesh Helpline',
    departmentBn: 'ট্যুরিস্ট পুলিশ, বাংলাদেশ পুলিশ',
    departmentEn: 'Tourist Police, Bangladesh Police',
    category: 'emergency',
    descriptionBn: 'কক্সবাজার, কুয়াকাটা, সাজেক, সুন্দরবনসহ যেকোনো পর্যটন স্থানে ভ্রমণকারীদের সার্বিক নিরাপত্তা ও প্রতারণা রোধে।',
    descriptionEn: 'Safety, harassment intervention, lost luggage recovery, and assistance for domestic/foreign tourists.',
    isTollFree: false,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 13,
  },
  {
    id: '16307',
    number: '16307',
    nameBn: 'ই-পাসপোর্ট ও ভিসা তথ্য সেবা',
    nameEn: 'E-Passport & Visa Call Center',
    departmentBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP)',
    departmentEn: 'Department of Immigration & Passports',
    category: 'civic',
    descriptionBn: 'ই-পাসপোর্ট আবেদন ট্র্যাকিং, ডেলিভারি তারিখ, ফি জমা ও পুলিশ ভেরিফিকেশন সংক্রান্ত সঠিক তথ্য।',
    descriptionEn: 'Online passport status tracking, biometric schedule, correction issues, and regional office routing.',
    isTollFree: false,
    is24_7: false,
    supportsSms: true,
    priorityOrder: 14,
  },
  {
    id: '16474',
    number: '16474',
    nameBn: 'প্রবাসী কল্যাণ কল সেন্টার (ওয়েজ আর্নার্স)',
    nameEn: 'Probashi Kallyan / Wage Earners Helpline',
    departmentBn: 'প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়',
    departmentEn: 'Ministry of Expatriates Welfare & Overseas Employment',
    category: 'civic',
    descriptionBn: 'বিদেশগামী কর্মী, রেমিট্যান্স যোদ্ধা এবং প্রবাসে বিপদাপন্ন কর্মীদের উদ্ধার ও আইনি সাহায্যের তথ্য।',
    descriptionEn: 'Protection of migrant workers, employer grievances, consular rescue, and repatriation services.',
    isTollFree: false,
    is24_7: true,
    supportsSms: true,
    priorityOrder: 15,
  },
  {
    id: '19949',
    number: '19949',
    nameBn: 'বাংলাদেশ রেলওয়ে হেল্পলাইন ও টিকিট সহায়তা',
    nameEn: 'Bangladesh Railway Inquiry & Helpdesk',
    departmentBn: 'বাংলাদেশ রেলওয়ে, রেলপথ মন্ত্রণালয়',
    departmentEn: 'Bangladesh Railway',
    category: 'civic',
    descriptionBn: 'ট্রেনের সময়সূচি, টিকিট রিফান্ড সংক্রান্ত অনুসন্ধান, আসন প্রাপ্যতা ও ভ্রমণকালীন জরুরি নিরাপত্তা।',
    descriptionEn: 'Railway timetables, seat availability, e-ticketing dispute resolution, and security in trains.',
    isTollFree: false,
    is24_7: true,
    supportsSms: false,
    priorityOrder: 16,
  },
];

export interface SosTemplate {
  id: string;
  titleBn: string;
  titleEn: string;
  icon: string;
  defaultRecipient: string;
  messageBn: string;
  messageEn: string;
}

export const SOS_TEMPLATES: SosTemplate[] = [
  {
    id: 'general_danger',
    titleBn: '🚨 জরুরি বিপদ / তাৎক্ষণিক পুলিশ প্রয়োজন',
    titleEn: 'General Emergency / Police Assistance',
    icon: 'ShieldAlert',
    defaultRecipient: '999',
    messageBn: 'জরুরি বিপদ! আমি নিরাপত্তাহীন অবস্থায় বিপদে পড়েছি। আমার অবস্থান: {LOCATION}। অবিলম্বে পুলিশের সাহায্য ও টহল টিম পাঠানোর অনুরোধ করছি।',
    messageEn: 'EMERGENCY! I am in immediate physical distress. My current GPS location: {LOCATION}. Please dispatch police patrol immediately.',
  },
  {
    id: 'road_accident',
    titleBn: '🚑 সড়ক দুর্ঘটনা / অ্যাম্বুলেন্স প্রয়োজন',
    titleEn: 'Road Accident / Immediate Ambulance',
    icon: 'Ambulance',
    defaultRecipient: '999',
    messageBn: 'গুরুতর সড়ক দুর্ঘটনা ঘটেছে! কয়েকজন আহত ব্যক্তি আশঙ্কাজনক অবস্থায় আছেন। স্থান: {LOCATION}। অতি দ্রুত জরুরি অ্যাম্বুলেন্স ও পুলিশ ফোর্স পাঠান।',
    messageEn: 'Severe road accident reported! Injured individuals require urgent medical attention. Location: {LOCATION}. Dispatch ambulance immediately.',
  },
  {
    id: 'fire_hazard',
    titleBn: '🚒 অগ্নিকাণ্ড / ফায়ার সার্ভিস তলব',
    titleEn: 'Fire Incident / Fire Service Dispatch',
    icon: 'Flame',
    defaultRecipient: '999',
    messageBn: 'ভয়াবহ অগ্নিকাণ্ডের ঘটনা ঘটেছে! দ্রুত বিস্তার লাভ করছে। অবস্থান: {LOCATION}। দ্রুত ফায়ার সার্ভিসের উদ্ধারকারী দল ও পানির গাড়ি পাঠান।',
    messageEn: 'Fire outbreak! Spreading quickly. Location: {LOCATION}. Please dispatch Fire Service and Civil Defence rescue teams immediately.',
  },
  {
    id: 'harassment',
    titleBn: '🛡️ নারী নির্যাতন / ইভটিজিংয়ের শিকার',
    titleEn: 'Women Harassment / Stalking Alert',
    icon: 'ShieldCheck',
    defaultRecipient: '109',
    messageBn: 'জরুরি সাহায্য চাই! নারী নির্যাতন ও অনাকাঙ্ক্ষিত উত্ত্যক্তকরণের শিকার হয়েছি। বর্তমান অবস্থান: {LOCATION}। দ্রুত আইনি হস্তক্ষেপ প্রয়োজন।',
    messageEn: 'Urgent help needed! Facing active harassment/abuse against female citizen. Current Location: {LOCATION}. Immediate legal intervention requested.',
  },
  {
    id: 'medical_critical',
    titleBn: '🏥 আকস্মিক গুরুতর অসুস্থতা / হার্ট অ্যাটাক',
    titleEn: 'Severe Medical Crisis / Cardiac Alert',
    icon: 'HeartPulse',
    defaultRecipient: '16263',
    messageBn: 'বাড়িতে একজন ব্যক্তি গুরুতর অসুস্থ হয়ে সংজ্ঞা হারিয়েছেন / শ্বাসকষ্ট ও বুকে তীব্র ব্যথা। অবস্থান: {LOCATION}। দ্রুত অ্যাম্বুলেন্স ও ডাক্তার সহায়তা চাই।',
    messageEn: 'Critical medical crisis! Patient unconscious/severe chest pain. Location: {LOCATION}. Need urgent ambulance and physician direction.',
  },
  {
    id: 'robbery',
    titleBn: '⚠️ চুরি / ছিনতাই / দস্যুতা চলছে',
    titleEn: 'Active Robbery / Mugging in Progress',
    icon: 'AlertTriangle',
    defaultRecipient: '999',
    messageBn: 'ছিনতাই / ডাকাতির ঘটনা ঘটছে! দুষ্কৃতিকারীরা অস্ত্রসহ অবস্থান করছে। স্থান: {LOCATION}। দ্রুত ফোর্স পাঠিয়ে রক্ষা করার অনুরোধ।',
    messageEn: 'Active robbery/mugging happening now! Armed assailants present. Location: {LOCATION}. Send quick police intervention immediately.',
  },
];

export interface EmergencyHospital {
  id: string;
  nameBn: string;
  nameEn: string;
  divisionBn: string;
  districtBn: string;
  phone: string;
  ambulancePhone: string;
  specialtyBn: string;
  specialtyEn: string;
  addressBn: string;
}

export const EMERGENCY_HOSPITALS: EmergencyHospital[] = [
  {
    id: 'dmch',
    nameBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)',
    nameEn: 'Dhaka Medical College & Hospital',
    divisionBn: 'ঢাকা',
    districtBn: 'ঢাকা',
    phone: '02-55165088',
    ambulancePhone: '01711-248888',
    specialtyBn: 'দেশের সর্ববৃহৎ জরুরি ট্রমা ও আইসিইউ রেফারেল সেন্টার',
    specialtyEn: 'Largest emergency trauma & tertiary ICU referral center',
    addressBn: 'বক্সিবাজার, ঢাকা ১০০০',
  },
  {
    id: 'burn_inst',
    nameBn: 'শেখ হাসিনা জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট',
    nameEn: 'Sheikh Hasina National Institute of Burn & Plastic Surgery',
    divisionBn: 'ঢাকা',
    districtBn: 'ঢাকা',
    phone: '02-223381404',
    ambulancePhone: '01711-248888',
    specialtyBn: 'বিশেষায়িত জরুরি অগ্নিদগ্ধ, কেমিক্যাল বার্ন ও প্লাস্টিক রিকনস্ট্রাকশন',
    specialtyEn: 'Specialized 24/7 emergency severe burn care & trauma ICU',
    addressBn: 'চাঁনখারপুল, ঢাকা',
  },
  {
    id: 'nitor',
    nameBn: 'পঙ্গু হাসপাতাল (নিটোর - NITOR)',
    nameEn: 'National Institute of Traumatology & Orthopedic Rehab (NITOR)',
    divisionBn: 'ঢাকা',
    districtBn: 'ঢাকা',
    phone: '02-9144190',
    ambulancePhone: '01711-234567',
    specialtyBn: 'জাতীয় জরুরি অর্থোপেডিক ট্রমা, অস্থিভঙ্গ ও হাত-পা কাটা দুর্ঘটনা',
    specialtyEn: 'National apex center for orthopedic bone fractures & trauma',
    addressBn: 'শের-ই-বাংলা নগর, ঢাকা ১২০৭',
  },
  {
    id: 'nicvd',
    nameBn: 'জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল (NICVD)',
    nameEn: 'National Institute of Cardiovascular Diseases (NICVD)',
    divisionBn: 'ঢাকা',
    districtBn: 'ঢাকা',
    phone: '02-9122560',
    ambulancePhone: '01711-233445',
    specialtyBn: '২৪ ঘণ্টা জরুরি হার্ট অ্যাটাক ও ক্যাথল্যাব এনজিওগ্রাম সেবা',
    specialtyEn: '24/7 acute myocardial infarction (heart attack) & CCU emergency',
    addressBn: 'শের-ই-বাংলা নগর, ঢাকা',
  },
  {
    id: 'cmch',
    nameBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (CMCH)',
    nameEn: 'Chattogram Medical College Hospital',
    divisionBn: 'চট্টগ্রাম',
    districtBn: 'চট্টগ্রাম',
    phone: '031-619400',
    ambulancePhone: '01713-108500',
    specialtyBn: 'বৃহত্তর চট্টগ্রাম অঞ্চলের প্রধান জরুরি ট্রমা ও রেফারেল হাসপাতাল',
    specialtyEn: 'Apex tertiary emergency & trauma care center for Chattogram',
    addressBn: 'কেবি ফজলে কাদের রোড, চকবাজার, চট্টগ্রাম',
  },
  {
    id: 'rmch',
    nameBn: 'রাজশাহী মেডিকেল কলেজ হাসপাতাল (RMCH)',
    nameEn: 'Rajshahi Medical College Hospital',
    divisionBn: 'রাজশাহী',
    districtBn: 'রাজশাহী',
    phone: '0721-772150',
    ambulancePhone: '01711-408990',
    specialtyBn: 'উত্তরবঙ্গের প্রধান জরুরি ট্রমা, বিষক্রিয়া (Poisoning) ও রেফারেল ইউনিট',
    specialtyEn: 'Premier northern trauma center, toxicology & critical emergency',
    addressBn: 'লক্ষ্মীপুর, রাজশাহী',
  },
  {
    id: 'somch',
    nameBn: 'সিলেট এম এ জি ওসমানী মেডিকেল কলেজ হাসপাতাল',
    nameEn: 'Sylhet MAG Osmani Medical College Hospital',
    divisionBn: 'সিলেট',
    districtBn: 'সিলেট',
    phone: '0821-713487',
    ambulancePhone: '01712-054545',
    specialtyBn: 'সিলেট বিভাগের প্রধান জরুরি সেবা ও ইনটেনসিভ কেয়ার ইউনিট',
    specialtyEn: 'Leading acute trauma and tertiary hospital in Sylhet division',
    addressBn: 'কাজলশাহ, সিলেট',
  },
  {
    id: 'kmch',
    nameBn: 'খুলনা মেডিকেল কলেজ হাসপাতাল (KMCH)',
    nameEn: 'Khulna Medical College Hospital',
    divisionBn: 'খুলনা',
    districtBn: 'খুলনা',
    phone: '041-760350',
    ambulancePhone: '01711-890123',
    specialtyBn: 'দক্ষিণাঞ্চলের প্রধান জরুরি ট্রমা ও নিউরোলজিক্যাল কেয়ার ইউনিট',
    specialtyEn: 'Apex emergency and acute neurotrauma facility for southwestern zone',
    addressBn: 'বয়রা, খুলনা',
  },
  {
    id: 'sbmch',
    nameBn: 'বরিশাল শের-ই-বাংলা মেডিকেল কলেজ হাসপাতাল (SBMCH)',
    nameEn: 'Sher-e-Bangla Medical College Hospital (SBMCH)',
    divisionBn: 'বরিশাল',
    districtBn: 'বরিশাল',
    phone: '0431-2173550',
    ambulancePhone: '01711-987654',
    specialtyBn: 'উপকূলীয় বরিশাল অঞ্চলের সর্ববৃহৎ ট্রমা ও স্পেশালাইজড কেয়ার',
    specialtyEn: 'Major emergency referral center for the coastal Barishal region',
    addressBn: 'বান্দ রোড, বরিশাল',
  },
  {
    id: 'rpmch',
    nameBn: 'রংপুর মেডিকেল কলেজ হাসপাতাল (RpMCH)',
    nameEn: 'Rangpur Medical College Hospital',
    divisionBn: 'রংপুর',
    districtBn: 'রংপুর',
    phone: '0521-62400',
    ambulancePhone: '01711-123789',
    specialtyBn: 'রংপুর বিভাগের প্রধান জরুরি সার্জারি ও পেডিয়াট্রিক ট্রমা সেন্টার',
    specialtyEn: 'Top acute care, burn unit and trauma center for Rangpur',
    addressBn: 'মেডিকেল পূর্ব গেট, রংপুর',
  },
];

export interface BloodBankCenter {
  id: string;
  nameBn: string;
  nameEn: string;
  cityBn: string;
  phone: string;
  hotline: string;
  availableHours: string;
  addressBn: string;
}

export const BLOOD_BANKS: BloodBankCenter[] = [
  {
    id: 'red_crescent_dhaka',
    nameBn: 'বাংলাদেশ রেড ক্রিসেন্ট জাতীয় রক্তকেন্দ্র',
    nameEn: 'Bangladesh Red Crescent National Blood Center',
    cityBn: 'ঢাকা',
    phone: '02-9330188',
    hotline: '01811-458524',
    availableHours: '২৪ ঘণ্টা সার্বক্ষণিক (24/7)',
    addressBn: '৭/৫ আওরঙ্গজেব রোড, মোহাম্মদপুর, ঢাকা ১২০৭',
  },
  {
    id: 'sandhani_dmch',
    nameBn: 'সন্ধানী জাতীয় রক্ত পরিসঞ্চালন কেন্দ্র (ঢাকা মেডিকেল ইউনিট)',
    nameEn: 'Sandhani National Blood Transfusion (DMCH Unit)',
    cityBn: 'ঢাকা',
    phone: '02-55165088',
    hotline: '01711-884488',
    availableHours: '২৪ ঘণ্টা সার্বক্ষণিক',
    addressBn: 'ঢাকা মেডিকেল কলেজ হোস্টেল ভবন, ঢাকা',
  },
  {
    id: 'quantum_blood',
    nameBn: 'কোয়ান্টাম ল্যাব রক্ত সঞ্চালন সেবা',
    nameEn: 'Quantum Lab Blood Transfusion Service',
    cityBn: 'ঢাকা',
    phone: '02-9351969',
    hotline: '01714-010869',
    availableHours: '২৪ ঘণ্টা সার্বক্ষণিক',
    addressBn: '৩১/ভি, শিল্পাচার্য জয়নুল আবেদিন সড়ক, শান্তিনগর, ঢাকা',
  },
  {
    id: 'sandhani_cmch',
    nameBn: 'সন্ধানী চট্টগ্রাম মেডিকেল কলেজ ইউনিট',
    nameEn: 'Sandhani CMCH Blood Center',
    cityBn: 'চট্টগ্রাম',
    phone: '031-616867',
    hotline: '01711-098765',
    availableHours: '২৪ ঘণ্টা সার্বক্ষণিক',
    addressBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল চত্বর, চট্টগ্রাম',
  },
  {
    id: 'red_crescent_rajshahi',
    nameBn: 'বাংলাদেশ রেড ক্রিসেন্ট রক্তকেন্দ্র (রাজশাহী)',
    nameEn: 'Red Crescent Blood Center Rajshahi',
    cityBn: 'রাজশাহী',
    phone: '0721-774433',
    hotline: '01712-345678',
    availableHours: 'সকাল ৮টা - রাত ১০টা',
    addressBn: 'গ্রেটার রোড, কাজীহাটা, রাজশাহী',
  },
  {
    id: 'sandhani_somch',
    nameBn: 'সন্ধানী সিলেট এমএজি ওসমানী মেডিকেল ইউনিট',
    nameEn: 'Sandhani SOMCH Blood Center',
    cityBn: 'সিলেট',
    phone: '0821-714000',
    hotline: '01715-223344',
    availableHours: '২৪ ঘণ্টা সার্বক্ষণিক',
    addressBn: 'ওসমানী মেডিকেল ক্যাম্পাস, সিলেট',
  },
];

export interface FirstAidGuide {
  id: string;
  titleBn: string;
  titleEn: string;
  severity: 'extreme' | 'high' | 'medium';
  stepsBn: string[];
  stepsEn: string[];
  warningsBn: string[];
}

export const FIRST_AID_GUIDES: FirstAidGuide[] = [
  {
    id: 'snake_bite',
    titleBn: '🐍 সাপে কাটা রোগীর জরুরি প্রাথমিক চিকিৎসা',
    titleEn: 'Snake Bite Emergency First Aid Protocol',
    severity: 'extreme',
    stepsBn: [
      'রোগীকে আশ্বস্ত করুন এবং সম্পূর্ণ শান্ত ও স্থির রাখুন (দৌড়াদৌড়ি করলে বিষ দ্রুত রক্তে ছড়ায়)।',
      'দংশিত অঙ্গটি (হাত বা পা) কোনোভাবেই নাড়াচাড়া করতে দেবেন না; কাঠের তক্তা বা বাঁশের চটা দিয়ে বেঁধে স্থির রাখুন।',
      'আংটি, ঘড়ি বা আঁটোসাঁটো পোশাক থাকলে দ্রুত খুলে ফেলুন (কারণ কিছুক্ষণের মধ্যে অঙ্গ ফুলে যেতে পারে)।',
      'ক্ষতস্থানটি পরিষ্কার জল দিয়ে আলতো করে ধুয়ে নিন।',
      'কালবিলম্ব না করে নিকটস্থ উপজেলা স্বাস্থ্য কমপ্লেক্স বা জেলা সদর হাসপাতালে নিয়ে যান (সরকারি হাসপাতালে ফ্রি অ্যান্টিভেনম থাকে)।',
    ],
    stepsEn: [
      'Keep the victim calm and completely immobilized (panic accelerates venom absorption).',
      'Immobilize the bitten limb using a splint or firm support.',
      'Remove tight rings, watches, or restrictive clothing before swelling begins.',
      'Gently wash the wound with clean water.',
      'Rush immediately to the nearest Upazila Health Complex or District Hospital with anti-venom.',
    ],
    warningsBn: [
      'দংশন স্থানে কোনো ধারালো ব্লেড বা ছুরি দিয়ে কাটবেন না বা রক্ত চুষে বের করবেন না।',
      'রশি বা তার দিয়ে শক্ত গিট বা টাইট ব্যান্ডেজ বাঁধবেন না (এতে অঙ্গ পচে যেতে পারে)।',
      'ওঝা বা ঝাঁকফুঁকের কাছে গিয়ে সময় নষ্ট করবেন না; একমাত্র অ্যান্টিভেনমই সাপের বিষের বিজ্ঞানসম্মত চিকিৎসা।',
    ],
  },
  {
    id: 'severe_burn',
    titleBn: '🔥 আগুনে পুড়ে যাওয়া রোগীর প্রাথমিক পরিচর্যা',
    titleEn: 'Thermal Burn Initial Treatment',
    severity: 'extreme',
    stepsBn: [
      'পুড়ে যাওয়ার সাথে সাথে আক্রান্ত স্থানে ২০ মিনিট ধরে স্বাভাবিক তাপমাত্রার বহমান পানির ধারা ঢালুন।',
      'পোড়া স্থানের সাথে লেগে থাকা পোশাক টেনে খুলবেন না; আলতো করে আশপাশের শিথিল কাপড় কেটে নিন।',
      'আক্রান্ত স্থান পরিষ্কার ও শুকনা সুতি কাপড় বা জীবাণুমুক্ত গজ দিয়ে ঢেকে রাখুন।',
      'রোগীকে ওরাল স্যালাইন বা প্রচুর পানি পান করতে দিন (পানি শূন্যতা প্রতিরোধে)।',
      'অবিলম্বে নিকটস্থ বার্ন ইউনিট বা হাসপাতালে স্থানান্তর করুন।',
    ],
    stepsEn: [
      'Immediately pour cool running tap water over the burn for at least 20 minutes.',
      'Do not rip off clothes stuck to the burn; trim around loose clothing carefully.',
      'Cover the area with a clean, dry, lint-free cloth or sterile gauze.',
      'Provide oral saline or fluids if the patient is fully conscious.',
      'Transport immediately to the nearest specialized burn center.',
    ],
    warningsBn: [
      'বরফ, টুথপেস্ট, ডিমের কুসুম, গোবর বা তেল কোনো অবস্থাতেই পোড়া স্থানে লাগাবেন না।',
      'শরীরে ওঠা ফোসকা কখনই ফাটাবেন না (এতে ব্যাকটেরিয়াল ইনফেকশন হয়)।',
    ],
  },
  {
    id: 'stroke_fast',
    titleBn: '🧠 স্ট্রোকের লক্ষণ ও তাৎক্ষণিক করণীয় (F.A.S.T)',
    titleEn: 'Acute Stroke Symptoms & Fast Response',
    severity: 'extreme',
    stepsBn: [
      'F (Face - মুখ বেঁকে যাওয়া): রোগীকে হাসতে বলুন, মুখের একপাশ ঝুলে পড়ছে কি না লক্ষ্য করুন।',
      'A (Arms - হাত দুর্বলতা): দুই হাত একসাথে উপরে তুলতে বলুন, একটি হাত নিচে পড়ে যাচ্ছে কি না দেখুন।',
      'S (Speech - কথা জড়িয়ে যাওয়া): একটি সহজ বাক্য বলতে বলুন, কথা অস্পষ্ট বা এলোমেলো হচ্ছে কি না শুনুন।',
      'T (Time - দ্রুত হাসপাতালে নেওয়া): এই তিনটি লক্ষণের যেকোনো একটি দেখা মাত্র ৪.৫ ঘণ্টার (Golden Hour) মধ্যে সিটি স্ক্যান সুবিধাযুক্ত হাসপাতালে পৌঁছান।',
    ],
    stepsEn: [
      'F - Face Drooping: Ask the person to smile; check if one side droops.',
      'A - Arm Weakness: Ask them to raise both arms; check if one drifts downward.',
      'S - Speech Difficulty: Ask them to repeat a simple sentence; notice slurring.',
      'T - Time to call 999: Rush to a stroke-ready hospital within the 4.5 hour thrombolytic golden window.',
    ],
    warningsBn: [
      'রোগীকে কোনো খাদ্য বা তরল খাওয়ানোর চেষ্টা করবেন না (শ্বাসরোধের ঝুঁকি থাকে)।',
      'রক্তচাপ কমানোর ওষুধ ডাক্তারের নির্দেশ ছাড়া নিজে নিজে খাওয়াবেন না।',
    ],
  },
  {
    id: 'electric_shock',
    titleBn: '⚡ বিদ্যুৎস্পৃষ্ট ব্যক্তির জরুরি উদ্ধার ও সহায়তা',
    titleEn: 'Electric Shock Emergency Management',
    severity: 'extreme',
    stepsBn: [
      'নিজের নিরাপত্তা নিশ্চিত করুন! আক্রান্ত ব্যক্তিকে খালি হাতে সরাসরি স্পর্শ করবেন না।',
      'তাৎক্ষণিকভাবে মেইন সুইচ বা সার্কিট ব্রেকার অফ করুন অথবা প্লাগ খুলে দিন।',
      'বিদ্যুৎ বন্ধ করা না গেলে শুকনো বাঁশ, কাঠ বা প্লাস্টিক দিয়ে রোগীকে তার থেকে আলতো করে আলাদা করুন।',
      'শ্বাসপ্রশ্বাস পরীক্ষা করুন; শ্বাস বন্ধ থাকলে সাথে সাথে বুকে চাপ দিয়ে কার্ডিয়াক সিপিআর (CPR) শুরু করুন।',
      'বিদ্যুৎ মুক্ত হওয়ার পর রোগীকে অবিলম্বে হাসপাতালে নিয়ে যান।',
    ],
    stepsEn: [
      'Prioritize your safety! Never touch an electrocuted victim with bare hands while live.',
      'Immediately switch off the main circuit breaker or unplug source.',
      'If switch is unreachable, use a dry wooden stick or rubber insulator to push the live wire away.',
      'Check breathing; if absent, initiate immediate chest compressions (CPR).',
      'Transfer rapidly to emergency room for internal tissue monitoring.',
    ],
    warningsBn: [
      'ভেজা লাঠি বা ধাতব কোনো বস্তু ব্যবহার করবেন না।',
      'রোগীর গায়ে পানি ছিটাবেন না যতক্ষণ পর্যন্ত নিশ্চিত না হবেন বিদ্যুৎ সংযোগ পুরোপুরি বিচ্ছিন্ন হয়েছে।',
    ],
  },
];
