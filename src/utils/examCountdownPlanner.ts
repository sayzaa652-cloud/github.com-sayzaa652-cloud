export interface ExamTopicItem {
  id: string;
  title: string;
  completed: boolean;
  priority?: 'High' | 'Normal';
}

export interface ExamSubjectEntry {
  id: string;
  subjectName: string;
  examDate: string; // YYYY-MM-DD or '' if unclear/not yet entered
  examTime?: string;
  paperOrNotes?: string;
  priority?: 'High' | 'Medium' | 'Low'; // Subject priority for study time allocation
  topics: ExamTopicItem[];
}

export type RevisionActivityType =
  | 'Topic Completion'
  | 'Revision'
  | 'Practice Questions'
  | 'Mock Test';

export interface DailyRevisionActivity {
  id: string;
  type: RevisionActivityType;
  subjectId: string;
  subjectName: string;
  topicId?: string;
  label: string;
  completed: boolean;
  durationMinutes: number;
  startTime?: string;
  endTime?: string;
}

export interface DailyRevisionBlock {
  dayNumber: number;
  dateKey: string; // YYYY-MM-DD
  phaseLabel: string;
  focusSubjectId: string;
  focusSubjectName: string;
  dailyTargetSummary: string;
  examsOnThisDay: string[];
  examTomorrowAlert: string[];
  activities: DailyRevisionActivity[];
}

export interface ExamCountdownPlanState {
  planTitle: string;
  boardOrSystem: string;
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
  priority: 'High' | 'Medium' | 'Low';
  daysUntilExam: number | null;
  gapDaysFromPreviousExam: number | null;
  pendingTopicsCount: number;
  totalTopicsCount: number;
  completionPercent: number;
}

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
      priority: subject.priority || 'Medium',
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

function parseTimeToMinutes(timeStr: string): number {
  if (!timeStr) return 9 * 60; // default 9:00 AM
  const clean = timeStr.trim().toUpperCase();
  const match = clean.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
  if (!match) return 9 * 60;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const ampm = match[3];
  if (ampm === 'PM' && hours < 12) hours += 12;
  if (ampm === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

function formatMinutesToTime(totalMins: number): string {
  const normalized = ((totalMins % (24 * 60)) + (24 * 60)) % (24 * 60);
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  let h12 = hours24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${ampm}`;
}

/**
 * Generates an adaptive Day 1..N revision roadmap with intelligent distribution
 * across all subjects (supporting 6, 7, 8+ subjects cleanly), priorities, study hours, and time slots.
 */
export function generateExamRevisionRoadmap(
  subjects: ExamSubjectEntry[],
  preparationDaysOverride: number | null,
  dailyStudyHours = 5,
  preferredStartTime = '09:00 AM',
  todayKey = getLocalDateKey()
): {
  roadmapDays: DailyRevisionBlock[];
  totalPlannedDays: number;
  needsPrepDaysInput: boolean;
} {
  if (subjects.length === 0) {
    return { roadmapDays: [], totalPlannedDays: 0, needsPrepDaysInput: false };
  }

  const { orderedSubjects } = computeExamCountdownAndGaps(subjects, todayKey);
  const subjectById = new Map(subjects.map((s) => [s.id, s]));

  // Determine exact planning horizon in days
  const upcomingDatedSubjects = orderedSubjects.filter(
    (s) => s.daysUntilExam !== null && s.daysUntilExam >= 0
  );

  let totalDays = 0;
  const hasAllDates = orderedSubjects.every((s) => s.daysUntilExam !== null && s.daysUntilExam >= 0);

  if (preparationDaysOverride && preparationDaysOverride > 0) {
    totalDays = Math.min(180, Math.max(1, Math.round(preparationDaysOverride)));
  } else if (hasAllDates && upcomingDatedSubjects.length > 0) {
    const maxOffset = Math.max(...upcomingDatedSubjects.map((s) => s.daysUntilExam!));
    totalDays = Math.min(180, Math.max(1, maxOffset + 1));
  } else if (upcomingDatedSubjects.length > 0) {
    const maxOffset = Math.max(...upcomingDatedSubjects.map((s) => s.daysUntilExam!));
    totalDays = Math.min(180, Math.max(1, maxOffset + 1));
  } else {
    totalDays = 15; // Default 15 days preparation cycle if no dates are set
  }

  // Build topic queues weighted by priority (High = 2x weight, Medium = 1x, Low = 0.7x)
  // Ensure ALL subjects get representation in the queue so 6, 7, or 8 subjects are all covered.
  interface PendingTopicSlot {
    subjectId: string;
    subjectName: string;
    topicId: string;
    topicTitle: string;
    deadlineDayIndex: number;
    priorityWeight: number;
  }

  const topicQueue: PendingTopicSlot[] = [];
  orderedSubjects.forEach((info, orderIdx) => {
    const subj = subjectById.get(info.subjectId);
    if (!subj) return;

    const examDayIdx =
      info.daysUntilExam !== null && info.daysUntilExam >= 0
        ? Math.min(totalDays - 1, info.daysUntilExam)
        : Math.min(
            totalDays - 1,
            Math.max(0, Math.round(((orderIdx + 1) / orderedSubjects.length) * totalDays) - 1)
          );

    const uncompletedTopics = subj.topics.filter((t) => !t.completed);
    const priority = subj.priority || 'Medium';
    const priorityWeight = priority === 'High' ? 2.0 : priority === 'Low' ? 0.7 : 1.0;

    // If a subject has no topics added yet, create a placeholder topic slot so the subject is never left out
    const topicsToSchedule = uncompletedTopics.length > 0 ? uncompletedTopics : [{ id: `placeholder_${subj.id}`, title: `Core Units & Revision for ${subj.subjectName}`, completed: false }];

    topicsToSchedule.forEach((topic) => {
      topicQueue.push({
        subjectId: subj.id,
        subjectName: subj.subjectName,
        topicId: topic.id,
        topicTitle: topic.title,
        deadlineDayIndex: examDayIdx,
        priorityWeight,
      });
    });
  });

  // Sort queue by priority weight (highest first) and deadline
  topicQueue.sort((a, b) => {
    if (a.deadlineDayIndex !== b.deadlineDayIndex) {
      return a.deadlineDayIndex - b.deadlineDayIndex;
    }
    return b.priorityWeight - a.priorityWeight;
  });

  const examsByDateKey = new Map<string, string[]>();
  orderedSubjects.forEach((info) => {
    if (info.examDate) {
      const list = examsByDateKey.get(info.examDate) ?? [];
      list.push(info.subjectName);
      examsByDateKey.set(info.examDate, list);
    }
  });

  const blocks: DailyRevisionBlock[] = [];
  let cursor = 0;
  const safeDailyMins = Math.min(720, Math.max(120, Math.round((dailyStudyHours || 5) * 60)));
  const baseStartMins = parseTimeToMinutes(preferredStartTime);

  for (let dayIdx = 0; dayIdx < totalDays; dayIdx++) {
    const dateKey = addDaysToDateKey(todayKey, dayIdx);
    const tomorrowKey = addDaysToDateKey(todayKey, dayIdx + 1);
    const examsOnThisDay = examsByDateKey.get(dateKey) ?? [];
    const examTomorrowAlert = examsByDateKey.get(tomorrowKey) ?? [];

    const upcomingSubjectsForDay = orderedSubjects.filter((info) => {
      if (info.daysUntilExam !== null) {
        return info.daysUntilExam >= dayIdx;
      }
      return true;
    });

    const primaryInfo =
      upcomingSubjectsForDay.find((info) => info.daysUntilExam === dayIdx + 1) ||
      upcomingSubjectsForDay.find((info) => info.pendingTopicsCount > 0) ||
      upcomingSubjectsForDay[0] ||
      orderedSubjects[0];

    const activities: DailyRevisionActivity[] = [];
    let currentSessionStartMins = baseStartMins;

    const addActivitySession = (
      type: RevisionActivityType,
      subjectId: string,
      subjectName: string,
      label: string,
      durationMins: number,
      topicId?: string
    ) => {
      const startTimeStr = formatMinutesToTime(currentSessionStartMins);
      currentSessionStartMins += durationMins;
      const endTimeStr = formatMinutesToTime(currentSessionStartMins);
      // add 10 min break
      currentSessionStartMins += 10;

      activities.push({
        id: `act_${dayIdx}_${type.toLowerCase().replace(/\s+/g, '_')}_${Math.random().toString(36).slice(2, 6)}`,
        type,
        subjectId,
        subjectName,
        topicId,
        label,
        completed: false,
        durationMinutes: durationMins,
        startTime: startTimeStr,
        endTime: endTimeStr,
      });
    };

    if (examTomorrowAlert.length > 0) {
      const targetNames = examTomorrowAlert.join(', ');
      const tomorrowSubjects = orderedSubjects.filter((s) => examTomorrowAlert.includes(s.subjectName));
      const slotMins = Math.max(60, Math.round((safeDailyMins - 30) / Math.max(1, tomorrowSubjects.length * 2)));

      tomorrowSubjects.forEach((ts) => {
        addActivitySession(
          'Revision',
          ts.subjectId,
          ts.subjectName,
          `Final pre-exam high-yield revision & formula sweep for ${ts.subjectName}`,
          slotMins
        );
        addActivitySession(
          'Practice Questions',
          ts.subjectId,
          ts.subjectName,
          `Timed past-paper & high-weightage question practice for ${ts.subjectName}`,
          slotMins
        );
      });

      blocks.push({
        dayNumber: dayIdx + 1,
        dateKey,
        phaseLabel: `Final Pre-Exam Sprint (${targetNames} Tomorrow)`,
        focusSubjectId: tomorrowSubjects[0]?.subjectId || primaryInfo.subjectId,
        focusSubjectName: targetNames,
        dailyTargetSummary: `Intensive pre-exam final sprint and practice for ${targetNames}.`,
        examsOnThisDay,
        examTomorrowAlert,
        activities,
      });
      continue;
    }

    // Normal study allocation: rotate across subjects so all subjects get covered fairly
    const daysRemainingTotal = totalDays - dayIdx;
    const eligibleSlotsLeft = topicQueue.length - cursor;
    const topicsForTodayCount =
      eligibleSlotsLeft > 0
        ? Math.min(3, Math.max(1, Math.ceil(eligibleSlotsLeft / Math.max(1, daysRemainingTotal))))
        : 1;

    const assignedToday: PendingTopicSlot[] = [];
    for (let k = 0; k < topicsForTodayCount && cursor < topicQueue.length; k++) {
      while (cursor < topicQueue.length && topicQueue[cursor].deadlineDayIndex < dayIdx) {
        cursor++;
      }
      if (cursor < topicQueue.length) {
        assignedToday.push(topicQueue[cursor]);
        cursor++;
      }
    }

    // If cursor reached end, recycle queue from start to ensure continuous coverage for 6-8 subjects
    if (assignedToday.length === 0 && topicQueue.length > 0) {
      cursor = 0;
      assignedToday.push(topicQueue[0]);
      cursor++;
    }

    const focusSubjectId = assignedToday[0]?.subjectId || primaryInfo.subjectId;
    const focusSubjectName = assignedToday[0]?.subjectName || primaryInfo.subjectName;

    const sessionDuration = Math.max(45, Math.round((safeDailyMins - 20) / Math.max(2, assignedToday.length + 1)));

    assignedToday.forEach((slot) => {
      addActivitySession(
        'Topic Completion',
        slot.subjectId,
        slot.subjectName,
        `${slot.subjectName}: Study & summarize unit "${slot.topicTitle}"`,
        sessionDuration,
        slot.topicId
      );
    });

    const nearDeadline =
      primaryInfo.daysUntilExam !== null
        ? primaryInfo.daysUntilExam - dayIdx <= 2
        : dayIdx >= Math.floor(totalDays * 0.7);

    addActivitySession(
      'Revision',
      focusSubjectId,
      focusSubjectName,
      `Active recall & key concept notes revision for ${focusSubjectName}`,
      Math.max(45, Math.round(sessionDuration * 0.8))
    );

    if (nearDeadline || (dayIdx + 1) % 2 === 0) {
      addActivitySession(
        'Mock Test',
        focusSubjectId,
        focusSubjectName,
        `Timed sectional test or self-assessment quiz for ${focusSubjectName}`,
        Math.max(45, Math.round(sessionDuration * 0.8))
      );
    } else {
      addActivitySession(
        'Practice Questions',
        focusSubjectId,
        focusSubjectName,
        `Solve 15–20 practice problems / numericals for ${focusSubjectName}`,
        Math.max(45, Math.round(sessionDuration * 0.8))
      );
    }

    let phaseLabel = 'Unit Study & Practice';
    if (examsOnThisDay.length > 0) {
      phaseLabel = `Exam Day (${examsOnThisDay.join(', ')})`;
    } else if (nearDeadline) {
      phaseLabel = 'Intensive Revision & Mock Drills';
    }

    const dailyTargetSummary =
      assignedToday.length > 0
        ? `Study ${assignedToday.length} unit ${assignedToday.length === 1 ? 'topic' : 'topics'} (${assignedToday
            .map((a) => a.subjectName + ': ' + a.topicTitle)
            .join('; ')}), followed by structured revision and practice.`
        : `Active focus on revision and self-testing for ${focusSubjectName}.`;

    blocks.push({
      dayNumber: dayIdx + 1,
      dateKey,
      phaseLabel,
      focusSubjectId,
      focusSubjectName,
      dailyTargetSummary,
      examsOnThisDay,
      examTomorrowAlert,
      activities,
    });
  }

  return {
    roadmapDays: blocks,
    totalPlannedDays: blocks.length,
    needsPrepDaysInput: false,
  };
}
