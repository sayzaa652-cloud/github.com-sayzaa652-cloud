import {
  AssessmentResult,
  CareerInterestResult,
  StudentProfile,
  PersonalizedRoadmap,
  SkillGapItem,
  MentorReview,
  StudentReflection,
  StudyPlanSlot,
  SmartNoteItem,
  BookmarkItem,
  AptitudeTestAttempt,
  DegreeDiplomaAssessmentResult,
  ProjectProgressRecord,
  ProjectWorkStatus,
  ProjectSubmissionStatus,
  ProjectSubmissionEvidence,
  ProjectStudioSubmissionRecord,
  IndustryProject,
  AIReadinessAssessmentAttempt
} from '../types';
import { CareerRoadmapProgressState } from '../types/careerRoadmapTypes';
import { WeeklyQuizAttemptResult, WeeklyQuizDefinition } from '../data/weeklyQuizData';

export const LEGACY_STORAGE_KEYS = {
  PROFILE: 'pathfinder_student_profile',
  ASSESSMENTS: 'pathfinder_assessment_results',
  DEGREE_DIPLOMA_RESULTS: 'pathfinder_degree_diploma_results',
  CAREER_INTEREST: 'pathfinder_career_interest',
  ROADMAP: 'pathfinder_personalized_roadmap',
  SKILL_GAPS: 'pathfinder_skill_gap_items',
  MENTOR_REVIEWS: 'pathfinder_mentor_reviews',
  REFLECTIONS: 'pathfinder_student_reflections',
  STUDY_PLAN: 'pathfinder_study_plan_slots',
  SMART_NOTES: 'pathfinder_smart_notes',
  BOOKMARKS: 'pathfinder_bookmarks',
  APTITUDE_ATTEMPTS: 'pathfinder_aptitude_attempts',
  STUDENT_CLIENT_ID: 'pathfinder_student_client_id',
  ADDITIONAL_SKILLS_PROGRESS: 'pathfinder_additional_skills_progress',
  CAREER_ROADMAP_V2: 'pathfinder_career_roadmap_progress_v2',
  CAREER_HANDS_ON_PROJECTS_PROGRESS: 'pathfinder_career_projects_progress_v1',
  AI_READINESS_ATTEMPTS: 'pathfinder_ai_readiness_attempts_v2',
  AI_READINESS_PLAN: 'pathfinder_ai_readiness_plan_v1',
  WEEKLY_QUIZ_RESULTS: 'pathfinder_weekly_quiz_results',
  WEEKLY_QUIZ_AI_CACHE: 'pathfinder_weekly_quiz_ai_cache_v1',
  STUDENT_SYLLABI: 'pathfinder_student_syllabi_v1',
  STUDENT_BOOKS: 'pathfinder_student_books_v1',
  CHAT_SESSIONS: 'pathfinder_chat_sessions_v1',
  CHAT_CURRENT_ID: 'pathfinder_chat_current_id_v1',
  CHAT_AGENT_MODE: 'pathfinder_chat_agent_mode_v1',
  CHAT_LANGUAGE: 'pathfinder_chat_lang_v1',
  CV_FILENAME: 'pathfinder_student_cv_filename',
  CV_SKILLS: 'pathfinder_student_cv_skills',
  MPC_ENGLISH_COACH: 'pathfinder_english_coach_messages',
  MPC_QUIZ_SCORES: 'pathfinder_mpc_quiz_scores',
  PLAYER_AVATAR: 'pathfinder_player_avatar',
  GAME_PROGRESS: 'pathfinder_student_game_progress',
  ACADEMIC_MILESTONES: 'pathfinder_academic_progression_milestones_v1',
  ACADEMIC_CALENDAR_CONFIG: 'pathfinder_academic_calendar_config_v1',
  STUDY_PLANET_COURSES: 'study_planet_courses_v2',
  STUDY_PLANET_ASSIGNMENTS: 'study_planet_assignments_v2',
  STUDY_PLANET_TASKS: 'study_planet_tasks_v2',
  STUDY_PLANET_SCHEDULE: 'study_planet_schedule_v2',
  STUDY_PLANET_SESSIONS: 'study_planet_sessions_v2',
  STUDY_PLANET_NOTES: 'study_planet_notes_v2',
  STUDY_PLANET_GRADES: 'study_planet_grades_v2',
  STUDY_PLANET_GOALS: 'study_planet_goals_v2',
  STUDY_PLANET_POMO: 'study_planet_pomo_completed_v2',
  STUDY_PLANET_SKILLS: 'study_planet_skills_in_progress_v1',
  STUDY_PLANET_EXAM_PLAN: 'study_planet_exam_countdown_v1'
} as const;

const V2_KEYS = {
  PROFILES_REGISTRY: 'pathfinder_profiles_registry_v2',
  ACTIVE_STUDENT_ID: 'pathfinder_active_student_id_v2',
  STUDENT_BUCKET_PREFIX: 'pathfinder_student_data_v2:',
  MIGRATION_META: 'pathfinder_migration_v2_meta'
} as const;

export interface AdditionalSkillsProgress {
  completedLessons: Record<string, boolean>;
  lessonQuizStates: Record<string, {
    answers: Record<string, string>;
    submitted: boolean;
    score: number;
    total: number;
  }>;
  courseFinalQuizStates: Record<string, {
    answers: Record<string, string>;
    submitted: boolean;
    score: number;
    total: number;
  }>;
  lastOpenedCourseId?: string;
  lastOpenedLessonId?: string;
  bookmarkedLessons?: Record<string, boolean>;
}

export interface ChatPersistedState {
  sessions: any[];
  currentSessionId: string;
  selectedAgent: string;
  preferredLanguage: string;
}

export interface StudyPlanetPersistedState {
  courses: any[];
  assignments: any[];
  tasks: any[];
  schedule: any[];
  sessions: any[];
  notes: any[];
  grades: any[];
  goals: any[];
  completedPomodoroCount: number;
  skillsInProgress: any[];
  examCountdownPlan: any | null;
}

export interface MpcLearningPersistedState {
  englishCoachMessages: any[] | null;
  quizScores: Record<string, number>;
}

export interface StudentDataBucketV2 {
  version: 2;
  studentId: string;
  updatedAt: string;
  assessments: AssessmentResult[];
  degreeDiplomaResults: DegreeDiplomaAssessmentResult[];
  careerInterest: CareerInterestResult | null;
  roadmap: PersonalizedRoadmap | null;
  skillGaps: SkillGapItem[];
  mentorReviews: MentorReview[];
  reflections: StudentReflection[];
  studyPlanSlots: StudyPlanSlot[];
  smartNotes: SmartNoteItem[];
  bookmarks: BookmarkItem[];
  aptitudeAttempts: AptitudeTestAttempt[];
  weeklyQuizResults: WeeklyQuizAttemptResult[];
  additionalSkillsProgress: AdditionalSkillsProgress;
  careerRoadmapV2: CareerRoadmapProgressState | null;
  handsOnProjectsProgress: Record<string, ProjectProgressRecord>;
  aiReadinessAttempts: AIReadinessAssessmentAttempt[];
  aiReadinessPlan: Record<string, boolean>;
  studentSyllabi: any[];
  studentBooks: any[];
  studentDegreeSubjects: any[];
  studentTextbookStudyKits: Record<string, any>;
  chatState: ChatPersistedState | null;
  studyPlanet: StudyPlanetPersistedState | null;
  cvFileName: string;
  cvSkills: string[];
  mpcLearning: MpcLearningPersistedState | null;
  playerAvatar: any | null;
  gameProgress: any | null;
  academicMilestones: any[];
  academicCalendarConfig: any | null;
}

export interface StorageWriteResult {
  ok: boolean;
  error?: string;
  isQuotaExceeded?: boolean;
}

export interface AgeValidationResult {
  valid: boolean;
  age?: number;
  error?: string;
}

export interface StoredDataInventory {
  studentId: string;
  profileName: string;
  hasProfile: boolean;
  hasAge: boolean;
  age?: number;
  isMinor: boolean;
  otherSavedProfilesCount: number;
  otherProfiles: Array<{ id: string; name: string; educationLevel?: string; age?: number }>;
  estimatedLocalBytes: number;
  storageWarning: string | null;
  counts: {
    assessments: number;
    degreeDiplomaResults: number;
    aiReadinessAttempts: number;
    hasCareerInterest: boolean;
    hasRoadmap: boolean;
    hasCareerRoadmapV2: boolean;
    skillGaps: number;
    mentorReviews: number;
    reflections: number;
    studyPlanSlots: number;
    smartNotes: number;
    bookmarks: number;
    completedAdditionalLessons: number;
    handsOnProjects: number;
    aptitudeAttempts: number;
    weeklyQuizResults: number;
    chatSessions: number;
    studyPlanetCourses: number;
    studyPlanetTasksAndAssignments: number;
    studyPlanetNotes: number;
    studyPlanetExamSubjects: number;
    cvSkills: number;
    academicMilestones: number;
    hasGameProgress: boolean;
  };
}

let lastStorageError: string | null = null;
let migrationCheckedInSession = false;

function getBrowserStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    if (typeof globalThis !== 'undefined' && (globalThis as any).localStorage) {
      return (globalThis as any).localStorage as Storage;
    }
  } catch {
    // Storage disabled or restricted
  }
  return null;
}

export function sanitizeStudentIdToken(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
}

export function validateStudentAge(raw: unknown): AgeValidationResult {
  if (raw === undefined || raw === null || raw === '') {
    return { valid: true, age: undefined };
  }
  const str = String(raw).trim();
  if (!str) {
    return { valid: true, age: undefined };
  }
  if (!/^\d+$/.test(str)) {
    return { valid: false, error: 'Please enter age as a whole number in years (between 5 and 100).' };
  }
  const parsed = Number.parseInt(str, 10);
  if (!Number.isFinite(parsed) || parsed < 5 || parsed > 100) {
    return { valid: false, error: 'Age must be between 5 and 100 years.' };
  }
  return { valid: true, age: parsed };
}

export function isMinorStudent(profile?: StudentProfile | null): boolean {
  return typeof profile?.age === 'number' && Number.isFinite(profile.age) && profile.age < 18;
}

function emptyAdditionalSkillsProgress(): AdditionalSkillsProgress {
  return {
    completedLessons: {},
    lessonQuizStates: {},
    courseFinalQuizStates: {},
    bookmarkedLessons: {}
  };
}

function createEmptyBucket(studentId: string): StudentDataBucketV2 {
  return {
    version: 2,
    studentId,
    updatedAt: new Date().toISOString(),
    assessments: [],
    degreeDiplomaResults: [],
    careerInterest: null,
    roadmap: null,
    skillGaps: [],
    mentorReviews: [],
    reflections: [],
    studyPlanSlots: [],
    smartNotes: [],
    bookmarks: [],
    aptitudeAttempts: [],
    weeklyQuizResults: [],
    additionalSkillsProgress: emptyAdditionalSkillsProgress(),
    careerRoadmapV2: null,
    handsOnProjectsProgress: {},
    aiReadinessAttempts: [],
    aiReadinessPlan: {},
    studentSyllabi: [],
    studentBooks: [],
    studentDegreeSubjects: [],
    studentTextbookStudyKits: {},
    chatState: null,
    studyPlanet: null,
    cvFileName: '',
    cvSkills: [],
    mpcLearning: null,
    playerAvatar: null,
    gameProgress: null,
    academicMilestones: [],
    academicCalendarConfig: null
  };
}

function normalizeAdditionalSkills(raw: any): AdditionalSkillsProgress {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return emptyAdditionalSkillsProgress();
  }
  return {
    completedLessons: raw.completedLessons && typeof raw.completedLessons === 'object' ? raw.completedLessons : {},
    lessonQuizStates: raw.lessonQuizStates && typeof raw.lessonQuizStates === 'object' ? raw.lessonQuizStates : {},
    courseFinalQuizStates: raw.courseFinalQuizStates && typeof raw.courseFinalQuizStates === 'object' ? raw.courseFinalQuizStates : {},
    lastOpenedCourseId: typeof raw.lastOpenedCourseId === 'string' ? raw.lastOpenedCourseId : undefined,
    lastOpenedLessonId: typeof raw.lastOpenedLessonId === 'string' ? raw.lastOpenedLessonId : undefined,
    bookmarkedLessons: raw.bookmarkedLessons && typeof raw.bookmarkedLessons === 'object' ? raw.bookmarkedLessons : {}
  };
}

function normalizeCareerRoadmapV2(raw: any): CareerRoadmapProgressState | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  return {
    selectedCareerId: typeof raw.selectedCareerId === 'string' ? raw.selectedCareerId : 'front-end-developer',
    selectedSpecializationByCareer:
      raw.selectedSpecializationByCareer && typeof raw.selectedSpecializationByCareer === 'object'
        ? raw.selectedSpecializationByCareer
        : {},
    studentStageLevel:
      raw.studentStageLevel === 'intermediate' ||
      raw.studentStageLevel === 'undergraduate' ||
      raw.studentStageLevel === 'graduate'
        ? raw.studentStageLevel
        : 'undergraduate',
    completedNodesByCareer: raw.completedNodesByCareer && typeof raw.completedNodesByCareer === 'object' ? raw.completedNodesByCareer : {},
    completedProjectsByCareer: raw.completedProjectsByCareer && typeof raw.completedProjectsByCareer === 'object' ? raw.completedProjectsByCareer : {},
    notesByNode: raw.notesByNode && typeof raw.notesByNode === 'object' ? raw.notesByNode : {}
  };
}

function sanitizeProfileRecord(raw: any): StudentProfile | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 120) : '';
  if (!name) return null;

  const ageCheck = validateStudentAge(raw.age);
  const cleanId = sanitizeStudentIdToken(raw.id) || `student-${Date.now()}`;
  const now = new Date().toISOString();

  return {
    id: cleanId,
    name,
    educationLevel: typeof raw.educationLevel === 'string' ? raw.educationLevel.trim().slice(0, 120) : '',
    boardOrUniversity: typeof raw.boardOrUniversity === 'string' ? raw.boardOrUniversity.trim().slice(0, 160) : '',
    classOrDegree: typeof raw.classOrDegree === 'string' ? raw.classOrDegree.trim().slice(0, 160) : '',
    streamOrGroup: typeof raw.streamOrGroup === 'string' ? raw.streamOrGroup.trim().slice(0, 160) : '',
    course: typeof raw.course === 'string' ? raw.course.trim().slice(0, 160) : '',
    branchOrCombination: typeof raw.branchOrCombination === 'string' ? raw.branchOrCombination.trim().slice(0, 160) : '',
    specialization: typeof raw.specialization === 'string' ? raw.specialization.trim().slice(0, 160) : '',
    academicYear: typeof raw.academicYear === 'string' ? raw.academicYear.trim().slice(0, 40) : '',
    yearOfStudy: typeof raw.yearOfStudy === 'string' ? raw.yearOfStudy.trim().slice(0, 60) : '',
    semester: typeof raw.semester === 'string' ? raw.semester.trim().slice(0, 60) : undefined,
    studyType: typeof raw.studyType === 'string' ? raw.studyType.trim().slice(0, 120) : undefined,
    previousQualification: typeof raw.previousQualification === 'string' ? raw.previousQualification.trim().slice(0, 160) : undefined,
    intermediateStream: typeof raw.intermediateStream === 'string' ? raw.intermediateStream.trim().slice(0, 160) : undefined,
    lawSpecialization: typeof raw.lawSpecialization === 'string' ? raw.lawSpecialization.trim().slice(0, 160) : undefined,
    interests: Array.isArray(raw.interests)
      ? raw.interests.filter((x: unknown) => typeof x === 'string' && x.trim()).map((x: string) => x.trim().slice(0, 80)).slice(0, 30)
      : [],
    careerGoals: typeof raw.careerGoals === 'string' ? raw.careerGoals.trim().slice(0, 1000) : '',
    email: typeof raw.email === 'string' ? raw.email.trim().slice(0, 160) : undefined,
    age: ageCheck.valid ? ageCheck.age : undefined,
    state: typeof raw.state === 'string' ? raw.state.trim().slice(0, 80) : undefined,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : now
  };
}

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSetRaw(key: string, value: string): StorageWriteResult {
  const storage = getBrowserStorage();
  if (!storage) {
    lastStorageError = 'Browser localStorage is unavailable in this browsing context.';
    return { ok: false, error: lastStorageError };
  }
  try {
    storage.setItem(key, value);
    lastStorageError = null;
    return { ok: true };
  } catch (err: any) {
    const isQuota =
      err?.name === 'QuotaExceededError' ||
      err?.code === 22 ||
      err?.code === 1014 ||
      String(err?.message || '').toLowerCase().includes('quota');
    const msg = isQuota
      ? 'Browser storage quota exceeded. Export a backup and clear old chat attachments or unused records.'
      : typeof err?.message === 'string' && err.message
      ? err.message
      : 'Unable to write data to browser localStorage.';
    lastStorageError = msg;
    return { ok: false, error: msg, isQuotaExceeded: isQuota };
  }
}

function safeRemoveRaw(key: string): void {
  const storage = getBrowserStorage();
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // ignore remove errors
  }
}

function getBucketKey(studentId: string): string {
  const clean = sanitizeStudentIdToken(studentId) || 'default_student';
  return `${V2_KEYS.STUDENT_BUCKET_PREFIX}${clean}`;
}

function readProfilesRegistry(): Record<string, StudentProfile> {
  const storage = getBrowserStorage();
  if (!storage) return {};
  const parsed = safeJsonParse<Record<string, any>>(storage.getItem(V2_KEYS.PROFILES_REGISTRY), {});
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
  const result: Record<string, StudentProfile> = {};
  for (const [id, rawProf] of Object.entries(parsed)) {
    const clean = sanitizeProfileRecord({ ...rawProf, id: rawProf?.id || id });
    if (clean) {
      result[clean.id] = clean;
    }
  }
  return result;
}

function writeProfilesRegistry(registry: Record<string, StudentProfile>): StorageWriteResult {
  return safeSetRaw(V2_KEYS.PROFILES_REGISTRY, JSON.stringify(registry));
}

function readBucketRaw(studentId: string): StudentDataBucketV2 | null {
  const storage = getBrowserStorage();
  if (!storage) return null;
  const raw = storage.getItem(getBucketKey(studentId));
  if (!raw) return null;
  const parsed = safeJsonParse<any>(raw, null);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const base = createEmptyBucket(studentId);
  return {
    ...base,
    ...parsed,
    studentId,
    assessments: Array.isArray(parsed.assessments) ? parsed.assessments : [],
    degreeDiplomaResults: Array.isArray(parsed.degreeDiplomaResults) ? parsed.degreeDiplomaResults : [],
    careerInterest: parsed.careerInterest && typeof parsed.careerInterest === 'object' ? parsed.careerInterest : null,
    roadmap: parsed.roadmap && typeof parsed.roadmap === 'object' ? parsed.roadmap : null,
    skillGaps: Array.isArray(parsed.skillGaps) ? parsed.skillGaps : [],
    mentorReviews: Array.isArray(parsed.mentorReviews) ? parsed.mentorReviews : [],
    reflections: Array.isArray(parsed.reflections) ? parsed.reflections : [],
    studyPlanSlots: Array.isArray(parsed.studyPlanSlots) ? parsed.studyPlanSlots : [],
    smartNotes: Array.isArray(parsed.smartNotes) ? parsed.smartNotes : [],
    bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    aptitudeAttempts: Array.isArray(parsed.aptitudeAttempts) ? parsed.aptitudeAttempts : [],
    weeklyQuizResults: Array.isArray(parsed.weeklyQuizResults) ? parsed.weeklyQuizResults : [],
    additionalSkillsProgress: normalizeAdditionalSkills(parsed.additionalSkillsProgress),
    careerRoadmapV2: normalizeCareerRoadmapV2(parsed.careerRoadmapV2),
    handsOnProjectsProgress:
      parsed.handsOnProjectsProgress && typeof parsed.handsOnProjectsProgress === 'object' && !Array.isArray(parsed.handsOnProjectsProgress)
        ? parsed.handsOnProjectsProgress
        : {},
    aiReadinessAttempts: Array.isArray(parsed.aiReadinessAttempts) ? parsed.aiReadinessAttempts : [],
    aiReadinessPlan:
      parsed.aiReadinessPlan && typeof parsed.aiReadinessPlan === 'object' && !Array.isArray(parsed.aiReadinessPlan)
        ? parsed.aiReadinessPlan
        : {},
    studentSyllabi: Array.isArray(parsed.studentSyllabi) ? parsed.studentSyllabi : [],
    studentBooks: Array.isArray(parsed.studentBooks) ? parsed.studentBooks : [],
    studentDegreeSubjects: Array.isArray(parsed.studentDegreeSubjects) ? parsed.studentDegreeSubjects : [],
    studentTextbookStudyKits:
      parsed.studentTextbookStudyKits && typeof parsed.studentTextbookStudyKits === 'object' && !Array.isArray(parsed.studentTextbookStudyKits)
        ? parsed.studentTextbookStudyKits
        : {},
    chatState: parsed.chatState && typeof parsed.chatState === 'object' ? parsed.chatState : null,
    studyPlanet: parsed.studyPlanet && typeof parsed.studyPlanet === 'object' ? parsed.studyPlanet : null,
    cvFileName: typeof parsed.cvFileName === 'string' ? parsed.cvFileName : '',
    cvSkills: Array.isArray(parsed.cvSkills) ? parsed.cvSkills : [],
    mpcLearning: parsed.mpcLearning && typeof parsed.mpcLearning === 'object' ? parsed.mpcLearning : null,
    playerAvatar: parsed.playerAvatar && typeof parsed.playerAvatar === 'object' ? parsed.playerAvatar : null,
    gameProgress: parsed.gameProgress && typeof parsed.gameProgress === 'object' ? parsed.gameProgress : null,
    academicMilestones: Array.isArray(parsed.academicMilestones) ? parsed.academicMilestones : [],
    academicCalendarConfig:
      parsed.academicCalendarConfig && typeof parsed.academicCalendarConfig === 'object'
        ? parsed.academicCalendarConfig
        : null
  };
}

function writeBucketVerified(studentId: string, bucket: StudentDataBucketV2): StorageWriteResult {
  const payload: StudentDataBucketV2 = {
    ...bucket,
    version: 2,
    studentId,
    updatedAt: new Date().toISOString()
  };
  const key = getBucketKey(studentId);
  const writeRes = safeSetRaw(key, JSON.stringify(payload));
  if (!writeRes.ok) return writeRes;

  const storage = getBrowserStorage();
  if (!storage) return { ok: false, error: 'Storage unavailable during verification.' };
  const readBack = safeJsonParse<any>(storage.getItem(key), null);
  if (!readBack || readBack.version !== 2 || readBack.studentId !== studentId) {
    lastStorageError = 'Storage write verification failed. Original data was preserved.';
    return { ok: false, error: lastStorageError };
  }
  return { ok: true };
}

function hasAnyLegacyData(storage: Storage): boolean {
  return Object.values(LEGACY_STORAGE_KEYS).some((k) => {
    const val = storage.getItem(k);
    return val !== null && val !== '';
  });
}

function readLegacyStudyPlanet(storage: Storage): StudyPlanetPersistedState | null {
  const courses = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_COURSES), []);
  const assignments = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_ASSIGNMENTS), []);
  const tasks = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_TASKS), []);
  const schedule = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_SCHEDULE), []);
  const sessions = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_SESSIONS), []);
  const notes = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_NOTES), []);
  const grades = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_GRADES), []);
  const goals = safeJsonParse<any[] | null>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_GOALS), null);
  const rawPomo = storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_POMO);
  const pomoNum = rawPomo ? Number(rawPomo) : 0;
  const skillsInProgress = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_SKILLS), []);
  const examCountdownPlan = safeJsonParse<any | null>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLANET_EXAM_PLAN), null);

  const hasAny =
    courses.length > 0 ||
    assignments.length > 0 ||
    tasks.length > 0 ||
    schedule.length > 0 ||
    sessions.length > 0 ||
    notes.length > 0 ||
    grades.length > 0 ||
    (Array.isArray(goals) && goals.length > 0) ||
    pomoNum > 0 ||
    skillsInProgress.length > 0 ||
    Boolean(examCountdownPlan);

  if (!hasAny) return null;

  return {
    courses: Array.isArray(courses) ? courses : [],
    assignments: Array.isArray(assignments) ? assignments : [],
    tasks: Array.isArray(tasks) ? tasks : [],
    schedule: Array.isArray(schedule) ? schedule : [],
    sessions: Array.isArray(sessions) ? sessions : [],
    notes: Array.isArray(notes) ? notes : [],
    grades: Array.isArray(grades) ? grades : [],
    goals: Array.isArray(goals) ? goals : [],
    completedPomodoroCount: Number.isFinite(pomoNum) ? pomoNum : 0,
    skillsInProgress: Array.isArray(skillsInProgress) ? skillsInProgress : [],
    examCountdownPlan
  };
}

/**
 * Safely migrates legacy global localStorage keys into student-scoped v2 storage.
 * Verifies every written bucket before cleaning up legacy un-scoped keys so data
 * is never lost or mixed across student profiles.
 */
function ensureMigrated(): void {
  if (migrationCheckedInSession) return;
  const storage = getBrowserStorage();
  if (!storage) {
    migrationCheckedInSession = true;
    return;
  }

  const meta = safeJsonParse<any>(storage.getItem(V2_KEYS.MIGRATION_META), null);
  const legacyPresent = hasAnyLegacyData(storage);

  if (meta?.status === 'verified' && !legacyPresent) {
    migrationCheckedInSession = true;
    return;
  }

  if (!legacyPresent) {
    safeSetRaw(
      V2_KEYS.MIGRATION_META,
      JSON.stringify({ version: 2, status: 'verified', migratedAt: new Date().toISOString(), emptyLegacy: true })
    );
    migrationCheckedInSession = true;
    return;
  }

  const legacyProfile = sanitizeProfileRecord(
    safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.PROFILE), null)
  );
  const legacyClientId = sanitizeStudentIdToken(storage.getItem(LEGACY_STORAGE_KEYS.STUDENT_CLIENT_ID));
  const currentActiveId = sanitizeStudentIdToken(storage.getItem(V2_KEYS.ACTIVE_STUDENT_ID));
  const primaryId =
    legacyProfile?.id ||
    currentActiveId ||
    legacyClientId ||
    `stu_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const registry = readProfilesRegistry();
  if (legacyProfile && !registry[legacyProfile.id]) {
    registry[legacyProfile.id] = legacyProfile;
  }

  // Gather existing or new buckets by studentId
  const bucketsToWrite = new Map<string, StudentDataBucketV2>();
  const getOrInitBucket = (sid: string): StudentDataBucketV2 => {
    const clean = sanitizeStudentIdToken(sid) || primaryId;
    const existingInMap = bucketsToWrite.get(clean);
    if (existingInMap) return existingInMap;
    const existingStored = readBucketRaw(clean) || createEmptyBucket(clean);
    bucketsToWrite.set(clean, existingStored);
    return existingStored;
  };

  const primaryBucket = getOrInitBucket(primaryId);

  const legacyAssessments = safeJsonParse<AssessmentResult[]>(storage.getItem(LEGACY_STORAGE_KEYS.ASSESSMENTS), []);
  if (Array.isArray(legacyAssessments) && legacyAssessments.length > 0 && primaryBucket.assessments.length === 0) {
    primaryBucket.assessments = legacyAssessments.map((a) => ({ ...a, studentId: a.studentId || primaryId }));
  }

  const legacyDeg = safeJsonParse<DegreeDiplomaAssessmentResult[]>(storage.getItem(LEGACY_STORAGE_KEYS.DEGREE_DIPLOMA_RESULTS), []);
  if (Array.isArray(legacyDeg) && legacyDeg.length > 0 && primaryBucket.degreeDiplomaResults.length === 0) {
    primaryBucket.degreeDiplomaResults = legacyDeg.map((d) => ({ ...d, studentId: d.studentId || primaryId }));
  }

  const legacyCareer = safeJsonParse<CareerInterestResult | null>(storage.getItem(LEGACY_STORAGE_KEYS.CAREER_INTEREST), null);
  if (legacyCareer && !primaryBucket.careerInterest) {
    primaryBucket.careerInterest = { ...legacyCareer, studentId: legacyCareer.studentId || primaryId };
  }

  const legacyRoadmap = safeJsonParse<PersonalizedRoadmap | null>(storage.getItem(LEGACY_STORAGE_KEYS.ROADMAP), null);
  if (legacyRoadmap && !primaryBucket.roadmap) {
    primaryBucket.roadmap = { ...legacyRoadmap, studentId: legacyRoadmap.studentId || primaryId };
  }

  const legacySkillGaps = safeJsonParse<SkillGapItem[]>(storage.getItem(LEGACY_STORAGE_KEYS.SKILL_GAPS), []);
  if (Array.isArray(legacySkillGaps) && legacySkillGaps.length > 0 && primaryBucket.skillGaps.length === 0) {
    primaryBucket.skillGaps = legacySkillGaps.map((s) => ({ ...s, studentId: s.studentId || primaryId }));
  }

  const legacyMentor = safeJsonParse<MentorReview[]>(storage.getItem(LEGACY_STORAGE_KEYS.MENTOR_REVIEWS), []);
  if (Array.isArray(legacyMentor) && legacyMentor.length > 0 && primaryBucket.mentorReviews.length === 0) {
    primaryBucket.mentorReviews = legacyMentor.map((m) => ({ ...m, reviewedStudentId: m.reviewedStudentId || primaryId }));
  }

  const legacyReflections = safeJsonParse<StudentReflection[]>(storage.getItem(LEGACY_STORAGE_KEYS.REFLECTIONS), []);
  if (Array.isArray(legacyReflections) && legacyReflections.length > 0 && primaryBucket.reflections.length === 0) {
    primaryBucket.reflections = legacyReflections.map((r) => ({ ...r, studentId: r.studentId || primaryId }));
  }

  const legacyStudyPlan = safeJsonParse<StudyPlanSlot[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDY_PLAN), []);
  if (Array.isArray(legacyStudyPlan) && legacyStudyPlan.length > 0 && primaryBucket.studyPlanSlots.length === 0) {
    primaryBucket.studyPlanSlots = legacyStudyPlan.map((s) => ({ ...s, studentId: s.studentId || primaryId }));
  }

  const legacySmartNotes = safeJsonParse<SmartNoteItem[]>(storage.getItem(LEGACY_STORAGE_KEYS.SMART_NOTES), []);
  if (Array.isArray(legacySmartNotes) && legacySmartNotes.length > 0 && primaryBucket.smartNotes.length === 0) {
    primaryBucket.smartNotes = legacySmartNotes.map((n) => ({ ...n, studentId: n.studentId || primaryId }));
  }

  const legacyBookmarks = safeJsonParse<BookmarkItem[]>(storage.getItem(LEGACY_STORAGE_KEYS.BOOKMARKS), []);
  if (Array.isArray(legacyBookmarks) && legacyBookmarks.length > 0 && primaryBucket.bookmarks.length === 0) {
    primaryBucket.bookmarks = legacyBookmarks.map((b) => ({ ...b, studentId: b.studentId || primaryId }));
  }

  // Partition student-tagged arrays cleanly by studentId
  const legacyAptitude = safeJsonParse<AptitudeTestAttempt[]>(storage.getItem(LEGACY_STORAGE_KEYS.APTITUDE_ATTEMPTS), []);
  if (Array.isArray(legacyAptitude)) {
    for (const att of legacyAptitude) {
      if (!att || typeof att !== 'object') continue;
      const ownerId = sanitizeStudentIdToken(att.studentId) || primaryId;
      const target = getOrInitBucket(ownerId);
      if (!target.aptitudeAttempts.some((x) => x.id === att.id)) {
        target.aptitudeAttempts.push({ ...att, studentId: ownerId });
      }
    }
  }

  const legacyWeekly = safeJsonParse<WeeklyQuizAttemptResult[]>(storage.getItem(LEGACY_STORAGE_KEYS.WEEKLY_QUIZ_RESULTS), []);
  if (Array.isArray(legacyWeekly)) {
    for (const wk of legacyWeekly) {
      if (!wk || typeof wk !== 'object') continue;
      const ownerId = sanitizeStudentIdToken(wk.studentId) || primaryId;
      const target = getOrInitBucket(ownerId);
      const exists = target.weeklyQuizResults.some(
        (x) => (wk.attemptId && x.attemptId === wk.attemptId) || (x.quizId === wk.quizId && x.completedAt === wk.completedAt)
      );
      if (!exists) {
        target.weeklyQuizResults.push({ ...wk, studentId: ownerId });
      }
    }
  }

  const legacyMilestones = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.ACADEMIC_MILESTONES), []);
  if (Array.isArray(legacyMilestones)) {
    for (const ms of legacyMilestones) {
      if (!ms || typeof ms !== 'object') continue;
      const ownerId = sanitizeStudentIdToken(ms.studentId) || primaryId;
      const target = getOrInitBucket(ownerId);
      if (!target.academicMilestones.some((x: any) => x.id === ms.id)) {
        target.academicMilestones.push({ ...ms, studentId: ownerId });
      }
    }
  }

  const legacyAddSkills = safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.ADDITIONAL_SKILLS_PROGRESS), null);
  if (legacyAddSkills && Object.keys(primaryBucket.additionalSkillsProgress.completedLessons).length === 0) {
    primaryBucket.additionalSkillsProgress = normalizeAdditionalSkills(legacyAddSkills);
  }

  const legacyCareerV2 = safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.CAREER_ROADMAP_V2), null);
  if (legacyCareerV2 && !primaryBucket.careerRoadmapV2) {
    primaryBucket.careerRoadmapV2 = normalizeCareerRoadmapV2(legacyCareerV2);
  }

  const legacyProjects = safeJsonParse<Record<string, ProjectProgressRecord>>(
    storage.getItem(LEGACY_STORAGE_KEYS.CAREER_HANDS_ON_PROJECTS_PROGRESS),
    {}
  );
  if (legacyProjects && Object.keys(legacyProjects).length > 0 && Object.keys(primaryBucket.handsOnProjectsProgress).length === 0) {
    primaryBucket.handsOnProjectsProgress = legacyProjects;
  }

  const legacyAiAttempts = safeJsonParse<AIReadinessAssessmentAttempt[]>(
    storage.getItem(LEGACY_STORAGE_KEYS.AI_READINESS_ATTEMPTS),
    []
  );
  if (Array.isArray(legacyAiAttempts) && legacyAiAttempts.length > 0 && primaryBucket.aiReadinessAttempts.length === 0) {
    primaryBucket.aiReadinessAttempts = legacyAiAttempts.map((a) => ({ ...a, studentId: a.studentId || primaryId }));
  }

  const legacyAiPlan = safeJsonParse<Record<string, boolean>>(storage.getItem(LEGACY_STORAGE_KEYS.AI_READINESS_PLAN), {});
  if (legacyAiPlan && Object.keys(legacyAiPlan).length > 0 && Object.keys(primaryBucket.aiReadinessPlan).length === 0) {
    primaryBucket.aiReadinessPlan = legacyAiPlan;
  }

  const legacySyllabi = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDENT_SYLLABI), []);
  if (Array.isArray(legacySyllabi) && legacySyllabi.length > 0 && primaryBucket.studentSyllabi.length === 0) {
    primaryBucket.studentSyllabi = legacySyllabi;
  }

  const legacyBooks = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.STUDENT_BOOKS), []);
  if (Array.isArray(legacyBooks) && legacyBooks.length > 0 && primaryBucket.studentBooks.length === 0) {
    primaryBucket.studentBooks = legacyBooks;
  }

  const legacyChatSessions = safeJsonParse<any[]>(storage.getItem(LEGACY_STORAGE_KEYS.CHAT_SESSIONS), []);
  const legacyChatCurId = storage.getItem(LEGACY_STORAGE_KEYS.CHAT_CURRENT_ID) || '';
  const legacyChatAgent = storage.getItem(LEGACY_STORAGE_KEYS.CHAT_AGENT_MODE) || 'student_mentor';
  const legacyChatLang = storage.getItem(LEGACY_STORAGE_KEYS.CHAT_LANGUAGE) || 'auto';
  if ((Array.isArray(legacyChatSessions) && legacyChatSessions.length > 0) && !primaryBucket.chatState) {
    primaryBucket.chatState = {
      sessions: legacyChatSessions,
      currentSessionId: legacyChatCurId,
      selectedAgent: legacyChatAgent,
      preferredLanguage: legacyChatLang
    };
  }

  const legacyStudyPlanet = readLegacyStudyPlanet(storage);
  if (legacyStudyPlanet && !primaryBucket.studyPlanet) {
    primaryBucket.studyPlanet = legacyStudyPlanet;
  }

  const legacyCvFile = storage.getItem(LEGACY_STORAGE_KEYS.CV_FILENAME) || '';
  const legacyCvSkills = safeJsonParse<string[]>(storage.getItem(LEGACY_STORAGE_KEYS.CV_SKILLS), []);
  if ((legacyCvFile || legacyCvSkills.length > 0) && !primaryBucket.cvFileName && primaryBucket.cvSkills.length === 0) {
    primaryBucket.cvFileName = legacyCvFile;
    primaryBucket.cvSkills = Array.isArray(legacyCvSkills) ? legacyCvSkills : [];
  }

  const legacyMpcCoach = safeJsonParse<any[] | null>(storage.getItem(LEGACY_STORAGE_KEYS.MPC_ENGLISH_COACH), null);
  const legacyMpcScores = safeJsonParse<Record<string, number>>(storage.getItem(LEGACY_STORAGE_KEYS.MPC_QUIZ_SCORES), {});
  if ((legacyMpcCoach || Object.keys(legacyMpcScores).length > 0) && !primaryBucket.mpcLearning) {
    primaryBucket.mpcLearning = {
      englishCoachMessages: Array.isArray(legacyMpcCoach) ? legacyMpcCoach : null,
      quizScores: legacyMpcScores && typeof legacyMpcScores === 'object' ? legacyMpcScores : {}
    };
  }

  const legacyAvatar = safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.PLAYER_AVATAR), null);
  if (legacyAvatar && !primaryBucket.playerAvatar) {
    primaryBucket.playerAvatar = legacyAvatar;
  }

  const legacyGame = safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.GAME_PROGRESS), null);
  if (legacyGame && !primaryBucket.gameProgress) {
    primaryBucket.gameProgress = legacyGame;
  }

  const legacyCalendar = safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.ACADEMIC_CALENDAR_CONFIG), null);
  if (legacyCalendar && !primaryBucket.academicCalendarConfig) {
    primaryBucket.academicCalendarConfig = legacyCalendar;
  }

  // Write and verify every bucket BEFORE cleaning up legacy flat keys
  let allVerified = true;
  for (const [sid, bucket] of bucketsToWrite.entries()) {
    const res = writeBucketVerified(sid, bucket);
    if (!res.ok) {
      allVerified = false;
      break;
    }
  }

  if (allVerified) {
    const regRes = writeProfilesRegistry(registry);
    const activeRes = safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, currentActiveId || primaryId);
    if (!regRes.ok || !activeRes.ok) {
      allVerified = false;
    }
  }

  if (!allVerified) {
    // Abort cleanup so legacy keys remain intact as safe fallback
    migrationCheckedInSession = true;
    return;
  }

  // Verification succeeded: remove legacy un-scoped per-student keys (preserve WEEKLY_QUIZ_AI_CACHE which is global syllabus cache)
  const keysToKeepGlobal = new Set<string>([
    LEGACY_STORAGE_KEYS.WEEKLY_QUIZ_AI_CACHE,
    LEGACY_STORAGE_KEYS.STUDENT_CLIENT_ID
  ]);
  for (const k of Object.values(LEGACY_STORAGE_KEYS)) {
    if (!keysToKeepGlobal.has(k)) {
      safeRemoveRaw(k);
    }
  }

  safeSetRaw(
    V2_KEYS.MIGRATION_META,
    JSON.stringify({
      version: 2,
      status: 'verified',
      migratedAt: new Date().toISOString(),
      primaryStudentId: primaryId,
      migratedStudentCount: bucketsToWrite.size
    })
  );
  migrationCheckedInSession = true;
}

function getActiveStudentIdInternal(): string {
  ensureMigrated();
  const storage = getBrowserStorage();
  if (!storage) return 'student_local';

  const savedActive = sanitizeStudentIdToken(storage.getItem(V2_KEYS.ACTIVE_STUDENT_ID));
  if (savedActive) return savedActive;

  const registry = readProfilesRegistry();
  const profileIds = Object.keys(registry);
  if (profileIds.length > 0) {
    safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, profileIds[0]);
    return profileIds[0];
  }

  const clientId = sanitizeStudentIdToken(storage.getItem(LEGACY_STORAGE_KEYS.STUDENT_CLIENT_ID));
  if (clientId) {
    safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, clientId);
    return clientId;
  }

  const created = `stu_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  safeSetRaw(LEGACY_STORAGE_KEYS.STUDENT_CLIENT_ID, created);
  safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, created);
  return created;
}

function resolveTargetStudentId(explicitStudentId?: string): string {
  const clean = sanitizeStudentIdToken(explicitStudentId);
  return clean || getActiveStudentIdInternal();
}

function readBucket(studentId?: string): StudentDataBucketV2 {
  const resolvedId = resolveTargetStudentId(studentId);
  return readBucketRaw(resolvedId) || createEmptyBucket(resolvedId);
}

function updateBucket(
  studentId: string | undefined,
  mutator: (bucket: StudentDataBucketV2) => StudentDataBucketV2
): StorageWriteResult {
  const resolvedId = resolveTargetStudentId(studentId);
  const current = readBucket(resolvedId);
  const next = mutator(current);
  return writeBucketVerified(resolvedId, next);
}

export const storageService = {
  getLastStorageError(): string | null {
    return lastStorageError;
  },

  clearLastStorageError(): void {
    lastStorageError = null;
  },

  getActiveStudentId(): string {
    return getActiveStudentIdInternal();
  },

  isMinorProfile(profile?: StudentProfile | null): boolean {
    return isMinorStudent(profile);
  },

  /**
   * Builds minimal academic context for AI services.
   * Never sends email, phone, age, or student IDs.
   * For students under 18, also omits personal name to uphold minor privacy safeguards.
   */
  getSafeAiStudentContext(
    profile?: StudentProfile | null,
    assessmentResults: AssessmentResult[] = []
  ): Record<string, any> | undefined {
    if (!profile) return undefined;
    const isMinor = isMinorStudent(profile);
    return {
      // Never send email, phone, age, or IDs to AI services
      name: isMinor ? undefined : profile.name?.trim().slice(0, 50) || undefined,
      educationLevel: profile.educationLevel || undefined,
      classOrDegree: profile.classOrDegree || profile.course || undefined,
      streamOrGroup: profile.streamOrGroup || undefined,
      specialization: profile.specialization || undefined,
      yearOfStudy: profile.yearOfStudy || undefined,
      boardOrUniversity: profile.boardOrUniversity || undefined,
      careerGoals: profile.careerGoals ? profile.careerGoals.slice(0, 300) : undefined,
      interests: Array.isArray(profile.interests) ? profile.interests.slice(0, 8) : undefined,
      isMinorProtected: isMinor ? true : undefined,
      assessmentSummary:
        assessmentResults.length > 0
          ? assessmentResults
              .slice(0, 3)
              .map((r) => `${r.assessmentTitle}: ${r.percentage}%`)
              .join(', ')
          : undefined
    };
  },

  getSavedProfiles(): StudentProfile[] {
    ensureMigrated();
    const registry = readProfilesRegistry();
    return Object.values(registry).sort(
      (a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime()
    );
  },

  switchActiveProfile(studentId: string): boolean {
    ensureMigrated();
    const cleanId = sanitizeStudentIdToken(studentId);
    if (!cleanId) return false;
    const registry = readProfilesRegistry();
    if (!registry[cleanId] && !readBucketRaw(cleanId)) return false;
    const res = safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, cleanId);
    return res.ok;
  },

  createFreshStudentWorkspaceId(): string {
    ensureMigrated();
    const newId = `student-${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, newId);
    return newId;
  },

  syncAuthenticatedWorkspace(studentId: string): StorageWriteResult {
    ensureMigrated();
    const cleanId = sanitizeStudentIdToken(studentId);
    if (!cleanId) {
      return { ok: false, error: 'Invalid authenticated student ID.' };
    }
    const activeRes = safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, cleanId);
    if (!activeRes.ok) return activeRes;
    if (!readBucketRaw(cleanId)) {
      const bucketRes = writeBucketVerified(cleanId, createEmptyBucket(cleanId));
      if (!bucketRes.ok) return bucketRes;
    }
    return { ok: true };
  },

  getProfile(studentId?: string): StudentProfile | null {
    ensureMigrated();
    const resolvedId = studentId ? sanitizeStudentIdToken(studentId) : getActiveStudentIdInternal();
    if (!resolvedId) return null;
    const registry = readProfilesRegistry();
    return registry[resolvedId] || null;
  },

  saveProfile(profile: StudentProfile): StorageWriteResult {
    ensureMigrated();
    const sanitized = sanitizeProfileRecord(profile);
    if (!sanitized) {
      lastStorageError = 'Profile must include a valid student name.';
      return { ok: false, error: lastStorageError };
    }

    const storage = getBrowserStorage();
    const currentActiveId = getActiveStudentIdInternal();
    const registry = readProfilesRegistry();

    // If an active student is creating a profile for the first time without an existing registry entry,
    // adopt and merge pre-onboarding learning progress cleanly so no records are disconnected.
    const previousActiveHadProfile = Boolean(registry[currentActiveId]);
    if (!previousActiveHadProfile && sanitized.id !== currentActiveId) {
      const preOnboardingBucket = readBucketRaw(currentActiveId);
      if (preOnboardingBucket) {
        const existingTargetBucket = readBucketRaw(sanitized.id) || createEmptyBucket(sanitized.id);
        const mergedBucket: StudentDataBucketV2 = {
          ...existingTargetBucket,
          ...preOnboardingBucket,
          studentId: sanitized.id,
          updatedAt: new Date().toISOString(),
          assessments: [
            ...existingTargetBucket.assessments,
            ...preOnboardingBucket.assessments.map((a) => ({ ...a, studentId: sanitized.id }))
          ].filter((v, i, arr) => arr.findIndex((t) => t.id === v.id) === i),
          degreeDiplomaResults: [
            ...existingTargetBucket.degreeDiplomaResults,
            ...preOnboardingBucket.degreeDiplomaResults.map((d) => ({ ...d, studentId: sanitized.id }))
          ].filter((v, i, arr) => arr.findIndex((t) => t.id === v.id) === i),
          aptitudeAttempts: [
            ...existingTargetBucket.aptitudeAttempts,
            ...preOnboardingBucket.aptitudeAttempts.map((a) => ({ ...a, studentId: sanitized.id }))
          ].filter((v, i, arr) => arr.findIndex((t) => t.id === v.id) === i),
          weeklyQuizResults: [
            ...existingTargetBucket.weeklyQuizResults,
            ...preOnboardingBucket.weeklyQuizResults.map((w) => ({ ...w, studentId: sanitized.id }))
          ].filter(
            (v, i, arr) =>
              arr.findIndex(
                (t) =>
                  (t.attemptId && t.attemptId === v.attemptId) ||
                  (t.quizId === v.quizId && t.completedAt === v.completedAt)
              ) === i
          ),
          academicMilestones: [
            ...existingTargetBucket.academicMilestones,
            ...preOnboardingBucket.academicMilestones.map((m) => ({ ...m, studentId: sanitized.id }))
          ].filter((v, i, arr) => arr.findIndex((t) => t.id === v.id) === i),
          aiReadinessAttempts: [
            ...existingTargetBucket.aiReadinessAttempts,
            ...preOnboardingBucket.aiReadinessAttempts.map((a) => ({ ...a, studentId: sanitized.id }))
          ].filter((v, i, arr) => arr.findIndex((t) => t.id === v.id) === i),
          skillGaps: (preOnboardingBucket.skillGaps.length > 0
            ? preOnboardingBucket.skillGaps
            : existingTargetBucket.skillGaps
          ).map((s) => ({ ...s, studentId: sanitized.id })),
          mentorReviews: (preOnboardingBucket.mentorReviews.length > 0
            ? preOnboardingBucket.mentorReviews
            : existingTargetBucket.mentorReviews
          ).map((m) => ({ ...m, reviewedStudentId: sanitized.id })),
          reflections: (preOnboardingBucket.reflections.length > 0
            ? preOnboardingBucket.reflections
            : existingTargetBucket.reflections
          ).map((r) => ({ ...r, studentId: sanitized.id })),
          studyPlanSlots: (preOnboardingBucket.studyPlanSlots.length > 0
            ? preOnboardingBucket.studyPlanSlots
            : existingTargetBucket.studyPlanSlots
          ).map((s) => ({ ...s, studentId: sanitized.id })),
          smartNotes: (preOnboardingBucket.smartNotes.length > 0
            ? preOnboardingBucket.smartNotes
            : existingTargetBucket.smartNotes
          ).map((n) => ({ ...n, studentId: sanitized.id })),
          bookmarks: (preOnboardingBucket.bookmarks.length > 0
            ? preOnboardingBucket.bookmarks
            : existingTargetBucket.bookmarks
          ).map((b) => ({ ...b, studentId: sanitized.id })),
          careerInterest: preOnboardingBucket.careerInterest
            ? { ...preOnboardingBucket.careerInterest, studentId: sanitized.id }
            : existingTargetBucket.careerInterest,
          roadmap: preOnboardingBucket.roadmap
            ? { ...preOnboardingBucket.roadmap, studentId: sanitized.id }
            : existingTargetBucket.roadmap,
          handsOnProjectsProgress: {
            ...existingTargetBucket.handsOnProjectsProgress,
            ...preOnboardingBucket.handsOnProjectsProgress
          },
          additionalSkillsProgress: {
            completedLessons: {
              ...existingTargetBucket.additionalSkillsProgress?.completedLessons,
              ...preOnboardingBucket.additionalSkillsProgress?.completedLessons
            },
            lessonQuizStates: {
              ...existingTargetBucket.additionalSkillsProgress?.lessonQuizStates,
              ...preOnboardingBucket.additionalSkillsProgress?.lessonQuizStates
            },
            courseFinalQuizStates: {
              ...existingTargetBucket.additionalSkillsProgress?.courseFinalQuizStates,
              ...preOnboardingBucket.additionalSkillsProgress?.courseFinalQuizStates
            },
            bookmarkedLessons: {
              ...existingTargetBucket.additionalSkillsProgress?.bookmarkedLessons,
              ...preOnboardingBucket.additionalSkillsProgress?.bookmarkedLessons
            },
            lastOpenedCourseId:
              preOnboardingBucket.additionalSkillsProgress?.lastOpenedCourseId ||
              existingTargetBucket.additionalSkillsProgress?.lastOpenedCourseId,
            lastOpenedLessonId:
              preOnboardingBucket.additionalSkillsProgress?.lastOpenedLessonId ||
              existingTargetBucket.additionalSkillsProgress?.lastOpenedLessonId
          },
          chatState: preOnboardingBucket.chatState || existingTargetBucket.chatState,
          studyPlanet: preOnboardingBucket.studyPlanet || existingTargetBucket.studyPlanet,
          cvFileName: preOnboardingBucket.cvFileName || existingTargetBucket.cvFileName,
          cvSkills: Array.from(
            new Set([...(existingTargetBucket.cvSkills || []), ...(preOnboardingBucket.cvSkills || [])])
          ),
          mpcLearning: preOnboardingBucket.mpcLearning || existingTargetBucket.mpcLearning,
          playerAvatar: preOnboardingBucket.playerAvatar || existingTargetBucket.playerAvatar,
          gameProgress: preOnboardingBucket.gameProgress || existingTargetBucket.gameProgress,
          academicCalendarConfig:
            preOnboardingBucket.academicCalendarConfig || existingTargetBucket.academicCalendarConfig
        };

        const writeRes = writeBucketVerified(sanitized.id, mergedBucket);
        if (writeRes.ok) {
          safeRemoveRaw(getBucketKey(currentActiveId));
          // Migrate server-side records asynchronously
          this.migrateServerStudentData(currentActiveId, sanitized.id).catch(() => {});
        }
      }
    }

    registry[sanitized.id] = sanitized;
    const regRes = writeProfilesRegistry(registry);
    if (!regRes.ok) return regRes;

    const activeRes = safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, sanitized.id);
    if (!activeRes.ok) return activeRes;

    // Ensure student bucket exists cleanly
    if (storage && !readBucketRaw(sanitized.id)) {
      writeBucketVerified(sanitized.id, createEmptyBucket(sanitized.id));
    }

    return { ok: true };
  },

  getAssessmentResults(studentId?: string): AssessmentResult[] {
    return readBucket(studentId).assessments;
  },

  saveAssessmentResult(result: AssessmentResult, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || result.studentId);
    const scopedResult: AssessmentResult = { ...result, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      assessments: [scopedResult, ...bucket.assessments.filter((r) => r.id !== scopedResult.id)].slice(0, 100)
    }));
  },

  getDegreeDiplomaResults(studentId?: string): DegreeDiplomaAssessmentResult[] {
    return readBucket(studentId).degreeDiplomaResults;
  },

  saveDegreeDiplomaResult(result: DegreeDiplomaAssessmentResult, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || result.studentId);
    const scoped: DegreeDiplomaAssessmentResult = { ...result, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      degreeDiplomaResults: [scoped, ...bucket.degreeDiplomaResults.filter((r) => r.id !== scoped.id)].slice(0, 50)
    }));
  },

  getCareerInterestResult(studentId?: string): CareerInterestResult | null {
    return readBucket(studentId).careerInterest;
  },

  saveCareerInterestResult(result: CareerInterestResult, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || result.studentId);
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      careerInterest: { ...result, studentId: resolvedId }
    }));
  },

  getPersonalizedRoadmap(studentId?: string): PersonalizedRoadmap | null {
    return readBucket(studentId).roadmap;
  },

  savePersonalizedRoadmap(roadmap: PersonalizedRoadmap, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || roadmap.studentId);
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      roadmap: { ...roadmap, studentId: resolvedId }
    }));
  },

  getSkillGapItems(studentId?: string): SkillGapItem[] {
    return readBucket(studentId).skillGaps;
  },

  saveSkillGapItems(items: SkillGapItem[], studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId);
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      skillGaps: items.map((item) => ({ ...item, studentId: resolvedId }))
    }));
  },

  getMentorReviews(studentId?: string): MentorReview[] {
    return readBucket(studentId).mentorReviews;
  },

  saveMentorReview(review: MentorReview, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || review.reviewedStudentId);
    const scoped: MentorReview = { ...review, reviewedStudentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      mentorReviews: [scoped, ...bucket.mentorReviews.filter((r) => r.id !== scoped.id)]
    }));
  },

  getStudentReflections(studentId?: string): StudentReflection[] {
    return readBucket(studentId).reflections;
  },

  saveStudentReflection(entry: StudentReflection, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || entry.studentId);
    const scoped: StudentReflection = { ...entry, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      reflections: [scoped, ...bucket.reflections.filter((r) => r.id !== scoped.id)]
    }));
  },

  getStudyPlanSlots(studentId?: string): StudyPlanSlot[] {
    return readBucket(studentId).studyPlanSlots;
  },

  saveStudyPlanSlots(slots: StudyPlanSlot[], studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId);
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      studyPlanSlots: slots.map((s) => ({ ...s, studentId: resolvedId }))
    }));
  },

  getSmartNotes(studentId?: string): SmartNoteItem[] {
    return readBucket(studentId).smartNotes;
  },

  saveSmartNotes(notes: SmartNoteItem[], studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId);
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      smartNotes: notes.map((n) => ({ ...n, studentId: resolvedId }))
    }));
  },

  getBookmarks(studentId?: string): BookmarkItem[] {
    return readBucket(studentId).bookmarks;
  },

  saveBookmark(bookmark: BookmarkItem, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || bookmark.studentId);
    const scoped: BookmarkItem = { ...bookmark, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      bookmarks: [scoped, ...bucket.bookmarks.filter((b) => b.id !== scoped.id)].slice(0, 200)
    }));
  },

  removeBookmark(bookmarkId: string, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId);
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      bookmarks: bucket.bookmarks.filter((b) => b.id !== bookmarkId)
    }));
  },

  getOrCreateStudentId(profile?: StudentProfile | null): string {
    const fromProfile = sanitizeStudentIdToken(profile?.id);
    if (fromProfile) return fromProfile;
    return getActiveStudentIdInternal();
  },

  getOrCreateStudentClientId(): string {
    const activeProfile = this.getProfile();
    if (activeProfile?.id) return activeProfile.id;
    return getActiveStudentIdInternal();
  },

  getAptitudeAttempts(studentId?: string): AptitudeTestAttempt[] {
    const resolvedId = resolveTargetStudentId(studentId);
    return readBucket(resolvedId).aptitudeAttempts.map((a) =>
      !a.studentId || a.studentId === resolvedId ? { ...a, studentId: resolvedId } : a
    );
  },

  saveAptitudeAttempt(attempt: AptitudeTestAttempt): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(attempt.studentId);
    const scoped: AptitudeTestAttempt = { ...attempt, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      aptitudeAttempts: [scoped, ...bucket.aptitudeAttempts.filter((a) => a.id !== scoped.id)].slice(0, 100)
    }));
  },

  mergeAptitudeAttempts(serverAttempts: AptitudeTestAttempt[], studentId: string): AptitudeTestAttempt[] {
    const resolvedId = resolveTargetStudentId(studentId);
    const bucket = readBucket(resolvedId);
    const map = new Map<string, AptitudeTestAttempt>();
    for (const a of bucket.aptitudeAttempts) {
      if (!a.studentId || a.studentId === resolvedId) {
        map.set(a.id, { ...a, studentId: resolvedId });
      }
    }
    for (const a of serverAttempts) {
      if (!a?.id) continue;
      map.set(a.id, { ...a, studentId: resolvedId });
    }
    const merged = Array.from(map.values())
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
      .slice(0, 100);
    updateBucket(resolvedId, (cur) => ({ ...cur, aptitudeAttempts: merged }));
    return merged;
  },

  getAdditionalSkillsProgress(studentId?: string): AdditionalSkillsProgress {
    return readBucket(studentId).additionalSkillsProgress;
  },

  saveAdditionalSkillsProgress(progress: AdditionalSkillsProgress, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      additionalSkillsProgress: normalizeAdditionalSkills(progress)
    }));
  },

  getCareerRoadmapProgress(studentId?: string): CareerRoadmapProgressState | null {
    return readBucket(studentId).careerRoadmapV2;
  },

  saveCareerRoadmapProgress(progress: CareerRoadmapProgressState, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      careerRoadmapV2: progress
    }));
  },

  getHandsOnProjectsProgress(studentId?: string): Record<string, ProjectProgressRecord> {
    return readBucket(studentId).handsOnProjectsProgress;
  },

  saveHandsOnProjectProgress(record: ProjectProgressRecord, studentId?: string): { ok: boolean; error?: string } {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      handsOnProjectsProgress: {
        ...bucket.handsOnProjectsProgress,
        [record.projectId]: record
      }
    }));
  },

  getAvailableStudentSkillsSummary(studentId?: string): string[] {
    const bucket = readBucket(studentId);
    const collected = new Set<string>();
    bucket.skillGaps.forEach((item) => {
      if (item?.skillName && typeof item.skillName === 'string' && item.skillName.trim()) {
        collected.add(item.skillName.trim());
      }
    });
    const trackedSkills = bucket.studyPlanet?.skillsInProgress;
    if (Array.isArray(trackedSkills)) {
      trackedSkills.forEach((sk: any) => {
        if (sk?.skillName && typeof sk.skillName === 'string' && sk.skillName.trim()) {
          collected.add(sk.skillName.trim());
        }
      });
    }
    if (Array.isArray(bucket.cvSkills)) {
      bucket.cvSkills.forEach((sk) => {
        if (typeof sk === 'string' && sk.trim()) collected.add(sk.trim());
      });
    }
    return Array.from(collected);
  },

  getAIReadinessAttempts(studentId?: string): AIReadinessAssessmentAttempt[] {
    return readBucket(studentId).aiReadinessAttempts;
  },

  saveAIReadinessAttempt(attempt: AIReadinessAssessmentAttempt, studentId?: string): { ok: boolean; error?: string } {
    const resolvedId = resolveTargetStudentId(studentId || attempt.studentId);
    const scoped = { ...attempt, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      aiReadinessAttempts: [scoped, ...bucket.aiReadinessAttempts.filter((a) => a.id !== scoped.id)].slice(0, 50)
    }));
  },

  getAIReadinessPlanProgress(studentId?: string): Record<string, boolean> {
    return readBucket(studentId).aiReadinessPlan;
  },

  saveAIReadinessPlanProgress(progress: Record<string, boolean>, studentId?: string): { ok: boolean; error?: string } {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      aiReadinessPlan: progress && typeof progress === 'object' ? progress : {}
    }));
  },

  getStudentSyllabi(studentId?: string): any[] {
    return readBucket(studentId).studentSyllabi;
  },

  saveStudentSyllabus(item: any, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      studentSyllabi: [item, ...bucket.studentSyllabi.filter((s: any) => s.id !== item.id)]
    }));
  },

  deleteStudentSyllabus(id: string, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      studentSyllabi: bucket.studentSyllabi.filter((s: any) => s.id !== id)
    }));
  },

  getStudentBookMaterials(studentId?: string): any[] {
    return readBucket(studentId).studentBooks;
  },

  saveStudentBookMaterial(item: any, studentId?: string): StorageWriteResult {
    // Keep browser storage fast & quota-safe by capping stored raw binary data URLs to ~220KB
    // (larger PDFs keep their pdfFileName & extractedText/pastedContent in storage, and raw bytes in session memory)
    const safeItem =
      item && typeof item === 'object' && typeof item.pdfFileData === 'string' && item.pdfFileData.length > 220000
        ? { ...item, pdfFileData: undefined }
        : item;
    return updateBucket(studentId, (bucket) => {
      const exists = bucket.studentBooks.some((b: any) => b.id === safeItem.id);
      const nextBooks = exists
        ? bucket.studentBooks.map((b: any) => (b.id === safeItem.id ? safeItem : b))
        : [safeItem, ...bucket.studentBooks];
      return {
        ...bucket,
        studentBooks: nextBooks
      };
    });
  },

  deleteStudentBookMaterial(id: string, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      studentBooks: bucket.studentBooks.filter((b: any) => b.id !== id)
    }));
  },

  getStudentDegreeSubjects(studentId?: string): any[] {
    return readBucket(studentId).studentDegreeSubjects;
  },

  saveStudentDegreeSubject(item: any, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => {
      const exists = bucket.studentDegreeSubjects.some((s: any) => s.id === item.id);
      const nextSubjects = exists
        ? bucket.studentDegreeSubjects.map((s: any) => (s.id === item.id ? item : s))
        : [item, ...bucket.studentDegreeSubjects];
      return {
        ...bucket,
        studentDegreeSubjects: nextSubjects
      };
    });
  },

  deleteStudentDegreeSubject(id: string, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      studentDegreeSubjects: bucket.studentDegreeSubjects.filter((s: any) => s.id !== id)
    }));
  },

  getStudentTextbookStudyKits(studentId?: string): Record<string, any> {
    return readBucket(studentId).studentTextbookStudyKits;
  },

  saveStudentTextbookStudyKit(kitKey: string, kitData: any, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => {
      const existing = bucket.studentTextbookStudyKits || {};
      const next = { ...existing, [kitKey]: kitData };
      // Cap at 40 cached study kits per student to prevent quota bloat
      const keys = Object.keys(next);
      if (keys.length > 40) {
        keys.slice(0, keys.length - 40).forEach((oldKey) => delete next[oldKey]);
      }
      return {
        ...bucket,
        studentTextbookStudyKits: next
      };
    });
  },

  deleteStudentTextbookStudyKitsByBookId(bookId: string, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => {
      const existing = bucket.studentTextbookStudyKits || {};
      const filtered: Record<string, any> = {};
      for (const [k, v] of Object.entries(existing)) {
        if (!k.includes(`::${bookId}::`)) {
          filtered[k] = v;
        }
      }
      return {
        ...bucket,
        studentTextbookStudyKits: filtered
      };
    });
  },

  getWeeklyQuizAttempts(studentId?: string): WeeklyQuizAttemptResult[] {
    const resolvedId = resolveTargetStudentId(studentId);
    const list = readBucket(resolvedId).weeklyQuizResults;
    return [...list]
      .map((a) => (!a.studentId || a.studentId === resolvedId ? { ...a, studentId: resolvedId } : a))
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
  },

  saveWeeklyQuizAttempt(attempt: WeeklyQuizAttemptResult): WeeklyQuizAttemptResult[] {
    const resolvedId = resolveTargetStudentId(attempt.studentId);
    const scoped: WeeklyQuizAttemptResult = { ...attempt, studentId: resolvedId };
    let nextList: WeeklyQuizAttemptResult[] = [scoped];
    updateBucket(resolvedId, (bucket) => {
      const deduped = scoped.attemptId
        ? bucket.weeklyQuizResults.filter((a) => a.attemptId !== scoped.attemptId)
        : bucket.weeklyQuizResults;
      nextList = [scoped, ...deduped].sort(
        (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      );
      return { ...bucket, weeklyQuizResults: nextList };
    });
    return nextList;
  },

  mergeWeeklyQuizAttempts(serverAttempts: WeeklyQuizAttemptResult[], studentId?: string): WeeklyQuizAttemptResult[] {
    const resolvedId = resolveTargetStudentId(studentId);
    const bucket = readBucket(resolvedId);
    const map = new Map<string, WeeklyQuizAttemptResult>();
    const getKey = (a: WeeklyQuizAttemptResult, idx: number) =>
      a.attemptId || `${a.quizId}__${a.completedAt}__${idx}`;

    bucket.weeklyQuizResults.forEach((a, idx) => {
      if (!a.studentId || a.studentId === resolvedId) {
        map.set(getKey(a, idx), { ...a, studentId: resolvedId });
      }
    });
    if (Array.isArray(serverAttempts)) {
      serverAttempts.forEach((a, idx) => {
        if (a && typeof a === 'object') {
          map.set(getKey(a, idx + 10000), { ...a, studentId: resolvedId });
        }
      });
    }
    const merged = Array.from(map.values()).sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );
    updateBucket(resolvedId, (cur) => ({ ...cur, weeklyQuizResults: merged }));
    return merged;
  },

  async syncWeeklyQuizAttemptsWithServer(studentId: string): Promise<WeeklyQuizAttemptResult[]> {
    const resolvedId = resolveTargetStudentId(studentId);
    if (!resolvedId) return this.getWeeklyQuizAttempts();
    try {
      const res = await fetch(`/api/weekly-quiz/attempts?studentId=${encodeURIComponent(resolvedId)}`, {
        credentials: 'same-origin'
      });
      if (!res.ok) return this.getWeeklyQuizAttempts(resolvedId);
      const data = await res.json();
      const serverAttempts: WeeklyQuizAttemptResult[] = Array.isArray(data?.attempts) ? data.attempts : [];
      return this.mergeWeeklyQuizAttempts(serverAttempts, resolvedId);
    } catch {
      return this.getWeeklyQuizAttempts(resolvedId);
    }
  },

  async saveWeeklyQuizAttemptToServer(attempt: WeeklyQuizAttemptResult): Promise<void> {
    try {
      await fetch('/api/weekly-quiz/attempts', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attempt })
      });
    } catch {
      // Local storage already preserves the full attempt safely
    }
  },

  getCachedWeeklyAiQuizzes(): Record<string, WeeklyQuizDefinition> {
    const storage = getBrowserStorage();
    if (!storage) return {};
    const parsed = safeJsonParse<any>(storage.getItem(LEGACY_STORAGE_KEYS.WEEKLY_QUIZ_AI_CACHE), {});
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  },

  saveCachedWeeklyAiQuiz(quiz: WeeklyQuizDefinition): Record<string, WeeklyQuizDefinition> {
    const existing = this.getCachedWeeklyAiQuizzes();
    const updated = { ...existing, [quiz.id]: quiz };
    safeSetRaw(LEGACY_STORAGE_KEYS.WEEKLY_QUIZ_AI_CACHE, JSON.stringify(updated));
    return updated;
  },

  // Scoped Chat History
  getChatState(studentId?: string): ChatPersistedState | null {
    return readBucket(studentId).chatState;
  },

  saveChatState(chatState: ChatPersistedState, studentId?: string): StorageWriteResult {
    // Strip heavy base64 attachment blobs on older messages beyond last 6 to stay well under storage quota
    const sanitizedSessions = Array.isArray(chatState.sessions)
      ? chatState.sessions.slice(0, 30).map((sess: any) => ({
          ...sess,
          messages: Array.isArray(sess.messages)
            ? sess.messages.slice(-50).map((m: any, idx: number, arr: any[]) => {
                if (idx < arr.length - 4 && m?.attachment?.data && m.attachment.data.length > 40000) {
                  return {
                    ...m,
                    attachment: {
                      ...m.attachment,
                      data: undefined
                    }
                  };
                }
                return m;
              })
            : []
        }))
      : [];

    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      chatState: {
        sessions: sanitizedSessions,
        currentSessionId: chatState.currentSessionId || '',
        selectedAgent: chatState.selectedAgent || 'student_mentor',
        preferredLanguage: chatState.preferredLanguage || 'auto'
      }
    }));
  },

  // Scoped Study Planet State
  getStudyPlanetState(studentId?: string): StudyPlanetPersistedState | null {
    return readBucket(studentId).studyPlanet;
  },

  saveStudyPlanetState(studyPlanet: StudyPlanetPersistedState, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      studyPlanet
    }));
  },

  // Scoped CV Filename & Extracted Skills
  getCvProfileData(studentId?: string): { cvFileName: string; cvSkills: string[] } {
    const b = readBucket(studentId);
    return { cvFileName: b.cvFileName, cvSkills: b.cvSkills };
  },

  saveCvProfileData(cvFileName: string, cvSkills: string[], studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      cvFileName: typeof cvFileName === 'string' ? cvFileName.slice(0, 140) : '',
      cvSkills: Array.isArray(cvSkills)
        ? cvSkills.filter((s) => typeof s === 'string' && s.trim()).map((s) => s.trim().slice(0, 80)).slice(0, 50)
        : []
    }));
  },

  clearCvProfileData(studentId?: string): StorageWriteResult {
    return this.saveCvProfileData('', [], studentId);
  },

  // Scoped MPC English Coach & Scores
  getMpcLearningState(studentId?: string): MpcLearningPersistedState | null {
    return readBucket(studentId).mpcLearning;
  },

  saveMpcLearningState(state: MpcLearningPersistedState, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      mpcLearning: state
    }));
  },

  // Scoped Academic Progression Milestones & Calendar Config
  getAcademicMilestones(studentId?: string): any[] {
    const resolvedId = resolveTargetStudentId(studentId);
    return readBucket(resolvedId).academicMilestones.map((m: any) =>
      !m.studentId || m.studentId === resolvedId ? { ...m, studentId: resolvedId } : m
    );
  },

  saveAcademicMilestone(milestone: any, studentId?: string): StorageWriteResult {
    const resolvedId = resolveTargetStudentId(studentId || milestone?.studentId);
    const scoped = { ...milestone, studentId: resolvedId };
    return updateBucket(resolvedId, (bucket) => ({
      ...bucket,
      academicMilestones: [scoped, ...bucket.academicMilestones.filter((m: any) => m.id !== scoped.id)].slice(0, 50)
    }));
  },

  getAcademicCalendarConfig(studentId?: string): any | null {
    return readBucket(studentId).academicCalendarConfig;
  },

  saveAcademicCalendarConfig(config: any, studentId?: string): StorageWriteResult {
    return updateBucket(studentId, (bucket) => ({
      ...bucket,
      academicCalendarConfig: config
    }));
  },

  // Project Studio helpers
  normalizeProjectWorkStatus(record?: ProjectProgressRecord): ProjectWorkStatus {
    if (!record) return 'not_started';
    if (record.workStatus) return record.workStatus;
    if (record.status === 'completed') return 'completed';
    if (record.status === 'in_progress') return 'in_progress';
    return 'not_started';
  },

  normalizeProjectSubmissionStatus(record?: ProjectProgressRecord): ProjectSubmissionStatus {
    if (!record) return 'not_submitted';
    return record.submissionStatus === 'submitted' ? 'submitted' : 'not_submitted';
  },

  async fetchProjectSubmissionsWithStatus(): Promise<{
    ok: boolean;
    submissions: ProjectStudioSubmissionRecord[];
    error?: string;
  }> {
    const studentId = this.getOrCreateStudentClientId();
    try {
      const res = await fetch(`/api/projects/submissions?studentId=${encodeURIComponent(studentId)}`, {
        credentials: 'same-origin'
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        return {
          ok: false,
          submissions: [],
          error: errBody?.error || `Server returned ${res.status} while loading saved submissions.`
        };
      }
      const data = await res.json();
      return {
        ok: true,
        submissions: Array.isArray(data?.submissions) ? data.submissions : []
      };
    } catch (err: any) {
      return {
        ok: false,
        submissions: [],
        error: err?.message || 'Unable to reach submission storage endpoint.'
      };
    }
  },

  async fetchProjectSubmissions(): Promise<ProjectStudioSubmissionRecord[]> {
    const res = await this.fetchProjectSubmissionsWithStatus();
    return res.submissions;
  },

  async submitProjectToStudio(params: {
    project: IndustryProject;
    progress?: ProjectProgressRecord;
    evidence: ProjectSubmissionEvidence;
  }): Promise<{
    ok: boolean;
    submission?: ProjectStudioSubmissionRecord;
    updatedProgress?: ProjectProgressRecord;
    error?: string;
  }> {
    const { project, progress, evidence } = params;
    const studentId = this.getOrCreateStudentClientId();
    const currentWorkStatus = this.normalizeProjectWorkStatus(progress);
    const completedSteps = progress?.completedStepNumbers ?? [];
    const completedDeliverables = progress?.completedDeliverables ?? [];
    const checkedRubricIds = progress?.checkedRubricIds ?? [];

    try {
      const res = await fetch('/api/projects/submissions', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          projectId: project.id,
          projectTitle: project.title,
          streamId: project.streamId,
          specialization: project.specialization,
          academicLevel: project.academicLevel,
          workStatusAtSubmission: currentWorkStatus,
          milestoneProgress: {
            completedSteps,
            totalSteps: project.stepByStepInstructions.length,
            completedDeliverables,
            checkedRubricIds
          },
          rubricCriteria: project.evaluationChecklist.map((c) => ({
            id: c.id,
            criterion: c.criterion,
            weightLabel: c.weightLabel
          })),
          evidence
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.submission) {
        return {
          ok: false,
          error: data?.error || 'Could not save project submission on the server.'
        };
      }

      const submission: ProjectStudioSubmissionRecord = data.submission;
      const existingHistory = Array.isArray(progress?.submissionsHistory) ? progress.submissionsHistory : [];
      const nextHistory = [submission, ...existingHistory].slice(0, 30);

      const updatedProgress: ProjectProgressRecord = {
        projectId: project.id,
        completedStepNumbers: completedSteps,
        completedMilestones: progress?.completedMilestones,
        checkedRubricIds,
        selfCheckIds: progress?.selfCheckIds,
        status: progress?.status ?? (currentWorkStatus === 'completed' ? 'completed' : 'in_progress'),
        workStatus: currentWorkStatus === 'not_started' ? 'ready_to_submit' : currentWorkStatus,
        completedDeliverables,
        completedOptionalDeliverables: progress?.completedOptionalDeliverables,
        reportDrafts: progress?.reportDrafts,
        studentNotes: progress?.studentNotes,
        submissionStatus: 'submitted',
        reviewStatus: 'submitted_awaiting_review',
        submittedAt: submission.submittedAt,
        submissionVersion: submission.submissionVersion,
        submissionEvidence: submission.evidence,
        submissionsHistory: nextHistory,
        updatedAt: new Date().toISOString()
      };

      this.saveHandsOnProjectProgress(updatedProgress, studentId);
      return { ok: true, submission, updatedProgress };
    } catch (err: any) {
      return {
        ok: false,
        error: err?.message || 'Network error while saving project submission.'
      };
    }
  },

  // Inventory & Transparency
  getStoredDataInventory(studentId?: string): StoredDataInventory {
    const resolvedId = resolveTargetStudentId(studentId);
    const profile = this.getProfile(resolvedId);
    const bucket = readBucket(resolvedId);
    const allProfiles = this.getSavedProfiles();
    const otherProfiles = allProfiles
      .filter((p) => p.id !== resolvedId)
      .map((p) => ({
        id: p.id,
        name: p.name,
        educationLevel: p.educationLevel || undefined,
        age: p.age
      }));

    let estimatedLocalBytes = 0;
    try {
      const storage = getBrowserStorage();
      const rawBucket = storage?.getItem(getBucketKey(resolvedId)) || '';
      estimatedLocalBytes = rawBucket.length * 2;
    } catch {
      estimatedLocalBytes = 0;
    }

    const sp = bucket.studyPlanet;
    const chatCount = Array.isArray(bucket.chatState?.sessions)
      ? bucket.chatState!.sessions.filter((s: any) => Array.isArray(s?.messages) && s.messages.length > 0).length
      : 0;

    return {
      studentId: resolvedId,
      profileName: profile?.name || 'Unnamed Student',
      hasProfile: Boolean(profile),
      hasAge: typeof profile?.age === 'number',
      age: profile?.age,
      isMinor: isMinorStudent(profile),
      otherSavedProfilesCount: otherProfiles.length,
      otherProfiles,
      estimatedLocalBytes,
      storageWarning: lastStorageError,
      counts: {
        assessments: bucket.assessments.length,
        degreeDiplomaResults: bucket.degreeDiplomaResults.length,
        aiReadinessAttempts: bucket.aiReadinessAttempts.length,
        hasCareerInterest: Boolean(bucket.careerInterest),
        hasRoadmap: Boolean(bucket.roadmap),
        hasCareerRoadmapV2: Boolean(bucket.careerRoadmapV2),
        skillGaps: bucket.skillGaps.length,
        mentorReviews: bucket.mentorReviews.length,
        reflections: bucket.reflections.length,
        studyPlanSlots: bucket.studyPlanSlots.length,
        smartNotes: bucket.smartNotes.length,
        bookmarks: bucket.bookmarks.length,
        completedAdditionalLessons: Object.values(bucket.additionalSkillsProgress.completedLessons || {}).filter(Boolean).length,
        handsOnProjects: Object.keys(bucket.handsOnProjectsProgress || {}).length,
        aptitudeAttempts: bucket.aptitudeAttempts.length,
        weeklyQuizResults: bucket.weeklyQuizResults.length,
        chatSessions: chatCount,
        studyPlanetCourses: sp?.courses?.length || 0,
        studyPlanetTasksAndAssignments: (sp?.tasks?.length || 0) + (sp?.assignments?.length || 0),
        studyPlanetNotes: sp?.notes?.length || 0,
        studyPlanetExamSubjects: sp?.examCountdownPlan?.subjects?.length || 0,
        cvSkills: bucket.cvSkills.length,
        academicMilestones: bucket.academicMilestones.length,
        hasGameProgress: Boolean(bucket.gameProgress)
      }
    };
  },

  // Export preserving top-level v1 portfolio format + extended student-scoped workspace data
  exportStudentPortfolio(studentId?: string): string {
    const resolvedId = resolveTargetStudentId(studentId);
    const profile = this.getProfile(resolvedId);
    const bucket = readBucket(resolvedId);

    const backup = {
      platform: 'PathFinder AI',
      version: 1,
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      studentId: resolvedId,
      profile,
      assessmentResults: bucket.assessments,
      aptitudeAttempts: bucket.aptitudeAttempts,
      weeklyQuizResults: bucket.weeklyQuizResults,
      careerInterest: bucket.careerInterest,
      roadmap: bucket.roadmap,
      skillGaps: bucket.skillGaps,
      mentorReviews: bucket.mentorReviews,
      reflections: bucket.reflections,
      extendedData: {
        degreeDiplomaResults: bucket.degreeDiplomaResults,
        studyPlanSlots: bucket.studyPlanSlots,
        smartNotes: bucket.smartNotes,
        bookmarks: bucket.bookmarks,
        additionalSkillsProgress: bucket.additionalSkillsProgress,
        careerRoadmapV2: bucket.careerRoadmapV2,
        handsOnProjectsProgress: bucket.handsOnProjectsProgress,
        aiReadinessAttempts: bucket.aiReadinessAttempts,
        aiReadinessPlan: bucket.aiReadinessPlan,
        studentSyllabi: bucket.studentSyllabi,
        studentBooks: bucket.studentBooks,
        studentDegreeSubjects: bucket.studentDegreeSubjects,
        studentTextbookStudyKits: bucket.studentTextbookStudyKits,
        chatState: bucket.chatState,
        studyPlanet: bucket.studyPlanet,
        cvFileName: bucket.cvFileName,
        cvSkills: bucket.cvSkills,
        mpcLearning: bucket.mpcLearning,
        playerAvatar: bucket.playerAvatar,
        gameProgress: bucket.gameProgress,
        academicMilestones: bucket.academicMilestones,
        academicCalendarConfig: bucket.academicCalendarConfig
      }
    };
    return JSON.stringify(backup, null, 2);
  },

  parseAndValidatePortfolio(jsonString: string): {
    valid: boolean;
    error?: string;
    data?: Record<string, any>;
    summary?: {
      studentName: string;
      courseOrStream: string;
      assessmentCount: number;
      aptitudeCount: number;
      reflectionCount: number;
      extendedItemsCount: number;
      hasProfile: boolean;
      age?: number;
    };
  } {
    if (!jsonString || typeof jsonString !== 'string' || jsonString.length > 15 * 1024 * 1024) {
      return { valid: false, error: 'Portfolio file is missing or exceeds the 15 MB maximum supported size.' };
    }

    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { valid: false, error: 'Invalid file format. Please select a valid PathFinder AI portfolio JSON file.' };
      }

      const rawProfile = parsed.profile;
      const sanitizedProfile = rawProfile ? sanitizeProfileRecord(rawProfile) : null;
      const hasValidProfile = Boolean(
        sanitizedProfile &&
          rawProfile &&
          typeof rawProfile === 'object' &&
          ('educationLevel' in rawProfile ||
            'classOrDegree' in rawProfile ||
            'specialization' in rawProfile ||
            'streamOrGroup' in rawProfile)
      );

      if (rawProfile && typeof rawProfile === 'object' && 'age' in rawProfile && rawProfile.age !== undefined && rawProfile.age !== null && rawProfile.age !== '') {
        const ageRes = validateStudentAge(rawProfile.age);
        if (!ageRes.valid) {
          return { valid: false, error: `Invalid student age in backup file: ${ageRes.error}` };
        }
      }

      if (parsed.assessmentResults !== undefined && !Array.isArray(parsed.assessmentResults)) {
        return { valid: false, error: 'Corrupted assessmentResults field in backup file.' };
      }
      const hasValidAssessments =
        Array.isArray(parsed.assessmentResults) &&
        parsed.assessmentResults.every(
          (r: any) => r && typeof r === 'object' && typeof r.id === 'string' && typeof r.percentage === 'number'
        );
      if (Array.isArray(parsed.assessmentResults) && !hasValidAssessments) {
        return { valid: false, error: 'One or more assessment records in the backup file have an invalid structure.' };
      }

      if (parsed.aptitudeAttempts !== undefined && !Array.isArray(parsed.aptitudeAttempts)) {
        return { valid: false, error: 'Corrupted aptitudeAttempts field in backup file.' };
      }
      const hasValidAptitude =
        Array.isArray(parsed.aptitudeAttempts) &&
        parsed.aptitudeAttempts.every(
          (a: any) => a && typeof a === 'object' && typeof a.id === 'string' && typeof a.totalQuestions === 'number'
        );
      if (Array.isArray(parsed.aptitudeAttempts) && !hasValidAptitude) {
        return { valid: false, error: 'One or more aptitude test records in the backup file have an invalid structure.' };
      }

      if (parsed.weeklyQuizResults !== undefined && !Array.isArray(parsed.weeklyQuizResults)) {
        return { valid: false, error: 'Corrupted weeklyQuizResults field in backup file.' };
      }
      if (parsed.skillGaps !== undefined && !Array.isArray(parsed.skillGaps)) {
        return { valid: false, error: 'Corrupted skillGaps field in backup file.' };
      }
      if (parsed.mentorReviews !== undefined && !Array.isArray(parsed.mentorReviews)) {
        return { valid: false, error: 'Corrupted mentorReviews field in backup file.' };
      }
      if (parsed.reflections !== undefined && !Array.isArray(parsed.reflections)) {
        return { valid: false, error: 'Corrupted reflections field in backup file.' };
      }
      if (parsed.extendedData !== undefined && (typeof parsed.extendedData !== 'object' || Array.isArray(parsed.extendedData))) {
        return { valid: false, error: 'Corrupted extendedData block in backup file.' };
      }

      const isKnownPlatform = parsed.platform === 'PathFinder AI';

      if (!hasValidProfile && !(isKnownPlatform && (hasValidAssessments || hasValidAptitude || parsed.extendedData))) {
        return {
          valid: false,
          error: 'This JSON file does not contain a valid PathFinder AI student profile or portfolio.'
        };
      }

      if (rawProfile !== undefined && rawProfile !== null && !hasValidProfile) {
        return {
          valid: false,
          error: 'The imported student profile is missing required fields such as student name or education details.'
        };
      }

      const assessmentCount = Array.isArray(parsed.assessmentResults) ? parsed.assessmentResults.length : 0;
      const aptitudeCount = Array.isArray(parsed.aptitudeAttempts) ? parsed.aptitudeAttempts.length : 0;
      const reflectionCount = Array.isArray(parsed.reflections) ? parsed.reflections.length : 0;
      const ext = parsed.extendedData || {};
      const extendedItemsCount =
        (Array.isArray(ext.degreeDiplomaResults) ? ext.degreeDiplomaResults.length : 0) +
        (Array.isArray(ext.studyPlanSlots) ? ext.studyPlanSlots.length : 0) +
        (Array.isArray(ext.smartNotes) ? ext.smartNotes.length : 0) +
        (Array.isArray(ext.bookmarks) ? ext.bookmarks.length : 0) +
        (Array.isArray(ext.aiReadinessAttempts) ? ext.aiReadinessAttempts.length : 0) +
        (Array.isArray(ext.chatState?.sessions) ? ext.chatState.sessions.length : 0) +
        (Array.isArray(ext.studyPlanet?.courses) ? ext.studyPlanet.courses.length : 0) +
        (Array.isArray(ext.studyPlanet?.tasks) ? ext.studyPlanet.tasks.length : 0) +
        (Array.isArray(ext.studyPlanet?.notes) ? ext.studyPlanet.notes.length : 0);

      const courseOrStream = hasValidProfile
        ? [rawProfile.classOrDegree || rawProfile.course, rawProfile.branchOrCombination || rawProfile.streamOrGroup, rawProfile.specialization]
            .filter(Boolean)
            .join(' · ') || rawProfile.educationLevel || 'Student Profile'
        : 'Saved Assessments';

      return {
        valid: true,
        data: parsed,
        summary: {
          studentName: sanitizedProfile ? sanitizedProfile.name : 'Unnamed Student',
          courseOrStream,
          assessmentCount,
          aptitudeCount,
          reflectionCount,
          extendedItemsCount,
          hasProfile: hasValidProfile,
          age: sanitizedProfile?.age
        }
      };
    } catch {
      return { valid: false, error: 'Could not read the selected file. Make sure it is valid JSON.' };
    }
  },

  /**
   * Imports validated portfolio into the target student's scoped bucket.
   * Uses a snapshot-and-rollback strategy so any write/verification failure
   * automatically restores prior browser storage state.
   */
  applyImportedPortfolioWithResult(parsed: Record<string, any>): StorageWriteResult {
    ensureMigrated();
    const storage = getBrowserStorage();
    if (!storage) {
      return { ok: false, error: 'Browser localStorage is unavailable.' };
    }

    const importedProfile = parsed.profile ? sanitizeProfileRecord(parsed.profile) : null;
    const explicitStudentId = sanitizeStudentIdToken(parsed.studentId);
    const targetId = importedProfile?.id || explicitStudentId || getActiveStudentIdInternal();

    // Snapshot existing state for rollback
    const registryBefore = readProfilesRegistry();
    const bucketKey = getBucketKey(targetId);
    const rawBucketBefore = storage.getItem(bucketKey);
    const activeBefore = storage.getItem(V2_KEYS.ACTIVE_STUDENT_ID);

    const rollback = () => {
      try {
        writeProfilesRegistry(registryBefore);
        if (rawBucketBefore !== null) {
          storage.setItem(bucketKey, rawBucketBefore);
        } else {
          storage.removeItem(bucketKey);
        }
        if (activeBefore !== null) {
          storage.setItem(V2_KEYS.ACTIVE_STUDENT_ID, activeBefore);
        }
      } catch {
        // best-effort rollback
      }
    };

    try {
      const existingBucket = readBucket(targetId);
      const ext = parsed.extendedData && typeof parsed.extendedData === 'object' ? parsed.extendedData : {};

      const nextBucket: StudentDataBucketV2 = {
        ...existingBucket,
        studentId: targetId,
        assessments: Array.isArray(parsed.assessmentResults)
          ? parsed.assessmentResults.map((a: any) => ({ ...a, studentId: targetId }))
          : existingBucket.assessments,
        aptitudeAttempts: Array.isArray(parsed.aptitudeAttempts)
          ? parsed.aptitudeAttempts.map((a: any) => ({ ...a, studentId: targetId }))
          : existingBucket.aptitudeAttempts,
        weeklyQuizResults: Array.isArray(parsed.weeklyQuizResults)
          ? parsed.weeklyQuizResults.map((w: any) => ({ ...w, studentId: targetId }))
          : existingBucket.weeklyQuizResults,
        careerInterest:
          parsed.careerInterest && typeof parsed.careerInterest === 'object'
            ? { ...parsed.careerInterest, studentId: targetId }
            : existingBucket.careerInterest,
        roadmap:
          parsed.roadmap && typeof parsed.roadmap === 'object'
            ? { ...parsed.roadmap, studentId: targetId }
            : existingBucket.roadmap,
        skillGaps: Array.isArray(parsed.skillGaps)
          ? parsed.skillGaps.map((s: any) => ({ ...s, studentId: targetId }))
          : existingBucket.skillGaps,
        mentorReviews: Array.isArray(parsed.mentorReviews)
          ? parsed.mentorReviews.map((m: any) => ({ ...m, reviewedStudentId: targetId }))
          : existingBucket.mentorReviews,
        reflections: Array.isArray(parsed.reflections)
          ? parsed.reflections.map((r: any) => ({ ...r, studentId: targetId }))
          : existingBucket.reflections,
        degreeDiplomaResults: Array.isArray(ext.degreeDiplomaResults)
          ? ext.degreeDiplomaResults.map((d: any) => ({ ...d, studentId: targetId }))
          : existingBucket.degreeDiplomaResults,
        studyPlanSlots: Array.isArray(ext.studyPlanSlots)
          ? ext.studyPlanSlots.map((s: any) => ({ ...s, studentId: targetId }))
          : existingBucket.studyPlanSlots,
        smartNotes: Array.isArray(ext.smartNotes)
          ? ext.smartNotes.map((n: any) => ({ ...n, studentId: targetId }))
          : existingBucket.smartNotes,
        bookmarks: Array.isArray(ext.bookmarks)
          ? ext.bookmarks.map((b: any) => ({ ...b, studentId: targetId }))
          : existingBucket.bookmarks,
        additionalSkillsProgress: ext.additionalSkillsProgress
          ? normalizeAdditionalSkills(ext.additionalSkillsProgress)
          : existingBucket.additionalSkillsProgress,
        careerRoadmapV2: ext.careerRoadmapV2
          ? normalizeCareerRoadmapV2(ext.careerRoadmapV2)
          : existingBucket.careerRoadmapV2,
        handsOnProjectsProgress:
          ext.handsOnProjectsProgress && typeof ext.handsOnProjectsProgress === 'object'
            ? ext.handsOnProjectsProgress
            : existingBucket.handsOnProjectsProgress,
        aiReadinessAttempts: Array.isArray(ext.aiReadinessAttempts)
          ? ext.aiReadinessAttempts.map((a: any) => ({ ...a, studentId: targetId }))
          : existingBucket.aiReadinessAttempts,
        aiReadinessPlan:
          ext.aiReadinessPlan && typeof ext.aiReadinessPlan === 'object'
            ? ext.aiReadinessPlan
            : existingBucket.aiReadinessPlan,
        studentSyllabi: Array.isArray(ext.studentSyllabi) ? ext.studentSyllabi : existingBucket.studentSyllabi,
        studentBooks: Array.isArray(ext.studentBooks) ? ext.studentBooks : existingBucket.studentBooks,
        studentDegreeSubjects: Array.isArray(ext.studentDegreeSubjects) ? ext.studentDegreeSubjects : existingBucket.studentDegreeSubjects,
        studentTextbookStudyKits:
          ext.studentTextbookStudyKits && typeof ext.studentTextbookStudyKits === 'object' && !Array.isArray(ext.studentTextbookStudyKits)
            ? ext.studentTextbookStudyKits
            : existingBucket.studentTextbookStudyKits,
        chatState: ext.chatState && typeof ext.chatState === 'object' ? ext.chatState : existingBucket.chatState,
        studyPlanet: ext.studyPlanet && typeof ext.studyPlanet === 'object' ? ext.studyPlanet : existingBucket.studyPlanet,
        cvFileName: typeof ext.cvFileName === 'string' ? ext.cvFileName : existingBucket.cvFileName,
        cvSkills: Array.isArray(ext.cvSkills) ? ext.cvSkills : existingBucket.cvSkills,
        mpcLearning: ext.mpcLearning && typeof ext.mpcLearning === 'object' ? ext.mpcLearning : existingBucket.mpcLearning,
        playerAvatar: ext.playerAvatar && typeof ext.playerAvatar === 'object' ? ext.playerAvatar : existingBucket.playerAvatar,
        gameProgress: ext.gameProgress && typeof ext.gameProgress === 'object' ? ext.gameProgress : existingBucket.gameProgress,
        academicMilestones: Array.isArray(ext.academicMilestones)
          ? ext.academicMilestones.map((m: any) => ({ ...m, studentId: targetId }))
          : existingBucket.academicMilestones,
        academicCalendarConfig:
          ext.academicCalendarConfig && typeof ext.academicCalendarConfig === 'object'
            ? ext.academicCalendarConfig
            : existingBucket.academicCalendarConfig
      };

      const bucketRes = writeBucketVerified(targetId, nextBucket);
      if (!bucketRes.ok) {
        rollback();
        return bucketRes;
      }

      if (importedProfile) {
        const nextRegistry = { ...registryBefore, [targetId]: importedProfile };
        const regRes = writeProfilesRegistry(nextRegistry);
        if (!regRes.ok) {
          rollback();
          return regRes;
        }
      }

      const activeRes = safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, targetId);
      if (!activeRes.ok) {
        rollback();
        return activeRes;
      }

      return { ok: true };
    } catch (err: any) {
      rollback();
      return { ok: false, error: err?.message || 'Failed to apply imported portfolio.' };
    }
  },

  applyImportedPortfolio(parsed: Record<string, any>): boolean {
    return this.applyImportedPortfolioWithResult(parsed).ok;
  },

  importStudentPortfolio(jsonString: string): boolean {
    const validated = this.parseAndValidatePortfolio(jsonString);
    if (!validated.valid || !validated.data) return false;
    return this.applyImportedPortfolio(validated.data);
  },

  /**
   * Scoped deletion for a single student profile without deleting other saved students' data.
   */
  deleteStudentData(
    studentId: string | undefined,
    mode: 'all' | 'keep_progress' | 'clear_learning_only'
  ): StorageWriteResult {
    ensureMigrated();
    const resolvedId = resolveTargetStudentId(studentId);
    const registry = readProfilesRegistry();

    if (mode === 'all') {
      delete registry[resolvedId];
      const regRes = writeProfilesRegistry(registry);
      safeRemoveRaw(getBucketKey(resolvedId));

      const remainingIds = Object.keys(registry);
      if (remainingIds.length > 0) {
        safeSetRaw(V2_KEYS.ACTIVE_STUDENT_ID, remainingIds[0]);
      } else {
        safeRemoveRaw(V2_KEYS.ACTIVE_STUDENT_ID);
        safeRemoveRaw(LEGACY_STORAGE_KEYS.STUDENT_CLIENT_ID);
        // Also clear any leftover legacy keys if no profiles remain
        for (const k of Object.values(LEGACY_STORAGE_KEYS)) {
          if (k !== LEGACY_STORAGE_KEYS.WEEKLY_QUIZ_AI_CACHE) {
            safeRemoveRaw(k);
          }
        }
      }
      return regRes;
    }

    if (mode === 'keep_progress') {
      // Remove personal profile details while preserving learning progress anonymously
      delete registry[resolvedId];
      const regRes = writeProfilesRegistry(registry);
      const existingBucket = readBucket(resolvedId);
      // Scrub any student name copies inside stored assessment snapshots
      const anonymizedAssessments = existingBucket.assessments.map((a) => ({
        ...a,
        studentName: 'Anonymous Student'
      }));
      const anonymizedDeg = existingBucket.degreeDiplomaResults.map((d) => ({
        ...d,
        studentName: 'Anonymous Student'
      }));
      const bucketRes = writeBucketVerified(resolvedId, {
        ...existingBucket,
        assessments: anonymizedAssessments,
        degreeDiplomaResults: anonymizedDeg,
        cvFileName: ''
      });
      return regRes.ok ? bucketRes : regRes;
    }

    // clear_learning_only: preserve profile & age, clear learning history/notes/chats
    return writeBucketVerified(resolvedId, createEmptyBucket(resolvedId));
  },

  async migrateServerStudentData(
    fromStudentId: string,
    toStudentId: string
  ): Promise<{ ok: boolean; migratedRecords?: number }> {
    const cleanFrom = sanitizeStudentIdToken(fromStudentId);
    const cleanTo = sanitizeStudentIdToken(toStudentId);
    if (!cleanFrom || !cleanTo || cleanFrom === cleanTo) return { ok: true, migratedRecords: 0 };
    try {
      const res = await fetch('/api/student-data/migrate', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fromStudentId: cleanFrom, toStudentId: cleanTo })
      });
      if (!res.ok) {
        return { ok: false };
      }
      const data = await res.json().catch(() => ({}));
      return { ok: true, migratedRecords: data?.migratedRecords || 0 };
    } catch {
      return { ok: false };
    }
  },

  async deleteServerStudentData(studentId?: string, includeByok = false): Promise<{ ok: boolean; error?: string }> {
    const resolvedId = resolveTargetStudentId(studentId);
    try {
      const suffix = includeByok ? '&includeByok=true' : '';
      const res = await fetch(`/api/student-data?studentId=${encodeURIComponent(resolvedId)}${suffix}`, {
        method: 'DELETE',
        credentials: 'same-origin'
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        return { ok: false, error: body?.error || `Server returned ${res.status}` };
      }
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Unable to reach server to clear saved server records.' };
    }
  },

  async fetchServerDataSummary(studentId?: string): Promise<{
    ok: boolean;
    aptitudeAttemptsCount: number;
    weeklyQuizAttemptsCount: number;
    projectSubmissionsCount: number;
  }> {
    const resolvedId = resolveTargetStudentId(studentId);
    try {
      const res = await fetch(`/api/student-data/summary?studentId=${encodeURIComponent(resolvedId)}`, {
        credentials: 'same-origin'
      });
      if (!res.ok) {
        return { ok: false, aptitudeAttemptsCount: 0, weeklyQuizAttemptsCount: 0, projectSubmissionsCount: 0 };
      }
      const data = await res.json();
      return {
        ok: true,
        aptitudeAttemptsCount: Number(data?.aptitudeAttemptsCount) || 0,
        weeklyQuizAttemptsCount: Number(data?.weeklyQuizAttemptsCount) || 0,
        projectSubmissionsCount: Number(data?.projectSubmissionsCount) || 0
      };
    } catch {
      return { ok: false, aptitudeAttemptsCount: 0, weeklyQuizAttemptsCount: 0, projectSubmissionsCount: 0 };
    }
  },

  // Preserved legacy wrappers (now safely scoped to active student)
  deleteAllData(studentId?: string): void {
    this.deleteStudentData(studentId, 'all');
  },

  keepProgressDeleteProfile(studentId?: string): void {
    this.deleteStudentData(studentId, 'keep_progress');
  }
};
