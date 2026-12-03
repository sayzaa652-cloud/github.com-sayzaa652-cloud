import { StudentProfile } from '../types';
import { EDUCATION_LEVELS } from '../data/educationData';
import {
  normalizeSemesterKey,
  resolveUniversitySyllabus,
  UniversitySubjectEntry,
} from '../data/universitySyllabusCatalog';
import {
  detectSpecificLanguageName,
  ExamDateSource,
  ExamSubjectEntry,
  ExamTopicItem,
  extractSlashElectiveOptions,
  inferSubjectType,
  isGenericSecondLanguageEntry,
  normalizeSubjectToken,
} from './examCountdownPlanner';

export interface SyncAcademicSubjectsInput {
  profile: StudentProfile | null;
  studentSyllabi?: any[];
  studentDegreeSubjects?: any[];
  plannerCourses?: Array<{ id: string; name: string; code?: string; semester?: string }>;
  examAssignments?: Array<{
    id: string;
    title: string;
    courseId: string;
    dueDate: string;
    priority?: 'High' | 'Medium' | 'Low';
  }>;
  secondLanguage?: string;
  selectedElectives?: string[];
  existingSubjects?: ExamSubjectEntry[];
}

export interface SyncAcademicSubjectsResult {
  syncedSubjects: ExamSubjectEntry[];
  sourceSummary: string[];
  missingSecondLanguage: boolean;
  electiveChoicesNeeded: Array<{ subjectId: string; rawTitle: string; options: string[] }>;
}

function resolveCourseIdFromProfile(profile: StudentProfile | null): string {
  if (!profile) return '';
  const target = `${profile.classOrDegree || ''} ${profile.course || ''}`.trim().toLowerCase();
  if (!target) return '';

  const ugLevel = EDUCATION_LEVELS.find((l) => l.id === 'undergraduate');
  const courses = ugLevel?.qualifications.flatMap((q) => q.courses) || [];
  const exact = courses.find(
    (c) =>
      c.title.toLowerCase() === target ||
      c.id.toLowerCase() === target ||
      target.includes(c.title.toLowerCase().split('(')[0].trim())
  );
  if (exact) return exact.id;

  if (/\bb\.?\s*com\b/i.test(target)) return 'ug_bcom';
  if (/\bbba\b/i.test(target)) return 'ug_bba';
  if (/\bbca\b/i.test(target)) return 'ug_bca';
  if (/\bb\.?\s*sc\b/i.test(target)) return 'ug_bsc';
  if (/\bb\.?\s*tech\b|\bb\.?\s*e\b/i.test(target)) return 'ug_btech';
  if (/\bb\.?\s*a\b/i.test(target) && !/\bbba\b|\bbca\b/i.test(target)) return 'ug_ba';
  return '';
}

function unitsToTopics(
  units: Array<{ unitNumber?: number; title?: string; topics?: string[] }> | undefined,
  subjectId: string
): ExamTopicItem[] {
  if (!Array.isArray(units) || units.length === 0) return [];
  const topics: ExamTopicItem[] = [];
  units.forEach((u, uIdx) => {
    const unitTitle = String(u?.title || '').trim();
    const unitNum = u?.unitNumber ?? uIdx + 1;
    const subTopics = Array.isArray(u?.topics)
      ? u.topics.map((t) => String(t || '').trim()).filter(Boolean)
      : [];

    if (unitTitle) {
      const displayTitle =
        subTopics.length > 0 && subTopics.length <= 4
          ? `${unitTitle} (${subTopics.join(', ')})`
          : unitTitle;
      topics.push({
        id: `syl_${subjectId}_u${unitNum}_${uIdx}`,
        title: displayTitle,
        completed: false,
        unitNumber: unitNum,
        source: 'syllabus',
      });
    } else {
      subTopics.forEach((st, stIdx) => {
        topics.push({
          id: `syl_${subjectId}_u${unitNum}_t${stIdx}`,
          title: st,
          completed: false,
          unitNumber: unitNum,
          source: 'syllabus',
        });
      });
    }
  });
  return topics;
}

export function buildSyncedStudentSubjects(
  input: SyncAcademicSubjectsInput
): SyncAcademicSubjectsResult {
  const {
    profile,
    studentSyllabi = [],
    studentDegreeSubjects = [],
    plannerCourses = [],
    examAssignments = [],
    existingSubjects = [],
  } = input;

  const secondLang = (input.secondLanguage || profile?.secondLanguage || '').trim();
  const chosenElectives = input.selectedElectives || profile?.selectedElectives || [];
  const existingByNormName = new Map<string, ExamSubjectEntry>(
    existingSubjects.map((s) => [normalizeSubjectToken(s.subjectName), s])
  );

  const sourceSummary: string[] = [];
  const rawEntries: Array<{
    id: string;
    subjectName: string;
    paperCode?: string;
    categoryLabel?: string;
    topics: ExamTopicItem[];
    examDate?: string;
    examDateSource?: ExamDateSource;
    syllabusSourceLabel: string;
  }> = [];

  const profileUni = (profile?.boardOrUniversity || '').trim();
  const profileState = (profile?.state || '').trim();
  const profileSem = (profile?.semester || '').trim();
  const normProfileSem = profileSem ? normalizeSemesterKey(profileSem) : '';
  const courseId = resolveCourseIdFromProfile(profile);

  // 1. Verified University Syllabus (strictly matching student's university, course, branch, spec, semester)
  if (profileUni && courseId && profileSem) {
    const resolved = resolveUniversitySyllabus({
      stateName: profileState,
      universityName: profileUni,
      courseId,
      branchTitle: profile?.branchOrCombination || profile?.streamOrGroup || '',
      specTitle: profile?.specialization || 'General',
      semesterLabel: profileSem,
    });

    if (resolved.isPreloadedOfficial && resolved.subjects.length > 0) {
      sourceSummary.push(
        `Verified syllabus (${resolved.universityMatchedName}, ${normProfileSem})`
      );
      resolved.subjects.forEach((subj: UniversitySubjectEntry) => {
        rawEntries.push({
          id: `sync_${subj.id}`,
          subjectName: subj.subjectName,
          paperCode: subj.paperCode,
          categoryLabel: subj.categoryLabel,
          topics: unitsToTopics(subj.units, subj.id),
          syllabusSourceLabel: `${resolved.universityMatchedName} (${normProfileSem})`,
        });
      });
    }
  }

  // 2. Student-added / customized Degree Subjects matching student's university & semester
  if (studentDegreeSubjects.length > 0) {
    const matchingCustom = studentDegreeSubjects.filter((s) => {
      if (profileUni && s.university) {
        const sUni = String(s.university).toLowerCase();
        const pUni = profileUni.toLowerCase();
        if (!sUni.includes(pUni) && !pUni.includes(sUni)) return false;
      }
      if (normProfileSem && s.semester) {
        if (normalizeSemesterKey(String(s.semester)) !== normProfileSem) return false;
      }
      if (courseId && s.courseId && String(s.courseId) !== courseId) {
        return false;
      }
      return Boolean(s.subjectName);
    });

    if (matchingCustom.length > 0) {
      sourceSummary.push(`${matchingCustom.length} custom syllabus subject(s)`);
      matchingCustom.forEach((s) => {
        const norm = normalizeSubjectToken(String(s.subjectName));
        const existingIdx = rawEntries.findIndex(
          (e) => normalizeSubjectToken(e.subjectName) === norm
        );
        const mappedTopics = unitsToTopics(s.units, String(s.id));
        if (existingIdx >= 0) {
          if (mappedTopics.length > 0) {
            rawEntries[existingIdx].topics = mappedTopics;
          }
        } else {
          rawEntries.push({
            id: `sync_deg_${s.id}`,
            subjectName: String(s.subjectName).trim(),
            paperCode: s.paperCode,
            categoryLabel: s.categoryLabel,
            topics: mappedTopics,
            syllabusSourceLabel: 'Student Degree Vault',
          });
        }
      });
    }
  }

  // 3. Student-uploaded Syllabi (matching semester/university if set)
  if (studentSyllabi.length > 0) {
    const matchingSyllabi = studentSyllabi.filter((syl) => {
      if (normProfileSem && syl.semester) {
        if (normalizeSemesterKey(String(syl.semester)) !== normProfileSem) return false;
      }
      if (profileUni && syl.university) {
        const sUni = String(syl.university).toLowerCase();
        const pUni = profileUni.toLowerCase();
        if (sUni !== 'custom university' && !sUni.includes(pUni) && !pUni.includes(sUni)) {
          return false;
        }
      }
      return Boolean(syl.subjectName);
    });

    if (matchingSyllabi.length > 0) {
      sourceSummary.push(`${matchingSyllabi.length} uploaded syllabus file(s)`);
      matchingSyllabi.forEach((syl) => {
        const norm = normalizeSubjectToken(String(syl.subjectName));
        const existingIdx = rawEntries.findIndex(
          (e) => normalizeSubjectToken(e.subjectName) === norm
        );
        const mappedTopics = unitsToTopics(syl.extractedUnits, String(syl.id));
        if (existingIdx >= 0) {
          if (mappedTopics.length > 0) {
            rawEntries[existingIdx].topics = mappedTopics;
          }
        } else {
          rawEntries.push({
            id: `sync_syl_${syl.id}`,
            subjectName: String(syl.subjectName).trim(),
            topics: mappedTopics,
            syllabusSourceLabel: syl.fileName || 'Uploaded Syllabus',
          });
        }
      });
    }
  }

  // 4. Study Planet Courses (if not already present) & Exam Assignments
  const examByCourseId = new Map<string, (typeof examAssignments)[number]>();
  examAssignments.forEach((ex) => {
    if (ex.courseId && ex.courseId !== 'none') {
      examByCourseId.set(ex.courseId, ex);
    }
  });

  if (plannerCourses.length > 0) {
    plannerCourses.forEach((c) => {
      if (!c.name?.trim()) return;
      const matchingExam = examByCourseId.get(c.id);
      const norm = normalizeSubjectToken(c.name);
      const existingIdx = rawEntries.findIndex(
        (e) => normalizeSubjectToken(e.subjectName) === norm
      );
      if (existingIdx >= 0) {
        if (matchingExam?.dueDate && !rawEntries[existingIdx].examDate) {
          rawEntries[existingIdx].examDate = matchingExam.dueDate;
          rawEntries[existingIdx].examDateSource = 'student_entered';
        }
      } else {
        rawEntries.push({
          id: `sync_sp_${c.id}`,
          subjectName: c.name.trim(),
          paperCode: c.code?.trim(),
          topics: [],
          examDate: matchingExam?.dueDate || '',
          examDateSource: matchingExam?.dueDate ? 'student_entered' : undefined,
          syllabusSourceLabel: 'Study Planet Subjects',
        });
      }
    });
    sourceSummary.push('Study Planet Subjects');
  }

  // Also check examAssignments whose title names a subject directly
  examAssignments.forEach((ex) => {
    if (!ex.dueDate) return;
    const normTitle = normalizeSubjectToken(ex.title);
    const match = rawEntries.find((e) => {
      const normSubj = normalizeSubjectToken(e.subjectName);
      return normTitle.includes(normSubj) || normSubj.includes(normTitle);
    });
    if (match && !match.examDate) {
      match.examDate = ex.dueDate;
      match.examDateSource = 'student_entered';
    }
  });

  // 5. Resolve Second Language & Selected Electives strictly
  let missingSecondLanguage = false;
  const electiveChoicesNeeded: Array<{ subjectId: string; rawTitle: string; options: string[] }> = [];
  const finalSubjects: ExamSubjectEntry[] = [];
  const seenFinalNorm = new Set<string>();

  rawEntries.forEach((entry) => {
    let resolvedName = entry.subjectName;
    let isLang = false;
    let isElec = false;

    if (isGenericSecondLanguageEntry(resolvedName)) {
      isLang = true;
      if (secondLang === 'Not Applicable / Exempt') {
        return; // Skip exempted second language
      }
      if (secondLang) {
        resolvedName = `Second Language: ${secondLang}`;
      } else {
        missingSecondLanguage = true;
      }
    } else {
      const specificLang = detectSpecificLanguageName(resolvedName);
      if (specificLang) {
        isLang = true;
        if (secondLang === 'Not Applicable / Exempt') {
          return;
        }
        if (secondLang && specificLang.toLowerCase() !== secondLang.toLowerCase()) {
          return; // Never include unselected language
        }
      }
    }

    const slashElectives = extractSlashElectiveOptions(resolvedName);
    if (slashElectives && slashElectives.length >= 2) {
      isElec = true;
      const matchedChoice = slashElectives.find((opt) =>
        chosenElectives.some(
          (sel) =>
            normalizeSubjectToken(sel) === normalizeSubjectToken(opt) ||
            normalizeSubjectToken(opt).includes(normalizeSubjectToken(sel))
        )
      );
      if (matchedChoice) {
        resolvedName = matchedChoice;
      } else {
        electiveChoicesNeeded.push({
          subjectId: entry.id,
          rawTitle: resolvedName,
          options: slashElectives,
        });
      }
    }

    const normFinal = normalizeSubjectToken(resolvedName);
    if (seenFinalNorm.has(normFinal)) return;
    seenFinalNorm.add(normFinal);

    // Preserve any existing exam dates, weak flags, or completed topic checkmarks
    const prev =
      existingByNormName.get(normFinal) ||
      existingByNormName.get(normalizeSubjectToken(entry.subjectName));

    const prevCompletedByTitle = new Map<string, boolean>(
      (prev?.topics || []).map((t) => [t.title.toLowerCase(), t.completed])
    );

    const mergedTopics: ExamTopicItem[] =
      entry.topics.length > 0
        ? entry.topics.map((t) => ({
            ...t,
            completed: prevCompletedByTitle.get(t.title.toLowerCase()) ?? t.completed,
          }))
        : prev?.topics || [];

    finalSubjects.push({
      id: prev?.id || entry.id,
      subjectName: resolvedName,
      examDate: prev?.examDate || entry.examDate || '',
      examDateSource:
        prev?.examDateSource ||
        entry.examDateSource ||
        (prev?.examDate || entry.examDate ? 'student_entered' : undefined),
      examTime: prev?.examTime || '',
      paperOrNotes: prev?.paperOrNotes || entry.categoryLabel || '',
      paperCode: prev?.paperCode || entry.paperCode || '',
      priority: prev?.priority || 'Medium',
      subjectType: prev?.subjectType || inferSubjectType(resolvedName),
      isWeak: prev?.isWeak || false,
      isLanguageSubject: isLang,
      isElectiveSubject: isElec,
      syllabusSourceLabel: entry.syllabusSourceLabel,
      topics: mergedTopics,
    });
  });

  // Also keep any manual subjects the user explicitly added in the Exam Planner that weren't in rawEntries
  existingSubjects.forEach((prev) => {
    const normPrev = normalizeSubjectToken(prev.subjectName);
    if (seenFinalNorm.has(normPrev)) return;
    // Skip generic placeholder if resolved above
    if (isGenericSecondLanguageEntry(prev.subjectName) && secondLang) return;
    const specLang = detectSpecificLanguageName(prev.subjectName);
    if (specLang && secondLang && specLang.toLowerCase() !== secondLang.toLowerCase()) return;
    seenFinalNorm.add(normPrev);
    finalSubjects.push({
      ...prev,
      subjectType: prev.subjectType || inferSubjectType(prev.subjectName),
    });
  });

  return {
    syncedSubjects: finalSubjects,
    sourceSummary,
    missingSecondLanguage,
    electiveChoicesNeeded,
  };
}
