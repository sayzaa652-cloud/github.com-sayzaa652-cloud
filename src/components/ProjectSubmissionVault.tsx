import React from 'react';
import {
  Archive,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Clock,
  FolderGit2,
  AlertCircle,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import {
  IndustryProject,
  ProjectProgressRecord,
  ProjectStudioSubmissionRecord,
} from '../types';
import {
  WORK_STATUS_META,
  getEffectiveWorkStatus,
} from '../utils/projectStudioHelpers';

interface ProjectSubmissionVaultProps {
  projects: IndustryProject[];
  projectsProgress: Record<string, ProjectProgressRecord>;
  serverSubmissions: ProjectStudioSubmissionRecord[];
  isLoading?: boolean;
  loadError?: string | null;
  onRetryLoad?: () => void;
  onOpenProject: (projectId: string) => void;
}

export const ProjectSubmissionVault: React.FC<ProjectSubmissionVaultProps> = ({
  projects,
  projectsProgress,
  serverSubmissions,
  isLoading = false,
  loadError = null,
  onRetryLoad,
  onOpenProject,
}) => {
  // Merge local saved submission histories and backend submission store cleanly by submissionId
  const combinedSubmissions = React.useMemo(() => {
    const byId = new Map<string, ProjectStudioSubmissionRecord>();
    serverSubmissions.forEach((s) => {
      if (s?.submissionId) byId.set(s.submissionId, s);
    });
    Object.values(projectsProgress).forEach((rec) => {
      (rec.submissionsHistory ?? []).forEach((s) => {
        if (s?.submissionId && !byId.has(s.submissionId)) {
          byId.set(s.submissionId, s);
        }
      });
    });
    return Array.from(byId.values()).sort((a, b) =>
      b.submittedAt.localeCompare(a.submittedAt)
    );
  }, [projectsProgress, serverSubmissions]);

  const projectMap = React.useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects]
  );

  return (
    <div className="space-y-4">
      <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-extrabold text-[#722F45] flex items-center gap-2">
            <Archive className="w-4 h-4" />
            <span>Submission Vault ({combinedSubmissions.length})</span>
          </h3>
          <span className="text-[11px] font-semibold text-[#6C555C]">
            Versioned records ready for future PathFinder AI review integration
          </span>
        </div>
        <p className="text-xs text-[#5A454C]">
          Only projects you actually submitted appear here. Work completion remains strictly separate until you submit structured evidence.
        </p>
      </div>

      {isLoading && (
        <div className="p-6 rounded-2xl bg-white border border-[#D5A3AE]/60 flex items-center justify-center gap-2.5 text-xs font-semibold text-[#722F45]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Loading saved project submissions...</span>
        </div>
      )}

      {loadError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex flex-wrap items-center justify-between gap-3 text-xs text-rose-900">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
            <span>
              <strong>Could not sync server submissions: </strong>
              {loadError}
            </span>
          </div>
          {onRetryLoad && (
            <button
              type="button"
              onClick={onRetryLoad}
              className="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-900 font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-rose-100"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          )}
        </div>
      )}

      {!isLoading && combinedSubmissions.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#FAF4EE] border border-dashed border-[#D5A3AE] text-center space-y-2">
          <FolderGit2 className="w-8 h-8 text-[#722F45]/70 mx-auto" />
          <h4 className="text-sm font-bold text-[#722F45]">No Project Submissions Yet</h4>
          <p className="text-xs text-[#6C555C] max-w-md mx-auto">
            Open any project workspace, complete your deliverables, and use the Submit Evidence tab to save a versioned submission record.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {combinedSubmissions.map((sub) => {
            const proj = projectMap.get(sub.projectId);
            const prog = projectsProgress[sub.projectId];
            const workStatus = getEffectiveWorkStatus(prog);
            const workMeta = WORK_STATUS_META[workStatus];
            const links = [
              { label: 'Repository', url: sub.evidence.repoUrl },
              { label: 'Live Demo', url: sub.evidence.demoUrl },
              { label: 'Workbook', url: sub.evidence.workbookOrDatasetUrl },
              { label: 'Report', url: sub.evidence.reportUrl },
              { label: 'Slides', url: sub.evidence.presentationUrl },
            ].filter((l) => Boolean(l.url));

            return (
              <div
                key={sub.submissionId}
                className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-3 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#5A454C] tabular-nums">
                      <span className="font-bold text-[#722F45]">{sub.projectId}</span>
                      <span aria-hidden="true">·</span>
                      <span>Version {sub.submissionVersion}</span>
                      <span aria-hidden="true">·</span>
                      <span>Work: {workMeta.label}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-800 font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Submitted — Awaiting Future Review Integration
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#722F45]">
                      {proj?.title || sub.projectTitle}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#6C555C] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        Submitted {new Date(sub.submittedAt).toLocaleString()}
                      </span>
                      {sub.milestoneProgress && (
                        <span>
                          Snapshot: {sub.milestoneProgress.completedSteps.length}/{sub.milestoneProgress.totalSteps} steps ·{' '}
                          {sub.milestoneProgress.completedDeliverables.length} deliverables ·{' '}
                          {sub.milestoneProgress.checkedRubricIds.length} rubric checks
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(sub.projectId)}
                    className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <span>Open Workspace</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-[#2D2226] leading-relaxed bg-[#FAF4EE] p-3 rounded-xl border border-[#D5A3AE]/40">
                  {sub.evidence.studentExplanation}
                </p>

                {(sub.evidence.testingOrVerificationNotes ||
                  sub.evidence.dataSourcesAndCitations ||
                  sub.evidence.screenshotNotes) && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-[#5A454C]">
                    {sub.evidence.testingOrVerificationNotes && (
                      <div className="p-2.5 rounded-lg bg-[#FAF4EE]/60 border border-[#D5A3AE]/30">
                        <strong className="text-[#722F45] block">Verification Notes</strong>
                        <span>{sub.evidence.testingOrVerificationNotes}</span>
                      </div>
                    )}
                    {sub.evidence.dataSourcesAndCitations && (
                      <div className="p-2.5 rounded-lg bg-[#FAF4EE]/60 border border-[#D5A3AE]/30">
                        <strong className="text-[#722F45] block">Data Sources &amp; Citations</strong>
                        <span>{sub.evidence.dataSourcesAndCitations}</span>
                      </div>
                    )}
                    {sub.evidence.screenshotNotes && (
                      <div className="p-2.5 rounded-lg bg-[#FAF4EE]/60 border border-[#D5A3AE]/30">
                        <strong className="text-[#722F45] block">Output Screenshots Summary</strong>
                        <span>{sub.evidence.screenshotNotes}</span>
                      </div>
                    )}
                  </div>
                )}

                {links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/60 text-[11px] font-bold text-[#722F45] hover:underline"
                      >
                        <span>{l.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
