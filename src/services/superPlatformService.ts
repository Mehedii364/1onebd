// ====================================================================
// ONEBD: Super Platform Service Layer
// Manages local state, localStorage persistence, validators & calculations
// Developer: Mehedi364 | InfinityFree & Modern Browser Standard
// ====================================================================

import {
  DATA_INTELLIGENCE_RULES,
  DOCUMENT_TOOL_PRESETS,
  INITIAL_ACCESSIBILITY_FACILITIES,
  INITIAL_AGRICULTURE,
  INITIAL_APPLICATION_TRACKING,
  INITIAL_CIVIC_REPORTS,
  INITIAL_EDUCATION,
  INITIAL_HEALTH,
  INITIAL_JOBS,
  INITIAL_LEGAL_AID,
  INITIAL_LOST_AND_FOUND,
  INITIAL_PRICE_COMPARE,
  INITIAL_SKILLS_TRAINING,
  INITIAL_SMART_REMINDERS,
  INITIAL_SMART_ROUTES,
  INITIAL_SME_BUSINESS_GUIDES,
  INITIAL_TENDERS,
  INITIAL_TOURISM,
  INITIAL_UTILITY_PROVIDERS,
  INITIAL_WALLET_DOCUMENTS,
} from '../data/superPlatformData';
import {
  AccessibilityFacilityItem,
  AgricultureResource,
  ApplicationCategory,
  ApplicationStatus,
  ApplicationTrackingItem,
  CitizenWalletDocument,
  CivicCategory,
  CivicReportItem,
  CivicReportStatus,
  DataIntelligenceRule,
  DocumentToolPreset,
  EducationItem,
  HealthEmergencyFacility,
  JobPosting,
  LegalAidCenter,
  LostAndFoundItem,
  LostItemType,
  PriceCompareItem,
  SkillsTrainingItem,
  SmartReminderItem,
  SmartRouteItem,
  SmeBusinessGuide,
  SupportTicketRecord,
  TenderProcurementItem,
  TouristSpot,
  UtilityProviderItem,
  UtilityType,
  WalletDocumentType,
} from '../types/superPlatform';

const STORAGE_KEYS = {
  WALLET: 'onebd_wallet_documents_v1',
  APPLICATIONS: 'onebd_applications_v1',
  CIVIC_REPORTS: 'onebd_civic_reports_v1',
  REMINDERS: 'onebd_smart_reminders_v1',
  LOST_FOUND: 'onebd_lost_found_v1',
  SUPPORT_TICKETS: 'onebd_support_tickets_v1',
};

class SuperPlatformService {
  // ------------------------------------------------------------------
  // 1. Citizen Wallet Methods
  // ------------------------------------------------------------------
  public getWalletDocuments(): CitizenWalletDocument[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WALLET);
      if (data) return JSON.parse(data);
    } catch {
      // Fallback to initial
    }
    return INITIAL_WALLET_DOCUMENTS;
  }

  public addWalletDocument(
    doc: Omit<CitizenWalletDocument, 'id' | 'createdAt' | 'updatedAt' | 'isVerifiedFormat'>
  ): CitizenWalletDocument {
    const list = this.getWalletDocuments();
    const isVerified = this.validateDocumentFormat(doc.docType, doc.documentNumber).isValid;
    const newDoc: CitizenWalletDocument = {
      ...doc,
      id: `wal-${Date.now()}`,
      isVerifiedFormat: isVerified,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [newDoc, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(updated));
    } catch {
      // Safe fallback
    }
    return newDoc;
  }

  public deleteWalletDocument(id: string): void {
    const list = this.getWalletDocuments().filter((d) => d.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(list));
    } catch {
      // Safe fallback
    }
  }

  public exportWalletEncryptedBackup(): string {
    const docs = this.getWalletDocuments();
    const payload = {
      platform: 'ONEBD Citizen Wallet',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      recordCount: docs.length,
      documents: docs,
    };
    return JSON.stringify(payload, null, 2);
  }

  // ------------------------------------------------------------------
  // 2. Application Tracker Methods
  // ------------------------------------------------------------------
  public getApplications(): ApplicationTrackingItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
      if (data) return JSON.parse(data);
    } catch {
      // Fallback
    }
    return INITIAL_APPLICATION_TRACKING;
  }

  public addApplication(
    item: Omit<ApplicationTrackingItem, 'id' | 'createdAt' | 'lastCheckedDate'>
  ): ApplicationTrackingItem {
    const list = this.getApplications();
    const newItem: ApplicationTrackingItem = {
      ...item,
      id: `app-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastCheckedDate: new Date().toISOString().split('T')[0],
    };
    const updated = [newItem, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
    } catch {
      // Safe
    }
    return newItem;
  }

  public updateApplicationStatus(
    id: string,
    status: ApplicationStatus,
    notesBn: string
  ): void {
    const list = this.getApplications().map((app) => {
      if (app.id === id) {
        return {
          ...app,
          currentStatus: status,
          statusNotesBn: notesBn,
          lastCheckedDate: new Date().toISOString().split('T')[0],
        };
      }
      return app;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(list));
    } catch {
      // Safe
    }
  }

  public deleteApplication(id: string): void {
    const list = this.getApplications().filter((a) => a.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(list));
    } catch {
      // Safe
    }
  }

  // ------------------------------------------------------------------
  // 3. Civic Report Methods
  // ------------------------------------------------------------------
  public getCivicReports(category?: string, district?: string): CivicReportItem[] {
    let list: CivicReportItem[] = INITIAL_CIVIC_REPORTS;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CIVIC_REPORTS);
      if (data) list = JSON.parse(data);
    } catch {
      // fallback
    }

    if (category && category !== 'all') {
      list = list.filter((r) => r.category === category);
    }
    if (district && district !== 'all') {
      list = list.filter((r) => r.districtId.toLowerCase() === district.toLowerCase());
    }
    return list;
  }

  public submitCivicReport(
    report: Omit<CivicReportItem, 'id' | 'trackingToken' | 'reportedAt' | 'upvotes' | 'status'>
  ): CivicReportItem {
    const list = this.getCivicReports();
    const seq = (list.length + 1).toString().padStart(4, '0');
    const newReport: CivicReportItem = {
      ...report,
      id: `civ-${Date.now()}`,
      trackingToken: `BD-CR-2026-${seq}`,
      reportedAt: new Date().toISOString(),
      upvotes: 1,
      status: 'submitted',
    };
    const updated = [newReport, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.CIVIC_REPORTS, JSON.stringify(updated));
    } catch {
      // Safe
    }
    return newReport;
  }

  public upvoteCivicReport(id: string): void {
    const list = this.getCivicReports().map((r) => {
      if (r.id === id) return { ...r, upvotes: r.upvotes + 1 };
      return r;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.CIVIC_REPORTS, JSON.stringify(list));
    } catch {
      // Safe
    }
  }

  // ------------------------------------------------------------------
  // 4. Smart Route Methods
  // ------------------------------------------------------------------
  public getRoutes(fromCity?: string, toCity?: string): SmartRouteItem[] {
    let list = INITIAL_SMART_ROUTES;
    if (fromCity && fromCity !== 'all') {
      list = list.filter(
        (r) =>
          r.fromCityBn.toLowerCase().includes(fromCity.toLowerCase()) ||
          r.fromCityEn.toLowerCase().includes(fromCity.toLowerCase())
      );
    }
    if (toCity && toCity !== 'all') {
      list = list.filter(
        (r) =>
          r.toCityBn.toLowerCase().includes(toCity.toLowerCase()) ||
          r.toCityEn.toLowerCase().includes(toCity.toLowerCase())
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 5. Smart Reminder Methods
  // ------------------------------------------------------------------
  public getReminders(): SmartReminderItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REMINDERS);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_SMART_REMINDERS;
  }

  public addReminder(
    rem: Omit<SmartReminderItem, 'id' | 'createdAt' | 'isCompleted' | 'isDefaultCitizenRule'>
  ): SmartReminderItem {
    const list = this.getReminders();
    const newRem: SmartReminderItem = {
      ...rem,
      id: `rem-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isCompleted: false,
      isDefaultCitizenRule: false,
    };
    const updated = [newRem, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(updated));
    } catch {
      // Safe
    }
    return newRem;
  }

  public toggleReminderComplete(id: string): void {
    const list = this.getReminders().map((r) => {
      if (r.id === id) return { ...r, isCompleted: !r.isCompleted };
      return r;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(list));
    } catch {
      // Safe
    }
  }

  public deleteReminder(id: string): void {
    const list = this.getReminders().filter((r) => r.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(list));
    } catch {
      // Safe
    }
  }

  public exportRemindersICS(): string {
    const reminders = this.getReminders();
    let ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ONEBD//Smart Citizen Reminders//BN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];

    reminders.forEach((r) => {
      const dateParts = r.dueDate.replace(/-/g, '');
      ics.push(
        'BEGIN:VEVENT',
        `UID:${r.id}@onebd.gov.bd`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
        `DTSTART;VALUE=DATE:${dateParts}`,
        `DTEND;VALUE=DATE:${dateParts}`,
        `SUMMARY:${r.titleEn || r.titleBn}`,
        `DESCRIPTION:${r.titleBn} - ${r.penaltyRiskBn || 'ONEBD Citizen Deadline'}`,
        'STATUS:CONFIRMED',
        'END:VEVENT'
      );
    });

    ics.push('END:VCALENDAR');
    return ics.join('\r\n');
  }

  // ------------------------------------------------------------------
  // 6. Price Compare Methods
  // ------------------------------------------------------------------
  public getPriceCompareItems(category?: string, query?: string): PriceCompareItem[] {
    let list = INITIAL_PRICE_COMPARE;
    if (category && category !== 'all') {
      list = list.filter((p) => p.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.itemBn.toLowerCase().includes(q) ||
          p.itemEn.toLowerCase().includes(q) ||
          p.categoryBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 7. Skills & Training Methods
  // ------------------------------------------------------------------
  public getSkillsTraining(category?: string, feeType?: string, query?: string): SkillsTrainingItem[] {
    let list = INITIAL_SKILLS_TRAINING;
    if (category && category !== 'all') {
      list = list.filter((s) => s.category === category);
    }
    if (feeType && feeType !== 'all') {
      list = list.filter((s) => s.feeType === feeType);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.courseTitleBn.toLowerCase().includes(q) ||
          s.courseTitleEn.toLowerCase().includes(q) ||
          s.instituteBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 8. Legal Aid Directory Methods
  // ------------------------------------------------------------------
  public getLegalAidCenters(districtId?: string, query?: string): LegalAidCenter[] {
    let list = INITIAL_LEGAL_AID;
    if (districtId && districtId !== 'all') {
      list = list.filter((l) => l.districtId.toLowerCase() === districtId.toLowerCase());
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (l) =>
          l.officeNameBn.toLowerCase().includes(q) ||
          l.officeNameEn.toLowerCase().includes(q) ||
          l.districtNameBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 9. Utility Hub Methods
  // ------------------------------------------------------------------
  public getUtilityProviders(type?: UtilityType | 'all', query?: string): UtilityProviderItem[] {
    let list = INITIAL_UTILITY_PROVIDERS;
    if (type && type !== 'all') {
      list = list.filter((u) => u.type === type);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (u) =>
          u.providerNameBn.toLowerCase().includes(q) ||
          u.providerNameEn.toLowerCase().includes(q) ||
          u.coverageAreaBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 10. Tender & Procurement Methods
  // ------------------------------------------------------------------
  public getTenders(category?: string, query?: string): TenderProcurementItem[] {
    let list = INITIAL_TENDERS;
    if (category && category !== 'all') {
      list = list.filter((t) => t.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.titleBn.toLowerCase().includes(q) ||
          t.procuringEntityBn.toLowerCase().includes(q) ||
          t.tenderId.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 11. Accessibility Map Methods
  // ------------------------------------------------------------------
  public getAccessibilityFacilities(facilityType?: string, query?: string): AccessibilityFacilityItem[] {
    let list = INITIAL_ACCESSIBILITY_FACILITIES;
    if (facilityType && facilityType !== 'all') {
      list = list.filter((f) => f.facilityType === facilityType);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (f) =>
          f.facilityNameBn.toLowerCase().includes(q) ||
          f.facilityNameEn.toLowerCase().includes(q) ||
          f.addressBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  // ------------------------------------------------------------------
  // 12. SME Business Desk Methods
  // ------------------------------------------------------------------
  public getSmeGuides(category?: string, query?: string): SmeBusinessGuide[] {
    let list = INITIAL_SME_BUSINESS_GUIDES;
    if (category && category !== 'all') {
      list = list.filter((g) => g.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (g) =>
          g.titleBn.toLowerCase().includes(q) ||
          g.titleEn.toLowerCase().includes(q) ||
          g.summaryBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public calculateTradeLicenseEstimate(
    businessType: 'retail' | 'wholesale' | 'manufacturing' | 'it_consulting' | 'restaurant',
    location: 'city_corporation' | 'pourashava' | 'union_parishad',
    estimatedCapital: number
  ): { feeBn: string; signboardTaxBn: string; totalBn: string; validity: string } {
    let base = 1000;
    if (businessType === 'retail') base = 800;
    else if (businessType === 'wholesale') base = 2500;
    else if (businessType === 'manufacturing') base = 4000;
    else if (businessType === 'it_consulting') base = 1500;
    else if (businessType === 'restaurant') base = 2000;

    let multiplier = 1.0;
    if (location === 'city_corporation') multiplier = 2.5;
    else if (location === 'pourashava') multiplier = 1.5;
    else multiplier = 0.8;

    const licenseFee = Math.round(base * multiplier);
    const signboardTax = location === 'city_corporation' ? 500 : 250;
    const total = licenseFee + signboardTax;

    return {
      feeBn: `৳ ${licenseFee.toLocaleString('bn-BD')}`,
      signboardTaxBn: `৳ ${signboardTax.toLocaleString('bn-BD')}`,
      totalBn: `৳ ${total.toLocaleString('bn-BD')}`,
      validity: '১ অর্থবছর (১ জুলাই থেকে ৩০ জুন)',
    };
  }

  // ------------------------------------------------------------------
  // 13. Lost & Found Desk Methods
  // ------------------------------------------------------------------
  public getLostAndFoundItems(reportType?: 'lost' | 'found' | 'all', itemType?: string): LostAndFoundItem[] {
    let list = INITIAL_LOST_AND_FOUND;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOST_FOUND);
      if (data) list = JSON.parse(data);
    } catch {
      // safe
    }

    if (reportType && reportType !== 'all') {
      list = list.filter((i) => i.reportType === reportType);
    }
    if (itemType && itemType !== 'all') {
      list = list.filter((i) => i.itemType === itemType);
    }
    return list;
  }

  public submitLostAndFound(
    item: Omit<LostAndFoundItem, 'id' | 'tokenNumber' | 'status' | 'reportedAt'>
  ): LostAndFoundItem {
    const list = this.getLostAndFoundItems();
    const token = `LNF-2026-${(list.length + 1).toString().padStart(5, '0')}`;
    const newItem: LostAndFoundItem = {
      ...item,
      id: `lnf-${Date.now()}`,
      tokenNumber: token,
      status: 'active',
      reportedAt: new Date().toISOString(),
    };
    const updated = [newItem, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.LOST_FOUND, JSON.stringify(updated));
    } catch {
      // safe
    }
    return newItem;
  }

  // ------------------------------------------------------------------
  // 14. Document Tool Presets
  // ------------------------------------------------------------------
  public getDocumentPresets(): DocumentToolPreset[] {
    return DOCUMENT_TOOL_PRESETS;
  }

  // ------------------------------------------------------------------
  // 15. Data Intelligence & Document Format Validation
  // ------------------------------------------------------------------
  public getDataIntelligenceRules(): DataIntelligenceRule[] {
    return DATA_INTELLIGENCE_RULES;
  }

  public validateDocumentFormat(
    docType: string,
    value: string
  ): { isValid: boolean; messageBn: string; messageEn: string; ruleMatch?: DataIntelligenceRule } {
    const trimmed = value.trim();
    if (!trimmed) {
      return {
        isValid: false,
        messageBn: 'নম্বর লিখুন',
        messageEn: 'Please enter a number',
      };
    }

    // 10-digit Smart NID
    if (docType === 'nid_smart' || docType === 'nid') {
      const is10 = /^[0-9]{10}$/.test(trimmed);
      const is13 = /^[0-9]{13}$/.test(trimmed);
      const is17 = /^[0-9]{17}$/.test(trimmed);
      if (is10 || is13 || is17) {
        return {
          isValid: true,
          messageBn: is10
            ? 'বৈধ ১০ সংখ্যার স্মার্ট এনআইডি ফরম্যাট।'
            : is17
            ? 'বৈধ ১৭ সংখ্যার জন্মসালযুক্ত এনআইডি ফরম্যাট।'
            : 'বৈধ ১৩ সংখ্যার সনাতন এনআইডি ফরম্যাট।',
          messageEn: 'Valid NID format format verified.',
          ruleMatch: DATA_INTELLIGENCE_RULES[0],
        };
      }
      return {
        isValid: false,
        messageBn: 'অবৈধ এনআইডি! স্মার্ট কার্ড ১০ ডিজিট, অথবা পূর্বের ১৩ বা ১৭ ডিজিট হতে হবে।',
        messageEn: 'Invalid NID! Must be 10, 13, or 17 digits numeric.',
      };
    }

    // 17-digit Birth Certificate
    if (docType === 'birth_certificate' || docType === 'brn') {
      const match = /^(19|20)[0-9]{15}$/.test(trimmed);
      if (match) {
        return {
          isValid: true,
          messageBn: 'বৈধ ১৭ সংখ্যার ডিজিটাল জন্ম নিবন্ধন সনদ ফরম্যাট।',
          messageEn: 'Valid 17-digit Digital Birth Registration format verified.',
          ruleMatch: DATA_INTELLIGENCE_RULES[1],
        };
      }
      return {
        isValid: false,
        messageBn: 'অবৈধ জন্মনিবন্ধন নম্বর! ১৭ ডিজিট হতে হবে এবং ১৯ বা ২০ দিয়ে শুরু হতে হবে।',
        messageEn: 'Invalid BRN! Must be 17 digits starting with 19xx or 20xx.',
      };
    }

    // e-Passport / MRP
    if (docType === 'passport') {
      const isEPassport = /^[E][0-9]{8}$/i.test(trimmed);
      const isMRP = /^[A-Z]{2}[0-9]{7}$/i.test(trimmed);
      if (isEPassport || isMRP) {
        return {
          isValid: true,
          messageBn: isEPassport
            ? 'বৈধ ই-পাসপোর্ট ফরম্যাট (E + ৮ ডিজিট)।'
            : 'বৈধ এমআরপি পাসপোর্ট ফরম্যাট (২ বর্ণ + ৭ ডিজিট)।',
          messageEn: 'Valid Bangladesh Passport format verified.',
          ruleMatch: DATA_INTELLIGENCE_RULES[2],
        };
      }
      return {
        isValid: false,
        messageBn: 'অবৈধ পাসপোর্ট নম্বর! ই-পাসপোর্টের ক্ষেত্রে "E" দিয়ে ৮ ডিজিট অথবা এমআরপিতে ২ বর্ণ + ৭ সংখ্যা হতে হবে।',
        messageEn: 'Invalid Passport number! Must be E+8 digits or 2 letters+7 digits.',
      };
    }

    // e-TIN 12-digit
    if (docType === 'tin_certificate' || docType === 'tin') {
      if (/^[0-9]{12}$/.test(trimmed)) {
        return {
          isValid: true,
          messageBn: 'বৈধ ১২ সংখ্যার ই-টিআইএন ফরম্যাট।',
          messageEn: 'Valid 12-digit e-TIN format verified.',
          ruleMatch: DATA_INTELLIGENCE_RULES[3],
        };
      }
      return {
        isValid: false,
        messageBn: 'অবৈধ টিআইএন! জাতীয় রাজস্ব বোর্ডের ই-টিআইএন ঠিক ১২ ডিজিটের সংখ্যা হতে হবে।',
        messageEn: 'Invalid TIN! Must be exactly 12 digits.',
      };
    }

    return {
      isValid: true,
      messageBn: 'নম্বর নথিভুক্ত হয়েছে।',
      messageEn: 'Document number accepted.',
    };
  }

  // ------------------------------------------------------------------
  // Legacy / Core Hub Methods
  // ------------------------------------------------------------------
  public searchJobs(query: string, category: string): JobPosting[] {
    let list = INITIAL_JOBS;
    if (category && category !== 'all') {
      list = list.filter((j) => j.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (j) =>
          j.titleBn.toLowerCase().includes(q) ||
          j.titleEn.toLowerCase().includes(q) ||
          j.employerBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public searchEducation(query: string, category: string): EducationItem[] {
    let list = INITIAL_EDUCATION;
    if (category && category !== 'all') {
      list = list.filter((e) => e.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (e) =>
          e.titleBn.toLowerCase().includes(q) ||
          e.institutionBn.toLowerCase().includes(q) ||
          e.titleEn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public searchHealth(query: string, category: string): HealthEmergencyFacility[] {
    let list = INITIAL_HEALTH;
    if (category && category !== 'all') {
      list = list.filter((h) => h.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (h) =>
          h.nameBn.toLowerCase().includes(q) ||
          h.nameEn.toLowerCase().includes(q) ||
          h.addressBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public searchTourism(query: string, category: string): TouristSpot[] {
    let list = INITIAL_TOURISM;
    if (category && category !== 'all') {
      list = list.filter((t) => t.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.nameBn.toLowerCase().includes(q) ||
          t.districtNameBn.toLowerCase().includes(q) ||
          t.descriptionBn.toLowerCase().includes(q)
      );
    }
    return list;
  }

  public getAgriculture(): AgricultureResource[] {
    return INITIAL_AGRICULTURE;
  }

  public getSupportTickets(): SupportTicketRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUPPORT_TICKETS);
      if (data) return JSON.parse(data);
    } catch {
      // safe
    }
    return [];
  }

  public createSupportTicket(
    ticket: Omit<SupportTicketRecord, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ): { success: boolean; ticketId: string } {
    const list = this.getSupportTickets();
    const ticketId = `TKT-2026-${(list.length + 1).toString().padStart(6, '0')}`;
    const newRecord: SupportTicketRecord = {
      ...ticket,
      id: ticketId,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [newRecord, ...list];
    try {
      localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(updated));
    } catch {
      // safe
    }
    return { success: true, ticketId };
  }
}

export const superPlatformService = new SuperPlatformService();
