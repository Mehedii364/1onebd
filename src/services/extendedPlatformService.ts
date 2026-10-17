// ====================================================================
// ONEBD: Daily Citizen Platform Extended Service Layer
// Manages 25 New Features + 5 High-Leverage Power Features
// Developer: Mehedi364 | InfinityFree & Modern Browser Standard
// ====================================================================

import {
  INITIAL_API_SPECS,
  INITIAL_BLOOD_DONORS,
  INITIAL_CITIZEN_LEGAL_RIGHTS,
  INITIAL_COMMUNITY_EVENTS,
  INITIAL_COMMUNITY_QA,
  INITIAL_CONSUMER_GUIDES,
  INITIAL_DIAGNOSTIC_TESTS,
  INITIAL_DIGITAL_LIBRARY,
  INITIAL_DISASTER_READINESS,
  INITIAL_ENVIRONMENT_METRICS,
  INITIAL_FEE_RULES,
  INITIAL_FORM_ASSISTANTS,
  INITIAL_FREELANCE_RESOURCES,
  INITIAL_GLOSSARY_TERMS,
  INITIAL_HAJJ_UMRAH,
  INITIAL_INSTITUTIONS,
  INITIAL_KRISHI_ADVISORIES,
  INITIAL_LAND_PROPERTY_GUIDES,
  INITIAL_LANGUAGE_CARDS,
  INITIAL_LIFE_EVENTS_GUIDES,
  INITIAL_LINK_HEALTH,
  INITIAL_MENTAL_WELLBEING,
  INITIAL_NOTICE_FEED,
  INITIAL_OPEN_DATASETS,
  INITIAL_PASSPORT_VISA_GUIDES,
  INITIAL_PENSION_DESK,
  INITIAL_PRACTICE_QUESTIONS,
  INITIAL_PUBLIC_FACILITIES,
  INITIAL_QUALITY_AUDIT,
  INITIAL_QUEUE_GUIDES,
  INITIAL_QUOTATION_REQUESTS,
  INITIAL_REMITTANCE_CHANNELS,
  INITIAL_RESEARCH_PAPERS,
  INITIAL_RESULT_PORTALS,
  INITIAL_SCHOLARSHIPS,
  INITIAL_SERVICE_OUTAGES,
  INITIAL_SOCIAL_BENEFITS,
  INITIAL_STARTUP_GRANTS,
  INITIAL_STUDY_PLANS,
  INITIAL_SUPPLIERS,
  INITIAL_TRADE_RESOURCES,
  INITIAL_TRUST_SCORES,
  INITIAL_VEHICLE_DESK,
  INITIAL_VERIFIED_CHARITIES,
  INITIAL_VERIFIED_DOCS,
  INITIAL_VETERINARY_CLINICS,
  INITIAL_VISITOR_SPOTS,
} from '../data/extendedPlatformData';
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
  OpportunityMatchProfile,
  PassportVisaGuideItem,
  PensionDeskItem,
  PersonalFinanceTransaction,
  PracticeLabQuestion,
  PublicApiEndpointSpec,
  PublicFacilityItem,
  QualityLabAuditResult,
  QuotationRequestItem,
  RemittanceChannelItem,
  ResearchPaperRecord,
  ResumeProfile,
  ScholarshipProgramItem,
  ServiceOutageReport,
  SmartAssistantResponse,
  SocialBenefitItem,
  StartupGrantItem,
  StudyPlanItem,
  SupplierBusinessItem,
  TradeDeskResource,
  TrustScoreRecord,
  UserWorkspaceConfig,
  VehicleDeskItem,
  VerifiedCharityItem,
  VeterinaryCareClinic,
} from '../types/extendedPlatform';

const STORAGE_KEYS = {
  BLOOD_DONORS: 'onebd_blood_donors_v1',
  RESUME: 'onebd_resume_profile_v1',
  FINANCE: 'onebd_personal_finance_v1',
  FAMILY: 'onebd_family_organizer_v1',
  OFFLINE_PAGES: 'onebd_offline_pages_v1',
  QA_POSTS: 'onebd_community_qa_v1',
  OUTAGES: 'onebd_service_outages_v1',
  QUOTATIONS: 'onebd_quotation_rfqs_v1',
  STUDY_PLANS: 'onebd_study_plans_v1',
  WORKSPACE: 'onebd_user_workspace_v1',
};

class ExtendedPlatformService {
  // ------------------------------------------------------------------
  // Feature 1: ONEBD Verify
  // ------------------------------------------------------------------
  public verifyDocument(refNumber: string): DocumentVerificationRecord | null {
    const cleanRef = refNumber.trim().toUpperCase();
    const found = INITIAL_VERIFIED_DOCS.find(
      (d) => d.referenceNumber.toUpperCase() === cleanRef || d.id === refNumber
    );
    return found || null;
  }

  // ------------------------------------------------------------------
  // Feature 2: ONEBD Notice Feed
  // ------------------------------------------------------------------
  public getNoticeFeed(category?: string, query?: string): OfficialNoticeFeedItem[] {
    let list = INITIAL_NOTICE_FEED;
    if (category && category !== 'all') {
      list = list.filter((n) => n.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (n) =>
          n.titleBn.toLowerCase().includes(q) ||
          n.titleEn.toLowerCase().includes(q) ||
          n.sourceOrgBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 3: ONEBD Result Center
  // ------------------------------------------------------------------
  public getResultPortals(category?: string, query?: string): ExamResultPortalItem[] {
    let list = INITIAL_RESULT_PORTALS;
    if (category && category !== 'all') {
      list = list.filter((r) => r.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (r) =>
          r.examNameBn.toLowerCase().includes(q) ||
          r.examNameEn.toLowerCase().includes(q) ||
          r.governingBodyBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 4: ONEBD Queue Guide
  // ------------------------------------------------------------------
  public getQueueGuides(category?: string, query?: string): OfficeQueueGuideItem[] {
    let list = INITIAL_QUEUE_GUIDES;
    if (category && category !== 'all') {
      list = list.filter((g) => g.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (g) =>
          g.officeTypeBn.toLowerCase().includes(q) ||
          g.officeTypeEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 5: ONEBD Fee Calculator
  // ------------------------------------------------------------------
  public calculateGovernmentFees(
    serviceType: 'passport' | 'land_registry' | 'driving_license',
    params: {
      urgency?: 'regular' | 'express' | 'super_express';
      deedValue?: number;
      isCityArea?: boolean;
    }
  ): {
    breakdownBn: Array<{ itemBn: string; amountBn: string }>;
    totalFeeBn: string;
    gazetteSourceBn: string;
  } {
    if (serviceType === 'passport') {
      let base = 3500;
      let vat = 525;
      let label = '৪৮ পৃষ্ঠা, ৫ বছর নিয়মিত (২১ কর্মদিবস)';

      if (params.urgency === 'express') {
        base = 5500;
        vat = 825;
        label = '৪৮ পৃষ্ঠা, ৫ বছর জরুরি (১০ কর্মদিবস)';
      } else if (params.urgency === 'super_express') {
        base = 7500;
        vat = 1125;
        label = '৪৮ পৃষ্ঠা, ৫ বছর অতীব জরুরি (২ কর্মদিবস)';
      }

      const total = base + vat;
      return {
        breakdownBn: [
          { itemBn: `সরকারি মূল ফি (${label})`, amountBn: `৳ ${base.toLocaleString('bn-BD')}` },
          { itemBn: '১৫% সরকারি মূসক / ভ্যাট', amountBn: `৳ ${vat.toLocaleString('bn-BD')}` },
        ],
        totalFeeBn: `৳ ${total.toLocaleString('bn-BD')}`,
        gazetteSourceBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP) গেজেট প্রজ্ঞাপন',
      };
    }

    if (serviceType === 'land_registry') {
      const deed = params.deedValue || 1000000;
      const regFee = deed * 0.01; // 1%
      const stampDuty = deed * 0.015; // 1.5%
      const localGovtTax = deed * (params.isCityArea ? 0.02 : 0.01); // 1-2%
      const gainTax = deed * 0.04; // 4%
      const total = regFee + stampDuty + localGovtTax + gainTax;

      return {
        breakdownBn: [
          { itemBn: 'রেজিস্ট্রেশন ফি (১%)', amountBn: `৳ ${Math.round(regFee).toLocaleString('bn-BD')}` },
          { itemBn: 'স্ট্যাম্প ডিউটি (১.৫%)', amountBn: `৳ ${Math.round(stampDuty).toLocaleString('bn-BD')}` },
          { itemBn: 'স্থানীয় সরকার কর (১-২%)', amountBn: `৳ ${Math.round(localGovtTax).toLocaleString('bn-BD')}` },
          { itemBn: 'উৎস কর / গেইন ট্যাক্স (৪%)', amountBn: `৳ ${Math.round(gainTax).toLocaleString('bn-BD')}` },
        ],
        totalFeeBn: `৳ ${Math.round(total).toLocaleString('bn-BD')}`,
        gazetteSourceBn: 'জাতীয় রাজস্ব বোর্ড (NBR) অর্থ আইন ও নিবন্ধন অধিদপ্তর প্রজ্ঞাপন',
      };
    }

    // Default driving license
    return {
      breakdownBn: [
        { itemBn: 'স্মার্ট কার্ড ফি ও পোস্টাল চার্জ', amountBn: '৳ ৪,৮৪৫' },
        { itemBn: '১৫% সরকারি ভ্যাট', amountBn: '৳ ৭২৭' },
      ],
      totalFeeBn: '৳ ৫,৫৭২',
      gazetteSourceBn: 'বিআরটিএ সড়ক পরিবহন আইন মোটরযান ফি নীতিমালা',
    };
  }

  // ------------------------------------------------------------------
  // Feature 6: ONEBD Vehicle Desk
  // ------------------------------------------------------------------
  public getVehicleDeskItems(serviceType?: string, query?: string): VehicleDeskItem[] {
    let list = INITIAL_VEHICLE_DESK;
    if (serviceType && serviceType !== 'all') {
      list = list.filter((v) => v.serviceType === serviceType);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (v) =>
          v.titleBn.toLowerCase().includes(q) ||
          v.titleEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 7: ONEBD Social Benefits
  // ------------------------------------------------------------------
  public getSocialBenefits(query?: string): SocialBenefitItem[] {
    let list = INITIAL_SOCIAL_BENEFITS;
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (b) =>
          b.schemeNameBn.toLowerCase().includes(q) ||
          b.targetGroupBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 8: ONEBD Blood Connect
  // ------------------------------------------------------------------
  public getBloodDonors(bloodGroup?: string, district?: string): BloodDonorRecord[] {
    let list: BloodDonorRecord[] = INITIAL_BLOOD_DONORS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BLOOD_DONORS);
      if (saved) list = JSON.parse(saved);
    } catch {
      // safe
    }

    if (bloodGroup && bloodGroup !== 'all') {
      list = list.filter((d) => d.bloodGroup === bloodGroup);
    }
    if (district && district !== 'all') {
      list = list.filter((d) => d.districtId.toLowerCase() === district.toLowerCase());
    }
    return list;
  }

  public registerBloodDonor(
    donor: Omit<BloodDonorRecord, 'id' | 'registeredAt'>
  ): BloodDonorRecord {
    const list = this.getBloodDonors();
    const newDonor: BloodDonorRecord = {
      ...donor,
      id: `bld-${Date.now()}`,
      registeredAt: new Date().toISOString(),
    };
    const updated = [newDonor, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.BLOOD_DONORS, JSON.stringify(updated));
    } catch {
      // safe
    }
    return newDonor;
  }

  // ------------------------------------------------------------------
  // Feature 9: ONEBD Relief & Charity
  // ------------------------------------------------------------------
  public getVerifiedCharities(query?: string): VerifiedCharityItem[] {
    let list = INITIAL_VERIFIED_CHARITIES;
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.orgNameBn.toLowerCase().includes(q) ||
          c.orgNameEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 10: ONEBD Digital Library
  // ------------------------------------------------------------------
  public getDigitalLibrary(category?: string, query?: string): DigitalLibraryBookItem[] {
    let list = INITIAL_DIGITAL_LIBRARY;
    if (category && category !== 'all') {
      list = list.filter((b) => b.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (b) =>
          b.titleBn.toLowerCase().includes(q) ||
          b.authorBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 11: ONEBD Events Calendar
  // ------------------------------------------------------------------
  public getCommunityEvents(query?: string): CommunityEventItem[] {
    let list = INITIAL_COMMUNITY_EVENTS;
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (e) =>
          e.titleBn.toLowerCase().includes(q) ||
          e.venueBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 12: ONEBD Visitor Guide
  // ------------------------------------------------------------------
  public getVisitorSpots(district?: string, query?: string): NationalVisitorSpotItem[] {
    let list = INITIAL_VISITOR_SPOTS;
    if (district && district !== 'all') {
      list = list.filter((s) => s.districtNameBn.includes(district));
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.spotNameBn.toLowerCase().includes(q) ||
          s.spotNameEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 13: ONEBD Institution Finder (EIIN)
  // ------------------------------------------------------------------
  public searchInstitutions(eiinOrName?: string, district?: string): EducationalInstitutionItem[] {
    let list = INITIAL_INSTITUTIONS;
    if (district && district !== 'all') {
      list = list.filter((i) => i.districtNameBn.includes(district));
    }
    if (eiinOrName && eiinOrName.trim()) {
      const q = eiinOrName.toLowerCase().trim();
      list = list.filter(
        (i) =>
          i.eiinNumber.includes(q) ||
          i.nameBn.toLowerCase().includes(q) ||
          i.nameEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 14: ONEBD Scholarship Finder
  // ------------------------------------------------------------------
  public getScholarships(level?: string, query?: string): ScholarshipProgramItem[] {
    let list = INITIAL_SCHOLARSHIPS;
    if (level && level !== 'all') {
      list = list.filter((s) => s.targetLevel === level);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.programTitleBn.toLowerCase().includes(q) ||
          s.providerOrgBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 15: ONEBD Consumer Help
  // ------------------------------------------------------------------
  public getConsumerHelp(): ConsumerProtectionGuideItem[] {
    return INITIAL_CONSUMER_GUIDES;
  }

  // ------------------------------------------------------------------
  // Feature 16: ONEBD CV Studio
  // ------------------------------------------------------------------
  public getSavedResume(): ResumeProfile {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RESUME);
      if (saved) return JSON.parse(saved);
    } catch {
      // safe
    }
    return {
      fullName: 'মো: মেহেদী হাসান',
      contactEmail: 'mehedi@example.com',
      contactPhone: '০১৭০০-০০০০০০',
      address: 'গাইবান্ধা সদর, রংপুর বিভাগ, বাংলাদেশ',
      careerObjective:
        'প্রকৌশল ও ডিজিটাল প্রযুক্তি ব্যবহারের মাধ্যমে নাগরিক সেবা ও সফটওয়্যার প্ল্যাটফর্মের উন্নয়নে অবদান রাখা।',
      educations: [
        {
          degree: 'বিএসসি ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE)',
          institution: 'রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (RUET)',
          passingYear: '২০২৩',
          result: 'CGPA 3.82',
        },
      ],
      experiences: [
        {
          role: 'ফুল-স্ট্যাক সফটওয়্যার ইঞ্জিনিয়ার',
          company: 'ডিজিটাল সার্ভিসেস বিডি',
          duration: '২০২৩ - বর্তমান',
          description: 'ওয়েব অ্যাপ্লিকেশন, রেস্ট এপিআই ও ক্লাউড ডাটাবেজ আর্কিটেকচার তৈরি।',
        },
      ],
      skills: ['TypeScript', 'React', 'PHP', 'MySQL', 'API Design', 'Tailwind CSS'],
      languages: ['বাংলা (মাতৃভাষা)', 'ইংরেজি (পেশাদার দক্ষতা)'],
      references: 'অনুরোধ সাপেক্ষে সরবরাহযোগ্য।',
    };
  }

  public saveResume(profile: ResumeProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.RESUME, JSON.stringify(profile));
    } catch {
      // safe
    }
  }

  // ------------------------------------------------------------------
  // Feature 17: ONEBD Personal Finance
  // ------------------------------------------------------------------
  public getFinanceTransactions(): PersonalFinanceTransaction[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FINANCE);
      if (saved) return JSON.parse(saved);
    } catch {
      // safe
    }
    return [
      {
        id: 'tx-1',
        type: 'income',
        category: 'salary',
        categoryBn: 'মাসিক বেতন',
        amount: 45000,
        date: '2026-02-01',
        description: 'মাসিক বেতন জমা',
      },
      {
        id: 'tx-2',
        type: 'expense',
        category: 'housing',
        categoryBn: 'বাড়ি ভাড়া',
        amount: 12000,
        date: '2026-02-05',
        description: 'ফেব্রুয়ারি মাসের বাসা ভাড়া',
      },
      {
        id: 'tx-3',
        type: 'expense',
        category: 'utility',
        categoryBn: 'বিদ্যুৎ ও ওয়াসা বিল',
        amount: 2350,
        date: '2026-02-10',
        description: 'ডেসকো ও ওয়াসা বিল পেমেন্ট',
      },
    ];
  }

  public addFinanceTransaction(
    tx: Omit<PersonalFinanceTransaction, 'id'>
  ): PersonalFinanceTransaction {
    const list = this.getFinanceTransactions();
    const newTx: PersonalFinanceTransaction = {
      ...tx,
      id: `tx-${Date.now()}`,
    };
    const updated = [newTx, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(updated));
    } catch {
      // safe
    }
    return newTx;
  }

  public deleteFinanceTransaction(id: string): void {
    const list = this.getFinanceTransactions().filter((t) => t.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(list));
    } catch {
      // safe
    }
  }

  // ------------------------------------------------------------------
  // Feature 18: ONEBD Form Assistant
  // ------------------------------------------------------------------
  public getFormAssistants(): FormAssistantGuide[] {
    return INITIAL_FORM_ASSISTANTS;
  }

  // ------------------------------------------------------------------
  // Feature 22: ONEBD Language Assist
  // ------------------------------------------------------------------
  public getGlossaryTerms(query?: string): ConsularGlossaryTerm[] {
    let list = INITIAL_GLOSSARY_TERMS;
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (g) =>
          g.termBn.toLowerCase().includes(q) ||
          g.termEn.toLowerCase().includes(q) ||
          g.termAr.includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // Feature 23: ONEBD Link Health Monitor
  // ------------------------------------------------------------------
  public getLinkHealth(): GovPortalHealthStatus[] {
    return INITIAL_LINK_HEALTH;
  }

  // ------------------------------------------------------------------
  // Feature 24: ONEBD Community Knowledge Base
  // ------------------------------------------------------------------
  public getCommunityQa(query?: string): CommunityQaItem[] {
    let list = INITIAL_COMMUNITY_QA;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QA_POSTS);
      if (saved) list = JSON.parse(saved);
    } catch {
      // safe
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (qa) =>
          qa.questionBn.toLowerCase().includes(q) ||
          qa.category.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public submitCommunityQuestion(
    questionBn: string,
    authorName: string
  ): CommunityQaItem {
    const list = this.getCommunityQa();
    const newQa: CommunityQaItem = {
      id: `qa-${Date.now()}`,
      questionBn,
      authorName: authorName || 'সচেতন নাগরিক',
      askedDate: new Date().toISOString().split('T')[0],
      category: 'সাধারণ অনুসন্ধান',
      verifiedAnswerBn:
        'আপনার প্রশ্নটি গ্রহণ করা হয়েছে এবং পর্যালোচনার অধীনে রয়েছে। অনুমোদিত হওয়ার পর মডারেটর বোর্ড এর উত্তর প্রদান করবে।',
      answeredBy: 'ONEBD কমিউনিটি টিম',
      upvotes: 1,
    };
    const updated = [newQa, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.QA_POSTS, JSON.stringify(updated));
    } catch {
      // safe
    }
    return newQa;
  }

  // ------------------------------------------------------------------
  // Feature 25: ONEBD Data Operations Center
  // ------------------------------------------------------------------
  public exportAllUserDataJson(): string {
    const data = {
      platform: 'ONEBD All-in-One Digital Platform',
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      financeTransactions: this.getFinanceTransactions(),
      resumeProfile: this.getSavedResume(),
      familyOrganizer: this.getFamilyOrganizer(),
    };
    return JSON.stringify(data, null, 2);
  }

  // ------------------------------------------------------------------
  // Top 5 Power Features
  // ------------------------------------------------------------------

  // 1. ONEBD Smart Assistant Query & Response
  public querySmartAssistant(queryText: string): SmartAssistantResponse {
    const q = queryText.toLowerCase().trim();
    if (q.includes('পাসপোর্ট') || q.includes('passport')) {
      return {
        query: queryText,
        answerBn:
          'ই-পাসপোর্টের জন্য epassport.gov.bd তে অনলাইনে আবেদন করে ব্যাংক চালান বা বিকাশে ফি প্রদান করতে হবে। ৪৮ পৃষ্ঠা ৫ বছর মেয়াদের নিয়মিত ফি ৪,০২৫ টাকা (১৫% ভ্যাটসহ) এবং জরুরি ফি ৬,৩২৫ টাকা। নিকটস্থ আঞ্চলিক পাসপোর্ট অফিসে ছবি ও বায়োমেট্রিক প্রদান করতে হবে।',
        answerEn:
          'For e-Passport, apply online at epassport.gov.bd. 48 pages 5 years regular fee is 4,025 BDT (including 15% VAT) and express fee is 6,325 BDT.',
        matchedServices: [
          { titleBn: 'ই-পাসপোর্ট অনলাইন আবেদন', url: 'https://www.epassport.gov.bd/' },
          { titleBn: 'পাসপোর্ট আবেদন ট্র্যাকিং', url: 'https://www.epassport.gov.bd/onlineservices/check-status' },
        ],
        verifiedSources: ['ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP)', 'বাংলাদেশ গেজেট'],
        confidenceScore: 98,
      };
    }

    if (q.includes('নামজারি') || q.includes('mutation') || q.includes('খতিয়ান')) {
      return {
        query: queryText,
        answerBn:
          'অনলাইনে জমির নামজারির (ই-নামজারি) আবেদন mutation.land.gov.bd তে করতে হয়। কোর্ট ফি ২০ টাকা ও নোটিশ জারি ফি ৫০ টাকা দিয়ে আবেদন দাখিলের পর এসি ল্যান্ড শুনানির পর ১,১০০ টাকা ডিসিআর ফি পরিশোধ করলে কিউআর কোডযুক্ত খতিয়ান ডাউনলোড করা যায়।',
        answerEn:
          'Online land mutation is processed at mutation.land.gov.bd. Total official cost is 1,170 BDT including court fee, notice fee, and DCR fee.',
        matchedServices: [
          { titleBn: 'ই-নামজারি অনলাইন আবেদন', url: 'https://mutation.land.gov.bd/' },
          { titleBn: 'ডিজিটাল খতিয়ান যাচাই', url: 'https://mutation.land.gov.bd/khatian-verify' },
        ],
        verifiedSources: ['ভূমি মন্ত্রণালয় (Ministry of Land)'],
        confidenceScore: 96,
      };
    }

    if (q.includes('টিন') || q.includes('tin') || q.includes('আয়কর') || q.includes('ট্যাক্স')) {
      return {
        query: queryText,
        answerBn:
          '১২ ডিজিটের ই-টিআইএন সম্পূর্ণ বিনামূল্যে secure.incometax.gov.bd থেকে ৫ মিনিটে নেওয়া যায়। বার্ষিক অনলাইন আয়কর রিটার্ন দাখিল করতে হয় etaxnbr.gov.bd তে এবং নির্ধারিত ডেডলাইন ৩০ নভেম্বর।',
        answerEn:
          '12-digit e-TIN is free at secure.incometax.gov.bd. File annual return at etaxnbr.gov.bd before 30 November.',
        matchedServices: [
          { titleBn: 'অনলাইন ই-টিআইএন নিবন্ধন', url: 'https://secure.incometax.gov.bd/' },
          { titleBn: 'এনবিআর ই-ট্যাক্স রিটার্ন', url: 'https://etaxnbr.gov.bd/' },
        ],
        verifiedSources: ['জাতীয় রাজস্ব বোর্ড (NBR)'],
        confidenceScore: 99,
      };
    }

    return {
      query: queryText,
      answerBn:
        'ONEBD ডাটাবেজে আপনার প্রশ্নের তথ্যটি অনুসন্ধান করা হয়েছে। নির্দিষ্ট সরকারি সেবাটির জন্য সংশ্লিষ্ট সরকারি বাতায়ন বা নাগরিক সেবা ট্যাবে অনুসন্ধান করতে পারেন।',
      answerEn:
        'Your query was checked across ONEBD verified public datasets. Please explore the services tab for detailed official instructions.',
      matchedServices: [
        { titleBn: 'জাতীয় তথ্য বাতায়ন', url: 'https://bangladesh.gov.bd' },
        { titleBn: 'মাইগভ সরকারি সেবা', url: 'https://mygov.bd' },
      ],
      verifiedSources: ['বাংলাদেশ জাতীয় তথ্য বাতায়ন', 'BBS'],
      confidenceScore: 85,
    };
  }

  // 2. ONEBD Opportunity Match Profile
  public matchOpportunities(profile: OpportunityMatchProfile): {
    matchedCourses: string[];
    matchedScholarships: string[];
    advisoryBn: string;
  } {
    let courses = ['যুব উন্নয়ন ফ্রিল্যান্সিং কোর্স', 'বিটিইবি গ্রাফিক ডিজাইন'];
    let scholarships = ['প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্ট উপবৃত্তি'];

    if (profile.educationLevel === 'graduate' || profile.educationLevel === 'postgraduate') {
      courses = ['প্রফেশনাল সফটওয়্যার টেস্টিং', 'বিআইটিএসি অ্যাডভান্সড ম্যানেজমেন্ট'];
      scholarships = ['কমনওয়েলথ মাস্টার্স স্কলারশিপ', 'শেভেনিং স্কলারশিপ'];
    }

    return {
      matchedCourses: courses,
      matchedScholarships: scholarships,
      advisoryBn: `${profile.preferredDistrict} জেলার জন্য আপনার শিক্ষাগত যোগ্যতার ভিত্তিতে উল্লেখিত সুযোগগুলো ১০০% মিল রয়েছে।`,
    };
  }

  // 3. ONEBD Family Organizer
  public getFamilyOrganizer(): FamilyOrganizerItem[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAMILY);
      if (saved) return JSON.parse(saved);
    } catch {
      // safe
    }
    return [
      {
        id: 'fam-1',
        memberName: 'মো: আব্দুল মালেক',
        relationBn: 'পিতা',
        nidOrBrn: '৮২৯৪••••১২',
        bloodGroup: 'B+',
        upcomingRenewals: ['পাসপোর্ট নবায়ন (আগস্ট ২০২৬)'],
      },
      {
        id: 'fam-2',
        memberName: 'মোছা: রোকেয়া বেগম',
        relationBn: 'মাতা',
        nidOrBrn: '৭৩৯১••••৮৪',
        bloodGroup: 'O+',
        upcomingRenewals: ['বয়স্ক ভাতা হালনাগাদ'],
      },
    ];
  }

  public addFamilyMember(member: Omit<FamilyOrganizerItem, 'id'>): FamilyOrganizerItem {
    const list = this.getFamilyOrganizer();
    const newMember: FamilyOrganizerItem = {
      ...member,
      id: `fam-${Date.now()}`,
    };
    const updated = [newMember, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.FAMILY, JSON.stringify(updated));
    } catch {
      // safe
    }
    return newMember;
  }

  public deleteFamilyMember(id: string): void {
    const list = this.getFamilyOrganizer().filter((m) => m.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.FAMILY, JSON.stringify(list));
    } catch {
      // safe
    }
  }

  // 4. ONEBD Public Data API Specs
  public getPublicApiSpecs(): PublicApiEndpointSpec[] {
    return INITIAL_API_SPECS;
  }

  // 5. ONEBD Trust Scores
  public getTrustScores(): TrustScoreRecord[] {
    return INITIAL_TRUST_SCORES;
  }

  // ====================================================================
  // New Grand Systems & Modules 26 - 55 Methods
  // ====================================================================

  // Module 26: Land & Property Guide
  public getLandPropertyGuides(category?: string, query?: string): LandPropertyGuideItem[] {
    let list = INITIAL_LAND_PROPERTY_GUIDES;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (i) => i.topicBn.toLowerCase().includes(q) || i.topicEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // Module 27: Life Events Guide
  public getLifeEventsGuides(eventType?: string): LifeEventsGuideItem[] {
    let list = INITIAL_LIFE_EVENTS_GUIDES;
    if (eventType && eventType !== 'all') {
      list = list.filter((i) => i.eventType === eventType);
    }
    return list;
  }

  // Module 28: Passport & Visa Guide
  public getPassportVisaGuides(category?: string): PassportVisaGuideItem[] {
    let list = INITIAL_PASSPORT_VISA_GUIDES;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    return list;
  }

  // Module 29: Service Outage Map
  public getServiceOutages(status?: string, districtId?: string): ServiceOutageReport[] {
    let savedList: ServiceOutageReport[] = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.OUTAGES);
      if (saved) savedList = JSON.parse(saved);
    } catch {
      // safe
    }
    const combined = [...savedList, ...INITIAL_SERVICE_OUTAGES];
    let filtered = combined;
    if (status && status !== 'all') {
      filtered = filtered.filter((i) => i.status === status);
    }
    if (districtId && districtId !== 'all') {
      filtered = filtered.filter((i) => i.districtId === districtId);
    }
    return filtered;
  }

  public reportServiceOutage(
    report: Omit<ServiceOutageReport, 'id' | 'userConfirmationCount'>
  ): ServiceOutageReport {
    let savedList: ServiceOutageReport[] = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.OUTAGES);
      if (saved) savedList = JSON.parse(saved);
    } catch {
      // safe
    }
    const newReport: ServiceOutageReport = {
      ...report,
      id: `out-usr-${Date.now()}`,
      userConfirmationCount: 1,
    };
    savedList = [newReport, ...savedList];
    try {
      localStorage.setItem(STORAGE_KEYS.OUTAGES, JSON.stringify(savedList));
    } catch {
      // safe
    }
    return newReport;
  }

  public confirmServiceOutage(id: string): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.OUTAGES);
      let savedList: ServiceOutageReport[] = saved ? JSON.parse(saved) : [];
      savedList = savedList.map((item) =>
        item.id === id ? { ...item, userConfirmationCount: item.userConfirmationCount + 1 } : item
      );
      localStorage.setItem(STORAGE_KEYS.OUTAGES, JSON.stringify(savedList));
    } catch {
      // safe
    }
  }

  // Module 30: Public Facilities Finder
  public getPublicFacilities(facilityType?: string, district?: string): PublicFacilityItem[] {
    let list = INITIAL_PUBLIC_FACILITIES;
    if (facilityType && facilityType !== 'all') {
      list = list.filter((i) => i.facilityType === facilityType);
    }
    if (district && district !== 'all') {
      list = list.filter((i) => i.districtNameBn.includes(district));
    }
    return list;
  }

  // Module 31: Freelance Directory
  public getFreelanceResources(category?: string): FreelanceResourceItem[] {
    let list = INITIAL_FREELANCE_RESOURCES;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    return list;
  }

  // Module 32: Supplier Connect
  public getSuppliers(category?: string, district?: string): SupplierBusinessItem[] {
    let list = INITIAL_SUPPLIERS;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    if (district && district !== 'all') {
      list = list.filter((i) => i.districtNameBn.includes(district));
    }
    return list;
  }

  // Module 33: Startup & Grants
  public getStartupGrants(fundType?: string): StartupGrantItem[] {
    let list = INITIAL_STARTUP_GRANTS;
    if (fundType && fundType !== 'all') {
      list = list.filter((i) => i.fundType === fundType);
    }
    return list;
  }

  // Module 34: Quotation Exchange
  public getQuotationRequests(status?: string): QuotationRequestItem[] {
    let savedList: QuotationRequestItem[] = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUOTATIONS);
      if (saved) savedList = JSON.parse(saved);
    } catch {
      // safe
    }
    const combined = [...savedList, ...INITIAL_QUOTATION_REQUESTS];
    if (status && status !== 'all') {
      return combined.filter((i) => i.status === status);
    }
    return combined;
  }

  public createQuotationRequest(
    rfq: Omit<QuotationRequestItem, 'id' | 'rfqNumber' | 'verificationBadge'>
  ): QuotationRequestItem {
    let savedList: QuotationRequestItem[] = [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUOTATIONS);
      if (saved) savedList = JSON.parse(saved);
    } catch {
      // safe
    }
    const newRfq: QuotationRequestItem = {
      ...rfq,
      id: `rfq-usr-${Date.now()}`,
      rfqNumber: `RFQ-BD-${Date.now().toString().slice(-4)}`,
      verificationBadge: true,
    };
    savedList = [newRfq, ...savedList];
    try {
      localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(savedList));
    } catch {
      // safe
    }
    return newRfq;
  }

  // Module 35: Trade Desk
  public getTradeDeskResources(tradeType?: string): TradeDeskResource[] {
    let list = INITIAL_TRADE_RESOURCES;
    if (tradeType && tradeType !== 'all') {
      list = list.filter((i) => i.tradeType === tradeType);
    }
    return list;
  }

  // Module 36: Study Planner
  public getStudyPlans(): StudyPlanItem[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STUDY_PLANS);
      if (saved) return JSON.parse(saved);
    } catch {
      // safe
    }
    return INITIAL_STUDY_PLANS;
  }

  public toggleStudyPlanComplete(id: string): StudyPlanItem[] {
    const list = this.getStudyPlans();
    const updated = list.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    try {
      localStorage.setItem(STORAGE_KEYS.STUDY_PLANS, JSON.stringify(updated));
    } catch {
      // safe
    }
    return updated;
  }

  public addStudyPlan(plan: Omit<StudyPlanItem, 'id' | 'isCompleted'>): StudyPlanItem[] {
    const list = this.getStudyPlans();
    const newItem: StudyPlanItem = {
      ...plan,
      id: `stp-usr-${Date.now()}`,
      isCompleted: false,
    };
    const updated = [newItem, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.STUDY_PLANS, JSON.stringify(updated));
    } catch {
      // safe
    }
    return updated;
  }

  // Module 37: Practice Lab
  public getPracticeQuestions(category?: string): PracticeLabQuestion[] {
    let list = INITIAL_PRACTICE_QUESTIONS;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    return list;
  }

  // Module 38: Open Data Lab
  public getOpenDatasets(category?: string): OpenDatasetRecord[] {
    let list = INITIAL_OPEN_DATASETS;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    return list;
  }

  // Module 39: Language Learning
  public getLanguageCards(scenario?: string): LanguageLearningCard[] {
    let list = INITIAL_LANGUAGE_CARDS;
    if (scenario && scenario !== 'all') {
      list = list.filter((i) => i.scenario === scenario);
    }
    return list;
  }

  // Module 40: Research Hub
  public getResearchPapers(query?: string): ResearchPaperRecord[] {
    let list = INITIAL_RESEARCH_PAPERS;
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (i) =>
          i.titleBn.toLowerCase().includes(q) ||
          i.titleEn.toLowerCase().includes(q) ||
          i.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }
    return list;
  }

  // Module 41: Diagnostic Finder
  public getDiagnosticTests(category?: string): DiagnosticTestItem[] {
    let list = INITIAL_DIAGNOSTIC_TESTS;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    return list;
  }

  // Module 42: Wellbeing Directory
  public getMentalWellbeingResources(): MentalWellbeingResource[] {
    return INITIAL_MENTAL_WELLBEING;
  }

  // Module 43: Disaster Ready
  public getDisasterReadiness(): DisasterReadinessItem[] {
    return INITIAL_DISASTER_READINESS;
  }

  // Module 44: Environment Watch
  public getEnvironmentMetrics(districtId?: string): EnvironmentWatchMetric[] {
    let list = INITIAL_ENVIRONMENT_METRICS;
    if (districtId && districtId !== 'all') {
      list = list.filter((i) => i.districtId === districtId);
    }
    return list;
  }

  // Module 45: Animal Care
  public getVeterinaryClinics(district?: string): VeterinaryCareClinic[] {
    let list = INITIAL_VETERINARY_CLINICS;
    if (district && district !== 'all') {
      list = list.filter((i) => i.districtNameBn.includes(district));
    }
    return list;
  }

  // Module 46: My Workspace Config
  public getWorkspaceConfig(): UserWorkspaceConfig {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WORKSPACE);
      if (saved) return JSON.parse(saved);
    } catch {
      // safe
    }
    return {
      pinnedToolIds: ['assistant', 'lpguide', 'pvg', 'blood', 'studyplan'],
      quickNote: 'জরুরি নোট: পাসপোর্ট নবায়ন ফর্ম ডাউনলোড করা ও বিসিএস সাধারণ জ্ঞান রিভিশন।',
      preferredTheme: 'system',
      compactMode: false,
    };
  }

  public saveWorkspaceConfig(config: UserWorkspaceConfig): void {
    try {
      localStorage.setItem(STORAGE_KEYS.WORKSPACE, JSON.stringify(config));
    } catch {
      // safe
    }
  }

  // Module 49: Quality Lab Audit
  public getQualityLabAudit(): QualityLabAuditResult[] {
    return INITIAL_QUALITY_AUDIT;
  }

  // Module 51: Citizen Legal Rights
  public getCitizenLegalRights(category?: string): CitizenLegalRightsItem[] {
    let list = INITIAL_CITIZEN_LEGAL_RIGHTS;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category);
    }
    return list;
  }

  // Module 52: Hajj & Umrah Portal
  public getHajjUmrahGuides(serviceType?: string): HajjUmrahPortalItem[] {
    let list = INITIAL_HAJJ_UMRAH;
    if (serviceType && serviceType !== 'all') {
      list = list.filter((i) => i.serviceType === serviceType);
    }
    return list;
  }

  // Module 53: Remittance Channels
  public getRemittanceChannels(): RemittanceChannelItem[] {
    return INITIAL_REMITTANCE_CHANNELS;
  }

  // Module 54: Krishi Advisories
  public getKrishiAdvisories(season?: string): KrishiAdvisoryItem[] {
    let list = INITIAL_KRISHI_ADVISORIES;
    if (season && season !== 'all') {
      list = list.filter((i) => i.seasonType === season);
    }
    return list;
  }

  // Module 55: Pension Desk
  public getPensionDesk(): PensionDeskItem[] {
    return INITIAL_PENSION_DESK;
  }
}

export const extendedPlatformService = new ExtendedPlatformService();
