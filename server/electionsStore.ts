import { readJsonFile, writeJsonFile } from './db.ts';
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
} from '../src/data/electionEcosystemData.ts';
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
} from '../src/types/electionEcosystemTypes.ts';

export interface ElectionsDatabaseStore {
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
  lastUpdated: string;
}

const DB_FILENAME = 'onebd_elections_db.json';

export function getElectionsDb(): ElectionsDatabaseStore {
  const initial: ElectionsDatabaseStore = {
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
    lastUpdated: new Date().toISOString(),
  };

  const loaded = readJsonFile<ElectionsDatabaseStore>(DB_FILENAME, initial);
  // Ensure new collections exist if upgrading older data file
  return {
    elections: Array.isArray(loaded.elections) && loaded.elections.length > 0 ? loaded.elections : initial.elections,
    byElections: Array.isArray(loaded.byElections) && loaded.byElections.length > 0 ? loaded.byElections : initial.byElections,
    candidates: Array.isArray(loaded.candidates) && loaded.candidates.length > 0 ? loaded.candidates : initial.candidates,
    participations: Array.isArray(loaded.participations) && loaded.participations.length > 0 ? loaded.participations : initial.participations,
    affidavits: Array.isArray(loaded.affidavits) && loaded.affidavits.length > 0 ? loaded.affidavits : initial.affidavits,
    parties: Array.isArray(loaded.parties) && loaded.parties.length > 0 ? loaded.parties : initial.parties,
    referendums: Array.isArray(loaded.referendums) && loaded.referendums.length > 0 ? loaded.referendums : initial.referendums,
    localElections: Array.isArray(loaded.localElections) && loaded.localElections.length > 0 ? loaded.localElections : initial.localElections,
    disputes: Array.isArray(loaded.disputes) && loaded.disputes.length > 0 ? loaded.disputes : initial.disputes,
    notices: Array.isArray(loaded.notices) && loaded.notices.length > 0 ? loaded.notices : initial.notices,
    auditLogs: Array.isArray(loaded.auditLogs) ? loaded.auditLogs : initial.auditLogs,
    lastUpdated: loaded.lastUpdated || new Date().toISOString(),
  };
}

export function saveElectionsDb(next: ElectionsDatabaseStore): ElectionsDatabaseStore {
  const stamped: ElectionsDatabaseStore = {
    ...next,
    lastUpdated: new Date().toISOString(),
  };
  writeJsonFile(DB_FILENAME, stamped);
  return stamped;
}

export function appendElectionAudit(
  db: ElectionsDatabaseStore,
  entry: Omit<ElectionEcosystemAuditEntry, 'id' | 'timestamp'>
): ElectionsDatabaseStore {
  const auditRecord: ElectionEcosystemAuditEntry = {
    id: `eaudit-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    ...entry,
  };
  return {
    ...db,
    auditLogs: [auditRecord, ...db.auditLogs].slice(0, 500),
  };
}
