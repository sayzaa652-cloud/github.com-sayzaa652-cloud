import React, { useState, useEffect, useMemo } from 'react';
import { 
  BrainCircuit, Sparkles, CheckCircle2, ArrowRight, 
  ShieldCheck, Wrench, Lightbulb, RotateCcw,
  BookOpen, Target, Clock, AlertCircle, FileCheck, Award
} from 'lucide-react';
import { StudentProfile, AIReadinessAssessmentAttempt } from '../types';
import { 
  AI_READINESS_QUESTIONS, 
  calculateAIReadinessDiagnostic, 
  calculateAIReadiness,
  generateFourWeekPlan 
} from '../services/aiReadinessService';
import { storageService } from '../services/storageService';

interface AIReadinessSectionProps {
  profile: StudentProfile | null;
  onExploreCourses: () => void;
}

export const AIReadinessSection: React.FC<AIReadinessSectionProps> = ({
  profile,
  onExploreCourses
}) => {
  const [attempts, setAttempts] = useState<AIReadinessAssessmentAttempt[]>([]);
  const [planProgress, setPlanProgress] = useState<Record<string, boolean>>({});
  
  // Assessment flow state
  const [isTakingAssessment, setIsTakingAssessment] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewAttempt, setReviewAttempt] = useState<AIReadinessAssessmentAttempt | null>(null);
  const [reviewQuestionIdx, setReviewQuestionIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [usageFrequency, setUsageFrequency] = useState<string>('A few times a week');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const specialization = profile?.specialization || profile?.streamOrGroup || profile?.classOrDegree || 'General Academic Study';

  useEffect(() => {
    const loadedAttempts = storageService.getAIReadinessAttempts();
    setAttempts(loadedAttempts);
    const loadedPlan = storageService.getAIReadinessPlanProgress();
    setPlanProgress(loadedPlan);
  }, []);

  const latestAttempt = attempts.length > 0 ? attempts[0] : null;

  // Fallback diagnostic if no attempt taken yet
  const fallbackDiagnostic = useMemo(() => calculateAIReadiness(specialization), [specialization]);

  const handleStartAssessment = () => {
    setSelectedAnswers({});
    setCurrentQuestionIdx(0);
    setSaveError(null);
    setIsReviewing(false);
    setIsTakingAssessment(true);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [qId]: optIdx,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < AI_READINESS_QUESTIONS.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx((prev) => prev - 1);
    }
  };

  const handleSubmitAssessment = () => {
    setSaveError(null);
    // Verify all 10 questions answered
    const unanswered = AI_READINESS_QUESTIONS.filter((q) => selectedAnswers[q.id] === undefined);
    if (unanswered.length > 0) {
      setSaveError(`Please answer all questions before submitting (${unanswered.length} remaining).`);
      return;
    }

    // Map selected option indices to points for diagnostic calculation
    const pointsMap: Record<string, number> = {};
    AI_READINESS_QUESTIONS.forEach((q) => {
      const chosenIdx = selectedAnswers[q.id];
      if (chosenIdx !== undefined && q.options[chosenIdx]) {
        pointsMap[q.id] = q.options[chosenIdx].points;
      }
    });

    const newAttempt = calculateAIReadinessDiagnostic(pointsMap, specialization);
    newAttempt.usageFrequency = usageFrequency;
    newAttempt.selectedOptionIndices = selectedAnswers;

    const res = storageService.saveAIReadinessAttempt(newAttempt);
    if (!res.ok) {
      setSaveError(res.error || 'Failed to save assessment attempt.');
      return;
    }

    const updatedAttempts = storageService.getAIReadinessAttempts();
    setAttempts(updatedAttempts);
    setIsTakingAssessment(false);
    setReviewAttempt(newAttempt);
    setReviewQuestionIdx(0);
    setIsReviewing(true);
    setSuccessToast('AI Readiness assessment saved successfully! You can now review all questions and explanations below.');
    window.setTimeout(() => setSuccessToast(null), 4000);
  };

  const handleTogglePlanTask = (taskId: string) => {
    const next = { ...planProgress, [taskId]: !planProgress[taskId] };
    setPlanProgress(next);
    const res = storageService.saveAIReadinessPlanProgress(next);
    if (!res.ok) {
      setSaveError(res.error || 'Failed to save learning plan progress.');
    }
  };

  const activeScore = latestAttempt ? latestAttempt.overallScore : null;
  const activeLevel = latestAttempt ? latestAttempt.level : null;
  const activeSkills = latestAttempt ? latestAttempt.skillScores : fallbackDiagnostic.pillars.map((p, idx) => ({
    areaKey: (['A', 'B', 'C', 'D', 'E'][idx % 5]) as any,
    areaName: p.pillar,
    score: p.score,
    earnedPoints: Math.round((p.score / 100) * 6),
    maxPoints: 6,
    description: p.description,
    status: p.status,
  }));

  const fourWeekPlan = useMemo(() => {
    const priority = latestAttempt ? latestAttempt.priorityGap : 'Prompting & Communication';
    return generateFourWeekPlan(priority, specialization);
  }, [latestAttempt, specialization]);

  const completedPlanCount = Object.values(planProgress).filter(Boolean).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Banner / Hero */}
      <div className="bg-[#722F45] text-[#FFF9F2] rounded-2xl sm:rounded-3xl p-5 sm:p-10 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-[#FFF1DF]">
              <BrainCircuit className="w-4 h-4 text-[#D5A3AE]" />
              <span>AI Readiness &amp; Subject Impact Studio</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D5A3AE]/25 text-xs font-bold text-white">
              Target Field: {specialization}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-serif-accent leading-tight">
            AI Readiness &amp; Subject Impact
          </h1>
          <p className="text-sm sm:text-base text-[#FFF1DF]/90 font-normal leading-relaxed">
            Measure your practical AI literacy across 5 core domains, understand how AI impacts <strong className="text-white underline decoration-[#D5A3AE]">{specialization}</strong>, and follow a personalized 4-week learning roadmap.
          </p>

          {/* Action Call / Scorecard Strip */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            {latestAttempt ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartAssessment}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#FFF1DF] text-[#722F45] text-xs font-extrabold shadow-md inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Assessment (v2)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReviewAttempt(latestAttempt);
                    setReviewQuestionIdx(0);
                    setIsReviewing(true);
                    setIsTakingAssessment(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFF9F2] border border-[#D5A3AE]/50 text-xs font-bold shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#D5A3AE]" />
                  <span>Review Questions &amp; Explanations</span>
                </button>
                <span className="text-xs text-[#FFF1DF]/90 font-medium">
                  Last assessed: {new Date(latestAttempt.completedAt).toLocaleDateString()} · Level: <strong className="text-white">{activeLevel}</strong>
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleStartAssessment}
                className="px-6 py-3 rounded-xl bg-white hover:bg-[#FFF1DF] text-[#722F45] text-sm font-extrabold shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#722F45]" />
                <span>Start AI Readiness Assessment</span>
              </button>
            )}
          </div>
        </div>

        {/* Scorecard Summary Strip */}
        <div className="mt-8 pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md">
            <span className="text-xs uppercase tracking-wider text-[#D5A3AE] font-bold block">
              Overall AI Readiness Score
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              {activeScore !== null ? (
                <>
                  <span className="text-4xl font-extrabold text-white">{activeScore}</span>
                  <span className="text-sm text-[#FFF1DF]/80">/ 100</span>
                </>
              ) : (
                <span className="text-lg font-bold text-white/90">Not Yet Assessed</span>
              )}
            </div>
            <span className="text-xs text-white/90 font-medium mt-1 block">
              {activeScore !== null ? `Readiness Level: ${activeLevel}` : 'Take the quiz below to compute score'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md sm:col-span-2">
            <span className="text-xs uppercase tracking-wider text-[#D5A3AE] font-bold block">
              Subject Impact Analysis ({specialization})
            </span>
            <p className="text-xs text-white/90 mt-1.5 leading-relaxed">
              {fallbackDiagnostic.domainImpactAnalysis}
            </p>
          </div>
        </div>
      </div>

      {saveError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-900">
          <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <span>{saveError}</span>
        </div>
      )}

      {successToast && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-950 font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>{successToast}</span>
        </div>
      )}

      {/* ========================================================== */}
      {/* POST-SUBMISSION REVIEW MODAL / VIEW                        */}
      {/* ========================================================== */}
      {isReviewing && reviewAttempt && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-emerald-600 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/50">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                  Assessment Review
                </span>
                <span className="text-xs font-bold text-[#6C555C]">
                  Score: <strong className="text-emerald-800">{reviewAttempt.overallScore}/100</strong> ({reviewAttempt.level})
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-[#722F45] font-serif-accent mt-1">
                AI Readiness Question Review &amp; Explanations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsReviewing(false)}
              className="px-3 py-1.5 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE] text-xs font-bold text-[#722F45] hover:bg-[#FAF4EE]/80 cursor-pointer"
            >
              Close Review
            </button>
          </div>

          {/* Question Stepper / Jump Bar in Review Mode */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#722F45]">
              <span>
                Question {reviewQuestionIdx + 1} of {AI_READINESS_QUESTIONS.length} · Area {AI_READINESS_QUESTIONS[reviewQuestionIdx].area}: {AI_READINESS_QUESTIONS[reviewQuestionIdx].areaName}
              </span>
              <span className="text-xs text-[#5A454C]">
                Select a number to jump to any question
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {AI_READINESS_QUESTIONS.map((q, idx) => {
                let chosenIdx = reviewAttempt.selectedOptionIndices?.[q.id];
                if (chosenIdx === undefined) {
                  const pts = reviewAttempt.userAnswers?.[q.id];
                  chosenIdx = q.options.findIndex(opt => opt.points === pts);
                }
                const earnedPts = chosenIdx !== undefined && chosenIdx !== -1 && q.options[chosenIdx]
                  ? q.options[chosenIdx].points
                  : (reviewAttempt.userAnswers?.[q.id] ?? 0);
                const isFull = earnedPts === 3;
                const isCurrent = reviewQuestionIdx === idx;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setReviewQuestionIdx(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer transition-all ${
                      isCurrent
                        ? 'ring-2 ring-[#722F45] ring-offset-2 scale-105 shadow-xs font-extrabold ' + (isFull ? 'bg-emerald-700 text-white' : 'bg-[#722F45] text-white')
                        : isFull
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-amber-100 text-amber-900 border border-amber-300'
                    }`}
                    title={`Question ${idx + 1}: ${earnedPts}/3 pts`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Current Question Review Details */}
            {(() => {
              const revQ = AI_READINESS_QUESTIONS[reviewQuestionIdx];
              let chosenIdx = reviewAttempt.selectedOptionIndices?.[revQ.id];
              if (chosenIdx === undefined) {
                const pts = reviewAttempt.userAnswers?.[revQ.id];
                chosenIdx = revQ.options.findIndex(opt => opt.points === pts);
              }
              const earnedPts = chosenIdx !== undefined && chosenIdx !== -1 && revQ.options[chosenIdx]
                ? revQ.options[chosenIdx].points
                : (reviewAttempt.userAnswers?.[revQ.id] ?? 0);

              return (
                <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-2.5 py-0.5 rounded">
                      Area {revQ.area}: {revQ.areaName}
                    </span>
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                      earnedPts === 3 ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-amber-100 text-amber-900 border border-amber-300'
                    }`}>
                      Points: {earnedPts} / 3
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-extrabold text-[#2D2226] leading-relaxed">
                    {revQ.question}
                  </p>

                  <div className="space-y-3">
                    {revQ.options.map((opt, oIdx) => {
                      const isChosen = chosenIdx === oIdx;
                      const isOptimal = opt.points === 3;

                      let containerStyle = 'bg-white text-[#2D2226] border-[#D5A3AE]/50 opacity-80';
                      let badgeStyle = 'bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]';
                      let label = null;

                      if (isChosen && isOptimal) {
                        containerStyle = 'bg-emerald-50 text-emerald-950 border-2 border-emerald-600 font-semibold shadow-xs';
                        badgeStyle = 'bg-emerald-600 text-white font-extrabold';
                        label = (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                            Your Answer &bull; Optimal (Full 3/3 pts)
                          </span>
                        );
                      } else if (isChosen && !isOptimal) {
                        containerStyle = 'bg-rose-50 text-rose-950 border-2 border-rose-400 font-semibold shadow-xs';
                        badgeStyle = 'bg-rose-600 text-white font-extrabold';
                        label = (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-800 bg-rose-100/80 px-2 py-0.5 rounded">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-700" />
                            Your Answer ({opt.points}/3 pts)
                          </span>
                        );
                      } else if (!isChosen && isOptimal) {
                        containerStyle = 'bg-emerald-50/50 text-emerald-950 border-2 border-dashed border-emerald-400';
                        badgeStyle = 'bg-emerald-100 text-emerald-800 border border-emerald-400 font-bold';
                        label = (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                            Recommended Best Practice (3/3 pts)
                          </span>
                        );
                      }

                      return (
                        <div
                          key={oIdx}
                          className={`w-full p-4 rounded-xl text-xs border transition-all space-y-2 ${containerStyle}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${badgeStyle}`}>
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <div className="flex-1 space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-medium text-xs sm:text-sm">{opt.text}</span>
                                {label}
                              </div>
                            </div>
                          </div>

                          {/* Detailed Explanation / Educational Takeaway */}
                          {opt.explanation && (
                            <div className="pl-9 pt-1.5 text-[11px] text-[#5A454C] leading-relaxed border-t border-black/5 mt-1">
                              <span className="font-bold text-[#722F45]">💡 Explanation: </span>
                              <span>{opt.explanation}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Review Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={reviewQuestionIdx === 0}
              onClick={() => setReviewQuestionIdx((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-xs font-bold text-[#722F45] disabled:opacity-40 cursor-pointer"
            >
              Previous Question
            </button>

            <div className="flex items-center gap-2">
              {reviewQuestionIdx < AI_READINESS_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setReviewQuestionIdx((prev) => Math.min(AI_READINESS_QUESTIONS.length - 1, prev + 1))}
                  className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsReviewing(false)}
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Done Reviewing</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* INTERACTIVE ASSESSMENT MODAL / VIEW                        */}
      {/* ========================================================== */}
      {isTakingAssessment && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#722F45] shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/50">
            <div>
              <span className="text-xs uppercase font-bold text-[#722F45] tracking-wider">
                Upgraded 5-Area Assessment (v2)
              </span>
              <h2 className="text-xl font-extrabold text-[#722F45] font-serif-accent">
                AI Readiness &amp; Literacy Diagnostic
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsTakingAssessment(false)}
              className="text-xs font-bold text-[#6C555C] hover:text-[#722F45] cursor-pointer"
            >
              Cancel / Close
            </button>
          </div>

          {/* Optional Usage Frequency (Unscored Context) */}
          {currentQuestionIdx === 0 && (
            <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 space-y-2">
              <label htmlFor="usage-freq-select" className="text-xs font-bold text-[#722F45] block">
                Contextual Question: How often do you currently use AI tools for study or projects? (Optional / Unscored)
              </label>
              <select
                id="usage-freq-select"
                value={usageFrequency}
                onChange={(e) => setUsageFrequency(e.target.value)}
                className="w-full sm:w-80 p-2.5 text-xs font-bold rounded-xl bg-white border border-[#D5A3AE] text-[#2D2226]"
              >
                <option value="Every day">Every day for studying or coding</option>
                <option value="A few times a week">A few times a week</option>
                <option value="Once in a while">Once in a while to try it out</option>
                <option value="Rarely or never">Rarely or never</option>
              </select>
            </div>
          )}

          {/* Question Stepper */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#722F45]">
              <span>
                Question {currentQuestionIdx + 1} of {AI_READINESS_QUESTIONS.length} · Area {AI_READINESS_QUESTIONS[currentQuestionIdx].area}: {AI_READINESS_QUESTIONS[currentQuestionIdx].areaName}
              </span>
              <span className="tabular-nums">
                {Object.keys(selectedAnswers).length} of {AI_READINESS_QUESTIONS.length} answered ({Math.round(((Object.keys(selectedAnswers).length) / AI_READINESS_QUESTIONS.length) * 100)}%)
              </span>
            </div>

            {/* Quick Question Jump Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {AI_READINESS_QUESTIONS.map((q, idx) => {
                const isAnswered = selectedAnswers[q.id] !== undefined;
                const isCurrent = currentQuestionIdx === idx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentQuestionIdx(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer transition-all ${
                      isCurrent
                        ? 'bg-[#722F45] text-white ring-2 ring-[#722F45] ring-offset-2 scale-105 shadow-xs'
                        : isAnswered
                        ? 'bg-[#D5A3AE]/40 text-[#722F45] hover:bg-[#D5A3AE]/60 font-extrabold'
                        : 'bg-white text-[#6C555C] border border-[#D5A3AE]/60 hover:border-[#722F45]'
                    }`}
                    title={`Question ${idx + 1}: ${q.areaName} (${isAnswered ? 'Answered' : 'Unanswered'})`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="w-full bg-[#FAF4EE] h-2 rounded-full overflow-hidden border border-[#D5A3AE]/40">
              <div
                className="bg-[#722F45] h-full transition-all duration-300"
                style={{ width: `${((Object.keys(selectedAnswers).length) / AI_READINESS_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-4">
              <p className="text-sm sm:text-base font-extrabold text-[#2D2226] leading-relaxed">
                {AI_READINESS_QUESTIONS[currentQuestionIdx].question}
              </p>

              <div className="space-y-2.5">
                {AI_READINESS_QUESTIONS[currentQuestionIdx].options.map((opt, oIdx) => {
                  const qId = AI_READINESS_QUESTIONS[currentQuestionIdx].id;
                  const isSelected = selectedAnswers[qId] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelectOption(qId, oIdx)}
                      className={`w-full text-left p-3.5 rounded-xl text-xs transition-all border cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? 'bg-[#722F45] text-white border-[#722F45] font-bold shadow-xs'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/70 hover:border-[#722F45] hover:bg-[#FAF4EE]/40'
                      }`}
                      aria-pressed={isSelected}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 transition-colors ${
                        isSelected ? 'bg-white text-[#722F45]' : 'bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]'
                      }`}>
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <div className="space-y-1 flex-1">
                        <span className="leading-relaxed">{opt.text}</span>
                      </div>
                      <div className="shrink-0 mt-0.5">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                          isSelected ? 'border-white bg-white' : 'border-[#D5A3AE] bg-transparent'
                        }`}>
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-[#722F45]" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={currentQuestionIdx === 0}
              onClick={handlePrevQuestion}
              className="px-4 py-2.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-xs font-bold text-[#722F45] disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>

            <div className="flex items-center gap-2">
              {currentQuestionIdx < AI_READINESS_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitAssessment}
                  className="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold shadow-md cursor-pointer inline-flex items-center gap-1.5"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>Submit Assessment &amp; Calculate Score</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* 5 AI SKILL CARDS (DETERMINISTIC SCORES)                    */}
      {/* ========================================================== */}
      <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-[#722F45] font-serif-accent">
            The 5 Core AI Readiness Domains
          </h2>
          <p className="text-xs text-[#5A454C]">
            {latestAttempt ? (
              <span>Scores computed from your completed assessment on {new Date(latestAttempt.completedAt).toLocaleDateString()}.</span>
            ) : (
              <span className="text-[#8C4057] font-bold">Showing baseline baseline view — complete the assessment above to measure your personal scores across these 5 domains.</span>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeSkills.map((skill) => (
            <div key={skill.areaKey} className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold text-[#722F45]">{skill.areaName}</span>
                <span className="font-extrabold text-emerald-800 tabular-nums">{skill.score}%</span>
              </div>
              <p className="text-[11px] text-[#5A454C] leading-relaxed">
                {skill.description}
              </p>
              <div className="w-full bg-[#FAF4EE] h-2 rounded-full overflow-hidden border border-[#D5A3AE]/40">
                <div
                  className="bg-[#722F45] h-full rounded-full transition-all"
                  style={{ width: `${skill.score}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-bold text-[#6C55F5] pt-1">
                <span>Status: <strong className="text-[#722F45]">{skill.status}</strong></span>
                <span className="tabular-nums">Points: {skill.earnedPoints}/{skill.maxPoints}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================== */}
      {/* PERSONALIZED PRIORITY SKILLS & 4-WEEK LEARNING PLAN        */}
      {/* ========================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Key Skills to Learn for Future / Priority Gaps */}
        <div className="p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#8C4057]" />
              <h3 className="font-bold text-base text-[#722F45] font-serif-accent">
                Priority Improvement Focus: {latestAttempt ? latestAttempt.priorityGap : 'Prompting & Communication'}
              </h3>
            </div>
            <p className="text-xs text-[#5A454C] leading-relaxed">
              Based on your assessment results, strengthening this domain will yield the highest practical impact for your studies in <strong className="text-[#722F45]">{specialization}</strong>.
            </p>

            <div className="space-y-2.5">
              {fallbackDiagnostic.futureSkillsRoadmap.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#D5A3AE]/50">
                  <span className="w-5 h-5 rounded-full bg-[#722F45] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs font-semibold text-[#2D2226] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#D5A3AE]/40">
            <button
              type="button"
              onClick={onExploreCourses}
              className="text-xs font-bold text-[#722F45] hover:text-[#5C2436] flex items-center gap-1 cursor-pointer"
            >
              <span>Browse related courses in Course Explorer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Personalized 4-Week Learning Plan */}
        <div className="p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#8C4057]" />
              <h3 className="font-bold text-base text-[#722F45] font-serif-accent">
                Personalized 4-Week Action Plan
              </h3>
            </div>
            <span className="text-xs font-bold text-emerald-800 tabular-nums">
              {completedPlanCount}/4 completed
            </span>
          </div>

          <p className="text-xs text-[#5A454C]">
            Tailored specifically to your weakest assessed skill and chosen field: <strong className="text-[#722F45]">{specialization}</strong>.
          </p>

          <div className="space-y-3">
            {[
              { id: 'w1', week: fourWeekPlan.week1Learn },
              { id: 'w2', week: fourWeekPlan.week2Practice },
              { id: 'w3', week: fourWeekPlan.week3Apply },
              { id: 'w4', week: fourWeekPlan.week4Project },
            ].map((item, idx) => {
              const done = Boolean(planProgress[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTogglePlanTask(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                    done
                      ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                      : 'bg-white border-[#D5A3AE]/60 hover:border-[#722F45] text-[#2D2226]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => {}}
                    className="mt-1 accent-[#722F45] cursor-pointer"
                  />
                  <div className="space-y-1 flex-1">
                    <span className={`text-xs font-extrabold text-[#722F45] block ${done ? 'line-through opacity-80' : ''}`}>
                      {item.week.title}
                    </span>
                    <p className="text-[11px] text-[#5A454C] leading-relaxed">
                      {item.week.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* ========================================================== */}
      {/* RECOMMENDED AI TOOLS & REASSESSMENT HISTORY                */}
      {/* ========================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recommended AI Tools */}
        <div className="p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-[#8C4057]" />
            <h3 className="font-bold text-base text-[#722F45] font-serif-accent">
              Recommended AI Tools &amp; Subject Helpers ({specialization})
            </h3>
          </div>
          <p className="text-xs text-[#5A454C]">
            Verified external tools and PathFinder features appropriate for your field.
          </p>

          <div className="space-y-3">
            {fallbackDiagnostic.recommendedAITools.map((tool) => (
              <div key={tool.name} className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <h4 className="font-bold text-xs text-[#722F45]">{tool.name}</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF4EE] text-[#5A454C]">
                    {tool.category}
                  </span>
                </div>
                <p className="text-[11px] text-[#2D2226] font-medium leading-relaxed">
                  {tool.whyCrucial}
                </p>
                <p className="text-[10px] text-[#5A454C] italic">
                  How to use: {tool.useCaseForDomain}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Reassessment History */}
        <div className="p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#8C4057]" />
            <h3 className="font-bold text-base text-[#722F45] font-serif-accent">
              Assessment History &amp; Progress Reassessment
            </h3>
          </div>
          <p className="text-xs text-[#5A454C]">
            Saved historical assessment attempts stored locally using PathFinder storage.
          </p>

          {attempts.length === 0 ? (
            <div className="p-6 rounded-xl bg-white border border-[#D5A3AE]/50 text-center text-xs text-[#5A454C]">
              No saved assessment attempts yet. Click <strong className="text-[#722F45]">Start AI Readiness Assessment</strong> above to record your first score.
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {attempts.map((att, idx) => (
                <div key={att.id} className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="font-extrabold text-[#722F45]">
                      Attempt #{attempts.length - idx} (v{att.version ?? 1}) · {new Date(att.completedAt).toLocaleDateString()}
                    </span>
                    <p className="text-[11px] text-[#5A454C]">
                      Level: <strong className="text-[#2D2226]">{att.level}</strong> · Strongest: {att.strongestSkill}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setReviewAttempt(att);
                        setReviewQuestionIdx(0);
                        setIsReviewing(true);
                        setIsTakingAssessment(false);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-[#FAF4EE] hover:bg-[#FAF4EE]/80 text-[#722F45] border border-[#D5A3AE] text-[11px] font-bold cursor-pointer"
                    >
                      Review
                    </button>
                    <div className="text-right">
                      <strong className="text-base font-extrabold text-emerald-800 tabular-nums">{att.overallScore}%</strong>
                      <span className="text-[10px] text-[#6C555C] block">Overall Score</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
