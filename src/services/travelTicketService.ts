import { INITIAL_TICKET_PROVIDERS, TICKET_CATEGORIES } from '../data/travelTicketData';
import {
  BookingMethod,
  ProviderClassification,
  ServiceScope,
  TicketCategory,
  TicketCategoryType,
  TicketProvider,
  TicketProviderAuditLog,
  VerificationState,
} from '../types/travelTicket';

const STORAGE_KEY = 'onebd_travel_ticket_providers';
const CATEGORIES_KEY = 'onebd_travel_ticket_categories';
const AUDIT_LOG_KEY = 'onebd_travel_ticket_audit_logs';

class TravelTicketService {
  private providers: TicketProvider[] = [];
  private categories: TicketCategory[] = [];
  private auditLogs: TicketProviderAuditLog[] = [];

  constructor() {
    this.init();
  }

  private init() {
    try {
      const storedProv = localStorage.getItem(STORAGE_KEY);
      if (storedProv) {
        this.providers = JSON.parse(storedProv);
      } else {
        this.providers = [...INITIAL_TICKET_PROVIDERS];
        this.saveProviders();
      }
    } catch {
      this.providers = [...INITIAL_TICKET_PROVIDERS];
    }

    try {
      const storedCats = localStorage.getItem(CATEGORIES_KEY);
      if (storedCats) {
        this.categories = JSON.parse(storedCats);
      } else {
        this.categories = [...TICKET_CATEGORIES];
        this.saveCategories();
      }
    } catch {
      this.categories = [...TICKET_CATEGORIES];
    }

    try {
      const storedLogs = localStorage.getItem(AUDIT_LOG_KEY);
      if (storedLogs) {
        this.auditLogs = JSON.parse(storedLogs);
      } else {
        this.auditLogs = [
          {
            id: 'log-seed-1',
            providerId: 'prov-bd-railway',
            providerName: 'বাংলাদেশ রেলওয়ে ই-টিকেটিং সেবা',
            action: 'verify',
            performedBy: 'Mehedi364 (System Admin)',
            timestamp: new Date().toISOString(),
            details: 'Initial system audit verified railway.gov.bd & eticket.railway.gov.bd links.',
          },
          {
            id: 'log-seed-2',
            providerId: 'prov-biman-airlines',
            providerName: 'বিমান বাংলাদেশ এয়ারলাইন্স',
            action: 'verify',
            performedBy: 'Mehedi364 (System Admin)',
            timestamp: new Date().toISOString(),
            details: 'Verified national flag carrier SSL certificates and booking flow.',
          },
        ];
        this.saveLogs();
      }
    } catch {
      this.auditLogs = [];
    }
  }

  private saveProviders() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.providers));
    } catch (e) {
      console.error('Error saving ticket providers:', e);
    }
  }

  private saveCategories() {
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(this.categories));
    } catch (e) {
      console.error('Error saving ticket categories:', e);
    }
  }

  private saveLogs() {
    try {
      localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(this.auditLogs));
    } catch (e) {
      console.error('Error saving ticket audit logs:', e);
    }
  }

  public getCategories(): TicketCategory[] {
    return this.categories;
  }

  public getAllProviders(includeInactive = false): TicketProvider[] {
    if (includeInactive) return this.providers;
    return this.providers.filter((p) => p.isActive);
  }

  public getProviderById(id: string): TicketProvider | undefined {
    return this.providers.find((p) => p.id === id);
  }

  public getAuditLogs(): TicketProviderAuditLog[] {
    return this.auditLogs;
  }

  public searchProviders(params: {
    query?: string;
    category?: TicketCategoryType | 'all';
    classification?: ProviderClassification | 'all';
    verificationStatus?: VerificationState | 'all';
    serviceScope?: ServiceScope | 'all';
    bookingMethod?: BookingMethod | 'all';
    includeInactive?: boolean;
  }): TicketProvider[] {
    let result = this.getAllProviders(params.includeInactive);

    if (params.category && params.category !== 'all') {
      result = result.filter((p) => p.category === params.category);
    }

    if (params.classification && params.classification !== 'all') {
      result = result.filter((p) => p.classification === params.classification);
    }

    if (params.verificationStatus && params.verificationStatus !== 'all') {
      result = result.filter((p) => p.verificationStatus === params.verificationStatus);
    }

    if (params.serviceScope && params.serviceScope !== 'all') {
      result = result.filter((p) => p.serviceScope === params.serviceScope || p.serviceScope === 'both');
    }

    if (params.bookingMethod && params.bookingMethod !== 'all') {
      result = result.filter((p) => p.bookingMethod === params.bookingMethod);
    }

    if (params.query && params.query.trim()) {
      const q = params.query.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.nameBn.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.subcategoryBn.toLowerCase().includes(q) ||
          p.subcategoryEn.toLowerCase().includes(q) ||
          p.descriptionBn.toLowerCase().includes(q) ||
          p.descriptionEn.toLowerCase().includes(q) ||
          p.routesOrCoverageBn.toLowerCase().includes(q) ||
          p.routesOrCoverageEn.toLowerCase().includes(q) ||
          p.officialWebsiteUrl.toLowerCase().includes(q)
      );
    }

    return result;
  }

  public addProvider(
    provider: Omit<TicketProvider, 'id'>,
    adminUser: string
  ): { success: boolean; id?: string; error?: string } {
    // Check duplicates by directBookingUrl or nameEn
    const exists = this.providers.some(
      (p) =>
        p.directBookingUrl.toLowerCase() === provider.directBookingUrl.toLowerCase() ||
        p.nameEn.toLowerCase() === provider.nameEn.toLowerCase()
    );

    if (exists) {
      return { success: false, error: 'একই নামের বা বুকিং লিংকের টিকিট প্রদানকারী ইতিমধ্যেই বিদ্যমান।' };
    }

    const id = `prov-${Date.now().toString(36)}`;
    const newRecord: TicketProvider = {
      ...provider,
      id,
    };

    this.providers.unshift(newRecord);
    this.saveProviders();

    this.auditLogs.unshift({
      id: `log-${Date.now().toString(36)}`,
      providerId: id,
      providerName: newRecord.nameBn,
      action: 'create',
      performedBy: adminUser,
      timestamp: new Date().toISOString(),
      details: `Added new provider in category: ${newRecord.category}`,
    });
    this.saveLogs();

    return { success: true, id };
  }

  public updateProvider(
    id: string,
    updates: Partial<TicketProvider>,
    adminUser: string
  ): { success: boolean; error?: string } {
    const idx = this.providers.findIndex((p) => p.id === id);
    if (idx === -1) {
      return { success: false, error: 'প্রদানকারী রেকর্ড পাওয়া যায়নি।' };
    }

    const current = this.providers[idx];
    const updated = { ...current, ...updates, id };
    this.providers[idx] = updated;
    this.saveProviders();

    this.auditLogs.unshift({
      id: `log-${Date.now().toString(36)}`,
      providerId: id,
      providerName: updated.nameBn,
      action: 'edit',
      performedBy: adminUser,
      timestamp: new Date().toISOString(),
      details: `Updated provider details (${Object.keys(updates).join(', ')})`,
    });
    this.saveLogs();

    return { success: true };
  }

  public toggleProviderStatus(
    id: string,
    adminUser: string
  ): { success: boolean; newStatus?: boolean } {
    const idx = this.providers.findIndex((p) => p.id === id);
    if (idx === -1) return { success: false };

    this.providers[idx].isActive = !this.providers[idx].isActive;
    const newStatus = this.providers[idx].isActive;
    this.saveProviders();

    this.auditLogs.unshift({
      id: `log-${Date.now().toString(36)}`,
      providerId: id,
      providerName: this.providers[idx].nameBn,
      action: 'toggle_status',
      performedBy: adminUser,
      timestamp: new Date().toISOString(),
      details: `Provider active status changed to ${newStatus ? 'ACTIVE' : 'INACTIVE'}`,
    });
    this.saveLogs();

    return { success: true, newStatus };
  }

  public addCategory(
    category: TicketCategory,
    adminUser: string
  ): { success: boolean; error?: string } {
    const exists = this.categories.some((c) => c.id === category.id);
    if (exists) {
      return { success: false, error: 'ক্যাটাগরি আইডি ইতিমধ্যে বিদ্যমান।' };
    }

    this.categories.push(category);
    this.saveCategories();

    this.auditLogs.unshift({
      id: `log-${Date.now().toString(36)}`,
      providerId: category.id,
      providerName: category.nameBn,
      action: 'create',
      performedBy: adminUser,
      timestamp: new Date().toISOString(),
      details: `Created new ticket category: ${category.id}`,
    });
    this.saveLogs();

    return { success: true };
  }

  public resetToDefault() {
    this.providers = [...INITIAL_TICKET_PROVIDERS];
    this.categories = [...TICKET_CATEGORIES];
    this.saveProviders();
    this.saveCategories();
  }
}

export const travelTicketService = new TravelTicketService();
