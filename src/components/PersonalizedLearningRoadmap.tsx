import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Circle,
  Compass,
  FolderKanban,
  GraduationCap,
  Layers,
  Lock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Target,
  Volume2,
  Wrench
} from 'lucide-react';
import { AssessmentResult, StudentProfile } from '../types';
import {
  CareerRoadmapProgressState,
  RoadmapSkillNode,
  StudentStageLevel
} from '../types/careerRoadmapTypes';
import {
  ALL_CAREER_PATHWAYS,
  CAREER_CATEGORIES,
  getCareerPathwayById,
  getConditionalProgression,
  getPathwayStorageKey,
  normalizeSavedCareerSelection,
  resolveCareerAndSpecFromProfile,
  resolveSpecializationAwarePathway,
  resolveStageLevelFromProfile
} from '../data/roadmap';
import { storageService } from '../services/storageService';
import { useSpeechReader } from '../utils/speechReader';
import { CareerSelectorPanel } from './CareerSelectorPanel';
import { RoadmapNodeDetailModal } from './RoadmapNodeDetailModal';

interface PersonalizedLearningRoadmapProps {
  profile: StudentProfile | null;
  assessmentResults: AssessmentResult[];
  onExploreCourses: () => void;
  onLaunchAssessment: (specialization: string) => void;
}

const STAGE_LEVEL_OPTIONS: Array<{ id: StudentStageLevel; label: string }> = [
  { id: 'intermediate', label: 'Class 11–12 / Pre-Degree' },
  { id: 'undergraduate', label: 'Undergraduate / Diploma' },
  { id: 'graduate', label: 'Graduate / PG / Job-Ready' }
];

function buildInitialProgress(profile: StudentProfile | null): CareerRoadmapProgressState {
  const saved = storageService.getCareerRoadmapProgress();
  if (saved) {
    const normalized = normalizeSavedCareerSelection(
      saved.selectedCareerId,
      saved.selectedSpecializationByCareer?.[saved.selectedCareerId]
    );
    const nextSpecMap = { ...(saved.selectedSpecializationByCareer || {}) };
    if (normalized.specializationId && !nextSpecMap[normalized.careerId]) {
      nextSpecMap[normalized.careerId] = normalized.specializationId;
    }
    return {
      ...saved,
      selectedCareerId: normalized.careerId,
      selectedSpecializationByCareer: nextSpecMap
    };
  }

  const resolved = resolveCareerAndSpecFromProfile(profile);
  return {
    selectedCareerId: resolved.careerId,
    selectedSpecializationByCareer: resolved.specializationId
      ? { [resolved.careerId]: resolved.specializationId }
      : {},
    studentStageLevel: resolveStageLevelFromProfile(profile),
    completedNodesByCareer: {},
    completedProjectsByCareer: {},
    notesByNode: {}
  };
}

export const PersonalizedLearningRoadmap: React.FC<PersonalizedLearningRoadmapProps> = ({
  profile,
  onExploreCourses,
  onLaunchAssessment
}) => {
  const [progress, setProgress] = useState<CareerRoadmapProgressState>(() =>
    buildInitialProgress(profile)
  );
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [activeBottomTab, setActiveBottomTab] = useState<'roadmap' | 'projects' | 'job'>('roadmap');
  const projectsSectionRef = useRef<HTMLDivElement | null>(null);
  const speech = useSpeechReader();

  // Persist progress cleanly
  useEffect(() => {
    storageService.saveCareerRoadmapProgress(progress);
  }, [progress]);

  const basePathway = useMemo(
    () => getCareerPathwayById(progress.selectedCareerId),
    [progress.selectedCareerId]
  );

  const selectedSpecId =
    progress.selectedSpecializationByCareer?.[basePathway.id] || '';

  const { pathway, activeSpecialization } = useMemo(
    () => resolveSpecializationAwarePathway(basePathway, selectedSpecId),
    [basePathway, selectedSpecId]
  );

  const storageKey = getPathwayStorageKey(pathway.id, selectedSpecId);
  const completedNodeIds = useMemo(
    () => progress.completedNodesByCareer[storageKey] || [],
    [progress.completedNodesByCareer, storageKey]
  );
  const completedProjectIds = useMemo(
    () => progress.completedProjectsByCareer[storageKey] || [],
    [progress.completedProjectsByCareer, storageKey]
  );

  const progression = useMemo(
    () => getConditionalProgression(pathway, completedNodeIds, progress.studentStageLevel),
    [pathway, completedNodeIds, progress.studentStageLevel]
  );

  const activeNode = useMemo(
    () => (activeNodeId ? pathway.nodes.find((n) => n.id === activeNodeId) || null : null),
    [pathway.nodes, activeNodeId]
  );

  const handleSelectCareer = (careerId: string) => {
    speech.stop();
    setActiveNodeId(null);
    setActiveBottomTab('roadmap');
    setProgress((prev) => ({
      ...prev,
      selectedCareerId: careerId
    }));
  };

  const handleSelectSpecialization = (specId: string) => {
    speech.stop();
    setActiveNodeId(null);
    setProgress((prev) => ({
      ...prev,
      selectedSpecializationByCareer: {
        ...(prev.selectedSpecializationByCareer || {}),
        [pathway.id]: specId
      }
    }));
  };

  const handleToggleNodeComplete = (nodeId: string) => {
    setProgress((prev) => {
      const currentList = prev.completedNodesByCareer[storageKey] || [];
      const exists = currentList.includes(nodeId);
      const updatedList = exists
        ? currentList.filter((id) => id !== nodeId)
        : [...currentList, nodeId];
      return {
        ...prev,
        completedNodesByCareer: {
          ...prev.completedNodesByCareer,
          [storageKey]: updatedList
        }
      };
    });
  };

  const handleToggleProjectComplete = (projectId: string) => {
    setProgress((prev) => {
      const currentList = prev.completedProjectsByCareer[storageKey] || [];
      const exists = currentList.includes(projectId);
      const updatedList = exists
        ? currentList.filter((id) => id !== projectId)
        : [...currentList, projectId];
      return {
        ...prev,
        completedProjectsByCareer: {
          ...prev.completedProjectsByCareer,
          [storageKey]: updatedList
        }
      };
    });
  };

  const handleSaveNote = (nodeId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notesByNode: {
        ...prev.notesByNode,
        [`${storageKey}::${nodeId}`]: note
      }
    }));
  };

  const handleResetActivePath = () => {
    speech.stop();
    setProgress((prev) => ({
      ...prev,
      completedNodesByCareer: {
        ...prev.completedNodesByCareer,
        [storageKey]: []
      },
      completedProjectsByCareer: {
        ...prev.completedProjectsByCareer,
        [storageKey]: []
      }
    }));
  };

  const handlePlayOverview = () => {
    const study = pathway.whatToStudy;
    const roleName = activeSpecialization
      ? `${pathway.title}, specialization in ${activeSpecialization.title}`
      : pathway.title;
    const text = [
      `Career overview for ${roleName}.`,
      pathway.about.whatIsIt,
      `What professionals do: ${pathway.about.whatProfessionalsDo}`,
      study
        ? `What to study. Required qualifications: ${study.requiredQualifications.join('. ')}. Recommended study: ${study.recommendedStudy.join('. ')}.`
        : '',
      study?.nonQualificationWarning || ''
    ]
      .filter(Boolean)
      .join(' ');
    speech.play(`overview::${storageKey}`, text);
  };

  const handlePlayStep = (node: RoadmapSkillNode) => {
    const toolsText = (node.toolsWithPurpose || [])
      .map((t) => `${t.name}, used to ${t.purpose}`)
      .join('. ');
    const text = [
      `Step: ${node.title}.`,
      `What you will learn: ${node.aboutSkill}`,
      `Why it matters: ${node.whyItMatters}`,
      toolsText ? `Tools to use: ${toolsText}.` : '',
      `Practice activity: ${node.practicalActivity.title}.`,
      `Expected proof: ${node.expectedResultProof || node.practicalActivity.outcome}.`,
      node.whatToLearnNext ? `What to learn next: ${node.whatToLearnNext}.` : ''
    ]
      .filter(Boolean)
      .join(' ');
    speech.play(`step::${storageKey}::${node.id}`, text);
  };

  const isOverviewSpeaking = speech.activeId === `overview::${storageKey}` && speech.status !== 'idle';
  const study = pathway.whatToStudy;
  const stageStudyTip = study?.countryAndLevelNotes[progress.studentStageLevel];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <header className="bg-gradient-to-br from-[#FFFDFB] to-[#FAF4EE] border border-[#DFCEBE] rounded-3xl p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#722F45]">
              <Compass className="w-4 h-4" />
              <span>Interactive Career Journey Roadmap</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#392337] font-serif-accent">
              {pathway.title}
              {activeSpecialization ? ` · ${activeSpecialization.title}` : ''}
            </h1>
            <p className="text-sm text-[#4A3848] max-w-3xl leading-relaxed">
              {activeSpecialization ? activeSpecialization.summary : pathway.tagline}
            </p>
          </div>

          {/* Stage Selector + Progress Summary */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <div className="flex flex-wrap gap-1.5 bg-[#FAF4EE] p-1 rounded-xl border border-[#DFCEBE]">
              {STAGE_LEVEL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setProgress((prev) => ({ ...prev, studentStageLevel: opt.id }))
                  }
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    progress.studentStageLevel === opt.id
                      ? 'bg-[#722F45] text-white'
                      : 'text-[#4A3848] hover:text-[#392337]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 bg-white border border-[#DFCEBE] rounded-2xl px-4 py-2.5">
              <div className="min-w-[140px]">
                <div className="flex items-center justify-between text-xs font-semibold text-[#392337] mb-1">
                  <span>Roadmap Progress</span>
                  <span className="text-[#722F45]">
                    {progression.completedCount}/{progression.totalCount} ({progression.progressPercent}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#EFE4D8] overflow-hidden">
                  <div
                    className="h-full bg-[#722F45] transition-all duration-300"
                    style={{ width: `${progression.progressPercent}%` }}
                  />
                </div>
              </div>
              {progression.completedCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetActivePath}
                  title="Reset progress for this pathway"
                  className="p-2 rounded-xl border border-[#DFCEBE] text-[#5E4A5C] hover:text-[#722F45] hover:border-[#722F45] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Listen to Overview Audio Bar */}
        <div className="mt-4 pt-4 border-t border-[#DFCEBE]/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {!isOverviewSpeaking ? (
              <button
                type="button"
                onClick={handlePlayOverview}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-[#722F45]/35 text-[#722F45] hover:bg-[#722F45] hover:text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Listen to overview</span>
              </button>
            ) : (
              <>
                {speech.status === 'playing' ? (
                  <button
                    type="button"
                    onClick={speech.pause}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={speech.resume}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={speech.stop}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-[#DFCEBE] text-[#392337] hover:bg-[#FAF4EE] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Square className="w-3 h-3" />
                  <span>Stop</span>
                </button>
                <span className="text-xs font-semibold text-[#722F45]">
                  {speech.status === 'playing' ? 'Reading overview aloud...' : 'Overview audio paused'}
                </span>
              </>
            )}
          </div>

          {(!speech.isSupported || speech.errorNotice) && (
            <p className="text-xs text-[#6B5768]">
              {speech.errorNotice ||
                'Voice read-aloud is not supported in this browser; all profession details remain readable below.'}
            </p>
          )}
        </div>
      </header>

      {/* Searchable, Categorized Profession & Specialization Selector */}
      <CareerSelectorPanel
        pathways={ALL_CAREER_PATHWAYS}
        categories={CAREER_CATEGORIES}
        selectedCareerId={pathway.id}
        selectedSpecializationId={selectedSpecId}
        specializations={pathway.specializations || []}
        onSelectCareer={handleSelectCareer}
        onSelectSpecialization={handleSelectSpecialization}
      />

      {/* Medical / Regulated Practice Warning Banner (when present) */}
      {study?.nonQualificationWarning && (
        <div
          role="alert"
          className="rounded-2xl bg-amber-50 border border-amber-300 p-4 sm:p-5 flex items-start gap-3 text-amber-950"
        >
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm leading-relaxed">
            <p className="font-bold">Educational Guidance Notice — Not a Clinical License</p>
            <p>{study.nonQualificationWarning}</p>
          </div>
        </div>
      )}

      {/* SECTION 1: ABOUT THE PROFESSION */}
      <section className="bg-[#FFFDFB] border border-[#DFCEBE] rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFCEBE]/80 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#722F45]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#392337]">
              1. About the Profession
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#722F45] bg-[#FAF4EE] border border-[#DFCEBE] px-3 py-1 rounded-lg">
            {pathway.categoryLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#FAF4EE]/75 border border-[#DFCEBE] p-4 space-y-2.5">
            <h3 className="text-sm font-bold text-[#392337]">Meaning & Day-to-Day Work</h3>
            <p className="text-sm text-[#4A3848] leading-relaxed">{pathway.about.whatIsIt}</p>
            <p className="text-sm text-[#4A3848] leading-relaxed">{pathway.about.whatProfessionalsDo}</p>
          </div>

          <div className="rounded-2xl bg-[#FAF4EE]/75 border border-[#DFCEBE] p-4 space-y-3">
            <div>
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5 mb-2">
                <Building2 className="w-4 h-4 text-[#722F45]" />
                Workplaces & Relevant Industries
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {pathway.about.whereTheyWork.map((place, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-white border border-[#DFCEBE] text-[#392337] px-2.5 py-1 rounded-lg"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5E4A5C] mb-1.5">
                Core Industries & Career Paths
              </h4>
              <p className="text-xs text-[#4A3848] leading-relaxed">
                {[...pathway.about.relevantIndustries, ...pathway.about.careerOpportunities.slice(0, 3)].join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Available Specializations overview when none chosen OR focused summary */}
        {pathway.specializations && pathway.specializations.length > 0 && !activeSpecialization && (
          <div className="rounded-2xl bg-[#FAF4EE]/60 border border-[#DFCEBE] p-4">
            <h3 className="text-sm font-bold text-[#392337] mb-2">
              Available Specializations in {pathway.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {pathway.specializations.slice(0, 9).map((spec) => (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => handleSelectSpecialization(spec.id)}
                  className="text-left rounded-xl bg-white border border-[#DFCEBE] hover:border-[#722F45] p-3 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-bold text-[#722F45]">{spec.title}</p>
                  <p className="text-xs text-[#4A3848] mt-1 line-clamp-2">{spec.summary}</p>
                </button>
              ))}
            </div>
            {pathway.specializations.length > 9 && (
              <p className="text-xs text-[#5E4A5C] mt-2">
                +{pathway.specializations.length - 9} more specializations available in the selector above.
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
            <h3 className="text-sm font-bold text-[#392337] mb-2">Key Responsibilities</h3>
            <ul className="space-y-1.5 text-xs text-[#4A3848] list-disc list-inside">
              {pathway.about.dailyResponsibilities.map((item, idx) => (
                <li key={idx} className="leading-snug">{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
            <h3 className="text-sm font-bold text-[#392337] mb-2">Core Technical & Soft Skills</h3>
            <p className="text-xs text-[#4A3848] leading-relaxed mb-2">
              <strong className="text-[#392337]">Domain Skills:</strong>{' '}
              {pathway.jobRequirements.technicalSkills.slice(0, 4).join(', ')}
            </p>
            <p className="text-xs text-[#4A3848] leading-relaxed">
              <strong className="text-[#392337]">Workplace Skills:</strong>{' '}
              {pathway.jobRequirements.softSkills.slice(0, 3).join(', ')}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
            <h3 className="text-sm font-bold text-[#392337] mb-2">Challenges & Honest Realities</h3>
            <ul className="space-y-1.5 text-xs text-[#4A3848] list-disc list-inside">
              {pathway.about.thingsToUnderstandBeforeChoosing.map((item, idx) => (
                <li key={idx} className="leading-snug">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT TO STUDY */}
      {study && (
        <section className="bg-[#FFFDFB] border border-[#DFCEBE] rounded-3xl p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFCEBE]/80 pb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#722F45]" />
              <h2 className="text-lg sm:text-xl font-bold text-[#392337]">
                2. What to Study
              </h2>
            </div>
            <span className="text-xs font-medium text-[#5E4A5C]">
              Tailored to: {STAGE_LEVEL_OPTIONS.find((o) => o.id === progress.studentStageLevel)?.label}
            </span>
          </div>

          {stageStudyTip && (
            <div className="rounded-2xl bg-[#FAF4EE] border border-[#722F45]/25 px-4 py-3 text-sm text-[#392337]">
              <strong className="text-[#722F45]">For your current stage:</strong> {stageStudyTip}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5 mb-2">
                <ShieldCheck className="w-4 h-4 text-[#722F45]" />
                Required Qualifications
              </h3>
              <ul className="space-y-1.5 text-xs text-[#4A3848] list-disc list-inside">
                {study.requiredQualifications.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5 mb-2">
                <BookOpen className="w-4 h-4 text-[#722F45]" />
                Commonly Recommended Study
              </h3>
              <ul className="space-y-1.5 text-xs text-[#4A3848] list-disc list-inside">
                {study.recommendedStudy.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5 mb-2">
                <Award className="w-4 h-4 text-[#722F45]" />
                Optional Certificates & Specializations
              </h3>
              <ul className="space-y-1.5 text-xs text-[#4A3848] list-disc list-inside">
                {study.optionalCertificatesAndSpecializations.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5 mb-2">
                <Wrench className="w-4 h-4 text-[#722F45]" />
                Practical Experience, Internships & Supervised Training
              </h3>
              <ul className="space-y-1.5 text-xs text-[#4A3848] list-disc list-inside">
                {study.practicalExperienceAndTraining.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-xs text-[#5E4A5C] bg-[#FAF4EE]/80 border border-[#DFCEBE] rounded-xl px-4 py-2.5 leading-relaxed">
            <strong className="text-[#392337]">Official Verification Note:</strong>{' '}
            {study.regulatoryVerificationNote}
          </p>
        </section>
      )}

      {/* SECTION 3: PROFESSION-SPECIFIC SKILLS ROADMAP + PROJECTS + JOB REQUIREMENTS */}
      <section className="bg-[#FFFDFB] border border-[#DFCEBE] rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DFCEBE]/80 pb-3">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#722F45]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#392337]">
              3. Profession-Specific Skills Roadmap
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveBottomTab('roadmap')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                activeBottomTab === 'roadmap'
                  ? 'bg-[#722F45] text-white border-[#722F45]'
                  : 'bg-[#FAF4EE] text-[#392337] border-[#DFCEBE]'
              }`}
            >
              Skills Roadmap ({pathway.nodes.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveBottomTab('projects')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                activeBottomTab === 'projects'
                  ? 'bg-[#722F45] text-white border-[#722F45]'
                  : 'bg-[#FAF4EE] text-[#392337] border-[#DFCEBE]'
              }`}
            >
              Practical Projects ({pathway.practicalProjects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveBottomTab('job')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                activeBottomTab === 'job'
                  ? 'bg-[#722F45] text-white border-[#722F45]'
                  : 'bg-[#FAF4EE] text-[#392337] border-[#DFCEBE]'
              }`}
            >
              Job Readiness & Actions
            </button>
          </div>
        </div>

        {activeBottomTab === 'roadmap' && (
          <div className="space-y-6">
            {/* Conditional Next Step Guidance */}
            <div className="rounded-2xl bg-[#FAF4EE] border border-[#722F45]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#722F45] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Next Recommended Focus
                </p>
                <p className="text-sm text-[#392337] font-medium">{progression.recommendationReason}</p>
                {progression.stageTipForStudentLevel && (
                  <p className="text-xs text-[#5E4A5C]">{progression.stageTipForStudentLevel}</p>
                )}
              </div>
              {progression.recommendedNextNode && (
                <button
                  type="button"
                  onClick={() => setActiveNodeId(progression.recommendedNextNode!.id)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#722F45] text-white hover:bg-[#5B2235] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Recommended Step
                </button>
              )}
            </div>

            {/* Stages & Step Cards */}
            {pathway.stages.map((stage) => {
              const stageNodes = pathway.nodes
                .filter((n) => n.stageNumber === stage.stageNumber)
                .sort((a, b) => a.orderInStage - b.orderInStage);
              if (stageNodes.length === 0) return null;

              return (
                <div key={stage.stageNumber} className="space-y-3">
                  <div className="border-l-4 border-[#722F45] pl-3.5">
                    <h3 className="text-base font-bold text-[#392337]">{stage.title}</h3>
                    <p className="text-xs text-[#5E4A5C]">{stage.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stageNodes.map((node) => {
                      const evalState = progression.nodeStates[node.id];
                      const isDone = evalState?.status === 'completed';
                      const isLocked = evalState?.status === 'locked';
                      const stepAudioId = `step::${storageKey}::${node.id}`;
                      const isThisSpeaking = speech.activeId === stepAudioId && speech.status !== 'idle';

                      return (
                        <article
                          key={node.id}
                          className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                            isDone
                              ? 'bg-emerald-50/40 border-emerald-200'
                              : isLocked
                              ? 'bg-[#FAF4EE]/40 border-[#DFCEBE]'
                              : 'bg-white border-[#DFCEBE] shadow-sm'
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                                  <span
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border ${
                                      isDone
                                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                        : isLocked
                                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                                        : 'bg-[#722F45]/10 text-[#722F45] border-[#722F45]/25'
                                    }`}
                                  >
                                    {isDone ? (
                                      <CheckCircle2 className="w-3 h-3" />
                                    ) : isLocked ? (
                                      <Lock className="w-3 h-3" />
                                    ) : (
                                      <Sparkles className="w-3 h-3" />
                                    )}
                                    {isDone ? 'Completed' : isLocked ? 'Prereq First' : 'Ready'}
                                  </span>
                                  <span className="text-[#5E4A5C]">{node.level}</span>
                                  <span className="text-[#5E4A5C]">· {node.estimatedDuration}</span>
                                </div>
                                <h4 className="text-base font-bold text-[#392337] leading-snug">
                                  {node.title}
                                </h4>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleToggleNodeComplete(node.id)}
                                aria-label={isDone ? `Mark ${node.title} incomplete` : `Mark ${node.title} complete`}
                                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                                  isDone
                                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                    : 'bg-[#FAF4EE] border border-[#DFCEBE] text-[#392337] hover:border-[#722F45]'
                                }`}
                              >
                                {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                                <span>{isDone ? 'Done' : 'Complete'}</span>
                              </button>
                            </div>

                            <p className="text-xs text-[#4A3848] leading-relaxed">{node.aboutSkill}</p>

                            {/* Tools & Purpose Preview */}
                            {node.toolsWithPurpose && node.toolsWithPurpose.length > 0 && (
                              <div className="rounded-xl bg-[#FAF4EE]/70 border border-[#DFCEBE]/80 p-3 space-y-1">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#722F45]">
                                  Tools & What Each Is For
                                </p>
                                {node.toolsWithPurpose.slice(0, 2).map((t, i) => (
                                  <p key={i} className="text-xs text-[#392337] leading-snug">
                                    <strong>{t.name}:</strong> {t.purpose}
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Proof Preview */}
                            <p className="text-xs text-[#4A3848] leading-snug">
                              <strong className="text-[#392337]">Expected proof:</strong>{' '}
                              {node.expectedResultProof || node.practicalActivity.outcome}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DFCEBE]/70">
                            <div className="flex items-center gap-1.5">
                              {!isThisSpeaking ? (
                                <button
                                  type="button"
                                  onClick={() => handlePlayStep(node)}
                                  className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FAF4EE] border border-[#DFCEBE] hover:border-[#722F45] text-xs font-semibold text-[#722F45] inline-flex items-center gap-1.5 cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>Listen to this step</span>
                                </button>
                              ) : (
                                <>
                                  {speech.status === 'playing' ? (
                                    <button
                                      type="button"
                                      onClick={speech.pause}
                                      className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <Pause className="w-3 h-3" />
                                      <span>Pause</span>
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={speech.resume}
                                      className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <Play className="w-3 h-3" />
                                      <span>Resume</span>
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={speech.stop}
                                    className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-white border border-[#DFCEBE] text-xs font-semibold text-[#392337] inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <Square className="w-3 h-3" />
                                    <span>Stop</span>
                                  </button>
                                </>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => setActiveNodeId(node.id)}
                              className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[#722F45] text-white hover:bg-[#5B2235] text-xs font-semibold cursor-pointer"
                            >
                              Open Full Step Guide
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeBottomTab === 'projects' && (
          <div ref={projectsSectionRef} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pathway.practicalProjects.map((proj) => {
              const projDone = completedProjectIds.includes(proj.id);
              return (
                <div
                  key={proj.id}
                  className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                    projDone ? 'bg-emerald-50/40 border-emerald-200' : 'bg-[#FAF4EE]/60 border-[#DFCEBE]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold text-[#722F45] uppercase tracking-wider">
                          <FolderKanban className="w-3.5 h-3.5 inline mr-1" />
                          {proj.level} Project
                        </span>
                        <h3 className="text-base font-bold text-[#392337] mt-0.5">{proj.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleProjectComplete(proj.id)}
                        className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-semibold cursor-pointer ${
                          projDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-[#DFCEBE] text-[#392337] hover:border-[#722F45]'
                        }`}
                      >
                        {projDone ? 'Completed' : 'Mark Done'}
                      </button>
                    </div>
                    <p className="text-xs text-[#4A3848] leading-relaxed">{proj.purpose}</p>
                    <ol className="text-xs text-[#392337] list-decimal list-inside space-y-1">
                      {proj.stepsToComplete.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <p className="text-xs text-[#4A3848] bg-white border border-[#DFCEBE] rounded-xl px-3 py-2">
                    <strong>Demonstrates:</strong> {proj.whatYouCanDemonstrate}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {activeBottomTab === 'job' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAF4EE]/70 border border-[#DFCEBE] p-4 space-y-2">
                <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-[#722F45]" />
                  Job Description Expectations & Tools
                </h3>
                <ul className="text-xs text-[#4A3848] list-disc list-inside space-y-1">
                  {pathway.jobRequirements.jobDescriptionSkills.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
                <p className="text-xs text-[#392337] pt-1">
                  <strong>Common Tools:</strong> {pathway.jobRequirements.softwareAndTools.join(', ')}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF4EE]/70 border border-[#DFCEBE] p-4 space-y-2">
                <h3 className="text-sm font-bold text-[#392337] flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#722F45]" />
                  Ways to Prove Readiness
                </h3>
                <ul className="text-xs text-[#4A3848] list-disc list-inside space-y-1">
                  {pathway.jobRequirements.waysToDemonstrateCompetency.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
                <p className="text-xs text-[#5E4A5C] pt-1 italic">{pathway.jobRequirements.honestyNote}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExploreCourses}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-white border border-[#DFCEBE] hover:border-[#722F45] text-xs font-semibold text-[#392337] cursor-pointer"
              >
                Explore Related Degrees & Courses
              </button>
              <button
                type="button"
                onClick={() => onLaunchAssessment(activeSpecialization?.title || pathway.title)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5B2235] text-xs font-semibold text-white cursor-pointer"
              >
                Take Assessment for {activeSpecialization?.title || pathway.title}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Node Detail Modal */}
      {activeNode && (
        <RoadmapNodeDetailModal
          pathway={pathway}
          node={activeNode}
          nodeStates={progression.nodeStates}
          isCompleted={completedNodeIds.includes(activeNode.id)}
          isProjectCompleted={
            activeNode.handsOnProjectId
              ? completedProjectIds.includes(activeNode.handsOnProjectId)
              : false
          }
          noteValue={progress.notesByNode[`${storageKey}::${activeNode.id}`] || ''}
          speechStatus={speech.status}
          isSpeakingThisNode={speech.activeId === `step::${storageKey}::${activeNode.id}` && speech.status !== 'idle'}
          speechSupported={speech.isSupported}
          speechError={speech.errorNotice}
          onPlayStep={handlePlayStep}
          onPauseSpeech={speech.pause}
          onResumeSpeech={speech.resume}
          onStopSpeech={speech.stop}
          onClose={() => setActiveNodeId(null)}
          onToggleComplete={handleToggleNodeComplete}
          onSelectNode={(nextId) => setActiveNodeId(nextId)}
          onSaveNote={handleSaveNote}
          onJumpToProjects={() => {
            setActiveNodeId(null);
            setActiveBottomTab('projects');
          }}
        />
      )}
    </div>
  );
};
