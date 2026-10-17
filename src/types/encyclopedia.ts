// ====================================================================
// ONEBD: Comprehensive Bangladesh National Encyclopedia Types
// Covers All Dimensions of Bangladesh with 100% Verified Data
// Developer: Mehedi364
// ====================================================================

export interface NationalSymbolItem {
  id: string;
  category: 'emblem' | 'flag' | 'anthem' | 'nature' | 'heritage' | 'memorial';
  titleBn: string;
  titleEn: string;
  scientificOrSpecificName?: string;
  descriptionBn: string;
  descriptionEn: string;
  adoptedYear?: number;
  designerOrCreatorBn?: string;
  significanceBn: string;
  keyFactsBn: string[];
}

export interface DetailedDistrictProfile {
  id: string;
  divisionId: string;
  divisionNameBn: string;
  nameBn: string;
  nameEn: string;
  headquartersBn: string;
  establishedYear: number;
  areaSqKm: number;
  population2022: number;
  literacyRate: number;
  upazilaCount: number;
  unionCount: number;
  majorRivers: string[];
  famousFoodsAndGi: string[];
  historicalSites: string[];
  prominentPersonalities: string[];
  dcWebsite: string;
  dcOfficeHelpline: string;
  postalCodeHeadquarters: string;
  coordinates: { lat: number; lng: number };
  economicSpecialtyBn: string;
}

export interface BangladeshRiver {
  id: string;
  nameBn: string;
  nameEn: string;
  lengthInBangladeshKm: number;
  totalLengthKm: number;
  originLocationBn: string;
  outflowLocationBn: string;
  districtsTraversed: string[];
  economicSignificanceBn: string;
  isTransboundary: boolean;
}

export interface BangladeshPort {
  id: string;
  portType: 'sea_port' | 'land_port' | 'river_port';
  nameBn: string;
  nameEn: string;
  districtBn: string;
  operatingAuthorityBn: string;
  establishedYear: number;
  annualCargoOrPassageCapacityBn: string;
  connectedBorderOrCountryBn?: string;
  officialWebsite?: string;
  importanceBn: string;
}

export interface WorldHeritageAndGiProduct {
  id: string;
  category: 'unesco_cultural' | 'unesco_natural' | 'unesco_intangible' | 'ramsar_wetland' | 'certified_gi';
  titleBn: string;
  titleEn: string;
  recognitionYear: number;
  recognitionBodyBn: string;
  districtOrRegionBn: string;
  certificateOrReferenceNo?: string;
  descriptionBn: string;
  uniquenessBn: string;
}

export interface HigherEducationInstitute {
  id: string;
  instituteType: 'public_university' | 'engineering_university' | 'agricultural_university' | 'medical_university' | 'govt_medical_college';
  nameBn: string;
  nameEn: string;
  shortCode: string;
  establishedYear: number;
  districtBn: string;
  campusLocationBn: string;
  viceChancellorOrPrincipalBn: string;
  approxStudentCount: number;
  website: string;
  admissionPortalUrl: string;
}

export interface NationalHotline {
  id: string;
  shortcode: string;
  titleBn: string;
  titleEn: string;
  operatingDepartmentBn: string;
  ministryBn: string;
  isTollFree: boolean;
  serviceHoursBn: string;
  chargeInfoBn: string;
  category: 'emergency' | 'citizen_services' | 'health' | 'agriculture' | 'legal' | 'women_children' | 'rights';
  purposeBn: string;
  directDialUri: string;
}

export interface NationalMegaProject {
  id: string;
  titleBn: string;
  titleEn: string;
  sector: 'transport' | 'power_energy' | 'urban_transit' | 'port_maritime' | 'aviation';
  lengthOrCapacityBn: string;
  totalInvestmentCostBn: string;
  inaugurationDate: string;
  implementingAgencyBn: string;
  economicImpactBn: string;
  engineeringHighlightsBn: string[];
}

export interface BirSreshthoRecord {
  id: string;
  nameBn: string;
  nameEn: string;
  rankAndServiceBn: string;
  sectorNo: number;
  birthDate: string;
  birthPlaceDistrictBn: string;
  martyrdomDate: string;
  martyrdomPlaceBn: string;
  restingPlaceBn: string;
  heroicDeedSummaryBn: string;
}

export interface ConstitutionalFramework {
  id: string;
  category: 'state_organ' | 'core_principle' | 'vital_article' | 'constitutional_body';
  titleBn: string;
  titleEn: string;
  articleReferenceBn?: string;
  descriptionBn: string;
  keyResponsibilitiesBn: string[];
}
