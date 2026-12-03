import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen, Calendar, CheckSquare, Clock, FileText, Award, Target,
  Plus, Edit2, Trash2, CheckCircle2, AlertCircle, Play, Pause, RotateCcw,
  Sparkles, Layers, Search, Filter, Bookmark, GraduationCap, User, Home,
  BarChart2, Flame, Settings, ChevronRight, Check, X, Bell, ExternalLink, CalendarClock
} from 'lucide-react';
import { SkillsInProgressSection } from './SkillsInProgressSection';
import { TrackedSkillItem } from '../utils/skillRoadmapGenerator';
import { ExamCountdownPlannerSection } from './ExamCountdownPlannerSection';
import {
  ExamCountdownPlanState,
  computeExamCountdownAndGaps,
  createEmptyExamCountdownState
} from '../utils/examCountdownPlanner';
import { storageService } from '../services/storageService';

// --- Data Types ---
export interface PlannerCourse {
  id: string;
  name: string;
  code: string;
  semester: string;
  instructor: string;
  credits: number;
  classDays: string;
  classTime: string;
  roomOrLink: string;
  status: 'Active' | 'Completed' | 'Upcoming';
}

export interface AssignmentExam {
  id: string;
  title: string;
  courseId: string;
  type: 'Assignment' | 'Exam' | 'Quiz' | 'Project';
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Not Started' | 'In Progress' | 'Completed';
  estimatedHours: number;
  score?: string;
  reminderSet: boolean;
}

export interface StudyTask {
  id: string;
  taskName: string;
  courseId: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Completed';
  estimatedTime: string;
  category: 'Reading' | 'Practice' | 'Revision' | 'Lab' | 'Research';
}

export interface WeeklyScheduleItem {
  id: string;
  weekday: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  startTime: string;
  endTime: string;
  courseId: string; // references PlannerCourse id or 'none'
  location: string;
  notes: string;
}

export interface StudySessionLog {
  id: string;
  date: string;
  courseId: string;
  topic: string;
  plannedDurationMinutes: number;
  actualDurationMinutes: number;
  focusRating: 1 | 2 | 3 | 4 | 5;
  sessionNotes: string;
}

export interface CourseNote {
  id: string;
  title: string;
  content?: string;
  courseId: string;
  lectureOrDate: string;
  noteType: 'Lecture' | 'Summary' | 'Formula Sheet' | 'Key Takeaways' | 'Mind Map';
  keyIdeas: string[];
  tags: string[];
  updatedAt?: string;
}

export interface GradeEntry {
  id: string;
  courseId: string;
  subjectName?: string;
  assessmentTitle: string;
  scoreObtained: number;
  maxScore: number;
  weightPercentage: number;
  date: string;
}

export interface StudyGoalHabit {
  id: string;
  title: string;
  type: 'Goal' | 'Habit';
  targetValue?: string;
  targetCount?: number;
  currentProgress?: number;
  frequency?: 'Daily' | '5 days/week' | '3 days/week' | 'Weekdays' | 'Weekly';
  completedDates?: string[];
  currentStreak?: number;
  completedToday: boolean;
  category: 'Study Hours' | 'Revision' | 'Exam Prep' | 'Wellness';
}

const getLocalDateKey = (date = new Date()): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getLast7Days = () => {
  const days: Array<{ key: string; shortDay: string; dateLabel: string; isToday: boolean }> = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    days.push({
      key: getLocalDateKey(dt),
      shortDay: dt.toLocaleDateString('en-US', { weekday: 'short' }),
      dateLabel: String(dt.getDate()),
      isToday: i === 0
    });
  }
  return days;
};

const computeHabitStreak = (completedDates: string[] = []): number => {
  const dateSet = new Set(completedDates);
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  let streak = 0;
  let offset = dateSet.has(todayKey) ? 0 : 1;
  while (true) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - offset);
    if (dateSet.has(getLocalDateKey(dt))) {
      streak++;
      offset++;
    } else {
      break;
    }
  }
  return streak;
};

const DEFAULT_STUDY_GOALS: StudyGoalHabit[] = [
  {
    id: 'gh1',
    title: 'Complete 15 hours of focused study this week',
    type: 'Goal',
    targetValue: '15 hours',
    targetCount: 15,
    currentProgress: 0,
    completedToday: false,
    category: 'Study Hours'
  },
  {
    id: 'gh2',
    title: 'Daily Review of Subject Notes',
    type: 'Habit',
    targetValue: '20 mins',
    frequency: 'Daily',
    completedDates: [],
    currentStreak: 0,
    completedToday: false,
    category: 'Revision'
  }
];

function normalizeGoalsList(rawGoals: any[] | null | undefined): StudyGoalHabit[] {
  if (!Array.isArray(rawGoals) || rawGoals.length === 0) {
    return DEFAULT_STUDY_GOALS;
  }
  return rawGoals.map((item) => {
    const dates = Array.isArray(item.completedDates)
      ? item.completedDates
      : item.completedToday
      ? [getLocalDateKey()]
      : [];
    return {
      ...item,
      frequency: item.frequency || 'Daily',
      targetCount: item.targetCount ?? 1,
      currentProgress: item.currentProgress ?? (item.completedToday ? 1 : 0),
      completedDates: dates,
      completedToday: dates.includes(getLocalDateKey()),
      currentStreak: item.type === 'Habit' ? computeHabitStreak(dates) : item.currentStreak
    };
  });
}

export const StudyPlanetPlanner: React.FC<{
  studentId?: string;
  onProfileUpdated?: () => void;
  onOpenApiSettings?: () => void;
}> = ({ studentId, onProfileUpdated, onOpenApiSettings }) => {
  const activeStudentId = studentId || storageService.getActiveStudentId();
  const loadedStudentRef = useRef<string>(activeStudentId);
  const initialStored = storageService.getStudyPlanetState(activeStudentId);
  const [studentProfile, setStudentProfile] = useState(() =>
    storageService.getProfile(activeStudentId)
  );

  // Navigation inside Study Planet
  const [activeSubTab, setActiveSubTab] = useState<
    | 'dashboard'
    | 'schedule'
    | 'courses'
    | 'assignments'
    | 'tasks'
    | 'sessions'
    | 'notes'
    | 'grades'
    | 'goals'
    | 'skills'
    | 'exam-planner'
  >('dashboard');

  // Editable Academic Year & Semester (synced from student's actual saved profile when available)
  const [academicYear, setAcademicYear] = useState(() => studentProfile?.academicYear || '2025–2026');
  const [semester, setSemester] = useState(() => studentProfile?.semester || 'Semester II');
  const [isEditingHeader, setIsEditingHeader] = useState(false);

  // Persistent State (Starts empty with NO hardcoded sample data as requested)
  const [courses, setCourses] = useState<PlannerCourse[]>(() =>
    Array.isArray(initialStored?.courses) ? initialStored!.courses : []
  );
  const [assignments, setAssignments] = useState<AssignmentExam[]>(() =>
    Array.isArray(initialStored?.assignments) ? initialStored!.assignments : []
  );
  const [tasks, setTasks] = useState<StudyTask[]>(() =>
    Array.isArray(initialStored?.tasks) ? initialStored!.tasks : []
  );
  const [schedule, setSchedule] = useState<WeeklyScheduleItem[]>(() =>
    Array.isArray(initialStored?.schedule) ? initialStored!.schedule : []
  );
  const [sessions, setSessions] = useState<StudySessionLog[]>(() =>
    Array.isArray(initialStored?.sessions) ? initialStored!.sessions : []
  );
  const [notes, setNotes] = useState<CourseNote[]>(() =>
    Array.isArray(initialStored?.notes) ? initialStored!.notes : []
  );
  const [grades, setGrades] = useState<GradeEntry[]>(() =>
    Array.isArray(initialStored?.grades) ? initialStored!.grades : []
  );
  const [skillsInProgress, setSkillsInProgress] = useState<TrackedSkillItem[]>(() =>
    Array.isArray(initialStored?.skillsInProgress) ? initialStored!.skillsInProgress : []
  );
  const [examCountdownPlan, setExamCountdownPlan] = useState<ExamCountdownPlanState>(() =>
    initialStored?.examCountdownPlan && Array.isArray(initialStored.examCountdownPlan.subjects)
      ? initialStored.examCountdownPlan
      : createEmptyExamCountdownState()
  );

  const todayDateKey = getLocalDateKey();
  const last7Days = getLast7Days();

  const [goals, setGoals] = useState<StudyGoalHabit[]>(() =>
    normalizeGoalsList(initialStored?.goals)
  );

  // Pomodoro State
  const [pomoFocusMinutes, setPomoFocusMinutes] = useState<number>(25);
  const [pomoBreakMinutes, setPomoBreakMinutes] = useState<number>(5);
  const [pomoMode, setPomoMode] = useState<'focus' | 'break'>('focus');
  const [pomoSecondsLeft, setPomoSecondsLeft] = useState<number>(25 * 60);
  const [pomoStatus, setPomoStatus] = useState<'idle' | 'running' | 'paused'>('idle');
  const [pomoSelectedCourse, setPomoSelectedCourse] = useState<string>('none');
  const [pomoNotice, setPomoNotice] = useState<string | null>(null);
  const [completedPomodoroCount, setCompletedPomodoroCount] = useState<number>(() => {
    if (typeof initialStored?.completedPomodoroCount === 'number' && Number.isFinite(initialStored.completedPomodoroCount)) {
      return initialStored.completedPomodoroCount;
    }
    if (Array.isArray(initialStored?.sessions)) {
      return initialStored!.sessions.filter((s: any) => String(s?.topic || '').toLowerCase().includes('pomodoro')).length;
    }
    return 0;
  });

  // Reload StudyPlanet state cleanly when switching student profiles
  useEffect(() => {
    if (loadedStudentRef.current === activeStudentId) return;
    const saved = storageService.getStudyPlanetState(activeStudentId);
    setCourses(Array.isArray(saved?.courses) ? saved!.courses : []);
    setAssignments(Array.isArray(saved?.assignments) ? saved!.assignments : []);
    setTasks(Array.isArray(saved?.tasks) ? saved!.tasks : []);
    setSchedule(Array.isArray(saved?.schedule) ? saved!.schedule : []);
    setSessions(Array.isArray(saved?.sessions) ? saved!.sessions : []);
    setNotes(Array.isArray(saved?.notes) ? saved!.notes : []);
    setGrades(Array.isArray(saved?.grades) ? saved!.grades : []);
    setSkillsInProgress(Array.isArray(saved?.skillsInProgress) ? saved!.skillsInProgress : []);
    setExamCountdownPlan(
      saved?.examCountdownPlan && Array.isArray(saved.examCountdownPlan.subjects)
        ? saved.examCountdownPlan
        : createEmptyExamCountdownState()
    );
    setGoals(normalizeGoalsList(saved?.goals));
    setCompletedPomodoroCount(
      typeof saved?.completedPomodoroCount === 'number' ? saved.completedPomodoroCount : 0
    );
    const nextProf = storageService.getProfile(activeStudentId);
    setStudentProfile(nextProf);
    if (nextProf?.academicYear) setAcademicYear(nextProf.academicYear);
    if (nextProf?.semester) setSemester(nextProf.semester);
    loadedStudentRef.current = activeStudentId;
  }, [activeStudentId]);

  // Save to student-scoped storage whenever state changes
  useEffect(() => {
    if (loadedStudentRef.current !== activeStudentId) return;
    storageService.saveStudyPlanetState(
      {
        courses,
        assignments,
        tasks,
        schedule,
        sessions,
        notes,
        grades,
        goals,
        completedPomodoroCount,
        skillsInProgress,
        examCountdownPlan
      },
      activeStudentId
    );
  }, [courses, assignments, tasks, schedule, sessions, notes, grades, goals, completedPomodoroCount, skillsInProgress, examCountdownPlan, activeStudentId]);

  useEffect(() => {
    if (pomoStatus !== 'running') return;
    const timer = window.setInterval(() => {
      setPomoSecondsLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pomoStatus]);

  useEffect(() => {
    if (pomoStatus === 'running' && pomoSecondsLeft === 0) {
      setPomoStatus('idle');
      if (pomoMode === 'focus') {
        const newSession: StudySessionLog = {
          id: 'ss_' + Date.now(),
          date: getLocalDateKey(),
          courseId: pomoSelectedCourse || 'none',
          topic: `Pomodoro ${pomoFocusMinutes}m Focus`,
          plannedDurationMinutes: pomoFocusMinutes,
          actualDurationMinutes: pomoFocusMinutes,
          focusRating: 5,
          sessionNotes: `Completed ${pomoFocusMinutes}-minute Pomodoro focus session.`
        };
        setSessions((prev) => [newSession, ...prev]);
        setCompletedPomodoroCount((prev) => prev + 1);
        setPomoNotice(`Focus session (${pomoFocusMinutes} mins) completed and logged! Your ${pomoBreakMinutes}-minute break is ready.`);
        setPomoMode('break');
        setPomoSecondsLeft(pomoBreakMinutes * 60);
      } else {
        setPomoNotice('Break complete! Ready to start your next focus session.');
        setPomoMode('focus');
        setPomoSecondsLeft(pomoFocusMinutes * 60);
      }
    }
  }, [pomoStatus, pomoSecondsLeft, pomoMode, pomoSelectedCourse, pomoFocusMinutes, pomoBreakMinutes]);

  const handleStartPomo = () => {
    setPomoNotice(null);
    setPomoStatus('running');
  };
  const handlePausePomo = () => setPomoStatus('paused');
  const handleResumePomo = () => {
    setPomoNotice(null);
    setPomoStatus('running');
  };
  const handleResetPomo = () => {
    setPomoStatus('idle');
    setPomoNotice(null);
    setPomoSecondsLeft((pomoMode === 'focus' ? pomoFocusMinutes : pomoBreakMinutes) * 60);
  };
  const switchPomoMode = (mode: 'focus' | 'break') => {
    setPomoStatus('idle');
    setPomoNotice(null);
    setPomoMode(mode);
    setPomoSecondsLeft((mode === 'focus' ? pomoFocusMinutes : pomoBreakMinutes) * 60);
  };
  const updatePomoDuration = (mode: 'focus' | 'break', mins: number) => {
    if (mode === 'focus') {
      setPomoFocusMinutes(mins);
      if (pomoMode === 'focus' && pomoStatus === 'idle') {
        setPomoSecondsLeft(mins * 60);
      }
    } else {
      setPomoBreakMinutes(mins);
      if (pomoMode === 'break' && pomoStatus === 'idle') {
        setPomoSecondsLeft(mins * 60);
      }
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainderSecs.toString().padStart(2, '0')}`;
  };

  const totalFocusSeconds = sessions.reduce((acc, s) => acc + (s.actualDurationMinutes * 60), 0);
  const totalFocusHours = (totalFocusSeconds / 3600).toFixed(1);

  // Quick Add Modal States
  const [quickAddModal, setQuickAddModal] = useState<string | null>(null); // 'course' | 'task' | 'assignment' | 'schedule' | 'note' | 'grade' | 'goalHabit' | null

  // Subject Form
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseInstructor, setNewCourseInstructor] = useState('');
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);

  // Timetable Form
  const [schedWeekday, setSchedWeekday] = useState<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>('Monday');
  const [schedStartTime, setSchedStartTime] = useState('09:00 AM');
  const [schedEndTime, setSchedEndTime] = useState('10:00 AM');
  const [schedCourseId, setSchedCourseId] = useState('');
  const [schedLocation, setSchedLocation] = useState('');
  const [schedNotes, setSchedNotes] = useState('');
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(null);

  // Task Form
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskCourseId, setNewTaskCourseId] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  // Assignment Form
  const [newAssignTitle, setNewAssignTitle] = useState('');
  const [newAssignCourseId, setNewAssignCourseId] = useState('');
  const [newAssignType, setNewAssignType] = useState<'Assignment' | 'Exam' | 'Quiz' | 'Project'>('Assignment');
  const [newAssignDueDate, setNewAssignDueDate] = useState('');

  // Notes Form & Search State
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteCourseId, setNoteCourseId] = useState('none');
  const [noteType, setNoteType] = useState<CourseNote['noteType']>('Summary');
  const [noteSearchQuery, setNoteSearchQuery] = useState('');
  const [noteFormError, setNoteFormError] = useState<string | null>(null);

  // Grades Form State
  const [editingGradeId, setEditingGradeId] = useState<string | null>(null);
  const [gradeSubjectName, setGradeSubjectName] = useState('');
  const [gradeCourseId, setGradeCourseId] = useState('custom');
  const [gradeAssessmentTitle, setGradeAssessmentTitle] = useState('');
  const [gradeMarksObtained, setGradeMarksObtained] = useState('');
  const [gradeTotalMarks, setGradeTotalMarks] = useState('');
  const [gradeDate, setGradeDate] = useState(getLocalDateKey());
  const [gradeFormError, setGradeFormError] = useState<string | null>(null);

  // Goals & Habits Form State
  const [editingGoalHabitId, setEditingGoalHabitId] = useState<string | null>(null);
  const [ghType, setGhType] = useState<'Goal' | 'Habit'>('Goal');
  const [ghTitle, setGhTitle] = useState('');
  const [ghTargetValue, setGhTargetValue] = useState('');
  const [ghTargetCount, setGhTargetCount] = useState('1');
  const [ghCurrentProgress, setGhCurrentProgress] = useState('0');
  const [ghFrequency, setGhFrequency] = useState<NonNullable<StudyGoalHabit['frequency']>>('Daily');
  const [ghCategory, setGhCategory] = useState<StudyGoalHabit['category']>('Study Hours');
  const [ghFormError, setGhFormError] = useState<string | null>(null);

  // Handlers for Subject / Course
  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;
    if (editingCourseId) {
      setCourses(courses.map(c => c.id === editingCourseId ? {
        ...c,
        name: newCourseName,
        code: newCourseCode || c.code,
        instructor: newCourseInstructor || c.instructor
      } : c));
      setEditingCourseId(null);
    } else {
      const course: PlannerCourse = {
        id: 'c_' + Date.now(),
        name: newCourseName,
        code: newCourseCode || 'SUB-' + Math.floor(Math.random() * 900 + 100),
        semester: semester,
        instructor: newCourseInstructor || 'Self / Teacher',
        credits: 4,
        classDays: 'Mon, Wed',
        classTime: '10:00 AM',
        roomOrLink: 'Online / Classroom',
        status: 'Active'
      };
      setCourses([...courses, course]);
    }
    setNewCourseName('');
    setNewCourseCode('');
    setNewCourseInstructor('');
    setQuickAddModal(null);
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Delete this subject and its associated schedule/tasks?')) {
      setCourses(courses.filter(c => c.id !== id));
      setSchedule(schedule.filter(s => s.courseId !== id));
      setTasks(tasks.filter(t => t.courseId !== id));
      setAssignments(assignments.filter(a => a.courseId !== id));
    }
  };

  // Handlers for Schedule Timetable
  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedStartTime || !schedEndTime) return;
    if (editingScheduleId) {
      setSchedule(schedule.map(s => s.id === editingScheduleId ? {
        ...s,
        weekday: schedWeekday,
        startTime: schedStartTime,
        endTime: schedEndTime,
        courseId: schedCourseId || 'none',
        location: schedLocation,
        notes: schedNotes
      } : s));
      setEditingScheduleId(null);
    } else {
      const newItem: WeeklyScheduleItem = {
        id: 's_' + Date.now(),
        weekday: schedWeekday,
        startTime: schedStartTime,
        endTime: schedEndTime,
        courseId: schedCourseId || (courses[0]?.id || 'none'),
        location: schedLocation || 'Classroom',
        notes: schedNotes
      };
      setSchedule([...schedule, newItem]);
    }
    setSchedLocation('');
    setSchedNotes('');
    setQuickAddModal(null);
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedule(schedule.filter(s => s.id !== id));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim()) return;
    const task: StudyTask = {
      id: 't_' + Date.now(),
      taskName: newTaskName,
      courseId: newTaskCourseId || (courses[0]?.id || 'none'),
      dueDate: newTaskDueDate || new Date().toISOString().split('T')[0],
      priority: newTaskPriority,
      status: 'To Do',
      estimatedTime: '1 hr',
      category: 'Practice'
    };
    setTasks([task, ...tasks]);
    setNewTaskName('');
    setQuickAddModal(null);
  };

  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssignTitle.trim()) return;
    const assign: AssignmentExam = {
      id: 'a_' + Date.now(),
      title: newAssignTitle,
      courseId: newAssignCourseId || (courses[0]?.id || 'none'),
      type: newAssignType,
      dueDate: newAssignDueDate || new Date().toISOString().split('T')[0],
      priority: 'High',
      status: 'Not Started',
      estimatedHours: 3,
      reminderSet: true
    };
    setAssignments([assign, ...assignments]);
    setNewAssignTitle('');
    setQuickAddModal(null);
  };

  const getCourseName = (courseId: string) => {
    if (!courseId || courseId === 'none') return 'General Study';
    const found = courses.find((c) => c.id === courseId);
    return found ? found.name : 'General Study';
  };

  const getCourseCode = (courseId: string) => {
    if (!courseId || courseId === 'none') return 'GEN';
    const found = courses.find((c) => c.id === courseId);
    return found ? found.code : 'SUB';
  };

  // --- NOTES HANDLERS ---
  const openAddNoteModal = () => {
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteCourseId('none');
    setNoteType('Summary');
    setNoteFormError(null);
    setQuickAddModal('note');
  };

  const openEditNoteModal = (note: CourseNote) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content ?? (note.keyIdeas || []).join('\n'));
    setNoteCourseId(note.courseId || 'none');
    setNoteType(note.noteType || 'Summary');
    setNoteFormError(null);
    setQuickAddModal('note');
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) {
      setNoteFormError('Please enter both a Note Title and Note Content.');
      return;
    }
    const todayStr = getLocalDateKey();
    const lines = noteContent
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (editingNoteId) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNoteId
            ? {
                ...n,
                title: noteTitle.trim(),
                content: noteContent.trim(),
                courseId: noteCourseId || 'none',
                noteType,
                keyIdeas: lines,
                updatedAt: todayStr
              }
            : n
        )
      );
    } else {
      const created: CourseNote = {
        id: 'note_' + Date.now(),
        title: noteTitle.trim(),
        content: noteContent.trim(),
        courseId: noteCourseId || 'none',
        lectureOrDate: todayStr,
        noteType,
        keyIdeas: lines,
        tags: [],
        updatedAt: todayStr
      };
      setNotes((prev) => [created, ...prev]);
    }
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteFormError(null);
    setQuickAddModal(null);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // --- GRADES HANDLERS ---
  const openAddGradeModal = () => {
    setEditingGradeId(null);
    setGradeCourseId(courses[0]?.id || 'custom');
    setGradeSubjectName(courses[0]?.name || '');
    setGradeAssessmentTitle('');
    setGradeMarksObtained('');
    setGradeTotalMarks('');
    setGradeDate(getLocalDateKey());
    setGradeFormError(null);
    setQuickAddModal('grade');
  };

  const openEditGradeModal = (entry: GradeEntry) => {
    setEditingGradeId(entry.id);
    const matchingCourse = courses.find((c) => c.id === entry.courseId);
    setGradeCourseId(matchingCourse ? matchingCourse.id : 'custom');
    setGradeSubjectName(entry.subjectName || matchingCourse?.name || '');
    setGradeAssessmentTitle(entry.assessmentTitle);
    setGradeMarksObtained(String(entry.scoreObtained));
    setGradeTotalMarks(String(entry.maxScore));
    setGradeDate(entry.date || getLocalDateKey());
    setGradeFormError(null);
    setQuickAddModal('grade');
  };

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const obtained = Number(gradeMarksObtained);
    const total = Number(gradeTotalMarks);
    const resolvedSubject =
      gradeCourseId !== 'custom' && gradeCourseId !== 'none'
        ? getCourseName(gradeCourseId)
        : gradeSubjectName.trim();

    if (!resolvedSubject) {
      setGradeFormError('Please enter or select a Subject Name.');
      return;
    }
    if (!gradeAssessmentTitle.trim()) {
      setGradeFormError('Please enter an Exam / Assessment Name.');
      return;
    }
    if (!Number.isFinite(obtained) || !Number.isFinite(total) || total <= 0 || obtained < 0) {
      setGradeFormError('Enter valid marks (Total Marks must be greater than 0, Marks Obtained must be 0 or higher).');
      return;
    }
    if (obtained > total) {
      setGradeFormError('Marks Obtained cannot exceed Total Marks.');
      return;
    }

    if (editingGradeId) {
      setGrades((prev) =>
        prev.map((g) =>
          g.id === editingGradeId
            ? {
                ...g,
                courseId: gradeCourseId !== 'custom' ? gradeCourseId : 'none',
                subjectName: resolvedSubject,
                assessmentTitle: gradeAssessmentTitle.trim(),
                scoreObtained: obtained,
                maxScore: total,
                date: gradeDate || getLocalDateKey()
              }
            : g
        )
      );
    } else {
      const created: GradeEntry = {
        id: 'grade_' + Date.now(),
        courseId: gradeCourseId !== 'custom' ? gradeCourseId : 'none',
        subjectName: resolvedSubject,
        assessmentTitle: gradeAssessmentTitle.trim(),
        scoreObtained: obtained,
        maxScore: total,
        weightPercentage: 100,
        date: gradeDate || getLocalDateKey()
      };
      setGrades((prev) => [created, ...prev]);
    }

    setEditingGradeId(null);
    setGradeFormError(null);
    setQuickAddModal(null);
  };

  const handleDeleteGrade = (id: string) => {
    setGrades((prev) => prev.filter((g) => g.id !== id));
  };

  // --- GOALS & HABITS HANDLERS ---
  const openAddGoalHabitModal = (type: 'Goal' | 'Habit') => {
    setEditingGoalHabitId(null);
    setGhType(type);
    setGhTitle('');
    setGhTargetValue(type === 'Goal' ? '10 hours' : 'Daily 30 mins');
    setGhTargetCount(type === 'Goal' ? '10' : '1');
    setGhCurrentProgress('0');
    setGhFrequency('Daily');
    setGhCategory(type === 'Goal' ? 'Study Hours' : 'Revision');
    setGhFormError(null);
    setQuickAddModal('goalHabit');
  };

  const openEditGoalHabitModal = (item: StudyGoalHabit) => {
    setEditingGoalHabitId(item.id);
    setGhType(item.type);
    setGhTitle(item.title);
    setGhTargetValue(item.targetValue || '');
    setGhTargetCount(String(item.targetCount ?? 1));
    setGhCurrentProgress(String(item.currentProgress ?? 0));
    setGhFrequency(item.frequency || 'Daily');
    setGhCategory(item.category);
    setGhFormError(null);
    setQuickAddModal('goalHabit');
  };

  const handleSaveGoalHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ghTitle.trim()) {
      setGhFormError(`Please enter a ${ghType === 'Goal' ? 'Goal' : 'Habit'} title.`);
      return;
    }
    const parsedTarget = Math.max(1, Number(ghTargetCount) || 1);
    const parsedProgress = Math.max(0, Math.min(parsedTarget, Number(ghCurrentProgress) || 0));

    if (editingGoalHabitId) {
      setGoals((prev) =>
        prev.map((item) =>
          item.id === editingGoalHabitId
            ? {
                ...item,
                type: ghType,
                title: ghTitle.trim(),
                targetValue: ghTargetValue.trim() || (ghType === 'Goal' ? `${parsedTarget}` : ghFrequency),
                targetCount: ghType === 'Goal' ? parsedTarget : 1,
                currentProgress: ghType === 'Goal' ? parsedProgress : item.currentProgress,
                completedToday: ghType === 'Goal' ? parsedProgress >= parsedTarget : item.completedToday,
                frequency: ghType === 'Habit' ? ghFrequency : undefined,
                category: ghCategory
              }
            : item
        )
      );
    } else {
      const created: StudyGoalHabit = {
        id: 'gh_' + Date.now(),
        type: ghType,
        title: ghTitle.trim(),
        targetValue: ghTargetValue.trim() || (ghType === 'Goal' ? `${parsedTarget}` : ghFrequency),
        targetCount: ghType === 'Goal' ? parsedTarget : 1,
        currentProgress: ghType === 'Goal' ? parsedProgress : 0,
        frequency: ghType === 'Habit' ? ghFrequency : undefined,
        completedDates: [],
        currentStreak: 0,
        completedToday: ghType === 'Goal' ? parsedProgress >= parsedTarget : false,
        category: ghCategory
      };
      setGoals((prev) => [created, ...prev]);
    }
    setEditingGoalHabitId(null);
    setGhFormError(null);
    setQuickAddModal(null);
  };

  const handleDeleteGoalHabit = (id: string) => {
    setGoals((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleHabitDate = (id: string, dateKey: string) => {
    setGoals((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const currentDates = Array.isArray(item.completedDates) ? item.completedDates : [];
        const exists = currentDates.includes(dateKey);
        const nextDates = exists ? currentDates.filter((d) => d !== dateKey) : [...currentDates, dateKey];
        return {
          ...item,
          completedDates: nextDates,
          completedToday: nextDates.includes(todayDateKey),
          currentStreak: computeHabitStreak(nextDates)
        };
      })
    );
  };

  const handleToggleGoalComplete = (id: string) => {
    setGoals((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.type === 'Habit') {
          const currentDates = Array.isArray(item.completedDates) ? item.completedDates : [];
          const exists = currentDates.includes(todayDateKey);
          const nextDates = exists ? currentDates.filter((d) => d !== todayDateKey) : [...currentDates, todayDateKey];
          return {
            ...item,
            completedDates: nextDates,
            completedToday: !exists,
            currentStreak: computeHabitStreak(nextDates)
          };
        }
        const target = Math.max(1, item.targetCount ?? 1);
        const nextDone = !item.completedToday;
        return {
          ...item,
          completedToday: nextDone,
          currentProgress: nextDone ? target : 0
        };
      })
    );
  };

  const handleStepGoalProgress = (id: string, delta: number) => {
    setGoals((prev) =>
      prev.map((item) => {
        if (item.id !== id || item.type !== 'Goal') return item;
        const target = Math.max(1, item.targetCount ?? 1);
        const nextProgress = Math.max(0, Math.min(target, (item.currentProgress ?? 0) + delta));
        return {
          ...item,
          currentProgress: nextProgress,
          completedToday: nextProgress >= target
        };
      })
    );
  };

  const renderPomodoroTimerCard = () => {
    const totalSecs = (pomoMode === 'focus' ? pomoFocusMinutes : pomoBreakMinutes) * 60;
    const progressPct = totalSecs > 0 ? Math.min(100, Math.max(0, ((totalSecs - pomoSecondsLeft) / totalSecs) * 100)) : 0;

    return (
      <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="flex flex-wrap items-center justify-between gap-3 relative">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-pink-100 text-pink-700 rounded-lg">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#2C2A29]">Pomodoro Focus Timer</h3>
              <p className="text-[11px] text-[#7A6E5D]">
                Completed Focus Sessions: <strong className="text-[#2C2A29]">{completedPomodoroCount}</strong> ({totalFocusHours} hrs total)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-[#F5F1EB] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => switchPomoMode('focus')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                pomoMode === 'focus' ? 'bg-white text-[#2C2A29] shadow-xs' : 'text-[#7A6E5D] hover:text-[#2C2A29]'
              }`}
            >
              Focus ({pomoFocusMinutes}m)
            </button>
            <button
              type="button"
              onClick={() => switchPomoMode('break')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                pomoMode === 'break' ? 'bg-white text-[#2C2A29] shadow-xs' : 'text-[#7A6E5D] hover:text-[#2C2A29]'
              }`}
            >
              Break ({pomoBreakMinutes}m)
            </button>
          </div>
        </div>

        {pomoNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-2">
            <span className="font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              {pomoNotice}
            </span>
            <button
              type="button"
              onClick={() => setPomoNotice(null)}
              className="text-emerald-800 hover:text-emerald-950 p-0.5 cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-[#FAF6F0] p-6 rounded-xl border border-[#EFE7D8]">
          <div className="text-center md:text-left w-full md:flex-1 space-y-3">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="text-xs font-semibold text-[#8C7A65] uppercase tracking-wider">
                {pomoMode === 'focus' ? 'Deep Work Focus' : 'Rest & Recharge Break'}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                pomoStatus === 'running'
                  ? 'bg-emerald-100 text-emerald-800'
                  : pomoStatus === 'paused'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-[#E8E0D2] text-[#5C5346]'
              }`}>
                {pomoStatus === 'running' ? 'Running' : pomoStatus === 'paused' ? 'Paused' : 'Ready'}
              </span>
            </div>

            <div className="text-5xl font-mono font-bold text-[#22201F] tracking-tight tabular-nums">
              {formatTime(pomoSecondsLeft)}
            </div>

            <div className="w-full bg-[#E8E0D2] h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${pomoMode === 'focus' ? 'bg-pink-600' : 'bg-emerald-600'}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs text-[#6E6352]">
              <div className="flex items-center gap-1.5">
                <span>Subject:</span>
                <select
                  value={pomoSelectedCourse}
                  onChange={(e) => setPomoSelectedCourse(e.target.value)}
                  className="bg-white border border-[#E5DEC9] rounded-lg px-2 py-1 text-xs font-medium text-[#2C2A29]"
                >
                  <option value="none">General Study</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span>{pomoMode === 'focus' ? 'Focus min:' : 'Break min:'}</span>
                {(pomoMode === 'focus' ? [15, 25, 45, 50] : [5, 10, 15]).map((mins) => {
                  const active = (pomoMode === 'focus' ? pomoFocusMinutes : pomoBreakMinutes) === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      disabled={pomoStatus !== 'idle'}
                      onClick={() => updatePomoDuration(pomoMode, mins)}
                      className={`px-2 py-0.5 rounded border text-[11px] font-semibold transition-colors ${
                        active
                          ? 'bg-[#2C2A29] text-white border-[#2C2A29]'
                          : 'bg-white text-[#5C5346] border-[#E5DEC9] hover:bg-[#F2ECE1]'
                      } ${pomoStatus !== 'idle' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      {mins}m
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            {pomoStatus === 'idle' && (
              <button
                type="button"
                onClick={handleStartPomo}
                className="px-5 py-3 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 bg-[#2C2A29] text-white hover:bg-black transition-all cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Start</span>
              </button>
            )}

            {pomoStatus === 'running' && (
              <button
                type="button"
                onClick={handlePausePomo}
                className="px-5 py-3 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition-all cursor-pointer"
              >
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </button>
            )}

            {pomoStatus === 'paused' && (
              <button
                type="button"
                onClick={handleResumePomo}
                className="px-5 py-3 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 bg-emerald-600 text-white hover:bg-emerald-700 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Resume</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetPomo}
              className="px-4 py-3 bg-white border border-[#E5DEC9] text-[#5C5346] rounded-xl hover:bg-[#F2ECE1] transition-all flex items-center gap-1.5 text-xs font-bold cursor-pointer"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#2C2A29] font-sans pb-20 selection:bg-[#EEDFD2]">
      
      {/* Top Banner & Notion Header */}
      <div className="bg-[#F6F2EA] border-b border-[#E8E0D2] px-6 py-6 sticky top-0 z-30 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#EEDFD2] flex items-center justify-center text-2xl shadow-xs border border-[#DFCEBE]">
              🪐
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#E5D7C7] text-[#5C5346] tracking-wide uppercase">
                  Notion Academic Hub
                </span>
                <span className="text-xs text-[#7A6E5D] font-medium">• Fully Customizable</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#22201F] mt-0.5">
                Study Planet — My Academic Hub
              </h1>
            </div>
          </div>

          {/* Editable Academic Year & Semester Badge */}
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-[#E5DEC9] shadow-xs">
            <Calendar className="w-4 h-4 text-[#8C7A65]" />
            {isEditingHeader ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="px-2 py-1 text-xs border rounded w-24 bg-[#FBF9F5]"
                />
                <input
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="px-2 py-1 text-xs border rounded w-28 bg-[#FBF9F5]"
                />
                <button
                  onClick={() => setIsEditingHeader(false)}
                  className="px-2 py-1 bg-[#2C2A29] text-white text-xs rounded hover:bg-black"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm font-medium text-[#4A443B]">
                <span>{academicYear}</span>
                <span className="text-[#A39783]">/</span>
                <span className="text-[#7A6E5D]">{semester}</span>
                <button
                  onClick={() => setIsEditingHeader(true)}
                  className="ml-2 text-xs text-[#8C7A65] hover:text-[#2C2A29] underline"
                >
                  Edit
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Notion Sub-Navigation Tabs */}
        <div className="max-w-7xl mx-auto mt-5 flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'courses', label: 'Subjects & Courses', icon: BookOpen },
            { id: 'schedule', label: 'Timetable', icon: Calendar },
            { id: 'assignments', label: 'Assignments & Exams', icon: FileText },
            { id: 'tasks', label: 'Study Tasks', icon: CheckSquare },
            { id: 'sessions', label: 'Study Sessions & Pomodoro', icon: Clock },
            { id: 'notes', label: 'Notes', icon: Bookmark },
            { id: 'grades', label: 'Grades', icon: Award },
            { id: 'goals', label: 'Goals & Habits', icon: Target },
            { id: 'skills', label: 'Skills in Progress', icon: Layers },
            { id: 'exam-planner', label: 'Exam Countdown Planner', icon: CalendarClock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shadow-xs ${
                  isActive
                    ? 'bg-[#2C2A29] text-white shadow-sm'
                    : 'bg-white text-[#5C5346] hover:bg-[#F2ECE1] border border-[#E8E0D2]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-pink-300' : 'text-[#8C7A65]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ========================================================== */}
        {/* TAB 1: DASHBOARD                                           */}
        {/* ========================================================== */}
        {activeSubTab === 'dashboard' && (
          <div className="space-y-8">
            
            {/* Quick Actions & Welcome Bar */}
            <div className="bg-gradient-to-r from-[#F4EFE6] via-[#FAF6F0] to-[#EFE7D8] p-6 rounded-2xl border border-[#E8E0D2] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A65] bg-white px-2.5 py-1 rounded-md border border-[#E5DEC9]">
                  Dashboard Home
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-2">
                  Welcome to Study Planet! Add your subjects to begin ✨
                </h2>
                <p className="text-sm text-[#6E6352] mt-1">
                  Total Study Time: <strong className="text-[#2C2A29]">{totalFocusHours} hours</strong> logged • {courses.length} subjects added • {tasks.filter(t => t.status !== 'Completed').length} pending tasks.
                </p>
              </div>

              {/* Quick Add Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setEditingCourseId(null);
                    setNewCourseName('');
                    setNewCourseCode('');
                    setNewCourseInstructor('');
                    setQuickAddModal('course');
                  }}
                  className="px-3.5 py-2 bg-white text-[#4A443B] rounded-xl text-xs font-semibold border border-[#E5DEC9] hover:bg-[#FAF6F0] shadow-xs flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5 text-sky-600" /> + Add Subject
                </button>
                <button
                  onClick={() => setQuickAddModal('task')}
                  className="px-3.5 py-2 bg-white text-[#4A443B] rounded-xl text-xs font-semibold border border-[#E5DEC9] hover:bg-[#FAF6F0] shadow-xs flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5 text-purple-600" /> + Add Task
                </button>
                <button
                  onClick={() => setQuickAddModal('schedule')}
                  className="px-3.5 py-2 bg-white text-[#4A443B] rounded-xl text-xs font-semibold border border-[#E5DEC9] hover:bg-[#FAF6F0] shadow-xs flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5 text-emerald-600" /> + Timetable Entry
                </button>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column (2 Cols): Pomodoro & Timetable & Tasks */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Pomodoro Focus Timer with Progress Indicator */}
                {renderPomodoroTimerCard()}

                {/* User's Timetable Preview */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#2C2A29]">My Timetable Schedule</h3>
                    </div>
                    <button
                      onClick={() => setActiveSubTab('schedule')}
                      className="text-xs font-semibold text-[#8C7A65] hover:text-[#2C2A29] flex items-center gap-1"
                    >
                      View All <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {schedule.length === 0 ? (
                      <div className="text-center py-6 bg-[#FAF6F0] rounded-xl border border-dashed border-[#E5DEC9]">
                        <p className="text-xs text-[#7A6E5D] mb-2">No timetable entries added yet.</p>
                        <button
                          onClick={() => setActiveSubTab('schedule')}
                          className="px-3 py-1.5 bg-[#2C2A29] text-white text-xs rounded-lg font-semibold"
                        >
                          + Add Timetable Entry
                        </button>
                      </div>
                    ) : (
                      schedule.slice(0, 4).map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EFE7D8]">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                            <div>
                              <h4 className="text-sm font-bold text-[#22201F]">{getCourseName(item.courseId)}</h4>
                              <p className="text-xs text-[#7A6E5D]">{item.startTime} - {item.endTime} • {item.location}</p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white text-[#5C5346] border border-[#E5DEC9]">
                            {item.weekday}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Pending Tasks */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-purple-100 text-purple-900 rounded-lg">
                        <CheckSquare className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#2C2A29]">Study Tasks</h3>
                    </div>
                    <button
                      onClick={() => setActiveSubTab('tasks')}
                      className="text-xs font-semibold text-[#8C7A65] hover:text-[#2C2A29] flex items-center gap-1"
                    >
                      All Tasks <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    {tasks.length === 0 ? (
                      <p className="text-xs text-[#7A6E5D] italic py-4 text-center">No study tasks added yet.</p>
                    ) : (
                      tasks.map((task) => (
                        <div
                          key={task.id}
                          onClick={() => {
                            const updated = tasks.map(t => t.id === task.id ? { ...t, status: t.status === 'Completed' ? 'To Do' : 'Completed' as any } : t);
                            setTasks(updated);
                          }}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                            task.status === 'Completed' ? 'bg-[#F4F1EB] opacity-60 line-through border-[#E8E0D2]' : 'bg-[#FAF6F0] border-[#EFE7D8] hover:border-[#D5C6B2]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                              task.status === 'Completed' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-[#C9BCAB]'
                            }`}>
                              {task.status === 'Completed' && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <span className="text-xs font-bold text-[#22201F]">{task.taskName}</span>
                              <span className="text-[11px] text-[#7A6E5D] ml-2">({getCourseName(task.courseId)})</span>
                            </div>
                          </div>
                          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                            task.priority === 'High' ? 'bg-pink-100 text-pink-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

              {/* Right Column: Subjects Overview & Goals */}
              <div className="space-y-8">
                
                {/* Subjects Summary Widget */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-sky-100 text-sky-900 rounded-lg">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#2C2A29]">My Subjects ({courses.length})</h3>
                    </div>
                    <button
                      onClick={() => setActiveSubTab('courses')}
                      className="text-xs font-semibold text-[#8C7A65] hover:text-[#2C2A29]"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="space-y-3">
                    {courses.length === 0 ? (
                      <div className="text-center py-6 bg-[#FAF6F0] rounded-xl border border-dashed border-[#E5DEC9]">
                        <p className="text-xs text-[#7A6E5D] mb-2">No subjects added yet.</p>
                        <button
                          onClick={() => {
                            setEditingCourseId(null);
                            setNewCourseName('');
                            setNewCourseCode('');
                            setNewCourseInstructor('');
                            setQuickAddModal('course');
                          }}
                          className="px-3 py-1.5 bg-[#2C2A29] text-white text-xs rounded-lg font-semibold"
                        >
                          + Add Subject
                        </button>
                      </div>
                    ) : (
                      courses.map(c => (
                        <div key={c.id} className="p-3 bg-[#FAF6F0] rounded-xl border border-[#EFE7D8] flex items-center justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-[#22201F]">{c.name}</h4>
                            <p className="text-[10px] text-[#7A6E5D]">{c.code} • {c.instructor}</p>
                          </div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-[#5C5346] border">
                            Active
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Goals & Habits Tracker */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-rose-100 text-rose-900 rounded-lg">
                        <Target className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#2C2A29]">Goals & Habits</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSubTab('goals')}
                      className="text-xs font-semibold text-[#8C7A65] hover:text-[#2C2A29] cursor-pointer"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="space-y-3">
                    {goals.length === 0 ? (
                      <p className="text-xs text-[#7A6E5D] italic text-center py-4">No goals or habits added yet.</p>
                    ) : (
                      goals.map((g) => (
                        <div
                          key={g.id}
                          onClick={() => handleToggleGoalComplete(g.id)}
                          className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                            g.completedToday ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-[#FAF6F0] border-[#EFE7D8]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                              g.completedToday ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-[#C9BCAB]'
                            }`}>
                              {g.completedToday && <Check className="w-3 h-3" />}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#22201F] truncate">{g.title}</p>
                              <p className="text-[10px] text-[#7A6E5D]">
                                {g.type} • {g.category}
                                {g.type === 'Habit' && g.frequency ? ` • ${g.frequency}` : ''}
                                {g.type === 'Goal' && g.targetValue ? ` • Target: ${g.targetValue}` : ''}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Skills in Progress (15-Day Roadmap) Summary Widget */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-[#EFE7D8] text-[#2C2A29] rounded-lg">
                        <Layers className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#2C2A29]">
                        Skills in Progress ({skillsInProgress.length})
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSubTab('skills')}
                      className="text-xs font-semibold text-[#8C7A65] hover:text-[#2C2A29] cursor-pointer"
                    >
                      Open Tracker
                    </button>
                  </div>

                  {skillsInProgress.length === 0 ? (
                    <div className="text-center py-5 bg-[#FAF6F0] rounded-xl border border-dashed border-[#E5DEC9] space-y-2">
                      <p className="text-xs text-[#7A6E5D]">
                        No skills tracked yet. Start a 15-day skill roadmap.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveSubTab('skills')}
                        className="px-3 py-1.5 bg-[#2C2A29] text-white text-xs rounded-lg font-semibold cursor-pointer"
                      >
                        + Add Skill
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {skillsInProgress.slice(0, 3).map((sk) => {
                        const doneDays = sk.days.filter((d) => d.completed).length;
                        const totalDays = sk.days.length || 15;
                        const pct = Math.round((doneDays / totalDays) * 100);
                        return (
                          <button
                            key={sk.id}
                            type="button"
                            onClick={() => setActiveSubTab('skills')}
                            className="w-full text-left p-3 bg-[#FAF6F0] hover:bg-[#F2ECE1] rounded-xl border border-[#EFE7D8] space-y-1.5 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#22201F] truncate">
                                {sk.name}
                              </span>
                              <span className="text-[11px] font-semibold text-[#7A6E5D] shrink-0">
                                {doneDays}/{totalDays}d
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-[#E8E0D2] rounded-full overflow-hidden">
                              <div
                                className={`h-full ${
                                  doneDays === totalDays ? 'bg-emerald-600' : 'bg-[#2C2A29]'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Exam Countdown Planner Summary Widget */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-[#FAF4EE] text-[#722F45] rounded-lg border border-[#D5A3AE]/60">
                        <CalendarClock className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#2C2A29]">
                        Exam Countdown Planner
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSubTab('exam-planner')}
                      className="text-xs font-semibold text-[#8C7A65] hover:text-[#2C2A29] cursor-pointer"
                    >
                      Open Planner
                    </button>
                  </div>

                  {examCountdownPlan.subjects.length === 0 ? (
                    <div className="text-center py-5 bg-[#FAF6F0] rounded-xl border border-dashed border-[#E5DEC9] space-y-2">
                      <p className="text-xs text-[#7A6E5D]">
                        Upload your exam timetable or enter dates to get an adaptive daily revision roadmap.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveSubTab('exam-planner')}
                        className="px-3 py-1.5 bg-[#722F45] text-white text-xs rounded-lg font-semibold cursor-pointer"
                      >
                        Upload Your Exam Timetable
                      </button>
                    </div>
                  ) : (
                    (() => {
                      const summary = computeExamCountdownAndGaps(examCountdownPlan.subjects);
                      return (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
                            <span className="font-semibold text-[#5C5346]">First Exam</span>
                            <strong className="text-[#722F45]">
                              {summary.daysUntilFirstExam !== null
                                ? `${summary.daysUntilFirstExam} day${summary.daysUntilFirstExam === 1 ? '' : 's'} left`
                                : 'Specify prep days'}
                            </strong>
                          </div>
                          {summary.orderedSubjects.slice(0, 3).map((item) => (
                            <button
                              key={item.subjectId}
                              type="button"
                              onClick={() => setActiveSubTab('exam-planner')}
                              className="w-full text-left px-3 py-2 bg-[#FAF6F0] hover:bg-[#F2ECE1] rounded-xl border border-[#EFE7D8] flex items-center justify-between gap-2 text-xs cursor-pointer"
                            >
                              <span className="font-bold text-[#22201F] truncate">{item.subjectName}</span>
                              <span className="text-[11px] font-semibold text-[#7A6E5D] shrink-0">
                                {item.daysUntilExam !== null ? `${item.daysUntilExam}d left` : 'No date'}
                              </span>
                            </button>
                          ))}
                        </div>
                      );
                    })()
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 2: SUBJECTS & COURSES                                  */}
        {/* ========================================================== */}
        {activeSubTab === 'courses' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Universal Subject System
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">My Subjects & Courses</h2>
              </div>
              <button
                onClick={() => {
                  setEditingCourseId(null);
                  setNewCourseName('');
                  setNewCourseCode('');
                  setNewCourseInstructor('');
                  setQuickAddModal('course');
                }}
                className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" /> + Add Subject
              </button>
            </div>

            {courses.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-[#E5DEC9] space-y-3">
                <BookOpen className="w-12 h-12 text-[#A39783] mx-auto" />
                <h3 className="font-bold text-base text-[#2C2A29]">No subjects added yet</h3>
                <p className="text-xs text-[#7A6E5D] max-w-sm mx-auto">
                  Click "+ Add Subject" to create custom subjects for your studies, intermediate learning, or teaching.
                </p>
                <button
                  onClick={() => {
                    setEditingCourseId(null);
                    setNewCourseName('');
                    setNewCourseCode('');
                    setNewCourseInstructor('');
                    setQuickAddModal('course');
                  }}
                  className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold"
                >
                  + Add Subject
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <div key={course.id} className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4 relative group">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-sky-100 text-sky-900">
                          {course.code}
                        </span>
                        <h3 className="text-lg font-bold text-[#22201F] mt-2">{course.name}</h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingCourseId(course.id);
                            setNewCourseName(course.name);
                            setNewCourseCode(course.code);
                            setNewCourseInstructor(course.instructor);
                            setQuickAddModal('course');
                          }}
                          className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] hover:bg-[#FAF6F0] rounded"
                          title="Edit Subject"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded"
                          title="Delete Subject"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#EFE7D8] text-xs space-y-1">
                      <span className="text-[#8C7A65] block">Instructor / Teacher</span>
                      <span className="font-bold text-[#2C2A29]">{course.instructor}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 3: TIMETABLE                                           */}
        {/* ========================================================== */}
        {activeSubTab === 'schedule' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Personalized Timetable
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">Weekly Schedule & Timetable</h2>
              </div>
              <button
                onClick={() => setQuickAddModal('schedule')}
                className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" /> + Add Timetable Entry
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => {
                const dayItems = schedule.filter((s) => s.weekday === day);
                return (
                  <div key={day} className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-3">
                    <div className="flex items-center justify-between border-b border-[#F2ECE1] pb-3">
                      <h3 className="font-bold text-sm text-[#2C2A29]">{day}</h3>
                      <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#FAF6F0] text-[#7A6E5D]">
                        {dayItems.length} classes
                      </span>
                    </div>

                    <div className="space-y-3">
                      {dayItems.length === 0 ? (
                        <p className="text-xs text-[#A39783] italic py-4 text-center">No schedule added</p>
                      ) : (
                        dayItems.map((item) => (
                          <div key={item.id} className="p-3 bg-[#FAF6F0] rounded-xl border border-[#EFE7D8] space-y-1.5 relative group">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#22201F]">{getCourseCode(item.courseId)}</span>
                              <div className="flex items-center gap-1">
                                <span className="text-[11px] font-semibold text-[#8C7A65]">{item.startTime} - {item.endTime}</span>
                                <button
                                  onClick={() => handleDeleteSchedule(item.id)}
                                  className="text-rose-500 hover:text-rose-700 ml-2"
                                  title="Delete Entry"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <h4 className="text-xs font-medium text-[#4A443B]">{getCourseName(item.courseId)}</h4>
                            <p className="text-[10px] text-[#7A6E5D]">📍 {item.location} {item.notes ? `• ${item.notes}` : ''}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 4: ASSIGNMENTS & EXAMS                                 */}
        {/* ========================================================== */}
        {activeSubTab === 'assignments' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Deadlines Tracker
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">Assignments, Quizzes & Exams</h2>
              </div>
              <button
                onClick={() => setQuickAddModal('assignment')}
                className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" /> + Add Assignment
              </button>
            </div>

            <div className="bg-[#FAF6F0] p-6 rounded-2xl border border-[#E8E0D2] space-y-3">
              <p className="text-xs sm:text-sm font-medium text-[#4A443B] leading-relaxed">
                &quot;Use this section to organise the assignments, quizzes, tests and exams given by your teachers or college. Add your tasks, deadlines and priorities so you know what to complete and when to prepare.&quot;
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                <div className="p-3 bg-white rounded-xl border border-[#E5DEC9] text-xs space-y-1">
                  <span className="font-bold text-[#22201F] block">📚 Assignments</span>
                  <p className="text-[11px] text-[#7A6E5D]">Homework, projects, reports, presentations or other work assigned by your teacher.</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#E5DEC9] text-xs space-y-1">
                  <span className="font-bold text-[#22201F] block">📝 Quizzes</span>
                  <p className="text-[11px] text-[#7A6E5D]">Upcoming quizzes or short tests scheduled by your teacher or college.</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#E5DEC9] text-xs space-y-1">
                  <span className="font-bold text-[#22201F] block">🏆 Exams</span>
                  <p className="text-[11px] text-[#7A6E5D]">Internal exams, semester exams or other examinations.</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#E5DEC9] text-xs space-y-1">
                  <span className="font-bold text-[#22201F] block">📅 Weekly Study Schedule</span>
                  <p className="text-[11px] text-[#7A6E5D]">Organise your own weekly revision and study tasks to prepare.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E5DEC9] shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF6F0] border-b border-[#E8E0D2] text-xs font-semibold text-[#7A6E5D]">
                      <th className="p-4">Title</th>
                      <th className="p-4">Subject</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Due Date</th>
                      <th className="p-4">Priority</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2ECE1] text-xs">
                    {assignments.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-8 text-[#7A6E5D]">No assignments or exams recorded.</td>
                      </tr>
                    ) : (
                      assignments.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAF6F0] transition-colors">
                          <td className="p-4 font-bold text-[#22201F]">{item.title}</td>
                          <td className="p-4 text-[#5C5346]">{getCourseName(item.courseId)}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded-md font-semibold ${
                              item.type === 'Exam' ? 'bg-pink-100 text-pink-800' : 'bg-sky-100 text-sky-800'
                            }`}>
                              {item.type}
                            </span>
                          </td>
                          <td className="p-4 font-semibold text-[#7A6E5D]">{item.dueDate}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded-md font-semibold ${
                              item.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {item.priority}
                            </span>
                          </td>
                          <td className="p-4 font-semibold text-emerald-800">{item.status}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 5: STUDY TASKS                                         */}
        {/* ========================================================== */}
        {activeSubTab === 'tasks' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Checklist
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">Study Tasks</h2>
              </div>
              <button
                onClick={() => setQuickAddModal('task')}
                className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" /> + Add Task
              </button>
            </div>

            <div className="space-y-3">
              {tasks.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E5DEC9]">
                  <p className="text-xs text-[#7A6E5D] mb-2">No study tasks added yet.</p>
                  <button
                    onClick={() => setQuickAddModal('task')}
                    className="px-3 py-1.5 bg-[#2C2A29] text-white text-xs rounded-lg font-semibold"
                  >
                    + Add Task
                  </button>
                </div>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => {
                      const updated = tasks.map(t => t.id === task.id ? { ...t, status: t.status === 'Completed' ? 'To Do' : 'Completed' as any } : t);
                      setTasks(updated);
                    }}
                    className={`flex items-center justify-between p-4 bg-white rounded-xl border transition-all cursor-pointer shadow-xs ${
                      task.status === 'Completed' ? 'opacity-60 bg-[#F4F1EB] line-through border-[#E8E0D2]' : 'border-[#E5DEC9] hover:border-[#D5C6B2]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                        task.status === 'Completed' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-[#C9BCAB]'
                      }`}>
                        {task.status === 'Completed' && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#22201F]">{task.taskName}</h4>
                        <p className="text-xs text-[#7A6E5D]">{getCourseName(task.courseId)} • Est: {task.estimatedTime}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#FAF6F0] text-[#7A6E5D]">
                        {task.category}
                      </span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                        task.priority === 'High' ? 'bg-pink-100 text-pink-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 6: STUDY SESSIONS & POMODORO                           */}
        {/* ========================================================== */}
        {activeSubTab === 'sessions' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Focus &amp; Breaks
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">Study Sessions &amp; Pomodoro Timer</h2>
              </div>
              <div className="flex items-center gap-3 text-xs bg-white px-4 py-2 rounded-xl border border-[#E5DEC9]">
                <span className="text-[#7A6E5D]">Completed Focus Sessions:</span>
                <strong className="text-sm text-[#22201F]">{completedPomodoroCount}</strong>
              </div>
            </div>

            {renderPomodoroTimerCard()}

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#2C2A29]">Completed Focus Session Logs ({sessions.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sessions.length === 0 ? (
                  <div className="md:col-span-2 text-center py-12 bg-white rounded-2xl border border-dashed border-[#E5DEC9]">
                    <p className="text-xs text-[#7A6E5D]">No study sessions recorded yet. Start the Pomodoro timer above to complete and log a focus session.</p>
                  </div>
                ) : (
                  sessions.map((sess) => (
                    <div key={sess.id} className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-900">
                          {sess.actualDurationMinutes} mins focus
                        </span>
                        <span className="text-xs text-[#8C7A65]">{sess.date}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#22201F]">{sess.topic}</h3>
                      <p className="text-xs text-[#5C5346]">Subject: {getCourseName(sess.courseId)}</p>
                      <p className="text-xs italic text-[#7A6E5D] bg-[#FAF6F0] p-3 rounded-xl border border-[#EFE7D8]">
                        &quot;{sess.sessionNotes}&quot;
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 7: NOTES                                               */}
        {/* ========================================================== */}
        {activeSubTab === 'notes' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Study Notes
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">Notes &amp; Key Ideas</h2>
              </div>

              <button
                type="button"
                onClick={openAddNoteModal}
                className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Note</span>
              </button>
            </div>

            {notes.length > 0 && (
              <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-[#E5DEC9] max-w-md">
                <Search className="w-4 h-4 text-[#8C7A65] shrink-0" />
                <input
                  type="text"
                  value={noteSearchQuery}
                  onChange={(e) => setNoteSearchQuery(e.target.value)}
                  placeholder="Search notes by title or content..."
                  className="w-full text-xs bg-transparent focus:outline-none text-[#2C2A29]"
                />
              </div>
            )}

            {notes.length === 0 ? (
              <div className="text-center py-14 bg-white rounded-2xl border border-dashed border-[#E5DEC9] space-y-3">
                <Bookmark className="w-10 h-10 text-[#A39783] mx-auto" />
                <p className="text-xs text-[#7A6E5D]">No notes saved yet. Click &quot;Add Note&quot; to write your first study note.</p>
                <button
                  type="button"
                  onClick={openAddNoteModal}
                  className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Note</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {notes
                  .filter((note) => {
                    const q = noteSearchQuery.trim().toLowerCase();
                    if (!q) return true;
                    const body = (note.content ?? (note.keyIdeas || []).join('\n')).toLowerCase();
                    return (
                      note.title.toLowerCase().includes(q) ||
                      body.includes(q) ||
                      getCourseName(note.courseId).toLowerCase().includes(q)
                    );
                  })
                  .map((note) => {
                    const displayContent = note.content ?? (note.keyIdeas || []).join('\n');
                    return (
                      <div key={note.id} className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-3 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-teal-100 text-teal-900">
                                {note.noteType}
                              </span>
                              <span className="text-xs font-semibold text-[#5C5346] bg-[#FAF6F0] px-2.5 py-1 rounded-md border border-[#EFE7D8]">
                                {getCourseName(note.courseId)}
                              </span>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => openEditNoteModal(note)}
                                className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] hover:bg-[#FAF6F0] rounded cursor-pointer"
                                title="Edit Note"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteNote(note.id)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                                title="Delete Note"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <h3 className="text-lg font-bold text-[#22201F]">{note.title}</h3>
                          <p className="text-xs sm:text-sm text-[#4A443B] leading-relaxed whitespace-pre-line bg-[#FAF6F0] p-4 rounded-xl border border-[#EFE7D8]">
                            {displayContent || 'No note content.'}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#8C7A65] pt-2 border-t border-[#F2ECE1]">
                          <span>Saved: {note.updatedAt || note.lectureOrDate}</span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 8: GRADES                                              */}
        {/* ========================================================== */}
        {activeSubTab === 'grades' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                  Performance
                </span>
                <h2 className="text-2xl font-bold text-[#22201F] mt-1">Grades &amp; Score Tracker</h2>
              </div>

              <button
                type="button"
                onClick={openAddGradeModal}
                className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Grade</span>
              </button>
            </div>

            {grades.length > 0 && (() => {
              const percentages = grades.map((g) => (g.maxScore > 0 ? (g.scoreObtained / g.maxScore) * 100 : 0));
              const avgPct = (percentages.reduce((a, b) => a + b, 0) / percentages.length).toFixed(1);
              const bestPct = Math.max(...percentages).toFixed(1);
              return (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-[#E5DEC9] shadow-xs">
                    <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase">Assessments Recorded</span>
                    <p className="text-2xl font-bold text-[#22201F] mt-1">{grades.length}</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-[#E5DEC9] shadow-xs">
                    <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase">Average Percentage</span>
                    <p className="text-2xl font-bold text-emerald-700 mt-1">{avgPct}%</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-[#E5DEC9] shadow-xs">
                    <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase">Highest Score</span>
                    <p className="text-2xl font-bold text-[#22201F] mt-1">{bestPct}%</p>
                  </div>
                </div>
              );
            })()}

            {grades.length === 0 ? (
              <div className="text-center py-14 bg-white rounded-2xl border border-dashed border-[#E5DEC9] space-y-3">
                <Award className="w-10 h-10 text-[#A39783] mx-auto" />
                <p className="text-xs text-[#7A6E5D]">No grades recorded yet. Click &quot;Add Grade&quot; to log an exam or assessment score.</p>
                <button
                  type="button"
                  onClick={openAddGradeModal}
                  className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Grade</span>
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#E5DEC9] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAF6F0] border-b border-[#E8E0D2] text-xs font-semibold text-[#7A6E5D]">
                        <th className="p-4">Subject Name</th>
                        <th className="p-4">Exam / Assessment</th>
                        <th className="p-4">Marks Obtained</th>
                        <th className="p-4">Total Marks</th>
                        <th className="p-4">Percentage</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2ECE1] text-xs">
                      {grades.map((g) => {
                        const pct = g.maxScore > 0 ? ((g.scoreObtained / g.maxScore) * 100).toFixed(1) : '0.0';
                        const pctNum = Number(pct);
                        const subjectDisplay = g.subjectName || getCourseName(g.courseId);
                        return (
                          <tr key={g.id} className="hover:bg-[#FAF6F0] transition-colors">
                            <td className="p-4 font-semibold text-[#5C5346]">{subjectDisplay}</td>
                            <td className="p-4 font-bold text-[#22201F]">
                              <div>{g.assessmentTitle}</div>
                              {g.date && <span className="text-[10px] font-normal text-[#8C7A65]">{g.date}</span>}
                            </td>
                            <td className="p-4 font-bold text-emerald-800">{g.scoreObtained}</td>
                            <td className="p-4 font-semibold text-[#7A6E5D]">{g.maxScore}</td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-md font-bold ${
                                pctNum >= 75
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : pctNum >= 50
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-rose-100 text-rose-900'
                              }`}>
                                {pct}%
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditGradeModal(g)}
                                  className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] hover:bg-[#EFE7D8] rounded cursor-pointer"
                                  title="Edit Grade"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteGrade(g.id)}
                                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                                  title="Delete Grade"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 9: GOALS & HABITS                                      */}
        {/* ========================================================== */}
        {activeSubTab === 'goals' && (() => {
          const goalItems = goals.filter((g) => g.type === 'Goal');
          const habitItems = goals.filter((g) => g.type === 'Habit');
          const completedGoalsCount = goalItems.filter((g) => g.completedToday).length;
          const completedHabitsTodayCount = habitItems.filter((h) => h.completedToday).length;
          const habitsTodayPct = habitItems.length > 0 ? Math.round((completedHabitsTodayCount / habitItems.length) * 100) : 0;
          const goalsPct = goalItems.length > 0 ? Math.round((completedGoalsCount / goalItems.length) * 100) : 0;

          return (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
                    Targets &amp; Consistency
                  </span>
                  <h2 className="text-2xl font-bold text-[#22201F] mt-1">Study Goals &amp; Daily Habits</h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openAddGoalHabitModal('Goal')}
                    className="px-4 py-2 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Goal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openAddGoalHabitModal('Habit')}
                    className="px-4 py-2 bg-white text-[#2C2A29] border border-[#E5DEC9] rounded-xl text-xs font-semibold hover:bg-[#FAF6F0] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-rose-600" />
                    <span>Add Habit</span>
                  </button>
                </div>
              </div>

              {/* Simple Progress Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#2C2A29]">Goals Progress</span>
                    <span className="font-semibold text-[#7A6E5D]">
                      {completedGoalsCount} / {goalItems.length} Achieved ({goalsPct}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#EFE7D8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2C2A29] transition-all duration-300"
                      style={{ width: `${goalsPct}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#2C2A29]">Daily Habit Tracker (Today)</span>
                    <span className="font-semibold text-emerald-700">
                      {completedHabitsTodayCount} / {habitItems.length} Completed Today ({habitsTodayPct}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#EFE7D8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${habitsTodayPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Goals Section */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#2C2A29]">Study Goals ({goalItems.length})</h3>
                {goalItems.length === 0 ? (
                  <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-[#E5DEC9] space-y-2">
                    <p className="text-xs text-[#7A6E5D]">No goals created yet.</p>
                    <button
                      type="button"
                      onClick={() => openAddGoalHabitModal('Goal')}
                      className="px-3.5 py-1.5 bg-[#2C2A29] text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      + Add Goal
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {goalItems.map((g) => {
                      const targetNum = Math.max(1, g.targetCount ?? 1);
                      const currentNum = Math.min(targetNum, g.currentProgress ?? (g.completedToday ? targetNum : 0));
                      const pct = Math.round((currentNum / targetNum) * 100);
                      return (
                        <div key={g.id} className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-100 text-amber-900">
                              Goal • {g.category}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditGoalHabitModal(g)}
                                className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] hover:bg-[#FAF6F0] rounded cursor-pointer"
                                title="Edit Goal"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteGoalHabit(g.id)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                                title="Delete Goal"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-base font-bold text-[#22201F]">{g.title}</h4>
                            {g.targetValue && (
                              <p className="text-xs text-[#7A6E5D] mt-0.5">Target: {g.targetValue}</p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#5C5346] font-medium">
                                Progress: {currentNum} / {targetNum} ({pct}%)
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleStepGoalProgress(g.id, -1)}
                                  className="px-2 py-0.5 rounded bg-[#FAF6F0] border border-[#E5DEC9] text-xs font-bold hover:bg-[#EFE7D8] cursor-pointer"
                                >
                                  -
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleStepGoalProgress(g.id, 1)}
                                  className="px-2 py-0.5 rounded bg-[#FAF6F0] border border-[#E5DEC9] text-xs font-bold hover:bg-[#EFE7D8] cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                            <div className="w-full h-2 bg-[#EFE7D8] rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all ${g.completedToday ? 'bg-emerald-600' : 'bg-[#2C2A29]'}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              onClick={() => handleToggleGoalComplete(g.id)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                g.completedToday
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#FAF6F0] text-[#5C5346] border border-[#E5DEC9] hover:bg-[#EFE7D8]'
                              }`}
                            >
                              {g.completedToday ? 'Goal Achieved ✓' : 'Mark Achieved'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Daily Habit Tracker Section */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#2C2A29]">Daily Habit Tracker ({habitItems.length})</h3>
                {habitItems.length === 0 ? (
                  <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-[#E5DEC9] space-y-2">
                    <p className="text-xs text-[#7A6E5D]">No habits created yet.</p>
                    <button
                      type="button"
                      onClick={() => openAddGoalHabitModal('Habit')}
                      className="px-3.5 py-1.5 bg-[#2C2A29] text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      + Add Habit
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {habitItems.map((h) => {
                      const dates = Array.isArray(h.completedDates) ? h.completedDates : [];
                      const weekDoneCount = last7Days.filter((d) => dates.includes(d.key)).length;
                      return (
                        <div key={h.id} className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-rose-100 text-rose-900">
                                Habit • {h.category}
                              </span>
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FAF6F0] border border-[#EFE7D8] text-[#5C5346]">
                                {h.frequency || 'Daily'}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditGoalHabitModal(h)}
                                className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] hover:bg-[#FAF6F0] rounded cursor-pointer"
                                title="Edit Habit"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteGoalHabit(h.id)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                                title="Delete Habit"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="text-base font-bold text-[#22201F]">{h.title}</h4>
                              <p className="text-xs text-[#7A6E5D] mt-0.5">
                                {h.targetValue ? `Target: ${h.targetValue} • ` : ''}
                                {weekDoneCount}/7 days this week • Streak: {h.currentStreak ?? 0}d
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleToggleHabitDate(h.id, todayDateKey)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                                h.completedToday
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#FAF6F0] text-[#5C5346] border border-[#E5DEC9] hover:bg-[#EFE7D8]'
                              }`}
                            >
                              {h.completedToday ? 'Done Today ✓' : 'Complete Today'}
                            </button>
                          </div>

                          {/* 7-Day Daily Check-In Grid */}
                          <div className="pt-2 border-t border-[#F2ECE1]">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8C7A65] block mb-2">
                              7-Day Daily Check-In
                            </span>
                            <div className="grid grid-cols-7 gap-1.5">
                              {last7Days.map((day) => {
                                const checked = dates.includes(day.key);
                                return (
                                  <button
                                    key={day.key}
                                    type="button"
                                    onClick={() => handleToggleHabitDate(h.id, day.key)}
                                    className={`p-1.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                                      checked
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : day.isToday
                                        ? 'bg-[#FAF6F0] text-[#22201F] border-[#2C2A29]/40 hover:border-[#2C2A29]'
                                        : 'bg-[#FAF6F0] text-[#7A6E5D] border-[#EFE7D8] hover:border-[#C9BCAB]'
                                    }`}
                                    title={`${day.shortDay} (${day.key})`}
                                  >
                                    <span className="text-[9px] font-bold">{day.shortDay}</span>
                                    <span className="text-[11px] font-bold">
                                      {checked ? '✓' : day.dateLabel}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* ========================================================== */}
        {/* TAB 10: SKILLS IN PROGRESS (15-DAY SKILL ROADMAP)          */}
        {/* ========================================================== */}
        {activeSubTab === 'skills' && (
          <SkillsInProgressSection
            skills={skillsInProgress}
            onChangeSkills={setSkillsInProgress}
          />
        )}

        {/* ========================================================== */}
        {/* TAB 11: EXAM COUNTDOWN PLANNER                             */}
        {/* ========================================================== */}
        {activeSubTab === 'exam-planner' && (
          <ExamCountdownPlannerSection
            key={activeStudentId}
            planState={examCountdownPlan}
            onChangePlanState={setExamCountdownPlan}
            studentProfile={studentProfile}
            studentSyllabi={storageService.getStudentSyllabi(activeStudentId)}
            studentDegreeSubjects={storageService.getStudentDegreeSubjects(activeStudentId)}
            plannerCourses={courses}
            examAssignments={assignments.filter((a) => a.type === 'Exam')}
            onOpenApiSettings={onOpenApiSettings}
            onSaveAcademicPreferences={(prefs) => {
              if (!studentProfile) return;
              const updatedProfile = {
                ...studentProfile,
                secondLanguage:
                  prefs.secondLanguage !== undefined
                    ? prefs.secondLanguage
                    : studentProfile.secondLanguage,
                selectedElectives:
                  prefs.selectedElectives !== undefined
                    ? prefs.selectedElectives
                    : studentProfile.selectedElectives,
                collegeName:
                  prefs.collegeName !== undefined ? prefs.collegeName : studentProfile.collegeName,
                updatedAt: new Date().toISOString(),
              };
              storageService.saveProfile(updatedProfile);
              setStudentProfile(updatedProfile);
              onProfileUpdated?.();
            }}
          />
        )}

      </main>

      {/* Quick Add Modals */}
      {quickAddModal === 'course' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">
                {editingCourseId ? 'Edit Subject' : '+ Add Subject'}
              </h3>
              <button onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveCourse} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Subject Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Mathematics, Physics, Python Programming"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Subject Code (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. MTH-101"
                  value={newCourseCode}
                  onChange={(e) => setNewCourseCode(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Instructor / Teacher (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Smith"
                  value={newCourseInstructor}
                  onChange={(e) => setNewCourseInstructor(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black"
                >
                  {editingCourseId ? 'Update Subject' : 'Add Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {quickAddModal === 'schedule' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">Add Timetable Entry</h3>
              <button onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSchedule} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Select Subject</label>
                <select
                  value={schedCourseId}
                  onChange={(e) => setSchedCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  <option value="none">General / No Subject</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Day of Week</label>
                <select
                  value={schedWeekday}
                  onChange={(e) => setSchedWeekday(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Start Time</label>
                  <input
                    type="text"
                    placeholder="09:00 AM"
                    value={schedStartTime}
                    onChange={(e) => setSchedStartTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">End Time</label>
                  <input
                    type="text"
                    placeholder="10:00 AM"
                    value={schedEndTime}
                    onChange={(e) => setSchedEndTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Location / Room (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Room 204 or Online"
                  value={schedLocation}
                  onChange={(e) => setSchedLocation(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black"
                >
                  Add Timetable Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {quickAddModal === 'task' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">Add Study Task</h3>
              <button onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddTask} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Task Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Complete chapter 3 exercises"
                  value={newTaskName}
                  onChange={(e) => setNewTaskName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Related Subject</label>
                <select
                  value={newTaskCourseId}
                  onChange={(e) => setNewTaskCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  <option value="none">General / No Subject</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Priority</label>
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {quickAddModal === 'assignment' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">Add Assignment or Exam</h3>
              <button onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddAssignment} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Mid-term Exam"
                  value={newAssignTitle}
                  onChange={(e) => setNewAssignTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Related Subject</label>
                <select
                  value={newAssignCourseId}
                  onChange={(e) => setNewAssignCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  <option value="none">General / No Subject</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Type</label>
                <select
                  value={newAssignType}
                  onChange={(e) => setNewAssignType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  <option value="Assignment">Assignment</option>
                  <option value="Exam">Exam</option>
                  <option value="Quiz">Quiz</option>
                  <option value="Project">Project</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Due Date</label>
                <input
                  type="date"
                  value={newAssignDueDate}
                  onChange={(e) => setNewAssignDueDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black"
                >
                  Add Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {quickAddModal === 'note' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">
                {editingNoteId ? 'Edit Note' : 'Add Note'}
              </h3>
              <button type="button" onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveNote} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Note Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Organic Chemistry Reaction Summary"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Related Subject</label>
                  <select
                    value={noteCourseId}
                    onChange={(e) => setNoteCourseId(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="none">General Study</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Note Type</label>
                  <select
                    value={noteType}
                    onChange={(e) => setNoteType(e.target.value as CourseNote['noteType'])}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    <option value="Summary">Summary</option>
                    <option value="Lecture">Lecture</option>
                    <option value="Formula Sheet">Formula Sheet</option>
                    <option value="Key Takeaways">Key Takeaways</option>
                    <option value="Mind Map">Mind Map</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Note Content *</label>
                <textarea
                  rows={6}
                  placeholder="Write your notes, key formulas, or revision points..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>
              {noteFormError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {noteFormError}
                </p>
              )}
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black cursor-pointer"
                >
                  {editingNoteId ? 'Save Changes' : 'Save Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {quickAddModal === 'grade' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">
                {editingGradeId ? 'Edit Grade Record' : 'Add Grade'}
              </h3>
              <button type="button" onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveGrade} className="space-y-3">
              {courses.length > 0 && (
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Choose Subject (or enter custom below)</label>
                  <select
                    value={gradeCourseId}
                    onChange={(e) => {
                      const val = e.target.value;
                      setGradeCourseId(val);
                      if (val !== 'custom' && val !== 'none') {
                        setGradeSubjectName(getCourseName(val));
                      }
                    }}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                    <option value="custom">Enter Subject Name Manually</option>
                  </select>
                </div>
              )}

              {(courses.length === 0 || gradeCourseId === 'custom') && (
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Subject Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Mathematics"
                    value={gradeSubjectName}
                    onChange={(e) => setGradeSubjectName(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    required
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Exam / Assessment Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Unit Test 1, Mid-Term Exam"
                  value={gradeAssessmentTitle}
                  onChange={(e) => setGradeAssessmentTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Marks Obtained *</label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    placeholder="e.g. 84"
                    value={gradeMarksObtained}
                    onChange={(e) => setGradeMarksObtained(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Total Marks *</label>
                  <input
                    type="number"
                    step="any"
                    min="1"
                    placeholder="e.g. 100"
                    value={gradeTotalMarks}
                    onChange={(e) => setGradeTotalMarks(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Date</label>
                  <input
                    type="date"
                    value={gradeDate}
                    onChange={(e) => setGradeDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  />
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8] text-center">
                  <span className="text-[10px] font-semibold text-[#7A6E5D] uppercase block">Calculated %</span>
                  <strong className="text-sm font-bold text-[#22201F]">
                    {Number(gradeTotalMarks) > 0 && gradeMarksObtained !== '' && Number(gradeMarksObtained) >= 0
                      ? `${((Number(gradeMarksObtained) / Number(gradeTotalMarks)) * 100).toFixed(1)}%`
                      : '—'}
                  </strong>
                </div>
              </div>

              {gradeFormError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {gradeFormError}
                </p>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black cursor-pointer"
                >
                  {editingGradeId ? 'Update Grade' : 'Save Grade'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {quickAddModal === 'goalHabit' && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">
                {editingGoalHabitId ? `Edit ${ghType}` : `Add ${ghType}`}
              </h3>
              <button type="button" onClick={() => setQuickAddModal(null)} className="p-1 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveGoalHabit} className="space-y-3">
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF6F0] rounded-xl border border-[#E5DEC9]">
                {(['Goal', 'Habit'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setGhType(t)}
                    className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      ghType === t ? 'bg-[#2C2A29] text-white' : 'text-[#5C5346]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                  {ghType === 'Goal' ? 'Goal Title *' : 'Habit Title *'}
                </label>
                <input
                  type="text"
                  placeholder={ghType === 'Goal' ? 'e.g. Solve 5 Past Papers' : 'e.g. Revise flashcards for 20 mins'}
                  value={ghTitle}
                  onChange={(e) => setGhTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Category</label>
                <select
                  value={ghCategory}
                  onChange={(e) => setGhCategory(e.target.value as StudyGoalHabit['category'])}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                >
                  <option value="Study Hours">Study Hours</option>
                  <option value="Revision">Revision</option>
                  <option value="Exam Prep">Exam Prep</option>
                  <option value="Wellness">Wellness</option>
                </select>
              </div>

              {ghType === 'Goal' ? (
                <>
                  <div>
                    <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Target Description</label>
                    <input
                      type="text"
                      placeholder="e.g. 5 Papers, 15 Hours, Complete Chapter 4"
                      value={ghTargetValue}
                      onChange={(e) => setGhTargetValue(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Current Progress</label>
                      <input
                        type="number"
                        min="0"
                        value={ghCurrentProgress}
                        onChange={(e) => setGhCurrentProgress(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Target Units</label>
                      <input
                        type="number"
                        min="1"
                        value={ghTargetCount}
                        onChange={(e) => setGhTargetCount(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Frequency</label>
                    <select
                      value={ghFrequency}
                      onChange={(e) => setGhFrequency(e.target.value as NonNullable<StudyGoalHabit['frequency']>)}
                      className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    >
                      <option value="Daily">Daily</option>
                      <option value="5 days/week">5 days/week</option>
                      <option value="3 days/week">3 days/week</option>
                      <option value="Weekdays">Weekdays</option>
                      <option value="Weekly">Weekly</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">Daily Target (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. 20 mins"
                      value={ghTargetValue}
                      onChange={(e) => setGhTargetValue(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                    />
                  </div>
                </div>
              )}

              {ghFormError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {ghFormError}
                </p>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuickAddModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black cursor-pointer"
                >
                  {editingGoalHabitId ? `Update ${ghType}` : `Save ${ghType}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
