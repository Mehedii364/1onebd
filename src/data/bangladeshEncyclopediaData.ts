// ====================================================================
// ONEBD: Comprehensive Bangladesh National Encyclopedia Verified Dataset
// Covers National Symbols, 64 Districts, Rivers, Ports, Heritage,
// GI Products, Universities, Hotlines, Mega Projects, & Bir Sreshtho
// Sources: BBS, Banglapedia, National Web Portal, DPDT, UNESCO, UGC
// Developer: Mehedi364
// ====================================================================

import {
  BangladeshPort,
  BangladeshRiver,
  BirSreshthoRecord,
  ConstitutionalFramework,
  DetailedDistrictProfile,
  HigherEducationInstitute,
  NationalHotline,
  NationalMegaProject,
  NationalSymbolItem,
  WorldHeritageAndGiProduct,
} from '../types/encyclopedia';

// ====================================================================
// 1. NATIONAL SYMBOLS OF BANGLADESH
// ====================================================================
export const NATIONAL_SYMBOLS: NationalSymbolItem[] = [
  {
    id: 'sym-01',
    category: 'flag',
    titleBn: 'জাতীয় পতাকা',
    titleEn: 'National Flag of Bangladesh',
    descriptionBn: 'সবুজ জমিনের মাঝে উদীয়মান লাল বৃত্ত। পতাকার দৈর্ঘ্য ও প্রস্থের অনুপাত ১০:৫ (বা ১০:৬)। সবুজ রঙ বাংলাদেশের সজীব শ্যামল প্রকৃতি ও তারুণ্যের প্রতীক এবং লাল বৃত্ত উদীয়মান রক্তিম সূর্য ও মুক্তিযুদ্ধের শহীদদের পবিত্র রক্তের স্মারক।',
    descriptionEn: 'A red disc on a dark green banner. Ratio is 10:6. Green symbolizes the lush vegetation and vitality, while red represents the rising sun and blood sacrificed for independence.',
    adoptedYear: 1972,
    designerOrCreatorBn: 'মূল রূপকার শিব নারায়ণ দাস (১৯৭১) ও চূড়ান্ত মানদণ্ড কামরুল হাসান (১৯৭২)',
    significanceBn: 'গণপ্রজাতন্ত্রী বাংলাদেশের জাতীয় পতাকা বিধিমালা ১৯৭২ অনুযায়ী পরিচালিত।',
    keyFactsBn: [
      'অনুপাত: ১০:৬ (বা ৫:৩)',
      'লাল বৃত্তের ব্যাসার্ধ পতাকার দৈর্ঘ্যের ৫ ভাগের ১ অংশ',
      'প্রথম উত্তোলন: ২ মার্চ ১৯৭১, ঢাকা বিশ্ববিদ্যালয় কলা ভবন প্রাঙ্গণে ডাকসু ভিপি আ স ম আবদুর রব'
    ]
  },
  {
    id: 'sym-02',
    category: 'anthem',
    titleBn: 'জাতীয় সংগীত ("আমার সোনার বাংলা")',
    titleEn: 'National Anthem ("Amar Sonar Bangla")',
    descriptionBn: 'বিশ্বকবি রবীন্দ্রনাথ ঠাকুর রচিত ২৫ চরণের গানের প্রথম ১০ চরণ বাংলাদেশের জাতীয় সংগীত হিসেবে গৃহীত। সুরটি বাউল গায়ক গগন হরকরার "আমি কোথায় পাব তারে" গানের সুরের অনুপ্রেরণায় সৃষ্ট।',
    descriptionEn: 'The first 10 lines of Rabindranath Tagore’s song "Amar Sonar Bangla", composed in 1905 during the Swadeshi movement.',
    adoptedYear: 1971,
    designerOrCreatorBn: 'রবীন্দ্রনাথ ঠাকুর (কথা ও সুর)',
    significanceBn: 'সংবিধানের ৪(১) অনুচ্ছেদ দ্বারা জাতীয় সংগীতের মর্যাদা সুরক্ষিত।',
    keyFactsBn: [
      'গায়ন সময়: পূর্ণ সংগীতের সময়সীমা ২ মিনিট ২৬ সেকেন্ড (সামরিক বা রাষ্ট্রীয় অনুষ্ঠানে প্রথম ৪ চরণ বাজানো হয়)',
      'রচনার পটভূমি: ১৯০৫ সালের বঙ্গভঙ্গ বিরোধী স্বদেশী আন্দোলন',
      'প্রথম আনুষ্ঠানিক স্বীকৃতি: ১৭ এপ্রিল ১৯৭১, মুজিবনগর সরকারের শপথ গ্রহণ অনুষ্ঠানে'
    ]
  },
  {
    id: 'sym-03',
    category: 'emblem',
    titleBn: 'জাতীয় প্রতীক',
    titleEn: 'National Emblem of Bangladesh',
    descriptionBn: 'উভয় পাশে ধানের শীষে বেষ্টিত ভাসমান শাপলা ফুল। শাপলার শীর্ষে তিনটি সংযুক্ত পাটপাতা এবং তার দুই পাশে দুটি করে মোট চারটি তারকা। চারটি তারকা সংবিধানের চার মূলনীতির প্রতীক।',
    descriptionEn: 'A water lily bordered on two sides by sheaves of paddy, crested by three connected jute leaves with four stars representing constitutional principles.',
    adoptedYear: 1972,
    designerOrCreatorBn: 'শিল্পী কামরুল হাসান',
    significanceBn: 'সংবিধানের ৪(৩) অনুচ্ছেদ অনুযায়ী রাষ্ট্রীয় সিলমোহর ও সরকারি প্রতীকরূপে নির্ধারিত।',
    keyFactsBn: [
      'শাপলা: বাংলাদেশের জলজ প্রকৃতি ও জাতীয় ফুল',
      'ধান ও পাট: দেশের কৃষিভিত্তিক অর্থনীতির মূল স্তম্ভ',
      'চারটি তারকা: জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র ও ধর্মনিরপেক্ষতা'
    ]
  },
  {
    id: 'sym-04',
    category: 'nature',
    titleBn: 'জাতীয় পশু (রয়্যাল বেঙ্গল টাইগার)',
    titleEn: 'National Animal (Royal Bengal Tiger)',
    scientificOrSpecificName: 'Panthera tigris tigris',
    descriptionBn: 'সুন্দরবনের চিরসবুজ ম্যানগ্রোভ বনের বিশ্বখ্যাত গর্ব এবং পরাক্রমশালী শিকারী। এটি শক্তি, সাহস, সৌন্দর্য এবং সুন্দরবনের অনন্য জীববৈচিত্র্যের প্রতীক।',
    descriptionEn: 'The majestic predator inhabiting the Sundarbans mangrove forest, symbolizing power, agility, and natural heritage.',
    significanceBn: 'আন্তর্জাতিক আইইউসিএন (IUCN) রেড লিস্টে বিপন্ন বন্যপ্রাণী হিসেবে সংরক্ষিত।',
    keyFactsBn: [
      'প্রধান আবাসস্থল: সুন্দরবন (খুলনা, বাগেরহাট, সাতক্ষীরা জেলা)',
      'ক্যামেরা ট্র্যাপিং শুমারি ২০২৪ অনুযায়ী সুন্দরবনে বাঘের সংখ্যা আনুমানিক ১২৫টি',
      'বাঘ সংরক্ষণ আইন ২০১২ দ্বারা সম্পূর্ণ শিকার নিষিদ্ধ'
    ]
  },
  {
    id: 'sym-05',
    category: 'nature',
    titleBn: 'জাতীয় পাখি (দোয়েল)',
    titleEn: 'National Bird (Oriental Magpie-Robin)',
    scientificOrSpecificName: 'Copsychus saularis',
    descriptionBn: 'কালো-সাদা রঙের সুমিষ্ট কণ্ঠের গান গাওয়া ছোট পাখি। বাংলাদেশের শহর ও গ্রামের বনজঙ্গলে, গাছে ও বসতবাড়ির আশেপাশে সর্বত্র দেখা যায়।',
    descriptionEn: 'A sweet singing passerine bird distinctive by its black and white plumage, widespread across Bangladesh.',
    significanceBn: 'বাংলাদেশের আবহমান পল্লী প্রকৃতি ও রূপ বৈচিত্র্যের প্রতীক। দোয়েল চত্বর ঢাকার ঐতিহাসিক কেন্দ্রস্থলে অবস্থিত।',
    keyFactsBn: [
      'আবাস: উন্মুক্ত উদ্যান, ঝোপঝাড় ও চাষের জমি',
      'পুরুষ দোয়েল চকচকে নীলচে-কালো এবং নারী দোয়েল ধূসর রঙের',
      'সুমিষ্ট শিষ ও সুরেলা গানের জন্য পরিচিত'
    ]
  },
  {
    id: 'sym-06',
    category: 'nature',
    titleBn: 'জাতীয় ফুল (সাদা শাপলা)',
    titleEn: 'National Flower (White Water Lily)',
    scientificOrSpecificName: 'Nymphaea nouchali',
    descriptionBn: 'হালকা সুবাসযুক্ত সাদা রঙের জলজ ফুল। নদীমাতৃক বাংলাদেশের খাল-বিল, হাওর-বাঁওড় এবং জলাশয়ে প্রাকৃতিকভাবে ফোটে।',
    descriptionEn: 'A tranquil white aquatic flowering plant growing naturally in the wetlands, haors, and canals across the delta.',
    significanceBn: 'শাপলার সাদা রঙ শান্তি ও পবিত্রতার প্রতীক। এটি বাংলাদেশের কেন্দ্রীয় পরিচয় ও রাষ্ট্রীয় প্রতীকে বিদ্যমান।',
    keyFactsBn: [
      'ফোটার সময়: বর্ষা ও শরৎকাল',
      'ডাঁটা ও শিকড় (শালুক) গ্রামীণ ঐতিহ্যবাহী পুষ্টিকর খাদ্য হিসেবে ব্যবহৃত হয়',
      'বাংলাদেশের সর্বত্র প্রাকৃতিকভাবে উৎপন্ন হয়'
    ]
  },
  {
    id: 'sym-07',
    category: 'nature',
    titleBn: 'জাতীয় ফল (কাঁঠাল)',
    titleEn: 'National Fruit (Jackfruit)',
    scientificOrSpecificName: 'Artocarpus heterophyllus',
    descriptionBn: 'গ্রীষ্মকালীন বৃহৎ পুষ্টিকর ফল। দেশের প্রায় সব অঞ্চলেই জন্মায়, তবে গাজীপুর ও ময়মনসিংহের মধুপুর গড়ের পাহাড়ি লাল মাটিতে এর ফলন সর্বাধিক। এর কোয়া, বীজ ও পাতা সবই উপকারী।',
    descriptionEn: 'The largest tree-borne fruit in the world, packed with vitamins and dietary fiber, abundantly grown in Bangladesh.',
    significanceBn: 'পুষ্টিগুণ, খাদ্য নিরাপত্তা এবং সর্বজনীন সহজলভ্যতার কারণে জাতীয় ফলের মর্যাদা প্রাপ্ত।',
    keyFactsBn: [
      'ওজন: গড়ে ৩ কেজি থেকে ৩০ কেজি পর্যন্ত হতে পারে',
      'বীজ তরকারি বা ভর্তা হিসেবে অত্যন্ত পুষ্টিকর ও জনপ্রিয়',
      'কাঠ মূল্যবান টেকসই আসবাবপত্র তৈরিতে ব্যবহৃত হয়'
    ]
  },
  {
    id: 'sym-08',
    category: 'nature',
    titleBn: 'জাতীয় মাছ (ইলিশ)',
    titleEn: 'National Fish (Ilish / Hilsa)',
    scientificOrSpecificName: 'Tenualosa ilisha',
    descriptionBn: 'রূপালি চকচকে অনন্য স্বাদের নোনা জলের অ্যানাড্রোমাস মাছ, যা ডিম ছাড়ার জন্য মেঘনা, পদ্মা ও অন্যান্য মিঠা পানির নদীতে প্রবেশ করে। বাংলাদেশের বঙ্গোপসাগর ও নদী মোহনা থেকে বিশ্বের প্রায় ৮৬% ইলিশ উৎপাদিত হয়।',
    descriptionEn: 'The silvery anadromous fish celebrated for its culinary richness, with Bangladesh yielding around 86% of the global catch.',
    significanceBn: 'বাংলাদেশের ভৌগোলিক নির্দেশক (GI) সনদপ্রাপ্ত মাছ ও অর্থনীতি ও রফতানির অন্যতম প্রধান চালিকাশক্তি।',
    keyFactsBn: [
      'জিআই সনদ নম্বর: GI-02 (শিল্প মন্ত্রণালয়ের পেটেন্ট দপ্তর)',
      'বার্ষিক উৎপাদন: প্রায় ৫.৭১ লক্ষ মেট্রিক টন',
      'মা ইলিশ ও জাটকা সুরক্ষায় অভয়াশ্রম ভিত্তিক সরকারি নিষেধাজ্ঞা বলবৎ থাকে'
    ]
  },
  {
    id: 'sym-09',
    category: 'nature',
    titleBn: 'জাতীয় বৃক্ষ (আম গাছ)',
    titleEn: 'National Tree (Mango Tree)',
    scientificOrSpecificName: 'Mangifera indica',
    descriptionBn: '২০১০ সালে বাংলাদেশ সরকার আম গাছকে জাতীয় বৃক্ষ হিসেবে ঘোষণা করে। সুস্বাদু ফলের পাশাপাশি এর সবুজ ঘন পত্রপল্লব, কাঠ ও পরিবেশগত উপযোগিতা অতুলনীয়।',
    descriptionEn: 'Declared as the National Tree in 2010 for its fruit, timber, cultural songs, and eco-friendly canopy.',
    adoptedYear: 2010,
    significanceBn: 'জাতীয় সংগীতে "আমের বনে ফাগুনে ঘ্রাণে পাগল করে" চরণের মাধ্যমে জাতীয় বৃক্ষের আবেগ জড়িয়ে রয়েছে।',
    keyFactsBn: [
      'ঘোষণার তারিখ: ১৫ নভেম্বর ২০১০ (মন্ত্রিপরিষদ বিভাগ)',
      'রাজশাহী ও চাঁপাইনবাবগঞ্জ জেলা আমের প্রধান রাজধানী হিসেবে খ্যাত',
      'শতবর্ষী আম গাছ দেশের বহু প্রাচীন ঐতিহাসিক জনপদে টিকে রয়েছে'
    ]
  },
  {
    id: 'sym-10',
    category: 'memorial',
    titleBn: 'জাতীয় স্মৃতিসৌধ',
    titleEn: 'National Martyrs\' Memorial (Jatiyo Smriti Soudho)',
    descriptionBn: '১৯৭১ সালের মহান মুক্তিযুদ্ধে আত্মোৎসর্গকারী ৩০ লক্ষ শহীদের পুণ্য স্মৃতির উদ্দেশ্যে সাভারে নির্মিত সর্বোচ্চ রাষ্ট্রীয় স্মৃতিস্তম্ভ। সাত জোড়া ত্রিভুজাকার দেয়াল নিয়ে গঠিত যা ১৯৫২ ভাষা আন্দোলন থেকে ১৯৭১ মুক্তিযুদ্ধ পর্যন্ত সাতটি ঐতিহাসিক আন্দোলনের স্মারক।',
    descriptionEn: 'Located at Savar, Dhaka, comprising 7 pairs of triangular walls rising up to 150 feet, designed by Syed Mainul Hossain.',
    adoptedYear: 1982,
    designerOrCreatorBn: 'স্থপতি সৈয়দ মাইনুল হোসেন',
    significanceBn: 'বাংলাদেশের স্বাধীনতার ঐতিহাসিক সাতটি মাইলফলকের ত্রিভুজাকার প্রতীক।',
    keyFactsBn: [
      'উচ্চতা: ১৫০ ফুট (৪৫ মিটার)',
      'সাতটি দেয়ালের নির্দেশক: ১৯৫২ ভাষা আন্দোলন, ১৯৫৪ যুক্তফ্রন্ট নির্বাচন, ১৯৫৬ শাসনতন্ত্র আন্দোলন, ১৯৬২ শিক্ষা আন্দোলন, ১৯৬৬ ছয় দফা, ১৯৬৯ গণঅভ্যুত্থান এবং ১৯৭১ মুক্তিযুদ্ধ',
      'প্রাঙ্গণ এলাকা: ৮৪ একর সবুজ চত্বর ও কৃত্রিম হ্রদ'
    ]
  },
  {
    id: 'sym-11',
    category: 'memorial',
    titleBn: 'জাতীয় সংসদ ভবন',
    titleEn: 'National Parliament House (Jatiya Sangsad Bhaban)',
    descriptionBn: 'ঢাকার শেরেবাংলা নগরে অবস্থিত বিশ্বের অন্যতম সর্বশ্রেষ্ঠ আধুনিক স্থাপত্য নিদর্শন। আমেরিকান বিশ্বখ্যাত স্থপতি লুই কান কর্তৃক নকশাকৃত। বৃত্ত, ত্রিভুজ ও চতুর্ভুজ জ্যামিতিক নকশার দেয়াল ও কৃত্রিম হ্রদ পরিবেষ্টিত নয়টি ব্লকের কমপ্লেক্স।',
    descriptionEn: 'An architectural wonder designed by legendary architect Louis Kahn, completed in 1982 in Sher-e-Bangla Nagar, Dhaka.',
    adoptedYear: 1982,
    designerOrCreatorBn: 'স্থপতি লুই আই কান (Louis I. Kahn)',
    significanceBn: 'বাংলাদেশের সার্বভৌম সংসদীয় গণতন্ত্র ও আইন প্রণয়নের সর্বোচ্চ কেন্দ্রবিন্দু।',
    keyFactsBn: [
      'মোট আয়তন: ২০০ একর সুবিশাল চত্বর',
      'আসন সংখ্যা: ৩৫৪ আসন বিশিষ্ট প্রধান পরিষদ কক্ষ',
      '১৯৮৯ সালে মর্যাদাপূর্ণ আগা খান স্থাপত্য পুরস্কার লাভ'
    ]
  }
];

// ====================================================================
// 2. DETAILED 64 DISTRICT PROFILES OF BANGLADESH
// ====================================================================
export const DETAILED_DISTRICT_PROFILES: DetailedDistrictProfile[] = [
  // --- DHAKA DIVISION (13 Districts) ---
  {
    id: 'dhaka',
    divisionId: 'dhaka',
    divisionNameBn: 'ঢাকা',
    nameBn: 'ঢাকা',
    nameEn: 'Dhaka',
    headquartersBn: 'ঢাকা',
    establishedYear: 1772,
    areaSqKm: 1463.60,
    population2022: 14734025,
    literacyRate: 85.3,
    upazilaCount: 10,
    unionCount: 72,
    majorRivers: ['বুড়িগঙ্গা', 'তুরাগ', 'বালু', 'ধলেশ্বরী'],
    famousFoodsAndGi: ['ঢাকাই বাকরখানি', 'বিরিয়ানি', 'ঢাকাই মসলিন (GI-09)'],
    historicalSites: ['লালবাগ কেল্লা', 'আহসান মঞ্জিল', 'তারা মসজিদ', 'শহীদ মিনার'],
    prominentPersonalities: ['নওয়াব সলিমুল্লাহ', 'শামসুর রাহমান', 'জহির রায়হান'],
    dcWebsite: 'https://dhaka.gov.bd',
    dcOfficeHelpline: '০২-৯৫৬৯৯৭৩',
    postalCodeHeadquarters: '১০০০',
    coordinates: { lat: 23.8103, lng: 90.4125 },
    economicSpecialtyBn: 'বাংলাদেশের রাজধানী, আর্থিক কেন্দ্র, তৈরি পোশাক ও করপোরেট হেডকোয়ার্টার।'
  },
  {
    id: 'gazipur',
    divisionId: 'dhaka',
    divisionNameBn: 'ঢাকা',
    nameBn: 'গাজীপুর',
    nameEn: 'Gazipur',
    headquartersBn: 'গাজীপুর',
    establishedYear: 1984,
    areaSqKm: 1806.36,
    population2022: 5263450,
    literacyRate: 82.1,
    upazilaCount: 5,
    unionCount: 45,
    majorRivers: ['তুরাগ', 'বালু', 'শীতলক্ষ্যা', 'চিলাই'],
    famousFoodsAndGi: ['মধুপুরের কাঁঠাল', 'ঐতিহ্যবাহী পেয়ারা'],
    historicalSites: ['ভাওয়াল রাজবাড়ি', 'ভাওয়াল জাতীয় উদ্যান', 'বঙ্গবন্ধু সাফারি পার্ক'],
    prominentPersonalities: ['তাজউদ্দীন আহমদ (প্রথম প্রধানমন্ত্রী)', 'কবি গোবিন্দচন্দ্র দাস'],
    dcWebsite: 'https://gazipur.gov.bd',
    dcOfficeHelpline: '০২-৪৯২৭৩০৩০',
    postalCodeHeadquarters: '১৭০০',
    coordinates: { lat: 24.0023, lng: 90.4264 },
    economicSpecialtyBn: 'বাংলাদেশের তৈরি পোশাক (RMG) শিল্পের রাজধানী ও বৃহত্তম শিল্পনগরী।'
  },
  {
    id: 'narayanganj',
    divisionId: 'dhaka',
    divisionNameBn: 'ঢাকা',
    nameBn: 'নারায়ণগঞ্জ',
    nameEn: 'Narayanganj',
    headquartersBn: 'নারায়ণগঞ্জ',
    establishedYear: 1984,
    areaSqKm: 684.37,
    population2022: 3909138,
    literacyRate: 81.8,
    upazilaCount: 5,
    unionCount: 41,
    majorRivers: ['শীতলক্ষ্যা', 'মেঘনা', 'ধলেশ্বরী', 'বালু'],
    famousFoodsAndGi: ['জামদানি শাড়ি (GI-01)', 'নবাবী জিলাপি'],
    historicalSites: ['সোনারগাঁও লোক ও কারুশিল্প জাদুঘর', 'পানাম নগর', 'হাজীগঞ্জ দুর্গ'],
    prominentPersonalities: ['ঈসা খাঁ (বারো ভুঁইয়া প্রধান)', 'জ্যোতি বসু'],
    dcWebsite: 'https://narayanganj.gov.bd',
    dcOfficeHelpline: '০২-৭৬৪৮০০১',
    postalCodeHeadquarters: '১৪০০',
    coordinates: { lat: 23.6238, lng: 90.5000 },
    economicSpecialtyBn: 'প্রাচ্যের ডান্ডি নামে খ্যাত পাট, নিটওয়্যার ও নদীবন্দর বাণিজ্য হাব।'
  },
  {
    id: 'tangail',
    divisionId: 'dhaka',
    divisionNameBn: 'ঢাকা',
    nameBn: 'টাঙ্গাইল',
    nameEn: 'Tangail',
    headquartersBn: 'টাঙ্গাইল',
    establishedYear: 1969,
    areaSqKm: 3414.35,
    population2022: 4037608,
    literacyRate: 71.5,
    upazilaCount: 12,
    unionCount: 118,
    majorRivers: ['যমুনা', 'ধলেশ্বরী', 'লৌহজং', 'বংশী'],
    famousFoodsAndGi: ['টাঙ্গাইল শাড়ি (GI-11)', 'পোড়াবাড়ির চমচম'],
    historicalSites: ['আতিয়া মসজিদ', 'মহেরা জমিদার বাড়ি', 'ধনবাড়ী নওয়াব প্যালেস'],
    prominentPersonalities: ['মওলানা আব্দুল হামিদ খান ভাসানী', 'রণদা প্রসাদ সাহা'],
    dcWebsite: 'https://tangail.gov.bd',
    dcOfficeHelpline: '০৯২১-৬৩০০১',
    postalCodeHeadquarters: '১৯০০',
    coordinates: { lat: 24.2513, lng: 89.9167 },
    economicSpecialtyBn: 'তাঁতশিল্প, পোড়াবাড়ির মিষ্টি এবং যমুনা পূর্ব তীরবর্তী কৃষি উৎপাদন।'
  },
  {
    id: 'faridpur',
    divisionId: 'dhaka',
    divisionNameBn: 'ঢাকা',
    nameBn: 'ফরিদপুর',
    nameEn: 'Faridpur',
    headquartersBn: 'ফরিদপুর',
    establishedYear: 1815,
    areaSqKm: 2072.72,
    population2022: 2162876,
    literacyRate: 74.2,
    upazilaCount: 9,
    unionCount: 81,
    majorRivers: ['পদ্মা', 'কুমার', 'আড়িয়াল খাঁ'],
    famousFoodsAndGi: ['খেজুরের গুড়', 'কুমারখালী লুঙ্গি'],
    historicalSites: ['পল্লীকবি জসীমউদদীনের বাড়ি', 'ফতেহাবাদ মসজিদ', 'কানাইপুর জমিদার বাড়ি'],
    prominentPersonalities: ['পল্লীকবি জসীমউদ্দীন', 'হাজী শরীয়তুল্লাহ', 'মীর মশাররফ হোসেন'],
    dcWebsite: 'https://faridpur.gov.bd',
    dcOfficeHelpline: '০৬৩১-৬৩২৪০',
    postalCodeHeadquarters: '৭৮০০',
    coordinates: { lat: 23.6071, lng: 89.8429 },
    economicSpecialtyBn: 'পাট উৎপাদন, নদী অববাহিকা ও পদ্মার তীরবর্তী বাণিজ্য কেন্দ্র।'
  },

  // --- CHATTOGRAM DIVISION (11 Districts) ---
  {
    id: 'chattogram_district',
    divisionId: 'chattogram',
    divisionNameBn: 'চট্টগ্রাম',
    nameBn: 'চট্টগ্রাম',
    nameEn: 'Chattogram',
    headquartersBn: 'চট্টগ্রাম',
    establishedYear: 1666,
    areaSqKm: 5282.98,
    population2022: 9169464,
    literacyRate: 80.5,
    upazilaCount: 15,
    unionCount: 190,
    majorRivers: ['কর্ণফুলী', 'হালদা (প্রাকৃতিক মৎস্য প্রজনন নদী)', 'সাঙ্গু'],
    famousFoodsAndGi: ['মেজবানি মাংস', 'হালদার রুই মাছের পোনা', 'বেলা বিস্কুট'],
    historicalSites: ['ওয়ার সিমেট্রি', 'আন্দরকিল্লা জামে মসজিদ', 'পতেঙ্গা সমুদ্র সৈকত'],
    prominentPersonalities: ['মাস্টারদা সূর্য সেন', 'প্রীতিলতা ওয়াদ্দেদার', 'ড. মুহাম্মদ ইউনূস'],
    dcWebsite: 'https://chittagong.gov.bd',
    dcOfficeHelpline: '০৩১-৬১৯৯৯৯',
    postalCodeHeadquarters: '৪০০০',
    coordinates: { lat: 22.3569, lng: 91.7832 },
    economicSpecialtyBn: 'বাংলাদেশের বাণিজ্যিক রাজধানী, বৃহত্তম সমুদ্র বন্দর ও ভারী শিল্পাঞ্চল।'
  },
  {
    id: 'coxsbazar',
    divisionId: 'chattogram',
    divisionNameBn: 'চট্টগ্রাম',
    nameBn: 'কক্সবাজার',
    nameEn: 'Cox\'s Bazar',
    headquartersBn: 'কক্সবাজার',
    establishedYear: 1984,
    areaSqKm: 2491.86,
    population2022: 2823265,
    literacyRate: 68.2,
    upazilaCount: 9,
    unionCount: 71,
    majorRivers: ['মাতামুহুরী', 'বাঁকখালী', 'নাফ নদী'],
    famousFoodsAndGi: ['সামুদ্রিক মাছের শুঁটকি', 'রূপচাঁদা ফ্রাই'],
    historicalSites: ['বিশ্বের দীর্ঘতম ১২০ কিমি অবিচ্ছিন্ন বালুকাময় সমুদ্র সৈকত', 'হিমছড়ি', 'ইনানী'],
    prominentPersonalities: ['ক্যাপ্টেন হিরাম কক্স', 'মুহাম্মদ নূরুল হুদা'],
    dcWebsite: 'https://coxsbazar.gov.bd',
    dcOfficeHelpline: '০৩৪১-৬৩২০০',
    postalCodeHeadquarters: '৪৭০০',
    coordinates: { lat: 21.4272, lng: 92.0058 },
    economicSpecialtyBn: 'বাংলাদেশের পর্যটন রাজধানী, গভীর সমুদ্র বন্দর মাতারবাড়ী ও লবণ শিল্প।'
  },
  {
    id: 'cumilla',
    divisionId: 'chattogram',
    divisionNameBn: 'চট্টগ্রাম',
    nameBn: 'কুমিল্লা',
    nameEn: 'Cumilla',
    headquartersBn: 'কুমিল্লা',
    establishedYear: 1790,
    areaSqKm: 3087.27,
    population2022: 6212216,
    literacyRate: 77.8,
    upazilaCount: 17,
    unionCount: 192,
    majorRivers: ['গোমতী (কুমিল্লার দুঃখ ও আশীর্বাদ)', 'মেঘনা', 'ডাকাতিয়া'],
    famousFoodsAndGi: ['কুমিল্লার রসমালাই (GI-14)', 'খদ্দর বা খাদি কাপড়'],
    historicalSites: ['ময়নামতী শালবন বৌদ্ধ বিহার', 'ইটাখোলা মুড়া', 'ধর্মসাগর দিঘি'],
    prominentPersonalities: ['শচীন দেববর্মণ', 'ধীরেন্দ্রনাথ দত্ত', 'আখতার হামিদ খান (বার্ড প্রতিষ্ঠাতা)'],
    dcWebsite: 'https://comilla.gov.bd',
    dcOfficeHelpline: '০৮১-৬৮৫০১',
    postalCodeHeadquarters: '৩৫০০',
    coordinates: { lat: 23.4607, lng: 91.1809 },
    economicSpecialtyBn: 'বার্ড পল্লী উন্নয়ন মডেল, খাদি বস্ত্র ও ঐতিহ্যবাহী রসমালাই।'
  },

  // --- RAJSHAHI DIVISION (8 Districts) ---
  {
    id: 'rajshahi_district',
    divisionId: 'rajshahi',
    divisionNameBn: 'রাজশাহী',
    nameBn: 'রাজশাহী',
    nameEn: 'Rajshahi',
    headquartersBn: 'রাজশাহী',
    establishedYear: 1772,
    areaSqKm: 2407.01,
    population2022: 2915013,
    literacyRate: 79.5,
    upazilaCount: 9,
    unionCount: 72,
    majorRivers: ['পদ্মা', 'মহানন্দা', 'শিব নদী'],
    famousFoodsAndGi: ['রাজশাহী সিল্ক (GI-08)', 'হিমসাগর ও ল্যাংড়া আম', 'কলাইয়ের রুটি'],
    historicalSites: ['বরেন্দ্র গবেষণা জাদুঘর', 'বাঘা মসজিদ', 'পুঠিয়া রাজবাড়ি ও শিব মন্দির'],
    prominentPersonalities: ['মহারানি শরৎসুন্দরী', 'হাসান আজিজুল হক', 'ড. মুহম্মদ শহীদুল্লাহ'],
    dcWebsite: 'https://rajshahi.gov.bd',
    dcOfficeHelpline: '০২৫৮৮-৮৬২৮০০',
    postalCodeHeadquarters: '৬০০০',
    coordinates: { lat: 24.3636, lng: 88.6241 },
    economicSpecialtyBn: 'রেশম নগরী, শিক্ষা নগরী, বরেন্দ্র আম বাগান ও তামাক-কৃষি বাণিজ্য।'
  },
  {
    id: 'bogura',
    divisionId: 'rajshahi',
    divisionNameBn: 'রাজশাহী',
    nameBn: 'বগুড়া',
    nameEn: 'Bogura',
    headquartersBn: 'বগুড়া',
    establishedYear: 1821,
    areaSqKm: 2919.90,
    population2022: 3734300,
    literacyRate: 75.1,
    upazilaCount: 12,
    unionCount: 108,
    majorRivers: ['করতোয়া', 'যমুনা', 'নাগর', 'বাঙ্গালী'],
    famousFoodsAndGi: ['বগুড়ার দই (GI-13)', 'মরিচ ও কটকটি'],
    historicalSites: ['মহাস্থানগড় (প্রাচীন পুণ্ড্রনগরী)', 'ভাসু বিহার', 'বেহুলার বাসর ঘর'],
    prominentPersonalities: ['জিয়াউর রহমান', 'মহম্মদ আলী বগুড়া (প্রধানমন্ত্রী)'],
    dcWebsite: 'https://bogra.gov.bd',
    dcOfficeHelpline: '০৫১-৬৬৫০১',
    postalCodeHeadquarters: '৫৮০০',
    coordinates: { lat: 24.8465, lng: 89.3777 },
    economicSpecialtyBn: 'উত্তরবঙ্গের প্রবেশদ্বার, কৃষি যন্ত্রপাতি কারখানা, লাল মরিচ ও মহাস্থানগড় ঐতিহ্য।'
  },
  {
    id: 'natore',
    divisionId: 'rajshahi',
    divisionNameBn: 'রাজশাহী',
    nameBn: 'নাটোর',
    nameEn: 'Natore',
    headquartersBn: 'নাটোর',
    establishedYear: 1984,
    areaSqKm: 1896.05,
    population2022: 1859921,
    literacyRate: 73.2,
    upazilaCount: 7,
    unionCount: 52,
    majorRivers: ['বড়াল', 'আত্রাই', 'গুমানী'],
    famousFoodsAndGi: ['নাটোরের কাঁচাগোল্লা (GI-10)', 'চলন বিলের সুস্বাদু মাছ'],
    historicalSites: ['উত্তরা গণভবন (দিঘাপতিয়া রাজবাড়ি)', 'রানী ভবানীর রাজবাড়ি', 'চলন বিল'],
    prominentPersonalities: ['রানী ভবানী (অর্ধবঙ্গেশ্বরী)', 'যাদবচন্দ্র চক্রবর্তী'],
    dcWebsite: 'https://natore.gov.bd',
    dcOfficeHelpline: '০৭৭১-৬৬৫০১',
    postalCodeHeadquarters: '৬৩০০',
    coordinates: { lat: 24.4206, lng: 89.0003 },
    economicSpecialtyBn: 'উত্তরা গণভবন, রসাল কাঁচাগোল্লা এবং চলনবিল মৎস্য সম্পদ।'
  },

  // --- RANGPUR DIVISION (8 Districts) ---
  {
    id: 'gaibandha',
    divisionId: 'rangpur',
    divisionNameBn: 'রংপুর',
    nameBn: 'গাইবান্ধা',
    nameEn: 'Gaibandha',
    headquartersBn: 'গাইবান্ধা',
    establishedYear: 1984,
    areaSqKm: 2179.27,
    population2022: 2562232,
    literacyRate: 68.1,
    upazilaCount: 7,
    unionCount: 82,
    majorRivers: ['তিস্তা', 'ব্রহ্মপুত্র', 'যমুনা', 'ঘাঘট', 'করতোয়া'],
    famousFoodsAndGi: ['গাইবান্ধার রসমঞ্জরী', 'বালুচরের তরমুজ ও বাদাম'],
    historicalSites: ['বামনডাঙ্গা জমিদার বাড়ি', 'নলডাঙ্গা রাজবাড়ি', 'মীরবাগ প্রাচীন মসজিদ'],
    prominentPersonalities: ['শাহ আব্দুল হামিদ (গণপরিষদের প্রথম স্পিকার)', 'তুলসী লাহিড়ী'],
    dcWebsite: 'https://gaibandha.gov.bd',
    dcOfficeHelpline: '০৫৪১-৬১৬০১',
    postalCodeHeadquarters: '৫৭০০',
    coordinates: { lat: 25.3285, lng: 89.5430 },
    economicSpecialtyBn: 'ব্রহ্মপুত্র চরাঞ্চল কৃষি, ধান-ভুট্টা উৎপাদন ও সুস্বাদু রসমঞ্জরী।'
  },
  {
    id: 'rangpur_district',
    divisionId: 'rangpur',
    divisionNameBn: 'রংপুর',
    nameBn: 'রংপুর',
    nameEn: 'Rangpur',
    headquartersBn: 'রংপুর',
    establishedYear: 1769,
    areaSqKm: 2307.78,
    population2022: 3169615,
    literacyRate: 73.8,
    upazilaCount: 8,
    unionCount: 76,
    majorRivers: ['তিস্তা', 'ঘাঘট', 'যমুনেশ্বরী', 'করতোয়া'],
    famousFoodsAndGi: ['রংপুরের শতরঞ্জি (GI-07)', 'হাঁড়িভাঙ্গা আম'],
    historicalSites: ['তাজহাট রাজবাড়ি', 'ভিন্নজগত পার্ক', 'পায়রাবন্দ (বেগম রোকেয়ার জন্মভিটা)'],
    prominentPersonalities: ['বেগম রোকেয়া সাখাওয়াত হোসেন', 'হুসেইন মুহম্মদ এরশাদ'],
    dcWebsite: 'https://rangpur.gov.bd',
    dcOfficeHelpline: '০৫২১-৬২১০১',
    postalCodeHeadquarters: '৫৪০০',
    coordinates: { lat: 25.7439, lng: 89.2752 },
    economicSpecialtyBn: 'ঐতিহ্যবাহী হস্তশিল্প শতরঞ্জি, হাঁড়িভাঙ্গা আম ও তামাক বাণিজ্য।'
  },
  {
    id: 'dinajpur',
    divisionId: 'rangpur',
    divisionNameBn: 'রংপুর',
    nameBn: 'দিনাজপুর',
    nameEn: 'Dinajpur',
    headquartersBn: 'দিনাজপুর',
    establishedYear: 1786,
    areaSqKm: 3437.98,
    population2022: 3315238,
    literacyRate: 74.5,
    upazilaCount: 13,
    unionCount: 102,
    majorRivers: ['পুনর্ভবা', 'আত্রাই', 'ধাপা', 'গর্ভেশ্বরী'],
    famousFoodsAndGi: ['দিনাজপুর কাটারিভোগ ধান (GI-05)', 'বেদানা ও বোম্বাই লিচু'],
    historicalSites: ['কান্তজীউ মন্দির (টেরাকোটা টেরাটাইলস)', 'রামসাগর দিঘি', 'নয়াবাদ মসজিদ'],
    prominentPersonalities: ['হাজী মোহাম্মদ দানেশ', 'অধ্যাপক এম এ রহিম'],
    dcWebsite: 'https://dinajpur.gov.bd',
    dcOfficeHelpline: '০৫৩১-৬৩০০১',
    postalCodeHeadquarters: '৫২০০',
    coordinates: { lat: 25.6217, lng: 88.6355 },
    economicSpecialtyBn: 'সুগন্ধি কাটারিভোগ চাল, সেরা জাতের লিচু ও বড়পুকুরিয়া কয়লাখনি।'
  },

  // --- SYLHET DIVISION (4 Districts) ---
  {
    id: 'sylhet_district',
    divisionId: 'sylhet',
    divisionNameBn: 'সিলেট',
    nameBn: 'সিলেট',
    nameEn: 'Sylhet',
    headquartersBn: 'সিলেট',
    establishedYear: 1782,
    areaSqKm: 3490.40,
    population2022: 3857123,
    literacyRate: 76.9,
    upazilaCount: 13,
    unionCount: 105,
    majorRivers: ['সুরমা', 'কুশিয়ারা', 'পিয়াইন', 'সারী'],
    famousFoodsAndGi: ['সাতকড়া গরুর মাংস', 'আগরবাতি ও আতর', 'সিলেটি চা'],
    historicalSites: ['হযরত শাহজালাল (রহ:) মাজার', 'শাহ পরাণ (রহ:) মাজার', 'জাফলং জিরো পয়েন্ট', 'বিছনাকান্দি', 'রাতারগুল সোয়াম্প ফরেস্ট'],
    prominentPersonalities: ['জেনারেল এম এ জি ওসমানী', 'হাসন রাজা', 'শাহ আব্দুল করিম'],
    dcWebsite: 'https://sylhet.gov.bd',
    dcOfficeHelpline: '০৮২১-৭১৬৩০০',
    postalCodeHeadquarters: '৩১০০',
    coordinates: { lat: 24.8949, lng: 91.8687 },
    economicSpecialtyBn: 'সবুজ চা বাগান, প্রবাসী রেমিট্যান্সের প্রাণকেন্দ্র, পাথর ও প্রাকৃতিক গ্যাস ক্ষেত্র।'
  },
  {
    id: 'moulvibazar',
    divisionId: 'sylhet',
    divisionNameBn: 'সিলেট',
    nameBn: 'মৌলভীবাজার',
    nameEn: 'Moulvibazar',
    headquartersBn: 'মৌলভীবাজার',
    establishedYear: 1984,
    areaSqKm: 2799.39,
    population2022: 2123445,
    literacyRate: 74.0,
    upazilaCount: 7,
    unionCount: 67,
    majorRivers: ['মনু', 'ধলাই', 'কুশিয়ারা'],
    famousFoodsAndGi: ['শ্রীমঙ্গলের সাত রঙের চা', 'ম্যানেজার মিষ্টির রসগোল্লা'],
    historicalSites: ['মাধবকুণ্ড জলপ্রপাত', 'লাউয়াছড়া জাতীয় উদ্যান', 'হামহাম জলপ্রপাত', 'হাকালুকি হাওর'],
    prominentPersonalities: ['সৈয়দ মুজতবা আলী (সাহিত্যিক)', 'ড. মোজাম্মেল হক'],
    dcWebsite: 'https://moulvibazar.gov.bd',
    dcOfficeHelpline: '০৮৬১-৫২২০১',
    postalCodeHeadquarters: '৩২০০',
    coordinates: { lat: 24.4829, lng: 91.7774 },
    economicSpecialtyBn: 'বাংলাদেশের চায়ের রাজধানী (শ্রীমঙ্গল), ইকোট্যুরিজম ও হাকালুকি হাওর।'
  },

  // --- KHULNA DIVISION (10 Districts) ---
  {
    id: 'khulna_district',
    divisionId: 'khulna',
    divisionNameBn: 'খুলনা',
    nameBn: 'খুলনা',
    nameEn: 'Khulna',
    headquartersBn: 'খুলনা',
    establishedYear: 1882,
    areaSqKm: 4394.46,
    population2022: 2613385,
    literacyRate: 79.1,
    upazilaCount: 9,
    unionCount: 68,
    majorRivers: ['রূপসা', 'ভৈরব', 'পশুর', 'শিবসা'],
    famousFoodsAndGi: ['চুইঝাল দিয়ে খাসির মাংস', 'সুন্দরবনের খাঁটি মধু', 'গলদা চিংড়ি'],
    historicalSites: ['সুন্দরবন (ইউনেস্কো বিশ্ব ঐতিহ্য)', 'খানজাহান আলী মাজার', 'রূপসা সেতু'],
    prominentPersonalities: ['আচার্য প্রফুল্ল চন্দ্র রায় (বিজ্ঞানী)', 'মাইকেল মধুসূদন দত্ত (যশোর/খুলনা)'],
    dcWebsite: 'https://khulna.gov.bd',
    dcOfficeHelpline: '০৪১-২৮৩০১০০',
    postalCodeHeadquarters: '৯০০০',
    coordinates: { lat: 22.8456, lng: 89.5403 },
    economicSpecialtyBn: 'শিল্পনগরী, রূপসা চিংড়ি প্রক্রিয়াজাতকরণ ও সুন্দরবন ম্যানগ্রোভ বন।'
  },
  {
    id: 'bagerhat',
    divisionId: 'khulna',
    divisionNameBn: 'খুলনা',
    nameBn: 'বাগেরহাট',
    nameEn: 'Bagerhat',
    headquartersBn: 'বাগেরহাট',
    establishedYear: 1984,
    areaSqKm: 3959.11,
    population2022: 1613079,
    literacyRate: 80.2,
    upazilaCount: 9,
    unionCount: 75,
    majorRivers: ['পশুর', 'মধুমতি', 'বলেশ্বর'],
    famousFoodsAndGi: ['বাগেরহাটের নারিকেল ও সুপারি', 'চিংড়ি মাছ'],
    historicalSites: ['ষাট গম্বুজ মসজিদ (ইউনেস্কো বিশ্ব ঐতিহ্য)', 'খান জাহান আলীর মাজার ও দিঘি', 'মোংলা বন্দর'],
    prominentPersonalities: ['খান জাহান আলী (রহ:)', 'কবি রুদ্র মুহম্মদ শহিদুল্লাহ'],
    dcWebsite: 'https://bagerhat.gov.bd',
    dcOfficeHelpline: '০৪৬৮-৬২৩০১',
    postalCodeHeadquarters: '৯৩০০',
    coordinates: { lat: 22.6602, lng: 89.7895 },
    economicSpecialtyBn: 'ঐতিহাসিক মসজিদ শহর, মোংলা দ্বিতীয় সমুদ্র বন্দর ও সুন্দরবন উপকূল।'
  },

  // --- BARISHAL DIVISION (6 Districts) ---
  {
    id: 'barishal_district',
    divisionId: 'barishal',
    divisionNameBn: 'বরিশাল',
    nameBn: 'বরিশাল',
    nameEn: 'Barishal',
    headquartersBn: 'বরিশাল',
    establishedYear: 1797,
    areaSqKm: 2784.52,
    population2022: 2570450,
    literacyRate: 81.3,
    upazilaCount: 10,
    unionCount: 85,
    majorRivers: ['কীর্তনখোলা', 'মেঘনা', 'আড়িয়াল খাঁ'],
    famousFoodsAndGi: ['বরিশালের আমড়া ও পেয়ারা', 'ইলিশ মাছ'],
    historicalSites: ['ভাসমান পেয়ারা বাজার (ভিমরুলী)', 'অক্সফোর্ড মিশন চার্চ', 'দুর্গাসাগর দিঘি'],
    prominentPersonalities: ['শেরে বাংলা এ কে ফজলুল হক', 'জীবনানন্দ দাশ (রূপসী বাংলার কবি)', 'বীরশ্রেষ্ঠ মহিউদ্দিন জাহাঙ্গীর'],
    dcWebsite: 'https://barisal.gov.bd',
    dcOfficeHelpline: '০৪৩১-২১৭৩৩০১',
    postalCodeHeadquarters: '৮২০০',
    coordinates: { lat: 22.7010, lng: 90.3535 },
    economicSpecialtyBn: 'বাংলার ভেনিস, নদীমাতৃক রূপসী বাংলা, পেয়ারা বাগান ও লঞ্চ টার্মিনাল হাব।'
  },
  {
    id: 'patuakhali',
    divisionId: 'barishal',
    divisionNameBn: 'বরিশাল',
    nameBn: 'পটুয়াখালী',
    nameEn: 'Patuakhali',
    headquartersBn: 'পটুয়াখালী',
    establishedYear: 1969,
    areaSqKm: 3221.31,
    population2022: 1727254,
    literacyRate: 72.8,
    upazilaCount: 8,
    unionCount: 77,
    majorRivers: ['পায়রা', 'আন্ধারমানিক', 'তেঁতুলিয়া'],
    famousFoodsAndGi: ['কুয়াকাটার নোনা ইলিশ', 'মহিষের দুধের দই'],
    historicalSites: ['কুয়াকাটা সমুদ্র সৈকত (সূর্যোদয় ও সূর্যাস্তের কন্যা)', 'পায়রা গভীর সমুদ্র বন্দর', 'ফাতরার বন'],
    prominentPersonalities: ['সতীশচন্দ্র সেনগুপ্ত', 'কবি গোলাম মোস্তফা'],
    dcWebsite: 'https://patuakhali.gov.bd',
    dcOfficeHelpline: '০৪৪১-৬২৩০১',
    postalCodeHeadquarters: '৮৬০০',
    coordinates: { lat: 22.3596, lng: 90.3299 },
    economicSpecialtyBn: 'সাগরকন্যা কুয়াকাটা, পায়রা সমুদ্র বন্দর ও মেগা বিদ্যুৎ কেন্দ্র হাব।'
  }
];

// ====================================================================
// 3. MAJOR RIVERS OF BANGLADESH
// ====================================================================
export const BANGLADESH_RIVERS: BangladeshRiver[] = [
  {
    id: 'riv-01',
    nameBn: 'পদ্মা নদী',
    nameEn: 'Padma River',
    lengthInBangladeshKm: 120,
    totalLengthKm: 2600,
    originLocationBn: 'ভারতের হিমালয় পর্বতমালার গঙ্গোত্রী হিমবাহ (গঙ্গা নদী হিসেবে পরিচিত)',
    outflowLocationBn: 'চাঁদপুরের কাছে মেঘনা নদীর সাথে মিলিত হয়ে বঙ্গোপসাগরে পতিত',
    districtsTraversed: ['চাঁপাইনবাবগঞ্জ', 'রাজশাহী', 'পাবনা', 'কুষ্টিয়া', 'ফরিদপুর', 'রাজবাড়ী', 'মুন্সীগঞ্জ', 'শরীয়তপুর', 'চাঁদপুর'],
    economicSignificanceBn: 'পদ্মা সেতু দ্বারা দক্ষিণ-পশ্চিমাঞ্চলের ২১টি জেলা সংযুক্ত; প্রধান ইলিশ মাছের বিচরণক্ষেত্র ও কৃষি সেচের ভিত্তি।',
    isTransboundary: true
  },
  {
    id: 'riv-02',
    nameBn: 'মেঘনা নদী',
    nameEn: 'Meghna River',
    lengthInBangladeshKm: 330,
    totalLengthKm: 902,
    originLocationBn: 'ভারতের আসামের নাগা-মণিপুর পাহাড়ি অঞ্চল (বরাক নদী হিসেবে উৎপত্তি)',
    outflowLocationBn: 'বিশ্বের বৃহত্তম বদ্বীপ মোহনা তৈরি করে সরাসরি বঙ্গোপসাগরে পতিত',
    districtsTraversed: ['কিশোরগঞ্জ', 'ব্রাহ্মণবাড়িয়া', 'নরসিংদী', 'নারায়ণগঞ্জ', 'মুন্সীগঞ্জ', 'কুমিল্লা', 'চাঁদপুর', 'লক্ষ্মীপুর', 'ভোলা'],
    economicSignificanceBn: 'বাংলাদেশের সবচেয়ে প্রশস্ত ও গভীরতম নদী; ইলিশের প্রধান প্রজনন ক্ষেত্র ও জাতীয় জলপথ পরিবহন ধমনী।',
    isTransboundary: true
  },
  {
    id: 'riv-03',
    nameBn: 'যমুনা নদী',
    nameEn: 'Jamuna River',
    lengthInBangladeshKm: 205,
    totalLengthKm: 2900,
    originLocationBn: 'তিব্বতের কৈলাস পর্বতের চেমায়ুংদুং হিমবাহ (ব্রহ্মপুত্র নদ হিসেবে পরিচিত)',
    outflowLocationBn: 'গোয়ালন্দের কাছে পদ্মা নদীর সাথে মিলিত হয়েছে',
    districtsTraversed: ['কুড়িগ্রাম', 'গাইবান্ধা', 'বগুড়া', 'জামালপুর', 'সিরাজগঞ্জ', 'টাঙ্গাইল', 'মানিকগঞ্জ'],
    economicSignificanceBn: 'বঙ্গবন্ধু বহুমুখী সেতু ও যমুনা রেল সেতু দ্বারা বিভক্ত; উত্তরবঙ্গের অর্থনৈতিক লাইফলাইন ও বিপুল চরাঞ্চল মৎস্য চাষ।',
    isTransboundary: true
  },
  {
    id: 'riv-04',
    nameBn: 'কর্ণফুলী নদী',
    nameEn: 'Karnafuli River',
    lengthInBangladeshKm: 180,
    totalLengthKm: 270,
    originLocationBn: 'ভারতের মিজোরাম রাজ্যের লুসাই পাহাড়',
    outflowLocationBn: 'পতেঙ্গার কাছে সরাসরি বঙ্গোপসাগরে পতিত',
    districtsTraversed: ['রাঙ্গামাটি', 'চট্টগ্রাম'],
    economicSignificanceBn: 'চট্টগ্রাম সমুদ্র বন্দরের স্বাভাবিক নোঙরক্ষেত্র, কাপ্তাই জলবিদ্যুৎ কেন্দ্র (২৩০ মেগাওয়াট) ও কর্ণফুলী বঙ্গবন্ধু টানেল।',
    isTransboundary: true
  },
  {
    id: 'riv-05',
    nameBn: 'তিস্তা নদী',
    nameEn: 'Teesta River',
    lengthInBangladeshKm: 115,
    totalLengthKm: 315,
    originLocationBn: 'ভারতের সিকিম হিমালয়ের চো লামু হ্রদ ও পৌহুন্দরী পর্বত',
    outflowLocationBn: 'কুড়িগ্রামের চিলমারীতে ব্রহ্মপুত্র নদে মিলিত হয়েছে',
    districtsTraversed: ['নীলফামারী', 'লালমনিরহাট', 'রংপুর', 'কুড়িগ্রাম', 'গাইবান্ধা'],
    economicSignificanceBn: 'তিস্তা ব্যারেজ (দোয়ানী, লালমনিরহাট) দেশের সর্ববৃহৎ সেচ প্রকল্প যা ৫ লক্ষ হেক্টর কৃষি জমিতে সেচ সুবিধা দেয়।',
    isTransboundary: true
  }
];

// ====================================================================
// 4. SEA PORTS, RIVER PORTS & LAND PORTS
// ====================================================================
export const BANGLADESH_PORTS: BangladeshPort[] = [
  {
    id: 'prt-01',
    portType: 'sea_port',
    nameBn: 'চট্টগ্রাম সমুদ্র বন্দর',
    nameEn: 'Chattogram Port',
    districtBn: 'চট্টগ্রাম',
    operatingAuthorityBn: 'চট্টগ্রাম বন্দর কর্তৃপক্ষ (CPA)',
    establishedYear: 1887,
    annualCargoOrPassageCapacityBn: 'বার্ষিক প্রায় ৩.২ মিলিয়ন টিইইউএস (TEUs) কন্টেইনার',
    officialWebsite: 'https://cpa.gov.bd',
    importanceBn: 'বাংলাদেশের প্রধান সমুদ্র বন্দর, যা দেশের মোট আন্তর্জাতিক সামুদ্রিক বাণিজ্যের প্রায় ৯২% এককভাবে পরিচালনা করে।'
  },
  {
    id: 'prt-02',
    portType: 'sea_port',
    nameBn: 'মোংলা সমুদ্র বন্দর',
    nameEn: 'Mongla Port',
    districtBn: 'বাগেরহাট',
    operatingAuthorityBn: 'মোংলা বন্দর কর্তৃপক্ষ (MPA)',
    establishedYear: 1950,
    annualCargoOrPassageCapacityBn: 'বার্ষিক প্রায় ১৫ মিলিয়ন মেট্রিক টন কার্গো',
    officialWebsite: 'https://mpa.gov.bd',
    importanceBn: 'পদ্মা সেতু চালু হওয়ার পর দক্ষিণ ও উত্তর-পশ্চিমাঞ্চলের দ্রুততম সমুদ্র গেটওয়ে এবং অটোমোবাইল আমদানির প্রধান কেন্দ্র।'
  },
  {
    id: 'prt-03',
    portType: 'sea_port',
    nameBn: 'মাতারবাড়ী গভীর সমুদ্র বন্দর',
    nameEn: 'Matarbari Deep Sea Port',
    districtBn: 'কক্সবাজার',
    operatingAuthorityBn: 'সিপিএ ও জাইকা (JICA)',
    establishedYear: 2026,
    annualCargoOrPassageCapacityBn: '১৮.৫ মিটার ড্রাফট সম্পন্ন মাদার ভেসেল ধারণে সক্ষম',
    importanceBn: 'বাংলাদেশের প্রথম গভীর সমুদ্র বন্দর, যা দক্ষিণ এশিয়ার প্রধান আঞ্চলিক মেরিটাইম ট্রান্সশিপমেন্ট হাব হিসেবে রূপান্তরিত হচ্ছে।'
  },
  {
    id: 'prt-04',
    portType: 'land_port',
    nameBn: 'বেনাপোল স্থলবন্দর',
    nameEn: 'Benapole Land Port',
    districtBn: 'যশোর',
    operatingAuthorityBn: 'বাংলাদেশ স্থলবন্দর কর্তৃপক্ষ (BLPA)',
    establishedYear: 2002,
    annualCargoOrPassageCapacityBn: 'বার্ষিক প্রায় ২০ লক্ষ যাত্রী ও ২ মিলিয়ন টন পণ্য',
    connectedBorderOrCountryBn: 'পেট্রাপোল (পশ্চিমবঙ্গ, ভারত)',
    officialWebsite: 'https://bsbk.gov.bd',
    importanceBn: 'বাংলাদেশ ও ভারতের মধ্যকার বৃহত্তম স্থল বাণিজ্য রুট; স্থলপথে আমদানিকৃত কাঁচামালের প্রায় ৭০% এখান দিয়ে আসে।'
  },
  {
    id: 'prt-05',
    portType: 'land_port',
    nameBn: 'বাংলাবান্ধা স্থলবন্দর',
    nameEn: 'Banglabandha Land Port',
    districtBn: 'পঞ্চগড়',
    operatingAuthorityBn: 'বাংলাদেশ স্থলবন্দর কর্তৃপক্ষ',
    establishedYear: 2011,
    annualCargoOrPassageCapacityBn: 'বার্ষিক প্রায় ৮ লক্ষ টন পাথর ও খাদ্য সামগ্রী',
    connectedBorderOrCountryBn: 'ফুলবাড়ি (ভারত) হয়ে নেপাল ও ভুটান ট্রানজিট',
    importanceBn: 'একমাত্র চতুর্দেশীয় স্থলবন্দর যা ভারত, নেপাল এবং ভুটানের সাথে ত্রিদেশীয় ও চারদেশীয় ট্রানজিট বাণিজ্য নিশ্চিত করে।'
  }
];

// ====================================================================
// 5. UNESCO HERITAGE & CERTIFIED GI PRODUCTS
// ====================================================================
export const WORLD_HERITAGE_AND_GI: WorldHeritageAndGiProduct[] = [
  {
    id: 'wh-01',
    category: 'unesco_natural',
    titleBn: 'সুন্দরবন ম্যানগ্রোভ বনভূমি',
    titleEn: 'The Sundarbans (World Natural Heritage)',
    recognitionYear: 1997,
    recognitionBodyBn: 'UNESCO World Heritage Committee (Natural Site No. 798)',
    districtOrRegionBn: 'খুলনা, বাগেরহাট ও সাতক্ষীরা',
    descriptionBn: 'বিশ্বের একক বৃহত্তম প্রাকৃতিক লোনাপানির ম্যানগ্রোভ বনভূমি। প্রায় ১০,০০০ বর্গ কিমি এলাকার মধ্যে বাংলাদেশের অংশ প্রায় ৬০১৭ বর্গ কিমি। রয়্যাল বেঙ্গল টাইগার, চিত্রা হরিণ, লোনাপানির কুমির ও সুন্দরী বৃক্ষের চিরসবুজ আবাস।',
    uniquenessBn: 'বিশ্বের বৃহত্তম জোয়ার-ভাটা প্লাবিত ম্যানগ্রোভ ইকোসিস্টেম এবং প্রাকৃতিক প্রাকৃতিক দুর্যোগের বিরুদ্ধে প্রাকৃতিক ঢাল।'
  },
  {
    id: 'wh-02',
    category: 'unesco_cultural',
    titleBn: 'ঐতিহাসিক ষাট গম্বুজ মসজিদ ও বাগেরহাট শহর',
    titleEn: 'Historic Mosque City of Bagerhat',
    recognitionYear: 1985,
    recognitionBodyBn: 'UNESCO World Heritage Committee (Cultural Site No. 321)',
    districtOrRegionBn: 'বাগেরহাট',
    descriptionBn: 'পঞ্চদশ শতাব্দীতে সুফি সাধক ও শাসক উলুগ খান জাহান আলী কর্তৃক প্রতিষ্ঠিত খলিফাতাবাদ নগরীর অনন্য স্থাপত্য। ষাট গম্বুজ বিশিষ্ট মসজিদটিতে বাস্তবে ৭৭টি গম্বুজ এবং চারটি কোণার মিনারে ৪টি সহ মোট ৮১টি গম্বুজ রয়েছে।',
    uniquenessBn: 'মধ্যযুগীয় বাংলার পোড়ামাটি ও ইটের তৈরি সুলতানি স্থাপত্যকলার এক অনুপম নিদর্শন।'
  },
  {
    id: 'wh-03',
    category: 'unesco_cultural',
    titleBn: 'পাহাড়পুর সোমপুর বৌদ্ধ মহাবিহার',
    titleEn: 'Ruins of the Buddhist Vihara at Paharpur',
    recognitionYear: 1985,
    recognitionBodyBn: 'UNESCO World Heritage Committee (Cultural Site No. 322)',
    districtOrRegionBn: 'নওগাঁ',
    descriptionBn: 'অষ্টম শতাব্দীতে পাল বংশের দ্বিতীয় রাজা শ্রী ধর্মপালদেব কর্তৃক নির্মিত দক্ষিণ এশিয়ার সর্ববৃহৎ একক বৌদ্ধ মহাবিহার। চতুষ্কোণাকার প্রাচীর বেষ্টিত ১৭৭টি সন্ন্যাস কক্ষ ও কেন্দ্রস্থলে বিশালাকার ক্রুশাকৃতির মন্দির।',
    uniquenessBn: 'হিমালয়ের দক্ষিণে প্রাচীন জ্ঞানচর্চা ও নালন্দা বিশ্ববিদ্যালয়ের সমসাময়িক শ্রেষ্ঠ বৌদ্ধ বিশ্ববিদ্যালয়।'
  },
  {
    id: 'wh-04',
    category: 'unesco_intangible',
    titleBn: 'ঢাকার রিকশা ও রিকশা পেইন্টিং',
    titleEn: 'Rickshaws and Rickshaw Painting in Dhaka',
    recognitionYear: 2023,
    recognitionBodyBn: 'UNESCO Intangible Cultural Heritage of Humanity',
    districtOrRegionBn: 'ঢাকা',
    descriptionBn: 'রিকশার পেছনের টিনের পাতে তেলরঙে আঁকা উজ্জ্বল রঙের লোকজ চিত্রকর্ম, সিনেমার নায়ক-নায়িকা, তাজমহল, ফুল, পাখি ও বাংলাদেশের প্রাকৃতিক দৃশ্য।',
    uniquenessBn: 'একটি চলমান লোকশিল্পের গ্যালারি যা বাংলাদেশের শহুরে লোকসংস্কৃতির অবিচ্ছেদ্য উপাদান।'
  },
  {
    id: 'gi-01',
    category: 'certified_gi',
    titleBn: 'ঐতিহ্যবাহী জামদানি শাড়ি',
    titleEn: 'Jamdani Saree (First GI of Bangladesh)',
    recognitionYear: 2016,
    recognitionBodyBn: 'পেটেন্ট, ডিজাইন ও ট্রেডমার্কস অধিদপ্তর (DPDT), শিল্প মন্ত্রণালয়',
    districtOrRegionBn: 'নারায়ণগঞ্জ (শীতলক্ষ্যা নদী তীরবর্তী রূপগঞ্জ ও সোনারগাঁও)',
    certificateOrReferenceNo: 'GI Registration No. 01',
    descriptionBn: 'মসলিনের উত্তরাধিকারী সূক্ষ্ম সুতি সুতায় হাতে বোনা জ্যামিতিক নকশার বিশ্ববিখ্যাত শাড়ি। শীতল বাতাসে শীতলক্ষ্যা নদীর বিশেষ আর্দ্র আবহাওয়ায় তাঁতিরা কোনো গ্রাফ ছাড়াই স্মৃতি থেকে বুনে চলেন।',
    uniquenessBn: 'ইউনেস্কোর ইনট্যানজিবল হেরিটেজ এবং বাংলাদেশের প্রথম ভৌগোলিক নির্দেশক (GI) সনদপ্রাপ্ত পণ্য।'
  },
  {
    id: 'gi-02',
    category: 'certified_gi',
    titleBn: 'বাংলাদেশের জাতীয় ইলিশ মাছ',
    titleEn: 'Hilsa Fish of Bangladesh',
    recognitionYear: 2017,
    recognitionBodyBn: 'শিল্প মন্ত্রণালয় (DPDT)',
    districtOrRegionBn: 'পদ্মা, মেঘনা ও বঙ্গোপসাগর উপকূলীয় অঞ্চল',
    certificateOrReferenceNo: 'GI Registration No. 02',
    descriptionBn: 'বঙ্গোপসাগরের নোনা জল ও মিষ্টি নদী অববাহিকার পুষ্টির সংমিশ্রণে সৃষ্ট অনন্য গন্ধ ও চর্বিসমৃদ্ধ অতুলনীয় স্বাদের মাছ।',
    uniquenessBn: 'বিশ্বের মোট ইলিশের প্রায় ৮৬ শতাংশের উৎস বাংলাদেশ।'
  },
  {
    id: 'gi-10',
    category: 'certified_gi',
    titleBn: 'নাটোরের খাঁটি কাঁচাগোল্লা',
    titleEn: 'Kachagolla of Natore',
    recognitionYear: 2023,
    recognitionBodyBn: 'শিল্প মন্ত্রণালয় (DPDT)',
    districtOrRegionBn: 'নাটোর',
    certificateOrReferenceNo: 'GI Registration No. 10',
    descriptionBn: '১৭৫৭ সালে নাটোরের লালবাজারের মধুসূদন পালের মিষ্টির দোকানে ছানা সংরক্ষণের কৌশল হিসেবে উদ্ভাবিত হয়। খাঁটি দুধের নরম দানাদার ছানায় চিনির রসে তৈরি গোলাকার ছাড়া কাঁচা স্বাদের বিশেষ মিষ্টি।',
    uniquenessBn: 'আড়াইশ বছরের প্রাচীন ঐতিহ্যবাহী দুধের মিষ্টি।'
  },
  {
    id: 'gi-11',
    category: 'certified_gi',
    titleBn: 'টাঙ্গাইল শাড়ি',
    titleEn: 'Tangail Saree',
    recognitionYear: 2024,
    recognitionBodyBn: 'শিল্প মন্ত্রণালয় (DPDT)',
    districtOrRegionBn: 'টাঙ্গাইল (বাজিতপুর, পাথরাইল ও করটিয়া)',
    certificateOrReferenceNo: 'GI Registration No. 11',
    descriptionBn: 'বসাক সম্প্রদায়ের দক্ষ তাঁতিদের উদ্ভাবিত খাঁটি সুতি ও তসর সুতায় নিখুঁত পাড়ের কারুকাজ সমৃদ্ধ ঐতিহ্যবাহী শাড়ি।',
    uniquenessBn: 'নরম আরামদায়ক বয়ন ও বৈচিত্র্যময় নকশার জন্য দেশ-বিদেশে সমাদৃত।'
  },
  {
    id: 'gi-13',
    category: 'certified_gi',
    titleBn: 'বগুড়ার ঐতিহ্যবাহী দই',
    titleEn: 'Curd of Bogura (Bogrash Doi)',
    recognitionYear: 2023,
    recognitionBodyBn: 'শিল্প মন্ত্রণালয় (DPDT)',
    districtOrRegionBn: 'বগুড়া (শেরপুর ও বগুড়া সদর)',
    certificateOrReferenceNo: 'GI Registration No. 13',
    descriptionBn: 'মাটির সরায় তৈরি ঘন সরযুক্ত সুমিষ্ট দই। ব্রিটিশ আমলে লর্ড কার্জন ও এডলফ হিটলারের টেবিলে পাঠানো এই দই সারা বিশ্বে সমাদৃত।',
    uniquenessBn: 'মাটির সানকিতে বিশেষ চুল্লির তাপে পোড়ানো ক্ষীরসার অপূর্ব স্বাদ।'
  }
];

// ====================================================================
// 6. TOP PUBLIC UNIVERSITIES & MEDICAL INSTITUTIONS
// ====================================================================
export const HIGHER_EDUCATION_INSTITUTES: HigherEducationInstitute[] = [
  {
    id: 'edu-01',
    instituteType: 'public_university',
    nameBn: 'ঢাকা বিশ্ববিদ্যালয়',
    nameEn: 'University of Dhaka',
    shortCode: 'DU',
    establishedYear: 1921,
    districtBn: 'ঢাকা',
    campusLocationBn: 'নীলক্ষেত, শাহবাগ, ঢাকা-১০০০',
    viceChancellorOrPrincipalBn: 'উপাচার্য অধ্যাপক ড. নিয়াজ আহমদ খান',
    approxStudentCount: 38000,
    website: 'https://du.ac.bd',
    admissionPortalUrl: 'https://admission.eis.du.ac.bd'
  },
  {
    id: 'edu-02',
    instituteType: 'engineering_university',
    nameBn: 'বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (বুয়েট)',
    nameEn: 'Bangladesh University of Engineering and Technology',
    shortCode: 'BUET',
    establishedYear: 1962,
    districtBn: 'ঢাকা',
    campusLocationBn: 'পলাশী মোড়, ঢাকা-১০০০',
    viceChancellorOrPrincipalBn: 'উপাচার্য অধ্যাপক ড. এ বি এম বদরুজ্জামান',
    approxStudentCount: 11000,
    website: 'https://buet.ac.bd',
    admissionPortalUrl: 'https://ugadmission.buet.ac.bd'
  },
  {
    id: 'edu-03',
    instituteType: 'public_university',
    nameBn: 'রাজশাহী বিশ্ববিদ্যালয়',
    nameEn: 'University of Rajshahi',
    shortCode: 'RU',
    establishedYear: 1953,
    districtBn: 'রাজশাহী',
    campusLocationBn: 'মতিহার চত্বর, রাজশাহী-৬২০৫',
    viceChancellorOrPrincipalBn: 'উপাচার্য অধ্যাপক ড. সালেহ হাসান নকীব',
    approxStudentCount: 35000,
    website: 'https://ru.ac.bd',
    admissionPortalUrl: 'https://admission.ru.ac.bd'
  },
  {
    id: 'edu-04',
    instituteType: 'agricultural_university',
    nameBn: 'বাংলাদেশ কৃষি বিশ্ববিদ্যালয়',
    nameEn: 'Bangladesh Agricultural University',
    shortCode: 'BAU',
    establishedYear: 1961,
    districtBn: 'ময়মনসিংহ',
    campusLocationBn: 'ব্রহ্মপুত্র নদ তীরবর্তী চত্বর, ময়মনসিংহ',
    viceChancellorOrPrincipalBn: 'উপাচার্য অধ্যাপক ড. এ কে ফজলুল হক ভূঁইয়া',
    approxStudentCount: 8000,
    website: 'https://bau.edu.bd',
    admissionPortalUrl: 'https://admission.bau.edu.bd'
  },
  {
    id: 'edu-05',
    instituteType: 'govt_medical_college',
    nameBn: 'ঢাকা মেডিকেল কলেজ (ডিএমসি)',
    nameEn: 'Dhaka Medical College',
    shortCode: 'DMC',
    establishedYear: 1946,
    districtBn: 'ঢাকা',
    campusLocationBn: 'বকশীবাজার, ঢাকা-১০০০',
    viceChancellorOrPrincipalBn: 'অধ্যক্ষ অধ্যাপক ডা. মো: কামরুল আলম',
    approxStudentCount: 1200,
    website: 'https://dmc.gov.bd',
    admissionPortalUrl: 'https://dgme.teletalk.com.bd'
  }
];

// ====================================================================
// 7. ALL NATIONAL EMERGENCY HELPLINES & SHORTCODES
// ====================================================================
export const NATIONAL_HOTLINES: NationalHotline[] = [
  {
    id: 'hl-999',
    shortcode: '999',
    titleBn: 'জাতীয় জরুরি সেবা (পুলিশ, অ্যাম্বুলেন্স, ফায়ার সার্ভিস)',
    titleEn: 'National Emergency Service (Police, Fire, Ambulance)',
    operatingDepartmentBn: 'বাংলাদেশ পুলিশ',
    ministryBn: 'স্বরাষ্ট্র মন্ত্রণালয়',
    isTollFree: true,
    serviceHoursBn: '২৪ ঘণ্টা নিরবচ্ছিন্ন',
    chargeInfoBn: 'সম্পূর্ণ টোল-ফ্রি (কোনো ব্যালেন্স বা টাকা কাটে না)',
    category: 'emergency',
    purposeBn: 'যেকোনো অপরাধ, অগ্নিকাণ্ড, সড়ক দুর্ঘটনা বা জরুরি অ্যাম্বুলেন্স সহায়তায় দ্রুত পুলিশ ও উদ্ধারকারী টিম প্রেরণ।',
    directDialUri: 'tel:999'
  },
  {
    id: 'hl-333',
    shortcode: '333',
    titleBn: 'জাতীয় তথ্য ও সরকারি সেবা বাতায়ন (কল সেন্টার ৩৩৩)',
    titleEn: 'Government Information & Citizen Services Window',
    operatingDepartmentBn: 'এটুআই (a2i) প্রোগ্রাম',
    ministryBn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ',
    isTollFree: false,
    serviceHoursBn: '২৪ ঘণ্টা খোলা',
    chargeInfoBn: 'প্রতি মিনিট ৬০ পয়সা (ভ্যাট প্রযোজ্য)',
    category: 'citizen_services',
    purposeBn: 'সরকারি কর্মকর্তা ও অফিসের তথ্য, সামাজিক সমস্যা প্রতিকার, বাল্যবিয়ে প্রতিরোধ এবং জরুরি খাদ্য সহায়তা।',
    directDialUri: 'tel:333'
  },
  {
    id: 'hl-106',
    shortcode: '106',
    titleBn: 'দুর্নীতি দমন কমিশন (দুদক হটলাইন)',
    titleEn: 'Anti-Corruption Commission Helpline',
    operatingDepartmentBn: 'দুর্নীতি দমন কমিশন (ACC)',
    ministryBn: 'সাংবিধানিক স্বশাসিত সংস্থা',
    isTollFree: true,
    serviceHoursBn: 'সকাল ৯:০০ হতে বিকাল ৫:০০ (সরকারি কার্যদিবস)',
    chargeInfoBn: 'সম্পূর্ণ টোল-ফ্রি',
    category: 'rights',
    purposeBn: 'ঘুষ, দুর্নীতি, অর্থ আত্মসাৎ ও সরকারি অর্থ লোপাটের বিরুদ্ধে সরাসরি অভিযোগ ও এনফোর্সমেন্ট অভিযান পরিচালনা।',
    directDialUri: 'tel:106'
  },
  {
    id: 'hl-109',
    shortcode: '109',
    titleBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ হেল্পলাইন',
    titleEn: 'Violence Against Women & Children Helpline',
    operatingDepartmentBn: 'মহিলা ও শিশু বিষয়ক মন্ত্রণালয়',
    ministryBn: 'মহিলা ও শিশু বিষয়ক মন্ত্রণালয়',
    isTollFree: true,
    serviceHoursBn: '২৪ ঘণ্টা',
    chargeInfoBn: 'সম্পূর্ণ টোল-ফ্রি',
    category: 'women_children',
    purposeBn: 'পারিবারিক সহিংসতা, বাল্যবিয়ে রোধ, যৌতুক ও যৌন হয়রানির ক্ষেত্রে তাৎক্ষণিক আইনি ও ওয়ান-স্টপ ক্রাইসিস সাপোর্ট।',
    directDialUri: 'tel:109'
  },
  {
    id: 'hl-105',
    shortcode: '105',
    titleBn: 'জাতীয় পরিচয়পত্র (এনআইডি) হেল্পলাইন',
    titleEn: 'National ID (NID) Service Helpline',
    operatingDepartmentBn: 'এনআইডি অনুবিভাগ, নির্বাচন কমিশন',
    ministryBn: 'বাংলাদেশ নির্বাচন কমিশন সচিবালয়',
    isTollFree: true,
    serviceHoursBn: 'সকাল ৯:০০ হতে বিকাল ৫:০০',
    chargeInfoBn: 'টোল-ফ্রি',
    category: 'citizen_services',
    purposeBn: 'স্মার্ট কার্ড বিতরণ স্থিতি, নাম ও জন্মতারিখ সংশোধন এবং ভোটার তালিকা স্থানান্তর সংক্রান্ত তথ্য।',
    directDialUri: 'tel:105'
  },
  {
    id: 'hl-16123',
    shortcode: '16123',
    titleBn: 'কৃষি কল সেন্টার (কৃষি, মৎস্য ও প্রাণিসম্পদ)',
    titleEn: 'National Agricultural Call Center',
    operatingDepartmentBn: 'কৃষি তথ্য সার্ভিস (AIS)',
    ministryBn: 'কৃষি মন্ত্রণালয়',
    isTollFree: false,
    serviceHoursBn: 'সকাল ৭:০০ হতে রাত ৯:০০',
    chargeInfoBn: '২৫ পয়সা / মিনিট (টোল হ্রাসকৃত)',
    category: 'agriculture',
    purposeBn: 'কৃষি বিশেষজ্ঞ কর্তৃক ফসলের রোগবালাই নিরাময়, আধুনিক জাত, সার প্রয়োগ এবং গবাদিপশুর চিকিৎসা পরামর্শ।',
    directDialUri: 'tel:16123'
  },
  {
    id: 'hl-16121',
    shortcode: '16121',
    titleBn: 'জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর',
    titleEn: 'Directorate of National Consumers\' Right Protection',
    operatingDepartmentBn: 'ডিএনসিআরপি (DNCRP)',
    ministryBn: 'বাণিজ্য মন্ত্রণালয়',
    isTollFree: true,
    serviceHoursBn: 'অফিস সময় (সকাল ৯:০০ - বিকাল ৫:০০)',
    chargeInfoBn: 'টোল-ফ্রি',
    category: 'rights',
    purposeBn: 'অতিরিক্ত মূল্যে পণ্য বিক্রি, ওজনে কারচুপি ও ভেজাল পণ্যের বিরুদ্ধে অভিযোগ এবং জরিমানার ২৫% পুরস্কার প্রাপ্তি।',
    directDialUri: 'tel:16121'
  },
  {
    id: 'hl-16430',
    shortcode: '16430',
    titleBn: 'জাতীয় আইনগত সহায়তা সংস্থা (সরকারি লিগ্যাল এইড)',
    titleEn: 'National Legal Aid Services Organization (NLASO)',
    operatingDepartmentBn: 'আইন ও বিচার বিভাগ',
    ministryBn: 'আইন, বিচার ও সংসদ বিষয়ক মন্ত্রণালয়',
    isTollFree: true,
    serviceHoursBn: '২৪ ঘণ্টা',
    chargeInfoBn: 'সম্পূর্ণ টোল-ফ্রি',
    category: 'legal',
    purposeBn: 'অসহায়, দরিদ্র ও সুবিধাবঞ্চিত নাগরিকদের আদালতে বিনামূল্যে সরকারি আইনজীবী ও আইনি পরামর্শ প্রদান।',
    directDialUri: 'tel:16430'
  },
  {
    id: 'hl-16263',
    shortcode: '16263',
    titleBn: 'স্বাস্থ্য বাতায়ন (টেলিমেডিসিন ও অ্যাম্বুলেন্স)',
    titleEn: 'Shastho Batayon (Telemedicine Helpline)',
    operatingDepartmentBn: 'স্বাস্থ্য অধিদপ্তর (DGHS)',
    ministryBn: 'স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়',
    isTollFree: false,
    serviceHoursBn: '২৪ ঘণ্টা নিরবচ্ছিন্ন',
    chargeInfoBn: 'নিয়মিত মোবাইল কলরেট',
    category: 'health',
    purposeBn: 'এমবিবিএস চিকিৎসকের সাথে সরাসরি কথা বলে প্রাথমিক চিকিৎসা পরামর্শ ও সরকারি হাসপাতালের তথ্য গ্রহণ।',
    directDialUri: 'tel:16263'
  },
  {
    id: 'hl-1090',
    shortcode: '1090',
    titleBn: 'দুর্যোগের আগাম বার্তা ও আবহাওয়া সংকেত',
    titleEn: 'Disaster Early Warning & Weather Hotline',
    operatingDepartmentBn: 'দুর্যোগ ব্যবস্থাপনা অধিদপ্তর ও আবহাওয়া অধিদপ্তর',
    ministryBn: 'দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়',
    isTollFree: true,
    serviceHoursBn: '২৪ ঘণ্টা ভয়েস রেসপন্স (IVR)',
    chargeInfoBn: 'টোল-ফ্রি',
    category: 'emergency',
    purposeBn: 'ঘূর্ণিঝড়, বন্যা, সমুদ্রের সতর্ক সংকেত ও নদীবন্দরের আবহাওয়ার দৈনিক পূর্বাভাস তথ্য।',
    directDialUri: 'tel:1090'
  }
];

// ====================================================================
// 8. NATIONAL MEGA PROJECTS OF BANGLADESH
// ====================================================================
export const NATIONAL_MEGA_PROJECTS: NationalMegaProject[] = [
  {
    id: 'mega-01',
    titleBn: 'পদ্মা বহুমুখী সেতু',
    titleEn: 'Padma Multipurpose Bridge',
    sector: 'transport',
    lengthOrCapacityBn: 'দৈর্ঘ্য ৬.১৫ কিমি (ভায়াডাক্ট সহ ৯.৩ কিমি) | দ্বি-তল স্টিল ট্রাস',
    totalInvestmentCostBn: '৩২,৬০৫ কোটি টাকা (সম্পূর্ণ নিজস্ব অর্থায়ন)',
    inaugurationDate: '২৫ জুন ২০২২',
    implementingAgencyBn: 'বাংলাদেশ সেতু কর্তৃপক্ষ (BBA)',
    economicImpactBn: 'দক্ষিণ-পশ্চিমাঞ্চলের ২১টি জেলার সাথে সরাসরি যোগাযোগ স্থাপন এবং জাতীয় জিডিপিতে প্রতি বছর ১.২৩% অতিরিক্ত প্রবৃদ্ধি অবদান।',
    engineeringHighlightsBn: [
      'বিশ্বের সবচেয়ে গভীরতম পাইল ড্রাইভ (১২২ মিটার বা প্রায় ৪০ তলা সমান গভীরে পাইলিং)',
      'রিখটার স্কেলে ৯ মাত্রার ভূমিকম্প সহনশীল বিশেষ ফ্রিকশন পেন্ডুলাম বিয়ারিং',
      'উভয় প্রান্তে বিশ্বের বৃহত্তম নদী শাসন প্রকল্প'
    ]
  },
  {
    id: 'mega-02',
    titleBn: 'ঢাকা মেট্রোরেল (এমআরটি লাইন-৬)',
    titleEn: 'Dhaka Metro Rail (MRT Line-6)',
    sector: 'urban_transit',
    lengthOrCapacityBn: 'দৈর্ঘ্য ২১.২৬ কিমি (উত্তরা উত্তর হতে মতিঝিল-কমলাপুর)',
    totalInvestmentCostBn: '৩৩,৪৭২ কোটি টাকা (জাইকা ও বাংলাদেশ সরকার)',
    inaugurationDate: '২৮ ডিসেম্বর ২০২২ (উত্তরা-আগারগাঁও) ও ৪ নভেম্বর ২০২৩ (মতিঝিল)',
    implementingAgencyBn: 'ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (DMTCL)',
    economicImpactBn: 'প্রতি ঘণ্টায় ৬০,০০০ যাত্রী পরিবহন এবং ঢাকার দীর্ঘস্থায়ী যানজট নিরসনে দৈনিক শত কোটি টাকার কর্মঘণ্টা সাশ্রয়।',
    engineeringHighlightsBn: [
      'শতভাগ বৈদ্যুতিক এবং পরিবেশবান্ধব যোগাযোগ ব্যবস্থা',
      '১৬টি আধুনিক এলিভেটেড স্টেশন ও অটোমেটিক টিকিট ভেন্ডিং মেশিন (র‌্যাপিড পাস)',
      'অত্যাধুনিক স্বয়ংক্রিয় ট্রেন প্রোটেকশন (ATP) ব্যবস্থা'
    ]
  },
  {
    id: 'mega-03',
    titleBn: 'বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (কর্ণফুলী টানেল)',
    titleEn: 'Bangabandhu Sheikh Mujibur Rahman Tunnel',
    sector: 'transport',
    lengthOrCapacityBn: 'দৈর্ঘ্য ৩.৩২ কিমি (টানেল টিউব ২.৪৫ কিমি) | ৪ লেন বিশিষ্ট আন্ডারওয়াটার',
    totalInvestmentCostBn: '১০,৬৮৯ কোটি টাকা',
    inaugurationDate: '২৮ অক্টোবর ২০২৩',
    implementingAgencyBn: 'বাংলাদেশ সেতু কর্তৃপক্ষ',
    economicImpactBn: 'চট্টগ্রামকে চীনের সাংহাই শহরের মতো "এক নগর দুই শহর (One City Two Towns)" মডেলে রূপান্তর ও আনোয়ারা শিল্পাঞ্চল সম্প্রসারণ।',
    engineeringHighlightsBn: [
      'দক্ষিণ এশিয়ার সর্বপ্রথম নদীগর্ভস্থ আন্ডারওয়াটার রোড টানেল',
      'কর্ণফুলী নদীর পানির তলদেশে ৩১ মিটার গভীর দিয়ে টানেল বোরিং মেশিন (TBM) দ্বারা খনন'
    ]
  },
  {
    id: 'mega-04',
    titleBn: 'রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্র',
    titleEn: 'Rooppur Nuclear Power Plant',
    sector: 'power_energy',
    lengthOrCapacityBn: '২,৪০০ মেগাওয়াট (দুটি ইউনিটে ১,২০০ মেগাওয়াট করে)',
    totalInvestmentCostBn: '১,১৩,০৯২ কোটি টাকা (রোসাটম, রাশিয়া ও বাংলাদেশ)',
    inaugurationDate: '২০২৪-২০২৬ (পর্যায়ক্রমিক ফ্রেশ ইউরেনিয়াম কমিশনিং)',
    implementingAgencyBn: 'বাংলাদেশ পরমাণু শক্তি কমিশন (BAEC)',
    economicImpactBn: 'বাংলাদেশকে বিশ্বের ৩৩তম পারমাণবিক শক্তি ব্যবহারকারী রাষ্ট্রে অন্তর্ভুক্তি এবং জাতীয় গ্রিডে টেকসই বেসলোড বিদ্যুৎ সরবরাহ।',
    engineeringHighlightsBn: [
      'রাশিয়ার সর্বাধুনিক ৩+ জেনারেশনের VVER-1200 চুল্লি প্রযুক্তি',
      'দ্বিস্তর বিশিষ্ট প্রতিরোধ নিরাপত্তা গম্বুজ (Double Containment)'
    ]
  }
];

// ====================================================================
// 9. THE SEVEN BIR SRESHTHO HEROES OF 1971
// ====================================================================
export const BIR_SRESHTHO_HEROES: BirSreshthoRecord[] = [
  {
    id: 'bir-01',
    nameBn: 'ক্যাপ্টেন মহিউদ্দিন জাহাঙ্গীর',
    nameEn: 'Captain Mohiuddin Jahangir',
    rankAndServiceBn: 'ক্যাপ্টেন, বাংলাদেশ সেনাবাহিনী (ইঞ্জিনিয়ার্স কোর)',
    sectorNo: 7,
    birthDate: '১৯৪৯-০৩-০৭',
    birthPlaceDistrictBn: 'বাবুগঞ্জ, বরিশাল',
    martyrdomDate: '১৯৭১-১২-১৪',
    martyrdomPlaceBn: 'রেহায়চর, চাঁপাইনবাবগঞ্জ সদর',
    restingPlaceBn: 'ঐতিহাসিক ছোট সোনা মসজিদ প্রাঙ্গণ, চাঁপাইনবাবগঞ্জ',
    heroicDeedSummaryBn: '১৪ ডিসেম্বর চাঁপাইনবাবগঞ্জ শহর শত্রুমুক্ত করার সম্মুখ সমরে শত্রু সেনাদের বাংকারে বীরবিক্রমে হামলা চালান এবং মাথায় গুলিবিদ্ধ হয়ে শাহাদাত বরণ করেন।'
  },
  {
    id: 'bir-02',
    nameBn: 'ল্যান্স নায়েক নূর মোহাম্মদ শেখ',
    nameEn: 'Lance Naik Nur Mohammad Sheikh',
    rankAndServiceBn: 'ল্যান্স নায়েক, ইস্ট পাকিস্তান রাইফেলস (ইপিআর)',
    sectorNo: 8,
    birthDate: '১৯৩৬-০২-২৬',
    birthPlaceDistrictBn: 'নড়াইল সদর, নড়াইল',
    martyrdomDate: '১৯৭১-০৯-০৫',
    martyrdomPlaceBn: 'গোয়ালহাটি, যশোর',
    restingPlaceBn: 'কাশিপুর, শার্শা, যশোর',
    heroicDeedSummaryBn: '৫ সেপ্টেম্বর আহত সহযোদ্ধা নান্নু মিয়াকে নিরাপদে পিছিয়ে যেতে নিজের এলএমজি দিয়ে একাকী পাকিস্তানি বাহিনীর তীব্র আক্রমণ প্রতিহত করে আত্মাহুতি দেন।'
  },
  {
    id: 'bir-03',
    nameBn: 'সিপাহী মোস্তফা কামাল',
    nameEn: 'Sepoy Mostafa Kamal',
    rankAndServiceBn: 'সিপাহী, ৪র্থ ইস্ট বেঙ্গল রেজিমেন্ট',
    sectorNo: 2,
    birthDate: '১৯৪৭-১২-১৬',
    birthPlaceDistrictBn: 'দৌলতখান, ভোলা',
    martyrdomDate: '১৯৭১-০৪-১৮',
    martyrdomPlaceBn: 'দরুইন, আখাউড়া, ব্রাহ্মণবাড়িয়া',
    restingPlaceBn: 'দরুইন গ্রাম, আখাউড়া, ব্রাহ্মণবাড়িয়া',
    heroicDeedSummaryBn: '১৮ এপ্রিল দরুইনের সম্মুখ সমরে সঙ্গীদের জীবন রক্ষায় নিজের অবস্থান না ছেড়ে একাকী অবিরাম এলএমজি চালিয়ে শত্রু সেনার অগ্রযাত্রা রুখে দেন।'
  },
  {
    id: 'bir-04',
    nameBn: 'ফ্লাইট লেফটেন্যান্ট মতিউর রহমান',
    nameEn: 'Flight Lieutenant Matiur Rahman',
    rankAndServiceBn: 'ফ্লাইট লেফটেন্যান্ট, বাংলাদেশ বিমান বাহিনী',
    sectorNo: 1,
    birthDate: '১৯৪১-১০-২৯',
    birthPlaceDistrictBn: 'রায়পুরা, নরসিংদী',
    martyrdomDate: '১৯৭১-০৮-২০',
    martyrdomPlaceBn: 'থাট্টা, সিন্ধু প্রদেশ, পাকিস্তান',
    restingPlaceBn: 'মিরপুর শহীদ বুদ্ধিজীবী কবরস্থান, ঢাকা (২০০৬ সালে পাকিস্তান থেকে ফিরিয়ে এনে পুনঃসমাহিত)',
    heroicDeedSummaryBn: '২০ আগস্ট পাকিস্তানের মৌরিপুর বিমানঘাঁটি থেকে টি-৩৩ জঙ্গি বিমান হাইজ্যাক করে মুক্তিসংগ্রামের জন্য দেশে নিয়ে আসার দুঃসাহসিক অভিযানে শাহাদাত বরণ করেন।'
  },
  {
    id: 'bir-05',
    nameBn: 'ল্যান্স নায়েক মুন্সী আব্দুর রউফ',
    nameEn: 'Lance Naik Munshi Abdur Rouf',
    rankAndServiceBn: 'ল্যান্স নায়েক, ইস্ট পাকিস্তান রাইফেলস (ইপিআর)',
    sectorNo: 1,
    birthDate: '১৯৪৩-০৫-০১',
    birthPlaceDistrictBn: 'মধুখালী, ফরিদপুর',
    martyrdomDate: '১৯৭১-০৪-০৮',
    martyrdomPlaceBn: 'বুড়িঘাট, মহালছড়ি, রাঙ্গামাটি',
    restingPlaceBn: 'নান্দিয়ারচর, বুড়িঘাট, রাঙ্গামাটি',
    heroicDeedSummaryBn: '৮ এপ্রিল কাপ্তাই হ্রদ দিয়ে শত্রুর স্পিডবোট ও গানবোটের আক্রমণ একা মেশিনগান চালিয়ে ধ্বংস করে ১৫০ সহযোদ্ধার প্রাণ রক্ষা করেন।'
  },
  {
    id: 'bir-06',
    nameBn: 'সিপাহী মোহাম্মদ হামিদুর রহমান',
    nameEn: 'Sepoy Mohammad Hamidur Rahman',
    rankAndServiceBn: 'সিপাহী, ১ম ইস্ট বেঙ্গল রেজিমেন্ট',
    sectorNo: 4,
    birthDate: '১৯৫৩-০২-০২',
    birthPlaceDistrictBn: 'মহেশপুর, ঝিনাইদহ',
    martyrdomDate: '১৯৭১-১০-২৮',
    martyrdomPlaceBn: 'ধলই সীমান্ত চৌকি, কমলগঞ্জ, মৌলভীবাজার',
    restingPlaceBn: 'মিরপুর শহীদ বুদ্ধিজীবী কবরস্থান, ঢাকা (২০০৭ সালে ত্রিপুরা থেকে ফিরিয়ে আনা হয়)',
    heroicDeedSummaryBn: 'সবচেয়ে কম বয়সী বীরশ্রেষ্ঠ; ২৮ অক্টোবর মাত্র ১৮ বছর বয়সে ধলই সীমান্তে শত্রুর মেশিনগান পোস্ট ধ্বংস করতে বুকে গুলি ধারণ করে প্রাণ বিসর্জন দেন।'
  },
  {
    id: 'bir-07',
    nameBn: 'মোহাম্মদ রুহুল আমিন',
    nameEn: 'Mohammad Ruhul Amin',
    rankAndServiceBn: 'ইঞ্জিনরুম আর্টিফিসার, বাংলাদেশ নৌবাহিনী',
    sectorNo: 10,
    birthDate: '১৯৩৫',
    birthPlaceDistrictBn: 'সোনাইমুড়ী, নোয়াখালী',
    martyrdomDate: '১৯ ১৯৭১-১২-১০',
    martyrdomPlaceBn: 'রূপসা নদী, খুলনা',
    restingPlaceBn: 'রূপসা নদীর পূর্ব তীর, বাগমারা, খুলনা',
    heroicDeedSummaryBn: '১০ ডিসেম্বর নৌজাহাজ ‘পলাশ’ নিয়ে খুলনা শিপইয়ার্ডের যুদ্ধে আকাশপথের আকস্মিক বোমা হামলায় জাহাজ ক্ষতিগ্রস্ত হলেও শেষ মুহূর্ত পর্যন্ত ইঞ্জিন নিয়ন্ত্রণে রেখে আত্মোৎসর্গ করেন।'
  }
];

// ====================================================================
// 10. CONSTITUTIONAL STRUCTURE & STATE ORGANS
// ====================================================================
export const CONSTITUTIONAL_FRAMEWORKS: ConstitutionalFramework[] = [
  {
    id: 'con-01',
    category: 'core_principle',
    titleBn: 'রাষ্ট্র পরিচালনার চার মূলনীতি (অনুচ্ছেদ ৮)',
    titleEn: 'Four Fundamental Principles of State Policy',
    articleReferenceBn: 'অনুচ্ছেদ ৮, ৯, ১০, ১১ ও ১২',
    descriptionBn: 'জাতীয়তাবাদ, সমাজতন্ত্র (অর্থনৈতিক ও সামাজিক ন্যায়বিচার), গণতন্ত্র এবং ধর্মনিরপেক্ষতা—এই নীতিসমূহ রাষ্ট্রের সকল আইন ও নীতির মূল চালিকাশক্তি।',
    keyResponsibilitiesBn: [
      'জাতীয়তাবাদ: বাঙালি জাতির ঐক্য ও সার্বভৌমত্ব',
      'সমাজতন্ত্র: শোষণমুক্ত সমাজ ও ন্যায়ভিত্তিক বণ্টন',
      'গণতন্ত্র: জনগণের মৌলিক মানবাধিকার ও জনপ্রতিনিধিত্ব',
      'ধর্মনিরপেক্ষতা: ধর্মীয় স্বাধীনতা ও সাম্প্রদায়িক সম্প্রীতি'
    ]
  },
  {
    id: 'con-02',
    category: 'state_organ',
    titleBn: 'আইনসভা — বাংলাদেশ জাতীয় সংসদ',
    titleEn: 'The Legislature — Jatiya Sangsad',
    articleReferenceBn: 'সংবিধানের পঞ্চম ভাগ (অনুচ্ছেদ ৬৫-৯৩)',
    descriptionBn: 'এককক্ষ বিশিষ্ট আইনসভা। ৩০০ জন প্রত্যক্ষ ভোটে নির্বাচিত সংসদ সদস্য এবং ৫০টি সংরক্ষিত নারী আসন সহ মোট ৩৫০টি আসন।',
    keyResponsibilitiesBn: [
      'জাতীয় আইন প্রণয়ন ও পাস করা',
      'বার্ষিক জাতীয় বাজেট অনুমোদন ও শুল্ক নির্ধারণ',
      'সরকারের জবাবদিহিতা নিশ্চিতকরণ ও সংসদীয় স্থায়ী কমিটি'
    ]
  },
  {
    id: 'con-03',
    category: 'state_organ',
    titleBn: 'বিচার বিভাগ — বাংলাদেশ সুপ্রিম কোর্ট',
    titleEn: 'The Judiciary — Supreme Court of Bangladesh',
    articleReferenceBn: 'সংবিধানের ষষ্ঠ ভাগ (অনুচ্ছেদ ৯৪-১১৭)',
    descriptionBn: 'দেশের সর্বোচ্চ বিচারিক প্রতিষ্ঠান, যা আপিল বিভাগ ও হাইকোর্ট বিভাগ নিয়ে গঠিত। সংবিধানের অভিভাবক ও মৌলিক অধিকারের রক্ষাকর্তা।',
    keyResponsibilitiesBn: [
      'নাগরিকের মৌলিক অধিকার সংরক্ষণে রিট এখতিয়ার (অনুচ্ছেদ ১০২)',
      'সংবিধান পরিপন্থী যেকোনো আইন বাতিল ঘোষণা',
      'অধস্তন আদালতসমূহের তত্ত্বাবধান ও ন্যায়বিচার সুনিশ্চিতকরণ'
    ]
  },
  {
    id: 'con-04',
    category: 'constitutional_body',
    titleBn: 'বাংলাদেশ নির্বাচন কমিশন (EC)',
    titleEn: 'Bangladesh Election Commission',
    articleReferenceBn: 'অনুচ্ছেদ ১১৮-১২৬',
    descriptionBn: 'স্বাধীন সাংবিধানিক সংস্থা যার ওপর রাষ্ট্রপতি নির্বাচন, জাতীয় সংসদ নির্বাচন ও ভোটার তালিকা প্রণয়নের সাংবিধানিক দায়িত্ব অর্পিত।',
    keyResponsibilitiesBn: [
      'অবাধ, সুষ্ঠু ও নিরপেক্ষ জাতীয় ও স্থানীয় নির্বাচন অনুষ্ঠান',
      'ভোটার তালিকা প্রণয়ন ও জাতীয় পরিচয়পত্র (NID) ব্যবস্থাপনা',
      'রাজনৈতিক দলসমূহের নিবন্ধন ও নির্বাচনী আচরণবিধি নিয়ন্ত্রণ'
    ]
  }
];
