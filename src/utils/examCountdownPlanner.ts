export type ExamDateSource = 'official_timetable' | 'student_entered' | 'suggested_study';

export type SubjectCategoryType =
  | 'Theory'
  | 'Numerical / Practical'
  | 'Language'
  | 'Computer Application';

export type ActivityStatus = 'pending' | 'completed' | 'postponed' | 'missed';

export type DayTypeBadge =
  | 'Normal Study Day'
  | 'Revision Day'
  | 'Mock Test Day'
  | 'Day Before Exam'
  | 'Exam Day';

export interface ExamTopicItem {
  id: string;
  title: string;
  completed: boolean;
  priority?: 'High' | 'Normal';
  unitNumber?: number;
  isWeak?: boolean;
  source?: 'syllabus' | 'student_added';
}

export interface ExamSubjectEntry {
  id: string;
  subjectName: string;
  examDate: string; // YYYY-MM-DD or '' if unclear/not yet entered
  examDateSource?: ExamDateSource;
  examTime?: string;
  paperOrNotes?: string;
  paperCode?: string;
  priority?: 'High' | 'Medium' | 'Low';
  subjectType?: SubjectCategoryType;
  isWeak?: boolean;
  isLanguageSubject?: boolean;
  isElectiveSubject?: boolean;
  syllabusSourceLabel?: string;
  topics: ExamTopicItem[];
}

export type RevisionActivityType =
  | 'Topic Completion'
  | 'Revision'
  | 'Practice Questions'
  | 'Mock Test'
  | 'Break';

export interface DailyRevisionActivity {
  id: string;
  type: RevisionActivityType;
  subjectId: string;
  subjectName: string;
  topicId?: string;
  topicTitle?: string;
  label: string;
  completed: boolean;
  status?: ActivityStatus;
  isDeleted?: boolean;
  isBreak?: boolean;
  isOptional?: boolean;
  durationMinutes: number;
  startTime?: string;
  endTime?: string;
  studyFocusTips?: string[];
}

export interface DailyRevisionBlock {
  dayNumber: number;
  dateKey: string; // YYYY-MM-DD
  weekdayName?: string;
  dayType?: DayTypeBadge;
  phaseLabel: string;
  focusSubjectId: string;
  focusSubjectName: string;
  dailyTargetSummary: string;
  examsOnThisDay: string[];
  examTomorrowAlert: string[];
  totalPlannedMinutes?: number;
  activities: DailyRevisionActivity[];
}

export interface AcademicSnapshotInfo {
  course?: string;
  university?: string;
  college?: string;
  academicYear?: string;
  yearOfStudy?: string;
  semester?: string;
  specialization?: string;
}

export interface ExamCountdownPlanState {
  planTitle: string;
  boardOrSystem: string;
  collegeName?: string;
  secondLanguage?: string;
  selectedElectives?: string[];
  academicSnapshot?: AcademicSnapshotInfo;
  uploadedFileName?: string;
  datesUnclear: boolean;
  clarificationNote?: string;
  preparationDaysOverride: number | null;
  dailyStudyHours: number; // e.g. 5 hours per day available
  preferredStartTime: string; // e.g. "09:00 AM"
  preferredEndTime: string; // e.g. "03:00 PM"
  subjects: ExamSubjectEntry[];
  roadmapDays: DailyRevisionBlock[];
  lastGeneratedAt: string | null;
}

export interface ExamGapInfo {
  subjectId: string;
  subjectName: string;
  examDate: string;
  examDateSource: ExamDateSource;
  priority: 'High' | 'Medium' | 'Low';
  subjectType: SubjectCategoryType;
  daysUntilExam: number | null;
  gapDaysFromPreviousExam: number | null;
  pendingTopicsCount: number;
  totalTopicsCount: number;
  completionPercent: number;
}

export interface RoadmapValidationIssue {
  id: string;
  severity: 'error' | 'warning';
  code:
    | 'missing_second_language'
    | 'unselected_language'
    | 'unselected_elective'
    | 'missing_syllabus'
    | 'topic_not_in_syllabus'
    | 'invalid_subject_mapping'
    | 'duplicate_exam'
    | 'exam_date_collision'
    | 'missing_exam_date'
    | 'invalid_date_or_weekday'
    | 'overlapping_sessions'
    | 'heavy_task_on_exam_day'
    | 'heavy_topic_day_before_exam'
    | 'post_exam_task'
    | 'excessive_repetition'
    | 'unrealistic_workload'
    | 'past_exam_date';
  message: string;
  subjectId?: string;
  dateKey?: string;
  autoFixed?: boolean;
}

export interface RoadmapValidationReport {
  isValid: boolean;
  canDisplayRoadmap: boolean;
  errors: RoadmapValidationIssue[];
  warnings: RoadmapValidationIssue[];
  needsSecondLanguage: boolean;
  unselectedElectiveSubjects: ExamSubjectEntry[];
  subjectsMissingSyllabus: ExamSubjectEntry[];
  subjectsMissingDates: ExamSubjectEntry[];
}

export interface RoadmapProgressStats {
  completedCount: number;
  pendingCount: number;
  postponedCount: number;
  missedCount: number;
  deletedCount: number;
  duplicateExcludedCount: number;
  activeTotalCount: number;
  overallPercent: number;
}

export const COMMON_SECOND_LANGUAGES = [
  'Telugu',
  'Hindi',
  'Sanskrit',
  'Urdu',
  'Arabic',
  'Tamil',
  'Kannada',
  'Malayalam',
  'Marathi',
  'French',
  'German',
  'Not Applicable / Exempt',
] as const;

export const DEFAULT_ROADMAP_HORIZON_DAYS = 20;

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return null;
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
    return null;
  }
  return dt;
}

export function getWeekdayName(dateKey: string): string {
  const dt = parseDateKey(dateKey);
  if (!dt) return '';
  return dt.toLocaleDateString('en-US', { weekday: 'long' });
}

export function diffCalendarDays(fromDateKey: string, toDateKey: string): number | null {
  const a = parseDateKey(fromDateKey);
  const b = parseDateKey(toDateKey);
  if (!a || !b) return null;
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / (1000 * 60 * 60 * 24));
}

export function addDaysToDateKey(dateKey: string, offsetDays: number): string {
  const base = parseDateKey(dateKey) ?? new Date();
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offsetDays);
  return getLocalDateKey(next);
}

export function formatReadableDate(dateKey: string): string {
  const dt = parseDateKey(dateKey);
  if (!dt) return dateKey || 'Date not set';
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function createEmptyExamCountdownState(): ExamCountdownPlanState {
  return {
    planTitle: '',
    boardOrSystem: '',
    collegeName: '',
    secondLanguage: '',
    selectedElectives: [],
    uploadedFileName: '',
    datesUnclear: false,
    clarificationNote: '',
    preparationDaysOverride: null,
    dailyStudyHours: 5,
    preferredStartTime: '09:00 AM',
    preferredEndTime: '03:00 PM',
    subjects: [],
    roadmapDays: [],
    lastGeneratedAt: null,
  };
}

export function normalizeSubjectToken(name: string): string {
  return (name || '')
    .toLowerCase()
    .replace(/\b(paper|core|part|unit|semester|sem)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const SPECIFIC_SECOND_LANGUAGE_NAMES = [
  'telugu',
  'hindi',
  'sanskrit',
  'urdu',
  'arabic',
  'tamil',
  'kannada',
  'malayalam',
  'marathi',
  'bengali',
  'punjabi',
  'gujarati',
  'odia',
  'french',
  'german',
  'spanish',
];

export function isGenericSecondLanguageEntry(subjectName: string): boolean {
  const lower = (subjectName || '').toLowerCase();
  if (!lower.includes('second language') && !lower.includes('core lang ii') && !lower.includes('lang ii')) {
    return false;
  }
  // If it contains multiple language options separated by slash, or has no specific language name
  if (lower.includes('/')) return true;
  const matchedSpecific = SPECIFIC_SECOND_LANGUAGE_NAMES.filter((lang) =>
    new RegExp(`\\b${lang}\\b`, 'i').test(lower)
  );
  return matchedSpecific.length !== 1;
}

export function detectSpecificLanguageName(subjectName: string): string | null {
  const lower = (subjectName || '').toLowerCase();
  if (isGenericSecondLanguageEntry(subjectName)) return null;
  if (/\benglish\b/i.test(lower) && !lower.includes('second language')) {
    return null; // English is First Language / AECC
  }
  const matched = SPECIFIC_SECOND_LANGUAGE_NAMES.filter((lang) =>
    new RegExp(`\\b${lang}\\b`, 'i').test(lower)
  );
  if (matched.length === 1) {
    return matched[0].charAt(0).toUpperCase() + matched[0].slice(1);
  }
  return null;
}

export function extractSlashElectiveOptions(subjectName: string): string[] | null {
  const raw = (subjectName || '').trim();
  if (!raw.includes('/')) return null;
  if (isGenericSecondLanguageEntry(raw)) return null;

  const isElectiveLike =
    /\b(ge|dse|sec|aecc|elective|optional|specialization|choice|or)\b/i.test(raw) ||
    raw.split('/').length >= 2;
  if (!isElectiveLike) return null;

  // Strip prefix like "GE:" or "SEC-1:" or "DSE Specialization:"
  const colonIdx = raw.indexOf(':');
  const prefix = colonIdx > 0 && colonIdx < 28 ? raw.slice(0, colonIdx).trim() : '';
  const body = colonIdx > 0 && colonIdx < 28 ? raw.slice(colonIdx + 1).trim() : raw;
  const parts = body
    .split('/')
    .map((p) => p.replace(/^\(|\)$/g, '').trim())
    .filter((p) => p.length >= 3);

  if (parts.length < 2) return null;
  // Avoid false positives for combined titles like "Income Tax / GST" if clearly a single paper
  if (/^(dse|ge|sec|aecc|elective|mdc|vac)/i.test(prefix) || /\b(elective|specialization)\b/i.test(raw)) {
    return parts.map((p) => (prefix ? `${prefix}: ${p}` : p));
  }
  return null;
}

export function inferSubjectType(subjectName: string): SubjectCategoryType {
  const lower = (subjectName || '').toLowerCase();

  // Language subjects
  if (
    /\b(english|telugu|hindi|sanskrit|urdu|arabic|french|german|tamil|kannada|malayalam|marathi|bengali|second language|literature|communication skills|verbal)\b/i.test(
      lower
    ) &&
    !/\b(programming|computer|c language|python|java)\b/i.test(lower)
  ) {
    return 'Language';
  }

  // Computer Application subjects
  if (
    /\b(computer|programming|python|java|c\+\+|c language|sql|dbms|database|web|html|css|javascript|software|data structure|algorithm|operating system|network|cloud|ai|artificial intelligence|machine learning|tally|erp|excel|spreadsheet|cyber|informatics|mis|it tools|linux|office automation|digital)\b/i.test(
      lower
    ) &&
    !/\b(digital marketing)\b/i.test(lower)
  ) {
    return 'Computer Application';
  }

  // Numerical & Practical subjects
  if (
    /\b(account|accounting|accountancy|costing|tax|taxation|gst|tds|finance|financial|statistics|stat|math|mathematics|calculus|algebra|geometry|trigonometry|physics|chemistry|econometrics|quantitative|numerical|operations research|mechanics|thermodynamics|circuit|electronics|auditing|corporate acc|management acc)\b/i.test(
      lower
    )
  ) {
    return 'Numerical / Practical';
  }

  return 'Theory';
}

export function getSubjectStudyTips(
  subjectType: SubjectCategoryType,
  activityType: RevisionActivityType
): string[] {
  if (activityType === 'Break') {
    return ['Step away from screens, hydrate, and stretch before the next study block.'];
  }

  switch (subjectType) {
    case 'Numerical / Practical':
      if (activityType === 'Revision') {
        return [
          'Revise key formulas, adjustments, and accounting/math rules.',
          'Review mistakes from previously solved numerical problems.',
        ];
      }
      if (activityType === 'Practice Questions' || activityType === 'Mock Test') {
        return [
          'Solve step-by-step numerical & practical problems under timed conditions.',
          'Check intermediate working notes, units, and calculation accuracy.',
        ];
      }
      return [
        'Understand underlying formulas, derivations, and format rules.',
        'Solve 4–5 graded step-by-step numericals from this unit.',
        'Note common calculation mistakes for quick pre-exam review.',
      ];

    case 'Language':
      if (activityType === 'Revision') {
        return [
          'Revise grammar rules, key vocabulary, and prescribed prose/poetry summaries.',
          'Review essay/letter formats and literary context notes.',
        ];
      }
      if (activityType === 'Practice Questions' || activityType === 'Mock Test') {
        return [
          'Practise reading comprehension passages and grammar exercises.',
          'Write timed structured composition / translation responses.',
        ];
      }
      return [
        'Study prescribed literature / prose concepts and author themes.',
        'Practise grammar structures, vocabulary usage, and writing format.',
      ];

    case 'Computer Application':
      if (activityType === 'Revision') {
        return [
          'Revise core theoretical definitions, architecture diagrams, and syntax.',
          'Review common runtime/logic bugs and practical lab outputs.',
        ];
      }
      if (activityType === 'Practice Questions' || activityType === 'Mock Test') {
        return [
          'Write and trace code / SQL queries / software workflows cleanly.',
          'Answer theory + practical viva/application exam questions.',
        ];
      }
      return [
        'Understand theoretical concepts alongside syntax or software workflow.',
        'Execute hands-on programming, query, or software lab exercises.',
        'Practise output tracing and subject-related exam questions.',
      ];

    case 'Theory':
    default:
      if (activityType === 'Revision') {
        return [
          'Revise key definitions, sections, and crisp short notes.',
          'Use active recall to reproduce unit headings and frameworks.',
        ];
      }
      if (activityType === 'Practice Questions' || activityType === 'Mock Test') {
        return [
          'Practise structured long-answer and short-answer exam questions.',
          'Include relevant definitions, headings, and real examples.',
        ];
      }
      return [
        'Understand core concepts and read through the unit systematically.',
        'Summarise the unit into concise bulleted short notes and definitions.',
        'Practise likely short and long exam questions for this unit.',
      ];
  }
}

export function computeExamCountdownAndGaps(
  subjects: ExamSubjectEntry[],
  todayKey = getLocalDateKey()
): {
  orderedSubjects: ExamGapInfo[];
  daysUntilFirstExam: number | null;
  daysUntilLastExam: number | null;
  hasAllValidDates: boolean;
  hasAnyValidDate: boolean;
} {
  const validWithIndex = subjects.map((s, idx) => {
    const daysUntil = s.examDate ? diffCalendarDays(todayKey, s.examDate) : null;
    return { subject: s, idx, daysUntil };
  });

  const sorted = [...validWithIndex].sort((a, b) => {
    if (a.subject.examDate && b.subject.examDate) {
      return a.subject.examDate.localeCompare(b.subject.examDate);
    }
    if (a.subject.examDate) return -1;
    if (b.subject.examDate) return 1;
    return a.idx - b.idx;
  });

  let previousValidDate: string | null = null;
  const orderedSubjects: ExamGapInfo[] = sorted.map(({ subject, daysUntil }) => {
    let gapDaysFromPreviousExam: number | null = null;
    if (subject.examDate && previousValidDate) {
      const diff = diffCalendarDays(previousValidDate, subject.examDate);
      gapDaysFromPreviousExam = diff !== null ? Math.max(0, diff - 1) : null;
    }
    if (subject.examDate) {
      previousValidDate = subject.examDate;
    }
    const pendingTopicsCount = subject.topics.filter((t) => !t.completed).length;
    const totalTopicsCount = subject.topics.length;
    const completedCount = totalTopicsCount - pendingTopicsCount;
    const completionPercent = totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;

    return {
      subjectId: subject.id,
      subjectName: subject.subjectName,
      examDate: subject.examDate,
      examDateSource: subject.examDateSource || (subject.examDate ? 'student_entered' : 'suggested_study'),
      priority: subject.priority || (subject.isWeak ? 'High' : 'Medium'),
      subjectType: subject.subjectType || inferSubjectType(subject.subjectName),
      daysUntilExam: daysUntil,
      gapDaysFromPreviousExam,
      pendingTopicsCount,
      totalTopicsCount,
      completionPercent,
    };
  });

  const futureOrToday = orderedSubjects
    .map((o) => o.daysUntilExam)
    .filter((d): d is number => d !== null && d >= 0);

  const hasAnyValidDate = orderedSubjects.some((o) => o.daysUntilExam !== null);
  const hasAllValidDates =
    orderedSubjects.length > 0 && orderedSubjects.every((o) => o.daysUntilExam !== null);

  return {
    orderedSubjects,
    daysUntilFirstExam: futureOrToday.length > 0 ? Math.min(...futureOrToday) : null,
    daysUntilLastExam: futureOrToday.length > 0 ? Math.max(...futureOrToday) : null,
    hasAllValidDates,
    hasAnyValidDate,
  };
}

export function parseTimeToMinutes(timeStr: string): number {
  if (!timeStr) return 9 * 60;
  const clean = timeStr.trim().toUpperCase();
  const match = clean.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
  if (!match) return 9 * 60;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const ampm = match[3];
  if (ampm === 'PM' && hours < 12) hours += 12;
  if (ampm === 'AM' && hours === 12) hours = 0;
  if (hours > 23 || mins > 59) return 9 * 60;
  return hours * 60 + mins;
}

export function parseExamStartMinutes(examTime?: string): number | null {
  if (!examTime || !examTime.trim()) return null;
  const firstSegment = examTime.split(/-|to/i)[0]?.trim() || '';
  const match = firstSegment.toUpperCase().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const ampm = match[3];
  if (ampm === 'PM' && hours < 12) hours += 12;
  if (ampm === 'AM' && hours === 12) hours = 0;
  if (hours > 23 || mins > 59) return null;
  return hours * 60 + mins;
}

export function formatMinutesToTime(totalMins: number): string {
  const normalized = ((totalMins % (24 * 60)) + (24 * 60)) % (24 * 60);
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  let h12 = hours24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${ampm}`;
}

/**
 * Rebuilds clean non-overlapping sequential start/end times for active tasks on a single day,
 * keeping explicit Break gaps between study sessions.
 */
export function normalizeDayTimeline(
  activities: DailyRevisionActivity[],
  preferredStartTime = '09:00 AM'
): DailyRevisionActivity[] {
  let cursorMins = parseTimeToMinutes(preferredStartTime);
  return activities.map((act) => {
    if (act.isDeleted) return act;
    const dur = Math.max(10, act.durationMinutes || 30);
    const startTime = formatMinutesToTime(cursorMins);
    cursorMins += dur;
    const endTime = formatMinutesToTime(cursorMins);
    if (!act.isBreak && act.type !== 'Break') {
      cursorMins += 10; // 10 min recovery break between sessions
    }
    return {
      ...act,
      startTime,
      endTime,
    };
  });
}

export function computeRoadmapProgress(
  roadmapDays: DailyRevisionBlock[],
  todayKey = getLocalDateKey()
): RoadmapProgressStats {
  let completedCount = 0;
  let pendingCount = 0;
  let postponedCount = 0;
  let missedCount = 0;
  let deletedCount = 0;
  let duplicateExcludedCount = 0;

  const seenKeys = new Set<string>();

  roadmapDays.forEach((day) => {
    day.activities.forEach((act) => {
      if (act.isBreak || act.type === 'Break') return;
      if (act.isDeleted) {
        deletedCount++;
        return;
      }
      const dedupeKey = `${day.dateKey}::${act.subjectId}::${act.type}::${act.topicId || act.label.trim().toLowerCase()}`;
      if (seenKeys.has(dedupeKey)) {
        duplicateExcludedCount++;
        return;
      }
      seenKeys.add(dedupeKey);

      const effectiveStatus: ActivityStatus =
        act.completed || act.status === 'completed'
          ? 'completed'
          : act.status === 'postponed'
          ? 'postponed'
          : day.dateKey < todayKey
          ? 'missed'
          : 'pending';

      if (effectiveStatus === 'completed') completedCount++;
      else if (effectiveStatus === 'postponed') postponedCount++;
      else if (effectiveStatus === 'missed') missedCount++;
      else pendingCount++;
    });
  });

  const activeTotalCount = completedCount + pendingCount + postponedCount + missedCount;
  const overallPercent = activeTotalCount > 0 ? Math.round((completedCount / activeTotalCount) * 100) : 0;

  return {
    completedCount,
    pendingCount,
    postponedCount,
    missedCount,
    deletedCount,
    duplicateExcludedCount,
    activeTotalCount,
    overallPercent,
  };
}

export function getActivityEffectiveStatus(
  act: DailyRevisionActivity,
  dateKey: string,
  todayKey = getLocalDateKey()
): ActivityStatus {
  if (act.completed || act.status === 'completed') return 'completed';
  if (act.status === 'postponed') return 'postponed';
  if (dateKey < todayKey) return 'missed';
  return 'pending';
}

export function validateRevisionRoadmap(
  planState: ExamCountdownPlanState,
  todayKey = getLocalDateKey()
): RoadmapValidationReport {
  const errors: RoadmapValidationIssue[] = [];
  const warnings: RoadmapValidationIssue[] = [];

  const subjects = planState.subjects || [];
  const secondLanguage = (planState.secondLanguage || '').trim();
  const subjectsById = new Map(subjects.map((s) => [s.id, s]));

  // 1. Check Second Language selection & unselected languages
  const hasGenericSecondLang = subjects.some((s) => isGenericSecondLanguageEntry(s.subjectName));
  const needsSecondLanguage =
    hasGenericSecondLang && !secondLanguage;

  if (needsSecondLanguage) {
    errors.push({
      id: 'val_missing_second_lang',
      severity: 'error',
      code: 'missing_second_language',
      message:
        'Second language is not selected yet. Choose your exact second language so unselected languages are never scheduled.',
    });
  }

  if (secondLanguage && secondLanguage !== 'Not Applicable / Exempt') {
    subjects.forEach((s) => {
      if (isGenericSecondLanguageEntry(s.subjectName)) {
        errors.push({
          id: `val_generic_lang_${s.id}`,
          severity: 'error',
          code: 'unselected_language',
          subjectId: s.id,
          message: `"${s.subjectName}" includes unselected language options. Replace it with only your selected second language (${secondLanguage}).`,
        });
      } else {
        const detectedLang = detectSpecificLanguageName(s.subjectName);
        if (detectedLang && detectedLang.toLowerCase() !== secondLanguage.toLowerCase()) {
          errors.push({
            id: `val_wrong_lang_${s.id}`,
            severity: 'error',
            code: 'unselected_language',
            subjectId: s.id,
            message: `"${s.subjectName}" does not match your selected second language (${secondLanguage}). Remove unselected language subjects.`,
          });
        }
      }
    });
  } else if (secondLanguage === 'Not Applicable / Exempt') {
    subjects.forEach((s) => {
      if (isGenericSecondLanguageEntry(s.subjectName) || detectSpecificLanguageName(s.subjectName)) {
        warnings.push({
          id: `val_exempt_lang_${s.id}`,
          severity: 'warning',
          code: 'unselected_language',
          subjectId: s.id,
          message: `"${s.subjectName}" is in your exam list while Second Language is marked Exempt.`,
        });
      }
    });
  }

  // 2. Unchosen slash-separated elective check
  const unselectedElectiveSubjects: ExamSubjectEntry[] = [];
  subjects.forEach((s) => {
    const opts = extractSlashElectiveOptions(s.subjectName);
    if (opts && opts.length >= 2) {
      unselectedElectiveSubjects.push(s);
      warnings.push({
        id: `val_elective_${s.id}`,
        severity: 'warning',
        code: 'unselected_elective',
        subjectId: s.id,
        message: `"${s.subjectName}" contains multiple elective choices. Select your exact elective paper so unchosen options aren't scheduled.`,
      });
    }
  });

  // 3. Duplicate examinations & exam date collisions & date validity
  const seenSubjectNames = new Map<string, ExamSubjectEntry>();
  const seenPaperCodes = new Map<string, ExamSubjectEntry>();
  const examsOnDate = new Map<string, ExamSubjectEntry[]>();
  const subjectsMissingSyllabus: ExamSubjectEntry[] = [];
  const subjectsMissingDates: ExamSubjectEntry[] = [];

  subjects.forEach((s) => {
    const normName = normalizeSubjectToken(s.subjectName);
    if (normName && seenSubjectNames.has(normName)) {
      errors.push({
        id: `val_dup_subj_${s.id}`,
        severity: 'error',
        code: 'duplicate_exam',
        subjectId: s.id,
        message: `Duplicate exam entry detected for "${s.subjectName}". Remove the duplicate entry.`,
      });
    } else if (normName) {
      seenSubjectNames.set(normName, s);
    }

    const cleanCode = (s.paperCode || '').trim().toLowerCase();
    if (cleanCode && seenPaperCodes.has(cleanCode)) {
      warnings.push({
        id: `val_dup_code_${s.id}`,
        severity: 'warning',
        code: 'duplicate_exam',
        subjectId: s.id,
        message: `Duplicate paper code "${s.paperCode}" found on "${s.subjectName}".`,
      });
    } else if (cleanCode) {
      seenPaperCodes.set(cleanCode, s);
    }

    if (s.topics.length === 0) {
      subjectsMissingSyllabus.push(s);
      warnings.push({
        id: `val_missing_syl_${s.id}`,
        severity: 'warning',
        code: 'missing_syllabus',
        subjectId: s.id,
        message: `"${s.subjectName}" has no syllabus units/topics yet. Add your real syllabus topics instead of relying on generic sessions.`,
      });
    }

    if (!s.examDate) {
      subjectsMissingDates.push(s);
      warnings.push({
        id: `val_missing_date_${s.id}`,
        severity: 'warning',
        code: 'missing_exam_date',
        subjectId: s.id,
        message: `"${s.subjectName}" has no official or entered exam date yet.`,
      });
    } else {
      const parsed = parseDateKey(s.examDate);
      if (!parsed) {
        errors.push({
          id: `val_bad_date_${s.id}`,
          severity: 'error',
          code: 'invalid_date_or_weekday',
          subjectId: s.id,
          dateKey: s.examDate,
          message: `Invalid calendar date "${s.examDate}" on "${s.subjectName}".`,
        });
      } else {
        const diff = diffCalendarDays(todayKey, s.examDate);
        if (diff !== null && diff < 0) {
          warnings.push({
            id: `val_past_exam_${s.id}`,
            severity: 'warning',
            code: 'past_exam_date',
            subjectId: s.id,
            dateKey: s.examDate,
            message: `"${s.subjectName}" exam date (${formatReadableDate(s.examDate)}) has already passed.`,
          });
        }
        const list = examsOnDate.get(s.examDate) ?? [];
        list.push(s);
        examsOnDate.set(s.examDate, list);
      }
    }
  });

  examsOnDate.forEach((list, dateKey) => {
    if (list.length > 1) {
      // Check if times collide or both unknown
      const times = list.map((s) => (s.examTime || '').trim().toLowerCase());
      const hasSameTime = times.some((t, i) => t && times.indexOf(t) !== i);
      warnings.push({
        id: `val_collision_${dateKey}`,
        severity: hasSameTime ? 'warning' : 'warning',
        code: 'exam_date_collision',
        dateKey,
        message: `${list.length} exams scheduled on ${formatReadableDate(dateKey)} (${list.map((s) => s.subjectName).join(' & ')}). Verify exam timings for conflicts.`,
      });
    }
  });

  // 4. Validate Roadmap Days (if generated)
  const topicCompletionCounts = new Map<string, number>();
  const maxDailyMinsAllowed = Math.min(720, Math.max(120, (planState.dailyStudyHours || 5) * 60 + 30));

  (planState.roadmapDays || []).forEach((day) => {
    const parsedDay = parseDateKey(day.dateKey);
    if (!parsedDay) {
      errors.push({
        id: `val_day_date_${day.dayNumber}`,
        severity: 'error',
        code: 'invalid_date_or_weekday',
        dateKey: day.dateKey,
        message: `Day ${day.dayNumber} has an invalid calendar date "${day.dateKey}".`,
      });
    } else if (day.weekdayName) {
      const actualWeekday = getWeekdayName(day.dateKey);
      if (actualWeekday && day.weekdayName.toLowerCase() !== actualWeekday.toLowerCase()) {
        errors.push({
          id: `val_weekday_${day.dayNumber}`,
          severity: 'error',
          code: 'invalid_date_or_weekday',
          dateKey: day.dateKey,
          message: `Day ${day.dayNumber} weekday label (${day.weekdayName}) does not match ${actualWeekday} for ${day.dateKey}.`,
        });
      }
    }

    const activeActs = day.activities.filter((a) => !a.isDeleted && !a.isBreak && a.type !== 'Break');
    let dayTotalMins = 0;

    // Check overlaps
    const intervals: Array<{ start: number; end: number; act: DailyRevisionActivity }> = [];

    activeActs.forEach((act) => {
      dayTotalMins += act.durationMinutes || 0;
      const subj = subjectsById.get(act.subjectId);

      if (!subj) {
        errors.push({
          id: `val_orphan_act_${act.id}`,
          severity: 'error',
          code: 'invalid_subject_mapping',
          dateKey: day.dateKey,
          message: `Activity "${act.label}" on Day ${day.dayNumber} references an unmapped or removed subject (${act.subjectName}).`,
        });
      } else {
        // Post-exam task check
        if (subj.examDate && day.dateKey > subj.examDate) {
          errors.push({
            id: `val_post_exam_${act.id}`,
            severity: 'error',
            code: 'post_exam_task',
            subjectId: subj.id,
            dateKey: day.dateKey,
            message: `"${subj.subjectName}" has a session on ${formatReadableDate(day.dateKey)}, which is AFTER its exam on ${formatReadableDate(subj.examDate)}.`,
          });
        }

        // Topic belongs to syllabus check
        if (act.topicId && subj.topics.length > 0 && !subj.topics.some((t) => t.id === act.topicId)) {
          warnings.push({
            id: `val_topic_missing_${act.id}`,
            severity: 'warning',
            code: 'topic_not_in_syllabus',
            subjectId: subj.id,
            dateKey: day.dateKey,
            message: `Task "${act.label}" on Day ${day.dayNumber} references a topic no longer in "${subj.subjectName}" syllabus.`,
          });
        }

        // Track topic completion repetition
        if (act.type === 'Topic Completion' && act.topicId) {
          const key = `${subj.id}::${act.topicId}`;
          const nextCnt = (topicCompletionCounts.get(key) || 0) + 1;
          topicCompletionCounts.set(key, nextCnt);
          if (nextCnt > 1) {
            warnings.push({
              id: `val_repeat_${act.id}`,
              severity: 'warning',
              code: 'excessive_repetition',
              subjectId: subj.id,
              dateKey: day.dateKey,
              message: `Topic "${act.topicTitle || act.label}" is scheduled multiple times for initial Topic Completion.`,
            });
          }
        }
      }

      // Exam-day heavy task check
      if (day.examsOnThisDay.length > 0) {
        if (act.type === 'Mock Test' || act.type === 'Topic Completion' || act.durationMinutes > 50) {
          errors.push({
            id: `val_exam_heavy_${act.id}`,
            severity: 'error',
            code: 'heavy_task_on_exam_day',
            dateKey: day.dateKey,
            message: `Exam Day (${formatReadableDate(day.dateKey)}) has a heavy "${act.type}" (${act.durationMinutes}m) session. Exam days allow only optional short revision.`,
          });
        }
      }

      // Day before exam heavy new topic check
      if (day.examTomorrowAlert.length > 0 && act.type === 'Topic Completion') {
        warnings.push({
          id: `val_eve_heavy_${act.id}`,
          severity: 'warning',
          code: 'heavy_topic_day_before_exam',
          dateKey: day.dateKey,
          message: `Day before exam (${formatReadableDate(day.dateKey)}) schedules heavy new Topic Completion instead of quick revision/short notes.`,
        });
      }

      if (act.startTime && act.endTime) {
        const sM = parseTimeToMinutes(act.startTime);
        const eM = parseTimeToMinutes(act.endTime);
        if (eM > sM) {
          intervals.push({ start: sM, end: eM, act });
        }
      }
    });

    // Check overlapping intervals
    intervals.sort((a, b) => a.start - b.start);
    for (let i = 1; i < intervals.length; i++) {
      if (intervals[i].start < intervals[i - 1].end) {
        errors.push({
          id: `val_overlap_${day.dayNumber}_${i}`,
          severity: 'error',
          code: 'overlapping_sessions',
          dateKey: day.dateKey,
          message: `Day ${day.dayNumber} has overlapping time slots (${intervals[i - 1].act.startTime}-${intervals[i - 1].act.endTime} and ${intervals[i].act.startTime}-${intervals[i].act.endTime}).`,
        });
      }
    }

    // Unrealistic daily workload check
    if (day.examsOnThisDay.length === 0 && dayTotalMins > maxDailyMinsAllowed) {
      warnings.push({
        id: `val_workload_${day.dayNumber}`,
        severity: 'warning',
        code: 'unrealistic_workload',
        dateKey: day.dateKey,
        message: `Day ${day.dayNumber} schedules ${Math.round((dayTotalMins / 60) * 10) / 10}h, exceeding your ${planState.dailyStudyHours}h daily target.`,
      });
    }
  });

  return {
    isValid: errors.length === 0,
    canDisplayRoadmap: errors.length === 0,
    errors,
    warnings,
    needsSecondLanguage,
    unselectedElectiveSubjects,
    subjectsMissingSyllabus,
    subjectsMissingDates,
  };
}

export interface ExamRoadmapGenerationOptions {
  existingRoadmapDays?: DailyRevisionBlock[];
  secondLanguage?: string;
  selectedElectives?: string[];
  preserveCompletedTasks?: boolean;
}

/**
 * Generates an adaptive, syllabus-faithful, exam-day-safe Revision Roadmap.
 * - Strictly excludes study sessions for a subject after its exam date.
 * - Exam Days allow only optional short pre-exam revision (never mocks or heavy topic completion).
 * - Day Before Exam allows only quick revision, definitions, short notes, and past-exam questions.
 * - Preserves completed tasks from existingRoadmapDays when regenerating and continues from pending topics.
 * - Never invents fictional subjects, dates, or topics.
 */
export function generateExamRevisionRoadmap(
  subjects: ExamSubjectEntry[],
  preparationDaysOverride: number | null,
  dailyStudyHours = 5,
  preferredStartTime = '09:00 AM',
  todayKey = getLocalDateKey(),
  options?: ExamRoadmapGenerationOptions
): {
  roadmapDays: DailyRevisionBlock[];
  totalPlannedDays: number;
  needsPrepDaysInput: boolean;
  needsSecondLanguageInput?: boolean;
  needsSyllabusInput?: boolean;
} {
  if (subjects.length === 0) {
    return { roadmapDays: [], totalPlannedDays: 0, needsPrepDaysInput: false };
  }

  // Filter out unselected generic language entries if secondLanguage was explicitly marked exempt
  const effectiveSecondLang = (options?.secondLanguage || '').trim();
  const activeSubjects = subjects.filter((s) => {
    if (effectiveSecondLang === 'Not Applicable / Exempt') {
      if (isGenericSecondLanguageEntry(s.subjectName) || detectSpecificLanguageName(s.subjectName)) {
        return false;
      }
    }
    return true;
  });

  if (activeSubjects.length === 0) {
    return { roadmapDays: [], totalPlannedDays: 0, needsPrepDaysInput: false };
  }

  const hasGenericSecondLang = activeSubjects.some((s) => isGenericSecondLanguageEntry(s.subjectName));
  if (hasGenericSecondLang && !effectiveSecondLang) {
    return {
      roadmapDays: [],
      totalPlannedDays: 0,
      needsPrepDaysInput: false,
      needsSecondLanguageInput: true,
    };
  }

  const { orderedSubjects } = computeExamCountdownAndGaps(activeSubjects, todayKey);
  const subjectById = new Map(activeSubjects.map((s) => [s.id, s]));

  // Check if any subjects have actual topics/units
  const totalDefinedTopics = activeSubjects.reduce((acc, s) => acc + s.topics.length, 0);
  if (totalDefinedTopics === 0) {
    return {
      roadmapDays: [],
      totalPlannedDays: 0,
      needsPrepDaysInput: false,
      needsSyllabusInput: true,
    };
  }

  // Collect preserved completed tasks if regenerating
  const preserveCompleted = options?.preserveCompletedTasks !== false;
  const preservedCompletedByDate = new Map<string, DailyRevisionActivity[]>();
  const completedTopicIdsFromRoadmap = new Set<string>();

  if (preserveCompleted && Array.isArray(options?.existingRoadmapDays)) {
    options!.existingRoadmapDays.forEach((day) => {
      const dayPreserved: DailyRevisionActivity[] = [];
      day.activities.forEach((act) => {
        if (act.isDeleted || act.isBreak || act.type === 'Break') return;
        const isDone = act.completed || act.status === 'completed';
        if (!isDone) return;
        const subj = subjectById.get(act.subjectId);
        if (!subj) return;
        // Never keep a completed task dated after the subject's updated exam date
        if (subj.examDate && day.dateKey > subj.examDate) return;
        dayPreserved.push({
          ...act,
          completed: true,
          status: 'completed',
        });
        if (act.topicId) {
          completedTopicIdsFromRoadmap.add(`${subj.id}::${act.topicId}`);
        }
      });
      if (dayPreserved.length > 0) {
        preservedCompletedByDate.set(day.dateKey, dayPreserved);
      }
    });
  }

  // Determine exact planning horizon
  const upcomingDatedSubjects = orderedSubjects.filter(
    (s) => s.daysUntilExam !== null && s.daysUntilExam >= 0
  );
  const allDatesArePast =
    orderedSubjects.length > 0 &&
    orderedSubjects.every((s) => s.daysUntilExam !== null && s.daysUntilExam < 0);

  if (allDatesArePast && (!preparationDaysOverride || preparationDaysOverride <= 0)) {
    return { roadmapDays: [], totalPlannedDays: 0, needsPrepDaysInput: false };
  }

  let totalDays = DEFAULT_ROADMAP_HORIZON_DAYS;
  if (preparationDaysOverride && preparationDaysOverride > 0) {
    totalDays = Math.min(180, Math.max(1, Math.round(preparationDaysOverride)));
  } else if (upcomingDatedSubjects.length > 0) {
    const maxOffset = Math.max(...upcomingDatedSubjects.map((s) => s.daysUntilExam!));
    const hasUndated = orderedSubjects.some((s) => s.daysUntilExam === null);
    totalDays = hasUndated
      ? Math.min(180, Math.max(DEFAULT_ROADMAP_HORIZON_DAYS, maxOffset + 1))
      : Math.min(180, Math.max(1, maxOffset + 1));
  } else {
    totalDays = DEFAULT_ROADMAP_HORIZON_DAYS;
  }

  // Build pending topic queue strictly from actual syllabus topics (never invent fake topics!)
  interface PendingTopicSlot {
    subjectId: string;
    subjectName: string;
    subjectType: SubjectCategoryType;
    topicId: string;
    topicTitle: string;
    deadlineDayIndex: number; // Day index of the exam (or last day if undated)
    priorityWeight: number;
    isWeak: boolean;
  }

  const pendingSlotsBySubject = new Map<string, PendingTopicSlot[]>();
  const lastCoveredTopicBySubject = new Map<string, string>();

  orderedSubjects.forEach((info) => {
    const subj = subjectById.get(info.subjectId);
    if (!subj) return;
    // Skip subjects whose exam already passed
    if (info.daysUntilExam !== null && info.daysUntilExam < 0) return;

    const examDayIdx =
      info.daysUntilExam !== null && info.daysUntilExam >= 0
        ? Math.min(totalDays - 1, info.daysUntilExam)
        : totalDays;

    const pendingTopics = subj.topics.filter(
      (t) => !t.completed && !completedTopicIdsFromRoadmap.has(`${subj.id}::${t.id}`)
    );
    const subjPriority = subj.priority || (subj.isWeak ? 'High' : 'Medium');
    const baseWeight = subjPriority === 'High' ? 2.0 : subjPriority === 'Low' ? 0.8 : 1.1;
    const subjType = subj.subjectType || inferSubjectType(subj.subjectName);

    const slots: PendingTopicSlot[] = pendingTopics.map((topic) => ({
      subjectId: subj.id,
      subjectName: subj.subjectName,
      subjectType: subjType,
      topicId: topic.id,
      topicTitle: topic.title,
      deadlineDayIndex: examDayIdx,
      priorityWeight: baseWeight + (topic.isWeak || topic.priority === 'High' ? 0.6 : 0),
      isWeak: Boolean(subj.isWeak || topic.isWeak),
    }));

    if (slots.length > 0) {
      pendingSlotsBySubject.set(subj.id, slots);
    }

    const lastCompleted = subj.topics.find((t) => t.completed);
    if (lastCompleted) {
      lastCoveredTopicBySubject.set(subj.id, lastCompleted.title);
    } else if (subj.topics.length > 0) {
      lastCoveredTopicBySubject.set(subj.id, subj.topics[0].title);
    }
  });

  const examsByDateKey = new Map<string, ExamGapInfo[]>();
  orderedSubjects.forEach((info) => {
    if (info.examDate) {
      const list = examsByDateKey.get(info.examDate) ?? [];
      list.push(info);
      examsByDateKey.set(info.examDate, list);
    }
  });

  const blocks: DailyRevisionBlock[] = [];
  const safeDailyMins = Math.min(600, Math.max(120, Math.round((dailyStudyHours || 5) * 60)));
  const baseStartMins = parseTimeToMinutes(preferredStartTime);

  // Track last mock test day per subject so mocks aren't spammed on consecutive days
  const lastMockDayBySubject = new Map<string, number>();

  for (let dayIdx = 0; dayIdx < totalDays; dayIdx++) {
    const dateKey = addDaysToDateKey(todayKey, dayIdx);
    const weekdayName = getWeekdayName(dateKey);
    const tomorrowKey = addDaysToDateKey(todayKey, dayIdx + 1);

    const examsTodayInfo = examsByDateKey.get(dateKey) ?? [];
    const examsTomorrowInfo = examsByDateKey.get(tomorrowKey) ?? [];
    const examsOnThisDay = examsTodayInfo.map((e) => e.subjectName);
    const examTomorrowAlert = examsTomorrowInfo.map((e) => e.subjectName);

    // Only subjects whose exam has NOT yet passed (and is >= dayIdx)
    const eligibleSubjects = orderedSubjects.filter((info) => {
      if (info.daysUntilExam !== null) {
        return info.daysUntilExam >= dayIdx;
      }
      return true;
    });

    if (eligibleSubjects.length === 0 && !preservedCompletedByDate.has(dateKey)) {
      continue;
    }

    const preservedForDay = preservedCompletedByDate.get(dateKey) ?? [];
    const preservedMins = preservedForDay.reduce((acc, a) => acc + (a.durationMinutes || 0), 0);
    const remainingCapacityMins = Math.max(0, safeDailyMins - preservedMins);

    const activities: DailyRevisionActivity[] = [...preservedForDay];
    let currentSessionStartMins = baseStartMins;
    if (preservedForDay.length > 0) {
      const latestEndMins = preservedForDay.reduce((maxEnd, item) => {
        const end = item.endTime ? parseTimeToMinutes(item.endTime) : baseStartMins;
        return Math.max(maxEnd, end);
      }, baseStartMins);
      currentSessionStartMins = Math.max(baseStartMins, latestEndMins + 10);
    }

    const addActivitySession = (
      type: RevisionActivityType,
      subjectId: string,
      subjectName: string,
      subjectType: SubjectCategoryType,
      label: string,
      durationMins: number,
      opts?: { topicId?: string; topicTitle?: string; isOptional?: boolean; customStartMins?: number }
    ) => {
      if (opts?.customStartMins !== undefined) {
        const hasActiveBefore = activities.some((a) => !a.isDeleted && !a.isBreak);
        if (!hasActiveBefore || opts.customStartMins > currentSessionStartMins) {
          currentSessionStartMins = opts.customStartMins;
        }
      }
      const startTimeStr = formatMinutesToTime(currentSessionStartMins);
      currentSessionStartMins += durationMins;
      const endTimeStr = formatMinutesToTime(currentSessionStartMins);
      currentSessionStartMins += 10; // 10 min break between sessions

      activities.push({
        id: `act_${dayIdx}_${type.toLowerCase().replace(/\s+/g, '_')}_${subjectId}_${Math.random().toString(36).slice(2, 6)}`,
        type,
        subjectId,
        subjectName,
        topicId: opts?.topicId,
        topicTitle: opts?.topicTitle,
        label,
        completed: false,
        status: 'pending',
        isOptional: opts?.isOptional,
        durationMinutes: durationMins,
        startTime: startTimeStr,
        endTime: endTimeStr,
        studyFocusTips: getSubjectStudyTips(subjectType, type),
      });
    };

    // CASE A: EXAM DAY — ONLY optional short pre-exam revision; NO heavy topics, NO full mocks, NO post-exam study for examined subject
    if (examsTodayInfo.length > 0) {
      const sortedTodayExams = [...examsTodayInfo].sort((a, b) => {
        const aStart = parseExamStartMinutes(subjectById.get(a.subjectId)?.examTime) ?? 9999;
        const bStart = parseExamStartMinutes(subjectById.get(b.subjectId)?.examTime) ?? 9999;
        return aStart - bStart;
      });
      sortedTodayExams.forEach((ex) => {
        const subj = subjectById.get(ex.subjectId);
        const subjType = ex.subjectType;
        const examStart = parseExamStartMinutes(subj?.examTime);
        // If exam is morning e.g. 9:30 AM, place optional 25m glance at 8:00 AM; if afternoon e.g. 2:00 PM, place before exam; if unknown, keep flexible at user start time
        const suggestedMorningStart =
          examStart !== null
            ? Math.max(6 * 60 + 30, examStart - 90)
            : baseStartMins;

        addActivitySession(
          'Revision',
          ex.subjectId,
          ex.subjectName,
          subjType,
          `Optional pre-exam quick glance: key definitions & short notes for ${ex.subjectName}${subj?.examTime ? ` (Before ${subj.examTime})` : ' (Flexible timing before exam)'}`,
          25,
          { isOptional: true, customStartMins: suggestedMorningStart }
        );
      });

      // If another exam is IMMEDIATELY tomorrow (0 gap days), add ONE light evening recap for tomorrow's exam
      if (examsTomorrowInfo.length > 0) {
        const nextExam = examsTomorrowInfo[0];
        const eveningStart = Math.max(currentSessionStartMins, 17 * 60); // 5:00 PM after exam rest
        addActivitySession(
          'Revision',
          nextExam.subjectId,
          nextExam.subjectName,
          nextExam.subjectType,
          `Light post-rest overview for tomorrow's exam: ${nextExam.subjectName} key definitions & short notes`,
          40,
          { customStartMins: eveningStart }
        );
      }

      const totalPlannedMinutes = activities
        .filter((a) => !a.isDeleted && !a.isBreak)
        .reduce((acc, a) => acc + (a.durationMinutes || 0), 0);

      blocks.push({
        dayNumber: dayIdx + 1,
        dateKey,
        weekdayName,
        dayType: 'Exam Day',
        phaseLabel: `Exam Day: ${examsOnThisDay.join(', ')}`,
        focusSubjectId: examsTodayInfo[0].subjectId,
        focusSubjectName: examsOnThisDay.join(', '),
        dailyTargetSummary:
          examsTomorrowInfo.length > 0
            ? `Exam Day for ${examsOnThisDay.join(', ')} (optional brief pre-exam review only). After resting, do a light overview for ${examTomorrowAlert.join(', ')}.`
            : `Exam Day for ${examsOnThisDay.join(', ')}. Optional brief pre-exam review only — stay calm, rest, and do not study ${examsOnThisDay.join(', ')} after the exam.`,
        examsOnThisDay,
        examTomorrowAlert,
        totalPlannedMinutes,
        activities,
      });
      continue;
    }

    // CASE B: DAY BEFORE EXAM — Quick revision, definitions/concepts, previous exam questions, short notes (NO heavy new topics!)
    if (examsTomorrowInfo.length > 0) {
      const targetNames = examTomorrowAlert.join(', ');
      if (remainingCapacityMins >= 45) {
        const availableForTomorrow = Math.max(45, remainingCapacityMins - 15);
        const perSubjectMins = Math.min(
          240,
          Math.floor(availableForTomorrow / Math.max(1, examsTomorrowInfo.length))
        );

        examsTomorrowInfo.forEach((ts) => {
          const revMins = Math.max(25, Math.round(perSubjectMins * 0.45));
          const pqMins = Math.max(25, Math.round(perSubjectMins * 0.55));

          addActivitySession(
            'Revision',
            ts.subjectId,
            ts.subjectName,
            ts.subjectType,
            ts.subjectType === 'Numerical / Practical'
              ? `Quick revision of formulas, rules & short notes for ${ts.subjectName}`
              : ts.subjectType === 'Language'
              ? `Quick revision of grammar rules, writing formats & prescribed summaries for ${ts.subjectName}`
              : `Quick revision of important definitions, concepts & short notes for ${ts.subjectName}`,
            revMins
          );

          if (revMins + pqMins <= availableForTomorrow + 10) {
            addActivitySession(
              'Practice Questions',
              ts.subjectId,
              ts.subjectName,
              ts.subjectType,
              `Review previous examination questions & high-yield patterns for ${ts.subjectName} (No heavy new topics)`,
              pqMins
            );
          }
        });
      }

      const totalPlannedMinutes = activities
        .filter((a) => !a.isDeleted && !a.isBreak)
        .reduce((acc, a) => acc + (a.durationMinutes || 0), 0);

      blocks.push({
        dayNumber: dayIdx + 1,
        dateKey,
        weekdayName,
        dayType: 'Day Before Exam',
        phaseLabel: `Day Before Exam (${targetNames})`,
        focusSubjectId: examsTomorrowInfo[0].subjectId,
        focusSubjectName: targetNames,
        dailyTargetSummary: `Day-before-exam sprint for ${targetNames}: quick revision of important definitions, short notes, and previous exam questions. Avoid heavy new topics.`,
        examsOnThisDay,
        examTomorrowAlert,
        totalPlannedMinutes,
        activities,
      });
      continue;
    }

    // CASE C: NORMAL STUDY / REVISION / MOCK TEST DAY
    // Prioritise subjects whose exam is soonest (and not tomorrow or today, already handled above),
    // ensuring weak/high-priority subjects get more weight and alternating difficult & lighter subjects.
    const candidates = eligibleSubjects.filter(
      (s) => s.daysUntilExam === null || s.daysUntilExam > dayIdx
    );

    const primaryInfo =
      candidates.find((info) => (pendingSlotsBySubject.get(info.subjectId)?.length || 0) > 0) ||
      candidates[0] ||
      eligibleSubjects[0];

    // Pick up to 2-3 pending syllabus topics across eligible subjects without scheduling after examDayIdx - 1
    // Compute remaining pre-exam study days before each subject's exam-eve
    const pickedSlots: PendingTopicSlot[] = [];
    const maxSlotsToday = remainingCapacityMins >= 240 ? 3 : remainingCapacityMins >= 150 ? 2 : 1;

    // Gather eligible subjects with pending topics sorted by urgency:
    // Tight deadline & days remaining before exam-eve, then priority/weakness
    const subjectsWithPending = candidates
      .map((info) => {
        const queue = pendingSlotsBySubject.get(info.subjectId) || [];
        if (queue.length === 0) return null;
        const examDayIdx = info.daysUntilExam !== null ? info.daysUntilExam : totalDays;
        // Stop new Topic Completion at least 1 day before exam (examDayIdx - 1 is Day Before Exam)
        const lastNewStudyDayIdx = Math.max(dayIdx, examDayIdx - 2);
        const studyDaysLeftForSubject = Math.max(1, lastNewStudyDayIdx - dayIdx + 1);
        const urgencyRatio = queue.length / studyDaysLeftForSubject;
        return {
          info,
          queue,
          urgencyRatio,
          isWeak: Boolean(subjectById.get(info.subjectId)?.isWeak || info.priority === 'High'),
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => {
        // Urgent deadlines first, then weak/high priority
        if (Math.abs(b.urgencyRatio - a.urgencyRatio) > 0.25) {
          return b.urgencyRatio - a.urgencyRatio;
        }
        const aExam = a.info.daysUntilExam ?? 999;
        const bExam = b.info.daysUntilExam ?? 999;
        if (aExam !== bExam) return aExam - bExam;
        if (a.isWeak !== b.isWeak) return a.isWeak ? -1 : 1;
        return 0;
      });

    // Distribute across distinct subjects on the same day where possible (sensible difficulty mix)
    let pass = 0;
    while (pickedSlots.length < maxSlotsToday && subjectsWithPending.length > 0 && pass < 4) {
      let addedInPass = false;
      for (const entry of subjectsWithPending) {
        if (pickedSlots.length >= maxSlotsToday) break;
        if (entry.queue.length > 0) {
          const nextSlot = entry.queue.shift()!;
          pickedSlots.push(nextSlot);
          lastCoveredTopicBySubject.set(nextSlot.subjectId, nextSlot.topicTitle);
          addedInPass = true;
        }
      }
      if (!addedInPass) break;
      pass++;
    }

    // Allocate minutes within remainingCapacityMins
    let usedMinsToday = 0;
    const targetBudget = Math.max(60, remainingCapacityMins);

    if (pickedSlots.length > 0) {
      const slotCount = pickedSlots.length;
      const reserveForPracticeOrRev = Math.min(90, Math.round(targetBudget * 0.35));
      const topicBudget = Math.max(45 * slotCount, targetBudget - reserveForPracticeOrRev);
      const perTopicMins = Math.min(90, Math.max(40, Math.floor(topicBudget / slotCount)));

      pickedSlots.forEach((slot) => {
        if (usedMinsToday + perTopicMins > targetBudget + 15) return;
        const subj = subjectById.get(slot.subjectId);
        const typeLabel =
          slot.subjectType === 'Numerical / Practical'
            ? `Understand formulas & solve numericals: ${slot.topicTitle}`
            : slot.subjectType === 'Language'
            ? `Study prescribed unit & practice writing/grammar: ${slot.topicTitle}`
            : slot.subjectType === 'Computer Application'
            ? `Study concepts & complete practical/code task: ${slot.topicTitle}`
            : `Study concepts & prepare short notes: ${slot.topicTitle}`;

        addActivitySession(
          'Topic Completion',
          slot.subjectId,
          slot.subjectName,
          slot.subjectType,
          `${slot.subjectName} — ${typeLabel}${subj?.isWeak ? ' (Weak Subject Priority)' : ''}`,
          perTopicMins,
          { topicId: slot.topicId, topicTitle: slot.topicTitle }
        );
        usedMinsToday += perTopicMins;
      });
    }

    // Focus subject for Revision / Practice / Mock
    const focusInfo =
      (pickedSlots[0] ? orderedSubjects.find((o) => o.subjectId === pickedSlots[0].subjectId) : undefined) ||
      primaryInfo;
    const focusSubj = subjectById.get(focusInfo.subjectId);
    const focusType = focusInfo.subjectType;
    const lastTopicText = lastCoveredTopicBySubject.get(focusInfo.subjectId);

    const minsLeftForRevAndPractice = Math.max(0, targetBudget - usedMinsToday);
    if (minsLeftForRevAndPractice >= 35) {
      const revMins =
        minsLeftForRevAndPractice >= 90
          ? Math.round(minsLeftForRevAndPractice * 0.45)
          : minsLeftForRevAndPractice;

      addActivitySession(
        'Revision',
        focusInfo.subjectId,
        focusInfo.subjectName,
        focusType,
        lastTopicText
          ? `Active recall & short-note revision for ${focusInfo.subjectName} (${lastTopicText})`
          : `Active recall & key concept revision for ${focusInfo.subjectName}`,
        Math.min(75, Math.max(30, revMins))
      );
      usedMinsToday += Math.min(75, Math.max(30, revMins));
    }

    const remainingAfterRev = Math.max(0, targetBudget - usedMinsToday);
    const daysToFocusExam =
      focusInfo.daysUntilExam !== null ? focusInfo.daysUntilExam - dayIdx : totalDays - dayIdx;
    const lastMockIdx = lastMockDayBySubject.get(focusInfo.subjectId);
    const canScheduleMock =
      remainingAfterRev >= 45 &&
      daysToFocusExam >= 2 &&
      (lastMockIdx === undefined || dayIdx - lastMockIdx >= 3) &&
      (pickedSlots.length === 0 || dayIdx >= Math.floor(totalDays * 0.45) || daysToFocusExam <= 4);

    let scheduledMockToday = false;
    if (canScheduleMock) {
      const mockMins = Math.min(90, Math.max(45, remainingAfterRev));
      addActivitySession(
        'Mock Test',
        focusInfo.subjectId,
        focusInfo.subjectName,
        focusType,
        `Timed self-assessment / mock test on covered units of ${focusInfo.subjectName}`,
        mockMins
      );
      lastMockDayBySubject.set(focusInfo.subjectId, dayIdx);
      scheduledMockToday = true;
    } else if (remainingAfterRev >= 35) {
      const pracMins = Math.min(75, Math.max(30, remainingAfterRev));
      const pracPrompt =
        focusType === 'Numerical / Practical'
          ? `Solve step-by-step numericals & review errors in ${focusInfo.subjectName}`
          : focusType === 'Language'
          ? `Practise grammar, comprehension & structured writing in ${focusInfo.subjectName}`
          : focusType === 'Computer Application'
          ? `Complete coding/software exercises & exam questions in ${focusInfo.subjectName}`
          : `Practise short & long exam answers for ${focusInfo.subjectName}`;

      addActivitySession(
        'Practice Questions',
        focusInfo.subjectId,
        focusInfo.subjectName,
        focusType,
        pracPrompt,
        pracMins
      );
    }

    const dayType: DayTypeBadge = scheduledMockToday
      ? 'Mock Test Day'
      : pickedSlots.length === 0
      ? 'Revision Day'
      : 'Normal Study Day';

    const phaseLabel =
      dayType === 'Mock Test Day'
        ? 'Revision & Mock Assessment'
        : dayType === 'Revision Day'
        ? 'Structured Revision & Practice'
        : focusSubj?.isWeak
        ? 'Weak Subject Focus & Study'
        : 'Syllabus Unit Study & Practice';

    const dailyTargetSummary =
      pickedSlots.length > 0
        ? `Cover ${pickedSlots.map((p) => `${p.subjectName} (${p.topicTitle})`).join(', ')}, followed by active revision${scheduledMockToday ? ' and a timed mock test' : ' and targeted practice'}.`
        : `Consolidate ${focusInfo.subjectName} through structured revision${scheduledMockToday ? ' and a timed mock test' : ' and exam question practice'}.`;

    const totalPlannedMinutes = activities
      .filter((a) => !a.isDeleted && !a.isBreak)
      .reduce((acc, a) => acc + (a.durationMinutes || 0), 0);

    blocks.push({
      dayNumber: dayIdx + 1,
      dateKey,
      weekdayName,
      dayType,
      phaseLabel,
      focusSubjectId: focusInfo.subjectId,
      focusSubjectName: focusInfo.subjectName,
      dailyTargetSummary,
      examsOnThisDay,
      examTomorrowAlert,
      totalPlannedMinutes,
      activities,
    });
  }

  return {
    roadmapDays: blocks,
    totalPlannedDays: blocks.length,
    needsPrepDaysInput: false,
  };
}

/**
 * Reschedules missed (past uncompleted) and postponed tasks cleanly into upcoming pre-exam days
 * without exceeding the student's daily study hour capacity or creating overlapping sessions.
 */
export function rescheduleMissedAndPostponedTasks(
  planState: ExamCountdownPlanState,
  todayKey = getLocalDateKey()
): {
  nextState: ExamCountdownPlanState;
  rescheduledCount: number;
  unplaceableCount: number;
} {
  const subjectsById = new Map(planState.subjects.map((s) => [s.id, s]));
  const maxDailyMins = Math.min(600, Math.max(120, Math.round((planState.dailyStudyHours || 5) * 60)));

  const tasksToMove: Array<{ fromDayIdx: number; activity: DailyRevisionActivity }> = [];
  const nextDays: DailyRevisionBlock[] = planState.roadmapDays.map((d) => ({
    ...d,
    activities: d.activities.map((a) => ({ ...a })),
  }));

  nextDays.forEach((day, dIdx) => {
    day.activities.forEach((act) => {
      if (act.isDeleted || act.isBreak || act.type === 'Break') return;
      const status = getActivityEffectiveStatus(act, day.dateKey, todayKey);
      if (status === 'missed' || status === 'postponed') {
        tasksToMove.push({ fromDayIdx: dIdx, activity: act });
      }
    });
  });

  if (tasksToMove.length === 0) {
    return { nextState: planState, rescheduledCount: 0, unplaceableCount: 0 };
  }

  let rescheduledCount = 0;
  let unplaceableCount = 0;

  tasksToMove.forEach(({ fromDayIdx, activity }) => {
    const subj = subjectsById.get(activity.subjectId);
    const examDate = subj?.examDate || '';

    // Find an upcoming day (>= todayKey, not Exam Day, strictly <= examDate - 1 or before exam) with free capacity
    let placed = false;
    for (let targetIdx = 0; targetIdx < nextDays.length; targetIdx++) {
      const targetDay = nextDays[targetIdx];
      if (targetDay.dateKey < todayKey) continue;
      if (targetIdx === fromDayIdx) continue;
      if (targetDay.examsOnThisDay.length > 0) continue; // never overload Exam Day
      if (examDate && targetDay.dateKey >= examDate) continue; // never schedule on/after exam day
      if (targetDay.examTomorrowAlert.length > 0 && activity.type === 'Topic Completion') continue; // avoid heavy new topic on eve

      const currentMins = targetDay.activities
        .filter((a) => !a.isDeleted && !a.isBreak)
        .reduce((acc, a) => acc + (a.durationMinutes || 0), 0);

      const dur = activity.durationMinutes || 45;
      if (currentMins + dur <= maxDailyMins + 15) {
        // Remove from old day & add cleanly to target day
        nextDays[fromDayIdx].activities = nextDays[fromDayIdx].activities.filter(
          (a) => a.id !== activity.id
        );
        targetDay.activities.push({
          ...activity,
          id: `${activity.id}_resched_${targetIdx}`,
          status: 'pending',
          completed: false,
          label: activity.label.includes('(Rescheduled)')
            ? activity.label
            : `${activity.label} (Rescheduled)`,
        });
        targetDay.activities = normalizeDayTimeline(targetDay.activities, planState.preferredStartTime);
        targetDay.totalPlannedMinutes = targetDay.activities
          .filter((a) => !a.isDeleted && !a.isBreak)
          .reduce((acc, a) => acc + (a.durationMinutes || 0), 0);

        rescheduledCount++;
        placed = true;
        break;
      }
    }

    if (!placed) {
      unplaceableCount++;
    }
  });

  // Recompute timelines and totalPlannedMinutes on all modified days
  nextDays.forEach((d) => {
    d.activities = normalizeDayTimeline(d.activities, planState.preferredStartTime);
    d.totalPlannedMinutes = d.activities
      .filter((a) => !a.isDeleted && !a.isBreak)
      .reduce((acc, a) => acc + (a.durationMinutes || 0), 0);
  });

  return {
    nextState: {
      ...planState,
      roadmapDays: nextDays,
    },
    rescheduledCount,
    unplaceableCount,
  };
}
