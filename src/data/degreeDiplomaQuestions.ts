import {
  DegreeDiplomaAnalyticalSummary,
  DegreeDiplomaAssessmentResult,
  DegreeDiplomaKnowledgeGap,
  DegreeDiplomaQuestion,
  DegreeDiplomaTopicBreakdown,
  DegreeOrDiplomaTrack,
  HigherEdLevel,
  InstitutionCategory,
  MCQOption
} from '../types';
import {
  CourseOption,
  INDIAN_STATES,
  SpecializationOption,
  findCourseAndSpecialization,
  getCourseEducationLevel
} from './degreeDiplomaCatalog';
import { DOMAIN_BANKS_PART1, RawMCQ } from './degreeDiplomaQuestionsPart1';
import { DOMAIN_BANKS_PART2, SECTION_B_APTITUDE_BANK } from './degreeDiplomaQuestionsPart2';
import {
  BBA_FINANCE_SPECIALIZED_BANK,
  BBA_MARKETING_MANAGEMENT_BANK,
  BCA_AI_COMPUTING_EXTRA_BANK,
  FOUNDATION_ACCOUNTANCY_BANK,
  FOUNDATION_BIOLOGY_HEALTH_BANK,
  FOUNDATION_CHEMISTRY_BANK,
  FOUNDATION_COMMERCE_BUSINESS_BANK,
  FOUNDATION_HEALTHCARE_PHYSICS_BANK,
  FOUNDATION_MATH_BANK,
  FOUNDATION_PHYSICS_BANK,
  LAW_CONSTITUTIONAL_BANK,
  LAW_CONTRACTS_COMMERCIAL_BANK,
  LAW_CRIMINAL_TORTS_BANK,
  LAW_CYBER_IPR_BANK,
  SECTION_B_APTITUDE_EXTRA_BANK
} from './degreeDiplomaQuestionsPart3';
import {
  DEGREE_COMMERCE_FINANCE_BANK,
  MBA_MANAGEMENT_BANK,
  MCOM_ADVANCED_BANK
} from './pgAndManagementQuestions';
import { DEGREE_LEVEL_APTITUDE_BANK } from './degreeLevelAptitudeBank';
import {
  ACCA_PROFESSIONAL_BANK,
  CA_PROFESSIONAL_BANK,
  CMA_PROFESSIONAL_BANK,
  CS_PROFESSIONAL_BANK,
  OTHER_PROFESSIONAL_BANK,
  PG_LLM_BANK,
  PG_MARCH_BANK,
  PG_MED_BANK,
  PG_MSW_BANK
} from './professionalAndLawPgQuestions';
import {
  MCA_MTECH_ADVANCED_BANK,
  TECH_CORE_ENGG_BRANCH_BANK,
  TECH_PROGRAMMING_DSA_BANK
} from './engineeringAndTechPgQuestions';
import {
  MA_ECONOMICS_BANK,
  MA_HUMANITIES_PSYCH_BANK,
  MEDICAL_CLINICAL_DEGREE_BANK,
  MPH_PUBLIC_HEALTH_BANK,
  MSC_BIOTECH_LIFESCI_BANK,
  MSC_CHEMISTRY_BANK,
  MSC_MATH_STATS_BANK,
  MSC_PHYSICS_BANK,
  NURSING_CLINICAL_DEGREE_BANK,
  OTHER_DEGREE_MULTIDISCIPLINARY_BANK,
  PHARMACY_DEGREE_PG_BANK
} from './medicalHealthAndSciencePgQuestions';

const ALL_DOMAIN_BANKS: Record<string, RawMCQ[]> = {
  ...DOMAIN_BANKS_PART1,
  ...DOMAIN_BANKS_PART2,
  law_core_constitutional: LAW_CONSTITUTIONAL_BANK,
  law_contracts_commercial: LAW_CONTRACTS_COMMERCIAL_BANK,
  law_criminal_torts: LAW_CRIMINAL_TORTS_BANK,
  law_cyber_ipr: LAW_CYBER_IPR_BANK,
  bba_finance_pool: BBA_FINANCE_SPECIALIZED_BANK,
  bba_marketing_pool: BBA_MARKETING_MANAGEMENT_BANK,
  foundation_accountancy: FOUNDATION_ACCOUNTANCY_BANK,
  foundation_commerce_business: FOUNDATION_COMMERCE_BUSINESS_BANK,
  foundation_math: FOUNDATION_MATH_BANK,
  foundation_physics: FOUNDATION_PHYSICS_BANK,
  foundation_chemistry: FOUNDATION_CHEMISTRY_BANK,
  foundation_biology: FOUNDATION_BIOLOGY_HEALTH_BANK,
  foundation_healthcare_physics: FOUNDATION_HEALTHCARE_PHYSICS_BANK,
  bca_ai_core: BCA_AI_COMPUTING_EXTRA_BANK,
  // Dedicated Degree, PG & Professional banks
  mba_management: MBA_MANAGEMENT_BANK,
  degree_commerce_finance: DEGREE_COMMERCE_FINANCE_BANK,
  mcom_advanced: MCOM_ADVANCED_BANK,
  ca_professional: CA_PROFESSIONAL_BANK,
  cma_professional: CMA_PROFESSIONAL_BANK,
  cs_professional: CS_PROFESSIONAL_BANK,
  acca_professional: ACCA_PROFESSIONAL_BANK,
  other_professional: OTHER_PROFESSIONAL_BANK,
  pg_llm: PG_LLM_BANK,
  pg_msw: PG_MSW_BANK,
  pg_med_education: PG_MED_BANK,
  pg_march: PG_MARCH_BANK,
  tech_programming_dsa: TECH_PROGRAMMING_DSA_BANK,
  tech_core_engg_branch: TECH_CORE_ENGG_BRANCH_BANK,
  mca_mtech_advanced: MCA_MTECH_ADVANCED_BANK,
  medical_clinical_degree: MEDICAL_CLINICAL_DEGREE_BANK,
  pharmacy_degree_pg: PHARMACY_DEGREE_PG_BANK,
  nursing_clinical_degree: NURSING_CLINICAL_DEGREE_BANK,
  mph_public_health: MPH_PUBLIC_HEALTH_BANK,
  msc_physics: MSC_PHYSICS_BANK,
  msc_chemistry: MSC_CHEMISTRY_BANK,
  msc_math_stats: MSC_MATH_STATS_BANK,
  msc_biotech_lifesci: MSC_BIOTECH_LIFESCI_BANK,
  ma_economics: MA_ECONOMICS_BANK,
  ma_humanities_psych: MA_HUMANITIES_PSYCH_BANK,
  other_degree_multidisciplinary: OTHER_DEGREE_MULTIDISCIPLINARY_BANK
};

const ALL_DIPLOMA_SECTION_B_APTITUDE_QUESTIONS: RawMCQ[] = [
  ...SECTION_B_APTITUDE_BANK,
  ...SECTION_B_APTITUDE_EXTRA_BANK
];

const OPTION_LETTERS: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildBalancedAnswerSlots(count: number): ('A' | 'B' | 'C' | 'D')[] {
  const slots: ('A' | 'B' | 'C' | 'D')[] = [];
  for (let i = 0; i < count; i++) {
    slots.push(OPTION_LETTERS[i % 4]);
  }
  return shuffleArray(slots);
}

function toShuffledQuestion(
  raw: RawMCQ,
  section: 'A' | 'B',
  targetCorrectLetter: 'A' | 'B' | 'C' | 'D',
  instanceIndex: number
): DegreeDiplomaQuestion {
  const correctText = raw.options[0];
  const distractors = shuffleArray([raw.options[1], raw.options[2], raw.options[3]]);
  const targetIdx = OPTION_LETTERS.indexOf(targetCorrectLetter);

  const orderedTexts: string[] = [];
  let distractorPointer = 0;
  for (let i = 0; i < 4; i++) {
    if (i === targetIdx) {
      orderedTexts.push(correctText);
    } else {
      orderedTexts.push(distractors[distractorPointer++]);
    }
  }

  const options: MCQOption[] = orderedTexts.map((text, idx) => ({
    id: OPTION_LETTERS[idx],
    text
  }));

  return {
    id: `${raw.id}_${instanceIndex}`,
    section,
    sectionLabel: section === 'A' ? 'Course-Specific Assessment' : 'Aptitude',
    topic: raw.topic,
    question: raw.question,
    options,
    correctAnswer: targetCorrectLetter,
    explanation: raw.explanation,
    difficulty: raw.difficulty,
    skillDimension: raw.skillDimension
  };
}

function sampleFromPool(
  pool: RawMCQ[],
  targetCount: number,
  seenIds: Set<string>,
  seenTexts: Set<string>
): RawMCQ[] {
  const selected: RawMCQ[] = [];
  const shuffled = shuffleArray(pool);
  for (const q of shuffled) {
    if (selected.length >= targetCount) break;
    const norm = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!seenIds.has(q.id) && !seenTexts.has(norm)) {
      seenIds.add(q.id);
      seenTexts.add(norm);
      selected.push(q);
    }
  }
  return selected;
}

function isFoundationalOrIntroductory(q: RawMCQ): boolean {
  const text = (q.question + ' ' + q.topic + ' ' + q.explanation).toLowerCase();
  const advancedKeywords = [
    'black-scholes',
    'capm',
    'wacc',
    'portfolio optimization',
    'advanced sql',
    'machine learning algorithm',
    'neural network',
    'differential equation',
    'pharmacokinetic',
    'clinical trial phase',
    'derivative hedging',
    'options greeks',
    'monte carlo'
  ];
  return !advancedKeywords.some((kw) => text.includes(kw));
}

function sampleDiplomaFoundationalPool(
  pool: RawMCQ[],
  targetCount: number,
  seenIds: Set<string>,
  seenTexts: Set<string>
): RawMCQ[] {
  const filtered = pool.filter(isFoundationalOrIntroductory);
  const basePool = filtered.length >= targetCount ? filtered : pool;
  return sampleFromPool(basePool, targetCount, seenIds, seenTexts);
}

function getCoreEngineeringBranchPool(specId: string): RawMCQ[] {
  const s = specId.toLowerCase();
  if (s.includes('ece') || s.includes('vlsi') || s.includes('electronics')) {
    return TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ec_') || q.id.startsWith('engg_ee_'));
  }
  if (s.includes('ee') || s.includes('power') || s.includes('instrumentation')) {
    return TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ee_') || q.id.startsWith('engg_ec_'));
  }
  if (s.includes('mech') || s.includes('auto') || s.includes('aero') || s.includes('robot') || s.includes('prod') || s.includes('indus')) {
    return TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_me_'));
  }
  if (s.includes('civil') || s.includes('struct') || s.includes('env') || s.includes('mining')) {
    return TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ce_'));
  }
  if (s.includes('chem') || s.includes('petro') || s.includes('metal') || s.includes('textile')) {
    return TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ch_') || q.id.startsWith('engg_me_'));
  }
  return TECH_CORE_ENGG_BRANCH_BANK;
}

/**
 * Selects exactly 20 Section A course-specific MCQs tailored strictly to:
 * - Education Level (Undergraduate / Postgraduate / Professional / Diploma)
 * - Specific Course & Specialization
 * - Never injects school-level questions into Undergraduate, Postgraduate, or Professional courses.
 */
function selectSectionARawQuestions(
  courseId: string,
  specialization: SpecializationOption,
  track: DegreeOrDiplomaTrack,
  educationLevel: HigherEdLevel
): RawMCQ[] {
  const selected: RawMCQ[] = [];
  const seenIds = new Set<string>();
  const seenTexts = new Set<string>();

  const cId = courseId.toLowerCase();
  const sId = specialization.id.toLowerCase();

  const addDirect = (pool: RawMCQ[], count: number) => {
    if (count <= 0 || selected.length >= 20) return;
    const take = Math.min(count, 20 - selected.length);
    selected.push(...sampleFromPool(pool, take, seenIds, seenTexts));
  };

  const addDiploma = (pool: RawMCQ[], count: number) => {
    if (count <= 0 || selected.length >= 20) return;
    const take = Math.min(count, 20 - selected.length);
    selected.push(...sampleDiplomaFoundationalPool(pool, take, seenIds, seenTexts));
  };

  const specBankPool = specialization.bankKeys.flatMap((k) => ALL_DOMAIN_BANKS[k] || []);

  // =========================================================================
  // 1. PROFESSIONAL COURSES (CA / CMA / CS / ACCA / Other Professional)
  // =========================================================================
  if (educationLevel === 'Professional' || cId.startsWith('prof_')) {
    if (cId === 'prof_ca') addDirect(CA_PROFESSIONAL_BANK, 20);
    else if (cId === 'prof_cma') addDirect(CMA_PROFESSIONAL_BANK, 20);
    else if (cId === 'prof_cs') addDirect(CS_PROFESSIONAL_BANK, 20);
    else if (cId === 'prof_acca') addDirect(ACCA_PROFESSIONAL_BANK, 20);
    else if (cId === 'prof_other') addDirect(OTHER_PROFESSIONAL_BANK, 20);
    else addDirect(specBankPool, 20);
  }
  // =========================================================================
  // 2. POSTGRADUATE / MASTER'S COURSES
  // =========================================================================
  else if (educationLevel === 'Postgraduate' || cId.startsWith('pg_')) {
    if (cId === 'pg_mba') {
      if (sId.includes('finance') || sId.includes('fintech')) {
        addDirect(MBA_MANAGEMENT_BANK, 14);
        addDirect(DEGREE_COMMERCE_FINANCE_BANK, 6);
      } else if (sId.includes('analytics')) {
        addDirect(MBA_MANAGEMENT_BANK, 16);
        addDirect(MCA_MTECH_ADVANCED_BANK, 4);
      } else {
        addDirect(MBA_MANAGEMENT_BANK, 20);
      }
      addDirect(MBA_MANAGEMENT_BANK, 20 - selected.length);
    } else if (cId === 'pg_mca') {
      if (sId.includes('ai') || sId.includes('cloud')) {
        addDirect(MCA_MTECH_ADVANCED_BANK, 10);
        addDirect(TECH_PROGRAMMING_DSA_BANK, 10);
      } else {
        addDirect(TECH_PROGRAMMING_DSA_BANK, 14);
        addDirect(MCA_MTECH_ADVANCED_BANK, 6);
      }
      addDirect([...TECH_PROGRAMMING_DSA_BANK, ...MCA_MTECH_ADVANCED_BANK], 20 - selected.length);
    } else if (cId === 'pg_mcom') {
      addDirect(MCOM_ADVANCED_BANK, 10);
      addDirect(DEGREE_COMMERCE_FINANCE_BANK, 10);
    } else if (cId === 'pg_msc') {
      if (sId.includes('physics')) addDirect(MSC_PHYSICS_BANK, 20);
      else if (sId.includes('chem')) addDirect(MSC_CHEMISTRY_BANK, 20);
      else if (sId.includes('math') || sId.includes('stat')) addDirect(MSC_MATH_STATS_BANK, 20);
      else if (sId.includes('cs') || sId.includes('ds')) {
        addDirect(MCA_MTECH_ADVANCED_BANK, 10);
        addDirect(TECH_PROGRAMMING_DSA_BANK, 10);
      } else if (sId.includes('env')) {
        addDirect(MSC_BIOTECH_LIFESCI_BANK, 12);
        addDirect(MSC_CHEMISTRY_BANK, 8);
      } else {
        addDirect(MSC_BIOTECH_LIFESCI_BANK, 20);
      }
    } else if (cId === 'pg_ma') {
      if (sId.includes('econ')) {
        addDirect(MA_ECONOMICS_BANK, 20);
      } else if (sId.includes('pol')) {
        addDirect(MA_HUMANITIES_PSYCH_BANK, 12);
        addDirect(MA_ECONOMICS_BANK, 8);
      } else {
        addDirect(MA_HUMANITIES_PSYCH_BANK, 20);
      }
    } else if (cId === 'pg_mtech') {
      if (sId.includes('cse') || sId.includes('ai')) {
        addDirect(MCA_MTECH_ADVANCED_BANK, 10);
        addDirect(TECH_PROGRAMMING_DSA_BANK, 10);
      } else {
        const primaryBranch = getCoreEngineeringBranchPool(sId);
        addDirect(primaryBranch, 10);
        addDirect(TECH_CORE_ENGG_BRANCH_BANK, 8);
        const mappedBtechKey =
          sId.includes('ece') || sId.includes('vlsi')
            ? 'btech_ece_electronics'
            : sId.includes('ee') || sId.includes('power')
            ? 'btech_ee_eee'
            : sId.includes('civil')
            ? 'btech_civil_env_mining'
            : sId.includes('chem')
            ? 'btech_chemical_petro_metal_textile'
            : 'btech_mechanical_auto';
        addDirect(ALL_DOMAIN_BANKS[mappedBtechKey] || [], 20 - selected.length);
      }
    } else if (cId === 'pg_llm') {
      addDirect(PG_LLM_BANK, 20);
    } else if (cId === 'pg_msw') {
      addDirect(PG_MSW_BANK, 20);
    } else if (cId === 'pg_med') {
      addDirect(PG_MED_BANK, 20);
    } else if (cId === 'pg_mpharm') {
      addDirect(PHARMACY_DEGREE_PG_BANK, 20);
    } else if (cId === 'pg_mph') {
      addDirect(MPH_PUBLIC_HEALTH_BANK, 20);
    } else if (cId === 'pg_march') {
      addDirect(PG_MARCH_BANK, 20);
    } else if (cId === 'pg_other_masters') {
      if (sId.includes('mdes')) {
        addDirect(OTHER_DEGREE_MULTIDISCIPLINARY_BANK, 14);
        addDirect(PG_MARCH_BANK, 6);
      } else if (sId.includes('mha')) {
        addDirect(MPH_PUBLIC_HEALTH_BANK, 10);
        addDirect(MBA_MANAGEMENT_BANK, 10);
      } else {
        addDirect(OTHER_DEGREE_MULTIDISCIPLINARY_BANK, 20);
      }
    } else {
      addDirect(specBankPool, 20);
    }
  }
  // =========================================================================
  // 3. DIPLOMA TRACK (Accessible Technical & Paramedical Diploma Rigor)
  // =========================================================================
  else if (educationLevel === 'Diploma' || track === 'Diploma') {
    if (cId.includes('health') || cId.includes('med')) {
      addDiploma(FOUNDATION_BIOLOGY_HEALTH_BANK, 10);
      addDiploma(FOUNDATION_CHEMISTRY_BANK, 5);
      addDiploma(specBankPool, 5);
    } else {
      addDiploma(specBankPool, 10);
      addDiploma(FOUNDATION_MATH_BANK, 5);
      addDiploma(FOUNDATION_PHYSICS_BANK, 5);
    }
  }
  // =========================================================================
  // 4. UNDERGRADUATE DEGREE COURSES (Degree-Level Rigor, No School Downgrades)
  // =========================================================================
  else {
    if (cId === 'bcom') {
      addDirect(DEGREE_COMMERCE_FINANCE_BANK, 14);
      if (sId.includes('tax') || sId.includes('audit') || sId.includes('prof_acc')) {
        addDirect(MCOM_ADVANCED_BANK, 6);
      } else if (sId.includes('comp') || sId.includes('fintech')) {
        addDirect(ALL_DOMAIN_BANKS['commerce_comp_analytics'] || [], 6);
      } else {
        addDirect(specBankPool, 6);
      }
      addDirect([...DEGREE_COMMERCE_FINANCE_BANK, ...MCOM_ADVANCED_BANK], 20 - selected.length);
    } else if (cId === 'bba') {
      if (sId.includes('finance') || sId.includes('bank') || sId.includes('invest') || sId.includes('fintech')) {
        addDirect(DEGREE_COMMERCE_FINANCE_BANK, 10);
        addDirect(MBA_MANAGEMENT_BANK, 10);
      } else {
        addDirect(MBA_MANAGEMENT_BANK, 16);
        addDirect(DEGREE_COMMERCE_FINANCE_BANK, 4);
      }
      addDirect([...MBA_MANAGEMENT_BANK, ...DEGREE_COMMERCE_FINANCE_BANK], 20 - selected.length);
    } else if (cId === 'bca') {
      addDirect(TECH_PROGRAMMING_DSA_BANK, 16);
      if (sId.includes('ai') || sId.includes('data') || sId.includes('cyber') || sId.includes('cloud')) {
        addDirect(MCA_MTECH_ADVANCED_BANK, 4);
      } else {
        addDirect(ALL_DOMAIN_BANKS['bca_computing'] || [], 4);
      }
      addDirect([...TECH_PROGRAMMING_DSA_BANK, ...MCA_MTECH_ADVANCED_BANK], 20 - selected.length);
    } else if (cId === 'btech') {
      const isComputingSpec =
        sId.includes('cse') ||
        sId.includes('it') ||
        sId.includes('aiml') ||
        sId.includes('ds') ||
        sId.includes('cyber') ||
        sId.includes('comp_engg');
      if (isComputingSpec) {
        addDirect(TECH_PROGRAMMING_DSA_BANK, 16);
        addDirect(MCA_MTECH_ADVANCED_BANK, 4);
      } else if (sId.includes('biotech') || sId.includes('biomed') || sId.includes('food') || sId.includes('agri')) {
        addDirect(MSC_BIOTECH_LIFESCI_BANK, 10);
        addDirect(ALL_DOMAIN_BANKS['btech_biotech_biomed_food_agri'] || [], 6);
        addDirect(TECH_CORE_ENGG_BRANCH_BANK, 4);
      } else {
        const primaryCore = getCoreEngineeringBranchPool(sId);
        addDirect(primaryCore, 10);
        addDirect(specBankPool, 6);
        addDirect(TECH_CORE_ENGG_BRANCH_BANK, 4);
      }
    } else if (cId === 'bsc') {
      if (sId.includes('physics')) {
        addDirect(MSC_PHYSICS_BANK, 14);
        addDirect(ALL_DOMAIN_BANKS['science_physics'] || [], 6);
      } else if (sId.includes('chem')) {
        addDirect(MSC_CHEMISTRY_BANK, 14);
        addDirect(ALL_DOMAIN_BANKS['science_chemistry'] || [], 6);
      } else if (sId.includes('math') || sId.includes('stat') || sId.includes('mpc') || sId.includes('mscs')) {
        addDirect(MSC_MATH_STATS_BANK, 14);
        addDirect(ALL_DOMAIN_BANKS['science_maths_stats'] || [], 6);
      } else if (sId.includes('cs') || sId.includes('it') || sId.includes('ai') || sId.includes('data')) {
        addDirect(TECH_PROGRAMMING_DSA_BANK, 14);
        addDirect(MCA_MTECH_ADVANCED_BANK, 6);
      } else if (sId.includes('elec')) {
        addDirect(TECH_CORE_ENGG_BRANCH_BANK.filter((q) => q.id.startsWith('engg_ec_')), 8);
        addDirect(MSC_PHYSICS_BANK, 8);
        addDirect(ALL_DOMAIN_BANKS['btech_ece_electronics'] || [], 4);
      } else {
        addDirect(MSC_BIOTECH_LIFESCI_BANK, 14);
        addDirect(specBankPool, 6);
      }
    } else if (cId === 'ba') {
      if (sId.includes('econ')) {
        addDirect(MA_ECONOMICS_BANK, 15);
        addDirect(ALL_DOMAIN_BANKS['arts_economics_polity'] || [], 5);
      } else {
        addDirect(MA_HUMANITIES_PSYCH_BANK, 14);
        addDirect(specBankPool, 6);
      }
    } else if (cId === 'ug_mbbs' || cId === 'ug_bds' || cId === 'medical_degrees') {
      addDirect(MEDICAL_CLINICAL_DEGREE_BANK, 20);
    } else if (cId === 'ug_bpharm' || cId === 'pharmacy') {
      addDirect(PHARMACY_DEGREE_PG_BANK, 20);
    } else if (cId === 'ug_nursing' || cId === 'nursing') {
      addDirect(NURSING_CLINICAL_DEGREE_BANK, 20);
    } else if (cId === 'allied_health' || cId === 'ug_medical_healthcare') {
      addDirect(specBankPool, 10);
      addDirect(MEDICAL_CLINICAL_DEGREE_BANK, 10);
    } else if (cId === 'life_sciences') {
      addDirect(MSC_BIOTECH_LIFESCI_BANK, 14);
      addDirect(specBankPool, 6);
    } else if (cId.includes('llb')) {
      addDirect(PG_LLM_BANK, 10);
      const coreLawPool = [
        ...LAW_CONSTITUTIONAL_BANK,
        ...LAW_CONTRACTS_COMMERCIAL_BANK,
        ...LAW_CRIMINAL_TORTS_BANK,
        ...LAW_CYBER_IPR_BANK
      ];
      addDirect(coreLawPool, 10);
    } else if (cId === 'ug_other_bachelors') {
      if (sId.includes('design_arch')) {
        addDirect(OTHER_DEGREE_MULTIDISCIPLINARY_BANK, 12);
        addDirect(PG_MARCH_BANK, 8);
      } else {
        addDirect(OTHER_DEGREE_MULTIDISCIPLINARY_BANK, 20);
      }
    } else {
      addDirect(specBankPool, 20);
    }
  }

  // Domain-coherent safety guarantee to reach exact 20 questions without leaking irrelevant subjects
  if (selected.length < 20) {
    addDirect(specBankPool, 20 - selected.length);
  }
  if (selected.length < 20) {
    if (educationLevel === 'Diploma' || track === 'Diploma') {
      addDiploma(Object.values(ALL_DOMAIN_BANKS).flat(), 20 - selected.length);
    } else {
      addDirect(OTHER_DEGREE_MULTIDISCIPLINARY_BANK, 20 - selected.length);
    }
  }
  if (selected.length < 20) {
    addDirect(Object.values(ALL_DOMAIN_BANKS).flat(), 20 - selected.length);
  }

  return shuffleArray(selected).slice(0, 20);
}

/**
 * Selects exactly 10 Section B Aptitude questions:
 * - For Undergraduate, Postgraduate, Professional: 2 each across 5 degree-level aptitude pillars
 *   (Quantitative Aptitude, Logical Reasoning, Analytical Reasoning, Data Interpretation, Problem Solving)
 * - For Diploma: 2 each across the existing foundational aptitude pillars.
 */
function selectSectionBRawQuestions(educationLevel: HigherEdLevel): RawMCQ[] {
  const isDiploma = educationLevel === 'Diploma';
  const sourcePool = isDiploma
    ? ALL_DIPLOMA_SECTION_B_APTITUDE_QUESTIONS
    : DEGREE_LEVEL_APTITUDE_BANK;

  const byTopic = new Map<string, RawMCQ[]>();
  for (const q of sourcePool) {
    const existing = byTopic.get(q.topic) || [];
    existing.push(q);
    byTopic.set(q.topic, existing);
  }

  const selected: RawMCQ[] = [];
  const seenIds = new Set<string>();
  const seenTexts = new Set<string>();

  const addAptitude = (q: RawMCQ) => {
    const norm = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!seenIds.has(q.id) && !seenTexts.has(norm)) {
      seenIds.add(q.id);
      seenTexts.add(norm);
      selected.push(q);
    }
  };

  const targetTopics = isDiploma
    ? [
        'English Comprehension & Grammar',
        'Logical Reasoning & Deduction',
        'Quantitative Aptitude',
        'Problem Solving & Data Interpretation',
        'Workplace Employability & Ethics'
      ]
    : [
        'Quantitative Aptitude',
        'Logical Reasoning',
        'Analytical Reasoning',
        'Data Interpretation',
        'Problem Solving'
      ];

  for (const tName of targetTopics) {
    const pool = shuffleArray(byTopic.get(tName) || []);
    let added = 0;
    for (const q of pool) {
      if (added >= 2) break;
      addAptitude(q);
      added++;
    }
  }

  if (selected.length < 10) {
    const remaining = shuffleArray(sourcePool);
    for (const q of remaining) {
      if (selected.length >= 10) break;
      addAptitude(q);
    }
  }

  return shuffleArray(selected).slice(0, 10);
}

export interface BuiltDegreeDiplomaAssessment {
  indianStateId: string;
  indianStateName: string;
  regionType: 'State' | 'Union Territory';
  universityName?: string;
  universityType?: string;
  universityVerified?: boolean;
  institutionName?: string;
  institutionCategory?: InstitutionCategory | string;
  institutionVerified?: boolean;
  track: DegreeOrDiplomaTrack;
  educationLevel: HigherEdLevel;
  course: CourseOption;
  specialization: SpecializationOption;
  questions: DegreeDiplomaQuestion[];
  timeLimitMinutes: number;
}

export function buildDegreeDiplomaAssessment(params: {
  indianStateId: string;
  track: DegreeOrDiplomaTrack;
  educationLevel?: HigherEdLevel;
  universityName?: string;
  universityType?: string;
  universityVerified?: boolean;
  institutionName?: string;
  institutionCategory?: InstitutionCategory | string;
  institutionVerified?: boolean;
  courseId: string;
  specializationId: string;
}): BuiltDegreeDiplomaAssessment {
  const effectiveLevel: HigherEdLevel =
    params.educationLevel || (params.track === 'Diploma' ? 'Diploma' : 'Undergraduate');

  const { course, specialization } = findCourseAndSpecialization(
    params.track,
    params.courseId,
    params.specializationId,
    effectiveLevel
  );
  const resolvedLevel = getCourseEducationLevel(course);
  const resolvedTrack: DegreeOrDiplomaTrack = resolvedLevel === 'Diploma' ? 'Diploma' : 'Degree';

  const stateObj =
    INDIAN_STATES.find((s) => s.id === params.indianStateId) || INDIAN_STATES[0];

  const rawSectionA = selectSectionARawQuestions(
    course.id,
    specialization,
    resolvedTrack,
    resolvedLevel
  );
  const rawSectionB = selectSectionBRawQuestions(resolvedLevel);

  const totalQuestions = rawSectionA.length + rawSectionB.length;
  const targetLetters = buildBalancedAnswerSlots(totalQuestions);

  const questionsA = rawSectionA.map((q, idx) =>
    toShuffledQuestion(q, 'A', targetLetters[idx], idx + 1)
  );
  const questionsB = rawSectionB.map((q, idx) =>
    toShuffledQuestion(
      q,
      'B',
      targetLetters[rawSectionA.length + idx],
      rawSectionA.length + idx + 1
    )
  );

  return {
    indianStateId: stateObj.id,
    indianStateName: stateObj.name,
    regionType: stateObj.regionType,
    universityName: params.universityName,
    universityType: params.universityType,
    universityVerified: params.universityVerified,
    institutionName: params.institutionName,
    institutionCategory: params.institutionCategory,
    institutionVerified: params.institutionVerified,
    track: resolvedTrack,
    educationLevel: resolvedLevel,
    course,
    specialization,
    questions: [...questionsA, ...questionsB],
    timeLimitMinutes: 30
  };
}

function summarizeMissedConcept(q: DegreeDiplomaQuestion): string {
  const cleanExp = q.explanation.trim();
  const firstSentence = cleanExp.split(/(?<=\.)\s+/)[0] || cleanExp;
  if (firstSentence.length <= 135) return firstSentence;
  return firstSentence.slice(0, 132).trimEnd() + '...';
}

export function evaluateDegreeDiplomaAssessment(params: {
  assessment: BuiltDegreeDiplomaAssessment;
  studentName: string;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  timeSpentSeconds: number;
}): DegreeDiplomaAssessmentResult {
  const { assessment, studentName, userAnswers, timeSpentSeconds } = params;
  const {
    questions,
    course,
    specialization,
    indianStateName,
    regionType,
    universityName,
    universityType,
    universityVerified,
    institutionName,
    institutionCategory,
    institutionVerified,
    track,
    educationLevel
  } = assessment;

  let sectionAScore = 0;
  let sectionBScore = 0;
  let sectionATotal = 0;
  let sectionBTotal = 0;

  let analyticalCorrect = 0;
  let analyticalTotal = 0;

  const topicMap = new Map<string, { section: 'A' | 'B'; correct: number; total: number }>();
  const missedByTopic = new Map<string, string[]>();

  for (const q of questions) {
    const isCorrect = userAnswers[q.id] === q.correctAnswer;
    if (q.section === 'A') {
      sectionATotal++;
      if (isCorrect) sectionAScore++;
    } else {
      sectionBTotal++;
      if (isCorrect) sectionBScore++;
    }

    const isAnalyticalQuestion =
      q.section === 'B' ||
      q.skillDimension === 'Analytical' ||
      /analytical|quantitative|interpretation|econometric|variance|complexity|algorithm|debug/i.test(
        q.topic
      );

    if (isAnalyticalQuestion) {
      analyticalTotal++;
      if (isCorrect) analyticalCorrect++;
    }

    const key = `${q.section}::${q.topic}`;
    const entry = topicMap.get(key) || { section: q.section, correct: 0, total: 0 };
    entry.total += 1;
    if (isCorrect) {
      entry.correct += 1;
    } else {
      const missedList = missedByTopic.get(q.topic) || [];
      missedList.push(summarizeMissedConcept(q));
      missedByTopic.set(q.topic, missedList);
    }
    topicMap.set(key, entry);
  }

  const totalScore = sectionAScore + sectionBScore;
  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;
  const sectionAPct = sectionATotal > 0 ? Math.round((sectionAScore / sectionATotal) * 100) : 0;
  const sectionBPct = sectionBTotal > 0 ? Math.round((sectionBScore / sectionBTotal) * 100) : 0;

  const topicPerformance: DegreeDiplomaTopicBreakdown[] = [];
  const strengthTopics: string[] = [];
  const weakTopics: string[] = [];

  for (const [key, stats] of topicMap.entries()) {
    const topicName = key.split('::')[1];
    const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    topicPerformance.push({
      topic: topicName,
      section: stats.section,
      correct: stats.correct,
      total: stats.total,
      percentage: pct
    });
    if (pct >= 70) {
      if (!strengthTopics.includes(topicName)) strengthTopics.push(topicName);
    } else {
      if (!weakTopics.includes(topicName)) weakTopics.push(topicName);
    }
  }

  topicPerformance.sort((a, b) => {
    if (a.section !== b.section) return a.section === 'A' ? -1 : 1;
    return b.percentage - a.percentage;
  });

  // Knowledge Gaps derived strictly from actual missed items & topic accuracy < 70% (or any missed concepts)
  const knowledgeGaps: DegreeDiplomaKnowledgeGap[] = [];
  for (const tp of topicPerformance) {
    const missedConcepts = missedByTopic.get(tp.topic) || [];
    if (tp.percentage < 70 || missedConcepts.length > 0) {
      knowledgeGaps.push({
        topic: tp.topic,
        accuracyPercent: tp.percentage,
        missedConcepts: missedConcepts.slice(0, 3)
      });
    }
  }
  knowledgeGaps.sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  const analyticalPct =
    analyticalTotal > 0 ? Math.round((analyticalCorrect / analyticalTotal) * 100) : sectionBPct;
  const analyticalLevel: DegreeDiplomaAnalyticalSummary['level'] =
    analyticalPct >= 75 ? 'Strong' : analyticalPct >= 50 ? 'Developing' : 'Needs Improvement';
  const analyticalSkills: DegreeDiplomaAnalyticalSummary = {
    score: analyticalCorrect,
    total: analyticalTotal,
    percentage: analyticalPct,
    level: analyticalLevel,
    summary:
      analyticalLevel === 'Strong'
        ? `High quantitative, logical, and structured analytical accuracy (${analyticalPct}% across ${analyticalTotal} reasoning/applied items) suited for ${course.title} decision-making.`
        : analyticalLevel === 'Developing'
        ? `Moderate analytical reasoning (${analyticalPct}% across ${analyticalTotal} items). Regular timed problem-solving in data interpretation and multi-step case logic will raise speed and precision.`
        : `Analytical reasoning (${analyticalPct}% across ${analyticalTotal} items) needs structured daily drills in quantitative estimation, logic deduction, and error-checking before advanced ${course.title} applications.`
  };

  // Dynamic Professional Skills, Career Directions, Recommended Skills & Improvement Areas
  const guidance = specialization.guidance;
  const relevantProfessionalSkills = Array.from(
    new Set([
      ...guidance.skillsToDevelop,
      ...(strengthTopics.slice(0, 2).map((st) => `Demonstrated Readiness: ${st}`))
    ])
  ).slice(0, 5);

  const careerDirections: string[] = [
    guidance.careerRelevance,
    percentage >= 75
      ? `Readiness Outlook (${educationLevel}): Competitive trajectory for specialist roles, postgraduate/professional progression, and analytical interviews in ${specialization.title}.`
      : percentage >= 50
      ? `Readiness Outlook (${educationLevel}): Solid baseline for internships and trainee roles in ${course.shortTag}; reinforce core weak topics before technical rounds.`
      : `Readiness Outlook (${educationLevel}): Build conceptual depth in foundational ${specialization.title} areas before targeting specialist placements or competitive exams.`
  ];

  const recommendedSkillsToLearn: string[] = Array.from(
    new Set([
      ...weakTopics.slice(0, 3).map((wt) => `Targeted Remediation: ${wt}`),
      ...guidance.suggestedTopics
    ])
  ).slice(0, 6);

  const suggestedImprovementAreas: string[] = [];
  if (sectionAPct < 70) {
    suggestedImprovementAreas.push(
      `Domain Mastery (${sectionAPct}%): Prioritize revisiting ${
        weakTopics.filter((t) =>
          topicPerformance.some((tp) => tp.section === 'A' && tp.topic === t)
        ).slice(0, 3).join(', ') || specialization.title
      }.`
    );
  }
  if (sectionBPct < 70) {
    suggestedImprovementAreas.push(
      `Aptitude & Analytical Accuracy (${sectionBPct}%): Practice timed quantitative, data interpretation, and logical reasoning sets daily.`
    );
  }
  for (const gap of knowledgeGaps.slice(0, 3)) {
    suggestedImprovementAreas.push(
      `${gap.topic} (${gap.accuracyPercent}%): ${gap.missedConcepts[0] || 'Review core framework and worked examples.'}`
    );
  }
  if (suggestedImprovementAreas.length === 0) {
    suggestedImprovementAreas.push(
      `Strong across all tested topics (${percentage}% overall). Advance into capstone execution: ${guidance.projectSuggestions[0] || specialization.title}.`
    );
  }

  return {
    id: `dd_res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    studentName: studentName.trim() || 'Student',
    indianState: indianStateName,
    regionType,
    universityName,
    universityType,
    universityVerified,
    institutionName,
    institutionCategory,
    institutionVerified,
    track,
    educationLevel,
    categoryTitle: course.categoryTitle,
    courseId: course.id,
    courseTitle: course.title,
    specializationId: specialization.id,
    specializationTitle: specialization.title,
    foundationLabel: specialization.foundationLabel,
    completedAt: new Date().toISOString(),
    totalScore,
    totalQuestions,
    percentage,
    sectionAScore,
    sectionATotal,
    sectionBScore,
    sectionBTotal,
    timeSpentSeconds,
    topicPerformance,
    strengthTopics,
    weakTopics,
    knowledgeGaps,
    analyticalSkills,
    relevantProfessionalSkills,
    careerDirections,
    recommendedSkillsToLearn,
    suggestedImprovementAreas,
    userAnswers,
    questions
  };
}
