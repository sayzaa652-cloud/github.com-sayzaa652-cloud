import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  CheckSquare,
  Circle,
  Clock,
  Compass,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  Layers,
  Lock,
  Pause,
  Play,
  PlayCircle,
  Sparkles,
  Square,
  Volume2,
  Wrench,
  X
} from 'lucide-react';
import {
  CareerPathwayDefinition,
  RoadmapSkillNode
} from '../types/careerRoadmapTypes';
import { EvaluatedSkillNodeState } from '../data/roadmap';
import { SpeechStatus } from '../utils/speechReader';

interface RoadmapNodeDetailModalProps {
  pathway: CareerPathwayDefinition;
  node: RoadmapSkillNode;
  nodeStates: Record<string, EvaluatedSkillNodeState>;
  isCompleted: boolean;
  isProjectCompleted: boolean;
  noteValue: string;
  speechStatus?: SpeechStatus;
  isSpeakingThisNode?: boolean;
  speechSupported?: boolean;
  speechError?: string | null;
  onPlayStep?: (node: RoadmapSkillNode) => void;
  onPauseSpeech?: () => void;
  onResumeSpeech?: () => void;
  onStopSpeech?: () => void;
  onClose: () => void;
  onToggleComplete: (nodeId: string) => void;
  onSelectNode: (nodeId: string) => void;
  onSaveNote: (nodeId: string, note: string) => void;
  onJumpToProjects: (projectId?: string) => void;
}

export const RoadmapNodeDetailModal: React.FC<RoadmapNodeDetailModalProps> = ({
  pathway,
  node,
  nodeStates,
  isCompleted,
  isProjectCompleted,
  noteValue,
  speechStatus = 'idle',
  isSpeakingThisNode = false,
  speechSupported = true,
  speechError = null,
  onPlayStep,
  onPauseSpeech,
  onResumeSpeech,
  onStopSpeech,
  onClose,
  onToggleComplete,
  onSelectNode,
  onSaveNote,
  onJumpToProjects
}) => {
  const [checkedPrompts, setCheckedPrompts] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedPrompts({});
  }, [node.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const currentEval = nodeStates[node.id];
  const nodeMap = new Map(pathway.nodes.map((n) => [n.id, n]));
  const prerequisites = node.prerequisiteIds
    .map((id) => nodeMap.get(id))
    .filter((n): n is RoadmapSkillNode => Boolean(n));
  const nextSkills = node.nextRecommendedIds
    .map((id) => nodeMap.get(id))
    .filter((n): n is RoadmapSkillNode => Boolean(n));
  const linkedProject = node.handsOnProjectId
    ? pathway.practicalProjects.find((p) => p.id === node.handsOnProjectId)
    : pathway.practicalProjects[0];

  const statusLabel = isCompleted
    ? 'Completed'
    : currentEval?.status === 'unlocked'
    ? 'Ready to learn now'
    : 'Prerequisite recommended first';

  const toolsList = node.toolsWithPurpose || [];
  const knowFirstList = node.whatYouShouldKnowFirst || [];
  const checkPrompts = node.checkUnderstandingPrompts || [];
  const expectedProof = node.expectedResultProof || node.practicalActivity.outcome;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#392337]/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roadmap-node-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] bg-[#FFFDFB] border border-[#DFCEBE] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-7 py-5 bg-[#FAF4EE] border-b border-[#DFCEBE] flex flex-col gap-3 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#722F45] mb-1.5">
                <span>{pathway.title}</span>
                <span aria-hidden="true">·</span>
                <span>{node.stageTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{node.level}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {node.estimatedDuration}
                </span>
              </div>
              <h2
                id="roadmap-node-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#392337] leading-snug"
              >
                {node.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
                    isCompleted
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : currentEval?.status === 'unlocked'
                      ? 'bg-[#722F45]/10 text-[#722F45] border-[#722F45]/25'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : currentEval?.status === 'unlocked' ? (
                    <Sparkles className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  {statusLabel}
                </span>
                {currentEval && currentEval.missingPrerequisiteTitles.length > 0 && !isCompleted && (
                  <span className="text-[#5E4A5C]">
                    Suggested prior step: {currentEval.missingPrerequisiteTitles.join(', ')}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleComplete(node.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#722F45] text-white hover:bg-[#5B2235]'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    <span>Mark Completed</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close skill details"
                className="w-11 h-11 rounded-xl border border-[#DFCEBE] bg-white text-[#392337] hover:bg-[#FAF4EE] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Step Audio Controls */}
          {onPlayStep && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#DFCEBE]/70">
              <div className="flex flex-wrap items-center gap-2">
                {!isSpeakingThisNode || speechStatus === 'idle' ? (
                  <button
                    type="button"
                    onClick={() => onPlayStep(node)}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white border border-[#722F45]/30 text-[#722F45] hover:bg-[#722F45] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Listen to this step</span>
                  </button>
                ) : (
                  <>
                    {speechStatus === 'playing' && onPauseSpeech && (
                      <button
                        type="button"
                        onClick={onPauseSpeech}
                        className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </button>
                    )}
                    {speechStatus === 'paused' && onResumeSpeech && (
                      <button
                        type="button"
                        onClick={onResumeSpeech}
                        className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Resume</span>
                      </button>
                    )}
                    {onStopSpeech && (
                      <button
                        type="button"
                        onClick={onStopSpeech}
                        className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white border border-[#DFCEBE] text-[#392337] hover:bg-[#FAF4EE] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Square className="w-3 h-3" />
                        <span>Stop</span>
                      </button>
                    )}
                    <span className="text-xs font-medium text-[#722F45]">
                      {speechStatus === 'playing' ? 'Reading step aloud...' : 'Paused'}
                    </span>
                  </>
                )}
              </div>
              {(!speechSupported || speechError) && (
                <span className="text-xs text-[#6B5768]">
                  {speechError || 'Audio read-aloud is unavailable in this browser; full text guidance is below.'}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Scrollable 8-Part Step Content Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
          {/* 1. What You Will Learn & About + 2. Why It Matters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-2xl bg-[#FAF4EE]/80 border border-[#DFCEBE] p-4 sm:p-5">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-[#722F45]" />
                1. What You Will Learn
              </h3>
              <p className="text-sm text-[#4A3848] leading-relaxed mb-3">{node.aboutSkill}</p>
              <ul className="space-y-1.5">
                {node.whatToLearn.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#392337] leading-snug">
                    <span className="font-bold text-[#722F45] shrink-0">{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#FAF4EE]/80 border border-[#DFCEBE] p-4 sm:p-5">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2">
                <Compass className="w-4 h-4 text-[#722F45]" />
                2. Why It Matters for {pathway.title}
              </h3>
              <p className="text-sm text-[#4A3848] leading-relaxed mb-3">{node.whyItMatters}</p>
              <p className="text-xs text-[#5E4A5C] leading-relaxed mb-3">
                <strong className="text-[#392337]">Where used in real work:</strong> {node.whereUsedInRealWork}
              </p>
              <div className="pt-2.5 border-t border-[#DFCEBE]/70">
                <p className="text-xs font-semibold text-[#722F45] mb-1 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  Role & Hiring Relevance
                </p>
                <p className="text-xs text-[#4A3848] leading-relaxed">{node.jobDescriptionRelevance}</p>
              </div>
            </section>
          </div>

          {/* 3. What You Should Know First + 4. Tools & What Each Tool Is For */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4 sm:p-5">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2.5">
                <Layers className="w-4 h-4 text-[#722F45]" />
                3. What You Should Know First
              </h3>
              <ul className="space-y-2 mb-3">
                {knowFirstList.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#4A3848] bg-[#FAF4EE]/60 rounded-xl px-3 py-2 border border-[#DFCEBE]/60">
                    {item}
                  </li>
                ))}
              </ul>
              {prerequisites.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {prerequisites.map((pre) => {
                    const preDone = nodeStates[pre.id]?.status === 'completed';
                    return (
                      <button
                        key={pre.id}
                        type="button"
                        onClick={() => onSelectNode(pre.id)}
                        className={`min-h-[34px] px-3 py-1 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                          preDone
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-[#FAF4EE] border-[#DFCEBE] text-[#392337] hover:border-[#722F45]'
                        }`}
                      >
                        {preDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                        <span>Review: {pre.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4 sm:p-5">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2.5">
                <Wrench className="w-4 h-4 text-[#722F45]" />
                4. Tools to Use & What Each Tool Is For
              </h3>
              <div className="space-y-2.5">
                {toolsList.map((tool, idx) => (
                  <div key={idx} className="rounded-xl bg-[#FAF4EE]/70 border border-[#DFCEBE] p-3">
                    <p className="text-sm font-bold text-[#392337]">{tool.name}</p>
                    <p className="text-xs text-[#4A3848] mt-0.5 leading-relaxed">{tool.purpose}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 5. Practice Exercise, Detailed Guidance & Free Resources */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4 sm:p-5">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2">
                <Wrench className="w-4 h-4 text-[#722F45]" />
                5. Practice Exercise
              </h3>
              <p className="text-sm font-semibold text-[#722F45] mb-2">{node.practicalActivity.title}</p>
              <ol className="space-y-1.5 text-sm text-[#4A3848] list-decimal list-inside mb-3">
                {node.practicalActivity.steps.map((step, idx) => (
                  <li key={idx} className="leading-snug">{step}</li>
                ))}
              </ol>

              <div className="pt-3 border-t border-[#DFCEBE]/70">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5E4A5C] mb-2">
                  Free Learning References
                </p>
                <div className="space-y-2">
                  {node.freeResources.map((res, idx) => (
                    <a
                      key={idx}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-[#DFCEBE] bg-[#FAF4EE]/50 hover:bg-[#FAF4EE] hover:border-[#722F45]/50 transition-colors group"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#392337] group-hover:text-[#722F45] truncate">
                          {res.title}
                        </p>
                        <p className="text-[11px] text-[#5E4A5C]">
                          {res.provider} · {res.resourceType}
                        </p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#722F45] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* Study Guide + 6. Expected Proof of Learning */}
            <div className="space-y-4">
              <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4 sm:p-5">
                <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2.5">
                  <GraduationCap className="w-4 h-4 text-[#722F45]" />
                  Concept Guide (Step-by-Step)
                </h3>
                <div className="space-y-2.5">
                  {node.learningGuidance.map((topic, idx) => (
                    <div key={idx} className="rounded-xl bg-[#FAF4EE]/70 border border-[#DFCEBE] p-3">
                      <h4 className="text-xs font-bold text-[#392337] mb-1">{topic.heading}</h4>
                      <p className="text-xs text-[#4A3848] leading-relaxed">{topic.explanation}</p>
                      {topic.keyConcepts && topic.keyConcepts.length > 0 && (
                        <p className="mt-1.5 text-[11px] text-[#722F45] font-medium">
                          Key focus: {topic.keyConcepts.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5">
                <h3 className="text-sm font-bold text-emerald-950 flex items-center gap-2 mb-1.5">
                  <Award className="w-4 h-4 text-emerald-700" />
                  6. Expected Result / Proof of Learning
                </h3>
                <p className="text-sm text-emerald-900 leading-relaxed">{expectedProof}</p>
              </section>
            </div>
          </div>

          {/* 7. How to Check Your Understanding (Interactive Self-Check) */}
          <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4 sm:p-5">
            <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-1">
              <HelpCircle className="w-4 h-4 text-[#722F45]" />
              7. How to Check Your Understanding
            </h3>
            <p className="text-xs text-[#5E4A5C] mb-3">
              Tick each self-check once you can explain or demonstrate it cleanly without looking up notes.
            </p>
            <div className="space-y-2">
              {checkPrompts.map((prompt, idx) => {
                const isChecked = Boolean(checkedPrompts[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCheckedPrompts((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : 'bg-[#FAF4EE]/50 border-[#DFCEBE] text-[#392337] hover:border-[#722F45]/50'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm leading-snug">{prompt}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 8. What to Learn Next + Linked Practical Project */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4 sm:p-5">
              <h3 className="text-sm font-bold text-[#392337] flex items-center gap-2 mb-2">
                <PlayCircle className="w-4 h-4 text-[#722F45]" />
                8. What to Learn Next
              </h3>
              <p className="text-sm text-[#4A3848] leading-relaxed mb-3">
                {node.whatToLearnNext || 'Proceed to the next recommended skill or build the linked practical project.'}
              </p>
              {nextSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {nextSkills.map((nxt) => (
                    <button
                      key={nxt.id}
                      type="button"
                      onClick={() => onSelectNode(nxt.id)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#722F45]/30 bg-[#FAF4EE] text-xs font-semibold text-[#722F45] hover:bg-[#722F45] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{nxt.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              )}
            </section>

            {linkedProject && (
              <section className="rounded-2xl bg-[#FAF4EE] border border-[#DFCEBE] p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#722F45] flex items-center gap-1.5 mb-1">
                    <FolderKanban className="w-3.5 h-3.5" />
                    Related Portfolio Project ({linkedProject.level})
                    {isProjectCompleted && <span className="text-emerald-700">· Completed</span>}
                  </p>
                  <h4 className="text-base font-bold text-[#392337]">{linkedProject.title}</h4>
                  <p className="text-xs text-[#4A3848] mt-1 leading-relaxed">{linkedProject.purpose}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToProjects(linkedProject.id)}
                  className="self-start min-h-[38px] px-4 py-1.5 rounded-xl bg-white border border-[#722F45]/30 text-[#722F45] hover:bg-[#722F45] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Open Project Guide
                </button>
              </section>
            )}
          </div>

          {/* Personal Study Notes */}
          <section className="rounded-2xl bg-white border border-[#DFCEBE] p-4">
            <label
              htmlFor="node-study-notes"
              className="block text-xs font-bold uppercase tracking-wider text-[#5E4A5C] mb-2"
            >
              Your Learning Notes & Takeaways (Saved Automatically)
            </label>
            <textarea
              id="node-study-notes"
              value={noteValue}
              onChange={(e) => onSaveNote(node.id, e.target.value)}
              rows={3}
              placeholder={`Jot down concepts, doubts, resource links, or practice takeaways for ${node.title}...`}
              className="w-full rounded-xl border border-[#DFCEBE] bg-[#FAF4EE]/40 px-3.5 py-2.5 text-sm text-[#392337] placeholder:text-[#8E768A] focus:outline-none focus:ring-2 focus:ring-[#722F45]/30 focus:border-[#722F45]"
            />
          </section>
        </div>
      </div>
    </div>
  );
};
