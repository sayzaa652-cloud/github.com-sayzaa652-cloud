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
  subjects: ExamSubjectEntry[];
  roadmapDays: DailyRevisionBlock[];
  lastGeneratedAt: string | null;
}

export interface ExamGapInfo {
  subjectId: string;
  subjectName: string;
  examDate: string;
  daysUntilExam: number | null;
  gapDaysFromPreviousExam: number | null;
  pendingTopicsCount: number;
  totalTopicsCount: number;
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
    return {
      subjectId: subject.id,
      subjectName: subject.subjectName,
      examDate: subject.examDate,
      daysUntilExam: daysUntil,
      gapDaysFromPreviousExam,
      pendingTopicsCount,
      totalTopicsCount: subject.topics.length,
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

/**
 * Generates an adaptive Day 1..N revision roadmap strictly bounded by actual remaining days
 * until exams (or user-provided preparation days if dates are unclear/missing).
 * Prioritizes subjects with earlier exam dates and uncompleted topics.
 */
export function generateExamRevisionRoadmap(
  subjects: ExamSubjectEntry[],
  preparationDaysOverride: number | null,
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
    // Include today up through the final exam day (at least 1 day)
    const maxOffset = Math.max(...upcomingDatedSubjects.map((s) => s.daysUntilExam!));
    totalDays = Math.min(180, Math.max(1, maxOffset + 1));
  } else if (upcomingDatedSubjects.length > 0) {
    const maxOffset = Math.max(...upcomingDatedSubjects.map((s) => s.daysUntilExam!));
    totalDays = Math.min(180, Math.max(1, maxOffset + 1));
  } else {
    // Dates are missing or unclear and user hasn't told us how many days they have
    return { roadmapDays: [], totalPlannedDays: 0, needsPrepDaysInput: true };
  }

  // Build ordered queue of uncompleted topics weighted by earliest exam deadline
  interface PendingTopicSlot {
    subjectId: string;
    subjectName: string;
    topicId: string;
    topicTitle: string;
    deadlineDayIndex: number; // 0-indexed day of exam (or totalDays - 1 if undated)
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
    // Prioritize High priority topics first inside the subject
    const sortedTopics = [...uncompletedTopics].sort((a, b) => {
      if (a.priority === 'High' && b.priority !== 'High') return -1;
      if (b.priority === 'High' && a.priority !== 'High') return 1;
      return 0;
    });

    sortedTopics.forEach((topic) => {
      topicQueue.push({
        subjectId: subj.id,
        subjectName: subj.subjectName,
        topicId: topic.id,
        topicTitle: topic.title,
        deadlineDayIndex: examDayIdx,
      });
    });
  });

  // Sort strictly by earliest exam deadline first so earliest-exam uncompleted topics go into earlier days
  topicQueue.sort((a, b) => a.deadlineDayIndex - b.deadlineDayIndex);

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

  for (let dayIdx = 0; dayIdx < totalDays; dayIdx++) {
    const dateKey = addDaysToDateKey(todayKey, dayIdx);
    const tomorrowKey = addDaysToDateKey(todayKey, dayIdx + 1);
    const examsOnThisDay = examsByDateKey.get(dateKey) ?? [];
    const examTomorrowAlert = examsByDateKey.get(tomorrowKey) ?? [];

    // Find next upcoming subject that hasn't finished yet on or after this day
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
    const daysRemainingTotal = totalDays - dayIdx;

    // 1. If there is an exam tomorrow, dedicate key slots to pre-exam rapid revision + mock/past paper
    if (examTomorrowAlert.length > 0) {
      const targetNames = examTomorrowAlert.join(', ');
      const tomorrowSubjects = orderedSubjects.filter((s) => examTomorrowAlert.includes(s.subjectName));

      tomorrowSubjects.forEach((ts) => {
        const subjTopics = topicQueue.filter(
          (slot, idx) => idx >= cursor && slot.subjectId === ts.subjectId
        );
        if (subjTopics.length > 0) {
          const nextSlot = subjTopics[0];
          const idxInQueue = topicQueue.indexOf(nextSlot);
          if (idxInQueue >= cursor) {
            topicQueue.splice(idxInQueue, 1);
          }
          activities.push({
            id: `act_${dayIdx}_t_${nextSlot.topicId}`,
            type: 'Topic Completion',
            subjectId: ts.subjectId,
            subjectName: ts.subjectName,
            topicId: nextSlot.topicId,
            label: `Finish remaining high-priority topic: ${nextSlot.topicTitle}`,
            completed: false,
          });
        }
        activities.push({
          id: `act_${dayIdx}_rev_${ts.subjectId}`,
          type: 'Revision',
          subjectId: ts.subjectId,
          subjectName: ts.subjectName,
          label: `Final high-yield revision & formula/key-points sweep for ${ts.subjectName}`,
          completed: false,
        });
        activities.push({
          id: `act_${dayIdx}_pq_${ts.subjectId}`,
          type: 'Practice Questions',
          subjectId: ts.subjectId,
          subjectName: ts.subjectName,
          label: `Solve timed past-paper / high-weightage questions for ${ts.subjectName}`,
          completed: false,
        });
      });

      blocks.push({
        dayNumber: dayIdx + 1,
        dateKey,
        phaseLabel: `Final Pre-Exam Sprint (${targetNames} Tomorrow)`,
        focusSubjectId: tomorrowSubjects[0]?.subjectId || primaryInfo.subjectId,
        focusSubjectName: targetNames,
        dailyTargetSummary: `Lock in key concepts, formulas, and timed question practice before tomorrow's ${targetNames} exam.`,
        examsOnThisDay,
        examTomorrowAlert,
        activities,
      });
      continue;
    }

    // 2. Normal study / gap day allocation across pending topics before their exam deadlines
    const eligibleSlotsLeft = topicQueue.length - cursor;
    const topicsForTodayCount =
      eligibleSlotsLeft > 0
        ? Math.min(3, Math.max(1, Math.ceil(eligibleSlotsLeft / Math.max(1, daysRemainingTotal))))
        : 0;

    const assignedToday: PendingTopicSlot[] = [];
    for (let k = 0; k < topicsForTodayCount && cursor < topicQueue.length; k++) {
      // Skip topics whose exam day already passed (unless undated)
      while (cursor < topicQueue.length && topicQueue[cursor].deadlineDayIndex < dayIdx) {
        cursor++;
      }
      if (cursor < topicQueue.length) {
        assignedToday.push(topicQueue[cursor]);
        cursor++;
      }
    }

    const focusSubjectId = assignedToday[0]?.subjectId || primaryInfo.subjectId;
    const focusSubjectName = assignedToday[0]?.subjectName || primaryInfo.subjectName;

    assignedToday.forEach((slot, sIdx) => {
      activities.push({
        id: `act_${dayIdx}_topic_${slot.topicId}_${sIdx}`,
        type: 'Topic Completion',
        subjectId: slot.subjectId,
        subjectName: slot.subjectName,
        topicId: slot.topicId,
        label: `${slot.subjectName}: Complete & summarize "${slot.topicTitle}"`,
        completed: false,
      });
    });

    // Add balanced Revision / Practice Questions / Mock Test based on schedule stage
    const isExamGapDay = examsOnThisDay.length > 0 && upcomingSubjectsForDay.some((u) => !examsOnThisDay.includes(u.subjectName));
    const nearDeadline =
      primaryInfo.daysUntilExam !== null
        ? primaryInfo.daysUntilExam - dayIdx <= 2
        : dayIdx >= Math.floor(totalDays * 0.65);

    if (assignedToday.length === 0) {
      activities.push({
        id: `act_${dayIdx}_rev_main`,
        type: 'Revision',
        subjectId: focusSubjectId,
        subjectName: focusSubjectName,
        label: `Active recall & summary revision for ${focusSubjectName}`,
        completed: false,
      });
    } else {
      activities.push({
        id: `act_${dayIdx}_rev_recall`,
        type: 'Revision',
        subjectId: focusSubjectId,
        subjectName: focusSubjectName,
        label: `Evening active recall & mistake-notebook review for ${focusSubjectName}`,
        completed: false,
      });
    }

    if (nearDeadline || (dayIdx + 1) % 3 === 0 || totalDays <= 5) {
      activities.push({
        id: `act_${dayIdx}_mock`,
        type: 'Mock Test',
        subjectId: focusSubjectId,
        subjectName: focusSubjectName,
        label: `Full or sectional timed mock test for ${focusSubjectName} + error analysis`,
        completed: false,
      });
    } else {
      activities.push({
        id: `act_${dayIdx}_practice`,
        type: 'Practice Questions',
        subjectId: focusSubjectId,
        subjectName: focusSubjectName,
        label: `Solve 15–25 practice questions / numericals on ${focusSubjectName}`,
        completed: false,
      });
    }

    let phaseLabel = 'Topic Completion & Practice';
    if (examsOnThisDay.length > 0 && isExamGapDay) {
      phaseLabel = `Exam Day (${examsOnThisDay.join(', ')}) + Next Paper Prep`;
    } else if (examsOnThisDay.length > 0) {
      phaseLabel = `Exam Day: ${examsOnThisDay.join(', ')}`;
    } else if (nearDeadline) {
      phaseLabel = 'Intensive Revision & Mock Drills';
    } else if (assignedToday.length === 0) {
      phaseLabel = 'Consolidation, Revision & Mock Testing';
    }

    const dailyTargetSummary =
      assignedToday.length > 0
        ? `Complete ${assignedToday.length} pending ${assignedToday.length === 1 ? 'topic' : 'topics'} (${assignedToday
            .map((a) => a.topicTitle)
            .join(', ')}), then reinforce with revision and ${
            nearDeadline || (dayIdx + 1) % 3 === 0 ? 'mock test' : 'practice questions'
          }.`
        : `Focus on active revision and timed ${
            nearDeadline || (dayIdx + 1) % 3 === 0 ? 'mock testing' : 'practice questions'
          } for ${focusSubjectName}.`;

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
