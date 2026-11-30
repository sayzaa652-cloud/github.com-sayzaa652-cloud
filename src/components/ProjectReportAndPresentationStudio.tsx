import React, { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  Presentation,
  Mic,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Copy,
  Check,
  Layout,
} from 'lucide-react';
import { IndustryProject } from '../types';
import {
  buildAdaptivePresentationSlides,
  buildAdaptiveReportSections,
  classifyProjectStudioCategory,
} from '../utils/projectStudioHelpers';

interface ProjectReportStudioProps {
  project: IndustryProject;
  reportDrafts: Record<string, string>;
  onSaveDrafts: (nextDrafts: Record<string, string>) => { ok: boolean; error?: string } | void;
}

export const ProjectReportStudio: React.FC<ProjectReportStudioProps> = ({
  project,
  reportDrafts,
  onSaveDrafts,
}) => {
  const category = useMemo(() => classifyProjectStudioCategory(project), [project]);
  const sections = useMemo(() => buildAdaptiveReportSections(project), [project]);
  const [localDrafts, setLocalDrafts] = useState<Record<string, string>>(reportDrafts);
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  useEffect(() => {
    setLocalDrafts(reportDrafts);
    setSaveError(null);
    setSavedToast(null);
    setCopiedNotice(null);
  }, [project.id, reportDrafts]);

  const getSectionValue = (secKey: string, legacyKey?: string): string => {
    if (localDrafts[secKey] !== undefined) return localDrafts[secKey];
    if (legacyKey && localDrafts[legacyKey] !== undefined) return localDrafts[legacyKey];
    return '';
  };

  const completedDraftsCount = sections.filter(
    (s) => getSectionValue(s.key, s.legacyKey).trim().length > 0
  ).length;

  const handleSave = () => {
    setSaveError(null);
    const result = onSaveDrafts(localDrafts);
    if (result && result.ok === false) {
      setSavedToast(null);
      setSaveError(result.error || 'Could not save report notes to storage.');
      return;
    }
    setSavedToast('Report section notes saved locally.');
    window.setTimeout(() => setSavedToast(null), 2000);
  };

  const handleCopyDraftedOutline = async () => {
    const draftedSections = sections
      .map((sec) => ({
        heading: sec.heading,
        content: getSectionValue(sec.key, sec.legacyKey).trim(),
      }))
      .filter((item) => item.content.length > 0);

    if (draftedSections.length === 0) {
      setCopiedNotice('Draft at least one section note first before copying.');
      window.setTimeout(() => setCopiedNotice(null), 2500);
      return;
    }

    const markdown = [
      `# ${project.title}`,
      `Level: ${project.academicLevel} · Specialization: ${project.specialization}`,
      '',
      ...draftedSections.flatMap((s) => [`## ${s.heading}`, s.content, '']),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedNotice(`Copied ${draftedSections.length} drafted section(s) to clipboard.`);
    } catch {
      setCopiedNotice('Clipboard access unavailable in this browser context.');
    }
    window.setTimeout(() => setCopiedNotice(null), 2500);
  };

  const categoryLabel = !project.academicReportOutline.applicable
    ? 'Practical Artifact Documentation (No Thesis Forced)'
    : category === 'software_technical'
    ? 'Software & Technical Build Documentation'
    : category === 'creative_design'
    ? 'Design / Media Case Study Structure'
    : 'Research, Finance & Business Report Structure';

  return (
    <div className="space-y-5">
      <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#722F45]" />
            <h3 className="text-base font-extrabold text-[#722F45]">
              Report &amp; Documentation Studio
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A454C]">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-emerald-800 font-bold">
              {completedDraftsCount}/{sections.length} drafted
            </span>
          </div>
        </div>

        <p className="text-xs text-[#5A454C] leading-relaxed">
          {project.academicReportOutline.note}
        </p>

        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-[11px] text-amber-950">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-800 shrink-0 mt-0.5" />
          <span>
            <strong>Academic Integrity Rule: </strong>
            Draft only from your own real calculations, screenshots, tests, and cited references. PathFinder AI does not invent report findings, data tables, or external sources.
          </span>
        </div>

        {saveError && (
          <p className="text-[11px] font-bold text-rose-800 inline-flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{saveError}</span>
          </p>
        )}

        {savedToast && (
          <p className="text-[11px] font-bold text-emerald-800 inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{savedToast}</span>
          </p>
        )}
      </div>

      <div className="space-y-4">
        {sections.map((sec) => {
          const val = getSectionValue(sec.key, sec.legacyKey);
          const hasContent = val.trim().length > 0;
          return (
            <div
              key={sec.key}
              className={`p-4 sm:p-5 rounded-2xl border space-y-2.5 transition-colors ${
                hasContent ? 'bg-white border-emerald-300' : 'bg-white border-[#D5A3AE]/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45]">{sec.heading}</h4>
                <span
                  className={`text-[11px] font-bold ${
                    hasContent ? 'text-emerald-800' : 'text-[#6C555C]'
                  }`}
                >
                  {hasContent ? 'Drafted' : 'Pending'}
                </span>
              </div>
              <p className="text-xs text-[#2D2226] leading-relaxed">{sec.guidance}</p>
              <div className="p-2.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/40 text-[11px] text-[#5A454C] space-y-1">
                <p className="font-semibold text-[#722F45]">{sec.evidenceGuidance}</p>
                {sec.beginnerTip && (
                  <p className="text-[#2D2226]">
                    <strong className="text-[#722F45]">Beginner Writing Tip: </strong>
                    {sec.beginnerTip}
                  </p>
                )}
                <p className="italic">{sec.evidencePrompt}</p>
              </div>
              <textarea
                rows={3}
                value={val}
                onChange={(e) =>
                  setLocalDrafts((prev) => ({
                    ...prev,
                    [sec.key]: e.target.value,
                  }))
                }
                onBlur={handleSave}
                placeholder={`Draft your actual points, evidence links, or citations for "${sec.heading}"...`}
                className="w-full p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 text-xs text-[#2D2226] focus:outline-none focus:border-[#722F45]"
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyDraftedOutline}
            className="px-4 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 hover:border-[#722F45] text-[#722F45] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedNotice?.startsWith('Copied') ? (
              <Check className="w-3.5 h-3.5 text-emerald-700" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>Copy My Drafted Notes</span>
          </button>
          {copiedNotice && (
            <span className="text-[11px] font-semibold text-[#5A454C]">{copiedNotice}</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer"
        >
          Save All Report Notes
        </button>
      </div>
    </div>
  );
};

interface ProjectPresentationStudioProps {
  project: IndustryProject;
}

export const ProjectPresentationStudio: React.FC<ProjectPresentationStudioProps> = ({
  project,
}) => {
  const { slides, slideDesignTips, speakingTips, vivaQuestions, recommendedTools } = useMemo(
    () => buildAdaptivePresentationSlides(project),
    [project]
  );

  return (
    <div className="space-y-5">
      <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Presentation className="w-4 h-4 text-[#722F45]" />
            <h3 className="text-base font-extrabold text-[#722F45]">
              PowerPoint &amp; Viva Presentation Studio
            </h3>
          </div>
          <span className="text-xs font-semibold text-[#6C555C] tabular-nums">
            {slides.length}-Slide Guide · {project.projectFormat}
          </span>
        </div>
        <p className="text-xs text-[#5A454C] leading-relaxed">
          Learn how to structure, design, and explain a presentation for <strong>{project.title}</strong> ({project.specialization}) using your own verified outputs—without overcrowding slides or fabricating findings.
        </p>
      </div>

      {/* Slide Design & Data Visual Discipline */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5">
        <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45] flex items-center gap-2">
          <Layout className="w-4 h-4 shrink-0" />
          <span>Slide Design, Charts &amp; Screenshot Clarity</span>
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-[#2D2226]">
          {slideDesignTips.map((tip, idx) => (
            <li
              key={idx}
              className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/40 flex items-start gap-2 leading-relaxed"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        {recommendedTools.length > 0 && (
          <div className="pt-2 border-t border-[#D5A3AE]/35 space-y-2">
            <p className="text-[11px] font-bold text-[#722F45]">
              Recommended Slide Tools (Used Externally Outside PathFinder AI):
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
              {recommendedTools.map((tool) => (
                <div
                  key={tool.name}
                  className="p-2.5 rounded-lg bg-[#FAF4EE]/80 border border-[#D5A3AE]/40 text-[#2D2226]"
                >
                  <strong className="text-[#722F45]">{tool.name}: </strong>
                  <span>{tool.reason}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Slide-by-Slide Deck Planner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {slides.map((slide) => (
          <div
            key={slide.slideNumber}
            className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#722F45] text-white text-[10px] font-extrabold tabular-nums">
                Slide {slide.slideNumber}
              </span>
              <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45]">{slide.title}</h4>
            </div>
            <div className="space-y-2 text-xs">
              <p className="text-[#2D2226] leading-relaxed">
                <strong className="text-[#722F45]">What to Include: </strong>
                {slide.whatToPut}
              </p>
              <p className="text-[#5A454C] leading-relaxed">
                <strong className="text-emerald-800">Visuals &amp; Evidence: </strong>
                {slide.visualTip}
              </p>
              <p className="text-[#2D2226] leading-relaxed">
                <strong className="text-sky-900">How to Explain It: </strong>
                {slide.howToExplain}
              </p>
              <p className="text-rose-900 bg-rose-50/70 border border-rose-200 px-2.5 py-1.5 rounded-lg text-[11px]">
                <strong>What to Avoid: </strong>
                {slide.avoidTip}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Speaking Tips + Project-Specific Viva & Portfolio Guidance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-3">
          <h4 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
            <Mic className="w-4 h-4" />
            <span>Delivery &amp; Portfolio Guidance</span>
          </h4>
          <ul className="space-y-2 text-xs text-[#2D2226]">
            {speakingTips.map((tip, i) => (
              <li key={`st_${i}`} className="flex items-start gap-2 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#722F45] shrink-0 mt-1.5" />
                <span>{tip}</span>
              </li>
            ))}
            {project.presentationAndPortfolioGuidance.map((tip, i) => (
              <li key={`pg_${i}`} className="flex items-start gap-2 leading-relaxed">
                <Sparkles className="w-3.5 h-3.5 text-[#722F45] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-3">
          <h4 className="text-sm font-extrabold text-[#722F45] flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Viva / Q&amp;A Preparation Prompts</span>
          </h4>
          <ul className="space-y-2.5 text-xs text-[#2D2226]">
            {vivaQuestions.map((q, idx) => (
              <li
                key={idx}
                className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/45 leading-relaxed"
              >
                <strong className="text-[#722F45]">Q{idx + 1}: </strong>
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
