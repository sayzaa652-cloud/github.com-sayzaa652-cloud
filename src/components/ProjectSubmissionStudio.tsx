import React, { useEffect, useMemo, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Eye,
  Clock,
  ShieldCheck,
  Info,
  Loader2,
  Bot,
  ListChecks,
} from 'lucide-react';
import {
  IndustryProject,
  ProjectProgressRecord,
  ProjectSubmissionEvidence,
} from '../types';
import { storageService } from '../services/storageService';
import {
  buildProjectSelfCheckItems,
  classifyProjectStudioCategory,
  getProjectSubmissionRequirements,
} from '../utils/projectStudioHelpers';

interface ProjectSubmissionStudioProps {
  project: IndustryProject;
  progress?: ProjectProgressRecord;
  onSubmissionSuccess: (updatedProgress: ProjectProgressRecord) => void;
}

function isValidHttpUrl(val: string): boolean {
  if (!val.trim()) return true;
  try {
    const parsed = new URL(val.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export const ProjectSubmissionStudio: React.FC<ProjectSubmissionStudioProps> = ({
  project,
  progress,
  onSubmissionSuccess,
}) => {
  const category = useMemo(() => classifyProjectStudioCategory(project), [project]);
  const submissionRequirements = useMemo(
    () => getProjectSubmissionRequirements(project),
    [project]
  );
  const selfCheckItems = useMemo(() => buildProjectSelfCheckItems(project), [project]);
  const prevEv = progress?.submissionEvidence;

  const [repoUrl, setRepoUrl] = useState(prevEv?.repoUrl ?? '');
  const [demoUrl, setDemoUrl] = useState(prevEv?.demoUrl ?? '');
  const [workbookOrDatasetUrl, setWorkbookOrDatasetUrl] = useState(
    prevEv?.workbookOrDatasetUrl ?? ''
  );
  const [reportUrl, setReportUrl] = useState(prevEv?.reportUrl ?? '');
  const [presentationUrl, setPresentationUrl] = useState(prevEv?.presentationUrl ?? '');
  const [studentExplanation, setStudentExplanation] = useState(
    prevEv?.studentExplanation ?? ''
  );
  const [testingOrVerificationNotes, setTestingOrVerificationNotes] = useState(
    prevEv?.testingOrVerificationNotes ?? ''
  );
  const [dataSourcesAndCitations, setDataSourcesAndCitations] = useState(
    prevEv?.dataSourcesAndCitations ?? ''
  );
  const [screenshotNotes, setScreenshotNotes] = useState(prevEv?.screenshotNotes ?? '');

  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const ev = progress?.submissionEvidence;
    setRepoUrl(ev?.repoUrl ?? '');
    setDemoUrl(ev?.demoUrl ?? '');
    setWorkbookOrDatasetUrl(ev?.workbookOrDatasetUrl ?? '');
    setReportUrl(ev?.reportUrl ?? '');
    setPresentationUrl(ev?.presentationUrl ?? '');
    setStudentExplanation(ev?.studentExplanation ?? '');
    setTestingOrVerificationNotes(ev?.testingOrVerificationNotes ?? '');
    setDataSourcesAndCitations(ev?.dataSourcesAndCitations ?? '');
    setScreenshotNotes(ev?.screenshotNotes ?? '');
    setShowPreview(false);
    setErrorMsg(null);
    setSuccessMsg(null);
  }, [project.id]);

  const completedSteps = progress?.completedStepNumbers ?? [];
  const completedDeliverables = progress?.completedDeliverables ?? [];
  const checkedRubricIds = progress?.checkedRubricIds ?? [];
  const selfCheckIds = progress?.selfCheckIds ?? [];
  const history = progress?.submissionsHistory ?? [];
  const isSubmitted = progress?.submissionStatus === 'submitted';

  const validateEvidence = (): { valid: boolean; message?: string } => {
    const urls = [
      { label: 'Repository / Portfolio URL', value: repoUrl },
      { label: 'Live Demo / Prototype URL', value: demoUrl },
      { label: 'Workbook / Dashboard URL', value: workbookOrDatasetUrl },
      { label: 'Report / Document URL', value: reportUrl },
      { label: 'Presentation Slides URL', value: presentationUrl },
    ];
    for (const u of urls) {
      if (u.value.trim() && !isValidHttpUrl(u.value)) {
        return {
          valid: false,
          message: `${u.label} must start with https:// or http://`,
        };
      }
    }

    if (studentExplanation.trim().length < 20) {
      return {
        valid: false,
        message:
          'Please write a clear explanation (at least 20 characters) summarizing your completed work and outcomes.',
      };
    }

    const hasAnyLink = Boolean(
      repoUrl.trim() ||
        demoUrl.trim() ||
        workbookOrDatasetUrl.trim() ||
        reportUrl.trim() ||
        presentationUrl.trim()
    );

    if (
      !hasAnyLink &&
      testingOrVerificationNotes.trim().length < 20 &&
      screenshotNotes.trim().length < 20
    ) {
      return {
        valid: false,
        message:
          'Attach at least one hosted evidence link (GitHub, Drive, Figma, Slides, Workbook) or detailed verification/screenshot notes (min 20 characters).',
      };
    }

    return { valid: true };
  };

  const handlePreview = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const check = validateEvidence();
    if (!check.valid) {
      setErrorMsg(check.message || 'Please complete the required evidence fields.');
      return;
    }
    setShowPreview(true);
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const check = validateEvidence();
    if (!check.valid) {
      setErrorMsg(check.message || 'Please complete the required evidence fields.');
      return;
    }

    const evidence: ProjectSubmissionEvidence = {
      repoUrl: repoUrl.trim() || undefined,
      demoUrl: demoUrl.trim() || undefined,
      workbookOrDatasetUrl: workbookOrDatasetUrl.trim() || undefined,
      reportUrl: reportUrl.trim() || undefined,
      presentationUrl: presentationUrl.trim() || undefined,
      studentExplanation: studentExplanation.trim(),
      testingOrVerificationNotes: testingOrVerificationNotes.trim() || undefined,
      dataSourcesAndCitations: dataSourcesAndCitations.trim() || undefined,
      screenshotNotes: screenshotNotes.trim() || undefined,
    };

    setIsSubmitting(true);
    try {
      const result = await storageService.submitProjectToStudio({
        project,
        progress,
        evidence,
      });
      if (!result.ok || !result.updatedProgress) {
        setErrorMsg(result.error || 'Unable to submit project evidence right now.');
        return;
      }
      setShowPreview(false);
      onSubmissionSuccess(result.updatedProgress);
      setSuccessMsg(
        `Submission v${result.submission?.submissionVersion ?? 1} saved cleanly. Status: Submitted — Awaiting Future Review Integration.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Submission Honesty & Status Banner */}
      <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Send className="w-4 h-4 text-[#722F45]" />
            <h3 className="text-base font-extrabold text-[#722F45]">
              Submit Project Evidence
            </h3>
          </div>
          <span
            className={`text-xs font-bold inline-flex items-center gap-1.5 ${
              isSubmitted ? 'text-emerald-800' : 'text-[#6C555C]'
            }`}
          >
            {isSubmitted ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>
                  Submitted (v{progress?.submissionVersion ?? 1}) — Awaiting Future Review Integration
                </span>
              </>
            ) : (
              <span>Not Submitted</span>
            )}
          </span>
        </div>

        {/* Project-Specific Submission Requirements */}
        <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
              <ListChecks className="w-3.5 h-3.5" />
              <span>Expected Evidence for {submissionRequirements.categoryLabel}</span>
            </h4>
            <span className="text-[11px] font-semibold text-[#6C555C]">
              Project ID: {project.id}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
            {submissionRequirements.evidenceChecklist.map((req, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/35 space-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[#2D2226]">{req.label}</strong>
                  <span
                    className={`font-bold ${
                      req.level === 'Expected' ? 'text-[#722F45]' : 'text-[#6C555C]'
                    }`}
                  >
                    {req.level}
                  </span>
                </div>
                <p className="text-[#5A454C] leading-relaxed">{req.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/50 flex items-start gap-2.5 text-xs text-[#5A454C]">
          <Info className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="leading-relaxed">
              <strong className="text-[#722F45]">Hosted Links &amp; Structured Evidence (No Direct Binary Upload): </strong>
              This environment stores structured evidence links (GitHub, Google Drive, OneDrive, Figma, PowerPoint/Slides) and written verification notes rather than raw binary file attachments.
            </p>
            <p className="text-[11px] text-[#6C555C]">
              Submitting records your versioned entry in the backend store and Submission Vault without fabricating grades, scores, or automated approvals.
            </p>
          </div>
        </div>

        {/* Readiness Snapshot */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs tabular-nums">
          <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/45">
            <span className="text-[11px] font-semibold text-[#6C555C] block">
              Build Steps Completed
            </span>
            <strong className="text-[#722F45] font-extrabold">
              {completedSteps.length}/{project.stepByStepInstructions.length}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/45">
            <span className="text-[11px] font-semibold text-[#6C555C] block">
              Deliverables Completed
            </span>
            <strong className="text-[#722F45] font-extrabold">
              {completedDeliverables.length}/{project.deliverables.length}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/45">
            <span className="text-[11px] font-semibold text-[#6C555C] block">
              Rubric Criteria Checked
            </span>
            <strong className="text-[#722F45] font-extrabold">
              {checkedRubricIds.length}/{project.evaluationChecklist.length}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/45">
            <span className="text-[11px] font-semibold text-[#6C555C] block">
              Pre-Submit Self-Checks
            </span>
            <strong className="text-[#722F45] font-extrabold">
              {selfCheckIds.length}/{selfCheckItems.length}
            </strong>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-900">
          <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-950 font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Evidence Form */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {category === 'software_technical' && (
            <>
              <div>
                <label htmlFor="sub-repo-url" className="text-xs font-bold text-[#722F45] block mb-1">
                  GitHub / Code Repository URL (https://)
                </label>
                <input
                  id="sub-repo-url"
                  type="url"
                  placeholder="https://github.com/username/project-repo"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
                />
              </div>
              <div>
                <label htmlFor="sub-demo-url" className="text-xs font-bold text-[#722F45] block mb-1">
                  Live Demo / Deployed App URL (Optional)
                </label>
                <input
                  id="sub-demo-url"
                  type="url"
                  placeholder="https://your-demo-app.example.com"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
                />
              </div>
            </>
          )}

          {category === 'creative_design' && (
            <>
              <div>
                <label htmlFor="sub-demo-url" className="text-xs font-bold text-[#722F45] block mb-1">
                  Figma / Prototype / Portfolio URL (https://)
                </label>
                <input
                  id="sub-demo-url"
                  type="url"
                  placeholder="https://www.figma.com/file/..."
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
                />
              </div>
              <div>
                <label htmlFor="sub-repo-url" className="text-xs font-bold text-[#722F45] block mb-1">
                  Case Study / Supporting Files URL (Optional)
                </label>
                <input
                  id="sub-repo-url"
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
                />
              </div>
            </>
          )}

          {category === 'research_business' && (
            <>
              <div>
                <label htmlFor="sub-workbook-url" className="text-xs font-bold text-[#722F45] block mb-1">
                  Workbook / Dashboard / Dataset Link (Excel, Sheets, Power BI, Drive)
                </label>
                <input
                  id="sub-workbook-url"
                  type="url"
                  placeholder="https://drive.google.com/... or OneDrive link"
                  value={workbookOrDatasetUrl}
                  onChange={(e) => setWorkbookOrDatasetUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
                />
              </div>
              <div>
                <label htmlFor="sub-repo-url" className="text-xs font-bold text-[#722F45] block mb-1">
                  Supporting Code / Repo URL (Optional)
                </label>
                <input
                  id="sub-repo-url"
                  type="url"
                  placeholder="https://github.com/..."
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="sub-report-url" className="text-xs font-bold text-[#722F45] block mb-1">
              Project Report / Documentation URL (Drive, Docs, Notion, PDF Link)
            </label>
            <input
              id="sub-report-url"
              type="url"
              placeholder="https://docs.google.com/..."
              value={reportUrl}
              onChange={(e) => setReportUrl(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
            />
          </div>

          <div>
            <label htmlFor="sub-slides-url" className="text-xs font-bold text-[#722F45] block mb-1">
              Presentation Slides URL (PowerPoint / Google Slides / Canva)
            </label>
            <input
              id="sub-slides-url"
              type="url"
              placeholder="https://docs.google.com/presentation/..."
              value={presentationUrl}
              onChange={(e) => setPresentationUrl(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sub-explanation" className="text-xs font-bold text-[#722F45] block mb-1">
            Student Project Explanation &amp; Key Outcomes * (min 20 characters)
          </label>
          <textarea
            id="sub-explanation"
            rows={4}
            placeholder="Summarize what you built or analyzed, the main deliverable produced, and what you verified..."
            value={studentExplanation}
            onChange={(e) => setStudentExplanation(e.target.value)}
            className="w-full p-3 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="sub-testing-notes" className="text-xs font-bold text-[#722F45] block mb-1">
              Testing / Verification / Accuracy Checks
            </label>
            <textarea
              id="sub-testing-notes"
              rows={3}
              placeholder="List formula audits, test cases passed, edge cases checked, or peer feedback..."
              value={testingOrVerificationNotes}
              onChange={(e) => setTestingOrVerificationNotes(e.target.value)}
              className="w-full p-3 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
            />
          </div>
          <div>
            <label htmlFor="sub-citations" className="text-xs font-bold text-[#722F45] block mb-1">
              Data Sources &amp; Citations
            </label>
            <textarea
              id="sub-citations"
              rows={3}
              placeholder="List public datasets, annual reports, statutes, or simulated sample assumptions used..."
              value={dataSourcesAndCitations}
              onChange={(e) => setDataSourcesAndCitations(e.target.value)}
              className="w-full p-3 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sub-screenshots" className="text-xs font-bold text-[#722F45] block mb-1">
            Screenshot / Output Evidence Summary (Optional)
          </label>
          <input
            id="sub-screenshots"
            type="text"
            placeholder="e.g. Verified login flow, PivotTable reconciliation, and 6-slide summary deck"
            value={screenshotNotes}
            onChange={(e) => setScreenshotNotes(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-[#D5A3AE]/70 rounded-xl bg-[#FAF4EE]"
          />
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#722F45]/40 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-[#722F45] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Review Submission Before Saving (v{(progress?.submissionVersion ?? 0) + 1})</span>
              </span>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="text-[11px] font-bold text-[#6C555C] underline cursor-pointer"
              >
                Edit Fields
              </button>
            </div>
            <p className="text-[#2D2226]">
              <strong>Project:</strong> {project.title} ({project.id}) · {project.academicLevel} · {project.specialization}
            </p>
            <p className="text-[#2D2226]">
              <strong>Explanation:</strong> {studentExplanation}
            </p>
            {testingOrVerificationNotes.trim() && (
              <p className="text-[#5A454C]">
                <strong>Verification Notes:</strong> {testingOrVerificationNotes}
              </p>
            )}
            {dataSourcesAndCitations.trim() && (
              <p className="text-[#5A454C]">
                <strong>Data Sources &amp; Citations:</strong> {dataSourcesAndCitations}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Repo', url: repoUrl },
                { label: 'Demo', url: demoUrl },
                { label: 'Workbook', url: workbookOrDatasetUrl },
                { label: 'Report', url: reportUrl },
                { label: 'Slides', url: presentationUrl },
              ]
                .filter((item) => item.url.trim())
                .map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-[#D5A3AE]/60 text-[#722F45] font-bold hover:underline"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={handlePreview}
            className="px-4 py-2.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/70 hover:border-[#722F45] text-[#722F45] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Review Before Submit</span>
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            <span>
              {isSubmitting
                ? 'Saving Submission...'
                : isSubmitted
                ? `Submit New Version (v${(progress?.submissionVersion ?? 1) + 1})`
                : 'Confirm & Submit Project'}
            </span>
          </button>
        </div>
      </div>

      {/* Future PathFinder AI Project Review Agent Readiness Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-extrabold text-[#722F45] flex items-center gap-1.5">
            <Bot className="w-4 h-4 shrink-0" />
            <span>Future AI Project Review Agent Status</span>
          </h4>
          <span className="font-bold text-[#5A454C]">
            {isSubmitted ? 'Submitted — Awaiting Future Review Integration' : 'Not Connected / Not Submitted'}
          </span>
        </div>
        <p className="text-[#5A454C] leading-relaxed">
          Automated AI project review is not connected yet. Your submission already packages the structured fields needed for future review integration: student client reference, project ID ({project.id}), academic level ({project.academicLevel}), stream &amp; specialization, milestone/deliverable counts, rubric criteria, and your submitted evidence links &amp; explanation.
        </p>
      </div>

      {/* Saved Submission Versions for this Project */}
      {history.length > 0 && (
        <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-3">
          <h4 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Saved Submission Versions ({history.length})</span>
          </h4>
          <div className="space-y-2.5">
            {history.map((sub) => (
              <div
                key={sub.submissionId}
                className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-1.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold text-[#722F45] tabular-nums">
                    Version {sub.submissionVersion} · {new Date(sub.submittedAt).toLocaleString()}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-800">
                    Submitted — Awaiting Future Review Integration
                  </span>
                </div>
                <p className="text-[#2D2226] leading-relaxed">{sub.evidence.studentExplanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
