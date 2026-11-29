export type EcosystemElectionTypeCode =
  | 'national_parliament'
  | 'parliamentary_by_election'
  | 'reserved_women_seats'
  | 'presidential'
  | 'national_referendum'
  | 'city_corporation'
  | 'municipality'
  | 'upazila_parishad'
  | 'union_parishad'
  | 'district_council'
  | 'other_ec_election';

export type ByElectionLifecycleStatus =
  | 'Scheduled'
  | 'Nomination Open'
  | 'Scrutiny'
  | 'Withdrawal'
  | 'Voting'
  | 'Counting'
  | 'Result Published'
  | 'Gazette Published'
  | 'Cancelled'
  | 'Postponed';

export type ElectionResultStatusLevel =
  | 'provisional'
  | 'unofficial_media'
  | 'declared'
  | 'gazetted';

export type CandidateBallotStatus =
  | 'winner'
  | 'defeated'
  | 'independent'
  | 'rejected'
  | 'withdrawn'
  | 'uncontested'
  | 'pending';

export type EcosystemVerificationWorkflow =
  | 'DRAFT'
  | 'PENDING_VERIFICATION'
  | 'VERIFIED'
  | 'PUBLISHED';

export interface ElectionTypeDefinition {
  code: EcosystemElectionTypeCode;
  nameBn: string;
  nameEn: string;
  scopeBn: string;
  scopeEn: string;
  legalBasisBn: string;
}

export interface ElectionScheduleMilestone {
  stageCode: string;
  labelBn: string;
  labelEn: string;
  date: string;
  completed: boolean;
}

export interface ElectionMasterRecord {
  id: string;
  slug: string;
  typeCode: EcosystemElectionTypeCode;
  year: number;
  parliamentNumber?: number;
  titleBn: string;
  titleEn: string;
  geographicalScopeBn: string;
  geographicalScopeEn: string;
  announcementDate?: string;
  votingDate: string;
  totalSeatsOrOffices: number;
  registeredVoters?: number;
  votesCast?: number;
  turnoutPct?: number;
  status: ByElectionLifecycleStatus | 'Historical Archive';
  resultStatus: ElectionResultStatusLevel;
  summaryBn: string;
  summaryEn: string;
  partySeatSummary?: {
    partyId: string;
    partyNameBn: string;
    partyNameEn: string;
    seatsWon: number;
    voteSharePct?: number;
    colorHex: string;
  }[];
  schedules?: ElectionScheduleMilestone[];
  sourceNameBn: string;
  sourceUrl: string;
  verificationStatus: EcosystemVerificationWorkflow;
}

export interface ByElectionRegistryRecord {
  id: string;
  slug: string;
  electionId: string;
  electionNameBn: string;
  electionNameEn: string;
  electionType: 'parliamentary_by_election' | 'local_by_election';
  constituencyNo?: number;
  constituencyNameBn: string;
  constituencyNameEn: string;
  districtBn: string;
  divisionBn: string;
  previousHolderBn: string;
  previousHolderEn: string;
  vacancyDate: string;
  vacancyReasonBn: string;
  vacancyReasonEn: string;
  announcementDate: string;
  nominationDeadline: string;
  scrutinyDate: string;
  appealDeadline: string;
  withdrawalDeadline: string;
  symbolAllocationDate: string;
  votingDate: string;
  countingDate: string;
  pollingCentresCount?: number;
  turnoutPct?: number;
  winnerNameBn?: string;
  winnerPartyBn?: string;
  gazettePublicationRef?: string;
  resultStatus: ElectionResultStatusLevel;
  currentStatus: ByElectionLifecycleStatus;
  candidates: {
    candidateId: string;
    nameBn: string;
    nameEn: string;
    partyBn: string;
    symbolBn: string;
    votes?: number;
    votePct?: number;
    ballotStatus: CandidateBallotStatus;
  }[];
  sourceNoteBn: string;
  sourceLinks: { label: string; url: string }[];
  verificationStatus: EcosystemVerificationWorkflow;
}

export interface CandidateMasterProfile {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  photoUrl?: string;
  biographyBn: string;
  biographyEn: string;
  educationBn: string;
  occupationBn: string;
  homeDistrictBn: string;
  publicContactPhone?: string;
  publicEmail?: string;
  linkedParliamentSeatNo?: number;
  verifiedSourceRefs: { label: string; url: string }[];
  verificationStatus: EcosystemVerificationWorkflow;
}

export interface CandidateParticipationRecord {
  id: string;
  electionId: string;
  electionYear: number;
  electionTitleBn: string;
  electionTypeCode: EcosystemElectionTypeCode;
  candidateId: string;
  constituencyNo?: number;
  constituencySlug?: string;
  constituencyNameBn: string;
  districtBn: string;
  divisionBn: string;
  partyId: string;
  partyNameBn: string;
  partyNameEn: string;
  symbolBn: string;
  nominationStatus: 'valid' | 'rejected' | 'appeal_reinstated';
  scrutinyStatus: 'approved' | 'rejected';
  withdrawalStatus: 'active' | 'withdrawn';
  finalBallotStatus: 'contesting' | 'withdrawn' | 'rejected' | 'uncontested';
  voteCount?: number;
  votePercentage?: number;
  resultPosition?: number;
  winningStatus: CandidateBallotStatus;
  gazetteReference?: string;
  resultStatus: ElectionResultStatusLevel;
}

export interface CandidateAffidavitProfile {
  id: string;
  candidateId: string;
  candidateNameBn: string;
  electionId: string;
  electionYear: number;
  constituencyNameBn: string;
  educationDeclaredBn: string;
  professionDeclaredBn: string;
  annualIncomeBn: string;
  movableAssetsBn: string;
  immovableAssetsBn: string;
  liabilitiesAndLoansBn: string;
  taxPaidBn: string;
  annualExpenditureBn: string;
  electionExpenditureDeclaredBn: string;
  electionExpenseLimitBn: string;
  criminalCaseDisclosureBn: string;
  submissionDate: string;
  officialDocumentUrl: string;
  verificationStatus: EcosystemVerificationWorkflow;
}

export interface PoliticalPartyProfile {
  id: string;
  slug: string;
  partyCode: string;
  nameBn: string;
  nameEn: string;
  historicalNamesBn: string[];
  registrationNo: string;
  registrationDate: string;
  isRegisteredEC: boolean;
  symbolBn: string;
  symbolEn: string;
  presidentOrChiefBn: string;
  secretaryGeneralBn: string;
  centralOfficeBn: string;
  website: string;
  seatsIn2026Parliament?: number;
  foundedYear: number;
  colorHex: string;
  electionsParticipatedSummaryBn: string;
}

export interface ReferendumArchiveRecord {
  id: string;
  electionId: string;
  year: number;
  titleBn: string;
  titleEn: string;
  questionBn: string;
  questionEn: string;
  votingDate: string;
  turnoutPct?: number;
  yesPct?: number;
  noPct?: number;
  yesVotes?: number;
  noVotes?: number;
  resultStatus: ElectionResultStatusLevel;
  officialOutcomeBn: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface LocalElectionRecord {
  id: string;
  bodyType:
    | 'city_corporation'
    | 'municipality'
    | 'upazila_parishad'
    | 'union_parishad'
    | 'district_council';
  bodyNameBn: string;
  bodyNameEn: string;
  officeRoleBn: 'মেয়র' | 'চেয়ারম্যান' | 'কাউন্সিলর' | 'সদস্য';
  wardOrAreaBn: string;
  districtBn: string;
  divisionBn: string;
  officeholderNameBn: string;
  politicalAffiliationBn: string;
  electionYear: number;
  termStart: string;
  termEnd: string;
  resultSummaryBn: string;
  resultStatus: ElectionResultStatusLevel;
  hasByElectionHistory: boolean;
  byElectionNoteBn?: string;
  sourceUrl: string;
}

export interface ElectionDisputeRecord {
  id: string;
  electionId: string;
  constituencyNameBn: string;
  caseReference: string;
  petitionerBn: string;
  forumBn: string;
  summaryBn: string;
  filingDate: string;
  status: 'Pending Hearing' | 'Recount Ordered' | 'Dismissed' | 'Seat Declared Vacant' | 'Disposed';
  sourceUrl: string;
}

export interface ElectionNoticeRecord {
  id: string;
  electionId: string;
  memoNo: string;
  titleBn: string;
  titleEn: string;
  categoryBn: string;
  publishedDate: string;
  summaryBn: string;
  officialUrl: string;
}

export interface ElectionEcosystemAuditEntry {
  id: string;
  actorUsername: string;
  actorRole: string;
  actionType: string;
  targetCollection: string;
  targetRecordId: string;
  previousStatus?: string;
  newStatus?: string;
  notesBn: string;
  timestamp: string;
}
