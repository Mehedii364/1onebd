export type VerificationStatus =
  | 'DRAFT'
  | 'PENDING_VERIFICATION'
  | 'VERIFIED'
  | 'PUBLISHED'
  | 'REJECTED'
  | 'ARCHIVED';

export type ElectionType =
  | 'national_parliament'
  | 'city_corporation'
  | 'upazila_parishad'
  | 'pourashava'
  | 'union_parishad'
  | 'by_election'
  | 'referendum';

export type OfficialLevel =
  | 'senior_secretary'
  | 'secretary'
  | 'additional_secretary'
  | 'joint_secretary'
  | 'deputy_secretary'
  | 'divisional_commissioner'
  | 'deputy_commissioner'
  | 'uno'
  | 'ac_land';

export interface ParliamentRecord {
  id: string;
  number: number;
  titleBn: string;
  titleEn: string;
  durationBn: string;
  durationEn: string;
  electionDate: string;
  firstSitting: string;
  dissolutionDate: string | null;
  totalSeats: number;
  generalSeats: number;
  reservedWomenSeats: number;
  speakerBn: string;
  speakerEn: string;
  deputySpeakerBn: string;
  leaderOfHouseBn: string;
  leaderOfOppositionBn: string;
  status: 'active' | 'dissolved' | 'upcoming_roadmap';
  keyLegislationCount: number;
  sessionsCount: number;
  notesBn: string;
  sourceUrl: string;
}

export interface ConstituencySeat {
  id: string;
  seatNumber: number;
  seatCode: string;
  nameBn: string;
  nameEn: string;
  divisionBn: string;
  divisionEn: string;
  districtBn: string;
  districtEn: string;
  coveredUpazilasBn: string;
  coveredUpazilasEn: string;
  totalVoters: number;
  returningOfficerBn: string;
  returningOfficerPhone: string;
  returningOfficerEmail: string;
  status2026: 'valid_final' | 'delimitation_review';
  lastWinnerBn?: string;
  lastPartyBn?: string;
  turnoutHistoryPct?: number;
}

export interface CabinetMinisterRecord {
  id: string;
  personNameBn: string;
  personNameEn: string;
  designationBn: string;
  designationEn: string;
  rankOrder: number;
  isChiefAdvisorOrPM: boolean;
  ministriesBn: string[];
  ministriesEn: string[];
  portfolioBn: string;
  portfolioEn: string;
  secretariatBuildingBn: string;
  officePhone: string;
  altPhone?: string;
  email: string;
  appointmentDate: string;
  statusBn: string;
  gazetteRef: string;
  verifiedSourceUrl: string;
}

export interface ConstitutionalInstitution {
  id: string;
  nameBn: string;
  nameEn: string;
  constitutionalStatus: 'constitutional' | 'statutory_commission' | 'judicial';
  articleRef: string;
  headTitleBn: string;
  headTitleEn: string;
  currentHeadBn: string;
  currentHeadEn: string;
  establishedDate: string;
  officeAddressBn: string;
  phone: string;
  email: string;
  website: string;
  mandateBn: string;
  mandateEn: string;
  citizenServicesOfferedBn: string[];
}

export interface FieldOfficerRecord {
  id: string;
  nameBn: string;
  nameEn: string;
  level: OfficialLevel;
  designationBn: string;
  designationEn: string;
  postingLocationBn: string;
  postingLocationEn: string;
  divisionBn: string;
  districtBn: string;
  upazilaBn?: string;
  cadre: string;
  batchNumber?: string;
  joiningDate: string;
  officePhone: string;
  mobile: string;
  email: string;
  officeAddressBn: string;
  verificationStatus: VerificationStatus;
  verifiedSourceUrl: string;
}

export interface PoliticalPartyRecord {
  id: string;
  partyCode: string;
  nameBn: string;
  nameEn: string;
  electoralSymbolBn: string;
  electoralSymbolEn: string;
  symbolEmoji: string;
  registrationNumber: string;
  registrationDate: string;
  centralOfficeAddressBn: string;
  partyChiefBn: string;
  secretaryGeneralBn: string;
  website: string;
  isRegisteredEC: boolean;
}

export interface PollingCentreRecord {
  id: string;
  seatNumber: number;
  constituencyNameBn: string;
  centreCode: number;
  centreNameBn: string;
  centreNameEn: string;
  divisionBn: string;
  districtBn: string;
  upazilaBn: string;
  unionOrWardBn: string;
  totalVoters: number;
  maleBooths: number;
  femaleBooths: number;
  totalBooths: number;
  presidingOfficerBn: string;
  isAccessibleDisability: boolean;
  contactEmergency: string;
}

export interface ElectionResultRecord {
  id: string;
  electionYear: number;
  parliamentNumber: number;
  electionTitleBn: string;
  constituencySeatNumber: number;
  constituencyNameBn: string;
  districtBn: string;
  divisionBn: string;
  totalElectors: number;
  votesCast: number;
  validVotes: number;
  rejectedVotes: number;
  turnoutPct: number;
  winnerNameBn: string;
  winnerPartyBn: string;
  winnerVotes: number;
  winnerVotePct: number;
  runnerUpNameBn: string;
  runnerUpPartyBn: string;
  runnerUpVotes: number;
  runnerUpVotePct: number;
  victoryMargin: number;
  gazetteNotificationUrl: string;
  verifiedDate: string;
}

export interface GazetteNoticeRecord {
  id: string;
  memoNumber: string;
  titleBn: string;
  titleEn: string;
  issuingAuthorityBn: string;
  category: 'appointment' | 'delimitation' | 'election_order' | 'rule' | 'gazette_special';
  publishedDate: string;
  effectiveDate: string;
  pdfUrl: string;
  sourceUrl: string;
  summaryBn: string;
  verificationStatus: VerificationStatus;
}

export interface VerificationLogRecord {
  id: string;
  entityTable: string;
  recordIdentifier: string;
  sourceName: string;
  sourceUrl: string;
  sourceDocRef?: string;
  status: VerificationStatus;
  verifiedBy: string;
  verificationNotesBn: string;
  timestamp: string;
}
