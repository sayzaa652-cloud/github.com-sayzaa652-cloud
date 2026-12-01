import { 
  AssessmentResult, CareerInterestResult, StudentProfile, 
  PersonalizedRoadmap, SkillGapItem, MentorReview, StudentReflection, 
  StudyPlanSlot, SmartNoteItem, AptitudeTestAttempt,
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

const STORAGE_KEYS = {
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
  WEEKLY_QUIZ_AI_CACHE: 'pathfinder_weekly_quiz_ai_cache_v1'
};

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

export const storageService = {
  getProfile(): StudentProfile | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveProfile(profile: StudentProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save student profile', e);
    }
  },

  getAssessmentResults(): AssessmentResult[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ASSESSMENTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveAssessmentResult(result: AssessmentResult): void {
    try {
      const existing = this.getAssessmentResults();
      const updated = [result, ...existing.filter((r) => r.id !== result.id)];
      localStorage.setItem(STORAGE_KEYS.ASSESSMENTS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save assessment result', e);
    }
  },

  getDegreeDiplomaResults(): DegreeDiplomaAssessmentResult[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DEGREE_DIPLOMA_RESULTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveDegreeDiplomaResult(result: DegreeDiplomaAssessmentResult): void {
    try {
      const existing = this.getDegreeDiplomaResults();
      const updated = [result, ...existing.filter((r) => r.id !== result.id)].slice(0, 50);
      localStorage.setItem(STORAGE_KEYS.DEGREE_DIPLOMA_RESULTS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save degree/diploma assessment result', e);
    }
  },

  getCareerInterestResult(): CareerInterestResult | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CAREER_INTEREST);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveCareerInterestResult(result: CareerInterestResult): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CAREER_INTEREST, JSON.stringify(result));
    } catch (e) {
      console.error('Failed to save career interest result', e);
    }
  },

  // Roadmap
  getPersonalizedRoadmap(): PersonalizedRoadmap | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ROADMAP);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  savePersonalizedRoadmap(roadmap: PersonalizedRoadmap): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ROADMAP, JSON.stringify(roadmap));
    } catch (e) {
      console.error('Failed to save roadmap', e);
    }
  },

  // Skill Gap Tracker
  getSkillGapItems(): SkillGapItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SKILL_GAPS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveSkillGapItems(items: SkillGapItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SKILL_GAPS, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save skill gap items', e);
    }
  },

  // Mentor Reviews (Mentor-in-the-Loop)
  getMentorReviews(): MentorReview[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MENTOR_REVIEWS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveMentorReview(review: MentorReview): void {
    try {
      const existing = this.getMentorReviews();
      const updated = [review, ...existing.filter((r) => r.id !== review.id)];
      localStorage.setItem(STORAGE_KEYS.MENTOR_REVIEWS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save mentor review', e);
    }
  },

  // Student Reflection Journal
  getStudentReflections(): StudentReflection[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REFLECTIONS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveStudentReflection(entry: StudentReflection): void {
    try {
      const existing = this.getStudentReflections();
      const updated = [entry, ...existing.filter((r) => r.id !== entry.id)];
      localStorage.setItem(STORAGE_KEYS.REFLECTIONS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save reflection entry', e);
    }
  },

  // Study Planner
  getStudyPlanSlots(): StudyPlanSlot[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STUDY_PLAN);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveStudyPlanSlots(slots: StudyPlanSlot[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDY_PLAN, JSON.stringify(slots));
    } catch (e) {
      console.error('Failed to save study plan slots', e);
    }
  },

  // Smart Notes
  getSmartNotes(): SmartNoteItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SMART_NOTES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveSmartNotes(notes: SmartNoteItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SMART_NOTES, JSON.stringify(notes));
    } catch (e) {
      console.error('Failed to save smart notes', e);
    }
  },

  // Aptitude Mock Test Attempts (mirrored with backend persistence)
  getOrCreateStudentId(profile?: StudentProfile | null): string {
    if (profile?.id) return profile.id;
    try {
      let existing = localStorage.getItem(STORAGE_KEYS.STUDENT_CLIENT_ID);
      if (!existing) {
        existing = `stu_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        localStorage.setItem(STORAGE_KEYS.STUDENT_CLIENT_ID, existing);
      }
      return existing;
    } catch {
      return 'default-student';
    }
  },

  getAptitudeAttempts(studentId?: string): AptitudeTestAttempt[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.APTITUDE_ATTEMPTS);
      const parsed: AptitudeTestAttempt[] = data ? JSON.parse(data) : [];
      if (!studentId) return parsed;
      return parsed.filter((a) => !a.studentId || a.studentId === studentId);
    } catch {
      return [];
    }
  },

  saveAptitudeAttempt(attempt: AptitudeTestAttempt): void {
    try {
      const existing = this.getAptitudeAttempts();
      const updated = [attempt, ...existing.filter((a) => a.id !== attempt.id)].slice(0, 100);
      localStorage.setItem(STORAGE_KEYS.APTITUDE_ATTEMPTS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save aptitude attempt locally', e);
    }
  },

  mergeAptitudeAttempts(serverAttempts: AptitudeTestAttempt[], studentId: string): AptitudeTestAttempt[] {
    try {
      const local = this.getAptitudeAttempts();
      const map = new Map<string, AptitudeTestAttempt>();
      for (const a of local) {
        map.set(a.id, a);
      }
      for (const a of serverAttempts) {
        map.set(a.id, a);
      }
      const merged = Array.from(map.values()).sort(
        (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      );
      localStorage.setItem(STORAGE_KEYS.APTITUDE_ATTEMPTS, JSON.stringify(merged.slice(0, 100)));
      return merged.filter((a) => !a.studentId || a.studentId === studentId);
    } catch {
      return serverAttempts;
    }
  },

  exportStudentPortfolio(studentId?: string): string {
    const profile = this.getProfile();
    const resolvedId = studentId || profile?.id;
    const assessmentResults = this.getAssessmentResults();
    const aptitudeAttempts = this.getAptitudeAttempts(resolvedId);
    const careerInterest = this.getCareerInterestResult();
    const roadmap = this.getPersonalizedRoadmap();
    const skillGaps = this.getSkillGapItems();
    const mentorReviews = this.getMentorReviews();
    const reflections = this.getStudentReflections();
    const weeklyQuizResults = this.getWeeklyQuizAttempts(resolvedId);

    const backup = {
      platform: 'PathFinder AI',
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      assessmentResults,
      aptitudeAttempts,
      weeklyQuizResults,
      careerInterest,
      roadmap,
      skillGaps,
      mentorReviews,
      reflections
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
      hasProfile: boolean;
    };
  } {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { valid: false, error: 'Invalid file format. Please select a valid PathFinder AI portfolio JSON file.' };
      }

      const rawProfile = parsed.profile;
      const hasValidProfile = Boolean(
        rawProfile &&
        typeof rawProfile === 'object' &&
        typeof rawProfile.name === 'string' &&
        rawProfile.name.trim().length > 0 &&
        ('educationLevel' in rawProfile || 'classOrDegree' in rawProfile || 'specialization' in rawProfile || 'streamOrGroup' in rawProfile)
      );

      const hasValidAssessments =
        Array.isArray(parsed.assessmentResults) &&
        parsed.assessmentResults.every(
          (r: any) => r && typeof r === 'object' && typeof r.id === 'string' && typeof r.percentage === 'number'
        );

      const hasValidAptitude =
        Array.isArray(parsed.aptitudeAttempts) &&
        parsed.aptitudeAttempts.every(
          (a: any) => a && typeof a === 'object' && typeof a.id === 'string' && typeof a.totalQuestions === 'number'
        );

      const isKnownPlatform = parsed.platform === 'PathFinder AI';

      if (!hasValidProfile && !(isKnownPlatform && (hasValidAssessments || hasValidAptitude))) {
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

      const courseOrStream = hasValidProfile
        ? [rawProfile.classOrDegree || rawProfile.course, rawProfile.branchOrCombination || rawProfile.streamOrGroup, rawProfile.specialization]
            .filter(Boolean)
            .join(' · ') || rawProfile.educationLevel || 'Student Profile'
        : 'Saved Assessments';

      return {
        valid: true,
        data: parsed,
        summary: {
          studentName: hasValidProfile ? rawProfile.name.trim() : 'Unnamed Student',
          courseOrStream,
          assessmentCount,
          aptitudeCount,
          reflectionCount,
          hasProfile: hasValidProfile
        }
      };
    } catch {
      return { valid: false, error: 'Could not read the selected file. Make sure it is valid JSON.' };
    }
  },

  applyImportedPortfolio(parsed: Record<string, any>): boolean {
    try {
      if (parsed.profile && typeof parsed.profile === 'object' && typeof parsed.profile.name === 'string') {
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(parsed.profile));
      }
      if (Array.isArray(parsed.assessmentResults)) {
        localStorage.setItem(STORAGE_KEYS.ASSESSMENTS, JSON.stringify(parsed.assessmentResults));
      }
      if (Array.isArray(parsed.aptitudeAttempts)) {
        localStorage.setItem(STORAGE_KEYS.APTITUDE_ATTEMPTS, JSON.stringify(parsed.aptitudeAttempts));
      }
      if (parsed.careerInterest && typeof parsed.careerInterest === 'object') {
        localStorage.setItem(STORAGE_KEYS.CAREER_INTEREST, JSON.stringify(parsed.careerInterest));
      }
      if (parsed.roadmap && typeof parsed.roadmap === 'object') {
        localStorage.setItem(STORAGE_KEYS.ROADMAP, JSON.stringify(parsed.roadmap));
      }
      if (Array.isArray(parsed.skillGaps)) {
        localStorage.setItem(STORAGE_KEYS.SKILL_GAPS, JSON.stringify(parsed.skillGaps));
      }
      if (Array.isArray(parsed.mentorReviews)) {
        localStorage.setItem(STORAGE_KEYS.MENTOR_REVIEWS, JSON.stringify(parsed.mentorReviews));
      }
      if (Array.isArray(parsed.reflections)) {
        localStorage.setItem(STORAGE_KEYS.REFLECTIONS, JSON.stringify(parsed.reflections));
      }
      if (Array.isArray(parsed.weeklyQuizResults)) {
        localStorage.setItem(STORAGE_KEYS.WEEKLY_QUIZ_RESULTS, JSON.stringify(parsed.weeklyQuizResults));
      }
      return true;
    } catch (e) {
      console.error('Failed to apply imported portfolio', e);
      return false;
    }
  },

  importStudentPortfolio(jsonString: string): boolean {
    const validated = this.parseAndValidatePortfolio(jsonString);
    if (!validated.valid || !validated.data) return false;
    return this.applyImportedPortfolio(validated.data);
  },

  deleteAllData(): void {
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });
    } catch (e) {
      console.error('Failed to delete all data', e);
    }
  },

  keepProgressDeleteProfile(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.PROFILE);
    } catch (e) {
      console.error('Failed to keep progress and delete profile', e);
    }
  },

  getAdditionalSkillsProgress(): AdditionalSkillsProgress {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ADDITIONAL_SKILLS_PROGRESS);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          completedLessons: parsed.completedLessons || {},
          lessonQuizStates: parsed.lessonQuizStates || {},
          courseFinalQuizStates: parsed.courseFinalQuizStates || {},
          lastOpenedCourseId: parsed.lastOpenedCourseId,
          lastOpenedLessonId: parsed.lastOpenedLessonId,
          bookmarkedLessons: parsed.bookmarkedLessons || {}
        };
      }
    } catch {
      // fallback below
    }
    return {
      completedLessons: {},
      lessonQuizStates: {},
      courseFinalQuizStates: {},
      bookmarkedLessons: {}
    };
  },

  saveAdditionalSkillsProgress(progress: AdditionalSkillsProgress): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ADDITIONAL_SKILLS_PROGRESS, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save additional skills progress', e);
    }
  },

  getCareerRoadmapProgress(): CareerRoadmapProgressState | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CAREER_ROADMAP_V2);
      if (!data) return null;
      const parsed = JSON.parse(data);
      return {
        selectedCareerId: typeof parsed.selectedCareerId === 'string' ? parsed.selectedCareerId : 'front-end-developer',
        selectedSpecializationByCareer:
          parsed.selectedSpecializationByCareer && typeof parsed.selectedSpecializationByCareer === 'object'
            ? parsed.selectedSpecializationByCareer
            : {},
        studentStageLevel:
          parsed.studentStageLevel === 'intermediate' ||
          parsed.studentStageLevel === 'undergraduate' ||
          parsed.studentStageLevel === 'graduate'
            ? parsed.studentStageLevel
            : 'undergraduate',
        completedNodesByCareer: parsed.completedNodesByCareer || {},
        completedProjectsByCareer: parsed.completedProjectsByCareer || {},
        notesByNode: parsed.notesByNode || {}
      };
    } catch {
      return null;
    }
  },

  saveCareerRoadmapProgress(progress: CareerRoadmapProgressState): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CAREER_ROADMAP_V2, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save career roadmap v2 progress', e);
    }
  },

  getHandsOnProjectsProgress(): Record<string, ProjectProgressRecord> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CAREER_HANDS_ON_PROJECTS_PROGRESS);
      if (!data) return {};
      const parsed = JSON.parse(data);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  },

  saveHandsOnProjectProgress(record: ProjectProgressRecord): { ok: boolean; error?: string } {
    try {
      const all = this.getHandsOnProjectsProgress();
      all[record.projectId] = record;
      localStorage.setItem(STORAGE_KEYS.CAREER_HANDS_ON_PROJECTS_PROGRESS, JSON.stringify(all));
      return { ok: true };
    } catch (e: any) {
      console.error('Failed to save hands-on project progress', e);
      return {
        ok: false,
        error: e?.message || 'Unable to save project progress to browser storage.',
      };
    }
  },

  getAvailableStudentSkillsSummary(): string[] {
    const collected = new Set<string>();
    try {
      const gapItems = this.getSkillGapItems();
      gapItems.forEach((item) => {
        if (item?.skillName && typeof item.skillName === 'string') {
          collected.add(item.skillName.trim());
        }
      });
    } catch {
      // ignore read errors
    }
    try {
      const rawTracked = localStorage.getItem('study_planet_skills_in_progress_v1');
      if (rawTracked) {
        const parsed = JSON.parse(rawTracked);
        if (Array.isArray(parsed)) {
          parsed.forEach((sk: any) => {
            if (sk?.skillName && typeof sk.skillName === 'string' && sk.skillName.trim()) {
              collected.add(sk.skillName.trim());
            }
          });
        }
      }
    } catch {
      // ignore read errors
    }
    return Array.from(collected);
  },

  getOrCreateStudentClientId(): string {
    try {
      const profile = this.getProfile();
      if (profile?.id && typeof profile.id === 'string' && profile.id.trim().length > 0) {
        return profile.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80) || 'student_local';
      }
      const existing = localStorage.getItem(STORAGE_KEYS.STUDENT_CLIENT_ID);
      if (existing && existing.trim().length > 0) {
        return existing.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
      }
      const created = `stu_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(STORAGE_KEYS.STUDENT_CLIENT_ID, created);
      return created;
    } catch {
      return 'student_local';
    }
  },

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
      const res = await fetch(`/api/projects/submissions?studentId=${encodeURIComponent(studentId)}`);
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        return {
          ok: false,
          submissions: [],
          error: errBody?.error || `Server returned ${res.status} while loading saved submissions.`,
        };
      }
      const data = await res.json();
      return {
        ok: true,
        submissions: Array.isArray(data?.submissions) ? data.submissions : [],
      };
    } catch (err: any) {
      return {
        ok: false,
        submissions: [],
        error: err?.message || 'Unable to reach submission storage endpoint.',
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
            checkedRubricIds,
          },
          rubricCriteria: project.evaluationChecklist.map((c) => ({
            id: c.id,
            criterion: c.criterion,
            weightLabel: c.weightLabel,
          })),
          evidence,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.submission) {
        return {
          ok: false,
          error: data?.error || 'Could not save project submission on the server.',
        };
      }

      const submission: ProjectStudioSubmissionRecord = data.submission;
      const existingHistory = Array.isArray(progress?.submissionsHistory)
        ? progress.submissionsHistory
        : [];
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
        updatedAt: new Date().toISOString(),
      };

      this.saveHandsOnProjectProgress(updatedProgress);
      return { ok: true, submission, updatedProgress };
    } catch (err: any) {
      return {
        ok: false,
        error: err?.message || 'Network error while saving project submission.',
      };
     }
   },

   getAIReadinessAttempts(): AIReadinessAssessmentAttempt[] {
     try {
       const data = localStorage.getItem(STORAGE_KEYS.AI_READINESS_ATTEMPTS);
       return data ? JSON.parse(data) : [];
     } catch {
       return [];
     }
   },

   saveAIReadinessAttempt(attempt: AIReadinessAssessmentAttempt): { ok: boolean; error?: string } {
     try {
       const existing = this.getAIReadinessAttempts();
       const updated = [attempt, ...existing.filter((a) => a.id !== attempt.id)];
       localStorage.setItem(STORAGE_KEYS.AI_READINESS_ATTEMPTS, JSON.stringify(updated));
       return { ok: true };
     } catch (e: any) {
       return { ok: false, error: e?.message || 'Could not save AI readiness attempt.' };
     }
   },

   getAIReadinessPlanProgress(): Record<string, boolean> {
     try {
       const data = localStorage.getItem(STORAGE_KEYS.AI_READINESS_PLAN);
       return data ? JSON.parse(data) : {};
     } catch {
       return {};
     }
   },

   saveAIReadinessPlanProgress(progress: Record<string, boolean>): { ok: boolean; error?: string } {
     try {
       localStorage.setItem(STORAGE_KEYS.AI_READINESS_PLAN, JSON.stringify(progress));
       return { ok: true };
     } catch (e: any) {
       return { ok: false, error: e?.message || 'Could not save learning plan progress.' };
     }
   },

   getStudentSyllabi(): any[] {
     try {
       const data = localStorage.getItem('pathfinder_student_syllabi_v1');
       return data ? JSON.parse(data) : [];
     } catch {
       return [];
     }
   },

   saveStudentSyllabus(item: any): void {
     try {
       const existing = this.getStudentSyllabi();
       const updated = [item, ...existing.filter((s: any) => s.id !== item.id)];
       localStorage.setItem('pathfinder_student_syllabi_v1', JSON.stringify(updated));
     } catch (e) {
       console.error('Failed to save student syllabus', e);
     }
   },

   deleteStudentSyllabus(id: string): void {
     try {
       const existing = this.getStudentSyllabi();
       const updated = existing.filter((s: any) => s.id !== id);
       localStorage.setItem('pathfinder_student_syllabi_v1', JSON.stringify(updated));
     } catch (e) {
       console.error('Failed to delete student syllabus', e);
     }
   },

   getStudentBookMaterials(): any[] {
     try {
       const data = localStorage.getItem('pathfinder_student_books_v1');
       return data ? JSON.parse(data) : [];
     } catch {
       return [];
     }
   },

   saveStudentBookMaterial(item: any): void {
     try {
       const existing = this.getStudentBookMaterials();
       const updated = [item, ...existing.filter((b: any) => b.id !== item.id)];
       localStorage.setItem('pathfinder_student_books_v1', JSON.stringify(updated));
     } catch (e) {
       console.error('Failed to save student book material', e);
     }
   },

   deleteStudentBookMaterial(id: string): void {
     try {
       const existing = this.getStudentBookMaterials();
       const updated = existing.filter((b: any) => b.id !== id);
       localStorage.setItem('pathfinder_student_books_v1', JSON.stringify(updated));
     } catch (e) {
       console.error('Failed to delete student book material', e);
     }
   },

   getWeeklyQuizAttempts(studentId?: string): WeeklyQuizAttemptResult[] {
     try {
       const raw = localStorage.getItem(STORAGE_KEYS.WEEKLY_QUIZ_RESULTS);
       const parsed: WeeklyQuizAttemptResult[] = raw ? JSON.parse(raw) : [];
       if (!Array.isArray(parsed)) return [];
       const sorted = [...parsed].sort(
         (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
       );
       if (!studentId) return sorted;
       return sorted.filter((a) => !a.studentId || a.studentId === studentId);
     } catch {
       return [];
     }
   },

   saveWeeklyQuizAttempt(attempt: WeeklyQuizAttemptResult): WeeklyQuizAttemptResult[] {
     try {
       const raw = localStorage.getItem(STORAGE_KEYS.WEEKLY_QUIZ_RESULTS);
       const existing: WeeklyQuizAttemptResult[] = raw ? JSON.parse(raw) : [];
       const safeExisting = Array.isArray(existing) ? existing : [];
       const deduped = attempt.attemptId
         ? safeExisting.filter((a) => a.attemptId !== attempt.attemptId)
         : safeExisting;
       const updated = [attempt, ...deduped].sort(
         (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
       );
       localStorage.setItem(STORAGE_KEYS.WEEKLY_QUIZ_RESULTS, JSON.stringify(updated));
       return updated;
     } catch (e) {
       console.error('Failed to save weekly quiz attempt locally', e);
       return [attempt];
     }
   },

   mergeWeeklyQuizAttempts(
     serverAttempts: WeeklyQuizAttemptResult[],
     studentId?: string
   ): WeeklyQuizAttemptResult[] {
     try {
       const raw = localStorage.getItem(STORAGE_KEYS.WEEKLY_QUIZ_RESULTS);
       const local: WeeklyQuizAttemptResult[] = raw ? JSON.parse(raw) : [];
       const map = new Map<string, WeeklyQuizAttemptResult>();
       const getKey = (a: WeeklyQuizAttemptResult, idx: number) =>
         a.attemptId || `${a.quizId}__${a.completedAt}__${idx}`;

       if (Array.isArray(local)) {
         local.forEach((a, idx) => map.set(getKey(a, idx), a));
       }
       if (Array.isArray(serverAttempts)) {
         serverAttempts.forEach((a, idx) => map.set(getKey(a, idx + 10000), a));
       }
       const merged = Array.from(map.values()).sort(
         (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
       );
       localStorage.setItem(STORAGE_KEYS.WEEKLY_QUIZ_RESULTS, JSON.stringify(merged));
       if (!studentId) return merged;
       return merged.filter((a) => !a.studentId || a.studentId === studentId);
     } catch {
       return Array.isArray(serverAttempts) ? serverAttempts : [];
     }
   },

   async syncWeeklyQuizAttemptsWithServer(studentId: string): Promise<WeeklyQuizAttemptResult[]> {
     if (!studentId) return this.getWeeklyQuizAttempts();
     try {
       const res = await fetch(`/api/weekly-quiz/attempts?studentId=${encodeURIComponent(studentId)}`);
       if (!res.ok) return this.getWeeklyQuizAttempts();
       const data = await res.json();
       const serverAttempts: WeeklyQuizAttemptResult[] = Array.isArray(data?.attempts)
         ? data.attempts
         : [];
       return this.mergeWeeklyQuizAttempts(serverAttempts);
     } catch {
       return this.getWeeklyQuizAttempts();
     }
   },

   async saveWeeklyQuizAttemptToServer(attempt: WeeklyQuizAttemptResult): Promise<void> {
     try {
       await fetch('/api/weekly-quiz/attempts', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ attempt })
       });
     } catch {
       // Local storage already preserves the full attempt safely
     }
   },

   getCachedWeeklyAiQuizzes(): Record<string, WeeklyQuizDefinition> {
     try {
       const raw = localStorage.getItem(STORAGE_KEYS.WEEKLY_QUIZ_AI_CACHE);
       if (!raw) return {};
       const parsed = JSON.parse(raw);
       return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
     } catch {
       return {};
     }
   },

   saveCachedWeeklyAiQuiz(quiz: WeeklyQuizDefinition): Record<string, WeeklyQuizDefinition> {
     try {
       const existing = this.getCachedWeeklyAiQuizzes();
       const updated = { ...existing, [quiz.id]: quiz };
       localStorage.setItem(STORAGE_KEYS.WEEKLY_QUIZ_AI_CACHE, JSON.stringify(updated));
       return updated;
     } catch {
       return { [quiz.id]: quiz };
     }
   }
};

