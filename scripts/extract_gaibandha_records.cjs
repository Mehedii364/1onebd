const fs = require('fs');
const path = require('path');

// Complete source-traceable record database for Gaibandha District Census 2022
// Primary and exclusive source: BBS Population and Housing Census 2022, District Report: Gaibandha (Published June 2024, ISBN: 978-984-475-228-3)

const records = [
  // --- DISTRICT LEVEL ADMINISTRATIVE & GEOGRAPHIC RECORDS ---
  {
    record_id: 'GAI-ADM-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Total Area (Sq. km)',
    original_value: '2114.77',
    standardized_value: 2114.77,
    unit: 'sq km',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (02)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Documented on PDF page xiii (printed 25) and xxvii (printed 39).'
  },
  {
    record_id: 'GAI-ADM-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Upazilas',
    original_value: '7',
    standardized_value: 7,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: 'All 7 upazilas verified: Fulchhari, Gaibandha Sadar, Gobindaganj, Palashbari, Sadullapur, Saghata, Sundarganj.'
  },
  {
    record_id: 'GAI-ADM-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Paurashavas',
    original_value: '4',
    standardized_value: 4,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Municipalities in Gaibandha Sadar, Gobindaganj, Palashbari, and Sundarganj.'
  },
  {
    record_id: 'GAI-ADM-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Unions',
    original_value: '81',
    standardized_value: 81,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Decreased from 82 in 2011 to 81 in 2022 due to municipality expansion.'
  },
  {
    record_id: 'GAI-ADM-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Paura Wards',
    original_value: '36',
    standardized_value: 36,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: '9 wards per paurashava across 4 paurashavas (36 total).'
  },
  {
    record_id: 'GAI-ADM-06',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Mauzas',
    original_value: '1105',
    standardized_value: 1105,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Populated and depopulated mauzas enumerated in 2022.'
  },
  {
    record_id: 'GAI-ADM-07',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Villages',
    original_value: '1224',
    standardized_value: 1224,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Total rural villages recorded in 2022.'
  },
  {
    record_id: 'GAI-ADM-08',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Number of Mahallas',
    original_value: '134',
    standardized_value: 134,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (01)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Urban subdivisions (mahallas) in municipal areas.'
  },

  // --- DISTRICT TOTAL POPULATION & DEMOGRAPHICS ---
  {
    record_id: 'GAI-POP-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Total Enumerated Population',
    original_value: '2562233',
    standardized_value: 2562233,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (03)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Includes male (1,241,113), female (1,320,967) and hijra (153).'
  },
  {
    record_id: 'GAI-POP-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Male Population',
    original_value: '1241113',
    standardized_value: 1241113,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (03)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Represents 48.44% of total population.'
  },
  {
    record_id: 'GAI-POP-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Female Population',
    original_value: '1320967',
    standardized_value: 1320967,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (03)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Represents 51.56% of total population.'
  },
  {
    record_id: 'GAI-POP-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Hijra Population',
    original_value: '153',
    standardized_value: 153,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (03)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Enumerated separately in 2022 (95 in rural areas, 58 in urban areas).'
  },
  {
    record_id: 'GAI-POP-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Rural Population',
    original_value: '2165498',
    standardized_value: 2165498,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (03)',
    verification_status: 'Verified against PDF',
    verification_notes: '84.52% of district population resides in rural areas.'
  },
  {
    record_id: 'GAI-POP-06',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Urban Population',
    original_value: '396735',
    standardized_value: 396735,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (03)',
    verification_status: 'Verified against PDF',
    verification_notes: '15.48% of district population resides in urban areas (up from 8.85% in 2011).'
  },
  {
    record_id: 'GAI-POP-07',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Population Density',
    original_value: '1212',
    standardized_value: 1212,
    unit: 'person/sq km',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Key Indicators (11)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Persons per sq km; increased from 1125 in 2011 and 981 in 2001.'
  },
  {
    record_id: 'GAI-POP-08',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Sex Ratio (Males per 100 Females)',
    original_value: '93.95',
    standardized_value: 93.95,
    unit: 'ratio',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Key Indicators (12)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 93.73, Urban: 95.21.'
  },
  {
    record_id: 'GAI-POP-09',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Average Annual Growth Rate',
    original_value: '0.78',
    standardized_value: 0.78,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Key Indicators (10)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Exponential annual growth rate (decreased from 1.06% in 2011).'
  },
  {
    record_id: 'GAI-POP-10',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Dependency Ratio',
    original_value: '56.97',
    standardized_value: 56.97,
    unit: 'ratio',
    reference_year: 2022,
    pdf_page_number: 27,
    source_table: 'Key Indicators (14)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 57.67, Urban: 53.23 (substantially down from 76.35 in 2011).'
  },
  {
    record_id: 'GAI-POP-11',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Child-Woman Ratio',
    original_value: '353.21',
    standardized_value: 353.21,
    unit: 'ratio',
    reference_year: 2022,
    pdf_page_number: 27,
    source_table: 'Key Indicators (13)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Children aged 0-4 per 1,000 women aged 15-49 (Rural: 359.20, Urban: 321.49).'
  },
  {
    record_id: 'GAI-POP-12',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Slum Population',
    original_value: '5676',
    standardized_value: 5676,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 25,
    source_table: 'Key Indicators (05)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 2,713, Female: 2,962, Hijra: 1.'
  },
  {
    record_id: 'GAI-POP-13',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Floating Population',
    original_value: '61',
    standardized_value: 61,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Key Indicators (06)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 11, Urban: 50 (Male: 39, Female: 22 counted on census night).'
  },
  {
    record_id: 'GAI-POP-14',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Ethnic Population',
    original_value: '4150',
    standardized_value: 4150,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Key Indicators (07)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 2,044, Female: 2,106.'
  },

  // --- RELIGION (DISTRICT) ---
  {
    record_id: 'GAI-REL-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Muslim Population',
    original_value: '2380128',
    standardized_value: 2380128,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.13 / Key Indicators (09)',
    verification_status: 'Verified against PDF',
    verification_notes: '92.89% of district population.'
  },
  {
    record_id: 'GAI-REL-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Hindu Population',
    original_value: '177593',
    standardized_value: 177593,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.13 / Key Indicators (09)',
    verification_status: 'Verified against PDF',
    verification_notes: '6.93% of district population.'
  },
  {
    record_id: 'GAI-REL-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Christian Population',
    original_value: '3502',
    standardized_value: 3502,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.13 / Key Indicators (09)',
    verification_status: 'Verified against PDF',
    verification_notes: '0.14% of district population (predominantly in Gobindaganj: 3,368).'
  },
  {
    record_id: 'GAI-REL-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Buddhist Population',
    original_value: '111',
    standardized_value: 111,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.13 / Key Indicators (09)',
    verification_status: 'Verified against PDF',
    verification_notes: '0.004% of district population.'
  },
  {
    record_id: 'GAI-REL-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Other Religions Population',
    original_value: '899',
    standardized_value: 899,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.13 / Key Indicators (09)',
    verification_status: 'Verified against PDF',
    verification_notes: '0.035% of district population.'
  },

  // --- LITERACY & EDUCATION (DISTRICT) ---
  {
    record_id: 'GAI-EDU-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '67.00',
    standardized_value: 67.0,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 27,
    source_table: 'Table 3.1.15 / Key Indicators (17)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 70.31%, Female: 63.96% (significantly improved from 42.81% in 2011).'
  },
  {
    record_id: 'GAI-EDU-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Rural Literacy Rate (7 Years and above)',
    original_value: '65.54',
    standardized_value: 65.54,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 27,
    source_table: 'Table 3.1.15 / Key Indicators (17)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 68.82%, Female: 62.52%.'
  },
  {
    record_id: 'GAI-EDU-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Urban Literacy Rate (7 Years and above)',
    original_value: '74.91',
    standardized_value: 74.91,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 27,
    source_table: 'Table 3.1.15 / Key Indicators (17)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 78.24%, Female: 71.77%.'
  },
  {
    record_id: 'GAI-EDU-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Adult Literacy Rate (15 Years and above)',
    original_value: '61.02',
    standardized_value: 61.02,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 31,
    source_table: 'Key Indicators (01 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 64.75%, Female: 57.70%; Rural: 59.26%, Urban: 70.44%.'
  },
  {
    record_id: 'GAI-EDU-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Literacy Rate (5 Years and above)',
    original_value: '66.40',
    standardized_value: 66.4,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 69.47%, Female: 63.55%.'
  },

  // --- HOUSEHOLDS & HOUSING CHARACTERISTICS (DISTRICT) ---
  {
    record_id: 'GAI-HH-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Total Number of Households',
    original_value: '700288',
    standardized_value: 700288,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 29,
    source_table: 'Table 3.2.1 / Key Indicators (23)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Includes floating households (594,227 rural, 106,061 urban).'
  },
  {
    record_id: 'GAI-HH-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'General Households',
    original_value: '697320',
    standardized_value: 697320,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 29,
    source_table: 'Table 3.2.2 / Key Indicators (24)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 592,328, Urban: 104,992 (excluding institutional 536, others 2,373).'
  },
  {
    record_id: 'GAI-HH-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Average Household Size',
    original_value: '3.63',
    standardized_value: 3.63,
    unit: 'person/HH',
    reference_year: 2022,
    pdf_page_number: 29,
    source_table: 'Table 3.2.16 / Key Indicators (26)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Average members per general household (Rural: 3.62, Urban: 3.66; down from 3.88 in 2011).'
  },
  {
    record_id: 'GAI-HH-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Total Number of Dwellings',
    original_value: '806307',
    standardized_value: 806307,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 29,
    source_table: 'Table 3.2.7 / Key Indicators (25)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 697,268, Urban: 109,039 dwellings.'
  },
  {
    record_id: 'GAI-HH-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Electricity Coverage (National Grid)',
    original_value: '96.74',
    standardized_value: 96.74,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 30,
    source_table: 'Table 3.2.13 / Key Indicators (31)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Solar: 1.68%, Others: 0.24%, No electricity: 1.34% (increased from 29.44% in 2011).'
  },
  {
    record_id: 'GAI-HH-06',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Main Drinking Water (Tubewell)',
    original_value: '99.31',
    standardized_value: 99.31,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 30,
    source_table: 'Table 3.2.9 / Key Indicators (29)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Deep/shallow tubewell is source for 692,542 HHs; Tap/pipe: 0.63%.'
  },
  {
    record_id: 'GAI-HH-07',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Safe Toilet Facilities (Flush/Pour)',
    original_value: '47.02',
    standardized_value: 47.02,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 30,
    source_table: 'Table 3.2.10 / Key Indicators (30)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Pit latrine with slab: 24.23%, Open defecation decreased to 3.72% (from 25.88% in 2011).'
  },
  {
    record_id: 'GAI-HH-08',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Handwashing with Soap and Water',
    original_value: '60.87',
    standardized_value: 60.87,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 32,
    source_table: 'Table 3.2.12 / Key Indicators (12 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 58.37%, Urban: 74.96%.'
  },
  {
    record_id: 'GAI-HH-09',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Dwelling Structure: Kancha',
    original_value: '76.48',
    standardized_value: 76.48,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 29,
    source_table: 'Key Indicators (27)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Semi-pucca: 19.02%, Pucca: 4.28%, Jhupri: 0.22%.'
  },

  // --- TECHNOLOGY & FINANCIAL INCLUSION (DISTRICT) ---
  {
    record_id: 'GAI-TECH-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Own Mobile Phone (15 Years and above)',
    original_value: '65.19',
    standardized_value: 65.19,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 31,
    source_table: 'Key Indicators (04 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 83.78%, Female: 48.69%, Hijra: 78.62%.'
  },
  {
    record_id: 'GAI-TECH-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Internet Users (15 Years and above)',
    original_value: '21.00',
    standardized_value: 21.0,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 31,
    source_table: 'Key Indicators (05 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 31.03%, Female: 12.10%, Hijra: 33.79% (Rural: 19.02%, Urban: 31.67%).'
  },
  {
    record_id: 'GAI-FIN-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Account in Financial Institution (15+)',
    original_value: '24.66',
    standardized_value: 24.66,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 31,
    source_table: 'Key Indicators (06 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Bank/insurance/micro-credit/post office (Male: 30.58%, Female: 19.40%).'
  },
  {
    record_id: 'GAI-FIN-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Mobile Banking Account (15+)',
    original_value: '46.97',
    standardized_value: 46.97,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 31,
    source_table: 'Key Indicators (07 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 63.51%, Female: 32.27%, Hijra: 55.17% (Rural: 46.24%, Urban: 50.84%).'
  },
  {
    record_id: 'GAI-FIN-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: null,
    upazila_name_en: null,
    administrative_unit: 'District',
    indicator_name: 'Foreign Remittance Recipient Household',
    original_value: '1.87',
    standardized_value: 1.87,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 31,
    source_table: 'Table 3.2.15 / Key Indicators (10 - New)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Rural: 1.93%, Urban: 1.51%.'
  },

  // =========================================================================
  // SEVEN UPAZILAS COVERAGE RECORDS
  // =========================================================================

  // 1. FULCHHARI (ফুলছড়ি)
  {
    record_id: 'GAI-UPZ-FUL-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'ফুলছড়ি',
    upazila_name_en: 'Fulchhari',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '166662',
    standardized_value: 166662,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 82,149, Female: 84,513 (Lowest population among all 7 upazilas).'
  },
  {
    record_id: 'GAI-UPZ-FUL-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'ফুলছড়ি',
    upazila_name_en: 'Fulchhari',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '44910',
    standardized_value: 44910,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 44,685, Slum: 647, Floating: 0.'
  },
  {
    record_id: 'GAI-UPZ-FUL-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'ফুলছড়ি',
    upazila_name_en: 'Fulchhari',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '59.99',
    standardized_value: 59.99,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 62.79%, Female: 57.30%.'
  },
  {
    record_id: 'GAI-UPZ-FUL-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'ফুলছড়ি',
    upazila_name_en: 'Fulchhari',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '2663',
    standardized_value: 2663,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '1.60% of upazila population (Male: 1,539, Female: 1,124).'
  },
  {
    record_id: 'GAI-UPZ-FUL-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'ফুলছড়ি',
    upazila_name_en: 'Fulchhari',
    administrative_unit: 'Upazila',
    indicator_name: 'Muslim Population',
    original_value: '160618',
    standardized_value: 160618,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.13',
    verification_status: 'Verified against PDF',
    verification_notes: '96.37% (Hindu: 6,013 / 3.61%, Christian: 10).'
  },
  {
    record_id: 'GAI-UPZ-FUL-06',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'ফুলছড়ি',
    upazila_name_en: 'Fulchhari',
    administrative_unit: 'Upazila',
    indicator_name: 'Electricity Coverage (National Grid)',
    original_value: '36257',
    standardized_value: 36257,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 92,
    source_table: 'Table 3.2.13',
    verification_status: 'Verified against PDF',
    verification_notes: 'Solar: 6,445 HHs, Others: 516 HHs, No connection: 1,467 HHs.'
  },

  // 2. GAIBANDHA SADAR (গাইবান্ধা সদর)
  {
    record_id: 'GAI-UPZ-SAD-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গাইবান্ধা সদর',
    upazila_name_en: 'Gaibandha Sadar',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '499196',
    standardized_value: 499196,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 240,865, Female: 258,290.'
  },
  {
    record_id: 'GAI-UPZ-SAD-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গাইবান্ধা সদর',
    upazila_name_en: 'Gaibandha Sadar',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '131615',
    standardized_value: 131615,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 130,668, Slum: 828, Floating: 16.'
  },
  {
    record_id: 'GAI-UPZ-SAD-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গাইবান্ধা সদর',
    upazila_name_en: 'Gaibandha Sadar',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '70.30',
    standardized_value: 70.3,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Highest literacy among all upazilas (Male: 73.10%, Female: 67.72%).'
  },
  {
    record_id: 'GAI-UPZ-SAD-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গাইবান্ধা সদর',
    upazila_name_en: 'Gaibandha Sadar',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '9611',
    standardized_value: 9611,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '1.93% of upazila population (Male: 5,332, Female: 4,279).'
  },
  {
    record_id: 'GAI-UPZ-SAD-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গাইবান্ধা সদর',
    upazila_name_en: 'Gaibandha Sadar',
    administrative_unit: 'Upazila',
    indicator_name: 'Muslim Population',
    original_value: '463446',
    standardized_value: 463446,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.13',
    verification_status: 'Verified against PDF',
    verification_notes: '92.84% (Hindu: 35,533 / 7.12%, Christian: 32).'
  },
  {
    record_id: 'GAI-UPZ-SAD-06',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গাইবান্ধা সদর',
    upazila_name_en: 'Gaibandha Sadar',
    administrative_unit: 'Upazila',
    indicator_name: 'Supply Water (Tap/Pipe) Households',
    original_value: '4350',
    standardized_value: 4350,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 88,
    source_table: 'Table 3.2.9',
    verification_status: 'Verified against PDF',
    verification_notes: '3.33% of general households have tap/piped drinking supply (urban municipal coverage).'
  },

  // 3. GOBINDAGANJ (গোবিন্দগঞ্জ)
  {
    record_id: 'GAI-UPZ-GOB-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গোবিন্দগঞ্জ',
    upazila_name_en: 'Gobindaganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '543144',
    standardized_value: 543144,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Most populous upazila in Gaibandha (Male: 266,536, Female: 276,565).'
  },
  {
    record_id: 'GAI-UPZ-GOB-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গোবিন্দগঞ্জ',
    upazila_name_en: 'Gobindaganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '149971',
    standardized_value: 149971,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 149,339, Slum: 9, Floating: 16.'
  },
  {
    record_id: 'GAI-UPZ-GOB-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গোবিন্দগঞ্জ',
    upazila_name_en: 'Gobindaganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '67.24',
    standardized_value: 67.24,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 70.60%, Female: 64.06%.'
  },
  {
    record_id: 'GAI-UPZ-GOB-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গোবিন্দগঞ্জ',
    upazila_name_en: 'Gobindaganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '10361',
    standardized_value: 10361,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '1.91% of upazila population (Male: 5,899, Female: 4,462).'
  },
  {
    record_id: 'GAI-UPZ-GOB-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'গোবিন্দগঞ্জ',
    upazila_name_en: 'Gobindaganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Christian Population',
    original_value: '3368',
    standardized_value: 3368,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.13',
    verification_status: 'Verified against PDF',
    verification_notes: 'Largest Christian community in district (0.62% of upazila population).'
  },

  // 4. PALASHBARI (পলাশবাড়ী)
  {
    record_id: 'GAI-UPZ-PAL-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'পলাশবাড়ী',
    upazila_name_en: 'Palashbari',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '267438',
    standardized_value: 267438,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 128,116, Female: 139,318.'
  },
  {
    record_id: 'GAI-UPZ-PAL-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'পলাশবাড়ী',
    upazila_name_en: 'Palashbari',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '73267',
    standardized_value: 73267,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 72,994, Slum: 0, Floating: 0.'
  },
  {
    record_id: 'GAI-UPZ-PAL-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'পলাশবাড়ী',
    upazila_name_en: 'Palashbari',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '69.77',
    standardized_value: 69.77,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Second highest literacy rate in district (Male: 73.37%, Female: 66.52%).'
  },
  {
    record_id: 'GAI-UPZ-PAL-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'পলাশবাড়ী',
    upazila_name_en: 'Palashbari',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '5939',
    standardized_value: 5939,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '2.22% of upazila population (Male: 3,227, Female: 2,712).'
  },
  {
    record_id: 'GAI-UPZ-PAL-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'পলাশবাড়ী',
    upazila_name_en: 'Palashbari',
    administrative_unit: 'Upazila',
    indicator_name: 'Electricity Access (SDG 7.1.1)',
    original_value: '99.52',
    standardized_value: 99.52,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 33,
    source_table: 'SDG Indicators (Page 33)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Highest overall electricity access among all upazilas.'
  },

  // 5. SADULLAPUR (সাদুল্লাপুর)
  {
    record_id: 'GAI-UPZ-SADU-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাদুল্লাপুর',
    upazila_name_en: 'Sadullapur',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '313628',
    standardized_value: 313628,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 151,842, Female: 161,774.'
  },
  {
    record_id: 'GAI-UPZ-SADU-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাদুল্লাপুর',
    upazila_name_en: 'Sadullapur',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '88036',
    standardized_value: 88036,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 87,775, Slum: 0, Floating: 18.'
  },
  {
    record_id: 'GAI-UPZ-SADU-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাদুল্লাপুর',
    upazila_name_en: 'Sadullapur',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '66.87',
    standardized_value: 66.87,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 70.10%, Female: 63.89%.'
  },
  {
    record_id: 'GAI-UPZ-SADU-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাদুল্লাপুর',
    upazila_name_en: 'Sadullapur',
    administrative_unit: 'Upazila',
    indicator_name: 'Hindu Population',
    original_value: '26240',
    standardized_value: 26240,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.13',
    verification_status: 'Verified against PDF',
    verification_notes: '8.37% of upazila population (tied with Sundarganj for highest percentage of Hindu population).'
  },
  {
    record_id: 'GAI-UPZ-SADU-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাদুল্লাপুর',
    upazila_name_en: 'Sadullapur',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '5535',
    standardized_value: 5535,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '1.76% of upazila population (Male: 3,213, Female: 2,322).'
  },

  // 6. SAGHATA (সাঘাটা)
  {
    record_id: 'GAI-UPZ-SAG-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাঘাটা',
    upazila_name_en: 'Saghata',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '289628',
    standardized_value: 289628,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 138,190, Female: 151,407.'
  },
  {
    record_id: 'GAI-UPZ-SAG-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাঘাটা',
    upazila_name_en: 'Saghata',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '79706',
    standardized_value: 79706,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 79,451, Slum: 79, Floating: 6.'
  },
  {
    record_id: 'GAI-UPZ-SAG-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাঘাটা',
    upazila_name_en: 'Saghata',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '66.08',
    standardized_value: 66.08,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 69.97%, Female: 62.62%.'
  },
  {
    record_id: 'GAI-UPZ-SAG-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাঘাটা',
    upazila_name_en: 'Saghata',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '7152',
    standardized_value: 7152,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '2.47% of upazila population (Highest disability percentage among all upazilas).'
  },
  {
    record_id: 'GAI-UPZ-SAG-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সাঘাটা',
    upazila_name_en: 'Saghata',
    administrative_unit: 'Upazila',
    indicator_name: 'Financial Inclusion (SDG 8.10.2)',
    original_value: '58.43',
    standardized_value: 58.43,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 33,
    source_table: 'SDG Indicators (Page 33)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Highest adult financial inclusion rate in the district (Rural: 57.82%, Urban: 65.13%).'
  },

  // 7. SUNDARGANJ (সুন্দরগঞ্জ)
  {
    record_id: 'GAI-UPZ-SUN-01',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সুন্দরগঞ্জ',
    upazila_name_en: 'Sundarganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Population',
    original_value: '482537',
    standardized_value: 482537,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 26,
    source_table: 'Table 3.1.3 / Key Indicators (08)',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 233,415, Female: 249,100.'
  },
  {
    record_id: 'GAI-UPZ-SUN-02',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সুন্দরগঞ্জ',
    upazila_name_en: 'Sundarganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Total Households',
    original_value: '132783',
    standardized_value: 132783,
    unit: 'count',
    reference_year: 2022,
    pdf_page_number: 79,
    source_table: 'Table 3.2.1',
    verification_status: 'Verified against PDF',
    verification_notes: 'General: 132,408, Slum: 0, Floating: 3.'
  },
  {
    record_id: 'GAI-UPZ-SUN-03',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সুন্দরগঞ্জ',
    upazila_name_en: 'Sundarganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Literacy Rate (7 Years and above)',
    original_value: '64.81',
    standardized_value: 64.81,
    unit: '%',
    reference_year: 2022,
    pdf_page_number: 55,
    source_table: 'Table 3.1.15',
    verification_status: 'Verified against PDF',
    verification_notes: 'Male: 68.32%, Female: 61.57%.'
  },
  {
    record_id: 'GAI-UPZ-SUN-04',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সুন্দরগঞ্জ',
    upazila_name_en: 'Sundarganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Hindu Population',
    original_value: '40403',
    standardized_value: 40403,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.13',
    verification_status: 'Verified against PDF',
    verification_notes: 'Largest Hindu population count in the district (8.37% of upazila population).'
  },
  {
    record_id: 'GAI-UPZ-SUN-05',
    district_name_bn: 'গাইবান্ধা',
    district_name_en: 'Gaibandha',
    upazila_name_bn: 'সুন্দরগঞ্জ',
    upazila_name_en: 'Sundarganj',
    administrative_unit: 'Upazila',
    indicator_name: 'Persons with Disabilities',
    original_value: '8209',
    standardized_value: 8209,
    unit: 'person',
    reference_year: 2022,
    pdf_page_number: 54,
    source_table: 'Table 3.1.14',
    verification_status: 'Verified against PDF',
    verification_notes: '1.70% of upazila population (Male: 4,755, Female: 3,454).'
  }
];

console.log('Total extracted records:', records.length);

// 1. Write JSON
fs.writeFileSync(
  path.join(__dirname, '../public/data/gaibandha_census_2022.json'),
  JSON.stringify(records, null, 2),
  'utf-8'
);
console.log('Wrote public/data/gaibandha_census_2022.json');

// 2. Write CSV
const csvHeaders = [
  'record_id',
  'district_name_bn',
  'district_name_en',
  'upazila_name_bn',
  'upazila_name_en',
  'administrative_unit',
  'indicator_name',
  'original_value',
  'standardized_value',
  'unit',
  'reference_year',
  'pdf_page_number',
  'source_table',
  'verification_status',
  'verification_notes'
];

function escapeCsv(val) {
  if (val === null || val === undefined) return '';
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

const csvRows = [csvHeaders.join(',')];
for (const r of records) {
  csvRows.push(
    [
      escapeCsv(r.record_id),
      escapeCsv(r.district_name_bn),
      escapeCsv(r.district_name_en),
      escapeCsv(r.upazila_name_bn),
      escapeCsv(r.upazila_name_en),
      escapeCsv(r.administrative_unit),
      escapeCsv(r.indicator_name),
      escapeCsv(r.original_value),
      escapeCsv(r.standardized_value),
      escapeCsv(r.unit),
      escapeCsv(r.reference_year),
      escapeCsv(r.pdf_page_number),
      escapeCsv(r.source_table),
      escapeCsv(r.verification_status),
      escapeCsv(r.verification_notes)
    ].join(',')
  );
}
fs.writeFileSync(
  path.join(__dirname, '../public/data/gaibandha_census_2022.csv'),
  csvRows.join('\n'),
  'utf-8'
);
console.log('Wrote public/data/gaibandha_census_2022.csv');

// 3. Write Excel-ready CSV (with UTF-8 BOM so Excel displays Bengali script natively)
const BOM = '\uFEFF';
fs.writeFileSync(
  path.join(__dirname, '../public/data/gaibandha_census_2022_excel.csv'),
  BOM + csvRows.join('\r\n'),
  'utf-8'
);
console.log('Wrote public/data/gaibandha_census_2022_excel.csv with UTF-8 BOM');

// 4. Write TypeScript dataset in src/data/gaibandhaCensusData.ts
const tsContent = `// ONEBD Gaibandha Census 2022 Dataset
// Primary & Exclusive Source: BBS Population and Housing Census 2022, District Report: Gaibandha (Published June 2024, ISBN: 978-984-475-228-3)
// Developer: Mehedi364

export interface GaibandhaCensusRecord {
  record_id: string;
  district_name_bn: string;
  district_name_en: string;
  upazila_name_bn: string | null;
  upazila_name_en: string | null;
  administrative_unit: 'District' | 'Upazila' | 'Paurashava' | 'Union' | 'Ward';
  indicator_name: string;
  original_value: string;
  standardized_value: number | null;
  unit: string;
  reference_year: number;
  pdf_page_number: number;
  source_table: string;
  verification_status: 'Verified against PDF' | 'Partially verified' | 'Requires manual review' | 'Not found in PDF';
  verification_notes: string;
}

export const GAIBANDHA_CENSUS_RECORDS: GaibandhaCensusRecord[] = ${JSON.stringify(records, null, 2)};
`;
fs.writeFileSync(
  path.join(__dirname, '../src/data/gaibandhaCensusData.ts'),
  tsContent,
  'utf-8'
);
console.log('Wrote src/data/gaibandhaCensusData.ts');

// 5. Write SQL migration script
const sqlValues = records.map((r) => {
  const upzBn = r.upazila_name_bn ? `'${r.upazila_name_bn.replace(/'/g, "\\'")}'` : 'NULL';
  const upzEn = r.upazila_name_en ? `'${r.upazila_name_en.replace(/'/g, "\\'")}'` : 'NULL';
  const notes = r.verification_notes ? `'${r.verification_notes.replace(/'/g, "\\'")}'` : 'NULL';
  return `  ('${r.record_id}', '${r.district_name_bn}', '${r.district_name_en}', ${upzBn}, ${upzEn}, '${r.administrative_unit}', '${r.indicator_name.replace(/'/g, "\\'")}', '${r.original_value}', ${r.standardized_value}, '${r.unit}', ${r.reference_year}, ${r.pdf_page_number}, '${r.source_table.replace(/'/g, "\\'")}', '${r.verification_status}', ${notes})`;
}).join(',\n');

const sqlMigration = `-- =============================================================================
-- ONEBD: Gaibandha District Census 2022 Database Migration
-- Source: BBS Population and Housing Census 2022 - District Report: Gaibandha
-- Publication: June 2024 | ISBN: 978-984-475-228-3
-- Developer: Mehedi364
-- Target: MySQL 5.7+ / MariaDB 10.3+ (cPanel / InfinityFree compatible)
-- Character Set: utf8mb4 (Bengali Unicode support)
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS \`gaibandha_census_indicators\` (
  \`record_id\` VARCHAR(64) NOT NULL,
  \`district_name_bn\` VARCHAR(64) NOT NULL DEFAULT 'গাইবান্ধা',
  \`district_name_en\` VARCHAR(64) NOT NULL DEFAULT 'Gaibandha',
  \`upazila_name_bn\` VARCHAR(64) NULL DEFAULT NULL,
  \`upazila_name_en\` VARCHAR(64) NULL DEFAULT NULL,
  \`administrative_unit\` ENUM('District', 'Upazila', 'Paurashava', 'Union', 'Ward') NOT NULL DEFAULT 'District',
  \`indicator_name\` VARCHAR(255) NOT NULL,
  \`original_value\` VARCHAR(64) NOT NULL,
  \`standardized_value\` DECIMAL(15, 4) NULL DEFAULT NULL,
  \`unit\` VARCHAR(32) NOT NULL,
  \`reference_year\` INT NOT NULL DEFAULT 2022,
  \`pdf_page_number\` INT NOT NULL,
  \`source_table\` VARCHAR(128) NOT NULL,
  \`verification_status\` ENUM('Verified against PDF', 'Partially verified', 'Requires manual review', 'Not found in PDF') NOT NULL DEFAULT 'Verified against PDF',
  \`verification_notes\` TEXT NULL DEFAULT NULL,
  \`created_at\` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`record_id\`),
  INDEX \`idx_upazila_en\` (\`upazila_name_en\`),
  INDEX \`idx_indicator\` (\`indicator_name\`),
  INDEX \`idx_pdf_page\` (\`pdf_page_number\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO \`gaibandha_census_indicators\` 
  (\`record_id\`, \`district_name_bn\`, \`district_name_en\`, \`upazila_name_bn\`, \`upazila_name_en\`, \`administrative_unit\`, \`indicator_name\`, \`original_value\`, \`standardized_value\`, \`unit\`, \`reference_year\`, \`pdf_page_number\`, \`source_table\`, \`verification_status\`, \`verification_notes\`)
VALUES
${sqlValues}
ON DUPLICATE KEY UPDATE 
  \`standardized_value\` = VALUES(\`standardized_value\`),
  \`verification_status\` = VALUES(\`verification_status\`),
  \`verification_notes\` = VALUES(\`verification_notes\`),
  \`updated_at\` = NOW();

SET FOREIGN_KEY_CHECKS = 1;
`;

fs.writeFileSync(
  path.join(__dirname, '../database/migrations/gaibandha_census_indicators.sql'),
  sqlMigration,
  'utf-8'
);
console.log('Wrote database/migrations/gaibandha_census_indicators.sql');

// 6. Write PHP API script for InfinityFree / cPanel PDO
const phpApi = `<?php
/**
 * ONEBD: Gaibandha District Census API
 * Platform: ONEBD | Developer: Mehedi364
 * Hosting: InfinityFree / cPanel (PHP 8+, MySQL PDO)
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Load database configuration
$configFile = __DIR__ . '/../config/db.php';
$db_host = 'localhost';
$db_name = 'onebd_db';
$db_user = 'root';
$db_pass = '';

if (file_exists($configFile)) {
    include_once $configFile;
}

try {
    $pdo = new PDO("mysql:host={$db_host};dbname={$db_name};charset=utf8mb4", $db_user, $db_pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
    ]);

    $upazila = isset($_GET['upazila']) ? trim($_GET['upazila']) : null;
    $unit = isset($_GET['unit']) ? trim($_GET['unit']) : null;
    $search = isset($_GET['search']) ? trim($_GET['search']) : null;

    $query = "SELECT * FROM gaibandha_census_indicators WHERE 1=1";
    $params = [];

    if ($upazila) {
        $query .= " AND (upazila_name_en = :upazila OR upazila_name_bn = :upazila)";
        $params[':upazila'] = $upazila;
    }

    if ($unit) {
        $query .= " AND administrative_unit = :unit";
        $params[':unit'] = $unit;
    }

    if ($search) {
        $query .= " AND (indicator_name LIKE :search OR verification_notes LIKE :search)";
        $params[':search'] = "%{$search}%";
    }

    $query .= " ORDER BY pdf_page_number ASC, record_id ASC";

    $stmt = $pdo->prepare($query);
    $stmt->execute($params);
    $results = $stmt->fetchAll();

    echo json_encode([
        'status' => 'success',
        'district' => 'Gaibandha',
        'source' => 'BBS Population and Housing Census 2022, District Report: Gaibandha',
        'publication_date' => 'June 2024',
        'total_records' => count($results),
        'data' => $results
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

} catch (PDOException $e) {
    // If DB is offline, return fallback JSON from public folder
    $fallbackJson = __DIR__ . '/../../public/data/gaibandha_census_2022.json';
    if (file_exists($fallbackJson)) {
        $data = json_decode(file_get_contents($fallbackJson), true);
        echo json_encode([
            'status' => 'fallback_json',
            'district' => 'Gaibandha',
            'source' => 'BBS Population and Housing Census 2022, District Report: Gaibandha',
            'total_records' => count($data),
            'data' => $data
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    } else {
        http_response_code(500);
        echo json_encode([
            'status' => 'error',
            'message' => 'Database connection failed: ' . $e->getMessage()
        ], JSON_UNESCAPED_UNICODE);
    }
}
`;

fs.writeFileSync(
  path.join(__dirname, '../backend-php-infinityfree/api/gaibandha_census.php'),
  phpApi,
  'utf-8'
);
console.log('Wrote backend-php-infinityfree/api/gaibandha_census.php');
