/**
 * ONEBD Administrative Location Database Verification & Integrity Test Suite
 * Developer: Mehedi364
 */

import { INITIAL_ADMINISTRATIVE_LOCATIONS } from '../src/data/bangladeshAdministrativeLocations.ts';

console.log('=================================================================');
console.log('ONEBD: Testing Bangladesh Administrative Location Module');
console.log('=================================================================');

let totalTests = 0;
let passedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ PASS: ${message}`);
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    process.exitCode = 1;
  }
}

// 1. Dataset Volume and Root Division Check
assert(
  INITIAL_ADMINISTRATIVE_LOCATIONS.length >= 25,
  `Loaded ${INITIAL_ADMINISTRATIVE_LOCATIONS.length} normalized location records`
);

const divisions = INITIAL_ADMINISTRATIVE_LOCATIONS.filter((l) => l.adminType === 'division');
assert(divisions.length === 8, `Exactly 8 official divisions verified in Bangladesh (found ${divisions.length})`);

// 2. Distinct Administrative Type Taxonomy Check
const distinctTypes = new Set(INITIAL_ADMINISTRATIVE_LOCATIONS.map((l) => l.adminType));
assert(
  distinctTypes.has('division') &&
    distinctTypes.has('district') &&
    distinctTypes.has('upazila') &&
    distinctTypes.has('thana') &&
    distinctTypes.has('city_corporation') &&
    distinctTypes.has('municipality') &&
    distinctTypes.has('union_parishad') &&
    distinctTypes.has('ward'),
  'All 8 distinct administrative hierarchy types are represented without conflating'
);

// 3. Parent-Child Relationship Integrity
const allIds = new Set(INITIAL_ADMINISTRATIVE_LOCATIONS.map((l) => l.id));
let brokenParents = 0;
INITIAL_ADMINISTRATIVE_LOCATIONS.forEach((loc) => {
  if (loc.parentId && !allIds.has(loc.parentId)) {
    console.error(`Broken parent link: ${loc.id} references non-existent parent ${loc.parentId}`);
    brokenParents++;
  }
});
assert(brokenParents === 0, 'All child locations reference a valid existing parent location ID');

// 4. Duplicate Prevention Test (Simulated Logic)
function checkDuplicate(records, newRecord) {
  const nameMatch = records.find(
    (l) =>
      l.parentId === newRecord.parentId &&
      l.adminType === newRecord.adminType &&
      l.nameBn.trim().toLowerCase() === newRecord.nameBn.trim().toLowerCase()
  );
  if (nameMatch) return true;

  if (newRecord.bbsGeocode) {
    const codeMatch = records.find((l) => l.bbsGeocode === newRecord.bbsGeocode.trim());
    if (codeMatch) return true;
  }

  return false;
}

// Test Duplicate Detection
const duplicateAttempt = {
  nameBn: 'মৌচাক ইউনিয়ন পরিষদ',
  nameEn: 'Mouchak UP',
  adminType: 'union_parishad',
  parentId: 'upz-kaliakair',
};
assert(
  checkDuplicate(INITIAL_ADMINISTRATIVE_LOCATIONS, duplicateAttempt) === true,
  'Duplicate prevention successfully flagged duplicate name under same parent'
);

const uniqueNewLocation = {
  nameBn: 'আটাবহ ইউনিয়ন পরিষদ',
  nameEn: 'Atabah Union Parishad',
  adminType: 'union_parishad',
  parentId: 'upz-kaliakair',
  bbsGeocode: '3033320199',
};
assert(
  checkDuplicate(INITIAL_ADMINISTRATIVE_LOCATIONS, uniqueNewLocation) === false,
  'Unique new location was accepted by duplicate checker'
);

// 5. Bengali & English Search Filter
const bengaliQuery = 'গাজীপুর';
const bengaliMatches = INITIAL_ADMINISTRATIVE_LOCATIONS.filter(
  (l) => l.nameBn.includes(bengaliQuery) || l.headquartersBn?.includes(bengaliQuery)
);
assert(bengaliMatches.length >= 3, `Bengali search for "${bengaliQuery}" returned ${bengaliMatches.length} records`);

const englishQuery = 'kaliakair';
const englishMatches = INITIAL_ADMINISTRATIVE_LOCATIONS.filter(
  (l) => l.nameEn.toLowerCase().includes(englishQuery) || l.id.includes(englishQuery)
);
assert(englishMatches.length >= 3, `English search for "${englishQuery}" returned ${englishMatches.length} records`);

// 6. Verification Statuses Check
const verifiedCount = INITIAL_ADMINISTRATIVE_LOCATIONS.filter((l) => l.verificationStatus === 'verified').length;
assert(verifiedCount > 0, `${verifiedCount} records officially marked with 'verified' status and BBS source`);

console.log('-----------------------------------------------------------------');
console.log(`Summary: ${passedTests}/${totalTests} tests passed successfully.`);
console.log('=================================================================');
