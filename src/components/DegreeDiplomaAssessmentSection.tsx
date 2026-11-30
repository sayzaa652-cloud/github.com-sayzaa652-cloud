import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Flag,
  GraduationCap,
  History,
  Landmark,
  Layers,
  Lightbulb,
  MapPin,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Target,
  TrendingUp,
  Wrench,
  XCircle
} from 'lucide-react';
import {
  DegreeDiplomaAssessmentResult,
  HigherEdLevel,
  InstitutionCategory,
  StudentProfile
} from '../types';
import {
  INDIAN_STATES,
  findCourseAndSpecialization,
  getCoursesByEducationLevel,
  inferHigherEdLevelFromProfile,
  inferIndianStateFromProfile
} from '../data/degreeDiplomaCatalog';
import {
  ALL_INDIA_HIGHER_ED_REGIONS,
  INSTITUTION_CATEGORIES,
  MANUAL_INSTITUTION_ID,
  MANUAL_UNIVERSITY_ID,
  PROFESSIONAL_STATUTORY_BODIES,
  VerifiedUniversityEntry
} from '../data/indiaHigherEdInstitutions';
import {
  BuiltDegreeDiplomaAssessment,
  buildDegreeDiplomaAssessment,
  evaluateDegreeDiplomaAssessment
} from '../data/degreeDiplomaQuestions';
import { storageService } from '../services/storageService';

interface Props {
  profile: StudentProfile | null;
}

type ViewStage = 'setup' | 'running' | 'results';

const EDUCATION_LEVELS: {
  id: HigherEdLevel;
  label: string;
  shortDesc: string;
}[] = [
  { id: 'Undergraduate', label: "Undergraduate / Bachelor's", shortDesc: 'B.Com, BBA, BCA, B.Tech, MBBS, Law...' },
  { id: 'Postgraduate', label: "Postgraduate / Master's", shortDesc: 'MBA, MCA, M.Com, M.Sc, M.A., M.Tech, LLM...' },
  { id: 'Professional', label: 'Professional Courses', shortDesc: 'CA, CMA, CS, ACCA & Global Finance' },
  { id: 'Diploma', label: 'Diploma / Polytechnic', shortDesc: 'Technical, Paramedical & Applied Diplomas' }
];

export const DegreeDiplomaAssessmentSection: React.FC<Props> = ({ profile }) => {
  // ===========================================================================
  // 5-STEP CASCADING CONFIGURATION STATE
  // 1. State / Union Territory
  // 2. University / Statutory Body (with Manual Entry + Unverified tag)
  // 3. College / Institution (explicit Category, with Manual Entry + Unverified tag)
  // 4. Education Level + Degree / Course
  // 5. Specialisation
  // ===========================================================================
  const [selectedStateId, setSelectedStateId] = useState<string>(() =>
    inferIndianStateFromProfile(profile)
  );
  const [selectedLevel, setSelectedLevel] = useState<HigherEdLevel>(() =>
    inferHigherEdLevelFromProfile(profile)
  );

  // Region & Universities for Step 1 -> Step 2
  const currentRegionHigherEd = useMemo(
    () =>
      ALL_INDIA_HIGHER_ED_REGIONS.find((r) => r.id === selectedStateId) ||
      ALL_INDIA_HIGHER_ED_REGIONS[0],
    [selectedStateId]
  );

  const availableUniversities: VerifiedUniversityEntry[] = useMemo(() => {
    const regional = currentRegionHigherEd.universities;
    if (selectedLevel === 'Professional') {
      return [...PROFESSIONAL_STATUTORY_BODIES, ...regional];
    }
    return regional;
  }, [currentRegionHigherEd, selectedLevel]);

  const [selectedUniversityId, setSelectedUniversityId] = useState<string>(() => {
    const initRegion =
      ALL_INDIA_HIGHER_ED_REGIONS.find((r) => r.id === inferIndianStateFromProfile(profile)) ||
      ALL_INDIA_HIGHER_ED_REGIONS[0];
    return initRegion.universities[0]?.id || MANUAL_UNIVERSITY_ID;
  });
  const [manualUniversityName, setManualUniversityName] = useState<string>('');

  const selectedUniversityObj = useMemo(() => {
    if (selectedUniversityId === MANUAL_UNIVERSITY_ID) return null;
    return (
      availableUniversities.find((u) => u.id === selectedUniversityId) ||
      availableUniversities[0] ||
      null
    );
  }, [availableUniversities, selectedUniversityId]);

  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>(() => {
    const initRegion =
      ALL_INDIA_HIGHER_ED_REGIONS.find((r) => r.id === inferIndianStateFromProfile(profile)) ||
      ALL_INDIA_HIGHER_ED_REGIONS[0];
    return initRegion.universities[0]?.institutions[0]?.id || MANUAL_INSTITUTION_ID;
  });
  const [manualInstitutionName, setManualInstitutionName] = useState<string>('');
  const [manualInstitutionCategory, setManualInstitutionCategory] =
    useState<InstitutionCategory>('Affiliated College');

  const isManualUniversity = selectedUniversityId === MANUAL_UNIVERSITY_ID || !selectedUniversityObj;
  const isManualInstitution =
    isManualUniversity || selectedInstitutionId === MANUAL_INSTITUTION_ID;

  const selectedInstitutionObj = useMemo(() => {
    if (isManualUniversity || selectedInstitutionId === MANUAL_INSTITUTION_ID) return null;
    const list = selectedUniversityObj?.institutions || [];
    return list.find((i) => i.id === selectedInstitutionId) || list[0] || null;
  }, [isManualUniversity, selectedUniversityObj, selectedInstitutionId]);

  // Step 4 & 5: Courses & Specialisations
  const availableCourses = useMemo(
    () => getCoursesByEducationLevel(selectedLevel),
    [selectedLevel]
  );

  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => {
    const lvl = inferHigherEdLevelFromProfile(profile);
    const list = getCoursesByEducationLevel(lvl);
    const profCourse = (profile?.classOrDegree || profile?.course || '').toLowerCase();
    const matched = list.find(
      (c) =>
        profCourse &&
        (c.title.toLowerCase().includes(profCourse) ||
          profCourse.includes(c.id.toLowerCase()))
    );
    return matched ? matched.id : list[0].id;
  });

  const { course: currentCourse } = useMemo(
    () =>
      findCourseAndSpecialization(
        selectedLevel === 'Diploma' ? 'Diploma' : 'Degree',
        selectedCourseId,
        '',
        selectedLevel
      ),
    [selectedLevel, selectedCourseId]
  );

  const [selectedSpecId, setSelectedSpecId] = useState<string>(
    () => currentCourse.specializations[0].id
  );

  const resolvedPair = useMemo(
    () =>
      findCourseAndSpecialization(
        selectedLevel === 'Diploma' ? 'Diploma' : 'Degree',
        selectedCourseId,
        selectedSpecId,
        selectedLevel
      ),
    [selectedLevel, selectedCourseId, selectedSpecId]
  );

  const [directoryTab, setDirectoryTab] = useState<HigherEdLevel>(() =>
    inferHigherEdLevelFromProfile(profile)
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  // Sync Step 2 & 3 when Step 1 (State / UT) changes
  const handleStateChange = (newStateId: string) => {
    setSelectedStateId(newStateId);
    setValidationError(null);
    const nextRegion =
      ALL_INDIA_HIGHER_ED_REGIONS.find((r) => r.id === newStateId) ||
      ALL_INDIA_HIGHER_ED_REGIONS[0];
    const nextUniList =
      selectedLevel === 'Professional'
        ? [...PROFESSIONAL_STATUTORY_BODIES, ...nextRegion.universities]
        : nextRegion.universities;
    const firstUni = nextUniList[0];
    if (firstUni) {
      setSelectedUniversityId(firstUni.id);
      setSelectedInstitutionId(firstUni.institutions[0]?.id || MANUAL_INSTITUTION_ID);
    } else {
      setSelectedUniversityId(MANUAL_UNIVERSITY_ID);
      setSelectedInstitutionId(MANUAL_INSTITUTION_ID);
    }
  };

  // Sync Step 3 when Step 2 (University) changes
  const handleUniversityChange = (newUniId: string) => {
    setSelectedUniversityId(newUniId);
    setValidationError(null);
    if (newUniId === MANUAL_UNIVERSITY_ID) {
      setSelectedInstitutionId(MANUAL_INSTITUTION_ID);
      return;
    }
    const matchedUni = availableUniversities.find((u) => u.id === newUniId);
    setSelectedInstitutionId(matchedUni?.institutions[0]?.id || MANUAL_INSTITUTION_ID);
  };

  // Sync Step 4 & Step 5 when Education Level changes
  const handleLevelChange = (newLevel: HigherEdLevel) => {
    setSelectedLevel(newLevel);
    setDirectoryTab(newLevel);
    setValidationError(null);
    const nextCourses = getCoursesByEducationLevel(newLevel);
    const firstCourse = nextCourses[0];
    setSelectedCourseId(firstCourse.id);
    setSelectedSpecId(firstCourse.specializations[0].id);

    // If switching to Professional, default cleanly to statutory body if currently on regional uni
    if (newLevel === 'Professional' && selectedUniversityId !== MANUAL_UNIVERSITY_ID) {
      const firstBody = PROFESSIONAL_STATUTORY_BODIES[0];
      if (firstBody) {
        setSelectedUniversityId(firstBody.id);
        setSelectedInstitutionId(firstBody.institutions[0]?.id || MANUAL_INSTITUTION_ID);
      }
    } else if (
      newLevel !== 'Professional' &&
      PROFESSIONAL_STATUTORY_BODIES.some((b) => b.id === selectedUniversityId)
    ) {
      const firstRegional = currentRegionHigherEd.universities[0];
      if (firstRegional) {
        setSelectedUniversityId(firstRegional.id);
        setSelectedInstitutionId(firstRegional.institutions[0]?.id || MANUAL_INSTITUTION_ID);
      }
    }
  };

  // Sync valid specialization when course changes
  const handleCourseChange = (newCourseId: string) => {
    setSelectedCourseId(newCourseId);
    const nextCourse =
      availableCourses.find((c) => c.id === newCourseId) || availableCourses[0];
    setSelectedSpecId(nextCourse.specializations[0].id);
  };

  // Assessment Runner State
  const [stage, setStage] = useState<ViewStage>('setup');
  const [activeAssessment, setActiveAssessment] =
    useState<BuiltDegreeDiplomaAssessment | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Results & History State
  const [activeResult, setActiveResult] =
    useState<DegreeDiplomaAssessmentResult | null>(null);
  const [savedResults, setSavedResults] = useState<DegreeDiplomaAssessmentResult[]>(() =>
    storageService.getDegreeDiplomaResults()
  );
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'A' | 'B'>('all');

  const selectedStateObj = useMemo(
    () => INDIAN_STATES.find((s) => s.id === selectedStateId) || INDIAN_STATES[0],
    [selectedStateId]
  );

  // Countdown timer when running
  useEffect(() => {
    if (stage !== 'running' || !activeAssessment) return;
    if (timeLeft <= 0) {
      finalizeAssessment();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, timeLeft, activeAssessment]);

  const resolveInstitutionMetadata = () => {
    const resolvedUniName = isManualUniversity
      ? manualUniversityName.trim()
      : selectedUniversityObj?.name || '';
    const resolvedUniType = isManualUniversity
      ? 'Self-entered University / Body'
      : selectedUniversityObj?.universityType || 'Recognised University';
    const resolvedUniVerified = !isManualUniversity && Boolean(selectedUniversityObj?.verified);

    const resolvedInstName = isManualInstitution
      ? manualInstitutionName.trim()
      : selectedInstitutionObj?.name || '';
    const resolvedInstCategory = isManualInstitution
      ? manualInstitutionCategory
      : selectedInstitutionObj?.category || 'Other Recognised Institution';
    const resolvedInstVerified =
      !isManualUniversity && !isManualInstitution && Boolean(selectedInstitutionObj?.verified);

    return {
      universityName: resolvedUniName,
      universityType: resolvedUniType,
      universityVerified: resolvedUniVerified,
      institutionName: resolvedInstName,
      institutionCategory: resolvedInstCategory,
      institutionVerified: resolvedInstVerified
    };
  };

  const startAssessment = (overrideParams?: {
    stateId?: string;
    educationLevel?: HigherEdLevel;
    courseId?: string;
    specId?: string;
    universityName?: string;
    universityType?: string;
    universityVerified?: boolean;
    institutionName?: string;
    institutionCategory?: string;
    institutionVerified?: boolean;
  }) => {
    const level = overrideParams?.educationLevel || selectedLevel;
    const track = level === 'Diploma' ? 'Diploma' : 'Degree';
    const instMeta = resolveInstitutionMetadata();

    if (!overrideParams) {
      if (isManualUniversity && !instMeta.universityName) {
        setValidationError(
          'Please enter your University / Statutory Body name (it will be marked Unverified) or choose one from the verified list.'
        );
        return;
      }
      if (isManualInstitution && !instMeta.institutionName) {
        setValidationError(
          'Please enter your College / Institution name (it will be marked Unverified) or choose one from the verified list.'
        );
        return;
      }
    }
    setValidationError(null);

    const built = buildDegreeDiplomaAssessment({
      indianStateId: overrideParams?.stateId || selectedStateId,
      track,
      educationLevel: level,
      universityName: overrideParams?.universityName ?? instMeta.universityName,
      universityType: overrideParams?.universityType ?? instMeta.universityType,
      universityVerified: overrideParams?.universityVerified ?? instMeta.universityVerified,
      institutionName: overrideParams?.institutionName ?? instMeta.institutionName,
      institutionCategory: overrideParams?.institutionCategory ?? instMeta.institutionCategory,
      institutionVerified: overrideParams?.institutionVerified ?? instMeta.institutionVerified,
      courseId: overrideParams?.courseId || resolvedPair.course.id,
      specializationId: overrideParams?.specId || resolvedPair.specialization.id
    });
    setActiveAssessment(built);
    setCurrentIdx(0);
    setUserAnswers({});
    setFlaggedIds(new Set());
    setTimeLeft(built.timeLimitMinutes * 60);
    setShowSubmitConfirm(false);
    setShowExitConfirm(false);
    setStage('running');
  };

  const finalizeAssessment = () => {
    if (!activeAssessment) return;
    const totalSeconds = activeAssessment.timeLimitMinutes * 60;
    const spent = Math.max(1, totalSeconds - timeLeft);
    const result = evaluateDegreeDiplomaAssessment({
      assessment: activeAssessment,
      studentName: profile?.name || 'Student',
      userAnswers,
      timeSpentSeconds: spent
    });
    storageService.saveDegreeDiplomaResult(result);
    setSavedResults(storageService.getDegreeDiplomaResults());
    setActiveResult(result);
    setReviewFilter('all');
    setShowSubmitConfirm(false);
    setStage('results');
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  const groupedCourses = useMemo(() => {
    const groups = new Map<string, typeof availableCourses>();
    for (const c of availableCourses) {
      const list = groups.get(c.categoryTitle) || [];
      list.push(c);
      groups.set(c.categoryTitle, list);
    }
    return Array.from(groups.entries());
  }, [availableCourses]);

  const directoryCourses = useMemo(
    () => getCoursesByEducationLevel(directoryTab),
    [directoryTab]
  );

  // Split 28 States and 8 Union Territories cleanly for Step 1 optgroups
  const stateRegions = useMemo(
    () => ALL_INDIA_HIGHER_ED_REGIONS.filter((r) => r.regionType === 'State'),
    []
  );
  const utRegions = useMemo(
    () => ALL_INDIA_HIGHER_ED_REGIONS.filter((r) => r.regionType === 'Union Territory'),
    []
  );

  // ===========================================================================
  // STAGE 2: ASSESSMENT RUNNER VIEW
  // ===========================================================================
  if (stage === 'running' && activeAssessment) {
    const questions = activeAssessment.questions;
    const currentQ = questions[currentIdx];
    const answeredCount = Object.keys(userAnswers).length;
    const unansweredCount = questions.length - answeredCount;
    const progressPct = Math.round((answeredCount / questions.length) * 100);

    const sectionAQuestions = questions.filter((q) => q.section === 'A');
    const sectionBQuestions = questions.filter((q) => q.section === 'B');

    return (
      <div className="space-y-6">
        {/* Top Runner Header */}
        <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8C4057]">
              <span>
                {activeAssessment.indianStateName} ({activeAssessment.regionType})
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeAssessment.educationLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeAssessment.course.title}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#722F45] font-serif-accent">
              {activeAssessment.specialization.title}
            </h2>
            {activeAssessment.institutionName && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#6C555C]">
                <span>{activeAssessment.institutionName}</span>
                {activeAssessment.institutionCategory && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{activeAssessment.institutionCategory}</span>
                  </>
                )}
                {!activeAssessment.institutionVerified && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                    Unverified / Self-entered
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold tabular-nums flex items-center gap-1.5 ${
                timeLeft < 180
                  ? 'bg-red-50 border-red-300 text-red-700'
                  : 'bg-white border-[#D5A3AE] text-[#722F45]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(timeLeft)}</span>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs font-bold text-[#722F45] tabular-nums">
              {answeredCount} / {questions.length} Answered
            </div>

            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#FAF4EE] text-[#722F45] text-xs font-bold cursor-pointer min-h-[38px]"
            >
              Exit Test
            </button>
          </div>
        </div>

        {/* Exit Confirmation Inline Panel */}
        {showExitConfirm && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-semibold text-amber-900">
              Exit this assessment? Your current answers in this unfinished attempt will be cleared.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900 cursor-pointer"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  setStage('setup');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#722F45] text-white text-xs font-bold cursor-pointer"
              >
                Yes, Exit
              </button>
            </div>
          </div>
        )}

        {/* Progress Track */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6C555C]">
            <span>
              Overall Progress ·{' '}
              {currentQ.section === 'A'
                ? 'Section A — Course-Specific Assessment (20 MCQs)'
                : `Section B — ${
                    activeAssessment.educationLevel === 'Diploma'
                      ? 'General Aptitude'
                      : 'Degree-Level Aptitude'
                  } (10 MCQs)`}
            </span>
            <span className="tabular-nums">{progressPct}% Complete</span>
          </div>
          <div className="w-full h-2.5 bg-[#E8D5C4]/60 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#722F45] transition-all duration-200 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Main Split Layout: Active Question + Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Card */}
          <div className="lg:col-span-8 bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/40">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#722F45]">
                <span className="tabular-nums">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Section {currentQ.section}: {currentQ.sectionLabel}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#6C555C] font-medium">
                <span>{currentQ.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{currentQ.difficulty}</span>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-[#2D2226] leading-relaxed whitespace-pre-line">
              {currentQ.question}
            </h3>

            {/* 4 Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = userAnswers[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setUserAnswers((prev) => ({ ...prev, [currentQ.id]: opt.id }))
                    }
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer min-h-[52px] ${
                      isSelected
                        ? 'bg-[#722F45]/8 border-[#722F45] ring-1 ring-[#722F45]'
                        : 'bg-white border-[#D5A3AE]/60 hover:border-[#722F45]/70'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#722F45] text-white'
                          : 'bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45]'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="text-sm text-[#2D2226] font-medium leading-relaxed">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Footer */}
            <div className="pt-4 border-t border-[#D5A3AE]/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2.5 rounded-xl border border-[#D5A3AE] bg-white text-xs font-bold text-[#722F45] disabled:opacity-40 cursor-pointer flex items-center gap-1.5 min-h-[42px]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer flex items-center gap-1.5 min-h-[42px] ${
                    flaggedIds.has(currentQ.id)
                      ? 'bg-amber-100 border-amber-400 text-amber-900'
                      : 'bg-white border-[#D5A3AE] text-[#6C555C] hover:text-[#722F45]'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{flaggedIds.has(currentQ.id) ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                    className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer flex items-center gap-1.5 min-h-[42px]"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(true)}
                    className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer flex items-center gap-1.5 min-h-[42px]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Review &amp; Submit</span>
                  </button>
                )}
              </div>
            </div>

            {showSubmitConfirm && (
              <div className="p-4 rounded-xl bg-white border border-[#722F45] space-y-3">
                <p className="text-xs font-bold text-[#722F45]">
                  {unansweredCount > 0
                    ? `You have ${unansweredCount} unanswered question${unansweredCount === 1 ? '' : 's'} out of ${questions.length}. Would you like to submit now or go back and answer them?`
                    : `All ${questions.length} questions answered! Ready to submit and view your personalized analytical & knowledge-gap evaluation?`}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(false)}
                    className="px-4 py-2 rounded-xl border border-[#D5A3AE] text-xs font-bold text-[#722F45] cursor-pointer"
                  >
                    Review Questions
                  </button>
                  <button
                    type="button"
                    onClick={finalizeAssessment}
                    className="px-4 py-2 rounded-xl bg-[#722F45] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Assessment ({answeredCount}/{questions.length})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Question Navigator Sidebar */}
          <div className="lg:col-span-4 bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-5 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-[#722F45]">Question Palette</h4>
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(true)}
                className="text-xs font-bold text-[#722F45] hover:underline cursor-pointer"
              >
                Submit Test
              </button>
            </div>

            {/* Section A Grid */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#6C555C]">
                Section A · Course-Specific (Q1–Q20)
              </p>
              <div className="grid grid-cols-5 gap-2">
                {sectionAQuestions.map((q, idx) => {
                  const globalIndex = idx;
                  const isCurrent = currentIdx === globalIndex;
                  const isAnswered = Boolean(userAnswers[q.id]);
                  const isFlagged = flaggedIds.has(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(globalIndex)}
                      className={`h-10 rounded-lg text-xs font-bold tabular-nums border cursor-pointer relative transition-all ${
                        isCurrent
                          ? 'bg-[#722F45] text-white border-[#722F45]'
                          : isAnswered
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-400'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/70 hover:border-[#722F45]'
                      }`}
                      title={`Q${globalIndex + 1}: ${q.topic}`}
                    >
                      {globalIndex + 1}
                      {isFlagged && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section B Grid */}
            <div className="space-y-2 pt-3 border-t border-[#D5A3AE]/40">
              <p className="text-xs font-bold text-[#6C555C]">
                Section B · Aptitude (Q21–Q30)
              </p>
              <div className="grid grid-cols-5 gap-2">
                {sectionBQuestions.map((q, idx) => {
                  const globalIndex = sectionAQuestions.length + idx;
                  const isCurrent = currentIdx === globalIndex;
                  const isAnswered = Boolean(userAnswers[q.id]);
                  const isFlagged = flaggedIds.has(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(globalIndex)}
                      className={`h-10 rounded-lg text-xs font-bold tabular-nums border cursor-pointer relative transition-all ${
                        isCurrent
                          ? 'bg-[#722F45] text-white border-[#722F45]'
                          : isAnswered
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-400'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/70 hover:border-[#722F45]'
                      }`}
                      title={`Q${globalIndex + 1}: ${q.topic}`}
                    >
                      {globalIndex + 1}
                      {isFlagged && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clear Accessible Legend */}
            <div className="pt-3 border-t border-[#D5A3AE]/40 grid grid-cols-2 gap-2 text-xs text-[#6C555C]">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#722F45] inline-block" />
                <span>Current</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-emerald-50 border border-emerald-400 inline-block" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-white border border-[#D5A3AE] inline-block" />
                <span>Unanswered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block" />
                <span>Flagged</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // STAGE 3: RESULT ANALYSIS & PERSONALIZED SKILL GAP GUIDANCE VIEW
  // ===========================================================================
  if (stage === 'results' && activeResult) {
    const resolvedLevel: HigherEdLevel =
      activeResult.educationLevel || (activeResult.track === 'Diploma' ? 'Diploma' : 'Undergraduate');
    const matchedMeta = findCourseAndSpecialization(
      activeResult.track,
      activeResult.courseId,
      activeResult.specializationId,
      resolvedLevel
    );
    const guidance = matchedMeta.specialization.guidance;

    const sectionAPct = Math.round(
      (activeResult.sectionAScore / Math.max(1, activeResult.sectionATotal)) * 100
    );
    const sectionBPct = Math.round(
      (activeResult.sectionBScore / Math.max(1, activeResult.sectionBTotal)) * 100
    );

    const readinessLabel =
      activeResult.percentage >= 80
        ? 'Strong Mastery Ready'
        : activeResult.percentage >= 55
        ? 'Developing Competency'
        : 'Needs Core Concept Reinforcement';

    const filteredReviewQuestions = activeResult.questions.filter((q) => {
      if (reviewFilter === 'incorrect') {
        return activeResult.userAnswers[q.id] !== q.correctAnswer;
      }
      if (reviewFilter === 'A') return q.section === 'A';
      if (reviewFilter === 'B') return q.section === 'B';
      return true;
    });

    const sectionATopics = activeResult.topicPerformance.filter((t) => t.section === 'A');
    const sectionBTopics = activeResult.topicPerformance.filter((t) => t.section === 'B');

    const analyticalStats = activeResult.analyticalSkills || {
      score: activeResult.sectionBScore,
      total: activeResult.sectionBTotal,
      percentage: sectionBPct,
      level: (sectionBPct >= 75 ? 'Strong' : sectionBPct >= 50 ? 'Developing' : 'Needs Improvement') as
        | 'Strong'
        | 'Developing'
        | 'Needs Improvement',
      summary: `Section B Analytical & Aptitude performance is ${sectionBPct}%.`
    };

    const relevantProSkills =
      activeResult.relevantProfessionalSkills && activeResult.relevantProfessionalSkills.length > 0
        ? activeResult.relevantProfessionalSkills
        : guidance.skillsToDevelop;

    const careerDirs =
      activeResult.careerDirections && activeResult.careerDirections.length > 0
        ? activeResult.careerDirections
        : [guidance.careerRelevance];

    const recSkillsToLearn =
      activeResult.recommendedSkillsToLearn && activeResult.recommendedSkillsToLearn.length > 0
        ? activeResult.recommendedSkillsToLearn
        : guidance.suggestedTopics;

    const suggestedImprovements =
      activeResult.suggestedImprovementAreas && activeResult.suggestedImprovementAreas.length > 0
        ? activeResult.suggestedImprovementAreas
        : activeResult.weakTopics.map((wt) => `Reinforce core concepts in ${wt}.`);

    const priorityAdvice =
      sectionAPct < sectionBPct
        ? `Your Aptitude score (${sectionBPct}%) is stronger than your Course-Specific mastery (${sectionAPct}%). Focus first on closing the Section A knowledge gaps listed below.`
        : sectionBPct < sectionAPct
        ? `Your Course-Specific conceptual score (${sectionAPct}%) leads your Aptitude score (${sectionBPct}%). Pairing timed quantitative, data interpretation, and logical drills with your core study will balance your readiness.`
        : `Your Course-Specific (${sectionAPct}%) and Aptitude (${sectionBPct}%) foundations are balanced. Build portfolio depth through the practical activities and starter projects below.`;

    return (
      <div className="space-y-8">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="text-xs font-bold text-[#722F45] hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pathway &amp; Institution Selector</span>
          </button>

          <button
            type="button"
            onClick={() =>
              startAssessment({
                educationLevel: resolvedLevel,
                courseId: activeResult.courseId,
                specId: activeResult.specializationId,
                universityName: activeResult.universityName,
                universityType: activeResult.universityType,
                universityVerified: activeResult.universityVerified,
                institutionName: activeResult.institutionName,
                institutionCategory: activeResult.institutionCategory,
                institutionVerified: activeResult.institutionVerified
              })
            }
            className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Assessment (New Shuffled Set)</span>
          </button>
        </div>

        {/* Overall Score Summary Card */}
        <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8C4057]">
                <span>
                  {activeResult.indianState}
                  {activeResult.regionType ? ` (${activeResult.regionType})` : ''}
                </span>
                <span aria-hidden="true">·</span>
                <span>{resolvedLevel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeResult.courseTitle}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
                {activeResult.specializationTitle} — Assessment Report
              </h2>
              {(activeResult.universityName || activeResult.institutionName) && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#2D2226] bg-white border border-[#D5A3AE]/50 rounded-xl px-3.5 py-2">
                  {activeResult.universityName && (
                    <span className="font-semibold">
                      {activeResult.universityName}
                      {activeResult.universityType ? ` (${activeResult.universityType})` : ''}
                    </span>
                  )}
                  {activeResult.institutionName && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#722F45]">
                        {activeResult.institutionName}
                      </span>
                      {activeResult.institutionCategory && (
                        <span className="px-2 py-0.5 rounded bg-[#FAF4EE] border border-[#D5A3AE] text-[11px] font-bold text-[#722F45]">
                          {activeResult.institutionCategory}
                        </span>
                      )}
                    </>
                  )}
                  {(activeResult.institutionVerified === false ||
                    activeResult.universityVerified === false) && (
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold inline-flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" />
                      Unverified / Self-entered
                    </span>
                  )}
                </div>
              )}
              <p className="text-xs text-[#6C555C]">
                {activeResult.foundationLabel} · Completed in{' '}
                <span className="tabular-nums font-bold">
                  {Math.floor(activeResult.timeSpentSeconds / 60)}m{' '}
                  {activeResult.timeSpentSeconds % 60}s
                </span>{' '}
                · Readiness Level:{' '}
                <strong className="text-[#722F45]">{readinessLabel}</strong>
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0 bg-white border border-[#D5A3AE]/70 rounded-2xl px-6 py-4">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#722F45] tabular-nums">
                  {activeResult.totalScore} / {activeResult.totalQuestions}
                </div>
                <div className="text-xs font-semibold text-[#6C555C]">Total Marks</div>
              </div>
              <div className="h-10 w-px bg-[#D5A3AE]/60" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#722F45] tabular-nums">
                  {activeResult.percentage}%
                </div>
                <div className="text-xs font-semibold text-[#6C555C]">Overall Score</div>
              </div>
            </div>
          </div>

          {/* Section A, Section B & Analytical Skills Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#8C4057]">
                  Section A · Course-Specific
                </span>
                <span className="text-base font-extrabold text-[#722F45] tabular-nums">
                  {activeResult.sectionAScore} / {activeResult.sectionATotal} ({sectionAPct}%)
                </span>
              </div>
              <div className="w-full h-2 bg-[#E8D5C4]/60 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#722F45] rounded-full"
                  style={{ width: `${sectionAPct}%` }}
                />
              </div>
              <p className="text-xs text-[#6C555C]">
                Evaluates {resolvedLevel}-level subject concepts for {activeResult.courseTitle}.
              </p>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#8C4057]">
                  Section B · Aptitude
                </span>
                <span className="text-base font-extrabold text-[#722F45] tabular-nums">
                  {activeResult.sectionBScore} / {activeResult.sectionBTotal} ({sectionBPct}%)
                </span>
              </div>
              <div className="w-full h-2 bg-[#E8D5C4]/60 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8C4057] rounded-full"
                  style={{ width: `${sectionBPct}%` }}
                />
              </div>
              <p className="text-xs text-[#6C555C]">
                Quantitative, Logical, Analytical, Data Interpretation &amp; Problem Solving.
              </p>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#8C4057] inline-flex items-center gap-1">
                  <Brain className="w-3.5 h-3.5" />
                  Analytical Skills
                </span>
                <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] tabular-nums">
                  {analyticalStats.level} ({analyticalStats.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 bg-[#E8D5C4]/60 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    analyticalStats.percentage >= 70 ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                  style={{ width: `${analyticalStats.percentage}%` }}
                />
              </div>
              <p className="text-xs text-[#6C555C]">{analyticalStats.summary}</p>
            </div>
          </div>
        </div>

        {/* Strengths vs Weak Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-700" />
              <h3 className="text-base font-extrabold text-[#722F45]">
                Strong Topics (&ge; 70% Accuracy)
              </h3>
            </div>
            {activeResult.strengthTopics.length > 0 ? (
              <ul className="space-y-2 text-xs text-[#2D2226]">
                {activeResult.strengthTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2 bg-white border border-emerald-200 rounded-xl px-3.5 py-2.5 font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#6C555C] bg-white border border-[#D5A3AE]/50 rounded-xl p-4">
                No topic crossed 70% yet in this attempt — use the knowledge gaps and step-by-step explanations below to build momentum.
              </p>
            )}
          </div>

          <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-amber-700" />
              <h3 className="text-base font-extrabold text-[#722F45]">
                Weak Topics (&lt; 70% Accuracy)
              </h3>
            </div>
            {activeResult.weakTopics.length > 0 ? (
              <ul className="space-y-2 text-xs text-[#2D2226]">
                {activeResult.weakTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2 bg-white border border-amber-200 rounded-xl px-3.5 py-2.5 font-semibold"
                  >
                    <XCircle className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl p-4 font-semibold">
                Every tested topic scored 70% or higher! Advance directly to the projects and professional milestones below.
              </p>
            )}
          </div>
        </div>

        {/* Specific Knowledge Gaps Derived from Actual Missed Answers */}
        {activeResult.knowledgeGaps && activeResult.knowledgeGaps.length > 0 && (
          <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#722F45]" />
                <h3 className="text-base font-extrabold text-[#722F45]">
                  Specific Knowledge Gaps Identified from Your Responses
                </h3>
              </div>
              <p className="text-xs text-[#6C555C]">
                Exact concepts missed or left unanswered during this attempt, ordered from lowest topic accuracy first.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeResult.knowledgeGaps.slice(0, 6).map((gap) => (
                <div
                  key={gap.topic}
                  className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#722F45]">
                    <span>{gap.topic}</span>
                    <span className="tabular-nums px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-900">
                      {gap.accuracyPercent}%
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-[#2D2226] list-disc pl-4">
                    {gap.missedConcepts.map((mc, idx) => (
                      <li key={idx}>{mc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Topic-Wise Performance Breakdown */}
        <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#722F45] font-serif-accent">
              Subject &amp; Topic-Wise Breakdown
            </h3>
            <p className="text-xs text-[#6C555C]">{priorityAdvice}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#8C4057]">
                Section A · Course-Specific Topics
              </h4>
              <div className="space-y-2.5">
                {sectionATopics.map((t) => (
                  <div
                    key={`A_${t.topic}`}
                    className="bg-white border border-[#D5A3AE]/50 rounded-xl p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#2D2226]">
                      <span>{t.topic}</span>
                      <span className="tabular-nums text-[#722F45]">
                        {t.correct}/{t.total} ({t.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E8D5C4]/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          t.percentage >= 70 ? 'bg-emerald-600' : 'bg-[#722F45]'
                        }`}
                        style={{ width: `${t.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#8C4057]">
                Section B · Aptitude Topics
              </h4>
              <div className="space-y-2.5">
                {sectionBTopics.map((t) => (
                  <div
                    key={`B_${t.topic}`}
                    className="bg-white border border-[#D5A3AE]/50 rounded-xl p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#2D2226]">
                      <span>{t.topic}</span>
                      <span className="tabular-nums text-[#722F45]">
                        {t.correct}/{t.total} ({t.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E8D5C4]/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          t.percentage >= 70 ? 'bg-emerald-600' : 'bg-amber-600'
                        }`}
                        style={{ width: `${t.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Career Directions, Professional Skills, Recommended Skills & Improvement Areas */}
        <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold text-[#722F45] font-serif-accent">
              Career Directions, Skills &amp; Action Plan for {activeResult.specializationTitle}
            </h3>
            <p className="text-xs text-[#6C555C]">
              Answer-driven recommendations tailored to your {resolvedLevel} track ({activeResult.percentage}% overall) in {activeResult.indianState}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#722F45]">
                <Wrench className="w-4 h-4" />
                <span>Relevant Professional Skills</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#2D2226] list-disc pl-4">
                {relevantProSkills.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#722F45]">
                <BookOpen className="w-4 h-4" />
                <span>Recommended Skills to Learn</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#2D2226] list-disc pl-4">
                {recSkillsToLearn.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#722F45]">
                <Target className="w-4 h-4" />
                <span>Suggested Improvement Areas</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#2D2226] list-disc pl-4">
                {suggestedImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#722F45]">
                <Briefcase className="w-4 h-4" />
                <span>Career Directions</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#2D2226] list-disc pl-4">
                {careerDirs.map((dir) => (
                  <li key={dir}>{dir}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#722F45]">
                <Lightbulb className="w-4 h-4" />
                <span>Practical Activities &amp; Projects</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#2D2226] list-disc pl-4">
                {guidance.practicalActivities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {guidance.projectSuggestions.map((item) => (
                  <li key={item} className="font-semibold text-[#722F45]">
                    Project: {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#722F45]">
                <TrendingUp className="w-4 h-4" />
                <span>Next-Step Learning Roadmap</span>
              </div>
              <ol className="space-y-1.5 text-xs text-[#2D2226] list-decimal pl-4">
                {guidance.roadmapSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Full Question-by-Question Answer Review */}
        <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-[#722F45] font-serif-accent">
                Detailed Question &amp; Explanation Review
              </h3>
              <p className="text-xs text-[#6C555C]">
                Inspect every answer with clear explanations to close conceptual gaps quickly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: `All (${activeResult.questions.length})` },
                {
                  id: 'incorrect',
                  label: `Needs Review (${
                    activeResult.questions.filter(
                      (q) => activeResult.userAnswers[q.id] !== q.correctAnswer
                    ).length
                  })`
                },
                {
                  id: 'A',
                  label: `Section A (${
                    activeResult.questions.filter((q) => q.section === 'A').length
                  })`
                },
                {
                  id: 'B',
                  label: `Section B (${
                    activeResult.questions.filter((q) => q.section === 'B').length
                  })`
                }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    reviewFilter === tab.id
                      ? 'bg-[#722F45] text-white'
                      : 'bg-white border border-[#D5A3AE]/60 text-[#722F45]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredReviewQuestions.map((q) => {
              const globalNum = activeResult.questions.findIndex((item) => item.id === q.id) + 1;
              const chosen = activeResult.userAnswers[q.id];
              const isCorrect = chosen === q.correctAnswer;
              const chosenText = chosen
                ? q.options.find((o) => o.id === chosen)?.text
                : 'Not answered';
              const correctText = q.options.find((o) => o.id === q.correctAnswer)?.text;

              return (
                <div
                  key={q.id}
                  className="bg-white border border-[#D5A3AE]/60 rounded-xl p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 font-bold text-[#722F45]">
                      <span className="tabular-nums">Q{globalNum}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Section {q.section}: {q.topic}
                      </span>
                    </div>
                    <span
                      className={`font-bold flex items-center gap-1 ${
                        isCorrect ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct (+1)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>{chosen ? 'Incorrect (0)' : 'Unanswered (0)'}</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-[#2D2226] whitespace-pre-line">{q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/40">
                      <span className="font-bold text-[#6C555C]">Your Answer: </span>
                      <span className="font-semibold text-[#2D2226]">
                        {chosen ? `${chosen}. ${chosenText}` : 'Unanswered'}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="font-bold text-emerald-900">Correct Answer: </span>
                      <span className="font-semibold text-emerald-950">
                        {q.correctAnswer}. {correctText}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#6C555C] leading-relaxed">
                    <strong className="text-[#722F45]">Why:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // STAGE 1: DYNAMIC 5-STEP SETUP & COURSE/SPECIALIZATION SELECTOR VIEW
  // ===========================================================================
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#8C4057]">
          <span>Higher Education, Postgraduate &amp; Professional Readiness</span>
          <span aria-hidden="true">·</span>
          <span>30 MCQs (20 Course-Specific + 10 Aptitude)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
          Degree, Postgraduate, Professional &amp; Diploma Assessment System
        </h2>
        <p className="text-xs sm:text-sm text-[#6C555C] max-w-3xl leading-relaxed">
          Select your State/Union Territory, University or Statutory Body, College/Institution, Education Level (Undergraduate, Postgraduate, Professional, or Diploma), Degree/Course, and Specialisation for a 30-question diagnostic calibrated to your exact qualification.
        </p>
      </div>

      {/* 5-Step Dynamic Pathway Selection Card */}
      <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 sm:p-7 space-y-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#722F45]" />
          <h3 className="text-lg font-extrabold text-[#722F45] font-serif-accent">
            Configure Your Pathway (5 Steps)
          </h3>
        </div>

        {/* Step 4 Education Level Selector placed clearly */}
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education Level (Select Undergraduate, Postgraduate, Professional or Diploma)</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {EDUCATION_LEVELS.map((lvl) => {
              const active = selectedLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleLevelChange(lvl.id)}
                  className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#722F45] border-[#722F45] text-white shadow-xs'
                      : 'bg-white border-[#D5A3AE] text-[#2D2226] hover:border-[#722F45]'
                  }`}
                >
                  <div className={`text-xs font-extrabold ${active ? 'text-white' : 'text-[#722F45]'}`}>
                    {lvl.label}
                  </div>
                  <div className={`text-[11px] mt-0.5 ${active ? 'text-white/85' : 'text-[#6C555C]'}`}>
                    {lvl.shortDesc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. State / Union Territory (All 28 States + 8 UTs) */}
          <div className="space-y-1.5">
            <label
              htmlFor="dd-indian-state"
              className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>1. State / Union Territory (28 States + 8 UTs)</span>
            </label>
            <select
              id="dd-indian-state"
              value={selectedStateId}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#D5A3AE] text-sm font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              <optgroup label="Indian States (28)">
                {stateRegions.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Union Territories (8)">
                {utRegions.map((ut) => (
                  <option key={ut.id} value={ut.id}>
                    {ut.name} (UT)
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* 2. University / Statutory Body */}
          <div className="space-y-1.5">
            <label
              htmlFor="dd-university"
              className="flex items-center justify-between text-xs font-bold text-[#722F45]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                <span>
                  2. University{selectedLevel === 'Professional' ? ' / Statutory Body' : ''}
                </span>
              </span>
              {!isManualUniversity && selectedUniversityObj ? (
                <span className="text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {selectedUniversityObj.universityType}
                </span>
              ) : (
                <span className="text-[11px] font-bold text-amber-800 inline-flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Unverified / Manual
                </span>
              )}
            </label>
            <select
              id="dd-university"
              value={isManualUniversity ? MANUAL_UNIVERSITY_ID : selectedUniversityObj?.id}
              onChange={(e) => handleUniversityChange(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#D5A3AE] text-sm font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {selectedLevel === 'Professional' && (
                <optgroup label="Recognised Professional Statutory Bodies">
                  {PROFESSIONAL_STATUTORY_BODIES.map((body) => (
                    <option key={body.id} value={body.id}>
                      {body.name}
                    </option>
                  ))}
                </optgroup>
              )}
              <optgroup label={`Recognised Universities in ${currentRegionHigherEd.name}`}>
                {currentRegionHigherEd.universities.map((uni) => (
                  <option key={uni.id} value={uni.id}>
                    {uni.name} ({uni.universityType})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Can't find your University?">
                <option value={MANUAL_UNIVERSITY_ID}>
                  + Enter University / Institution Manually (Unverified)
                </option>
              </optgroup>
            </select>

            {isManualUniversity && (
              <div className="pt-1.5 space-y-1">
                <input
                  type="text"
                  value={manualUniversityName}
                  onChange={(e) => {
                    setManualUniversityName(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="Enter university or awarding body name..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-400 text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
                <p className="text-[11px] text-amber-800 font-semibold">
                  Self-entered universities are marked Unverified.
                </p>
              </div>
            )}
          </div>

          {/* 3. College / Institution */}
          <div className="space-y-1.5">
            <label
              htmlFor="dd-institution"
              className="flex items-center justify-between text-xs font-bold text-[#722F45]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>3. College / Institution</span>
              </span>
              {!isManualInstitution && selectedInstitutionObj ? (
                <span className="text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {selectedInstitutionObj.category}
                </span>
              ) : (
                <span className="text-[11px] font-bold text-amber-800 inline-flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Unverified / Self-entered
                </span>
              )}
            </label>

            {!isManualUniversity && selectedUniversityObj && (
              <select
                id="dd-institution"
                value={isManualInstitution ? MANUAL_INSTITUTION_ID : selectedInstitutionObj?.id}
                onChange={(e) => {
                  setSelectedInstitutionId(e.target.value);
                  setValidationError(null);
                }}
                className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#D5A3AE] text-sm font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                <optgroup label={`Mapped Campuses & Colleges (${selectedUniversityObj.name})`}>
                  {selectedUniversityObj.institutions.map((inst) => (
                    <option key={inst.id} value={inst.id}>
                      {inst.name} [{inst.category}
                      {inst.city ? `, ${inst.city}` : ''}]
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Manual Entry (Self-entered / Unverified)">
                  <option value={MANUAL_INSTITUTION_ID}>
                    + Enter College / Institution Manually (Unverified)
                  </option>
                </optgroup>
              </select>
            )}

            {isManualInstitution && (
              <div className="pt-1 space-y-2">
                <input
                  id="dd-institution-manual"
                  type="text"
                  value={manualInstitutionName}
                  onChange={(e) => {
                    setManualInstitutionName(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="Enter college, autonomous institute, or study centre name..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-400 text-sm text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <label htmlFor="dd-manual-cat" className="text-[11px] font-bold text-[#6C555C] shrink-0">
                    Institution Category:
                  </label>
                  <select
                    id="dd-manual-cat"
                    value={manualInstitutionCategory}
                    onChange={(e) =>
                      setManualInstitutionCategory(e.target.value as InstitutionCategory)
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#D5A3AE] text-xs font-semibold text-[#2D2226]"
                  >
                    {INSTITUTION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-[11px] text-amber-800 font-semibold">
                  Manual institution entries are marked Unverified / Self-entered and are never automatically assumed to be affiliated colleges.
                </p>
              </div>
            )}
          </div>

          {/* 4. Degree / Course */}
          <div className="space-y-1.5">
            <label
              htmlFor="dd-course"
              className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>4. Degree / Course ({selectedLevel})</span>
            </label>
            <select
              id="dd-course"
              value={resolvedPair.course.id}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#D5A3AE] text-sm font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {groupedCourses.map(([catTitle, courses]) => (
                <optgroup key={catTitle} label={catTitle}>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* 5. Specialisation (Full width across grid for readability) */}
          <div className="space-y-1.5 md:col-span-2">
            <label
              htmlFor="dd-specialization"
              className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>5. Specialisation</span>
            </label>
            <select
              id="dd-specialization"
              value={resolvedPair.specialization.id}
              onChange={(e) => setSelectedSpecId(e.target.value)}
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#D5A3AE] text-sm font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {resolvedPair.course.specializations.map((spec) => (
                <option key={spec.id} value={spec.id}>
                  {spec.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {validationError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Selected Pathway Preview & Assessment Structure */}
        <div className="bg-white border border-[#D5A3AE]/70 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#8C4057]">
                <span>{selectedLevel}</span>
                <span aria-hidden="true">·</span>
                <span>{resolvedPair.course.categoryTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{resolvedPair.specialization.foundationLabel}</span>
              </div>
              <h4 className="text-lg font-extrabold text-[#722F45]">
                {resolvedPair.specialization.title}
              </h4>
              <p className="text-xs text-[#6C555C] leading-relaxed">
                {resolvedPair.specialization.focusSummary}
              </p>
              <p className="text-xs text-[#6C555C] leading-relaxed">
                <strong className="text-[#722F45]">
                  {selectedStateObj.name} ({selectedStateObj.regionType}):
                </strong>{' '}
                {selectedStateObj.regionalContext}
              </p>
            </div>

            <button
              type="button"
              onClick={() => startAssessment()}
              className="w-full lg:w-auto px-6 py-3.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-extrabold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 min-h-[46px]"
            >
              <Play className="w-4 h-4" />
              <span>Start 30-MCQ Assessment</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#D5A3AE]/40 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50">
              <div className="font-extrabold text-[#722F45]">Section A · 20 MCQs (20 Marks)</div>
              <div className="text-[#6C555C] mt-0.5">
                {selectedLevel === 'Diploma'
                  ? 'Accessible applied science, math & practical technical concepts for this diploma.'
                  : selectedLevel === 'Professional'
                  ? `Statutory, analytical & regulatory questions tailored strictly to ${resolvedPair.course.shortTag}.`
                  : selectedLevel === 'Postgraduate'
                  ? `Postgraduate-depth domain questions tailored to ${resolvedPair.course.title}.`
                  : `Degree-level core, coding/clinical/analytical & applied concepts for ${resolvedPair.course.title}.`}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50">
              <div className="font-extrabold text-[#722F45]">Section B · 10 MCQs (10 Marks)</div>
              <div className="text-[#6C555C] mt-0.5">
                {selectedLevel === 'Diploma'
                  ? 'General Aptitude: Quantitative, Logical, Comprehension, Data Interpretation & Workplace Ethics.'
                  : 'Degree-level Aptitude: Quantitative, Logical, Analytical Reasoning, Data Interpretation & Problem Solving.'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50">
              <div className="font-extrabold text-[#722F45]">30 Minutes · Answer-Driven Report</div>
              <div className="text-[#6C555C] mt-0.5">
                Dynamic knowledge gaps, analytical skills score, career directions, skill recommendations &amp; full explanations.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Browse All Courses by Education Level */}
      <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#722F45]">
              Explore Courses by Education Level
            </h3>
            <p className="text-xs text-[#6C555C]">
              Click any course card to load it directly into the configurator above.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {EDUCATION_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setDirectoryTab(lvl.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  directoryTab === lvl.id
                    ? 'bg-[#722F45] text-white'
                    : 'bg-white border border-[#D5A3AE]/70 text-[#722F45]'
                }`}
              >
                {lvl.id} ({getCoursesByEducationLevel(lvl.id).length})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {directoryCourses.map((course) => {
            const isActive =
              selectedLevel === directoryTab && resolvedPair.course.id === course.id;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => {
                  setSelectedLevel(directoryTab);
                  setSelectedCourseId(course.id);
                  setSelectedSpecId(course.specializations[0].id);
                  setValidationError(null);
                }}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-white border-[#722F45] ring-1 ring-[#722F45]'
                    : 'bg-white border-[#D5A3AE]/60 hover:border-[#722F45]'
                }`}
              >
                <div>
                  <div className="text-[11px] font-bold text-[#8C4057]">
                    {course.categoryTitle}
                  </div>
                  <div className="text-xs font-extrabold text-[#722F45] mt-1">
                    {course.title}
                  </div>
                </div>
                <div className="text-[11px] font-semibold text-[#6C555C] tabular-nums">
                  {course.specializations.length} specialisation
                  {course.specializations.length === 1 ? '' : 's'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Saved Degree, PG, Professional & Diploma Assessment Attempts */}
      {savedResults.length > 0 && (
        <div className="bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-[#722F45]" />
            <h3 className="text-base font-extrabold text-[#722F45]">
              Recent Higher Education &amp; Assessment Attempts ({savedResults.length})
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedResults.slice(0, 6).map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => {
                  setActiveResult(res);
                  setReviewFilter('all');
                  setStage('results');
                }}
                className="text-left p-4 rounded-xl bg-white border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-extrabold text-[#722F45] truncate">
                    {res.specializationTitle}
                  </div>
                  <div className="text-[11px] text-[#6C555C] truncate">
                    {res.indianState} · {res.educationLevel || res.track} · Sec A: {res.sectionAScore}/
                    {res.sectionATotal || 20} · Sec B: {res.sectionBScore}/
                    {res.sectionBTotal || 10}
                  </div>
                  {res.institutionName && (
                    <div className="text-[10px] text-[#8C4057] truncate">
                      {res.institutionName}
                      {res.institutionCategory ? ` (${res.institutionCategory})` : ''}
                      {res.institutionVerified === false ? ' · Unverified' : ''}
                    </div>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-extrabold text-[#722F45] tabular-nums">
                    {res.totalScore}/{res.totalQuestions}
                  </div>
                  <div className="text-[11px] font-bold text-[#8C4057] tabular-nums">
                    {res.percentage}%
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
