import {
  EducationBranchOrGroup,
  EducationCourse,
  EducationLevelConfig,
  EducationSpecialization
} from '../types';
import { EDUCATION_LEVELS, ALL_BOARDS } from './educationData';
import { GuideStreamId } from './courseCareerGuideData';
import { resolveBoardIdFromString } from './boardCurriculumData';
import { INDIAN_STATES_FOR_INTERMEDIATE } from './intermediateTopicEnhancer';

export interface StateBoardSelectorOption {
  state: string;
  board: string;
  curriculumBoardId: string;
  shortLabel: string;
}

export const STATE_BOARD_SELECTOR_OPTIONS: StateBoardSelectorOption[] = INDIAN_STATES_FOR_INTERMEDIATE.filter(
  (s) => s.id !== 'All States / National' && s.id !== 'Delhi / NCR'
).map((stateOpt) => {
  const state = stateOpt.id;
  const lowerState = state.toLowerCase();
  const matchedBoard =
    ALL_BOARDS.find((b) => b.toLowerCase().startsWith(`${lowerState} –`)) ||
    ALL_BOARDS.find((b) => b.toLowerCase().includes(lowerState)) ||
    'Other / Custom Board';
  return {
    state,
    board: matchedBoard,
    curriculumBoardId: stateOpt.defaultBoardId || resolveBoardIdFromString(matchedBoard),
    shortLabel: state
  };
});

export const NATIONAL_AND_OTHER_BOARD_OPTIONS: StateBoardSelectorOption[] = [
  {
    state: 'All-India (CBSE)',
    board: 'Central Board of Secondary Education (CBSE)',
    curriculumBoardId: 'CBSE',
    shortLabel: 'CBSE'
  },
  {
    state: 'All-India (CISCE)',
    board: 'Council for the Indian School Certificate Examinations (CISCE – ICSE/ISC)',
    curriculumBoardId: 'CISCE',
    shortLabel: 'CISCE (ICSE/ISC)'
  },
  {
    state: 'International / Custom',
    board: 'International Baccalaureate (IB) / Cambridge (CIE)',
    curriculumBoardId: 'CBSE',
    shortLabel: 'IB / Cambridge'
  },
  {
    state: 'Other / Custom State',
    board: 'Other / Custom Board',
    curriculumBoardId: 'CBSE',
    shortLabel: 'Other Board'
  }
];

export const ALL_STATE_AND_NATIONAL_OPTIONS: StateBoardSelectorOption[] = [
  ...STATE_BOARD_SELECTOR_OPTIONS,
  ...NATIONAL_AND_OTHER_BOARD_OPTIONS
];

export type CanonicalBoardKey =
  | 'telangana'
  | 'andhra'
  | 'tamil_nadu'
  | 'karnataka'
  | 'maharashtra'
  | 'gujarat'
  | 'kerala'
  | 'west_bengal'
  | 'odisha'
  | 'assam'
  | 'bihar_jharkhand'
  | 'punjab_haryana_hp'
  | 'hindi_belt_state'
  | 'northeast_state'
  | 'cbse'
  | 'cisce'
  | 'generic';

export function resolveBoardOptionFromInput(boardOrState?: string): StateBoardSelectorOption {
  const raw = (boardOrState || '').trim();
  if (!raw) {
    return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Telangana') || ALL_STATE_AND_NATIONAL_OPTIONS[0];
  }
  const lower = raw.toLowerCase();

  const exactBoard = ALL_STATE_AND_NATIONAL_OPTIONS.find(
    (o) => o.board.toLowerCase() === lower || o.state.toLowerCase() === lower
  );
  if (exactBoard) return exactBoard;

  if (lower.includes('cbse') || lower.includes('ncert')) {
    return NATIONAL_AND_OTHER_BOARD_OPTIONS[0];
  }
  if (lower.includes('cisce') || lower.includes('isc') || lower.includes('icse')) {
    return NATIONAL_AND_OTHER_BOARD_OPTIONS[1];
  }
  if (lower.includes('ib ') || lower.includes('international baccalaureate') || lower.includes('cambridge')) {
    return NATIONAL_AND_OTHER_BOARD_OPTIONS[2];
  }

  const byKeyword = ALL_STATE_AND_NATIONAL_OPTIONS.find((o) => {
    const s = o.state.toLowerCase();
    return lower.includes(s) || o.board.toLowerCase().includes(lower);
  });
  if (byKeyword) return byKeyword;

  if (lower.includes('tsbie') || lower.includes('tgbie')) {
    return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Telangana')!;
  }
  if (lower.includes('bieap') || lower.includes('bseap')) {
    return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Andhra Pradesh')!;
  }
  if (lower.includes('cgbse')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Chhattisgarh')!;
  if (lower.includes('gseb')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Gujarat')!;
  if (lower.includes('msbshse') || lower.includes('hsc')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Maharashtra')!;
  if (lower.includes('tnscert') || lower.includes('dge tamil')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Tamil Nadu')!;
  if (lower.includes('kseab') || lower.includes('dpue') || lower.includes('puc')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Karnataka')!;
  if (lower.includes('dhse') || lower.includes('kbpe')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Kerala')!;
  if (lower.includes('wbchse') || lower.includes('wbbse')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'West Bengal')!;
  if (lower.includes('upmsp')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Uttar Pradesh')!;
  if (lower.includes('bseb')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Bihar')!;
  if (lower.includes('rbse') || lower.includes('bser')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Rajasthan')!;
  if (lower.includes('mpbse')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Madhya Pradesh')!;
  if (lower.includes('chse')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Odisha')!;
  if (lower.includes('ahsec') || lower.includes('seba')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Assam')!;
  if (lower.includes('pseb')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Punjab')!;
  if (lower.includes('bseh')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Haryana')!;
  if (lower.includes('hpbose')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Himachal Pradesh')!;
  if (lower.includes('ubse')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Uttarakhand')!;
  if (lower.includes('jac')) return STATE_BOARD_SELECTOR_OPTIONS.find((o) => o.state === 'Jharkhand')!;

  return NATIONAL_AND_OTHER_BOARD_OPTIONS[3];
}

export function getCanonicalBoardKey(boardOrState?: string): CanonicalBoardKey {
  const b = (boardOrState || '').toLowerCase();
  if (!b) return 'telangana';
  if (b.includes('cbse')) return 'cbse';
  if (b.includes('cisce') || b.includes('isc') || b.includes('icse')) return 'cisce';
  if (b.includes('telangana') || b.includes('tsbie') || b.includes('tgbie')) return 'telangana';
  if (b.includes('andhra') || b.includes('bieap') || b.includes('bseap')) return 'andhra';
  if (b.includes('tamil') || b.includes('tnscert') || b.includes('dge')) return 'tamil_nadu';
  if (b.includes('karnataka') || b.includes('kseab') || b.includes('dpue') || b.includes('puc')) return 'karnataka';
  if (b.includes('maharashtra') || b.includes('msbshse')) return 'maharashtra';
  if (b.includes('gujarat') || b.includes('gseb')) return 'gujarat';
  if (b.includes('kerala') || b.includes('dhse') || b.includes('kbpe')) return 'kerala';
  if (b.includes('west bengal') || b.includes('wbchse') || b.includes('wbbse')) return 'west_bengal';
  if (b.includes('odisha') || b.includes('chse')) return 'odisha';
  if (b.includes('assam') || b.includes('ahsec')) return 'assam';
  if (b.includes('bihar') || b.includes('bseb') || b.includes('jharkhand') || b.includes('jac')) return 'bihar_jharkhand';
  if (b.includes('punjab') || b.includes('pseb') || b.includes('haryana') || b.includes('bseh') || b.includes('himachal') || b.includes('hpbose')) {
    return 'punjab_haryana_hp';
  }
  if (
    b.includes('chhattisgarh') || b.includes('cgbse') ||
    b.includes('uttar pradesh') || b.includes('upmsp') ||
    b.includes('madhya pradesh') || b.includes('mpbse') ||
    b.includes('rajasthan') || b.includes('rbse') || b.includes('bser') ||
    b.includes('uttarakhand') || b.includes('ubse') ||
    b.includes('goa') || b.includes('gbshse')
  ) {
    return 'hindi_belt_state';
  }
  if (
    b.includes('arunachal') || b.includes('manipur') || b.includes('meghalaya') ||
    b.includes('mizoram') || b.includes('nagaland') || b.includes('sikkim') || b.includes('tripura')
  ) {
    return 'northeast_state';
  }
  return 'generic';
}

function makeBranch(
  id: string,
  title: string,
  code: string,
  category: string,
  specTitle: string,
  description: string,
  careerPaths: string[]
): EducationBranchOrGroup {
  return {
    id,
    title,
    code,
    category,
    yearsAllowed: ['First Year (11th)', 'Second Year (12th)'],
    specializations: [
      {
        id: `${id}_core`,
        title: specTitle,
        description,
        careerPaths
      }
    ]
  };
}

const OTHER_SCIENCE_BRANCH = makeBranch(
  'other_science',
  'Other Science combinations',
  'SCI-OTHER',
  'Science',
  'Other Custom Science Combinations (Statistics, Geology, Electronics, etc.)',
  'Specialized state and international science tracks.',
  ['Applied Sciences', 'Geosciences', 'Industrial Chemistry']
);

const OTHER_COMMERCE_BRANCH = makeBranch(
  'other_commerce',
  'Other Commerce combinations',
  'COMM-OTHER',
  'Commerce',
  'Other Commerce Combinations (Business Math, Informatics Practices, etc.)',
  'Custom commerce streams with business mathematics and informatics.',
  ['Financial Markets', 'Stock Trading', 'Entrepreneurship']
);

const CUSTOM_INTER_BRANCH = makeBranch(
  'custom_inter_group',
  'Other Specialization / Custom Subject Combination',
  'INTER-CUSTOM',
  'Custom',
  'Custom Intermediate Subject Combination (Enter Your Own Subjects)',
  'Enter your exact state board / electives combination for tailored practice.',
  ['Interdisciplinary Degrees', 'Liberal Arts', 'Applied Sciences']
);

const VOCATIONAL_INTER_BRANCH: EducationBranchOrGroup = {
  id: 'vocational_inter',
  title: 'Intermediate Vocational courses',
  code: 'VOC-INTER',
  category: 'Vocational',
  yearsAllowed: ['First Year (11th)', 'Second Year (12th)'],
  specializations: [
    {
      id: 'voc_medical_lab',
      title: 'Vocational Medical Lab Technology (MLT)',
      description: 'Clinical pathology, laboratory safety, diagnostic instrumentation.',
      careerPaths: ['Medical Technician', 'Diagnostic Centers', 'Hospital Laboratories']
    },
    {
      id: 'voc_electronics',
      title: 'Vocational Electronic & Communication Technician',
      description: 'PCB repair, instrumentation, basic telecommunication hardware.',
      careerPaths: ['Hardware Technician', 'Polytechnic Lateral Entry', 'Manufacturing Assembly']
    },
    {
      id: 'voc_accounting_tax',
      title: 'Vocational Accounting & Taxation',
      description: 'Practical GST filing, Tally, payroll, and bookkeeping fundamentals.',
      careerPaths: ['Junior Accountant', 'Tax Consultant Assistant', 'Commercial Services']
    },
    {
      id: 'voc_agriculture',
      title: 'Vocational Crop Production & Agriculture',
      description: 'Soil management, irrigation, organic farming, and post-harvest technology.',
      careerPaths: ['Agri-Business', 'Farm Operations', 'Seed Technology']
    }
  ]
};

/**
 * Returns ONLY authentic state/board Intermediate branches for a given Intermediate course category
 * (`inter_science`, `inter_commerce`, or `inter_humanities_vocational`).
 * Never leaks Telangana MPC/MEC/CEC/HEC into Chhattisgarh, Tamil Nadu, Gujarat, Maharashtra, Karnataka, CBSE, etc.
 */
export function getIntermediateBranchesForBoard(
  courseId: string,
  boardOrState?: string,
  fallbackBranches: EducationBranchOrGroup[] = []
): EducationBranchOrGroup[] {
  const key = getCanonicalBoardKey(boardOrState);
  const stateOpt = resolveBoardOptionFromInput(boardOrState);
  const statePrefix =
    stateOpt.shortLabel === 'CBSE' || stateOpt.shortLabel === 'CISCE (ICSE/ISC)'
      ? stateOpt.shortLabel
      : stateOpt.state;

  if (courseId === 'inter_science') {
    switch (key) {
      case 'telangana':
      case 'andhra':
        return [
          makeBranch(
            'mpc',
            'MPC — Mathematics, Physics, Chemistry',
            'MPC',
            'Science',
            'MPC (Mathematics, Physics, Chemistry) Core',
            'TSBIE/BIEAP physical science and advanced mathematics foundation.',
            ['B.Tech / B.E.', 'B.Sc. Data Science', 'BCA', 'Architecture (B.Arch)', 'Defense (NDA)']
          ),
          makeBranch(
            'bipc',
            'BiPC — Biology, Physics, Chemistry',
            'BiPC',
            'Science',
            'BiPC (Biology, Physics, Chemistry) Core',
            'TSBIE/BIEAP life sciences and pre-medical foundational track.',
            ['MBBS / BDS', 'B.Pharm / Pharm.D', 'B.Sc. Biotechnology', 'Nursing & Allied Health', 'B.Sc. Agriculture']
          ),
          makeBranch(
            'mbipc',
            'MBiPC — Mathematics, Biology, Physics, Chemistry',
            'MBiPC',
            'Science',
            'MBiPC (Maths, Biology, Physics, Chemistry) 4-Subject Dual Track',
            'Dual eligibility for both Engineering and Medical/Life-Science entrances.',
            ['Biomedical Engineering', 'Bioinformatics', 'B.Tech CSE / AI', 'MBBS / B.Pharm']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'tamil_nadu':
        return [
          makeBranch(
            'tn_2503_pcm_cs',
            'Group 2503 — Maths, Physics, Chemistry, Computer Science',
            'TN-2503',
            'Science',
            'Tamil Nadu +2 Group 2503 (Physics, Chemistry, Computer Science, Mathematics)',
            'DGE Tamil Nadu engineering & computing combination aligned with TNEA & B.Tech/BCA.',
            ['B.E. / B.Tech (TNEA)', 'BCA', 'B.Sc. Computer Science', 'B.Sc. Data Science', 'B.Arch']
          ),
          makeBranch(
            'tn_2501_biomaths',
            'Group 2501 — Bio-Maths (Maths, Biology, Physics, Chemistry)',
            'TN-2501',
            'Science',
            'Tamil Nadu +2 Group 2501 Bio-Maths (Physics, Chemistry, Botany, Zoology & Mathematics)',
            'Official TNSCERT dual Science track keeping Engineering, Biotechnology, and Medicine open.',
            ['MBBS / BDS', 'B.E. / B.Tech', 'Biomedical Engineering', 'B.Pharm', 'B.Sc. Agriculture']
          ),
          makeBranch(
            'tn_2502_purescience',
            'Group 2502 — Pure Science (Physics, Chemistry, Botany, Zoology)',
            'TN-2502',
            'Science',
            'Tamil Nadu +2 Group 2502 Pure Science (Physics, Chemistry, Botany, Zoology)',
            'DGE Tamil Nadu medical, allied health, and life-sciences track without Mathematics.',
            ['MBBS / BDS / AYUSH', 'B.Pharm', 'B.Sc. Nursing', 'B.Sc. Biotechnology', 'Allied Health']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'karnataka':
        return [
          makeBranch(
            'ka_pcmc',
            'PCMC — Physics, Chemistry, Mathematics, Computer Science',
            'KA-PCMC',
            'Science',
            'Karnataka PUC PCMC (Physics, Chemistry, Mathematics, Computer Science)',
            'Official DPUE / KSEAB Karnataka engineering & computing PUC combination.',
            ['B.E. / B.Tech (KCET)', 'BCA', 'B.Sc. Computer Science & AI', 'Data Science']
          ),
          makeBranch(
            'ka_pcmb',
            'PCMB — Physics, Chemistry, Mathematics, Biology',
            'KA-PCMB',
            'Science',
            'Karnataka PUC PCMB (Physics, Chemistry, Mathematics, Biology)',
            'Official DPUE / KSEAB Karnataka dual-eligibility Science combination.',
            ['MBBS / BDS', 'B.E. / B.Tech', 'Biomedical / Bioinfo', 'B.Pharm', 'B.Sc. Life Sciences']
          ),
          makeBranch(
            'ka_pcme',
            'PCME — Physics, Chemistry, Mathematics, Electronics',
            'KA-PCME',
            'Science',
            'Karnataka PUC PCME / PCB (Electronics & Allied Science)',
            'Karnataka PUC physical & life sciences combinations for Engineering, ECE, or Healthcare.',
            ['B.E. ECE / EEE', 'B.Sc. Electronics', 'Robotics & IoT', 'B.Pharm']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'maharashtra':
        return [
          makeBranch(
            'mh_science_pcm',
            'HSC Science (PCM) — Physics, Chemistry, Mathematics',
            'MH-PCM',
            'Science',
            'Maharashtra HSC Science (PCM) + Bifocal / IT Elective',
            'MSBSHSE Class 11–12 Physical Science & Mathematics track for MHT-CET & JEE.',
            ['B.Tech / B.E. (MHT-CET)', 'BCA / BCS', 'B.Sc. Computer Science', 'B.Arch']
          ),
          makeBranch(
            'mh_science_pcb',
            'HSC Science (PCB) — Physics, Chemistry, Biology',
            'MH-PCB',
            'Science',
            'Maharashtra HSC Science (PCB)',
            'MSBSHSE pre-medical & pharmacy track for NEET-UG and MHT-CET (PCB).',
            ['MBBS / BDS', 'B.Pharm', 'B.Sc. Biotechnology', 'Physiotherapy (BPT)', 'Nursing']
          ),
          makeBranch(
            'mh_science_pcmb',
            'HSC Science (PCMB) — Physics, Chemistry, Maths, Biology',
            'MH-PCMB',
            'Science',
            'Maharashtra HSC Science (PCMB Dual Group)',
            'Complete four-subject MSBSHSE science foundation keeping Engineering & Medical open.',
            ['Biomedical Engineering', 'B.Tech / B.Pharm', 'MBBS', 'B.Sc. Data Science']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'gujarat':
        return [
          makeBranch(
            'gj_group_a',
            'Group A (PCM) — Physics, Chemistry, Mathematics',
            'GJ-A',
            'Science',
            'Gujarat GSEB Science Group A (Physics, Chemistry, Mathematics)',
            'GSEB Class 11–12 Group A foundation for GUJCET, ACPC B.Tech, and Architecture.',
            ['B.E. / B.Tech (GUJCET)', 'BCA', 'B.Sc. Mathematics / IT', 'B.Arch']
          ),
          makeBranch(
            'gj_group_b',
            'Group B (PCB) — Physics, Chemistry, Biology',
            'GJ-B',
            'Science',
            'Gujarat GSEB Science Group B (Physics, Chemistry, Biology)',
            'GSEB Class 11–12 Group B pre-medical, pharmacy, and clinical healthcare track.',
            ['MBBS / BDS', 'B.Pharm', 'B.Sc. Microbiology / Biotech', 'Nursing & Paramedical']
          ),
          makeBranch(
            'gj_group_ab',
            'Group AB (PCMB) — Physics, Chemistry, Maths, Biology',
            'GJ-AB',
            'Science',
            'Gujarat GSEB Science Group AB (Dual PCM + Biology)',
            'Dual GSEB science group eligible for both Group A Engineering and Group B Medical.',
            ['Biomedical Engineering', 'B.Tech / B.Pharm', 'MBBS', 'Bioinformatics']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'bihar_jharkhand':
        return [
          makeBranch(
            'bseb_isc_pcm',
            'I.Sc. (Mathematics Group — PCM)',
            'I.Sc.-PCM',
            'Science',
            `${statePrefix} I.Sc. (Physics, Chemistry, Mathematics)`,
            'Intermediate of Science Mathematics track for B.Tech, BCA, B.Sc., and NDA.',
            ['B.Tech / B.E.', 'BCA', 'B.Sc. Mathematics / CS', 'Defence (NDA)']
          ),
          makeBranch(
            'bseb_isc_pcb',
            'I.Sc. (Biology Group — PCB)',
            'I.Sc.-PCB',
            'Science',
            `${statePrefix} I.Sc. (Physics, Chemistry, Biology)`,
            'Intermediate of Science Biology track for MBBS, B.Pharm, Nursing, and Agriculture.',
            ['MBBS / BDS', 'B.Pharm', 'B.Sc. Agriculture', 'Nursing & Allied Health']
          ),
          makeBranch(
            'bseb_isc_pcmb',
            'I.Sc. (PCMB — Combined Extra Maths / Bio)',
            'I.Sc.-PCMB',
            'Science',
            `${statePrefix} I.Sc. Dual Maths + Biology Combination`,
            'Dual subject combination with Mathematics and Biology as core/extra electives.',
            ['Biomedical Engineering', 'MBBS / B.Tech', 'B.Sc. Biotechnology']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'punjab_haryana_hp':
        return [
          makeBranch(
            'non_medical_pcm',
            'Non-Medical (Physics, Chemistry, Mathematics)',
            'NON-MED',
            'Science',
            `${statePrefix} Non-Medical Stream (PCM + Computer / English)`,
            'Class 11–12 Non-Medical track for Engineering, IT, Architecture, and Defence.',
            ['B.Tech / B.E.', 'BCA', 'B.Sc. CS / Data Science', 'Defence (NDA)']
          ),
          makeBranch(
            'medical_pcb',
            'Medical (Physics, Chemistry, Biology)',
            'MEDICAL',
            'Science',
            `${statePrefix} Medical Stream (PCB)`,
            'Class 11–12 Medical track for MBBS, BDS, B.Pharm, Nursing, and Life Sciences.',
            ['MBBS / BDS / BAMS', 'B.Pharm', 'B.Sc. Biotechnology', 'Nursing']
          ),
          makeBranch(
            'sci_pcmb',
            'Science Dual (PCMB — Maths & Biology)',
            'PCMB',
            'Science',
            `${statePrefix} Combined Non-Medical + Medical (PCMB)`,
            'Combined Mathematics and Biology track for dual career flexibility.',
            ['Biomedical Engineering', 'B.Tech Biotech', 'MBBS / B.Pharm']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'odisha':
        return [
          makeBranch(
            'chse_sci_pcm',
            '+2 Science (PCM — Physics, Chemistry, Mathematics)',
            '+2-PCM',
            'Science',
            'CHSE Odisha +2 Science (Mathematics, Physics, Chemistry + IT)',
            'Odisha Higher Secondary Science Maths track for OJEE, JEE, B.Tech, and B.Sc.',
            ['B.Tech / B.E. (OJEE)', 'BCA', 'B.Sc. Physics / Maths / CS', 'B.Arch']
          ),
          makeBranch(
            'chse_sci_pcb',
            '+2 Science (PCB — Physics, Chemistry, Biology)',
            '+2-PCB',
            'Science',
            'CHSE Odisha +2 Science (Biology, Physics, Chemistry)',
            'Odisha Higher Secondary Biology track for NEET-UG, Pharmacy, and Agriculture.',
            ['MBBS / BDS', 'B.Pharm', 'B.Sc. Agriculture (OUAT)', 'Nursing & Allied Health']
          ),
          makeBranch(
            'chse_sci_pcmb',
            '+2 Science (PCMB — Combined 4th Elective)',
            '+2-PCMB',
            'Science',
            'CHSE Odisha +2 Science (PCMB 4th Elective)',
            'Odisha +2 Science keeping both Engineering and Medical streams open.',
            ['Biomedical Engineering', 'B.Tech / MBBS', 'Bioinformatics']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'assam':
        return [
          makeBranch(
            'ahsec_sci_pcm',
            'HS Science (PCM — Physics, Chemistry, Mathematics)',
            'HS-PCM',
            'Science',
            'AHSEC Assam HS Science (Physics, Chemistry, Mathematics)',
            'Assam Higher Secondary Science Mathematics track for CEE, JEE, B.Tech, and B.Sc.',
            ['B.Tech (Assam CEE / JEE)', 'BCA', 'B.Sc. Mathematics / CS', 'B.Arch']
          ),
          makeBranch(
            'ahsec_sci_pcb',
            'HS Science (PCB — Physics, Chemistry, Biology)',
            'HS-PCB',
            'Science',
            'AHSEC Assam HS Science (Physics, Chemistry, Biology)',
            'Assam Higher Secondary Biology track for MBBS, Pharmacy, Forestry, and Life Sciences.',
            ['MBBS / BDS', 'B.Pharm', 'B.Sc. Biotechnology', 'Agriculture & Forestry']
          ),
          makeBranch(
            'ahsec_sci_pcmb',
            'HS Science (PCMB — Maths & Biology)',
            'HS-PCMB',
            'Science',
            'AHSEC Assam HS Science (PCMB)',
            'Four-subject Assam HS Science combination for dual career eligibility.',
            ['Biomedical Engineering', 'B.Tech / MBBS', 'B.Sc. Life Sciences']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'west_bengal':
        return [
          makeBranch(
            'wb_sci_pcm',
            'WBCHSE Science (PCM — Physics, Chemistry, Mathematics)',
            'WB-PCM',
            'Science',
            'WBCHSE HS Science (Physics, Chemistry, Mathematics + Computer Science)',
            'West Bengal Higher Secondary Science Maths track for WBJEE, JEE Main, B.Tech, and ISI/B.Sc.',
            ['B.Tech / B.E. (WBJEE)', 'BCA', 'B.Sc. CS / Statistics / Maths', 'B.Arch']
          ),
          makeBranch(
            'wb_sci_bio',
            'WBCHSE Science (Biological Sciences — PCB)',
            'WB-BIO',
            'Science',
            'WBCHSE HS Science (Physics, Chemistry, Biological Sciences)',
            'West Bengal Higher Secondary Biological Sciences track for NEET-UG, Pharmacy, and Biotech.',
            ['MBBS / BDS', 'B.Pharm', 'B.Sc. Microbiology / Zoology', 'Allied Health']
          ),
          makeBranch(
            'wb_sci_pcmb',
            'WBCHSE Science (PCMB — Combined Maths & Bio)',
            'WB-PCMB',
            'Science',
            'WBCHSE HS Science (Physics, Chemistry, Mathematics, Biological Sciences)',
            'Combined Bengal HS Science stream preserving Engineering and Medical eligibility.',
            ['Biomedical Engineering', 'B.Tech / B.Pharm', 'MBBS', 'Bioinformatics']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'kerala':
        return [
          makeBranch(
            'kl_sci_pcm',
            'Plus Two Science (Computer Science / PCM Group)',
            'KL-PCM',
            'Science',
            'Kerala DHSE Plus Two Science (Physics, Chemistry, Mathematics & CS)',
            'Kerala Higher Secondary Maths & Computing Science track for KEAM, JEE, and CUSAT.',
            ['B.Tech / B.E. (KEAM / CUSAT)', 'BCA', 'B.Sc. Computer Science / AI', 'B.Arch']
          ),
          makeBranch(
            'kl_sci_bio',
            'Plus Two Science (Biology Science — PCB)',
            'KL-BIO',
            'Science',
            'Kerala DHSE Plus Two Biology Science (Physics, Chemistry, Biology, Mathematics)',
            'Kerala Higher Secondary Bio-Science combination for NEET-UG, Nursing, and Paramedical.',
            ['MBBS / BDS / AYUSH', 'B.Pharm', 'B.Sc. Nursing', 'B.Sc. Biotechnology']
          ),
          makeBranch(
            'kl_sci_pcmb',
            'Plus Two Science (Combined Bio-Maths / PCMB)',
            'KL-PCMB',
            'Science',
            'Kerala DHSE Plus Two Bio-Maths Combination (PCMB)',
            'Default Kerala Plus Two Bio-Maths combination keeping Engineering and Healthcare open.',
            ['MBBS / B.Pharm', 'B.Tech Engineering', 'Biomedical Science']
          ),
          OTHER_SCIENCE_BRANCH
        ];

      case 'cbse':
      case 'cisce':
      case 'hindi_belt_state':
      case 'northeast_state':
      default: {
        const prefix = key === 'cbse' ? 'CBSE ' : key === 'cisce' ? 'ISC ' : `${statePrefix} `;
        return [
          makeBranch(
            'science_pcm',
            `${prefix}Science (Maths Group — PCM)`,
            'PCM',
            'Science',
            `${prefix}Science (Physics, Chemistry, Mathematics)`,
            `${stateOpt.board} Class 11–12 Mathematics, Physics & Chemistry combination for Engineering, Tech, Architecture & Defence.`,
            ['B.Tech / B.E.', 'BCA / B.Sc. CS', 'B.Sc. Data Science', 'Architecture (B.Arch)', 'Defence (NDA)']
          ),
          makeBranch(
            'science_pcb',
            `${prefix}Science (Biology Group — PCB)`,
            'PCB',
            'Science',
            `${prefix}Science (Physics, Chemistry, Biology)`,
            `${stateOpt.board} Class 11–12 Biology, Physics & Chemistry combination for Medical, Pharmacy & Life Sciences.`,
            ['MBBS / BDS / AYUSH', 'B.Pharm / Pharm.D', 'B.Sc. Biotechnology', 'Nursing & Allied Health', 'B.Sc. Agriculture']
          ),
          makeBranch(
            'science_pcmb',
            `${prefix}Science (PCMB — Maths & Biology)`,
            'PCMB',
            'Science',
            `${prefix}Science (Physics, Chemistry, Mathematics & Biology)`,
            `${stateOpt.board} combined Mathematics + Biology track keeping both Engineering & Medical pathways open.`,
            ['Biomedical Engineering', 'Bioinformatics', 'B.Tech CSE / AI', 'MBBS / B.Pharm']
          ),
          OTHER_SCIENCE_BRANCH
        ];
      }
    }
  }

  if (courseId === 'inter_commerce') {
    switch (key) {
      case 'telangana':
      case 'andhra':
        return [
          makeBranch(
            'mec',
            'MEC — Mathematics, Economics, Commerce',
            'MEC',
            'Commerce',
            'MEC (Mathematics, Economics, Commerce)',
            'Quantitative Telangana/AP commerce track covering mathematics, economics, and commerce.',
            ['CA / CMA / CS', 'B.Com Analytics / Finance', 'BBA Finance', 'Actuarial Science', 'BCA']
          ),
          makeBranch(
            'cec',
            'CEC — Civics, Economics, Commerce',
            'CEC',
            'Commerce',
            'CEC (Civics, Economics, Commerce)',
            'TSBIE/BIEAP non-Maths commerce, civics, and economic policy foundation.',
            ['B.Com (General / Computers)', 'Corporate Law (BBA/BA LLB)', 'BBA Management', 'Company Secretary (CS)']
          ),
          makeBranch(
            'comm_ca',
            'Commerce with Computer Applications, where offered',
            'COMM-CA',
            'Commerce',
            'Commerce with Computer Applications & IT',
            'Accounting systems, spreadsheets, ERP, and computerized commerce.',
            ['B.Com Computer Applications', 'BCA', 'E-Commerce Management']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'tamil_nadu':
        return [
          makeBranch(
            'tn_commerce_2708',
            'Group 2708 — Commerce with Business Mathematics (Accountancy, Commerce, Economics, Business Maths)',
            'TN-2708',
            'Commerce',
            'Tamil Nadu +2 Group Code 2708: Accountancy, Commerce, Economics & Business Mathematics',
            'DGE Tamil Nadu quantitative Commerce group keeping Actuarial Science, CA, Analytics & Economics open.',
            ['CA / CMA', 'B.Com (Accounting & Finance)', 'Actuarial Science', 'BBA FinTech', 'B.A./B.Sc. Economics']
          ),
          makeBranch(
            'tn_commerce_2705',
            'Group 2705 — Commerce (Accountancy, Commerce, Economics, Political Science)',
            'TN-2705',
            'Commerce',
            'Tamil Nadu +2 Group Code 2705: Accountancy, Commerce, Economics & Political Science',
            'DGE Tamil Nadu Commerce + Political Science (non-Maths) track.',
            ['B.Com (General / Corporate Secretaryship)', 'BBA', 'BA/BCom LLB', 'Banking & UPSC']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'karnataka':
        return [
          makeBranch(
            'ka_puc_seba',
            'SEBA — Statistics, Economics, Business Studies, Accountancy',
            'KA-SEBA',
            'Commerce',
            'Karnataka PUC SEBA (Statistics, Economics, Business Studies, Accountancy)',
            'DPUE Karnataka Statistics-oriented Commerce combination.',
            ['CA / CMA', 'B.Com Finance & Analytics', 'Actuarial Science', 'Economics Hons']
          ),
          makeBranch(
            'ka_puc_ceba',
            'CEBA — Computer Science, Economics, Business Studies, Accountancy',
            'KA-CEBA',
            'Commerce',
            'Karnataka PUC CEBA (Computer Science, Economics, Business Studies, Accountancy)',
            'DPUE Karnataka Computing-oriented Commerce combination.',
            ['BCA / FinTech', 'B.Com Computer Applications', 'BBA Analytics', 'MIS & ERP Systems']
          ),
          makeBranch(
            'ka_puc_beba',
            'BEBA / MEBA — Basic Mathematics, Economics, Business Studies, Accountancy',
            'KA-BEBA',
            'Commerce',
            'Karnataka PUC BEBA / MEBA (Basic Maths, Economics, Business Studies, Accountancy)',
            'DPUE Karnataka Basic Mathematics Commerce combination.',
            ['CA / CMA / CS', 'BBA Finance', 'Investment Banking']
          ),
          makeBranch(
            'ka_puc_heba',
            'HEBA — History, Economics, Business Studies, Accountancy',
            'KA-HEBA',
            'Commerce',
            'Karnataka PUC HEBA (History, Economics, Business Studies, Accountancy)',
            'DPUE Karnataka non-Maths Commerce & Humanities combination.',
            ['B.Com', 'BBA / Law', 'Banking & Insurance', 'Civil Services']
          )
        ];

      case 'maharashtra':
        return [
          makeBranch(
            'mh_hsc_commerce_maths',
            'HSC Commerce (Maths Track) — Book-Keeping & Accountancy, Economics, OCM, Commerce Maths',
            'MH-COMM-MATH',
            'Commerce',
            'Maharashtra HSC Commerce (Accountancy, Economics, OCM & Mathematics & Statistics)',
            'MSBSHSE quantitative Commerce track with Commerce Mathematics & Statistics.',
            ['CA Foundation', 'BMS / BAF / BBI', 'Actuarial Science', 'Quantitative Finance']
          ),
          makeBranch(
            'mh_hsc_commerce_sp',
            'HSC Commerce (SP Track) — Book-Keeping & Accountancy, Economics, OCM, Secretarial Practice',
            'MH-COMM-SP',
            'Commerce',
            'Maharashtra HSC Commerce (Accountancy, Economics, OCM & Secretarial Practice)',
            'MSBSHSE non-Mathematics Commerce & Corporate Secretarial Practice track.',
            ['Company Secretary (CS)', 'B.Com / BMS', 'Corporate Law (5-Year LLB)']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'gujarat':
        return [
          makeBranch(
            'gj_comm_stats',
            'General Stream — Commerce with Statistics (Elements of Accounts, OCM, Economics, Statistics)',
            'GJ-COMM-STAT',
            'Commerce',
            'GSEB General Stream: Elements of Accounts, OCM, Economics & Statistics',
            'Gujarat GSEB quantitative Commerce track with Statistics.',
            ['CA / CMA / CS', 'B.Com / BBA Finance', 'Business Analytics', 'Actuarial Science']
          ),
          makeBranch(
            'gj_comm_general',
            'General Stream — Commerce Core (Elements of Accounts, OCM, Economics, Secretarial Practice)',
            'GJ-COMM',
            'Commerce',
            'GSEB General Stream: Elements of Accounts, OCM, Economics & SPCC',
            'Gujarat GSEB Commerce & Business Administration combination.',
            ['B.Com (Hons)', 'BBA', 'Company Secretary (CS)', 'Law (BBA LLB)']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'bihar_jharkhand':
        return [
          makeBranch(
            'bseb_icom_core',
            'I.Com. — Accountancy, Business Studies, Economics & Entrepreneurship',
            'I.Com.',
            'Commerce',
            `${statePrefix} I.Com. (Accountancy, Business Studies, Economics, Entrepreneurship)`,
            'Intermediate of Commerce track for B.Com, BBA, CA/CS Foundation, and Banking.',
            ['B.Com (Hons)', 'BBA', 'CA / CMA / CS', 'Banking & Finance']
          ),
          makeBranch(
            'bseb_icom_math',
            'I.Com. with Mathematics / Commercial Arithmetic',
            'I.Com.-Math',
            'Commerce',
            `${statePrefix} I.Com. Quantitative Track (with Mathematics / Statistics)`,
            'Intermediate of Commerce including Mathematics / Statistics elective.',
            ['Economics Hons', 'BBA Finance Analytics', 'CA Foundation']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'odisha':
        return [
          makeBranch(
            'chse_comm_core',
            '+2 Commerce — Accountancy, Business Studies & Management (BSM), Economics, Statistics',
            '+2-COMM',
            'Commerce',
            'CHSE Odisha +2 Commerce (Accountancy, BSM, Economics & Business Statistics)',
            'Odisha Higher Secondary Commerce curriculum.',
            ['B.Com', 'BBA', 'CA / CMA / CS', 'Banking & Taxation']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'assam':
        return [
          makeBranch(
            'ahsec_comm_core',
            'HS Commerce — Accountancy, Business Studies, Economics, Finance & Banking',
            'HS-COMM',
            'Commerce',
            'AHSEC Assam HS Commerce (Accountancy, Business Studies, Economics, Finance)',
            'Assam Higher Secondary Commerce curriculum with Finance & Banking.',
            ['B.Com', 'BBA Finance', 'Banking & Insurance', 'CA / CS']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'west_bengal':
        return [
          makeBranch(
            'wb_comm_costing',
            'WBCHSE Commerce — Accountancy, Business Studies, Costing & Taxation, Economics',
            'WB-COMM-TAX',
            'Commerce',
            'WBCHSE HS Commerce (Accountancy, BSt, Costing & Taxation)',
            'West Bengal Higher Secondary Accounting & Taxation Commerce stream.',
            ['B.Com (Hons)', 'CA / CMA', 'Taxation & Auditing', 'BBA Finance']
          ),
          makeBranch(
            'wb_comm_law',
            'WBCHSE Commerce — Commercial Law & Preliminaries of Auditing + Business Maths',
            'WB-COMM-LAW',
            'Commerce',
            'WBCHSE HS Commerce (Commercial Law, Auditing & Quantitative Methods)',
            'West Bengal Commerce Law, Auditing, and Quantitative track.',
            ['Company Secretary (CS)', 'B.Com Law / Corporate Audit', 'BBA / Law']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'cbse':
        return [
          makeBranch(
            'cbse_commerce_maths',
            'CBSE Commerce with Mathematics — Accountancy, Business Studies, Economics, Core/Applied Maths',
            'CBSE-COMM-MATH',
            'Commerce',
            'Accountancy (055), Business Studies (054), Economics (030) & Mathematics (041/241)',
            'Quantitative CBSE Commerce track keeping Economics Hons, Actuarial Science & Analytics open.',
            ['Economics (Hons)', 'CA / CFA', 'BBA FinTech', 'B.Com (Hons)', 'Actuarial Science']
          ),
          makeBranch(
            'cbse_commerce_electives',
            'CBSE Commerce Electives — Accountancy, Business Studies, Economics',
            'CBSE-COMM',
            'Commerce',
            'Accountancy (055), Business Studies (054) & Economics (030) + IP / Entrepreneurship',
            'Official CBSE Senior Secondary core Commerce electives.',
            ['B.Com (Hons)', 'CA / CS / CMA', 'BBA Management', 'Integrated Law (BBA LLB)']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      case 'cisce':
        return [
          makeBranch(
            'cisce_commerce_maths',
            'ISC Commerce with Mathematics — Accountancy, Commerce, Economics, Mathematics',
            'ISC-COMM-MATH',
            'Commerce',
            'ISC Accountancy, Commerce, Economics & Mathematics (860)',
            'Quantitative ISC Commerce combination including Mathematics.',
            ['Economics (Hons)', 'Actuarial Science', 'CA / CFA', 'BBA Finance']
          ),
          makeBranch(
            'cisce_commerce_electives',
            'ISC Commerce Electives — Accountancy, Commerce, Economics',
            'ISC-COMM',
            'Commerce',
            'ISC Commerce Electives (Accountancy [858], Commerce [857], Economics [856])',
            'Official CISCE ISC Commerce combination.',
            ['B.Com (Hons)', 'CA / CMA / CS', 'BBA / Management', 'Corporate Law']
          ),
          OTHER_COMMERCE_BRANCH
        ];

      default:
        return [
          makeBranch(
            'state_commerce_maths',
            `${statePrefix} Commerce with Mathematics / Applied Maths`,
            'COMM-MATH',
            'Commerce',
            `${stateOpt.board} Commerce (Accountancy, Business Studies, Economics & Mathematics)`,
            `${stateOpt.board} quantitative Commerce combination for CA, Finance, Economics & Analytics.`,
            ['CA / CMA / CFA', 'B.Com Finance & Analytics', 'BBA FinTech', 'Economics (Hons)']
          ),
          makeBranch(
            'state_commerce_core',
            `${statePrefix} Commerce (Accountancy, Business Studies, Economics)`,
            'COMM-CORE',
            'Commerce',
            `${stateOpt.board} Core Commerce (Accountancy, Business Studies, Economics)`,
            `${stateOpt.board} Class 11–12 Commerce & Business Management foundation.`,
            ['B.Com (General / Hons)', 'BBA Management', 'Company Secretary (CS)', '5-Year Law (BBA LLB)']
          ),
          OTHER_COMMERCE_BRANCH
        ];
    }
  }

  if (courseId === 'inter_humanities_vocational') {
    if (key === 'telangana' || key === 'andhra') {
      return [
        makeBranch(
          'hec',
          'HEC — History, Economics, Civics',
          'HEC',
          'Humanities & Social Sciences',
          'HEC (History, Economics, Civics)',
          'TSBIE/BIEAP Humanities stream covering History, Economics, and Civics.',
          ['Civil Services (IAS/IPS)', 'BA LLB (5-Year Law)', 'B.A. Economics / Policy', 'Journalism & Media']
        ),
        VOCATIONAL_INTER_BRANCH,
        CUSTOM_INTER_BRANCH
      ];
    }

    if (key === 'karnataka') {
      return [
        makeBranch(
          'ka_puc_heps',
          'Arts / Humanities (HEPS — History, Economics, Political Science, Sociology)',
          'KA-HEPS',
          'Humanities & Social Sciences',
          'Karnataka PUC HEPS (History, Economics, Political Science, Sociology)',
          'Official DPUE Karnataka Arts & Humanities combination.',
          ['BA LLB (Law)', 'B.A. Civil Services / UPSC', 'Psychology / Journalism', 'Design']
        ),
        VOCATIONAL_INTER_BRANCH,
        CUSTOM_INTER_BRANCH
      ];
    }

    if (key === 'bihar_jharkhand') {
      return [
        makeBranch(
          'bseb_ia_arts',
          'I.A. (Intermediate of Arts — History, Political Science, Economics, Geography)',
          'I.A.',
          'Humanities & Social Sciences',
          `${statePrefix} I.A. (History, Political Science, Economics, Sociology)`,
          'Intermediate of Arts combination for Civil Services, Law, Literature, and Teaching.',
          ['B.A. (Hons)', 'BA LLB (Law)', 'Civil Services (UPSC/State PSC)', 'Journalism']
        ),
        VOCATIONAL_INTER_BRANCH,
        CUSTOM_INTER_BRANCH
      ];
    }

    return [
      makeBranch(
        'other_humanities',
        `${statePrefix} Arts / Humanities (History, Political Science, Economics, Sociology)`,
        'ARTS-HUM',
        'Humanities & Social Sciences',
        `${stateOpt.board} Arts / Humanities (History, Economics, Political Science, Sociology / Psychology)`,
        `${stateOpt.board} Class 11–12 Humanities, Public Policy, Social Sciences & Liberal Arts stream.`,
        ['BA LLB (5-Year Law)', 'Civil Services (UPSC)', 'B.A. Humanities & Policy', 'Journalism & Media', 'UX & Design']
      ),
      VOCATIONAL_INTER_BRANCH,
      CUSTOM_INTER_BRANCH
    ];
  }

  return fallbackBranches;
}

export interface LocalizedGuideStreamMeta {
  id: GuideStreamId;
  code: string;
  shortTitle: string;
  subjectsHint: string;
}

/**
 * Returns state-localized labels/codes for the 6 GuideStreamId tabs in CourseCareerGuidePanel.
 */
export function getLocalizedGuideStreamsForBoard(boardOrState?: string): LocalizedGuideStreamMeta[] {
  const key = getCanonicalBoardKey(boardOrState);

  if (key === 'telangana' || key === 'andhra') {
    return [
      { id: 'mpc', code: 'MPC', shortTitle: 'Maths, Physics, Chem', subjectsHint: 'MPC (TSBIE/BIEAP)' },
      { id: 'bipc', code: 'BiPC', shortTitle: 'Bio, Physics, Chem', subjectsHint: 'BiPC (TSBIE/BIEAP)' },
      { id: 'mbipc', code: 'MBiPC', shortTitle: 'Maths + Bio + Phy + Chem', subjectsHint: 'MBiPC Dual Track' },
      { id: 'mec', code: 'MEC', shortTitle: 'Maths, Eco, Commerce', subjectsHint: 'MEC Quantitative' },
      { id: 'cec', code: 'CEC', shortTitle: 'Civics, Eco, Commerce', subjectsHint: 'CEC Commerce' },
      { id: 'hec', code: 'HEC', shortTitle: 'History, Eco, Civics', subjectsHint: 'HEC Humanities' }
    ];
  }

  if (key === 'tamil_nadu') {
    return [
      { id: 'mpc', code: 'Group 2503', shortTitle: 'PCM + Computer Science', subjectsHint: 'Maths, Phy, Chem, CS' },
      { id: 'bipc', code: 'Group 2502', shortTitle: 'Pure Science (PCB)', subjectsHint: 'Phy, Chem, Bot, Zoo' },
      { id: 'mbipc', code: 'Group 2501', shortTitle: 'Bio-Maths (PCMB)', subjectsHint: 'Maths, Bio, Phy, Chem' },
      { id: 'mec', code: 'Group 2708', shortTitle: 'Commerce + Bus. Maths', subjectsHint: 'Acc, Comm, Eco, B.Math' },
      { id: 'cec', code: 'Group 2705', shortTitle: 'Commerce + Pol. Sci.', subjectsHint: 'Acc, Comm, Eco, Pol. Sci.' },
      { id: 'hec', code: 'Arts / Hum', shortTitle: 'History, Eco, Pol. Sci.', subjectsHint: 'TN +2 Humanities' }
    ];
  }

  if (key === 'karnataka') {
    return [
      { id: 'mpc', code: 'PCMC / PCME', shortTitle: 'Phy, Chem, Maths + CS/Elec', subjectsHint: 'Karnataka PUC Engineering' },
      { id: 'bipc', code: 'PCB', shortTitle: 'Phy, Chem, Biology', subjectsHint: 'Karnataka PUC Medical' },
      { id: 'mbipc', code: 'PCMB', shortTitle: 'Phy, Chem, Maths, Bio', subjectsHint: 'Karnataka PUC Dual Science' },
      { id: 'mec', code: 'SEBA / BEBA', shortTitle: 'Commerce + Stats / Math', subjectsHint: 'SEBA / CEBA / BEBA' },
      { id: 'cec', code: 'HEBA', shortTitle: 'Hist, Eco, BSt, Acc', subjectsHint: 'Karnataka PUC Commerce' },
      { id: 'hec', code: 'HEPS', shortTitle: 'Hist, Eco, Pol Sci, Soc', subjectsHint: 'Karnataka PUC Arts' }
    ];
  }

  if (key === 'gujarat') {
    return [
      { id: 'mpc', code: 'Group A (PCM)', shortTitle: 'Phy, Chem, Maths', subjectsHint: 'GSEB Group A' },
      { id: 'bipc', code: 'Group B (PCB)', shortTitle: 'Phy, Chem, Biology', subjectsHint: 'GSEB Group B' },
      { id: 'mbipc', code: 'Group AB', shortTitle: 'PCMB Dual Group', subjectsHint: 'GSEB Group AB' },
      { id: 'mec', code: 'Comm + Stats', shortTitle: 'Accounts, OCM, Stats', subjectsHint: 'GSEB Quantitative Comm' },
      { id: 'cec', code: 'General Comm', shortTitle: 'Accounts, OCM, Eco', subjectsHint: 'GSEB General Stream' },
      { id: 'hec', code: 'Arts / Hum', shortTitle: 'History, Pol Sci, Eco', subjectsHint: 'GSEB Arts' }
    ];
  }

  if (key === 'maharashtra') {
    return [
      { id: 'mpc', code: 'HSC Science PCM', shortTitle: 'Phy, Chem, Maths', subjectsHint: 'Maharashtra HSC PCM' },
      { id: 'bipc', code: 'HSC Science PCB', shortTitle: 'Phy, Chem, Biology', subjectsHint: 'Maharashtra HSC PCB' },
      { id: 'mbipc', code: 'HSC PCMB', shortTitle: 'Maths + Bio Dual', subjectsHint: 'Maharashtra HSC PCMB' },
      { id: 'mec', code: 'HSC Comm Maths', shortTitle: 'Acc, OCM, Eco, Maths', subjectsHint: 'Commerce Maths Track' },
      { id: 'cec', code: 'HSC Comm SP', shortTitle: 'Acc, OCM, Eco, SP', subjectsHint: 'Secretarial Practice Track' },
      { id: 'hec', code: 'HSC Arts', shortTitle: 'History, Pol Sci, Soc', subjectsHint: 'Maharashtra HSC Arts' }
    ];
  }

  if (key === 'bihar_jharkhand') {
    return [
      { id: 'mpc', code: 'I.Sc. (PCM)', shortTitle: 'Maths, Physics, Chem', subjectsHint: 'I.Sc. Maths Group' },
      { id: 'bipc', code: 'I.Sc. (PCB)', shortTitle: 'Biology, Phy, Chem', subjectsHint: 'I.Sc. Biology Group' },
      { id: 'mbipc', code: 'I.Sc. (PCMB)', shortTitle: 'Maths + Bio Combined', subjectsHint: 'I.Sc. Dual Group' },
      { id: 'mec', code: 'I.Com. + Maths', shortTitle: 'Accounts, BSt, Maths', subjectsHint: 'I.Com. Quantitative' },
      { id: 'cec', code: 'I.Com.', shortTitle: 'Accounts, BSt, Eco', subjectsHint: 'I.Com. Core' },
      { id: 'hec', code: 'I.A. (Arts)', shortTitle: 'Hist, Pol Sci, Eco', subjectsHint: 'Intermediate of Arts' }
    ];
  }

  if (key === 'punjab_haryana_hp') {
    return [
      { id: 'mpc', code: 'Non-Medical', shortTitle: 'Phy, Chem, Maths', subjectsHint: 'Non-Medical (PCM)' },
      { id: 'bipc', code: 'Medical', shortTitle: 'Phy, Chem, Biology', subjectsHint: 'Medical (PCB)' },
      { id: 'mbipc', code: 'PCMB Dual', shortTitle: 'Maths + Biology', subjectsHint: 'Combined Science' },
      { id: 'mec', code: 'Comm + Maths', shortTitle: 'Acc, BSt, Eco, Maths', subjectsHint: 'Quantitative Commerce' },
      { id: 'cec', code: 'Commerce', shortTitle: 'Acc, BSt, Eco', subjectsHint: 'Core Commerce' },
      { id: 'hec', code: 'Humanities', shortTitle: 'Hist, Pol Sci, Eco', subjectsHint: 'Arts / Humanities' }
    ];
  }

  if (key === 'odisha') {
    return [
      { id: 'mpc', code: '+2 Sci (PCM)', shortTitle: 'Phy, Chem, Maths', subjectsHint: 'CHSE +2 Science PCM' },
      { id: 'bipc', code: '+2 Sci (PCB)', shortTitle: 'Phy, Chem, Biology', subjectsHint: 'CHSE +2 Science PCB' },
      { id: 'mbipc', code: '+2 Sci (PCMB)', shortTitle: '4th Elective Bio/Math', subjectsHint: 'CHSE Dual Science' },
      { id: 'mec', code: '+2 Comm Stats', shortTitle: 'Acc, BSM, Stats', subjectsHint: 'CHSE Commerce Stats' },
      { id: 'cec', code: '+2 Commerce', shortTitle: 'Acc, BSM, Economics', subjectsHint: 'CHSE Commerce' },
      { id: 'hec', code: '+2 Arts', shortTitle: 'Hist, Pol Sci, Eco', subjectsHint: 'CHSE +2 Arts' }
    ];
  }

  if (key === 'assam') {
    return [
      { id: 'mpc', code: 'HS Sci (PCM)', shortTitle: 'Phy, Chem, Maths', subjectsHint: 'AHSEC Science PCM' },
      { id: 'bipc', code: 'HS Sci (PCB)', shortTitle: 'Phy, Chem, Biology', subjectsHint: 'AHSEC Science PCB' },
      { id: 'mbipc', code: 'HS PCMB', shortTitle: 'Maths + Bio Dual', subjectsHint: 'AHSEC Dual Science' },
      { id: 'mec', code: 'HS Comm (Fin)', shortTitle: 'Acc, BSt, Finance', subjectsHint: 'AHSEC Quantitative Comm' },
      { id: 'cec', code: 'HS Commerce', shortTitle: 'Acc, BSt, Economics', subjectsHint: 'AHSEC Commerce' },
      { id: 'hec', code: 'HS Arts', shortTitle: 'Hist, Pol Sci, Eco', subjectsHint: 'AHSEC Arts' }
    ];
  }

  return [
    { id: 'mpc', code: 'Science (PCM)', shortTitle: 'Maths, Physics, Chem', subjectsHint: 'Engineering & Tech Track' },
    { id: 'bipc', code: 'Science (PCB)', shortTitle: 'Biology, Phy, Chem', subjectsHint: 'Medical & Allied Track' },
    { id: 'mbipc', code: 'Science (PCMB)', shortTitle: 'Maths + Biology Dual', subjectsHint: 'Dual STEM & Health' },
    { id: 'mec', code: 'Comm + Maths', shortTitle: 'Acc, BSt, Eco, Maths', subjectsHint: 'Quantitative Commerce' },
    { id: 'cec', code: 'Commerce', shortTitle: 'Acc, BSt, Economics', subjectsHint: 'Core Commerce' },
    { id: 'hec', code: 'Arts / Hum', shortTitle: 'Hist, Pol Sci, Eco', subjectsHint: 'Arts & Humanities' }
  ];
}

/**
 * Resolves a GuideStreamId click inside All Courses into the exact board-specific
 * `{ courseId, branchId, specId }` so switching streams inside CourseCareerGuidePanel
 * stays 100% faithful to the active Indian state/board.
 */
export function mapGuideStreamToHierarchyForBoard(
  streamId: GuideStreamId,
  boardOrState?: string
): { courseId: string; branchId: string; specId: string } {
  const courseId =
    streamId === 'mpc' || streamId === 'bipc' || streamId === 'mbipc'
      ? 'inter_science'
      : streamId === 'mec' || streamId === 'cec'
        ? 'inter_commerce'
        : 'inter_humanities_vocational';

  const branches = getIntermediateBranchesForBoard(courseId, boardOrState);
  let target: EducationBranchOrGroup | undefined;

  if (streamId === 'mpc') {
    target = branches[0];
  } else if (streamId === 'bipc') {
    target =
      branches.find((b) => /pcb|bipc|2502|group b|medical|bio/i.test(`${b.id} ${b.title}`) && !/pcmb|mbipc|non-med|2501/i.test(`${b.id} ${b.title}`)) ||
      branches[1] ||
      branches[0];
  } else if (streamId === 'mbipc') {
    target =
      branches.find((b) => /pcmb|mbipc|2501|group ab|dual/i.test(`${b.id} ${b.title}`)) ||
      branches[2] ||
      branches[0];
  } else if (streamId === 'mec') {
    target =
      branches.find((b) => /mec|2708|seba|beba|math|stats|costing|fin/i.test(`${b.id} ${b.title}`)) ||
      branches[0];
  } else if (streamId === 'cec') {
    target =
      branches.find((b) => /cec|2705|heba|sp track|comm_core|general|i\.com/i.test(`${b.id} ${b.title}`) && !/math|stats/i.test(`${b.id} ${b.title}`)) ||
      branches[1] ||
      branches[0];
  } else {
    target = branches[0];
  }

  return {
    courseId,
    branchId: target?.id || branches[0]?.id || 'mpc',
    specId: target?.specializations[0]?.id || ''
  };
}

export interface HierarchyTargetLocation {
  levelId: 'undergraduate' | 'professional';
  courseId: string;
  branchId: string;
  specId: string;
  studyType?: string;
}

/**
 * Maps a Career Guide degree card (e.g. `btech_cse`, `bca_track`, `mbbs_med`, `cec_bba_llb`, `ca_cma_cs`)
 * directly into the corresponding course, branch, and specialization in `EDUCATION_LEVELS`.
 */
export function mapDegreeGuideToHierarchyTarget(
  degreeId: string,
  streamId: GuideStreamId
): HierarchyTargetLocation {
  switch (degreeId) {
    case 'btech_cse':
    case 'mbipc_btech_cse':
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_cse_it', specId: 'btech_1' };
    case 'btech_ai':
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_cse_it', specId: 'btech_2' };
    case 'btech_ds':
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_cse_it', specId: 'btech_3' };
    case 'btech_aids':
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_cse_it', specId: 'btech_10' };
    case 'btech_core':
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_core_engg', specId: 'btech_31' };
    case 'btech_biotech_biomed':
    case 'mbipc_biomed_bioinfo':
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_core_engg', specId: 'btech_45' };
    case 'bca_track':
    case 'cec_bca_note':
      return { levelId: 'undergraduate', courseId: 'ug_bca', branchId: 'bca_specializations', specId: 'bca_1' };
    case 'mec_bca_ds':
    case 'mbipc_bca_bsc_ds':
      return { levelId: 'undergraduate', courseId: 'ug_bca', branchId: 'bca_specializations', specId: 'bca_5' };
    case 'bsc_cs':
      return { levelId: 'undergraduate', courseId: 'ug_bsc', branchId: 'bsc_physical_tech', specId: 'bsc_pst_cs', studyType: 'B.Sc. Honours' };
    case 'bsc_ds':
      return { levelId: 'undergraduate', courseId: 'ug_bsc', branchId: 'bsc_physical_tech', specId: 'bsc_pst_ds', studyType: 'B.Sc. Honours' };
    case 'bsc_math':
      return { levelId: 'undergraduate', courseId: 'ug_bsc', branchId: 'bsc_physical_tech', specId: 'bsc_pst_math', studyType: 'B.Sc. Honours' };
    case 'bsc_stats':
      return { levelId: 'undergraduate', courseId: 'ug_bsc', branchId: 'bsc_physical_tech', specId: 'bsc_pst_stats', studyType: 'B.Sc. Honours' };
    case 'mbbs_med':
    case 'mbipc_mbbs_pharm':
      return { levelId: 'undergraduate', courseId: 'ug_medical_healthcare', branchId: 'ug_med_all_specializations', specId: 'ug_med_1' };
    case 'bds_ayush':
      return { levelId: 'undergraduate', courseId: 'ug_medical_healthcare', branchId: 'ug_med_all_specializations', specId: 'ug_med_2' };
    case 'bpharm':
      return { levelId: 'undergraduate', courseId: 'ug_medical_healthcare', branchId: 'ug_med_all_specializations', specId: 'ug_med_8' };
    case 'nursing_allied':
      return { levelId: 'undergraduate', courseId: 'ug_medical_healthcare', branchId: 'ug_med_all_specializations', specId: 'ug_med_5' };
    case 'bsc_biotech':
      return { levelId: 'undergraduate', courseId: 'ug_bsc', branchId: 'bsc_biological_sciences', specId: 'ug_bio_4', studyType: 'B.Sc. Honours' };
    case 'bcom_finance_analytics':
      return { levelId: 'undergraduate', courseId: 'ug_bcom', branchId: 'bcom_specializations', specId: 'bcom_2' };
    case 'cec_bcom':
      return { levelId: 'undergraduate', courseId: 'ug_bcom', branchId: 'bcom_specializations', specId: 'bcom_1' };
    case 'bba_fintech':
      return { levelId: 'undergraduate', courseId: 'ug_bba', branchId: 'bba_specializations', specId: 'bba_20' };
    case 'cec_bba':
      return { levelId: 'undergraduate', courseId: 'ug_bba', branchId: 'bba_specializations', specId: 'bba_1' };
    case 'ca_cma_cs':
      return { levelId: 'professional', courseId: 'prof_group_registry', branchId: 'prof_all_tracks', specId: 'prof_1' };
    case 'cec_cs_law':
      return { levelId: 'professional', courseId: 'prof_group_registry', branchId: 'prof_all_tracks', specId: 'prof_3' };
    case 'ba_bsc_economics':
    case 'hec_ba_civil':
      return { levelId: 'undergraduate', courseId: 'ug_ba', branchId: 'ba_specializations', specId: 'ba_1' };
    case 'cec_bba_llb':
      return { levelId: 'undergraduate', courseId: 'ug_bba_llb', branchId: 'bba_llb_integrated_branch', specId: 'bba_llb_1' };
    case 'hec_ba_llb':
      return { levelId: 'undergraduate', courseId: 'ug_ba_llb', branchId: 'ba_llb_integrated_branch', specId: 'ba_llb_1' };
    case 'hec_journalism':
      return { levelId: 'undergraduate', courseId: 'ug_ba', branchId: 'ba_specializations', specId: 'ba_7' };
    case 'hec_design_ux':
      return { levelId: 'undergraduate', courseId: 'ug_ba', branchId: 'ba_specializations', specId: 'ba_17' };
    default:
      if (streamId === 'bipc') {
        return { levelId: 'undergraduate', courseId: 'ug_medical_healthcare', branchId: 'ug_med_all_specializations', specId: 'ug_med_1' };
      }
      if (streamId === 'mec' || streamId === 'cec') {
        return { levelId: 'undergraduate', courseId: 'ug_bcom', branchId: 'bcom_specializations', specId: 'bcom_1' };
      }
      if (streamId === 'hec') {
        return { levelId: 'undergraduate', courseId: 'ug_ba', branchId: 'ba_specializations', specId: 'ba_1' };
      }
      return { levelId: 'undergraduate', courseId: 'ug_btech', branchId: 'btech_cse_it', specId: 'btech_1' };
  }
}

export const SHARED_ALL_PRESET_INTERESTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Robotics & Hardware', 'Artificial Intelligence',
  'Biology', 'Biotechnology', 'Healthcare & Clinical Science',
  'Business', 'Accounting', 'Financial Markets', 'Entrepreneurship', 'Taxation & Auditing',
  'Business Management', 'Marketing Strategy', 'Financial Management', 'Corporate Leadership', 'Retail & Operations',
  'Psychology', 'Political Science', 'History', 'Economics', 'Sociology', 'English Literature', 'Journalism & Mass Communication',
  'Data Analysis', 'Business Analytics',
  'Software Development', 'Web Design', 'Cybersecurity',
  'Corporate Law', 'Constitutional Law', 'Criminal Law & Forensics', 'Cyber Law & IPR',
  'Creative Writing & Media', 'Graphic Design', 'Digital Design',
  'Science', 'Civil Services / UPSC'
];

export function getRelevantInterestsForText(rawText: string): string[] {
  const text = rawText.toLowerCase();

  if (text.includes('bba') || text.includes('mba') || text.includes('business administration')) {
    return [
      'Business Management',
      'Marketing Strategy',
      'Financial Management',
      'Entrepreneurship',
      'Corporate Leadership',
      'Retail & Operations'
    ];
  } else if (/\bba\b/.test(text) && !text.includes('bba') && !text.includes('b.com')) {
    return [
      'Psychology',
      'Political Science',
      'History',
      'Economics',
      'Sociology',
      'English Literature',
      'Journalism & Mass Communication'
    ];
  } else if (
    text.includes('mpc') ||
    text.includes('pcm') ||
    text.includes('non-medical') ||
    text.includes('group a') ||
    text.includes('2503') ||
    (text.includes('mathematics') && text.includes('physics'))
  ) {
    return [
      'Mathematics',
      'Physics',
      'Chemistry',
      'Robotics & Hardware',
      'Artificial Intelligence'
    ];
  } else if (
    text.includes('bio') ||
    text.includes('bipc') ||
    text.includes('mbipc') ||
    text.includes('pcb') ||
    text.includes('group b') ||
    text.includes('2502') ||
    text.includes('health') ||
    text.includes('medical') ||
    text.includes('pharm')
  ) {
    return [
      'Biology',
      'Biotechnology',
      'Healthcare & Clinical Science',
      'Chemistry'
    ];
  } else if (
    text.includes('commerce') ||
    text.includes('mec') ||
    text.includes('cec') ||
    text.includes('b.com') ||
    text.includes('m.com') ||
    text.includes('i.com') ||
    text.includes('seba') ||
    text.includes('heba') ||
    text.includes('2705') ||
    text.includes('2708')
  ) {
    return [
      'Business',
      'Accounting',
      'Financial Markets',
      'Entrepreneurship'
    ];
  } else if (text.includes('finance') || text.includes('analytics') || text.includes('data')) {
    return [
      'Data Analysis',
      'Financial Markets',
      'Accounting',
      'Business Analytics'
    ];
  } else if (
    text.includes('it') ||
    text.includes('programming') ||
    text.includes('computer') ||
    text.includes('software') ||
    text.includes('bca') ||
    text.includes('mca') ||
    text.includes('b.tech') ||
    text.includes('m.tech') ||
    text.includes('engineering')
  ) {
    return [
      'Software Development',
      'Artificial Intelligence',
      'Web Design',
      'Cybersecurity'
    ];
  } else if (text.includes('law') || text.includes('llb') || text.includes('llm')) {
    return [
      'Corporate Law',
      'Constitutional Law',
      'Criminal Law & Forensics',
      'Cyber Law & IPR'
    ];
  } else if (text.includes('creative') || text.includes('design') || text.includes('arts') || text.includes('media') || text.includes('humanities') || text.includes('hec') || text.includes('heps') || text.includes('i.a.')) {
    return [
      'Civil Services / UPSC',
      'History',
      'Political Science',
      'Economics',
      'Creative Writing & Media'
    ];
  } else {
    return [
      'Mathematics',
      'Science',
      'Business',
      'Creative Writing & Media',
      'Civil Services / UPSC'
    ];
  }
}

export function normalizeMatchToken(val: string): string {
  return val.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

export function findMatchingLevel(savedLevel: string): EducationLevelConfig | undefined {
  const trimmed = savedLevel.trim();
  if (!trimmed) return undefined;
  const lower = trimmed.toLowerCase();
  const norm = normalizeMatchToken(trimmed);
  return (
    EDUCATION_LEVELS.find((l) => l.name === trimmed || l.shortLabel === trimmed || l.id === trimmed) ||
    EDUCATION_LEVELS.find(
      (l) => normalizeMatchToken(l.name) === norm || normalizeMatchToken(l.shortLabel) === norm
    ) ||
    (lower.includes('intermediate') ? EDUCATION_LEVELS.find((l) => l.id === 'intermediate') : undefined) ||
    (lower.includes('undergraduate') || lower.includes('degree') || lower.includes('bachelor')
      ? EDUCATION_LEVELS.find((l) => l.id === 'undergraduate')
      : undefined) ||
    (lower.includes('postgraduate') || lower.includes('master')
      ? EDUCATION_LEVELS.find((l) => l.id === 'postgraduate')
      : undefined)
  );
}

export function findMatchingCourse(courses: EducationCourse[], savedDegree: string): EducationCourse | undefined {
  const trimmed = savedDegree.trim();
  if (!trimmed || !courses.length) return undefined;
  const exact = courses.find((c) => c.title === trimmed || c.id === trimmed);
  if (exact) return exact;

  const norm = normalizeMatchToken(trimmed);
  if (!norm) return undefined;

  return courses.find((c) => {
    if (normalizeMatchToken(c.title) === norm) return true;
    if (c.code && normalizeMatchToken(c.code) === norm) return true;
    const prefix = c.title.split('—')[0]?.trim();
    if (prefix && normalizeMatchToken(prefix) === norm) return true;
    return false;
  });
}

export function findMatchingBranch(
  branches: EducationBranchOrGroup[],
  savedBranch: string
): EducationBranchOrGroup | undefined {
  const trimmed = savedBranch.trim();
  if (!trimmed || !branches.length) return undefined;
  const exact = branches.find((b) => b.title === trimmed || b.id === trimmed || (b.code && b.code === trimmed));
  if (exact) return exact;

  const norm = normalizeMatchToken(trimmed);
  return branches.find(
    (b) => normalizeMatchToken(b.title) === norm || (b.code ? normalizeMatchToken(b.code) === norm : false)
  );
}

export function findMatchingSpec(
  specs: EducationSpecialization[],
  savedSpec: string
): EducationSpecialization | undefined {
  const trimmed = savedSpec.trim();
  if (!trimmed || !specs.length) return undefined;
  const exact = specs.find((s) => s.title === trimmed || s.id === trimmed);
  if (exact) return exact;

  const norm = normalizeMatchToken(trimmed);
  return specs.find((s) => {
    if (normalizeMatchToken(s.title) === norm) return true;
    const withoutNum = s.title.replace(/^\d+\.\s*/, '');
    return normalizeMatchToken(withoutNum) === norm;
  });
}
