import React, { useState, useMemo, useEffect } from 'react';
import { X, Check, User, Sparkles, BookOpen, ShieldCheck, AlertCircle } from 'lucide-react';
import {
  StudentProfile,
  EducationLevelConfig,
  EducationCourse,
  EducationBranchOrGroup,
  EducationSpecialization
} from '../types';
import { EDUCATION_LEVELS, ALL_BOARDS, BSC_STUDY_TYPES } from '../data/educationData';
import { STATE_WISE_DEGREE_UNIVERSITIES, ALL_DEGREE_STATES } from '../data/degreeStateUniversities';
import { getIntermediateBranchesForBoard } from '../data/stateIntermediateStreams';
import { storageService, validateStudentAge } from '../services/storageService';

interface StudentOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProfile: StudentProfile | null;
  onSaveProfile: (profile: StudentProfile) => void;
}

const COMMON_INTERESTS = [
  'Artificial Intelligence', 'Software Development', 'Data Analysis', 'Web Design',
  'Biotechnology', 'Healthcare & Clinical Science', 'Financial Markets', 'Chartered Accounting',
  'Civil Services / UPSC', 'Corporate Law', 'Constitutional Law', 'Criminal Law & Forensics',
  'Cyber Law & IPR', 'Courtroom Advocacy & Moot Court', 'Robotics & Hardware', 'Business Entrepreneurship',
  'Creative Writing & Media', 'Psychology & Behavioral Science'
];

export const PREVIOUS_BACHELOR_DEGREES = [
  'B.A. (Bachelor of Arts)',
  'B.Sc. (Bachelor of Science)',
  'B.Com. (Bachelor of Commerce)',
  'B.Tech. / B.E. (Bachelor of Engineering / Technology)',
  'BBA (Bachelor of Business Administration)',
  'BCA (Bachelor of Computer Applications)',
  'Other Bachelor\'s Degree'
];

export const INTERMEDIATE_STREAMS = [
  'MPC (Mathematics, Physics, Chemistry)',
  'BiPC (Biology, Physics, Chemistry)',
  'MEC (Mathematics, Economics, Commerce)',
  'CEC (Civics, Economics, Commerce)',
  'HEC (History, Economics, Civics)',
  'Commerce Electives (CBSE / ISC / State Commerce)',
  'Other / Vocational Stream'
];

export const COMPLETED_LLB_QUALIFICATIONS = [
  '3-Year LLB (After Graduation)',
  '5-Year Integrated BA LLB',
  '5-Year Integrated BBA LLB',
  '5-Year Integrated BCom LLB',
  '5-Year Integrated BSc LLB',
  'Other Equivalent Law Degree (e.g., Foreign LL.B)'
];

export const DEGREE_UNIVERSITIES = [
  'Osmania University',
  'Kakatiya University',
  'Jawaharlal Nehru Technological University (JNTU)',
  'Mahatma Gandhi University',
  'Telangana University',
  'Satavahana University',
  'Palamuru University',
  'Dr. B. R. Ambedkar Open University'
];

export const LLM_SPECIALIZATIONS = [
  'Constitutional & Administrative Law',
  'Corporate & Commercial Law',
  'Criminal Law & Criminal Justice Administration',
  'Cyber Law & Information Security',
  'Intellectual Property Rights (IPR)',
  'International Trade & Business Law',
  'Human Rights & Humanitarian Law',
  'Alternative Dispute Resolution (ADR) & Arbitration',
  'Taxation & Financial Regulation Law',
  'Environmental & Energy Law',
  'Other / General LLM'
];

const ACADEMIC_YEAR_OPTIONS = [
  '2024–2025',
  '2025–2026',
  '2026–2027',
  '2027–2028'
];

const ALL_PRESET_INTERESTS = [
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

function getRelevantInterestsForText(rawText: string): string[] {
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
  } else if (text.includes('mpc') || (text.includes('mathematics') && text.includes('physics'))) {
    return [
      'Mathematics',
      'Physics',
      'Chemistry',
      'Robotics & Hardware',
      'Artificial Intelligence'
    ];
  } else if (text.includes('bio') || text.includes('bipc') || text.includes('mbipc') || text.includes('health') || text.includes('medical') || text.includes('pharm')) {
    return [
      'Biology',
      'Biotechnology',
      'Healthcare & Clinical Science',
      'Chemistry'
    ];
  } else if (text.includes('commerce') || text.includes('mec') || text.includes('cec') || text.includes('b.com') || text.includes('m.com')) {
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
  } else if (text.includes('it') || text.includes('programming') || text.includes('computer') || text.includes('software') || text.includes('bca') || text.includes('mca') || text.includes('b.tech') || text.includes('m.tech') || text.includes('engineering')) {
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
  } else if (text.includes('creative') || text.includes('design') || text.includes('arts') || text.includes('media')) {
    return [
      'Creative Writing & Media',
      'Graphic Design',
      'Digital Design'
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

function normalizeMatchToken(val: string): string {
  return val.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function findMatchingLevel(savedLevel: string): EducationLevelConfig | undefined {
  const trimmed = savedLevel.trim();
  if (!trimmed) return undefined;
  const lower = trimmed.toLowerCase();
  const norm = normalizeMatchToken(trimmed);
  return (
    EDUCATION_LEVELS.find((l) => l.name === trimmed || l.shortLabel === trimmed || l.id === trimmed) ||
    EDUCATION_LEVELS.find(
      (l) => normalizeMatchToken(l.name) === norm || normalizeMatchToken(l.shortLabel) === norm
    ) ||
    (lower.includes('intermediate') ? EDUCATION_LEVELS.find((l) => l.id === 'intermediate') : undefined)
  );
}

function findMatchingCourse(courses: EducationCourse[], savedDegree: string): EducationCourse | undefined {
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

function findMatchingBranch(branches: EducationBranchOrGroup[], savedBranch: string): EducationBranchOrGroup | undefined {
  const trimmed = savedBranch.trim();
  if (!trimmed || !branches.length) return undefined;
  const exact = branches.find((b) => b.title === trimmed || b.id === trimmed || (b.code && b.code === trimmed));
  if (exact) return exact;

  const norm = normalizeMatchToken(trimmed);
  return branches.find(
    (b) => normalizeMatchToken(b.title) === norm || (b.code ? normalizeMatchToken(b.code) === norm : false)
  );
}

function findMatchingSpec(specs: EducationSpecialization[], savedSpec: string): EducationSpecialization | undefined {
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

export const StudentOnboardingModal: React.FC<StudentOnboardingModalProps> = ({
  isOpen,
  onClose,
  initialProfile,
  onSaveProfile
}) => {
  const [name, setName] = useState(initialProfile?.name || '');
  const [educationLevel, setEducationLevel] = useState(initialProfile?.educationLevel || '');
  const [boardOrUniversity, setBoardOrUniversity] = useState(initialProfile?.boardOrUniversity || '');
  const [classOrDegree, setClassOrDegree] = useState(initialProfile?.classOrDegree || '');
  const [streamOrGroup, setStreamOrGroup] = useState(initialProfile?.streamOrGroup || '');
  const [course, setCourse] = useState(initialProfile?.course || '');
  const [branchOrCombination, setBranchOrCombination] = useState(initialProfile?.branchOrCombination || '');
  const [specialization, setSpecialization] = useState(initialProfile?.specialization || '');
  const [studyType, setStudyType] = useState(initialProfile?.studyType || '');
  const [academicYear, setAcademicYear] = useState(initialProfile?.academicYear || '');
  const [yearOfStudy, setYearOfStudy] = useState(initialProfile?.yearOfStudy || '');
  const [semester, setSemester] = useState(initialProfile?.semester || '');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(initialProfile?.interests || []);
  const [customInterest, setCustomInterest] = useState('');
  const [careerGoals, setCareerGoals] = useState(initialProfile?.careerGoals || '');
  const [email, setEmail] = useState(initialProfile?.email || '');
  const [ageInput, setAgeInput] = useState<string>(
    typeof initialProfile?.age === 'number' ? String(initialProfile.age) : ''
  );
  const [ageError, setAgeError] = useState<string | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteOption, setDeleteOption] = useState<'all' | 'keep_progress'>('all');
  const [confirmStep, setConfirmStep] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Conditional Law State
  const [previousQualification, setPreviousQualification] = useState(initialProfile?.previousQualification || '');
  const [isCustomPrevQual, setIsCustomPrevQual] = useState(false);
  const [customPrevQual, setCustomPrevQual] = useState('');

  const [intermediateStream, setIntermediateStream] = useState(initialProfile?.intermediateStream || '');
  const [isCustomInterStream, setIsCustomInterStream] = useState(false);
  const [customInterStream, setCustomInterStream] = useState('');

  const [completedLLBQual, setCompletedLLBQual] = useState(initialProfile?.previousQualification || '');
  const [isCustomCompletedLLB, setIsCustomCompletedLLB] = useState(false);
  const [customCompletedLLB, setCustomCompletedLLB] = useState('');

  const [llmSpecialization, setLlmSpecialization] = useState(initialProfile?.lawSpecialization || '');
  const [isCustomLlmSpec, setIsCustomLlmSpec] = useState(false);
  const [customLlmSpec, setCustomLlmSpec] = useState('');

  const [isCustomDegree, setIsCustomDegree] = useState(false);
  const [isCustomBranch, setIsCustomBranch] = useState(false);
  const [isCustomSpec, setIsCustomSpec] = useState(false);
  const [isCustomStudyType, setIsCustomStudyType] = useState(false);

  const [degreeState, setDegreeState] = useState<string>('Telangana');
  const [isCustomUniversity, setIsCustomUniversity] = useState<boolean>(false);
  const [customUniversity, setCustomUniversity] = useState<string>('');

  // Keep modal state synchronized whenever opened or initialProfile changes
  useEffect(() => {
    if (!isOpen) return;

    const savedLevel = initialProfile?.educationLevel || '';
    const savedClassOrDegree = initialProfile?.classOrDegree || initialProfile?.course || '';
    const savedBranch = initialProfile?.branchOrCombination || initialProfile?.streamOrGroup || '';
    const savedSpec = initialProfile?.specialization || '';
    const savedStudyType = initialProfile?.studyType || '';
    const savedBoardOrUniv = initialProfile?.boardOrUniversity || '';

    let matchedState = 'Telangana';
    let isCustomUniv = false;
    if (savedBoardOrUniv) {
      const found = STATE_WISE_DEGREE_UNIVERSITIES.find((s) => s.universities.includes(savedBoardOrUniv));
      if (found) {
        matchedState = found.state;
      } else if (savedBoardOrUniv.trim() !== '') {
        isCustomUniv = true;
      }
    }
    setDegreeState(matchedState);
    setIsCustomUniversity(isCustomUniv);
    setCustomUniversity(isCustomUniv ? savedBoardOrUniv : '');

    // Match saved academic fields against predefined lists (including shorthand codes & state-specific Intermediate streams)
    const lvlCfg = findMatchingLevel(savedLevel);
    const lvlCourses = lvlCfg ? lvlCfg.qualifications.flatMap((q) => q.courses) : [];
    const crsObj = findMatchingCourse(lvlCourses, savedClassOrDegree);
    const effectiveBranches =
      crsObj && lvlCfg?.id === 'intermediate' && savedBoardOrUniv
        ? getIntermediateBranchesForBoard(crsObj.id, savedBoardOrUniv, crsObj.branchesOrGroups)
        : crsObj?.branchesOrGroups || [];
    const brObj = crsObj ? findMatchingBranch(effectiveBranches, savedBranch) : undefined;
    const spObj = brObj ? findMatchingSpec(brObj.specializations, savedSpec) : undefined;

    const resolvedLevel = lvlCfg ? lvlCfg.name : savedLevel;
    const resolvedDegree = crsObj ? crsObj.title : savedClassOrDegree;
    const resolvedBranch = brObj ? brObj.title : savedBranch;
    const resolvedSpec = spObj ? spObj.title : savedSpec;
    const resolvedIsBSc =
      Boolean(resolvedDegree) &&
      !/b\.?\s*sc\.?\s*ll\.?\s*b/i.test(resolvedDegree) &&
      /\bb\.?\s*sc\b|\bbachelor of science\b/i.test(resolvedDegree);

    setName(initialProfile?.name || '');
    setEmail(initialProfile?.email || '');
    setAgeInput(typeof initialProfile?.age === 'number' ? String(initialProfile.age) : '');
    setAgeError(null);
    setEducationLevel(resolvedLevel);
    setBoardOrUniversity(initialProfile?.boardOrUniversity || '');
    setClassOrDegree(resolvedDegree);
    setCourse(resolvedDegree);
    setStreamOrGroup(resolvedBranch);
    setBranchOrCombination(resolvedBranch);
    setSpecialization(resolvedSpec);
    setStudyType(resolvedIsBSc ? savedStudyType : '');
    setAcademicYear(initialProfile?.academicYear || '');
    setYearOfStudy(initialProfile?.yearOfStudy || '');
    setSemester(initialProfile?.semester || '');
    setSelectedInterests(initialProfile?.interests || []);
    setCustomInterest('');
    setCareerGoals(initialProfile?.careerGoals || '');
    setShowDeleteModal(false);
    setConfirmStep(false);
    setIsDeleting(false);

    const savedPrevQual = initialProfile?.previousQualification || '';
    const isPrevQualCustom = Boolean(savedPrevQual && !PREVIOUS_BACHELOR_DEGREES.includes(savedPrevQual));
    setPreviousQualification(isPrevQualCustom ? '' : savedPrevQual);
    setIsCustomPrevQual(isPrevQualCustom);
    setCustomPrevQual(isPrevQualCustom ? savedPrevQual : '');

    const savedInterStream = initialProfile?.intermediateStream || '';
    const isInterStreamCustom = Boolean(savedInterStream && !INTERMEDIATE_STREAMS.includes(savedInterStream));
    setIntermediateStream(isInterStreamCustom ? '' : savedInterStream);
    setIsCustomInterStream(isInterStreamCustom);
    setCustomInterStream(isInterStreamCustom ? savedInterStream : '');

    const isCompletedLLBCustom = Boolean(savedPrevQual && !COMPLETED_LLB_QUALIFICATIONS.includes(savedPrevQual));
    setCompletedLLBQual(isCompletedLLBCustom ? '' : savedPrevQual);
    setIsCustomCompletedLLB(isCompletedLLBCustom);
    setCustomCompletedLLB(isCompletedLLBCustom ? savedPrevQual : '');

    const savedLlmSpec = initialProfile?.lawSpecialization || '';
    const isLlmSpecCustom = Boolean(savedLlmSpec && !LLM_SPECIALIZATIONS.includes(savedLlmSpec));
    setLlmSpecialization(isLlmSpecCustom ? '' : savedLlmSpec);
    setIsCustomLlmSpec(isLlmSpecCustom);
    setCustomLlmSpec(isLlmSpecCustom ? savedLlmSpec : '');

    setIsCustomDegree(Boolean(savedClassOrDegree && lvlCfg && !crsObj));
    setIsCustomBranch(Boolean(savedBranch && (!crsObj || !brObj)));
    setIsCustomSpec(Boolean(savedSpec && (!brObj || !spObj)));
    setIsCustomStudyType(
      Boolean(resolvedIsBSc && savedStudyType && !(BSC_STUDY_TYPES as readonly string[]).includes(savedStudyType))
    );
  }, [isOpen, initialProfile]);

  // Derived options based on selected education level (never auto-default to any course)
  const currentLevelConfig = useMemo(() => {
    return findMatchingLevel(educationLevel);
  }, [educationLevel]);

  const levelCourses = useMemo(() => {
    if (!currentLevelConfig) return [];
    return currentLevelConfig.qualifications.flatMap((q) => q.courses);
  }, [currentLevelConfig]);

  const currentCourseObj = useMemo(() => {
    return findMatchingCourse(levelCourses, classOrDegree);
  }, [levelCourses, classOrDegree]);

  const isIntermediate = useMemo(() => {
    return educationLevel.toLowerCase().includes('intermediate');
  }, [educationLevel]);

  const courseBranches = useMemo(() => {
    if (!currentCourseObj) return [];
    let all = currentCourseObj.branchesOrGroups;
    // B.Sc. already has a dedicated B.Sc. Degree Track selector below; keep Study Track out of Stream/Branch unless legacy-selected
    if (currentCourseObj.id === 'ug_bsc') {
      all = all.filter(
        (b) =>
          b.id !== 'bsc_study_track' ||
          branchOrCombination === b.title ||
          branchOrCombination === b.id
      );
    }
    if (!isIntermediate || !boardOrUniversity.trim()) return all;
    return getIntermediateBranchesForBoard(currentCourseObj.id, boardOrUniversity, all);
  }, [currentCourseObj, branchOrCombination, isIntermediate, boardOrUniversity]);

  const currentBranchObj = useMemo(() => {
    if (!branchOrCombination) return undefined;
    return (
      findMatchingBranch(courseBranches, branchOrCombination) ||
      findMatchingBranch(currentCourseObj?.branchesOrGroups || [], branchOrCombination)
    );
  }, [courseBranches, currentCourseObj, branchOrCombination]);

  const branchSpecializations = useMemo(() => {
    if (!currentBranchObj) return [];
    return currentBranchObj.specializations;
  }, [currentBranchObj]);

  const isBSc = useMemo(() => {
    const text = `${classOrDegree} ${course}`.toLowerCase();
    if (!text.trim()) return false;
    if (/b\.?\s*sc\.?\s*ll\.?\s*b/i.test(text)) return false;
    return /\bb\.?\s*sc\b|\bbachelor of science\b/i.test(text);
  }, [classOrDegree, course]);

  // Law course recognition
  const isLawCourse = useMemo(() => {
    const text = `${classOrDegree} ${course}`.toLowerCase();
    return (
      text.includes('llb') ||
      text.includes('bachelor of laws') ||
      text.includes('llm') ||
      text.includes('master of laws')
    );
  }, [classOrDegree, course]);

  // 3-Year LLB (After Graduation)
  const is3YearLLB = useMemo(() => {
    const text = `${classOrDegree} ${course}`.toLowerCase();
    return (
      (text.includes('llb') && !text.includes('ba llb') && !text.includes('bba llb') && !text.includes('bcom llb') && !text.includes('bsc llb')) ||
      text.includes('3-year degree after graduation') ||
      text.includes('3-year llb')
    );
  }, [classOrDegree, course]);

  // 5-Year Integrated Law (BA LLB, BBA LLB, BCom LLB, BSc LLB)
  const is5YearIntegratedLaw = useMemo(() => {
    const text = `${classOrDegree} ${course}`.toLowerCase();
    return (
      text.includes('ba llb') ||
      text.includes('bba llb') ||
      text.includes('bcom llb') ||
      text.includes('bsc llb') ||
      text.includes('5-year integrated')
    );
  }, [classOrDegree, course]);

  // Postgraduate LLM
  const isLLM = useMemo(() => {
    const text = `${classOrDegree} ${course}`.toLowerCase();
    return text.includes('llm') || text.includes('master of laws');
  }, [classOrDegree, course]);

  const isClass10 = useMemo(() => {
    return educationLevel.toLowerCase().includes('class 10');
  }, [educationLevel]);

  const isDiploma = useMemo(() => {
    return educationLevel.toLowerCase().includes('diploma');
  }, [educationLevel]);

  const isPostgraduate = useMemo(() => {
    const text = educationLevel.toLowerCase();
    return text.includes('postgraduate') || text.includes('master');
  }, [educationLevel]);

  const isDegree = useMemo(() => {
    const text = educationLevel.toLowerCase();
    if (!text || text.includes('postgraduate') || text.includes('master')) return false;
    return text.includes('degree') || text.includes('undergraduate') || text.includes('bachelor');
  }, [educationLevel]);

  const isUniversityLevel = isDegree || isPostgraduate;

  const hasEducationDetails = useMemo(() => {
    return Boolean(educationLevel && (classOrDegree.trim() || isCustomDegree));
  }, [educationLevel, classOrDegree, isCustomDegree]);

  const academicYearOptions = useMemo(() => {
    if (!hasEducationDetails && !academicYear) return [];
    if (academicYear && !ACADEMIC_YEAR_OPTIONS.includes(academicYear)) {
      return [...ACADEMIC_YEAR_OPTIONS, academicYear];
    }
    return ACADEMIC_YEAR_OPTIONS;
  }, [hasEducationDetails, academicYear]);

  const yearOfStudyOptions = useMemo(() => {
    if (!hasEducationDetails && !yearOfStudy) return [];
    let base: string[] = [];
    if (isClass10) {
      base = ['Class 10'];
    } else if (isIntermediate) {
      base = ['1st Year', '2nd Year'];
    } else if (isPostgraduate) {
      base = ['1st Year', '2nd Year'];
    } else if (isDegree) {
      const has4thYear =
        currentBranchObj?.yearsAllowed?.includes('4th Year') ||
        (isBSc && studyType.toLowerCase().includes('research')) ||
        currentCourseObj?.id === 'ug_btech';
      base = has4thYear ? ['1st Year', '2nd Year', '3rd Year', '4th Year'] : ['1st Year', '2nd Year', '3rd Year'];
    } else if (isDiploma) {
      base = ['1st Year', '2nd Year', '3rd Year'];
    } else if (educationLevel) {
      base = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
    }
    if (yearOfStudy && !base.includes(yearOfStudy)) {
      return [...base, yearOfStudy];
    }
    return base;
  }, [hasEducationDetails, educationLevel, isClass10, isIntermediate, isPostgraduate, isDegree, isDiploma, isBSc, studyType, currentBranchObj, currentCourseObj, yearOfStudy]);

  const showSemesterField = isDegree || isPostgraduate || isDiploma;

  const semesterOptions = useMemo(() => {
    if (!showSemesterField) return [];
    if (!hasEducationDetails && !semester) return [];
    const has8Sems =
      !isPostgraduate &&
      !isDiploma &&
      (currentBranchObj?.semestersAllowed?.includes('Sem 8') ||
        (isBSc && studyType.toLowerCase().includes('research')) ||
        currentCourseObj?.id === 'ug_btech' ||
        yearOfStudy === '4th Year');
    const base = isPostgraduate
      ? ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4']
      : has8Sems
        ? ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8']
        : ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'];
    if (semester && !base.includes(semester)) {
      return [...base, semester];
    }
    return base;
  }, [showSemesterField, hasEducationDetails, isPostgraduate, isDiploma, isBSc, studyType, currentBranchObj, currentCourseObj, yearOfStudy, semester]);

  const relevantInterests = useMemo(() => {
    return getRelevantInterestsForText(`${classOrDegree} ${course} ${streamOrGroup} ${specialization} ${educationLevel}`);
  }, [classOrDegree, course, streamOrGroup, specialization, educationLevel]);

  const displayedInterests = useMemo(() => {
    const set = new Set([...relevantInterests, ...selectedInterests]);
    return Array.from(set);
  }, [relevantInterests, selectedInterests]);

  // When education level changes, reset all dependent academic selections to unselected
  const handleLevelChange = (newLevelName: string) => {
    setEducationLevel(newLevelName);
    setBoardOrUniversity('');
    setDegreeState('Telangana');
    setIsCustomUniversity(false);
    setCustomUniversity('');
    setClassOrDegree('');
    setCourse('');
    setStreamOrGroup('');
    setBranchOrCombination('');
    setSpecialization('');
    setStudyType('');
    setAcademicYear('');
    setYearOfStudy('');
    setSemester('');
    setIsCustomDegree(false);
    setIsCustomBranch(false);
    setIsCustomSpec(false);
    setIsCustomStudyType(false);
  };

  const handleDegreeStateChange = (newState: string) => {
    setDegreeState(newState);
    const stateObj = STATE_WISE_DEGREE_UNIVERSITIES.find((s) => s.state === newState);
    if (stateObj && !isCustomUniversity) {
      if (!stateObj.universities.includes(boardOrUniversity)) {
        setBoardOrUniversity('');
      }
    }
  };

  const handleUniversityChange = (univ: string) => {
    if (univ === '__custom__') {
      setIsCustomUniversity(true);
      setBoardOrUniversity('');
      setCustomUniversity('');
      return;
    }
    setIsCustomUniversity(false);
    setBoardOrUniversity(univ);
    setCustomUniversity('');
  };

  const handleBoardChange = (newBoard: string) => {
    setBoardOrUniversity(newBoard);
    if (isIntermediate && branchOrCombination && !isCustomBranch && currentCourseObj) {
      const nextBranches = getIntermediateBranchesForBoard(
        currentCourseObj.id,
        newBoard,
        currentCourseObj.branchesOrGroups
      );
      const stillValid = Boolean(findMatchingBranch(nextBranches, branchOrCombination));
      if (!stillValid) {
        setBranchOrCombination('');
        setStreamOrGroup('');
        setSpecialization('');
        setIsCustomSpec(false);
      }
    }
  };

  const handleCourseChange = (courseTitle: string) => {
    if (courseTitle === '__custom__') {
      setIsCustomDegree(true);
      setClassOrDegree('');
      setCourse('');
      setStreamOrGroup('');
      setBranchOrCombination('');
      setSpecialization('');
      setStudyType('');
      setYearOfStudy('');
      setSemester('');
      setIsCustomBranch(false);
      setIsCustomSpec(false);
      setIsCustomStudyType(false);
      return;
    }
    setIsCustomDegree(false);
    setClassOrDegree(courseTitle);
    setCourse(courseTitle);

    // Reset dependent selections so nothing auto-populates
    setStreamOrGroup('');
    setBranchOrCombination('');
    setSpecialization('');
    setStudyType('');
    setYearOfStudy('');
    setSemester('');
    setIsCustomBranch(false);
    setIsCustomSpec(false);
    setIsCustomStudyType(false);

    // Clear only preset selections that are no longer valid for the new course
    const newRelevant = getRelevantInterestsForText(`${courseTitle} ${educationLevel}`);
    setSelectedInterests((prev) =>
      prev.filter((item) => newRelevant.includes(item) || !ALL_PRESET_INTERESTS.includes(item))
    );
  };

  const handleBranchChange = (branchTitle: string) => {
    if (branchTitle === '__custom__') {
      setIsCustomBranch(true);
      setStreamOrGroup('');
      setBranchOrCombination('');
      setSpecialization('');
      setIsCustomSpec(false);
      return;
    }
    setIsCustomBranch(false);
    setStreamOrGroup(branchTitle);
    setBranchOrCombination(branchTitle);
    setSpecialization('');
    setIsCustomSpec(false);
  };

  const handleSpecChange = (specTitle: string) => {
    if (specTitle === '__custom__') {
      setIsCustomSpec(true);
      if (branchSpecializations.some((s) => s.title === specialization)) {
        setSpecialization('');
      }
      return;
    }
    setIsCustomSpec(false);
    setSpecialization(specTitle);
  };

  const handleStudyTypeChange = (val: string) => {
    if (val === '__custom__') {
      setIsCustomStudyType(true);
      if ((BSC_STUDY_TYPES as readonly string[]).includes(studyType)) {
        setStudyType('');
      }
      return;
    }
    setIsCustomStudyType(false);
    setStudyType(val);
  };

  const parsedAgeCheck = useMemo(() => validateStudentAge(ageInput), [ageInput]);
  const isEnteredMinor = Boolean(parsedAgeCheck.valid && typeof parsedAgeCheck.age === 'number' && parsedAgeCheck.age < 18);

  if (!isOpen) return null;

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const addCustomInterest = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInterest.trim() && !selectedInterests.includes(customInterest.trim())) {
      setSelectedInterests([...selectedInterests, customInterest.trim()]);
      setCustomInterest('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const ageValidation = validateStudentAge(ageInput);
    if (!ageValidation.valid) {
      setAgeError(ageValidation.error || 'Please enter a valid age between 5 and 100.');
      return;
    }
    setAgeError(null);

    const finalPrevQual = is3YearLLB
      ? (isCustomPrevQual ? customPrevQual.trim() : previousQualification) || undefined
      : isLLM
        ? (isCustomCompletedLLB ? customCompletedLLB.trim() : completedLLBQual) || undefined
        : undefined;

    const finalInterStream = is5YearIntegratedLaw
      ? (isCustomInterStream ? customInterStream.trim() : intermediateStream) || undefined
      : undefined;

    const finalLawSpec = isLLM
      ? (isCustomLlmSpec ? customLlmSpec.trim() : llmSpecialization) || undefined
      : undefined;

    const cleanDegree = classOrDegree.trim();
    const cleanBranch = branchOrCombination.trim();
    const cleanSpec = specialization.trim();

    const updatedProfile: StudentProfile = {
      id: initialProfile?.id || `student-${Date.now()}`,
      name: name.trim(),
      age: ageValidation.age,
      educationLevel,
      boardOrUniversity,
      classOrDegree: cleanDegree,
      streamOrGroup: cleanBranch,
      course: cleanDegree,
      branchOrCombination: cleanBranch,
      specialization: isLLM ? (finalLawSpec || cleanSpec) : cleanSpec,
      studyType: isBSc ? (studyType.trim() || undefined) : undefined,
      previousQualification: finalPrevQual,
      intermediateStream: finalInterStream,
      lawSpecialization: finalLawSpec,
      academicYear,
      yearOfStudy,
      semester: showSemesterField ? semester : '',
      interests: selectedInterests,
      careerGoals: careerGoals.trim(),
      email: email.trim(),
      createdAt: initialProfile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSaveProfile(updatedProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="relative w-full max-w-2xl bg-[#E8D5C4] rounded-2xl shadow-2xl border border-[#D5A3AE] overflow-hidden my-auto max-h-[94dvh] flex flex-col">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 bg-[#DFCEBE] border-b border-[#D5A3AE]/50 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-bold shadow-xs shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-[#722F45] font-serif-accent leading-snug">
                {initialProfile ? 'Edit Student Profile' : 'Create Your Student Profile'}
              </h2>
              <p className="text-xs text-[#6C555C] leading-snug">
                Set up your course, subjects, and study goals to get personalized practice and recommendations.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-lg text-[#6C555C] hover:bg-[#D5A3AE]/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5 overflow-y-auto flex-1">
          
          {/* Section: Basic Identity */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C4057] border-b border-[#D5A3AE]/40 pb-1">
              1. Your Details &amp; Contact
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Student Name or Nickname *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul, Ananya, or Nickname"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Age (Years, Optional)
                </label>
                <input
                  type="number"
                  min={5}
                  max={100}
                  step={1}
                  inputMode="numeric"
                  value={ageInput}
                  onChange={(e) => {
                    setAgeInput(e.target.value);
                    if (ageError) setAgeError(null);
                  }}
                  placeholder="e.g. 16 or 20"
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] ${
                    ageError ? 'border-red-500' : 'border-[#D5A3AE]/60'
                  }`}
                />
                {ageError ? (
                  <p className="text-[11px] text-red-700 font-semibold mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{ageError}</span>
                  </p>
                ) : (
                  <p className="text-[10px] text-[#6C555C] mt-1">
                    Age in years only (no date of birth needed).
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEnteredMinor ? 'Optional (not needed for under 18)' : 'student@example.com (Optional)'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>
            </div>

            {isEnteredMinor ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-950">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-emerald-900">
                    Under-18 Privacy Safeguard Active
                  </p>
                  <p className="text-[11px] leading-relaxed text-emerald-900">
                    Using a first name or nickname is recommended, and email is optional. Your name, email, and age stay stored locally in this browser and are not sent to AI mentors or voice coaches.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-[#6C555C]">
                Your profile is saved locally in this browser (no account password required). Email and age are optional and are never sent to AI chat services.
              </p>
            )}
          </div>

          {/* Section: Academic Hierarchy & Qualification */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C4057] border-b border-[#D5A3AE]/40 pb-1">
              2. Education &amp; School / College
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Education Level
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => handleLevelChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                >
                  <option value="" disabled>
                    Select Education Level
                  </option>
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl.id} value={lvl.name}>
                      {lvl.name}
                    </option>
                  ))}
                </select>
              </div>

              {isUniversityLevel ? (
                <div className="space-y-3 sm:col-span-2 bg-[#F9ECE0]/40 p-3.5 rounded-xl border border-[#D5A3AE]/50">
                  <div>
                    <label className="block text-xs font-bold text-[#722F45] mb-1">
                      Degree Affiliating State *
                    </label>
                    <select
                      value={degreeState}
                      disabled={!educationLevel}
                      onChange={(e) => handleDegreeStateChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C]"
                    >
                      <option value="" disabled>Select State</option>
                      {ALL_DEGREE_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#722F45] mb-1">
                      Affiliating University *
                    </label>
                    <select
                      value={isCustomUniversity ? '__custom__' : boardOrUniversity}
                      disabled={!educationLevel || !degreeState}
                      onChange={(e) => handleUniversityChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C]"
                    >
                      <option value="" disabled>Select Affiliating University</option>
                      {degreeState && (
                        <>
                          {STATE_WISE_DEGREE_UNIVERSITIES.find((s) => s.state === degreeState)?.universities.map((u) => (
                            <option key={u} value={u}>{u}</option>
                          ))}
                          <option value="__custom__">Other University (Manual Entry)...</option>
                        </>
                      )}
                    </select>
                    {isCustomUniversity && (
                      <input
                        type="text"
                        value={customUniversity}
                        onChange={(e) => {
                          setCustomUniversity(e.target.value);
                          setBoardOrUniversity(e.target.value);
                        }}
                        placeholder="Enter university name manually"
                        className="w-full mt-2 px-3.5 py-2 rounded-xl border border-[#722F45] bg-white text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                      />
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-[#2D2226] mb-1">
                    {isIntermediate || isClass10 ? 'Board' : 'Board or University'}
                  </label>
                  <select
                    value={boardOrUniversity}
                    disabled={!educationLevel}
                    onChange={(e) => handleBoardChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>
                      {isIntermediate || isClass10 ? 'Select Board' : 'Select Board or University'}
                    </option>
                    {educationLevel && (
                      <>
                        {ALL_BOARDS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                        {boardOrUniversity && !ALL_BOARDS.includes(boardOrUniversity) && (
                          <option value={boardOrUniversity}>{boardOrUniversity}</option>
                        )}
                      </>
                    )}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Class or Degree Program
                </label>
                <select
                  value={isCustomDegree ? '__custom__' : classOrDegree}
                  disabled={!educationLevel}
                  onChange={(e) => handleCourseChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                >
                  <option value="" disabled>
                    Select Course
                  </option>
                  {educationLevel && (
                    <>
                      {levelCourses.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                      <option value="__custom__">Other / Custom Degree...</option>
                    </>
                  )}
                </select>
                {isCustomDegree && (
                  <input
                    type="text"
                    value={classOrDegree}
                    onChange={(e) => {
                      setClassOrDegree(e.target.value);
                      setCourse(e.target.value);
                    }}
                    placeholder="Enter custom degree name"
                    className="w-full mt-1.5 px-3.5 py-2 rounded-xl border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226] focus:outline-none"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Stream, Group, or Branch
                </label>
                <select
                  value={isCustomBranch ? '__custom__' : branchOrCombination}
                  disabled={!hasEducationDetails}
                  onChange={(e) => handleBranchChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                >
                  <option value="" disabled>
                    Select Stream, Group or Branch
                  </option>
                  {hasEducationDetails && (
                    <>
                      {courseBranches.map((b) => (
                        <option key={b.id} value={b.title}>
                          {b.title}
                        </option>
                      ))}
                      <option value="__custom__">Other / Custom Branch...</option>
                    </>
                  )}
                </select>
                {isCustomBranch && (
                  <input
                    type="text"
                    value={branchOrCombination}
                    onChange={(e) => {
                      setBranchOrCombination(e.target.value);
                      setStreamOrGroup(e.target.value);
                    }}
                    placeholder="Enter custom branch/stream"
                    className="w-full mt-1.5 px-3.5 py-2 rounded-xl border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226] focus:outline-none"
                  />
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Specific Subject or Specialization
                </label>
                <select
                  value={isCustomSpec ? '__custom__' : specialization}
                  disabled={!hasEducationDetails || (!branchOrCombination && !isCustomBranch)}
                  onChange={(e) => handleSpecChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                >
                  <option value="" disabled>
                    Select Subject or Specialization
                  </option>
                  {hasEducationDetails && (branchOrCombination || isCustomBranch) && (
                    <>
                      {branchSpecializations.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="__custom__">Other / Custom Specialization...</option>
                    </>
                  )}
                </select>
                {isCustomSpec && (
                  <input
                    type="text"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    placeholder="Enter custom specialization title"
                    className="w-full mt-1.5 px-3.5 py-2 rounded-xl border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226] focus:outline-none"
                  />
                )}
              </div>

              {/* CONDITIONAL LAW FILTERS */}

              {/* Condition 1: 3-Year LLB (After Graduation) -> Show Previous Bachelor's Degree */}
              {is3YearLLB && (
                <div className="sm:col-span-2 p-4 rounded-xl bg-[#FFF9F2] border border-[#722F45]/50 shadow-xs space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-2.5 py-0.5 rounded border border-[#D5A3AE]">
                      Law Student Eligibility
                    </span>
                    <span className="text-xs font-bold text-[#722F45]">
                      3-Year LLB Graduate Entry
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2D2226] mb-1">
                      Previous Bachelor&apos;s Degree / Qualification *
                    </label>
                    <select
                      value={isCustomPrevQual ? '__custom__' : previousQualification}
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setIsCustomPrevQual(true);
                        } else {
                          setIsCustomPrevQual(false);
                          setPreviousQualification(e.target.value);
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                    >
                      <option value="" disabled>
                        Select Previous Bachelor&apos;s Degree
                      </option>
                      {PREVIOUS_BACHELOR_DEGREES.map((deg) => (
                        <option key={deg} value={deg}>
                          {deg}
                        </option>
                      ))}
                      <option value="__custom__">Other Bachelor&apos;s Degree...</option>
                    </select>
                    {isCustomPrevQual && (
                      <input
                        type="text"
                        value={customPrevQual}
                        onChange={(e) => setCustomPrevQual(e.target.value)}
                        placeholder="Enter previous degree name (e.g. B.A. History, B.Tech Civil)"
                        className="w-full mt-2 px-3.5 py-2 rounded-xl border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226] focus:outline-none"
                      />
                    )}
                    <p className="text-[11px] text-[#6C555C] mt-1">
                      The 3-Year LLB degree is pursued following completion of an undergraduate bachelor&apos;s degree in any discipline.
                    </p>
                  </div>
                </div>
              )}

              {/* Condition 2: 5-Year Integrated Law (BA LLB, BBA LLB, BCom LLB, BSc LLB) -> Show Intermediate Stream */}
              {is5YearIntegratedLaw && (
                <div className="sm:col-span-2 p-4 rounded-xl bg-[#FFF9F2] border border-[#722F45]/50 shadow-xs space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-2.5 py-0.5 rounded border border-[#D5A3AE]">
                      Law Student Eligibility
                    </span>
                    <span className="text-xs font-bold text-[#722F45]">
                      5-Year Integrated Law (After Intermediate / +2)
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2D2226] mb-1">
                      Intermediate (+2 / Class 11–12) Stream *
                    </label>
                    <select
                      value={isCustomInterStream ? '__custom__' : intermediateStream}
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setIsCustomInterStream(true);
                        } else {
                          setIsCustomInterStream(false);
                          setIntermediateStream(e.target.value);
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                    >
                      <option value="" disabled>
                        Select Intermediate Stream
                      </option>
                      {INTERMEDIATE_STREAMS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                      <option value="__custom__">Other Intermediate Stream...</option>
                    </select>
                    {isCustomInterStream && (
                      <input
                        type="text"
                        value={customInterStream}
                        onChange={(e) => setCustomInterStream(e.target.value)}
                        placeholder="Enter intermediate stream (e.g. CBSE Commerce, Arts & Humanities)"
                        className="w-full mt-2 px-3.5 py-2 rounded-xl border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226] focus:outline-none"
                      />
                    )}
                    <p className="text-[11px] text-[#6C555C] mt-1">
                      Integrated 5-year law degrees are pursued directly after Class 12 (Intermediate) through national or state law entrance tests.
                    </p>
                  </div>
                </div>
              )}

              {/* Condition 3: Postgraduate LLM -> Show Completed LLB & LLM Specialization */}
              {isLLM && (
                <div className="sm:col-span-2 p-4 rounded-xl bg-[#FFF9F2] border border-[#722F45]/50 shadow-xs space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-2.5 py-0.5 rounded border border-[#D5A3AE]">
                      Postgraduate Law Eligibility
                    </span>
                    <span className="text-xs font-bold text-[#722F45]">
                      Master of Laws (LLM) Candidate
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#2D2226] mb-1">
                        Completed Law Degree (LLB) *
                      </label>
                      <select
                        value={isCustomCompletedLLB ? '__custom__' : completedLLBQual}
                        onChange={(e) => {
                          if (e.target.value === '__custom__') {
                            setIsCustomCompletedLLB(true);
                          } else {
                            setIsCustomCompletedLLB(false);
                            setCompletedLLBQual(e.target.value);
                          }
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                      >
                        <option value="" disabled>
                          Select Completed LLB Degree
                        </option>
                        {COMPLETED_LLB_QUALIFICATIONS.map((ql) => (
                          <option key={ql} value={ql}>
                            {ql}
                          </option>
                        ))}
                        <option value="__custom__">Other Law Degree...</option>
                      </select>
                      {isCustomCompletedLLB && (
                        <input
                          type="text"
                          value={customCompletedLLB}
                          onChange={(e) => setCustomCompletedLLB(e.target.value)}
                          placeholder="Enter completed law degree name"
                          className="w-full mt-2 px-3 py-1.5 rounded-lg border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226]"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#2D2226] mb-1">
                        LLM Specialization Focus *
                      </label>
                      <select
                        value={isCustomLlmSpec ? '__custom__' : llmSpecialization}
                        onChange={(e) => {
                          if (e.target.value === '__custom__') {
                            setIsCustomLlmSpec(true);
                          } else {
                            setIsCustomLlmSpec(false);
                            setLlmSpecialization(e.target.value);
                          }
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                      >
                        <option value="" disabled>
                          Select LLM Specialization
                        </option>
                        {LLM_SPECIALIZATIONS.map((sp) => (
                          <option key={sp} value={sp}>
                            {sp}
                          </option>
                        ))}
                        <option value="__custom__">Other LLM Specialization...</option>
                      </select>
                      {isCustomLlmSpec && (
                        <input
                          type="text"
                          value={customLlmSpec}
                          onChange={(e) => setCustomLlmSpec(e.target.value)}
                          placeholder="Enter LLM specialization title"
                          className="w-full mt-2 px-3 py-1.5 rounded-lg border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226]"
                        />
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6C555C]">
                    Master of Laws candidates must hold a recognized law degree (3-Year or 5-Year LLB).
                  </p>
                </div>
              )}

              {isBSc && (
                <div className="sm:col-span-2 p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/70">
                  <label className="block text-xs font-bold text-[#722F45] mb-1">
                    B.Sc. Degree Track (Undergraduate)
                  </label>
                  <select
                    value={isCustomStudyType ? '__custom__' : studyType}
                    onChange={(e) => handleStudyTypeChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                  >
                    <option value="" disabled>
                      Select Study Track
                    </option>
                    {BSC_STUDY_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                    <option value="__custom__">Other / Custom Study Track...</option>
                  </select>
                  {isCustomStudyType && (
                    <input
                      type="text"
                      value={studyType}
                      onChange={(e) => setStudyType(e.target.value)}
                      placeholder="e.g. B.Sc. Dual Degree / Integrated"
                      className="w-full mt-1.5 px-3 py-1.5 rounded-lg border border-[#722F45] bg-[#FFF9F2] text-xs text-[#2D2226] focus:outline-none"
                    />
                  )}
                  <p className="text-[11px] text-[#6C555C] mt-1">
                    Aligned with UGC / National Education Policy 3-year pass and 4-year Honours tracks.
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#2D2226] mb-1">
                  Academic Year &amp; Year of Study
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={academicYear}
                    disabled={!hasEducationDetails && !academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>
                      Select Academic Year
                    </option>
                    {academicYearOptions.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                  <select
                    value={yearOfStudy}
                    disabled={!hasEducationDetails && !yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/60 bg-white text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>
                      Select Year of Study
                    </option>
                    {yearOfStudyOptions.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {showSemesterField && (
                <div>
                  <label className="block text-xs font-bold text-[#2D2226] mb-1">
                    Semester
                  </label>
                  <select
                    value={semester}
                    disabled={!hasEducationDetails && !semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45] disabled:bg-[#F9ECE0]/70 disabled:text-[#6C555C] disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>
                      Select Semester
                    </option>
                    {semesterOptions.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>
                </div>
              )}

            </div>
          </div>

          {/* Section: Interests & Aspirations */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C4057] border-b border-[#D5A3AE]/40 pb-1">
              3. Interests &amp; Career Goals
            </h3>

            <div>
              <label className="block text-xs font-bold text-[#2D2226] mb-1.5">
                Subjects &amp; Topics You Enjoy
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {displayedInterests.map((item) => {
                  const isChecked = selectedInterests.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => toggleInterest(item)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-[#722F45] text-white shadow-2xs font-semibold'
                          : 'bg-[#FFF9F2] border border-[#D5A3AE]/50 text-[#2D2226] hover:bg-[#D5A3AE]/25'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={customInterest}
                  onChange={(e) => setCustomInterest(e.target.value)}
                  placeholder="Type an interest and click Add..."
                  className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg border border-[#D5A3AE]/60 bg-white text-[#2D2226]"
                />
                <button
                  type="button"
                  onClick={addCustomInterest}
                  className="px-4 py-2 text-xs font-bold bg-[#D5A3AE]/30 hover:bg-[#D5A3AE]/50 text-[#722F45] border border-[#D5A3AE]/60 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  Add
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D2226] mb-1">
                What are your career dreams or goals?
              </label>
              <textarea
                rows={3}
                value={careerGoals}
                onChange={(e) => setCareerGoals(e.target.value)}
                placeholder="e.g. Become a software engineer, doctor, accountant, lawyer, or start my own business..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5A3AE]/60 bg-white text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              />
            </div>

          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#D5A3AE]/40 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <div>
              {initialProfile && (
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-red-300 text-xs font-bold text-red-700 hover:bg-red-50 transition-colors cursor-pointer text-center"
                >
                  Delete My Profile
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl border border-[#D5A3AE]/60 text-xs font-bold text-[#2D2226] hover:bg-[#D5A3AE]/20 transition-colors cursor-pointer text-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save Profile</span>
              </button>
            </div>
          </div>

        </form>

        {/* Delete Profile & Data Choices Modal */}
        {showDeleteModal && (
          <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE] p-4 sm:p-6 max-w-md w-full space-y-4 shadow-2xl my-auto">
              <h3 className="text-lg font-bold text-[#722F45] font-serif-accent">
                {confirmStep ? 'Final Confirmation Required' : 'Delete Profile & Data Choices'}
              </h3>
              
              {!confirmStep ? (
                <>
                  <p className="text-xs text-[#5A454C] leading-relaxed">
                    Choose how you want to handle your personal information and learning progress before deleting your profile.
                  </p>

                  <div className="space-y-3">
                    <label 
                      onClick={() => setDeleteOption('all')}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                        deleteOption === 'all' ? 'border-[#722F45] bg-[#F9ECE0]' : 'border-[#D5A3AE]/60 bg-white'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="deleteOption" 
                        checked={deleteOption === 'all'} 
                        onChange={() => setDeleteOption('all')}
                        className="mt-0.5 accent-[#722F45]"
                      />
                      <div>
                        <span className="font-bold text-xs text-[#722F45] block">Option 1: Delete Everything</span>
                        <span className="text-[11px] text-[#5A454C] block mt-0.5">
                          Delete your student profile, name, email, assessment history, learning progress, saved preferences, and all personal data completely.
                        </span>
                      </div>
                    </label>

                    <label 
                      onClick={() => setDeleteOption('keep_progress')}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                        deleteOption === 'keep_progress' ? 'border-[#722F45] bg-[#F9ECE0]' : 'border-[#D5A3AE]/60 bg-white'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="deleteOption" 
                        checked={deleteOption === 'keep_progress'} 
                        onChange={() => setDeleteOption('keep_progress')}
                        className="mt-0.5 accent-[#722F45]"
                      />
                      <div>
                        <span className="font-bold text-xs text-[#722F45] block">Option 2: Keep Learning Progress (Anonymize)</span>
                        <span className="text-[11px] text-[#5A454C] block mt-0.5">
                          Remove your profile and personal details, but keep your assessment history and learning progress anonymously without identifying you.
                        </span>
                      </div>
                    </label>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowDeleteModal(false)}
                      className="px-4 py-2 rounded-xl border border-[#D5A3AE] text-xs font-bold text-[#2D2226] hover:bg-[#D5A3AE]/20 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmStep(true)}
                      className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold cursor-pointer shadow-xs"
                    >
                      Proceed to Delete
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs text-red-800 font-medium bg-red-50 p-3 rounded-xl border border-red-200 leading-relaxed">
                    Are you absolutely sure? This action cannot be undone. You have selected: <strong className="font-bold">{deleteOption === 'all' ? 'Delete Everything' : 'Keep Learning Progress (Anonymize)'}</strong>.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmStep(false)}
                      className="px-4 py-2 rounded-xl border border-[#D5A3AE] text-xs font-bold text-[#2D2226] hover:bg-[#D5A3AE]/20 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={async () => {
                        setIsDeleting(true);
                        const sid = initialProfile?.id;
                        if (deleteOption === 'all') {
                          storageService.deleteStudentData(sid, 'all');
                          await storageService.deleteServerStudentData(sid);
                        } else {
                          storageService.deleteStudentData(sid, 'keep_progress');
                        }
                        window.location.reload();
                      }}
                      className="px-5 py-2 rounded-xl bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white text-xs font-bold cursor-pointer shadow-md"
                    >
                      {isDeleting ? 'Deleting...' : 'Confirm & Delete'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
