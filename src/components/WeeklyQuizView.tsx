import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  CheckSquare,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Info,
  X,
  Calendar,
  Clock,
  History,
  Award,
  Sparkles,
  Wrench
} from 'lucide-react';
import { StudentProfile } from '../types';
import {
  WeeklyQuizAttemptResult,
  WeeklyQuizDefinition,
  WeeklyQuizTargetLevel
} from '../data/weeklyQuizData';
import { storageService } from '../services/storageService';
import {
  getContinuousWeeklyQuizzes,
  getWeeklyCycleContext
} from '../services/weeklyQuizService';
import {
  resolveDiplomaBranchInfo,
  resolveStudentAcademicCategory
} from '../utils/studentEligibility';

export type { WeeklyQuizAttemptResult };

interface WeeklyQuizViewProps {
  profile: StudentProfile | null;
  onOpenProfileModal: () => void;
}

type StatusFilter = 'all' | 'pending' | 'completed';

export const WeeklyQuizView: React.FC<WeeklyQuizViewProps> = ({ profile, onOpenProfileModal }) => {
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [scoreResult, setScoreResult] = useState<{
    score: number;
    total: number;
    percentage: number;
    isPassed: boolean;
  } | null>(null);

  const [allSavedAttempts, setAllSavedAttempts] = useState<WeeklyQuizAttemptResult[]>(() =>
    storageService.getWeeklyQuizAttempts()
  );
  const [aiCachedByQuizId, setAiCachedByQuizId] = useState<Record<string, WeeklyQuizDefinition>>(() =>
    storageService.getCachedWeeklyAiQuizzes()
  );
  const [cycleTick, setCycleTick] = useState<number>(() => Date.now());
  const [activeTab, setActiveTab] = useState<'quizzes' | 'history'>('quizzes');
  const [selectedMonthFilter, setSelectedMonthFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const attemptedAiFetchKeysRef = useRef<Set<string>>(new Set());

  // Automatically check date/week rollover every 60s and when tab regains focus
  useEffect(() => {
    const refreshCycle = () => setCycleTick(Date.now());
    const intervalId = window.setInterval(refreshCycle, 60000);
    window.addEventListener('focus', refreshCycle);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', refreshCycle);
    };
  }, []);

  const cycleContext = useMemo(() => {
    void cycleTick;
    return getWeeklyCycleContext(new Date());
  }, [cycleTick]);

  const currentStudentId = useMemo(
    () => storageService.getOrCreateStudentId(profile),
    [profile]
  );

  // Sync persisted attempts from backend while preserving all local/legacy attempts
  useEffect(() => {
    let active = true;
    storageService.syncWeeklyQuizAttemptsWithServer(currentStudentId).then((merged) => {
      if (active) {
        setAllSavedAttempts(merged);
      }
    });
    return () => {
      active = false;
    };
  }, [currentStudentId]);

  const studentCategory = useMemo(
    () => resolveStudentAcademicCategory(profile),
    [profile]
  );

  const targetQuizCategory: WeeklyQuizTargetLevel = useMemo(() => {
    if (studentCategory === 'Intermediate') return 'Intermediate';
    if (studentCategory === 'Degree') return 'Degree';
    if (studentCategory === 'MBA') return 'MBA';
    if (studentCategory === 'Diploma') return 'Diploma';
    return 'General';
  }, [studentCategory]);

  const diplomaInfo = useMemo(
    () => (targetQuizCategory === 'Diploma' ? resolveDiplomaBranchInfo(profile) : null),
    [targetQuizCategory, profile]
  );

  const hasExplicitDiplomaBranch = useMemo(() => {
    if (targetQuizCategory !== 'Diploma' || !profile) return true;
    return Boolean(
      (profile.specialization && profile.specialization.trim()) ||
        (profile.branchOrCombination && profile.branchOrCombination.trim()) ||
        (profile.streamOrGroup && profile.streamOrGroup.trim())
    );
  }, [targetQuizCategory, profile]);

  // Build continuous quizzes from Week 1 through 48 (all 12 months / 1-year continuous learning)
  const visibleQuizzes = useMemo(
    () =>
      getContinuousWeeklyQuizzes({
        targetLevel: targetQuizCategory,
        profile,
        upToWeekNumber: Math.max(cycleContext.currentWeekNumber, 48),
        aiCachedByQuizId
      }),
    [targetQuizCategory, profile, cycleContext.currentWeekNumber, aiCachedByQuizId]
  );



  // Optional one-time cached AI enrichment for the active Week 5+ cycle (zero repeat API calls)
  useEffect(() => {
    const weekNum = cycleContext.currentWeekNumber;
    if (weekNum < 5) return;

    const currentQuiz = visibleQuizzes.find((q) => q.weekNumber === weekNum);
    if (!currentQuiz) return;
    if (aiCachedByQuizId[currentQuiz.id]) return;

    const yearTier = diplomaInfo ? `y${diplomaInfo.yearNumber}` : 'all';
    const requestKey = `${weekNum}:${targetQuizCategory}:${diplomaInfo?.branchKey || 'core'}:${yearTier}`;
    if (attemptedAiFetchKeysRef.current.has(requestKey)) return;
    attemptedAiFetchKeysRef.current.add(requestKey);

    const recentStems = visibleQuizzes
      .filter((q) => q.weekNumber >= Math.max(1, weekNum - 6) && q.weekNumber < weekNum)
      .flatMap((q) => q.questions.map((ques) => ques.question.slice(0, 120)))
      .slice(0, 36);

    let cancelled = false;
    fetch('/api/weekly-quiz/ai-cycle', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weekNumber: weekNum,
        targetLevel: targetQuizCategory,
        branchKey: diplomaInfo?.branchKey || 'core',
        branchLabel: diplomaInfo?.branchLabel || '',
        yearSemesterLabel: currentQuiz.yearSemesterLabel || '',
        yearTier,
        quizId: currentQuiz.id,
        excludeStems: recentStems
      })
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.quiz || !Array.isArray(data.quiz.questions) || data.quiz.questions.length === 0) {
          return;
        }
        const mergedQuiz: WeeklyQuizDefinition = {
          ...currentQuiz,
          ...data.quiz,
          id: currentQuiz.id,
          monthNumber: currentQuiz.monthNumber,
          weekInMonth: currentQuiz.weekInMonth,
          dateRangeLabel: currentQuiz.dateRangeLabel,
          source: 'ai_cached'
        };
        const updatedCache = storageService.saveCachedWeeklyAiQuiz(mergedQuiz);
        setAiCachedByQuizId(updatedCache);
      })
      .catch(() => {
        // Continuous question bank remains seamlessly active offline/without API key
      });

    return () => {
      cancelled = true;
    };
  }, [cycleContext.currentWeekNumber, targetQuizCategory, diplomaInfo, visibleQuizzes, aiCachedByQuizId]);

  // All attempts for this student across all weeks, months, categories & branches (newest first)
  const studentAttempts = useMemo(
    () =>
      allSavedAttempts
        .filter((r) => !r.studentId || r.studentId === currentStudentId)
        .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()),
    [allSavedAttempts, currentStudentId]
  );

  // Lookup map of attempts indexed by quizId
  const attemptsByQuizId = useMemo(() => {
    const map = new Map<string, WeeklyQuizAttemptResult[]>();
    for (const att of studentAttempts) {
      const list = map.get(att.quizId) || [];
      list.push(att);
      map.set(att.quizId, list);
    }
    return map;
  }, [studentAttempts]);

  const completedVisibleQuizCount = useMemo(() => {
    let count = 0;
    visibleQuizzes.forEach((q) => {
      if ((attemptsByQuizId.get(q.id)?.length || 0) > 0) {
        count++;
      }
    });
    return count;
  }, [visibleQuizzes, attemptsByQuizId]);

  const completedMonthsCount = useMemo(() => {
    let count = 0;
    for (let m = 1; m <= 12; m++) {
      const monthWeeks = visibleQuizzes.filter(q => (q.monthNumber || Math.floor((q.weekNumber - 1) / 4) + 1) === m);
      const allMonthCompleted = monthWeeks.length > 0 && monthWeeks.every(q => (attemptsByQuizId.get(q.id)?.length || 0) > 0);
      if (allMonthCompleted) count++;
    }
    return count;
  }, [visibleQuizzes, attemptsByQuizId]);

  const currentWeekQuiz = useMemo(
    () =>
      visibleQuizzes.find((q) => q.weekNumber === cycleContext.currentWeekNumber) ||
      visibleQuizzes[visibleQuizzes.length - 1],
    [visibleQuizzes, cycleContext.currentWeekNumber]
  );

  const availableMonths = useMemo(() => {
    const months = new Set<number>();
    visibleQuizzes.forEach((q) => {
      months.add(q.monthNumber || Math.floor((q.weekNumber - 1) / 4) + 1);
    });
    return Array.from(months).sort((a, b) => b - a);
  }, [visibleQuizzes]);

  const filteredQuizzes = useMemo(() => {
    return [...visibleQuizzes]
      .filter((quiz) => {
        const month = quiz.monthNumber || Math.floor((quiz.weekNumber - 1) / 4) + 1;
        if (selectedMonthFilter !== 'all' && month !== selectedMonthFilter) {
          return false;
        }
        const isCompleted = (attemptsByQuizId.get(quiz.id)?.length || 0) > 0;
        if (statusFilter === 'completed' && !isCompleted) return false;
        if (statusFilter === 'pending' && isCompleted) return false;
        return true;
      })
      .sort((a, b) => b.weekNumber - a.weekNumber);
  }, [visibleQuizzes, selectedMonthFilter, statusFilter, attemptsByQuizId]);

  // Reset active quiz if profile category/branch switches away from the currently open quiz
  useEffect(() => {
    if (selectedQuizId && !visibleQuizzes.some((q) => q.id === selectedQuizId)) {
      setSelectedQuizId(null);
      setUserAnswers({});
      setIsSubmitted(false);
      setScoreResult(null);
    }
  }, [selectedQuizId, visibleQuizzes]);

  const activeQuiz: WeeklyQuizDefinition | undefined = visibleQuizzes.find(
    (q) => q.id === selectedQuizId
  );

  const handleOpenQuiz = (quizId: string) => {
    setSelectedQuizId(quizId);
    setUserAnswers({});
    setIsSubmitted(false);
    setScoreResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    let correctCount = 0;
    activeQuiz.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctOptionId) {
        correctCount++;
      }
    });

    const total = activeQuiz.questions.length;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const isPassed = percentage >= activeQuiz.passingScorePercent;

    const newAttempt: WeeklyQuizAttemptResult = {
      attemptId: `wkq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      studentId: currentStudentId,
      quizId: activeQuiz.id,
      quizTitle: activeQuiz.title,
      studentLevel: activeQuiz.targetLevel,
      weekNumber: activeQuiz.weekNumber,
      monthNumber: activeQuiz.monthNumber || Math.floor((activeQuiz.weekNumber - 1) / 4) + 1,
      dateRangeLabel: activeQuiz.dateRangeLabel,
      branchKey: activeQuiz.branchKey,
      branchLabel: activeQuiz.branchLabel,
      yearOfStudy: profile?.yearOfStudy,
      semester: profile?.semester,
      source: activeQuiz.source,
      score: correctCount,
      totalQuestions: total,
      percentage,
      completedAt: new Date().toISOString(),
      answers: { ...userAnswers },
      isPassed
    };

    const updatedAll = storageService.saveWeeklyQuizAttempt(newAttempt);
    setAllSavedAttempts(updatedAll);
    void storageService.saveWeeklyQuizAttemptToServer(newAttempt);

    setScoreResult({ score: correctCount, total, percentage, isPassed });
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setScoreResult(null);
  };

  const handleBackToCatalog = () => {
    setSelectedQuizId(null);
    setUserAnswers({});
    setIsSubmitted(false);
    setScoreResult(null);
  };

  const studentLabelDisplay = useMemo(() => {
    if (studentCategory === 'Incomplete') return 'Profile Setup Needed (General Fallback)';
    if (studentCategory === 'Other') return `${profile?.educationLevel || 'Other'} (General Fallback)`;
    if (studentCategory === 'Diploma') {
      return `Diploma / Polytechnic · ${diplomaInfo?.shortLabel || 'Engineering'}`;
    }
    return `${studentCategory} Student`;
  }, [studentCategory, profile?.educationLevel, diplomaInfo]);

  const studentSubLabelDisplay = useMemo(() => {
    if (targetQuizCategory === 'Diploma' && diplomaInfo) {
      return [
        diplomaInfo.branchLabel,
        diplomaInfo.yearOfStudy,
        diplomaInfo.semester
      ]
        .filter(Boolean)
        .join(' · ');
    }
    const parts = [
      profile?.classOrDegree || profile?.course,
      profile?.branchOrCombination || profile?.streamOrGroup,
      profile?.yearOfStudy,
      profile?.semester
    ].filter(Boolean);
    return parts.join(' · ');
  }, [targetQuizCategory, diplomaInfo, profile]);

  const formatTimestamp = (iso: string): string => {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return iso;
    return dt.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  // ===========================================================================
  // ACTIVE QUIZ PLAYER VIEW
  // ===========================================================================
  if (activeQuiz) {
    const activeQuizAttempts = attemptsByQuizId.get(activeQuiz.id) || [];
    const activeMonth = activeQuiz.monthNumber || Math.floor((activeQuiz.weekNumber - 1) / 4) + 1;

    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-[#722F45] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleBackToCatalog}
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-[#E8D5C4] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  &larr; Back to Weekly Quizzes
                </button>
                <span className="px-2.5 py-0.5 rounded-full bg-[#D5A3AE]/30 text-xs font-semibold text-[#E8D5C4] border border-[#D5A3AE]/50">
                  Month {activeMonth} &bull; Week {activeQuiz.weekNumber}
                </span>
                {activeQuiz.dateRangeLabel && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs font-medium text-[#FAF4EE]">
                    {activeQuiz.dateRangeLabel}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold text-white">
                  {activeQuiz.targetLevel === 'General'
                    ? 'General Fallback'
                    : activeQuiz.targetLevel === 'Diploma'
                    ? `Diploma · ${activeQuiz.branchLabel || 'Polytechnic'}`
                    : `${activeQuiz.targetLevel} Level`}
                </span>
                {activeQuizAttempts.length > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-xs font-semibold text-emerald-100 border border-emerald-300/30">
                    {activeQuizAttempts.length} Prior {activeQuizAttempts.length === 1 ? 'Attempt' : 'Attempts'}
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight font-serif-accent">
                {activeQuiz.title}
              </h1>
              <p className="text-xs sm:text-sm text-[#FAF4EE]/90">
                {activeQuiz.description}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right bg-white/10 px-4 py-2.5 rounded-2xl border border-white/15">
                <span className="text-[10px] uppercase text-[#E8D5C4] block font-bold">Passing Mark</span>
                <span className="text-lg font-bold text-white">{activeQuiz.passingScorePercent}%</span>
              </div>
            </div>
          </div>
        </div>

        {isSubmitted && scoreResult && (
          <div
            className={`p-6 rounded-2xl border shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 ${
              scoreResult.isPassed
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md ${
                  scoreResult.isPassed ? 'bg-emerald-600' : 'bg-amber-600'
                }`}
              >
                {scoreResult.isPassed ? <CheckCircle2 className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  {scoreResult.isPassed ? 'Quiz Passed Successfully!' : 'Quiz Completed — Review Explanations'}
                </h3>
                <p className="text-xs sm:text-sm opacity-90 mt-0.5">
                  You scored <strong className="font-bold">{scoreResult.score} / {scoreResult.total}</strong> ({scoreResult.percentage}%). Required to pass: {activeQuiz.passingScorePercent}%.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleResetQuiz}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white hover:bg-opacity-80 text-[#722F45] text-xs font-bold border border-[#722F45]/30 shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
              <button
                type="button"
                onClick={handleBackToCatalog}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {activeQuiz.questions.map((q, idx) => {
            const selectedOption = userAnswers[q.id];
            const isCorrect = selectedOption === q.correctOptionId;

            return (
              <div
                key={q.id}
                className="bg-[#FFF9F2] rounded-2xl p-5 sm:p-6 border border-[#D5A3AE]/60 shadow-xs space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#722F45] text-white text-[11px] font-bold">
                        Q{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold text-[#8C4057] uppercase tracking-wider">
                        {q.category}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#2D2226] leading-relaxed pt-1">
                      {q.question}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1" role="radiogroup" aria-label={`Question ${idx + 1}`}>
                  {q.options.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    const isTargetCorrect = isSubmitted && opt.id === q.correctOptionId;
                    const isWrongSelection = isSubmitted && isSelected && !isCorrect;

                    let optionStyle = 'bg-white border-[#D5A3AE]/50 text-[#2D2226] hover:border-[#722F45]';
                    if (isSelected && !isSubmitted) {
                      optionStyle = 'bg-[#722F45]/10 border-[#722F45] text-[#722F45] font-semibold';
                    }
                    if (isTargetCorrect) {
                      optionStyle = 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold';
                    } else if (isWrongSelection) {
                      optionStyle = 'bg-rose-100 border-rose-500 text-rose-900 font-semibold';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectAnswer(q.id, opt.id)}
                        disabled={isSubmitted}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                              isSelected || isTargetCorrect
                                ? 'bg-[#722F45] text-white'
                                : 'bg-[#E8D5C4]/60 text-[#722F45]'
                            }`}
                          >
                            {opt.id}
                          </span>
                          <span className="text-xs sm:text-sm leading-normal">{opt.text}</span>
                        </div>

                        {isSubmitted && (
                          <div className="shrink-0">
                            {isTargetCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-700" />}
                            {isWrongSelection && <X className="w-5 h-5 text-rose-700" />}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <div
                    className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5 mb-1">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span className="text-emerald-800">Correct Answer</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                          <span className="text-rose-800">Incorrect (Correct Option: {q.correctOptionId})</span>
                        </>
                      )}
                    </div>
                    <p className="text-[#5A454C]">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!isSubmitted && (
          <div className="sticky bottom-6 z-30 bg-[#E8D5C4] p-4 rounded-2xl shadow-xl border border-[#D5A3AE] flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#722F45] block">
                {Object.keys(userAnswers).length} / {activeQuiz.questions.length} questions answered
              </span>
              <span className="text-[11px] text-[#6C555C]">
                Answers and explanations unlock immediately after submission.
              </span>
            </div>

            <button
              type="button"
              onClick={handleSubmitQuiz}
              disabled={Object.keys(userAnswers).length === 0}
              className="px-6 py-3 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Submit Weekly Quiz</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // ===========================================================================
  // WEEKLY QUIZ HUB DASHBOARD VIEW
  // ===========================================================================
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Banner */}
      <div className="bg-[#722F45] text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-[#E8D5C4]">
              <CheckSquare className="w-3.5 h-3.5 text-[#D5A3AE] shrink-0" />
              <span>
                Continuous Weekly Assessment Cycle &bull; Month {cycleContext.currentMonthNumber} &bull; Week {cycleContext.currentWeekNumber}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif-accent leading-tight">
              Weekly Quiz Hub
            </h1>
            <p className="text-xs sm:text-sm text-[#FAF4EE]/90 leading-relaxed">
              Ongoing calendar-based weekly assessments tailored for{' '}
              <strong className="text-white font-bold">
                {targetQuizCategory === 'General'
                  ? 'General Fallback'
                  : targetQuizCategory === 'Diploma'
                  ? `Diploma / Polytechnic (${diplomaInfo?.branchLabel || 'Engineering'})`
                  : targetQuizCategory}
              </strong>{' '}
              students. New quizzes unlock automatically every week across months covering{' '}
              {targetQuizCategory === 'Diploma'
                ? 'Technical Fundamentals, Practical Lab & Workshop Concepts, Aptitude, Reasoning, GK, and AI/Technology.'
                : 'Subject Knowledge, Aptitude & Reasoning, General Knowledge, AI & Technology, and Career & Industry.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shrink-0 text-center max-w-xs">
            <span className="text-[10px] uppercase tracking-wider text-[#E8D5C4] block font-bold">
              Active Student Category
            </span>
            <span className="text-base sm:text-lg font-bold text-white mt-0.5 block">
              {studentLabelDisplay}
            </span>
            {studentSubLabelDisplay && (
              <span className="text-[11px] text-[#FAF4EE]/85 block mt-1 leading-snug">
                {studentSubLabelDisplay}
              </span>
            )}
            <button
              type="button"
              onClick={onOpenProfileModal}
              className="mt-2.5 px-3 py-1 rounded-lg bg-white text-[#722F45] text-xs font-bold hover:bg-[#FAF4EE] transition-all cursor-pointer"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Incomplete / Other Profile Fallback Notice */}
      {targetQuizCategory === 'General' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] border-2 border-amber-300 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm font-extrabold text-[#722F45]">
                {studentCategory === 'Incomplete'
                  ? 'Profile Incomplete — Showing General Fallback Weekly Quizzes'
                  : 'General Fallback Weekly Quizzes Active'}
              </h2>
              <p className="text-xs text-[#5A454C] leading-relaxed">
                {studentCategory === 'Incomplete'
                  ? 'Select Intermediate, Diploma / Polytechnic, Undergraduate (Degree), or Postgraduate (MBA) in your student profile to unlock category-specific continuous weekly quizzes.'
                  : `Your current education level (${profile?.educationLevel}) is outside Intermediate, Diploma/Polytechnic, Degree, and MBA tracks, so clearly labelled General Fallback Quizzes are shown.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
          >
            Update Profile
          </button>
        </div>
      )}

      {/* Diploma Profile Branch Completion Prompt */}
      {targetQuizCategory === 'Diploma' && !hasExplicitDiplomaBranch && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] border-2 border-[#D5A3AE] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Wrench className="w-5 h-5 text-[#722F45] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm font-extrabold text-[#722F45]">
                Select Your Diploma / Polytechnic Branch &amp; Semester
              </h2>
              <p className="text-xs text-[#5A454C] leading-relaxed">
                Add your exact Polytechnic branch (Computer, Electrical, Mechanical, Civil, ECE, Chemical, Pharmacy, etc.) and year/semester in your profile to receive branch-tailored technical and lab quizzes.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
          >
            Set Diploma Branch
          </button>
        </div>
      )}

      {/* Active Week Cycle Banner */}
      {currentWeekQuiz && (
        <div className="rounded-3xl bg-gradient-to-r from-[#FFF9F2] to-[#FAF0E6] border-2 border-[#722F45]/30 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#722F45] text-white text-xs font-bold inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Current Active Cycle: Month {cycleContext.currentMonthNumber} &bull; Week {cycleContext.currentWeekNumber}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E8D5C4] text-[#722F45] text-xs font-semibold">
                {cycleContext.currentWeekWindow.dateRangeLabel}
              </span>
              {currentWeekQuiz.source === 'ai_cached' && (
                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-semibold inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Fresh Cycle
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#2D2226] font-serif-accent">
              {currentWeekQuiz.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#5A454C] max-w-3xl">
              {currentWeekQuiz.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <div className="text-xs text-[#6C555C] inline-flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-xl border border-[#D5A3AE]/50">
              <Clock className="w-3.5 h-3.5 text-[#722F45]" />
              <span>
                Week {cycleContext.nextWeekWindow.weekNumber} unlocks in{' '}
                <strong className="text-[#722F45]">
                  {cycleContext.daysUntilNextWeek}{' '}
                  {cycleContext.daysUntilNextWeek === 1 ? 'day' : 'days'}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleOpenQuiz(currentWeekQuiz.id)}
              className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>
                {(attemptsByQuizId.get(currentWeekQuiz.id)?.length || 0) > 0
                  ? `Retake Week ${currentWeekQuiz.weekNumber}`
                  : `Start Week ${currentWeekQuiz.weekNumber} Quiz`}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
            1-Year Learning Progress (12 Months)
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-[#722F45] mt-1 block tabular-nums">
            {completedMonthsCount} / 12 Months
          </span>
          <span className="text-xs text-[#5A454C] block mt-0.5">
            Continuous 365-day curriculum (Months 1–12 unlocked automatically)
          </span>
        </div>
        <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
            Quizzes Completed ({targetQuizCategory})
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1 block tabular-nums">
            {completedVisibleQuizCount} / {visibleQuizzes.length}
          </span>
          <span className="text-xs text-[#5A454C] block mt-0.5">
            {studentAttempts.length} total saved {studentAttempts.length === 1 ? 'attempt' : 'attempts'} across all months
          </span>
        </div>
        <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
          <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
            {targetQuizCategory === 'Diploma' ? 'Polytechnic Branch & Term' : 'Active Student Track'}
          </span>
          <span className="text-lg sm:text-xl font-extrabold text-[#722F45] mt-1 block">
            {targetQuizCategory === 'Diploma'
              ? diplomaInfo?.shortLabel || 'Polytechnic'
              : targetQuizCategory === 'General'
              ? 'General Fallback'
              : targetQuizCategory}
          </span>
          <span className="text-xs text-[#5A454C] block mt-0.5">
            {targetQuizCategory === 'Diploma' && diplomaInfo
              ? [diplomaInfo.yearOfStudy, diplomaInfo.semester].filter(Boolean).join(' · ') || diplomaInfo.rigorTier
              : 'Full 1-year progression (Months 1–12)'}
          </span>
        </div>
      </div>

      {/* Section Switcher: Weekly Cycles vs Persistent History */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5A3AE]/50 pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('quizzes')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2 ${
              activeTab === 'quizzes'
                ? 'bg-[#722F45] text-white shadow-sm'
                : 'bg-[#FFF9F2] text-[#722F45] border border-[#D5A3AE]/60 hover:bg-[#FAF0E6]'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span>Weekly Quizzes ({visibleQuizzes.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2 ${
              activeTab === 'history'
                ? 'bg-[#722F45] text-white shadow-sm'
                : 'bg-[#FFF9F2] text-[#722F45] border border-[#D5A3AE]/60 hover:bg-[#FAF0E6]'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Quiz History &amp; Past Results ({studentAttempts.length})</span>
          </button>
        </div>

        {activeTab === 'quizzes' && (
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'pending', 'completed'] as StatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#722F45]/15 text-[#722F45] border border-[#722F45]'
                    : 'bg-white text-[#6C555C] border border-[#D5A3AE]/50 hover:border-[#722F45]/50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: CONTINUOUS WEEKLY QUIZZES BY MONTH */}
      {activeTab === 'quizzes' && (
        <div className="space-y-5">
          {/* Month Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedMonthFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedMonthFilter === 'all'
                    ? 'bg-[#722F45] text-white'
                    : 'bg-[#FFF9F2] text-[#722F45] border border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/40'
                }`}
              >
                All 12 Months (Months 1–12)
              </button>
              {availableMonths.map((m) => {
                const startW = (m - 1) * 4 + 1;
                const endW = m * 4;
                const monthWeeks = visibleQuizzes.filter(q => (q.monthNumber || Math.floor((q.weekNumber - 1) / 4) + 1) === m);
                const isMonthCompleted = monthWeeks.length > 0 && monthWeeks.every(q => (attemptsByQuizId.get(q.id)?.length || 0) > 0);

                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMonthFilter(m)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                      selectedMonthFilter === m
                        ? 'bg-[#722F45] text-white'
                        : isMonthCompleted
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                        : 'bg-[#FFF9F2] text-[#722F45] border border-[#D5A3AE]/60 hover:bg-[#E8D5C4]/40'
                    }`}
                  >
                    <span>Month {m}</span>
                    {isMonthCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#6C555C] font-medium">
              4 active categories every week: Intermediate, Degree, MBA &amp; Diploma/Polytechnic
            </span>
          </div>

          {filteredQuizzes.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#FFF9F2] border border-[#D5A3AE]/60 text-center space-y-2">
              <p className="text-sm font-bold text-[#722F45]">No weekly quizzes match the selected filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedMonthFilter('all');
                  setStatusFilter('all');
                }}
                className="px-4 py-2 rounded-xl bg-[#722F45] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredQuizzes.map((quiz) => {
                const quizAttempts = attemptsByQuizId.get(quiz.id) || [];
                const latestAttempt = quizAttempts[0];
                const bestScore =
                  quizAttempts.length > 0
                    ? Math.max(...quizAttempts.map((a) => a.percentage))
                    : null;
                const isCompleted = quizAttempts.length > 0;
                const isCurrentWeek = quiz.weekNumber === cycleContext.currentWeekNumber;
                const monthNumber = quiz.monthNumber || Math.floor((quiz.weekNumber - 1) / 4) + 1;

                return (
                  <div
                    key={quiz.id}
                    className={`bg-[#FFF9F2] rounded-3xl p-6 border shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6 relative group ${
                      isCurrentWeek ? 'border-[#722F45] ring-1 ring-[#722F45]/20' : 'border-[#D5A3AE]/70'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-[#722F45] text-white text-xs font-bold">
                            Month {monthNumber} &bull; Week {quiz.weekNumber}
                          </span>
                          {isCurrentWeek && (
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold border border-amber-300">
                              Active This Week
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#E8D5C4] text-[#722F45] text-[11px] font-semibold border border-[#D5A3AE]">
                            {quiz.targetLevel === 'General'
                              ? 'General Fallback'
                              : quiz.targetLevel === 'Diploma'
                              ? `Diploma · ${diplomaInfo?.shortLabel || 'Polytechnic'}`
                              : `${quiz.targetLevel} Level`}
                          </span>
                          {isCompleted && latestAttempt && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                                latestAttempt.isPassed
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Latest: {latestAttempt.percentage}%
                            </span>
                          )}
                        </div>
                      </div>

                      {quiz.dateRangeLabel && (
                        <div className="text-[11px] font-medium text-[#8C4057] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>{quiz.dateRangeLabel}</span>
                          {quiz.yearSemesterLabel && (
                            <>
                              <span>&bull;</span>
                              <span>{quiz.yearSemesterLabel}</span>
                            </>
                          )}
                        </div>
                      )}

                      <h3 className="text-lg font-bold text-[#2D2226] group-hover:text-[#722F45] transition-colors">
                        {quiz.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#5A454C] leading-relaxed">
                        {quiz.description}
                      </p>

                      {isCompleted && bestScore !== null && (
                        <div className="text-[11px] font-semibold text-[#6C555C] bg-white/80 border border-[#D5A3AE]/40 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                          <span>
                            Completed &bull; {quizAttempts.length} {quizAttempts.length === 1 ? 'attempt' : 'attempts'}
                          </span>
                          <span className="font-bold text-[#722F45]">Best Score: {bestScore}%</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#D5A3AE]/40 flex items-center justify-between gap-4">
                      <div className="text-xs text-[#6C555C]">
                        <span className="font-bold text-[#2D2226]">{quiz.questions.length} MCQs</span> &bull; Pass mark: {quiz.passingScorePercent}%
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenQuiz(quiz.id)}
                        className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center gap-2"
                      >
                        <span>{isCompleted ? 'Retake Quiz' : 'Start Quiz'}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PERSISTENT QUIZ HISTORY & PAST RESULTS */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#722F45] font-serif-accent">
                Saved Weekly Quiz History &amp; Past Results
              </h2>
              <p className="text-xs text-[#5A454C]">
                All previous weeks and previous months remain permanently accessible by week, category, and branch.
              </p>
            </div>
          </div>

          {studentAttempts.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#FFF9F2] border border-[#D5A3AE]/60 text-center space-y-3">
              <Award className="w-10 h-10 text-[#8C4057] mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#722F45]">No Weekly Quiz Attempts Yet</h3>
                <p className="text-xs text-[#5A454C]">
                  Complete your first weekly quiz and every attempt across all weeks and months will appear here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('quizzes')}
                className="px-4 py-2 rounded-xl bg-[#722F45] text-white text-xs font-bold cursor-pointer"
              >
                Browse Weekly Quizzes
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {studentAttempts.map((att, index) => {
                const matchingQuiz = visibleQuizzes.find((q) => q.id === att.quizId);
                const inferredMonth =
                  att.monthNumber ||
                  (att.weekNumber ? Math.floor((att.weekNumber - 1) / 4) + 1 : undefined);

                return (
                  <div
                    key={att.attemptId || `${att.quizId}_${att.completedAt}_${index}`}
                    className="bg-[#FFF9F2] rounded-2xl p-4 sm:p-5 border border-[#D5A3AE]/60 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {att.weekNumber && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#722F45] text-white text-[11px] font-bold">
                            {inferredMonth ? `Month ${inferredMonth} · ` : ''}Week {att.weekNumber}
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E8D5C4] text-[#722F45] text-[11px] font-semibold">
                          {att.studentLevel === 'Diploma' && att.branchLabel
                            ? `Diploma · ${att.branchLabel}`
                            : att.studentLevel}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            att.isPassed
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {att.isPassed ? 'Passed' : 'Completed'}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#2D2226]">{att.quizTitle}</h3>
                      <div className="text-xs text-[#6C555C] flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>Submitted: {formatTimestamp(att.completedAt)}</span>
                        {att.dateRangeLabel && <span>Cycle: {att.dateRangeLabel}</span>}
                        {(att.yearOfStudy || att.semester) && (
                          <span>{[att.yearOfStudy, att.semester].filter(Boolean).join(' · ')}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className="text-lg font-extrabold text-[#722F45] tabular-nums">
                          {att.score} / {att.totalQuestions} ({att.percentage}%)
                        </div>
                        <span className="text-[11px] text-[#6C555C]">Saved permanently</span>
                      </div>
                      {matchingQuiz && (
                        <button
                          type="button"
                          onClick={() => handleOpenQuiz(matchingQuiz.id)}
                          className="px-4 py-2 rounded-xl bg-white hover:bg-[#FAF0E6] text-[#722F45] border border-[#722F45]/40 text-xs font-bold transition-colors cursor-pointer"
                        >
                          Retake
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Honest Scope Note on Scheduling & Question Generation */}
      <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 flex items-start gap-2.5 text-xs text-[#5A454C]">
        <Info className="w-4 h-4 text-[#8C4057] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#722F45]">Continuous Schedule &amp; Scope Note:</strong> New weekly cycles unlock automatically each calendar week for Intermediate, Degree, MBA, and Diploma/Polytechnic tracks. Past months&apos; results are preserved permanently, and dated breaking Current Affairs remain omitted unless connected to a verified live news feed.
        </p>
      </div>
    </div>
  );
};
