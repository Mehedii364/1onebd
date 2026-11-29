import {
  BY_ELECTIONS_REGISTRY,
  CANDIDATE_AFFIDAVITS_DB,
  CANDIDATE_PARTICIPATION_DB,
  CANDIDATES_MASTER_DB,
  ECOSYSTEM_INITIAL_AUDIT_LOGS,
  ELECTION_DISPUTES_DB,
  ELECTION_NOTICES_DB,
  ELECTIONS_ECOSYSTEM_RECORDS,
  LOCAL_ELECTIONS_DB,
  POLITICAL_PARTIES_ECOSYSTEM_DB,
  REFERENDUMS_ARCHIVE_DB,
} from '../data/electionEcosystemData';
import type {
  ByElectionRegistryRecord,
  CandidateAffidavitProfile,
  CandidateMasterProfile,
  CandidateParticipationRecord,
  ElectionDisputeRecord,
  ElectionEcosystemAuditEntry,
  ElectionMasterRecord,
  ElectionNoticeRecord,
  LocalElectionRecord,
  PoliticalPartyProfile,
  ReferendumArchiveRecord,
} from '../types/electionEcosystemTypes';

export interface ElectionEcosystemDataset {
  elections: ElectionMasterRecord[];
  byElections: ByElectionRegistryRecord[];
  candidates: CandidateMasterProfile[];
  participations: CandidateParticipationRecord[];
  affidavits: CandidateAffidavitProfile[];
  parties: PoliticalPartyProfile[];
  referendums: ReferendumArchiveRecord[];
  localElections: LocalElectionRecord[];
  disputes: ElectionDisputeRecord[];
  notices: ElectionNoticeRecord[];
  auditLogs: ElectionEcosystemAuditEntry[];
  lastUpdated?: string;
}

const TOKEN_STORAGE_KEY = 'onebd_api_session_token';

export const FALLBACK_ECOSYSTEM_DATASET: ElectionEcosystemDataset = {
  elections: ELECTIONS_ECOSYSTEM_RECORDS,
  byElections: BY_ELECTIONS_REGISTRY,
  candidates: CANDIDATES_MASTER_DB,
  participations: CANDIDATE_PARTICIPATION_DB,
  affidavits: CANDIDATE_AFFIDAVITS_DB,
  parties: POLITICAL_PARTIES_ECOSYSTEM_DB,
  referendums: REFERENDUMS_ARCHIVE_DB,
  localElections: LOCAL_ELECTIONS_DB,
  disputes: ELECTION_DISPUTES_DB,
  notices: ELECTION_NOTICES_DB,
  auditLogs: ECOSYSTEM_INITIAL_AUDIT_LOGS,
};

function getAuthHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  try {
    const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  } catch {}
  return headers;
}

export const electionsApiService = {
  async fetchEcosystem(): Promise<{ dataset: ElectionEcosystemDataset; isLiveBackend: boolean }> {
    try {
      const res = await fetch('/api/elections/ecosystem', {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Backend unavailable');
      const json = await res.json();
      if (json?.status === 'success' && json.data) {
        return { dataset: json.data as ElectionEcosystemDataset, isLiveBackend: true };
      }
      throw new Error('Unexpected response format');
    } catch {
      return { dataset: FALLBACK_ECOSYSTEM_DATASET, isLiveBackend: false };
    }
  },

  async loginBackend(username: string, password: string): Promise<{ ok: boolean; error?: string; role?: string }> {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        return { ok: false, error: json.error || 'Authentication failed' };
      }
      if (json.sessionToken) {
        try {
          sessionStorage.setItem(TOKEN_STORAGE_KEY, json.sessionToken);
        } catch {}
      }
      return { ok: true, role: json.user?.role };
    } catch {
      return { ok: false, error: 'Network error communicating with backend' };
    }
  },

  async checkBackendSession(): Promise<{ authenticated: boolean; username?: string; role?: string }> {
    try {
      const res = await fetch('/api/auth/me', {
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (!res.ok) return { authenticated: false };
      const json = await res.json();
      return {
        authenticated: Boolean(json.authenticated),
        username: json.user?.username,
        role: json.user?.role,
      };
    } catch {
      return { authenticated: false };
    }
  },

  async upsertRecord(collection: keyof ElectionEcosystemDataset, record: any): Promise<ElectionEcosystemDataset> {
    const res = await fetch('/api/elections/admin/upsert', {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include',
      body: JSON.stringify({ collection, record }),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Failed to save record');
    }
    return json.data as ElectionEcosystemDataset;
  },

  async verifyRecord(params: {
    collection: keyof ElectionEcosystemDataset;
    recordId: string;
    newStatus?: string;
    resultStatus?: string;
    notes?: string;
  }): Promise<ElectionEcosystemDataset> {
    const res = await fetch('/api/elections/admin/verify', {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include',
      body: JSON.stringify(params),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Verification failed');
    }
    return json.data as ElectionEcosystemDataset;
  },

  async importCsvRows(collection: keyof ElectionEcosystemDataset, rows: any[]): Promise<{ importedCount: number; data: ElectionEcosystemDataset }> {
    const res = await fetch('/api/elections/admin/import-csv', {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include',
      body: JSON.stringify({ collection, rows }),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Bulk import failed');
    }
    return { importedCount: json.importedCount, data: json.data as ElectionEcosystemDataset };
  },

  getCsvExportUrl(collection: 'elections' | 'by_elections' | 'candidates'): string {
    return `/api/elections/export-csv?collection=${encodeURIComponent(collection)}`;
  },
};
