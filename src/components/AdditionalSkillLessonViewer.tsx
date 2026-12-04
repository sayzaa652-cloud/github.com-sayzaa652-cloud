import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Zap,
  Trophy,
  Youtube,
  ExternalLink,
  BookOpen,
  Lightbulb,
  GitBranch,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertTriangle,
  ListOrdered,
  Target,
  Check,
  Award,
  PlayCircle,
  ShieldCheck,
  Loader2
} from 'lucide-react';
import { AdditionalSkillLesson, AdditionalSkillModule, QuizQuestion } from '../types';
import {
  checkTitleAlignment,
  validateYouTubeResourceLink,
  ValidatedYouTubeResource,
} from '../utils/youtubeValidation';

interface LiveVideoVerification {
  status: 'checking' | 'embeddable' | 'embed_blocked' | 'unavailable';
  exists: boolean;
  embeddable: boolean;
  watchUrl: string | null;
  embedUrl: string | null;
  verifiedTitle?: string;
  titleMatches?: boolean;
  message?: string;
}

const clientVideoVerifyCache = new Map<string, LiveVideoVerification>();

export interface QuizAttemptState {
  answers: Record<string, string>;
  submitted: boolean;
  score: number;
  total: number;
}

interface AdditionalSkillLessonViewerProps {
  course: AdditionalSkillModule;
  lesson: AdditionalSkillLesson;
  lessonIndex: number;
  totalLessons: number;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
  onSelectLesson: (lessonId: string) => void;
  quizState?: QuizAttemptState;
  onSaveQuizState: (lessonId: string, state: QuizAttemptState) => void;
  courseFinalQuizState?: QuizAttemptState;
  onSaveCourseFinalQuizState?: (courseId: string, state: QuizAttemptState) => void;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !['the', 'and', 'for', 'with', 'how', 'what', 'that', 'this', 'from', 'your', 'into', 'are', 'can'].includes(w));
}

function scoreMatch(targetText: string, queryWords: string[]): number {
  const lower = targetText.toLowerCase();
  let score = 0;
  for (const w of queryWords) {
    if (lower.includes(w)) score += 1;
  }
  return score;
}

export const AdditionalSkillLessonViewer: React.FC<AdditionalSkillLessonViewerProps> = ({
  course,
  lesson,
  lessonIndex,
  totalLessons,
  isCompleted,
  onToggleComplete,
  onSelectLesson,
  quizState,
  onSaveQuizState,
  courseFinalQuizState,
  onSaveCourseFinalQuizState
}) => {
  const [selectedBranchIdx, setSelectedBranchIdx] = useState<number>(0);
  const [selectedSubtopic, setSelectedSubtopic] = useState<string | null>(null);
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);
  const [showCourseFinalQuiz, setShowCourseFinalQuiz] = useState<boolean>(false);

  // Local draft answers synced with persisted quizState
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>(quizState?.answers || {});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(Boolean(quizState?.submitted));
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);

  // Course Final Quiz local draft state
  const [finalDraftAnswers, setFinalDraftAnswers] = useState<Record<string, string>>(courseFinalQuizState?.answers || {});
  const [finalSubmitted, setFinalSubmitted] = useState<boolean>(Boolean(courseFinalQuizState?.submitted));

  const quizSectionRef = useRef<HTMLDivElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  // Reset mind-map selection and exit final quiz when switching lesson
  useEffect(() => {
    setSelectedBranchIdx(0);
    const firstSub = lesson.mindMap?.branches?.[0]?.subtopics?.[0] || null;
    setSelectedSubtopic(firstSub);
    setHighlightedQuestionId(null);
    setSubmitWarning(null);
    setShowCourseFinalQuiz(false);
  }, [lesson.id]);

  // Sync persisted quiz state when lesson or saved quizState changes
  useEffect(() => {
    setDraftAnswers(quizState?.answers || {});
    setIsSubmitted(Boolean(quizState?.submitted));
  }, [lesson.id, quizState]);

  useEffect(() => {
    setFinalDraftAnswers(courseFinalQuizState?.answers || {});
    setFinalSubmitted(Boolean(courseFinalQuizState?.submitted));
  }, [course.id, courseFinalQuizState]);

  const lessonQuiz = lesson.quiz || [];
  const branches = lesson.mindMap?.branches || [];
  const activeBranch = branches[selectedBranchIdx] || branches[0];

  // Course Final Quiz questions (1-2 questions per lesson across the course, up to 10)
  const courseFinalQuestions: QuizQuestion[] = useMemo(() => {
    const collected: QuizQuestion[] = [];
    for (const l of course.lessons) {
      if (l.quiz && l.quiz.length > 0) {
        collected.push(l.quiz[0]);
        if (course.lessons.length <= 4 && l.quiz[1]) {
          collected.push(l.quiz[1]);
        }
      }
    }
    return collected.slice(0, 10);
  }, [course]);

  // Compute connected concept details for the active Mind Map selection
  const selectedConceptContext = useMemo(() => {
    if (!activeBranch) return null;
    const conceptTitle = selectedSubtopic || activeBranch.title;
    const queryWords = tokenize(`${activeBranch.title} ${selectedSubtopic || ''}`);

    // Best matching content section
    const sections = lesson.contentSections || [];
    const bestSection =
      [...sections].sort(
        (a, b) => scoreMatch(`${b.heading} ${b.body}`, queryWords) - scoreMatch(`${a.heading} ${a.body}`, queryWords)
      )[0] || null;

    // Best matching key terms / notes
    const keyTerms = lesson.conceptNotes?.keyTerms || [];
    const matchedTerms = keyTerms.filter((kt) => scoreMatch(`${kt.term} ${kt.definition}`, queryWords) > 0);
    const notesToShow = matchedTerms.length > 0 ? matchedTerms : keyTerms.slice(0, 2);

    // Best matching step / key point
    const allNotes = [
      ...(lesson.conceptNotes?.stepByStep || []),
      ...(lesson.keyPoints || [])
    ];
    const bestNoteLine =
      [...allNotes].sort((a, b) => scoreMatch(b, queryWords) - scoreMatch(a, queryWords))[0] ||
      lesson.conceptNotes?.howItWorks ||
      lesson.summary;

    // Best matching real-life example
    const examples = lesson.conceptNotes?.realLifeExamples || [];
    const bestExample =
      [...examples].sort((a, b) => scoreMatch(b, queryWords) - scoreMatch(a, queryWords))[0] ||
      lesson.practicalExerciseDetails?.realLifeTask ||
      lesson.practicalExercise ||
      'Apply this concept to an everyday student study or digital task.';

    // Best matching validated video resource (always prefer actual direct lesson video, never search-query links)
    const videos = (lesson.youtubeResources || [])
      .map((r) => ({ resource: r, validation: validateYouTubeResourceLink(r.url, r.videoId) }))
      .filter((item) => item.validation.isValid);
    const directVideos = videos.filter((item) => item.validation.kind === 'video');
    const pool = directVideos.length > 0 ? directVideos : videos;
    const bestVideoEntry =
      [...pool].sort(
        (a, b) =>
          scoreMatch(`${b.resource.title} ${b.resource.topicCovered}`, queryWords) -
          scoreMatch(`${a.resource.title} ${a.resource.topicCovered}`, queryWords)
      )[0] || null;

    // Best matching quiz questions (top 1-2)
    const matchedQuiz = [...lessonQuiz]
      .map((q) => ({
        q,
        score: scoreMatch(`${q.question} ${q.explanation}`, queryWords)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((item) => item.q);

    const explanationText =
      bestSection && scoreMatch(`${bestSection.heading} ${bestSection.body}`, queryWords) > 0
        ? `${bestSection.heading}: ${bestSection.body}`
        : `${conceptTitle} is part of "${activeBranch.title}" in ${lesson.title.replace(/^Lesson \d+:\s*/i, '')}. ${bestNoteLine}`;

    return {
      conceptTitle,
      branchTitle: activeBranch.title,
      explanation: explanationText,
      example: bestExample,
      relatedNote: bestNoteLine,
      keyTerms: notesToShow,
      video: bestVideoEntry
        ? {
            ...bestVideoEntry.resource,
            url: bestVideoEntry.validation.canonicalUrl || bestVideoEntry.resource.url,
          }
        : null,
      connectedQuiz: matchedQuiz
    };
  }, [activeBranch, selectedSubtopic, lesson, lessonQuiz]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (isSubmitted) return;
    setSubmitWarning(null);
    const nextAnswers = { ...draftAnswers, [questionId]: optionId };
    setDraftAnswers(nextAnswers);
  };

  const handleSubmitQuiz = () => {
    if (lessonQuiz.length === 0) return;
    const unanswered = lessonQuiz.filter((q) => !draftAnswers[q.id]);
    if (unanswered.length > 0) {
      setSubmitWarning(`Please answer all ${lessonQuiz.length} questions before submitting (${unanswered.length} remaining).`);
      return;
    }

    let correctCount = 0;
    for (const q of lessonQuiz) {
      if (draftAnswers[q.id] === q.correctAnswer) correctCount++;
    }

    setIsSubmitted(true);
    setSubmitWarning(null);
    onSaveQuizState(lesson.id, {
      answers: draftAnswers,
      submitted: true,
      score: correctCount,
      total: lessonQuiz.length
    });
  };

  const handleRetryQuiz = () => {
    setDraftAnswers({});
    setIsSubmitted(false);
    setSubmitWarning(null);
    onSaveQuizState(lesson.id, {
      answers: {},
      submitted: false,
      score: 0,
      total: lessonQuiz.length
    });
  };

  const handleSubmitFinalQuiz = () => {
    if (courseFinalQuestions.length === 0) return;
    const unanswered = courseFinalQuestions.filter((q) => !finalDraftAnswers[q.id]);
    if (unanswered.length > 0) {
      setSubmitWarning(`Please answer all ${courseFinalQuestions.length} final quiz questions (${unanswered.length} remaining).`);
      return;
    }
    let correctCount = 0;
    for (const q of courseFinalQuestions) {
      if (finalDraftAnswers[q.id] === q.correctAnswer) correctCount++;
    }
    setFinalSubmitted(true);
    setSubmitWarning(null);
    onSaveCourseFinalQuizState?.(course.id, {
      answers: finalDraftAnswers,
      submitted: true,
      score: correctCount,
      total: courseFinalQuestions.length
    });
  };

  const handleRetryFinalQuiz = () => {
    setFinalDraftAnswers({});
    setFinalSubmitted(false);
    setSubmitWarning(null);
    onSaveCourseFinalQuizState?.(course.id, {
      answers: {},
      submitted: false,
      score: 0,
      total: courseFinalQuestions.length
    });
  };

  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < totalLessons - 1 ? course.lessons[lessonIndex + 1] : null;

  // Validate all youtubeResources attached to this lesson strictly
  const validatedResources = useMemo(() => {
    return (lesson.youtubeResources || []).map((vid) => {
      const validation: ValidatedYouTubeResource = validateYouTubeResourceLink(vid.url, vid.videoId);
      const titleMatches =
        validation.kind === 'video' ? checkTitleAlignment(lesson.title, vid.title) : true;
      return {
        resource: vid,
        validation,
        titleMatches,
      };
    });
  }, [lesson.id, lesson.title, lesson.youtubeResources]);

  const primaryVideoEntry = useMemo(
    () => validatedResources.find((item) => item.validation.kind === 'video' && item.validation.isValid) || null,
    [validatedResources]
  );

  const primaryVideoId = primaryVideoEntry?.validation.videoId || null;
  const primaryWatchUrl = primaryVideoEntry?.validation.canonicalUrl || null;
  const primaryEmbedUrl = primaryVideoEntry?.validation.embedUrl || null;

  const [videoVerifyState, setVideoVerifyState] = useState<LiveVideoVerification>(() => {
    if (!primaryVideoId) {
      return {
        status: 'unavailable',
        exists: false,
        embeddable: false,
        watchUrl: null,
        embedUrl: null,
        message: 'No valid YouTube video ID is available for this lesson.',
      };
    }
    const cached = clientVideoVerifyCache.get(primaryVideoId);
    if (cached) return cached;
    return {
      status: 'checking',
      exists: true,
      embeddable: true,
      watchUrl: primaryWatchUrl,
      embedUrl: primaryEmbedUrl,
    };
  });

  useEffect(() => {
    if (!primaryVideoId || !primaryWatchUrl) {
      setVideoVerifyState({
        status: 'unavailable',
        exists: false,
        embeddable: false,
        watchUrl: null,
        embedUrl: null,
        message: 'No verified YouTube video ID is available for this lesson.',
      });
      return;
    }

    const cached = clientVideoVerifyCache.get(primaryVideoId);
    if (cached) {
      setVideoVerifyState(cached);
      return;
    }

    let cancelled = false;
    setVideoVerifyState({
      status: 'checking',
      exists: true,
      embeddable: true,
      watchUrl: primaryWatchUrl,
      embedUrl: primaryEmbedUrl,
    });

    fetch(
      `/api/youtube/verify?videoId=${encodeURIComponent(primaryVideoId)}&expectedTitle=${encodeURIComponent(
        primaryVideoEntry?.resource.title || lesson.title
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        let nextState: LiveVideoVerification;
        if (data?.exists && data?.embeddable && data?.embedUrl) {
          nextState = {
            status: 'embeddable',
            exists: true,
            embeddable: true,
            watchUrl: data.watchUrl || primaryWatchUrl,
            embedUrl: data.embedUrl || primaryEmbedUrl,
            verifiedTitle: data.title,
            titleMatches: data.titleMatches !== false,
          };
        } else if (data?.exists && !data?.embeddable) {
          nextState = {
            status: 'embed_blocked',
            exists: true,
            embeddable: false,
            watchUrl: data.watchUrl || primaryWatchUrl,
            embedUrl: null,
            verifiedTitle: data.title,
            titleMatches: data.titleMatches !== false,
            message:
              data.error ||
              'YouTube embedding is disabled by the creator for this video. Click "Watch on YouTube" to open it directly.',
          };
        } else {
          nextState = {
            status: 'unavailable',
            exists: false,
            embeddable: false,
            watchUrl: null,
            embedUrl: null,
            message: data?.error || 'This YouTube video is unavailable or has been deleted.',
          };
        }
        clientVideoVerifyCache.set(primaryVideoId, nextState);
        setVideoVerifyState(nextState);
      })
      .catch(() => {
        if (cancelled) return;
        // Network verification check failed transiently; keep direct Watch on YouTube link functional without claiming live embed verification
        setVideoVerifyState({
          status: 'embed_blocked',
          exists: true,
          embeddable: false,
          watchUrl: primaryWatchUrl,
          embedUrl: null,
          message:
            'Could not verify embedded playback right now. Use "Watch on YouTube" to open the verified video directly.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [primaryVideoId, primaryWatchUrl, primaryEmbedUrl, primaryVideoEntry?.resource.title, lesson.title]);

  const currentScore = isSubmitted
    ? lessonQuiz.filter((q) => draftAnswers[q.id] === q.correctAnswer).length
    : 0;

  return (
    <div className="space-y-6">
      {/* Lesson Header & Completion Action */}
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#D5A3AE]/50 pb-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C4057]">
              {course.title}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#722F45] border border-[#D5A3AE]/60">
              Lesson {lessonIndex + 1} of {totalLessons} &bull; {lesson.durationMinutes} Mins
            </span>
            {quizState?.submitted && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                Quiz Score: {quizState.score}/{quizState.total}
              </span>
            )}
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#722F45] leading-snug">
            {lesson.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {courseFinalQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => setShowCourseFinalQuiz((prev) => !prev)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                showCourseFinalQuiz
                  ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                  : 'bg-white text-[#722F45] border-[#D5A3AE] hover:bg-[#D5A3AE]/20'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>{showCourseFinalQuiz ? 'Back to Lesson' : 'Course Final Quiz'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-xs ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-[#722F45] text-white hover:bg-[#5C2436]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Lesson Completed ✓' : 'Mark as Complete'}</span>
          </button>
        </div>
      </div>

      {showCourseFinalQuiz ? (
        /* COURSE FINAL QUIZ PANEL */
        <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#D5A3AE] space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5A3AE]/40 pb-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                Comprehensive Course Assessment
              </span>
              <h4 className="text-lg font-extrabold text-[#722F45] mt-1.5">
                {course.title} — Final Course Quiz ({courseFinalQuestions.length} Questions)
              </h4>
            </div>
            {finalSubmitted && (
              <button
                type="button"
                onClick={handleRetryFinalQuiz}
                className="px-4 py-2 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] text-xs font-bold hover:bg-[#D5A3AE]/20 cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Final Quiz</span>
              </button>
            )}
          </div>

          {finalSubmitted && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-extrabold text-emerald-950">
                  Final Quiz Score: {courseFinalQuestions.filter((q) => finalDraftAnswers[q.id] === q.correctAnswer).length} / {courseFinalQuestions.length} (
                  {Math.round(
                    (courseFinalQuestions.filter((q) => finalDraftAnswers[q.id] === q.correctAnswer).length /
                      courseFinalQuestions.length) *
                      100
                  )}
                  %)
                </p>
                <p className="text-xs text-emerald-900">
                  Review your answers and explanations below, or retry to improve your score.
                </p>
              </div>
              <Trophy className="w-7 h-7 text-amber-500 shrink-0" />
            </div>
          )}

          <div className="space-y-5">
            {courseFinalQuestions.map((q, qIdx) => {
              const chosen = finalDraftAnswers[q.id];
              return (
                <div key={q.id} className="p-4 rounded-2xl bg-[#FAF4EE]/60 border border-[#D5A3AE]/50 space-y-3">
                  <h5 className="font-extrabold text-xs sm:text-sm text-[#2D2226]">
                    {qIdx + 1}. {q.question}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const isChosen = chosen === opt.id;
                      const isCorrect = opt.id === q.correctAnswer;
                      let styleClass = 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]';
                      if (finalSubmitted) {
                        if (isCorrect) styleClass = 'bg-emerald-600 text-white border-emerald-600';
                        else if (isChosen) styleClass = 'bg-rose-600 text-white border-rose-600';
                        else styleClass = 'bg-white/70 text-[#5A454C] border-[#D5A3AE]/40 opacity-80';
                      } else if (isChosen) {
                        styleClass = 'bg-[#722F45] text-white border-[#722F45] shadow-xs';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={finalSubmitted}
                          onClick={() => {
                            setSubmitWarning(null);
                            setFinalDraftAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                          }}
                          className={`p-3 rounded-xl text-left text-xs font-bold transition-all border flex items-center justify-between gap-2 ${
                            finalSubmitted ? 'cursor-default' : 'cursor-pointer'
                          } ${styleClass}`}
                        >
                          <span>
                            <strong className="mr-1.5">{opt.id}.</strong>
                            {opt.text}
                          </span>
                          {finalSubmitted && isCorrect && <span className="shrink-0">✓ Correct</span>}
                          {finalSubmitted && isChosen && !isCorrect && <span className="shrink-0">✗ Your Pick</span>}
                        </button>
                      );
                    })}
                  </div>
                  {finalSubmitted && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs">
                      <strong className="text-amber-900">Explanation: </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {submitWarning && (
            <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl">
              {submitWarning}
            </p>
          )}

          {!finalSubmitted && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSubmitFinalQuiz}
                className="px-6 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Submit Final Course Quiz</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* STANDARD FULL LESSON LEARNING EXPERIENCE */
        <>
          {/* Lesson Overview & Learning Objectives */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-600" />
                Lesson Overview &amp; Learning Objectives
              </span>
              <span className="text-[11px] font-bold text-amber-900 bg-white/80 px-2.5 py-0.5 rounded-full border border-amber-300">
                Prerequisites: Beginner Friendly (Starts from Basics)
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
              {lesson.summary}
            </p>
            <ul className="space-y-1.5 pt-1">
              {lesson.keyPoints.map((pt, i) => (
                <li key={i} className="text-xs text-amber-900 flex items-start gap-2 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-Step Topic Explanations (Basics -> Intermediate) */}
          {lesson.contentSections && lesson.contentSections.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5 px-1">
                <BookOpen className="w-4 h-4 text-[#8C4057]" />
                <span>Step-by-Step Topic Explanation</span>
              </h4>
              <div className="space-y-3">
                {lesson.contentSections.map((sec, i) => (
                  <div key={i} className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-2 shadow-2xs">
                    <h5 className="font-extrabold text-sm text-[#722F45]">
                      {sec.heading}
                    </h5>
                    <p className="text-xs sm:text-sm text-[#5A454C] leading-relaxed whitespace-pre-line">
                      {sec.body}
                    </p>
                    {sec.codeOrFormula && (
                      <pre className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 text-xs font-mono text-[#722F45] overflow-x-auto">
                        {sec.codeOrFormula}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 1. WATCH VIDEO SECTION */}
          <div ref={videoSectionRef} className="p-5 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-xs font-extrabold text-[#722F45] uppercase tracking-wider flex items-center gap-1.5">
                  <Youtube className="w-4 h-4 text-rose-600" />
                  1. Watch Lesson Video (Video {lessonIndex + 1} of {totalLessons})
                </span>
                <p className="text-[11px] text-[#6C555C] mt-0.5">
                  {videoVerifyState.status === 'embeddable'
                    ? 'Verified YouTube video — watch embedded below or open directly on YouTube.'
                    : videoVerifyState.status === 'checking'
                    ? 'Verifying YouTube video availability and embed permissions...'
                    : 'Direct YouTube lesson video reference.'}
                </p>
              </div>
              {primaryWatchUrl && videoVerifyState.exists ? (
                <a
                  href={videoVerifyState.watchUrl || primaryWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 shadow-xs"
                >
                  <Youtube className="w-4 h-4" />
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Video Unavailable</span>
                </span>
              )}
            </div>

            {/* Verified Embedded YouTube Player or Explicit Embed-Blocked / Unavailable Fallback */}
            {videoVerifyState.status === 'checking' && (
              <div className="p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 flex items-center justify-center gap-2 text-xs font-bold text-[#722F45]">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Checking video availability &amp; embed support...</span>
              </div>
            )}

            {videoVerifyState.status === 'embeddable' && videoVerifyState.embedUrl && (
              <div className="space-y-2">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-[#D5A3AE]/60 shadow-sm">
                  <iframe
                    key={videoVerifyState.embedUrl}
                    src={videoVerifyState.embedUrl}
                    title={primaryVideoEntry?.resource.title || lesson.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5A454C] px-1">
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Video ID: {primaryVideoId}</span>
                  </span>
                  {videoVerifyState.watchUrl && (
                    <a
                      href={videoVerifyState.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-rose-700 hover:underline"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Having trouble playing? Watch on YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {videoVerifyState.status === 'embed_blocked' && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Embedded playback is disabled by this YouTube channel</span>
                  </p>
                  <p className="text-xs text-amber-900 leading-relaxed">
                    {videoVerifyState.message || 'This verified video opens directly on YouTube.'}
                  </p>
                </div>
                {videoVerifyState.watchUrl && (
                  <a
                    href={videoVerifyState.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 shrink-0 shadow-xs"
                  >
                    <Youtube className="w-4 h-4" />
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}

            {videoVerifyState.status === 'unavailable' && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-1.5">
                <p className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>YouTube Video Unavailable</span>
                </p>
                <p className="text-xs text-rose-800 leading-relaxed">
                  {videoVerifyState.message || 'This video is unavailable or could not be verified.'}
                </p>
              </div>
            )}

            {validatedResources.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {validatedResources.map(({ resource: vid, validation, titleMatches }, vIdx) => {
                  const isVideo = validation.kind === 'video';
                  const isUsable =
                    validation.isValid &&
                    validation.canonicalUrl &&
                    (!isVideo || videoVerifyState.exists || videoVerifyState.status === 'checking');

                  if (!isUsable) {
                    return (
                      <div
                        key={vIdx}
                        className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 flex flex-col justify-between gap-2"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-rose-700 text-white">
                              Unavailable
                            </span>
                            <span className="text-[10px] font-semibold text-rose-700">
                              Unverified / Invalid Link
                            </span>
                          </div>
                          <h5 className="font-bold text-xs sm:text-sm text-rose-950 leading-snug">
                            {vid.title}
                          </h5>
                          <p className="text-[11px] text-rose-800 leading-snug">
                            {validation.error || 'Video could not be verified on YouTube.'}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  const badgeText = isVideo
                    ? videoVerifyState.status === 'checking'
                      ? 'Checking Video...'
                      : titleMatches
                      ? vid.verificationLabel || 'Verified Video'
                      : 'Verified Video ID'
                    : vid.verificationLabel || 'Verified Playlist';

                  return (
                    <a
                      key={vIdx}
                      href={validation.canonicalUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all flex flex-col justify-between gap-2 group"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#722F45] text-white">
                            {isVideo ? vid.language : 'Playlist'}
                          </span>
                          <span className="text-[10px] font-semibold text-[#8C4057]">
                            {badgeText}
                          </span>
                        </div>
                        <h5 className="font-bold text-xs sm:text-sm text-[#2D2226] group-hover:text-[#722F45] leading-snug">
                          {vid.title}
                        </h5>
                        <p className="text-[11px] text-[#5A454C] leading-snug">
                          {vid.topicCovered} &bull; {vid.channelName}{vid.duration ? ` • ${vid.duration}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 pt-1">
                        <Youtube className="w-3.5 h-3.5" />
                        <span>{isVideo ? 'Watch on YouTube' : 'Open Playlist on YouTube'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2. CONCEPT NOTES SECTION */}
          {lesson.conceptNotes && (
            <div className="p-5 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#D5A3AE]/40 pb-3">
                <span className="text-xs font-extrabold text-[#722F45] uppercase tracking-wider flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  2. Concept Notes for Quick Revision
                </span>
                <span className="text-[11px] font-bold text-[#8C4057] bg-[#FAF4EE] px-2.5 py-0.5 rounded-full border border-[#D5A3AE]/50">
                  Definitions &amp; Examples
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 space-y-1.5">
                  <span className="font-extrabold text-[#722F45] uppercase tracking-wider text-[10px] block">
                    Simple Definition (What Is It?)
                  </span>
                  <p className="text-[#2D2226] leading-relaxed font-medium">
                    {lesson.conceptNotes.whatIsIt}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 space-y-1.5">
                  <span className="font-extrabold text-[#722F45] uppercase tracking-wider text-[10px] block">
                    Why It Matters
                  </span>
                  <p className="text-[#2D2226] leading-relaxed font-medium">
                    {lesson.conceptNotes.whyImportant}
                  </p>
                </div>
              </div>

              {lesson.conceptNotes.howItWorks && (
                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 text-xs space-y-1">
                  <span className="font-extrabold text-sky-900 uppercase tracking-wider text-[10px] block">
                    How It Works
                  </span>
                  <p className="text-sky-950 leading-relaxed font-medium">
                    {lesson.conceptNotes.howItWorks}
                  </p>
                </div>
              )}

              {lesson.conceptNotes.keyTerms && lesson.conceptNotes.keyTerms.length > 0 && (
                <div className="space-y-2">
                  <span className="font-extrabold text-[#722F45] uppercase tracking-wider text-[10px] block">
                    Key Terms &amp; Definitions
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {lesson.conceptNotes.keyTerms.map((kt, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 text-xs space-y-1">
                        <strong className="text-[#722F45] block">{kt.term}</strong>
                        <p className="text-[#5A454C] leading-snug">{kt.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {lesson.conceptNotes.stepByStep && lesson.conceptNotes.stepByStep.length > 0 && (
                <div className="p-4 rounded-xl bg-[#FAF4EE]/70 border border-[#D5A3AE]/50 space-y-2 text-xs">
                  <span className="font-extrabold text-[#722F45] uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                    <ListOrdered className="w-3.5 h-3.5" />
                    Step-by-Step Guide
                  </span>
                  <ol className="list-decimal list-inside space-y-1 text-[#2D2226] font-medium">
                    {lesson.conceptNotes.stepByStep.map((step, sIdx) => (
                      <li key={sIdx} className="leading-relaxed">{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {lesson.conceptNotes.realLifeExamples && lesson.conceptNotes.realLifeExamples.length > 0 && (
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <span className="font-extrabold text-emerald-900 uppercase tracking-wider text-[10px] block">
                      Real-Life Examples
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-emerald-950 font-medium">
                      {lesson.conceptNotes.realLifeExamples.map((ex, exIdx) => (
                        <li key={exIdx}>{ex}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {lesson.conceptNotes.commonMistakesOrLimitations && lesson.conceptNotes.commonMistakesOrLimitations.length > 0 && (
                  <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1.5">
                    <span className="font-extrabold text-rose-900 uppercase tracking-wider text-[10px] flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Common Mistakes to Avoid
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-rose-950 font-medium">
                      {lesson.conceptNotes.commonMistakesOrLimitations.map((m, mIdx) => (
                        <li key={mIdx}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {lesson.conceptNotes.recap && (
                <div className="p-3.5 rounded-xl bg-[#722F45] text-white text-xs leading-relaxed">
                  <strong className="text-amber-300 uppercase tracking-wider mr-1.5">Quick Recap:</strong>
                  {lesson.conceptNotes.recap}
                </div>
              )}
            </div>
          )}

          {/* 3. INTERACTIVE CLICKABLE MIND MAP SECTION */}
          {lesson.mindMap && branches.length > 0 && (
            <div className="p-5 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#D5A3AE]/40 pb-3">
                <div>
                  <span className="text-xs font-extrabold text-[#722F45] uppercase tracking-wider flex items-center gap-1.5">
                    <GitBranch className="w-4 h-4 text-[#8C4057]" />
                    3. Interactive Clickable Mind Map
                  </span>
                  <p className="text-[11px] text-[#6C555C] mt-0.5">
                    Click any branch or subtopic below to inspect its explanation, real-life example, related notes, connected video, and quiz questions.
                  </p>
                </div>
              </div>

              {/* Visual Connected Mind Map Tree (Responsive Desktop & Mobile) */}
              <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-4">
                {/* Central Root Node */}
                <div className="flex justify-center">
                  <div className="px-5 py-3 rounded-2xl bg-[#722F45] text-white text-center shadow-md border-2 border-[#D5A3AE]">
                    <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold block">
                      Central Lesson Topic
                    </span>
                    <span className="text-sm sm:text-base font-extrabold">
                      {lesson.mindMap.centralTopic}
                    </span>
                  </div>
                </div>

                {/* Connector Stem */}
                <div className="flex justify-center">
                  <div className="w-0.5 h-5 bg-[#722F45]/50" />
                </div>

                {/* Connected Branch Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {branches.map((branch, bIdx) => {
                    const isBranchActive = selectedBranchIdx === bIdx;
                    return (
                      <div
                        key={bIdx}
                        className={`p-3.5 rounded-2xl border-2 transition-all space-y-2.5 ${
                          isBranchActive
                            ? 'bg-white border-[#722F45] shadow-md ring-2 ring-[#722F45]/15'
                            : 'bg-white/75 border-[#D5A3AE]/60 hover:border-[#722F45]/70'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBranchIdx(bIdx);
                            setSelectedSubtopic(branch.subtopics[0] || null);
                          }}
                          className="w-full text-left flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="text-xs sm:text-sm font-extrabold text-[#722F45] flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-[#722F45] text-white text-[10px] flex items-center justify-center shrink-0">
                              {bIdx + 1}
                            </span>
                            <span>{branch.title}</span>
                          </span>
                          <span className="text-[10px] font-bold text-[#8C4057]">
                            {isBranchActive ? 'Active' : 'Explore'}
                          </span>
                        </button>

                        {/* Clickable Subtopics */}
                        <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#D5A3AE]/30">
                          {branch.subtopics.map((sub, sIdx) => {
                            const isSubSelected = isBranchActive && selectedSubtopic === sub;
                            return (
                              <button
                                key={sIdx}
                                type="button"
                                onClick={() => {
                                  setSelectedBranchIdx(bIdx);
                                  setSelectedSubtopic(sub);
                                }}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                                  isSubSelected
                                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                                    : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
                                }`}
                              >
                                {sub}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Concept Detail Inspector */}
              {selectedConceptContext && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border-2 border-[#722F45]/40 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5A3AE]/40 pb-2.5">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                        Selected Concept &bull; {selectedConceptContext.branchTitle}
                      </span>
                      <h5 className="text-base font-extrabold text-[#722F45]">
                        {selectedConceptContext.conceptTitle}
                      </h5>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-1">
                      <strong className="text-[#722F45] uppercase tracking-wider text-[10px] block">
                        Explanation
                      </strong>
                      <p className="text-[#2D2226] leading-relaxed">
                        {selectedConceptContext.explanation}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-1">
                      <strong className="text-[#722F45] uppercase tracking-wider text-[10px] block">
                        Example
                      </strong>
                      <p className="text-[#2D2226] leading-relaxed">
                        {selectedConceptContext.example}
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 text-xs space-y-1.5">
                    <strong className="text-[#722F45] uppercase tracking-wider text-[10px] block">
                      Related Concept Notes
                    </strong>
                    <p className="text-[#5A454C] leading-relaxed">{selectedConceptContext.relatedNote}</p>
                    {selectedConceptContext.keyTerms.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {selectedConceptContext.keyTerms.map((kt, kIdx) => (
                          <span key={kIdx} className="px-2 py-0.5 rounded bg-[#FAF4EE] border border-[#D5A3AE]/60 text-[11px] text-[#722F45] font-semibold">
                            <strong>{kt.term}:</strong> {kt.definition}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Connected Video & Connected Quiz Links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 flex flex-col justify-between gap-2">
                      <div>
                        <strong className="text-[#722F45] uppercase tracking-wider text-[10px] block">
                          Connected Video
                        </strong>
                        <p className="text-[#2D2226] font-semibold mt-0.5">
                          {selectedConceptContext.video ? selectedConceptContext.video.title : 'No verified video linked for this concept.'}
                        </p>
                      </div>
                      {selectedConceptContext.video ? (
                        <a
                          href={selectedConceptContext.video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-rose-700 hover:underline"
                        >
                          <Youtube className="w-3.5 h-3.5" />
                          <span>Watch on YouTube</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] font-semibold text-rose-700">
                          Video Unavailable
                        </span>
                      )}
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 flex flex-col justify-between gap-2">
                      <div>
                        <strong className="text-[#722F45] uppercase tracking-wider text-[10px] block">
                          Connected Quiz Question
                        </strong>
                        <p className="text-[#2D2226] font-medium mt-0.5 line-clamp-2">
                          {selectedConceptContext.connectedQuiz[0]?.question || 'Test this concept in the Lesson Quiz below.'}
                        </p>
                      </div>
                      {selectedConceptContext.connectedQuiz[0] && (
                        <button
                          type="button"
                          onClick={() => {
                            setHighlightedQuestionId(selectedConceptContext.connectedQuiz[0].id);
                            quizSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="inline-flex items-center gap-1 font-bold text-[#722F45] hover:underline cursor-pointer text-left"
                        >
                          <Target className="w-3.5 h-3.5" />
                          <span>Practice Related Quiz Question ↓</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. PRACTICAL HANDS-ON ACTIVITY */}
          {(lesson.practicalExercise || lesson.practicalExerciseDetails) && (
            <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 space-y-3">
              <span className="text-xs font-extrabold text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-sky-600" />
                4. Practical Hands-On Activity
              </span>
              {lesson.practicalExercise && (
                <p className="text-xs sm:text-sm text-sky-950 font-semibold leading-relaxed">
                  {lesson.practicalExercise}
                </p>
              )}
              {lesson.practicalExerciseDetails && (
                <div className="p-4 rounded-xl bg-white/80 border border-sky-200 text-xs space-y-2 text-sky-950">
                  <p>
                    <strong className="text-sky-900">Objective: </strong>
                    {lesson.practicalExerciseDetails.objective}
                  </p>
                  <ol className="list-decimal list-inside space-y-1">
                    {lesson.practicalExerciseDetails.steps.map((st, stIdx) => (
                      <li key={stIdx}>{st}</li>
                    ))}
                  </ol>
                  <p className="pt-1 border-t border-sky-100">
                    <strong className="text-sky-900">Real-Life Task: </strong>
                    {lesson.practicalExerciseDetails.realLifeTask}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 5. LESSON QUIZ (5+ QUESTIONS WITH SUBMIT, SCORE, EXPLANATIONS & RETRY) */}
          {lessonQuiz.length > 0 && (
            <div ref={quizSectionRef} className="p-5 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#D5A3AE]/40 pb-3">
                <div>
                  <span className="text-xs font-extrabold text-[#722F45] uppercase tracking-wider flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    5. Lesson Knowledge Check Quiz ({lessonQuiz.length} Questions)
                  </span>
                  <p className="text-[11px] text-[#6C555C] mt-0.5">
                    Select an answer for each question, then click Submit Quiz to check your score and explanations.
                  </p>
                </div>

                {isSubmitted && (
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="px-3.5 py-2 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] text-xs font-bold hover:bg-[#D5A3AE]/20 cursor-pointer flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retry Quiz</span>
                  </button>
                )}
              </div>

              {isSubmitted && (
                <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                  currentScore >= Math.ceil(lessonQuiz.length * 0.6)
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}>
                  <div>
                    <p className="text-sm font-extrabold">
                      Your Score: {currentScore} / {lessonQuiz.length} ({Math.round((currentScore / lessonQuiz.length) * 100)}%)
                    </p>
                    <p className="text-xs opacity-90">
                      {currentScore === lessonQuiz.length
                        ? 'Excellent! You mastered all concepts in this lesson.'
                        : 'Review the correct answers and short explanations below, or try again.'}
                    </p>
                  </div>
                  <Trophy className="w-6 h-6 text-amber-500 shrink-0" />
                </div>
              )}

              <div className="space-y-4">
                {lessonQuiz.map((q, qIdx) => {
                  const selectedOpt = draftAnswers[q.id];
                  const isHighlighted = highlightedQuestionId === q.id;
                  const correctOptionObj = q.options.find((o) => o.id === q.correctAnswer);

                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-2xl border space-y-3 transition-all ${
                        isHighlighted
                          ? 'bg-amber-50/60 border-amber-400 ring-2 ring-amber-300'
                          : 'bg-[#FAF4EE]/50 border-[#D5A3AE]/50'
                      }`}
                    >
                      <h5 className="font-extrabold text-xs sm:text-sm text-[#2D2226]">
                        Q{qIdx + 1}. {q.question}
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const isSelected = selectedOpt === opt.id;
                          const isCorrect = opt.id === q.correctAnswer;

                          let btnClass = 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:border-[#722F45]';
                          if (isSubmitted) {
                            if (isCorrect) btnClass = 'bg-emerald-600 text-white border-emerald-600';
                            else if (isSelected) btnClass = 'bg-rose-600 text-white border-rose-600';
                            else btnClass = 'bg-white/70 text-[#5A454C] border-[#D5A3AE]/40 opacity-80';
                          } else if (isSelected) {
                            btnClass = 'bg-[#722F45] text-white border-[#722F45] shadow-xs';
                          }

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={isSubmitted}
                              onClick={() => handleSelectOption(q.id, opt.id)}
                              className={`p-3 rounded-xl text-left text-xs font-bold transition-all border flex items-center justify-between gap-2 ${
                                isSubmitted ? 'cursor-default' : 'cursor-pointer'
                              } ${btnClass}`}
                            >
                              <span>
                                <strong className="mr-1.5">{opt.id}.</strong>
                                {opt.text}
                              </span>
                              {isSubmitted && isCorrect && <span className="shrink-0">✓ Correct</span>}
                              {isSubmitted && isSelected && !isCorrect && <span className="shrink-0">✗ Incorrect</span>}
                            </button>
                          );
                        })}
                      </div>

                      {isSubmitted && (
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-1">
                          <span className="font-bold text-amber-900 block">
                            Correct Answer: {q.correctAnswer}. {correctOptionObj?.text}
                          </span>
                          <p>{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {submitWarning && (
                <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl">
                  {submitWarning}
                </p>
              )}

              <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                <span className="text-xs font-semibold text-[#6C555C]">
                  Answered {Object.keys(draftAnswers).filter((k) => lessonQuiz.some((q) => q.id === k)).length} of {lessonQuiz.length} questions
                </span>

                {!isSubmitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Submit Quiz</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="px-5 py-2.5 rounded-xl bg-[#FAF4EE] hover:bg-[#D5A3AE]/30 text-[#722F45] border border-[#D5A3AE] text-xs font-bold cursor-pointer flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Previous / Next Lesson Navigation & Completion Footer */}
      <div className="pt-4 border-t border-[#D5A3AE]/50 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={!prevLesson}
          onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
            prevLesson
              ? 'bg-white text-[#722F45] border-[#D5A3AE] hover:bg-[#FAF4EE] cursor-pointer'
              : 'bg-white/40 text-[#8C4057]/50 border-[#D5A3AE]/30 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{prevLesson ? 'Previous Lesson' : 'Start of Course'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
            isCompleted
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-[#722F45] text-white hover:bg-[#5C2436]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Completed ✓' : 'Mark as Complete'}</span>
        </button>

        <button
          type="button"
          disabled={!nextLesson}
          onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
            nextLesson
              ? 'bg-[#722F45] text-white border-[#722F45] hover:bg-[#5C2436] cursor-pointer shadow-xs'
              : 'bg-white/40 text-[#8C4057]/50 border-[#D5A3AE]/30 cursor-not-allowed'
          }`}
        >
          <span>{nextLesson ? 'Next Lesson' : 'End of Course'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
