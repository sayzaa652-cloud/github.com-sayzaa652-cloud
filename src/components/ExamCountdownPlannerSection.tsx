import React, { useMemo, useRef, useState } from 'react';
import {
  CalendarClock,
  Upload,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Circle,
  Sparkles,
  AlertCircle,
  RefreshCw,
  BookOpen,
  Clock,
  FileText,
  Check,
  X,
  Loader2,
  Calendar,
  ListChecks,
  ShieldCheck,
  AlertTriangle,
  ArrowRightLeft,
  PauseCircle,
  Languages,
  GraduationCap,
} from 'lucide-react';
import { StudentProfile } from '../types';
import {
  ActivityStatus,
  COMMON_SECOND_LANGUAGES,
  computeExamCountdownAndGaps,
  computeRoadmapProgress,
  createEmptyExamCountdownState,
  DailyRevisionActivity,
  DayTypeBadge,
  detectSpecificLanguageName,
  ExamCountdownPlanState,
  ExamDateSource,
  ExamSubjectEntry,
  ExamTopicItem,
  extractSlashElectiveOptions,
  formatReadableDate,
  generateExamRevisionRoadmap,
  getActivityEffectiveStatus,
  getLocalDateKey,
  getWeekdayName,
  inferSubjectType,
  isGenericSecondLanguageEntry,
  normalizeDayTimeline,
  rescheduleMissedAndPostponedTasks,
  RevisionActivityType,
  SubjectCategoryType,
  validateRevisionRoadmap,
} from '../utils/examCountdownPlanner';
import { buildSyncedStudentSubjects } from '../utils/studentSyllabusSync';
import { extractAiErrorInfo, messageIndicatesApiSetup } from '../utils/byokUi';

interface ExamCountdownPlannerSectionProps {
  planState: ExamCountdownPlanState;
  onChangePlanState: (next: ExamCountdownPlanState) => void;
  studentProfile?: StudentProfile | null;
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
  onSaveAcademicPreferences?: (prefs: {
    secondLanguage?: string;
    selectedElectives?: string[];
    collegeName?: string;
  }) => void;
  onOpenApiSettings?: () => void;
}

const DATE_SOURCE_LABELS: Record<ExamDateSource, string> = {
  official_timetable: 'Official Timetable',
  student_entered: 'Student Entered',
  suggested_study: 'Suggested Study Target (Tentative)',
};

const DAY_TYPE_BADGE_STYLES: Record<DayTypeBadge, { label: string; className: string }> = {
  'Exam Day': {
    label: 'Exam Day',
    className: 'bg-rose-100 text-rose-900 border-rose-300',
  },
  'Day Before Exam': {
    label: 'Day Before Exam',
    className: 'bg-amber-100 text-amber-950 border-amber-300',
  },
  'Mock Test Day': {
    label: 'Mock Test Day',
    className: 'bg-purple-100 text-purple-900 border-purple-300',
  },
  'Revision Day': {
    label: 'Revision Day',
    className: 'bg-sky-100 text-sky-900 border-sky-300',
  },
  'Normal Study Day': {
    label: 'Normal Study Day',
    className: 'bg-[#FAF4EE] text-[#722F45] border-[#D5A3AE]/70',
  },
};

export const ExamCountdownPlannerSection: React.FC<ExamCountdownPlannerSectionProps> = ({
  planState,
  onChangePlanState,
  studentProfile = null,
  studentSyllabi = [],
  studentDegreeSubjects = [],
  plannerCourses = [],
  examAssignments = [],
  onSaveAcademicPreferences,
  onOpenApiSettings,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const todayKey = getLocalDateKey();

  const [isExtracting, setIsExtracting] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // Manual Subject Form State
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [subjectNameInput, setSubjectNameInput] = useState('');
  const [examDateInput, setExamDateInput] = useState('');
  const [examDateSourceInput, setExamDateSourceInput] = useState<ExamDateSource>('student_entered');
  const [examTimeInput, setExamTimeInput] = useState('');
  const [paperNotesInput, setPaperNotesInput] = useState('');
  const [subjectTypeInput, setSubjectTypeInput] = useState<SubjectCategoryType>('Theory');
  const [subjectPriorityInput, setSubjectPriorityInput] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [isWeakInput, setIsWeakInput] = useState(false);
  const [topicsBulkInput, setTopicsBulkInput] = useState('');
  const [subjectFormError, setSubjectFormError] = useState<string | null>(null);

  // Task Edit Modal State
  const [editingTaskTarget, setEditingTaskTarget] = useState<{
    dayNumber: number;
    activity: DailyRevisionActivity;
  } | null>(null);
  const [editTaskLabel, setEditTaskLabel] = useState('');
  const [editTaskType, setEditTaskType] = useState<RevisionActivityType>('Revision');
  const [editTaskDuration, setEditTaskDuration] = useState<number>(45);
  const [editTaskTargetDay, setEditTaskTargetDay] = useState<number>(1);
  const [editTaskStatus, setEditTaskStatus] = useState<ActivityStatus>('pending');

  // Custom Second Language input
  const activeSecondLang = (planState.secondLanguage || studentProfile?.secondLanguage || '').trim();
  const [customSecondLangInput, setCustomSecondLangInput] = useState('');
  const [showCustomLangBox, setShowCustomLangBox] = useState(false);

  // Quick topic add per subject card
  const [newTopicTextBySubj, setNewTopicTextBySubj] = useState<Record<string, string>>({});
  const [prepDaysInput, setPrepDaysInput] = useState<string>(
    planState.preparationDaysOverride ? String(planState.preparationDaysOverride) : ''
  );
  const [plannerNotice, setPlannerNotice] = useState<string | null>(null);
  const [dayFilter, setDayFilter] = useState<'all' | 'upcoming' | 'missed'>('all');

  const countdownSummary = useMemo(
    () => computeExamCountdownAndGaps(planState.subjects, todayKey),
    [planState.subjects, todayKey]
  );

  const progressStats = useMemo(
    () => computeRoadmapProgress(planState.roadmapDays, todayKey),
    [planState.roadmapDays, todayKey]
  );

  const effectivePlanWithProfileLang: ExamCountdownPlanState = useMemo(
    () => ({
      ...planState,
      secondLanguage: activeSecondLang,
    }),
    [planState, activeSecondLang]
  );

  const validationReport = useMemo(
    () => validateRevisionRoadmap(effectivePlanWithProfileLang, todayKey),
    [effectivePlanWithProfileLang, todayKey]
  );

  const totalTopicsCount = useMemo(
    () => planState.subjects.reduce((acc, s) => acc + s.topics.length, 0),
    [planState.subjects]
  );
  const completedTopicsCount = useMemo(
    () => planState.subjects.reduce((acc, s) => acc + s.topics.filter((t) => t.completed).length, 0),
    [planState.subjects]
  );

  const needsDaysQuestion =
    planState.subjects.length > 0 &&
    (planState.datesUnclear || !countdownSummary.hasAllValidDates);

  const updateState = (partial: Partial<ExamCountdownPlanState>) => {
    onChangePlanState({
      ...planState,
      ...partial,
    });
  };

  // --- Sync from Student's Real Profile & Saved Syllabi ---
  const handleSyncFromAcademicProfile = () => {
    setPlannerNotice(null);
    const result = buildSyncedStudentSubjects({
      profile: studentProfile,
      studentSyllabi,
      studentDegreeSubjects,
      plannerCourses,
      examAssignments,
      secondLanguage: activeSecondLang,
      selectedElectives: planState.selectedElectives || studentProfile?.selectedElectives || [],
      existingSubjects: planState.subjects,
    });

    if (result.syncedSubjects.length === 0) {
      setPlannerNotice(
        'No saved syllabus subjects found for your current university/semester yet. Add subjects in Degree Learning Hub, Study Planet → Subjects, or click "Add Exam Manually" below.'
      );
      return;
    }

    const allHaveDates = result.syncedSubjects.every((s) => Boolean(s.examDate));
    updateState({
      boardOrSystem: studentProfile?.boardOrUniversity || planState.boardOrSystem,
      collegeName: planState.collegeName || studentProfile?.collegeName || '',
      academicSnapshot: studentProfile
        ? {
            course: studentProfile.classOrDegree || studentProfile.course,
            university: studentProfile.boardOrUniversity,
            college: planState.collegeName || studentProfile.collegeName,
            academicYear: studentProfile.academicYear,
            yearOfStudy: studentProfile.yearOfStudy,
            semester: studentProfile.semester,
            specialization: studentProfile.specialization || studentProfile.branchOrCombination,
          }
        : planState.academicSnapshot,
      subjects: result.syncedSubjects,
      datesUnclear: !allHaveDates,
    });

    const summaryText =
      result.sourceSummary.length > 0 ? ` from ${result.sourceSummary.join(', ')}` : '';
    setPlannerNotice(
      `Synced ${result.syncedSubjects.length} subject(s)${summaryText}. Confirm exam dates and any pending language/elective selections before regenerating.`
    );
  };

  // --- Second Language Selection ---
  const handleSelectSecondLanguage = (lang: string) => {
    const cleanLang = lang.trim();
    if (!cleanLang) return;

    let nextSubjects = [...planState.subjects];
    if (cleanLang === 'Not Applicable / Exempt') {
      nextSubjects = nextSubjects.filter(
        (s) => !isGenericSecondLanguageEntry(s.subjectName) && !detectSpecificLanguageName(s.subjectName)
      );
    } else {
      // Replace generic placeholder and remove any unselected language subjects
      let replaced = false;
      nextSubjects = nextSubjects
        .filter((s) => {
          const detected = detectSpecificLanguageName(s.subjectName);
          return !detected || detected.toLowerCase() === cleanLang.toLowerCase();
        })
        .map((s) => {
          if (isGenericSecondLanguageEntry(s.subjectName)) {
            replaced = true;
            return {
              ...s,
              subjectName: `Second Language: ${cleanLang}`,
              subjectType: 'Language' as SubjectCategoryType,
              isLanguageSubject: true,
            };
          }
          return s;
        });

      if (!replaced && !nextSubjects.some((s) => detectSpecificLanguageName(s.subjectName)?.toLowerCase() === cleanLang.toLowerCase())) {
        // Keep existing subjects as-is; only replace if a generic slot existed
      }
    }

    onSaveAcademicPreferences?.({ secondLanguage: cleanLang });
    updateState({
      secondLanguage: cleanLang,
      subjects: nextSubjects,
    });
    setShowCustomLangBox(false);
    setCustomSecondLangInput('');
    setPlannerNotice(`Second Language set to "${cleanLang}". Unselected languages will never be scheduled.`);
  };

  const handleResolveElectiveChoice = (subjectId: string, chosenTitle: string) => {
    const nextElectives = Array.from(
      new Set([...(planState.selectedElectives || []), chosenTitle])
    );
    const nextSubjects = planState.subjects.map((s) =>
      s.id === subjectId
        ? {
            ...s,
            subjectName: chosenTitle,
            isElectiveSubject: true,
            subjectType: inferSubjectType(chosenTitle),
          }
        : s
    );
    onSaveAcademicPreferences?.({ selectedElectives: nextElectives });
    updateState({
      selectedElectives: nextElectives,
      subjects: nextSubjects,
    });
    setPlannerNotice(`Selected elective updated to "${chosenTitle}".`);
  };

  // --- Upload Exam Timetable (Image or PDF) ---
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadError(null);
    setUploadNotice(null);

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) {
      setUploadError('Please upload an Image (PNG, JPG, WebP) or PDF exam timetable.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Timetable file exceeds the 10 MB limit. Please upload a smaller image or PDF.');
      return;
    }

    setIsExtracting(true);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read the selected file.'));
        reader.readAsDataURL(file);
      });

      const response = await fetch('/api/study/extract-timetable', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base64Data,
          mimeType: file.type || (isPdf ? 'application/pdf' : 'image/png'),
          fileName: file.name,
          currentLocalDate: todayKey,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const parsed = extractAiErrorInfo(
          response.status,
          data,
          'Unable to parse the uploaded timetable automatically. Please enter your exam subjects and dates manually below.'
        );
        setUploadError(parsed.message);
        return;
      }

      const extractedSubjects: ExamSubjectEntry[] = (Array.isArray(data.subjects) ? data.subjects : []).map(
        (item: any, idx: number) => {
          const name = String(item.subjectName || '').trim();
          const exDate = String(item.examDateYYYYMMDD || '').trim();
          return {
            id: `exam_subj_${Date.now()}_${idx}`,
            subjectName: name,
            examDate: exDate,
            examDateSource: exDate ? ('official_timetable' as ExamDateSource) : undefined,
            examTime: String(item.startTime || '').trim(),
            paperOrNotes: String(item.paperCodeOrNotes || '').trim(),
            subjectType: inferSubjectType(name),
            priority: 'Medium' as const,
            topics: Array.isArray(item.suggestedTopics)
              ? item.suggestedTopics.map((t: string, tIdx: number) => ({
                  id: `topic_${Date.now()}_${idx}_${tIdx}`,
                  title: String(t).trim(),
                  completed: false,
                  source: 'syllabus' as const,
                }))
              : [],
          };
        }
      );

      // Filter unselected second language if student already selected one
      const filteredExtracted = activeSecondLang
        ? extractedSubjects.filter((s) => {
            if (activeSecondLang === 'Not Applicable / Exempt') {
              return !isGenericSecondLanguageEntry(s.subjectName) && !detectSpecificLanguageName(s.subjectName);
            }
            const detected = detectSpecificLanguageName(s.subjectName);
            return !detected || detected.toLowerCase() === activeSecondLang.toLowerCase();
          })
        : extractedSubjects;

      const hasMissingDates = filteredExtracted.some((s) => !s.examDate);
      const datesUnclear = !data.datesClear || hasMissingDates;

      const nextState: ExamCountdownPlanState = {
        ...planState,
        planTitle: data.examTitle || planState.planTitle,
        boardOrSystem: data.boardOrUniversity || planState.boardOrSystem,
        uploadedFileName: file.name,
        datesUnclear,
        clarificationNote: data.clarificationReason || '',
        subjects: filteredExtracted,
        roadmapDays: [],
        lastGeneratedAt: null,
      };

      onChangePlanState(nextState);
      setUploadNotice(
        datesUnclear
          ? `Extracted ${filteredExtracted.length} subject(s) from "${file.name}". Verify your exam dates, syllabus topics, and second language below, then click "Generate Personalized Roadmap".`
          : `Extracted ${filteredExtracted.length} official exam date(s) from "${file.name}". Review the extracted subjects and click "Generate Personalized Roadmap".`
      );
    } catch (err: any) {
      setUploadError(
        err?.message ||
          'Failed to upload timetable. You can add your exam subjects and dates manually below.'
      );
    } finally {
      setIsExtracting(false);
    }
  };

  // --- Manual Add / Edit Subject ---
  const openAddSubjectModal = () => {
    setEditingSubjectId(null);
    setSubjectNameInput('');
    setExamDateInput('');
    setExamDateSourceInput('student_entered');
    setExamTimeInput('');
    setPaperNotesInput('');
    setSubjectTypeInput('Theory');
    setSubjectPriorityInput('Medium');
    setIsWeakInput(false);
    setTopicsBulkInput('');
    setSubjectFormError(null);
    setShowSubjectForm(true);
  };

  const openEditSubjectModal = (subj: ExamSubjectEntry) => {
    setEditingSubjectId(subj.id);
    setSubjectNameInput(subj.subjectName);
    setExamDateInput(subj.examDate);
    setExamDateSourceInput(subj.examDateSource || 'student_entered');
    setExamTimeInput(subj.examTime || '');
    setPaperNotesInput(subj.paperOrNotes || '');
    setSubjectTypeInput(subj.subjectType || inferSubjectType(subj.subjectName));
    setSubjectPriorityInput(subj.priority || 'Medium');
    setIsWeakInput(Boolean(subj.isWeak));
    setTopicsBulkInput(subj.topics.map((t) => t.title).join('\n'));
    setSubjectFormError(null);
    setShowSubjectForm(true);
  };

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = subjectNameInput.trim();
    if (!cleanName) {
      setSubjectFormError('Please enter a subject name.');
      return;
    }

    // Prevent saving unselected language if second language is configured
    const detectedLang = detectSpecificLanguageName(cleanName);
    if (
      detectedLang &&
      activeSecondLang &&
      activeSecondLang !== 'Not Applicable / Exempt' &&
      detectedLang.toLowerCase() !== activeSecondLang.toLowerCase()
    ) {
      setSubjectFormError(
        `"${cleanName}" does not match your selected Second Language (${activeSecondLang}). Change your Second Language first or enter your selected language.`
      );
      return;
    }

    const parsedTopicTitles = topicsBulkInput
      .split(/\n|,/g)
      .map((t) => t.trim())
      .filter(Boolean);

    let nextSubjects: ExamSubjectEntry[];
    if (editingSubjectId) {
      nextSubjects = planState.subjects.map((s) => {
        if (s.id !== editingSubjectId) return s;
        const existingByTitle = new Map<string, ExamTopicItem>(
          s.topics.map((t) => [t.title.toLowerCase(), t])
        );
        const mergedTopics: ExamTopicItem[] = parsedTopicTitles.map((title, idx) => {
          const prev = existingByTitle.get(title.toLowerCase());
          return (
            prev ?? {
              id: `topic_${Date.now()}_${idx}`,
              title,
              completed: false,
              source: 'student_added',
            }
          );
        });
        return {
          ...s,
          subjectName: cleanName,
          examDate: examDateInput.trim(),
          examDateSource: examDateInput.trim() ? examDateSourceInput : undefined,
          examTime: examTimeInput.trim(),
          paperOrNotes: paperNotesInput.trim(),
          subjectType: subjectTypeInput,
          priority: isWeakInput ? 'High' : subjectPriorityInput,
          isWeak: isWeakInput,
          topics: mergedTopics,
        };
      });
    } else {
      const created: ExamSubjectEntry = {
        id: `exam_subj_${Date.now()}`,
        subjectName: cleanName,
        examDate: examDateInput.trim(),
        examDateSource: examDateInput.trim() ? examDateSourceInput : undefined,
        examTime: examTimeInput.trim(),
        paperOrNotes: paperNotesInput.trim(),
        subjectType: subjectTypeInput,
        priority: isWeakInput ? 'High' : subjectPriorityInput,
        isWeak: isWeakInput,
        topics: parsedTopicTitles.map((title, idx) => ({
          id: `topic_${Date.now()}_${idx}`,
          title,
          completed: false,
          source: 'student_added',
        })),
      };
      nextSubjects = [...planState.subjects, created];
    }

    const allHaveDates = nextSubjects.length > 0 && nextSubjects.every((s) => Boolean(s.examDate));
    updateState({
      subjects: nextSubjects,
      datesUnclear: !allHaveDates,
    });
    setShowSubjectForm(false);
    setPlannerNotice(
      'Subject & syllabus updated. Click "Regenerate Remaining Roadmap" to refresh upcoming sessions while preserving completed tasks.'
    );
  };

  const handleDeleteSubject = (subjectId: string) => {
    const nextSubjects = planState.subjects.filter((s) => s.id !== subjectId);
    const nextRoadmap = planState.roadmapDays.map((day) => ({
      ...day,
      activities: day.activities.filter((a) => a.subjectId !== subjectId),
    }));
    updateState({
      subjects: nextSubjects,
      roadmapDays: nextSubjects.length === 0 ? [] : nextRoadmap,
      datesUnclear: nextSubjects.some((s) => !s.examDate),
    });
  };

  const handleAddQuickTopic = (subjectId: string) => {
    const raw = (newTopicTextBySubj[subjectId] || '').trim();
    if (!raw) return;
    const nextSubjects = planState.subjects.map((s) => {
      if (s.id !== subjectId) return s;
      const newTopic: ExamTopicItem = {
        id: `topic_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: raw,
        completed: false,
        source: 'student_added',
      };
      return { ...s, topics: [...s.topics, newTopic] };
    });
    setNewTopicTextBySubj((prev) => ({ ...prev, [subjectId]: '' }));
    updateState({ subjects: nextSubjects });
  };

  const handleToggleTopicComplete = (subjectId: string, topicId: string) => {
    let nextCompletedValue = false;
    const nextSubjects = planState.subjects.map((s) => {
      if (s.id !== subjectId) return s;
      return {
        ...s,
        topics: s.topics.map((t) => {
          if (t.id !== topicId) return t;
          nextCompletedValue = !t.completed;
          return { ...t, completed: nextCompletedValue };
        }),
      };
    });

    const nextRoadmap = planState.roadmapDays.map((day) => ({
      ...day,
      activities: day.activities.map((act) =>
        act.topicId === topicId
          ? {
              ...act,
              completed: nextCompletedValue,
              status: nextCompletedValue ? ('completed' as ActivityStatus) : ('pending' as ActivityStatus),
            }
          : act
      ),
    }));

    updateState({ subjects: nextSubjects, roadmapDays: nextRoadmap });
  };

  const handleDeleteTopic = (subjectId: string, topicId: string) => {
    const nextSubjects = planState.subjects.map((s) =>
      s.id === subjectId ? { ...s, topics: s.topics.filter((t) => t.id !== topicId) } : s
    );
    updateState({ subjects: nextSubjects });
  };

  const handleToggleDailyActivity = (dayNumber: number, activityId: string) => {
    let linkedTopicId: string | undefined;
    let linkedSubjectId: string | undefined;
    let nextDone = false;

    const nextRoadmap = planState.roadmapDays.map((day) => {
      if (day.dayNumber !== dayNumber) return day;
      return {
        ...day,
        activities: day.activities.map((act) => {
          if (act.id !== activityId) return act;
          nextDone = !(act.completed || act.status === 'completed');
          linkedTopicId = act.topicId;
          linkedSubjectId = act.subjectId;
          return {
            ...act,
            completed: nextDone,
            status: nextDone ? ('completed' as ActivityStatus) : ('pending' as ActivityStatus),
          };
        }),
      };
    });

    let nextSubjects = planState.subjects;
    if (linkedTopicId && linkedSubjectId) {
      nextSubjects = planState.subjects.map((s) =>
        s.id === linkedSubjectId
          ? {
              ...s,
              topics: s.topics.map((t) =>
                t.id === linkedTopicId ? { ...t, completed: nextDone } : t
              ),
            }
          : s
      );
    }

    updateState({ subjects: nextSubjects, roadmapDays: nextRoadmap });
  };

  const handlePostponeActivity = (dayNumber: number, activityId: string) => {
    const nextRoadmap = planState.roadmapDays.map((day) => {
      if (day.dayNumber !== dayNumber) return day;
      return {
        ...day,
        activities: day.activities.map((act) =>
          act.id === activityId
            ? {
                ...act,
                completed: false,
                status: act.status === 'postponed' ? ('pending' as ActivityStatus) : ('postponed' as ActivityStatus),
              }
            : act
        ),
      };
    });
    updateState({ roadmapDays: nextRoadmap });
  };

  const handleDeleteActivity = (dayNumber: number, activityId: string) => {
    const nextRoadmap = planState.roadmapDays.map((day) => {
      if (day.dayNumber !== dayNumber) return day;
      const updatedActs = day.activities.map((act) =>
        act.id === activityId ? { ...act, isDeleted: true } : act
      );
      const normalized = normalizeDayTimeline(updatedActs, planState.preferredStartTime);
      return {
        ...day,
        activities: normalized,
        totalPlannedMinutes: normalized
          .filter((a) => !a.isDeleted && !a.isBreak)
          .reduce((acc, a) => acc + (a.durationMinutes || 0), 0),
      };
    });
    updateState({ roadmapDays: nextRoadmap });
  };

  const openEditTaskModal = (dayNumber: number, activity: DailyRevisionActivity) => {
    setEditingTaskTarget({ dayNumber, activity });
    setEditTaskLabel(activity.label);
    setEditTaskType(activity.type);
    setEditTaskDuration(activity.durationMinutes || 45);
    setEditTaskTargetDay(dayNumber);
    setEditTaskStatus(
      activity.completed || activity.status === 'completed'
        ? 'completed'
        : activity.status || 'pending'
    );
  };

  const handleSaveEditedTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTaskTarget) return;

    const { dayNumber: sourceDayNum, activity } = editingTaskTarget;
    const isCompleted = editTaskStatus === 'completed';

    const updatedActivity: DailyRevisionActivity = {
      ...activity,
      label: editTaskLabel.trim() || activity.label,
      type: editTaskType,
      durationMinutes: Math.min(240, Math.max(15, Number(editTaskDuration) || 45)),
      completed: isCompleted,
      status: editTaskStatus,
    };

    const nextDays = planState.roadmapDays.map((day) => {
      let acts = [...day.activities];
      if (day.dayNumber === sourceDayNum && editTaskTargetDay !== sourceDayNum) {
        acts = acts.filter((a) => a.id !== activity.id);
      } else if (day.dayNumber === sourceDayNum && editTaskTargetDay === sourceDayNum) {
        acts = acts.map((a) => (a.id === activity.id ? updatedActivity : a));
      } else if (day.dayNumber === editTaskTargetDay && editTaskTargetDay !== sourceDayNum) {
        acts.push(updatedActivity);
      }
      const normalized = normalizeDayTimeline(acts, planState.preferredStartTime);
      return {
        ...day,
        activities: normalized,
        totalPlannedMinutes: normalized
          .filter((a) => !a.isDeleted && !a.isBreak)
          .reduce((acc, a) => acc + (a.durationMinutes || 0), 0),
      };
    });

    updateState({ roadmapDays: nextDays });
    setEditingTaskTarget(null);
    setPlannerNotice(
      editTaskTargetDay !== sourceDayNum
        ? `Task moved to Day ${editTaskTargetDay} and timeline re-balanced without overlaps.`
        : 'Task updated cleanly.'
    );
  };

  const handleRescheduleMissed = () => {
    const res = rescheduleMissedAndPostponedTasks(planState, todayKey);
    updateState({ roadmapDays: res.nextState.roadmapDays });
    if (res.rescheduledCount > 0) {
      setPlannerNotice(
        `Rescheduled ${res.rescheduledCount} missed/postponed task(s) across upcoming pre-exam days without overloading your daily hours.${
          res.unplaceableCount > 0
            ? ` (${res.unplaceableCount} could not fit before the exam without exceeding your daily hour limit.)`
            : ''
        }`
      );
    } else {
      setPlannerNotice('No missed or postponed tasks could be moved before their exam dates.');
    }
  };

  const handleGenerateOrAdjustRoadmap = () => {
    setPlannerNotice(null);
    if (planState.subjects.length === 0) {
      setPlannerNotice('Please sync your saved syllabus, upload a timetable, or add at least one subject first.');
      return;
    }

    if (validationReport.needsSecondLanguage) {
      setPlannerNotice(
        'Please select your Second Language first so unselected languages are never scheduled.'
      );
      return;
    }

    if (validationReport.errors.some((err) => err.code === 'duplicate_exam' || err.code === 'unselected_language')) {
      setPlannerNotice(
        'Please resolve the duplicate exam or unselected language error highlighted in the Validation Check panel before generating.'
      );
      return;
    }

    const parsedOverride =
      prepDaysInput.trim() !== '' && Number(prepDaysInput) > 0
        ? Math.min(180, Math.round(Number(prepDaysInput)))
        : null;

    const result = generateExamRevisionRoadmap(
      planState.subjects,
      parsedOverride,
      planState.dailyStudyHours,
      planState.preferredStartTime,
      todayKey,
      {
        existingRoadmapDays: planState.roadmapDays,
        secondLanguage: activeSecondLang,
        selectedElectives: planState.selectedElectives,
        preserveCompletedTasks: true,
      }
    );

    if (result.needsSecondLanguageInput) {
      setPlannerNotice(
        'Please select your Second Language above before generating your personalized roadmap.'
      );
      return;
    }

    if (result.needsSyllabusInput) {
      setPlannerNotice(
        'Your subjects do not have syllabus units or chapters yet. Please add actual topics/units to your subjects (or click "Sync My Real Syllabus") instead of generating fictional topics.'
      );
      return;
    }

    if (result.needsPrepDaysInput) {
      setPlannerNotice(
        'Exam dates are missing or unclear. Enter how many preparation days you have available.'
      );
      return;
    }

    updateState({
      preparationDaysOverride: parsedOverride,
      secondLanguage: activeSecondLang,
      roadmapDays: result.roadmapDays,
      lastGeneratedAt: new Date().toISOString(),
    });
    setPlannerNotice(
      `Generated your ${result.totalPlannedDays}-day personalized revision roadmap. Completed tasks were preserved and remaining topics were scheduled cleanly before each exam.`
    );
  };

  const handleClearPlanner = () => {
    setPrepDaysInput('');
    setUploadError(null);
    setUploadNotice(null);
    setPlannerNotice(null);
    onChangePlanState(createEmptyExamCountdownState());
  };

  const filteredRoadmapDays = useMemo(() => {
    return planState.roadmapDays.filter((day) => {
      if (dayFilter === 'upcoming') return day.dateKey >= todayKey;
      if (dayFilter === 'missed') {
        return day.activities.some(
          (a) =>
            !a.isDeleted &&
            !a.isBreak &&
            (getActivityEffectiveStatus(a, day.dateKey, todayKey) === 'missed' ||
              getActivityEffectiveStatus(a, day.dateKey, todayKey) === 'postponed')
        );
      }
      return true;
    });
  }, [planState.roadmapDays, dayFilter, todayKey]);

  const studentCourseDisplay =
    studentProfile?.classOrDegree ||
    studentProfile?.course ||
    planState.academicSnapshot?.course ||
    '';
  const studentUniDisplay =
    studentProfile?.boardOrUniversity ||
    planState.boardOrSystem ||
    planState.academicSnapshot?.university ||
    '';
  const studentCollegeDisplay =
    planState.collegeName ||
    studentProfile?.collegeName ||
    planState.academicSnapshot?.college ||
    '';
  const studentSemDisplay =
    [studentProfile?.yearOfStudy, studentProfile?.semester]
      .filter(Boolean)
      .join(' • ') ||
    planState.academicSnapshot?.semester ||
    '';
  const studentSpecDisplay =
    studentProfile?.specialization ||
    studentProfile?.branchOrCombination ||
    planState.academicSnapshot?.specialization ||
    '';

  const electivePrompts = useMemo(() => {
    const items: Array<{ subjectId: string; rawTitle: string; options: string[] }> = [];
    planState.subjects.forEach((s) => {
      const opts = extractSlashElectiveOptions(s.subjectName);
      if (opts && opts.length >= 2) {
        items.push({ subjectId: s.id, rawTitle: s.subjectName, options: opts });
      }
    });
    return items;
  }, [planState.subjects]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5DEC9] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-[#722F45] bg-[#FAF4EE] border border-[#D5A3AE]/60 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>Personalized Revision Roadmap &amp; Exam Planner</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#22201F]">
            Exam Timetable &amp; Personalized Revision Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6352] max-w-2xl leading-relaxed">
            Built from your real course, syllabus units, selected second language, and verified exam dates. Automatically excludes post-exam clutter and keeps Exam Days calm.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,application/pdf,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleSyncFromAcademicProfile}
            className="min-h-[40px] px-3.5 py-2.5 bg-[#FAF4EE] hover:bg-[#EFE7D8] text-[#722F45] border border-[#D5A3AE] rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Sync My Real Syllabus</span>
          </button>

          <button
            type="button"
            disabled={isExtracting}
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[40px] px-4 py-2.5 bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            <span>{isExtracting ? 'Scanning Timetable...' : 'Upload Timetable'}</span>
          </button>

          <button
            type="button"
            onClick={openAddSubjectModal}
            className="min-h-[40px] px-4 py-2.5 bg-[#2C2A29] hover:bg-black text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Exam Manually</span>
          </button>

          {planState.subjects.length > 0 && (
            <button
              type="button"
              onClick={handleClearPlanner}
              className="min-h-[40px] px-3 py-2.5 bg-[#FAF6F0] hover:bg-[#EFE7D8] text-[#5C5346] border border-[#E5DEC9] rounded-xl text-xs font-semibold cursor-pointer text-center"
              title="Clear Exam Planner"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Student Academic Context & Second Language Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#EFE7D8]">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#722F45]" />
            <h3 className="text-sm font-bold text-[#22201F]">
              Saved Academic Profile &amp; Language Settings
            </h3>
          </div>
          <span className="text-[11px] text-[#7A6E5D]">
            Roadmap personalises exclusively for your course, semester &amp; selected language
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Course / Degree</span>
            <strong className="text-xs font-bold text-[#22201F] block mt-0.5">
              {studentCourseDisplay || 'Not set in Student Profile'}
            </strong>
            {studentSpecDisplay && (
              <span className="text-[11px] text-[#5C5346] block mt-0.5">{studentSpecDisplay}</span>
            )}
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">University / Board</span>
            <strong className="text-xs font-bold text-[#22201F] block mt-0.5">
              {studentUniDisplay || 'Not specified'}
            </strong>
            <input
              type="text"
              placeholder="College name (optional)"
              value={studentCollegeDisplay}
              onChange={(e) => {
                const val = e.target.value;
                updateState({ collegeName: val });
                onSaveAcademicPreferences?.({ collegeName: val });
              }}
              className="mt-1.5 w-full px-2 py-1 text-[11px] bg-white border border-[#E5DEC9] rounded-lg"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Academic Year &amp; Semester</span>
            <strong className="text-xs font-bold text-[#22201F] block mt-0.5">
              {studentProfile?.academicYear || 'Current Academic Year'}
            </strong>
            <span className="text-[11px] text-[#5C5346] block mt-0.5">
              {studentSemDisplay || 'Semester not set'}
            </span>
          </div>

          <div
            className={`p-3 rounded-xl border ${
              validationReport.needsSecondLanguage
                ? 'bg-amber-50 border-amber-300'
                : 'bg-[#FAF6F0] border-[#EFE7D8]'
            }`}
          >
            <label className="text-[10px] font-bold uppercase text-[#722F45] flex items-center gap-1 mb-1">
              <Languages className="w-3.5 h-3.5" />
              <span>Selected Second Language</span>
            </label>
            <select
              value={
                COMMON_SECOND_LANGUAGES.includes(activeSecondLang as any)
                  ? activeSecondLang
                  : activeSecondLang
                  ? '__custom__'
                  : ''
              }
              onChange={(e) => {
                if (e.target.value === '__custom__') {
                  setShowCustomLangBox(true);
                } else {
                  handleSelectSecondLanguage(e.target.value);
                }
              }}
              className="w-full px-2.5 py-1.5 text-xs font-semibold border border-[#E5DEC9] rounded-lg bg-white text-[#22201F]"
            >
              <option value="" disabled>
                Select your Second Language...
              </option>
              {COMMON_SECOND_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
              <option value="__custom__">Other Language...</option>
            </select>
            {(showCustomLangBox ||
              (activeSecondLang && !COMMON_SECOND_LANGUAGES.includes(activeSecondLang as any))) && (
              <div className="flex items-center gap-1.5 mt-1.5">
                <input
                  type="text"
                  placeholder="Enter exact language"
                  value={customSecondLangInput || (COMMON_SECOND_LANGUAGES.includes(activeSecondLang as any) ? '' : activeSecondLang)}
                  onChange={(e) => setCustomSecondLangInput(e.target.value)}
                  className="flex-1 min-w-0 px-2 py-1 text-[11px] border border-[#722F45] rounded-lg bg-white"
                />
                <button
                  type="button"
                  onClick={() => handleSelectSecondLanguage(customSecondLangInput)}
                  className="px-2 py-1 text-[11px] font-bold bg-[#722F45] text-white rounded-lg cursor-pointer"
                >
                  Save
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Elective Disambiguation Prompt if any slash-separated elective exists */}
        {electivePrompts.length > 0 && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-amber-950">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Select Your Actual Elective Paper(s)</span>
            </div>
            <p className="text-[11px] text-amber-900">
              Your syllabus lists multiple elective options below. Click ONLY the paper you opted for so unchosen options are excluded:
            </p>
            <div className="space-y-2">
              {electivePrompts.map((ep) => (
                <div key={ep.subjectId} className="p-2.5 bg-white rounded-xl border border-amber-200 space-y-1.5">
                  <span className="text-[11px] font-bold text-[#22201F] block">{ep.rawTitle}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {ep.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleResolveElectiveChoice(ep.subjectId, opt)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#FAF4EE] hover:bg-[#722F45] hover:text-white border border-[#D5A3AE] text-[11px] font-semibold text-[#722F45] cursor-pointer transition-colors"
                      >
                        Choose: {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Upload Feedback Banners */}
      {uploadError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900">
          <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <div className="space-y-2 flex-1">
            <div>
              <p className="font-bold">Timetable Upload Notice</p>
              <p>{uploadError}</p>
            </div>
            {onOpenApiSettings && messageIndicatesApiSetup(uploadError) && (
              <button
                type="button"
                onClick={onOpenApiSettings}
                className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold cursor-pointer"
              >
                Open Account Settings &rarr; API Configuration
              </button>
            )}
          </div>
          <button type="button" onClick={() => setUploadError(null)} className="text-rose-700 cursor-pointer p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {uploadNotice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-950">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <p className="flex-1 font-medium">{uploadNotice}</p>
          <button type="button" onClick={() => setUploadNotice(null)} className="text-emerald-700 cursor-pointer p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Study Availability & Preparation Window Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="text-[11px] font-bold text-[#7A6E5D] block mb-1">
              Exam Series / Title (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Semester End Exams"
              value={planState.planTitle}
              onChange={(e) => updateState({ planTitle: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#7A6E5D] block mb-1">
              Daily Study Availability
            </label>
            <select
              value={planState.dailyStudyHours || 5}
              onChange={(e) => updateState({ dailyStudyHours: Number(e.target.value) || 5 })}
              className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0] cursor-pointer font-semibold text-[#722F45]"
            >
              <option value={2}>2 Hours / Day (Light)</option>
              <option value={3}>3 Hours / Day (Balanced)</option>
              <option value={4}>4 Hours / Day</option>
              <option value={5}>5 Hours / Day (Recommended)</option>
              <option value={6}>6 Hours / Day</option>
              <option value={7}>7 Hours / Day</option>
              <option value={8}>8 Hours / Day (Intensive)</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#7A6E5D] block mb-1">
              Preferred Start Time
            </label>
            <input
              type="text"
              placeholder="e.g. 09:00 AM"
              value={planState.preferredStartTime || '09:00 AM'}
              onChange={(e) => updateState({ preferredStartTime: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#7A6E5D] block mb-1">
              Roadmap Days (Default: 20d)
            </label>
            <input
              type="number"
              min={1}
              max={180}
              placeholder={
                countdownSummary.daysUntilLastExam !== null
                  ? `Auto: ${countdownSummary.daysUntilLastExam + 1}d (to last exam)`
                  : 'Default: 20 days'
              }
              value={prepDaysInput}
              onChange={(e) => setPrepDaysInput(e.target.value)}
              className={`w-full px-3 py-2 text-xs border rounded-xl bg-[#FAF6F0] ${
                needsDaysQuestion && !prepDaysInput ? 'border-amber-400 ring-1 ring-amber-300' : 'border-[#E5DEC9]'
              }`}
            />
          </div>
        </div>

        {needsDaysQuestion && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300/80 flex items-start gap-2.5 text-xs text-amber-950">
            <AlertCircle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block">
                Some exam dates are not entered yet
              </strong>
              <span>
                {planState.clarificationNote ? `${planState.clarificationNote} ` : ''}
                Enter your real exam dates on each subject card (we never invent official dates), or leave blank to use a 20-day tentative study cycle.
              </span>
            </div>
          </div>
        )}

        {/* Live Countdown Metrics */}
        {planState.subjects.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">First Exam Countdown</span>
              <strong className="text-lg font-extrabold text-[#722F45]">
                {countdownSummary.daysUntilFirstExam !== null
                  ? countdownSummary.daysUntilFirstExam === 0
                    ? 'Today'
                    : `${countdownSummary.daysUntilFirstExam} day${countdownSummary.daysUntilFirstExam === 1 ? '' : 's'}`
                  : prepDaysInput
                  ? `${prepDaysInput}d study window`
                  : '20d tentative'}
              </strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Active Exam Subjects</span>
              <strong className="text-lg font-extrabold text-[#22201F]">
                {planState.subjects.length} Subjects
              </strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Syllabus Units Completed</span>
              <strong className="text-lg font-extrabold text-emerald-700">
                {completedTopicsCount}/{totalTopicsCount}
              </strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Daily Study Cap</span>
              <strong className="text-lg font-extrabold text-[#722F45]">
                {planState.dailyStudyHours || 5}h / day
              </strong>
            </div>
          </div>
        )}
      </div>

      {/* Automatic Roadmap Validation Panel */}
      {planState.subjects.length > 0 && (validationReport.errors.length > 0 || validationReport.warnings.length > 0) && (
        <div
          className={`p-4 rounded-2xl border space-y-2.5 text-xs ${
            validationReport.errors.length > 0
              ? 'bg-rose-50 border-rose-300 text-rose-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold">
              {validationReport.errors.length > 0 ? (
                <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              )}
              <span>
                Roadmap Validation Check ({validationReport.errors.length} error
                {validationReport.errors.length === 1 ? '' : 's'}, {validationReport.warnings.length}{' '}
                warning{validationReport.warnings.length === 1 ? '' : 's'})
              </span>
            </div>
            {planState.roadmapDays.length > 0 && validationReport.errors.length > 0 && (
              <button
                type="button"
                onClick={handleGenerateOrAdjustRoadmap}
                className="px-3 py-1.5 rounded-lg bg-[#722F45] text-white text-[11px] font-bold cursor-pointer"
              >
                Auto-Fix via Regenerate
              </button>
            )}
          </div>

          <ul className="space-y-1 list-disc pl-5 text-[11px] leading-relaxed">
            {validationReport.errors.map((issue) => (
              <li key={issue.id} className="font-semibold text-rose-900">
                [Error] {issue.message}
              </li>
            ))}
            {validationReport.warnings.slice(0, 6).map((issue) => (
              <li key={issue.id} className="text-amber-900">
                [Notice] {issue.message}
              </li>
            ))}
            {validationReport.warnings.length > 6 && (
              <li className="italic">+{validationReport.warnings.length - 6} more notice(s)</li>
            )}
          </ul>
        </div>
      )}

      {/* Empty State if no subjects added yet */}
      {planState.subjects.length === 0 ? (
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-dashed border-[#DFCEBE] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 flex items-center justify-center mx-auto text-[#722F45]">
            <FileText className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-base font-bold text-[#22201F]">
              No exam subjects loaded yet
            </h3>
            <p className="text-xs text-[#6E6352] leading-relaxed">
              Sync subjects directly from your saved academic profile &amp; university syllabus, upload your official exam date sheet (image or PDF), or enter your subjects manually.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleSyncFromAcademicProfile}
              className="min-h-[42px] px-4 py-2.5 bg-[#FAF4EE] hover:bg-[#EFE7D8] text-[#722F45] border border-[#D5A3AE] rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Sync My Saved Course &amp; Syllabus</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[42px] px-4 py-2.5 bg-[#722F45] hover:bg-[#5C2436] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Timetable (Image / PDF)</span>
            </button>
            <button
              type="button"
              onClick={openAddSubjectModal}
              className="min-h-[42px] px-4 py-2.5 bg-[#2C2A29] hover:bg-black text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Enter Exam Dates Manually</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Subjects, Dates, Gap Days & Topics Checklist */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#22201F]">
                  Exam Schedule, Gap Days &amp; Syllabus Topics
                </h3>
                <p className="text-xs text-[#7A6E5D]">
                  Sorted chronologically — every scheduled session uses only your real syllabus topics below.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGenerateOrAdjustRoadmap}
                className="min-h-[42px] px-4 py-2.5 bg-[#722F45] hover:bg-[#5C2436] text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  {planState.roadmapDays.length > 0
                    ? 'Regenerate Remaining Roadmap'
                    : 'Generate Personalized Roadmap'}
                </span>
              </button>
            </div>

            {plannerNotice && (
              <div className="p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 text-xs font-medium text-[#722F45] flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="flex-1">{plannerNotice}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {countdownSummary.orderedSubjects.map((info) => {
                const subj = planState.subjects.find((s) => s.id === info.subjectId);
                if (!subj) return null;
                const doneCount = subj.topics.filter((t) => t.completed).length;
                const topicPct =
                  subj.topics.length > 0 ? Math.round((doneCount / subj.topics.length) * 100) : 0;
                const dateSource = subj.examDateSource || (subj.examDate ? 'student_entered' : 'suggested_study');

                return (
                  <div
                    key={subj.id}
                    className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5DEC9] shadow-xs flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                                info.daysUntilExam === null
                                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                                  : info.daysUntilExam < 0
                                  ? 'bg-gray-100 text-gray-700 border-gray-300'
                                  : info.daysUntilExam <= 3
                                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                                  : 'bg-[#FAF4EE] text-[#722F45] border-[#D5A3AE]/60'
                              }`}
                            >
                              {info.daysUntilExam === null
                                ? 'Date Not Set'
                                : info.daysUntilExam < 0
                                ? `Exam Passed (${Math.abs(info.daysUntilExam)}d ago)`
                                : info.daysUntilExam === 0
                                ? 'Exam Today'
                                : `${info.daysUntilExam} day${info.daysUntilExam === 1 ? '' : 's'} left`}
                            </span>

                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FAF6F0] text-[#5C5346] border border-[#E5DEC9]">
                              {info.subjectType}
                            </span>

                            {subj.isWeak && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200">
                                Weak Subject Priority
                              </span>
                            )}

                            {info.gapDaysFromPreviousExam !== null && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                                {info.gapDaysFromPreviousExam} gap day{info.gapDaysFromPreviousExam === 1 ? '' : 's'}
                              </span>
                            )}
                          </div>

                          <h4 className="text-base font-bold text-[#22201F] break-words">
                            {subj.subjectName}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5346]">
                            <span className="inline-flex items-center gap-1 font-medium">
                              <Calendar className="w-3.5 h-3.5 text-[#722F45]" />
                              {subj.examDate ? formatReadableDate(subj.examDate) : 'No exam date entered'}
                            </span>
                            {subj.examDate && (
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                                  dateSource === 'official_timetable'
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : dateSource === 'student_entered'
                                    ? 'bg-sky-50 text-sky-800 border-sky-200'
                                    : 'bg-amber-50 text-amber-800 border-amber-200'
                                }`}
                              >
                                {DATE_SOURCE_LABELS[dateSource]}
                              </span>
                            )}
                            {subj.examTime && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {subj.examTime}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditSubjectModal(subj)}
                            className="p-2 text-[#7A6E5D] hover:text-[#2C2A29] rounded-lg hover:bg-[#FAF6F0] cursor-pointer"
                            title="Edit Subject, Exam Date & Strategy"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSubject(subj.id)}
                            className="p-2 text-[#7A6E5D] hover:text-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                            title="Delete Subject"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Topic Progress */}
                      {subj.topics.length > 0 && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-semibold text-[#5C5346]">
                            <span>Syllabus Topics Completed</span>
                            <span>
                              {doneCount}/{subj.topics.length} ({topicPct}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-[#EFE7D8] rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all ${
                                doneCount === subj.topics.length ? 'bg-emerald-600' : 'bg-[#722F45]'
                              }`}
                              style={{ width: `${topicPct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Topics List */}
                      <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                        {subj.topics.length === 0 ? (
                          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900">
                            No syllabus units/topics added yet. Add your real syllabus topics below so we don&apos;t guess topics.
                          </div>
                        ) : (
                          subj.topics.map((topic) => (
                            <div
                              key={topic.id}
                              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs ${
                                topic.completed
                                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                                  : 'bg-[#FAF6F0] border-[#EFE7D8] text-[#2C2A29]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => handleToggleTopicComplete(subj.id, topic.id)}
                                className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                              >
                                {topic.completed ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-[#8C7A65] shrink-0" />
                                )}
                                <span className={`break-words ${topic.completed ? 'line-through opacity-75' : ''}`}>
                                  {topic.title}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTopic(subj.id, topic.id)}
                                className="p-1 text-[#8C7A65] hover:text-rose-700 shrink-0 cursor-pointer"
                                title="Remove topic"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Quick Add Topic Row */}
                    <div className="flex items-center gap-2 pt-2 border-t border-[#EFE7D8]">
                      <input
                        type="text"
                        placeholder="Add syllabus unit / chapter..."
                        value={newTopicTextBySubj[subj.id] || ''}
                        onChange={(e) =>
                          setNewTopicTextBySubj((prev) => ({ ...prev, [subj.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddQuickTopic(subj.id);
                          }
                        }}
                        className="flex-1 min-w-0 px-3 py-2 text-xs border border-[#E5DEC9] rounded-lg bg-[#FAF6F0]"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddQuickTopic(subj.id)}
                        className="px-3 py-2 bg-[#2C2A29] text-white text-xs font-semibold rounded-lg hover:bg-black cursor-pointer shrink-0"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personalized Daily Revision Roadmap */}
          {planState.roadmapDays.length > 0 && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-5">
              {/* Roadmap Header & Accurate Progress Summary */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#EFE7D8]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-[#722F45]" />
                    <h3 className="text-lg font-bold text-[#22201F]">
                      Personalized {planState.roadmapDays.length}-Day Revision Roadmap
                    </h3>
                  </div>
                  <p className="text-xs text-[#6E6352] leading-relaxed">
                    Progress updates strictly when you mark tasks complete — passing calendar dates never inflate completion.
                  </p>
                </div>

                {/* Progress Breakdown Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                    Completed: {progressStats.completedCount}/{progressStats.activeTotalCount} ({progressStats.overallPercent}%)
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9] text-xs font-semibold text-[#5C5346]">
                    Pending: {progressStats.pendingCount}
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
                    Postponed: {progressStats.postponedCount}
                  </span>
                  <span className="px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-900">
                    Missed: {progressStats.missedCount}
                  </span>
                </div>
              </div>

              {/* Filter & Missed Task Rescheduler Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: `All Days (${planState.roadmapDays.length})` },
                    { id: 'upcoming', label: 'Today & Upcoming' },
                    { id: 'missed', label: `Missed / Postponed (${progressStats.missedCount + progressStats.postponedCount})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setDayFilter(tab.id as any)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        dayFilter === tab.id
                          ? 'bg-[#2C2A29] text-white'
                          : 'bg-[#FAF6F0] text-[#5C5346] border border-[#E5DEC9] hover:bg-[#EFE7D8]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {(progressStats.missedCount > 0 || progressStats.postponedCount > 0) && (
                  <button
                    type="button"
                    onClick={handleRescheduleMissed}
                    className="min-h-[38px] px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    <span>Reschedule Missed &amp; Postponed Tasks Safely</span>
                  </button>
                )}
              </div>

              {/* Validation Error Guard Banner before displaying */}
              {!validationReport.canDisplayRoadmap && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-950 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block">Schedule Validation Alert</strong>
                    <span>
                      Some sessions below triggered validation errors (see Validation Check above). Click &ldquo;Regenerate Remaining Roadmap&rdquo; to correct scheduling conflicts automatically.
                    </span>
                  </div>
                </div>
              )}

              {/* Day Cards (Single-column responsive layout) */}
              <div className="space-y-4">
                {filteredRoadmapDays.map((day) => {
                  const activeActs = day.activities.filter((a) => !a.isDeleted && !a.isBreak);
                  const doneCount = activeActs.filter(
                    (a) => getActivityEffectiveStatus(a, day.dateKey, todayKey) === 'completed'
                  ).length;
                  const dayPct = activeActs.length > 0 ? Math.round((doneCount / activeActs.length) * 100) : 0;
                  const allDone = activeActs.length > 0 && doneCount === activeActs.length;

                  const resolvedDayType: DayTypeBadge =
                    day.dayType ||
                    (day.examsOnThisDay.length > 0
                      ? 'Exam Day'
                      : day.examTomorrowAlert.length > 0
                      ? 'Day Before Exam'
                      : activeActs.some((a) => a.type === 'Mock Test')
                      ? 'Mock Test Day'
                      : activeActs.some((a) => a.type === 'Topic Completion')
                      ? 'Normal Study Day'
                      : 'Revision Day');

                  const badgeStyle = DAY_TYPE_BADGE_STYLES[resolvedDayType];
                  const actualWeekday = day.weekdayName || getWeekdayName(day.dateKey);
                  const dayMins = activeActs.reduce((acc, a) => acc + (a.durationMinutes || 0), 0);

                  return (
                    <div
                      key={day.dayNumber}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
                        allDone
                          ? 'bg-emerald-50/50 border-emerald-200'
                          : resolvedDayType === 'Exam Day'
                          ? 'bg-rose-50/40 border-rose-300'
                          : resolvedDayType === 'Day Before Exam'
                          ? 'bg-amber-50/60 border-amber-300'
                          : 'bg-[#FAF6F0] border-[#E5DEC9]'
                      }`}
                    >
                      {/* Day Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-[#2C2A29] text-white text-xs font-bold">
                            Day {day.dayNumber}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#22201F]">
                            {formatReadableDate(day.dateKey)}
                            {actualWeekday && !formatReadableDate(day.dateKey).includes(actualWeekday.slice(0, 3))
                              ? ` (${actualWeekday})`
                              : ''}
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${badgeStyle.className}`}
                          >
                            {badgeStyle.label}
                          </span>
                          {day.examsOnThisDay.length > 0 && (
                            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-rose-600 text-white">
                              Exam Today: {day.examsOnThisDay.join(', ')}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 text-xs font-semibold text-[#5C5346]">
                          <span>{Math.round((dayMins / 60) * 10) / 10}h scheduled</span>
                          <span className="px-2 py-0.5 rounded bg-white border border-[#E5DEC9] text-[#722F45] font-bold">
                            {doneCount}/{activeActs.length} done ({dayPct}%)
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#4A443B] leading-relaxed">
                        <strong className="text-[#22201F]">Daily Focus: </strong>
                        {day.dailyTargetSummary}
                      </p>

                      {/* Activities List */}
                      <div className="space-y-2.5">
                        {activeActs.map((act) => {
                          const effStatus = getActivityEffectiveStatus(act, day.dateKey, todayKey);
                          const isCompleted = effStatus === 'completed';
                          const isPostponed = effStatus === 'postponed';
                          const isMissed = effStatus === 'missed';

                          return (
                            <div
                              key={act.id}
                              className={`p-3 sm:p-3.5 rounded-xl border flex flex-col gap-2.5 transition-colors ${
                                isCompleted
                                  ? 'bg-white/90 border-emerald-300 text-emerald-950'
                                  : isPostponed
                                  ? 'bg-amber-50/70 border-amber-300 text-amber-950'
                                  : isMissed
                                  ? 'bg-rose-50/60 border-rose-300 text-rose-950'
                                  : 'bg-white border-[#E5DEC9] text-[#2C2A29]'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button
                                  type="button"
                                  onClick={() => handleToggleDailyActivity(day.dayNumber, act.id)}
                                  aria-label={isCompleted ? 'Mark pending' : 'Mark complete'}
                                  className={`w-6 h-6 mt-0.5 rounded-md flex items-center justify-center border shrink-0 cursor-pointer transition-colors ${
                                    isCompleted
                                      ? 'bg-emerald-600 border-emerald-600 text-white'
                                      : 'bg-white border-[#B7A794] hover:border-[#722F45]'
                                  }`}
                                >
                                  {isCompleted && <Check className="w-4 h-4" />}
                                </button>

                                <div className="flex-1 min-w-0 space-y-1.5">
                                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span
                                        className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                                          act.type === 'Mock Test'
                                            ? 'bg-purple-50 text-purple-800 border-purple-200'
                                            : act.type === 'Practice Questions'
                                            ? 'bg-sky-50 text-sky-800 border-sky-200'
                                            : act.type === 'Revision'
                                            ? 'bg-amber-50 text-amber-900 border-amber-200'
                                            : 'bg-[#FAF4EE] text-[#722F45] border-[#D5A3AE]/60'
                                        }`}
                                      >
                                        {act.type}
                                      </span>

                                      <span className="text-xs font-bold text-[#22201F]">
                                        {act.subjectName}
                                      </span>

                                      {act.isOptional && (
                                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300">
                                          Optional
                                        </span>
                                      )}

                                      <span
                                        className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                          isCompleted
                                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                                            : isPostponed
                                            ? 'bg-amber-100 text-amber-950 border-amber-300'
                                            : isMissed
                                            ? 'bg-rose-100 text-rose-900 border-rose-300'
                                            : 'bg-slate-50 text-slate-700 border-slate-200'
                                        }`}
                                      >
                                        {isCompleted
                                          ? 'Completed'
                                          : isPostponed
                                          ? 'Postponed'
                                          : isMissed
                                          ? 'Missed'
                                          : 'Pending'}
                                      </span>
                                    </div>

                                    {act.startTime && act.endTime && (
                                      <span className="text-[11px] font-semibold text-[#5C5346] bg-[#FAF6F0] px-2.5 py-0.5 rounded-md border border-[#E5DEC9]">
                                        {act.startTime} &ndash; {act.endTime} ({act.durationMinutes}m)
                                      </span>
                                    )}
                                  </div>

                                  <p
                                    className={`text-xs sm:text-sm leading-snug ${
                                      isCompleted ? 'line-through opacity-75' : 'font-medium text-[#22201F]'
                                    }`}
                                  >
                                    {act.label}
                                  </p>

                                  {Array.isArray(act.studyFocusTips) && act.studyFocusTips.length > 0 && !isCompleted && (
                                    <p className="text-[11px] text-[#6E6352] leading-relaxed">
                                      Strategy: {act.studyFocusTips.join(' • ')}
                                    </p>
                                  )}
                                </div>
                              </div>

                              {/* Touch-friendly Task Action Row */}
                              <div className="flex flex-wrap items-center justify-end gap-1.5 pt-1 border-t border-[#F2ECE1]">
                                <button
                                  type="button"
                                  onClick={() => openEditTaskModal(day.dayNumber, act)}
                                  className="px-2.5 py-1.5 rounded-lg bg-[#FAF6F0] hover:bg-[#EFE7D8] text-[#5C5346] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Edit2 className="w-3 h-3" />
                                  <span>Edit / Move</span>
                                </button>
                                {!isCompleted && (
                                  <button
                                    type="button"
                                    onClick={() => handlePostponeActivity(day.dayNumber, act.id)}
                                    className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <PauseCircle className="w-3 h-3" />
                                    <span>{isPostponed ? 'Un-postpone' : 'Postpone'}</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleDeleteActivity(day.dayNumber, act.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* Add / Edit Subject Modal */}
      {showSubjectForm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-2xl p-5 sm:p-6 shadow-xl border border-[#E5DEC9] space-y-4 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">
                {editingSubjectId ? 'Edit Exam Subject & Strategy' : 'Add Exam Subject & Date'}
              </h3>
              <button
                type="button"
                onClick={() => setShowSubjectForm(false)}
                className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSubject} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                  Subject Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter exact subject name"
                  value={subjectNameInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSubjectNameInput(val);
                    if (!editingSubjectId) {
                      setSubjectTypeInput(inferSubjectType(val));
                    }
                  }}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Subject Study Strategy Type
                  </label>
                  <select
                    value={subjectTypeInput}
                    onChange={(e) => setSubjectTypeInput(e.target.value as SubjectCategoryType)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="Theory">Theory (Concepts, Notes &amp; Answers)</option>
                    <option value="Numerical / Practical">Numerical / Practical (Formulas &amp; Problems)</option>
                    <option value="Language">Language (Grammar, Writing &amp; Literature)</option>
                    <option value="Computer Application">Computer Application (Code, Practicals &amp; Theory)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Priority / Difficulty
                  </label>
                  <select
                    value={subjectPriorityInput}
                    onChange={(e) => setSubjectPriorityInput(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#722F45] bg-[#FAF4EE] p-2.5 rounded-xl border border-[#D5A3AE]/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isWeakInput}
                  onChange={(e) => setIsWeakInput(e.target.checked)}
                  className="accent-[#722F45]"
                />
                <span>Mark as Weak Subject (allocates extra revision time)</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Exam Date (Leave blank if unknown)
                  </label>
                  <input
                    type="date"
                    value={examDateInput}
                    onChange={(e) => setExamDateInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Date Reliability Source
                  </label>
                  <select
                    value={examDateSourceInput}
                    onChange={(e) => setExamDateSourceInput(e.target.value as ExamDateSource)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="official_timetable">Official Examination Timetable</option>
                    <option value="student_entered">Student-Entered Exam Date</option>
                    <option value="suggested_study">Suggested Study Target (Tentative)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Exam Time / Shift (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 09:30 AM - 12:30 PM"
                    value={examTimeInput}
                    onChange={(e) => setExamTimeInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Paper Code / Notes (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. DSC-101, Core Theory"
                    value={paperNotesInput}
                    onChange={(e) => setPaperNotesInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                  Syllabus Units / Chapters (one per line or comma-separated)
                </label>
                <textarea
                  rows={4}
                  placeholder="Enter your actual syllabus units/chapters for this subject..."
                  value={topicsBulkInput}
                  onChange={(e) => setTopicsBulkInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                />
              </div>

              {subjectFormError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {subjectFormError}
                </p>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubjectForm(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black cursor-pointer"
                >
                  {editingSubjectId ? 'Update Subject' : 'Save Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit / Reschedule Individual Task Modal */}
      {editingTaskTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-2xl p-5 sm:p-6 shadow-xl border border-[#E5DEC9] space-y-4 my-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#22201F]">
                Edit or Reschedule Task
              </h3>
              <button
                type="button"
                onClick={() => setEditingTaskTarget(null)}
                className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditedTask} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                  Task Description
                </label>
                <textarea
                  rows={2}
                  value={editTaskLabel}
                  onChange={(e) => setEditTaskLabel(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Activity Type
                  </label>
                  <select
                    value={editTaskType}
                    onChange={(e) => setEditTaskType(e.target.value as RevisionActivityType)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="Topic Completion">Topic Completion</option>
                    <option value="Revision">Revision</option>
                    <option value="Practice Questions">Practice Questions</option>
                    <option value="Mock Test">Mock Test</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={240}
                    step={5}
                    value={editTaskDuration}
                    onChange={(e) => setEditTaskDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Scheduled Day
                  </label>
                  <select
                    value={editTaskTargetDay}
                    onChange={(e) => setEditTaskTargetDay(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    {planState.roadmapDays.map((d) => (
                      <option key={d.dayNumber} value={d.dayNumber}>
                        Day {d.dayNumber} ({formatReadableDate(d.dateKey)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Task Status
                  </label>
                  <select
                    value={editTaskStatus}
                    onChange={(e) => setEditTaskStatus(e.target.value as ActivityStatus)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="postponed">Postponed</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingTaskTarget(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#722F45] text-white rounded-xl hover:bg-[#5C2436] cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
