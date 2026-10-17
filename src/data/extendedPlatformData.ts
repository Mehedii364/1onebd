// ====================================================================
// ONEBD: Daily Citizen Platform Extended Seed Data
// Covers 25 Production Features + 5 High-Leverage Power Features
// Sources: BBS, NBR, DIP, DNCRP, NGOAB, NCTB, BTEB, BPSC, NLASO
// ====================================================================

import {
  BloodDonorRecord,
  CitizenLegalRightsItem,
  CommunityEventItem,
  CommunityQaItem,
  ConsularGlossaryTerm,
  ConsumerProtectionGuideItem,
  DiagnosticTestItem,
  DigitalLibraryBookItem,
  DisasterReadinessItem,
  DocumentVerificationRecord,
  EducationalInstitutionItem,
  EnvironmentWatchMetric,
  ExamResultPortalItem,
  FamilyOrganizerItem,
  FormAssistantGuide,
  FreelanceResourceItem,
  GovernmentServiceFeeRule,
  GovPortalHealthStatus,
  HajjUmrahPortalItem,
  KrishiAdvisoryItem,
  LandPropertyGuideItem,
  LanguageLearningCard,
  LifeEventsGuideItem,
  MentalWellbeingResource,
  NationalVisitorSpotItem,
  OfficeQueueGuideItem,
  OfficialNoticeFeedItem,
  OpenDatasetRecord,
  PassportVisaGuideItem,
  PensionDeskItem,
  PracticeLabQuestion,
  PublicApiEndpointSpec,
  PublicFacilityItem,
  QualityLabAuditResult,
  QuotationRequestItem,
  RemittanceChannelItem,
  ResearchPaperRecord,
  ScholarshipProgramItem,
  ServiceOutageReport,
  SocialBenefitItem,
  StartupGrantItem,
  StudyPlanItem,
  SupplierBusinessItem,
  TradeDeskResource,
  TrustScoreRecord,
  VehicleDeskItem,
  VerifiedCharityItem,
  VeterinaryCareClinic,
} from '../types/extendedPlatform';

// ====================================================================
// 1. ONEBD Verify Seed Records
// ====================================================================
export const INITIAL_VERIFIED_DOCS: DocumentVerificationRecord[] = [
  {
    id: 'ver-001',
    referenceNumber: 'BD-VR-2026-89104',
    documentType: 'trade_license',
    titleBn: 'ই-ট্রেড লাইসেন্স নিবন্ধন সনদ',
    titleEn: 'e-Trade License Registration Certificate',
    issuedToBn: 'মেসার্স উত্তরা এন্টারপ্রাইজ (স্বত্বাধিকারী: মো: রফিকুল ইসলাম)',
    issuedToEn: 'M/S Uttara Enterprise (Proprietor: Md. Rafiqul Islam)',
    issuingAuthorityBn: 'ঢাকা উত্তর সিটি কর্পোরেশন (অঞ্চল-১, উত্তরা)',
    issuingAuthorityEn: 'Dhaka North City Corporation (Zone-1, Uttara)',
    issuingDate: '2025-07-01',
    expiryDate: '2026-06-30',
    verificationStatus: 'verified',
    officialSourceUrl: 'https://etradelicense.gov.bd/verify',
    digitalSignatureHash: 'sha256-8f4b1029c781a9f02918e3810283c79a',
    verifiedAt: '2026-02-28T10:00:00Z',
  },
  {
    id: 'ver-002',
    referenceNumber: 'BD-VR-2026-40291',
    documentType: 'mutation_khatian',
    titleBn: 'কিউআর কোডযুক্ত ই-নামজারি খতিয়ান (ভূমি মন্ত্রণালয়)',
    titleEn: 'QR Coded e-Mutation Khatian (Ministry of Land)',
    issuedToBn: 'মো: আব্দুল কাদের, পিতা: মৃত জহির উদ্দিন',
    issuedToEn: 'Md. Abdul Kader',
    issuingAuthorityBn: 'সহকারী কমিশনার (ভূমি) কার্যালয়, গাইবান্ধা সদর',
    issuingAuthorityEn: 'Office of the Assistant Commissioner (Land), Gaibandha Sadar',
    issuingDate: '2026-01-15',
    verificationStatus: 'verified',
    officialSourceUrl: 'https://mutation.land.gov.bd/khatian-verify',
    digitalSignatureHash: 'sha256-a178bc9001f372619488310c9d78e5f2',
    verifiedAt: '2026-02-28T10:00:00Z',
  },
];

// ====================================================================
// 2. ONEBD Notice Feed Seed Records
// ====================================================================
export const INITIAL_NOTICE_FEED: OfficialNoticeFeedItem[] = [
  {
    id: 'ntf-001',
    titleBn: '৪৭তম বিসিএস পরীক্ষা ২০২৬ এর লিখিত পরীক্ষার সংশোধিত সময়সূচি',
    titleEn: '47th BCS Written Examination Revised Schedule 2026',
    sourceOrgBn: 'বাংলাদেশ সরকারি কর্ম কমিশন (BPSC)',
    sourceOrgEn: 'Bangladesh Public Service Commission',
    category: 'recruitment',
    categoryBn: 'নিয়োগ ও পরীক্ষা',
    publishDate: '2026-02-26',
    referenceNo: 'বপক/পরীক্ষা/৪৭-বিসিএস/২০২৬-১১২',
    summaryBn: 'আবশ্যিক ও পদ-সংশ্লিষ্ট বিষয়সমূহের লিখিত পরীক্ষার রুটিন কমিশনের অফিসিয়াল ওয়েবসাইটে প্রকাশ করা হয়েছে।',
    summaryEn: 'Detailed routine for compulsory and technical cadres published on BPSC official portal.',
    officialSourceUrl: 'https://bpsc.gov.bd/site/view/notices',
    isUrgent: true,
  },
  {
    id: 'ntf-002',
    titleBn: '২০২৬ শিক্ষাবর্ষের এইচএসসি ও সমমান পরীক্ষার ফরম পূরণের বর্ধিত সময়সীমা',
    titleEn: 'HSC & Equivalent Exam 2026 Form Fill-up Extended Deadline',
    sourceOrgBn: 'মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড, ঢাকা',
    sourceOrgEn: 'Board of Intermediate & Secondary Education, Dhaka',
    category: 'education',
    categoryBn: 'শিক্ষা বোর্ড',
    publishDate: '2026-02-24',
    referenceNo: 'মাউশিবো/ঢাকা/পরীক্ষা/২০২৬/৮৪০',
    summaryBn: 'বিলম্ব ফি ব্যতীত অনলাইনে ফরম পূরণ ও ফি জমার শেষ তারিখ ১০ মার্চ ২০২৬ পর্যন্ত বৃদ্ধি করা হয়েছে।',
    summaryEn: 'Online form fill-up without late fine extended up to 10th March 2026.',
    officialSourceUrl: 'https://dhakaeducationboard.gov.bd/',
    isUrgent: false,
  },
  {
    id: 'ntf-003',
    titleBn: 'সারাদেশে আসন্ন রমজান উপলক্ষ্যে টিসিবির সাশ্রয়ী মূল্যে পণ্য বিক্রি কার্যক্রমের বিজ্ঞপ্তি',
    titleEn: 'TCB Subsidized Commodity Sales Campaign Notification',
    sourceOrgBn: 'ট্রেডিং কর্পোরেশন অব বাংলাদেশ (বাণিজ্য মন্ত্রণালয়)',
    sourceOrgEn: 'Trading Corporation of Bangladesh',
    category: 'gazette',
    categoryBn: 'সরকারি বিজ্ঞপ্তি',
    publishDate: '2026-02-20',
    referenceNo: 'টিসিবি/প্রশাসন/বাজারদর/২০২৬-০১',
    summaryBn: 'ফ্যামিলি কার্ডধারী ১ কোটি পরিবারের নিকট চাল, ডাল, চিনি ও তেল নির্ধারিত বিক্রয়কেন্দ্রে ভর্তুকি মূল্যে সরবরাহ করা হবে।',
    summaryEn: 'Subsidized rice, lentils, sugar, and edible oil delivery for 10 million family card holders.',
    officialSourceUrl: 'https://tcb.gov.bd/',
    isUrgent: false,
  },
];

// ====================================================================
// 3. ONEBD Result Center Seed Records
// ====================================================================
export const INITIAL_RESULT_PORTALS: ExamResultPortalItem[] = [
  {
    id: 'res-001',
    examNameBn: 'এসএসসি / দাখিল / সমমান পাবলিক পরীক্ষা ফলাফল',
    examNameEn: 'SSC / Dakhil / Equivalent Public Examination Results',
    category: 'ssc_hsc',
    categoryBn: 'মাধ্যমিক ও উচ্চমাধ্যমিক',
    governingBodyBn: 'আন্তঃশিক্ষা বোর্ড সমন্বয় কমিটি',
    governingBodyEn: 'Inter-Education Board Coordination Committee',
    resultPublishedDate: '২০২৫-২০২৬ শিক্ষাবর্ষ',
    instructionsBn: [
      'অফিসিয়াল সার্ভারে প্রবেশ করে পরীক্ষার নাম নির্বাচন করুন (SSC/Dakhil)',
      'পরীক্ষার বছর এবং আপনার শিক্ষা বোর্ড ড্রপডাউন থেকে নির্বাচন করুন',
      'রোল নম্বর (৬ ডিজিট) এবং রেজিস্ট্রেশন নম্বর (১০ ডিজিট) প্রবেশ করান',
      'যোগফল সংক্রান্ত সিকিউরিটি ক্যাপচা পূরণ করে "Submit" বাটনে ক্লিক করুন',
    ],
    requiredFieldsBn: ['Roll Number', 'Registration Number', 'Board Name', 'Exam Year'],
    officialResultUrl: 'http://www.educationboardresults.gov.bd/',
    smsInstructionsBn: 'মোবাইল মেসেজ অপশনে গিয়ে লিখুন: SSC <স্পেস> বোর্ডের প্রথম ৩ অক্ষর <স্পেস> রোল <স্পেস> সাল এবং পাঠিয়ে দিন ১৬২২২ নম্বরে।',
    status: 'published',
  },
  {
    id: 'res-002',
    examNameBn: 'সরকারি ও বেসরকারি মেডিকেল কলেজ এমবিবিএস ভর্তি পরীক্ষার ফলাফল',
    examNameEn: 'MBBS Medical Admission Test Results',
    category: 'medical_admission',
    categoryBn: 'মেডিকেল ভর্তি',
    governingBodyBn: 'স্বাস্থ্য শিক্ষা অধিদপ্তর (DGME)',
    governingBodyEn: 'Directorate General of Medical Education',
    resultPublishedDate: '২০২৫-২০২৬ শিক্ষাবর্ষ',
    instructionsBn: [
      'dgme.teletalk.com.bd ওয়েবসাইটে প্রবেশ করুন',
      'আপনার ৭ ডিজিটের রোল নম্বর লিখে রেজাল্ট বাটনে ক্লিক করুন',
      'মেধাতালিকা ও বরাদ্দকৃত মেডিকেল কলেজের তালিকা তাৎক্ষণিক দেখা যাবে',
    ],
    requiredFieldsBn: ['Roll Number (Admission Test)'],
    officialResultUrl: 'http://dgme.teletalk.com.bd/mbbs/result.php',
    status: 'published',
  },
  {
    id: 'res-003',
    examNameBn: 'বিসিএস প্রিলিমিনারি ও লিখিত পরীক্ষার ফলাফল',
    examNameEn: 'BCS Preliminary & Written Examination Results',
    category: 'bcs_recruitment',
    categoryBn: 'বিসিএস নিয়োগ',
    governingBodyBn: 'বাংলাদেশ সরকারি কর্ম কমিশন (BPSC)',
    governingBodyEn: 'Bangladesh Public Service Commission',
    resultPublishedDate: '৪৬তম ও ৪৭তম বিসিএস',
    instructionsBn: [
      'বিপিএসসি অফিশিয়াল পোর্টাল অথবা bpsc.teletalk.com.bd তে প্রবেশ করুন',
      'রেজিস্ট্রেশন বা রোল নম্বর দিয়ে ফলাফল ডাউনলোড করুন',
    ],
    requiredFieldsBn: ['Registration Number / Candidate Roll'],
    officialResultUrl: 'https://bpsc.gov.bd/',
    status: 'published',
  },
];

// ====================================================================
// 4. ONEBD Queue Guide Seed Records
// ====================================================================
export const INITIAL_QUEUE_GUIDES: OfficeQueueGuideItem[] = [
  {
    id: 'que-001',
    officeTypeBn: 'আঞ্চলিক পাসপোর্ট অফিস (আগারগাঁও / বিভাগীয় কার্যালয়)',
    officeTypeEn: 'Regional Passport Office (e-Passport Enrollment)',
    category: 'passport_office',
    appointmentSystem: 'online_token_required',
    tokenBookingPortalUrl: 'https://www.epassport.gov.bd/onlineservices/appointment',
    counterOpeningTime: 'সকাল ৯:০০ টা থেকে বিকাল ৩:৩০ টা (রবি-বৃহস্পতি)',
    peakHoursBn: 'সকাল ১০:৩০ টা থেকে দুপুর ১:০০ টা পর্যন্ত সর্বাধিক ভিড় থাকে।',
    requiredDocumentsChecklistBn: [
      'অনলাইন আবেদন সারসংক্ষেপ (Application Summary) প্রিন্ট কপি',
      'ব্যাংক ফি পরিশোধের মূল চালান বা অনলাইন রসিদ',
      'মূল স্মার্ট এনআইডি কার্ড ও ফটোকপি (১৮ এর নিচে হলে ডিজিটাল জন্মনিবন্ধন ও পিতা-মাতার এনআইডি)',
      'পূর্ববর্তী পাসপোর্ট (যদি থাকে) এবং ফটোকপি',
      'ছাত্র/চাকুরিজীবীর ক্ষেত্রে আইডি কার্ড বা প্রত্যয়নপত্র/এনওসি',
    ],
    averageWaitTimeBn: 'অ্যাপয়েন্টমেন্ট স্লট অনুযায়ী ৩০ থেকে ৪৫ মিনিট',
    priorityCounterInfoBn: 'বীর মুক্তিযোদ্ধা, প্রবীণ নাগরিক (৬৫+) এবং শারীরিক প্রতিবন্ধীদের জন্য নিচতলায় সংরক্ষিত ডেডিকেটেড ১ নং বুথ বিদ্যমান।',
    tipsBn: 'সকাল ৯:০০ টায় প্রথম স্লটে পৌঁছালে বায়োমেট্রিক ও ছবি তোলার কাজ দ্রুততম সময়ে শেষ হয়। চোখে কন্টাক্ট লেন্স বা রঙিন চশমা পরিহার করুন।',
  },
  {
    id: 'que-002',
    officeTypeBn: 'বিআরটিএ মেট্রো সার্কেল অফিস (মিরপুর / ইকুরিয়া / উত্তরা)',
    officeTypeEn: 'BRTA Circle Office (Driving License & Fitness Inspection)',
    category: 'brta',
    appointmentSystem: 'hybrid',
    tokenBookingPortalUrl: 'https://bsp.brta.gov.bd/',
    counterOpeningTime: 'সকাল ৯:০০ টা থেকে বিকাল ৪:০০ টা',
    peakHoursBn: 'সকাল ১১:০০ টা থেকে দুপুর ২:০০ টা',
    requiredDocumentsChecklistBn: [
      'লার্নার ড্রাইভিং লাইসেন্স (পেশাদার/অপেশাদার)',
      'লিখিত, মৌখিক ও ফিল্ড টেস্ট পাসের মূল স্লিপ',
      'রেজিস্টার্ড চিকিৎসকের নিকট থেকে সংগৃহীত মেডিকেল সার্টিফিকেট ফরম',
      'এনআইডি কার্ড ও বর্তমান ঠিকানার ইউটিলিটি বিলের কপি',
      'সরকারি লাইসেন্স ফি জমার রসিদ',
    ],
    averageWaitTimeBn: '১ ঘণ্টা থেকে ১ ঘণ্টা ৩০ মিনিট',
    priorityCounterInfoBn: 'মহিলা ও জ্যেষ্ঠ নাগরিকদের জন্য পৃথক কাউন্টার কার্যকর।',
    tipsBn: 'বিআরটিএ সেবা বাতায়নে (BSP) আগেই অনলাইন ফি প্রদান করে রসিদ প্রিন্ট করে নিলে কাউন্টারে সময় বাঁচে।',
  },
];

// ====================================================================
// 5. ONEBD Fee Calculator Rules (Official Gazettes Sourced)
// ====================================================================
export const INITIAL_FEE_RULES: GovernmentServiceFeeRule[] = [
  {
    id: 'fee-001',
    serviceId: 'passport_regular_48',
    serviceNameBn: 'ই-পাসপোর্ট (৪৮ পৃষ্ঠা, ৫ বছর মেয়াদ - নিয়মিত ২১ কর্মদিবস)',
    serviceNameEn: 'e-Passport 48 Pages 5 Years Regular',
    category: 'passport',
    baseFee: 3500,
    vatRatePercent: 15, // 15% VAT = 525 Tk, Total = 4025 Tk
    sourceGazetteBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর সরকারি গেজেট প্রজ্ঞাপন',
    lastUpdatedDate: '2026-01-01',
  },
  {
    id: 'fee-002',
    serviceId: 'passport_express_48',
    serviceNameBn: 'ই-পাসপোর্ট (৪৮ পৃষ্ঠা, ৫ বছর মেয়াদ - জরুরি ১০ কর্মদিবস)',
    serviceNameEn: 'e-Passport 48 Pages 5 Years Express',
    category: 'passport',
    baseFee: 5500,
    vatRatePercent: 15, // Total 6325 Tk
    sourceGazetteBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর গেজেট',
    lastUpdatedDate: '2026-01-01',
  },
  {
    id: 'fee-003',
    serviceId: 'land_deed_registry',
    serviceNameBn: 'জমি সাব-কবলা দলিল রেজিস্ট্রি ফি ও কর কাঠামো',
    serviceNameEn: 'Land Sub-Kobla Deed Registration Fee & Taxes',
    category: 'land_registry',
    baseFee: 100, // Registration fee 1% of deed value
    vatRatePercent: 1.5,
    stampDutyPercent: 1.5, // 1.5% Stamp Duty
    gainTaxPercent: 4.0, // Source tax / Gain tax based on area
    sourceGazetteBn: 'জাতীয় রাজস্ব বোর্ড অর্থ আইন ও অর্থ মন্ত্রণালয় দলিল ফি প্রজ্ঞাপন',
    lastUpdatedDate: '2026-01-01',
  },
];

// ====================================================================
// 6. ONEBD Vehicle Desk Seed Records
// ====================================================================
export const INITIAL_VEHICLE_DESK: VehicleDeskItem[] = [
  {
    id: 'veh-001',
    titleBn: 'অপেশাদার স্মার্ট ড্রাইভিং লাইসেন্স গ্রহণ নির্দেশিকা',
    titleEn: 'Non-Professional Smart Card Driving License Guide',
    serviceType: 'smart_card_driving',
    serviceTypeBn: 'ড্রাইভিং লাইসেন্স',
    stepsBn: [
      'bsp.brta.gov.bd তে নিবন্ধন করে শিক্ষানবিস (লার্নার) লাইসেন্স ডাউনলোড করুন',
      'নির্ধারিত তারিখে বিআরটিএ কেন্দ্রে ট্রাফিক সাইন, ইঞ্জিন জ্ঞান ও প্র্যাকটিক্যাল ফিল্ড টেস্ট দিন',
      'পরীক্ষায় উত্তীর্ণ হওয়ার পর স্মার্ট কার্ড ফি (৳ ৫,৫৭২) অনলাইনে জমা দিন',
      'বায়োমেট্রিক (আঙুলের ছাপ ও ছবি) দেওয়ার পর কুরিয়ার বা শাখা থেকে কার্ড গ্রহণ করুন',
    ],
    requiredDocumentsBn: [
      'জাতীয় পরিচয়পত্র (এনআইডি) এর কপি',
      'রেজিস্টার্ড চিকিৎসকের সত্যায়িত মেডিকেল ফিটনেস সার্টিফিকেট',
      'শিক্ষাগত যোগ্যতার সনদ (ন্যূনতম ৮ম শ্রেণি পাস)',
      'ইউটিলিটি বিলের কপি (বর্তমান ঠিকানা প্রমাণের জন্য)',
    ],
    feeStructureBn: 'লার্নার ফি ৳ ৭৩৪ (১ ক্যাটাগরি) / ৳ ১,১৫০ (২ ক্যাটাগরি); স্মার্ট কার্ড ফি ৳ ৫,৫৭২ (১৫% ভ্যাটসহ)',
    officialBspPortalUrl: 'https://bsp.brta.gov.bd/',
    estimatedTimelineBn: 'পরীক্ষা পাস ও বায়োমেট্রিকের পর ১৫ থেকে ৩০ কর্মদিবস',
  },
  {
    id: 'veh-002',
    titleBn: 'মোটরসাইকেল ও গাড়ির ডিজিটাল ট্যাক্স টোকেন নবায়ন',
    titleEn: 'Digital Tax Token Renewal for Motorcycle and Cars',
    serviceType: 'tax_token',
    serviceTypeBn: 'ট্যাক্স টোকেন',
    stepsBn: [
      'বিআরটিএ সেবা বাতায়নে লগইন করে গাড়ির রেজিস্ট্রেশন নম্বর ও চেসিস নম্বরের শেষ ৪ ডিজিট দিন',
      'বিকাশ, নগদ বা ব্যাংক কার্ডের মাধ্যমে স্বয়ংক্রিয় ফি পরিশোধ করুন',
      'কিউআর কোডযুক্ত ডিজিটাল ট্যাক্স টোকেন তাত্ক্ষণিক ডাউনলোড ও প্রিন্ট করুন (অফিসে যাওয়ার প্রয়োজন নেই)',
    ],
    requiredDocumentsBn: [
      'পূর্ববর্তী ট্যাক্স টোকেনের তথ্য',
      'গাড়ির মূল ডিজিটাল রেজিস্ট্রেশন সার্টিফিকেট (স্মার্ট কার্ড)',
    ],
    feeStructureBn: 'মোটরসাইকেল: ৳ ২,৩০০ (২ বছর মেয়াদি); প্রাইভেট কার (১৫০০ সিসি): ৳ ১৫,০০০/বাৎসরিক',
    officialBspPortalUrl: 'https://bsp.brta.gov.bd/taxTokenRenewal',
    estimatedTimelineBn: 'তাৎক্ষণিক (অনলাইন ই-পেমেন্ট সম্পন্ন হলে ৫ মিনিট)',
  },
];

// ====================================================================
// 7. ONEBD Social Benefits Seed Records
// ====================================================================
export const INITIAL_SOCIAL_BENEFITS: SocialBenefitItem[] = [
  {
    id: 'ben-001',
    schemeNameBn: 'জাতীয় বয়স্ক ভাতা কর্মসূচি',
    schemeNameEn: 'National Old Age Allowance Scheme',
    ministryBn: 'সমাজকল্যাণ মন্ত্রণালয় ও সমাজসেবা অধিদপ্তর',
    benefitAmountBn: '৳ ৬০০ / প্রতি মাসে (সরাসরি নগদ/বিকাশ একাউন্টে)',
    targetGroupBn: '৬৫ বছর বা তদূর্ধ্ব পুরুষ এবং ৬২ বছর বা তদূর্ধ্ব অসচ্ছল নারী',
    eligibilityConditionsBn: [
      'বাংলাদেশের স্থায়ী নাগরিক এবং সংশ্লিষ্ট এলাকার বাসিন্দা হতে হবে',
      'বার্ষিক গড় আয় ১০,০০০ টাকার কম হতে হবে',
      'অন্য কোনো সরকারি পেনশন বা নিয়মিত ভাতাভোগী হওয়া যাবে না',
    ],
    requiredDocumentsBn: [
      'আবেদনকারীর মূল জাতীয় পরিচয়পত্র (এনআইডি)',
      'সক্রিয় মোবাইল ফিনান্সিয়াল সার্ভিস (বিকাশ/নগদ) হিসাব নম্বর',
      'পাসপোর্ট সাইজের রঙিন ছবি',
    ],
    applicationChannelBn: 'স্থানীয় ইউনিয়ন পরিষদ / পৌরসভা সমাজসেবা কার্যালয়ে অথবা mygov.bd পোর্টাল',
    officialCircularUrl: 'http://dss.gov.bd/site/page/old-age-allowance',
    helpline: '১০৯৮ / ১৬১০৮',
  },
  {
    id: 'ben-002',
    schemeNameBn: 'বিধবা ও স্বামী নিগৃহীতা ভাতা',
    schemeNameEn: 'Widow & Deserted Women Allowance',
    ministryBn: 'সমাজকল্যাণ মন্ত্রণালয়',
    benefitAmountBn: '৳ ৫৫০ / প্রতি মাসে (মোবাইল ব্যাংকিংয়ের মাধ্যমে)',
    targetGroupBn: 'অসচ্ছল, স্বামীহারা ও তালাকপ্রাপ্তা/পরিত্যক্তা নারী',
    eligibilityConditionsBn: [
      'বিধবা অথবা স্বামী পরিত্যক্তা দরিদ্র নারী',
      'বার্ষিক আয় ১২,০০০ টাকার কম',
    ],
    requiredDocumentsBn: [
      'স্বামীর মৃত্যু সনদ অথবা তালাকনামা/পরিত্যক্তা প্রত্যয়ন',
      'আবেদনকারী নারীর এনআইডি কার্ড ও ছবি',
    ],
    applicationChannelBn: 'ইউনিয়ন পরিষদ বা পৌরসভা সমাজসেবা অফিসার',
    officialCircularUrl: 'http://dss.gov.bd/',
    helpline: '১০৯৮',
  },
  {
    id: 'ben-003',
    schemeNameBn: 'প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্ট উপবৃত্তি (স্নাতক ও এইচএসসি)',
    schemeNameEn: 'Prime Minister’s Education Assistance Trust Stipend',
    ministryBn: 'মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ, শিক্ষা মন্ত্রণালয়',
    benefitAmountBn: 'এককালীন ৳ ৫,০০০ (স্নাতক) / ৳ ৩,৫০০ (এইচএসসি)',
    targetGroupBn: 'দরিদ্র ও মেধাবী নিয়মিত শিক্ষার্থী',
    eligibilityConditionsBn: [
      'সরকারি ও এমপিওভুক্ত শিক্ষা প্রতিষ্ঠানের নিয়মিত শিক্ষার্থী',
      'অভিভাবকের বার্ষিক আয় ২,০০,০০০ টাকার নিচে হতে হবে',
    ],
    requiredDocumentsBn: [
      'শিক্ষার্থীর জন্মনিবন্ধন বা এনআইডি',
      'শিক্ষা প্রতিষ্ঠান প্রধানের প্রত্যয়নপত্র',
      'বিগত পাবলিক পরীক্ষার মার্কশিট',
    ],
    applicationChannelBn: 'https://pmeat.gov.bd/ এর মাধ্যমে অনলাইন আবেদন',
    officialCircularUrl: 'https://pmeat.gov.bd/',
    helpline: '০২-২২২২৬৩৩৮০',
  },
];

// ====================================================================
// 8. ONEBD Blood Connect Seed Records
// ====================================================================
export const INITIAL_BLOOD_DONORS: BloodDonorRecord[] = [
  {
    id: 'bld-001',
    fullName: 'মো: তানভীর আহমেদ',
    bloodGroup: 'O+',
    divisionId: 'rangpur',
    districtId: 'gaibandha',
    districtNameBn: 'গাইবান্ধা',
    upazilaNameBn: 'গাইবান্ধা সদর',
    contactNumber: '০১৭১১-****২৪',
    lastDonationDate: '2025-11-10',
    isAvailable: true,
    registeredAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'bld-002',
    fullName: 'আব্দুল্লাহ আল মামুন',
    bloodGroup: 'A+',
    divisionId: 'dhaka',
    districtId: 'dhaka',
    districtNameBn: 'ঢাকা',
    upazilaNameBn: 'মিরপুর',
    contactNumber: '০১৭২২-****৮৮',
    lastDonationDate: '2025-12-05',
    isAvailable: true,
    registeredAt: '2026-01-15T12:00:00Z',
  },
  {
    id: 'bld-003',
    fullName: 'ফারজানা ইয়াসমিন',
    bloodGroup: 'B+',
    divisionId: 'rangpur',
    districtId: 'gaibandha',
    districtNameBn: 'গাইবান্ধা',
    upazilaNameBn: 'পলাশবাড়ী',
    contactNumber: '০১৮১৯-****১২',
    lastDonationDate: '2025-10-20',
    isAvailable: true,
    registeredAt: '2026-01-20T14:00:00Z',
  },
  {
    id: 'bld-004',
    fullName: 'সাকিব হাসান',
    bloodGroup: 'AB+',
    divisionId: 'chattogram',
    districtId: 'chattogram',
    districtNameBn: 'চট্টগ্রাম',
    upazilaNameBn: 'পাঁচলাইশ',
    contactNumber: '০১৬৭৭-****৯৯',
    lastDonationDate: '2025-11-28',
    isAvailable: true,
    registeredAt: '2026-01-25T16:00:00Z',
  },
];

// ====================================================================
// 9. ONEBD Relief & Charity Seed Records (NGOAB Verified)
// ====================================================================
export const INITIAL_VERIFIED_CHARITIES: VerifiedCharityItem[] = [
  {
    id: 'chr-001',
    orgNameBn: 'আঞ্জুমান মফিদুল ইসলাম',
    orgNameEn: 'Anjuman Mofidul Islam',
    ngoabRegNumber: 'NGOAB-0041',
    establishedYear: 1905,
    focusAreasBn: ['বেওয়ারিশ মরদেহ দাফন ও সৎকার', 'এতিমখানা ও দরিদ্র শিশুদের বিনামূল্যে শিক্ষা', 'জরুরি অ্যাম্বুলেন্স সেবা'],
    operatingDistrictsBn: ['ঢাকা', 'চট্টগ্রাম', 'রাজশাহী', 'গাইবান্ধা', 'খুলনা'],
    officialWebsiteUrl: 'https://anjuman-bd.org/',
    verifiedStatus: 'ngoab_verified',
    contactPhone: '০২-৯৩৩৭০৬৬ / ০২-৯৩৩৯৯৬৬',
  },
  {
    id: 'chr-002',
    orgNameBn: 'বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি (BDRCS)',
    orgNameEn: 'Bangladesh Red Crescent Society',
    ngoabRegNumber: 'BDRCS-Statutory-1973',
    establishedYear: 1973,
    focusAreasBn: ['ঘূর্ণিঝড় ও বন্যা দুর্যোগে জরুরি মানবিক ত্রাণ', 'সারাদেশে নিরাপদ রক্তদান কেন্দ্র', 'প্রাথমিক চিকিৎসা প্রশিক্ষণ'],
    operatingDistrictsBn: ['৬৪টি জেলার সকল জেলা ইউনিট'],
    officialWebsiteUrl: 'https://bdrcs.org/',
    verifiedStatus: 'government_endorsed',
    contactPhone: '০২-৯৩৩০১৮৬-৮',
  },
  {
    id: 'chr-003',
    orgNameBn: 'জাগো ফাউন্ডেশন (JAAGO Foundation)',
    orgNameEn: 'JAAGO Foundation',
    ngoabRegNumber: 'NGOAB-2491',
    establishedYear: 2007,
    focusAreasBn: ['সুবিধাবঞ্চিত শিশুদের জন্য বিনামূল্যে আধুনিক ডিজিটাল স্কুল', 'যুব উন্নয়ন ও কমিউনিটি ভলান্টিয়ারিং'],
    operatingDistrictsBn: ['ঢাকা', 'বান্দরবান', 'রংপুর', 'রাজশাহী', 'চট্টগ্রাম'],
    officialWebsiteUrl: 'https://jaago.com.bd/',
    verifiedStatus: 'ngoab_verified',
    contactPhone: '০২-৯৮৫২১২১',
  },
];

// ====================================================================
// 10. ONEBD Digital Library Seed Records (NCTB & Public Domain)
// ====================================================================
export const INITIAL_DIGITAL_LIBRARY: DigitalLibraryBookItem[] = [
  {
    id: 'lib-001',
    titleBn: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (সর্বশেষ সংশোধনীসহ)',
    titleEn: 'Constitution of the People’s Republic of Bangladesh',
    authorBn: 'আইন, বিচার ও সংসদ বিষয়ক মন্ত্রণালয়',
    category: 'law_constitution',
    categoryBn: 'আইন ও সংবিধান',
    publisherBn: 'বাংলাদেশ সরকারি মুদ্রণালয় (BG Press)',
    language: 'bn',
    format: 'PDF',
    fileSizeLabel: '৪.২ মেগাবাইট',
    downloadUrl: 'http://bdlaws.minlaw.gov.bd/act-367.html',
    licenseType: 'Public Domain',
  },
  {
    id: 'lib-002',
    titleBn: 'মাধ্যমিক বাংলা সাহিত্য (নবম-দশম শ্রেণি পাঠ্যপুস্তক)',
    titleEn: 'Secondary Bangla Literature (Class 9-10 NCTB)',
    authorBn: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)',
    category: 'nctb_textbook',
    categoryBn: 'এনসিটিবি পাঠ্যবই',
    publisherBn: 'এনসিটিবি (NCTB)',
    language: 'bn',
    format: 'PDF',
    fileSizeLabel: '৮.৫ মেগাবাইট',
    downloadUrl: 'http://nctb.gov.bd/site/page/e-book',
    licenseType: 'NCTB Free Educational',
  },
  {
    id: 'lib-003',
    titleBn: 'কৃষি প্রযুক্তি হাতবই (আধুনিক ফসল উৎপাদন প্রযুক্তি)',
    titleEn: 'Handbook of Agricultural Technology (BARI/DAE)',
    authorBn: 'বাংলাদেশ কৃষি গবেষণা ইনস্টিটিউট (BARI)',
    category: 'science_agriculture',
    categoryBn: 'কৃষি ও পরিবেশ',
    publisherBn: 'কৃষি মন্ত্রণালয়',
    language: 'bn',
    format: 'PDF',
    fileSizeLabel: '১২.১ মেগাবাইট',
    downloadUrl: 'http://bari.gov.bd/',
    licenseType: 'Creative Commons',
  },
];

// ====================================================================
// 11. ONEBD Community Events Calendar Seed Records
// ====================================================================
export const INITIAL_COMMUNITY_EVENTS: CommunityEventItem[] = [
  {
    id: 'evt-001',
    titleBn: 'অমর একুশে বইমেলা ২০২৬',
    titleEn: 'Amar Ekushey Boi Mela 2026',
    category: 'book_fair',
    startDate: '2026-02-01',
    endDate: '2026-02-28',
    venueBn: 'বাংলা একাডেমি প্রাঙ্গণ ও ঐতিহাসিক সোহরাওয়ার্দী উদ্যান',
    districtNameBn: 'ঢাকা',
    organizerBn: 'বাংলা একাডেমি',
    entryFeeBn: 'বিনামূল্যে সবার জন্য উন্মুক্ত',
    officialEventUrl: 'https://ba.gov.bd/',
  },
  {
    id: 'evt-002',
    titleBn: 'ঢাকা আন্তর্জাতিক বাণিজ্য মেলা (DITF)',
    titleEn: 'Dhaka International Trade Fair (DITF)',
    category: 'tech_expo',
    startDate: '2026-01-01',
    endDate: '2026-01-31',
    venueBn: 'বাংলাদেশ-চীন মৈত্রী প্রদর্শনী কেন্দ্র, পূর্বাচল',
    districtNameBn: 'ঢাকা',
    organizerBn: 'রপ্তানি উন্নয়ন ব্যুরো (EPB) ও বাণিজ্য মন্ত্রণালয়',
    entryFeeBn: 'প্রাপ্তবয়স্ক ৳ ৫০, অপ্রাপ্তবয়স্ক ৳ ২৫',
    officialEventUrl: 'https://epb.gov.bd/',
  },
  {
    id: 'evt-003',
    titleBn: 'জাতীয় কৃষি ও ফলমেলা ২০২৬',
    titleEn: 'National Agriculture & Fruit Fair',
    category: 'agriculture_fair',
    startDate: '2026-06-16',
    endDate: '2026-06-20',
    venueBn: 'কৃষিবিদ ইনস্টিটিউশন চত্বর (KIB), ফার্মগেট',
    districtNameBn: 'ঢাকা',
    organizerBn: 'কৃষি সম্প্রসারণ অধিদপ্তর (DAE)',
    entryFeeBn: 'বিনামূল্যে উন্মুক্ত',
    officialEventUrl: 'https://dae.gov.bd/',
  },
];

// ====================================================================
// 12. ONEBD Visitor Guide Seed Records
// ====================================================================
export const INITIAL_VISITOR_SPOTS: NationalVisitorSpotItem[] = [
  {
    id: 'vst-001',
    spotNameBn: 'বাংলাদেশ জাতীয় জাদুঘর',
    spotNameEn: 'Bangladesh National Museum',
    category: 'national_museum',
    districtNameBn: 'ঢাকা',
    visitingHoursBn: 'শনি-বুধ: সকাল ১০:৩০ থেকে বিকাল ৫:৩০; শুক্রবার: বিকাল ৩:৩০ থেকে রাত ৮:০০',
    entryTicketPriceBn: 'বাংলাদেশি নাগরিক ৳ ৪০; সার্কভুক্ত দেশ ৳ ৩০০; বিদেশি পর্যটক ৳ ৫০০',
    closedDayBn: 'বৃহস্পতিবার সাপ্তাহিক ছুটি',
    howToReachBn: 'শাহবাগ মোড়ে অবস্থিত। মেট্রোরেল এমআরটি-৬ এর শাহবাগ স্টেশনে নেমে মাত্র ২ মিনিট হাঁটার দূরত্ব।',
    dosAndDontsBn: ['গ্যালারির ভেতরে ছবি তোলা বা ফ্ল্যাশ ব্যবহার নিষিদ্ধ', 'ভারী ব্যাগ ক্লোকরুমে জমা রাখতে হবে'],
    officialSourceUrl: 'https://bangladeshmuseum.gov.bd/',
  },
  {
    id: 'vst-002',
    spotNameBn: 'ঐতিহাসিক লালবাগ কেল্লা',
    spotNameEn: 'Historic Lalbagh Fort',
    category: 'heritage_ruins',
    districtNameBn: 'ঢাকা',
    visitingHoursBn: 'গ্রীষ্মকাল: সকাল ১০:০০ থেকে সন্ধ্যা ৬:০০; শীতকাল: সকাল ৯:০০ থেকে বিকাল ৫:০০',
    entryTicketPriceBn: 'বাংলাদেশি নাগরিক ৳ ৩০',
    closedDayBn: 'রবিবার পূর্ণ দিবস এবং সোমবার অর্ধদিবস (দুপুর ২:০০ পর্যন্ত) বন্ধ',
    howToReachBn: 'পুরান ঢাকার লালবাগে অবস্থিত। গুলিস্তান বা আজিমপুর থেকে রিকশা বা অটোরিকশায় যাওয়া যায়।',
    dosAndDontsBn: ['প্রাচীন স্থাপনায় দাগ দেওয়া বা ক্ষয়ক্ষতি করা আইনত দণ্ডনীয়'],
    officialSourceUrl: 'http://archaeology.gov.bd/',
  },
  {
    id: 'vst-003',
    spotNameBn: 'কপোতাক্ষ পাড়ের মহাস্থানগড় ও জাদুঘর',
    spotNameEn: 'Mahasthangarh Archaeological Ruins & Museum',
    category: 'heritage_ruins',
    districtNameBn: 'বগুড়া',
    visitingHoursBn: 'সকাল ৯:০০ টা থেকে বিকাল ৫:০০ টা',
    entryTicketPriceBn: 'বাংলাদেশি ৳ ২০',
    closedDayBn: 'রবিবার বন্ধ',
    howToReachBn: 'বগুড়া শহর থেকে মাত্র ১২ কিমি উত্তরে ঢাকা-রংপুর মহাসড়কের পাশে।',
    dosAndDontsBn: ['প্রত্নতাত্ত্বিক এলাকায় ট্র্যাশ ফেলা নিষেধ'],
    officialSourceUrl: 'http://archaeology.gov.bd/',
  },
];

// ====================================================================
// 13. ONEBD Institution Finder Seed Records (EIIN Sourced)
// ====================================================================
export const INITIAL_INSTITUTIONS: EducationalInstitutionItem[] = [
  {
    id: 'ins-001',
    eiinNumber: '107977',
    nameBn: 'ঢাকা কলেজ',
    nameEn: 'Dhaka College',
    type: 'college',
    typeBn: 'সরকারি কলেজ',
    educationBoard: 'ঢাকা শিক্ষা বোর্ড ও ঢাকা বিশ্ববিদ্যালয় অধিভুক্ত',
    districtNameBn: 'ঢাকা',
    upazilaNameBn: 'ধানমন্ডি',
    phone: '০২-৯৬৬৮০৮০',
    website: 'https://dhakacollege.edu.bd/',
    establishedYear: 1841,
  },
  {
    id: 'ins-002',
    eiinNumber: '108274',
    nameBn: 'নটর ডেম কলেজ',
    nameEn: 'Notre Dame College, Dhaka',
    type: 'college',
    typeBn: 'বেসরকারি উচ্চ মাধ্যমিক কলেজ',
    educationBoard: 'ঢাকা শিক্ষা বোর্ড',
    districtNameBn: 'ঢাকা',
    upazilaNameBn: 'মতিঝিল',
    phone: '০২-৭১৯২৩২৫',
    website: 'https://ndc.edu.bd/',
    establishedYear: 1949,
  },
  {
    id: 'ins-003',
    eiinNumber: '121114',
    nameBn: 'গাইবান্ধা সরকারি বালক উচ্চ বিদ্যালয়',
    nameEn: 'Gaibandha Govt. Boys’ High School',
    type: 'school',
    typeBn: 'সরকারি উচ্চ বিদ্যালয়',
    educationBoard: 'দিনাজপুর শিক্ষা বোর্ড',
    districtNameBn: 'গাইবান্ধা',
    upazilaNameBn: 'গাইবান্ধা সদর',
    phone: '০৫৪১-৬১৬৮০',
    website: 'https://gghs.edu.bd/',
    establishedYear: 1885,
  },
  {
    id: 'ins-004',
    eiinNumber: '126490',
    nameBn: 'রাজশাহী কলেজ',
    nameEn: 'Rajshahi College',
    type: 'college',
    typeBn: 'সরকারি ঐতিহ্যবাহী কলেজ',
    educationBoard: 'রাজশাহী শিক্ষা বোর্ড',
    districtNameBn: 'রাজশাহী',
    upazilaNameBn: 'বোয়ালিয়া',
    phone: '০৭২১-৭৭২৫৩৪',
    website: 'https://rc.edu.bd/',
    establishedYear: 1873,
  },
];

// ====================================================================
// 14. ONEBD Scholarship Finder Seed Records
// ====================================================================
export const INITIAL_SCHOLARSHIPS: ScholarshipProgramItem[] = [
  {
    id: 'sch-001',
    programTitleBn: 'কমনওয়েলথ মাস্টার্স স্কলারশিপ ২০২৬ (যুক্তরাজ্য)',
    programTitleEn: 'Commonwealth Master’s Scholarships UK',
    providerOrgBn: 'কমনওয়েলথ স্কলারশিপ কমিশন (CSC) ও শিক্ষা মন্ত্রণালয়',
    providerOrgEn: 'Commonwealth Scholarship Commission & MoE Bangladesh',
    targetLevel: 'masters',
    coverageType: 'fully_funded',
    coverageTypeBn: '১০০% সম্পূর্ণ অর্থায়ন (টিউশন, বিমান ভাড়া ও মাসিক ভাতা)',
    applicationDeadline: '2026-10-15',
    eligibilityBn: [
      'বাংলাদেশের স্থায়ী নাগরিক',
      'স্নাতক পর্যায়ে ন্যূনতম প্রথম শ্রেণি বা সিজিপিএ ৩.৫+',
      'যুক্তরাজ্যে উচ্চশিক্ষার পূর্বে আর্থিক অস্বচ্ছলতা প্রমাণ',
    ],
    requiredDocumentsBn: ['সকল অ্যাকাডেমিক ট্রান্সক্রিপ্ট', '২ জন অধ্যাপকের রিকমেন্ডেশন লেটার', 'আইইএলটিএস স্কোর (ন্যূনতম ৬.৫)'],
    officialPortalUrl: 'https://cscuk.fcdo.gov.uk/scholarships/',
  },
  {
    id: 'sch-002',
    programTitleBn: 'ইউকে শেভেনিং স্কলারশিপ (Chevening UK Government Scholarship)',
    programTitleEn: 'Chevening UK Government Scholarship',
    providerOrgBn: 'যুক্তরাজ্য পররাষ্ট্র ও কমনওয়েলথ অফিস (FCDO)',
    providerOrgEn: 'UK Foreign, Commonwealth and Development Office',
    targetLevel: 'masters',
    coverageType: 'fully_funded',
    coverageTypeBn: 'পূর্ণাঙ্গ টিউশন ফি, ভিসা ফি ও জীবনযাত্রার ভাতা',
    applicationDeadline: '2026-11-05',
    eligibilityBn: [
      'স্নাতক সম্পন্ন এবং ন্যূনতম ২ বছরের চাকরির বা কাজের অভিজ্ঞতা (২৮০০ ঘণ্টা)',
      'কোর্স শেষে ন্যূনতম ২ বছর বাংলাদেশে ফেরত আসার অঙ্গীকার',
    ],
    requiredDocumentsBn: ['ডিগ্রি সনদ ও নম্বরপত্র', 'ক্যারিয়ার লিডারশিপ এসে (৪টি প্রবন্ধ)'],
    officialPortalUrl: 'https://www.chevening.org/scholarship/bangladesh/',
  },
];

// ====================================================================
// 15. ONEBD Consumer Help Seed Records (DNCRP 16121)
// ====================================================================
export const INITIAL_CONSUMER_GUIDES: ConsumerProtectionGuideItem[] = [
  {
    id: 'cns-001',
    topicBn: 'পণ্যে অতিরিক্ত মূল্য আদায় ও ওজনে কারচুপির বিরুদ্ধে অভিযোগের নিয়ম',
    topicEn: 'Filing complaints against overpricing and false weights under Consumer Rights Act 2009',
    dncrpHelpline: '16121',
    rulesSummaryBn: 'ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ অনুযায়ী যেকোনো ক্রেতা পণ্য ক্রয়ের ৩০ দিনের মধ্যে উপযুক্ত প্রমাণসহ (ক্যাশ মেমো/রসিদ) অধিদপ্তরে সরাসরি বা অনলাইনে অভিযোগ করতে পারেন।',
    stepsToComplainBn: [
      'ক্রয়কৃত পণ্যের ক্যাশ মেমো বা মূল্য রসিদের ছবি সংরক্ষণ করুন',
      'dncrp.portal.gov.bd তে অনলাইন অভিযোগ ফরম পূরণ করুন অথবা ১৬১২১ হটলাইনে কল করুন',
      'অভিযোগ প্রমাণ হলে অভিযুক্ত প্রতিষ্ঠানকে জরিমানা করা হবে',
      'আইন অনুযায়ী আদায়কৃত জরিমানার ২৫% নগদ অর্থ তাৎক্ষণিকভাবে অভিযোগকারী ক্রেতাকে পুরস্কার হিসেবে প্রদান করা হয়',
    ],
    monetaryRewardPolicyBn: 'জরিমানার ২৫% অর্থ তাৎক্ষণিকভাবে অভিযোগকারী নাগরিককে দেওয়া হয়।',
    officialComplaintPortalUrl: 'http://dncrp.portal.gov.bd/site/forms/complaint',
  },
  {
    id: 'cns-002',
    topicBn: 'মেয়াদোত্তীর্ণ বা ভেজাল খাদ্যদ্রব্য ও ওষুধের বিরুদ্ধে আইনি ব্যবস্থা',
    topicEn: 'Legal recourse against expired food and substandard medicines',
    dncrpHelpline: '16121',
    rulesSummaryBn: 'মেয়াদোত্তীর্ণ ওষুধ বা মোড়কবিহীন খাদ্য বিক্রয় ফৌজদারি অপরাধ। মোবাইল কোর্ট পরিচালনার মাধ্যমে তাৎক্ষণিক সিলগালা ও জেল-জরিমানা কার্যকর হয়।',
    stepsToComplainBn: [
      'পণ্যের মোড়কের মেয়াদের তারিখ ও ব্যাচ নম্বরের ছবি তুলুন',
      'দোকানের সুনির্দিষ্ট নাম ও ঠিকানা উল্লেখ করে অভিযোগ দাখিল করুন',
    ],
    monetaryRewardPolicyBn: 'জরিমানা আদায়ের ২৫% সরকারি চেক বা নগদে পুরস্কার প্রদান।',
    officialComplaintPortalUrl: 'http://dncrp.portal.gov.bd/',
  },
];

// ====================================================================
// 18. ONEBD Form Assistant Seed Records
// ====================================================================
export const INITIAL_FORM_ASSISTANTS: FormAssistantGuide[] = [
  {
    id: 'ast-001',
    formNameBn: 'অনলাইন পুলিশ ক্লিয়ারেন্স সার্টিফিকেট ফরম (pcc.police.gov.bd)',
    formNameEn: 'Online Police Clearance Certificate Form',
    departmentBn: 'বাংলাদেশ পুলিশ হেডকোয়ার্টার্স (সিটি এসবি / ডিএসবি)',
    steps: [
      {
        stepNumber: 1,
        titleBn: 'অ্যাকাউন্ট তৈরি ও মোবাইল নম্বর ভেরিফিকেশন',
        guidelineBn: 'সক্রিয় মোবাইল নম্বর দিন কারণ ওটিপি কোড পাঠানো হবে। স্থায়ী ঠিকানা পাসপোর্টের সাথে হুবহু মিলিয়ে লিখুন।',
        commonMistakesBn: 'পাসপোর্টের ঠিকানার সাথে আবেদন ফরমের ঠিকানায় অমিল থাকলে থানা তদন্তে ফাইল বাতিল হয়ে যায়।',
      },
      {
        stepNumber: 2,
        titleBn: '৫০০ টাকার সরকারি চালান জমা (কোড: ১-২২১১-০০০১-২০৩১)',
        guidelineBn: 'বাংলাদেশ ব্যাংক বা সোনালী ব্যাংকের যেকোনো শাখায় অথবা চালানের অটোমেটেড চালান (A-Challan) পোর্টালে ফি জমা দিন।',
        commonMistakesBn: 'চালান নম্বর ভুল টাইপ করলে সিস্টেম রসিদ ভেরিফাই করতে পারে না।',
      },
      {
        stepNumber: 3,
        titleBn: 'নথিপত্র আপলোড ও ট্র্যাকিং',
        guidelineBn: 'পাসপোর্টের সত্যায়িত কপি ও মূল চালান স্ক্যান করে ১৫০ ডিপিআই রেজ্যুলেশনে আপলোড করুন।',
        commonMistakesBn: 'ঝাপসা ছবি বা সেলফি আপলোড পরিহার করুন।',
      },
    ],
    requiredAttachments: ['পাসপোর্টের তথ্য পাতার স্ক্যান কপি', '৫০০ টাকার চালানের কপি', 'ওয়ার্ড কাউন্সিলর/চেয়ারম্যানের প্রত্যয়নপত্র'],
    officialDownloadLink: 'https://pcc.police.gov.bd/',
  },
  {
    id: 'ast-002',
    formNameBn: 'ই-নামজারি (মিউটেশন) ও জমাভাগ আবেদন ফরম',
    formNameEn: 'e-Mutation and Jamabhag Online Land Application Form',
    departmentBn: 'ভূমি মন্ত্রণালয় ও ভূমি সংস্কার বোর্ড',
    steps: [
      {
        stepNumber: 1,
        titleBn: 'আবেদনকারীর পরিচয় ও মোবাইল ওটিপি',
        guidelineBn: 'জাতীয় পরিচয়পত্র ও জন্মতারিখ দিয়ে ভূমিসেবা পোর্টালে প্রোফাইল তৈরি করুন।',
        commonMistakesBn: 'এনআইডির নামের বানানের সাথে দলিলের বানানে বৈসাদৃশ্য থাকলে সংশোধিত হলফনামা যুক্ত করতে হবে।',
      },
      {
        stepNumber: 2,
        titleBn: 'খতিয়ান ও দলিলের বিবরণ প্রদান',
        guidelineBn: 'মৌজা, জেএল নম্বর, খতিয়ান নম্বর ও দাগ নম্বর শুদ্ধভাবে সিলেক্ট করুন।',
        commonMistakesBn: 'সাবেক ও হাল খতিয়ানের গোলমাল এড়াতে সর্বশেষ আরএস/বিএস খতিয়ান উল্লেখ করুন।',
      },
    ],
    requiredAttachments: ['মূল ক্রয় দলিলের কপি', 'পিট দলিলের কপি', 'হালনাগাদ ভূমি উন্নয়ন কর (দাখিলা) রসিদ', 'ওয়ারিশান সনদ (প্রযোজ্য ক্ষেত্রে)'],
    officialDownloadLink: 'https://mutation.land.gov.bd/',
  },
];

// ====================================================================
// 22. ONEBD Consular & Expatriate Glossary Terms (Bangla - English - Arabic)
// ====================================================================
export const INITIAL_GLOSSARY_TERMS: ConsularGlossaryTerm[] = [
  {
    id: 'glo-001',
    termBn: 'আকামা (বসবাসের বৈধ অনুমতিপত্র)',
    termEn: 'Iqama (Resident Identity Permit)',
    termAr: 'إقامة (Iqamah)',
    contextBn: 'সৌদি আরব ও উপসাগরীয় দেশসমূহে প্রবাসীদের জন্য আবশ্যক বৈধ সিভিল আইডেন্টিটি কার্ড।',
  },
  {
    id: 'glo-002',
    termBn: 'কাফালা (নিয়োগকর্তার পৃষ্ঠপোষকতা ব্যবস্থা)',
    termEn: 'Kafala (Sponsorship System)',
    termAr: 'كفالة (Kafalah)',
    contextBn: 'মধ্যপ্রাচ্যে বিদেশি কর্মীদের স্পন্সর বা কফিলের আইনি বাধ্যবাধকতার কাঠামো।',
  },
  {
    id: 'glo-003',
    termBn: 'খুরুজ আওদা (রি-এন্ট্রি বা দেশে আসার ভিসা)',
    termEn: 'Exit-Reentry Visa',
    termAr: 'تأشيرة خروج وعودة',
    contextBn: 'ছুটিতে দেশে আসা এবং পুনরায় কর্মস্থলে ফেরার অনুমতিপত্র।',
  },
  {
    id: 'glo-004',
    termBn: 'মৌলভি / চুক্তিপত্র (শ্রম চুক্তি)',
    termEn: 'Employment Contract',
    termAr: 'عقد العمل (Aqd Al-Amal)',
    contextBn: 'বিএমইটি কর্তৃক অনুমোদিত সরকারি ও বিদেশি নিয়োগকারীর মধ্যকার দ্বিপাক্ষিক বেতন ও শর্তের চুক্তি।',
  },
];

// ====================================================================
// 23. ONEBD Link Health Monitor Seed Records
// ====================================================================
export const INITIAL_LINK_HEALTH: GovPortalHealthStatus[] = [
  {
    id: 'lnk-001',
    portalNameBn: 'জাতীয় তথ্য বাতায়ন (Bangladesh National Portal)',
    domainUrl: 'https://bangladesh.gov.bd',
    httpStatus: 200,
    responseTimeMs: 312,
    lastCheckedAt: '2026-03-01T08:00:00Z',
    isOperational: true,
  },
  {
    id: 'lnk-002',
    portalNameBn: 'ই-পাসপোর্ট অনলাইন সেবা পোর্টাল',
    domainUrl: 'https://www.epassport.gov.bd',
    httpStatus: 200,
    responseTimeMs: 245,
    lastCheckedAt: '2026-03-01T08:00:00Z',
    isOperational: true,
  },
  {
    id: 'lnk-003',
    portalNameBn: 'নির্বাচন কমিশন এনআইডি সার্ভিসেস',
    domainUrl: 'https://services.nidw.gov.bd',
    httpStatus: 200,
    responseTimeMs: 420,
    lastCheckedAt: '2026-03-01T08:00:00Z',
    isOperational: true,
  },
  {
    id: 'lnk-004',
    portalNameBn: 'ভূমি মন্ত্রণালয় ই-নামজারি সিস্টেম',
    domainUrl: 'https://mutation.land.gov.bd',
    httpStatus: 200,
    responseTimeMs: 290,
    lastCheckedAt: '2026-03-01T08:00:00Z',
    isOperational: true,
  },
  {
    id: 'lnk-005',
    portalNameBn: 'এনবিআর অনলাইন আয়কর রিটার্ন পোর্টাল (eTax)',
    domainUrl: 'https://etaxnbr.gov.bd',
    httpStatus: 200,
    responseTimeMs: 195,
    lastCheckedAt: '2026-03-01T08:00:00Z',
    isOperational: true,
  },
];

// ====================================================================
// 24. ONEBD Community Knowledge Base Q&A
// ====================================================================
export const INITIAL_COMMUNITY_QA: CommunityQaItem[] = [
  {
    id: 'qa-001',
    questionBn: 'জাতীয় পরিচয়পত্রে জন্মতারিখ বা নামের বানানে অমিল থাকলে সবচেয়ে দ্রুত কীভাবে সংশোধন করা যায়?',
    category: 'এনআইডি সংশোধন',
    authorName: 'শফিকুল ইসলাম (গাইবান্ধা)',
    askedDate: '2026-02-18',
    verifiedAnswerBn: 'services.nidw.gov.bd তে "ক" ক্যাটাগরির সংশোধনের আবেদন করতে হবে। এসএসসি/সমমান সনদপত্র ও ১৭ সংখ্যার ডিজিটাল জন্মনিবন্ধন (BDRIS) অনলাইন কপি সংযুক্ত করুন। সরকারি ফি ২৩০ টাকা বিকাশে প্রদান করার পর উপজেলা নির্বাচন অফিসে কাগজপত্র দাখিল করলে দ্রুততম সময়ে অনুমোদন পাওয়া যায়।',
    answeredBy: 'ONEBD লিগ্যাল ও তথ্য যাচাই প্যানেল',
    upvotes: 84,
    officialReferenceLink: 'https://services.nidw.gov.bd/',
  },
  {
    id: 'qa-002',
    questionBn: 'পাসপোর্টের পুলিশ ভেরিফিকেশন দীর্ঘ সময় ধরে পেন্ডিং থাকলে কী করণীয়?',
    category: 'ই-পাসপোর্ট',
    authorName: 'ফারজানা ববি (ঢাকা)',
    askedDate: '2026-02-20',
    verifiedAnswerBn: 'নিকটস্থ স্পেশাল ব্রাঞ্চ (SB) বা জেলা ডিএসবি অফিসে যোগাযোগ করে আপনার অ্যাপ্লিকেশন রেফারেন্স নম্বর উল্লেখ করুন। ঠিকানার সপক্ষে ভোটার তালিকা বা ইউটিলিটি বিলের কপি আগে থেকেই প্রস্তুত রাখলে তদন্ত কর্মকর্তা অতিদ্রুত রিপোর্ট প্রদান করেন।',
    answeredBy: 'ONEBD কনস্যুলার হেল্পডেস্ক',
    upvotes: 62,
    officialReferenceLink: 'https://www.epassport.gov.bd/',
  },
];

// ====================================================================
// Top 5 Power Features Seed Data
// ====================================================================
export const INITIAL_API_SPECS: PublicApiEndpointSpec[] = [
  {
    endpoint: '/api/v1/divisions',
    method: 'GET',
    descriptionBn: 'বাংলাদেশের ৮টি প্রশাসনিক বিভাগের তালিকা ও জনসংখ্যা উপাত্ত',
    exampleResponse: '{"success": true, "count": 8, "data": [{"id": "rangpur", "name_bn": "রংপুর"}]}',
    rateLimit: '৬০ রিকোয়েস্ট / প্রতি মিনিট',
  },
  {
    endpoint: '/api/v1/districts?division_id=rangpur',
    method: 'GET',
    descriptionBn: 'নির্দিষ্ট বিভাগের আওতাধীন জেলাসমূহের তালিকা',
    exampleResponse: '{"success": true, "data": [{"id": "gaibandha", "name_bn": "গাইবান্ধা"}]}',
    rateLimit: '৬০ রিকোয়েস্ট / প্রতি মিনিট',
  },
  {
    endpoint: '/api/v1/services',
    method: 'GET',
    descriptionBn: 'নাগরিক সেবা ও অফিসিয়াল সরকারি পোর্টাল সমূহের মেটাডাটা',
    exampleResponse: '{"success": true, "services": [{"id": "nid", "helpline": "105"}]}',
    rateLimit: '১০০ রিকোয়েস্ট / প্রতি মিনিট',
  },
];

export const INITIAL_TRUST_SCORES: TrustScoreRecord[] = [
  {
    entityId: 'ent-001',
    entityName: 'বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS) জনশুমারি ডাটাবেজ',
    sourceAuthorityWeight: 40,
    recentVerificationWeight: 30,
    urlHealthWeight: 20,
    dataCompletenessWeight: 10,
    totalScore: 100,
    trustGrade: 'A+',
  },
  {
    entityId: 'ent-002',
    entityName: 'জাতীয় আইনগত সহায়তা প্রদান সংস্থা (NLASO - ১৬৪৩০)',
    sourceAuthorityWeight: 40,
    recentVerificationWeight: 28,
    urlHealthWeight: 20,
    dataCompletenessWeight: 10,
    totalScore: 98,
    trustGrade: 'A+',
  },
  {
    entityId: 'ent-003',
    entityName: 'টিসিবি ও কৃষি বিপণন অধিদপ্তর নিত্যপ্রয়োজনীয় বাজারদর',
    sourceAuthorityWeight: 38,
    recentVerificationWeight: 28,
    urlHealthWeight: 20,
    dataCompletenessWeight: 9,
    totalScore: 95,
    trustGrade: 'A+',
  },
];

// ====================================================================
// Module 26: ONEBD Land & Property Guide Seed Data
// ====================================================================
export const INITIAL_LAND_PROPERTY_GUIDES: LandPropertyGuideItem[] = [
  {
    id: 'lpg-01',
    topicBn: 'অনলাইন ই-নামজারি (e-Mutation) আবেদন নির্দেশিকা',
    topicEn: 'Online e-Mutation Application Guide',
    category: 'mutation',
    stepsBn: [
      'mutation.land.gov.bd পোর্টালে গিয়ে সিটিজেন একাউন্টে লগইন করুন বা এনআইডি দিয়ে নিবন্ধন করুন।',
      'দলিল ও খতিয়ানের বিবরণ, মৌজা ও দাগ নম্বর প্রদান করুন।',
      'প্রয়োজনীয় দলিলের স্ক্যান কপি (পিডিএফ/জেপিজি) আপলোড করুন।',
      'কোর্ট ফি ও নোটিশ জারি ফি মোট ৭০ টাকা অনলাইন পেমেন্ট করুন।',
      'সহকারী কমিশনার (ভূমি) কর্তৃক শুনানির পর খতিয়ান অনুমোদন হলে ডিসিআর ফি ১,১০০ টাকা পরিশোধ করে কিউআর খতিয়ান সংগ্রহ করুন।'
    ],
    requiredDocsBn: [
      'সর্বশেষ বায়া দলিল / বণ্টননামা দলিল',
      'হালনাগাদ ভূমি উন্নয়ন কর (খাজনা) দাখিলা রসিদ',
      'ওয়ারিশান সনদ (ওয়ারিশসূত্রে প্রাপ্ত হলে)',
      'জাতীয় পরিচয়পত্র ও পাসপোর্ট সাইজ ছবি'
    ],
    officialPortalUrl: 'https://mutation.land.gov.bd/',
    portalNameBn: 'ভূমি মন্ত্রণালয় ই-নামজারি পোর্টাল',
    tipsBn: 'মোট সরকারি ফি ১,১৭০ টাকা (কোর্ট ফি ২০ + নোটিশ জারি ৫০ + ডিসিআর ১,১০০ টাকা)। মধ্যস্বত্বভোগী এড়িয়ে সরাসরি ট্র্যাকিং করুন।'
  },
  {
    id: 'lpg-02',
    topicBn: 'খতিয়ান ও আরএস/বিএস রেকর্ড অনলাইন অনুসন্ধান ও সার্টিফাইড কপি',
    topicEn: 'Khatian RS/BS Online Search & Certified Copy',
    category: 'khatian_record',
    stepsBn: [
      'eporcha.gov.bd পোর্টালে বিভাগ, জেলা, উপজেলা এবং মৌজা নির্বাচন করুন।',
      'সিএস, এসএ, আরএস অথবা বিএস খতিয়ান টাইপ নির্বাচন করে খতিয়ান নম্বর বা মালিকের নাম লিখুন।',
      'বিনামূল্যে অনলাইন ভিউ কপি দেখুন এবং কিউআর কোড যাচাই করুন।',
      'সার্টিফাইড কপির জন্য ১০০ টাকা অনলাইন ফি পরিশোধ করে ডাকযোগে বা ডিসি অফিস কাউন্টার থেকে সংগ্রহ করুন।'
    ],
    requiredDocsBn: [
      'খতিয়ান নম্বর বা দাগ নম্বর',
      'মালিক বা রায়তের নাম',
      'আবেদনকারীর এনআইডি ও মোবাইল নম্বর'
    ],
    officialPortalUrl: 'https://eporcha.gov.bd/',
    portalNameBn: 'জাতীয় ই-পর্চা ডিজিটাল পোর্টাল',
    tipsBn: 'ডেলিভারি ট্র্যাকিং নম্বর দিয়ে ডাকবিভাগের মাধ্যমে ঘরে বসেই সার্টিফাইড কপি ডেলিভারি পাওয়া যায়।'
  },
  {
    id: 'lpg-03',
    topicBn: 'ডিজিটাল মৌজা ম্যাপ ও দাগ সূচি অর্ডার',
    topicEn: 'Digital Mouza Map & Plot Search',
    category: 'mouza_map',
    stepsBn: [
      'eporcha.gov.bd/mouza-map এ মৌজা ম্যাপ অপশনে ক্লিক করুন।',
      'জেএল নম্বর ও শীট নম্বর নির্বাচন করে দাগের অবস্থান জুম করে দেখুন।',
      'মৌজা ম্যাপের মুদ্রিত কপির জন্য নির্ধারিত ৫২০ টাকা সরকারি ফি পরিশোধ করুন।'
    ],
    requiredDocsBn: ['উপজেলা, মৌজা জেএল নং এবং শীট নং'],
    officialPortalUrl: 'https://eporcha.gov.bd/',
    portalNameBn: 'ভূমি রেকর্ড ও জরিপ অধিদপ্তর (DLRS)',
    tipsBn: 'অফিসিয়াল ওয়াটারমার্কযুক্ত ড্রয়িং শীট সরকারি আইনি কাজে আদালতে গ্রহণযোগ্য।'
  },
  {
    id: 'lpg-04',
    topicBn: 'ভূমি উন্নয়ন কর (খাজনা) অনলাইন পেমেন্ট ও দাখিলা',
    topicEn: 'Online Land Development Tax (LD Tax) Payment',
    category: 'land_tax',
    stepsBn: [
      'ldtax.gov.bd পোর্টালে এনআইডি দিয়ে নাগরিক নিবন্ধন সম্পন্ন করুন।',
      'খতিয়ান নম্বর ও হোল্ডিং যোগ করে সংশ্লিষ্ট সহকারী কমিশনার (ভূমি) অফিসের অনুমোদন নিন।',
      'বকেয়া ও চলতি বছরের খাজনা ক্যালকুলেশন দেখে বিকাশ/নগদ/রকেটে ফি পরিশোধ করুন।',
      'তাৎক্ষণিকভাবে কিউআর কোডযুক্ত দাখিলা (রসিদ) ডাউনলোড ও প্রিন্ট করুন।'
    ],
    requiredDocsBn: ['সর্বশেষ নামজারি খতিয়ান', 'পূর্ববর্তী দাখিলা বা খাজনা রসিদ', 'এনআইডি ও মোবাইল নম্বর'],
    officialPortalUrl: 'https://ldtax.gov.bd/',
    portalNameBn: 'স্মার্ট ভূমি উন্নয়ন কর পোর্টাল',
    tipsBn: 'প্রতি বছর ৩০ জুনের মধ্যে চলতি অর্থবছরের খাজনা পরিশোধ করলে জরিমানা এড়ানো যায়।'
  }
];

// ====================================================================
// Module 27: ONEBD Life Events Guide Seed Data
// ====================================================================
export const INITIAL_LIFE_EVENTS_GUIDES: LifeEventsGuideItem[] = [
  {
    id: 'leg-01',
    eventTitleBn: 'অনলাইন ডিজিটাল জন্মনিবন্ধন (BDRIS) আবেদন ও সংশোধন',
    eventTitleEn: 'Digital Birth Registration (BDRIS) & Correction',
    eventType: 'birth_registration',
    authorityBn: 'রেজিস্ট্রার জেনারেলের কার্যালয়, জন্ম ও মৃত্যু নিবন্ধন (স্থানীয় সরকার বিভাগ)',
    timeframeLimitBn: 'শিশুর জন্মের ৪৫ দিনের মধ্যে বিনামূল্যে, ৫ বছর পর্যন্ত ২৫ টাকা, তদূর্ধ্ব ৫০ টাকা',
    feesBn: '০-৫০ টাকা (সরকারি গেজেট অনুযায়ী)',
    stepsBn: [
      'bdris.gov.bd পোর্টালে গিয়ে জন্মস্থান বা স্থায়ী ঠিকানার ইউনিয়ন/পৌরসভা/সিটি কর্পোরেশন নির্বাচন করুন।',
      'পিতামাতার বাংলা ও ইংরেজি নাম এবং এনআইডি/জন্মনিবন্ধন নম্বর ইনপুট দিন।',
      'ইপিআই (টিকা) কার্ড বা জন্ম হাসপাতালের প্রত্যায়নপত্র স্ক্যান কপি আপলোড করুন।',
      'আবেদন ফরম প্রিন্ট করে প্রয়োজনীয় কাগজপত্রসহ সংশ্লিষ্ট ইউনিয়ন পরিষদ বা ওয়ার্ড কাউন্সিলর অফিসে দাখিল করুন।'
    ],
    requiredDocsBn: [
      'ইপিআই টিকা কার্ড বা হাসপাতালের ছাড়পত্র',
      'পিতামাতার ১৭ সংখ্যার ডিজিটাল জন্মনিবন্ধন ও এনআইডি',
      'বাসাভাড়া বা ট্যাক্স রসিদ / জমির দলিল (ঠিকানা প্রমাণের জন্য)'
    ],
    portalUrl: 'https://bdris.gov.bd/'
  },
  {
    id: 'leg-02',
    eventTitleBn: 'মৃত্যু নিবন্ধন ও ওয়ারিশ সনদ প্রাপ্তি গাইড',
    eventTitleEn: 'Death Registration & Succession Certificate Guide',
    eventType: 'death_registration',
    authorityBn: 'সংশ্লিষ্ট ইউনিয়ন পরিষদ / পৌরসভা / সিটি কর্পোরেশন অঞ্চল অফিস',
    timeframeLimitBn: 'মৃত্যুর ৩০ দিনের মধ্যে নিবন্ধন করা আবশ্যক',
    feesBn: '০-৫০ টাকা',
    stepsBn: [
      'bdris.gov.bd তে মৃত্যু নিবন্ধনের আবেদন পূরণ করুন।',
      'মৃত্যু সনদপত্র ও মৃত ব্যক্তির জাতীয় পরিচয়পত্র জমা দিন।',
      'ইউনিয়ন পরিষদ/কাউন্সিলর তদন্ত সম্পন্ন করে ওয়ারিশান সনদ ও মৃত্যু সনদপত্র জারি করবে।'
    ],
    requiredDocsBn: [
      'হাসপাতালের ডেথ সার্টিফিকেট বা স্থানীয় গণ্যমান্য ৩ জনের প্রত্যয়ন',
      'মৃত ব্যক্তির এনআইডি ও মূল জন্মনিবন্ধন',
      'ওয়ারিশগণের এনআইডি ও জন্মনিবন্ধন তালিকা'
    ],
    portalUrl: 'https://bdris.gov.bd/'
  },
  {
    id: 'leg-03',
    eventTitleBn: 'মুসলিম ও বিশেষ বিবাহ নিবন্ধন (নিকাহনামা) ও কাবিননামা সার্টিফাইড কপি',
    eventTitleEn: 'Marriage Registration (Nikahnama) & Certified Copy',
    eventType: 'marriage_registration',
    authorityBn: 'আইন ও বিচার বিভাগ, নিবন্ধিত কাজী অফিস / সাব-রেজিস্ট্রি অফিস',
    timeframeLimitBn: 'বিয়ের ৩০ দিনের মধ্যে নিবন্ধন আবশ্যক',
    feesBn: 'দেনমোহরের প্রতি ১ লাখ টাকায় ১,২৫০ টাকা (সর্বোচ্চ প্রযোজ্য সিলিং নির্ধারিত)',
    stepsBn: [
      'বরের বয়স ন্যূনতম ২১ ও কনের বয়স ১৮ বছর নিশ্চিত করুন (এনআইডি/জন্মনিবন্ধন যাচাই)।',
      'এলাকার সরকারি লাইসেন্সপ্রাপ্ত কাজীর উপস্থিতিতে নিকাহনামা বা বিবাহ রেজিস্ট্রারে স্বাক্ষর সম্পন্ন করুন।',
      'কাবিননামার মূল ভলিউম এন্ট্রি যাচাই করে তাৎক্ষণিক সরকারি রসিদ গ্রহণ করুন।'
    ],
    requiredDocsBn: [
      'বর ও কনের এনআইডি/১৭ ডিজিটের অনলাইন জন্মনিবন্ধন',
      'পাসপোর্ট সাইজ ছবি ৪ কপি করে',
      'উভয় পক্ষের দুজন প্রাপ্তবয়স্ক সাক্ষী ও একজন উকিল বাবার এনআইডি'
    ]
  }
];

// ====================================================================
// Module 28: ONEBD Passport & Visa Guide Seed Data
// ====================================================================
export const INITIAL_PASSPORT_VISA_GUIDES: PassportVisaGuideItem[] = [
  {
    id: 'pvg-01',
    titleBn: 'ই-পাসপোর্ট নতুন আবেদন (৪৮ পৃষ্ঠা, ৫ বছর মেয়াদ)',
    titleEn: 'e-Passport New Application (48 Pages, 5 Years)',
    category: 'epassport_new',
    pagesOption: '48_pages_5_years',
    feeBn: '৪,০২৫ টাকা (নিয়মিত - ১৫ কর্মদিবস)',
    emergencyFeeBn: '৬,৩২৫ টাকা (জরুরি - ৭ কর্মদিবস), ৮,৬২৫ টাকা (অতি জরুরি - ২ কর্মদিবস)',
    requiredDocumentsBn: [
      'অনলাইন আবেদন সামারি ও পূরণকৃত অ্যাপ্লিকেশন ফরম প্রিন্ট কপি',
      'মূল জাতীয় পরিচয়পত্র (NID) ও ফটোকপি (২০ বছরের নিচে হলে অনলাইন জন্মনিবন্ধন)',
      'ব্যাংক বা বিকাশ/নগদে সরকারি ফি জমার চালান/পেমেন্ট স্লিপ',
      'পেশাগত সনদের কপি (সরকারি কর্মচারী হলে জিও/এনওসি)'
    ],
    officialApplyUrl: 'https://www.epassport.gov.bd/'
  },
  {
    id: 'pvg-02',
    titleBn: 'ই-পাসপোর্ট নতুন আবেদন (৪৮ পৃষ্ঠা, ১০ বছর মেয়াদ - প্রাপ্তবয়স্ক)',
    titleEn: 'e-Passport (48 Pages, 10 Years - Adult)',
    category: 'epassport_new',
    pagesOption: '48_pages_10_years',
    feeBn: '৫,৭৫০ টাকা (নিয়মিত - ১৫ কর্মদিবস)',
    emergencyFeeBn: '৮,০৫০ টাকা (জরুরি - ৭ কর্মদিবস), ১২,০৭৫ টাকা (অতি জরুরি)',
    requiredDocumentsBn: [
      'আবেদন সামারি ও ডেলিভারি স্লিপ কপি',
      'মূল এনআইডি ও ১ কপি ফটোকপি',
      'ফি জমার অনলাইন রসিদ'
    ],
    officialApplyUrl: 'https://www.epassport.gov.bd/'
  },
  {
    id: 'pvg-03',
    titleBn: 'ই-পাসপোর্ট নবায়ন বা রি-ইস্যু (Re-issue)',
    titleEn: 'e-Passport Re-issue / Renewal',
    category: 'epassport_renewal',
    pagesOption: '48_pages_10_years',
    feeBn: '৫,৭৫০ টাকা (নিয়মিত)',
    emergencyFeeBn: '৮,০৫০ টাকা (জরুরি)',
    requiredDocumentsBn: [
      'আগের মূল পাসপোর্ট ও তথ্য পাতার ফটোকপি',
      'এনআইডি কপি',
      'অনলাইন অ্যাপ্লিকেশন সামারি ও পেমেন্ট রসিদ'
    ],
    officialApplyUrl: 'https://www.epassport.gov.bd/'
  },
  {
    id: 'pvg-04',
    titleBn: 'বিদেশি নাগরিকদের জন্য বাংলাদেশ নো-ভিসা রিকোয়ার্ড (NVR)',
    titleEn: 'No Visa Required (NVR) for Foreign Passport Holders',
    category: 'nvr_dual_citizen',
    pagesOption: '48_pages_5_years',
    feeBn: '৫০ মার্কিন ডলার সমমূল্যের সরকারি ফি',
    emergencyFeeBn: 'মিশন ভেদে প্রযোজ্য',
    requiredDocumentsBn: [
      'বিদেশি পাসপোর্ট (ন্যূনতম ৬ মাস মেয়াদ)',
      'আবেদনকারী বা পিতামাতার পূর্বেকার বাংলাদেশি পাসপোর্ট বা জন্মনিবন্ধন',
      'বাংলাদেশি নাগরিকত্বের সপক্ষে নাগরিক সনদ'
    ],
    officialApplyUrl: 'https://visa.gov.bd/'
  }
];

// ====================================================================
// Module 29: ONEBD Service Outage Map Seed Data
// ====================================================================
export const INITIAL_SERVICE_OUTAGES: ServiceOutageReport[] = [
  {
    id: 'out-01',
    serviceType: 'electricity',
    providerNameBn: 'নেসকো (NESCO) বিদ্যুৎ বিতরণ',
    districtId: 'gaibandha',
    districtNameBn: 'গাইবান্ধা',
    areaBn: 'গাইবান্ধা সদর ও স্টেশন রোড ৩৩/১১ কেভি সাবস্টেশন এলাকা',
    status: 'scheduled_maintenance',
    startTime: '2026-03-05T07:00:00Z',
    expectedRestoreTime: '2026-03-05T12:00:00Z',
    impactScale: 'upazila',
    officialNoticeUrl: 'https://nesco.gov.bd/',
    userConfirmationCount: 42
  },
  {
    id: 'out-02',
    serviceType: 'water',
    providerNameBn: 'ঢাকা ওয়াসা (DWASA) মডস জোন-৫',
    districtId: 'dhaka',
    districtNameBn: 'ঢাকা',
    areaBn: 'মোহাম্মদপুর, লালমাটিয়া ও শ্যামলী পানির পাম্প লাইন',
    status: 'active_outage',
    startTime: '2026-03-04T14:30:00Z',
    expectedRestoreTime: '2026-03-04T22:00:00Z',
    impactScale: 'ward',
    officialNoticeUrl: 'https://dwasa.org.bd/',
    userConfirmationCount: 89
  },
  {
    id: 'out-03',
    serviceType: 'gas',
    providerNameBn: 'তিতাস গ্যাস ট্রান্সমিশন ও ডিস্ট্রিবিউশন',
    districtId: 'gazipur',
    districtNameBn: 'গাজীপুর',
    areaBn: 'টঙ্গী বিসিক শিল্প এলাকা ও আশপাশের আবাসিক সংযোগ',
    status: 'active_outage',
    startTime: '2026-03-04T08:00:00Z',
    expectedRestoreTime: '2026-03-04T18:00:00Z',
    impactScale: 'ward',
    officialNoticeUrl: 'https://titasgas.org.bd/',
    userConfirmationCount: 135
  }
];

// ====================================================================
// Module 30: ONEBD Public Facilities Finder Seed Data
// ====================================================================
export const INITIAL_PUBLIC_FACILITIES: PublicFacilityItem[] = [
  {
    id: 'fac-01',
    facilityType: 'public_toilet',
    facilityTypeBn: 'আধুনিক পাবলিক টয়লেট (ওয়াটারএইড পার্টনারশিপ)',
    nameBn: 'গাইবান্ধা কেন্দ্রীয় বাস টার্মিনাল আধুনিক স্যানিটেশন কমপ্লেক্স',
    nameEn: 'Gaibandha Central Bus Terminal Modern Sanitation Complex',
    districtNameBn: 'গাইবান্ধা',
    addressBn: 'বাস টার্মিনাল প্রাঙ্গণ, গাইবান্ধা সদর',
    operatorBn: 'গাইবান্ধা পৌরসভা ও ওয়াটারএইড',
    hasWomenFacility: true,
    hasDisabledAccess: true,
    operatingHoursBn: '২৪ ঘণ্টা উন্মুক্ত',
    feeBn: '৫ টাকা (পরিচ্ছন্নতা ফি)'
  },
  {
    id: 'fac-02',
    facilityType: 'safe_water_atm',
    facilityTypeBn: 'নিরাপদ খাবার পানি ওয়াটার এটিএম',
    nameBn: 'ঢাকা ওয়াসা ও ড্রিংকওয়েল নিরাপদ পানি এটিএম বুথ',
    nameEn: 'DWASA & Drinkwell Safe Water ATM Booth',
    districtNameBn: 'ঢাকা',
    addressBn: 'ফার্মগেট পার্ক কর্নার, তেজগাঁও',
    operatorBn: 'ঢাকা ওয়াসা ও ড্রিংকওয়েল',
    hasWomenFacility: true,
    hasDisabledAccess: true,
    operatingHoursBn: 'সকাল ৬টা হতে রাত ১০টা',
    feeBn: '০.৮০ টাকা প্রতি লিটার (স্মার্ট কার্ড রিচার্জ)'
  },
  {
    id: 'fac-03',
    facilityType: 'lactation_room',
    facilityTypeBn: 'মাতৃদুগ্ধ পান কেন্দ্র ও শিশু যত্ন কক্ষ',
    nameBn: 'কমলাপুর রেলওয়ে স্টেশন ডেডিকেটেড বেবি কেয়ার কর্নার',
    nameEn: 'Kamalapur Railway Station Baby Care Corner',
    districtNameBn: 'ঢাকা',
    addressBn: 'প্ল্যাটফর্ম-১ এর ভিআইপি লাউঞ্জের বিপরীতে',
    operatorBn: 'বাংলাদেশ রেলওয়ে',
    hasWomenFacility: true,
    hasDisabledAccess: true,
    operatingHoursBn: '২৪ ঘণ্টা ট্রেন শিডিউল অনুযায়ী',
    feeBn: 'সম্পূর্ণ বিনামূল্যে'
  }
];

// ====================================================================
// Module 31: ONEBD Freelance Directory Seed Data
// ====================================================================
export const INITIAL_FREELANCE_RESOURCES: FreelanceResourceItem[] = [
  {
    id: 'fre-01',
    platformName: 'বাংলাদেশ জাতীয় ফ্রিল্যান্সার আইডি (Freelancer ID)',
    category: 'community',
    categoryBn: 'সরকারি স্বীকৃতি ও আইডি কার্ড',
    descriptionBn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ (আইসিটি ডিভিশন) কর্তৃক প্রদত্ত সরকারি ফ্রিল্যান্সার সনদ, যা ব্যাংক লোন ও ক্রেডিট কার্ড প্রাপ্তিতে সহায়তা করে।',
    acceptedPaymentInBD: ['স্থানীয় ব্যাংক ট্রান্সফার', 'পেওনিয়ার', 'বিকাশ ব্যাংক রেমিট্যান্স'],
    skillSetsRecommendedBn: ['ওয়েব ডেভেলপমেন্ট', 'গ্রাফিক ডিজাইন', 'ডিজিটাল মার্কেটিং', 'কনটেন্ট রাইটিং'],
    officialUrl: 'https://freelancers.gov.bd/',
    freelancerIdCardSupported: true
  },
  {
    id: 'fre-02',
    platformName: 'Upwork Global Marketplace',
    category: 'global_marketplace',
    categoryBn: 'আন্তর্জাতিক কাজের মার্কেটপ্লেস',
    descriptionBn: 'বিশ্বব্যাপী ক্লায়েন্টদের সাথে আওয়ার্লি এবং ফিক্সড প্রাইস চুক্তিতে কাজ করার বৃহত্তম প্ল্যাটফর্ম।',
    acceptedPaymentInBD: ['সরাসরি স্থানীয় ব্যাংক ডিপোজিট', 'পেওনিয়ার মাস্টারকার্ড'],
    skillSetsRecommendedBn: ['ফুলস্ট্যাক সফটওয়্যার ইঞ্জিনিয়ারিং', 'ইউআই/ইউএক্স', 'ভার্চুয়াল অ্যাসিস্ট্যান্ট'],
    officialUrl: 'https://www.upwork.com/',
    freelancerIdCardSupported: true
  },
  {
    id: 'fre-03',
    platformName: 'ইসলামী ব্যাংক ও ব্র্যাক ব্যাংক ফ্রিল্যান্সার অ্যাকাউন্ট (ERQ)',
    category: 'payment_gateway',
    categoryBn: 'বৈধ ব্যাংকিং ও ৪% সরকারি নগদ সহায়তা',
    descriptionBn: 'এক্সপোর্টার্স রিটেনশন কোটা (ERQ) অ্যাকাউন্ট সুবিধা, যার মাধ্যমে ফ্রিল্যান্সিং আয়ের সিংহভাগ ইউএস ডলারে সংরক্ষণ এবং বাকিটা ২.৫% থেকে ৪% সরকারি প্রণোদনায় রূপান্তর করা যায়।',
    acceptedPaymentInBD: ['SWIFT ওয়্যার ট্রান্সফার', 'বাংলাদেশ ব্যাংক রেগুলেটরি চ্যানেল'],
    skillSetsRecommendedBn: ['সকল স্বীকৃত আইসিটি রফতানিকারক সেবা'],
    officialUrl: 'https://www.bb.org.bd/',
    freelancerIdCardSupported: true
  }
];

// ====================================================================
// Module 32: ONEBD Supplier Connect Seed Data
// ====================================================================
export const INITIAL_SUPPLIERS: SupplierBusinessItem[] = [
  {
    id: 'sup-01',
    companyNameBn: 'ইসলামপুর টেক্সটাইল ও ডাইং সিন্ডিকেট',
    companyNameEn: 'Islampur Textile & Dyeing Syndicate',
    category: 'textiles_garments',
    hubLocationBn: 'ইসলামপুর হোলসেল মার্কেট, বাবুবাজার, ঢাকা',
    districtNameBn: 'ঢাকা',
    productsSuppliedBn: ['শতভাগ সুতি পপলিন থান', 'টুইল ও ডেনিম ফেব্রিক', 'পোশাক শিল্পের এক্সেসরিজ'],
    contactPersonBn: 'হাজী মো: বোরহান উদ্দিন',
    phone: '০১৭২২-৪৫৯৮২১',
    tradeLicenseVerified: true,
    minimumOrderQtyBn: 'ন্যূনতম ৫০০ গজ / ১ রোল'
  },
  {
    id: 'sup-02',
    companyNameBn: 'নবাবপুর ইলেকট্রিক্যাল ও হার্ডওয়্যার সাপ্লায়ার্স',
    companyNameEn: 'Nawabpur Electrical & Industrial Supplies',
    category: 'electronics_parts',
    hubLocationBn: 'নবাবপুর রোড, কোতোয়ালি, ঢাকা',
    districtNameBn: 'ঢাকা',
    productsSuppliedBn: ['ইন্ডাস্ট্রিয়াল মোটর ও কন্ট্রোলার', 'কপার ওয়্যারিং ক্যাবল', 'সার্কিট ব্রেকার ও প্যানেল বোর্ড'],
    contactPersonBn: 'মো: জাকারিয়া হোসেন',
    phone: '০১৮১৯-৮৮৭৭৬৬',
    tradeLicenseVerified: true,
    minimumOrderQtyBn: 'কার্টন লট / পাইকারি রেট'
  },
  {
    id: 'sup-03',
    companyNameBn: 'উত্তরা অ্যাগ্রো বীজ ও বায়োফার্টিলাইজার হাব',
    companyNameEn: 'Uttara Agro Seeds & Bio-fertilizer Hub',
    category: 'agro_supplies',
    hubLocationBn: 'পলাশবাড়ী মহাসড়ক মোড়, গাইবান্ধা',
    districtNameBn: 'গাইবান্ধা',
    productsSuppliedBn: ['উফশী ও হাইব্রিড ধানের বীজ', 'ভার্মিকম্পোস্ট জৈব সার', 'সোলার সেচ পাম্প কিট'],
    contactPersonBn: 'কৃষিবিদ মাহাবুবুল আলম',
    phone: '০১৭৫১-৩৩৪২৫২',
    tradeLicenseVerified: true,
    minimumOrderQtyBn: '৫০ কেজি বস্তা / বাণিজ্যিক সরবরাহ'
  }
];

// ====================================================================
// Module 33: ONEBD Startup & Grants Seed Data
// ====================================================================
export const INITIAL_STARTUP_GRANTS: StartupGrantItem[] = [
  {
    id: 'grt-01',
    programTitleBn: 'আইডিয়া প্রকল্প অনুদান (iDEA Project Innovation Grant)',
    programTitleEn: 'Innovation Design and Entrepreneurship Academy Grant',
    offeringAgencyBn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ (আইসিটি ডিভিশন)',
    fundType: 'equity_free_grant',
    amountRangeBn: '১০ লক্ষ টাকা পর্যন্ত (ইকুইটি-মুক্ত সিড অনুদান)',
    targetSectorsBn: ['স্মার্ট এগ্রিকালচার', 'এডুটেক', 'হেলথটেক', 'লজিস্টিকস ও ফিনটেক'],
    applicationDeadline: '২০২৬-০৫-৩১',
    eligibilityConditionsBn: [
      'বাংলাদেশি নাগরিক উদ্যোক্তাদের স্টার্টআপ দল',
      'প্রযুক্তিভিত্তিক উদ্ভাবনী এমভিপি (MVP) থাকতে হবে',
      'বাংলাদেশে নিবন্ধিত কোম্পানি বা যৌথ উদ্যোগ'
    ],
    applyUrl: 'https://idea.gov.bd/'
  },
  {
    id: 'grt-02',
    programTitleBn: 'স্টার্টআপ বাংলাদেশ লিমিটেড ভেঞ্চার ফান্ডিং',
    programTitleEn: 'Startup Bangladesh Limited Flagship Venture Fund',
    offeringAgencyBn: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার নিজস্ব ভেঞ্চার ক্যাপিটাল',
    fundType: 'low_interest_seed_loan',
    amountRangeBn: '১ কোটি থেকে ৫ কোটি টাকা পর্যন্ত বিনিয়োগ',
    targetSectorsBn: ['আর্টিফিশিয়াল ইন্টেলিজেন্স', 'স্মার্ট গভর্নেন্স', 'ই-কমার্স সাপ্লাই চেইন'],
    applicationDeadline: 'চলমান (রোলিং অ্যাপ্লিকেশন)',
    eligibilityConditionsBn: [
      'ন্যূনতম ৬ মাসের প্রুভড ট্র্যাক রেকর্ড ও রাজস্ব আয়',
      'অডিটেড ফাইন্যান্সিয়াল রিপোর্ট বা ভ্যালিডেশন'
    ],
    applyUrl: 'https://startupbangladesh.vc/'
  }
];

// ====================================================================
// Module 34: ONEBD Quotation Exchange Seed Data
// ====================================================================
export const INITIAL_QUOTATION_REQUESTS: QuotationRequestItem[] = [
  {
    id: 'rfq-01',
    rfqNumber: 'RFQ-BD-2026-902',
    titleBn: 'স্থানীয় সরকার তথ্যকেন্দ্রের জন্য ১০০ সেট ডেস্কটপ পিসি ও ইউপিএস সরবরাহ',
    category: 'it_software',
    requestedByDistrictBn: 'গাইবান্ধা',
    quantityOrScopeBn: '১০০ ইউনিট কোর আই-৫ কনফিগারেশন + ১কেভিএ ইউপিএস',
    deadlineDate: '2026-03-25',
    status: 'open_for_bids',
    budgetEstimateBn: 'আনুমানিক ৬৫,০০,০০০ টাকা',
    verificationBadge: true
  },
  {
    id: 'rfq-02',
    rfqNumber: 'RFQ-BD-2026-905',
    titleBn: 'কৃষি সম্প্রসারণ বুকলেট ও পোস্টার রঙিন অফসেট প্রিন্টিং ও বাঁধাই',
    category: 'printing_publishing',
    requestedByDistrictBn: 'রংপুর',
    quantityOrScopeBn: '৫০,০০০ কপি চাররঙা ব্রোশিউর ও গাইডবুক',
    deadlineDate: '2026-03-18',
    status: 'open_for_bids',
    budgetEstimateBn: 'আনুমানিক ৮,৫০,০০০ টাকা',
    verificationBadge: true
  }
];

// ====================================================================
// Module 35: ONEBD Trade Desk Seed Data
// ====================================================================
export const INITIAL_TRADE_RESOURCES: TradeDeskResource[] = [
  {
    id: 'trd-01',
    titleBn: 'ইআরসি ও আইআরসি (রপ্তানি ও আমদানি নিবন্ধন সনদ) প্রাপ্তি নির্দেশিকা',
    titleEn: 'ERC & IRC Registration Certificate Step-by-Step Guide',
    tradeType: 'trade_license_erc_irc',
    authorityBn: 'প্রধান নিয়ন্ত্রকের দপ্তর, আমদানি ও রপ্তানি (CCI&E)',
    keyStepsBn: [
      'হালনাগাদ ই-ট্রেড লাইসেন্স ও ই-টিআইএন সংগ্রহ করুন।',
      'স্বীকৃত চেম্বার অব কমার্স বা ট্রেড অ্যাসোসিয়েশনের মেম্বারশিপ সার্টিফিকেট নিন।',
      'ccie.gov.bd পোর্টালে অনলাইন ফর্ম পূরণ করে ট্রেজারি চালানে সরকারি ফি প্রদান করুন।',
      'অনুমোদন সাপেক্ষে অনলাইন ডিজিটাল ইআরসি/আইআরসি কিউআর কোডসহ ডাউনলোড করুন।'
    ],
    requiredCertificatesBn: ['ট্রেড লাইসেন্স', 'ই-টিআইএন ও রিটার্ন রসিদ', 'ব্যাংক সলভেন্সি সনদ', 'জাতীয় পরিচয়পত্র'],
    officialDocUrl: 'https://ccie.gov.bd/'
  },
  {
    id: 'trd-02',
    titleBn: 'বাংলাদেশ কাস্টমস এইচএস কোড (HS Code) ও শুল্ক কর হার অনুসন্ধান',
    titleEn: 'Bangladesh Customs Harmonized System (HS Code) Duty Calculator',
    tradeType: 'hs_code_duty',
    authorityBn: 'জাতীয় রাজস্ব বোর্ড (NBR Customs)',
    keyStepsBn: [
      'customs.gov.bd এর ট্যারিফ শিডিউলে ৮ ডিজিটের এইচএস কোড টাইপ করুন।',
      'কাস্টমস ডিউটি (CD), রেগুলেটরি ডিউটি (RD), এসডি (SD) ও ভ্যাট (VAT) এর হার যাচাই করুন।',
      'এসআরও (SRO) তালিকা থেকে প্রযোজ্য শুল্ক ছাড় বা প্রণোদনা চিহ্নিত করুন।'
    ],
    requiredCertificatesBn: ['আমদানি পণ্যের কমার্শিয়াল ইনভয়েস ও প্যাকিং লিস্ট'],
    officialDocUrl: 'https://customs.gov.bd/'
  }
];

// ====================================================================
// Module 36: ONEBD Study Planner Seed Data
// ====================================================================
export const INITIAL_STUDY_PLANS: StudyPlanItem[] = [
  {
    id: 'stp-01',
    examTarget: 'bcs_preliminary',
    subjectBn: 'বাংলাদেশ বিষয়াবলী (৫০ নম্বর)',
    topicNameBn: 'প্রাচীন কাল হতে ১৯৭১ মুক্তিযুদ্ধ ও বাংলাদেশ সংবিধানের অনুচ্ছেদসমূহ',
    estimatedHours: 40,
    isCompleted: false,
    revisionNotesBn: 'সংবিধানের মৌলিক অধিকারের অনুচ্ছেদ ২৭-৪৪ এবং সাম্প্রতিক সংশোধনীগুলো বারবার রিভিশন দিতে হবে।',
    targetDate: '2026-04-10'
  },
  {
    id: 'stp-02',
    examTarget: 'bcs_preliminary',
    subjectBn: 'বাংলা ভাষা ও সাহিত্য (৩৫ নম্বর)',
    topicNameBn: 'চর্যাপদ, মঙ্গলকাব্য ও আধুনিক যুগের প্রধান কবি-সাহিত্যিকদের রচনাবলী',
    estimatedHours: 30,
    isCompleted: true,
    revisionNotesBn: 'রবীন্দ্রনাথ, নজরুল, মাইকেল ও জসীমউদ্দীনের বিখ্যাত সাহিত্যকর্ম সম্পন্ন হয়েছে।',
    targetDate: '2026-03-01'
  },
  {
    id: 'stp-03',
    examTarget: 'medical_admission',
    subjectBn: 'জীববিজ্ঞান (বোটানি ও জুওলজি - ৩০ নম্বর)',
    topicNameBn: 'জিনতত্ত্ব ও বিবর্তন, কোষ ও কোষের গঠন, মানব শারীরতত্ত্ব',
    estimatedHours: 45,
    isCompleted: false,
    revisionNotesBn: 'ডায়াগ্রাম ও হরমোনের উৎস ছক আকারে মুখস্থ রাখা প্রয়োজন।',
    targetDate: '2026-03-20'
  }
];

// ====================================================================
// Module 37: ONEBD Practice Lab Seed Data
// ====================================================================
export const INITIAL_PRACTICE_QUESTIONS: PracticeLabQuestion[] = [
  {
    id: 'prq-01',
    category: 'bangla_typing',
    promptBn: 'বিজয় বা অভ্র কীবোর্ড দিয়ে নিচের বাক্যটি শুদ্ধ বানানে টাইপ অনুশীলন করুন:',
    typingText: 'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।'
  },
  {
    id: 'prq-02',
    category: 'bangladesh_gk',
    promptBn: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান কার্যকর হয় কোন তারিখে?',
    optionsBn: [
      '১৬ ডিসেম্বর ১৯৭২',
      '২৬ মার্চ ১৯৭১',
      '৪ নভেম্বর ১৯৭২',
      '১০ জানুয়ারি ১৯৭২'
    ],
    correctOptionIndex: 0,
    explanationBn: 'বাংলাদেশের সংবিধান ১৯৭২ সালের ৪ নভেম্বর গণপরিষদে গৃহীত হয় এবং একই বছরের ১৬ ডিসেম্বর (প্রথম বিজয় দিবস) হতে কার্যকর হয়।'
  },
  {
    id: 'prq-03',
    category: 'bangladesh_gk',
    promptBn: 'বাংলাদেশের সর্ববৃহৎ কয়লাভিত্তিক আল্ট্রা সুপার ক্রিটিক্যাল বিদ্যুৎ কেন্দ্র কোনটি?',
    optionsBn: [
      'পায়রা তাপ বিদ্যুৎ কেন্দ্র',
      'রামপাল মৈত্রী বিদ্যুৎ কেন্দ্র',
      'মাতারবাড়ী গভীর সমুদ্র বিদ্যুৎ কেন্দ্র',
      'বড়পুকুরিয়া তাপ বিদ্যুৎ কেন্দ্র'
    ],
    correctOptionIndex: 2,
    explanationBn: 'কক্সবাজারের মহেশখালীর মাতারবাড়ীতে অবস্থিত ১,২০০ মেগাওয়াট ক্ষমতার আল্ট্রা-সুপারক্রিটিক্যাল বিদ্যুৎ কেন্দ্রটি দেশের অন্যতম বৃহৎ মেগা প্রকল্প।'
  }
];

// ====================================================================
// Module 38: ONEBD Open Data Lab Seed Data
// ====================================================================
export const INITIAL_OPEN_DATASETS: OpenDatasetRecord[] = [
  {
    id: 'ods-01',
    datasetTitleBn: 'জনশুমারি ও গৃহগণনা ২০২২: জেলাভিত্তিক জনসংখ্যা ও সাক্ষরতার হার',
    datasetTitleEn: 'Population & Housing Census 2022 District Metrics',
    originAgency: 'বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS)',
    dataYear: '2022-2024',
    category: 'demographics',
    format: 'CSV',
    recordCount: 64,
    samplePreview: {
      'ঢাকা': 'জনসংখ্যা ১,৪৭,০৪,০২৯ | সাক্ষরতা ৮৫.৩%',
      'চট্টগ্রাম': 'জনসংখ্যা ৯১,৬৯,৪৬৪ | সাক্ষরতা ৭৬.৫%',
      'গাইবান্ধা': 'জনসংখ্যা ২৫,৬২,২৩২ | সাক্ষরতা ৬৮.১%'
    },
    sourceCitation: 'BBS Census Report, Statistics and Informatics Division'
  },
  {
    id: 'ods-02',
    datasetTitleBn: 'জাতীয় ধান ও গম উৎপাদন পরিসংখ্যান (বিগত ৫ বছর)',
    datasetTitleEn: 'National Paddy & Wheat Production Records',
    originAgency: 'কৃষি মন্ত্রণালয় ও ডিএই (DAE)',
    dataYear: '2020-2025',
    category: 'agriculture',
    format: 'JSON',
    recordCount: 495,
    samplePreview: {
      'বোরো ধান': 'উৎপাদন ২.০৭ কোটি মেট্রিক টন',
      'আমন ধান': 'উৎপাদন ১.৫৪ কোটি মেট্রিক টন',
      'গম': 'উৎপাদন ১১.৫ লক্ষ মেট্রিক টন'
    },
    sourceCitation: 'Department of Agricultural Extension Annual Data'
  }
];

// ====================================================================
// Module 39: ONEBD Language Learning Seed Data
// ====================================================================
export const INITIAL_LANGUAGE_CARDS: LanguageLearningCard[] = [
  {
    id: 'lng-01',
    phraseBn: 'আমি এয়ারপোর্টে লাগেজ বেল্ট কোথায় পাব?',
    phraseEn: 'Where can I find the luggage conveyor belt?',
    phraseAr: 'أين يمكنني العثور على حزام الأمتعة؟',
    phoneticEnglish: 'Where ken ai faind da lag-ej belt?',
    phoneticBangla: 'আইনা ইউমকিনুনি আল-উছুর আলা হিজাম আল-আমতিয়াহ?',
    scenario: 'airport_immigration'
  },
  {
    id: 'lng-02',
    phraseBn: 'আমার আকামা নবায়নের জন্য দূতাবাসে যোগাযোগ করতে চাই।',
    phraseEn: 'I want to contact the embassy for my Iqama renewal.',
    phraseAr: 'أريد الاتصال بالسفارة لتجديد إقامتي.',
    phoneticEnglish: 'Ai wont tu kon-takt da em-ba-si for mai ikama ri-niu-al.',
    phoneticBangla: 'উরিদু আল-ইত্তিসাল বিস-সিফারাহ লিতাযদিদ ইকামাতি।',
    scenario: 'consular_office'
  },
  {
    id: 'lng-03',
    phraseBn: 'কাজের জায়গায় আমাকে সেফটি হেলমেট ও গ্লাভস দেওয়া হয়নি।',
    phraseEn: 'I have not been provided a safety helmet and gloves at the site.',
    phraseAr: 'لم يتم تزويدي بخوذة أمان وقفازات في الموقع.',
    phoneticEnglish: 'Ai hev not bin pro-vai-ded sef-ti hel-met end glavz.',
    phoneticBangla: 'লাম ইয়াতিম তাযওয়ীদী বি-খুযা আমান ওয়া কুফফাযাত ফীল মাওকা।',
    scenario: 'workplace_safety'
  }
];

// ====================================================================
// Module 40: ONEBD Research Hub Seed Data
// ====================================================================
export const INITIAL_RESEARCH_PAPERS: ResearchPaperRecord[] = [
  {
    id: 'rsp-01',
    titleBn: 'উপকূলীয় বাংলাদেশে লবণাক্ততাসহিষ্ণু ধানের জাত উদ্ভাবন ও বিস্তার সমীক্ষা',
    titleEn: 'Adoption of Saline-Tolerant Rice Varieties in Coastal Bangladesh',
    authors: ['ড. এম এ সালাম', 'ড. শফিকুল ইসলাম', 'ড. রেহানা পারভীন'],
    institutionBn: 'বাংলাদেশ ধান গবেষণা ইনস্টিটিউট (BRRI)',
    journalNameBn: 'বাংলাদেশ জার্নাল অব এগ্রিকালচারাল রিসার্চ',
    publishYear: 2025,
    abstractBn: 'ব্রি ধান ৬৭ ও ব্রি ধান ৯৭ জাতের লবণাক্ততা সহিষ্ণুতা এবং সাতক্ষীরা ও বাগেরহাট জেলার কৃষকদের গড় ফলন ২৫% বৃদ্ধির ফলাফল পর্যালোচনা।',
    keywords: ['Salinity Tolerance', 'BRRI Dhan', 'Coastal Agriculture'],
    doiOrUrl: 'https://brri.gov.bd/'
  },
  {
    id: 'rsp-02',
    titleBn: 'বাংলাদেশে ডিজিটাল সরকারি সেবা গ্রহণের হার ও নাগরিক সন্তুষ্টি মূল্যায়ন',
    titleEn: 'Evaluating Citizen Satisfaction in Digital Public Services in Bangladesh',
    authors: ['অধ্যাপক তানভীর আহমেদ', 'ফারিয়া চৌধুরী'],
    institutionBn: 'ঢাকা বিশ্ববিদ্যালয়, লোক প্রশাসন বিভাগ',
    journalNameBn: 'বাংলাদেশ পাবলিক অ্যাডমিনিস্ট্রেশন রিভিউ',
    publishYear: 2026,
    abstractBn: 'ই-পাসপোর্ট, ই-নামজারি ও অনলাইন আয়কর ব্যবস্থার ফলে নাগরিকদের সময় ও অর্থ ব্যয়ের ৭৫% সাশ্রয়ের সমীক্ষা।',
    keywords: ['e-Governance', 'Smart Bangladesh', 'Public Service Delivery'],
    doiOrUrl: 'https://du.ac.bd/'
  }
];

// ====================================================================
// Module 41: ONEBD Diagnostic Finder Seed Data
// ====================================================================
export const INITIAL_DIAGNOSTIC_TESTS: DiagnosticTestItem[] = [
  {
    id: 'dgt-01',
    testNameBn: 'সম্পূর্ণ রক্ত পরীক্ষা (CBC with ESR)',
    testNameEn: 'Complete Blood Count (CBC) with ESR',
    category: 'blood_pathology',
    approxCostRangeBn: 'সরকারি হাসপাতালে ১৫০-২৫০ টাকা | বেসরকারিতে ৩০০-৬০০ টাকা',
    standardPreparationBn: 'বিশেষ কোনো খালি পেটে থাকার প্রয়োজন নেই, তবে চিকিৎসকের পরামর্শ অনুযায়ী রক্ত নেওয়া হয়।',
    availableHospitalTypesBn: 'উপজেলা স্বাস্থ্য কমপ্লেক্স, জেলা সদর হাসপাতাল ও সকল ডায়াগনস্টিক সেন্টার',
    reportDeliveryTimeBn: '২ থেকে ৪ ঘণ্টার মধ্যে'
  },
  {
    id: 'dgt-02',
    testNameBn: 'ফাস্টিং ব্লাড সুগার ও লিপিড প্রোফাইল (Fast Blood Sugar & Lipid Profile)',
    testNameEn: 'Fasting Blood Sugar & Lipid Profile',
    category: 'blood_pathology',
    approxCostRangeBn: 'সরকারি হাসপাতালে ২০০-৪০০ টাকা | বেসরকারিতে ৮০০-১,৫০০ টাকা',
    standardPreparationBn: 'রক্ত পরীক্ষার পূর্বে ন্যূনতম ৮ থেকে ১০ ঘণ্টা সম্পূর্ণ না খেয়ে (ফাস্টিং) থাকতে হবে। কেবল বিশুদ্ধ পানি পান করা যাবে।',
    availableHospitalTypesBn: 'সকল সরকারি ও বেসরকারি প্যাথলজি ল্যাব',
    reportDeliveryTimeBn: 'একই দিন অপরাহ্নে'
  },
  {
    id: 'dgt-03',
    testNameBn: 'বুকের ডিজিটাল এক্স-রে (Chest X-Ray Digital PA View)',
    testNameEn: 'Digital Chest X-Ray PA View',
    category: 'imaging_xray',
    approxCostRangeBn: 'সরকারি হাসপাতালে ৭০-১০০ টাকা | বেসরকারিতে ৫০০-৮০০ টাকা',
    standardPreparationBn: 'গলার চেইন, বোতাম বা কোনো ধাতব বস্তু খুলে পরীক্ষা করতে হয়। গর্ভবতী মায়েদের পূর্বাহ্নে অবহিত করতে হবে।',
    availableHospitalTypesBn: 'সকল জেলা হাসপাতাল ও রেডিওলজি কেন্দ্র',
    reportDeliveryTimeBn: '৩০ মিনিট থেকে ১ ঘণ্টা'
  }
];

// ====================================================================
// Module 42: ONEBD Wellbeing Directory Seed Data
// ====================================================================
export const INITIAL_MENTAL_WELLBEING: MentalWellbeingResource[] = [
  {
    id: 'mwb-01',
    centerNameBn: 'জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট ও হাসপাতাল (NIMH)',
    centerNameEn: 'National Institute of Mental Health & Hospital',
    serviceType: 'government_psychiatry',
    helpline: '০২-৯১১৮৬৭১',
    hoursBn: 'বহির্বিভাগ: সকাল ৮:০০ হতে দুপুর ২:৩০ (জরুরি বিভাগ ২৪ ঘণ্টা)',
    addressBn: 'শেরেবাংলা নগর, ঢাকা-১২০৭',
    confidentialityPolicyBn: 'সরকারি স্বাস্থ্যবিধি অনুযায়ী রোগীর তথ্য সম্পূর্ণ গোপন ও সংরক্ষিত থাকে।',
    isGovernmentEndorsed: true
  },
  {
    id: 'mwb-02',
    centerNameBn: 'কান পেতে রই (Kaan Pete Roi) মানসিক স্বাস্থ্য হেল্পলাইন',
    centerNameEn: 'Kaan Pete Roi Emotional Support Helpline',
    serviceType: 'free_helpline',
    helpline: '০১৭৭৯-৫৫৪৩৯১ / ০১৭৭৯-৫৫৪৩৯২',
    hoursBn: 'প্রতিদিন দুপুর ৩:০০ হতে রাত ৯:০০ টা পর্যন্ত',
    addressBn: 'অনলাইন ও টেলিফোন সাপোর্ট, বাংলাদেশ',
    confidentialityPolicyBn: 'সম্পূর্ণ পরিচয় গোপন রেখে বিনামূল্যে মানসিক উদ্বেগ ও হতাশার ক্ষেত্রে সহমর্মী শ্রবণ সেবা।',
    isGovernmentEndorsed: false
  }
];

// ====================================================================
// Module 43: ONEBD Disaster Ready Seed Data
// ====================================================================
export const INITIAL_DISASTER_READINESS: DisasterReadinessItem[] = [
  {
    id: 'dst-01',
    disasterType: 'cyclone',
    titleBn: 'ঘূর্ণিঝড় সতর্কতা সংকেত পরিচিতি ও প্রস্তুতি নির্দেশিকা',
    warningSignalsExplainedBn: [
      { signalNumber: '১ ও ২ নম্বর', meaningBn: 'দূরবর্তী সতর্ক সংকেত - গভীর সাগরে নিম্নচাপ সৃষ্টি হয়েছে, বন্দর এখনও নিরাপদ।' },
      { signalNumber: '৩ ও ৪ নম্বর', meaningBn: 'স্থানীয় সতর্কতা ও হুঁশিয়ারি - বন্দর ও উপকূলীয় এলাকা হঠাৎ দমকা হাওয়ার সম্মুখীন হতে পারে।' },
      { signalNumber: '৫, ৬ ও ৭ নম্বর', meaningBn: 'বিপদ সংকেত - মাঝারি থেকে তীব্র মাত্রার ঘূর্ণিঝড় উপকূলে আঘাত হানতে পারে।' },
      { signalNumber: '৮, ৯ ও ১০ নম্বর', meaningBn: 'মহাবিপদ সংকেত - প্রচণ্ড তীব্র ঘূর্ণিঝড় সরাসরি আঘাত হানবে, অবিলম্বে আশ্রয়কেন্দ্রে যেতে হবে।' }
    ],
    goBagChecklistBn: [
      'জরুরি শুকনো খাবার (মুড়ি, চিঁড়া, গুড়, বিস্কুট) ও বিশুদ্ধ খাবার পানির বোতল',
      'জাতীয় পরিচয়পত্র, জমির দলিল ও সার্টিফিকেটের পলিথিনে মোড়ানো ফাইল',
      'টর্চলাইট, এক্সট্রা ব্যাটারি ও ম্যাচলাইট/মোমবাতি',
      'জরুরি ফার্স্ট এইড কিট, প্যারাসিটামল ও খাবার স্যালাইন',
      'পাওয়ার ব্যাংক ও ফুল চার্জযুক্ত মোবাইল'
    ],
    hotline: '১০৯০ (দুর্যোগের আগাম তথ্য টোল-ফ্রি) এবং ৯৯৯ (জাতীয় জরুরি সেবা)',
    shelterCountNationwideBn: 'উপকূলীয় অঞ্চলে ৪,৫০০+ বহুমুখী সাইক্লোন শেল্টার প্রস্তুত'
  },
  {
    id: 'dst-02',
    disasterType: 'earthquake',
    titleBn: 'ভূমিকম্পকালীন নিরাপত্তা: ড্রপ, কভার অ্যান্ড হোল্ড অন গাইড',
    warningSignalsExplainedBn: [
      { signalNumber: 'কম্পনের সময়', meaningBn: 'আতঙ্কিত হয়ে দৌড়াদৌড়ি না করে শক্ত টেবিল বা খাটের নিচে আশ্রয় নিন।' },
      { signalNumber: 'কম্পন থামার পর', meaningBn: 'লিফট ব্যবহার না করে সিঁড়ি দিয়ে ধীরস্থিরভাবে খোলা মাঠে চলে আসুন।' }
    ],
    goBagChecklistBn: ['হুইসেল (বাঁশি - উদ্ধারের সংকেত দিতে)', 'মিনি ফার্স্ট এইড বক্স', 'জরুরি ওষুধের প্রেসক্রিপশন'],
    hotline: '১৬১৬৩ (ফায়ার সার্ভিস নিয়ন্ত্রণ কক্ষ)',
    shelterCountNationwideBn: 'খোলা মাঠ, পার্ক ও দুর্যোগ প্রতিরোধী নিরাপদ এলাকা'
  }
];

// ====================================================================
// Module 44: ONEBD Environment Watch Seed Data
// ====================================================================
export const INITIAL_ENVIRONMENT_METRICS: EnvironmentWatchMetric[] = [
  {
    id: 'env-01',
    stationNameBn: 'ঢাকা - জাতীয় সংসদ ভবন ও ফার্মগেট পর্যবেক্ষণ কেন্দ্র',
    districtId: 'dhaka',
    aqiValue: 168,
    airQualityStatus: 'unhealthy',
    airQualityStatusBn: 'অস্বাস্থ্যকর (Unhealthy)',
    dominantPollutant: 'PM2.5',
    healthRecommendationBn: 'বাইরে বের হলে এন৯৫ মাস্ক পরিধান করুন। শিশু ও শ্বাসকষ্টের রোগীদের দীর্ঘক্ষণ বাইরে খেলাধুলা বা ব্যায়াম পরিহারের পরামর্শ।',
    lastUpdatedTime: '2026-03-04T10:00:00Z'
  },
  {
    id: 'env-02',
    stationNameBn: 'গাইবান্ধা - পৌর পার্ক সংলগ্ন পরিবেশ দপ্তর স্টেশন',
    districtId: 'gaibandha',
    aqiValue: 74,
    airQualityStatus: 'moderate',
    airQualityStatusBn: 'সহনীয় ও সন্তোষজনক (Moderate)',
    dominantPollutant: 'PM10',
    healthRecommendationBn: 'বায়ুর মান তুলনামূলকভাবে ভালো। সংবেদনশীল ব্যক্তিরা দীর্ঘমেয়াদি পরিশ্রমে সতর্কতা বজায় রাখতে পারেন।',
    lastUpdatedTime: '2026-03-04T10:00:00Z'
  },
  {
    id: 'env-03',
    stationNameBn: 'কক্সবাজার - সমুদ্র সৈকত ও সুগন্ধা পয়েন্ট স্টেশন',
    districtId: 'coxsbazar',
    aqiValue: 42,
    airQualityStatus: 'good',
    airQualityStatusBn: 'উত্তম ও বিশুদ্ধ (Good)',
    dominantPollutant: 'PM2.5',
    healthRecommendationBn: 'বায়ু অত্যন্ত বিশুদ্ধ ও নির্মল। মুক্ত বাতাসে ভ্রমণ ও শারীরিক কসরতের জন্য আদর্শ।',
    lastUpdatedTime: '2026-03-04T10:00:00Z'
  }
];

// ====================================================================
// Module 45: ONEBD Animal Care Seed Data
// ====================================================================
export const INITIAL_VETERINARY_CLINICS: VeterinaryCareClinic[] = [
  {
    id: 'vet-01',
    hospitalNameBn: 'উপজেলা প্রাণিসম্পদ দপ্তর ও ভেটেরিনারি হাসপাতাল, গাইবান্ধা সদর',
    districtNameBn: 'গাইবান্ধা',
    upazilaNameBn: 'গাইবান্ধা সদর',
    category: 'upazila_livestock_hospital',
    servicesOfferedBn: [
      'গবাদিপশু ও ছাগলের টিকা (তড়কা, বাদলা, ক্ষুরারোগ ও পিপিআর)',
      'বিনামূল্যে কৃমিনাশক ও ভেটেরিনারি চিকিৎসা পরামর্শ',
      'কৃত্রিম প্রজনন (AI) সেবা',
      'পোল্ট্রি ও হাঁস-মুরগির ভ্যাকসিন'
    ],
    doctorContact: 'উপজেলা প্রাণিসম্পদ কর্মকর্তা: ০১৭৭৮-১২৩৪৫৬',
    visitingHoursBn: 'সরকারি কার্যদিবসে সকাল ৯:০০ হতে বিকাল ৩:৩০ পর্যন্ত',
    emergencyCare: true
  },
  {
    id: 'vet-02',
    hospitalNameBn: 'কেন্দ্রীয় ভেটেরিনারি হাসপাতাল (সিভিএইচ), ঢাকা',
    districtNameBn: 'ঢাকা',
    upazilaNameBn: 'কোতোয়ালি / লালবাগ',
    category: 'pet_clinic',
    servicesOfferedBn: [
      'কুকুর ও বিড়ালের জলাতঙ্ক (র‌্যাবিস) ভ্যাকসিন',
      'পোষা প্রাণীর সার্জারি ও এক্স-রে',
      'ডিজিটাল প্যাথলজি ও রক্ত পরীক্ষা'
    ],
    doctorContact: 'রেজিস্ট্রার কাউন্টার: ০২-৭৩১৩৩১১',
    visitingHoursBn: 'সকাল ৮:০০ হতে রাত ৮:০০ (জরুরি সেবা চালু)',
    emergencyCare: true
  }
];

// ====================================================================
// Module 51: ONEBD Citizen Rights & Legal Hotline Seed Data
// ====================================================================
export const INITIAL_CITIZEN_LEGAL_RIGHTS: CitizenLegalRightsItem[] = [
  {
    id: 'clr-01',
    category: 'fundamental_rights',
    titleBn: 'বিনা পরোয়ানায় গ্রেপ্তার ও আইনি অধিকার (সংবিধানের অনুচ্ছেদ ৩৩)',
    titleEn: 'Right to Legal Defense upon Arrest (Article 33 of Constitution)',
    legalActBn: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান এবং ফৌজদারি কার্যবিধি ১৮৯৮',
    remedyStepsBn: [
      'গ্রেপ্তারের কারণ জানার মৌলিক অধিকার নাগরিকের রয়েছে।',
      '২৪ ঘণ্টার মধ্যে নিকটস্থ ম্যাজিস্ট্রেটের আদালতে হাজির করার বাধ্যবাধকতা।',
      'নিজের পছন্দের আইনজীবীর সাথে পরামর্শের সাংবিধানিক অধিকার।'
    ],
    hotline: '১৬৪৩০ (বিনামূল্যে জাতীয় আইনি সহায়তা - NLASO)',
    officialSourceUrl: 'https://nlaso.gov.bd/'
  },
  {
    id: 'clr-02',
    category: 'women_children_safety',
    titleBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ এবং জরুরি সুরক্ষা সেল',
    titleEn: 'Prevention of Women & Children Repression Helpline',
    legalActBn: 'নারী ও শিশু নির্যাতন দমন আইন ২০০০ (সংশোধিত ২০২০)',
    remedyStepsBn: [
      '১০৯ টোল-ফ্রি হেল্পলাইনে কল করে তাৎক্ষণিক পুলিশ ও উদ্ধার টিম প্রেরণ।',
      'সরকারি ওয়ান-স্টপ ক্রাইসিস সেন্টারে (OCC) বিনামূল্যে চিকিৎসা ও আইনি সহায়তা প্রদান।',
      'ভিকটিমের পরিচয় সম্পূর্ণ গোপন রাখার আইনি নিশ্চয়তা।'
    ],
    hotline: '১০৯ (নারী নির্যাতন প্রতিরোধ সেল) এবং ৯৯৯ (পুলিশ/অ্যাম্বুলেন্স)',
    officialSourceUrl: 'https://mowca.gov.bd/'
  },
  {
    id: 'clr-03',
    category: 'cyber_crime',
    titleBn: 'অনলাইন হয়রানি ও সাইবার ক্রাইম প্রতিরোধ',
    titleEn: 'Cyber Harassment & Digital Security Response',
    legalActBn: 'সাইবার নিরাপত্তা আইন ও তথ্যপ্রযুক্তি আইন',
    remedyStepsBn: [
      'সাইবার পুলিশ সেন্টারের হেল্পলাইনে স্ক্রিনশট ও প্রমাণপত্র সহ অভিযোগ দাখিল।',
      'ফেইক আইডি বা আপত্তিকর কনটেন্ট দ্রুত অপসারণে বিটিআরসির সহায়তা।'
    ],
    hotline: '০১৩২০-০০০৮৮৮ (পুলিশ সাইবার সাপোর্ট ফর উইমেন)',
    officialSourceUrl: 'https://police.gov.bd/'
  }
];

// ====================================================================
// Module 52: ONEBD Hajj & Umrah Portal Seed Data
// ====================================================================
export const INITIAL_HAJJ_UMRAH: HajjUmrahPortalItem[] = [
  {
    id: 'haj-01',
    titleBn: 'সরকারি ও বেসরকারি মাধ্যমে হজ প্রাক-নিবন্ধন নির্দেশিকা',
    serviceType: 'pre_registration',
    authorityBn: 'ধর্ম বিষয়ক মন্ত্রণালয় (হজ অনুবিভাগ)',
    requiredDocumentsBn: [
      '১৭ সংখ্যার ডিজিটাল এনআইডি কার্ড',
      'পাসপোর্ট সাইজ রঙিন ছবি',
      'ব্যাংক জমার স্লিপ (প্রাক-নিবন্ধন ফি বাবদ সরকারি নির্ধারিত অর্থ)'
    ],
    officialPortalUrl: 'https://hajj.gov.bd/',
    keyInstructionsBn: [
      'hajj.gov.bd তে অনলাইন প্রাক-নিবন্ধন সম্পন্ন করে ট্র্যাকিং পিলগ্রিম আইডি সংগ্রহ করুন।',
      'নির্ধারিত তফসিলি ব্যাংকে প্রাক-নিবন্ধন ফি জমা দিন।',
      'কোটা বরাদ্দের পর মূল পাসপোর্টের তথ্য দিয়ে চূড়ান্ত নিবন্ধন নিশ্চিত করুন।'
    ],
    helpline: '১৬১৩৬ (হজ কল সেন্টার) / ০২-৫৫১০১১১১'
  },
  {
    id: 'haj-02',
    titleBn: 'অনুমোদিত হজ ও ওমরাহ ট্রাভেল এজেন্সির বৈধতা যাচাই',
    serviceType: 'verified_agencies',
    authorityBn: 'ধর্ম বিষয়ক মন্ত্রণালয় ও হাব (HAAB)',
    requiredDocumentsBn: ['এজেন্সির লাইসেন্স নম্বর ও হাব সনদ'],
    officialPortalUrl: 'https://hajj.gov.bd/agencies',
    keyInstructionsBn: [
      'দালাল বা অননুমোদিত ব্যক্তির কাছে টাকা জমা না দিয়ে মন্ত্রণালয়ের অনুমোদিত এজেন্সির তালিকা যাচাই করুন।',
      'প্রত্যেক লেনদেনের ব্যাংক রসিদ ও চুক্তিপত্র সংরক্ষণ করুন।'
    ],
    helpline: '১৬১৩৬'
  }
];

// ====================================================================
// Module 53: ONEBD Overseas Remittance Desk Seed Data
// ====================================================================
export const INITIAL_REMITTANCE_CHANNELS: RemittanceChannelItem[] = [
  {
    id: 'rem-01',
    channelNameBn: 'বাংলাদেশ ব্যাংকের ২.৫% সরকারি প্রণোদনাসহ বৈধ ব্যাংকিং চ্যানেল',
    channelType: 'commercial_bank',
    incentivePercent: 2.5,
    processingTimeBn: 'তাৎক্ষণিক অথবা ১ কর্মদিবসের মধ্যে',
    transferGuideBn: [
      'বিদেশি অনুমোদিত এক্সচেঞ্জ হাউসে গিয়ে সুবিধাভোগীর সঠিক ব্যাংক একাউন্ট নম্বর ও রাউটিং নম্বর দিন।',
      'বাংলাদেশ ব্যাংকের নিয়ম অনুযায়ী মূল প্রেরিত টাকার উপর অতিরিক্ত ২.৫% প্রণোদনা সরাসরি যোগ হয়।',
      'কোনো রকম অতিরিক্ত কর বা ফি কর্তন ছাড়া শতভাগ অর্থ নিরাপদে পৌঁছায়।'
    ],
    antiHundiWarningBn: 'হুন্ডি বা অবৈধ চ্যানেলে অর্থ পাঠানো আইনত দণ্ডনীয় অপরাধ। এতে অর্থ হারানোর ঝুঁকি থাকে এবং দেশের অর্থনীতি ক্ষতিগ্রস্ত হয়। সর্বদা বৈধ চ্যানেলে রেমিট্যান্স পাঠিয়ে দেশের অর্থনীতি শক্তিশালী করুন।',
    officialPortalUrl: 'https://www.bb.org.bd/'
  },
  {
    id: 'rem-02',
    channelNameBn: 'বিকাশ ও নগদ রেমিট্যান্স ওয়ালেট (MFS Direct Deposit)',
    channelType: 'mfs_partner',
    incentivePercent: 2.5,
    processingTimeBn: 'কয়েক সেকেন্ডের মধ্যে রিয়েল-টাইম জমা',
    transferGuideBn: [
      'প্রবাসী এক্সচেঞ্জ হাউস বা অ্যাপ (যেমন: Western Union, TapTap Send) থেকে সরাসরি বিকাশ/নগদ নম্বর প্রদান করুন।',
      'টাকা জমার সাথে সাথেই সরকারি প্রণোদনাসহ এসএমএস কনফার্মেশন পাবেন।'
    ],
    antiHundiWarningBn: 'পিন নম্বর ও ওটিপি কখনও কারও সাথে শেয়ার করবেন না।',
    officialPortalUrl: 'https://www.bkash.com/remittance'
  }
];

// ====================================================================
// Module 54: ONEBD Krishi & Agro Call Center Seed Data
// ====================================================================
export const INITIAL_KRISHI_ADVISORIES: KrishiAdvisoryItem[] = [
  {
    id: 'kri-01',
    cropNameBn: 'বোরো ও আমন ধান (Paddy Crop Advisory)',
    seasonType: 'rabi',
    commonDiseasesBn: ['ব্লাস্ট রোগ (পাতার ও গলার ব্লাস্ট)', 'খোলপোড়া রোগ', 'মাজরা পোকা ও বাদামি গাছফড়িং (কারেন্ট পোকা)'],
    organicRemediesBn: [
      'জমিতে ডালপালা পুঁতে পার্চিং (পাখি বসার ব্যবস্থা) করে মাজরা পোকা দমন।',
      'আক্রান্ত জমিতে ইউরিয়া সারের উপরিপ্রয়োগ সাময়িক বন্ধ রেখে পটাশ সার ব্যবহার।',
      'আলোর ফাঁদ ব্যবহার করে ক্ষতিকর পোকার উপস্থিতি শনাক্তকরণ।'
    ],
    fertilizerDoseGuidelineBn: 'মাটি পরীক্ষার ভিত্তিতে বিঘাপ্রতি ইউরিয়া ৩৫ কেজি, টিএসপি ১৫ কেজি, এমওপি ২০ কেজি এবং জিপসাম ১০ কেজি অনুমোদনযোগ্য।',
    krishiCallCenterNo: '১৬১২৩ (কৃষি কল সেন্টার - যেকোনো অপারেটর থেকে কল চার্জ ২৫ পয়সা/মিনিট)',
    sourceAuthorityBn: 'কৃষি সম্প্রসারণ অধিদপ্তর (DAE) ও ব্রি (BRRI)'
  },
  {
    id: 'kri-02',
    cropNameBn: 'আলু ও শীতকালীন সবজি (Potato & Vegetable Care)',
    seasonType: 'rabi',
    commonDiseasesBn: ['আলুর লেইট ব্লাইট (নাবি ধসা রোগ)', 'কাটুই পোকা', 'জাব পোকা'],
    organicRemediesBn: [
      'কুয়াশাচ্ছন্ন আবহাওয়ায় আগাম ছত্রাকনাশক স্প্রে করা।',
      'ছাই বা নিম পাতার রস ছিটিয়ে প্রাকৃতিক উপায়ে পোকা নিয়ন্ত্রণ।'
    ],
    fertilizerDoseGuidelineBn: 'ভার্মিকম্পোস্ট বা গোবর সার বিঘাপ্রতি ২০০ কেজি সহ সুষম রাসায়নিক সার প্রয়োগ।',
    krishiCallCenterNo: '১৬১২৩',
    sourceAuthorityBn: 'বাংলাদেশ কৃষি গবেষণা ইনস্টিটিউট (BARI)'
  }
];

// ====================================================================
// Module 55: ONEBD Senior Citizen & Universal Pension Seed Data
// ====================================================================
export const INITIAL_PENSION_DESK: PensionDeskItem[] = [
  {
    id: 'pen-01',
    schemeNameBn: 'সর্বজনীন পেনশন স্কিম - "প্রগতি" (বেসরকারি চাকরিজীবী)',
    schemeNameEn: 'Universal Pension Scheme - Progoti',
    targetBeneficiariesBn: 'বেসরকারি প্রতিষ্ঠানে কর্মরত কর্মকর্তা ও কর্মচারীবৃন্দ',
    monthlyDepositTiers: [2000, 3000, 5000, 10000],
    eligibleAgeRangeBn: '১৮ হতে ৫০ বছর বয়স্ক নাগরিক (বিশেষ ক্ষেত্রে ৫৫ বছর পর্যন্ত)',
    benefitsSummaryBn: '৬০ বছর পূর্ণ হলে আজীবন সরকারি পেনশন সুবিধা। জমার টাকা সম্পূর্ণ নিরাপদ ও সরকারি গ্যারান্টিযুক্ত।',
    officialEnrollmentUrl: 'https://upension.gov.bd/'
  },
  {
    id: 'pen-02',
    schemeNameBn: 'সর্বজনীন পেনশন স্কিম - "প্রবাস" (প্রবাসী বাংলাদেশি)',
    schemeNameEn: 'Universal Pension Scheme - Probash',
    targetBeneficiariesBn: 'বিদেশে কর্মরত যেকোনো বাংলাদেশি প্রবাসী নাগরিক',
    monthlyDepositTiers: [5000, 7500, 10000, 15000],
    eligibleAgeRangeBn: '১৮ হতে ৫০ বছর',
    benefitsSummaryBn: 'বৈদেশিক মুদ্রায় বা সমপরিমাণ টাকায় চাঁদা জমা। দেশে প্রত্যাবর্তনের পর মাসিক সুনিশ্চিত পেনশনের সুবিধা।',
    officialEnrollmentUrl: 'https://upension.gov.bd/'
  },
  {
    id: 'pen-03',
    schemeNameBn: 'সর্বজনীন পেনশন স্কিম - "সুরক্ষা" (স্বকর্ম ও ফ্রিল্যান্সার)',
    schemeNameEn: 'Universal Pension Scheme - Surokkha',
    targetBeneficiariesBn: 'কৃষক, শ্রমিক, রিকশাচালক, কামার, কুমার, তাঁতি, জেলে ও ফ্রিল্যান্সার উদ্যোক্তা',
    monthlyDepositTiers: [1000, 2000, 3000, 5000],
    eligibleAgeRangeBn: '১৮ হতে ৫০ বছর',
    benefitsSummaryBn: 'স্বল্প আয়ের স্বনির্ভর পেশাজীবীদের জন্য ভবিষ্যৎ আর্থিক নিশ্চয়তা ও মাসিক পেনশন।',
    officialEnrollmentUrl: 'https://upension.gov.bd/'
  },
  {
    id: 'pen-04',
    schemeNameBn: 'সর্বজনীন পেনশন স্কিম - "সমতা" (স্বল্প আয়ের নাগরিক ও সরকারি অনুদান)',
    schemeNameEn: 'Universal Pension Scheme - Samata',
    targetBeneficiariesBn: 'দারিদ্র্যসীমার নিচে বসবাসরত স্বল্প আয়ের জনগোষ্ঠী',
    monthlyDepositTiers: [1000],
    eligibleAgeRangeBn: '১৮ হতে ৫০ বছর',
    benefitsSummaryBn: 'নাগরিক চাঁদা ৫০০ টাকা এবং সরকারের পক্ষ থেকে অনুদান ৫০০ টাকা—মোট ১,০০০ টাকা জমা হয়ে বৃদ্ধ বয়সে পেনশন লাভ।',
    officialEnrollmentUrl: 'https://upension.gov.bd/'
  }
];

// ====================================================================
// Module 49: ONEBD Quality Lab Audit Seed Data
// ====================================================================
export const INITIAL_QUALITY_AUDIT: QualityLabAuditResult[] = [
  {
    metricName: 'তথ্যের উৎস ও গেজেট সত্যতা (Data Verification & Gazette Compliance)',
    score: 100,
    status: 'excellent',
    detailsBn: 'সকল ফি, নিয়মাবলী ও সেবা লিঙ্কসমূহ বাংলাদেশ সরকারের অফিসিয়াল গ্যাজেট ও পোর্টাল থেকে সরাসরি যাচাইকৃত।'
  },
  {
    metricName: 'অফলাইন ও লো-ব্যান্ডউইথ প্রস্তুতি (Offline Cache & PWA Architecture)',
    score: 98,
    status: 'excellent',
    detailsBn: 'স্থানীয় ব্রাউজার ক্যাশিং ও অফলাইন ডাটা স্টোরেজ সমর্থিত। কোনো সার্ভার কানেকশন ছাড়াও প্রয়োজনীয় হটলাইন ও গাইড পাওয়া যায়।'
  },
  {
    metricName: 'নাগরিক গোপনীয়তা ও জিরো ট্র্যাকিং (Privacy & Zero Telemetry)',
    score: 100,
    status: 'excellent',
    detailsBn: 'নাগরিকের ব্যক্তিগত নথি, হিসাব বা এনআইডি সার্ভারে পাঠানো হয় না; শতভাগ লোকাল ক্লায়েন্ট স্টোরেজে এনক্রিপ্টেড থাকে।'
  },
  {
    metricName: 'দ্বিভাষিক স্পষ্টতা ও বাংলা ফন্ট সামঞ্জস্যতা (Bangla Unicode Standard)',
    score: 99,
    status: 'excellent',
    detailsBn: 'বাংলা ইউনিকোড স্ট্যান্ডার্ড ও ইংরেজি অনুবাদ সম্পূর্ণ সংগতিপূর্ণ এবং মোবাইল স্ক্রিনে সহজে পাঠযোগ্য।'
  }
];
