export interface LaborRightItem {
  id: string;
  category: 'wage' | 'leave' | 'safety' | 'complaint' | 'rmg';
  titleBn: string;
  titleEn: string;
  provisionBn: string;
  provisionEn: string;
  lawReferenceBn: string;
  lawReferenceEn: string;
  helpline?: string;
  officialLink?: string;
}

export const LABOR_RIGHTS_DATA: LaborRightItem[] = [
  {
    id: 'rmg_minimum_wage',
    category: 'rmg',
    titleBn: 'পোশাকশিল্প (RMG) নূন্যতম মজুরি ও গ্রেড কাঠামো',
    titleEn: 'RMG Minimum Wage & Grade Structure',
    provisionBn: 'পোশাক খাতে প্রবেশকালীন ৭ম গ্রেডের নূন্যতম মূল মজুরি ১২,৫০০ টাকা (মূল বেতন ৬,৭০০ ৳, বাড়িভাড়া ৩,৩৫০ ৳, চিকিৎসা ৭৫০ ৳, যাতায়াত ৪৫০ ৳ ও খাদ্য ১,২৫০ ৳)। প্রতি বছর ৯% বার্ষিক ইনক্রিমেন্ট বাধ্যতামূলক।',
    provisionEn: 'Minimum wage in RMG sector is BDT 12,500 for entry level Grade 7 (Basic 6,700, House Rent 3,350, Medical 750, Conveyance 450, Food 1,250). Mandatory 9% annual increment.',
    lawReferenceBn: 'বাংলাদেশ শ্রম আইন ২০০৬ ও ন্যূনতম মজুরি গেজেট ২০২৩',
    lawReferenceEn: 'Bangladesh Labour Act 2006 & Minimum Wage Gazette 2023',
    helpline: '16199',
    officialLink: 'https://dife.gov.bd',
  },
  {
    id: 'maternity_leave',
    category: 'leave',
    titleBn: 'মাতৃত্বকালীন ছুটি ও বেতন সুবিধা (১৬ সপ্তাহ)',
    titleEn: 'Maternity Leave & Financial Benefits (16 Weeks)',
    provisionBn: 'গর্ভবতী নারী কর্মীরা প্রসবের পূর্বে ৮ সপ্তাহ এবং প্রসবের পর ৮ সপ্তাহ—মোট ১৬ সপ্তাহ পূর্ণ বেতনে ছুটি পাবেন। প্রসবের পূর্ববর্তী ৬ মাস কর্মরত থাকলে এই আর্থিক সুবিধা নিয়োগকর্তা বহন করবেন।',
    provisionEn: 'Female workers are entitled to 16 weeks of fully paid maternity leave (8 weeks before and 8 weeks after delivery) if employed for at least 6 months prior.',
    lawReferenceBn: 'বাংলাদেশ শ্রম আইন ২০০৬, ধারা ৪৬-৫০',
    lawReferenceEn: 'Bangladesh Labour Act 2006, Section 46-50',
    helpline: '16199',
  },
  {
    id: 'overtime_hours',
    category: 'wage',
    titleBn: 'কর্মঘণ্টা ও দ্বিগুণ হারে ওভারটাইম (OT) ভাতা',
    titleEn: 'Working Hours & Double-Rate Overtime Pay',
    provisionBn: 'দৈনিক সাধারণ কর্মঘণ্টা ৮ ঘণ্টা এবং সপ্তাহে সর্বোচ্চ ৪৮ ঘণ্টা। কোনো কর্মী অতিরিক্ত সময় কাজ করলে সাধারণ মূল মজুরির দ্বিগুণ (2X) হারে ওভারটাইম ভাতা প্রদান বাধ্যতামূলক। সপ্তাহে সর্বোচ্চ ৬০ ঘণ্টার বেশি কাজ করানো যাবে না।',
    provisionEn: 'Normal working day is 8 hours and 48 hours per week. Overtime work must be compensated at double the normal basic wage rate (max 60 hours per week).',
    lawReferenceBn: 'বাংলাদেশ শ্রম আইন ২০০৬, ধারা ১০২ ও ১০৮',
    lawReferenceEn: 'Bangladesh Labour Act 2006, Section 102 & 108',
    helpline: '16199',
  },
  {
    id: 'dife_complaint',
    category: 'complaint',
    titleBn: 'কলকারখানা পরিদর্শন অধিদপ্তরে (DIFE) অভিযোগ দাখিল',
    titleEn: 'Filing Workplace Complaint to DIFE',
    provisionBn: 'মজুরি বকেয়া, অন্যায়ভাবে চাকরিচ্যুতি বা অনিরাপদ কর্মক্ষেত্রের বিরুদ্ধে সরাসরি ১৬১৯৯ টোল-ফ্রি হেল্পলাইনে কল করে অথবা dife.gov.bd-এর গ্রিভ্যান্স ম্যানেজমেন্ট সিস্টেমে সরাসরি অভিযোগ দায়ের করা যায়।',
    provisionEn: 'Workers can lodge grievances regarding unpaid wages, wrongful termination, or hazardous workplace via 16199 toll-free helpline or online DIFE portal.',
    lawReferenceBn: 'শ্রম ও কর্মসংস্থান মন্ত্রণালয়',
    lawReferenceEn: 'Ministry of Labour and Employment',
    helpline: '16199',
    officialLink: 'https://dife.gov.bd/site/page/grievance-management',
  },
  {
    id: 'workplace_safety',
    category: 'safety',
    titleBn: 'কারখানার অগ্নিনিরাপত্তা ও জরুরি বহির্গমন নীতিমালা',
    titleEn: 'Factory Fire Safety & Emergency Exit Guidelines',
    provisionBn: 'প্রতিটি কারখানায় স্বয়ংক্রিয় অগ্নিনির্বাপক ব্যবস্থা, খোলা জরুরি বহির্গমন সিঁড়ি, নিয়মিত ফায়ার ড্রিল এবং ৫০ জনের বেশি কর্মী থাকলে প্রাথমিক চিকিৎসা বক্স ও পেশাদার স্বাস্থ্যকর্মী থাকা আইনত বাধ্যতামূলক।',
    provisionEn: 'Mandatory fire detection, unobstructed external emergency stairs, bi-annual evacuation drills, and dedicated first aid facilities for facilities over 50 workers.',
    lawReferenceBn: 'বাংলাদেশ শ্রম বিধিমালা ২০১৫, বিধি ৫২-৬৩',
    lawReferenceEn: 'Bangladesh Labour Rules 2015, Rules 52-63',
    helpline: '16199',
  },
];

export interface CommodityPriceItem {
  id: string;
  nameBn: string;
  nameEn: string;
  category: 'grain' | 'oil' | 'protein' | 'vegetable' | 'spice';
  unitBn: string;
  tcbMinPrice: number;
  tcbMaxPrice: number;
  marketAvgPrice: number;
  trend: 'stable' | 'up' | 'down';
  verifiedDate: string;
}

export const COMMODITY_PRICES_DATA: CommodityPriceItem[] = [
  {
    id: 'rice_nazirshail',
    nameBn: 'নাজিরশাইল / মিনিকেট চাল (চিকন)',
    nameEn: 'Nazirshail / Miniket Rice (Fine)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    tcbMinPrice: 70,
    tcbMaxPrice: 78,
    marketAvgPrice: 75,
    trend: 'stable',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'rice_coarse',
    nameBn: 'মোটা চাল (স্বর্ণা / চায়না ইরি)',
    nameEn: 'Coarse Rice (Swarna / IRRI)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    tcbMinPrice: 50,
    tcbMaxPrice: 54,
    marketAvgPrice: 52,
    trend: 'stable',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'lentil_masoor',
    nameBn: 'দেশি মসুর ডাল (উন্নত মান)',
    nameEn: 'Local Red Lentil (Masoor)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    tcbMinPrice: 130,
    tcbMaxPrice: 145,
    marketAvgPrice: 140,
    trend: 'up',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'soybean_oil',
    nameBn: 'বোতলজাত সয়াবিন তেল',
    nameEn: 'Bottled Soybean Oil',
    category: 'oil',
    unitBn: 'প্রতি লিটার',
    tcbMinPrice: 165,
    tcbMaxPrice: 172,
    marketAvgPrice: 168,
    trend: 'stable',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'broiler_chicken',
    nameBn: 'ব্রয়লার মুরগি (জীবন্ত)',
    nameEn: 'Broiler Chicken (Live)',
    category: 'protein',
    unitBn: 'প্রতি কেজি',
    tcbMinPrice: 175,
    tcbMaxPrice: 195,
    marketAvgPrice: 185,
    trend: 'down',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'egg_farm',
    nameBn: 'ফার্মের লাল ডিম',
    nameEn: 'Farm Brown Chicken Eggs',
    category: 'protein',
    unitBn: 'প্রতি ডজন (১২টি)',
    tcbMinPrice: 145,
    tcbMaxPrice: 160,
    marketAvgPrice: 155,
    trend: 'stable',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'onion_local',
    nameBn: 'দেশি পেঁয়াজ',
    nameEn: 'Local Onion',
    category: 'spice',
    unitBn: 'প্রতি কেজি',
    tcbMinPrice: 90,
    tcbMaxPrice: 110,
    marketAvgPrice: 100,
    trend: 'up',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
  {
    id: 'potato_diamond',
    nameBn: 'গোল আলু (ডায়মন্ড)',
    nameEn: 'Potato (Diamond Variety)',
    category: 'vegetable',
    unitBn: 'প্রতি কেজি',
    tcbMinPrice: 45,
    tcbMaxPrice: 55,
    marketAvgPrice: 50,
    trend: 'stable',
    verifiedDate: '১৪ অক্টোবর ২০২৬',
  },
];

export interface ConsumerRightGuide {
  id: string;
  topicBn: string;
  topicEn: string;
  rightsBn: string[];
  penaltyBn: string;
  hotline: string;
  complaintPortal: string;
}

export const CONSUMER_RIGHTS_DATA: ConsumerRightGuide = {
  id: 'dncrp_guide',
  topicBn: 'ভোক্তা অধিকার সংরক্ষণ আইন ও প্রতারণা রোধ',
  topicEn: 'Consumer Rights Protection & Anti-Fraud Guide',
  rightsBn: [
    'পণ্য ক্রয়ের ক্ষেত্রে পণ্যের গায়ে মুদ্রিত সর্বোচ্চ খুচরা মূল্যের (MRP) চেয়ে অতিরিক্ত মূল্য দাবি করা দণ্ডনীয় অপরাধ।',
    'মেয়াদোত্তীর্ণ খাদ্য বা ওষুধ বিক্রি করলে ভোক্তা আইনে জেল ও জরিমানার বিধান রয়েছে।',
    'ওজনে কারচুপি বা বাটখারায় কম দিলে তাৎক্ষণিক ভ্রাম্যমাণ আদালত বা ভোক্তা অধিদপ্তরে অভিযোগ করা যায়।',
    'ভোক্তা অভিযোগ প্রমাণিত হলে আদায়কৃত জরিমানার ২৫% অর্থ অভিযোগকারীকে সাথে সাথে পুরস্কার হিসেবে প্রদান করা হয়।',
  ],
  penaltyBn: 'ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ অনুযায়ী সর্বোচ্চ ৩ বছর কারাদণ্ড বা ২ লাখ টাকা পর্যন্ত জরিমানা।',
  hotline: '16121',
  complaintPortal: 'https://dncrp.gov.bd',
};

export interface CycloneSignalGuide {
  signalNo: number;
  levelBn: string;
  levelEn: string;
  meaningBn: string;
  meaningEn: string;
  actionBn: string;
}

export const CYCLONE_SIGNALS: CycloneSignalGuide[] = [
  {
    signalNo: 1,
    levelBn: 'দূরবর্তী সতর্ক সংকেত',
    levelEn: 'Distant Cautionary Signal No. 1',
    meaningBn: 'জাহাজ ছেড়ে যাওয়া সমুদ্র এলাকায় একটি ঝড় সৃষ্টি হয়েছে, তবে উপকূল এখনও সরাসরি ঝুঁকিমুক্ত।',
    meaningEn: 'A storm has formed in distant sea; port not immediately threatened.',
    actionBn: 'নিয়মিত রেডিও ও আবহাওয়ার বুলেটিন অনুসরণ করুন।',
  },
  {
    signalNo: 4,
    levelBn: 'স্থানীয় হুঁশিয়ারি সংকেত',
    levelEn: 'Local Warning Signal No. 4',
    meaningBn: 'বন্দর ঘূর্ণিঝড় কবলিত। বাতাসের গতিবেগ ঘণ্টায় ৫১-৬১ কিমি। অবিলম্বে নিরাপদ স্থানে যান।',
    meaningEn: 'Port threatened by cyclonic wind speeds of 51-61 km/h.',
    actionBn: 'নৌযান তীরে বেঁধে রাখুন এবং আশ্রয়কেন্দ্রের অবস্থান জেনে রাখুন।',
  },
  {
    signalNo: 8,
    levelBn: 'মহাবিপদ সংকেত (৮ নম্বর)',
    levelEn: 'Great Danger Signal No. 8',
    meaningBn: 'বন্দর মারাত্মক তীব্র ঘূর্ণিঝড়ের কবলে পড়বে। বাতাসের গতিবেগ ৮৯ কিমি বা তদূর্ধ্ব হতে পারে এবং তীব্র জলোচ্ছ্বাসের আশঙ্কা রয়েছে। (বন্দরটি ঝড়ের বাম দিকে পড়বে)।',
    meaningEn: 'Severe cyclone will cross port (port to the left of the storm track).',
    actionBn: 'অবিলম্বে নারী, শিশু ও গৃহপালিত পশুসহ পাকা সাইক্লোন শেল্টারে আশ্রয় নিন।',
  },
  {
    signalNo: 10,
    levelBn: 'সর্বোচ্চ মহাবিপদ সংকেত (১০ নম্বর)',
    levelEn: 'Apex Great Danger Signal No. 10',
    meaningBn: 'বন্দর মারাত্মক তীব্র ঘূর্ণিঝড়ের সরাসরি কেন্দ্রস্থলে পড়বে। ব্যাপক প্রাণহানি ও ক্ষয়ক্ষতির আশঙ্কা।',
    meaningEn: 'Port will experience severe cyclone crossing directly overhead or nearby.',
    actionBn: 'দেরি না করে দ্রুত নিকটস্থ পাকা আশ্রয়কেন্দ্রে সম্পূর্ণ প্রস্তুত হয়ে অবস্থান করুন।',
  },
];

export interface RiverWaterLevel {
  riverBn: string;
  stationBn: string;
  dangerLevelMeters: number;
  currentLevelMeters: number;
  status: 'below_danger' | 'warning' | 'above_danger';
  trend: 'rising' | 'falling' | 'steady';
}

export const RIVER_WATER_LEVELS: RiverWaterLevel[] = [
  {
    riverBn: 'যমুনা নদী',
    stationBn: 'বাহাদুরাবাদ ঘাট (জামালপুর)',
    dangerLevelMeters: 19.5,
    currentLevelMeters: 18.2,
    status: 'below_danger',
    trend: 'steady',
  },
  {
    riverBn: 'পদ্মা নদী',
    stationBn: 'গোয়ালন্দ ঘাট (রাজবাড়ী)',
    dangerLevelMeters: 8.65,
    currentLevelMeters: 7.9,
    status: 'below_danger',
    trend: 'falling',
  },
  {
    riverBn: 'সুরমা নদী',
    stationBn: 'কানাইঘাট (সিলেট)',
    dangerLevelMeters: 12.75,
    currentLevelMeters: 12.1,
    status: 'below_danger',
    trend: 'rising',
  },
  {
    riverBn: 'ব্রহ্মপুত্র নদ',
    stationBn: 'নুনখাওয়া (কুড়িগ্রাম)',
    dangerLevelMeters: 26.5,
    currentLevelMeters: 24.8,
    status: 'below_danger',
    trend: 'steady',
  },
  {
    riverBn: 'তিস্তা নদী',
    stationBn: 'ডালিয়া ব্যারেজ (নীলফামারী)',
    dangerLevelMeters: 52.4,
    currentLevelMeters: 51.9,
    status: 'warning',
    trend: 'rising',
  },
];

export interface PostalCodeItem {
  districtBn: string;
  thanaBn: string;
  postOfficeBn: string;
  postCode: string;
}

export const POSTAL_CODES_SAMPLE: PostalCodeItem[] = [
  { districtBn: 'ঢাকা', thanaBn: 'রমনা', postOfficeBn: 'ঢাকা জিপিও', postCode: '১০০০' },
  { districtBn: 'ঢাকা', thanaBn: 'ধানমন্ডি', postOfficeBn: 'ধানমন্ডি', postCode: '১২০৯' },
  { districtBn: 'ঢাকা', thanaBn: 'মিরপুর', postOfficeBn: 'মিরপুর', postCode: '১২১৬' },
  { districtBn: 'ঢাকা', thanaBn: 'গুলশান', postOfficeBn: 'গুলশান মডেল টাউন', postCode: '১২১২' },
  { districtBn: 'ঢাকা', thanaBn: 'উত্তরা', postOfficeBn: 'উত্তরা মডেল টাউন', postCode: '১২৩০' },
  { districtBn: 'চট্টগ্রাম', thanaBn: 'কোতোয়ালী', postOfficeBn: 'চট্টগ্রাম জিপিও', postCode: '৪০০০' },
  { districtBn: 'চট্টগ্রাম', thanaBn: 'পতেঙ্গা', postOfficeBn: 'পতেঙ্গা', postCode: '৪২০০' },
  { districtBn: 'রাজশাহী', thanaBn: 'বোয়ালিয়া', postOfficeBn: 'রাজশাহী জিপিও', postCode: '৬০০০' },
  { districtBn: 'খুলনা', thanaBn: 'খুলনা সদর', postOfficeBn: 'খুলনা জিপিও', postCode: '৯০০০' },
  { districtBn: 'সিলেট', thanaBn: 'সিলেট সদর', postOfficeBn: 'সিলেট প্রধান ডাকঘর', postCode: '৩১০০' },
  { districtBn: 'বরিশাল', thanaBn: 'কোতোয়ালী', postOfficeBn: 'বরিশাল জিপিও', postCode: '৮২০০' },
  { districtBn: 'রংপুর', thanaBn: 'কোতোয়ালী', postOfficeBn: 'রংপুর প্রধান ডাকঘর', postCode: '৫৪০০' },
  { districtBn: 'ময়মনসিংহ', thanaBn: 'ময়মনসিংহ সদর', postOfficeBn: 'ময়মনসিংহ প্রধান ডাকঘর', postCode: '২২০০' },
  { districtBn: 'গাইবান্ধা', thanaBn: 'গাইবান্ধা সদর', postOfficeBn: 'গাইবান্ধা প্রধান ডাকঘর', postCode: '৫৭০০' },
];

export interface BusRouteItem {
  id: string;
  routeCode: string;
  fromBn: string;
  toBn: string;
  stopsBn: string[];
  regularFare: number;
  studentFare: number;
  agencyBn: string;
}

export const BUS_ROUTES_DATA: BusRouteItem[] = [
  {
    id: 'metro_mrt6',
    routeCode: 'MRT-6',
    fromBn: 'উত্তরা উত্তর (দিয়াবাড়ী)',
    toBn: 'মতিঝিল',
    stopsBn: ['উত্তরা উত্তর', 'উত্তরা সেন্টার', 'উত্তরা দক্ষিণ', 'পল্লবী', 'মিরপুর ১১', 'মিরপুর ১০', 'কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'বিজয় সরণি', 'ফার্মগেট', 'কারওয়ান বাজার', 'শাহবাগ', 'ঢাকা বিশ্ববিদ্যালয়', 'বাংলাদেশ সচিবালয়', 'মতিঝিল'],
    regularFare: 100,
    studentFare: 50,
    agencyBn: 'ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (DMTCL)',
  },
  {
    id: 'brtc_ac_airport',
    routeCode: 'BRTC-01',
    fromBn: 'হযরত শাহজালাল বিমানবন্দর',
    toBn: 'গুলিস্তান',
    stopsBn: ['বিমানবন্দর', 'খিলক্ষেত', 'কুড়িল', 'বনানী', 'মহাখালী', 'মগবাজার', 'কাকরাইল', 'গুলিস্তান'],
    regularFare: 60,
    studentFare: 30,
    agencyBn: 'বাংলাদেশ সড়ক পরিবহন কর্পোরেশন (BRTC)',
  },
  {
    id: 'bus_bikolpo',
    routeCode: 'বিকল্প অটো সার্ভিস',
    fromBn: 'মিরপুর ১২',
    toBn: 'মতিঝিল',
    stopsBn: ['মিরপুর ১২', 'মিরপুর ১০', 'কাজীপাড়া', 'ফার্মগেট', 'শাহবাগ', 'প্রেসক্লাব', 'মতিঝিল'],
    regularFare: 45,
    studentFare: 25,
    agencyBn: 'ঢাকা সড়ক পরিবহন সমিতি',
  },
];

export interface InnovativeFeatureCatalogItem {
  id: number;
  categoryBn: string;
  titleBn: string;
  useCaseBn: string;
  readiness: 'active_live' | 'integrated_tool' | 'blueprint';
  icon: string;
}

export const INNOVATIVE_100_FEATURES: InnovativeFeatureCatalogItem[] = [
  { id: 1, categoryBn: 'সরকারি ও প্রশাসনিক', titleBn: 'জনপ্রতিনিধি ডিরেক্টরি', useCaseBn: 'সংসদ সদস্য, মেয়র ও উপজেলা চেয়ারম্যানদের সরাসরি যোগাযোগের তথ্য', readiness: 'active_live', icon: 'Users' },
  { id: 2, categoryBn: 'সরকারি ও প্রশাসনিক', titleBn: 'গণশুনানি ক্যালেন্ডার', useCaseBn: 'জেলা প্রশাসক ও সরকারি অফিসের গণশুনানির সময়সূচি', readiness: 'integrated_tool', icon: 'Calendar' },
  { id: 3, categoryBn: 'সরকারি ও প্রশাসনিক', titleBn: 'সরকারি নীতিমালা তুলনাকারী', useCaseBn: 'বিভিন্ন গেজেট ও নীতিমালার পরিবর্তন পর্যালোচনা', readiness: 'blueprint', icon: 'FileText' },
  { id: 4, categoryBn: 'সরকারি ও প্রশাসনিক', titleBn: 'সিটিজেন চার্টার সেবা প্রতিশ্রুতি', useCaseBn: 'কোন সেবা পেতে কত দিন লাগবে এবং ব্যত্যয়ে করণীয়', readiness: 'active_live', icon: 'ShieldCheck' },
  { id: 5, categoryBn: 'সরকারি ও প্রশাসনিক', titleBn: 'স্থানীয় সরকার বাজেট এক্সপ্লোরার', useCaseBn: 'ইউনিয়ন ও পৌরসভার বার্ষিক বরাদ্দ ও উন্নয়ন প্রকল্পের উপাত্ত', readiness: 'integrated_tool', icon: 'TrendingUp' },
  { id: 6, categoryBn: 'অর্থনীতি ও ব্যাংকিং', titleBn: 'মুদ্রা বিনিময় তথ্য ও লাইভ রেট', useCaseBn: 'বাংলাদেশ ব্যাংকের অনুমোদিত রিয়াল, দিনার ও ডলার বিনিময় হার', readiness: 'active_live', icon: 'CreditCard' },
  { id: 7, categoryBn: 'অর্থনীতি ও ব্যাংকিং', titleBn: 'রেমিট্যান্স প্রণোদনা ও রূপান্তরক', useCaseBn: '২.৫% সরকারি প্রণোদনাসহ দেশে টাকা পাঠানোর আনুমানিক হিসাব', readiness: 'active_live', icon: 'Coins' },
  { id: 8, categoryBn: 'অর্থনীতি ও ব্যাংকিং', titleBn: 'ঋণ কিস্তি (EMI) ক্যালকুলেটর', useCaseBn: 'গৃহঋণ, কৃষিঋণ ও পার্সোনাল লোনের মাসিক কিস্তির নিখুঁত হিসাব', readiness: 'integrated_tool', icon: 'Calculator' },
  { id: 9, categoryBn: 'অর্থনীতি ও ব্যাংকিং', titleBn: 'পারিবারিক সঞ্চয় ও বাজেট পরিকল্পক', useCaseBn: 'মাসিক আয়-ব্যয়ের হিসাব ও আপৎকালীন তহবিল পরিকল্পনা', readiness: 'active_live', icon: 'Compass' },
  { id: 10, categoryBn: 'অর্থনীতি ও ব্যাংকিং', titleBn: 'আর্থিক জালিয়াতি ও প্রতারণা সতর্কতা', useCaseBn: 'ভুয়া এমএলএম, অ্যাপ লোন ও প্রতারণামূলক স্কিম শনাক্তকরণ গাইড', readiness: 'active_live', icon: 'AlertTriangle' },
  { id: 11, categoryBn: 'কৃষি ও খাদ্য', titleBn: 'মাটির স্বাস্থ্য ও সার সুপারিশ', useCaseBn: 'ইউরিয়া, টিএসপি, ডিএপি ও পটাশ সারের বিঘাপ্রতি পরিমাপ নির্দেশিকা', readiness: 'active_live', icon: 'Sprout' },
  { id: 12, categoryBn: 'কৃষি ও খাদ্য', titleBn: 'ফসলের রোগবালাই ও কীটনাশক সমাধান', useCaseBn: 'ধানের ব্লাস্ট, আলুর মড়ক ও ফসলের পোকা দমনে অনুমোদিত কীটনাশক', readiness: 'integrated_tool', icon: 'Activity' },
  { id: 13, categoryBn: 'কৃষি ও খাদ্য', titleBn: 'গবাদিপশু ও হাঁস-মুরগির টিকা ক্যালেন্ডার', useCaseBn: 'গরুর ক্ষুরারোগ ও পোল্ট্রির রানীক্ষেত টিকার সময়সূচি', readiness: 'active_live', icon: 'HeartPulse' },
  { id: 14, categoryBn: 'কৃষি ও খাদ্য', titleBn: 'কৃষিযন্ত্র ভাড়া নেটওয়ার্ক', useCaseBn: 'পাওয়ার টিলার, হারভেস্টার ও সেচ পাম্পের স্থানীয় সেবাদাতা', readiness: 'blueprint', icon: 'Wrench' },
  { id: 15, categoryBn: 'কৃষি ও খাদ্য', titleBn: 'কোল্ড স্টোরেজ ও গুদাম ডিরেক্টরি', useCaseBn: 'জেলা ও উপজেলাভিত্তিক আলু ও খাদ্যশস্যের হিমাগারের তালিকা', readiness: 'integrated_tool', icon: 'Building' },
  { id: 16, categoryBn: 'পরিবেশ ও জলবায়ু', titleBn: 'নদীভাঙন ও ঝুঁকিপূর্ণ বাঁধরক্ষা ট্র্যাকার', useCaseBn: 'যমুনা, পদ্মা ও মেঘনা অববাহিকার ঝুঁকিপূর্ণ এলাকা মনিটরিং', readiness: 'active_live', icon: 'Waves' },
  { id: 17, categoryBn: 'পরিবেশ ও জলবায়ু', titleBn: 'বায়ুদূষণ সূচক (AQI) ও স্বাস্থ্য পরামর্শ', useCaseBn: 'এয়ার কোয়ালিটি ইনডেক্স এবং মাস্ক ও সতর্কতা গাইড', readiness: 'active_live', icon: 'Wind' },
  { id: 18, categoryBn: 'পরিবেশ ও জলবায়ু', titleBn: 'ই-বর্জ্য ও রিসাইক্লিং কেন্দ্র', useCaseBn: 'পুরাতন মোবাইল, ব্যাটারি ও ইলেকট্রনিক্স নিরাপদ ফেলার স্থান', readiness: 'integrated_tool', icon: 'Trash2' },
  { id: 19, categoryBn: 'শিল্প ও শ্রম', titleBn: 'শ্রমিক অধিকার ও আইনি অভিযোগ সিস্টেম', useCaseBn: '১৬১৯৯ নম্বরে কল ও কলকারখানা পরিদর্শন অধিদপ্তরে প্রতিকার', readiness: 'active_live', icon: 'Briefcase' },
  { id: 20, categoryBn: 'শিল্প ও শ্রম', titleBn: 'কারখানার নিরাপত্তা অডিট চেকলিস্ট', useCaseBn: 'অগ্নিনির্বাপক যন্ত্রের মেয়াদ, বহির্গমন পথ ও বিদ্যুতের সুরক্ষা', readiness: 'active_live', icon: 'ShieldAlert' },
  { id: 21, categoryBn: 'পরিবার ও সমাজ', titleBn: 'প্রবীণ নাগরিক ও বয়স্ক ভাতা ডেস্ক', useCaseBn: 'বয়স্ক ভাতা, বিধবা ভাতা ও প্রতিবন্ধী সুরক্ষার আবেদন গাইড', readiness: 'active_live', icon: 'Heart' },
  { id: 22, categoryBn: 'পরিবার ও সমাজ', titleBn: 'প্রতিবন্ধী সহায়ক ও সুবর্ণ নাগরিক কার্ড', useCaseBn: 'ডিজিটাল প্রতিবন্ধী পরিচয়পত্র ও হুইলচেয়ার সহায়তা কেন্দ্র', readiness: 'active_live', icon: 'Award' },
  { id: 23, categoryBn: 'সংস্কৃতি ও ইতিহাস', titleBn: 'প্রত্নতাত্ত্বিক স্থান ও জাদুঘর গাইড', useCaseBn: 'পাহাড়পুর বৌদ্ধ বিহার, লালবাগ কেল্লা ও জাতীয় জাদুঘরের প্রবেশ ফি', readiness: 'active_live', icon: 'BookOpen' },
  { id: 24, categoryBn: 'সংস্কৃতি ও ইতিহাস', titleBn: 'মুক্তিযুদ্ধের স্মৃতিস্তম্ভ ও বধ্যভূমি মানচিত্র', useCaseBn: '৬৪ জেলার মুক্তিযুদ্ধের ঐতিহাসিক রণক্ষেত্র ও স্মৃতিসৌধের তথ্য', readiness: 'active_live', icon: 'MapPin' },
  { id: 25, categoryBn: 'ব্যবসা ও উদ্যোক্তা', titleBn: 'ক্ষুদ্র ব্যবসার দৈনিক ক্যাশ খাতা ও হিসাব', useCaseBn: 'দৈনিক বিক্রি, খরচ ও বাকি আদায়ের সহজ ডিজিটাল ট্র্যাকার', readiness: 'active_live', icon: 'FileText' },
  { id: 26, categoryBn: 'ব্যবসা ও উদ্যোক্তা', titleBn: 'বাণিজ্যিক কোটেশন ও ইনভয়েস জেনারেটর', useCaseBn: 'গ্রাহকদের জন্য প্রিন্টযোগ্য প্রাতিষ্ঠানিক বিল প্রস্তুতকারক', readiness: 'active_live', icon: 'Printer' },
  { id: 27, categoryBn: 'আইন ও বিচার', titleBn: 'সরকারি লিগ্যাল এইড হটলাইন (১৬৪৩০ ও ১৬৬৯৯)', useCaseBn: 'বিনামূল্যে সরকারি খরচে আইনজীবী নিয়োগ ও সালিশ নিষ্পত্তি', readiness: 'active_live', icon: 'ShieldCheck' },
  { id: 28, categoryBn: 'আইন ও বিচার', titleBn: 'গ্রাম আদালত ও স্থানীয় বিরোধ নিষ্পত্তি গাইড', useCaseBn: 'ইউপি গ্রাম আদালতের বিচারিক এখতিয়ার ও ৭৫,০০০ টাকার বিরোধ নিষ্পত্তি', readiness: 'active_live', icon: 'Scale' },
  { id: 29, categoryBn: 'জননিরাপত্তা ও চলাচল', titleBn: 'সাইক্লোন ও বন্যা আশ্রয়কেন্দ্র ডিরেক্টরি', useCaseBn: 'উপকূলীয় বেড়িবাঁধের কাছাকাছি বহুমুখী নিরাপদ আশ্রয়কেন্দ্র', readiness: 'active_live', icon: 'Home' },
  { id: 30, categoryBn: 'জননিরাপত্তা ও চলাচল', titleBn: 'মেট্রোরেল ও সরকারি বাস রুট ও ভাড়া চার্ট', useCaseBn: 'এমআরটি লাইন-৬ স্টেশন, সময়সূচি ও হাফ পাসের নীতিমালা', readiness: 'active_live', icon: 'Navigation' },
];
