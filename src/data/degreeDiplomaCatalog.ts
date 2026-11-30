import { DegreeOrDiplomaTrack, HigherEdLevel, StudentProfile } from '../types';
import { ALL_INDIA_HIGHER_ED_REGIONS, IndiaRegionType } from './indiaHigherEdInstitutions';
import { ALL_COURSES_CATALOG } from './degreeDiplomaCatalogData';
import { ALL_PG_AND_PROF_COURSES } from './pgAndProfessionalCatalog';

export interface IndianStateOption {
  id: string;
  name: string;
  regionType: IndiaRegionType;
  regionalContext: string;
}

const REGION_CONTEXT_OVERRIDES: Record<string, string> = {
  andhra_pradesh:
    'Supports AP state universities, AP EAPCET/PGECET/ICET, NTRUHS health sciences, NIT/IIT/IIM, and state technical pathways.',
  arunachal_pradesh:
    'Supports Rajiv Gandhi University (Central), NIT Arunachal Pradesh, NERIST, and state technical/polytechnic pathways.',
  assam:
    'Supports Gauhati, Dibrugarh & Tezpur Universities, IIT Guwahati, AIIMS Guwahati, SSUHS health sciences, and DTE Assam.',
  bihar:
    'Supports Patna, Magadh & Central Universities, IIT/NIT/AIIMS Patna, CNLU, and SBTE Bihar diploma tracks.',
  chhattisgarh:
    'Supports Pt. Ravishankar Shukla University, CSVTU, IIT Bhilai, NIT/IIM/AIIMS Raipur, and state health universities.',
  goa:
    'Supports Goa University, NIT Goa, BITS Pilani K.K. Birla Goa Campus, and Goa DTE technical tracks.',
  gujarat:
    'Supports Gujarat University, GTU, MSU Baroda, IIM Ahmedabad, SVNIT, GNLU, Nirma University, and ACPC admissions.',
  haryana:
    'Supports Kurukshetra University, MDU Rohtak, NIT Kurukshetra, IIM Rohtak, Ashoka, O.P. Jindal, and Pt. B.D. Sharma UHS.',
  himachal_pradesh:
    'Supports HPU Shimla, CU Himachal, IIT Mandi, IIM Sirmaur, AIIMS Bilaspur, and Atal Medical & Research University.',
  jharkhand:
    'Supports Ranchi University, IIT (ISM) Dhanbad, NIT Jamshedpur, XLRI, IIM Ranchi, BIT Mesra, and NUSRL.',
  karnataka:
    'Supports Bengaluru/Mysuru/VTU/RGUHS universities, IISc, IIM Bangalore, NLSIU, Manipal (MAHE), Christ, and KCET/PGCET tracks.',
  kerala:
    'Supports Kerala, MG, Calicut, CUSAT & KUHS health universities, IIT Palakkad, IIM Kozhikode, NIT Calicut, and DTE Kerala.',
  madhya_pradesh:
    'Supports DAVV Indore, Barkatullah, RGPV, MPMSU Jabalpur, IIM Indore, MANIT Bhopal, AIIMS Bhopal, and NLIU.',
  maharashtra:
    'Supports Mumbai, SPPU Pune, MUHS Nashik, IIT Bombay, TISS, Symbiosis, NMIMS, COEP Tech, VNIT, and MHT-CET/MAH-CET tracks.',
  manipur:
    'Supports Manipur University (Central), MTU, RIMS Imphal, NIT Manipur, and state technical education tracks.',
  meghalaya:
    'Supports NEHU Shillong (Central), IIM Shillong, NIT Meghalaya, and Meghalaya higher & technical education tracks.',
  mizoram:
    'Supports Mizoram University (Central), NIT Mizoram, and state polytechnic & allied health pathways.',
  nagaland:
    'Supports Nagaland University (Central), NIT Nagaland, and DTE Nagaland technical tracks.',
  odisha:
    'Supports Utkal, Sambalpur & BPUT universities, IIT Bhubaneswar, NIT Rourkela, AIIMS Bhubaneswar, KIIT, SOA, and NLUO.',
  punjab:
    'Supports Punjabi University, GNDU, IKGPTU, Baba Farid UHS, IIT Ropar, NIT Jalandhar, IIM Amritsar, Thapar, LPU, and CU.',
  rajasthan:
    'Supports University of Rajasthan, RTU Kota, RUHS, IIT Jodhpur, MNIT Jaipur, IIM Udaipur, BITS Pilani, and NLU Jodhpur.',
  sikkim:
    'Supports Sikkim University (Central), NIT Sikkim, Sikkim Manipal University, and state technical pathways.',
  tamil_nadu:
    'Supports Madras, Anna, TN Dr. MGR Medical & Ambedkar Law Universities, IIT Madras, NIT Trichy, IIM Trichy, VIT, and SRM.',
  telangana:
    'Supports Osmania, JNTUH, KNRUHS, University of Hyderabad, IIT Hyderabad, NIT Warangal, IIIT-H, BITS Hyderabad, and NALSAR.',
  tripura:
    'Supports Tripura University (Central), NIT Agartala, MBB University, and state technical & medical tracks.',
  uttar_pradesh:
    'Supports Lucknow, Allahabad, BHU, AMU, AKTU, KGMU, IIT Kanpur/BHU, IIM Lucknow, MNNIT, Shiv Nadar, and RMLNLU.',
  uttarakhand:
    'Supports HNBGU (Central), Kumaun, UTU, IIT Roorkee, IIM Kashipur, AIIMS Rishikesh, UPES, and Graphic Era.',
  west_bengal:
    'Supports Calcutta, Jadavpur, Presidency, MAKAUT, WBUHS, IIT Kharagpur, IIM Calcutta, NIT Durgapur, and WBNUJS.',
  andaman_and_nicobar_islands:
    'Union Territory pathway covering Pondicherry University-affiliated degree, law, engineering (DBRAIT), and medical (ANIIMS) institutes.',
  chandigarh:
    'Union Territory pathway covering Panjab University, PEC Chandigarh, PGIMER, and GMCH higher education institutions.',
  dadra_and_nagar_haveli_and_daman_and_diu:
    'Union Territory pathway covering Veer Narmad South Gujarat University, GTU technical centres, and NAMO Medical Institute Silvassa.',
  delhi:
    'National Capital Territory pathway covering DU, JNU, JMI, GGSIPU, DTU, NSUT, IIIT-Delhi, IIT Delhi, AIIMS, NLU Delhi & IGNOU.',
  jammu_and_kashmir:
    'Union Territory pathway covering Universities of Kashmir & Jammu, Central Universities, NIT Srinagar, IIT/IIM/AIIMS Jammu, and SMVDU.',
  ladakh:
    'Union Territory pathway covering University of Ladakh (Leh & Kargil campuses) and constituent government degree colleges.',
  lakshadweep:
    'Union Territory pathway covering Pondicherry University & Calicut University island higher education centres in Kavaratti, Andrott & Kadmat.',
  puducherry:
    'Union Territory pathway covering Pondicherry University (Central), PTU, JIPMER, NIT Puducherry, and Sri Balaji Vidyapeeth.'
};

export const INDIAN_STATES: IndianStateOption[] = ALL_INDIA_HIGHER_ED_REGIONS.map((region) => ({
  id: region.id,
  name: region.name,
  regionType: region.regionType,
  regionalContext:
    REGION_CONTEXT_OVERRIDES[region.id] ||
    `${region.regionType} higher education pathway aligned with recognised Indian university, professional, and technical frameworks.`
}));

export const INDIAN_REGIONS = INDIAN_STATES;

export function inferIndianStateFromProfile(profile?: StudentProfile | null): string {
  const raw = (profile?.boardOrUniversity || '').toLowerCase();
  if (!raw) return 'telangana';
  if (raw.includes('andaman') || raw.includes('nicobar') || raw.includes('port blair')) return 'andaman_and_nicobar_islands';
  if (raw.includes('chandigarh') || raw.includes('panjab university') || raw.includes('pgimer')) return 'chandigarh';
  if (raw.includes('dadra') || raw.includes('daman') || raw.includes('diu') || raw.includes('silvassa')) return 'dadra_and_nagar_haveli_and_daman_and_diu';
  if (raw.includes('ladakh') || raw.includes('leh') || raw.includes('kargil')) return 'ladakh';
  if (raw.includes('lakshadweep') || raw.includes('kavaratti')) return 'lakshadweep';
  if (raw.includes('puducherry') || raw.includes('pondicherry') || raw.includes('jipmer')) return 'puducherry';
  if (raw.includes('jammu') || raw.includes('kashmir') || raw.includes('srinagar')) return 'jammu_and_kashmir';
  if (raw.includes('delhi') || raw.includes('du ') || raw.includes('jnu') || raw.includes('ggsipu') || raw.includes('dtu') || raw.includes('cbse') || raw.includes('icse')) return 'delhi';
  if (raw.includes('telangana') || raw.includes('tsbie') || raw.includes('osmania') || raw.includes('jntuh')) return 'telangana';
  if (raw.includes('andhra') || raw.includes('bieap') || raw.includes('jntuk') || raw.includes('jntua')) return 'andhra_pradesh';
  if (raw.includes('arunachal')) return 'arunachal_pradesh';
  if (raw.includes('assam') || raw.includes('ahsec') || raw.includes('gauhati')) return 'assam';
  if (raw.includes('bihar') || raw.includes('bseb') || raw.includes('patna')) return 'bihar';
  if (raw.includes('chhattisgarh') || raw.includes('cgbse') || raw.includes('raipur')) return 'chhattisgarh';
  if (raw.includes('goa')) return 'goa';
  if (raw.includes('gujarat') || raw.includes('gseb') || raw.includes('gtu')) return 'gujarat';
  if (raw.includes('haryana') || raw.includes('hbse') || raw.includes('kurukshetra')) return 'haryana';
  if (raw.includes('himachal') || raw.includes('hpbose') || raw.includes('shimla')) return 'himachal_pradesh';
  if (raw.includes('jharkhand') || raw.includes('jac') || raw.includes('ranchi')) return 'jharkhand';
  if (raw.includes('karnataka') || raw.includes('puc') || raw.includes('vtu') || raw.includes('bengaluru') || raw.includes('bangalore')) return 'karnataka';
  if (raw.includes('kerala') || raw.includes('dhse') || raw.includes('calicut')) return 'kerala';
  if (raw.includes('madhya pradesh') || raw.includes('mpbse') || raw.includes('rgpv') || raw.includes('bhopal') || raw.includes('indore')) return 'madhya_pradesh';
  if (raw.includes('maharashtra') || raw.includes('msbshse') || raw.includes('msbte') || raw.includes('mumbai') || raw.includes('pune') || raw.includes('sppu')) return 'maharashtra';
  if (raw.includes('manipur') || raw.includes('imphal')) return 'manipur';
  if (raw.includes('meghalaya') || raw.includes('mbose') || raw.includes('nehu')) return 'meghalaya';
  if (raw.includes('mizoram') || raw.includes('mbse')) return 'mizoram';
  if (raw.includes('nagaland') || raw.includes('nbse')) return 'nagaland';
  if (raw.includes('odisha') || raw.includes('chse') || raw.includes('utkal')) return 'odisha';
  if (raw.includes('punjab') || raw.includes('pseb') || raw.includes('ikgptu')) return 'punjab';
  if (raw.includes('rajasthan') || raw.includes('rbse') || raw.includes('jaipur')) return 'rajasthan';
  if (raw.includes('sikkim')) return 'sikkim';
  if (raw.includes('tamil') || raw.includes('anna') || raw.includes('madras') || raw.includes('chennai')) return 'tamil_nadu';
  if (raw.includes('tripura') || raw.includes('tbse')) return 'tripura';
  if (raw.includes('uttar pradesh') || raw.includes('upmsp') || raw.includes('aktu') || raw.includes('lucknow')) return 'uttar_pradesh';
  if (raw.includes('uttarakhand') || raw.includes('ubse') || raw.includes('dehradun')) return 'uttarakhand';
  if (raw.includes('bengal') || raw.includes('wbchse') || raw.includes('calcutta') || raw.includes('jadavpur') || raw.includes('kolkata')) return 'west_bengal';
  return 'telangana';
}

export function inferHigherEdLevelFromProfile(profile?: StudentProfile | null): HigherEdLevel {
  const combined = `${profile?.educationLevel || ''} ${profile?.classOrDegree || ''} ${profile?.course || ''}`.toLowerCase();
  if (
    combined.includes('ca ') ||
    combined === 'ca' ||
    combined.includes('chartered accountant') ||
    combined.includes('cma') ||
    combined.includes('company secretary') ||
    combined.includes('acca') ||
    combined.includes('cfa')
  ) {
    return 'Professional';
  }
  if (
    combined.includes('postgrad') ||
    combined.includes('master') ||
    combined.includes('mba') ||
    combined.includes('mca') ||
    combined.includes('m.com') ||
    combined.includes('mcom') ||
    combined.includes('m.sc') ||
    combined.includes('msc') ||
    combined.includes('m.a.') ||
    combined.includes('m.tech') ||
    combined.includes('mtech') ||
    combined.includes('llm') ||
    combined.includes('msw') ||
    combined.includes('m.ed') ||
    combined.includes('m.pharm') ||
    combined.includes('mph') ||
    combined.includes('m.arch')
  ) {
    return 'Postgraduate';
  }
  if (combined.includes('diploma') || combined.includes('polytechnic')) {
    return 'Diploma';
  }
  return 'Undergraduate';
}

export function inferTrackFromProfile(profile?: StudentProfile | null): DegreeOrDiplomaTrack {
  const level = inferHigherEdLevelFromProfile(profile);
  return level === 'Diploma' ? 'Diploma' : 'Degree';
}

/**
 * Domain bank keys map to curated Intermediate/Diploma foundations AND dedicated
 * UG Degree, Postgraduate (Master's), and Professional qualification question pools.
 */
export type DomainQuestionBankKey =
  | 'commerce_core'
  | 'commerce_banking_tax'
  | 'commerce_comp_analytics'
  | 'management_core'
  | 'management_marketing_hr'
  | 'management_analytics_ops'
  | 'arts_economics_polity'
  | 'arts_psychology_sociology'
  | 'arts_history_geography'
  | 'arts_english_media'
  | 'science_maths_stats'
  | 'science_physics'
  | 'science_chemistry'
  | 'science_cs_data'
  | 'science_biology_life'
  | 'bca_computing'
  | 'bca_ai_cyber_cloud'
  | 'btech_cse_it'
  | 'btech_ai_ds_cyber'
  | 'btech_ece_electronics'
  | 'btech_ee_eee'
  | 'btech_mechanical_auto'
  | 'btech_aerospace_aero'
  | 'btech_civil_env_mining'
  | 'btech_robotics_mechatronics'
  | 'btech_chemical_petro_metal_textile'
  | 'btech_biotech_biomed_food_agri'
  | 'medical_clinical_core'
  | 'nursing_care'
  | 'pharmacy_core'
  | 'allied_lab_imaging'
  | 'allied_rehab_physio_optom'
  | 'allied_critical_nutrition_informatics'
  | 'law_core_constitutional'
  | 'law_contracts_commercial'
  | 'law_criminal_torts'
  | 'law_cyber_ipr'
  | 'bba_finance_pool'
  | 'bba_marketing_pool'
  | 'foundation_accountancy'
  | 'foundation_commerce_business'
  | 'foundation_math'
  | 'foundation_physics'
  | 'foundation_chemistry'
  | 'foundation_biology'
  | 'foundation_healthcare_physics'
  | 'bca_ai_core'
  | 'diploma_computing_ai'
  | 'diploma_ece_eee'
  | 'diploma_mech_auto_robotics'
  | 'diploma_civil_chem'
  | 'diploma_health_pharma_mlt'
  | 'diploma_agri_biotech'
  | 'diploma_hospitality_business_design'
  // New UG/PG/Professional specialized banks
  | 'mba_management'
  | 'degree_commerce_finance'
  | 'mcom_advanced'
  | 'ca_professional'
  | 'cma_professional'
  | 'cs_professional'
  | 'acca_professional'
  | 'other_professional'
  | 'pg_llm'
  | 'pg_msw'
  | 'pg_med_education'
  | 'pg_march'
  | 'tech_programming_dsa'
  | 'tech_core_engg_branch'
  | 'mca_mtech_advanced'
  | 'medical_clinical_degree'
  | 'pharmacy_degree_pg'
  | 'nursing_clinical_degree'
  | 'mph_public_health'
  | 'msc_physics'
  | 'msc_chemistry'
  | 'msc_math_stats'
  | 'msc_biotech_lifesci'
  | 'ma_economics'
  | 'ma_humanities_psych'
  | 'other_degree_multidisciplinary';

export interface GuidanceMetadata {
  skillsToDevelop: string[];
  suggestedTopics: string[];
  practicalActivities: string[];
  projectSuggestions: string[];
  careerRelevance: string;
  roadmapSteps: string[];
}

export interface SpecializationOption {
  id: string;
  title: string;
  foundationLabel: string;
  bankKeys: DomainQuestionBankKey[];
  focusSummary: string;
  guidance: GuidanceMetadata;
}

export interface CourseOption {
  id: string;
  track: DegreeOrDiplomaTrack;
  educationLevel?: HigherEdLevel;
  hiddenFromPrimaryList?: boolean;
  categoryTitle: string;
  title: string;
  shortTag: string;
  description: string;
  specializations: SpecializationOption[];
}

// Legacy UG wrapper IDs kept resolvable for backwards compatibility with saved history,
// while the active Undergraduate menu cleanly presents MBBS, BDS, B.Pharm, Nursing, Allied Health, Life Sciences.
const LEGACY_WRAPPED_MEDICAL_IDS = new Set([
  'ug_medical_healthcare',
  'medical_degrees',
  'nursing',
  'pharmacy'
]);

const BASE_TAGGED_COURSES: CourseOption[] = ALL_COURSES_CATALOG.map((c) => ({
  ...c,
  educationLevel: c.track === 'Diploma' ? 'Diploma' : 'Undergraduate',
  hiddenFromPrimaryList: LEGACY_WRAPPED_MEDICAL_IDS.has(c.id)
}));

export const DEGREE_DIPLOMA_CATALOG: CourseOption[] = [
  ...BASE_TAGGED_COURSES,
  ...ALL_PG_AND_PROF_COURSES
];

export function getCourseEducationLevel(course: CourseOption): HigherEdLevel {
  if (course.educationLevel) return course.educationLevel;
  return course.track === 'Diploma' ? 'Diploma' : 'Undergraduate';
}

export function getCoursesByEducationLevel(level: HigherEdLevel): CourseOption[] {
  return DEGREE_DIPLOMA_CATALOG.filter(
    (c) => getCourseEducationLevel(c) === level && !c.hiddenFromPrimaryList
  );
}

export function getVisibleCatalogCourses(): CourseOption[] {
  return DEGREE_DIPLOMA_CATALOG.filter((c) => !c.hiddenFromPrimaryList);
}

export function getCoursesByTrack(track: DegreeOrDiplomaTrack): CourseOption[] {
  return DEGREE_DIPLOMA_CATALOG.filter((c) => c.track === track && !c.hiddenFromPrimaryList);
}

export function findCourseAndSpecializationByLevel(
  level: HigherEdLevel,
  courseId: string,
  specializationId: string
): { course: CourseOption; specialization: SpecializationOption } {
  const exactInAll = DEGREE_DIPLOMA_CATALOG.find(
    (c) => c.id === courseId && getCourseEducationLevel(c) === level
  );
  const levelCourses = getCoursesByEducationLevel(level);
  const course = exactInAll || levelCourses.find((c) => c.id === courseId) || levelCourses[0];
  const specialization =
    course.specializations.find((s) => s.id === specializationId) || course.specializations[0];
  return { course, specialization };
}

export function findCourseAndSpecialization(
  track: DegreeOrDiplomaTrack,
  courseId: string,
  specializationId: string,
  educationLevel?: HigherEdLevel
): { course: CourseOption; specialization: SpecializationOption } {
  if (educationLevel) {
    return findCourseAndSpecializationByLevel(educationLevel, courseId, specializationId);
  }
  const exactById = DEGREE_DIPLOMA_CATALOG.find((c) => c.id === courseId);
  const trackCourses = DEGREE_DIPLOMA_CATALOG.filter((c) => c.track === track);
  const course = exactById || trackCourses[0] || DEGREE_DIPLOMA_CATALOG[0];
  const specialization =
    course.specializations.find((s) => s.id === specializationId) || course.specializations[0];
  return { course, specialization };
}

