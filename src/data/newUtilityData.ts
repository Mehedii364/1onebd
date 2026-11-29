// ============================================================================
// ONEBD NEW CITIZEN SERVICES & UTILITIES DATASET
// Developed by Mehedi364 (Md. Mehedi Hasan)
// Covers:
// 1. Daily Essential Commodity Market Rates (TCB & DAM)
// 2. Bangladesh Railway (BR) Intercity Trains & Fare Schedules
// 3. Emergency Blood Donor Networks, ICU & Medical Oxygen Directory
// 4. Universal Pension Scheme (U-Pension) Tariffs & Rules
// 5. Land Mutation (ই-নামজারি) Official Gazette Fees & LD Tax Slabs
// 6. Electricity Slab & Tariff Calculators (BERC / DPDC / DESCO / NESCO / BREB)
// ============================================================================

export interface DailyCommodityItem {
  id: string;
  nameBn: string;
  nameEn: string;
  category: 'grain' | 'oil' | 'vegetable' | 'protein' | 'spice' | 'sweet';
  unitBn: string;
  unitEn: string;
  damOfficialRetailPrice: number; // Department of Agricultural Marketing (DAM) retail rate
  openMarketAvgPrice: number; // Open market nationwide average
  tcbFairPrice?: number; // TCB subsidized rate if available
  priceTrend: 'up' | 'down' | 'stable';
  changeAmount7Days: number; // e.g. +5 or -2 BDT
  divisionRates: {
    dhaka: number;
    chattogram: number;
    rajshahi: number;
    khulna: number;
    barishal: number;
    sylhet: number;
    rangpur: number;
    mymensingh: number;
  };
  noteBn: string;
  noteEn: string;
}

export const DAILY_COMMODITY_PRICES: DailyCommodityItem[] = [
  {
    id: 'rice-miniket',
    nameBn: 'মিনিকেট চাল (সরু)',
    nameEn: 'Miniket Rice (Fine)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 70,
    openMarketAvgPrice: 72,
    tcbFairPrice: 30, // TCB special quota
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 74,
      chattogram: 75,
      rajshahi: 68,
      khulna: 70,
      barishal: 72,
      sylhet: 74,
      rangpur: 67,
      mymensingh: 70,
    },
    noteBn: 'কুষ্টিয়া ও নওগাঁ মোকামে সরবরাহ স্বাভাবিক রয়েছে। টিসিবির ওএমএস ট্রাকে প্রতি কেজি ৩০ টাকায় সীমিত কোটায় পাওয়া যায়।',
    noteEn: 'Supply steady in Kushtia & Naogaon hubs. OMS subsidized quota available at 30 BDT/Kg.',
  },
  {
    id: 'rice-nazirshail',
    nameBn: 'নাজিরশাইল চাল (প্রিমিয়াম)',
    nameEn: 'Nazirshail Rice (Premium)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 78,
    openMarketAvgPrice: 82,
    priceTrend: 'up',
    changeAmount7Days: 2,
    divisionRates: {
      dhaka: 84,
      chattogram: 85,
      rajshahi: 78,
      khulna: 80,
      barishal: 81,
      sylhet: 84,
      rangpur: 77,
      mymensingh: 79,
    },
    noteBn: 'পুরাতন নাজিরশাইলের সরবরাহ কিছুটা সীমিত, নতুন আমন মৌসুমের আগমনে দর স্থিতিশীল হবে।',
    noteEn: 'Old crop supply slightly tight, price expected to stabilize with upcoming harvests.',
  },
  {
    id: 'rice-coarse',
    nameBn: 'মোটা চাল (স্বর্ণা / ইরি)',
    nameEn: 'Coarse Rice (Swarna / Boro)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 50,
    openMarketAvgPrice: 52,
    tcbFairPrice: 30,
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 53,
      chattogram: 54,
      rajshahi: 49,
      khulna: 50,
      barishal: 51,
      sylhet: 53,
      rangpur: 48,
      mymensingh: 50,
    },
    noteBn: 'টিসিবির ফ্যামিলি কার্ডধারী ও সাধারণ ওএমএস ডিলারের কাছে সুলভ মূল্যে উপলব্ধ।',
    noteEn: 'Available at subsidized rate for TCB family card holders and open market dealers.',
  },
  {
    id: 'flour-atta',
    nameBn: 'আটা (প্যাকেটজাত)',
    nameEn: 'Wheat Flour / Atta (Packaged)',
    category: 'grain',
    unitBn: 'প্রতি ২ কেজি প্যাকেট',
    unitEn: 'Per 2 Kg Pack',
    damOfficialRetailPrice: 105,
    openMarketAvgPrice: 110,
    tcbFairPrice: 48, // 24 BDT/kg
    priceTrend: 'down',
    changeAmount7Days: -3,
    divisionRates: {
      dhaka: 110,
      chattogram: 112,
      rajshahi: 106,
      khulna: 108,
      barishal: 109,
      sylhet: 112,
      rangpur: 105,
      mymensingh: 107,
    },
    noteBn: 'আন্তর্জাতিক গম আমদানি স্বাভাবিক হওয়ায় খোলা ও প্যাকেট আটায় মূল্য স্থিতিশীল।',
    noteEn: 'Global wheat imports steady; retail flour pricing normalized.',
  },
  {
    id: 'oil-soybean-bottle',
    nameBn: 'সয়াবিন তেল (বোতলজাত ১ লিটার)',
    nameEn: 'Soybean Oil (Bottled 1L)',
    category: 'oil',
    unitBn: 'প্রতি ১ লিটার বোতল',
    unitEn: 'Per 1L Bottle',
    damOfficialRetailPrice: 167,
    openMarketAvgPrice: 167,
    tcbFairPrice: 100, // TCB subsidized
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 167,
      chattogram: 167,
      rajshahi: 167,
      khulna: 167,
      barishal: 167,
      sylhet: 167,
      rangpur: 167,
      mymensingh: 167,
    },
    noteBn: 'বাণিজ্য মন্ত্রণালয় ও ভোজ্যতেল মিল মালিক সমিতির নির্ধারিত সর্বোচ্চ খুচরা মূল্য (MRP) ১৬৭ টাকা। টিসিবি ট্রাকে ১০০ টাকা।',
    noteEn: 'Statutory MRP fixed at 167 BDT by Commerce Ministry. Subsidized at 100 BDT in TCB truck sales.',
  },
  {
    id: 'oil-mustard',
    nameBn: 'সরিষার তেল (ঘানি ভাঙ্গা)',
    nameEn: 'Mustard Oil (Cold Pressed)',
    category: 'oil',
    unitBn: 'প্রতি ১ লিটার বোতল',
    unitEn: 'Per 1L Bottle',
    damOfficialRetailPrice: 240,
    openMarketAvgPrice: 260,
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 265,
      chattogram: 270,
      rajshahi: 240,
      khulna: 250,
      barishal: 255,
      sylhet: 265,
      rangpur: 235,
      mymensingh: 245,
    },
    noteBn: 'উত্তরাঞ্চলের মাঘী সরিষা তোলার পর বাজারে নতুন তেলের পর্যাপ্ত যোগান রয়েছে।',
    noteEn: 'Fresh mustard harvest from northern districts provides ample market availability.',
  },
  {
    id: 'onion-local',
    nameBn: 'দেশি পেঁয়াজ (নতুন)',
    nameEn: 'Local Onion (Deshi)',
    category: 'vegetable',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 65,
    openMarketAvgPrice: 70,
    tcbFairPrice: 40,
    priceTrend: 'down',
    changeAmount7Days: -5,
    divisionRates: {
      dhaka: 70,
      chattogram: 75,
      rajshahi: 60,
      khulna: 62,
      barishal: 66,
      sylhet: 72,
      rangpur: 62,
      mymensingh: 65,
    },
    noteBn: 'পাবনা, ফরিদপুর ও রাজবাড়ী থেকে মুড়িকাটা ও হালি পেঁয়াজ বাজারে আসায় দাম নিম্নমুখী।',
    noteEn: 'Pabna, Faridpur & Rajbari supply influx continues driving local prices down.',
  },
  {
    id: 'potato-granola',
    nameBn: 'গোল আলু (ডায়মন্ড / কার্ডিনাল)',
    nameEn: 'Potato (Granola / Cardinal)',
    category: 'vegetable',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 30,
    openMarketAvgPrice: 35,
    tcbFairPrice: 20,
    priceTrend: 'down',
    changeAmount7Days: -3,
    divisionRates: {
      dhaka: 35,
      chattogram: 38,
      rajshahi: 28,
      khulna: 30,
      barishal: 33,
      sylhet: 36,
      rangpur: 26,
      mymensingh: 30,
    },
    noteBn: 'মুন্সীগঞ্জ ও রংপুর জোনে আলুর বাম্পার ফলন। কোল্ড স্টোরেজ ও মাঠ পর্যায়ে পর্যাপ্ত স্টক।',
    noteEn: 'Bumper yield in Munshiganj & Rangpur belts keeps retail prices economical.',
  },
  {
    id: 'egg-farm',
    nameBn: 'ফার্মের মুরগির ডিম (লাল/সাদা)',
    nameEn: 'Farm Chicken Eggs (Brown/White)',
    category: 'protein',
    unitBn: 'প্রতি হালি (৪টি)',
    unitEn: 'Per 4 Pieces (Hali)',
    damOfficialRetailPrice: 44,
    openMarketAvgPrice: 48,
    tcbFairPrice: 35,
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 48,
      chattogram: 50,
      rajshahi: 44,
      khulna: 45,
      barishal: 46,
      sylhet: 49,
      rangpur: 43,
      mymensingh: 45,
    },
    noteBn: 'প্রাণিসম্পদ অধিদপ্তরের খুচরা সহনীয় রেট প্রতি ডজন ১৪০-১৪৫ টাকা। হালি প্রতি ৪৮ টাকা।',
    noteEn: 'Livestock Department advisory benchmark 140-145 BDT per dozen; ~48 BDT per 4-pack.',
  },
  {
    id: 'chicken-broiler',
    nameBn: 'ব্রয়লার মুরগি (জীবন্ত)',
    nameEn: 'Broiler Chicken (Live)',
    category: 'protein',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 175,
    openMarketAvgPrice: 185,
    priceTrend: 'up',
    changeAmount7Days: 5,
    divisionRates: {
      dhaka: 185,
      chattogram: 190,
      rajshahi: 175,
      khulna: 180,
      barishal: 182,
      sylhet: 190,
      rangpur: 172,
      mymensingh: 178,
    },
    noteBn: 'পোল্ট্রি ফিডের মূল্যের কারণে খামার পর্যায়ে দর কিছুটা ঊর্ধ্বমুখী।',
    noteEn: 'Poultry feed costs slightly influenced farm-gate pricing.',
  },
  {
    id: 'lentil-mosur-desi',
    nameBn: 'দেশি মসুর ডাল (চিকন)',
    nameEn: 'Local Red Lentil (Fine)',
    category: 'grain',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 135,
    openMarketAvgPrice: 140,
    tcbFairPrice: 60, // TCB subsidized
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 140,
      chattogram: 142,
      rajshahi: 132,
      khulna: 134,
      barishal: 136,
      sylhet: 142,
      rangpur: 130,
      mymensingh: 135,
    },
    noteBn: 'টিসিবি ফ্যামিলি কার্ডে প্রতি কেজি মসুর ডাল ৬০ টাকায় বরাদ্দ দেওয়া হয়।',
    noteEn: 'Subsidized at 60 BDT/Kg for TCB family cardholders.',
  },
  {
    id: 'sugar-refined',
    nameBn: 'চিনি (পরিশোধিত সাদা)',
    nameEn: 'Refined White Sugar',
    category: 'sweet',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 130,
    openMarketAvgPrice: 135,
    tcbFairPrice: 70,
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 135,
      chattogram: 135,
      rajshahi: 133,
      khulna: 134,
      barishal: 135,
      sylhet: 138,
      rangpur: 132,
      mymensingh: 134,
    },
    noteBn: 'বাণিজ্য মন্ত্রণালয় নির্ধারিত খুচরা সিলিং মূল্য ১৩৫ টাকা। টিসিবি ডিলারে ৭০ টাকা।',
    noteEn: 'Commerce Ministry ceiling rate 135 BDT. Subsidized at 70 BDT by TCB.',
  },
  {
    id: 'green-chili',
    nameBn: 'কাঁচামরিচ (দেশি)',
    nameEn: 'Green Chili (Local)',
    category: 'vegetable',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 80,
    openMarketAvgPrice: 90,
    priceTrend: 'down',
    changeAmount7Days: -10,
    divisionRates: {
      dhaka: 95,
      chattogram: 100,
      rajshahi: 75,
      khulna: 80,
      barishal: 85,
      sylhet: 95,
      rangpur: 70,
      mymensingh: 80,
    },
    noteBn: 'যশোর, বগুড়া ও কুষ্টিয়া থেকে নতুন ফসল আড়তে প্রবেশ করায় দাম স্বাভাবিক পর্যায়ে।',
    noteEn: 'Fresh chili harvests arriving from Jashore and Bogura normalized the market.',
  },
  {
    id: 'beef-fresh',
    nameBn: 'গরুর মাংস (হাড়সহ তাজা)',
    nameEn: 'Fresh Beef (with bone)',
    category: 'protein',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 720,
    openMarketAvgPrice: 750,
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 750,
      chattogram: 780,
      rajshahi: 700,
      khulna: 720,
      barishal: 730,
      sylhet: 760,
      rangpur: 680,
      mymensingh: 700,
    },
    noteBn: 'খামার পর্যায়ে পশুর দাম ও পরিবহন খরচের ভিত্তিতে নির্ধারিত রেট।',
    noteEn: 'Price determined by livestock feed and inter-district transport costs.',
  },
  {
    id: 'fish-rui',
    nameBn: 'রুই মাছ (১.৫ থেকে ২ কেজি সাইজ)',
    nameEn: 'Rui Fish (1.5kg - 2kg size)',
    category: 'protein',
    unitBn: 'প্রতি কেজি',
    unitEn: 'Per Kg',
    damOfficialRetailPrice: 320,
    openMarketAvgPrice: 350,
    priceTrend: 'stable',
    changeAmount7Days: 0,
    divisionRates: {
      dhaka: 360,
      chattogram: 370,
      rajshahi: 310,
      khulna: 320,
      barishal: 330,
      sylhet: 360,
      rangpur: 310,
      mymensingh: 300,
    },
    noteBn: 'ময়মনসিংহ ও মুক্তাগাছার ফিশারি এবং পদ্মা-মেঘনার দেশি রুইয়ের সরবরাহ স্থিতিশীল।',
    noteEn: 'Aquaculture farms from Mymensingh keep fresh carp supplies consistent.',
  },
];

// TCB TRUCK SALE FAIR PRICE PACKAGE GUIDELINES
export const TCB_FAIR_PRICE_PACKAGES = [
  {
    itemBn: 'সয়াবিন তেল',
    itemEn: 'Soybean Oil',
    limitBn: 'সর্বোচ্চ ২ লিটার',
    limitEn: 'Max 2 Liters',
    rateBn: '১০০ টাকা / লিটার',
    rateEn: '100 BDT / Liter',
    marketDiffBn: 'বাজারে ১৬৭ টাকা (৬৭ টাকা সাশ্রয়)',
    marketDiffEn: 'Saves 67 BDT per liter compared to open market',
  },
  {
    itemBn: 'মসুর ডাল',
    itemEn: 'Lentil (Mosur Dal)',
    limitBn: 'সর্বোচ্চ ২ কেজি',
    limitEn: 'Max 2 Kg',
    rateBn: '৬০ টাকা / কেজি',
    rateEn: '60 BDT / Kg',
    marketDiffBn: 'বাজারে ১৪০ টাকা (৮০ টাকা সাশ্রয়)',
    marketDiffEn: 'Saves 80 BDT per kg compared to open market',
  },
  {
    itemBn: 'চিনি',
    itemEn: 'Sugar',
    limitBn: 'সর্বোচ্চ ১ কেজি (উপলব্ধতা সাপেক্ষে)',
    limitEn: 'Max 1 Kg (subject to stock)',
    rateBn: '৭০ টাকা / কেজি',
    rateEn: '70 BDT / Kg',
    marketDiffBn: 'বাজারে ১৩৫ টাকা (৬৫ টাকা সাশ্রয়)',
    marketDiffEn: 'Saves 65 BDT per kg compared to open market',
  },
  {
    itemBn: 'চাল (ওএমএস কোটা)',
    itemEn: 'Rice (OMS Quota)',
    limitBn: 'সর্বোচ্চ ৫ কেজি',
    limitEn: 'Max 5 Kg',
    rateBn: '৩০ টাকা / কেজি',
    rateEn: '30 BDT / Kg',
    marketDiffBn: 'বাজারে ৫২ টাকা (২২ টাকা সাশ্রয়)',
    marketDiffEn: 'Saves 22 BDT per kg compared to open market',
  },
];

// ============================================================================
// 2. BANGLADESH RAILWAY (BR) INTERCITY TRAINS & FARES DATASET
// ============================================================================

export interface IntercityTrain {
  id: string;
  trainNumber: string;
  nameBn: string;
  nameEn: string;
  fromStationBn: string;
  fromStationEn: string;
  toStationBn: string;
  toStationEn: string;
  departureTime: string;
  arrivalTime: string;
  travelDuration: string;
  offDayBn: string;
  offDayEn: string;
  zone: 'East' | 'West';
  fares: {
    shovonChair: number;
    snigdhaAc: number;
    acSeat: number;
    acBerth: number;
  };
  stoppagesBn: string[];
  stoppagesEn: string[];
  smsTrackingCode: string;
}

export const BANGLADESH_RAILWAY_TRAINS: IntercityTrain[] = [
  {
    id: 'subarna-express',
    trainNumber: '701/702',
    nameBn: 'সুবর্ণ এক্সপ্রেস (নন-স্টপ প্রিমিয়াম)',
    nameEn: 'Subarna Express (Non-Stop)',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'চট্টগ্রাম রেলওয়ে স্টেশন',
    toStationEn: 'Chattogram Railway Station',
    departureTime: '16:30 (ঢাকা) / 07:00 (চট্টগ্রাম)',
    arrivalTime: '21:50 (চট্টগ্রাম) / 12:20 (ঢাকা)',
    travelDuration: '৫ ঘণ্টা ২০ মিনিট',
    offDayBn: 'সোমবার',
    offDayEn: 'Monday',
    zone: 'East',
    fares: {
      shovonChair: 405,
      snigdhaAc: 777,
      acSeat: 932,
      acBerth: 1398,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর'],
    stoppagesEn: ['Dhaka Airport'],
    smsTrackingCode: 'TR 701',
  },
  {
    id: 'sonar-bangla-express',
    trainNumber: '787/788',
    nameBn: 'সোনার বাংলা এক্সপ্রেস (নন-স্টপ লাল-সবুজ)',
    nameEn: 'Sonar Bangla Express (Non-Stop)',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'চট্টগ্রাম রেলওয়ে স্টেশন',
    toStationEn: 'Chattogram Railway Station',
    departureTime: '07:00 (ঢাকা) / 16:45 (চট্টগ্রাম)',
    arrivalTime: '12:15 (চট্টগ্রাম) / 22:00 (ঢাকা)',
    travelDuration: '৫ ঘণ্টা ১৫ মিনিট',
    offDayBn: 'বুধবার',
    offDayEn: 'Wednesday',
    zone: 'East',
    fares: {
      shovonChair: 405,
      snigdhaAc: 777,
      acSeat: 932,
      acBerth: 1398,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর'],
    stoppagesEn: ['Dhaka Airport'],
    smsTrackingCode: 'TR 787',
  },
  {
    id: 'parabat-express',
    trainNumber: '709/710',
    nameBn: 'পারাবত এক্সপ্রেস',
    nameEn: 'Parabat Express',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'সিলেট রেলওয়ে স্টেশন',
    toStationEn: 'Sylhet Railway Station',
    departureTime: '06:20 (ঢাকা) / 15:45 (সিলেট)',
    arrivalTime: '13:00 (সিলেট) / 22:40 (ঢাকা)',
    travelDuration: '৬ ঘণ্টা ৪০ মিনিট',
    offDayBn: 'মঙ্গলবার',
    offDayEn: 'Tuesday',
    zone: 'East',
    fares: {
      shovonChair: 345,
      snigdhaAc: 662,
      acSeat: 794,
      acBerth: 1191,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'ভৈরব বাজার', 'ব্রাহ্মণবাড়িয়া', 'আখাউড়া', 'শ্রীমঙ্গল', 'শমশেরনগর', 'কুলাউড়া', 'মাইজগাঁও'],
    stoppagesEn: ['Dhaka Airport', 'Bhairab Bazar', 'Brahmanbaria', 'Akhaura', 'Sreemangal', 'Shamshernagar', 'Kulaura', 'Maijgaon'],
    smsTrackingCode: 'TR 709',
  },
  {
    id: 'upaban-express',
    trainNumber: '739/740',
    nameBn: 'উপবন এক্সপ্রেস (নাইট এক্সপ্রেস)',
    nameEn: 'Upaban Express (Night Mail)',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'সিলেট রেলওয়ে স্টেশন',
    toStationEn: 'Sylhet Railway Station',
    departureTime: '20:30 (ঢাকা) / 23:30 (সিলেট)',
    arrivalTime: '05:00 (সিলেট) / 07:45 (ঢাকা)',
    travelDuration: '৮ ঘণ্টা ৩০ মিনিট',
    offDayBn: 'বুধবার (ঢাকা) / সোমবার (সিলেট)',
    offDayEn: 'Wednesday (Dhaka) / Monday (Sylhet)',
    zone: 'East',
    fares: {
      shovonChair: 345,
      snigdhaAc: 662,
      acSeat: 794,
      acBerth: 1191,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'নরসিংদী', 'ভৈরব বাজার', 'ব্রাহ্মণবাড়িয়া', 'আজমপুর', 'শ্রীমঙ্গল', 'কুলাউড়া'],
    stoppagesEn: ['Dhaka Airport', 'Narsingdi', 'Bhairab Bazar', 'Brahmanbaria', 'Azampur', 'Sreemangal', 'Kulaura'],
    smsTrackingCode: 'TR 739',
  },
  {
    id: 'chitra-express',
    trainNumber: '763/764',
    nameBn: 'চিত্রা এক্সপ্রেস (পদ্মা সেতু রুট)',
    nameEn: 'Chitra Express (Padma Bridge Route)',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'খুলনা রেলওয়ে স্টেশন',
    toStationEn: 'Khulna Railway Station',
    departureTime: '19:00 (ঢাকা) / 09:00 (খুলনা)',
    arrivalTime: '22:45 (খুলনা) / 13:00 (ঢাকা)',
    travelDuration: '৩ ঘণ্টা ৪৫ মিনিট',
    offDayBn: 'সোমবার',
    offDayEn: 'Monday',
    zone: 'West',
    fares: {
      shovonChair: 395,
      snigdhaAc: 759,
      acSeat: 910,
      acBerth: 1365,
    },
    stoppagesBn: ['গেন্ডারিয়া', 'ভাঙ্গা জংশন', 'কাশিয়ানী', 'নড়াইল', 'যশোর', 'ফুলতলা'],
    stoppagesEn: ['Gendaria', 'Bhanga Jn', 'Kashiani', 'Narail', 'Jashore', 'Phultala'],
    smsTrackingCode: 'TR 763',
  },
  {
    id: 'sundarban-express',
    trainNumber: '725/726',
    nameBn: 'সুন্দরবন এক্সপ্রেস (পদ্মা লিংক)',
    nameEn: 'Sundarban Express (Padma Link)',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'খুলনা রেলওয়ে স্টেশন',
    toStationEn: 'Khulna Railway Station',
    departureTime: '08:15 (ঢাকা) / 21:45 (খুলনা)',
    arrivalTime: '12:05 (খুলনা) / 02:40 (ঢাকা)',
    travelDuration: '৩ ঘণ্টা ৫০ মিনিট',
    offDayBn: 'মঙ্গলবার',
    offDayEn: 'Tuesday',
    zone: 'West',
    fares: {
      shovonChair: 395,
      snigdhaAc: 759,
      acSeat: 910,
      acBerth: 1365,
    },
    stoppagesBn: ['মাওয়া', 'পদ্মা', 'শিবচর', 'ভাঙ্গা', 'নড়াইল', 'যশোর', 'খুলনা'],
    stoppagesEn: ['Mawa', 'Padma', 'Shibchar', 'Bhanga', 'Narail', 'Jashore', 'Khulna'],
    smsTrackingCode: 'TR 725',
  },
  {
    id: 'silk-city-express',
    trainNumber: '753/754',
    nameBn: 'সিল্ক সিটি এক্সপ্রেস',
    nameEn: 'Silk City Express',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'রাজশাহী রেলওয়ে স্টেশন',
    toStationEn: 'Rajshahi Railway Station',
    departureTime: '14:40 (ঢাকা) / 07:40 (রাজশাহী)',
    arrivalTime: '20:10 (রাজশাহী) / 13:00 (ঢাকা)',
    travelDuration: '৫ ঘণ্টা ৩০ মিনিট',
    offDayBn: 'রবিবার',
    offDayEn: 'Sunday',
    zone: 'West',
    fares: {
      shovonChair: 340,
      snigdhaAc: 650,
      acSeat: 780,
      acBerth: 1170,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'জয়দেবপুর', 'মির্জাপুর', 'বঙ্গবন্ধু সেতু পূর্ব', 'শহীদ এম মনসুর আলী', 'ঈশ্বরদী বাইপাস', 'আব্দুলপুর'],
    stoppagesEn: ['Dhaka Airport', 'Joydebpur', 'Mirzapur', 'Bangabandhu Bridge East', 'Mansur Ali', 'Ishwardi Bypass', 'Abdulpur'],
    smsTrackingCode: 'TR 753',
  },
  {
    id: 'padma-express',
    trainNumber: '759/760',
    nameBn: 'পদ্মা এক্সপ্রেস',
    nameEn: 'Padma Express',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'রাজশাহী রেলওয়ে স্টেশন',
    toStationEn: 'Rajshahi Railway Station',
    departureTime: '23:00 (ঢাকা) / 16:00 (রাজশাহী)',
    arrivalTime: '04:30 (রাজশাহী) / 21:40 (ঢাকা)',
    travelDuration: '৫ ঘণ্টা ৩০ মিনিট',
    offDayBn: 'মঙ্গলবার',
    offDayEn: 'Tuesday',
    zone: 'West',
    fares: {
      shovonChair: 340,
      snigdhaAc: 650,
      acSeat: 780,
      acBerth: 1170,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'জয়দেবপুর', 'টাঙ্গাইল', 'বঙ্গবন্ধু সেতু পূর্ব', 'উল্লাপাড়া', 'বড়াল ব্রিজ', 'ঈশ্বরদী বাইপাস'],
    stoppagesEn: ['Dhaka Airport', 'Joydebpur', 'Tangail', 'Bridge East', 'Ullapara', 'Boral Bridge', 'Ishwardi Bypass'],
    smsTrackingCode: 'TR 759',
  },
  {
    id: 'rangpur-express',
    trainNumber: '771/772',
    nameBn: 'রংপুর এক্সপ্রেস',
    nameEn: 'Rangpur Express',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'রংপুর রেলওয়ে স্টেশন',
    toStationEn: 'Rangpur Railway Station',
    departureTime: '09:10 (ঢাকা) / 20:20 (রংপুর)',
    arrivalTime: '19:00 (রংপুর) / 06:10 (ঢাকা)',
    travelDuration: '৯ ঘণ্টা ৫০ মিনিট',
    offDayBn: 'সোমবার (ঢাকা) / রবিবার (রংপুর)',
    offDayEn: 'Monday (Dhaka) / Sunday (Rangpur)',
    zone: 'West',
    fares: {
      shovonChair: 505,
      snigdhaAc: 966,
      acSeat: 1160,
      acBerth: 1740,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'জয়দেবপুর', 'বঙ্গবন্ধু সেতু পূর্ব', 'সান্তাহার', 'বগুড়া', 'বোনারপাড়া', 'গাইবান্ধা', 'পীরগাছা'],
    stoppagesEn: ['Dhaka Airport', 'Joydebpur', 'Bridge East', 'Santahar', 'Bogura', 'Bonarpara', 'Gaibandha', 'Pirgachha'],
    smsTrackingCode: 'TR 771',
  },
  {
    id: 'kurigram-express',
    trainNumber: '797/798',
    nameBn: 'কুড়িগ্রাম এক্সপ্রেস',
    nameEn: 'Kurigram Express',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'কুড়িগ্রাম রেলওয়ে স্টেশন',
    toStationEn: 'Kurigram Railway Station',
    departureTime: '20:45 (ঢাকা) / 07:15 (কুড়িগ্রাম)',
    arrivalTime: '06:15 (কুড়িগ্রাম) / 17:15 (ঢাকা)',
    travelDuration: '৯ ঘণ্টা ৩০ মিনিট',
    offDayBn: 'বুধবার',
    offDayEn: 'Wednesday',
    zone: 'West',
    fares: {
      shovonChair: 525,
      snigdhaAc: 1005,
      acSeat: 1205,
      acBerth: 1810,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'জয়দেবপুর', 'মাধবপুর', 'সান্তাহার', 'বগুড়া', 'গাইবান্ধা', 'রংপুর', 'কাউনিয়া'],
    stoppagesEn: ['Dhaka Airport', 'Joydebpur', 'Madhabpur', 'Santahar', 'Bogura', 'Gaibandha', 'Rangpur', 'Kaunia'],
    smsTrackingCode: 'TR 797',
  },
  {
    id: 'benapole-express',
    trainNumber: '795/796',
    nameBn: 'বেনাপোল এক্সপ্রেস (ভারত ভ্রমণ সংযোগ)',
    nameEn: 'Benapole Express (India Transit Link)',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'বেনাপোল রেলওয়ে স্টেশন',
    toStationEn: 'Benapole Railway Station',
    departureTime: '23:45 (ঢাকা) / 12:45 (বেনাপোল)',
    arrivalTime: '07:20 (বেনাপোল) / 20:45 (ঢাকা)',
    travelDuration: '৭ ঘণ্টা ৩৫ মিনিট',
    offDayBn: 'বুধবার',
    offDayEn: 'Wednesday',
    zone: 'West',
    fares: {
      shovonChair: 480,
      snigdhaAc: 920,
      acSeat: 1104,
      acBerth: 1656,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'ঈশ্বরদী বাইপাস', 'ভেড়ামারা', 'পোড়াদহ', 'চুয়াডাঙ্গা', 'দর্শনা হল্ট', 'কোটচাঁদপুর', 'যশোর'],
    stoppagesEn: ['Dhaka Airport', 'Ishwardi', 'Bheramara', 'Poradaha', 'Chuadanga', 'Darsana Halt', 'Kotchandpur', 'Jashore'],
    smsTrackingCode: 'TR 795',
  },
  {
    id: 'brahmaputra-express',
    trainNumber: '743/744',
    nameBn: 'ব্রহ্মপুত্র এক্সপ্রেস',
    nameEn: 'Brahmaputra Express',
    fromStationBn: 'ঢাকা (কমলাপুর)',
    fromStationEn: 'Dhaka (Kamalapur)',
    toStationBn: 'দেওয়ানগঞ্জ বাজার (ময়মনসিংহ রুট)',
    toStationEn: 'Dewanganj Bazar (via Mymensingh)',
    departureTime: '18:15 (ঢাকা) / 06:40 (দেওয়ানগঞ্জ)',
    arrivalTime: '23:30 (দেওয়ানগঞ্জ) / 12:00 (ঢাকা)',
    travelDuration: '৫ ঘণ্টা ১৫ মিনিট',
    offDayBn: 'কোনো ছুটি নেই (প্রতিদিন চালু)',
    offDayEn: 'No Off-Day (Runs Daily)',
    zone: 'East',
    fares: {
      shovonChair: 255,
      snigdhaAc: 489,
      acSeat: 587,
      acBerth: 881,
    },
    stoppagesBn: ['ঢাকা বিমানবন্দর', 'জয়দেবপুর', 'গফরগাঁও', 'ময়মনসিংহ জংশন', 'পিয়ারপুর', 'জামালপুর', 'মেলান্দহ বাজার'],
    stoppagesEn: ['Dhaka Airport', 'Joydebpur', 'Gafargaon', 'Mymensingh Jn', 'Piyarpur', 'Jamalpur', 'Melandah'],
    smsTrackingCode: 'TR 743',
  },
  {
    id: 'bijoy-express',
    trainNumber: '785/786',
    nameBn: 'বিজয় এক্সপ্রেস',
    nameEn: 'Bijoy Express',
    fromStationBn: 'চট্টগ্রাম রেলওয়ে স্টেশন',
    fromStationEn: 'Chattogram Railway Station',
    toStationBn: 'ময়মনসিংহ জংশন',
    toStationEn: 'Mymensingh Junction',
    departureTime: '07:20 (চট্টগ্রাম) / 20:30 (ময়মনসিংহ)',
    arrivalTime: '15:45 (ময়মনসিংহ) / 05:00 (চট্টগ্রাম)',
    travelDuration: '৮ ঘণ্টা ২৫ মিনিট',
    offDayBn: 'মঙ্গলবার (চট্টগ্রাম) / বুধবার (ময়মনসিংহ)',
    offDayEn: 'Tuesday (CTG) / Wednesday (MYM)',
    zone: 'East',
    fares: {
      shovonChair: 380,
      snigdhaAc: 728,
      acSeat: 874,
      acBerth: 1311,
    },
    stoppagesBn: ['ভাটিয়ারী', 'ফেনী', 'লাকসাম', 'কুমিল্লা', 'আখাউড়া', 'ভৈরব বাজার', 'কিশোরগঞ্জ', 'ময়মনসিংহ'],
    stoppagesEn: ['Bhatiari', 'Feni', 'Laksam', 'Cumilla', 'Akhaura', 'Bhairab', 'Kishoreganj', 'Mymensingh'],
    smsTrackingCode: 'TR 785',
  },
  {
    id: 'paharika-express',
    trainNumber: '719/720',
    nameBn: 'পাহাড়িকা এক্সপ্রেস',
    nameEn: 'Paharika Express',
    fromStationBn: 'চট্টগ্রাম রেলওয়ে স্টেশন',
    fromStationEn: 'Chattogram Railway Station',
    toStationBn: 'সিলেট রেলওয়ে স্টেশন',
    toStationEn: 'Sylhet Railway Station',
    departureTime: '07:50 (চট্টগ্রাম) / 10:15 (সিলেট)',
    arrivalTime: '16:30 (সিলেট) / 19:30 (চট্টগ্রাম)',
    travelDuration: '৮ ঘণ্টা ৪০ মিনিট',
    offDayBn: 'সোমবার (চট্টগ্রাম) / বুধবার (সিলেট)',
    offDayEn: 'Monday (CTG) / Wednesday (SYL)',
    zone: 'East',
    fares: {
      shovonChair: 375,
      snigdhaAc: 719,
      acSeat: 863,
      acBerth: 1294,
    },
    stoppagesBn: ['ফেনী', 'গুণবতী', 'লাকসাম', 'কুমিল্লা', 'আখাউড়া', 'শ্রীমঙ্গল', 'ভানুয়াচ', 'কুলাউড়া', 'মাইজগাঁও'],
    stoppagesEn: ['Feni', 'Gunabati', 'Laksam', 'Cumilla', 'Akhaura', 'Sreemangal', 'Bhanugach', 'Kulaura', 'Maijgaon'],
    smsTrackingCode: 'TR 719',
  },
];

// ============================================================================
// 3. EMERGENCY BLOOD DONORS, ICU & OXYGEN DIRECTORY
// ============================================================================

export interface EmergencyBloodOrg {
  id: string;
  nameBn: string;
  nameEn: string;
  type: 'voluntary' | 'red_crescent' | 'quantum' | 'police' | 'hospital';
  districtBn: string;
  districtEn: string;
  hotline: string;
  secondaryPhone?: string;
  addressBn: string;
  addressEn: string;
  operatingHoursBn: string;
  operatingHoursEn: string;
  bloodGroupsAvailable: string[];
  isVerified: boolean;
  notesBn: string;
  notesEn: string;
}

export const EMERGENCY_BLOOD_NETWORKS: EmergencyBloodOrg[] = [
  {
    id: 'quantum-central',
    nameBn: 'কোয়ান্টাম ব্লাড ল্যাব (জাতীয় কেন্দ্রীয় রক্তশাখা)',
    nameEn: 'Quantum Blood Lab (National Blood Center)',
    type: 'quantum',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '01714010869',
    secondaryPhone: '029351421',
    addressBn: '৩১/১ শান্তিবাগ, মালিবাগ মোড়, ঢাকা-১২১৭',
    addressEn: '31/1 Shantibagh, Malibagh, Dhaka-1217',
    operatingHoursBn: '২৪ ঘণ্টা খোলা (প্রতিদিন)',
    operatingHoursEn: '24 Hours Open (Everyday)',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'স্ক্রিনিং করা নিরাপদ রক্ত ও প্লাটিলেট সরবরাহকারী বাংলাদেশের বৃহত্তম স্বেচ্ছাসেবী রক্ত ব্যাংক।',
    notesEn: 'Largest voluntary blood lab providing NAT-tested blood components and platelets 24/7.',
  },
  {
    id: 'sandhani-central',
    nameBn: 'সন্ধানী জাতীয় চক্ষু ও রক্তদান সমিতি (কেন্দ্রীয়)',
    nameEn: 'Sandhani Central Blood Bank (DMC Unit)',
    type: 'voluntary',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '0255165088',
    secondaryPhone: '01711904774',
    addressBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল কম্পাউন্ড, ঢাকা',
    addressEn: 'Dhaka Medical College Hospital Compound, Dhaka',
    operatingHoursBn: '২৪ ঘণ্টা ইমার্জেন্সি সার্ভিস',
    operatingHoursEn: '24/7 Emergency Service',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'মেডিকেল শিক্ষার্থীদের দ্বারা পরিচালিত দেশের সবচেয়ে পুরনো ও বিশ্বস্ত স্বেচ্ছাসেবী রক্ত সংস্থা।',
    notesEn: 'Pioneer medical student-led voluntary blood donor association.',
  },
  {
    id: 'badhan-central',
    nameBn: 'বাঁধন কেন্দ্রীয় রক্তদান নেটওয়ার্ক (ঢাকা বিশ্ববিদ্যালয়)',
    nameEn: 'Badhan Central Blood Network (DU Unit)',
    type: 'voluntary',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '01534982674',
    secondaryPhone: '029661900',
    addressBn: 'টিএসসি (TSC), ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস, ঢাকা-১০০০',
    addressEn: 'TSC, University of Dhaka Campus, Dhaka-1000',
    operatingHoursBn: 'সকাল ৯টা - রাত ৯টা (জরুরি হেল্পলাইন ২৪ ঘণ্টা)',
    operatingHoursEn: '9 AM - 9 PM (Emergency line 24/7)',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'বিশ্ববিদ্যালয় ও কলেজ শিক্ষার্থীদের বিনামূল্যে রক্তের গ্রুপ নির্ণয় ও রক্তদাতা সংযোগ নেটওয়ার্ক।',
    notesEn: 'Nationwide university student blood donor matchmaking network.',
  },
  {
    id: 'red-crescent-blood',
    nameBn: 'বাংলাদেশ রেড ক্রিসেন্ট রক্ত কেন্দ্র',
    nameEn: 'Bangladesh Red Crescent Blood Center',
    type: 'red_crescent',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '029116563',
    secondaryPhone: '01811458524',
    addressBn: '৭/৫ আওরঙ্গজেব রোড, মোহাম্মদপুর, ঢাকা-১২০৭',
    addressEn: '7/5 Aurangzeb Road, Mohammadpur, Dhaka-1207',
    operatingHoursBn: '২৪ ঘণ্টা নিরবচ্ছিন্ন সেবা',
    operatingHoursEn: '24 Hours Continuous Service',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'আন্তর্জাতিক মানসম্মত রক্ত পরিসঞ্চালন ও রক্ত উপাদান (PRBC, FFP, Platelet) পৃথকীকরণ কেন্দ্র।',
    notesEn: 'Standard blood component separation facility run by Red Crescent.',
  },
  {
    id: 'police-blood-bank',
    nameBn: 'বাংলাদেশ পুলিশ ব্লাড ব্যাংক',
    nameEn: 'Bangladesh Police Blood Bank',
    type: 'police',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '01713398386',
    secondaryPhone: '029362573',
    addressBn: 'কেন্দ্রীয় পুলিশ হাসপাতাল (সিপিএইচ), রাজারবাগ, ঢাকা',
    addressEn: 'Central Police Hospital (CPH), Rajarbagh, Dhaka',
    operatingHoursBn: '২৪ ঘণ্টা চালু (পুলিশ ও সর্বসাধারণের জন্য)',
    operatingHoursEn: '24/7 Open for General Public & Police Personnel',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'পুলিশ সদস্য ও সাধারণ যে কোনো নাগরিক জরুরি প্রয়োজনে রক্তের জন্য সরাসরি যোগাযোগ করতে পারেন।',
    notesEn: 'Dedicated round-the-clock emergency blood facility at Central Police Hospital.',
  },
  {
    id: 'sandhani-cmch',
    nameBn: 'সন্ধানী চট্টগ্রাম মেডিকেল কলেজ ইউনিট',
    nameEn: 'Sandhani Chattogram Medical College Unit',
    type: 'voluntary',
    districtBn: 'চট্টগ্রাম',
    districtEn: 'Chattogram',
    hotline: '031616875',
    secondaryPhone: '01712282845',
    addressBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল, কেবি ফজলুল কাদের রোড, চট্টগ্রাম',
    addressEn: 'Chittagong Medical College Hospital, KB Fazlul Kader Road, CTG',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'চট্টগ্রাম অঞ্চলের প্রধান স্বেচ্ছাসেবী জরুরি রক্ত ব্যাংক।',
    notesEn: 'Major emergency voluntary blood center for Chattogram division.',
  },
  {
    id: 'sandhani-rmch',
    nameBn: 'সন্ধানী রাজশাহী মেডিকেল কলেজ ইউনিট',
    nameEn: 'Sandhani Rajshahi Medical College Unit',
    type: 'voluntary',
    districtBn: 'রাজশাহী',
    districtEn: 'Rajshahi',
    hotline: '0721772150',
    secondaryPhone: '01716492837',
    addressBn: 'রাজশাহী মেডিকেল কলেজ হাসপাতাল চত্বর, রাজপাড়া, রাজশাহী',
    addressEn: 'Rajshahi Medical College Hospital Premises, Rajshahi',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'রাজশাহী ও উত্তরবঙ্গের রোগীদের জন্য সার্বক্ষণিক রক্ত সেবা।',
    notesEn: 'Round-the-clock blood bank for North Bengal region.',
  },
  {
    id: 'sandhani-somch',
    nameBn: 'সন্ধানী সিলেট এম.এ.জি. ওসমানী মেডিকেল ইউনিট',
    nameEn: 'Sandhani Sylhet MAG Osmani Medical Unit',
    type: 'voluntary',
    districtBn: 'সিলেট',
    districtEn: 'Sylhet',
    hotline: '0821713005',
    secondaryPhone: '01717085376',
    addressBn: 'ওসমানী মেডিকেল কলেজ হাসপাতাল, কাজলশাহ, সিলেট',
    addressEn: 'Osmani Medical College Hospital, Kajolshah, Sylhet',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'সিলেট বিভাগের প্রধান রেফারেল হাসপাতালের রক্ত ব্যাংক।',
    notesEn: 'Leading blood donor desk in Sylhet division.',
  },
  {
    id: 'sandhani-kmch',
    nameBn: 'সন্ধানী খুলনা মেডিকেল কলেজ ইউনিট',
    nameEn: 'Sandhani Khulna Medical College Unit',
    type: 'voluntary',
    districtBn: 'খুলনা',
    districtEn: 'Khulna',
    hotline: '041761509',
    secondaryPhone: '01718294726',
    addressBn: 'খুলনা মেডিকেল কলেজ হাসপাতাল, বয়রা, খুলনা',
    addressEn: 'Khulna Medical College Hospital, Boyra, Khulna',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'দক্ষিণাঞ্চলের রোগীদের জরুরি রক্ত সহায়তায় নিয়োজিত।',
    notesEn: '24/7 emergency blood support for southern districts.',
  },
  {
    id: 'sandhani-sbmch',
    nameBn: 'সন্ধানী বরিশাল শের-ই-বাংলা মেডিকেল ইউনিট',
    nameEn: 'Sandhani Barishal Sher-e-Bangla Medical Unit',
    type: 'voluntary',
    districtBn: 'বরিশাল',
    districtEn: 'Barishal',
    hotline: '0431217354',
    secondaryPhone: '01719385621',
    addressBn: 'শেবাচিম হাসপাতাল চত্বর, বান্দ রোড, বরিশাল',
    addressEn: 'SBMCH Hospital Compound, Band Road, Barishal',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'বরিশাল ও উপকূলীয় অঞ্চলের একমাত্র সরকারি মেডিকেল রক্ত সেবা।',
    notesEn: 'Vital blood center for coastal and Barishal division patients.',
  },
  {
    id: 'sandhani-rpmch',
    nameBn: 'সন্ধানী রংপুর মেডিকেল কলেজ ইউনিট',
    nameEn: 'Sandhani Rangpur Medical College Unit',
    type: 'voluntary',
    districtBn: 'রংপুর',
    districtEn: 'Rangpur',
    hotline: '052162234',
    secondaryPhone: '01714859231',
    addressBn: 'রংপুর মেডিকেল কলেজ হাসপাতাল, জেল রোড, রংপুর',
    addressEn: 'Rangpur Medical College Hospital, Jail Road, Rangpur',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'উত্তরবঙ্গের তিস্তা অববাহিকার আট জেলার প্রধান রক্ত সাহায্য কেন্দ্র।',
    notesEn: 'Central emergency blood hub for 8 northern districts.',
  },
  {
    id: 'sandhani-mmch',
    nameBn: 'সন্ধানী ময়মনসিংহ মেডিকেল কলেজ ইউনিট',
    nameEn: 'Sandhani Mymensingh Medical College Unit',
    type: 'voluntary',
    districtBn: 'ময়মনসিংহ',
    districtEn: 'Mymensingh',
    hotline: '09166063',
    secondaryPhone: '01712957143',
    addressBn: 'ময়মনসিংহ মেডিকেল কলেজ হাসপাতাল চত্বর, চরপাড়া, ময়মনসিংহ',
    addressEn: 'Mymensingh Medical College Hospital, Charpara, Mymensingh',
    operatingHoursBn: '২৪ ঘণ্টা খোলা',
    operatingHoursEn: '24 Hours Open',
    bloodGroupsAvailable: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    isVerified: true,
    notesBn: 'ময়মনসিংহ, জামালপুর, শেরপুর ও নেত্রকোণা অঞ্চলের সার্বক্ষণিক রক্ত সেবা।',
    notesEn: 'Serving Greater Mymensingh division with round-the-clock emergency blood.',
  },
];

// PUBLIC HOSPITAL ICU/CCU EMERGENCY DESKS
export interface PublicHospitalIcuDesk {
  id: string;
  hospitalNameBn: string;
  hospitalNameEn: string;
  divisionBn: string;
  divisionEn: string;
  districtBn: string;
  districtEn: string;
  icuBedCapacity: number;
  ccuBedCapacity: number;
  nicuBedCapacity: number;
  icuHotline: string;
  directorateHotline: string;
  hasCentralOxygen: boolean;
  notesBn: string;
  notesEn: string;
}

export const PUBLIC_ICU_DIRECTORY: PublicHospitalIcuDesk[] = [
  {
    id: 'bsmmu-dhaka',
    hospitalNameBn: 'বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (BSMMU / PG Hospital)',
    hospitalNameEn: 'Bangabandhu Sheikh Mujib Medical University (BSMMU)',
    divisionBn: 'ঢাকা',
    divisionEn: 'Dhaka',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    icuBedCapacity: 40,
    ccuBedCapacity: 25,
    nicuBedCapacity: 20,
    icuHotline: '0255165606',
    directorateHotline: '0255165600',
    hasCentralOxygen: true,
    notesBn: 'সুপার স্পেশালাইজড হাসপাতাল ভবনে দেশের সর্বাধুনিক আইসিইউ ও সেন্ট্রাল মনিটরিং বিদ্যমান।',
    notesEn: 'State of the art critical care unit at Super Specialized Hospital block.',
  },
  {
    id: 'dmc-dhaka',
    hospitalNameBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH 1 & 2)',
    hospitalNameEn: 'Dhaka Medical College Hospital (DMCH)',
    divisionBn: 'ঢাকা',
    divisionEn: 'Dhaka',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    icuBedCapacity: 50,
    ccuBedCapacity: 30,
    nicuBedCapacity: 35,
    icuHotline: '0255165001',
    directorateHotline: '0255165088',
    hasCentralOxygen: true,
    notesBn: 'ডিএমসিএইচ-২ নতুন ভবনে সার্বক্ষণিক সরকারি আইসিইউ ও বার্ন অ্যান্ড প্লাস্টিক সার্জারি ইউনিট সংযুক্ত।',
    notesEn: 'Major public emergency referral center with comprehensive critical care facilities.',
  },
  {
    id: 'kurmitola-dhaka',
    hospitalNameBn: 'কুর্মিটোলা জেনারেল হাসপাতাল',
    hospitalNameEn: 'Kurmitola General Hospital',
    divisionBn: 'ঢাকা',
    divisionEn: 'Dhaka',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    icuBedCapacity: 28,
    ccuBedCapacity: 16,
    nicuBedCapacity: 12,
    icuHotline: '0255067101',
    directorateHotline: '0255067105',
    hasCentralOxygen: true,
    notesBn: 'উত্তরা ও এয়ারপোর্ট সংলগ্ন আধুনিক আইসোলেশন ও নিবিড় পরিচর্যাকেন্দ্র।',
    notesEn: 'Modern critical care facility adjacent to Dhaka Airport & Uttara.',
  },
  {
    id: 'cmch-chattogram',
    hospitalNameBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (CMCH)',
    hospitalNameEn: 'Chattogram Medical College Hospital (CMCH)',
    divisionBn: 'চট্টগ্রাম',
    divisionEn: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    districtEn: 'Chattogram',
    icuBedCapacity: 32,
    ccuBedCapacity: 20,
    nicuBedCapacity: 18,
    icuHotline: '031616871',
    directorateHotline: '031616875',
    hasCentralOxygen: true,
    notesBn: 'চট্টগ্রাম বিভাগের প্রধান বিশেষায়িত নিবিড় পরিচর্যা কেন্দ্র।',
    notesEn: 'Apex government intensive care unit in Chattogram division.',
  },
  {
    id: 'rmch-rajshahi',
    hospitalNameBn: 'রাজশাহী মেডিকেল কলেজ হাসপাতাল (RMCH)',
    hospitalNameEn: 'Rajshahi Medical College Hospital (RMCH)',
    divisionBn: 'রাজশাহী',
    divisionEn: 'Rajshahi',
    districtBn: 'রাজশাহী',
    districtEn: 'Rajshahi',
    icuBedCapacity: 25,
    ccuBedCapacity: 16,
    nicuBedCapacity: 14,
    icuHotline: '0721772150',
    directorateHotline: '0721772155',
    hasCentralOxygen: true,
    notesBn: 'উত্তরবঙ্গের বৃহত্তম সরকারি আইসিইউ ও সিসিইউ সেবা কেন্দ্র।',
    notesEn: 'Largest government intensive care and coronary facility in northern zone.',
  },
  {
    id: 'somch-sylhet',
    hospitalNameBn: 'সিলেট এম.এ.জি. ওসমানী মেডিকেল কলেজ হাসপাতাল',
    hospitalNameEn: 'Sylhet MAG Osmani Medical College Hospital',
    divisionBn: 'সিলেট',
    divisionEn: 'Sylhet',
    districtBn: 'সিলেট',
    districtEn: 'Sylhet',
    icuBedCapacity: 20,
    ccuBedCapacity: 14,
    nicuBedCapacity: 12,
    icuHotline: '0821713005',
    directorateHotline: '0821713009',
    hasCentralOxygen: true,
    notesBn: 'সিলেট অঞ্চলের প্রধান রেফারেল হাসপাতাল। লিকুইড অক্সিজেন প্ল্যান্ট সমৃদ্ধ।',
    notesEn: 'Equipped with dedicated liquid medical oxygen plants and 24/7 critical desk.',
  },
  {
    id: 'kmch-khulna',
    hospitalNameBn: 'খুলনা মেডিকেল কলেজ হাসপাতাল (KMCH)',
    hospitalNameEn: 'Khulna Medical College Hospital (KMCH)',
    divisionBn: 'খুলনা',
    divisionEn: 'Khulna',
    districtBn: 'খুলনা',
    districtEn: 'Khulna',
    icuBedCapacity: 20,
    ccuBedCapacity: 12,
    nicuBedCapacity: 10,
    icuHotline: '041761509',
    directorateHotline: '041761512',
    hasCentralOxygen: true,
    notesBn: 'খুলনা বিভাগের কেন্দ্রীয় রেফারেল আইসিইউ ইউনিট।',
    notesEn: 'Central intensive care division for South-Western Bangladesh.',
  },
  {
    id: 'sbmch-barishal',
    hospitalNameBn: 'বরিশাল শের-ই-বাংলা মেডিকেল কলেজ হাসপাতাল',
    hospitalNameEn: 'Barishal Sher-e-Bangla Medical College Hospital (SBMCH)',
    divisionBn: 'বরিশাল',
    divisionEn: 'Barishal',
    districtBn: 'বরিশাল',
    districtEn: 'Barishal',
    icuBedCapacity: 18,
    ccuBedCapacity: 10,
    nicuBedCapacity: 10,
    icuHotline: '0431217354',
    directorateHotline: '0431217360',
    hasCentralOxygen: true,
    notesBn: 'দক্ষিণাঞ্চলের উপকূলীয় জেলাসমূহের একমাত্র তৃতীয় স্তরের নিবিড় পরিচর্যা কেন্দ্র।',
    notesEn: 'Tertiary-level critical care unit serving the coastal delta.',
  },
  {
    id: 'rpmch-rangpur',
    hospitalNameBn: 'রংপুর মেডিকেল কলেজ হাসপাতাল (RPMCH)',
    hospitalNameEn: 'Rangpur Medical College Hospital (RPMCH)',
    divisionBn: 'রংপুর',
    divisionEn: 'Rangpur',
    districtBn: 'রংপুর',
    districtEn: 'Rangpur',
    icuBedCapacity: 20,
    ccuBedCapacity: 12,
    nicuBedCapacity: 12,
    icuHotline: '052162234',
    directorateHotline: '052162238',
    hasCentralOxygen: true,
    notesBn: 'রংপুর বিভাগের ৮ জেলার প্রধান জরুরি নিবিড় পর্যবেক্ষণ ও ভেন্টিলেটর সাপোর্ট।',
    notesEn: 'Central government mechanical ventilator support desk for Rangpur division.',
  },
  {
    id: 'mmch-mymensingh',
    hospitalNameBn: 'ময়মনসিংহ মেডিকেল কলেজ হাসপাতাল (MMCH)',
    hospitalNameEn: 'Mymensingh Medical College Hospital (MMCH)',
    divisionBn: 'ময়মনসিংহ',
    divisionEn: 'Mymensingh',
    districtBn: 'ময়মনসিংহ',
    districtEn: 'Mymensingh',
    icuBedCapacity: 24,
    ccuBedCapacity: 14,
    nicuBedCapacity: 16,
    icuHotline: '09166063',
    directorateHotline: '09166068',
    hasCentralOxygen: true,
    notesBn: 'বৃহত্তর ময়মনসিংহের ১০০০ শয্যার হাসপাতালের কেন্দ্রীয় আইসিইউ কমপ্লেক্স।',
    notesEn: 'Primary intensive care complex serving 4 north-central districts.',
  },
];

// 24/7 MEDICAL OXYGEN CYLINDER PROVIDERS
export interface MedicalOxygenProvider {
  id: string;
  companyNameBn: string;
  companyNameEn: string;
  districtBn: string;
  districtEn: string;
  hotline: string;
  isHomeDelivery: boolean;
  cylinderSizes: string[];
  depositAmountBn: string;
  depositAmountEn: string;
  refillCostBn: string;
  refillCostEn: string;
}

export const MEDICAL_OXYGEN_PROVIDERS: MedicalOxygenProvider[] = [
  {
    id: 'linde-bangladesh',
    companyNameBn: 'লিন্ডে বাংলাদেশ (Linde Bangladesh - সরকারি অনুমোদিত প্রস্তুতকারক)',
    companyNameEn: 'Linde Bangladesh Ltd. (Official Medical Gas)',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '028870100',
    isHomeDelivery: true,
    cylinderSizes: ['1.4 m³ (ছোট)', '6.8 m³ (বড় জুম্বো)'],
    depositAmountBn: '১০,০০০ - ১২,০০০ টাকা (ফেরতযোগ্য)',
    depositAmountEn: '10,000 - 12,000 BDT (Refundable)',
    refillCostBn: '৬৫০ - ৮০০ টাকা (সাইজভেদে)',
    refillCostEn: '650 - 800 BDT (depending on size)',
  },
  {
    id: 'spectra-oxygen',
    companyNameBn: 'স্পেক্ট্রা অক্সিজেন লিমিটেড (Spectra Medical Gases)',
    companyNameEn: 'Spectra Oxygen Limited',
    districtBn: 'ঢাকা',
    districtEn: 'Dhaka',
    hotline: '01713009586',
    isHomeDelivery: true,
    cylinderSizes: ['1.4 m³', '6.8 m³'],
    depositAmountBn: '৮,০০০ - ১০,০০০ টাকা (ফেরতযোগ্য)',
    depositAmountEn: '8,000 - 10,000 BDT (Refundable)',
    refillCostBn: '৬০০ - ৭৫০ টাকা',
    refillCostEn: '600 - 750 BDT',
  },
  {
    id: 'islam-oxygen',
    companyNameBn: 'ইসলাম অক্সিজেন লিমিটেড (চট্টগ্রাম ও জাতীয় সরবরাহ)',
    companyNameEn: 'Islam Oxygen Limited (Chittagong & National)',
    districtBn: 'চট্টগ্রাম',
    districtEn: 'Chattogram',
    hotline: '01819318855',
    isHomeDelivery: true,
    cylinderSizes: ['1.4 m³', '6.8 m³', 'মিনি পোর্টেবল'],
    depositAmountBn: '৮,০০০ টাকা (ফেরতযোগ্য)',
    depositAmountEn: '8,000 BDT (Refundable)',
    refillCostBn: '৫৫০ - ৭০০ টাকা',
    refillCostEn: '550 - 700 BDT',
  },
  {
    id: 'north-oxygen-rajshahi',
    companyNameBn: 'নর্থ বেঙ্গল মেডিকেল অক্সিজেন সার্ভিস',
    companyNameEn: 'North Bengal Medical Oxygen Service',
    districtBn: 'রাজশাহী',
    districtEn: 'Rajshahi',
    hotline: '01712493821',
    isHomeDelivery: true,
    cylinderSizes: ['1.4 m³', '6.8 m³'],
    depositAmountBn: '৭,৫০০ টাকা',
    depositAmountEn: '7,500 BDT',
    refillCostBn: '৫০০ - ৬৫০ টাকা',
    refillCostEn: '500 - 650 BDT',
  },
];

// ============================================================================
// 4. UNIVERSAL PENSION SCHEME (U-PENSION) DATA & RULES
// ============================================================================

export interface UniversalPensionScheme {
  id: 'probash' | 'progoti' | 'surokkha' | 'samata';
  nameBn: string;
  nameEn: string;
  targetGroupBn: string;
  targetGroupEn: string;
  monthlyTiers: number[];
  eligibilityAgeMin: number;
  eligibilityAgeMax: number;
  pensionStartAge: number;
  hasGovernmentSubsidy: boolean;
  governmentSubsidyAmount?: number; // e.g. 500 BDT in Samata
  featuresBn: string[];
  featuresEn: string[];
}

export const UNIVERSAL_PENSION_SCHEMES: UniversalPensionScheme[] = [
  {
    id: 'probash',
    nameBn: 'প্রবাস স্কিম (প্রবাসী বাংলাদেশি)',
    nameEn: 'Probash Scheme (Expatriate Citizens)',
    targetGroupBn: 'বিদেশে কর্মরত বা বসবাসকারী বাংলাদেশি নাগরিক (বৈদেশিক মুদ্রায় জমাদান)',
    targetGroupEn: 'Bangladeshi expatriates working or residing abroad (deposited in foreign exchange)',
    monthlyTiers: [2000, 5000, 10000],
    eligibilityAgeMin: 18,
    eligibilityAgeMax: 50,
    pensionStartAge: 60,
    hasGovernmentSubsidy: false,
    featuresBn: [
      'বৈদেশিক মুদ্রায় কিস্তি জমা দিয়ে দেশে ফিরে এলে সমপরিমাণ দেশীয় মুদ্রায় বা বৈদেশিক মুদ্রায় পেনশনের সুবিধা।',
      'প্রবাস থেকে বৈধ ব্যাংকিং চ্যানেল বা ক্রেডিট/ডেবিট কার্ডের মাধ্যমে সরাসরি জমাদান।',
      'পেনশনারের মৃত্যুর পর ৭৫ বছর বয়স পর্যন্ত তার মনোনীত নমিনি আজীবন পেনশন পাবেন।',
    ],
    featuresEn: [
      'Contribute in foreign currency; repatriate or receive guaranteed pension in BDT or FX upon return.',
      'Deposit directly via formal banking channels, Visa/MasterCard, or digital wallets.',
      'Nominee receives full lifetime pension up to age 75 in event of pensioner demise.',
    ],
  },
  {
    id: 'progoti',
    nameBn: 'প্রগতি স্কিম (বেসরকারি চাকরিজীবী)',
    nameEn: 'Progoti Scheme (Private Sector Employees)',
    targetGroupBn: 'বেসরকারি প্রতিষ্ঠান বা কোম্পানিতে কর্মরত কর্মকর্তা-কর্মচারী',
    targetGroupEn: 'Salaried officers and staff working in private sector corporations or NGOs',
    monthlyTiers: [2000, 3000, 5000, 10000],
    eligibilityAgeMin: 18,
    eligibilityAgeMax: 50,
    pensionStartAge: 60,
    hasGovernmentSubsidy: false,
    featuresBn: [
      'বেসরকারি চাকরিজীবীদের জন্য শতভাগ নিরাপদ রাষ্ট্রীয় সামাজিক সুরক্ষা ব্যবস্থা।',
      'প্রতিষ্ঠান চাইলে অর্ধেক কিস্তি (৫০%) এবং কর্মচারী নিজে বাকি অর্ধেক (৫০%) বহন করতে পারে।',
      'জমা করা অর্থের ওপর অর্জিত মুনাফা সম্পূর্ণ আয়করমুক্ত (Tax Free Investment)।',
    ],
    featuresEn: [
      '100% sovereign-guaranteed pension security for private sector workforce.',
      'Employer can optionally co-fund 50% and employee provides 50%.',
      'Accumulated returns and final pension are entirely tax-exempt under Income Tax Act.',
    ],
  },
  {
    id: 'surokkha',
    nameBn: 'সুরক্ষা স্কিম (স্বকর্মজীবী ও অনানুষ্ঠানিক খাত)',
    nameEn: 'Surokkha Scheme (Informal & Self-Employed)',
    targetGroupBn: 'কৃষক, শ্রমিক, কামার, কুমার, জেলে, তাঁতি, ব্যবসায়ী, ফ্রিল্যান্সার ও স্বকর্মজীবী নাগরিক',
    targetGroupEn: 'Farmers, day-laborers, artisans, fishermen, transport workers, and freelancers',
    monthlyTiers: [1000, 2000, 3000, 5000],
    eligibilityAgeMin: 18,
    eligibilityAgeMax: 50,
    pensionStartAge: 60,
    hasGovernmentSubsidy: false,
    featuresBn: [
      'যেকোনো অনানুষ্ঠানিক পেশার নাগরিক নিজের আয়ের সামর্থ্য অনুযায়ী কিস্তি নির্ধারণ করতে পারেন।',
      'মোবাইল ফিন্যান্সিয়াল সার্ভিস (বিকাশ, নগদ, রকেট) বা ব্যাংকের মাধ্যমে সহজে কিস্তি জমা।',
      'জরুরি প্রয়োজনে পেনশনে জমাকৃত মূল পরিমাণের সর্বোচ্চ ৫০% ঋণ হিসেবে নেওয়ার সুযোগ।',
    ],
    featuresEn: [
      'Tailored for informal economy participants with flexible deposit tiers.',
      'Simple monthly installments via bKash, Nagad, Rocket, or designated banks.',
      'Option to borrow up to 50% of self-deposited funds as loan for emergencies.',
    ],
  },
  {
    id: 'samata',
    nameBn: 'সমতা স্কিম (দরিদ্র ও নিম্ন আয়ের নাগরিক)',
    nameEn: 'Samata Scheme (Low-Income Citizens)',
    targetGroupBn: 'দারিদ্র্যসীমার নিচে বসবাসরত স্বল্প আয়ের জনগোষ্ঠী (বার্ষিক আয় অনূর্ধ্ব ৫০,০০০ টাকা)',
    targetGroupEn: 'Low-income citizens below statutory poverty threshold (annual income <= 50,000 BDT)',
    monthlyTiers: [1000], // 500 citizen + 500 govt
    eligibilityAgeMin: 18,
    eligibilityAgeMax: 50,
    pensionStartAge: 60,
    hasGovernmentSubsidy: true,
    governmentSubsidyAmount: 500,
    featuresBn: [
      'নাগরিক নিজে জমা দেবেন মাসিক ৫০০ টাকা, আর বাকি ৫০০ টাকা সরাসরি বাংলাদেশ সরকার অনুদান হিসেবে প্রদান করবে (মোট ১,০০০ টাকা জমা হবে)।',
      '৬০ বছর বয়স পূর্ণ হলে ন্যূনতম ১৫,৩০২ টাকা থেকে শুরু করে ৬২,০০০+ টাকা পর্যন্ত আজীবন মাসিক পেনশন।',
      'নিম্ন আয়ের পরিবারের শেষ বয়সের একমাত্র রাষ্ট্রীয় সুরক্ষা চাবিকাঠি।',
    ],
    featuresEn: [
      'Citizen pays 500 BDT/month; Government matches with 500 BDT subsidy (total 1,000 BDT credited).',
      'Guaranteed lifelong monthly pension ranging from 15,302 BDT upwards after age 60.',
      'Sovereign safety net against elder poverty for disadvantaged families.',
    ],
  },
];

// Calculation Function for Universal Pension
export const calculatePensionEstimate = (
  joiningAge: number,
  monthlyDeposit: number,
  schemeId: string
): {
  yearsOfContribution: number;
  totalSelfDeposit: number;
  totalGovtSubsidy: number;
  expectedMonthlyPension: number;
} => {
  const safeAge = Math.max(18, Math.min(50, joiningAge));
  const years = 60 - safeAge;
  const isSamata = schemeId === 'samata';
  const effectiveDeposit = isSamata ? 1000 : monthlyDeposit;
  const selfMonthly = isSamata ? 500 : monthlyDeposit;
  const govtMonthly = isSamata ? 500 : 0;

  const totalSelfDeposit = selfMonthly * 12 * years;
  const totalGovtSubsidy = govtMonthly * 12 * years;

  // National Pension Authority compound schedule formula approximation (~8% annual yield factor)
  const factor = (Math.pow(1 + 0.08, years) - 1) / 0.08;
  const totalCorpus = effectiveDeposit * 12 * factor;
  const expectedMonthlyPension = Math.round(((totalCorpus * 0.08) / 12) * 1.35);

  return {
    yearsOfContribution: years,
    totalSelfDeposit,
    totalGovtSubsidy,
    expectedMonthlyPension: Math.max(1500, expectedMonthlyPension),
  };
};

// ============================================================================
// 5. LAND MUTATION (ই-নামজারি) STATUTORY FEES & LD TAX SLABS
// ============================================================================

export const STATUTORY_LAND_MUTATION_FEES = {
  totalFee: 1170,
  breakdown: [
    {
      code: 'court-fee',
      titleBn: 'কোর্ট ফি (আবেদন দাখিলকালে প্রদেয়)',
      titleEn: 'Court Fee (payable upon initial online submission)',
      amount: 20,
      paymentStageBn: 'আবেদন দাখিলকালে',
      paymentStageEn: 'At initial application submission',
      legalBasisBn: 'ভূমি মন্ত্রণালয় গেজেট ধারা ৩(ক)',
      legalBasisEn: 'Land Ministry Gazette Section 3(a)',
    },
    {
      code: 'notice-fee',
      titleBn: 'নোটিশ জারি ফি (আবেদন দাখিলকালে প্রদেয়)',
      titleEn: 'Notice Issuance Process Fee',
      amount: 50,
      paymentStageBn: 'আবেদন দাখিলকালে',
      paymentStageEn: 'At initial application submission',
      legalBasisBn: 'ভূমি সংস্কার বোর্ড বিধিমালা',
      legalBasisEn: 'Land Reforms Board Rules',
    },
    {
      code: 'dcr-fee',
      titleBn: 'রেকর্ড সংশোধন ও ডিসিআর (DCR) ফি',
      titleEn: 'Record Correction & Duplicate Carbon Receipt (DCR) Fee',
      amount: 1000,
      paymentStageBn: 'নামজারি প্রস্তাব অনুমোদনের পর',
      paymentStageEn: 'After AC Land approval of mutation proposal',
      legalBasisBn: 'অর্থ মন্ত্রণালয় ও ভূমি মন্ত্রণালয় যৌথ পরিপত্র',
      legalBasisEn: 'Joint Ministry circular',
    },
    {
      code: 'khatian-fee',
      titleBn: 'খতিয়ান সরবরাহ ফি',
      titleEn: 'Khatian Delivery & Delivery Copy Fee',
      amount: 100,
      paymentStageBn: 'নামজারি অনুমোদনের পর খতিয়ান সংগ্রহের সময়',
      paymentStageEn: 'At final khatian download/collection stage',
      legalBasisBn: 'ই-নামজারি বিধিমালা',
      legalBasisEn: 'e-Namjari Regulations',
    },
  ],
  warningNoticeBn: 'সতর্কতা: সরকার নির্ধারিত মোট ফি ১,১৭০ টাকা। এর অতিরিক্ত কোনো টাকা সহকারী কমিশনার (ভূমি) অফিস, ইউনিয়ন ভূমি অফিস বা কোনো মধ্যস্বত্বভোগী/দালালকে প্রদান করা সম্পূর্ণ বেআইনি ও দণ্ডনীয় অপরাধ। সকল ফি অনলাইন পোর্টাল (land.gov.bd / mutation.land.gov.bd) বা মোবাইল ফিন্যান্সিয়াল সার্ভিসে (বিকাশ, রকেট, নগদ) ই-চালানের মাধ্যমে প্রদান করতে হয়।',
  warningNoticeEn: 'Warning: Total statutory fee is 1,170 BDT strictly. Demanding extra money by AC Land offices, Union Land offices, or middlemen is an illegal offense. Always pay via land.gov.bd e-Challan.',
};

// LAND DEVELOPMENT TAX (LD TAX / ভূমি উন্নয়ন কর) SLABS
export interface LandTaxSlab {
  type: 'agricultural' | 'residential_rural' | 'residential_urban' | 'commercial';
  categoryTitleBn: string;
  categoryTitleEn: string;
  exemptionRuleBn: string;
  exemptionRuleEn: string;
  rateDescriptionBn: string;
  rateDescriptionEn: string;
  ratePerDecimal: number; // in BDT per decimal (শতাংশ)
}

export const LAND_DEVELOPMENT_TAX_SLABS: LandTaxSlab[] = [
  {
    type: 'agricultural',
    categoryTitleBn: 'কৃষি জমি (২৫ বিঘা / ৮২৫ শতাংশ পর্যন্ত করমুক্ত)',
    categoryTitleEn: 'Agricultural Land (Exempt up to 25 Bigha / 825 Decimals)',
    exemptionRuleBn: '২৫ বিঘা পর্যন্ত হোল্ডিংয়ে কোনো বার্ষিক কর নেই; শুধু প্রতীকী দাখিলা নবায়ন ফি ১০ টাকা প্রযোজ্য।',
    exemptionRuleEn: 'Zero land tax up to 25 Bigha holding; only nominal 10 BDT dakhila renewal fee applies.',
    rateDescriptionBn: '২৫ বিঘার ঊর্ধ্বে প্রতি শতাংশে ৫০ পয়সা হারে কর প্রযোজ্য।',
    rateDescriptionEn: '0.50 BDT per decimal for holding exceeding 25 bighas.',
    ratePerDecimal: 0.5,
  },
  {
    type: 'residential_rural',
    categoryTitleBn: 'আবাসিক জমি (ইউনিয়ন / পল্লী এলাকা)',
    categoryTitleEn: 'Residential Land (Rural / Union Parishad Areas)',
    exemptionRuleBn: 'কোনো হোল্ডিংয়ে নূন্যতম কর ২০ টাকা।',
    exemptionRuleEn: 'Minimum holding tax 20 BDT.',
    rateDescriptionBn: 'প্রতি শতাংশে বার্ষিক ৩ টাকা।',
    rateDescriptionEn: '3 BDT per decimal annually.',
    ratePerDecimal: 3.0,
  },
  {
    type: 'residential_urban',
    categoryTitleBn: 'আবাসিক জমি (পৌরসভা ও সিটি কর্পোরেশন এলাকা)',
    categoryTitleEn: 'Residential Land (Municipal & City Corporation Areas)',
    exemptionRuleBn: 'নূন্যতম হোল্ডিং কর ৫০ টাকা।',
    exemptionRuleEn: 'Minimum holding tax 50 BDT.',
    rateDescriptionBn: 'প্রতি শতাংশে বার্ষিক ২২ থেকে ৫০ টাকা (এলাকাভেদে)।',
    rateDescriptionEn: '22 to 50 BDT per decimal depending on municipal zone.',
    ratePerDecimal: 25.0,
  },
  {
    type: 'commercial',
    categoryTitleBn: 'বাণিজ্যিক ও শিল্প জমি (কল-কারখানা, দোকানপাট ও ব্যবসা প্রতিষ্ঠান)',
    categoryTitleEn: 'Commercial & Industrial Land (Offices, Mills & Commercial plots)',
    exemptionRuleBn: 'কোনো প্রকার কর অব্যাহতি প্রযোজ্য নয়।',
    exemptionRuleEn: 'No exemptions allowed for profit-generating land.',
    rateDescriptionBn: 'প্রতি শতাংশে বার্ষিক ১৫০ থেকে ৩০০ টাকা (সিটি কর্পোরেশন ভেদে)।',
    rateDescriptionEn: '150 to 300 BDT per decimal depending on industrial zoning.',
    ratePerDecimal: 180.0,
  },
];

// ============================================================================
// 6. ELECTRICITY SLAB & TARIFF CALCULATORS (BERC / UTILITY COMPANIES)
// ============================================================================

export interface ElectricityDistributor {
  id: 'dpdc' | 'desco' | 'nesco' | 'breb' | 'bpdb' | 'wzpdcl';
  nameBn: string;
  nameEn: string;
  coverageAreaBn: string;
  coverageAreaEn: string;
  fixedDemandChargePerKw: number; // usually 35 to 42 BDT per KW sanctioned load
  meterRentPostpaid: number; // 40 BDT/month
  vatPercentage: number; // 5%
}

export const ELECTRICITY_DISTRIBUTORS: ElectricityDistributor[] = [
  {
    id: 'dpdc',
    nameBn: 'ডিপিডিসি (ঢাকা পাওয়ার ডিস্ট্রিবিউশন কোম্পানি)',
    nameEn: 'DPDC (Dhaka Power Distribution Company)',
    coverageAreaBn: 'ঢাকা দক্ষিণ ও নারায়ণগঞ্জ সিটি কর্পোরেশন এলাকা',
    coverageAreaEn: 'Dhaka South & Narayanganj City zones',
    fixedDemandChargePerKw: 35,
    meterRentPostpaid: 40,
    vatPercentage: 5,
  },
  {
    id: 'desco',
    nameBn: 'ডেসকো (ঢাকা ইলেকট্রিক সাপ্লাই কোম্পানি)',
    nameEn: 'DESCO (Dhaka Electric Supply Company)',
    coverageAreaBn: 'ঢাকা উত্তর (মিরপুর, উত্তরা, গুলশান, বনানী, বারিধারা, বাড্ডা)',
    coverageAreaEn: 'Dhaka North (Mirpur, Uttara, Gulshan, Banani, Baridhara)',
    fixedDemandChargePerKw: 35,
    meterRentPostpaid: 40,
    vatPercentage: 5,
  },
  {
    id: 'nesco',
    nameBn: 'নেসকো (নর্দান ইলেকট্রিসিটি সাপ্লাই কোম্পানি)',
    nameEn: 'NESCO (Northern Electricity Supply Company)',
    coverageAreaBn: 'রাজশাহী ও রংপুর বিভাগের ১৬টি জেলা শহর ও পৌরসভা',
    coverageAreaEn: '16 Urban Districts in Rajshahi & Rangpur divisions',
    fixedDemandChargePerKw: 35,
    meterRentPostpaid: 40,
    vatPercentage: 5,
  },
  {
    id: 'breb',
    nameBn: 'পল্লী বিদ্যুতায়ন বোর্ড (BREB / পল্লী বিদ্যুৎ সমিতি)',
    nameEn: 'BREB (Bangladesh Rural Electrification Board)',
    coverageAreaBn: 'সারা দেশের সকল উপজেলা ও গ্রামাঞ্চল (৮০টি পল্লী বিদ্যুৎ সমিতি)',
    coverageAreaEn: 'All Upazilas and rural territories across 80 Palli Bidyut Samities',
    fixedDemandChargePerKw: 35,
    meterRentPostpaid: 40,
    vatPercentage: 5,
  },
  {
    id: 'bpdb',
    nameBn: 'বিপিডিবি (বাংলাদেশ বিদ্যুৎ উন্নয়ন বোর্ড)',
    nameEn: 'BPDB (Bangladesh Power Development Board)',
    coverageAreaBn: 'ময়মনসিংহ, সিলেট, চট্টগ্রাম ও কুমিল্লা শহরের কিছু অংশ',
    coverageAreaEn: 'Mymensingh, Sylhet, Chattogram and parts of Cumilla urban areas',
    fixedDemandChargePerKw: 35,
    meterRentPostpaid: 40,
    vatPercentage: 5,
  },
  {
    id: 'wzpdcl',
    nameBn: 'ওজোপাডিকো (ওয়েস্ট জোন পাওয়ার ডিস্ট্রিবিউশন কোম্পানি)',
    nameEn: 'WZPDCL (West Zone Power Distribution Company)',
    coverageAreaBn: 'খুলনা ও বরিশাল বিভাগের ২১টি জেলা ও ২০টি পৌরসভা',
    coverageAreaEn: '21 Districts & 20 Municipalities in Khulna & Barishal divisions',
    fixedDemandChargePerKw: 35,
    meterRentPostpaid: 40,
    vatPercentage: 5,
  },
];

// BERC RESIDENTIAL TARIFF SLABS (Class LT-A: Domestic)
export interface ResidentialSlab {
  slabId: string;
  nameBn: string;
  nameEn: string;
  minUnits: number;
  maxUnits: number | null; // null for above 600
  ratePerUnit: number; // in BDT
}

export const RESIDENTIAL_ELECTRICITY_SLABS: ResidentialSlab[] = [
  {
    slabId: 'lifeline',
    nameBn: 'লাইফলাইন স্ল্যাব (০ থেকে ৫০ ইউনিট পর্যন্ত)',
    nameEn: 'Lifeline Slab (0 to 50 Units)',
    minUnits: 0,
    maxUnits: 50,
    ratePerUnit: 4.63,
  },
  {
    slabId: 'slab-1',
    nameBn: '১ম ধাপ (১ থেকে ৭৫ ইউনিট)',
    nameEn: '1st Step (1 to 75 Units)',
    minUnits: 1,
    maxUnits: 75,
    ratePerUnit: 5.26,
  },
  {
    slabId: 'slab-2',
    nameBn: '২য় ধাপ (৭৬ থেকে ২০০ ইউনিট)',
    nameEn: '2nd Step (76 to 200 Units)',
    minUnits: 76,
    maxUnits: 200,
    ratePerUnit: 7.20,
  },
  {
    slabId: 'slab-3',
    nameBn: '৩য় ধাপ (২০১ থেকে ৩০০ ইউনিট)',
    nameEn: '3rd Step (201 to 300 Units)',
    minUnits: 201,
    maxUnits: 300,
    ratePerUnit: 7.59,
  },
  {
    slabId: 'slab-4',
    nameBn: '৪র্থ ধাপ (৩০১ থেকে ৪০০ ইউনিট)',
    nameEn: '4th Step (301 to 400 Units)',
    minUnits: 301,
    maxUnits: 400,
    ratePerUnit: 8.02,
  },
  {
    slabId: 'slab-5',
    nameBn: '৫ম ধাপ (৪০১ থেকে ৬০০ ইউনিট)',
    nameEn: '5th Step (401 to 600 Units)',
    minUnits: 401,
    maxUnits: 600,
    ratePerUnit: 12.67,
  },
  {
    slabId: 'slab-6',
    nameBn: '৬ষ্ঠ ধাপ (৬০০ ইউনিটের ঊর্ধ্বে)',
    nameEn: '6th Step (Above 600 Units)',
    minUnits: 601,
    maxUnits: null,
    ratePerUnit: 14.61,
  },
];

// Calculation Function for BERC Domestic Bill
export interface ElectricityBillCalculationResult {
  unitsConsumed: number;
  energyChargeTotal: number;
  slabBreakdown: Array<{
    slabNameBn: string;
    slabNameEn: string;
    unitsInSlab: number;
    ratePerUnit: number;
    slabCost: number;
  }>;
  demandCharge: number;
  meterRent: number;
  subtotal: number;
  vatAmount: number;
  totalPayable: number;
}

export const calculateElectricityBill = (
  units: number,
  sanctionedLoadKw: number = 2,
  isPrepaid: boolean = false
): ElectricityBillCalculationResult => {
  const safeUnits = Math.max(0, Math.floor(units));
  const slabBreakdown: ElectricityBillCalculationResult['slabBreakdown'] = [];
  let energyChargeTotal = 0;

  if (safeUnits <= 50) {
    const cost = safeUnits * 4.63;
    energyChargeTotal += cost;
    slabBreakdown.push({
      slabNameBn: 'লাইফলাইন স্ল্যাব (০-৫০ ইউনিট)',
      slabNameEn: 'Lifeline Slab (0-50 Units)',
      unitsInSlab: safeUnits,
      ratePerUnit: 4.63,
      slabCost: cost,
    });
  } else {
    const steps = [
      { nameBn: '১ম ধাপ (১-৭৫ ইউনিট)', nameEn: 'Step 1 (1-75 Units)', maxInStep: 75, rate: 5.26 },
      { nameBn: '২য় ধাপ (৭৬-২০০ ইউনিট)', nameEn: 'Step 2 (76-200 Units)', maxInStep: 125, rate: 7.20 },
      { nameBn: '৩য় ধাপ (২০১-৩০০ ইউনিট)', nameEn: 'Step 3 (201-300 Units)', maxInStep: 100, rate: 7.59 },
      { nameBn: '৪র্থ ধাপ (৩০১-৪০০ ইউনিট)', nameEn: 'Step 4 (301-400 Units)', maxInStep: 100, rate: 8.02 },
      { nameBn: '৫ম ধাপ (৪০১-৬০০ ইউনিট)', nameEn: 'Step 5 (401-600 Units)', maxInStep: 200, rate: 12.67 },
      { nameBn: '৬ষ্ঠ ধাপ (৬০০+ ইউনিট)', nameEn: 'Step 6 (Above 600 Units)', maxInStep: Infinity, rate: 14.61 },
    ];

    let remaining = safeUnits;
    for (const step of steps) {
      if (remaining <= 0) break;
      const consumedInStep = Math.min(remaining, step.maxInStep);
      const stepCost = consumedInStep * step.rate;
      energyChargeTotal += stepCost;
      slabBreakdown.push({
        slabNameBn: step.nameBn,
        slabNameEn: step.nameEn,
        unitsInSlab: consumedInStep,
        ratePerUnit: step.rate,
        slabCost: stepCost,
      });
      remaining -= consumedInStep;
    }
  }

  const demandCharge = Math.max(1, sanctionedLoadKw) * 35;
  const meterRent = isPrepaid ? 0 : 40;
  const subtotal = energyChargeTotal + demandCharge + meterRent;
  const vatAmount = subtotal * 0.05;
  const totalPayable = Math.round(subtotal + vatAmount);

  return {
    unitsConsumed: safeUnits,
    energyChargeTotal: Math.round(energyChargeTotal * 100) / 100,
    slabBreakdown,
    demandCharge,
    meterRent,
    subtotal: Math.round(subtotal * 100) / 100,
    vatAmount: Math.round(vatAmount * 100) / 100,
    totalPayable,
  };
};
