import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  MapPin, Building2, ExternalLink, AlertCircle, BookOpen, Layers,
  PlayCircle, CheckCircle2, Lightbulb, Copy, Check, Hash, ArrowRight,
  GraduationCap, Sparkles, RotateCcw, HelpCircle, Globe, ShieldAlert, FileText,
  Upload, Trash2, Plus, FilePlus, Book, X
} from 'lucide-react';
import { EDUCATION_LEVELS } from '../data/educationData';
import { DEGREE_STATES_28_METADATA, DegreeUniversityReference } from '../data/degreeStateUniversities';
import {
  resolveDegreeCurriculum,
  buildDegreeYouTubeResources,
  getStateMetadata
} from '../data/degreeCurriculumData';
import { ConnectedMindMapViewer } from './ConnectedMindMapViewer';
import { MpcCoreLearningHub } from './MpcCoreLearningHub';
import { getDegreeCatalog } from '../data/degreeAdditionalSkillsData';
import {
  resolveStudentAcademicCategory,
  resolveDegreeCatalogKey,
  resolveDegreeYearIndex
} from '../utils/studentEligibility';
import {
  findMatchingCourse,
  findMatchingBranch,
  findMatchingSpec
} from '../data/stateIntermediateStreams';
import { StudentProfile } from '../types';
import { storageService } from '../services/storageService';

function resolveUGYearOption(rawYear: string | undefined, allowed: string[]): string {
  if (!rawYear) return allowed[0] || '1st Year';
  if (allowed.includes(rawYear)) return rawYear;
  const lower = rawYear.toLowerCase();
  if (lower.includes('4') || lower.includes('fourth')) {
    return allowed.find((y) => y.includes('4')) || allowed[allowed.length - 1] || '4th Year';
  }
  if (lower.includes('3') || lower.includes('third')) {
    return allowed.find((y) => y.includes('3')) || allowed[Math.min(2, allowed.length - 1)] || '3rd Year';
  }
  if (lower.includes('2') || lower.includes('second')) {
    return allowed.find((y) => y.includes('2')) || allowed[Math.min(1, allowed.length - 1)] || '2nd Year';
  }
  return allowed.find((y) => y.includes('1')) || allowed[0] || '1st Year';
}

function resolveUGSemesterOption(rawSem: string | undefined, allowed: string[]): string {
  if (!rawSem) return allowed[0] || 'Sem 1';
  if (allowed.includes(rawSem)) return rawSem;
  const match = rawSem.match(/(\d+)/);
  if (match) {
    const num = match[1];
    const matched = allowed.find((s) => s.includes(num));
    if (matched) return matched;
  }
  return allowed[0] || 'Sem 1';
}

interface DegreeLearningHubProps {
  profile?: StudentProfile | null;
  syncedCourseId?: string;
  syncedBranchId?: string;
  syncedSpecId?: string;
  syncedYear?: string;
  syncedSemester?: string;
  onStartAssessment?: (
    educationLevel: string,
    courseOrGroup: string,
    specialization: string,
    boardName?: string
  ) => void;
}

type DegreeTabId = 'notes' | 'mindmap' | 'videos' | 'quiz';

export const DegreeLearningHub: React.FC<DegreeLearningHubProps> = ({
  profile,
  syncedCourseId,
  syncedBranchId,
  syncedSpecId,
  syncedYear,
  syncedSemester,
  onStartAssessment
}) => {
  const ugLevel = useMemo(
    () => EDUCATION_LEVELS.find((l) => l.id === 'undergraduate'),
    []
  );

  const ugCourses = useMemo(
    () => ugLevel?.qualifications.flatMap((q) => q.courses) || [],
    [ugLevel]
  );

  // 1. State Selection (All 28 States — Telangana included as 1 of 28)
  const [selectedState, setSelectedState] = useState<string>(() => {
    if (profile?.state) {
      const matched = DEGREE_STATES_28_METADATA.find(
        (s) => s.state.toLowerCase() === profile.state?.trim().toLowerCase()
      );
      if (matched) return matched.state;
    }
    return 'Telangana';
  });

  const stateMeta = useMemo(() => getStateMetadata(selectedState), [selectedState]);

  // 2. University Reference Selection
  const [selectedUniversityName, setSelectedUniversityName] = useState<string>(() => {
    if (profile?.boardOrUniversity) return profile.boardOrUniversity;
    return stateMeta.universityReferences[0]?.name || 'Other University (Manual Entry)';
  });
  const [customUniversityName, setCustomUniversityName] = useState<string>('');

  // Keep university selection valid when switching state
  useEffect(() => {
    const existsInState = stateMeta.universityReferences.some(
      (u) => u.name === selectedUniversityName
    );
    if (!existsInState && selectedUniversityName !== 'OTHER_MANUAL') {
      const profileMatch = profile?.boardOrUniversity
        ? stateMeta.universityReferences.find(
            (u) => u.name.toLowerCase() === profile.boardOrUniversity?.trim().toLowerCase()
          )
        : undefined;
      setSelectedUniversityName(
        profileMatch?.name || stateMeta.universityReferences[0]?.name || 'OTHER_MANUAL'
      );
    }
  }, [stateMeta, selectedUniversityName, profile?.boardOrUniversity]);

  const activeUniversityRef: DegreeUniversityReference | null = useMemo(() => {
    if (selectedUniversityName === 'OTHER_MANUAL') return null;
    return (
      stateMeta.universityReferences.find((u) => u.name === selectedUniversityName) ||
      null
    );
  }, [stateMeta, selectedUniversityName]);

  const profileCourseMatch = useMemo(
    () => findMatchingCourse(ugCourses, profile?.classOrDegree || profile?.course || ''),
    [ugCourses, profile?.classOrDegree, profile?.course]
  );

  // 3. Course -> Branch -> Specialization -> Year/Semester
  const [courseId, setCourseId] = useState<string>(
    syncedCourseId || profileCourseMatch?.id || ugCourses[0]?.id || 'ug_bba'
  );
  const currentCourse = useMemo(
    () => ugCourses.find((c) => c.id === courseId) || ugCourses[0],
    [ugCourses, courseId]
  );

  const [branchId, setBranchId] = useState<string>(() => {
    if (syncedBranchId) return syncedBranchId;
    const brPool = currentCourse?.branchesOrGroups || [];
    const profileBr = findMatchingBranch(brPool, profile?.branchOrCombination || profile?.streamOrGroup || '');
    return profileBr?.id || brPool[0]?.id || '';
  });
  const currentBranch = useMemo(
    () =>
      currentCourse?.branchesOrGroups.find((b) => b.id === branchId) ||
      currentCourse?.branchesOrGroups[0],
    [currentCourse, branchId]
  );

  const [specId, setSpecId] = useState<string>(() => {
    if (syncedSpecId) return syncedSpecId;
    const spPool = currentBranch?.specializations || [];
    const profileSp = findMatchingSpec(spPool, profile?.specialization || '');
    return profileSp?.id || spPool[0]?.id || '';
  });
  const currentSpec = useMemo(
    () =>
      currentBranch?.specializations.find((s) => s.id === specId) ||
      currentBranch?.specializations[0],
    [currentBranch, specId]
  );

  const availableYears = currentBranch?.yearsAllowed || ['1st Year', '2nd Year', '3rd Year'];
  const availableSemesters = currentBranch?.semestersAllowed || [
    'Sem 1',
    'Sem 2',
    'Sem 3',
    'Sem 4',
    'Sem 5',
    'Sem 6'
  ];

  const [selectedYear, setSelectedYear] = useState<string>(() =>
    resolveUGYearOption(syncedYear || profile?.yearOfStudy, availableYears)
  );
  const [selectedSemester, setSelectedSemester] = useState<string>(() =>
    resolveUGSemesterOption(syncedSemester || profile?.semester, availableSemesters)
  );

  // Sync external catalog jumps or saved Degree profile cleanly
  useEffect(() => {
    if (syncedCourseId && ugCourses.some((c) => c.id === syncedCourseId)) {
      setCourseId(syncedCourseId);
    } else if (!syncedCourseId && profileCourseMatch) {
      setCourseId(profileCourseMatch.id);
    }
  }, [syncedCourseId, ugCourses, profileCourseMatch]);

  useEffect(() => {
    if (syncedBranchId && currentCourse?.branchesOrGroups.some((b) => b.id === syncedBranchId)) {
      setBranchId(syncedBranchId);
    } else if (currentCourse) {
      const profileBr = !syncedBranchId
        ? findMatchingBranch(
            currentCourse.branchesOrGroups,
            profile?.branchOrCombination || profile?.streamOrGroup || ''
          )
        : undefined;
      if (profileBr) {
        setBranchId(profileBr.id);
      } else if (!currentCourse.branchesOrGroups.some((b) => b.id === branchId)) {
        setBranchId(currentCourse.branchesOrGroups[0]?.id || '');
      }
    }
  }, [syncedBranchId, currentCourse, branchId, profile?.branchOrCombination, profile?.streamOrGroup]);

  useEffect(() => {
    if (syncedSpecId && currentBranch?.specializations.some((s) => s.id === syncedSpecId)) {
      setSpecId(syncedSpecId);
    } else if (currentBranch) {
      const profileSp = !syncedSpecId
        ? findMatchingSpec(currentBranch.specializations, profile?.specialization || '')
        : undefined;
      if (profileSp) {
        setSpecId(profileSp.id);
      } else if (!currentBranch.specializations.some((s) => s.id === specId)) {
        setSpecId(currentBranch.specializations[0]?.id || '');
      }
    }
  }, [syncedSpecId, currentBranch, specId, profile?.specialization]);

  useEffect(() => {
    if (syncedYear) {
      setSelectedYear(resolveUGYearOption(syncedYear, availableYears));
    } else if (!availableYears.includes(selectedYear)) {
      setSelectedYear(resolveUGYearOption(profile?.yearOfStudy, availableYears));
    }
    if (syncedSemester) {
      setSelectedSemester(resolveUGSemesterOption(syncedSemester, availableSemesters));
    } else if (!availableSemesters.includes(selectedSemester)) {
      setSelectedSemester(resolveUGSemesterOption(profile?.semester, availableSemesters));
    }
  }, [availableYears, availableSemesters, selectedYear, selectedSemester, syncedYear, syncedSemester, profile?.yearOfStudy, profile?.semester]);

  // 4. Consolidated Curriculum & Topic Resolution
  const curriculumBundle = useMemo(() => {
    return resolveDegreeCurriculum({
      courseId: currentCourse?.id || 'ug_bba',
      courseTitle: currentCourse?.title || 'Degree Program',
      branchTitle: currentBranch?.title || '',
      specializationTitle: currentSpec?.title || 'General',
      stateName: selectedState,
      semesterLabel: selectedSemester,
      yearLabel: selectedYear
    });
  }, [currentCourse, currentBranch, currentSpec, selectedState, selectedSemester, selectedYear]);

  const [activeTopicId, setActiveTopicId] = useState<string>(
    curriculumBundle.topics[0]?.id || ''
  );

  useEffect(() => {
    if (!curriculumBundle.topics.some((t) => t.id === activeTopicId)) {
      setActiveTopicId(curriculumBundle.topics[0]?.id || '');
    }
  }, [curriculumBundle.topics, activeTopicId]);

  const activeTopic = useMemo(
    () =>
      curriculumBundle.topics.find((t) => t.id === activeTopicId) ||
      curriculumBundle.topics[0],
    [curriculumBundle.topics, activeTopicId]
  );

  // 5. Sub-tab, Video Filter, Copy State, Quiz State
  const [activeTab, setActiveTab] = useState<DegreeTabId>('notes');
  const [languageFilter, setLanguageFilter] = useState<'all' | 'regional' | 'hindi' | 'english'>('all');
  const [copiedFormulaIdx, setCopiedFormulaIdx] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Student Syllabus & Book Upload States
  const [isSyllabusModalOpen, setIsSyllabusModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isManagerModalOpen, setIsManagerModalOpen] = useState(false);
  const [showAdditionalSkillsHub, setShowAdditionalSkillsHub] = useState(false);

  const [studentSyllabi, setStudentSyllabi] = useState<any[]>(() => storageService.getStudentSyllabi());
  const [studentBooks, setStudentBooks] = useState<any[]>(() => storageService.getStudentBookMaterials());

  const [syllabusSubjectName, setSyllabusSubjectName] = useState('');
  const [syllabusFileName, setSyllabusFileName] = useState('');
  const [syllabusFileData, setSyllabusFileData] = useState('');
  const [syllabusUnits, setSyllabusUnits] = useState([
    { unitNumber: 1, title: 'Unit I: Core Foundations', topics: ['Basic Concepts', 'Key Terminology', 'Overview'] },
    { unitNumber: 2, title: 'Unit II: Practical Applications', topics: ['Case Studies', 'Problem Solving', 'Exercises'] }
  ]);
  const [syllabusSaveMsg, setSyllabusSaveMsg] = useState<string | null>(null);

  const [bookSubjectName, setBookSubjectName] = useState('');
  const [bookFileName, setBookFileName] = useState('');
  const [bookFileData, setBookFileData] = useState('');
  const [bookSaveMsg, setBookSaveMsg] = useState<string | null>(null);

  const handleRefreshVault = () => {
    setStudentSyllabi(storageService.getStudentSyllabi());
    setStudentBooks(storageService.getStudentBookMaterials());
  };

  const notesContainerRef = useRef<HTMLDivElement | null>(null);

  // Reset quiz & language filter cleanly when topic changes
  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [activeTopic?.id]);

  // 6. YouTube Video Resources (Regional Priority + Hindi + English + Domain-Matched Channels)
  const youtubeResources = useMemo(() => {
    if (!activeTopic) return [];
    return buildDegreeYouTubeResources({
      topicTitle: activeTopic.title,
      subjectName: activeTopic.subjectName,
      domain: activeTopic.domain,
      regionalLanguage: stateMeta.regionalLanguage
    });
  }, [activeTopic, stateMeta.regionalLanguage]);

  const filteredYouTubeResources = useMemo(() => {
    if (languageFilter === 'all') return youtubeResources;
    if (languageFilter === 'regional') {
      const regional = youtubeResources.filter(
        (r) =>
          r.priorityTier === 1 ||
          r.language.toLowerCase().includes(stateMeta.regionalLanguage.toLowerCase())
      );
      return regional.length > 0 ? regional : youtubeResources;
    }
    if (languageFilter === 'hindi') {
      const hindi = youtubeResources.filter((r) => r.language.toLowerCase().includes('hindi'));
      return hindi.length > 0 ? hindi : youtubeResources;
    }
    const english = youtubeResources.filter((r) => r.language.toLowerCase().includes('english'));
    return english.length > 0 ? english : youtubeResources;
  }, [youtubeResources, languageFilter, stateMeta.regionalLanguage]);

  const handleCopyFormula = (expression: string, idx: number) => {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = expression;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(expression).catch(fallback);
    } else {
      fallback();
    }
    setCopiedFormulaIdx(idx);
    setTimeout(() => setCopiedFormulaIdx(null), 1800);
  };

  const handleJumpFromMindMap = (_branchTitle: string) => {
    setActiveTab('notes');
    setTimeout(() => {
      notesContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const quizScore = useMemo(() => {
    if (!activeTopic) return 0;
    return activeTopic.quiz.reduce(
      (acc, q) => acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
  }, [activeTopic, quizAnswers]);

  const resolvedUniversityDisplay =
    selectedUniversityName === 'OTHER_MANUAL'
      ? customUniversityName.trim() || 'Custom / Other University'
      : selectedUniversityName;

  const isEligibleDegreeStudent = useMemo(() => {
    if (!profile) return true;
    return resolveStudentAcademicCategory(profile) === 'Degree';
  }, [profile]);

  const activeDegreeCatalogKey = useMemo(
    () => resolveDegreeCatalogKey(profile, currentCourse?.id, currentCourse?.title),
    [profile, currentCourse?.id, currentCourse?.title]
  );

  const activeDegreeYearIdx = useMemo(
    () => resolveDegreeYearIndex(selectedYear),
    [selectedYear]
  );

  const degreeSkillsSummary = useMemo(() => {
    const catalog = getDegreeCatalog();
    const entry = catalog.find((d) => d.degree === activeDegreeCatalogKey) || catalog[0];
    const yearEntry = entry.years[Math.min(activeDegreeYearIdx, Math.max(0, entry.years.length - 1))] || entry.years[0];
    const modules = yearEntry?.modules || [];
    const progress = storageService.getAdditionalSkillsProgress();
    const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
    const completedLessons = modules.reduce(
      (sum, m) => sum + m.lessons.filter((l) => Boolean(progress.completedLessons[l.id])).length,
      0
    );
    return {
      degreeLabel: entry.degreeLabel,
      yearLabel: yearEntry?.yearLabel || 'Year 1',
      moduleCount: modules.length,
      totalLessons,
      completedLessons
    };
  }, [activeDegreeCatalogKey, activeDegreeYearIdx, showAdditionalSkillsHub]);

  if (showAdditionalSkillsHub && isEligibleDegreeStudent) {
    return (
      <MpcCoreLearningHub
        profile={profile}
        initialHubMode="additional_skills"
        initialAdditionalSkillsArea="degree"
        initialDegreeKey={activeDegreeCatalogKey}
        initialDegreeYearIdx={activeDegreeYearIdx}
        standaloneSkillsContext="degree"
        onBack={() => {
          setShowAdditionalSkillsHub(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        backLabel="Back to Degree Syllabus & Learning Hub"
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Banner Header */}
      <div className="p-5 sm:p-7 rounded-3xl bg-linear-to-r from-[#722F45] via-[#5E2337] to-[#421625] text-white shadow-lg border border-[#D5A3AE]/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-amber-300/40 text-[11px] font-bold text-amber-200">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>All 28 States Consolidated UG Learning System &bull; University Reference + Notes + Mind Maps</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif-accent tracking-tight">
              Degree Learning Hub ({selectedState})
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-3xl leading-relaxed">
              Explore consolidated undergraduate Concept Notes in easy English, clickable connected mind maps, topic quizzes, and {stateMeta.regionalLanguage}-first YouTube resources across all 28 Indian states.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSyllabusModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#722F45] hover:bg-[#FAF4EE] font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer border border-[#722F45]/30"
            >
              <FilePlus className="w-4 h-4 text-[#722F45]" />
              <span>Add Your Syllabus</span>
            </button>
            <button
              type="button"
              onClick={() => {
                handleRefreshVault();
                setIsManagerModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer border border-white/30"
            >
              <Book className="w-4 h-4" />
              <span>My Study Vault ({studentSyllabi.length + studentBooks.length})</span>
            </button>
            <div className="px-3.5 py-2 rounded-2xl bg-white/10 border border-white/20 text-xs">
              <span className="block text-[10px] uppercase tracking-wider text-amber-200 font-bold">
                Regional Video Priority
              </span>
              <span className="font-extrabold">
                1. {stateMeta.regionalLanguage} &rarr; 2. Hindi &rarr; 3. English
              </span>
            </div>
            {onStartAssessment && currentSpec && (
              <button
                type="button"
                onClick={() =>
                  onStartAssessment(
                    'Undergraduate Degree',
                    currentBranch?.title || currentCourse?.title || '',
                    currentSpec.title,
                    resolvedUniversityDisplay
                  )
                }
                className="px-4 py-2.5 rounded-2xl bg-amber-300 hover:bg-amber-200 text-[#421625] font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>30-Q Degree Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Step 1 & 2: State, University Reference, Course, Specialization, Year/Semester */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 shadow-sm space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* State Selector (All 28 States) */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8C4057]" />
              <span>1. State (All 28 States of India)</span>
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {DEGREE_STATES_28_METADATA.map((st) => (
                <option key={st.state} value={st.state}>
                  {st.state} ({st.regionalLanguage})
                </option>
              ))}
            </select>
          </div>

          {/* University Reference Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#8C4057]" />
              <span>2. University Reference ({selectedState})</span>
            </label>
            <select
              value={selectedUniversityName}
              onChange={(e) => setSelectedUniversityName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {stateMeta.universityReferences.map((uni) => (
                <option key={uni.name} value={uni.name}>
                  {uni.name}
                </option>
              ))}
              <option value="OTHER_MANUAL">Other University (Manual Entry)</option>
            </select>
            {selectedUniversityName === 'OTHER_MANUAL' && (
              <input
                type="text"
                value={customUniversityName}
                onChange={(e) => setCustomUniversityName(e.target.value)}
                placeholder="Type your university name..."
                className="w-full mt-1.5 px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              />
            )}
          </div>

          {/* Degree Course Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#8C4057]" />
              <span>3. Degree Course</span>
            </label>
            <select
              value={currentCourse?.id || ''}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {ugCourses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Branch / Group Selector (when multiple groups exist, e.g. B.Sc / B.Tech) */}
          {currentCourse && currentCourse.branchesOrGroups.length > 1 && (
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#8C4057]" />
                <span>4. Stream / Subject Group</span>
              </label>
              <select
                value={currentBranch?.id || ''}
                onChange={(e) => setBranchId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {currentCourse.branchesOrGroups.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Specialization Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#8C4057]" />
              <span>
                {currentCourse && currentCourse.branchesOrGroups.length > 1 ? '5.' : '4.'} Specialization
              </span>
            </label>
            <select
              value={currentSpec?.id || ''}
              onChange={(e) => setSpecId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              {(currentBranch?.specializations || []).map((sp) => (
                <option key={sp.id} value={sp.id}>
                  {sp.title}
                </option>
              ))}
            </select>
          </div>

          {/* Year & Semester Selector */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] block">
                Year
              </label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {availableYears.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] block">
                Semester
              </label>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {availableSemesters.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Official University Website & Honest Syllabus Verification Status Panel */}
        <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-[#722F45]">
                University Reference: {resolvedUniversityDisplay}
              </span>
              {activeUniversityRef?.universityType && (
                <span className="px-2 py-0.5 rounded-md bg-[#FAF4EE] border border-[#D5A3AE]/60 text-[10px] font-bold text-[#5A454C]">
                  {activeUniversityRef.universityType}
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-300 text-[10px] font-bold text-amber-900">
                <ShieldAlert className="w-3 h-3 text-amber-700" />
                {activeUniversityRef?.syllabusStatusLabel ||
                  'Official university website – syllabus page not verified'}
              </span>
            </div>
            <p className="text-[11px] text-[#5A454C] leading-relaxed">
              List of universities per state is representative and not exhaustive. Official university portal URLs are shown separately from syllabus status and are never labeled as direct syllabus PDFs unless verified.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeUniversityRef?.officialWebsite && (
              <a
                href={activeUniversityRef.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-bold transition-colors shadow-2xs"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Official University Website</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {activeUniversityRef?.syllabusPageUrl && (
              <a
                href={activeUniversityRef.syllabusPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors shadow-2xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{selectedState === 'Uttarakhand' ? 'Common UG Syllabus (NEP 2020)' : 'Official Syllabus Page'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {!activeUniversityRef?.officialWebsite && !activeUniversityRef?.syllabusPageUrl && (
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 text-gray-600 text-[11px] font-semibold border border-gray-200">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Verify official URL on your university notice board</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Degree Syllabus Section (Consolidated UG Syllabus Overview: Core vs Specialization vs Variations) */}
      <section aria-labelledby="degree-syllabus-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="degree-syllabus-heading" className="text-sm sm:text-base font-extrabold text-[#722F45] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#8C4057]" />
            <span>Degree Syllabus &amp; Core Curriculum Overview</span>
          </h2>
          <span className="text-[11px] font-semibold text-[#6C555C]">
            {currentCourse?.title || 'Degree'} &bull; {selectedYear} &bull; {selectedSemester}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 shadow-2xs space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
              Consolidated Common UG Core
            </span>
            <h3 className="text-sm font-extrabold text-[#722F45]">
              Core Papers Shared Across Universities
            </h3>
            <ul className="space-y-1.5 text-xs text-[#2D2226]">
              {curriculumBundle.commonCoreSubjects.map((subj) => (
                <li key={subj} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{subj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 shadow-2xs space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
              Specialization Focus
            </span>
            <h3 className="text-sm font-extrabold text-[#722F45]">
              {currentSpec?.title || 'Selected Track'}
            </h3>
            <ul className="space-y-1.5 text-xs text-[#2D2226]">
              {curriculumBundle.specializationSubjects.map((subj) => (
                <li key={subj} className="flex items-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{subj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-amber-300/80 shadow-2xs space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
              State &amp; University Mapping Note ({selectedState})
            </span>
            <h3 className="text-sm font-extrabold text-[#722F45]">
              {curriculumBundle.semesterScopeLabel}
            </h3>
            <p className="text-xs text-[#4A383E] leading-relaxed">
              {curriculumBundle.universityVariationNote}
            </p>
          </div>
        </div>
      </section>

      {/* Degree Additional Skills Box (Immediately AFTER Degree Syllabus section, eligible Degree students only) */}
      {isEligibleDegreeStudent && (
        <button
          type="button"
          onClick={() => {
            setShowAdditionalSkillsHub(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full text-left p-5 sm:p-6 rounded-3xl bg-linear-to-r from-[#FAF4EE] via-[#FFF9F2] to-[#FAF4EE] border-2 border-[#722F45]/30 hover:border-[#722F45] shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group focus:outline-none focus:ring-2 focus:ring-[#722F45]"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#722F45] text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#D5A3AE]/35 text-[#722F45] border border-[#D5A3AE]">
                  Additional Skills &bull; Beyond the Textbook
                </span>
                <span className="text-[11px] font-bold text-[#8C4057]">
                  {degreeSkillsSummary.completedLessons} / {degreeSkillsSummary.totalLessons} Lessons Completed
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#722F45] group-hover:underline break-words">
                Additional Skills ({degreeSkillsSummary.degreeLabel} &bull; {degreeSkillsSummary.yearLabel})
              </h3>
              <p className="text-xs text-[#5A454C] leading-relaxed max-w-2xl">
                Build practical career skills beyond your degree syllabus: Excel &amp; spreadsheets, Python &amp; SQL, AI tools, financial modeling, business analytics, and guided exercises.
              </p>
            </div>
          </div>

          <span className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#722F45] group-hover:bg-[#5A2235] text-white text-xs font-extrabold shrink-0 shadow-xs transition-colors">
            <span>Open Additional Skills ({degreeSkillsSummary.moduleCount} Courses)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </button>
      )}

      {/* Topic Selector Cards */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-extrabold text-[#722F45] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#8C4057]" />
            <span>Select a Study Topic ({curriculumBundle.topics.length} Matched Topics)</span>
          </h2>
          <span className="text-[11px] font-semibold text-[#6C555C]">
            Each topic includes Easy English Notes, Connected Mind Map, Videos &amp; Quiz
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {curriculumBundle.topics.map((topic, idx) => {
            const isSelected = activeTopic?.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveTopicId(topic.id)}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-md'
                    : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#FAF4EE]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/20 text-amber-200' : 'bg-[#FAF4EE] text-[#8C4057]'
                    }`}
                  >
                    Topic {idx + 1} &bull; {topic.subjectName}
                  </span>
                  <span
                    className={`text-[10px] font-semibold ${
                      isSelected ? 'text-white/80' : 'text-[#6C555C]'
                    }`}
                  >
                    {topic.semesterHint}
                  </span>
                </div>
                <p className="font-extrabold text-xs sm:text-sm leading-snug">{topic.title}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Topic Workspace */}
      {activeTopic && (
        <div
          ref={notesContainerRef}
          className="rounded-3xl bg-white border-2 border-[#D5A3AE]/80 shadow-md overflow-hidden"
        >
          {/* Navigation Sub-Tabs */}
          <div className="p-3 sm:p-4 bg-[#FAF4EE] border-b border-[#D5A3AE]/60 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                {activeTopic.subjectName} &bull; {activeTopic.semesterHint}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-[#722F45]">
                {activeTopic.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setBookSubjectName(activeTopic.subjectName);
                  setIsBookModalOpen(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Book / Material</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-2xl border border-[#D5A3AE]/60">
              {(
                [
                  { id: 'notes', label: 'Concept Notes', Icon: BookOpen },
                  { id: 'mindmap', label: 'Connected Mind Map', Icon: Layers },
                  { id: 'videos', label: `Videos (${stateMeta.regionalLanguage}/Hi/En)`, Icon: PlayCircle },
                  { id: 'quiz', label: `Topic Quiz (${activeTopic.quiz.length} MCQs)`, Icon: HelpCircle }
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === id
                      ? 'bg-[#722F45] text-white shadow-xs'
                      : 'text-[#5A454C] hover:bg-[#FAF4EE] hover:text-[#722F45]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-7">
            {/* TAB 1: DETAILED CONCEPT NOTES (EASY ENGLISH) */}
            {activeTab === 'notes' && (
              <div className="space-y-6">
                {/* Intro & Beginner Explanation */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                      1. Topic Introduction
                    </span>
                    <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed font-medium">
                      {activeTopic.introduction}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                      2. Easy English Beginner Explanation
                    </span>
                    <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      {activeTopic.beginnerExplanation}
                    </p>
                  </div>
                </div>

                {/* Important Definitions */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold text-[#722F45]">
                    3. Important Definitions
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeTopic.definitions.map((def) => (
                      <div
                        key={def.term}
                        className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#D5A3AE]/60 space-y-1"
                      >
                        <span className="text-xs font-extrabold text-[#722F45] block">
                          {def.term}
                        </span>
                        <p className="text-xs text-[#3D2C33] leading-relaxed">{def.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Concepts & Subtopics */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold text-[#722F45]">
                    4. Main Concepts &amp; Subtopics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {activeTopic.mainConcepts.map((mc, i) => (
                      <div
                        key={mc.title}
                        className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2"
                      >
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-800 bg-sky-100 px-2 py-0.5 rounded">
                          Concept {i + 1}
                        </span>
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#2D2226]">
                          {mc.title}
                        </h4>
                        <p className="text-xs text-[#5A454C]">{mc.summary}</p>
                        <ul className="space-y-1.5 pt-1">
                          {mc.keyPoints.map((pt) => (
                            <li
                              key={pt}
                              className="text-xs text-[#2D2226] flex items-start gap-1.5 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step Explanations & Formulas */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2.5">
                    <h3 className="text-sm font-extrabold text-indigo-950">
                      5. Step-by-Step Guide
                    </h3>
                    <ol className="space-y-2">
                      {activeTopic.stepByStep.map((step, i) => (
                        <li
                          key={step}
                          className="text-xs text-indigo-950 flex items-start gap-2 leading-relaxed"
                        >
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {activeTopic.formulas.length > 0 && (
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-2.5">
                      <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                        <Hash className="w-4 h-4 text-amber-700" />
                        <span>6. Key Formulas &amp; Rules</span>
                      </h3>
                      <div className="space-y-2.5">
                        {activeTopic.formulas.map((fm, idx) => (
                          <div
                            key={fm.label}
                            className="p-3 rounded-xl bg-white border border-amber-200 space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold text-[#722F45]">
                                {fm.label}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyFormula(fm.expression, idx)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white text-[10px] font-bold transition-colors cursor-pointer"
                              >
                                {copiedFormulaIdx === idx ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-500" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <div className="font-mono text-xs font-bold text-slate-900 bg-slate-50 px-2.5 py-1.5 rounded border border-slate-200">
                              {fm.expression}
                            </div>
                            <p className="text-[11px] text-[#5A454C]">{fm.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Solved Examples */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold text-[#722F45]">
                    {activeTopic.formulas.length > 0 ? '7.' : '6.'} Solved Examples
                  </h3>
                  <div className="space-y-3">
                    {activeTopic.solvedExamples.map((ex) => (
                      <div
                        key={ex.title}
                        className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-2.5"
                      >
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45]">
                          {ex.title}
                        </h4>
                        <p className="text-xs text-[#2D2226] font-semibold bg-white p-3 rounded-xl border border-[#D5A3AE]/50">
                          {ex.problemOrScenario}
                        </p>
                        <ul className="space-y-1.5 pl-1">
                          {ex.steps.map((st, idx) => (
                            <li
                              key={st}
                              className="text-xs text-[#3D2C33] flex items-start gap-2"
                            >
                              <span className="font-extrabold text-[#8C4057]">Step {idx + 1}:</span>
                              <span>{st}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-950">
                          Solution: {ex.solution}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real-Life Applications & Key Takeaways */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2">
                    <h3 className="text-sm font-extrabold text-sky-950 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-sky-700" />
                      <span>Real-Life Applications</span>
                    </h3>
                    <ul className="space-y-1.5">
                      {activeTopic.realLifeApplications.map((app) => (
                        <li key={app} className="text-xs text-sky-950 flex items-start gap-1.5">
                          <ArrowRight className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-100/50 border border-amber-300 space-y-2">
                    <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-700" />
                      <span>Key Takeaways (Exam Quick Revision)</span>
                    </h3>
                    <ul className="space-y-1.5">
                      {activeTopic.keyTakeaways.map((tk) => (
                        <li key={tk} className="text-xs text-amber-950 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <span>{tk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CONNECTED CLICKABLE MIND MAP */}
            {activeTab === 'mindmap' && (
              <ConnectedMindMapViewer
                mindMap={activeTopic.mindMap}
                contextSubtitle={`${currentCourse?.code || 'UG'} • ${selectedState}`}
                onSelectBranchJumpToNote={handleJumpFromMindMap}
              />
            )}

            {/* TAB 3: TOPIC-SPECIFIC YOUTUBE VIDEOS (REGIONAL LANGUAGE PRIORITY + HINDI/ENGLISH FALLBACK) */}
            {activeTab === 'videos' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                      Video Priority for {selectedState} &bull; {activeTopic.subjectName}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#722F45]">
                      Regional ({stateMeta.regionalLanguage}) &rarr; Hindi &rarr; English Educational Resources
                    </h3>
                    <p className="text-[11px] text-[#5A454C]">
                      Topic-specific YouTube searches are clearly labeled as unverified search results, alongside domain-matched official educational channels.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {(
                      [
                        { id: 'all', label: 'All' },
                        { id: 'regional', label: stateMeta.regionalLanguage },
                        { id: 'hindi', label: 'Hindi' },
                        { id: 'english', label: 'English' }
                      ] as const
                    ).map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setLanguageFilter(btn.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          languageFilter === btn.id
                            ? 'bg-[#722F45] text-white'
                            : 'bg-white text-[#5A454C] border border-[#D5A3AE]/60 hover:text-[#722F45]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredYouTubeResources.map((res) => (
                    <div
                      key={res.id}
                      className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 shadow-2xs flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                              res.priorityTier === 1
                                ? 'bg-emerald-100 text-emerald-900'
                                : res.priorityTier === 2
                                ? 'bg-sky-100 text-sky-900'
                                : 'bg-purple-100 text-purple-900'
                            }`}
                          >
                            {res.language} &bull; Priority {res.priorityTier}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                              res.resourceType === 'official_channel'
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : 'bg-amber-50 border-amber-300 text-amber-900'
                            }`}
                          >
                            {res.verificationLabel}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45]">
                          {res.title}
                        </h4>
                        <p className="text-[11px] font-semibold text-[#8C4057]">
                          {res.channelOrQuery}
                        </p>
                        <p className="text-xs text-[#5A454C] leading-relaxed">
                          {res.description}
                        </p>
                      </div>

                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF4EE] hover:bg-[#722F45] text-[#722F45] hover:text-white border border-[#D5A3AE] text-xs font-extrabold transition-colors"
                      >
                        <PlayCircle className="w-4 h-4 shrink-0" />
                        <span>
                          {res.resourceType === 'official_channel'
                            ? 'Open Official YouTube Channel'
                            : 'Open YouTube Topic Search'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: TOPIC-SPECIFIC QUIZ WITH SUBMIT & FEEDBACK */}
            {activeTab === 'quiz' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                      Topic Assessment &bull; {activeTopic.subjectName}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#722F45]">
                      {activeTopic.title} ({activeTopic.quiz.length} Questions)
                    </h3>
                  </div>

                  {quizSubmitted && (
                    <div className="px-4 py-2 rounded-2xl bg-white border-2 border-[#722F45] text-xs font-extrabold text-[#722F45] flex items-center gap-3">
                      <span>
                        Score: {quizScore} / {activeTopic.quiz.length} (
                        {Math.round((quizScore / activeTopic.quiz.length) * 100)}%)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#722F45] text-white text-[11px] font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Retake</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {activeTopic.quiz.map((q, qIdx) => {
                    const chosen = quizAnswers[q.id];
                    const isCorrect = chosen === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-2xl border-2 space-y-3 ${
                          quizSubmitted
                            ? isCorrect
                              ? 'bg-emerald-50/50 border-emerald-300'
                              : 'bg-rose-50/50 border-rose-300'
                            : 'bg-white border-[#D5A3AE]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-extrabold text-[#2D2226]">
                            Q{qIdx + 1}. {q.question}
                          </p>
                          {quizSubmitted && (
                            <span
                              className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shrink-0 ${
                                isCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                              }`}
                            >
                              {isCorrect ? 'Correct' : 'Incorrect'}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            const isRightOpt = oIdx === q.correctIndex;
                            let btnStyle =
                              'bg-[#FAF4EE]/60 border-[#D5A3AE]/60 text-[#2D2226] hover:bg-[#FAF4EE]';
                            if (quizSubmitted) {
                              if (isRightOpt) {
                                btnStyle =
                                  'bg-emerald-100 border-emerald-500 text-emerald-950 font-extrabold';
                              } else if (selected && !isRightOpt) {
                                btnStyle = 'bg-rose-100 border-rose-500 text-rose-950';
                              } else {
                                btnStyle = 'bg-white border-gray-200 text-gray-500';
                              }
                            } else if (selected) {
                              btnStyle = 'bg-[#722F45] border-[#722F45] text-white font-bold';
                            }

                            return (
                              <button
                                key={opt}
                                type="button"
                                disabled={quizSubmitted}
                                onClick={() =>
                                  setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                }
                                className={`p-3 rounded-xl border text-left text-xs transition-all ${
                                  quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                                } ${btnStyle}`}
                              >
                                <span className="font-extrabold mr-1.5">
                                  {String.fromCharCode(65 + oIdx)}.
                                </span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {quizSubmitted && (
                          <div className="p-3 rounded-xl bg-white border border-black/10 text-xs text-[#2D2226]">
                            <strong className="text-[#722F45]">Explanation: </strong>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!quizSubmitted && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-[#5A454C] font-semibold">
                      Answered {Object.keys(quizAnswers).length} of {activeTopic.quiz.length} questions
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuizSubmitted(true)}
                      className="px-6 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white font-extrabold text-xs sm:text-sm shadow-md cursor-pointer transition-colors"
                    >
                      Submit Quiz &amp; View Answers
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADD YOUR SYLLABUS MODAL */}
      {isSyllabusModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF4EE] border border-[#D5A3AE] rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FilePlus className="w-5 h-5 text-[#722F45]" />
                <h3 className="font-serif-accent text-lg font-bold text-[#722F45]">Add Your Syllabus</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSyllabusModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#6C555C]">
              Upload your syllabus PDF, document, or page photographs/images. Extracted units and topics are organized by your state ({selectedState}), university, degree, and semester.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Subject Name</label>
                <input
                  type="text"
                  value={syllabusSubjectName}
                  onChange={(e) => setSyllabusSubjectName(e.target.value)}
                  placeholder="e.g. Advanced Financial Accounting / Data Structures"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Upload Syllabus File (PDF, DOCX, TXT, Image)</label>
                <input
                  type="file"
                  accept="image/*,.pdf,.docx,.txt,.md"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setSyllabusFileName(f.name);
                      if (!syllabusSubjectName) {
                        setSyllabusSubjectName(f.name.replace(/\.[^/.]+$/, ''));
                      }
                      const reader = new FileReader();
                      reader.onload = () => setSyllabusFileData(reader.result as string || '');
                      reader.readAsDataURL(f);
                    }
                  }}
                  className="w-full text-xs text-[#2D2226] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#722F45] file:text-white hover:file:bg-[#5A2235] cursor-pointer"
                />
                {syllabusFileName && (
                  <p className="text-[11px] text-emerald-800 font-semibold mt-1">Loaded: {syllabusFileName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Extracted Units &amp; Topics (Review &amp; Edit)</label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {syllabusUnits.map((u, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#722F45]">Unit {u.unitNumber}: {u.title}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setSyllabusUnits(prev => prev.filter((_, i) => i !== idx));
                          }}
                          className="text-rose-600 hover:text-rose-800 text-[10px] font-bold cursor-pointer"
                        >
                          Remove Unit
                        </button>
                      </div>
                      <input
                        type="text"
                        value={u.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSyllabusUnits(prev => prev.map((item, i) => i === idx ? { ...item, title: val } : item));
                        }}
                        className="w-full px-2 py-1 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE] text-xs text-[#2D2226]"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setSyllabusUnits(prev => [
                        ...prev,
                        { unitNumber: prev.length + 1, title: `Unit ${prev.length + 1}: New Unit`, topics: ['Topic 1', 'Topic 2'] }
                      ]);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#722F45]/10 hover:bg-[#722F45]/20 text-[#722F45] text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Unit</span>
                  </button>
                </div>
              </div>

              {syllabusSaveMsg && (
                <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded-xl">
                  {syllabusSaveMsg}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#D5A3AE]/60">
              <button
                type="button"
                onClick={() => setIsSyllabusModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#722F45] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!syllabusSubjectName.trim()) {
                    setSyllabusSaveMsg('Please enter a subject name for this syllabus.');
                    return;
                  }
                  const newItem = {
                    id: 'syl_' + Date.now(),
                    studentId: profile?.id || 'student_local',
                    state: selectedState,
                    university: resolvedUniversityDisplay,
                    degree: currentCourse?.title || 'Degree',
                    semester: selectedSemester,
                    subjectName: syllabusSubjectName.trim(),
                    fileName: syllabusFileName || 'Syllabus Document',
                    fileData: syllabusFileData,
                    extractedUnits: syllabusUnits,
                    createdAt: Date.now(),
                    updatedAt: Date.now()
                  };
                  storageService.saveStudentSyllabus(newItem);
                  handleRefreshVault();
                  setSyllabusSaveMsg('Syllabus successfully saved and indexed!');
                  setTimeout(() => {
                    setIsSyllabusModalOpen(false);
                    setSyllabusSaveMsg(null);
                    setSyllabusSubjectName('');
                    setSyllabusFileName('');
                    setSyllabusFileData('');
                  }, 1000);
                }}
                className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold shadow-md cursor-pointer"
              >
                Save &amp; Confirm Syllabus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UPLOAD BOOK / STUDY MATERIAL MODAL */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF4EE] border border-[#D5A3AE] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-[#722F45]" />
                <h3 className="font-serif-accent text-lg font-bold text-[#722F45]">Upload Book / Study Material</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBookModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#6C555C]">
              Upload textbooks, reference PDFs, or page photographs/images associated with <strong className="text-[#722F45]">{bookSubjectName || 'this subject'}</strong> ({selectedSemester}).
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Subject Name</label>
                <input
                  type="text"
                  value={bookSubjectName}
                  onChange={(e) => setBookSubjectName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Select File (PDF, DOCX, TXT, Image)</label>
                <input
                  type="file"
                  accept="image/*,.pdf,.docx,.txt,.md"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setBookFileName(f.name);
                      const reader = new FileReader();
                      reader.onload = () => setBookFileData(reader.result as string || '');
                      reader.readAsDataURL(f);
                    }
                  }}
                  className="w-full text-xs text-[#2D2226] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#722F45] file:text-white hover:file:bg-[#5A2235] cursor-pointer"
                />
                {bookFileName && (
                  <p className="text-[11px] text-emerald-800 font-semibold mt-1">Loaded: {bookFileName}</p>
                )}
              </div>

              {bookSaveMsg && (
                <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded-xl">
                  {bookSaveMsg}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#D5A3AE]/60">
              <button
                type="button"
                onClick={() => setIsBookModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#722F45] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!bookFileName || !bookSubjectName.trim()) {
                    setBookSaveMsg('Please provide a subject name and select a file.');
                    return;
                  }
                  const newBook = {
                    id: 'book_' + Date.now(),
                    studentId: profile?.id || 'student_local',
                    subjectName: bookSubjectName.trim(),
                    semester: selectedSemester,
                    fileName: bookFileName,
                    fileData: bookFileData,
                    createdAt: Date.now()
                  };
                  storageService.saveStudentBookMaterial(newBook);
                  handleRefreshVault();
                  setBookSaveMsg('Study material / book successfully uploaded and connected to subject!');
                  setTimeout(() => {
                    setIsBookModalOpen(false);
                    setBookSaveMsg(null);
                    setBookFileName('');
                    setBookFileData('');
                  }, 1000);
                }}
                className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold shadow-md cursor-pointer"
              >
                Upload &amp; Save Material
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MY STUDY VAULT / MATERIAL MANAGER MODAL */}
      {isManagerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF4EE] border border-[#D5A3AE] rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Book className="w-5 h-5 text-[#722F45]" />
                <h3 className="font-serif-accent text-lg font-bold text-[#722F45]">My Study Vault &amp; Uploaded Materials</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsManagerModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#6C555C]">
              Review all your uploaded syllabi, textbooks, and notes organized by subject, semester, and university.
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-extrabold uppercase text-[#722F45] mb-2">Saved Syllabi ({studentSyllabi.length})</h4>
                {studentSyllabi.length === 0 ? (
                  <p className="text-xs text-[#6C555C] italic">No custom syllabi uploaded yet. Click "Add Your Syllabus" above.</p>
                ) : (
                  <div className="space-y-2">
                    {studentSyllabi.map((s) => (
                      <div key={s.id} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-[#722F45]">{s.subjectName} ({s.semester})</p>
                          <p className="text-[11px] text-[#6C555C]">File: {s.fileName} &bull; University: {s.university}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            storageService.deleteStudentSyllabus(s.id);
                            handleRefreshVault();
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                          title="Remove syllabus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase text-[#722F45] mb-2">Uploaded Books &amp; Study Materials ({studentBooks.length})</h4>
                {studentBooks.length === 0 ? (
                  <p className="text-xs text-[#6C555C] italic">No books or study materials uploaded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {studentBooks.map((b) => (
                      <div key={b.id} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-[#722F45]">{b.subjectName} ({b.semester})</p>
                          <p className="text-[11px] text-[#6C555C]">File: {b.fileName}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            storageService.deleteStudentBookMaterial(b.id);
                            handleRefreshVault();
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                          title="Remove material"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-[#D5A3AE]/60">
              <button
                type="button"
                onClick={() => setIsManagerModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold shadow-md cursor-pointer"
              >
                Close Vault
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
