import {
  SkillGapItem,
  WeeklyPlan,
  AssessmentResult,
  StudentProfile,
  TopicScore
} from '../types';
import {
  BoardClassLevel,
  getBoardConfig,
  resolveBoardIdFromString
} from '../data/boardCurriculumData';

export interface SubjectSpec {
  id: string;
  name: string;
  category: string;
  assessmentKey: string;
  matchKeywords: string[];
}

export interface WeakTopicEntry {
  topic: string;
  correct: number;
  total: number;
  percentage: number;
  assessmentTitle: string;
  completedAt: string;
}

export interface SubjectAttemptEntry {
  resultId: string;
  assessmentTitle: string;
  completedAt: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface SubjectWeaknessItem {
  id: string;
  subjectName: string;
  category: string;
  assessmentKey: string;
  isAssessed: boolean;
  status: 'Mastered' | 'Developing' | 'Needs Improvement' | 'Not Assessed';
  currentProficiency: number;
  targetProficiency: number;
  correctAnswers: number;
  incorrectAnswers: number;
  totalQuestions: number;
  attemptCount: number;
  previousProficiency: number | null;
  progressDelta: number | null;
  lastAssessedAt: string | null;
  lastAssessmentTitle: string | null;
  topicBreakdown: WeakTopicEntry[];
  weakAreas: string[];
  strongAreas: string[];
  attempts: SubjectAttemptEntry[];
}

export interface AcademicWeaknessReport {
  hasProfile: boolean;
  educationLevelLabel: string;
  boardOrUniversityLabel: string;
  courseOrStreamLabel: string;
  yearLabel: string;
  streamAssessmentKey: string;
  streamAssessmentLabel: string;
  subjects: SubjectWeaknessItem[];
  weakSubjects: SubjectWeaknessItem[];
  developingSubjects: SubjectWeaknessItem[];
  masteredSubjects: SubjectWeaknessItem[];
  unassessedSubjects: SubjectWeaknessItem[];
  overallAccuracy: number | null;
  priorityWeakTopics: WeakTopicEntry[];
  topStrengthTopics: WeakTopicEntry[];
  relevantAssessments: AssessmentResult[];
}

function getBoardClassLevel(profile: StudentProfile | null): BoardClassLevel {
  const hint = `${profile?.yearOfStudy || ''} ${profile?.classOrDegree || ''} ${profile?.course || ''}`.toLowerCase();
  if (
    hint.includes('12') ||
    hint.includes('second') ||
    hint.includes('2nd') ||
    hint.includes('xii')
  ) {
    return 'Class 12';
  }
  return 'Class 11';
}

function findBoardSubjectTitle(
  boardSubjects: Array<{ subjectId: string; subjectTitle: string }>,
  keywords: string[],
  fallbackTitle: string
): string {
  const matched = boardSubjects.find((s) => {
    const t = s.subjectTitle.toLowerCase();
    return keywords.some((kw) => t.includes(kw));
  });
  return matched ? matched.subjectTitle : fallbackTitle;
}

function resolveIntermediateSubjects(profile: StudentProfile | null): {
  streamLabel: string;
  streamAssessmentKey: string;
  subjects: SubjectSpec[];
} {
  const boardId = resolveBoardIdFromString(profile?.boardOrUniversity);
  const classLevel = getBoardClassLevel(profile);
  const boardConfig = getBoardConfig(boardId, classLevel);
  const boardSubjects = boardConfig.isAvailable ? boardConfig.subjects : [];
  const rawStream = `${profile?.branchOrCombination || ''} ${profile?.streamOrGroup || ''} ${profile?.specialization || ''}`.toLowerCase();

  const isTSOrAP = boardId === 'Telangana Board' || boardId === 'AP Board';
  const isClass12 = classLevel === 'Class 12';
  const isTN = boardId === 'Tamil Nadu Board';

  // 1. MBiPC / PCMB
  if (rawStream.includes('mbipc') || rawStream.includes('pcmb')) {
    if (isTSOrAP) {
      const m1a = isClass12 ? 'Mathematics IIA' : 'Mathematics IA';
      const m1b = isClass12 ? 'Mathematics IIB' : 'Mathematics IB';
      return {
        streamLabel: 'MBiPC (Mathematics, Biology, Physics, Chemistry)',
        streamAssessmentKey: 'MBiPC',
        subjects: [
          { id: 'math_a', name: m1a, category: 'Mathematics', assessmentKey: m1a, matchKeywords: ['mathematics 1a', 'mathematics ia', 'mathematics 2a', 'mathematics iia'] },
          { id: 'math_b', name: m1b, category: 'Mathematics', assessmentKey: m1b, matchKeywords: ['mathematics 1b', 'mathematics ib', 'mathematics 2b', 'mathematics iib'] },
          { id: 'botany', name: 'Botany', category: 'Life Sciences', assessmentKey: 'Botany', matchKeywords: ['botany', 'biology'] },
          { id: 'zoology', name: 'Zoology', category: 'Life Sciences', assessmentKey: 'Zoology', matchKeywords: ['zoology', 'biology'] },
          { id: 'physics', name: 'Physics', category: 'Physical Sciences', assessmentKey: 'Physics', matchKeywords: ['physic'] },
          { id: 'chemistry', name: 'Chemistry', category: 'Chemical Sciences', assessmentKey: 'Chemistry', matchKeywords: ['chem'] }
        ]
      };
    }

    const mathTitle = findBoardSubjectTitle(boardSubjects, ['math'], 'Mathematics');
    const bioTitle = isTN ? 'Botany' : findBoardSubjectTitle(boardSubjects, ['bio'], 'Biology');
    const physTitle = findBoardSubjectTitle(boardSubjects, ['phys'], 'Physics');
    const chemTitle = findBoardSubjectTitle(boardSubjects, ['chem'], 'Chemistry');
    const list: SubjectSpec[] = [
      { id: 'math', name: mathTitle, category: 'Mathematics', assessmentKey: mathTitle, matchKeywords: ['math'] },
      { id: 'bio', name: bioTitle, category: 'Biological Sciences', assessmentKey: bioTitle, matchKeywords: ['bio', 'botany'] },
      ...(isTN ? [{ id: 'zoology', name: 'Zoology', category: 'Biological Sciences', assessmentKey: 'Zoology', matchKeywords: ['zoology'] }] : []),
      { id: 'physics', name: physTitle, category: 'Physical Sciences', assessmentKey: physTitle, matchKeywords: ['physic'] },
      { id: 'chemistry', name: chemTitle, category: 'Chemical Sciences', assessmentKey: chemTitle, matchKeywords: ['chem'] }
    ];
    return {
      streamLabel: 'Science (PCMB / MBiPC)',
      streamAssessmentKey: 'MBiPC',
      subjects: list
    };
  }

  // 2. BiPC / PCB
  if (rawStream.includes('bipc') || rawStream.includes('pcb') || (rawStream.includes('biology') && !rawStream.includes('math'))) {
    if (isTSOrAP || isTN) {
      return {
        streamLabel: isTSOrAP ? 'BiPC (Biology, Physics, Chemistry)' : 'Science (PCB)',
        streamAssessmentKey: 'BiPC',
        subjects: [
          { id: 'botany', name: 'Botany', category: 'Biological Sciences', assessmentKey: 'Botany', matchKeywords: ['botany', 'biology'] },
          { id: 'zoology', name: 'Zoology', category: 'Biological Sciences', assessmentKey: 'Zoology', matchKeywords: ['zoology', 'biology'] },
          { id: 'physics', name: 'Physics', category: 'Physical Sciences', assessmentKey: 'Physics', matchKeywords: ['physic'] },
          { id: 'chemistry', name: 'Chemistry', category: 'Chemical Sciences', assessmentKey: 'Chemistry', matchKeywords: ['chem'] }
        ]
      };
    }

    const bioTitle = findBoardSubjectTitle(boardSubjects, ['bio'], 'Biology');
    const physTitle = findBoardSubjectTitle(boardSubjects, ['phys'], 'Physics');
    const chemTitle = findBoardSubjectTitle(boardSubjects, ['chem'], 'Chemistry');
    return {
      streamLabel: 'Science (PCB)',
      streamAssessmentKey: 'BiPC',
      subjects: [
        { id: 'bio', name: bioTitle, category: 'Biological Sciences', assessmentKey: bioTitle, matchKeywords: ['bio'] },
        { id: 'physics', name: physTitle, category: 'Physical Sciences', assessmentKey: physTitle, matchKeywords: ['physic'] },
        { id: 'chemistry', name: chemTitle, category: 'Chemical Sciences', assessmentKey: chemTitle, matchKeywords: ['chem'] }
      ]
    };
  }

  // 3. MEC / Commerce with Mathematics
  if (
    rawStream.includes('mec') ||
    rawStream.includes('beba') ||
    rawStream.includes('meba') ||
    rawStream.includes('2708') ||
    ((rawStream.includes('commerce') || rawStream.includes('account')) && rawStream.includes('math'))
  ) {
    const mathTitle = isTSOrAP
      ? (isClass12 ? 'Mathematics IIA' : 'Mathematics IA')
      : findBoardSubjectTitle(boardSubjects, ['business math', 'applied math', 'math'], 'Mathematics');
    const econTitle = findBoardSubjectTitle(boardSubjects, ['econ'], 'Economics');
    const commTitle = isTSOrAP
      ? 'Commerce & Accountancy'
      : findBoardSubjectTitle(boardSubjects, ['account', 'book-keeping', 'commerce'], 'Accountancy & Commerce');
    const subjects: SubjectSpec[] = [
      { id: 'math', name: mathTitle, category: 'Quantitative & Math', assessmentKey: mathTitle, matchKeywords: ['math'] },
      { id: 'econ', name: econTitle, category: 'Economics', assessmentKey: econTitle, matchKeywords: ['econ'] },
      { id: 'comm', name: commTitle, category: 'Commerce & Accounting', assessmentKey: commTitle, matchKeywords: ['commerce', 'account', 'book-keeping'] }
    ];
    if (!isTSOrAP) {
      const bst = boardSubjects.find((s) => {
        const t = s.subjectTitle.toLowerCase();
        return t.includes('business stud') || t.includes('organisation of commerce');
      });
      if (bst) {
        subjects.push({
          id: 'bst',
          name: bst.subjectTitle,
          category: 'Business Management',
          assessmentKey: bst.subjectTitle,
          matchKeywords: ['business stud', 'organisation of commerce']
        });
      }
    }
    return {
      streamLabel: profile?.branchOrCombination || profile?.streamOrGroup || 'MEC / Commerce with Mathematics',
      streamAssessmentKey: 'MEC',
      subjects
    };
  }

  // 4. CEC / Commerce (Non-Math)
  if (
    rawStream.includes('cec') ||
    rawStream.includes('commerce') ||
    rawStream.includes('account') ||
    rawStream.includes('heba') ||
    rawStream.includes('seba') ||
    rawStream.includes('ceba') ||
    rawStream.includes('2705') ||
    rawStream.includes('sp track')
  ) {
    if (isTSOrAP) {
      return {
        streamLabel: 'CEC (Civics, Economics, Commerce)',
        streamAssessmentKey: 'CEC',
        subjects: [
          { id: 'civics', name: 'Civics (Political Science)', category: 'Civics & Polity', assessmentKey: 'Civics', matchKeywords: ['civic', 'political'] },
          { id: 'econ', name: 'Economics', category: 'Economics', assessmentKey: 'Economics', matchKeywords: ['econ'] },
          { id: 'comm', name: 'Commerce & Accountancy', category: 'Commerce & Accounting', assessmentKey: 'Commerce', matchKeywords: ['commerce', 'account'] }
        ]
      };
    }

    const accTitle = findBoardSubjectTitle(boardSubjects, ['account', 'book-keeping'], 'Accountancy');
    const bstTitle = findBoardSubjectTitle(boardSubjects, ['business stud', 'organisation of commerce', 'commerce'], 'Business Studies');
    const econTitle = findBoardSubjectTitle(boardSubjects, ['econ'], 'Economics');
    const list: SubjectSpec[] = [
      { id: 'acc', name: accTitle, category: 'Accounting', assessmentKey: accTitle, matchKeywords: ['account', 'book-keeping'] },
      { id: 'bst', name: bstTitle, category: 'Commerce & Business', assessmentKey: bstTitle, matchKeywords: ['business stud', 'organisation of commerce', 'commerce'] },
      { id: 'econ', name: econTitle, category: 'Economics', assessmentKey: econTitle, matchKeywords: ['econ'] }
    ];

    if (rawStream.includes('sp track') || boardId === 'Maharashtra Board') {
      const sp = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('secretarial'));
      if (sp) {
        list.push({ id: 'sp', name: sp.subjectTitle, category: 'Corporate Law & Practice', assessmentKey: sp.subjectTitle, matchKeywords: ['secretarial'] });
      }
    }
    if (rawStream.includes('2705') || rawStream.includes('pol')) {
      const pol = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('political'));
      if (pol) {
        list.push({ id: 'pol', name: pol.subjectTitle, category: 'Polity', assessmentKey: pol.subjectTitle, matchKeywords: ['political', 'civic'] });
      }
    }
    return {
      streamLabel: profile?.branchOrCombination || profile?.streamOrGroup || 'Commerce Stream',
      streamAssessmentKey: 'CEC',
      subjects: list
    };
  }

  // 5. HEC / Arts / Humanities
  if (
    rawStream.includes('hec') ||
    rawStream.includes('humanities') ||
    rawStream.includes('arts') ||
    rawStream.includes('heps')
  ) {
    const histTitle = findBoardSubjectTitle(boardSubjects, ['history'], 'History');
    const econTitle = findBoardSubjectTitle(boardSubjects, ['econ'], 'Economics');
    const polTitle = isTSOrAP
      ? 'Civics (Political Science)'
      : findBoardSubjectTitle(boardSubjects, ['political', 'civic'], 'Political Science');
    const list: SubjectSpec[] = [
      { id: 'hist', name: histTitle, category: 'History', assessmentKey: histTitle, matchKeywords: ['history'] },
      { id: 'econ', name: econTitle, category: 'Economics', assessmentKey: econTitle, matchKeywords: ['econ'] },
      { id: 'pol', name: polTitle, category: 'Civics & Political Science', assessmentKey: isTSOrAP ? 'Civics' : polTitle, matchKeywords: ['civic', 'political'] }
    ];
    const soc = boardSubjects.find((s) => s.subjectTitle.toLowerCase().includes('sociol'));
    if (soc) {
      list.push({ id: 'soc', name: soc.subjectTitle, category: 'Sociology', assessmentKey: soc.subjectTitle, matchKeywords: ['sociol'] });
    }
    return {
      streamLabel: profile?.branchOrCombination || profile?.streamOrGroup || 'HEC / Humanities',
      streamAssessmentKey: 'HEC',
      subjects: list
    };
  }

  // 6. Default Intermediate Science: MPC / PCM
  if (isTSOrAP) {
    const m1a = isClass12 ? 'Mathematics IIA' : 'Mathematics IA';
    const m1b = isClass12 ? 'Mathematics IIB' : 'Mathematics IB';
    return {
      streamLabel: 'MPC (Mathematics, Physics, Chemistry)',
      streamAssessmentKey: 'MPC',
      subjects: [
        { id: 'm1a', name: isClass12 ? 'Mathematics IIA' : 'Mathematics 1A', category: 'Mathematics', assessmentKey: m1a, matchKeywords: ['mathematics 1a', 'mathematics ia', 'mathematics 2a', 'mathematics iia'] },
        { id: 'm1b', name: isClass12 ? 'Mathematics IIB' : 'Mathematics 1B', category: 'Mathematics', assessmentKey: m1b, matchKeywords: ['mathematics 1b', 'mathematics ib', 'mathematics 2b', 'mathematics iib'] },
        { id: 'phys', name: 'Physics', category: 'Physical Sciences', assessmentKey: 'Physics', matchKeywords: ['physic'] },
        { id: 'chem', name: 'Chemistry', category: 'Chemical Sciences', assessmentKey: 'Chemistry', matchKeywords: ['chem'] },
        { id: 'apt', name: 'General Aptitude & Reasoning', category: 'Aptitude', assessmentKey: 'MPC', matchKeywords: ['aptitude', 'reasoning'] }
      ]
    };
  }

  const mathTitle = findBoardSubjectTitle(boardSubjects, ['math'], 'Mathematics');
  const physTitle = findBoardSubjectTitle(boardSubjects, ['phys'], 'Physics');
  const chemTitle = findBoardSubjectTitle(boardSubjects, ['chem'], 'Chemistry');
  return {
    streamLabel: profile?.branchOrCombination || profile?.streamOrGroup || 'Science (PCM)',
    streamAssessmentKey: 'MPC',
    subjects: [
      { id: 'math', name: mathTitle, category: 'Mathematics', assessmentKey: mathTitle, matchKeywords: ['math'] },
      { id: 'phys', name: physTitle, category: 'Physical Sciences', assessmentKey: physTitle, matchKeywords: ['physic'] },
      { id: 'chem', name: chemTitle, category: 'Chemical Sciences', assessmentKey: chemTitle, matchKeywords: ['chem'] }
    ]
  };
}

function resolveSubjectsForProfile(profile: StudentProfile | null): {
  streamLabel: string;
  streamAssessmentKey: string;
  subjects: SubjectSpec[];
} {
  const levelLower = (profile?.educationLevel || '').toLowerCase();
  const degreeLower = (profile?.classOrDegree || profile?.course || '').toLowerCase();
  const streamLower = (profile?.branchOrCombination || profile?.streamOrGroup || '').toLowerCase();
  const specLower = (profile?.specialization || '').toLowerCase();
  const combined = `${levelLower} ${degreeLower} ${streamLower} ${specLower}`;

  // 1. Class 10
  if (levelLower.includes('class 10') || levelLower.includes('secondary')) {
    return {
      streamLabel: profile?.specialization || 'Class 10 Secondary Curriculum',
      streamAssessmentKey: 'Standard Board Examination (All Subjects)',
      subjects: [
        { id: 'c10_sci', name: 'Science (Physics, Chemistry & Biology)', category: 'Core Science', assessmentKey: 'Science', matchKeywords: ['science', 'physics', 'chemistry', 'biology'] },
        { id: 'c10_math', name: 'Mathematics', category: 'Core Mathematics', assessmentKey: 'Mathematics', matchKeywords: ['math', 'arithmetic', 'algebra', 'geometry'] },
        { id: 'c10_eng', name: 'English (Grammar & Reading)', category: 'Language', assessmentKey: 'English', matchKeywords: ['english', 'grammar', 'vocab'] },
        { id: 'c10_gk', name: 'General Knowledge & Social Studies', category: 'Social & GK', assessmentKey: 'General Knowledge', matchKeywords: ['general knowledge', 'social', 'history', 'civic', 'geography'] },
        { id: 'c10_apt', name: 'Basic Aptitude & Reasoning', category: 'Reasoning', assessmentKey: 'Aptitude', matchKeywords: ['aptitude', 'reasoning', 'logic'] }
      ]
    };
  }

  // 2. Intermediate (Class 11-12)
  if (
    levelLower.includes('intermediate') ||
    levelLower.includes('11') ||
    levelLower.includes('12') ||
    (!degreeLower && (streamLower.includes('mpc') || streamLower.includes('bipc') || streamLower.includes('mec') || streamLower.includes('cec') || streamLower.includes('hec')))
  ) {
    return resolveIntermediateSubjects(profile);
  }

  // 3. Law (LLB / Integrated Law / LLM)
  if (combined.includes('llb') || combined.includes('llm') || combined.includes('law')) {
    const label = profile?.specialization || profile?.classOrDegree || 'Law';
    return {
      streamLabel: label,
      streamAssessmentKey: label,
      subjects: [
        { id: 'law_const', name: 'Constitutional & Administrative Law', category: 'Public Law', assessmentKey: `${label} Constitutional Law`, matchKeywords: ['constitutional', 'administrative', 'polity', 'governance'] },
        { id: 'law_corp', name: 'Corporate, Contract & Commercial Law', category: 'Business Law', assessmentKey: `${label} Corporate Commercial Law`, matchKeywords: ['corporate', 'commercial', 'contract', 'business', 'financial'] },
        { id: 'law_crim', name: 'Criminal Law & Procedure', category: 'Criminal Justice', assessmentKey: `${label} Criminal Law`, matchKeywords: ['criminal', 'evidence', 'penal', 'forensic'] },
        { id: 'law_reason', name: 'Legal Reasoning, Jurisprudence & Ethics', category: 'Core Legal Skills', assessmentKey: label, matchKeywords: ['jurisprudence', 'legal', 'ethics', 'leadership', 'operations'] }
      ]
    };
  }

  // 4. Medical, Healthcare, Nursing, Pharmacy, Life Sciences & Biology
  if (
    combined.includes('medical') ||
    combined.includes('healthcare') ||
    combined.includes('nursing') ||
    combined.includes('pharm') ||
    combined.includes('mbbs') ||
    combined.includes('bds') ||
    combined.includes('mlt') ||
    combined.includes('physiotherapy') ||
    combined.includes('nutrition') ||
    combined.includes('dietetics') ||
    combined.includes('biology') ||
    combined.includes('botany') ||
    combined.includes('zoology') ||
    combined.includes('biotech') ||
    combined.includes('microbiology') ||
    combined.includes('biochemistry') ||
    combined.includes('genetics') ||
    combined.includes('bioinformatics') ||
    combined.includes('forensic')
  ) {
    const label = profile?.specialization || profile?.classOrDegree || 'Life & Health Sciences';
    return {
      streamLabel: label,
      streamAssessmentKey: label,
      subjects: [
        { id: 'med_anat', name: 'Anatomy, Physiology & Organ Systems', category: 'Core Biological Systems', assessmentKey: `${label} Anatomy Physiology`, matchKeywords: ['anatomy', 'physiology', 'organ', 'biology', 'zoology'] },
        { id: 'med_path', name: 'Clinical Pathology, Diagnostics & Imaging', category: 'Diagnostics & Lab', assessmentKey: `${label} Clinical Pathology`, matchKeywords: ['pathology', 'diagnostic', 'imaging', 'microbiology', 'forensic'] },
        { id: 'med_biochem', name: 'Biochemistry, Genetics & Nutrition', category: 'Molecular & Nutrition', assessmentKey: `${label} Biochemistry Nutrition`, matchKeywords: ['biochem', 'nutrition', 'dietetics', 'genetics', 'biotech'] },
        { id: 'med_pharm', name: 'Pharmacology, Therapeutics & Public Health', category: 'Therapeutics & Health', assessmentKey: `${label} Pharmacology Public Health`, matchKeywords: ['pharmac', 'therapeutic', 'public health', 'nursing', 'clinical'] }
      ]
    };
  }

  // 5. Commerce, Finance, Accounting, Business Administration & Economics
  if (
    combined.includes('b.com') ||
    combined.includes('bcom') ||
    combined.includes('m.com') ||
    combined.includes('bba') ||
    combined.includes('mba') ||
    combined.includes('commerce') ||
    combined.includes('finance') ||
    combined.includes('account') ||
    combined.includes('banking') ||
    combined.includes('taxation') ||
    combined.includes('management') ||
    combined.includes('marketing') ||
    combined.includes('economics') ||
    combined.includes('business')
  ) {
    const label = profile?.specialization || profile?.classOrDegree || 'Commerce & Management';
    return {
      streamLabel: label,
      streamAssessmentKey: label,
      subjects: [
        { id: 'biz_fin', name: 'Financial Management, Accounting & Capital', category: 'Finance & Accounting', assessmentKey: `${label} Finance Accounting`, matchKeywords: ['financial', 'finance', 'accounting', 'capital', 'tax', 'banking'] },
        { id: 'biz_mkt', name: 'Marketing Strategy & Consumer Behavior', category: 'Marketing', assessmentKey: `${label} Marketing`, matchKeywords: ['marketing', 'consumer', 'brand', 'retail'] },
        { id: 'biz_ops', name: 'Operations, Analytics & Supply Chain', category: 'Operations & Analytics', assessmentKey: `${label} Operations Supply Chain`, matchKeywords: ['operations', 'supply chain', 'analytics', 'logistics'] },
        { id: 'biz_org', name: 'Organizational Leadership, Strategy & Economics', category: 'Management & Strategy', assessmentKey: `${label} Management Economics`, matchKeywords: ['organizational', 'leadership', 'strategy', 'economics', 'management'] }
      ]
    };
  }

  // 6. Engineering, Physical Sciences & Polytechnic (Non-CS)
  if (
    (combined.includes('engineering') ||
      combined.includes('b.tech') ||
      combined.includes('b.e') ||
      combined.includes('m.tech') ||
      combined.includes('diploma') ||
      combined.includes('physics') ||
      combined.includes('chemistry') ||
      combined.includes('mathematics') ||
      combined.includes('mechanical') ||
      combined.includes('civil') ||
      combined.includes('electrical') ||
      combined.includes('electronics') ||
      combined.includes('aerospace')) &&
    !combined.includes('computer') &&
    !combined.includes('cse') &&
    !combined.includes('software') &&
    !combined.includes('data science') &&
    !combined.includes('artificial intelligence')
  ) {
    const label = profile?.specialization || profile?.classOrDegree || 'Engineering & Physical Sciences';
    return {
      streamLabel: label,
      streamAssessmentKey: label,
      subjects: [
        { id: 'eng_mech', name: 'Solid & Fluid Mechanics', category: 'Applied Mechanics', assessmentKey: `${label} Mechanics`, matchKeywords: ['mechanics', 'solid', 'fluid', 'physics', 'mathematics'] },
        { id: 'eng_circ', name: 'Circuit Theory & Electromagnetics', category: 'Electrical & Physics', assessmentKey: `${label} Circuit Electromagnetics`, matchKeywords: ['circuit', 'electromagnet', 'electrical', 'electronics'] },
        { id: 'eng_dig', name: 'Digital Systems & Signal Processing', category: 'Systems & Signals', assessmentKey: `${label} Digital Signals`, matchKeywords: ['digital', 'signal', 'control', 'instrumentation'] },
        { id: 'eng_mat', name: 'Materials, Thermodynamics & Manufacturing', category: 'Materials & Processes', assessmentKey: `${label} Materials Manufacturing`, matchKeywords: ['material', 'manufactur', 'thermodynamics', 'chemistry'] }
      ]
    };
  }

  // 7. Computing, IT, AI, Data Science (Default for tech/B.Sc. CS/BCA/MCA/B.Tech CSE, or General Diagnostic fallback when no profile is selected)
  const hasSelectedEducationProfile = Boolean(profile?.educationLevel && profile.educationLevel.trim());
  const label = profile?.specialization || profile?.classOrDegree || 'Core Academic & Quantitative Skills';
  if (!hasSelectedEducationProfile) {
    return {
      streamLabel: 'General Diagnostic (No student profile selected)',
      streamAssessmentKey: 'General Diagnostic',
      subjects: [
        { id: 'gen_math', name: 'Mathematics & Quantitative Reasoning', category: 'General Diagnostic · Quantitative', assessmentKey: 'Mathematics', matchKeywords: ['math', 'algebra', 'calculus', 'statistics'] },
        { id: 'gen_sci', name: 'Science & Analytical Concepts', category: 'General Diagnostic · Science', assessmentKey: 'Physics', matchKeywords: ['physic', 'chem', 'bio', 'science'] },
        { id: 'gen_tech', name: 'Computing & Data Fundamentals', category: 'General Diagnostic · Technology', assessmentKey: 'Computer Science', matchKeywords: ['data structures', 'system', 'artificial intelligence', 'network', 'computer'] },
        { id: 'gen_comm', name: 'Business, Economics & Communication', category: 'General Diagnostic · Commerce & Verbal', assessmentKey: 'Economics', matchKeywords: ['financial', 'marketing', 'operations', 'organizational', 'econ', 'commerce', 'english'] }
      ]
    };
  }

  return {
    streamLabel: label,
    streamAssessmentKey: label,
    subjects: [
      { id: 'cs_dsa', name: 'Data Structures & Algorithms', category: 'Core Programming', assessmentKey: `${label} Data Structures Algorithms`, matchKeywords: ['data structures', 'algorithm', 'programming', 'software'] },
      { id: 'cs_sys', name: 'System Architecture, OS & Databases', category: 'Systems & DBMS', assessmentKey: `${label} System Architecture OS`, matchKeywords: ['system architecture', 'operating system', 'database', 'cloud'] },
      { id: 'cs_ai', name: 'Artificial Intelligence & Data Science', category: 'AI & Data', assessmentKey: `${label} AI Data Science`, matchKeywords: ['artificial intelligence', 'machine learning', 'data', 'statistics'] },
      { id: 'cs_net', name: 'Networks, Web & Cybersecurity', category: 'Networking & Security', assessmentKey: `${label} Networks Cybersecurity`, matchKeywords: ['network', 'cybersecurity', 'security', 'web'] }
    ]
  };
}

function doesTopicMatchSubject(topicName: string, subject: SubjectSpec): boolean {
  const lower = topicName.toLowerCase();
  if (lower === subject.name.toLowerCase()) return true;
  return subject.matchKeywords.some((kw) => lower.includes(kw));
}

function isSingleSubjectAssessmentFor(res: AssessmentResult, subject: SubjectSpec): boolean {
  const titleAndSpec = `${res.assessmentTitle} ${res.specialization}`.toLowerCase();
  // Avoid matching a multi-subject stream diagnostic (like "Intermediate MPC — First Year Diagnostic Test") as a single-subject test
  const isMultiStream =
    titleAndSpec.includes('diagnostic test') ||
    titleAndSpec.includes('core curriculum') ||
    titleAndSpec.includes('practice & skill test');
  if (isMultiStream && res.topicPerformance.length > 1) {
    // Only consider single-subject if topicPerformance items don't already differentiate subjects
    const distinctMatches = res.topicPerformance.filter((tp) => doesTopicMatchSubject(tp.topic, subject));
    if (distinctMatches.length > 0 && distinctMatches.length < res.topicPerformance.length) {
      return false;
    }
  }
  return doesTopicMatchSubject(titleAndSpec, subject);
}

function isAssessmentRelevantToStream(
  res: AssessmentResult,
  subjects: SubjectSpec[],
  streamAssessmentKey: string,
  profile: StudentProfile | null
): boolean {
  if (!profile || !profile.educationLevel || !profile.educationLevel.trim()) return true;
  const hay = `${res.assessmentTitle} ${res.specialization} ${res.educationLevel}`.toLowerCase();
  if (streamAssessmentKey && hay.includes(streamAssessmentKey.toLowerCase())) return true;
  if (profile.specialization && hay.includes(profile.specialization.toLowerCase())) return true;
  if (subjects.some((s) => isSingleSubjectAssessmentFor(res, s))) return true;
  if (res.topicPerformance.some((tp) => subjects.some((s) => doesTopicMatchSubject(tp.topic, s)))) return true;
  return false;
}

function computeStatus(percentage: number): 'Mastered' | 'Developing' | 'Needs Improvement' {
  if (percentage >= 85) return 'Mastered';
  if (percentage >= 67) return 'Developing';
  return 'Needs Improvement';
}

export function buildAcademicWeaknessReport(
  profile: StudentProfile | null,
  assessmentResults: AssessmentResult[] = []
): AcademicWeaknessReport {
  const sortedResults = [...assessmentResults].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  const resolved = resolveSubjectsForProfile(profile);
  const boardId = resolveBoardIdFromString(profile?.boardOrUniversity);
  const isIntermediate = (profile?.educationLevel || '').toLowerCase().includes('intermediate');

  const subjects: SubjectWeaknessItem[] = resolved.subjects.map((spec) => {
    const attempts: SubjectAttemptEntry[] = [];
    const topicMap = new Map<string, WeakTopicEntry>();

    // Inspect assessments newest -> oldest
    for (const res of sortedResults) {
      const matchedTopics: TopicScore[] = res.topicPerformance.filter((tp) =>
        doesTopicMatchSubject(tp.topic, spec)
      );

      if (matchedTopics.length > 0) {
        const correct = matchedTopics.reduce((sum, t) => sum + t.correct, 0);
        const total = matchedTopics.reduce((sum, t) => sum + t.total, 0);
        const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

        attempts.push({
          resultId: res.id,
          assessmentTitle: res.assessmentTitle,
          completedAt: res.completedAt,
          correct,
          total,
          percentage
        });

        for (const tp of matchedTopics) {
          if (!topicMap.has(tp.topic)) {
            topicMap.set(tp.topic, {
              topic: tp.topic,
              correct: tp.correct,
              total: tp.total,
              percentage: tp.percentage,
              assessmentTitle: res.assessmentTitle,
              completedAt: res.completedAt
            });
          }
        }
      } else if (isSingleSubjectAssessmentFor(res, spec)) {
        // Single-subject / board chapter assessment: overall score applies to this subject,
        // and its topicPerformance contains chapter-level topics needing improvement!
        attempts.push({
          resultId: res.id,
          assessmentTitle: res.assessmentTitle,
          completedAt: res.completedAt,
          correct: res.score,
          total: res.totalQuestions,
          percentage: res.percentage
        });

        for (const tp of res.topicPerformance) {
          if (!topicMap.has(tp.topic)) {
            topicMap.set(tp.topic, {
              topic: tp.topic,
              correct: tp.correct,
              total: tp.total,
              percentage: tp.percentage,
              assessmentTitle: res.assessmentTitle,
              completedAt: res.completedAt
            });
          }
        }
      }
    }

    const topicBreakdown = Array.from(topicMap.values()).sort((a, b) => a.percentage - b.percentage);

    if (attempts.length === 0) {
      return {
        id: `subj-${spec.id}`,
        subjectName: spec.name,
        category: spec.category,
        assessmentKey: spec.assessmentKey,
        isAssessed: false,
        status: 'Not Assessed',
        currentProficiency: 0,
        targetProficiency: 85,
        correctAnswers: 0,
        incorrectAnswers: 0,
        totalQuestions: 0,
        attemptCount: 0,
        previousProficiency: null,
        progressDelta: null,
        lastAssessedAt: null,
        lastAssessmentTitle: null,
        topicBreakdown: [],
        weakAreas: [],
        strongAreas: [],
        attempts: []
      };
    }

    const latest = attempts[0];
    const previous = attempts.length > 1 ? attempts[1] : null;
    const progressDelta = previous ? latest.percentage - previous.percentage : null;

    const weakAreas = topicBreakdown.filter((t) => t.percentage < 67).map((t) => t.topic);
    const strongAreas = topicBreakdown.filter((t) => t.percentage >= 85).map((t) => t.topic);

    return {
      id: `subj-${spec.id}`,
      subjectName: spec.name,
      category: spec.category,
      assessmentKey: spec.assessmentKey,
      isAssessed: true,
      status: computeStatus(latest.percentage),
      currentProficiency: latest.percentage,
      targetProficiency: 85,
      correctAnswers: latest.correct,
      incorrectAnswers: Math.max(0, latest.total - latest.correct),
      totalQuestions: latest.total,
      attemptCount: attempts.length,
      previousProficiency: previous ? previous.percentage : null,
      progressDelta,
      lastAssessedAt: latest.completedAt,
      lastAssessmentTitle: latest.assessmentTitle,
      topicBreakdown,
      weakAreas,
      strongAreas,
      attempts
    };
  });

  const assessed = subjects.filter((s) => s.isAssessed);
  const weakSubjects = assessed
    .filter((s) => s.status === 'Needs Improvement')
    .sort((a, b) => a.currentProficiency - b.currentProficiency);
  const developingSubjects = assessed
    .filter((s) => s.status === 'Developing')
    .sort((a, b) => a.currentProficiency - b.currentProficiency);
  const masteredSubjects = assessed
    .filter((s) => s.status === 'Mastered')
    .sort((a, b) => b.currentProficiency - a.currentProficiency);
  const unassessedSubjects = subjects.filter((s) => !s.isAssessed);

  const overallAccuracy =
    assessed.length > 0
      ? Math.round(assessed.reduce((sum, s) => sum + s.currentProficiency, 0) / assessed.length)
      : null;

  const allTopics = assessed.flatMap((s) => s.topicBreakdown);
  const priorityWeakTopics = allTopics
    .filter((t) => t.percentage < 67)
    .sort((a, b) => a.percentage - b.percentage);
  const topStrengthTopics = allTopics
    .filter((t) => t.percentage >= 85)
    .sort((a, b) => b.percentage - a.percentage);

  const relevantAssessments = sortedResults.filter((res) =>
    isAssessmentRelevantToStream(res, resolved.subjects, resolved.streamAssessmentKey, profile)
  );

  const hasSelectedEducationProfile = Boolean(profile?.educationLevel && profile.educationLevel.trim());

  return {
    hasProfile: hasSelectedEducationProfile,
    educationLevelLabel: hasSelectedEducationProfile ? profile!.educationLevel : 'Not selected',
    boardOrUniversityLabel:
      profile?.boardOrUniversity || (isIntermediate ? boardId : 'Not selected'),
    courseOrStreamLabel:
      (hasSelectedEducationProfile
        ? [profile?.classOrDegree || profile?.course, profile?.branchOrCombination || profile?.streamOrGroup, profile?.specialization]
            .filter(Boolean)
            .join(' · ')
        : '') || resolved.streamLabel,
    yearLabel: [profile?.yearOfStudy, profile?.semester].filter(Boolean).join(' · ') || 'Current Term',
    streamAssessmentKey: resolved.streamAssessmentKey,
    streamAssessmentLabel: resolved.streamLabel,
    subjects,
    weakSubjects,
    developingSubjects,
    masteredSubjects,
    unassessedSubjects,
    overallAccuracy,
    priorityWeakTopics,
    topStrengthTopics,
    relevantAssessments
  };
}

const EMPTY_WEEK_PLACEHOLDER: WeeklyPlan[] = [];

/**
 * Preserved export for AssessmentEngine auto-sync compatibility.
 * Derives subject-level SkillGapItem summaries from real profile and assessment data.
 */
export function generateSkillGapItems(
  profile: StudentProfile | null,
  assessmentResults: AssessmentResult[] = []
): SkillGapItem[] {
  const report = buildAcademicWeaknessReport(profile, assessmentResults);
  return report.subjects.map((subj) => ({
    id: subj.id,
    skillName: subj.subjectName,
    domain: subj.category,
    currentProficiency: subj.currentProficiency,
    targetProficiency: subj.targetProficiency,
    status: subj.status,
    isAssessed: subj.isAssessed,
    correctAnswers: subj.correctAnswers,
    incorrectAnswers: subj.incorrectAnswers,
    totalQuestions: subj.totalQuestions,
    identifiedFrom: subj.lastAssessmentTitle || 'Diagnostic Check Needed',
    subjectScoreBreakdown: {
      subject: subj.subjectName,
      score: subj.correctAnswers,
      total: subj.totalQuestions,
      percentage: subj.currentProficiency
    },
    fourWeekPlan: EMPTY_WEEK_PLACEHOLDER,
    practiceDrill: {
      question: `Diagnostic review pending for ${subj.subjectName}.`,
      conceptClue: `Focus on ${subj.weakAreas[0] || subj.subjectName}.`,
      methodology: 'Review incorrect assessment responses and retake the subject assessment.',
      workedApproach: `Target proficiency: ${subj.targetProficiency}%.`
    }
  }));
}
