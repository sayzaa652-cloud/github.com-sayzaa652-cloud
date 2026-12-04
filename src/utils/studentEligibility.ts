import { EducationLevelId, StudentProfile } from '../types';

export const COURSE_SECTION_IDS = {
  MPC: 'mpc',
  DIPLOMA: 'diploma',
  LONG_COURSES: 'long_courses',
  CATALOG: 'catalog'
} as const;

export type CourseSectionId = (typeof COURSE_SECTION_IDS)[keyof typeof COURSE_SECTION_IDS];
export type CourseTypeCategory = 'mpc' | 'diploma' | 'long_courses' | 'other';

export type StudentAcademicCategory =
  | 'Intermediate'
  | 'Degree'
  | 'MBA'
  | 'Diploma'
  | 'Incomplete'
  | 'Other';

export type DiplomaBranchKey =
  | 'computer'
  | 'electrical'
  | 'electronics'
  | 'mechanical'
  | 'civil'
  | 'chemical'
  | 'health_pharma'
  | 'agri_biotech'
  | 'vocational_mgmt'
  | 'general_polytechnic';

export interface DiplomaBranchInfo {
  branchKey: DiplomaBranchKey;
  branchLabel: string;
  shortLabel: string;
  rawBranchName: string;
  academicYear: string;
  yearOfStudy: string;
  semester: string;
  yearNumber: 1 | 2 | 3;
  semesterNumber: number | null;
  rigorTier: 'Foundations' | 'Core Applied' | 'Industrial & Practical';
  hasExplicitBranch: boolean;
}

/**
 * Resolves a student's academic category from their existing StudentProfile fields
 * without altering any existing profile schema or eligibility rules.
 */
export function resolveStudentAcademicCategory(
  profile?: StudentProfile | null
): StudentAcademicCategory {
  if (!profile || !profile.educationLevel || !profile.educationLevel.trim()) {
    return 'Incomplete';
  }

  const levelLower = (profile.educationLevel || '').toLowerCase();
  const degreeLower = (profile.classOrDegree || profile.course || '').toLowerCase();
  const streamLower = (profile.branchOrCombination || profile.streamOrGroup || '').toLowerCase();
  const specLower = (profile.specialization || '').toLowerCase();
  const combined = `${levelLower} ${degreeLower} ${streamLower} ${specLower}`;

  // 1. Class 10 / Secondary
  if (levelLower.includes('class 10') || levelLower.includes('secondary')) {
    return 'Other';
  }

  // 2. Diploma / Polytechnic (dedicated student category)
  if (
    levelLower.includes('diploma') ||
    levelLower.includes('polytechnic') ||
    (!levelLower.includes('undergraduate') &&
      !levelLower.includes('postgraduate') &&
      !levelLower.includes('bachelor') &&
      !levelLower.includes('master') &&
      /\b(polytechnic|dmlt|d\.?\s*pharm)\b/.test(combined))
  ) {
    return 'Diploma';
  }

  // 3. Intermediate (Class 11–12)
  if (
    levelLower.includes('intermediate') ||
    levelLower.includes('11') ||
    levelLower.includes('12') ||
    (!degreeLower &&
      (streamLower.includes('mpc') ||
        streamLower.includes('bipc') ||
        streamLower.includes('mbipc') ||
        streamLower.includes('mec') ||
        streamLower.includes('cec') ||
        streamLower.includes('hec')))
  ) {
    return 'Intermediate';
  }

  // 4. MBA (must be checked before Degree so "BBA" doesn't collide, and separate from non-MBA PG)
  if (
    /\bmba\b/.test(combined) ||
    combined.includes('master of business administration')
  ) {
    return 'MBA';
  }

  // 5. Non-MBA Postgraduate / Master's
  if (levelLower.includes('postgraduate') || levelLower.includes('master')) {
    return 'Other';
  }

  // 6. Undergraduate / Degree
  if (
    levelLower.includes('undergraduate') ||
    levelLower.includes('bachelor') ||
    levelLower.includes('degree') ||
    /\b(bba|b\.?com|bca|b\.?sc|b\.?tech|b\.?e|b\.?a|llb|b\.?pharm|b\.?des|b\.?arch|mbbs|bds|bams|bhms|bpt)\b/.test(
      combined
    )
  ) {
    return 'Degree';
  }

  return 'Other';
}

function cleanBranchTitle(raw?: string): string {
  if (!raw) return '';
  return raw.replace(/^\d+\.\s*/, '').trim();
}

export function resolveDiplomaBranchInfo(
  profile?: StudentProfile | null
): DiplomaBranchInfo {
  const rawSpec = cleanBranchTitle(profile?.specialization);
  const rawBranch = cleanBranchTitle(profile?.branchOrCombination || profile?.streamOrGroup);
  const rawCourse = cleanBranchTitle(profile?.classOrDegree || profile?.course);

  const combined = `${rawSpec} ${rawBranch} ${rawCourse}`.toLowerCase();
  const hasExplicitBranch = Boolean(rawSpec || rawCourse || rawBranch);

  let branchKey: DiplomaBranchKey = 'general_polytechnic';
  let branchLabel = 'Polytechnic Core (General Engineering & Applied)';
  let shortLabel = 'Polytechnic Core';

  if (
    /\b(computer|cse|cs|it|information technology|software|ai|artificial intelligence|machine learning|data science|cyber|cloud|iot|internet of things|blockchain|networking|computer applications)\b/.test(
      combined
    )
  ) {
    branchKey = 'computer';
    branchLabel = rawSpec || 'Computer & IT Engineering';
    shortLabel = 'Computer Engineering';
  } else if (
    /\b(eee|electrical|power|instrumentation)\b/.test(combined) &&
    !combined.includes('electronics and communication') &&
    !combined.includes('vlsi') &&
    !combined.includes('embedded')
  ) {
    branchKey = 'electrical';
    branchLabel = rawSpec || 'Electrical Engineering';
    shortLabel = 'Electrical Engineering';
  } else if (
    /\b(ece|electronics|vlsi|embedded|digital electronics|telecommunication|telecom)\b/.test(
      combined
    )
  ) {
    branchKey = 'electronics';
    branchLabel = rawSpec || 'Electronics & Communication Engineering';
    shortLabel = 'Electronics Engineering';
  } else if (
    /\b(mechanical|mech|automobile|automotive|aerospace|aeronautical|mechatronics|robotics|automation|industrial|production|manufacturing|marine)\b/.test(
      combined
    )
  ) {
    branchKey = 'mechanical';
    branchLabel = rawSpec || 'Mechanical & Allied Engineering';
    shortLabel = 'Mechanical Engineering';
  } else if (
    /\b(civil|structural|environmental|architecture|architectural|mining|survey)\b/.test(
      combined
    )
  ) {
    branchKey = 'civil';
    branchLabel = rawSpec || 'Civil & Allied Engineering';
    shortLabel = 'Civil Engineering';
  } else if (
    /\b(chemical|metallurg|petroleum|food tech|textile tech)\b/.test(combined)
  ) {
    branchKey = 'chemical';
    branchLabel = rawSpec || 'Chemical & Process Engineering';
    shortLabel = 'Chemical Engineering';
  } else if (
    /\b(mlt|dmlt|medical|imaging|radiology|operation theatre|anaesthesia|dialysis|physiotherapy|pharmacy|d\.?\s*pharm|nursing|emergency medical|optometry|allied health)\b/.test(
      combined
    )
  ) {
    branchKey = 'health_pharma';
    branchLabel = rawSpec || 'Paramedical, Pharmacy & Allied Health';
    shortLabel = 'Health & Pharmacy';
  } else if (
    /\b(agriculture|agri|biotech|biotechnology)\b/.test(combined)
  ) {
    branchKey = 'agri_biotech';
    branchLabel = rawSpec || 'Agriculture & Biotechnology';
    shortLabel = 'Agri & Biotech';
  } else if (
    /\b(business administration|hotel|tourism|logistics|supply chain|fashion|textile|vocational|accounting)\b/.test(
      combined
    )
  ) {
    branchKey = 'vocational_mgmt';
    branchLabel = rawSpec || 'Business, Hospitality & Vocational';
    shortLabel = 'Vocational & Business';
  } else if (rawSpec) {
    branchLabel = rawSpec;
    shortLabel = rawSpec.slice(0, 28);
  } else if (rawCourse) {
    branchLabel = rawCourse;
    shortLabel = rawCourse.slice(0, 28);
  }

  const yearRaw = (profile?.yearOfStudy || '').toLowerCase();
  const semRaw = (profile?.semester || '').toLowerCase();
  const semMatch = semRaw.match(/(\d+)/);
  const semesterNumber = semMatch ? Math.min(6, Math.max(1, parseInt(semMatch[1], 10))) : null;

  let yearNumber: 1 | 2 | 3 = 1;
  if (
    yearRaw.includes('3') ||
    yearRaw.includes('third') ||
    (semesterNumber !== null && semesterNumber >= 5)
  ) {
    yearNumber = 3;
  } else if (
    yearRaw.includes('2') ||
    yearRaw.includes('second') ||
    (semesterNumber !== null && semesterNumber >= 3)
  ) {
    yearNumber = 2;
  }

  const rigorTier: DiplomaBranchInfo['rigorTier'] =
    yearNumber === 1
      ? 'Foundations'
      : yearNumber === 2
      ? 'Core Applied'
      : 'Industrial & Practical';

  return {
    branchKey,
    branchLabel,
    shortLabel,
    rawBranchName: rawSpec || rawCourse || rawBranch || '',
    academicYear: profile?.academicYear || '',
    yearOfStudy: profile?.yearOfStudy || `${yearNumber === 1 ? '1st' : yearNumber === 2 ? '2nd' : '3rd'} Year`,
    semester: profile?.semester || (semesterNumber ? `Semester ${semesterNumber}` : ''),
    yearNumber,
    semesterNumber,
    rigorTier,
    hasExplicitBranch
  };
}

export type DegreeCatalogKey = 'bba' | 'bcom' | 'bca' | 'ba' | 'bsc' | 'btech' | 'mba';

/**
 * Maps a Degree/MBA course ID, title, or StudentProfile to the DEGREE_CATALOG key.
 */
export function resolveDegreeCatalogKey(
  profile?: StudentProfile | null,
  courseId?: string,
  courseTitle?: string
): DegreeCatalogKey {
  const matchCandidate = (text: string): DegreeCatalogKey | null => {
    const lower = text.toLowerCase().trim();
    if (!lower) return null;
    if (/\bmba\b/.test(lower) || lower.includes('master of business administration')) {
      return 'mba';
    }
    if (
      /\b(b\.?tech|btech|b\.?e\.?)\b/.test(lower) ||
      lower.includes('engineering') ||
      lower.includes('ug_btech')
    ) {
      return 'btech';
    }
    if (lower.includes('b.com') || lower.includes('bcom') || lower.includes('commerce')) {
      return 'bcom';
    }
    if (lower.includes('bca') || lower.includes('computer application')) {
      return 'bca';
    }
    if (lower.includes('bba') || lower.includes('business administration')) {
      return 'bba';
    }
    if (
      lower.includes('b.sc') ||
      lower.includes('bsc') ||
      lower.includes('bachelor of science') ||
      lower.includes('medical') ||
      lower.includes('nursing') ||
      lower.includes('pharm')
    ) {
      return 'bsc';
    }
    if (
      /\bba\b/.test(lower) ||
      lower.includes('b.a.') ||
      lower.includes('bachelor of arts') ||
      lower.includes('humanities') ||
      lower.includes('llb') ||
      lower.includes('law')
    ) {
      return 'ba';
    }
    if (lower.includes('management')) {
      return 'bba';
    }
    if (lower.includes('science')) {
      return 'bsc';
    }
    if (lower.includes('arts')) {
      return 'ba';
    }
    return null;
  };

  return (
    matchCandidate(`${courseId || ''} ${courseTitle || ''}`) ||
    matchCandidate(`${profile?.classOrDegree || ''} ${profile?.course || ''}`) ||
    matchCandidate(profile?.specialization || '') ||
    'bba'
  );
}

export function resolveDegreeYearIndex(yearOfStudy?: string): number {
  const raw = (yearOfStudy || '').toLowerCase();
  if (raw.includes('3') || raw.includes('third') || raw.includes('4') || raw.includes('fourth')) {
    return 2;
  }
  if (raw.includes('2') || raw.includes('second')) {
    return 1;
  }
  return 0;
}

export function resolveDegreeSemesterIndex(
  semester?: string,
  yearOfStudy?: string,
  maxSemesters = 6
): number {
  const semRaw = (semester || '').toLowerCase().trim();
  const semMatch = semRaw.match(/(\d+)/);
  if (semMatch) {
    const semNum = parseInt(semMatch[1], 10);
    if (!Number.isNaN(semNum) && semNum >= 1) {
      return Math.min(semNum - 1, Math.max(0, maxSemesters - 1));
    }
  }
  const yrRaw = (yearOfStudy || '').toLowerCase().trim();
  let yrOffset = 0;
  if (yrRaw.includes('4') || yrRaw.includes('fourth')) yrOffset = 6;
  else if (yrRaw.includes('3') || yrRaw.includes('third')) yrOffset = 4;
  else if (yrRaw.includes('2') || yrRaw.includes('second')) yrOffset = 2;
  return Math.min(yrOffset, Math.max(0, maxSemesters - 1));
}

export function resolveCourseTypeFromEducationLevelId(
  levelId?: EducationLevelId | string | null
): CourseTypeCategory {
  if (levelId === 'intermediate') return 'mpc';
  if (levelId === 'diploma') return 'diploma';
  if (levelId === 'undergraduate' || levelId === COURSE_SECTION_IDS.LONG_COURSES) {
    return 'long_courses';
  }
  return 'other';
}

export function resolveSectionIdFromView(
  activeSectionView: 'mpcHub' | 'degreeHub' | 'catalog',
  selectedLevelId?: EducationLevelId | string | null
): CourseSectionId {
  if (activeSectionView === 'mpcHub') return COURSE_SECTION_IDS.MPC;
  if (activeSectionView === 'degreeHub') return COURSE_SECTION_IDS.LONG_COURSES;
  if (selectedLevelId === 'intermediate') return COURSE_SECTION_IDS.MPC;
  if (selectedLevelId === 'diploma') return COURSE_SECTION_IDS.DIPLOMA;
  return COURSE_SECTION_IDS.CATALOG;
}

export function resolveCourseTypeFromSectionView(
  activeSectionView: 'mpcHub' | 'degreeHub' | 'catalog',
  selectedLevelId?: EducationLevelId | string | null
): CourseTypeCategory {
  if (activeSectionView === 'mpcHub') return 'mpc';
  if (activeSectionView === 'degreeHub') return 'long_courses';
  return resolveCourseTypeFromEducationLevelId(selectedLevelId);
}

/**
 * Strict visibility guard: Books must ONLY render inside the Long Courses section
 * (`sectionId === 'long_courses'` AND `courseType === 'long_courses'`).
 * Never displays Books in MPC (`intermediate` / `mpcHub`) or Diploma (`diploma`).
 */
export function isCourseEligibleForBooks(params: {
  sectionId?: CourseSectionId | string | null;
  courseType?: CourseTypeCategory | null;
  educationLevelId?: EducationLevelId | string | null;
  courseId?: string | null;
}): boolean {
  if (params.sectionId !== COURSE_SECTION_IDS.LONG_COURSES) return false;
  if (params.courseType !== 'long_courses') return false;
  if (params.educationLevelId && params.educationLevelId !== 'undergraduate') return false;

  const cid = (params.courseId || '').trim().toLowerCase();
  if (
    cid.startsWith('inter_') ||
    cid.startsWith('dip_') ||
    cid.startsWith('diploma_') ||
    cid.startsWith('class_10')
  ) {
    return false;
  }

  return true;
}

export function isLongCourseAssessmentLevel(
  educationLevel?: string | null,
  courseOrGroup?: string | null
): boolean {
  const lvl = (educationLevel || '').toLowerCase();
  const grp = (courseOrGroup || '').toLowerCase();
  if (
    lvl.includes('intermediate') ||
    lvl.includes('11') ||
    lvl.includes('12') ||
    lvl.includes('class 10') ||
    lvl.includes('diploma') ||
    lvl.includes('polytechnic') ||
    /\b(mpc|bipc|mbipc|mec|cec|hec)\b/.test(grp) ||
    grp.includes('diploma') ||
    grp.includes('polytechnic')
  ) {
    return false;
  }
  return lvl.includes('undergraduate') || lvl.includes('degree') || lvl.includes('bachelor');
}
