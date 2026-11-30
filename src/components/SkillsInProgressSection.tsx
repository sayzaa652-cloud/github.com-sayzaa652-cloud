import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Circle,
  BookOpen,
  Target,
  Wrench,
  ChevronRight,
  ChevronLeft,
  Layers,
  Award,
  FileText,
  X,
  Check
} from 'lucide-react';
import {
  TrackedSkillItem,
  SkillDayPlan,
  generate15DaySkillRoadmap,
  regenerateRoadmapTopicsForRenamedSkill
} from '../utils/skillRoadmapGenerator';

interface SkillsInProgressSectionProps {
  skills: TrackedSkillItem[];
  onChangeSkills: React.Dispatch<React.SetStateAction<TrackedSkillItem[]>>;
}

const getCompletedDaysCount = (skill: TrackedSkillItem): number =>
  skill.days.filter((d) => d.completed).length;

const getSkillPercentage = (skill: TrackedSkillItem): number => {
  if (skill.days.length === 0) return 0;
  return Math.round((getCompletedDaysCount(skill) / skill.days.length) * 100);
};

export const SkillsInProgressSection: React.FC<SkillsInProgressSectionProps> = ({
  skills,
  onChangeSkills
}) => {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [phaseFilter, setPhaseFilter] = useState<'All' | SkillDayPlan['phase']>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  const [editingSkill, setEditingSkill] = useState<TrackedSkillItem | null>(null);
  const [editSkillName, setEditSkillName] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [savedLogDayKey, setSavedLogDayKey] = useState<string | null>(null);

  // Separate Active vs Completed Skills
  const activeSkills = skills.filter((s) => getCompletedDaysCount(s) < s.days.length);
  const completedSkills = skills.filter(
    (s) => s.days.length > 0 && getCompletedDaysCount(s) === s.days.length
  );

  // Overall progress metrics
  const totalSkillsCount = skills.length;
  const totalPossibleDays = skills.reduce((sum, s) => sum + s.days.length, 0);
  const totalCompletedDays = skills.reduce((sum, s) => sum + getCompletedDaysCount(s), 0);
  const overallProgressPct =
    totalPossibleDays > 0 ? Math.round((totalCompletedDays / totalPossibleDays) * 100) : 0;
  const totalLogsWritten = skills.reduce(
    (sum, s) => sum + s.days.filter((d) => d.learningLog.trim().length > 0).length,
    0
  );

  const selectedSkill = skills.find((s) => s.id === selectedSkillId) || null;

  const openAddModal = () => {
    setNewSkillName('');
    setAddError(null);
    setIsAddModalOpen(true);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSkillName.trim();
    if (!trimmed) {
      setAddError('Please enter a skill name.');
      return;
    }

    const now = new Date().toISOString();
    const created: TrackedSkillItem = {
      id: 'skill_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: trimmed,
      createdAt: now,
      updatedAt: now,
      days: generate15DaySkillRoadmap(trimmed)
    };

    onChangeSkills((prev) => [created, ...prev]);
    setNewSkillName('');
    setAddError(null);
    setIsAddModalOpen(false);
    setSelectedSkillId(created.id);
    setPhaseFilter('All');
  };

  const openEditModal = (skill: TrackedSkillItem) => {
    setEditingSkill(skill);
    setEditSkillName(skill.name);
    setEditError(null);
  };

  const handleSaveSkillName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;
    const trimmed = editSkillName.trim();
    if (!trimmed) {
      setEditError('Skill name cannot be empty.');
      return;
    }

    onChangeSkills((prev) =>
      prev.map((s) =>
        s.id === editingSkill.id
          ? {
              ...s,
              name: trimmed,
              updatedAt: new Date().toISOString(),
              days: regenerateRoadmapTopicsForRenamedSkill(s.days, trimmed)
            }
          : s
      )
    );
    setEditingSkill(null);
    setEditSkillName('');
    setEditError(null);
  };

  const handleDeleteSkill = (id: string) => {
    onChangeSkills((prev) => prev.filter((s) => s.id !== id));
    if (selectedSkillId === id) {
      setSelectedSkillId(null);
    }
    setConfirmDeleteId(null);
  };

  const handleToggleDayCompleted = (skillId: string, dayNumber: number) => {
    const now = new Date().toISOString();
    onChangeSkills((prev) =>
      prev.map((s) => {
        if (s.id !== skillId) return s;
        return {
          ...s,
          updatedAt: now,
          days: s.days.map((d) =>
            d.dayNumber === dayNumber
              ? {
                  ...d,
                  completed: !d.completed,
                  completedAt: !d.completed ? now : undefined
                }
              : d
          )
        };
      })
    );
  };

  const handleChangeLearningLog = (skillId: string, dayNumber: number, value: string) => {
    const now = new Date().toISOString();
    onChangeSkills((prev) =>
      prev.map((s) => {
        if (s.id !== skillId) return s;
        return {
          ...s,
          updatedAt: now,
          days: s.days.map((d) =>
            d.dayNumber === dayNumber ? { ...d, learningLog: value } : d
          )
        };
      })
    );
  };

  const handleExplicitSaveLog = (skillId: string, dayNumber: number) => {
    const key = `${skillId}_${dayNumber}`;
    setSavedLogDayKey(key);
    window.setTimeout(() => {
      setSavedLogDayKey((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  const renderSkillCard = (skill: TrackedSkillItem) => {
    const doneCount = getCompletedDaysCount(skill);
    const totalDays = skill.days.length;
    const pct = getSkillPercentage(skill);
    const isComplete = doneCount === totalDays && totalDays > 0;
    const nextDay = skill.days.find((d) => !d.completed) || skill.days[skill.days.length - 1];
    const logCount = skill.days.filter((d) => d.learningLog.trim().length > 0).length;
    const isConfirmingDelete = confirmDeleteId === skill.id;

    return (
      <div
        key={skill.id}
        className="bg-white p-6 rounded-2xl border border-[#E5DEC9] shadow-xs flex flex-col justify-between gap-4 hover:border-[#C9BCAB] transition-all"
      >
        <div className="space-y-3.5">
          {/* Card Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                    isComplete
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {isComplete ? 'Completed' : 'In Progress'}
                </span>
                <span className="text-[11px] font-semibold text-[#7A6E5D] bg-[#FAF6F0] px-2 py-0.5 rounded-md border border-[#EFE7D8]">
                  15-Day Roadmap
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#22201F] break-words">{skill.name}</h3>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => openEditModal(skill)}
                className="p-1.5 text-[#7A6E5D] hover:text-[#2C2A29] hover:bg-[#FAF6F0] rounded-lg cursor-pointer"
                title="Edit Skill Name"
                aria-label={`Edit ${skill.name}`}
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteId(isConfirmingDelete ? null : skill.id)}
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                title="Delete Skill"
                aria-label={`Delete ${skill.name}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {isConfirmingDelete && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-rose-900">
                Delete &quot;{skill.name}&quot; and its 15-day logs?
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-[#4A443B] font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSkill(skill.id)}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-700 cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          )}

          {/* Progress Bar + Counter */}
          <div className="space-y-1.5 bg-[#FAF6F0] p-3.5 rounded-xl border border-[#EFE7D8]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#5C5346]">
                {doneCount} / {totalDays} days completed
              </span>
              <span className="font-bold text-[#22201F] tabular-nums">{pct}%</span>
            </div>
            <div className="w-full h-2.5 bg-[#E8E0D2] rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  isComplete ? 'bg-emerald-600' : 'bg-[#2C2A29]'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#7A6E5D] pt-0.5">
              <span>
                {isComplete
                  ? 'All 15 days finished!'
                  : `Next: Day ${nextDay?.dayNumber} (${nextDay?.phase})`}
              </span>
              <span>
                {logCount} daily {logCount === 1 ? 'log' : 'logs'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-1 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedSkillId(skill.id);
              setPhaseFilter('All');
            }}
            className="w-full px-4 py-2.5 bg-[#2C2A29] hover:bg-black text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
          >
            <span>{isComplete ? 'Review Roadmap & Logs' : 'View 15-Day Roadmap'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-[#8C7A65] bg-[#EFE7D8] px-2.5 py-1 rounded-md">
            15-Day Skill Roadmap
          </span>
          <h2 className="text-2xl font-bold text-[#22201F] mt-1">Skills in Progress</h2>
          <p className="text-xs sm:text-sm text-[#6E6352] mt-1">
            Add any skill you want to learn or teach, follow its 15-day roadmap from foundations to practical application, and log daily takeaways.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2.5 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Skill</span>
        </button>
      </div>

      {/* Overall Skill-Learning Progress Summary (Shown Separately) */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#EFE7D8] text-[#2C2A29] rounded-lg">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#22201F]">Overall Skill-Learning Progress</h3>
              <p className="text-[11px] text-[#7A6E5D]">
                Combined progress across all active and completed 15-day skill roadmaps
              </p>
            </div>
          </div>
          <span className="text-sm font-bold text-[#22201F] tabular-nums">
            {overallProgressPct}% Overall
          </span>
        </div>

        <div className="w-full h-2.5 bg-[#EFE7D8] rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${overallProgressPct}%` }}
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase block">
              Active Skills
            </span>
            <strong className="text-xl font-bold text-[#22201F] mt-0.5 block">
              {activeSkills.length}
            </strong>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase block">
              Completed Skills
            </span>
            <strong className="text-xl font-bold text-emerald-700 mt-0.5 block">
              {completedSkills.length}
            </strong>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase block">
              Total Days Completed
            </span>
            <strong className="text-xl font-bold text-[#22201F] mt-0.5 block tabular-nums">
              {totalCompletedDays} / {totalPossibleDays}
            </strong>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8]">
            <span className="text-[11px] font-semibold text-[#7A6E5D] uppercase block">
              Daily Learning Logs
            </span>
            <strong className="text-xl font-bold text-[#22201F] mt-0.5 block tabular-nums">
              {totalLogsWritten}
            </strong>
          </div>
        </div>
      </div>

      {/* Selected Skill 15-Day Roadmap View OR Skill Overview Lists */}
      {selectedSkill ? (
        (() => {
          const doneCount = getCompletedDaysCount(selectedSkill);
          const totalDays = selectedSkill.days.length;
          const pct = getSkillPercentage(selectedSkill);
          const isComplete = doneCount === totalDays && totalDays > 0;
          const visibleDays =
            phaseFilter === 'All'
              ? selectedSkill.days
              : selectedSkill.days.filter((d) => d.phase === phaseFilter);

          return (
            <div className="space-y-6">
              {/* Top Back & Multi-Skill Quick Switcher */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedSkillId(null)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9] hover:border-[#2C2A29] text-xs font-bold text-[#2C2A29] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>All Skills ({totalSkillsCount})</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(selectedSkill)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E5DEC9] hover:border-[#2C2A29] text-xs font-semibold text-[#4A443B] cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Skill Name</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDeleteId(
                          confirmDeleteId === selectedSkill.id ? null : selectedSkill.id
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-semibold text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Skill</span>
                    </button>
                  </div>
                </div>

                {confirmDeleteId === selectedSkill.id && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-rose-900">
                      Are you sure you want to delete &quot;{selectedSkill.name}&quot; and all 15 days of notes?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-[#4A443B] font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSkill(selectedSkill.id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-700 cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                    </div>
                  </div>
                )}

                {/* Quick Switcher when tracking multiple skills simultaneously */}
                {skills.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F2ECE1]">
                    <span className="text-[11px] font-semibold text-[#7A6E5D] mr-1">
                      Switch Skill:
                    </span>
                    {skills.map((sk) => {
                      const skDone = getCompletedDaysCount(sk);
                      const isCurrent = sk.id === selectedSkill.id;
                      return (
                        <button
                          key={sk.id}
                          type="button"
                          onClick={() => {
                            setSelectedSkillId(sk.id);
                            setPhaseFilter('All');
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#2C2A29] text-white'
                              : 'bg-[#FAF6F0] text-[#5C5346] border border-[#E5DEC9] hover:bg-[#EFE7D8]'
                          }`}
                        >
                          {sk.name} ({skDone}/15)
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Skill Roadmap Header & Progress Bar */}
                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${
                            isComplete
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {isComplete ? 'Completed Skill' : 'Active Skill'}
                        </span>
                        <span className="text-xs text-[#7A6E5D] font-medium">
                          15-Day Structured Learning Plan
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#22201F]">
                        {selectedSkill.name}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-sm font-bold text-[#22201F] tabular-nums block">
                        {doneCount} / {totalDays} days completed ({pct}%)
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-3 bg-[#EFE7D8] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isComplete ? 'bg-emerald-600' : 'bg-[#2C2A29]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {/* Phase Filter Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {(
                      [
                        { id: 'All', label: 'All 15 Days' },
                        { id: 'Foundations', label: 'Days 1–5: Foundations' },
                        { id: 'Core Practice', label: 'Days 6–10: Core Practice' },
                        { id: 'Practical Application', label: 'Days 11–15: Practical Application' }
                      ] as const
                    ).map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setPhaseFilter(pill.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          phaseFilter === pill.id
                            ? 'bg-[#2C2A29] text-white'
                            : 'bg-[#FAF6F0] text-[#5C5346] border border-[#E5DEC9] hover:bg-[#EFE7D8]'
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Day 1 through Day 15 Cards */}
              <div className="space-y-4">
                {visibleDays.map((day) => {
                  const saveKey = `${selectedSkill.id}_${day.dayNumber}`;
                  const justSaved = savedLogDayKey === saveKey;

                  return (
                    <div
                      key={day.dayNumber}
                      className={`bg-white p-5 sm:p-6 rounded-2xl border shadow-xs transition-all space-y-4 ${
                        day.completed
                          ? 'border-emerald-300 bg-emerald-50/25'
                          : 'border-[#E5DEC9]'
                      }`}
                    >
                      {/* Day Top Row */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${
                                day.completed
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#2C2A29] text-white'
                              }`}
                            >
                              Day {day.dayNumber}
                            </span>
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#FAF6F0] border border-[#EFE7D8] text-[#7A6E5D]">
                              {day.phase}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-[#22201F] pt-0.5">
                            {day.topic}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleDayCompleted(selectedSkill.id, day.dayNumber)}
                          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                            day.completed
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                              : 'bg-[#FAF6F0] hover:bg-[#EFE7D8] text-[#2C2A29] border border-[#E5DEC9]'
                          }`}
                        >
                          {day.completed ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Completed</span>
                            </>
                          ) : (
                            <>
                              <Circle className="w-4 h-4" />
                              <span>Mark as Completed</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Objective & Practical Activity */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8] space-y-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6E5D] flex items-center gap-1.5">
                            <Target className="w-3.5 h-3.5 text-[#2C2A29]" />
                            Learning Objective
                          </span>
                          <p className="text-xs text-[#2C2A29] leading-relaxed">{day.objective}</p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#EFE7D8] space-y-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6E5D] flex items-center gap-1.5">
                            <Wrench className="w-3.5 h-3.5 text-[#2C2A29]" />
                            Practical Activity / Task
                          </span>
                          <p className="text-xs text-[#2C2A29] leading-relaxed">{day.activity}</p>
                        </div>
                      </div>

                      {/* Daily Learning Log */}
                      <div className="pt-2 border-t border-[#F2ECE1] space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor={`skill-log-${selectedSkill.id}-${day.dayNumber}`}
                            className="text-xs font-bold text-[#4A443B] flex items-center gap-1.5"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#8C7A65]" />
                            <span>Daily Learning Log — What did you learn on Day {day.dayNumber}?</span>
                          </label>
                          <div className="flex items-center gap-2">
                            {justSaved && (
                              <span className="text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                Saved
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => handleExplicitSaveLog(selectedSkill.id, day.dayNumber)}
                              className="px-3 py-1 rounded-lg bg-[#FAF6F0] hover:bg-[#EFE7D8] border border-[#E5DEC9] text-[11px] font-semibold text-[#2C2A29] cursor-pointer"
                            >
                              Save Log
                            </button>
                          </div>
                        </div>
                        <textarea
                          id={`skill-log-${selectedSkill.id}-${day.dayNumber}`}
                          rows={2}
                          value={day.learningLog}
                          onChange={(e) =>
                            handleChangeLearningLog(selectedSkill.id, day.dayNumber, e.target.value)
                          }
                          placeholder="Record key concepts understood, questions, or notes from today's practice..."
                          className="w-full px-3 py-2 text-xs border border-[#E5DEC9] rounded-xl bg-[#FAF6F0] text-[#22201F] focus:outline-none focus:border-[#2C2A29]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()
      ) : skills.length === 0 ? (
        /* Empty State — Strictly no predefined skills or examples */
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-[#E5DEC9] space-y-3 px-4">
          <BookOpen className="w-12 h-12 text-[#A39783] mx-auto" />
          <h3 className="font-bold text-base text-[#2C2A29]">No skills added yet</h3>
          <p className="text-xs text-[#7A6E5D] max-w-md mx-auto leading-relaxed">
            Click &quot;+ Add Skill&quot; and enter any skill you want to learn. A structured 15-day roadmap with topics, practical tasks, and a daily learning log will be created for you.
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="px-4 py-2.5 bg-[#2C2A29] text-white rounded-xl text-xs font-semibold hover:bg-black cursor-pointer inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Skill</span>
          </button>
        </div>
      ) : (
        /* Separate Active Skills and Completed Skills Sections */
        <div className="space-y-8">
          {/* Active Skills Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#2C2A29]" />
                <h3 className="text-base font-bold text-[#22201F]">
                  Active Skills ({activeSkills.length})
                </h3>
              </div>
              <span className="text-xs text-[#7A6E5D]">
                Track multiple skills simultaneously
              </span>
            </div>

            {activeSkills.length === 0 ? (
              <div className="p-6 bg-white rounded-2xl border border-dashed border-[#E5DEC9] text-center space-y-2">
                <p className="text-xs text-[#7A6E5D]">
                  No active skills in progress right now. Add a new skill to start another 15-day roadmap.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeSkills.map(renderSkillCard)}
              </div>
            )}
          </section>

          {/* Completed Skills Section */}
          <section className="space-y-4 pt-2 border-t border-[#E8E0D2]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700" />
                <h3 className="text-base font-bold text-[#22201F]">
                  Completed Skills ({completedSkills.length})
                </h3>
              </div>
              <span className="text-xs text-[#7A6E5D]">
                Skills with all 15 days completed
              </span>
            </div>

            {completedSkills.length === 0 ? (
              <div className="p-6 bg-white rounded-2xl border border-dashed border-[#E5DEC9] text-center">
                <p className="text-xs text-[#7A6E5D]">
                  No completed skills yet. Complete all 15 days of any active skill to move it here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {completedSkills.map(renderSkillCard)}
              </div>
            )}
          </section>
        </div>
      )}

      {/* + Add Skill Modal (User-entered Skill Name only — NO predefined skills or examples) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">Add Skill to 15-Day Tracker</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSkill} className="space-y-4">
              <div>
                <label
                  htmlFor="add-skill-name-input"
                  className="text-xs font-semibold text-[#7A6E5D] block mb-1.5"
                >
                  Skill Name *
                </label>
                <input
                  id="add-skill-name-input"
                  type="text"
                  autoFocus
                  placeholder="Enter skill name"
                  value={newSkillName}
                  onChange={(e) => {
                    setNewSkillName(e.target.value);
                    if (addError) setAddError(null);
                  }}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5DEC9] rounded-xl bg-[#FAF6F0] text-[#22201F] focus:outline-none focus:border-[#2C2A29]"
                  required
                />
                <p className="text-[11px] text-[#7A6E5D] mt-1.5">
                  A structured Day 1 to Day 15 learning roadmap will be generated automatically for this skill.
                </p>
              </div>

              {addError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {addError}
                </p>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black cursor-pointer"
                >
                  Create 15-Day Roadmap
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Skill Name Modal */}
      {editingSkill && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E5DEC9] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22201F]">Edit Skill Name</h3>
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="p-1 text-[#7A6E5D] hover:text-[#2C2A29] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSkillName} className="space-y-4">
              <div>
                <label
                  htmlFor="edit-skill-name-input"
                  className="text-xs font-semibold text-[#7A6E5D] block mb-1.5"
                >
                  Skill Name *
                </label>
                <input
                  id="edit-skill-name-input"
                  type="text"
                  autoFocus
                  placeholder="Enter skill name"
                  value={editSkillName}
                  onChange={(e) => {
                    setEditSkillName(e.target.value);
                    if (editError) setEditError(null);
                  }}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5DEC9] rounded-xl bg-[#FAF6F0] text-[#22201F] focus:outline-none focus:border-[#2C2A29]"
                  required
                />
                <p className="text-[11px] text-[#7A6E5D] mt-1.5">
                  Your completed days and daily learning logs will be preserved.
                </p>
              </div>

              {editError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {editError}
                </p>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSkill(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7A6E5D] hover:bg-[#FAF6F0] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#2C2A29] text-white rounded-xl hover:bg-black cursor-pointer"
                >
                  Save Skill Name
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
