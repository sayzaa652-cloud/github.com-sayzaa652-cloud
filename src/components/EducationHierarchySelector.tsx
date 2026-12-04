import React, { useState, useMemo, useEffect } from 'react';
import { 
  GraduationCap, BookOpen, Wrench, Award, Briefcase, Compass,
  ChevronRight, Search, CheckCircle2, ArrowRight, PlayCircle, Filter,
  Sparkles, Copy, Check, Lightbulb, ExternalLink, Info, BookMarked, Layers
} from 'lucide-react';
import { EDUCATION_LEVELS, ALL_BOARDS, BSC_STUDY_TYPES } from '../data/educationData';
import { EducationLevelId, EducationSpecialization, StudentProfile, CareerInterestResult } from '../types';
import { MathStickyNote } from '../data/mathStickyNotesData';
import { BoardClassLevel, getBoardConfig, resolveBoardIdFromString } from '../data/boardCurriculumData';
import { MpcCoreLearningHub } from './MpcCoreLearningHub';
import { DegreeLearningHub } from './DegreeLearningHub';
import { CourseCareerGuidePanel } from './CourseCareerGuidePanel';
import {
  GuideStreamId,
  STREAM_COURSE_GUIDES,
  resolveGuideStreamFromInput,
  resolveHierarchyMapping
} from '../data/courseCareerGuideData';
import { STATE_WISE_DEGREE_UNIVERSITIES, ALL_DEGREE_STATES } from '../data/degreeStateUniversities';
import {
  ALL_STATE_AND_NATIONAL_OPTIONS,
  resolveBoardOptionFromInput,
  getIntermediateBranchesForBoard,
  mapGuideStreamToHierarchyForBoard,
  mapDegreeGuideToHierarchyTarget,
  getRelevantInterestsForText,
  findMatchingLevel,
  findMatchingCourse,
  findMatchingBranch,
  findMatchingSpec
} from '../data/stateIntermediateStreams';
import {
  COURSE_SECTION_IDS,
  resolveCourseTypeFromSectionView,
  resolveSectionIdFromView,
  resolveStudentAcademicCategory,
  resolveDegreeCatalogKey,
  resolveDegreeYearIndex,
  DegreeCatalogKey
} from '../utils/studentEligibility';
import { getDegreeCatalog, resolveDegreeSkillsEntry } from '../data/degreeAdditionalSkillsData';
import { storageService } from '../services/storageService';

interface ProfilePathwayExtra {
  boardOrUniversity?: string;
  state?: string;
  yearOfStudy?: string;
  semester?: string;
  interests?: string[];
  careerGoals?: string;
  studentName?: string;
}

interface EducationHierarchySelectorProps {
  onStartAssessment: (educationLevel: string, courseOrGroup: string, specialization: string, boardName?: string, customSubjects?: string[]) => void;
  onSetAsProfile?: (
    specialization: string,
    group: string,
    level: string,
    studyType?: string,
    courseTitle?: string,
    extra?: ProfilePathwayExtra
  ) => void;
  onOpenOnboarding?: () => void;
  onOpenApiSettings?: () => void;
  profile?: StudentProfile | null;
  initialSelectedCourse?: string | null;
  initialRecommendation?: CareerInterestResult['recommendations'][number] | null;
  careerInterest?: CareerInterestResult | null;
  fromQuiz?: boolean;
}

export const EducationHierarchySelector: React.FC<EducationHierarchySelectorProps> = ({
  onStartAssessment,
  onSetAsProfile,
  onOpenOnboarding,
  onOpenApiSettings,
  profile,
  initialSelectedCourse,
  initialRecommendation,
  careerInterest,
  fromQuiz
}) => {
  const initialMapping = useMemo(
    () =>
      initialSelectedCourse || initialRecommendation
        ? resolveHierarchyMapping(initialSelectedCourse, initialRecommendation?.streamKey)
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const initialBoardString = useMemo(
    () => profile?.boardOrUniversity?.trim() || 'Telangana – Board of Secondary Education Telangana (BSE Telangana), Telangana Board of Intermediate Education (TGBIE)',
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const initialProfileHydration = useMemo(() => {
    if (initialMapping || !profile) return null;
    const lvl = findMatchingLevel(profile.educationLevel || '');
    if (!lvl) return null;
    const courses = lvl.qualifications.flatMap((q) => q.courses);
    const crs = findMatchingCourse(courses, profile.classOrDegree || profile.course || '');
    const brPool =
      crs && lvl.id === 'intermediate'
        ? getIntermediateBranchesForBoard(crs.id, initialBoardString, crs.branchesOrGroups)
        : crs?.branchesOrGroups || [];
    const br = findMatchingBranch(brPool, profile.branchOrCombination || profile.streamOrGroup || '');
    const sp = br ? findMatchingSpec(br.specializations, profile.specialization || '') : undefined;
    return {
      levelId: lvl.id,
      courseId: crs?.id || '',
      branchId: br?.id || '',
      specId: sp?.id || ''
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [activeSectionView, setActiveSectionView] = useState<'mpcHub' | 'degreeHub' | 'catalog'>(() =>
    !initialMapping && resolveStudentAcademicCategory(profile) === 'Degree' ? 'degreeHub' : 'catalog'
  );
  const [standaloneSkillsContext, setStandaloneSkillsContext] = useState<'degree' | 'mba' | null>(null);
  const [hubSyncTab, setHubSyncTab] = useState<'concepts' | 'mindmap' | 'reallife' | 'quiz' | 'resources'>('concepts');
  const [selectedLevelId, setSelectedLevelId] = useState<EducationLevelId>(
    initialMapping?.levelId || initialProfileHydration?.levelId || 'intermediate'
  );
  const [selectedQualificationId, setSelectedQualificationId] = useState<string>('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialMapping?.courseId || initialProfileHydration?.courseId || ''
  );
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    initialMapping?.branchId || initialProfileHydration?.branchId || ''
  );
  const [selectedSpecializationId, setSelectedSpecializationId] = useState<string>(
    initialMapping?.specId || initialProfileHydration?.specId || ''
  );
  const [selectedYear, setSelectedYear] = useState<string>(
    profile?.yearOfStudy || 'First Year'
  );
  const [selectedBoard, setSelectedBoard] = useState<string>(initialBoardString);
  const [selectedDegreeState, setSelectedDegreeState] = useState<string>(() => {
    if (profile?.state && ALL_DEGREE_STATES.includes(profile.state)) return profile.state;
    const found = STATE_WISE_DEGREE_UNIVERSITIES.find((s) =>
      profile?.boardOrUniversity ? s.universities.includes(profile.boardOrUniversity) : false
    );
    return found?.state || '';
  });
  const [selectedDegreeUniversity, setSelectedDegreeUniversity] = useState<string>(() => {
    if (!profile?.boardOrUniversity) return '';
    const stateMatch = profile?.state || STATE_WISE_DEGREE_UNIVERSITIES.find((s) =>
      s.universities.includes(profile.boardOrUniversity || '')
    )?.state;
    const univList =
      STATE_WISE_DEGREE_UNIVERSITIES.find((s) => s.state === stateMatch)?.universities || [];
    if (univList.includes(profile.boardOrUniversity)) {
      return profile.boardOrUniversity;
    }
    return profile.boardOrUniversity;
  });
  const [selectedSemester, setSelectedSemester] = useState<string>(profile?.semester || 'Semester 1');
  const [selectedStudyType, setSelectedStudyType] = useState<string>(profile?.studyType || 'B.Sc. Honours');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(profile?.interests || []);
  const [inlineStudentName, setInlineStudentName] = useState<string>(profile?.name || '');
  const [pathwaySaveMessage, setPathwaySaveMessage] = useState<string | null>(null);
  const [customSubjectsInput, setCustomSubjectsInput] = useState<string>('Mathematics, Economics, Computer Science');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConceptSubject, setSelectedConceptSubject] = useState<string>('Mathematics IA');
  const [copiedFormulaId, setCopiedFormulaId] = useState<string | null>(null);
  const specializationPanelRef = React.useRef<HTMLDivElement | null>(null);

  // Sync saved profile board when updated externally (e.g. via Onboarding)
  useEffect(() => {
    if (profile?.boardOrUniversity?.trim()) {
      const b = profile.boardOrUniversity.trim();
      const matchedUnivState = STATE_WISE_DEGREE_UNIVERSITIES.find((s) => s.universities.includes(b));
      if (matchedUnivState) {
        setSelectedDegreeState(matchedUnivState.state);
        setSelectedDegreeUniversity(b);
      } else {
        setSelectedBoard(b);
      }
    }
    if (profile?.name) setInlineStudentName(profile.name);
    if (profile?.interests?.length) setSelectedInterests(profile.interests);
    if (profile?.yearOfStudy) setSelectedYear(profile.yearOfStudy);
  }, [profile?.boardOrUniversity, profile?.name, profile?.interests, profile?.yearOfStudy]);

  // Sync catalog level/course/branch/specialization when student profile education details change
  useEffect(() => {
    if (initialSelectedCourse || initialRecommendation || fromQuiz || !profile?.educationLevel) return;
    const lvl = findMatchingLevel(profile.educationLevel || '');
    if (!lvl) return;
    const courses = lvl.qualifications.flatMap((q) => q.courses);
    const crs = findMatchingCourse(courses, profile.classOrDegree || profile.course || '');
    const brPool =
      crs && lvl.id === 'intermediate'
        ? getIntermediateBranchesForBoard(crs.id, profile.boardOrUniversity || selectedBoard, crs.branchesOrGroups)
        : crs?.branchesOrGroups || [];
    const br = findMatchingBranch(brPool, profile.branchOrCombination || profile.streamOrGroup || '');
    const sp = br ? findMatchingSpec(br.specializations, profile.specialization || '') : undefined;

    setSelectedLevelId(lvl.id);
    setSelectedQualificationId('');
    setSelectedCourseId(crs?.id || '');
    setSelectedBranchId(br?.id || '');
    setSelectedSpecializationId(sp?.id || '');
    setStandaloneSkillsContext(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    profile?.educationLevel,
    profile?.classOrDegree,
    profile?.course,
    profile?.branchOrCombination,
    profile?.streamOrGroup,
    profile?.specialization
  ]);

  // Sync clicked quiz recommendation or initial course selection
  useEffect(() => {
    if (initialSelectedCourse || initialRecommendation) {
      const mapped = resolveHierarchyMapping(initialSelectedCourse, initialRecommendation?.streamKey);
      const boardLoc = mapGuideStreamToHierarchyForBoard(mapped.guideStreamId, selectedBoard);
      setActiveSectionView('catalog');
      setSelectedLevelId(mapped.levelId);
      setSelectedQualificationId('');
      setSelectedCourseId(boardLoc.courseId);
      setSelectedBranchId(boardLoc.branchId);
      setSelectedSpecializationId(boardLoc.specId);
    } else if (fromQuiz) {
      setActiveSectionView('catalog');
    }
  }, [initialSelectedCourse, initialRecommendation, fromQuiz, selectedBoard]);

  const selectedStateOption = useMemo(
    () => resolveBoardOptionFromInput(selectedBoard),
    [selectedBoard]
  );

  const catalogBoardId = useMemo(
    () => resolveBoardIdFromString(selectedBoard),
    [selectedBoard]
  );

  const catalogClassLevel: BoardClassLevel = useMemo(() => {
    const y = selectedYear.toLowerCase();
    return y.includes('12') || y.includes('second') ? 'Class 12' : 'Class 11';
  }, [selectedYear]);

  const catalogBoardConfig = useMemo(() => {
    if (catalogBoardId === 'UNAVAILABLE') return null;
    return getBoardConfig(catalogBoardId, catalogClassLevel);
  }, [catalogBoardId, catalogClassLevel]);

  const catalogConceptSubjects = useMemo(() => {
    if (catalogBoardConfig && catalogBoardConfig.isAvailable) {
      return catalogBoardConfig.subjects.map((s) => s.subjectTitle);
    }
    return [];
  }, [catalogBoardConfig]);

  const resolvedConceptSubject = useMemo(() => {
    if (catalogConceptSubjects.length === 0) return '';
    if (catalogConceptSubjects.includes(selectedConceptSubject)) return selectedConceptSubject;
    return catalogConceptSubjects[0];
  }, [catalogConceptSubjects, selectedConceptSubject]);

  const activeConceptNotes = useMemo((): Array<{
    id: string;
    subject: string;
    chapterNumber: number;
    chapterName: string;
    originalConceptName: string;
    whatIsIt: string;
    formula?: string;
    example?: string;
    rememberTip: string;
    stickyColor: MathStickyNote['stickyColor'];
  }> => {
    if (catalogBoardId === 'UNAVAILABLE' || !resolvedConceptSubject) return [];
    if (!catalogBoardConfig || !catalogBoardConfig.isAvailable) return [];
    const subj = catalogBoardConfig.subjects.find((s) => s.subjectTitle === resolvedConceptSubject);
    if (!subj) return [];
    const stickyColors: MathStickyNote['stickyColor'][] = ['yellow', 'mint', 'blue', 'lavender', 'peach', 'lime', 'amber'];
    return subj.chapters.flatMap((ch) =>
      ch.conceptNotes.map((cn, idx) => ({
        id: cn.id,
        subject: subj.subjectTitle,
        chapterNumber: ch.chapterNumber,
        chapterName: ch.chapterName,
        originalConceptName: cn.conceptHeading,
        whatIsIt: cn.simpleMeaning,
        formula: cn.formula,
        example: cn.easyExample,
        rememberTip: cn.commonMistakes?.[0] || cn.shortSummary || '',
        stickyColor: stickyColors[(ch.chapterNumber + idx) % stickyColors.length]
      }))
    );
  }, [catalogBoardId, catalogBoardConfig, resolvedConceptSubject]);

  const copyFormulaText = (formula: string, id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = formula;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(formula).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    setCopiedFormulaId(id);
    setTimeout(() => setCopiedFormulaId(null), 2000);
  };

  const stickyColorStyles: Record<string, { bg: string; border: string; badge: string; text: string }> = {
    yellow: { bg: 'bg-[#FEF9C3]', border: 'border-[#FDE047]', badge: 'bg-[#FACC15]/40 text-[#713F12]', text: 'text-[#854D0E]' },
    mint: { bg: 'bg-[#DCFCE7]', border: 'border-[#86EFAC]', badge: 'bg-[#86EFAC]/40 text-[#14532D]', text: 'text-[#166534]' },
    blue: { bg: 'bg-[#E0F2FE]', border: 'border-[#7DD3FC]', badge: 'bg-[#7DD3FC]/40 text-[#0C4A6E]', text: 'text-[#075985]' },
    lavender: { bg: 'bg-[#F3E8FF]', border: 'border-[#D8B4FE]', badge: 'bg-[#D8B4FE]/40 text-[#581C87]', text: 'text-[#6B21A8]' },
    peach: { bg: 'bg-[#FFE4E6]', border: 'border-[#FDA4AF]', badge: 'bg-[#FDA4AF]/40 text-[#881337]', text: 'text-[#9F1239]' },
    lime: { bg: 'bg-[#ECFCCB]', border: 'border-[#BEF264]', badge: 'bg-[#BEF264]/40 text-[#365314]', text: 'text-[#3F6212]' },
    amber: { bg: 'bg-[#FEF3C7]', border: 'border-[#FCD34D]', badge: 'bg-[#FCD34D]/40 text-[#78350F]', text: 'text-[#92400E]' }
  };

  // Current Level
  const currentLevel = useMemo(() => {
    return EDUCATION_LEVELS.find((l) => l.id === selectedLevelId) || EDUCATION_LEVELS[1];
  }, [selectedLevelId]);

  // Current Qualification
  const currentQualification = useMemo(() => {
    if (!currentLevel.qualifications.length) return null;
    return (
      currentLevel.qualifications.find((q) => q.id === selectedQualificationId) ||
      currentLevel.qualifications[0]
    );
  }, [currentLevel, selectedQualificationId]);

  // Current Course
  const currentCourse = useMemo(() => {
    if (!currentQualification || !currentQualification.courses.length) return null;
    return (
      currentQualification.courses.find((c) => c.id === selectedCourseId) ||
      currentQualification.courses[0]
    );
  }, [currentQualification, selectedCourseId]);

  // State/Board-aware branches (for Intermediate, strictly restrict to the chosen State/Board)
  const displayedBranches = useMemo(() => {
    if (!currentCourse) return [];
    if (selectedLevelId === 'intermediate') {
      return getIntermediateBranchesForBoard(
        currentCourse.id,
        selectedBoard,
        currentCourse.branchesOrGroups
      );
    }
    if (currentCourse.id === 'ug_bsc') {
      return currentCourse.branchesOrGroups.filter((b) => b.id !== 'bsc_study_track');
    }
    return currentCourse.branchesOrGroups;
  }, [currentCourse, selectedLevelId, selectedBoard]);

  // Current Branch / Group
  const currentBranch = useMemo(() => {
    if (!displayedBranches.length) return null;
    return (
      displayedBranches.find((b) => b.id === selectedBranchId) ||
      displayedBranches[0]
    );
  }, [displayedBranches, selectedBranchId]);

  // Current Specialization
  const currentSpecialization = useMemo(() => {
    if (!currentBranch || !currentBranch.specializations.length) return null;
    return (
      currentBranch.specializations.find((s) => s.id === selectedSpecializationId) ||
      currentBranch.specializations[0]
    );
  }, [currentBranch, selectedSpecializationId]);

  const isUniversityTrack =
    selectedLevelId === 'undergraduate' || selectedLevelId === 'postgraduate';

  const studentAcademicCategory = useMemo(
    () => resolveStudentAcademicCategory(profile),
    [profile]
  );

  const isEligibleDegree = useMemo(
    () => (profile ? studentAcademicCategory === 'Degree' : true) && selectedLevelId === 'undergraduate',
    [profile, studentAcademicCategory, selectedLevelId]
  );

  const isEligibleMBA = useMemo(
    () =>
      (profile ? studentAcademicCategory === 'MBA' : true) &&
      selectedLevelId === 'postgraduate' &&
      currentCourse?.id === 'pg_mba',
    [profile, studentAcademicCategory, selectedLevelId, currentCourse?.id]
  );

  const additionalSkillsProgressStats = useMemo(() => {
    const catalog = getDegreeCatalog();
    const progress = storageService.getAdditionalSkillsProgress();
    const ctxText = `${currentCourse?.title || ''} ${currentBranch?.title || ''} ${currentSpecialization?.title || ''} ${profile?.specialization || ''}`;

    const computeSummary = (degKey: DegreeCatalogKey, yearIdx: number) => {
      const entry = resolveDegreeSkillsEntry(catalog, degKey, ctxText);
      const yr = entry.years[Math.min(yearIdx, Math.max(0, entry.years.length - 1))] || entry.years[0];
      const modules = yr?.modules || [];
      const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
      const completedLessons = modules.reduce(
        (sum, m) => sum + m.lessons.filter((l) => Boolean(progress.completedLessons[l.id])).length,
        0
      );
      return {
        resolvedKey: entry.degree,
        degreeLabel: entry.degreeLabel,
        yearLabel: yr?.yearLabel || 'Year 1',
        moduleCount: modules.length,
        totalLessons,
        completedLessons
      };
    };

    const degreeKey = resolveDegreeCatalogKey(profile, currentCourse?.id, currentCourse?.title);
    const yearIdx = resolveDegreeYearIndex(selectedYear);

    const degSummary = computeSummary(degreeKey, yearIdx);
    return {
      degreeKey: degSummary.resolvedKey,
      yearIdx,
      degree: degSummary,
      mba: computeSummary('mba', yearIdx > 1 ? 1 : yearIdx)
    };
  }, [profile, currentCourse?.id, currentCourse?.title, currentBranch?.title, currentSpecialization?.title, selectedYear, standaloneSkillsContext]);

  const degreeStateUniversities = useMemo(() => {
    const found = STATE_WISE_DEGREE_UNIVERSITIES.find((s) => s.state === selectedDegreeState);
    return found?.universities || [];
  }, [selectedDegreeState]);

  const relevantInterests = useMemo(
    () =>
      getRelevantInterestsForText(
        `${currentCourse?.title || ''} ${currentBranch?.title || ''} ${currentSpecialization?.title || ''} ${currentLevel.name}`
      ),
    [currentCourse?.title, currentBranch?.title, currentSpecialization?.title, currentLevel.name]
  );

  const handleBoardSelectionChange = (newBoard: string) => {
    setSelectedBoard(newBoard);
    // Reset branch/spec if current Intermediate branch doesn't belong to the newly chosen board
    if (selectedLevelId === 'intermediate' && currentCourse) {
      const nextBranches = getIntermediateBranchesForBoard(
        currentCourse.id,
        newBoard,
        currentCourse.branchesOrGroups
      );
      if (!nextBranches.some((b) => b.id === selectedBranchId)) {
        setSelectedBranchId(nextBranches[0]?.id || '');
        setSelectedSpecializationId(nextBranches[0]?.specializations[0]?.id || '');
      }
    }
  };

  const handleStateSelectionChange = (newStateLabel: string) => {
    const matchedOpt = ALL_STATE_AND_NATIONAL_OPTIONS.find(
      (o) => o.state === newStateLabel || o.shortLabel === newStateLabel
    );
    if (matchedOpt) {
      handleBoardSelectionChange(matchedOpt.board);
    }
  };

  const applyPathwayToProfile = (override?: {
    levelName: string;
    courseTitle: string;
    branchTitle: string;
    specTitle: string;
    studyType?: string;
  }) => {
    if (!onSetAsProfile) return;
    const targetLevelName = override?.levelName || currentLevel.name;
    const isUniv =
      targetLevelName.toLowerCase().includes('undergraduate') ||
      targetLevelName.toLowerCase().includes('postgraduate');
    const targetCourseTitle = override?.courseTitle || currentCourse?.title || '';
    const isBScCourse =
      currentCourse?.id === 'ug_bsc' ||
      (/\bb\.?\s*sc\b|\bbachelor of science\b/i.test(targetCourseTitle) &&
        !/b\.?\s*sc\.?\s*ll\.?\s*b/i.test(targetCourseTitle));

    const effectiveBoardOrUniv = isUniv ? (selectedDegreeUniversity || 'University (Pending Selection)') : selectedBoard;
    const effectiveState = isUniv ? (selectedDegreeState || 'India') : selectedStateOption.state;

    onSetAsProfile(
      override?.specTitle || currentSpecialization?.title || '',
      override?.branchTitle || currentBranch?.title || '',
      targetLevelName,
      override?.studyType || (isBScCourse ? selectedStudyType : undefined),
      targetCourseTitle,
      {
        boardOrUniversity: effectiveBoardOrUniv,
        state: effectiveState,
        yearOfStudy: selectedYear,
        semester: isUniv ? selectedSemester : '',
        interests: selectedInterests.length > 0 ? selectedInterests : relevantInterests.slice(0, 3),
        studentName: inlineStudentName.trim() || profile?.name || 'Student'
      }
    );

    setPathwaySaveMessage(
      `Applied "${override?.specTitle || currentSpecialization?.title}" (${isUniv ? `${effectiveBoardOrUniv}, ${effectiveState}` : selectedStateOption.shortLabel}) to your Student Profile!`
    );
    setTimeout(() => setPathwaySaveMessage(null), 5000);
  };

  // Global search across all 300+ items
  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) return [];
    const q = searchQuery.toLowerCase().trim();
    const matches: Array<{
      levelName: string;
      levelId: EducationLevelId;
      qualId: string;
      courseId: string;
      branchId: string;
      courseName: string;
      branchName: string;
      spec: EducationSpecialization;
    }> = [];

    EDUCATION_LEVELS.forEach((lvl) => {
      lvl.qualifications.forEach((qual) => {
        qual.courses.forEach((crs) => {
          crs.branchesOrGroups.forEach((br) => {
            br.specializations.forEach((sp) => {
              if (
                sp.title.toLowerCase().includes(q) ||
                br.title.toLowerCase().includes(q) ||
                crs.title.toLowerCase().includes(q) ||
                (sp.description && sp.description.toLowerCase().includes(q))
              ) {
                matches.push({
                  levelName: lvl.name,
                  levelId: lvl.id,
                  qualId: qual.id,
                  courseId: crs.id,
                  branchId: br.id,
                  courseName: crs.title,
                  branchName: br.title,
                  spec: sp
                });
              }
            });
          });
        });
      });
    });

    return matches.slice(0, 50); // top 50 matches
  }, [searchQuery]);

  const handleLaunchAssessment = () => {
    if (!currentSpecialization || !currentLevel) return;
    const parsedCustomSubjects = customSubjectsInput
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    onStartAssessment(
      currentLevel.name,
      currentBranch?.title || currentCourse?.title || '',
      currentSpecialization.title,
      selectedBoard,
      parsedCustomSubjects
    );
  };

  const activeGuideStreamId: GuideStreamId = useMemo(() => {
    if (selectedLevelId === 'intermediate' && currentBranch?.id) {
      return resolveGuideStreamFromInput(currentBranch.title, currentBranch.id, currentCourse?.id);
    }
    if (initialRecommendation || initialSelectedCourse) {
      return resolveHierarchyMapping(initialSelectedCourse, initialRecommendation?.streamKey).guideStreamId;
    }
    return resolveGuideStreamFromInput(currentCourse?.title, currentBranch?.id, currentCourse?.id);
  }, [selectedLevelId, currentBranch, currentCourse, initialRecommendation, initialSelectedCourse]);

  const handleSelectGuideStream = (streamId: GuideStreamId) => {
    const mapped = mapGuideStreamToHierarchyForBoard(streamId, selectedBoard);
    setSelectedLevelId('intermediate');
    setSelectedQualificationId('');
    setSelectedCourseId(mapped.courseId);
    setSelectedBranchId(mapped.branchId);
    setSelectedSpecializationId(mapped.specId);
  };

  const handleExploreDegreeFromGuide = (degreeId: string, streamId: GuideStreamId) => {
    const target = mapDegreeGuideToHierarchyTarget(degreeId, streamId);
    setActiveSectionView('catalog');
    setSelectedLevelId(target.levelId);
    setSelectedQualificationId('');
    setSelectedCourseId(target.courseId);
    setSelectedBranchId(target.branchId);
    setSelectedSpecializationId(target.specId);
    if (target.studyType) setSelectedStudyType(target.studyType);
    setTimeout(() => {
      specializationPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleApplyDegreePathwayFromGuide = (
    degreeId: string,
    streamId: GuideStreamId,
    degreeTitle: string
  ) => {
    const target = mapDegreeGuideToHierarchyTarget(degreeId, streamId);
    const lvl = EDUCATION_LEVELS.find((l) => l.id === target.levelId);
    const crs = lvl?.qualifications.flatMap((q) => q.courses).find((c) => c.id === target.courseId);
    const br = crs?.branchesOrGroups.find((b) => b.id === target.branchId);
    const sp = br?.specializations.find((s) => s.id === target.specId);

    setSelectedLevelId(target.levelId);
    setSelectedQualificationId('');
    setSelectedCourseId(target.courseId);
    setSelectedBranchId(target.branchId);
    setSelectedSpecializationId(target.specId);
    if (target.studyType) setSelectedStudyType(target.studyType);

    applyPathwayToProfile({
      levelName: lvl?.name || 'Undergraduate (Bachelor Degrees)',
      courseTitle: crs?.title || degreeTitle,
      branchTitle: br?.title || crs?.title || degreeTitle,
      specTitle: sp?.title || degreeTitle,
      studyType: target.studyType
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Section View Switcher: Intermediate Hub (MPC) vs Long Courses (Degree Hub) vs All Courses & Diploma Explorer */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-1.5 p-1.5 rounded-2xl bg-[#FAF4EE] border-2 border-[#D5A3AE] shadow-xs">
        <button
          data-section-id="mpc"
          onClick={() => {
            setStandaloneSkillsContext(null);
            setActiveSectionView('mpcHub');
          }}
          className={`flex-1 py-3 px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 text-center ${
            activeSectionView === 'mpcHub' && !standaloneSkillsContext
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-[#D5A3AE]/20'
          }`}
        >
          <Sparkles className={`w-4 h-4 shrink-0 ${activeSectionView === 'mpcHub' && !standaloneSkillsContext ? 'text-amber-300' : 'text-[#8C4057]'}`} />
          <span>Intermediate Learning Hub (Class 11 &amp; 12)</span>
        </button>

        <button
          data-section-id="long_courses"
          onClick={() => {
            setStandaloneSkillsContext(null);
            setActiveSectionView('degreeHub');
          }}
          className={`flex-1 py-3 px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 text-center ${
            activeSectionView === 'degreeHub' && !standaloneSkillsContext
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-[#D5A3AE]/20'
          }`}
        >
          <GraduationCap className={`w-4 h-4 shrink-0 ${activeSectionView === 'degreeHub' && !standaloneSkillsContext ? 'text-amber-300' : 'text-[#8C4057]'}`} />
          <span>Long Courses &amp; Degree Learning Hub (28 States)</span>
        </button>

        <button
          data-section-id="catalog"
          onClick={() => {
            setStandaloneSkillsContext(null);
            setActiveSectionView('catalog');
          }}
          className={`flex-1 py-3 px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 text-center ${
            activeSectionView === 'catalog' || standaloneSkillsContext
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-[#D5A3AE]/20'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>All Courses &amp; Degree Explorer</span>
        </button>
      </div>

      {/* MBA Learning Section: Visible Degree & MBA Additional Skills Box for Eligible MBA Students */}
      {studentAcademicCategory === 'MBA' && !standaloneSkillsContext && activeSectionView !== 'mpcHub' && (
        <section
          aria-label="MBA Learning and Additional Skills"
          className="p-4 sm:p-5 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/80 shadow-xs space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#722F45]" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
                MBA Learning Section &bull; Executive Career Skills
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#6C555C]">
              Direct access to your MBA modules (No syllabus upload required)
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setStandaloneSkillsContext('mba');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#722F45]/35 hover:border-[#722F45] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group focus:outline-none focus:ring-2 focus:ring-[#722F45]"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#722F45] text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#FAF4EE] text-[#8C4057] border border-[#D5A3AE]/70">
                    MBA Executive Career Skills
                  </span>
                  <span className="text-[11px] font-bold text-[#6C555C]">
                    {additionalSkillsProgressStats.mba.completedLessons} / {additionalSkillsProgressStats.mba.totalLessons} Lessons Done
                  </span>
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-[#722F45] group-hover:underline break-words">
                  Degree &amp; MBA Additional Skills ({additionalSkillsProgressStats.mba.yearLabel})
                </h3>
                <p className="text-xs text-[#5A454C] max-w-2xl leading-relaxed">
                  Direct access to MBA learning modules across Finance, Marketing, HR, Operations, Power BI &amp; Tableau, Business Analytics, and AI Strategy.
                </p>
              </div>
            </div>
            <span className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-[#722F45] group-hover:bg-[#5A2235] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shrink-0 shadow-sm transition-colors">
              <GraduationCap className="w-4 h-4" />
              <span>Open MBA Additional Skills</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>
        </section>
      )}

      {standaloneSkillsContext ? (
        <MpcCoreLearningHub
          profile={profile}
          initialHubMode="additional_skills"
          initialAdditionalSkillsArea="degree"
          initialDegreeKey={
            standaloneSkillsContext === 'mba' ? 'mba' : additionalSkillsProgressStats.degreeKey
          }
          initialDegreeYearIdx={
            standaloneSkillsContext === 'mba'
              ? Math.min(additionalSkillsProgressStats.yearIdx, 1)
              : additionalSkillsProgressStats.yearIdx
          }
          standaloneSkillsContext={standaloneSkillsContext}
          onBack={() => {
            setStandaloneSkillsContext(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          backLabel={
            standaloneSkillsContext === 'mba'
              ? 'Back to MBA Learning Dashboard'
              : 'Back to Course Explorer'
          }
        />
      ) : activeSectionView === 'mpcHub' ? (
        <MpcCoreLearningHub
          onLaunchAssessment={(spec, boardName) =>
            onStartAssessment('Intermediate', boardName ? `${boardName} Core` : 'MPC Core', spec, boardName)
          }
          profile={profile}
          syncedBoard={selectedBoard}
          syncedClassLevel={catalogClassLevel}
          syncedStream={selectedLevelId === 'intermediate' ? (currentBranch?.title || currentCourse?.title) : undefined}
          syncedTab={hubSyncTab}
        />
      ) : activeSectionView === 'degreeHub' ? (
        <DegreeLearningHub
          profile={profile}
          sectionId={resolveSectionIdFromView(activeSectionView, selectedLevelId)}
          courseType={resolveCourseTypeFromSectionView(activeSectionView, selectedLevelId)}
          syncedState={selectedLevelId === 'undergraduate' ? selectedDegreeState : undefined}
          syncedUniversity={selectedLevelId === 'undergraduate' ? selectedDegreeUniversity : undefined}
          syncedCourseId={selectedLevelId === 'undergraduate' ? currentCourse?.id : undefined}
          syncedBranchId={selectedLevelId === 'undergraduate' ? currentBranch?.id : undefined}
          syncedSpecId={selectedLevelId === 'undergraduate' ? currentSpecialization?.id : undefined}
          syncedYear={selectedLevelId === 'undergraduate' ? selectedYear : undefined}
          syncedSemester={selectedLevelId === 'undergraduate' ? selectedSemester : undefined}
          onStartAssessment={onStartAssessment}
          onOpenApiSettings={onOpenApiSettings}
        />
      ) : (
        <>
          {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#D5A3AE]/50">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D5A3AE]/25 border border-[#D5A3AE] text-xs font-semibold text-[#722F45] mb-2 shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#8C4057]" />
            <span>Course Catalog</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#722F45] tracking-tight font-serif-accent">
            Course Explorer &amp; Subject Selector
          </h1>
          <p className="text-sm text-[#6C555C] mt-1 max-w-2xl">
            Browse every course, stream, and subject. Pick your subject to start a quick 20-question practice test or save it to your profile.
          </p>
        </div>

        {/* Global Live Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#5A454C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses (e.g. MPC, B.Sc, B.Tech, Nursing)..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#D5A3AE]/70 bg-[#F5EDE4] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#5A454C] hover:text-[#722F45] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

          {/* Global Live Search Results Mode */}
      {searchQuery.trim().length >= 2 && (
        <div className="p-6 rounded-2xl bg-[#F5EDE4] border-2 border-[#D5A3AE] shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-base text-[#722F45]">
              Search Results ({searchResults.length} matches found)
            </h3>
            <span className="text-xs text-[#5A454C]">Showing closest curriculum matches</span>
          </div>

          {searchResults.length === 0 ? (
            <p className="text-sm text-[#5A454C] py-4 text-center">
              No matching courses found for &quot;{searchQuery}&quot;. Try exploring categories below.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
              {searchResults.map((item) => (
                <div
                  key={`${item.levelId}-${item.spec.id}`}
                  className="p-3.5 rounded-xl bg-[#E8D5C4] border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap mb-1">
                      <span className="text-[10px] font-bold text-[#8C4057] uppercase tracking-wider">
                        {item.branchName}
                      </span>
                      {item.levelId === 'undergraduate' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9]">
                          UG Bachelor
                        </span>
                      )}
                      {item.levelId === 'postgraduate' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#EDE7F6] text-[#512DA8] border border-[#D1C4E9]">
                          PG Master
                        </span>
                      )}
                      {item.levelId === 'intermediate' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#FFF3E0] text-[#E65100] border border-[#FFE0B2]">
                          Intermediate (+2)
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-xs text-[#2D2226] leading-snug">
                      {item.spec.title}
                    </h4>
                    <p className="text-[10px] text-[#5A454C] mt-0.5">
                      {item.levelName} · {item.courseName}
                    </p>
                  </div>
                  
                  <div className="mt-3 pt-2 border-t border-[#D5A3AE]/40 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedLevelId(item.levelId);
                        setSelectedQualificationId(item.qualId);
                        setSelectedCourseId(item.courseId);
                        setSelectedBranchId(item.branchId);
                        setSelectedSpecializationId(item.spec.id);
                        setSearchQuery('');
                      }}
                      className="text-[11px] font-bold text-[#8C4057] hover:text-[#722F45] underline cursor-pointer"
                    >
                      View in Hierarchy
                    </button>
                    <button
                      onClick={() => onStartAssessment(item.levelName, item.branchName, item.spec.title)}
                      className="px-2.5 py-1 rounded-md bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
                    >
                      <span>Take 20 MCQs</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Saved Pathway Notification Toast */}
      {pathwaySaveMessage && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-950 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{pathwaySaveMessage}</span>
          </div>
          {onOpenOnboarding && (
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="text-xs font-extrabold underline text-emerald-800 hover:text-emerald-950 cursor-pointer"
            >
              View / Edit Full Profile
            </button>
          )}
        </div>
      )}

      {/* Built-In Interactive Course & Career Guidance Explorer */}
      <CourseCareerGuidePanel
        activeStreamId={activeGuideStreamId}
        onSelectStream={handleSelectGuideStream}
        profile={profile}
        selectedBoard={selectedBoard}
        onChangeBoard={handleBoardSelectionChange}
        careerInterest={careerInterest}
        activeRecommendation={initialRecommendation}
        fromQuiz={fromQuiz}
        onExploreDegreeInCatalog={handleExploreDegreeFromGuide}
        onApplyDegreePathwayToProfile={handleApplyDegreePathwayFromGuide}
        onStartStreamAssessment={(streamId, degreeTitle) => {
          const boardLoc = mapGuideStreamToHierarchyForBoard(streamId, selectedBoard);
          const interCourse = EDUCATION_LEVELS.find((l) => l.id === 'intermediate')
            ?.qualifications.flatMap((q) => q.courses)
            .find((c) => c.id === boardLoc.courseId);
          const streamBranch = interCourse
            ? getIntermediateBranchesForBoard(interCourse.id, selectedBoard, interCourse.branchesOrGroups).find(
                (b) => b.id === boardLoc.branchId
              )
            : undefined;
          onStartAssessment(
            'Intermediate (Class 11–12)',
            streamBranch?.title || streamId.toUpperCase(),
            `${streamBranch?.title || streamId.toUpperCase()} — ${degreeTitle}`,
            selectedBoard
          );
        }}
      />

      {/* Quick Dropdown Navigation Bar + State/Board Filter */}
      <div className="bg-[#F5EDE4] rounded-2xl border border-[#D5A3AE]/70 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D5A3AE]/40 pb-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#8C4057]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#722F45]">
              Direct Pathway, State / Board &amp; Level Selector
            </h3>
          </div>
          <span className="text-[11px] text-[#5A454C]">
            Select your State, Board or University, stream, and specialization to explore pathways or apply to your profile
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          {/* Level Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-[#722F45] mb-1">
              Education Category
            </label>
            <select
              value={selectedLevelId}
              onChange={(e) => {
                setSelectedLevelId(e.target.value as EducationLevelId);
                setSelectedQualificationId('');
                setSelectedCourseId('');
                setSelectedBranchId('');
                setSelectedSpecializationId('');
              }}
              className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-[#E8D5C4] text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.name}
                </option>
              ))}
            </select>
          </div>

          {/* State / Board Context Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-[#722F45] mb-1">
              {isUniversityTrack ? 'Indian State (Affiliating Univ.)' : 'Indian State / National Board'}
            </label>
            {isUniversityTrack ? (
              <select
                value={selectedDegreeState}
                onChange={(e) => {
                  const st = e.target.value;
                  setSelectedDegreeState(st);
                  setSelectedDegreeUniversity('');
                }}
                className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-[#E8D5C4] text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                <option value="">-- Select State (All 28 States) --</option>
                {ALL_DEGREE_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            ) : (
              <select
                value={selectedStateOption.state}
                onChange={(e) => handleStateSelectionChange(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-[#E8D5C4] text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {ALL_STATE_AND_NATIONAL_OPTIONS.map((opt) => (
                  <option key={opt.state} value={opt.state}>
                    {opt.state}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Course Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-[#722F45] mb-1">
              Course / Degree Track
            </label>
            <select
              value={currentCourse?.id || ''}
              onChange={(e) => {
                setSelectedCourseId(e.target.value);
                setSelectedBranchId('');
                setSelectedSpecializationId('');
              }}
              className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-[#E8D5C4] text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {currentQualification?.courses.map((crs) => (
                <option key={crs.id} value={crs.id}>
                  {crs.title}
                </option>
              ))}
            </select>
          </div>

          {/* Branch / Group Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-[#722F45] mb-1">
              {selectedLevelId === 'intermediate'
                ? `Stream / Group (${selectedStateOption.shortLabel})`
                : 'Branch / Group / Combination'}
            </label>
            <select
              value={currentBranch?.id || ''}
              onChange={(e) => {
                setSelectedBranchId(e.target.value);
                setSelectedSpecializationId('');
              }}
              className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-[#E8D5C4] text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {displayedBranches.map((br) => (
                <option key={br.id} value={br.id}>
                  {br.title}
                </option>
              ))}
            </select>
          </div>

          {/* Specialization Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-[#722F45] mb-1">
              Exact Specialization ({currentBranch?.specializations.length || 0})
            </label>
            <select
              value={currentSpecialization?.id || ''}
              onChange={(e) => setSelectedSpecializationId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#722F45] bg-[#E8D5C4] text-xs font-bold text-[#722F45] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {currentBranch?.specializations.map((sp) => (
                <option key={sp.id} value={sp.id}>
                  {sp.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* STEP 1: Main Education Category Navigation */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#8C4057] mb-3">
          Step 1: Choose Your Education Level
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {EDUCATION_LEVELS.map((level) => {
            const isSelected = selectedLevelId === level.id;
            return (
              <button
                key={level.id}
                onClick={() => {
                  setSelectedLevelId(level.id);
                  setSelectedQualificationId('');
                  setSelectedCourseId('');
                  setSelectedBranchId('');
                  setSelectedSpecializationId('');
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[90px] ${
                  isSelected
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-md ring-2 ring-[#722F45]/30'
                    : 'bg-[#F5EDE4] text-[#2D2226] border border-[#D5A3AE]/70 hover:border-[#722F45] hover:bg-[#D5A3AE]/25'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                    isSelected ? 'text-white/80' : 'text-[#8C4057]'
                  }`}>
                    {level.shortLabel}
                  </span>
                  <p className="font-bold text-xs mt-1 leading-tight line-clamp-2">
                    {level.name}
                  </p>
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-white self-end shrink-0 mt-2" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 2: Course & Stream Cluster */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Courses & Branches Selection */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Step 2A: Course Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8C4057] mb-2">
                Step 2: Course / Stream Category
              </label>
              <div className="space-y-1.5">
                {(currentQualification?.courses || []).map((c) => {
                  const isSelected = (currentCourse?.id === c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCourseId(c.id);
                        setSelectedBranchId('');
                        setSelectedSpecializationId('');
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-left border text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#D5A3AE]/25 text-[#722F45] border-[#722F45] shadow-xs ring-1 ring-[#722F45]'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#FFF9F2] hover:border-[#D5A3AE]'
                      }`}
                    >
                      <span className="truncate">{c.title}</span>
                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'rotate-90 text-[#722F45]' : 'text-[#D5A3AE]'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2B: Group / Branch Selection */}
            {currentCourse && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#8C4057]">
                    Step 3: {selectedLevelId === 'intermediate' ? `Stream / Group (${selectedStateOption.shortLabel})` : 'Group / Branch / Combination'}
                  </label>
                  {selectedLevelId === 'intermediate' && (
                    <span className="text-[10px] font-bold text-[#722F45] bg-[#F9ECE0] px-2 py-0.5 rounded border border-[#D5A3AE]">
                      {displayedBranches.length} Board Streams
                    </span>
                  )}
                </div>
                <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                  {displayedBranches.map((b) => {
                    const isSelected = (currentBranch?.id === b.id);
                    return (
                      <button
                        key={b.id}
                        onClick={() => {
                          setSelectedBranchId(b.id);
                          setSelectedSpecializationId('');
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-left border text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                            : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#FFF9F2]'
                        }`}
                      >
                        <div className="truncate mr-2">
                          <p className="font-bold truncate">{b.title}</p>
                          <p className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-[#6C555C]'}`}>
                            {b.specializations.length} specializations available
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Academic Board & Year Options */}
            <div className="p-4 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-3 shadow-2xs">
              <h4 className="text-xs font-bold text-[#722F45]">Academic Context</h4>
              
              {isUniversityTrack ? (
                <div className="space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                      Indian State (Degree Affiliating Universities)
                    </label>
                    <select
                      value={selectedDegreeState}
                      onChange={(e) => {
                        const st = e.target.value;
                        setSelectedDegreeState(st);
                        setSelectedDegreeUniversity('');
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#D5A3AE]/60 bg-white text-xs text-[#2D2226]"
                    >
                      <option value="">-- Select State (All 28 States) --</option>
                      {ALL_DEGREE_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                      Affiliating University / Institution
                    </label>
                    <select
                      value={selectedDegreeUniversity}
                      onChange={(e) => setSelectedDegreeUniversity(e.target.value)}
                      disabled={!selectedDegreeState}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#D5A3AE]/60 bg-white disabled:opacity-60 text-xs text-[#2D2226]"
                    >
                      <option value="">{selectedDegreeState ? '-- Select University --' : '-- Select State First --'}</option>
                      {degreeStateUniversities.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                      {selectedDegreeState && (
                        <option value="Autonomous / Deemed University">Autonomous / Deemed University</option>
                      )}
                    </select>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">
                    Examination Board ({selectedStateOption.shortLabel})
                  </label>
                  <select
                    value={selectedBoard}
                    onChange={(e) => handleBoardSelectionChange(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-[#D5A3AE]/60 bg-white text-xs text-[#2D2226]"
                  >
                    {ALL_BOARDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">Year of Study</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#D5A3AE]/60 bg-white text-xs text-[#2D2226]"
                  >
                    <option value="First Year">First Year</option>
                    <option value="Second Year">Second Year</option>
                    <option value="Third Year">Third Year</option>
                    <option value="Fourth Year">Fourth Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#2D2226] mb-1">Semester</label>
                  <select
                    value={selectedSemester}
                    onChange={(e) => setSelectedSemester(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#D5A3AE]/60 bg-white text-xs text-[#2D2226]"
                  >
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                    <option value="Semester 3">Semester 3</option>
                    <option value="Semester 4">Semester 4</option>
                    <option value="Annual">Annual Exam</option>
                  </select>
                </div>
              </div>

              {(currentCourse?.id === 'ug_bsc' || currentCourse?.title.toLowerCase().includes('b.sc')) && (
                <div className="pt-2 border-t border-[#D5A3AE]/40">
                  <label className="block text-[11px] font-bold text-[#8C4057] mb-1">
                    B.Sc. Study Type / Track
                  </label>
                  <select
                    value={selectedStudyType}
                    onChange={(e) => setSelectedStudyType(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#722F45]/50 bg-white text-xs text-[#2D2226] focus:ring-1 focus:ring-[#722F45]"
                  >
                    {BSC_STUDY_TYPES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Every Single Specialization Listed Separately */}
          <div ref={specializationPanelRef} className="lg:col-span-7 min-w-0">
            <div className="p-4 sm:p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-md h-full flex flex-col justify-between overflow-hidden">
              
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D5A3AE]/40 mb-4">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                      Step 4: Pick Your Subject or Specialization
                    </span>
                    <h3 className="font-bold text-base text-[#722F45] break-words">
                      {currentBranch?.title || 'Available Subjects'}
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-[#722F45] px-2.5 py-1 rounded bg-[#D5A3AE]/30 border border-[#D5A3AE]/60 shrink-0">
                    {currentBranch?.specializations.length || 0} Subjects
                  </span>
                </div>

                <p className="text-xs text-[#6C555C] mb-3">
                  Click any subject below to see what you will learn and start a quick 20-question practice test.
                </p>

                {/* Specializations Grid / List */}
                <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                  {currentBranch?.specializations.map((spec) => {
                    const isSelected = (currentSpecialization?.id === spec.id);
                    return (
                      <div
                        key={spec.id}
                        onClick={() => setSelectedSpecializationId(spec.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#D5A3AE]/20 border-[#722F45] shadow-xs ring-1 ring-[#722F45]'
                            : 'bg-white border-[#D5A3AE]/40 hover:border-[#722F45] hover:bg-[#FFF1DF]/40'
                        }`}
                      >
                        <div className="pr-3">
                          <p className={`text-xs font-bold leading-snug ${isSelected ? 'text-[#722F45]' : 'text-[#2D2226]'}`}>
                            {spec.title}
                          </p>
                          {spec.description && (
                            <p className="text-[11px] text-[#6C555C] mt-0.5 line-clamp-1">
                              {spec.description}
                            </p>
                          )}
                        </div>
                        {isSelected ? (
                          <div className="w-5 h-5 rounded-full bg-[#722F45] text-white flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#D5A3AE] shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Custom Subject Combination Input Field */}
                {(currentBranch?.id === 'custom_inter_group' || currentSpecialization?.id === 'custom_inter_spec' || currentSpecialization?.title.toLowerCase().includes('custom')) && (
                  <div className="p-4 rounded-xl bg-white border-2 border-[#722F45]/40 mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#722F45] uppercase tracking-wider">
                        Enter Your Actual Subjects
                      </label>
                      <span className="text-[10px] font-bold text-white bg-[#722F45] px-2 py-0.5 rounded-full">
                        + 10 Aptitude Included
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5A454C]">
                      Type your intermediate subjects separated by commas to tailor the questions:
                    </p>
                    <input
                      type="text"
                      value={customSubjectsInput}
                      onChange={(e) => setCustomSubjectsInput(e.target.value)}
                      placeholder="e.g. Mathematics, Economics, Commerce, Computer Science"
                      className="w-full px-3 py-2 rounded-lg border border-[#D5A3AE] text-xs font-medium text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                    />
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Commerce', 'Civics', 'History', 'Computer Science'].map((subj) => (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => {
                            const current = customSubjectsInput ? customSubjectsInput.split(',').map((s) => s.trim()) : [];
                            if (!current.includes(subj)) {
                              setCustomSubjectsInput([...current, subj].join(', '));
                            }
                          }}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] hover:bg-[#D5A3AE]/30 cursor-pointer font-semibold"
                        >
                          + {subj}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Student Pathways, Career Options & Degree Explorer Card */}
                {currentSpecialization && (
                  <div className="mt-5 p-4 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 space-y-3 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5A3AE]/40 pb-2.5">
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-[#722F45]" />
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
                          Student Pathway, Career Options &amp; Direct Apply
                        </h4>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]">
                        {isUniversityTrack ? `${selectedDegreeUniversity} · ${selectedDegreeState}` : selectedStateOption.shortLabel}
                      </span>
                    </div>

                    <p className="text-xs text-[#3D2C33] leading-relaxed">
                      <strong className="text-[#722F45]">Active Track:</strong> {currentLevel.name} &rarr;{' '}
                      {currentCourse?.title} &rarr; {currentBranch?.title} &rarr;{' '}
                      <span className="font-bold text-[#722F45]">{currentSpecialization.title}</span>
                    </p>

                    {currentSpecialization.description && (
                      <p className="text-[11px] text-[#5A454C] leading-relaxed">
                        {currentSpecialization.description}
                      </p>
                    )}

                    {/* Career Pathways & Connected Degree Options */}
                    {currentSpecialization.careerPaths && currentSpecialization.careerPaths.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                          Career Pathways After {currentSpecialization.title.split('—')[0].trim()}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentSpecialization.careerPaths.map((cp) => (
                            <span
                              key={cp}
                              className="px-2.5 py-1 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/70 text-[11px] font-semibold text-[#722F45]"
                            >
                              {cp}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedLevelId === 'intermediate' && STREAM_COURSE_GUIDES[activeGuideStreamId]?.degreeOptions?.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                          Next Degree Options (Click to Explore in Catalog)
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {STREAM_COURSE_GUIDES[activeGuideStreamId].degreeOptions.slice(0, 6).map((deg) => (
                            <button
                              key={deg.id}
                              type="button"
                              onClick={() => handleExploreDegreeFromGuide(deg.id, activeGuideStreamId)}
                              className="px-2.5 py-1 rounded-lg bg-[#FFF9F2] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE] text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1"
                            >
                              <GraduationCap className="w-3 h-3" />
                              <span>{deg.shortTitle}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Relevant Interests Picker & Optional Name for 1-Click Profile Application */}
                    <div className="pt-2 border-t border-[#D5A3AE]/40 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                        Tailor Interests &amp; Apply Without Onboarding First
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {relevantInterests.map((interest) => {
                          const isChecked = selectedInterests.includes(interest);
                          return (
                            <button
                              key={interest}
                              type="button"
                              onClick={() =>
                                setSelectedInterests((prev) =>
                                  prev.includes(interest)
                                    ? prev.filter((item) => item !== interest)
                                    : [...prev, interest]
                                )
                              }
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                                isChecked
                                  ? 'bg-[#722F45] text-white border-[#722F45]'
                                  : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
                              }`}
                            >
                              {isChecked ? '✓ ' : '+ '}
                              {interest}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                        {!profile && (
                          <input
                            type="text"
                            value={inlineStudentName}
                            onChange={(e) => setInlineStudentName(e.target.value)}
                            placeholder="Optional your name (defaults to Student)"
                            className="flex-1 px-3 py-2 rounded-xl border border-[#D5A3AE]/80 bg-[#FAF4EE] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                          />
                        )}
                        {onSetAsProfile && (
                          <button
                            type="button"
                            onClick={() => applyPathwayToProfile()}
                            className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-extrabold transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Apply Pathway to Profile</span>
                          </button>
                        )}
                        {onOpenOnboarding && (
                          <button
                            type="button"
                            onClick={onOpenOnboarding}
                            className="px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#FAF4EE] text-[#722F45] text-xs font-bold transition-colors cursor-pointer"
                          >
                            Full Profile Setup
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                {/* Learn Concepts / Syllabus & Additional Skills Section */}
                <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-4 shadow-2xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D5A3AE]/40 pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#8C4057]" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#722F45]">
                        {selectedLevelId === 'undergraduate'
                          ? 'Long Courses & Degree Syllabus'
                          : selectedLevelId === 'diploma'
                          ? 'Diploma & Polytechnic Curriculum Track'
                          : selectedLevelId === 'postgraduate' && currentCourse?.id === 'pg_mba'
                          ? 'MBA Learning & Career Skills'
                          : selectedLevelId === 'intermediate'
                          ? `Learn Concepts (${catalogBoardConfig ? catalogBoardConfig.shortName : selectedBoard})`
                          : `${currentLevel.shortLabel} Curriculum & Practice`}
                      </h4>
                    </div>
                    <span className="text-[11px] text-[#6C555C]">
                      {selectedLevelId === 'undergraduate'
                        ? 'Consolidated UG syllabus, books, study notes, mind maps & career skills'
                        : selectedLevelId === 'diploma'
                        ? 'Applied technical & practical polytechnic pathway'
                        : selectedLevelId === 'postgraduate' && currentCourse?.id === 'pg_mba'
                        ? 'MBA specialization pathways & executive career tracks'
                        : selectedLevelId === 'intermediate'
                        ? 'Board-aligned concept sticky notes & core formulas'
                        : 'Structured subject roadmap & 20-question practice diagnostics'}
                    </span>
                  </div>

                  {selectedLevelId === 'intermediate' && (
                    <div className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#722F45]">
                          Interactive {catalogClassLevel} Learning Features ({currentBranch?.title || 'Intermediate'}):
                        </span>
                        <span className="text-[10px] font-semibold text-[#6C555C]">
                          Topic-synced for {catalogBoardConfig ? catalogBoardConfig.shortName : selectedBoard}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {([
                          { id: 'concepts', label: 'Concept Notes', Icon: BookOpen },
                          { id: 'mindmap', label: 'Mind Map', Icon: Layers },
                          { id: 'reallife', label: 'Real-Life Usage', Icon: Lightbulb },
                          { id: 'quiz', label: '10-MCQ Topic Quiz', Icon: CheckCircle2 },
                          { id: 'resources', label: 'Related YouTube Videos', Icon: PlayCircle }
                        ] as const).map(({ id, label, Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              setHubSyncTab(id);
                              setActiveSectionView('mpcHub');
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FFF9F2] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE]/80 text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{label}</span>
                            <ArrowRight className="w-3 h-3 shrink-0 opacity-70" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedLevelId === 'undergraduate' ? (
                    <div className="space-y-3">
                      <div className="p-5 rounded-xl bg-white border-2 border-[#D5A3AE]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1 min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                            All 28 States Consolidated UG Syllabus &amp; Learning System
                          </span>
                          <h5 className="font-extrabold text-sm text-[#722F45]">
                            Study {currentSpecialization?.title || currentCourse?.title} in Long Courses &amp; Degree Hub
                          </h5>
                          <p className="text-xs text-[#5A454C] max-w-xl">
                            Access state-wise university references across all 28 states, Long Courses syllabus &amp; books, easy-English Concept Notes, connected clickable mind maps, regional/Hindi/English YouTube resources, and topic quizzes.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveSectionView('degreeHub')}
                          className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold flex items-center justify-center gap-2 shrink-0 shadow-sm cursor-pointer transition-colors"
                        >
                          <GraduationCap className="w-4 h-4" />
                          <span>Open Long Courses &amp; Degree Hub</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Degree Additional Skills Box (immediately after Degree Syllabus section for eligible Degree students) */}
                      {isEligibleDegree && (
                        <button
                          type="button"
                          onClick={() => {
                            setStandaloneSkillsContext('degree');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full text-left p-4 sm:p-5 rounded-xl bg-white border-2 border-[#722F45]/30 hover:border-[#722F45] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-[#722F45] text-amber-300 flex items-center justify-center shrink-0">
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FAF4EE] text-[#8C4057] border border-[#D5A3AE]/70">
                                  Additional Skills &bull; Beyond the Textbook
                                </span>
                                <span className="text-[11px] font-bold text-[#6C555C]">
                                  {additionalSkillsProgressStats.degree.completedLessons} / {additionalSkillsProgressStats.degree.totalLessons} Lessons Done
                                </span>
                              </div>
                              <h5 className="font-extrabold text-sm text-[#722F45] group-hover:underline break-words">
                                Additional Skills ({additionalSkillsProgressStats.degree.degreeLabel} &bull; {additionalSkillsProgressStats.degree.yearLabel})
                              </h5>
                              <p className="text-xs text-[#5A454C] max-w-xl">
                                Practical career modules paired with your degree: Excel &amp; spreadsheets, Python, SQL, AI tools, business analytics, and guided hands-on exercises.
                              </p>
                            </div>
                          </div>
                          <span className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-[#722F45] group-hover:bg-[#5A2235] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shrink-0 shadow-xs transition-colors">
                            <span>Open Additional Skills ({additionalSkillsProgressStats.degree.moduleCount} Courses)</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  ) : selectedLevelId === 'postgraduate' && currentCourse?.id === 'pg_mba' ? (
                    isEligibleMBA ? (
                      <button
                        type="button"
                        onClick={() => {
                          setStandaloneSkillsContext('mba');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full text-left p-5 rounded-xl bg-white border-2 border-[#722F45]/35 hover:border-[#722F45] shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-[#722F45] text-amber-300 flex items-center justify-center shrink-0">
                            <Briefcase className="w-5 h-5" />
                          </div>
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#FAF4EE] text-[#8C4057] border border-[#D5A3AE]/70">
                                MBA Executive Career Skills
                              </span>
                              <span className="text-[11px] font-bold text-[#6C555C]">
                                {additionalSkillsProgressStats.mba.completedLessons} / {additionalSkillsProgressStats.mba.totalLessons} Lessons Done
                              </span>
                            </div>
                            <h5 className="font-extrabold text-sm sm:text-base text-[#722F45] group-hover:underline break-words">
                              Degree &amp; MBA Additional Skills ({additionalSkillsProgressStats.mba.yearLabel})
                            </h5>
                            <p className="text-xs text-[#5A454C] max-w-xl leading-relaxed">
                              Direct access to MBA specialization tracks across Finance, Marketing, HR, Operations &amp; Supply Chain, and Business Analytics with concept notes, mind maps, and practical quizzes.
                            </p>
                          </div>
                        </div>
                        <span className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-[#722F45] group-hover:bg-[#5A2235] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shrink-0 shadow-sm transition-colors">
                          <GraduationCap className="w-4 h-4" />
                          <span>Open MBA Additional Skills</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    ) : (
                      <div className="p-5 rounded-xl bg-white border border-[#D5A3AE]/50 text-center space-y-2">
                        <Info className="w-5 h-5 text-[#8C4057] mx-auto opacity-70" />
                        <h5 className="font-bold text-xs text-[#722F45]">
                          MBA Specializations &amp; Practice Assessments
                        </h5>
                        <p className="text-[11px] text-[#6C555C] max-w-md mx-auto">
                          Pick any MBA specialization above to view its career pathways or launch a 20-question practice assessment.
                        </p>
                      </div>
                    )
                  ) : selectedLevelId === 'diploma' ? (
                    <div className="p-5 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-2">
                      <div className="flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-[#8C4057]" />
                        <h5 className="font-bold text-xs text-[#722F45]">
                          {currentSpecialization?.title || currentCourse?.title || 'Diploma / Polytechnic Specialization'}
                        </h5>
                      </div>
                      <p className="text-[11px] text-[#5A454C] leading-relaxed">
                        {currentSpecialization?.description ||
                          'Applied technical, workshop, and practical skill curriculum tailored to your selected Diploma branch. Use "Apply Pathway to Profile" or launch the 20-question practice assessment below.'}
                      </p>
                    </div>
                  ) : selectedLevelId !== 'intermediate' ? (
                    <div className="p-5 rounded-xl bg-white border border-[#D5A3AE]/50 text-center space-y-2">
                      <Info className="w-5 h-5 text-[#8C4057] mx-auto opacity-70" />
                      <h5 className="font-bold text-xs text-[#722F45]">
                        {currentSpecialization?.title || currentLevel.shortLabel} Practice &amp; Career Track
                      </h5>
                      <p className="text-[11px] text-[#6C555C] max-w-md mx-auto">
                        Select any specialization above to view its career pathways or launch a 20-question practice assessment below.
                      </p>
                    </div>
                  ) : catalogBoardId === 'UNAVAILABLE' || !catalogBoardConfig?.isAvailable ? (
                    <div className="p-5 rounded-xl bg-white border border-[#D5A3AE]/50 text-center space-y-2">
                      <Info className="w-5 h-5 text-[#8C4057] mx-auto opacity-70" />
                      <h5 className="font-bold text-xs text-[#722F45]">
                        Curriculum content is not available yet
                      </h5>
                      <p className="text-[11px] text-[#6C555C] max-w-md mx-auto">
                        Concept notes for <strong>{selectedBoard}</strong> are not available yet. Select Telangana Intermediate (TSBIE), CBSE, or CISCE above to explore verified syllabus notes.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* 1. Subject Cards */}
                      <div className={`grid grid-cols-2 ${catalogConceptSubjects.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'} gap-2`}>
                        {catalogConceptSubjects.map((subj) => {
                          const isSelected = resolvedConceptSubject === subj;
                          const count = catalogBoardConfig.subjects.find(s => s.subjectTitle === subj)?.chapters.reduce((acc, c) => acc + c.conceptNotes.length, 0) || 0;
                          return (
                            <button
                              key={subj}
                              type="button"
                              onClick={() => setSelectedConceptSubject(subj)}
                              className={`p-2.5 rounded-xl text-left border text-xs font-bold transition-all cursor-pointer flex flex-col justify-between ${
                                isSelected
                                  ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs ring-1 ring-[#722F45]'
                                  : 'bg-white text-[#2D2226] border-[#D5A3AE]/50 hover:bg-[#D5A3AE]/20'
                              }`}
                            >
                              <span>{subj}</span>
                              <span className={`text-[10px] mt-1 font-semibold ${isSelected ? 'text-white/80' : 'text-[#6C555C]'}`}>
                                {count > 0 ? `${count} Concepts` : catalogBoardConfig.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* 2 & 3. Display Textbook-Based Concept Sticky Notes or Unavailable Message */}
                      {activeConceptNotes.length > 0 ? (
                        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                          {activeConceptNotes.map((note) => {
                            const theme = stickyColorStyles[note.stickyColor] || stickyColorStyles.yellow;
                            return (
                              <div
                                key={note.id}
                                className={`p-4 rounded-xl border-2 transition-all shadow-2xs space-y-2 ${theme.bg} ${theme.border}`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${theme.badge}`}>
                                    Ch {note.chapterNumber}: {note.chapterName}
                                  </span>
                                  <span className="text-[10px] font-bold text-[#722F45]">
                                    {note.subject}
                                  </span>
                                </div>

                                {/* Original Concept Name */}
                                <h5 className="font-bold text-xs text-[#2D2226] leading-snug">
                                  {note.originalConceptName}
                                </h5>

                                {/* Simple English Meaning */}
                                <div className="space-y-0.5">
                                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#722F45] block">
                                    Simple English Meaning:
                                  </span>
                                  <p className="text-[11px] text-[#3D2C33] leading-relaxed">
                                    {note.whatIsIt}
                                  </p>
                                </div>

                                {/* Important Formula */}
                                {note.formula && (
                                  <div className="p-2.5 rounded-lg bg-white/90 border border-black/10 flex items-center justify-between gap-2">
                                    <span className="font-mono font-bold text-[11px] text-[#722F45] break-all">
                                      {note.formula}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={(e) => copyFormulaText(note.formula || '', note.id, e)}
                                      title="Copy Formula"
                                      className="text-gray-400 hover:text-[#722F45] cursor-pointer p-1 shrink-0"
                                    >
                                      {copiedFormulaId === note.id ? (
                                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                                      ) : (
                                        <Copy className="w-3.5 h-3.5" />
                                      )}
                                    </button>
                                  </div>
                                )}

                                {/* Short Example */}
                                {note.example && (
                                  <div className="p-2 rounded-lg bg-black/5 text-[10px] text-[#2D2226]">
                                    <strong className="text-[#722F45]">Example: </strong>{note.example}
                                  </div>
                                )}

                                {/* Remember Tip */}
                                <div className="p-2 rounded-lg bg-amber-100/70 text-[10px] text-amber-950 flex items-start gap-1">
                                  <Lightbulb className="w-3 h-3 text-amber-700 shrink-0 mt-0.5" />
                                  <span><strong>Remember:</strong> {note.rememberTip}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="p-5 rounded-xl bg-white border border-[#D5A3AE]/50 text-center space-y-2">
                          <Info className="w-5 h-5 text-[#8C4057] mx-auto opacity-70" />
                          <h5 className="font-bold text-xs text-[#722F45]">
                            Concept Notes for {resolvedConceptSubject} ({catalogBoardConfig.label}) Coming Soon
                          </h5>
                          <p className="text-[11px] text-[#6C555C] max-w-md mx-auto">
                            Curriculum content for <strong>{resolvedConceptSubject}</strong> under <strong>{catalogBoardConfig.shortName}</strong> is not available yet in this quick view. PathFinder strictly presents verified board syllabus content without displaying another board&apos;s notes.
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>

              </div>

              {/* Assessment Launcher Footer */}
              {currentSpecialization && (
                <div className="mt-6 pt-5 border-t border-[#D5A3AE]/50 bg-[#F9ECE0] -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 p-4 sm:p-6 rounded-b-2xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                        Ready for Practice
                      </span>
                      <h4 className="text-sm font-bold text-[#722F45] break-words">
                        {currentSpecialization.title}
                      </h4>
                      <p className="text-[11px] text-[#6C555C] mt-0.5">
                        {currentBranch?.id === 'hec' || currentSpecialization?.id === 'hec_core' ? '25' : selectedLevelId === 'intermediate' ? '30' : '20'} Questions · Clear Explanations · Instant Results &amp; Tips
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
                      {onSetAsProfile && (
                        <button
                          onClick={() => applyPathwayToProfile()}
                          className="flex-1 sm:flex-initial px-3 py-2.5 min-h-[40px] rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#D5A3AE]/25 text-[#722F45] text-xs font-bold transition-colors cursor-pointer shadow-xs text-center"
                        >
                          {profile ? 'Update Profile Pathway' : 'Apply & Save Pathway'}
                        </button>
                      )}
                      
                      <button
                        onClick={handleLaunchAssessment}
                        className="flex-1 sm:flex-initial px-5 py-2.5 min-h-[40px] rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4 shrink-0" />
                        <span>Start 20-Question Test</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
        </>
      )}

    </div>
  );
};
