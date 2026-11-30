import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  GraduationCap,
  BookOpen,
  Wrench,
  Database,
  ShieldAlert,
  ListChecks,
  Calendar,
  Award,
  Presentation,
  Sparkles,
  FileText,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Info,
  ClipboardCheck,
  Send,
  Layers,
  CheckSquare,
  Users,
  Target,
  AlertTriangle,
  Compass,
  ChevronDown,
  ChevronUp,
  Code2,
  BarChart3,
  Search,
} from 'lucide-react';
import {
  IndustryProject,
  ProjectProgressRecord,
  ProjectWorkStatus,
} from '../types';
import {
  WORK_STATUS_META,
  buildProjectExecutionPlaybook,
  buildProjectResearchPlan,
  buildProjectSelfCheckItems,
  getDeliverableEvidenceHint,
  getEffectiveWorkStatus,
  getOptionalDeliverablesForProject,
  getStableMilestoneId,
  getToolUsageGuide,
} from '../utils/projectStudioHelpers';
import {
  ProjectPresentationStudio,
  ProjectReportStudio,
} from './ProjectReportAndPresentationStudio';
import { ProjectSubmissionStudio } from './ProjectSubmissionStudio';

interface HandsOnProjectGuideViewProps {
  project: IndustryProject;
  progress?: ProjectProgressRecord;
  onSaveProgress: (record: ProjectProgressRecord) => { ok: boolean; error?: string } | void;
  onBack: () => void;
  onSelectNeighbor?: (projectId: string) => void;
  prevProject?: IndustryProject | null;
  nextProject?: IndustryProject | null;
  currentIndex: number;
  totalFiltered: number;
  initialWorkspaceTab?: 'overview' | 'deliverables' | 'report' | 'presentation' | 'submit';
}

type StudioTab = 'overview' | 'deliverables' | 'report' | 'presentation' | 'submit';

export const HandsOnProjectGuideView: React.FC<HandsOnProjectGuideViewProps> = ({
  project,
  progress,
  onSaveProgress,
  onBack,
  onSelectNeighbor,
  prevProject,
  nextProject,
  currentIndex,
  totalFiltered,
  initialWorkspaceTab = 'overview',
}) => {
  const [studioTab, setStudioTab] = useState<StudioTab>(initialWorkspaceTab);
  const completedSteps = progress?.completedStepNumbers ?? [];
  const completedMilestones = progress?.completedMilestones ?? [];
  const checkedRubricIds = progress?.checkedRubricIds ?? [];
  const selfCheckIds = progress?.selfCheckIds ?? [];
  const completedDeliverables = progress?.completedDeliverables ?? [];
  const completedOptionalDeliverables = progress?.completedOptionalDeliverables ?? [];
  const reportDrafts = progress?.reportDrafts ?? {};
  const workStatus = getEffectiveWorkStatus(progress);
  const submissionStatus = progress?.submissionStatus === 'submitted' ? 'submitted' : 'not_submitted';

  const [notesDraft, setNotesDraft] = useState(progress?.studentNotes ?? '');
  const [showWorkflowGuide, setShowWorkflowGuide] = useState(true);
  const [showCodingPlaybook, setShowCodingPlaybook] = useState(false);
  const [showAnalysisPlaybook, setShowAnalysisPlaybook] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<Record<number, boolean>>(() => ({ 1: true }));
  const [expandedMilestones, setExpandedMilestones] = useState<Record<string, boolean>>(() => ({ ms_1: true }));

  const optionalDeliverables = useMemo(
    () => getOptionalDeliverablesForProject(project),
    [project]
  );
  const researchPlan = useMemo(() => buildProjectResearchPlan(project), [project]);
  const executionPlaybook = useMemo(() => buildProjectExecutionPlaybook(project), [project]);
  const selfCheckItems = useMemo(() => buildProjectSelfCheckItems(project), [project]);

  useEffect(() => {
    setNotesDraft(progress?.studentNotes ?? '');
    setSaveError(null);
  }, [project.id, progress?.studentNotes]);

  useEffect(() => {
    setStudioTab(initialWorkspaceTab);
    setExpandedSteps({ 1: true });
    setExpandedMilestones({ ms_1: true });
    setShowCodingPlaybook(false);
    setShowAnalysisPlaybook(false);
    setSaveError(null);
  }, [project.id, initialWorkspaceTab]);

  const toLegacyStatus = (w: ProjectWorkStatus): ProjectProgressRecord['status'] => {
    if (w === 'completed') return 'completed';
    if (w === 'not_started') return 'not_started';
    return 'in_progress';
  };

  const computeAutoWorkStatus = (
    steps: number[],
    milestones: string[],
    rubric: string[],
    deliverables: string[],
    currentWork: ProjectWorkStatus
  ): ProjectWorkStatus => {
    const allStepsDone =
      steps.length === project.stepByStepInstructions.length &&
      project.stepByStepInstructions.length > 0;
    const allDeliverablesDone =
      deliverables.length === project.deliverables.length &&
      project.deliverables.length > 0;

    if (allStepsDone && allDeliverablesDone) {
      return currentWork === 'completed' ? 'completed' : 'ready_to_submit';
    }
    if (steps.length > 0 || milestones.length > 0 || rubric.length > 0 || deliverables.length > 0) {
      return currentWork === 'planning' ? 'planning' : 'in_progress';
    }
    return currentWork === 'planning' ? 'planning' : 'not_started';
  };

  const persistUpdate = (
    partial: Partial<ProjectProgressRecord>
  ): { ok: boolean; error?: string } => {
    const nextSteps = partial.completedStepNumbers ?? completedSteps;
    const nextMilestones = partial.completedMilestones ?? completedMilestones;
    const nextRubric = partial.checkedRubricIds ?? checkedRubricIds;
    const nextSelfChecks = partial.selfCheckIds ?? selfCheckIds;
    const nextDeliverables = partial.completedDeliverables ?? completedDeliverables;
    const nextOptional = partial.completedOptionalDeliverables ?? completedOptionalDeliverables;
    const nextWorkStatus = partial.workStatus ?? workStatus;
    const nextLegacyStatus = partial.status ?? toLegacyStatus(nextWorkStatus);

    const res = onSaveProgress({
      ...progress,
      projectId: project.id,
      completedStepNumbers: nextSteps,
      completedMilestones: nextMilestones,
      checkedRubricIds: nextRubric,
      selfCheckIds: nextSelfChecks,
      completedDeliverables: nextDeliverables,
      completedOptionalDeliverables: nextOptional,
      reportDrafts: partial.reportDrafts ?? reportDrafts,
      status: nextLegacyStatus,
      workStatus: nextWorkStatus,
      submissionStatus: partial.submissionStatus ?? submissionStatus,
      reviewStatus:
        partial.reviewStatus ??
        progress?.reviewStatus ??
        (submissionStatus === 'submitted' ? 'submitted_awaiting_review' : 'not_submitted'),
      studentNotes: partial.studentNotes !== undefined ? partial.studentNotes : notesDraft,
      updatedAt: new Date().toISOString(),
    });

    if (res && res.ok === false) {
      setSaveError(res.error || 'Could not save progress.');
      return res;
    }
    setSaveError(null);
    return { ok: true };
  };

  const toggleStep = (stepNum: number) => {
    const nextSteps = completedSteps.includes(stepNum)
      ? completedSteps.filter((n) => n !== stepNum)
      : [...completedSteps, stepNum].sort((a, b) => a - b);
    const nextWork = computeAutoWorkStatus(
      nextSteps,
      completedMilestones,
      checkedRubricIds,
      completedDeliverables,
      workStatus
    );
    persistUpdate({
      completedStepNumbers: nextSteps,
      workStatus: nextWork,
      status: toLegacyStatus(nextWork),
    });
  };

  const toggleMilestone = (milestoneId: string) => {
    const nextMilestones = completedMilestones.includes(milestoneId)
      ? completedMilestones.filter((id) => id !== milestoneId)
      : [...completedMilestones, milestoneId];
    const nextWork = computeAutoWorkStatus(
      completedSteps,
      nextMilestones,
      checkedRubricIds,
      completedDeliverables,
      workStatus
    );
    persistUpdate({
      completedMilestones: nextMilestones,
      workStatus: nextWork,
      status: toLegacyStatus(nextWork),
    });
  };

  const toggleRubric = (criterionId: string) => {
    const nextRubric = checkedRubricIds.includes(criterionId)
      ? checkedRubricIds.filter((id) => id !== criterionId)
      : [...checkedRubricIds, criterionId];
    const nextWork = computeAutoWorkStatus(
      completedSteps,
      completedMilestones,
      nextRubric,
      completedDeliverables,
      workStatus
    );
    persistUpdate({
      checkedRubricIds: nextRubric,
      workStatus: nextWork,
      status: toLegacyStatus(nextWork),
    });
  };

  const toggleSelfCheck = (checkId: string) => {
    const nextSelfChecks = selfCheckIds.includes(checkId)
      ? selfCheckIds.filter((id) => id !== checkId)
      : [...selfCheckIds, checkId];
    persistUpdate({
      selfCheckIds: nextSelfChecks,
    });
  };

  const toggleDeliverable = (deliverableLabel: string) => {
    const nextDeliverables = completedDeliverables.includes(deliverableLabel)
      ? completedDeliverables.filter((d) => d !== deliverableLabel)
      : [...completedDeliverables, deliverableLabel];
    const nextWork = computeAutoWorkStatus(
      completedSteps,
      completedMilestones,
      checkedRubricIds,
      nextDeliverables,
      workStatus
    );
    persistUpdate({
      completedDeliverables: nextDeliverables,
      workStatus: nextWork,
      status: toLegacyStatus(nextWork),
    });
  };

  const toggleOptionalDeliverable = (optId: string) => {
    const nextOptional = completedOptionalDeliverables.includes(optId)
      ? completedOptionalDeliverables.filter((id) => id !== optId)
      : [...completedOptionalDeliverables, optId];
    persistUpdate({
      completedOptionalDeliverables: nextOptional,
    });
  };

  const handleWorkStatusChange = (nextWork: ProjectWorkStatus) => {
    // Keep milestone completion strictly based on actual saved milestone records
    persistUpdate({
      workStatus: nextWork,
      status: toLegacyStatus(nextWork),
    });
  };

  const handleNotesBlur = () => {
    if ((progress?.studentNotes ?? '') !== notesDraft) {
      persistUpdate({ studentNotes: notesDraft });
    }
  };

  const stepsPercent =
    project.stepByStepInstructions.length > 0
      ? Math.round((completedSteps.length / project.stepByStepInstructions.length) * 100)
      : 0;

  const deliverablesPercent =
    project.deliverables.length > 0
      ? Math.round((completedDeliverables.length / project.deliverables.length) * 100)
      : 0;

  const missingDeliverablesCount = Math.max(
    0,
    project.deliverables.length - completedDeliverables.length
  );

  const workMeta = WORK_STATUS_META[workStatus];

  const matchToolsForStep = (toolUsedText: string) => {
    const lower = toolUsedText.toLowerCase();
    return project.toolsAndMaterials.filter((tool) => {
      const nameLower = tool.name.toLowerCase();
      const firstWord = nameLower.split(/[\s/(]+/)[0];
      return (
        lower.includes(nameLower) ||
        nameLower.includes(lower) ||
        (firstWord.length >= 3 && lower.includes(firstWord))
      );
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Studio Bar: Breadcrumb + Separate Work Status vs Submission Status */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 hover:border-[#722F45] text-xs font-bold text-[#722F45] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Project Studio</span>
          </button>

          {totalFiltered > 0 && (
            <span className="text-[11px] font-semibold text-[#6C555C] px-1 tabular-nums">
              Project {currentIndex + 1} of {totalFiltered}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Work Status Selector (Separate from Submission Status) */}
          <div className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-[#D5A3AE]/60">
            <span className="text-[11px] font-bold text-[#6C555C]">Work Status:</span>
            <select
              aria-label="Project Work Status"
              value={workStatus}
              onChange={(e) => handleWorkStatusChange(e.target.value as ProjectWorkStatus)}
              className="text-xs font-bold text-[#722F45] bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="not_started">Not Started</option>
              <option value="planning">Planning</option>
              <option value="in_progress">In Progress</option>
              <option value="ready_to_submit">Ready to Submit</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <span className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border ${workMeta.badgeClass}`}>
            {workStatus === 'completed' ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Circle className="w-3.5 h-3.5" />
            )}
            <span>{workMeta.label}</span>
          </span>

          <button
            type="button"
            onClick={() => setStudioTab('submit')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
              submissionStatus === 'submitted'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-[#722F45] hover:bg-[#5C2436] text-white border-[#722F45]'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {submissionStatus === 'submitted'
                ? `Submitted (v${progress?.submissionVersion ?? 1})`
                : 'Submit Project'}
            </span>
          </button>
        </div>
      </div>

      {saveError && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-900">
          <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <span>
            <strong>Save failed: </strong>
            {saveError}
          </span>
        </div>
      )}

      {/* HEADER & CLEAN METADATA CARD */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#5A454C]">
          <span className="font-bold text-[#722F45]">{project.streamLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{project.specialization}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-[#722F45]" />
            {project.academicLevel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.level}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#722F45]" />
            {project.estimatedDuration}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.projectFormat}</span>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#722F45] leading-snug">
            {project.title}
          </h2>
          {project.applicableLevels.length > 1 && (
            <p className="text-[11px] text-[#6C555C] mt-1">
              Suitable across academic levels:{' '}
              <strong className="text-[#2D2226]">{project.applicableLevels.join(' · ')}</strong>
            </p>
          )}
        </div>

        {/* Sample College-Style Disclaimer */}
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-300/80 flex items-start gap-2 text-xs text-amber-950">
          <Info className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="font-bold">Sample college-style project: </strong>
            {project.sampleDisclaimer}
          </p>
        </div>

        {/* Progress Bars Computed Strictly From Saved Records */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 tabular-nums">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#722F45]">
              <span>Saved Step Progress</span>
              <span>
                {stepsPercent}% ({completedSteps.length}/{project.stepByStepInstructions.length} steps)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white border border-[#D5A3AE]/50 overflow-hidden">
              <div
                className="h-full bg-[#722F45] transition-all duration-200"
                style={{ width: `${stepsPercent}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#722F45]">
              <span>Required Deliverables Completed</span>
              <span>
                {deliverablesPercent}% ({completedDeliverables.length}/{project.deliverables.length})
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white border border-[#D5A3AE]/50 overflow-hidden">
              <div
                className="h-full bg-emerald-700 transition-all duration-200"
                style={{ width: `${deliverablesPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* STUDIO WORKSPACE SUB-NAVIGATION */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 p-1.5 rounded-2xl bg-[#DFCEBE] border border-[#D5A3AE]/50">
        {[
          { id: 'overview', label: 'Overview & Milestones', icon: Layers },
          { id: 'deliverables', label: 'Tools & Deliverables Board', icon: CheckSquare },
          { id: 'report', label: 'Report Studio', icon: FileText },
          { id: 'presentation', label: 'Presentation & Viva', icon: Presentation },
          { id: 'submit', label: 'Submit Evidence', icon: Send },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = studioTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStudioTab(tab.id as StudioTab)}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-[#722F45] text-white shadow-sm'
                  : 'bg-white/75 text-[#2D2226] hover:bg-white hover:text-[#722F45]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================== */}
      {/* STUDIO TAB 1: OVERVIEW, INTERACTIVE MILESTONES & RUBRIC    */}
      {/* ========================================================== */}
      {studioTab === 'overview' && (
        <div className="space-y-6">
          {/* Project Overview & Expected Outcome */}
          <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-3">
            <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
              <Compass className="w-4 h-4 shrink-0" />
              <span>Project Overview</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed">
              {project.projectOverview}
            </p>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 space-y-1">
              <span className="text-[11px] font-bold text-emerald-800 block">
                Expected Outcome
              </span>
              <p className="font-semibold leading-relaxed">{project.expectedOutput}</p>
            </div>
          </section>

          {/* Problem Statement & Field Relevance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Problem Statement</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed">
                {project.problemStatement}
              </p>
            </section>

            <section className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Purpose &amp; Field Relevance</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed">
                {project.fieldRelevance}
              </p>
            </section>
          </div>

          {/* Target Users, Objectives & Requirements */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                <Users className="w-4 h-4 shrink-0" />
                <span>Target Users</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#2D2226]">
                {project.targetUsers.map((user, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                    <span>{user}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                <Target className="w-4 h-4 shrink-0" />
                <span>Project Objectives</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#2D2226]">
                {project.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                <Wrench className="w-4 h-4 shrink-0" />
                <span>Requirements &amp; Setup</span>
              </h3>
              <ul className="space-y-2 text-xs text-[#2D2226]">
                {project.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Scope Boundary (In Scope vs Out of Scope) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-emerald-900">
                In Scope (Version 1 Focus)
              </h3>
              <ul className="space-y-1.5 text-xs text-emerald-950">
                {project.scopeBoundary.inScope.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-amber-950">
                Out of Scope (Keep Version 1 Focused)
              </h3>
              <ul className="space-y-1.5 text-xs text-amber-950">
                {project.scopeBoundary.outOfScope.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-700 shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Project-Specific Research & Information Collection Plan */}
          <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE]/70 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h3 className="text-sm sm:text-base font-extrabold text-[#722F45] flex items-center gap-2">
                  <Search className="w-4 h-4 shrink-0" />
                  <span>Research &amp; Information Collection Plan</span>
                </h3>
                <p className="text-[11px] text-[#5A454C]">
                  Tailored to this project’s method before you begin practical work.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/70 text-[11px] font-bold text-[#722F45]">
                {researchPlan.methodTypeLabel}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/45 text-xs text-[#2D2226]">
              <strong className="text-[#722F45]">Data &amp; Evidence Mode: </strong>
              <span>{researchPlan.dataCollectionMode}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE]/45 space-y-2">
                <h4 className="font-extrabold text-[#722F45] flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 shrink-0" />
                  <span>What Information Is Needed &amp; Where to Find It</span>
                </h4>
                <ul className="space-y-1.5 text-[#2D2226]">
                  {researchPlan.informationNeeded.map((item, idx) => (
                    <li key={`need_${idx}`} className="flex items-start gap-1.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {researchPlan.whereToFind.map((src, idx) => (
                    <li key={`src_${idx}`} className="flex items-start gap-1.5 leading-relaxed text-[#5A454C]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{src}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#FAF4EE]/60 border border-[#D5A3AE]/45 space-y-1.5">
                  <h4 className="font-extrabold text-[#722F45]">
                    Source Reliability, Organization &amp; Citation
                  </h4>
                  <ul className="space-y-1 text-[11px] text-[#2D2226]">
                    {researchPlan.sourceReliabilityChecks.map((chk, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                        <span>{chk}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-[#5A454C] pt-1 border-t border-[#D5A3AE]/35 leading-relaxed">
                    <strong className="text-[#722F45]">Organizing Notes: </strong>
                    {researchPlan.organizationAndCitation}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1">
                  <h4 className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>Privacy, Consent &amp; Safety Rule</span>
                  </h4>
                  <p className="text-[11px] text-rose-950 leading-relaxed">
                    {researchPlan.privacyAndEthics}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Specialization Guided Workflow Roadmap (if present) */}
          {project.workflowGuide && (
            <section className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#722F45]/35 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-[#722F45] block">
                    Structured Specialization Workflow
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#722F45]">
                    {project.workflowGuide.workflowTitle}
                  </h3>
                  <p className="text-xs text-[#5A454C] leading-relaxed">
                    {project.workflowGuide.audienceNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowWorkflowGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-[11px] font-bold text-[#722F45] shrink-0 cursor-pointer"
                >
                  <span>{showWorkflowGuide ? 'Collapse' : 'Expand'}</span>
                  {showWorkflowGuide ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {showWorkflowGuide && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.workflowGuide.phases.map((phase, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-2"
                    >
                      <h4 className="text-xs font-extrabold text-[#722F45]">{phase.phaseLabel}</h4>
                      <p className="text-xs text-[#2D2226] font-medium leading-relaxed">
                        {phase.summary}
                      </p>
                      <ul className="space-y-1 text-[11px] text-[#5A454C]">
                        {phase.keyActions.map((act, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-1.5 leading-relaxed">
                            <span className="w-1 h-1 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                      {phase.conceptsNeeded && phase.conceptsNeeded.length > 0 && (
                        <div className="pt-1.5 border-t border-[#D5A3AE]/30 text-[11px] text-[#5A454C]">
                          <strong className="text-[#722F45]">Concepts introduced: </strong>
                          <span>{phase.conceptsNeeded.join(' · ')}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Learning Outcomes, Skills & Prerequisites */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <section className="lg:col-span-2 p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-3">
              <h3 className="text-sm font-extrabold text-[#722F45]">Learning Outcomes &amp; Skills</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#2D2226]">
                {project.learningOutcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-[#D5A3AE]/35 text-xs text-[#5A454C]">
                <strong className="text-[#722F45]">Skills practiced: </strong>
                <span>{project.skillsPracticed.join(' · ')}</span>
              </div>
            </section>

            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-3">
              <h3 className="text-sm font-extrabold text-[#722F45]">Prerequisites</h3>
              <ul className="space-y-2 text-xs text-[#2D2226]">
                {project.prerequisites.map((pre, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                    <span>{pre}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Contextual Coding / Vibe Coding & Quantitative Analysis Playbooks (Shown Only Where Relevant) */}
          {(executionPlaybook.showCodingAndPython || executionPlaybook.showAnalysisAndDashboard) && (
            <div className="space-y-4">
              {executionPlaybook.showCodingAndPython && executionPlaybook.codingSection && (
                <section className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#722F45]/35 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-extrabold text-[#722F45] block">
                        Beginner-Friendly Technical Support
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#722F45] flex items-center gap-2">
                        <Code2 className="w-4 h-4 shrink-0" />
                        <span>{executionPlaybook.codingSection.headline}</span>
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowCodingPlaybook((prev) => !prev)}
                      aria-expanded={showCodingPlaybook}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-[11px] font-bold text-[#722F45] shrink-0 cursor-pointer"
                    >
                      <span>{showCodingPlaybook ? 'Hide Guide' : 'Open Beginner & Vibe Coding Guide'}</span>
                      {showCodingPlaybook ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {!showCodingPlaybook ? (
                    <p className="text-xs text-[#5A454C] leading-relaxed">
                      {executionPlaybook.codingSection.whatCodingMeansHere} Open this guide for plain-English Python/code fundamentals, debugging tips, and the 11-step responsible Vibe Coding workflow.
                    </p>
                  ) : (
                    <div className="space-y-4 pt-1">
                      <p className="text-xs text-[#2D2226] leading-relaxed">
                        {executionPlaybook.codingSection.whatCodingMeansHere}
                      </p>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Python / Coding Core Concepts */}
                        <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/55 space-y-2.5">
                          <h4 className="text-xs font-extrabold text-[#722F45]">
                            Core Concepts &amp; Running/Debugging Basics
                          </h4>
                          <div className="space-y-1.5 text-[11px]">
                            {executionPlaybook.codingSection.coreConcepts.map((c) => (
                              <div key={c.concept} className="p-2 rounded-lg bg-[#FAF4EE] text-[#2D2226]">
                                <strong className="text-[#722F45]">{c.concept}: </strong>
                                <span>{c.plainMeaning}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-1.5 border-t border-[#D5A3AE]/35 space-y-1 text-[11px] text-[#5A454C]">
                            <strong className="text-[#722F45] block">Running, Debugging &amp; Testing:</strong>
                            {executionPlaybook.codingSection.runningDebuggingTesting.map((tip, i) => (
                              <p key={i} className="leading-relaxed">• {tip}</p>
                            ))}
                          </div>
                          <p className="text-[11px] text-[#6C555C] pt-1">
                            <strong className="text-[#722F45]">External tools: </strong>
                            {executionPlaybook.codingSection.recommendedTools.join(' · ')}
                          </p>
                        </div>

                        {/* 11-Step Vibe Coding Workflow */}
                        <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/55 space-y-2.5">
                          <h4 className="text-xs font-extrabold text-[#722F45]">
                            Vibe Coding — Responsible Feature-by-Feature Workflow (11 Steps)
                          </h4>
                          <div className="space-y-1.5 text-[11px] max-h-80 overflow-y-auto pr-1">
                            {executionPlaybook.codingSection.vibeCodingSteps.map((vs) => (
                              <div key={vs.stepNumber} className="p-2 rounded-lg bg-[#FAF4EE]/85 border border-[#D5A3AE]/35">
                                <strong className="text-[#722F45]">
                                  {vs.stepNumber}. {vs.title}:{' '}
                                </strong>
                                <span className="text-[#2D2226]">{vs.detail}</span>
                              </div>
                            ))}
                          </div>
                          <p className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-relaxed">
                            <strong>No Blind Copy-Paste: </strong>
                            {executionPlaybook.codingSection.vibeCodingRule}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {executionPlaybook.showAnalysisAndDashboard && executionPlaybook.analysisSection && (
                <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/70 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-extrabold text-[#722F45] block">
                        Quantitative &amp; Visual Analysis Support
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#722F45] flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 shrink-0" />
                        <span>{executionPlaybook.analysisSection.headline}</span>
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAnalysisPlaybook((prev) => !prev)}
                      aria-expanded={showAnalysisPlaybook}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 text-[11px] font-bold text-[#722F45] shrink-0 cursor-pointer"
                    >
                      <span>{showAnalysisPlaybook ? 'Hide Guide' : 'Open Analysis & Charts Guide'}</span>
                      {showAnalysisPlaybook ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {!showAnalysisPlaybook ? (
                    <p className="text-xs text-[#5A454C] leading-relaxed">
                      Step-by-step guidance for organizing, cleaning, analyzing, interpreting, and visualizing data using {executionPlaybook.analysisSection.recommendedTools.map((t) => t.split('(')[0].trim()).join(', ')}.
                    </p>
                  ) : (
                    <div className="space-y-3 pt-1">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-[11px]">
                        {executionPlaybook.analysisSection.workflowSteps.map((st) => (
                          <div key={st.stage} className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/45 space-y-1">
                            <strong className="text-[#722F45] block">{st.stage}</strong>
                            <p className="text-[#2D2226] leading-relaxed">{st.detail}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] text-[#5A454C]">
                        <strong className="text-[#722F45]">Recommended external tools: </strong>
                        {executionPlaybook.analysisSection.recommendedTools.join(' · ')}
                      </p>
                      <p className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-relaxed">
                        <strong>Honest Findings Only: </strong>
                        {executionPlaybook.analysisSection.honestyReminder}
                      </p>
                    </div>
                  )}
                </section>
              )}
            </div>
          )}

          {/* Interactive Milestone Workspace (Step-by-Step Sequence) */}
          <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-[#722F45] flex items-center gap-2">
                  <ListChecks className="w-4 h-4 shrink-0" />
                  <span>Interactive Milestone &amp; Step Workspace</span>
                </h3>
                <p className="text-[11px] text-[#6C555C] mt-0.5">
                  Open any step to inspect instructions, tools, expected output, and verification checks — progress saves automatically.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const allOpen: Record<number, boolean> = {};
                    project.stepByStepInstructions.forEach((s) => {
                      allOpen[s.stepNumber] = true;
                    });
                    setExpandedSteps(allOpen);
                  }}
                  className="text-[11px] font-bold text-[#722F45] hover:underline cursor-pointer"
                >
                  Expand All
                </button>
                <span aria-hidden="true" className="text-[#D5A3AE]">|</span>
                <button
                  type="button"
                  onClick={() => setExpandedSteps({})}
                  className="text-[11px] font-bold text-[#6C555C] hover:underline cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {project.stepByStepInstructions.map((step) => {
                const isDone = completedSteps.includes(step.stepNumber);
                const isOpen = Boolean(expandedSteps[step.stepNumber]);
                const matchingTools = matchToolsForStep(step.toolUsed);

                return (
                  <div
                    key={step.stepNumber}
                    className={`p-4 rounded-xl border transition-all ${
                      isDone
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-[#FAF4EE] border-[#D5A3AE]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleStep(step.stepNumber)}
                        aria-label={`Mark step ${step.stepNumber} complete`}
                        className="mt-0.5 shrink-0 text-[#722F45] cursor-pointer"
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#722F45]/60 hover:text-[#722F45]" />
                        )}
                      </button>

                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSteps((prev) => ({
                                ...prev,
                                [step.stepNumber]: !prev[step.stepNumber],
                              }))
                            }
                            className="text-left flex items-center gap-2 cursor-pointer flex-1"
                          >
                            <h4
                              className={`text-xs sm:text-sm font-extrabold ${
                                isDone
                                  ? 'text-emerald-950 line-through decoration-emerald-700/40'
                                  : 'text-[#722F45]'
                              }`}
                            >
                              Step {step.stepNumber}: {step.stageTitle}
                            </h4>
                          </button>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] font-semibold text-[#5A454C]">
                              {step.toolUsed}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSteps((prev) => ({
                                  ...prev,
                                  [step.stepNumber]: !prev[step.stepNumber],
                                }))
                              }
                              aria-label={isOpen ? `Collapse step ${step.stepNumber}` : `Open step ${step.stepNumber}`}
                              className="px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE]/60 text-[11px] font-bold text-[#722F45] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>{isOpen ? 'Hide' : 'Open'}</span>
                              {isOpen ? (
                                <ChevronUp className="w-3 h-3" />
                              ) : (
                                <ChevronDown className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        </div>

                        <p className="text-xs text-[#2D2226] leading-relaxed">
                          <strong className="text-[#722F45]">Task: </strong>
                          {step.instruction}
                        </p>

                        {isOpen && (
                          <div className="space-y-2.5 pt-1">
                            {(step.whyItMatters ||
                              step.howToComplete ||
                              step.expectedOutput ||
                              step.howToVerify) && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                                {step.whyItMatters && (
                                  <div className="p-2.5 rounded-lg bg-white/90 border border-[#D5A3AE]/40 text-[#5A454C] leading-relaxed">
                                    <strong className="text-[#722F45] block text-[10px] uppercase tracking-wider">
                                      Why This Matters
                                    </strong>
                                    {step.whyItMatters}
                                  </div>
                                )}
                                {step.howToComplete && (
                                  <div className="p-2.5 rounded-lg bg-white/90 border border-[#D5A3AE]/40 text-[#5A454C] leading-relaxed">
                                    <strong className="text-[#722F45] block text-[10px] uppercase tracking-wider">
                                      How to Complete
                                    </strong>
                                    {step.howToComplete}
                                  </div>
                                )}
                                {step.expectedOutput && (
                                  <div className="p-2.5 rounded-lg bg-white/90 border border-[#D5A3AE]/40 text-[#2D2226] leading-relaxed">
                                    <strong className="text-emerald-800 block text-[10px] uppercase tracking-wider">
                                      Expected Output
                                    </strong>
                                    {step.expectedOutput}
                                  </div>
                                )}
                                {step.howToVerify && (
                                  <div className="p-2.5 rounded-lg bg-white/90 border border-[#D5A3AE]/40 text-[#2D2226] leading-relaxed">
                                    <strong className="text-sky-900 block text-[10px] uppercase tracking-wider">
                                      Verification Check
                                    </strong>
                                    {step.howToVerify}
                                  </div>
                                )}
                              </div>
                            )}

                            {matchingTools.length > 0 && (
                              <div className="p-2.5 rounded-lg bg-white border border-[#D5A3AE]/40 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <div className="text-[#5A454C]">
                                  <strong className="text-[#722F45]">Relevant Tool Resource: </strong>
                                  {matchingTools.map((t) => `${t.name} (${t.accessNote})`).join(' · ')}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {matchingTools
                                    .filter((t) => Boolean(t.verifiedUrl))
                                    .map((t, tIdx) => (
                                      <a
                                        key={tIdx}
                                        href={t.verifiedUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 font-bold text-[#722F45] hover:underline"
                                      >
                                        <span>Open {t.name}</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Interactive Week-by-Week Milestones + Optional Extension */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Week-by-Week Milestones</span>
                </h3>
                <span className="text-[11px] font-bold text-[#6C555C] tabular-nums">
                  {completedMilestones.length}/{project.milestonesPlan.length} done
                </span>
              </div>
              <div className="space-y-2.5">
                {project.milestonesPlan.map((m, idx) => {
                  const msId = getStableMilestoneId(m, idx);
                  const msDone = completedMilestones.includes(msId);
                  const msOpen = Boolean(expandedMilestones[msId]);
                  return (
                    <div
                      key={msId}
                      className={`p-3 rounded-xl border transition-colors space-y-1.5 ${
                        msDone
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-white border-[#D5A3AE]/45'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 flex-1">
                          <button
                            type="button"
                            onClick={() => toggleMilestone(msId)}
                            aria-label={`Mark milestone ${m.milestoneTitle} complete`}
                            className="mt-0.5 shrink-0 cursor-pointer"
                          >
                            {msDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#722F45]/60 hover:text-[#722F45]" />
                            )}
                          </button>
                          <div className="space-y-0.5 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 text-[11px]">
                              <span className="font-extrabold text-[#722F45]">{m.timeframe}</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={`font-bold ${
                                  msDone ? 'text-emerald-950 line-through' : 'text-[#2D2226]'
                                }`}
                              >
                                {m.milestoneTitle}
                              </span>
                            </div>
                            <p className="text-xs text-[#5A454C] leading-relaxed">{m.tasksSummary}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMilestones((prev) => ({
                              ...prev,
                              [msId]: !prev[msId],
                            }))
                          }
                          className="text-[11px] font-bold text-[#722F45] hover:underline shrink-0 cursor-pointer"
                        >
                          {msOpen ? 'Less' : 'Details'}
                        </button>
                      </div>

                      {msOpen && (m.expectedOutput || m.verificationCheck) && (
                        <div className="pl-6 pt-1 space-y-1 text-[11px] border-t border-[#D5A3AE]/30">
                          {m.expectedOutput && (
                            <p className="text-[#2D2226]">
                              <strong className="text-emerald-800">Expected Output: </strong>
                              {m.expectedOutput}
                            </p>
                          )}
                          {m.verificationCheck && (
                            <p className="text-[#5A454C]">
                              <strong className="text-sky-900">Verification: </strong>
                              {m.verificationCheck}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-3">
              <h3 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Optional Degree / PG Advanced Extension</span>
              </h3>
              <p className="text-xs text-[#2D2226] leading-relaxed">{project.advancedExtension}</p>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                <strong className="text-[11px] font-bold text-amber-900 block">
                  Responsible AI Usage Note
                </strong>
                <p className="leading-relaxed">{project.aiIntegrationNote}</p>
              </div>
            </section>
          </div>

          {/* Testing, Common Mistakes & Limitations */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#722F45] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Testing &amp; Verification</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-[#2D2226]">
                {project.testingAndVerification.map((t, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0 mt-1.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Common Mistakes to Avoid</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-[#2D2226]">
                {project.commonMistakes.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-700 shrink-0 mt-1.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#722F45] flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#722F45] shrink-0" />
                <span>Known Limitations</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-[#2D2226]">
                {project.limitations.map((lim, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Self-Evaluation Rubric */}
          <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#722F45] flex items-center gap-2">
                <ClipboardCheck className="w-4 h-4 shrink-0" />
                <span>Self-Evaluation Checklist &amp; Rubric</span>
              </h3>
              <span className="text-[11px] font-semibold text-[#6C555C] tabular-nums">
                {checkedRubricIds.length}/{project.evaluationChecklist.length} criteria verified
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.evaluationChecklist.map((item) => {
                const checked = checkedRubricIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`p-3.5 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-colors ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-[#FAF4EE] border-[#D5A3AE]/50 hover:border-[#722F45]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRubric(item.id)}
                      className="mt-1 accent-[#722F45] cursor-pointer"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#722F45]">{item.criterion}</span>
                        <span className="text-[11px] font-bold text-[#5A454C] tabular-nums">
                          {item.weightLabel}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5A454C] leading-relaxed">{item.checkDetail}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Project-Type Pre-Submission Self-Review Checklist */}
            <div className="pt-4 border-t border-[#D5A3AE]/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45]">
                    Pre-Submission Quality &amp; Self-Review Checklist
                  </h4>
                  <p className="text-[11px] text-[#5A454C]">
                    Transparent student self-check only — automated AI review, grading, or mentor approval is not connected.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#6C555C] tabular-nums">
                  {selfCheckIds.length}/{selfCheckItems.length} self-checked
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {selfCheckItems.map((item) => {
                  const checked = selfCheckIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-[#FAF4EE]/70 border-[#D5A3AE]/45 hover:border-[#722F45]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSelfCheck(item.id)}
                        className="mt-0.5 accent-[#722F45] cursor-pointer"
                      />
                      <div className="space-y-0.5 flex-1">
                        <span className="text-xs font-bold text-[#722F45] block">
                          {item.label}
                        </span>
                        <p className="text-[11px] text-[#5A454C] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Personal Working Notes */}
          <section className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="project-student-notes" className="text-xs font-extrabold text-[#722F45]">
                Your Personal Project Notes &amp; Dataset Links (Saved Locally)
              </label>
              <span className="text-[10px] text-[#6C555C]">Auto-saves when you leave the box</span>
            </div>
            <textarea
              id="project-student-notes"
              rows={3}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              onBlur={handleNotesBlur}
              placeholder="Jot down your dataset source, hypothesis, key formulas, or viva talking points..."
              className="w-full p-3 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] focus:outline-none focus:border-[#722F45]"
            />
          </section>
        </div>
      )}

      {/* ========================================================== */}
      {/* STUDIO TAB 2: TOOL DOCK & INTERACTIVE DELIVERABLE BOARD    */}
      {/* ========================================================== */}
      {studioTab === 'deliverables' && (
        <div className="space-y-6">
          {/* Interactive Deliverable Board */}
          <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#722F45] flex items-center gap-2">
                <Award className="w-4 h-4 shrink-0" />
                <span>Deliverable Board</span>
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold tabular-nums">
                <span className="text-emerald-800">
                  {completedDeliverables.length} Completed
                </span>
                <span aria-hidden="true" className="text-[#D5A3AE]">·</span>
                <span className="text-amber-900">
                  {missingDeliverablesCount} Missing Required
                </span>
                <span aria-hidden="true" className="text-[#D5A3AE]">·</span>
                <span className="text-[#6C555C]">
                  {completedOptionalDeliverables.length}/{optionalDeliverables.length} Optional
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
              <span className="text-[11px] font-bold text-emerald-800 block">
                Expected Final Outcome
              </span>
              <p className="font-semibold leading-relaxed">{project.expectedOutput}</p>
            </div>

            {/* Required Deliverables */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-extrabold text-[#722F45] uppercase tracking-wider">
                Required Project Deliverables ({project.deliverables.length})
              </h4>
              {project.deliverables.map((item, idx) => {
                const done = completedDeliverables.includes(item);
                const expectedEvidence = getDeliverableEvidenceHint(project, item, idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleDeliverable(item)}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                        : 'bg-[#FAF4EE] border-[#D5A3AE]/50 hover:border-[#722F45] text-[#2D2226]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 flex-1">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#722F45]/60 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1">
                        <span className={`text-xs font-bold block ${done ? 'line-through opacity-80' : ''}`}>
                          {item}
                        </span>
                        <span className="text-[11px] text-[#5A454C] block leading-relaxed">
                          <strong>Expected evidence: </strong>
                          {expectedEvidence}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-bold shrink-0 ${
                        done ? 'text-emerald-800' : 'text-amber-900'
                      }`}
                    >
                      {done ? 'Completed' : 'Missing'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Optional Deliverables */}
            <div className="space-y-2.5 pt-2 border-t border-[#D5A3AE]/35">
              <h4 className="text-xs font-extrabold text-[#6C555C] uppercase tracking-wider">
                Optional Deliverables ({optionalDeliverables.length})
              </h4>
              {optionalDeliverables.map((opt) => {
                const done = completedOptionalDeliverables.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleOptionalDeliverable(opt.id)}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                        : 'bg-white border-[#D5A3AE]/50 hover:border-[#722F45] text-[#2D2226]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 flex-1">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#6C555C]/60 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1">
                        <span className={`text-xs font-semibold block ${done ? 'line-through opacity-80' : ''}`}>
                          {opt.label}
                        </span>
                        <span className="text-[11px] text-[#5A454C] block leading-relaxed">
                          <strong>Expected evidence: </strong>
                          {opt.evidenceHint}
                        </span>
                      </div>
                    </div>
                    <span className={`text-[11px] font-bold shrink-0 ${done ? 'text-emerald-800' : 'text-[#6C555C]'}`}>
                      {done ? 'Completed' : 'Optional'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tool Dock */}
          <section className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#722F45] flex items-center gap-2">
                <Wrench className="w-4 h-4 shrink-0" />
                <span>Project Tool Dock</span>
              </h3>
              <span className="text-[11px] font-semibold text-[#6C555C]">
                Only tools relevant to this project — with usage and expected outputs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {project.toolsAndMaterials.map((tool, idx) => {
                const usageGuide = getToolUsageGuide(project, tool);
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-[#D5A3AE]/50 flex flex-col justify-between gap-2.5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45]">{tool.name}</h4>
                        <span className="text-[11px] font-semibold text-[#5A454C] shrink-0">
                          {tool.isFreeOrOpenSource ? 'Open / Free Option' : 'Check Plan / Tier'}
                        </span>
                      </div>
                      <p className="text-xs text-[#2D2226] leading-relaxed">
                        <strong className="text-[#722F45]">Why useful: </strong>
                        {tool.purpose}
                      </p>
                      <p className="text-xs text-[#2D2226] leading-relaxed">
                        <strong className="text-[#722F45]">How to use: </strong>
                        {usageGuide.howToUse}
                      </p>
                      <p className="text-xs text-[#5A454C] leading-relaxed">
                        <strong className="text-emerald-800">Expected output: </strong>
                        {usageGuide.expectedOutput}
                      </p>
                      <p className="text-[11px] text-[#6C555C] leading-relaxed">
                        <strong>Access note: </strong>
                        {tool.accessNote}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#D5A3AE]/30 space-y-1.5 text-[11px]">
                      <p className="text-[#5A454C]">
                        <strong className="text-[#722F45]">Alternative: </strong>
                        {tool.freeAlternative}
                      </p>
                      {tool.verifiedUrl && (
                        <a
                          href={tool.verifiedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#722F45] hover:underline"
                        >
                          <span>Official Tool Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Safe Datasets & Ethics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-1.5">
                <h4 className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 shrink-0" />
                  <span>Safe Datasets, Sources or Simulation Guide</span>
                </h4>
                <p className="text-xs text-[#2D2226] leading-relaxed">{project.dataAndSourcesGuidance}</p>
              </div>

              <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1.5">
                <h4 className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>Safety, Privacy &amp; Academic Ethics</span>
                </h4>
                <p className="text-xs text-rose-950 leading-relaxed">{project.safetyAndEthicsNote}</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ========================================================== */}
      {/* STUDIO TAB 3: ADAPTIVE REPORT STUDIO                       */}
      {/* ========================================================== */}
      {studioTab === 'report' && (
        <ProjectReportStudio
          project={project}
          reportDrafts={reportDrafts}
          onSaveDrafts={(nextDrafts) => persistUpdate({ reportDrafts: nextDrafts })}
        />
      )}

      {/* ========================================================== */}
      {/* STUDIO TAB 4: ADAPTIVE PRESENTATION & VIVA STUDIO          */}
      {/* ========================================================== */}
      {studioTab === 'presentation' && <ProjectPresentationStudio project={project} />}

      {/* ========================================================== */}
      {/* STUDIO TAB 5: REAL SUBMISSION WORKFLOW                     */}
      {/* ========================================================== */}
      {studioTab === 'submit' && (
        <ProjectSubmissionStudio
          project={project}
          progress={progress}
          onSubmissionSuccess={(updatedProgress) => onSaveProgress(updatedProgress)}
        />
      )}

      {/* Bottom Prev / Next Navigation */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={!prevProject || !onSelectNeighbor}
          onClick={() => prevProject && onSelectNeighbor?.(prevProject.id)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 text-xs font-bold text-[#722F45] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#722F45] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Project</span>
        </button>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2.5 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-bold text-[#2D2226] hover:border-[#722F45] cursor-pointer"
        >
          All Projects
        </button>

        <button
          type="button"
          disabled={!nextProject || !onSelectNeighbor}
          onClick={() => nextProject && onSelectNeighbor?.(nextProject.id)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#722F45] text-white text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#5C2436] cursor-pointer"
        >
          <span>Next Project</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
