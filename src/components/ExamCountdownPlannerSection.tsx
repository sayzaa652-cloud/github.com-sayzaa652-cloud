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
} from 'lucide-react';
import {
  ExamCountdownPlanState,
  ExamSubjectEntry,
  ExamTopicItem,
  computeExamCountdownAndGaps,
  createEmptyExamCountdownState,
  formatReadableDate,
  generateExamRevisionRoadmap,
  getLocalDateKey,
} from '../utils/examCountdownPlanner';

interface ExamCountdownPlannerSectionProps {
  planState: ExamCountdownPlanState;
  onChangePlanState: (next: ExamCountdownPlanState) => void;
}

export const ExamCountdownPlannerSection: React.FC<ExamCountdownPlannerSectionProps> = ({
  planState,
  onChangePlanState,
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
  const [examTimeInput, setExamTimeInput] = useState('');
  const [paperNotesInput, setPaperNotesInput] = useState('');
  const [topicsBulkInput, setTopicsBulkInput] = useState('');
  const [subjectFormError, setSubjectFormError] = useState<string | null>(null);

  // Quick topic add per subject card
  const [newTopicTextBySubj, setNewTopicTextBySubj] = useState<Record<string, string>>({});
  const [prepDaysInput, setPrepDaysInput] = useState<string>(
    planState.preparationDaysOverride ? String(planState.preparationDaysOverride) : ''
  );
  const [plannerNotice, setPlannerNotice] = useState<string | null>(null);

  const countdownSummary = useMemo(
    () => computeExamCountdownAndGaps(planState.subjects, todayKey),
    [planState.subjects, todayKey]
  );

  const totalTopicsCount = useMemo(
    () => planState.subjects.reduce((acc, s) => acc + s.topics.length, 0),
    [planState.subjects]
  );
  const completedTopicsCount = useMemo(
    () => planState.subjects.reduce((acc, s) => acc + s.topics.filter((t) => t.completed).length, 0),
    [planState.subjects]
  );

  const totalRoadmapActivities = useMemo(
    () => planState.roadmapDays.reduce((acc, d) => acc + d.activities.length, 0),
    [planState.roadmapDays]
  );
  const completedRoadmapActivities = useMemo(
    () =>
      planState.roadmapDays.reduce(
        (acc, d) => acc + d.activities.filter((a) => a.completed).length,
        0
      ),
    [planState.roadmapDays]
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
        setUploadError(
          data?.error ||
            'Unable to parse the uploaded timetable automatically. Please enter your exam subjects and dates manually below.'
        );
        return;
      }

      const extractedSubjects: ExamSubjectEntry[] = (Array.isArray(data.subjects) ? data.subjects : []).map(
        (item: any, idx: number) => ({
          id: `exam_subj_${Date.now()}_${idx}`,
          subjectName: String(item.subjectName || '').trim(),
          examDate: String(item.examDateYYYYMMDD || '').trim(),
          examTime: String(item.startTime || '').trim(),
          paperOrNotes: String(item.paperCodeOrNotes || '').trim(),
          topics: Array.isArray(item.suggestedTopics)
            ? item.suggestedTopics.map((t: string, tIdx: number) => ({
                id: `topic_${Date.now()}_${idx}_${tIdx}`,
                title: String(t).trim(),
                completed: false,
              }))
            : [],
        })
      );

      const hasMissingDates = extractedSubjects.some((s) => !s.examDate);
      const datesUnclear = !data.datesClear || hasMissingDates;

      const nextState: ExamCountdownPlanState = {
        ...planState,
        planTitle: data.examTitle || planState.planTitle,
        boardOrSystem: data.boardOrUniversity || planState.boardOrSystem,
        uploadedFileName: file.name,
        datesUnclear,
        clarificationNote: data.clarificationReason || '',
        subjects: extractedSubjects,
        roadmapDays: [],
        lastGeneratedAt: null,
      };

      // Auto-generate immediately if dates are completely clear
      if (!datesUnclear && extractedSubjects.length > 0) {
        const result = generateExamRevisionRoadmap(
          extractedSubjects,
          nextState.preparationDaysOverride,
          nextState.dailyStudyHours,
          nextState.preferredStartTime,
          todayKey
        );
        if (!result.needsPrepDaysInput) {
          nextState.roadmapDays = result.roadmapDays;
          nextState.lastGeneratedAt = new Date().toISOString();
        }
      }

      onChangePlanState(nextState);
      setUploadNotice(
        datesUnclear
          ? `Extracted ${extractedSubjects.length} subject(s) from "${file.name}". Some dates were unclear—please enter missing dates or specify your available preparation days below.`
          : `Extracted ${extractedSubjects.length} subject(s) from "${file.name}" and calculated your exam countdown.`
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
    setExamTimeInput('');
    setPaperNotesInput('');
    setTopicsBulkInput('');
    setSubjectFormError(null);
    setShowSubjectForm(true);
  };

  const openEditSubjectModal = (subj: ExamSubjectEntry) => {
    setEditingSubjectId(subj.id);
    setSubjectNameInput(subj.subjectName);
    setExamDateInput(subj.examDate);
    setExamTimeInput(subj.examTime || '');
    setPaperNotesInput(subj.paperOrNotes || '');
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
            }
          );
        });
        return {
          ...s,
          subjectName: cleanName,
          examDate: examDateInput.trim(),
          examTime: examTimeInput.trim(),
          paperOrNotes: paperNotesInput.trim(),
          topics: mergedTopics,
        };
      });
    } else {
      const created: ExamSubjectEntry = {
        id: `exam_subj_${Date.now()}`,
        subjectName: cleanName,
        examDate: examDateInput.trim(),
        examTime: examTimeInput.trim(),
        paperOrNotes: paperNotesInput.trim(),
        topics: parsedTopicTitles.map((title, idx) => ({
          id: `topic_${Date.now()}_${idx}`,
          title,
          completed: false,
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
    setPlannerNotice('Subject list updated. Click "Generate / Adjust Roadmap" to refresh your daily plan.');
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

    // Keep matching topic activities synced in current roadmap
    const nextRoadmap = planState.roadmapDays.map((day) => ({
      ...day,
      activities: day.activities.map((act) =>
        act.topicId === topicId ? { ...act, completed: nextCompletedValue } : act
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
          nextDone = !act.completed;
          linkedTopicId = act.topicId;
          linkedSubjectId = act.subjectId;
          return { ...act, completed: nextDone };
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

  const handleGenerateOrAdjustRoadmap = () => {
    setPlannerNotice(null);
    if (planState.subjects.length === 0) {
      setPlannerNotice('Please upload an exam timetable or add at least one subject first.');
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
      todayKey
    );
    if (result.needsPrepDaysInput) {
      setPlannerNotice(
        'Exam dates are missing or unclear. Please enter how many days you have available for preparation above.'
      );
      return;
    }

    updateState({
      preparationDaysOverride: parsedOverride,
      roadmapDays: result.roadmapDays,
      lastGeneratedAt: new Date().toISOString(),
    });
    setPlannerNotice(
      `Generated a ${result.totalPlannedDays}-day personalized revision roadmap prioritized by earliest exam dates and pending topics.`
    );
  };

  const handleClearPlanner = () => {
    setPrepDaysInput('');
    setUploadError(null);
    setUploadNotice(null);
    setPlannerNotice(null);
    onChangePlanState(createEmptyExamCountdownState());
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[#722F45] bg-[#FAF4EE] border border-[#D5A3AE]/60 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>Exam Countdown Planner</span>
          </span>
          <h2 className="text-2xl font-bold text-[#22201F] mt-1">
            Exam Timetable &amp; Personalized Revision Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6352] max-w-2xl">
            Upload your exam date sheet (image or PDF) or enter your subjects manually. Track remaining days, gap days between papers, and an adaptive daily revision plan that updates around your completed topics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,application/pdf,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={isExtracting}
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
          >
            {isExtracting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            <span>{isExtracting ? 'Scanning Timetable...' : 'Upload Your Exam Timetable'}</span>
          </button>

          <button
            type="button"
            onClick={openAddSubjectModal}
            className="px-4 py-2.5 bg-[#2C2A29] hover:bg-black text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Exam Manually</span>
          </button>

          {planState.subjects.length > 0 && (
            <button
              type="button"
              onClick={handleClearPlanner}
              className="px-3 py-2.5 bg-[#FAF6F0] hover:bg-[#EFE7D8] text-[#5C5346] border border-[#E5DEC9] rounded-xl text-xs font-semibold cursor-pointer"
              title="Clear Exam Planner"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Upload Feedback Banners */}
      {uploadError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900">
          <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <div className="space-y-1 flex-1">
            <p className="font-bold">Timetable Upload Notice</p>
            <p>{uploadError}</p>
          </div>
          <button type="button" onClick={() => setUploadError(null)} className="text-rose-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {uploadNotice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-950">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <p className="flex-1 font-medium">{uploadNotice}</p>
          <button type="button" onClick={() => setUploadNotice(null)} className="text-emerald-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Exam System / Board & Preparation Days Question Card */}
      <div className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-[11px] font-bold text-[#7A6E5D] block mb-1">
              Exam Series / Title (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Final Board Exams, Semester Finals"
              value={planState.planTitle}
              onChange={(e) => updateState({ planTitle: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#7A6E5D] block mb-1">
              Daily Study Hours
            </label>
            <select
              value={planState.dailyStudyHours || 5}
              onChange={(e) => updateState({ dailyStudyHours: Number(e.target.value) || 5 })}
              className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0] cursor-pointer font-semibold text-[#722F45]"
            >
              <option value={2}>2 Hours / Day</option>
              <option value={3}>3 Hours / Day</option>
              <option value={4}>4 Hours / Day</option>
              <option value={5}>5 Hours / Day (Recommended)</option>
              <option value={6}>6 Hours / Day</option>
              <option value={8}>8 Hours / Day (Intensive)</option>
              <option value={10}>10 Hours / Day (Marathon)</option>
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
              Available Prep Days
            </label>
            <input
              type="number"
              min={1}
              max={180}
              placeholder={
                countdownSummary.daysUntilLastExam !== null
                  ? `Auto: ${countdownSummary.daysUntilLastExam + 1}d`
                  : 'e.g. 15 days'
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
                Some exam dates are missing or unclear — specify your available preparation days above.
              </strong>
              <span>
                {planState.clarificationNote ? `${planState.clarificationNote} ` : ''}
                Enter exact exam dates or specify total preparation days so we can distribute 6, 7 or 8 subjects across your schedule.
              </span>
            </div>
          </div>
        )}

        {/* Live Countdown Metrics */}
        {planState.subjects.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">First Exam Countdown</span>
              <strong className="text-lg font-extrabold text-[#722F45]">
                {countdownSummary.daysUntilFirstExam !== null
                  ? countdownSummary.daysUntilFirstExam === 0
                    ? 'Today'
                    : `${countdownSummary.daysUntilFirstExam} day${countdownSummary.daysUntilFirstExam === 1 ? '' : 's'}`
                  : prepDaysInput
                  ? `${prepDaysInput}d window`
                  : 'Dates needed'}
              </strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Subjects Tracked</span>
              <strong className="text-lg font-extrabold text-[#22201F]">
                {planState.subjects.length} Subjects
              </strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Syllabus Topics Done</span>
              <strong className="text-lg font-extrabold text-emerald-700">
                {completedTopicsCount}/{totalTopicsCount}
              </strong>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9]">
              <span className="text-[10px] font-bold uppercase text-[#7A6E5D] block">Daily Schedule</span>
              <strong className="text-lg font-extrabold text-[#722F45]">
                {planState.dailyStudyHours || 5}h / day
              </strong>
            </div>
          </div>
        )}
      </div>

      {/* Empty State if no subjects added yet */}
      {planState.subjects.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-dashed border-[#DFCEBE] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 flex items-center justify-center mx-auto text-[#722F45]">
            <FileText className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-base font-bold text-[#22201F]">
              No exam timetable loaded yet
            </h3>
            <p className="text-xs text-[#6E6352] leading-relaxed">
              Upload your actual exam timetable image or PDF to extract subjects and dates automatically, or add your subjects and exam dates manually to generate a personalized revision roadmap.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 bg-[#722F45] hover:bg-[#5C2436] text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Timetable (Image / PDF)</span>
            </button>
            <button
              type="button"
              onClick={openAddSubjectModal}
              className="px-4 py-2.5 bg-[#2C2A29] hover:bg-black text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#22201F]">
                  Exam Schedule, Gap Days &amp; Topics to Complete
                </h3>
                <p className="text-xs text-[#7A6E5D]">
                  Sorted chronologically — earlier exams and incomplete topics get priority in your roadmap.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGenerateOrAdjustRoadmap}
                className="px-4 py-2.5 bg-[#722F45] hover:bg-[#5C2436] text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  {planState.roadmapDays.length > 0
                    ? 'Regenerate / Adjust Roadmap'
                    : 'Generate Daily Revision Roadmap'}
                </span>
              </button>
            </div>

            {plannerNotice && (
              <div className="p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 text-xs font-medium text-[#722F45] flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{plannerNotice}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {countdownSummary.orderedSubjects.map((info) => {
                const subj = planState.subjects.find((s) => s.id === info.subjectId);
                if (!subj) return null;
                const doneCount = subj.topics.filter((t) => t.completed).length;
                const topicPct =
                  subj.topics.length > 0 ? Math.round((doneCount / subj.topics.length) * 100) : 0;

                return (
                  <div
                    key={subj.id}
                    className="bg-white p-5 rounded-2xl border border-[#E5DEC9] shadow-xs flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                info.daysUntilExam === null
                                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                                  : info.daysUntilExam < 0
                                  ? 'bg-gray-100 text-gray-600 border-gray-200'
                                  : info.daysUntilExam <= 3
                                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                                  : 'bg-[#FAF4EE] text-[#722F45] border-[#D5A3AE]/60'
                              }`}
                            >
                              {info.daysUntilExam === null
                                ? 'Date Missing'
                                : info.daysUntilExam < 0
                                ? `Passed (${Math.abs(info.daysUntilExam)}d ago)`
                                : info.daysUntilExam === 0
                                ? 'Exam Today'
                                : `${info.daysUntilExam} day${info.daysUntilExam === 1 ? '' : 's'} left`}
                            </span>

                            {info.gapDaysFromPreviousExam !== null && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                                {info.gapDaysFromPreviousExam} gap day{info.gapDaysFromPreviousExam === 1 ? '' : 's'} from prev. exam
                              </span>
                            )}
                          </div>

                          <h4 className="text-base font-bold text-[#22201F] truncate">
                            {subj.subjectName}
                          </h4>

                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#7A6E5D]">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {subj.examDate ? formatReadableDate(subj.examDate) : 'No date set'}
                            </span>
                            {subj.examTime && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {subj.examTime}
                              </span>
                            )}
                            {subj.paperOrNotes && <span>• {subj.paperOrNotes}</span>}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditSubjectModal(subj)}
                            className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] rounded-lg hover:bg-[#FAF6F0] cursor-pointer"
                            title="Edit Subject or Exam Date"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSubject(subj.id)}
                            className="p-1.5 text-[#7A6E5D] hover:text-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                            title="Delete Subject"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Topic Progress */}
                      {subj.topics.length > 0 && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#5C5346]">
                            <span>Topics Completed</span>
                            <span>
                              {doneCount}/{subj.topics.length} ({topicPct}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-[#EFE7D8] rounded-full overflow-hidden">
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
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {subj.topics.length === 0 ? (
                          <p className="text-[11px] text-[#7A6E5D] italic">
                            No chapters/topics added yet — add topics below so the roadmap schedules them specifically.
                          </p>
                        ) : (
                          subj.topics.map((topic) => (
                            <div
                              key={topic.id}
                              className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-xs ${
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
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                ) : (
                                  <Circle className="w-3.5 h-3.5 text-[#8C7A65] shrink-0" />
                                )}
                                <span className={`truncate ${topic.completed ? 'line-through opacity-75' : ''}`}>
                                  {topic.title}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTopic(subj.id, topic.id)}
                                className="text-[#8C7A65] hover:text-rose-700 shrink-0 cursor-pointer"
                                title="Remove topic"
                              >
                                <X className="w-3 h-3" />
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
                        placeholder="Add topic/chapter to complete..."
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
                        className="flex-1 px-2.5 py-1.5 text-xs border border-[#E5DEC9] rounded-lg bg-[#FAF6F0]"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddQuickTopic(subj.id)}
                        className="px-2.5 py-1.5 bg-[#2C2A29] text-white text-xs font-semibold rounded-lg hover:bg-black cursor-pointer"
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
            <div className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EFE7D8]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-[#722F45]" />
                    <h3 className="text-lg font-bold text-[#22201F]">
                      Personalized {planState.roadmapDays.length}-Day Revision Roadmap
                    </h3>
                  </div>
                  <p className="text-xs text-[#7A6E5D]">
                    Tick off targets as you finish them. If your pace changes, click &ldquo;Regenerate / Adjust Roadmap&rdquo; to rebuild around remaining topics and days.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#722F45] block">
                    {totalRoadmapActivities > 0
                      ? `${Math.round((completedRoadmapActivities / totalRoadmapActivities) * 100)}% Complete`
                      : 'Ready'}
                  </span>
                  <span className="text-[11px] text-[#7A6E5D]">
                    {completedRoadmapActivities} of {totalRoadmapActivities} daily targets done
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {planState.roadmapDays.map((day) => {
                  const doneCount = day.activities.filter((a) => a.completed).length;
                  const allDone = day.activities.length > 0 && doneCount === day.activities.length;

                  return (
                    <div
                      key={day.dayNumber}
                      className={`p-4 rounded-2xl border transition-all space-y-3 ${
                        allDone
                          ? 'bg-emerald-50/60 border-emerald-200'
                          : day.examTomorrowAlert.length > 0
                          ? 'bg-amber-50/60 border-amber-300'
                          : 'bg-[#FAF6F0] border-[#E5DEC9]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-[#2C2A29] text-white text-xs font-bold">
                            Day {day.dayNumber}
                          </span>
                          <span className="text-xs font-bold text-[#22201F]">
                            {formatReadableDate(day.dateKey)}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#E5DEC9] text-[#722F45]">
                            {day.phaseLabel}
                          </span>
                          {day.examsOnThisDay.length > 0 && (
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded bg-rose-100 text-rose-900 border border-rose-300">
                              Exam Day: {day.examsOnThisDay.join(', ')}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-semibold text-[#5C5346]">
                          {doneCount}/{day.activities.length} done
                        </span>
                      </div>

                      <p className="text-xs text-[#5C5346] leading-relaxed">
                        <strong className="text-[#22201F]">Daily Target: </strong>
                        {day.dailyTargetSummary}
                      </p>

                      <div className="space-y-2">
                        {day.activities.map((act) => (
                          <button
                            key={act.id}
                            type="button"
                            onClick={() => handleToggleDailyActivity(day.dayNumber, act.id)}
                            className={`w-full text-left p-2.5 rounded-xl border flex items-start gap-2.5 transition-colors cursor-pointer ${
                              act.completed
                                ? 'bg-white/80 border-emerald-200 text-emerald-900'
                                : 'bg-white border-[#E5DEC9] hover:border-[#722F45] text-[#2C2A29]'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center border shrink-0 ${
                                act.completed
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'bg-white border-[#C9BCAB]'
                              }`}
                            >
                              {act.completed && <Check className="w-3 h-3" />}
                            </div>
                            <div className="flex-1 min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                      act.type === 'Mock Test'
                                        ? 'bg-purple-50 text-purple-800 border border-purple-200'
                                        : act.type === 'Practice Questions'
                                        ? 'bg-sky-50 text-sky-800 border border-sky-200'
                                        : act.type === 'Revision'
                                        ? 'bg-amber-50 text-amber-900 border border-amber-200'
                                        : 'bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]/60'
                                    }`}
                                  >
                                    {act.type}
                                  </span>
                                  <span className="text-[11px] font-bold text-[#7A6E5D]">
                                    {act.subjectName}
                                  </span>
                                </div>
                                {act.startTime && act.endTime && (
                                  <span className="text-[10px] font-semibold text-[#7A6E5D] bg-[#FAF6F0] px-2 py-0.5 rounded border border-[#E5DEC9]">
                                    {act.startTime} &ndash; {act.endTime} ({act.durationMinutes}m)
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-xs ${
                                  act.completed ? 'line-through opacity-75' : 'font-medium'
                                }`}
                              >
                                {act.label}
                              </p>
                            </div>
                          </button>
                        ))}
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
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">
                {editingSubjectId ? 'Edit Exam Subject' : 'Add Exam Subject & Date'}
              </h3>
              <button
                type="button"
                onClick={() => setShowSubjectForm(false)}
                className="p-1 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer"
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
                  onChange={(e) => setSubjectNameInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                    Exam Date (Leave blank if unclear)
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
              </div>

              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                  Paper Code / Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Paper I, Core Theory, Lab + Written"
                  value={paperNotesInput}
                  onChange={(e) => setPaperNotesInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#7A6E5D] block mb-1">
                  Topics / Chapters to Complete (one per line or comma-separated)
                </label>
                <textarea
                  rows={4}
                  placeholder="Enter the chapters or topics you still need to prepare for this subject..."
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
    </div>
  );
};
