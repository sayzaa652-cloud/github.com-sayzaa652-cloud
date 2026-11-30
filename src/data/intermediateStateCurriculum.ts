import { Assessment, AssessmentQuestion, MCQOption, StudentProfile } from '../types';
import { BoardClassLevel, getBoardConfig } from './boardCurriculumData';
import { extractChapterTopics, generateTopicQuiz10MCQs } from './intermediateTopicEnhancer';
import { SubjectCurriculumData } from './mpcLearningHubData';
import {
  APTITUDE_POOL,
  BIOLOGY_QUESTIONS,
  CHEMISTRY_QUESTIONS,
  CIVICS_QUESTIONS,
  COMMERCE_QUESTIONS,
  COMPUTER_SCIENCE_QUESTIONS,
  ECONOMICS_QUESTIONS,
  HISTORY_QUESTIONS,
  MATH_QUESTIONS,
  PHYSICS_QUESTIONS
} from './intermediateStreamAssessments';

export interface IntermediateStateStreamOption {
  id: string;
  code: string;
  title: string;
  subjects: string[];
  description: string;
  questionCount: number;
}

export interface IntermediateStateBoardConfig {
  id: string;
  name: string;
  category: 'state' | 'national_board';
  boardCode: string;
  boardFullName: string;
  class11Label: string;
  class12Label: string;
  curriculumBase:
    | 'Telangana Board'
    | 'AP Board'
    | 'CBSE'
    | 'CISCE'
    | 'Maharashtra Board'
    | 'Tamil Nadu Board'
    | 'Karnataka Board';
  syllabusSourceNote: string;
  streams: IntermediateStateStreamOption[];
}

function buildNorthCentralStateStreams(
  prefix: string,
  boardCode: string,
  variant: 'up_bihar_hindi' | 'gujarat_group' | 'punjab_haryana' | 'east_odisha_assam' | 'general_ncert'
): IntermediateStateStreamOption[] {
  if (variant === 'gujarat_group') {
    return [
      {
        id: `${prefix}_group_a`,
        code: 'Group A (PCM)',
        title: `1. ${boardCode} Group A — Physics, Chemistry, Mathematics`,
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        description: `Mathematics: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Higher Secondary Science Group A (Engineering & Physical Sciences).`,
        questionCount: 30
      },
      {
        id: `${prefix}_group_b`,
        code: 'Group B (PCB)',
        title: `2. ${boardCode} Group B — Physics, Chemistry, Biology`,
        subjects: ['Biology', 'Physics', 'Chemistry'],
        description: `Biology: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Higher Secondary Science Group B (Medical & Life Sciences).`,
        questionCount: 30
      },
      {
        id: `${prefix}_group_ab`,
        code: 'Group AB (PCMB)',
        title: `3. ${boardCode} Group AB — Mathematics, Biology, Physics, Chemistry`,
        subjects: ['Mathematics', 'Biology', 'Physics', 'Chemistry'],
        description: `Mathematics: 6 · Biology: 5 · Physics: 5 · Chemistry: 4 · Aptitude: 10. Dual Group AB pathway under ${boardCode}.`,
        questionCount: 30
      },
      {
        id: `${prefix}_comm`,
        code: 'General (Commerce)',
        title: `4. ${boardCode} General Stream (Commerce) — Accountancy, Business Studies, Economics`,
        subjects: ['Accountancy', 'Business Studies', 'Economics'],
        description: `Accountancy: 7 · Business Studies: 7 · Economics: 6 · Aptitude: 10. Higher Secondary General Commerce stream.`,
        questionCount: 30
      },
      {
        id: `${prefix}_arts`,
        code: 'General (Arts)',
        title: `5. ${boardCode} General Stream (Arts) — History, Economics, Political Science`,
        subjects: ['History', 'Economics', 'Political Science'],
        description: `History: 5 · Economics: 5 · Political Science: 5 · Aptitude: 10. Higher Secondary Arts & Humanities stream.`,
        questionCount: 25
      }
    ];
  }

  if (variant === 'punjab_haryana') {
    return [
      {
        id: `${prefix}_nonmed`,
        code: 'Non-Medical (PCM)',
        title: `1. ${boardCode} Science (Non-Medical) — Physics, Chemistry, Mathematics`,
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        description: `Mathematics: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. ${boardCode} Senior Secondary Non-Medical track.`,
        questionCount: 30
      },
      {
        id: `${prefix}_med`,
        code: 'Medical (PCB)',
        title: `2. ${boardCode} Science (Medical) — Biology, Physics, Chemistry`,
        subjects: ['Biology', 'Physics', 'Chemistry'],
        description: `Biology: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. ${boardCode} Senior Secondary Medical track.`,
        questionCount: 30
      },
      {
        id: `${prefix}_pcm_cs`,
        code: 'Non-Medical + CS',
        title: `3. ${boardCode} Science with Computer Science — PCM & Computer Fundamentals`,
        subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
        description: `Mathematics: 6 · Physics: 5 · Chemistry: 5 · Computer Science: 4 · Aptitude: 10. Computing & Engineering readiness.`,
        questionCount: 30
      },
      {
        id: `${prefix}_comm`,
        code: 'Commerce',
        title: `4. ${boardCode} Commerce — Accountancy, Business Studies, Economics`,
        subjects: ['Accountancy', 'Business Studies', 'Economics'],
        description: `Accountancy: 7 · Business Studies: 7 · Economics: 6 · Aptitude: 10. ${boardCode} Commerce track.`,
        questionCount: 30
      },
      {
        id: `${prefix}_arts`,
        code: 'Humanities',
        title: `5. ${boardCode} Arts / Humanities — History, Political Science, Economics`,
        subjects: ['History', 'Political Science', 'Economics'],
        description: `History: 5 · Political Science: 5 · Economics: 5 · Aptitude: 10. ${boardCode} Humanities track.`,
        questionCount: 25
      }
    ];
  }

  if (variant === 'up_bihar_hindi') {
    return [
      {
        id: `${prefix}_sci_math`,
        code: 'Science (Maths)',
        title: `1. ${boardCode} Science (Mathematics Group) — Physics, Chemistry, Maths`,
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        description: `Mathematics: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Intermediate Science (Mathematics) curriculum.`,
        questionCount: 30
      },
      {
        id: `${prefix}_sci_bio`,
        code: 'Science (Biology)',
        title: `2. ${boardCode} Science (Biology Group) — Physics, Chemistry, Biology`,
        subjects: ['Biology', 'Physics', 'Chemistry'],
        description: `Biology: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Intermediate Science (Biology) curriculum.`,
        questionCount: 30
      },
      {
        id: `${prefix}_comm`,
        code: 'Commerce',
        title: `3. ${boardCode} Commerce Group — Accountancy, Business Studies, Economics`,
        subjects: ['Accountancy', 'Business Studies', 'Economics'],
        description: `Accountancy: 7 · Business Studies: 7 · Economics: 6 · Aptitude: 10. Aligned with ${boardCode} Intermediate Commerce syllabus.`,
        questionCount: 30
      },
      {
        id: `${prefix}_arts`,
        code: 'Arts / Humanities',
        title: `4. ${boardCode} Humanities / Arts — History, Civics / Political Science, Economics`,
        subjects: ['History', 'Political Science', 'Economics'],
        description: `History: 5 · Political Science: 5 · Economics: 5 · Aptitude: 10. Aligned with ${boardCode} Intermediate Arts syllabus.`,
        questionCount: 25
      }
    ];
  }

  if (variant === 'east_odisha_assam') {
    return [
      {
        id: `${prefix}_sci_pcm`,
        code: '+2 Science (PCM)',
        title: `1. ${boardCode} Science (PCM) — Physics, Chemistry, Mathematics`,
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        description: `Mathematics: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Higher Secondary Science (PCM).`,
        questionCount: 30
      },
      {
        id: `${prefix}_sci_pcb`,
        code: '+2 Science (PCB)',
        title: `2. ${boardCode} Science (PCB) — Physics, Chemistry, Biology`,
        subjects: ['Biology', 'Physics', 'Chemistry'],
        description: `Biology: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Higher Secondary Science (Biology).`,
        questionCount: 30
      },
      {
        id: `${prefix}_sci_it`,
        code: '+2 Science (IT/CS)',
        title: `3. ${boardCode} Science with IT / Computer Science`,
        subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
        description: `Mathematics: 6 · Physics: 5 · Chemistry: 5 · Computer Science: 4 · Aptitude: 10. Science + IT/CS elective track.`,
        questionCount: 30
      },
      {
        id: `${prefix}_comm`,
        code: '+2 Commerce',
        title: `4. ${boardCode} Commerce — Accountancy, Business Studies, Economics`,
        subjects: ['Accountancy', 'Business Studies', 'Economics'],
        description: `Accountancy: 7 · Business Studies: 7 · Economics: 6 · Aptitude: 10. Aligned with ${boardCode} Higher Secondary Commerce.`,
        questionCount: 30
      },
      {
        id: `${prefix}_arts`,
        code: '+2 Arts',
        title: `5. ${boardCode} Arts — History, Political Science, Economics`,
        subjects: ['History', 'Political Science', 'Economics'],
        description: `History: 5 · Political Science: 5 · Economics: 5 · Aptitude: 10. Aligned with ${boardCode} Higher Secondary Arts.`,
        questionCount: 25
      }
    ];
  }

  return [
    {
      id: `${prefix}_pcm`,
      code: 'Science (PCM)',
      title: `1. ${boardCode} Science (PCM) — Mathematics, Physics, Chemistry`,
      subjects: ['Mathematics', 'Physics', 'Chemistry'],
      description: `Mathematics: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Senior Secondary Science (PCM).`,
      questionCount: 30
    },
    {
      id: `${prefix}_pcb`,
      code: 'Science (PCB)',
      title: `2. ${boardCode} Science (PCB) — Biology, Physics, Chemistry`,
      subjects: ['Biology', 'Physics', 'Chemistry'],
      description: `Biology: 8 · Physics: 6 · Chemistry: 6 · Aptitude: 10. Aligned with ${boardCode} Senior Secondary Science (PCB).`,
      questionCount: 30
    },
    {
      id: `${prefix}_comm`,
      code: 'Commerce',
      title: `3. ${boardCode} Commerce — Accountancy, Business Studies, Economics`,
      subjects: ['Accountancy', 'Business Studies', 'Economics'],
      description: `Accountancy: 7 · Business Studies: 7 · Economics: 6 · Aptitude: 10. Aligned with ${boardCode} Senior Secondary Commerce.`,
      questionCount: 30
    },
    {
      id: `${prefix}_arts`,
      code: 'Arts / Humanities',
      title: `4. ${boardCode} Arts / Humanities — History, Political Science, Economics`,
      subjects: ['History', 'Political Science', 'Economics'],
      description: `History: 5 · Political Science: 5 · Economics: 5 · Aptitude: 10. Aligned with ${boardCode} Senior Secondary Humanities.`,
      questionCount: 25
    }
  ];
}

export const INTERMEDIATE_STATES_AND_BOARDS: IntermediateStateBoardConfig[] = [
  {
    id: 'andhra_pradesh',
    name: 'Andhra Pradesh',
    category: 'state',
    boardCode: 'BIEAP',
    boardFullName: 'Board of Intermediate Education, Andhra Pradesh (BIEAP)',
    class11Label: '1st Year Inter (Class 11)',
    class12Label: '2nd Year Inter (Class 12)',
    curriculumBase: 'AP Board',
    syllabusSourceNote: 'Aligned with official BIEAP Intermediate (1st & 2nd Year) syllabus groups and AP SCERT textbook structure.',
    streams: [
      {
        id: 'ap_mpc',
        code: 'MPC (BIEAP)',
        title: '1. MPC (AP Inter) — Mathematics, Physics, Chemistry',
        subjects: ['Mathematics IA', 'Mathematics IB', 'Physics', 'Chemistry'],
        description: 'Mathematics (A & B): 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official BIEAP MPC Intermediate track.',
        questionCount: 30
      },
      {
        id: 'ap_bipc',
        code: 'BiPC (BIEAP)',
        title: '2. BiPC / B.P.C. (AP Inter) — Botany, Zoology, Physics, Chemistry',
        subjects: ['Botany', 'Zoology', 'Physics', 'Chemistry'],
        description: 'Botany: 4 · Zoology: 4 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official BIEAP BiPC medical & life science group.',
        questionCount: 30
      },
      {
        id: 'ap_mec',
        code: 'MEC (BIEAP)',
        title: '3. MEC (AP Inter) — Mathematics, Economics, Commerce',
        subjects: ['Mathematics IA', 'Economics', 'Commerce & Accountancy'],
        description: 'Mathematics: 8 · Economics: 6 · Commerce & Accountancy: 6 · Dedicated Aptitude: 10. BIEAP quantitative commerce group.',
        questionCount: 30
      },
      {
        id: 'ap_cec',
        code: 'CEC (BIEAP)',
        title: '4. CEC (AP Inter) — Civics, Economics, Commerce',
        subjects: ['Civics', 'Economics', 'Commerce & Accountancy'],
        description: 'Civics: 7 · Economics: 7 · Commerce & Accountancy: 6 · Dedicated Aptitude: 10. BIEAP business & governance group.',
        questionCount: 30
      },
      {
        id: 'ap_mbipc',
        code: 'MBiPC (BIEAP)',
        title: '5. MBiPC (AP Inter) — Maths, Botany, Zoology, Physics, Chemistry',
        subjects: ['Mathematics IA', 'Botany', 'Zoology', 'Physics', 'Chemistry'],
        description: 'Mathematics: 6 · Botany & Zoology: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. AP dual STEM track.',
        questionCount: 30
      },
      {
        id: 'ap_hec',
        code: 'HEC (BIEAP)',
        title: '6. HEC (AP Inter) — History, Economics, Civics',
        subjects: ['History', 'Economics', 'Civics'],
        description: 'History: 5 · Economics: 5 · Civics: 5 · Dedicated Aptitude: 10. BIEAP Arts & Civil Services foundation group.',
        questionCount: 25
      },
      {
        id: 'ap_voc_cse',
        code: 'BIEAP Vocational CSE',
        title: '7. AP Inter Vocational / Modern IT — Mathematics, Physics, Chemistry & Computer Science',
        subjects: ['Mathematics IA', 'Physics', 'Chemistry', 'Computer Science'],
        description: 'Mathematics: 6 · Physics: 5 · Chemistry: 5 · Computer Science: 4 · Dedicated Aptitude: 10. BIEAP Technical & CS bridge track.',
        questionCount: 30
      }
    ]
  },
  {
    id: 'arunachal_pradesh',
    name: 'Arunachal Pradesh',
    category: 'state',
    boardCode: 'APBOSE / CBSE',
    boardFullName: 'Directorate of Secondary Education, Arunachal Pradesh (CBSE Pattern)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Government Senior Secondary schools in Arunachal Pradesh follow the NCERT/CBSE Class 11 & 12 curriculum framework.',
    streams: buildNorthCentralStateStreams('ar', 'Arunachal +2', 'general_ncert')
  },
  {
    id: 'assam',
    name: 'Assam',
    category: 'state',
    boardCode: 'AHSEC / ASSEB',
    boardFullName: 'Assam Higher Secondary Education Council (ASSEB Div II)',
    class11Label: 'HS 1st Year (Class 11)',
    class12Label: 'HS 2nd Year (Class 12)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with AHSEC / ASSEB Higher Secondary Science, Commerce, and Arts stream structures (NCERT-harmonized core).',
    streams: buildNorthCentralStateStreams('as', 'AHSEC', 'east_odisha_assam')
  },
  {
    id: 'bihar',
    name: 'Bihar',
    category: 'state',
    boardCode: 'BSEB',
    boardFullName: 'Bihar School Examination Board (BSEB Intermediate)',
    class11Label: 'Inter 1st Year (Class 11)',
    class12Label: 'Inter 2nd Year (Class 12)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with BSEB Intermediate Science (I.Sc.), Commerce (I.Com.), and Arts (I.A.) faculty streams (NCERT/SCERT syllabus).',
    streams: buildNorthCentralStateStreams('br', 'BSEB', 'up_bihar_hindi')
  },
  {
    id: 'chhattisgarh',
    name: 'Chhattisgarh',
    category: 'state',
    boardCode: 'CGBSE',
    boardFullName: 'Chhattisgarh Board of Secondary Education (CGBSE)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with CGBSE Higher Secondary Science, Commerce, and Humanities streams (NCERT-aligned textbooks).',
    streams: buildNorthCentralStateStreams('cg', 'CGBSE', 'up_bihar_hindi')
  },
  {
    id: 'goa',
    name: 'Goa',
    category: 'state',
    boardCode: 'GBSHSE',
    boardFullName: 'Goa Board of Secondary & Higher Secondary Education (GBSHSE)',
    class11Label: 'Std XI (HSSC)',
    class12Label: 'Std XII (HSSC)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with GBSHSE Higher Secondary School Certificate (Science, Commerce, Arts) NCERT-harmonized syllabus.',
    streams: buildNorthCentralStateStreams('ga', 'GBSHSE', 'general_ncert')
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    category: 'state',
    boardCode: 'GSEB',
    boardFullName: 'Gujarat Secondary & Higher Secondary Education Board (GSEB)',
    class11Label: 'Std 11',
    class12Label: 'Std 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Uses official GSEB Group A (PCM), Group B (PCB), Group AB (PCMB), and General Stream structures (NCERT-aligned syllabus).',
    streams: buildNorthCentralStateStreams('gj', 'GSEB', 'gujarat_group')
  },
  {
    id: 'haryana',
    name: 'Haryana',
    category: 'state',
    boardCode: 'HBSE / BSEH',
    boardFullName: 'Board of School Education Haryana (BSEH / HBSE)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Uses official BSEH Haryana Senior Secondary Medical, Non-Medical, Commerce, and Humanities streams (NCERT syllabus).',
    streams: buildNorthCentralStateStreams('hr', 'HBSE', 'punjab_haryana')
  },
  {
    id: 'himachal_pradesh',
    name: 'Himachal Pradesh',
    category: 'state',
    boardCode: 'HPBOSE',
    boardFullName: 'Himachal Pradesh Board of School Education (HPBOSE)',
    class11Label: '+1 (Class 11)',
    class12Label: '+2 (Class 12)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with HPBOSE +1/+2 Non-Medical, Medical, Commerce, and Arts stream groupings (NCERT textbooks).',
    streams: buildNorthCentralStateStreams('hp', 'HPBOSE', 'punjab_haryana')
  },
  {
    id: 'jharkhand',
    name: 'Jharkhand',
    category: 'state',
    boardCode: 'JAC',
    boardFullName: 'Jharkhand Academic Council (JAC Intermediate)',
    class11Label: 'Class 11 (Inter)',
    class12Label: 'Class 12 (Inter)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with JAC Intermediate I.Sc., I.Com., and I.A. stream combinations (NCERT-based JCERT curriculum).',
    streams: buildNorthCentralStateStreams('jh', 'JAC', 'up_bihar_hindi')
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    category: 'state',
    boardCode: 'KSEAB / DPUE',
    boardFullName: 'Karnataka School Examination & Assessment Board (PU Department)',
    class11Label: '1st PUC (Class 11)',
    class12Label: '2nd PUC (Class 12)',
    curriculumBase: 'Karnataka Board',
    syllabusSourceNote: 'Aligned with official Karnataka Pre-University (DPUE / KSEAB) combinations: PCMB, PCMC, PCME, HEBA, CEBA, SEBA, HEPS.',
    streams: [
      {
        id: 'ka_pcmb',
        code: 'PCMB (PUC)',
        title: '1. PCMB — Physics, Chemistry, Mathematics, Biology',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
        description: 'Mathematics: 6 · Biology: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. Official Karnataka PUC dual STEM combination.',
        questionCount: 30
      },
      {
        id: 'ka_pcmc',
        code: 'PCMC (PUC)',
        title: '2. PCMC — Physics, Chemistry, Mathematics, Computer Science',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
        description: 'Mathematics: 6 · Physics: 5 · Chemistry: 5 · Computer Science: 4 · Dedicated Aptitude: 10. Karnataka PUC Engineering & CS track.',
        questionCount: 30
      },
      {
        id: 'ka_pcme',
        code: 'PCME (PUC)',
        title: '3. PCME / PCM — Physics, Chemistry, Mathematics & Electronics',
        subjects: ['Physics', 'Chemistry', 'Mathematics'],
        description: 'Mathematics: 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Karnataka PUC Core Science & Electronics foundation.',
        questionCount: 30
      },
      {
        id: 'ka_heba',
        code: 'HEBA (PUC)',
        title: '4. HEBA — History, Economics, Business Studies, Accountancy',
        subjects: ['History', 'Economics', 'Business Studies', 'Accountancy'],
        description: 'Accountancy: 6 · Business Studies: 5 · Economics: 5 · History: 4 · Dedicated Aptitude: 10. Classic Karnataka Commerce group.',
        questionCount: 30
      },
      {
        id: 'ka_ceba',
        code: 'CEBA (PUC)',
        title: '5. CEBA — Computer Science, Economics, Business Studies, Accountancy',
        subjects: ['Computer Science', 'Economics', 'Business Studies', 'Accountancy'],
        description: 'Accountancy: 6 · Business Studies: 5 · Economics: 5 · Computer Science: 4 · Dedicated Aptitude: 10. Tech-enabled Commerce PUC track.',
        questionCount: 30
      },
      {
        id: 'ka_seba',
        code: 'SEBA (PUC)',
        title: '6. SEBA — Statistics, Economics, Business Studies, Accountancy',
        subjects: ['Statistics', 'Economics', 'Business Studies', 'Accountancy'],
        description: 'Statistics & Math: 6 · Accountancy: 5 · Business Studies: 5 · Economics: 4 · Dedicated Aptitude: 10. Quantitative Commerce PUC track.',
        questionCount: 30
      },
      {
        id: 'ka_heps',
        code: 'HEPS (PUC)',
        title: '7. HEPS — History, Economics, Political Science, Sociology',
        subjects: ['History', 'Economics', 'Political Science', 'Sociology'],
        description: 'History: 5 · Economics: 5 · Political Science: 5 · Sociology: 5 · Dedicated Aptitude: 10. Official Karnataka PUC Arts & Humanities.',
        questionCount: 30
      }
    ]
  },
  {
    id: 'kerala',
    name: 'Kerala',
    category: 'state',
    boardCode: 'DHSE Kerala',
    boardFullName: 'Directorate of Higher Secondary Education, Kerala (Plus One & Plus Two)',
    class11Label: 'Plus One (Class 11)',
    class12Label: 'Plus Two (Class 12)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Uses official Kerala DHSE Higher Secondary stream groupings (NCERT-aligned Science, Commerce, and Humanities curriculum).',
    streams: [
      {
        id: 'kl_bio_sci',
        code: 'Biology Science',
        title: '1. Biology Science (Plus One/Two) — Physics, Chemistry, Biology, Maths',
        subjects: ['Mathematics', 'Biology', 'Physics', 'Chemistry'],
        description: 'Mathematics: 6 · Biology: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. Kerala DHSE Biology Science combination.',
        questionCount: 30
      },
      {
        id: 'kl_cs_sci',
        code: 'Computer Science',
        title: '2. Computer Science Stream — Physics, Chemistry, Maths, CS',
        subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
        description: 'Mathematics: 6 · Physics: 5 · Chemistry: 5 · Computer Science: 4 · Dedicated Aptitude: 10. Kerala DHSE CS Science track.',
        questionCount: 30
      },
      {
        id: 'kl_comm_ca',
        code: 'Commerce (CA)',
        title: '3. Commerce (Computer Application) — Accountancy, Business Studies, Economics, CA',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'Computer Science'],
        description: 'Accountancy: 6 · Business Studies: 5 · Economics: 5 · Computer Applications: 4 · Dedicated Aptitude: 10.',
        questionCount: 30
      },
      {
        id: 'kl_comm_maths',
        code: 'Commerce (Maths)',
        title: '4. Commerce with Maths — Accountancy, Business Studies, Economics, Maths',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
        description: 'Accountancy: 6 · Business Studies: 5 · Economics: 5 · Mathematics: 4 · Dedicated Aptitude: 10.',
        questionCount: 30
      },
      {
        id: 'kl_hum',
        code: 'Humanities',
        title: '5. Humanities — History, Economics, Political Science, Sociology',
        subjects: ['History', 'Economics', 'Political Science'],
        description: 'History: 5 · Economics: 5 · Political Science: 5 · Dedicated Aptitude: 10. Kerala DHSE Humanities track.',
        questionCount: 25
      }
    ]
  },
  {
    id: 'madhya_pradesh',
    name: 'Madhya Pradesh',
    category: 'state',
    boardCode: 'MPBSE',
    boardFullName: 'Board of Secondary Education, Madhya Pradesh (MPBSE)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with MPBSE Class 11 & 12 Science (Maths/Bio), Commerce, and Arts stream groupings (NCERT textbooks).',
    streams: buildNorthCentralStateStreams('mp', 'MPBSE', 'up_bihar_hindi')
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    category: 'state',
    boardCode: 'MSBSHSE',
    boardFullName: 'Maharashtra State Board of Secondary & Higher Secondary Education (HSC)',
    class11Label: 'FYJC (Std 11)',
    class12Label: 'SYJC (Std 12)',
    curriculumBase: 'Maharashtra Board',
    syllabusSourceNote: 'Aligned with official Maharashtra State Board (MSBSHSE / Balbharati) FYJC & SYJC Science, Commerce (OCM/SP/BK), and Arts streams.',
    streams: [
      {
        id: 'mh_pcm',
        code: 'HSC Science (PCM)',
        title: '1. HSC Science (PCM) — Physics, Chemistry, Mathematics & Statistics',
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        description: 'Mathematics: 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official Maharashtra HSC Engineering & Science track.',
        questionCount: 30
      },
      {
        id: 'mh_pcb',
        code: 'HSC Science (PCB)',
        title: '2. HSC Science (PCB) — Physics, Chemistry, Biology',
        subjects: ['Biology', 'Physics', 'Chemistry'],
        description: 'Biology: 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official Maharashtra HSC Medical & Life Sciences track.',
        questionCount: 30
      },
      {
        id: 'mh_pcmb',
        code: 'HSC Science (PCMB)',
        title: '3. HSC Science (PCMB) — Physics, Chemistry, Mathematics, Biology',
        subjects: ['Mathematics', 'Biology', 'Physics', 'Chemistry'],
        description: 'Mathematics: 6 · Biology: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. General Science dual eligibility in FYJC/SYJC.',
        questionCount: 30
      },
      {
        id: 'mh_comm_sp',
        code: 'HSC Commerce (SP)',
        title: '4. HSC Commerce (SP Track) — Book-Keeping & Accountancy, OCM, Economics, SP',
        subjects: ['Book-Keeping and Accountancy', 'Organisation of Commerce and Management', 'Economics', 'Secretarial Practice'],
        description: 'Book-Keeping: 6 · OCM: 5 · Economics: 5 · Secretarial Practice: 4 · Dedicated Aptitude: 10. Official Maharashtra Commerce group.',
        questionCount: 30
      },
      {
        id: 'mh_comm_math',
        code: 'HSC Commerce (Maths)',
        title: '5. HSC Commerce (Maths Track) — BK & Accountancy, OCM, Economics, Maths & Stats',
        subjects: ['Book-Keeping and Accountancy', 'Organisation of Commerce and Management', 'Economics', 'Mathematics and Statistics (Commerce)'],
        description: 'Book-Keeping: 6 · OCM: 5 · Economics: 5 · Commerce Maths & Stats: 4 · Dedicated Aptitude: 10.',
        questionCount: 30
      },
      {
        id: 'mh_arts',
        code: 'HSC Arts',
        title: '6. HSC Arts / Humanities — History, Political Science, Sociology, Economics',
        subjects: ['History', 'Political Science', 'Sociology', 'Economics'],
        description: 'History: 5 · Political Science: 5 · Sociology: 5 · Economics: 5 · Dedicated Aptitude: 10. Official Balbharati Arts subjects.',
        questionCount: 30
      }
    ]
  },
  {
    id: 'manipur',
    name: 'Manipur',
    category: 'state',
    boardCode: 'COHSEM',
    boardFullName: 'Council of Higher Secondary Education, Manipur (COHSEM)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with COHSEM Manipur Higher Secondary Science, Commerce, and Arts stream combinations (NCERT-based syllabus).',
    streams: buildNorthCentralStateStreams('mn', 'COHSEM', 'general_ncert')
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    category: 'state',
    boardCode: 'MBOSE',
    boardFullName: 'Meghalaya Board of School Education (MBOSE HSSLC)',
    class11Label: 'Class 11 (HSSLC)',
    class12Label: 'Class 12 (HSSLC)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with MBOSE HSSLC Science, Commerce, and Arts streams (NCERT-harmonized syllabus framework).',
    streams: buildNorthCentralStateStreams('ml', 'MBOSE', 'general_ncert')
  },
  {
    id: 'mizoram',
    name: 'Mizoram',
    category: 'state',
    boardCode: 'MBSE',
    boardFullName: 'Mizoram Board of School Education (MBSE HSSLC)',
    class11Label: 'Class 11 (HSSLC)',
    class12Label: 'Class 12 (HSSLC)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with MBSE HSSLC Science, Commerce, and Arts streams (NCERT-based textbook alignment).',
    streams: buildNorthCentralStateStreams('mz', 'MBSE', 'general_ncert')
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    category: 'state',
    boardCode: 'NBSE',
    boardFullName: 'Nagaland Board of School Education (NBSE HSSLC)',
    class11Label: 'Class 11 (HSSLC)',
    class12Label: 'Class 12 (HSSLC)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with NBSE HSSLC Science, Commerce, and Arts streams (NCERT-harmonized curriculum).',
    streams: buildNorthCentralStateStreams('nl', 'NBSE', 'general_ncert')
  },
  {
    id: 'odisha',
    name: 'Odisha',
    category: 'state',
    boardCode: 'CHSE Odisha',
    boardFullName: 'Council of Higher Secondary Education, Odisha (CHSE +2)',
    class11Label: '+2 First Year',
    class12Label: '+2 Second Year',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with official CHSE Odisha +2 Science (PCM/PCB/IT), +2 Commerce, and +2 Arts stream structures (NCERT-harmonized syllabus).',
    streams: buildNorthCentralStateStreams('od', 'CHSE', 'east_odisha_assam')
  },
  {
    id: 'punjab',
    name: 'Punjab',
    category: 'state',
    boardCode: 'PSEB',
    boardFullName: 'Punjab School Education Board (PSEB 10+2)',
    class11Label: '10+1 (Class 11)',
    class12Label: '10+2 (Class 12)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Uses official PSEB Senior Secondary Non-Medical, Medical, Commerce, and Humanities streams (NCERT curriculum).',
    streams: buildNorthCentralStateStreams('pb', 'PSEB', 'punjab_haryana')
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    category: 'state',
    boardCode: 'RBSE',
    boardFullName: 'Board of Secondary Education, Rajasthan (RBSE / BSER)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with RBSE Senior Secondary Science (Maths/Bio), Commerce, and Arts streams following NCERT textbook framework.',
    streams: buildNorthCentralStateStreams('rj', 'RBSE', 'up_bihar_hindi')
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    category: 'state',
    boardCode: 'SBSE / CBSE',
    boardFullName: 'Education Department, Government of Sikkim (CBSE Pattern)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Sikkim Senior Secondary schools follow the NCERT / CBSE Class 11 & 12 stream curriculum.',
    streams: buildNorthCentralStateStreams('sk', 'Sikkim +2', 'general_ncert')
  },
  {
    id: 'tamil_nadu',
    name: 'Tamil Nadu',
    category: 'state',
    boardCode: 'TNDGE / TNSCERT',
    boardFullName: 'Directorate of Government Examinations, Tamil Nadu (HSC +1 / +2)',
    class11Label: 'HSC +1 (Class 11)',
    class12Label: 'HSC +2 (Class 12)',
    curriculumBase: 'Tamil Nadu Board',
    syllabusSourceNote: 'Aligned with official Tamil Nadu SCERT / TNDGE HSC subject groups (Groups 2501, 2502, 2705, 2708, and Humanities).',
    streams: [
      {
        id: 'tn_2501',
        code: 'Group 2501 / 2503',
        title: '1. Group 2501 / 2503 — Bio-Maths & PCM Science (Physics, Chemistry, Maths, Biology/CS)',
        subjects: ['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology'],
        description: 'Mathematics: 6 · Physics: 5 · Chemistry: 5 · Biology: 4 · Dedicated Aptitude: 10. Official TN HSC Bio-Maths / CS Science group.',
        questionCount: 30
      },
      {
        id: 'tn_2502',
        code: 'Group 2502',
        title: '2. Group 2502 — Pure Science (Physics, Chemistry, Botany, Zoology)',
        subjects: ['Physics', 'Chemistry', 'Botany', 'Zoology'],
        description: 'Botany: 5 · Zoology: 5 · Physics: 5 · Chemistry: 5 · Dedicated Aptitude: 10. Official TN HSC Pure Biology group.',
        questionCount: 30
      },
      {
        id: 'tn_2705',
        code: 'Group 2705',
        title: '3. Group 2705 — Commerce with Computer App. (Accountancy, Commerce, Economics, CA)',
        subjects: ['Accountancy', 'Commerce', 'Economics', 'Computer Science'],
        description: 'Accountancy: 6 · Commerce: 5 · Economics: 5 · Computer Applications: 4 · Dedicated Aptitude: 10. Popular TN HSC Commerce group.',
        questionCount: 30
      },
      {
        id: 'tn_2708',
        code: 'Group 2708',
        title: '4. Group 2708 — Commerce with Business Mathematics & Statistics',
        subjects: ['Accountancy', 'Commerce', 'Economics', 'Business Mathematics'],
        description: 'Accountancy: 6 · Commerce: 5 · Economics: 5 · Business Mathematics: 4 · Dedicated Aptitude: 10. TN HSC Quantitative Commerce track.',
        questionCount: 30
      },
      {
        id: 'tn_arts',
        code: 'Arts / Humanities',
        title: '5. TN HSC Humanities — History, Economics, Political Science',
        subjects: ['History', 'Economics', 'Political Science'],
        description: 'History: 5 · Economics: 5 · Political Science: 5 · Dedicated Aptitude: 10. TN SCERT Arts & Governance foundation.',
        questionCount: 25
      }
    ]
  },
  {
    id: 'telangana',
    name: 'Telangana',
    category: 'state',
    boardCode: 'TSBIE / TGBIE',
    boardFullName: 'Telangana Board of Intermediate Education (TSBIE / TGBIE)',
    class11Label: '1st Year Inter (Class 11)',
    class12Label: '2nd Year Inter (Class 12)',
    curriculumBase: 'Telangana Board',
    syllabusSourceNote: 'Aligned with official Telangana Intermediate (TGBIE / TSBIE) groups: MPC, BiPC, MEC, CEC, HEC, and MBiPC.',
    streams: [
      {
        id: 'mpc',
        code: 'MPC (TGBIE)',
        title: '1. MPC — Mathematics, Physics, Chemistry',
        subjects: ['Mathematics IA', 'Mathematics IB', 'Physics', 'Chemistry'],
        description: 'Mathematics (IA & IB / IIA & IIB): 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official Telangana Intermediate MPC stream.',
        questionCount: 30
      },
      {
        id: 'bipc',
        code: 'BiPC (TGBIE)',
        title: '2. BiPC — Botany, Zoology, Physics, Chemistry',
        subjects: ['Botany', 'Zoology', 'Physics', 'Chemistry'],
        description: 'Botany: 4 · Zoology: 4 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official Telangana Intermediate BiPC stream.',
        questionCount: 30
      },
      {
        id: 'mec',
        code: 'MEC (TGBIE)',
        title: '3. MEC — Mathematics, Economics, Commerce',
        subjects: ['Mathematics IA', 'Economics', 'Commerce & Accountancy'],
        description: 'Mathematics: 8 · Economics: 6 · Commerce & Accountancy: 6 · Dedicated Aptitude: 10. Official Telangana MEC quantitative commerce group.',
        questionCount: 30
      },
      {
        id: 'cec',
        code: 'CEC (TGBIE)',
        title: '4. CEC — Civics, Economics, Commerce',
        subjects: ['Civics', 'Economics', 'Commerce & Accountancy'],
        description: 'Civics: 7 · Economics: 7 · Commerce & Accountancy: 6 · Dedicated Aptitude: 10. Official Telangana CEC commerce & governance group.',
        questionCount: 30
      },
      {
        id: 'hec',
        code: 'HEC (TGBIE)',
        title: '5. HEC — History, Economics, Civics',
        subjects: ['History', 'Economics', 'Civics'],
        description: 'History: 5 · Economics: 5 · Civics: 5 · Dedicated Aptitude: 10. Official Telangana HEC humanities & public service group.',
        questionCount: 25
      },
      {
        id: 'mbipc',
        code: 'MBiPC (TGBIE)',
        title: '6. MBiPC — Maths, Biology, Physics, Chemistry',
        subjects: ['Mathematics IA', 'Botany', 'Zoology', 'Physics', 'Chemistry'],
        description: 'Mathematics: 6 · Biology (Botany & Zoology): 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. Telangana dual STEM eligibility.',
        questionCount: 30
      }
    ]
  },
  {
    id: 'tripura',
    name: 'Tripura',
    category: 'state',
    boardCode: 'TBSE',
    boardFullName: 'Tripura Board of Secondary Education (TBSE +2)',
    class11Label: 'Class 11 (+2 Stage)',
    class12Label: 'Class 12 (+2 Stage)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with TBSE Higher Secondary (+2 Stage) Science, Commerce, and Arts streams (NCERT textbooks).',
    streams: buildNorthCentralStateStreams('tr', 'TBSE', 'east_odisha_assam')
  },
  {
    id: 'uttar_pradesh',
    name: 'Uttar Pradesh',
    category: 'state',
    boardCode: 'UPMSP',
    boardFullName: 'Madhyamik Shiksha Parishad, Uttar Pradesh (UPMSP Intermediate)',
    class11Label: 'Class 11 (Inter)',
    class12Label: 'Class 12 (Inter)',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with UP Board (UPMSP) Intermediate Science (Maths/Biology), Commerce, and Humanities groups (NCERT-aligned curriculum).',
    streams: buildNorthCentralStateStreams('up', 'UPMSP', 'up_bihar_hindi')
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    category: 'state',
    boardCode: 'UBSE',
    boardFullName: 'Uttarakhand Board of School Education (UBSE Intermediate)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with UBSE Intermediate Science, Commerce, and Humanities streams (NCERT curriculum).',
    streams: buildNorthCentralStateStreams('uk', 'UBSE', 'punjab_haryana')
  },
  {
    id: 'west_bengal',
    name: 'West Bengal',
    category: 'state',
    boardCode: 'WBCHSE',
    boardFullName: 'West Bengal Council of Higher Secondary Education (WBCHSE)',
    class11Label: 'HS Class 11',
    class12Label: 'HS Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Aligned with official WBCHSE Higher Secondary Science, Commerce, and Humanities subject sets.',
    streams: [
      {
        id: 'wb_sci_bio',
        code: 'HS Science (PCMB)',
        title: '1. WBCHSE Science (Bio-Science + Maths) — Physics, Chemistry, Maths, Biology',
        subjects: ['Mathematics', 'Biology', 'Physics', 'Chemistry'],
        description: 'Mathematics: 6 · Biological Sciences: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. WBCHSE Higher Secondary Science.',
        questionCount: 30
      },
      {
        id: 'wb_sci_cs',
        code: 'HS Science (PCM + CS)',
        title: '2. WBCHSE Science (Computer Science) — Physics, Chemistry, Maths, CS',
        subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
        description: 'Mathematics: 6 · Physics: 5 · Chemistry: 5 · Computer Science: 4 · Dedicated Aptitude: 10. WBCHSE Computing & Engineering Science.',
        questionCount: 30
      },
      {
        id: 'wb_comm',
        code: 'HS Commerce',
        title: '3. WBCHSE Commerce — Accountancy, Business Studies, Costing & Economics',
        subjects: ['Accountancy', 'Business Studies', 'Economics'],
        description: 'Accountancy: 7 · Business Studies & Management: 7 · Economics: 6 · Dedicated Aptitude: 10. WBCHSE Higher Secondary Commerce.',
        questionCount: 30
      },
      {
        id: 'wb_arts',
        code: 'HS Humanities',
        title: '4. WBCHSE Humanities / Arts — History, Political Science, Economics',
        subjects: ['History', 'Political Science', 'Economics'],
        description: 'History: 5 · Political Science: 5 · Economics: 5 · Dedicated Aptitude: 10. WBCHSE Higher Secondary Arts & Humanities.',
        questionCount: 25
      }
    ]
  },
  {
    id: 'cbse',
    name: 'CBSE (Central Board of Secondary Education)',
    category: 'national_board',
    boardCode: 'CBSE',
    boardFullName: 'Central Board of Secondary Education (CBSE Senior Secondary)',
    class11Label: 'Class 11',
    class12Label: 'Class 12',
    curriculumBase: 'CBSE',
    syllabusSourceNote: 'Directly aligned with official CBSE / NCERT Senior Secondary (Class 11 & 12) chapters across Science, Commerce, and Humanities.',
    streams: [
      {
        id: 'cbse_pcm',
        code: 'Science (PCM)',
        title: '1. CBSE Science (PCM) — Mathematics, Physics, Chemistry',
        subjects: ['Mathematics', 'Physics', 'Chemistry'],
        description: 'Mathematics: 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official CBSE NCERT Science (PCM) stream.',
        questionCount: 30
      },
      {
        id: 'cbse_pcb',
        code: 'Science (PCB)',
        title: '2. CBSE Science (PCB) — Biology, Physics, Chemistry',
        subjects: ['Biology', 'Physics', 'Chemistry'],
        description: 'Biology: 8 · Physics: 6 · Chemistry: 6 · Dedicated Aptitude: 10. Official CBSE NCERT Science (PCB) medical track.',
        questionCount: 30
      },
      {
        id: 'cbse_pcmb',
        code: 'Science (PCMB)',
        title: '3. CBSE Science (PCMB) — Mathematics, Biology, Physics, Chemistry',
        subjects: ['Mathematics', 'Biology', 'Physics', 'Chemistry'],
        description: 'Mathematics: 6 · Biology: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. Dual STEM NCERT electives.',
        questionCount: 30
      },
      {
        id: 'cbse_comm',
        code: 'Commerce',
        title: '4. CBSE Commerce — Accountancy, Business Studies, Economics',
        subjects: ['Accountancy', 'Business Studies', 'Economics'],
        description: 'Accountancy: 7 · Business Studies: 7 · Economics: 6 · Dedicated Aptitude: 10. Official CBSE NCERT Commerce electives.',
        questionCount: 30
      },
      {
        id: 'cbse_comm_math',
        code: 'Commerce + Maths',
        title: '5. CBSE Commerce with Mathematics / Applied Maths',
        subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
        description: 'Accountancy: 6 · Business Studies: 5 · Economics: 5 · Mathematics: 4 · Dedicated Aptitude: 10.',
        questionCount: 30
      },
      {
        id: 'cbse_hum',
        code: 'Humanities',
        title: '6. CBSE Humanities — History, Political Science, Economics',
        subjects: ['History', 'Political Science', 'Economics'],
        description: 'History: 5 · Political Science: 5 · Economics: 5 · Dedicated Aptitude: 10. Official CBSE NCERT Humanities electives.',
        questionCount: 25
      }
    ]
  },
  {
    id: 'cisce',
    name: 'CISCE (ISC — Indian School Certificate)',
    category: 'national_board',
    boardCode: 'CISCE / ISC',
    boardFullName: 'Council for the Indian School Certificate Examinations (ISC Class 11 & 12)',
    class11Label: 'ISC Class 11',
    class12Label: 'ISC Class 12',
    curriculumBase: 'CISCE',
    syllabusSourceNote: 'Directly aligned with official CISCE (ISC) Class 11 & 12 syllabus codes (851–863) across Science, Commerce, and Humanities.',
    streams: [
      {
        id: 'isc_pcm',
        code: 'ISC Science (PCM)',
        title: '1. ISC Science (PCM) — Mathematics (860), Physics (861), Chemistry (862)',
        subjects: ['Mathematics (ISC 860)', 'Physics (ISC 861)', 'Chemistry (ISC 862)'],
        description: 'Mathematics (860): 8 · Physics (861): 6 · Chemistry (862): 6 · Dedicated Aptitude: 10. Official ISC Science PCM stream.',
        questionCount: 30
      },
      {
        id: 'isc_pcb',
        code: 'ISC Science (PCB)',
        title: '2. ISC Science (PCB) — Biology (863), Physics (861), Chemistry (862)',
        subjects: ['Biology (ISC 863)', 'Physics (ISC 861)', 'Chemistry (ISC 862)'],
        description: 'Biology (863): 8 · Physics (861): 6 · Chemistry (862): 6 · Dedicated Aptitude: 10. Official ISC Science PCB medical track.',
        questionCount: 30
      },
      {
        id: 'isc_pcmb',
        code: 'ISC Science (PCMB)',
        title: '3. ISC Science (PCMB) — Maths, Biology, Physics, Chemistry',
        subjects: ['Mathematics (ISC 860)', 'Biology (ISC 863)', 'Physics (ISC 861)', 'Chemistry (ISC 862)'],
        description: 'Mathematics: 6 · Biology: 5 · Physics: 5 · Chemistry: 4 · Dedicated Aptitude: 10. ISC Dual STEM combination.',
        questionCount: 30
      },
      {
        id: 'isc_comm',
        code: 'ISC Commerce',
        title: '4. ISC Commerce — Accounts (858), Commerce (857), Economics (856)',
        subjects: ['Accountancy (ISC 858)', 'Commerce (ISC 857)', 'Economics (ISC 856)'],
        description: 'Accountancy (858): 7 · Commerce (857): 7 · Economics (856): 6 · Dedicated Aptitude: 10. Official ISC Commerce stream.',
        questionCount: 30
      },
      {
        id: 'isc_comm_math',
        code: 'ISC Commerce + Maths',
        title: '5. ISC Commerce with Mathematics — Accounts, Commerce, Economics, Maths',
        subjects: ['Accountancy (ISC 858)', 'Commerce (ISC 857)', 'Economics (ISC 856)', 'Mathematics (ISC 860)'],
        description: 'Accountancy: 6 · Commerce: 5 · Economics: 5 · Mathematics: 4 · Dedicated Aptitude: 10.',
        questionCount: 30
      },
      {
        id: 'isc_hum',
        code: 'ISC Humanities',
        title: '6. ISC Humanities — History (851), Political Science (852), Economics (856)',
        subjects: ['History (ISC 851)', 'Political Science (ISC 852)', 'Economics (ISC 856)'],
        description: 'History (851): 5 · Political Science (852): 5 · Economics (856): 5 · Dedicated Aptitude: 10. Official ISC Humanities stream.',
        questionCount: 25
      }
    ]
  }
];

export function getIntermediateStateBoardConfig(id?: string | null): IntermediateStateBoardConfig {
  if (!id) return INTERMEDIATE_STATES_AND_BOARDS.find((s) => s.id === 'telangana') || INTERMEDIATE_STATES_AND_BOARDS[0];
  return (
    INTERMEDIATE_STATES_AND_BOARDS.find((s) => s.id === id) ||
    INTERMEDIATE_STATES_AND_BOARDS.find((s) => s.id === 'telangana') ||
    INTERMEDIATE_STATES_AND_BOARDS[0]
  );
}

export function inferIntermediateStateBoardId(profile?: StudentProfile | null): string {
  const combined = `${profile?.state || ''} ${profile?.boardOrUniversity || ''}`.toLowerCase();
  if (!combined.trim()) return 'telangana';

  if (combined.includes('cbse')) return 'cbse';
  if (combined.includes('cisce') || combined.includes('isc') || combined.includes('icse')) return 'cisce';

  for (const st of INTERMEDIATE_STATES_AND_BOARDS) {
    if (st.category === 'state') {
      if (
        combined.includes(st.name.toLowerCase()) ||
        combined.includes(st.boardCode.toLowerCase().split('/')[0].trim())
      ) {
        return st.id;
      }
    }
  }
  if (combined.includes('tsbie') || combined.includes('tgbie')) return 'telangana';
  if (combined.includes('bieap')) return 'andhra_pradesh';
  if (combined.includes('msbshse')) return 'maharashtra';
  if (combined.includes('tnscert') || combined.includes('tndge')) return 'tamil_nadu';
  if (combined.includes('kseab') || combined.includes('dpue') || combined.includes('puc')) return 'karnataka';
  if (combined.includes('wbchse')) return 'west_bengal';
  if (combined.includes('dhse')) return 'kerala';
  if (combined.includes('upmsp')) return 'uttar_pradesh';

  return 'telangana';
}

function matchSubjectInBoard(
  boardSubjects: SubjectCurriculumData[],
  requestedSubject: string
): SubjectCurriculumData | null {
  const req = requestedSubject.toLowerCase().trim();
  const exact = boardSubjects.find((s) => s.subjectTitle.toLowerCase() === req);
  if (exact) return exact;

  if (req.includes('ia') || req.includes('1a')) {
    const found = boardSubjects.find((s) => s.subjectId.includes('1a') || s.subjectTitle.toLowerCase().includes('ia') || s.subjectTitle.toLowerCase().includes('iia'));
    if (found) return found;
  }
  if (req.includes('ib') || req.includes('1b')) {
    const found = boardSubjects.find((s) => s.subjectId.includes('1b') || s.subjectTitle.toLowerCase().includes('ib') || s.subjectTitle.toLowerCase().includes('iib'));
    if (found) return found;
  }
  if (req.includes('business math') || req.includes('bus math')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('business math'));
    if (found) return found;
  }
  if (req.includes('mathematics and stat')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('mathematics and stat'));
    if (found) return found;
  }
  if (req.includes('stat')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('stat'));
    if (found) return found;
  }
  if (req.includes('computer')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('computer'));
    if (found) return found;
  }
  if (req.includes('math')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('math'));
    if (found) return found;
  }
  if (req.includes('phys')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('phys'));
    if (found) return found;
  }
  if (req.includes('chem')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('chem'));
    if (found) return found;
  }
  if (req.includes('botany')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('botany') || s.subjectTitle.toLowerCase().includes('bio'));
    if (found) return found;
  }
  if (req.includes('zoology')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('zoology') || s.subjectTitle.toLowerCase().includes('bio'));
    if (found) return found;
  }
  if (req.includes('bio')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('bio') || s.subjectTitle.toLowerCase().includes('botany'));
    if (found) return found;
  }
  if (req.includes('secretarial') || req === 'sp') {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('secretarial'));
    if (found) return found;
  }
  if (req.includes('ocm') || req.includes('organisation of commerce')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('organisation') || s.subjectTitle.toLowerCase().includes('business stud'));
    if (found) return found;
  }
  if (req.includes('business stud')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('business stud') || s.subjectTitle.toLowerCase().includes('organisation') || s.subjectTitle.toLowerCase().includes('commerce'));
    if (found) return found;
  }
  if (req.includes('book-keeping') || req.includes('account')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('account') || s.subjectTitle.toLowerCase().includes('commerce'));
    if (found) return found;
  }
  if (req.includes('commerce')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('commerce') || s.subjectTitle.toLowerCase().includes('account') || s.subjectTitle.toLowerCase().includes('business stud'));
    if (found) return found;
  }
  if (req.includes('econ')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('econ'));
    if (found) return found;
  }
  if (req.includes('civic') || req.includes('political')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('civic') || s.subjectTitle.toLowerCase().includes('political'));
    if (found) return found;
  }
  if (req.includes('hist')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('hist'));
    if (found) return found;
  }
  if (req.includes('sociol')) {
    const found = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('sociol'));
    if (found) return found;
  }
  return null;
}

function getFallbackQuestionPoolForSubject(requestedSubject: string): AssessmentQuestion[] {
  const req = requestedSubject.toLowerCase();
  if (req.includes('computer') || req === 'cs' || req.includes('informatics')) return COMPUTER_SCIENCE_QUESTIONS;
  if (req.includes('math') || req.includes('stat')) return MATH_QUESTIONS;
  if (req.includes('phys') || req.includes('electron')) return PHYSICS_QUESTIONS;
  if (req.includes('chem')) return CHEMISTRY_QUESTIONS;
  if (req.includes('bio') || req.includes('botany') || req.includes('zoology')) return BIOLOGY_QUESTIONS;
  if (req.includes('econ')) return ECONOMICS_QUESTIONS;
  if (req.includes('commerce') || req.includes('account') || req.includes('business') || req.includes('ocm') || req.includes('secretarial')) return COMMERCE_QUESTIONS;
  if (req.includes('civic') || req.includes('political')) return CIVICS_QUESTIONS;
  if (req.includes('hist') || req.includes('sociol') || req.includes('geog')) return HISTORY_QUESTIONS;
  return MATH_QUESTIONS;
}

function collectCurriculumQuestionsForSubject(
  stateConfig: IntermediateStateBoardConfig,
  classLevel: BoardClassLevel,
  streamCode: string,
  subjectData: SubjectCurriculumData,
  targetCount: number
): AssessmentQuestion[] {
  const optionIds: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  const collected: AssessmentQuestion[] = [];
  const seenPromptKeys = new Set<string>();

  const chapters = subjectData.chapters || [];
  if (chapters.length === 0) return collected;

  // Spread selections across chapters rather than clustering in chapter 1
  const step = Math.max(1, Math.floor(chapters.length / Math.max(1, targetCount)));
  const orderedIndices: number[] = [];
  for (let offset = 0; offset < step; offset++) {
    for (let i = offset; i < chapters.length; i += step) {
      orderedIndices.push(i);
    }
  }

  // Pass 1: Use authentic curated chapter quizQuestions first
  for (const chIdx of orderedIndices) {
    if (collected.length >= targetCount) break;
    const ch = chapters[chIdx];
    const qList = ch.quizQuestions || [];
    for (let qIdx = 0; qIdx < qList.length && collected.length < targetCount; qIdx++) {
      const q = qList[qIdx];
      if (!q.options || q.options.length !== 4 || new Set(q.options).size !== 4) continue;
      const promptKey = q.question.toLowerCase().slice(0, 75);
      if (seenPromptKeys.has(promptKey)) continue;
      seenPromptKeys.add(promptKey);

      const options: MCQOption[] = q.options.slice(0, 4).map((text, idx) => ({
        id: optionIds[idx] || 'A',
        text
      }));
      collected.push({
        id: `${stateConfig.id.toUpperCase()}-${classLevel.replace(/\s+/g, '')}-${subjectData.subjectId.toUpperCase()}-C${ch.chapterNumber}-Q${qIdx + 1}`,
        question: q.question,
        options,
        correctAnswer: optionIds[q.correctAnswerIndex] || 'A',
        explanation: q.explanation,
        difficulty: q.difficulty === 'Challenging' ? 'Hard' : q.difficulty,
        topic: `${subjectData.subjectTitle} · ${ch.chapterName}`,
        subtopic: `${stateConfig.boardCode} ${classLevel}`
      });
    }
  }

  // Pass 2: Supplement from topic-level curriculum enhancer if more chapter MCQs are needed
  for (const chIdx of orderedIndices) {
    if (collected.length >= targetCount) break;
    const ch = chapters[chIdx];
    const topics = extractChapterTopics(ch, subjectData.subjectTitle, stateConfig.boardCode, classLevel);
    const topicQuiz = generateTopicQuiz10MCQs(
      stateConfig.curriculumBase,
      `${stateConfig.name} (${stateConfig.boardCode})`,
      classLevel,
      streamCode,
      subjectData,
      ch,
      topics[0] || null,
      topics
    );
    for (let qIdx = 0; qIdx < topicQuiz.length && collected.length < targetCount; qIdx++) {
      const q = topicQuiz[qIdx];
      if (!q.options || q.options.length !== 4 || new Set(q.options).size !== 4) continue;
      const promptKey = q.question.toLowerCase().slice(0, 75);
      if (seenPromptKeys.has(promptKey)) continue;
      seenPromptKeys.add(promptKey);

      const options: MCQOption[] = q.options.slice(0, 4).map((text, idx) => ({
        id: optionIds[idx] || 'A',
        text
      }));
      collected.push({
        id: `${stateConfig.id.toUpperCase()}-${classLevel.replace(/\s+/g, '')}-${subjectData.subjectId.toUpperCase()}-C${ch.chapterNumber}-T${qIdx + 1}`,
        question: q.question,
        options,
        correctAnswer: optionIds[q.correctAnswerIndex] || 'A',
        explanation: q.explanation,
        difficulty: q.difficulty === 'Challenging' ? 'Hard' : q.difficulty,
        topic: `${subjectData.subjectTitle} · ${ch.chapterName}`,
        subtopic: `${stateConfig.boardCode} ${classLevel}`
      });
    }
  }

  return collected;
}

export function buildStateBoardIntermediateAssessment(params: {
  stateBoardId: string;
  classLevel: BoardClassLevel;
  streamOption: IntermediateStateStreamOption;
  customSubjects?: string[];
}): Assessment {
  const { stateBoardId, classLevel, streamOption, customSubjects } = params;
  const stateConfig = getIntermediateStateBoardConfig(stateBoardId);
  const boardConfig = getBoardConfig(stateConfig.curriculumBase, classLevel);

  const requestedSubjects =
    customSubjects && customSubjects.length > 0 ? customSubjects : streamOption.subjects;
  const activeSubjects = requestedSubjects.length > 0 ? requestedSubjects : ['Mathematics', 'Physics', 'Chemistry'];

  // Reserve 10 dedicated Aptitude MCQs just like existing Intermediate stream assessments
  const domainTargetTotal = streamOption.questionCount === 25 ? 15 : 20;
  const perSubjectQuota = Math.max(3, Math.ceil(domainTargetTotal / activeSubjects.length));

  const domainQuestions: AssessmentQuestion[] = [];
  const seenQuestionPrompts = new Set<string>();

  for (const subjName of activeSubjects) {
    if (domainQuestions.length >= domainTargetTotal) break;
    const matchedBoardSubj = matchSubjectInBoard(boardConfig.subjects, subjName);
    const needed = Math.min(perSubjectQuota, domainTargetTotal - domainQuestions.length);

    let pulled: AssessmentQuestion[] = [];
    if (matchedBoardSubj) {
      pulled = collectCurriculumQuestionsForSubject(
        stateConfig,
        classLevel,
        streamOption.code,
        matchedBoardSubj,
        needed + 2
      );
    }

    // Fallback to foundational subject pool if the board doesn't list an elective (e.g. Electronics / Geography)
    if (pulled.length < needed) {
      const fallbackPool = getFallbackQuestionPoolForSubject(subjName);
      for (const fq of fallbackPool) {
        if (pulled.length >= needed) break;
        pulled.push({
          ...fq,
          id: `${stateConfig.id.toUpperCase()}-${classLevel.replace(/\s+/g, '')}-${fq.id}`,
          topic: `${subjName} (${fq.topic})`,
          subtopic: `${stateConfig.boardCode} ${classLevel}`
        });
      }
    }

    let addedForSubject = 0;
    for (const q of pulled) {
      if (addedForSubject >= needed || domainQuestions.length >= domainTargetTotal) break;
      const key = q.question.toLowerCase().slice(0, 75);
      if (seenQuestionPrompts.has(key)) continue;
      seenQuestionPrompts.add(key);
      domainQuestions.push(q);
      addedForSubject++;
    }
  }

  // Guarantee exact domainTargetTotal if a custom input had duplicate subjects
  if (domainQuestions.length < domainTargetTotal) {
    const extraPools = [...MATH_QUESTIONS, ...PHYSICS_QUESTIONS, ...ECONOMICS_QUESTIONS, ...COMMERCE_QUESTIONS];
    for (const fq of extraPools) {
      if (domainQuestions.length >= domainTargetTotal) break;
      const key = fq.question.toLowerCase().slice(0, 75);
      if (seenQuestionPrompts.has(key)) continue;
      seenQuestionPrompts.add(key);
      domainQuestions.push({
        ...fq,
        id: `${stateConfig.id.toUpperCase()}-SUP-${fq.id}`,
        subtopic: `${stateConfig.boardCode} ${classLevel}`
      });
    }
  }

  const aptitudeQuestions: AssessmentQuestion[] = APTITUDE_POOL.slice(0, 10).map((aq) => ({
    ...aq,
    id: `${stateConfig.id.toUpperCase()}-${classLevel.replace(/\s+/g, '')}-${aq.id}`,
    subtopic: `${stateConfig.boardCode} Quantitative & Logical Aptitude`
  }));

  const finalQuestions = [...domainQuestions.slice(0, domainTargetTotal), ...aptitudeQuestions];
  const topicsCovered = Array.from(new Set(finalQuestions.map((q) => q.topic)));
  const classDisplay = classLevel === 'Class 12' ? stateConfig.class12Label : stateConfig.class11Label;

  return {
    id: `inter_${stateConfig.id}_${classLevel.toLowerCase().replace(/\s+/g, '_')}_${streamOption.id}_${Date.now()}`,
    title: `${stateConfig.name} (${stateConfig.boardCode}) · ${classDisplay} — ${streamOption.code} Assessment`,
    educationLevel: `Intermediate (${classDisplay})`,
    courseOrGroup: `${stateConfig.name} • ${stateConfig.boardCode} (${streamOption.code})`,
    specialization: `${streamOption.code} (${activeSubjects.join(', ')})`,
    totalQuestions: finalQuestions.length,
    timeLimitMinutes: finalQuestions.length >= 30 ? 35 : 30,
    description: `${stateConfig.syllabusSourceNote} Covers ${classDisplay} syllabus across ${activeSubjects.join(', ')} plus 10 dedicated Aptitude questions.`,
    topicsCovered,
    questions: finalQuestions,
    isCurated: true
  };
}
