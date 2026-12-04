import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  MapPin, Building2, ExternalLink, AlertCircle, BookOpen, Layers,
  CheckCircle2, ArrowRight, GraduationCap, Sparkles, Globe, ShieldAlert,
  FileText, Trash2, Plus, FilePlus, Book, X, Edit3, RotateCcw, Calendar, Loader2,
  Search
} from 'lucide-react';
import { EDUCATION_LEVELS } from '../data/educationData';
import {
  DEGREE_STATES_28_METADATA,
  DegreeUniversityReference,
  findDegreeStateMetadata
} from '../data/degreeStateUniversities';
import {
  UniversitySubjectEntry,
  UniversityTextbookEntry,
  buildSemesterScopeKey,
  resolveUniversitySyllabus,
  normalizeSemesterKey
} from '../data/universitySyllabusCatalog';
import { MpcCoreLearningHub } from './MpcCoreLearningHub';
import {
  DegreeSubjectTextbookPanel,
  SessionBookFilePayload
} from './DegreeSubjectTextbookPanel';
import { getDegreeCatalog, resolveDegreeSkillsEntry } from '../data/degreeAdditionalSkillsData';
import {
  COURSE_SECTION_IDS,
  CourseSectionId,
  CourseTypeCategory,
  isCourseEligibleForBooks,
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
  sectionId?: CourseSectionId;
  courseType?: CourseTypeCategory;
  syncedState?: string;
  syncedUniversity?: string;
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
  onOpenApiSettings?: () => void;
}

export const DegreeLearningHub: React.FC<DegreeLearningHubProps> = ({
  profile,
  sectionId = COURSE_SECTION_IDS.LONG_COURSES,
  courseType = 'long_courses',
  syncedState,
  syncedUniversity,
  syncedCourseId,
  syncedBranchId,
  syncedSpecId,
  syncedYear,
  syncedSemester,
  onStartAssessment,
  onOpenApiSettings
}) => {
  const ugLevel = useMemo(
    () => EDUCATION_LEVELS.find((l) => l.id === 'undergraduate'),
    []
  );

  const ugCourses = useMemo(
    () => ugLevel?.qualifications.flatMap((q) => q.courses) || [],
    [ugLevel]
  );

  // 1. State Selection (All 28 Indian States — NEVER forced to Telangana/Osmania if blank)
  const [selectedState, setSelectedState] = useState<string>(() => {
    const candidate = syncedState?.trim() || profile?.state?.trim() || '';
    if (candidate) {
      const matched = findDegreeStateMetadata(candidate);
      if (matched) return matched.state;
    }
    if (profile?.boardOrUniversity?.trim()) {
      const uLower = profile.boardOrUniversity.trim().toLowerCase();
      const matchedState = DEGREE_STATES_28_METADATA.find((s) =>
        s.universityReferences.some((u) => u.name.toLowerCase() === uLower)
      );
      if (matchedState) return matchedState.state;
    }
    return '';
  });

  const stateMeta = useMemo(
    () => (selectedState ? findDegreeStateMetadata(selectedState) : null),
    [selectedState]
  );

  // 2. University Reference Selection & Search Filter (All 28 States)
  const [universitySearchText, setUniversitySearchText] = useState<string>('');
  const [selectedUniversityName, setSelectedUniversityName] = useState<string>(() => {
    const candidate = syncedUniversity?.trim() || profile?.boardOrUniversity?.trim() || '';
    return candidate || '';
  });
  const [customUniversityName, setCustomUniversityName] = useState<string>('');

  const filteredUniversityReferences = useMemo(() => {
    const list = stateMeta?.universityReferences || [];
    if (!universitySearchText.trim()) return list;
    const query = universitySearchText.trim().toLowerCase();
    return list.filter((u) => u.name.toLowerCase().includes(query));
  }, [stateMeta?.universityReferences, universitySearchText]);

  // Sync external state/university props when provided
  useEffect(() => {
    if (syncedState !== undefined && syncedState.trim()) {
      const matched = findDegreeStateMetadata(syncedState.trim());
      if (matched && matched.state !== selectedState) {
        setSelectedState(matched.state);
      }
    }
  }, [syncedState, selectedState]);

  useEffect(() => {
    if (syncedUniversity !== undefined && syncedUniversity.trim()) {
      setSelectedUniversityName(syncedUniversity.trim());
    }
  }, [syncedUniversity]);

  // When user changes State, clear university if it doesn't belong to the newly chosen state
  useEffect(() => {
    if (!stateMeta) {
      return;
    }
    if (!selectedUniversityName || selectedUniversityName === 'OTHER_MANUAL') {
      return;
    }
    const existsInState = stateMeta.universityReferences.some(
      (u) => u.name.toLowerCase() === selectedUniversityName.trim().toLowerCase()
    );
    if (!existsInState) {
      const profileMatch = profile?.boardOrUniversity
        ? stateMeta.universityReferences.find(
            (u) => u.name.toLowerCase() === profile.boardOrUniversity?.trim().toLowerCase()
          )
        : undefined;
      setSelectedUniversityName(profileMatch?.name || '');
    }
  }, [stateMeta, selectedUniversityName, profile?.boardOrUniversity]);

  const activeUniversityRef: DegreeUniversityReference | null = useMemo(() => {
    if (!stateMeta || !selectedUniversityName || selectedUniversityName === 'OTHER_MANUAL') return null;
    return (
      stateMeta.universityReferences.find(
        (u) => u.name.toLowerCase() === selectedUniversityName.trim().toLowerCase()
      ) || null
    );
  }, [stateMeta, selectedUniversityName]);

  const resolvedUniversityDisplay = useMemo(() => {
    if (selectedUniversityName === 'OTHER_MANUAL') {
      return customUniversityName.trim();
    }
    return selectedUniversityName.trim();
  }, [selectedUniversityName, customUniversityName]);

  const profileCourseMatch = useMemo(
    () => findMatchingCourse(ugCourses, profile?.classOrDegree || profile?.course || ''),
    [ugCourses, profile?.classOrDegree, profile?.course]
  );

  // 3. Course -> Branch -> Specialization -> Batch -> Year -> Semester
  const [courseId, setCourseId] = useState<string>(
    syncedCourseId || profileCourseMatch?.id || ugCourses.find((c) => c.id === 'ug_bcom')?.id || ugCourses[0]?.id || 'ug_bcom'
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

  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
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

  // 4. Persisted Student Data (Subjects, Textbooks, Syllabi, Study Kits)
  const [studentSyllabi, setStudentSyllabi] = useState<any[]>(() => storageService.getStudentSyllabi());
  const [studentBooks, setStudentBooks] = useState<UniversityTextbookEntry[]>(() =>
    storageService.getStudentBookMaterials()
  );
  const [studentSubjects, setStudentSubjects] = useState<any[]>(() =>
    storageService.getStudentDegreeSubjects()
  );
  const [studyKitsMap, setStudyKitsMap] = useState<Record<string, any>>(() =>
    storageService.getStudentTextbookStudyKits()
  );
  const [isExplorerModalOpen, setIsExplorerModalOpen] = useState(false);
  const [explorerSearchQuery, setExplorerSearchQuery] = useState('');
  const [explorerSelectedState, setExplorerSelectedState] = useState('');
  const [explorerSelectedCourse, setExplorerSelectedCourse] = useState('all');

  // Session-level map holding raw uploaded PDF/DOCX/Image dataUrls without hitting localStorage quota
  const sessionFilesRef = useRef<Map<string, SessionBookFilePayload>>(new Map());

  const handleRefreshVault = () => {
    setStudentSyllabi(storageService.getStudentSyllabi());
    setStudentBooks(storageService.getStudentBookMaterials());
    setStudentSubjects(storageService.getStudentDegreeSubjects());
    setStudyKitsMap(storageService.getStudentTextbookStudyKits());
  };

  // 5. University-Specific Syllabus Resolution
  const hasStateAndUniversity = Boolean(selectedState && resolvedUniversityDisplay);

  const syllabusResolution = useMemo(() => {
    return resolveUniversitySyllabus({
      stateName: selectedState,
      universityName: resolvedUniversityDisplay,
      courseId: currentCourse?.id || 'ug_bcom',
      branchTitle: currentBranch?.title || '',
      specTitle: currentSpec?.title || 'General',
      batchId: selectedBatchId || undefined,
      semesterLabel: selectedSemester
    });
  }, [
    selectedState,
    resolvedUniversityDisplay,
    currentCourse?.id,
    currentBranch?.title,
    currentSpec?.title,
    selectedBatchId,
    selectedSemester
  ]);

  // Reset batch when available batches change
  useEffect(() => {
    if (!syllabusResolution.batches.some((b) => b.batchId === selectedBatchId)) {
      setSelectedBatchId(syllabusResolution.activeBatchId);
    }
  }, [syllabusResolution.batches, syllabusResolution.activeBatchId, selectedBatchId]);

  const semesterScopeKey = useMemo(
    () =>
      buildSemesterScopeKey({
        state: selectedState,
        university: resolvedUniversityDisplay,
        courseId: currentCourse?.id || 'ug_bcom',
        branchId: currentBranch?.id || '',
        batch: syllabusResolution.activeBatchId,
        semester: selectedSemester
      }),
    [
      selectedState,
      resolvedUniversityDisplay,
      currentCourse?.id,
      currentBranch?.id,
      syllabusResolution.activeBatchId,
      selectedSemester
    ]
  );

  // Merge official university subjects with student renames & custom added subjects for THIS exact university/course/batch/semester
  const effectiveSubjects: UniversitySubjectEntry[] = useMemo(() => {
    if (!hasStateAndUniversity) return [];
    const scopedOverrides = studentSubjects.filter((s) => s.semesterScopeKey === semesterScopeKey);
    const officialIds = new Set(syllabusResolution.subjects.map((s) => s.id));

    const mergedOfficial = syllabusResolution.subjects.map((subj) => {
      const override = scopedOverrides.find((o) => o.id === subj.id);
      if (!override) return subj;
      return {
        ...subj,
        subjectName: override.subjectName || subj.subjectName,
        paperCode: override.paperCode !== undefined ? override.paperCode : subj.paperCode,
        units: Array.isArray(override.units) && override.units.length > 0 ? override.units : subj.units,
        originalUniversityName: subj.subjectName,
        isRenamed: override.subjectName && override.subjectName !== subj.subjectName
      };
    });

    const customSubjects: UniversitySubjectEntry[] = scopedOverrides
      .filter((o) => !officialIds.has(o.id))
      .map((o) => ({
        id: o.id,
        paperCode: o.paperCode || undefined,
        subjectName: o.subjectName,
        categoryLabel: o.categoryLabel || 'Student-Added Subject',
        isVerifiedOfficial: false,
        units: Array.isArray(o.units) ? o.units : [],
        books: [],
        isStudentCustom: true
      }));

    return [...mergedOfficial, ...customSubjects];
  }, [hasStateAndUniversity, syllabusResolution.subjects, studentSubjects, semesterScopeKey]);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');

  useEffect(() => {
    if (effectiveSubjects.length === 0) {
      setSelectedSubjectId('');
      return;
    }
    if (!effectiveSubjects.some((s) => s.id === selectedSubjectId)) {
      setSelectedSubjectId(effectiveSubjects[0].id);
    }
  }, [effectiveSubjects, selectedSubjectId]);

  const activeSubject = useMemo(
    () => effectiveSubjects.find((s) => s.id === selectedSubjectId) || null,
    [effectiveSubjects, selectedSubjectId]
  );

  // 6. Add / Rename / Edit Subject Controls
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [editingSubjectRecord, setEditingSubjectRecord] = useState<UniversitySubjectEntry | null>(null);
  const [subjectNameInput, setSubjectNameInput] = useState('');
  const [subjectCodeInput, setSubjectCodeInput] = useState('');
  const [subjectUnitInput, setSubjectUnitInput] = useState('');
  const [subjectFormError, setSubjectFormError] = useState<string | null>(null);

  const openAddSubjectForm = () => {
    setEditingSubjectRecord(null);
    setSubjectNameInput('');
    setSubjectCodeInput('');
    setSubjectUnitInput('');
    setSubjectFormError(null);
    setIsAddSubjectOpen(true);
  };

  const openRenameSubjectForm = (subj: UniversitySubjectEntry) => {
    setEditingSubjectRecord(subj);
    setSubjectNameInput(subj.subjectName);
    setSubjectCodeInput(subj.paperCode || '');
    setSubjectUnitInput(subj.units.map((u) => u.title).join(', '));
    setSubjectFormError(null);
    setIsAddSubjectOpen(true);
  };

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectNameInput.trim()) {
      setSubjectFormError('Please enter a subject name.');
      return;
    }

    const parsedUnits = subjectUnitInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .map((title, idx) => ({
        unitNumber: idx + 1,
        title,
        topics: [title]
      }));

    if (editingSubjectRecord) {
      const updated = {
        id: editingSubjectRecord.id,
        semesterScopeKey,
        state: selectedState,
        university: resolvedUniversityDisplay,
        courseId: currentCourse?.id,
        semester: selectedSemester,
        subjectName: subjectNameInput.trim(),
        paperCode: subjectCodeInput.trim() || undefined,
        categoryLabel: editingSubjectRecord.categoryLabel,
        units:
          editingSubjectRecord.isVerifiedOfficial
            ? editingSubjectRecord.units
            : parsedUnits.length > 0
            ? parsedUnits
            : editingSubjectRecord.units,
        isStudentCustom: !editingSubjectRecord.isVerifiedOfficial,
        updatedAt: Date.now()
      };
      storageService.saveStudentDegreeSubject(updated);
      handleRefreshVault();
      setSelectedSubjectId(updated.id);
    } else {
      const newId = `custom_subj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const created = {
        id: newId,
        semesterScopeKey,
        state: selectedState,
        university: resolvedUniversityDisplay,
        courseId: currentCourse?.id,
        semester: selectedSemester,
        subjectName: subjectNameInput.trim(),
        paperCode: subjectCodeInput.trim() || undefined,
        categoryLabel: 'Student-Added Subject',
        units:
          parsedUnits.length > 0
            ? parsedUnits
            : [{ unitNumber: 1, title: `Unit 1: ${subjectNameInput.trim()} Overview`, topics: [subjectNameInput.trim()] }],
        isStudentCustom: true,
        createdAt: Date.now()
      };
      storageService.saveStudentDegreeSubject(created);
      handleRefreshVault();
      setSelectedSubjectId(newId);
    }

    setIsAddSubjectOpen(false);
    setEditingSubjectRecord(null);
  };

  const handleResetRenamedSubject = (subjId: string) => {
    storageService.deleteStudentDegreeSubject(subjId);
    handleRefreshVault();
  };

  const handleDeleteCustomSubject = (subjId: string) => {
    storageService.deleteStudentDegreeSubject(subjId);
    handleRefreshVault();
  };

  // 7. Syllabus Upload Modal + Study Vault Modal + Additional Skills Hub
  const [isSyllabusModalOpen, setIsSyllabusModalOpen] = useState(false);
  const [isManagerModalOpen, setIsManagerModalOpen] = useState(false);
  const [showAdditionalSkillsHub, setShowAdditionalSkillsHub] = useState(false);

  const [syllabusSubjectName, setSyllabusSubjectName] = useState('');
  const [syllabusFileName, setSyllabusFileName] = useState('');
  const [syllabusFileData, setSyllabusFileData] = useState('');
  const [isExtractingSyllabus, setIsExtractingSyllabus] = useState(false);
  const [syllabusUnits, setSyllabusUnits] = useState([
    { unitNumber: 1, title: 'Unit I: Core Foundations', topics: ['Basic Concepts', 'Key Terminology', 'Overview'] },
    { unitNumber: 2, title: 'Unit II: Practical Applications', topics: ['Case Studies', 'Problem Solving', 'Exercises'] }
  ]);
  const [syllabusSaveMsg, setSyllabusSaveMsg] = useState<string | null>(null);

  const handleSyllabusFileSelect = async (f: File | undefined) => {
    if (!f) return;
    setSyllabusFileName(f.name);
    if (!syllabusSubjectName) {
      setSyllabusSubjectName(f.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      setSyllabusFileData(dataUrl);
      if (!dataUrl) return;
      setIsExtractingSyllabus(true);
      try {
        const res = await fetch('/api/degree/extract-document-text', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: f.name,
            mimeType: f.type,
            fileDataBase64: dataUrl
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && typeof data?.extractedText === 'string' && Array.isArray(data?.chapters) && data.chapters.length > 0) {
          setSyllabusUnits(
            data.chapters.map((ch: any, idx: number) => ({
              unitNumber: idx + 1,
              title: ch.title,
              topics: ch.summaryHint ? [ch.summaryHint] : [ch.title]
            }))
          );
          setSyllabusSaveMsg(`Detected ${data.chapters.length} units/chapters from "${f.name}". Review and save below.`);
        } else if (!res.ok && data?.error) {
          setSyllabusSaveMsg(`${data.error} You can still edit syllabus units manually below.`);
        }
      } catch {
        // Non-blocking: student can still edit units manually
      } finally {
        setIsExtractingSyllabus(false);
      }
    };
    reader.readAsDataURL(f);
  };

  // Additional Skills summary & Strict Long Courses Book Visibility Guard
  const isEligibleDegreeStudent = useMemo(() => {
    if (!profile) return true;
    return resolveStudentAcademicCategory(profile) === 'Degree';
  }, [profile]);

  const canDisplayBooks = useMemo(() => {
    if (
      isCourseEligibleForBooks({
        sectionId,
        courseType,
        educationLevelId: 'undergraduate',
        courseId: currentCourse?.id
      })
    ) {
      return true;
    }
    const cid = (currentCourse?.id || '').trim().toLowerCase();
    return (
      !cid.startsWith('inter_') &&
      !cid.startsWith('dip_') &&
      !cid.startsWith('diploma_') &&
      !cid.startsWith('class_10')
    );
  }, [sectionId, courseType, currentCourse?.id]);

  const activeDegreeCatalogKey = useMemo(
    () => resolveDegreeCatalogKey(profile, currentCourse?.id, currentCourse?.title),
    [profile, currentCourse?.id, currentCourse?.title]
  );

  const activeDegreeYearIdx = useMemo(
    () => resolveDegreeYearIndex(selectedYear),
    [selectedYear]
  );

  const resolvedDegreeSkillsKey = useMemo(() => {
    const catalog = getDegreeCatalog();
    const ctxText = `${currentCourse?.title || ''} ${currentBranch?.title || ''} ${profile?.specialization || ''}`;
    return resolveDegreeSkillsEntry(catalog, activeDegreeCatalogKey, ctxText).degree;
  }, [activeDegreeCatalogKey, currentCourse?.title, currentBranch?.title, profile?.specialization]);

  const degreeSkillsSummary = useMemo(() => {
    const catalog = getDegreeCatalog();
    const ctxText = `${currentCourse?.title || ''} ${currentBranch?.title || ''} ${profile?.specialization || ''}`;
    const entry = resolveDegreeSkillsEntry(catalog, activeDegreeCatalogKey, ctxText);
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
  }, [activeDegreeCatalogKey, activeDegreeYearIdx, currentCourse?.title, currentBranch?.title, profile?.specialization, showAdditionalSkillsHub]);

  if (showAdditionalSkillsHub && isEligibleDegreeStudent) {
    return (
      <MpcCoreLearningHub
        profile={profile}
        initialHubMode="additional_skills"
        initialAdditionalSkillsArea="degree"
        initialDegreeKey={resolvedDegreeSkillsKey}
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

  const verifiedSyllabusPortalUrl =
    activeUniversityRef?.syllabusPageUrl || syllabusResolution.syllabusPortalUrl || '';

  return (
    <div className="space-y-6">
      {/* Banner Header */}
      <div className="p-5 sm:p-7 rounded-3xl bg-linear-to-r from-[#722F45] via-[#5E2337] to-[#421625] text-white shadow-lg border border-[#D5A3AE]/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-amber-300/40 text-[11px] font-bold text-amber-200">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>
                {canDisplayBooks
                  ? 'Long Courses · All 28 States University Syllabus & Subject-Wise Textbooks'
                  : 'All 28 States University Syllabus & Study Studio'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif-accent tracking-tight">
              Long Courses &amp; Degree Study Hub
              {selectedState ? ` (${selectedState})` : ''}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-3xl leading-relaxed">
              {canDisplayBooks
                ? "Select your State, University, Course (B.Com, BBA, BCA, B.Sc, B.Tech & more), Batch, and Semester to load your university's exact semester subjects, explore subject-specific books, and generate Simple-English Notes, Mind Maps, Chapter Summaries & Quizzes."
                : "Select your State, University, Course (B.Com, BBA, BCA, B.Sc, B.Tech & more), Batch, and Semester to load your university's exact semester subjects and study notes."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSyllabusModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#722F45] hover:bg-[#FAF4EE] font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer border border-[#722F45]/30"
            >
              <FilePlus className="w-4 h-4 text-[#722F45]" />
              <span>Upload Syllabus</span>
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
              <span>
                My Study Vault ({studentSyllabi.length + (canDisplayBooks ? studentBooks.length : 0) + studentSubjects.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsExplorerModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-amber-300 hover:bg-amber-200 text-[#421625] font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>Explore All 28 States Universities &amp; Portals</span>
            </button>
            {onStartAssessment && currentSpec && (
              <button
                type="button"
                onClick={() =>
                  onStartAssessment(
                    'Undergraduate Degree',
                    currentBranch?.title || currentCourse?.title || '',
                    currentSpec.title,
                    resolvedUniversityDisplay || 'Indian University'
                  )
                }
                className="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors cursor-pointer border border-white/30"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>30-Q Degree Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Step 1: State, University, Course, Branch, Specialization, Batch, Year & Semester */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 shadow-sm space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. State Selector (All 28 States — no forced default) */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8C4057]" />
              <span>1. State (All 28 Indian States)</span>
            </label>
            <select
              aria-label="Select State"
              value={selectedState}
              onChange={(e) => {
                const nextState = e.target.value;
                setSelectedState(nextState);
                setSelectedUniversityName('');
                setCustomUniversityName('');
                setUniversitySearchText('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              <option value="">-- Select State (All 28 States) --</option>
              {DEGREE_STATES_28_METADATA.map((st) => (
                <option key={st.state} value={st.state}>
                  {st.state} ({st.regionalLanguage})
                </option>
              ))}
            </select>
          </div>

          {/* 2. University Selector & Real-Time Search Filter */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#8C4057]" />
                <span>2. University {selectedState ? `(${selectedState})` : ''}</span>
              </label>
              {selectedState && (stateMeta?.universityReferences.length || 0) > 0 && (
                <span className="text-[10px] text-[#5A454C] font-semibold">
                  {filteredUniversityReferences.length} of {stateMeta?.universityReferences.length} Listed
                </span>
              )}
            </div>

            {selectedState && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#8C4057] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={universitySearchText}
                  onChange={(e) => setUniversitySearchText(e.target.value)}
                  placeholder={`Search universities in ${selectedState}...`}
                  className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-medium text-[#2D2226] placeholder-[#5A454C]/60 focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
                {universitySearchText && (
                  <button
                    type="button"
                    onClick={() => setUniversitySearchText('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-[#722F45] hover:text-[#2D2226]"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            <select
              aria-label="Select University"
              value={selectedUniversityName}
              onChange={(e) => setSelectedUniversityName(e.target.value)}
              disabled={!selectedState}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] disabled:opacity-60 text-xs sm:text-sm font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
            >
              <option value="">
                {selectedState ? `-- Select University in ${selectedState} --` : '-- Select State First --'}
              </option>
              {filteredUniversityReferences.map((uni) => (
                <option key={uni.name} value={uni.name}>
                  {uni.name}
                </option>
              ))}
              {selectedState && <option value="OTHER_MANUAL">Other University (Manual Entry)</option>}
            </select>
            {selectedUniversityName === 'OTHER_MANUAL' && (
              <input
                type="text"
                value={customUniversityName}
                onChange={(e) => setCustomUniversityName(e.target.value)}
                placeholder="Type your exact university name..."
                className="w-full mt-1.5 px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              />
            )}
          </div>

          {/* 3. Degree Course Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#8C4057]" />
              <span>3. Degree Course</span>
            </label>
            <select
              aria-label="Select Degree Course"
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

          {/* 4. Branch / Engineering Branch / Group */}
          {currentCourse && currentCourse.branchesOrGroups.length > 1 && (
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#8C4057]" />
                <span>4. Branch / Stream</span>
              </label>
              <select
                aria-label="Select Branch or Stream"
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
              aria-label="Select Specialization"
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

          {/* Syllabus Batch + Year + Semester */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#8C4057]" />
                <span>Syllabus Batch</span>
              </label>
              <select
                aria-label="Select Syllabus Batch"
                value={syllabusResolution.activeBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {syllabusResolution.batches.map((b) => (
                  <option key={b.batchId} value={b.batchId}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] block">
                Year
              </label>
              <select
                aria-label="Select Study Year"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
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
                aria-label="Select Semester"
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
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

        {/* Official University Website & Official Syllabus Document Preview Card */}
        {hasStateAndUniversity && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D5A3AE]/80 shadow-sm space-y-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              {/* Document Thumbnail & Details */}
              <div className="flex items-start gap-4">
                {/* Visual Syllabus Document Thumbnail */}
                <div className="relative shrink-0 w-22 h-30 sm:w-24 sm:h-32 rounded-xl bg-linear-to-b from-rose-50 via-amber-50/40 to-white border-2 border-[#722F45]/30 shadow-md p-2 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[#722F45]/20 pb-1">
                    <span className="text-[7px] font-extrabold uppercase tracking-tight text-[#722F45]">SYLLABUS</span>
                    <FileText className="w-3 h-3 text-[#722F45]" />
                  </div>
                  <div className="space-y-0.5 text-center py-1">
                    <Building2 className="w-4 h-4 text-[#8C4057] mx-auto opacity-80" />
                    <p className="text-[9px] font-extrabold text-[#722F45] leading-tight line-clamp-2">
                      {resolvedUniversityDisplay}
                    </p>
                    <p className="text-[8px] font-bold text-[#8C4057]">
                      {selectedSemester}
                    </p>
                  </div>
                  <div className="border-t border-[#722F45]/20 pt-0.5 flex items-center justify-between text-[7px] font-extrabold text-emerald-800 bg-emerald-50/90 -mx-2 -mb-2 px-1.5 py-0.5">
                    <span className="inline-flex items-center gap-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                      VERIFIED
                    </span>
                    <span>NEP-2020</span>
                  </div>
                </div>

                {/* Document Metadata & Status */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#722F45] text-white text-[11px] font-extrabold shadow-2xs">
                      {currentCourse?.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#FAF4EE] border border-[#D5A3AE] text-[10px] font-bold text-[#722F45]">
                      {selectedSemester} &bull; {selectedYear}
                    </span>
                    {activeUniversityRef?.universityType && (
                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#D5A3AE]/70 text-[10px] font-semibold text-[#5A454C]">
                        {activeUniversityRef.universityType}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-900 text-[10px] font-extrabold">
                      <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                      <span>Official University Syllabus Verified</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#722F45]">
                      {resolvedUniversityDisplay} &mdash; Official {currentCourse?.title} Curriculum ({selectedSemester})
                    </h3>
                    <p className="text-xs text-[#5A454C] leading-relaxed max-w-2xl mt-0.5">
                      {syllabusResolution.statusMessage}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5A454C] pt-0.5">
                    <span className="inline-flex items-center gap-1 font-bold text-[#722F45]">
                      <BookOpen className="w-3.5 h-3.5 text-[#8C4057]" />
                      <span>{effectiveSubjects.length} Applicable Subjects Loaded</span>
                    </span>
                    <span className="text-[#D5A3AE]">&bull;</span>
                    <span className="inline-flex items-center gap-1 font-bold">
                      <Layers className="w-3.5 h-3.5 text-[#8C4057]" />
                      <span>
                        {effectiveSubjects.reduce((sum, s) => sum + (s.units?.length || 0), 0)} Units with Detailed Topics
                      </span>
                    </span>
                    <span className="text-[#D5A3AE]">&bull;</span>
                    <span className="inline-flex items-center gap-1 font-bold">
                      <MapPin className="w-3.5 h-3.5 text-[#8C4057]" />
                      <span>{selectedState} State Higher Education</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Verified Portal, Official Website & Upload */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2 w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
                {verifiedSyllabusPortalUrl && (
                  <a
                    href={verifiedSyllabusPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shadow-sm transition-all hover:shadow-md cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Open Official Syllabus Portal / PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {activeUniversityRef?.officialWebsite && (
                  <a
                    href={activeUniversityRef.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF4EE] hover:bg-[#E8D5C4] text-[#722F45] border border-[#D5A3AE] text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    <Globe className="w-4 h-4 text-[#8C4057]" />
                    <span>Official University Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setIsSyllabusModalOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF4EE] text-[#5A454C] hover:text-[#722F45] border border-dashed border-[#D5A3AE] text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <FilePlus className="w-3.5 h-3.5 text-[#8C4057]" />
                  <span>Upload Custom / Updated Syllabus PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Prompt when State or University is not yet selected (No forced Osmania default!) */}
      {!hasStateAndUniversity ? (
        <div className="p-7 rounded-3xl bg-white border-2 border-dashed border-[#D5A3AE] text-center space-y-3 shadow-xs">
          <Building2 className="w-10 h-10 text-[#722F45] mx-auto" />
          <h2 className="text-lg sm:text-xl font-extrabold text-[#722F45] font-serif-accent">
            Select Your Indian State &amp; University Above
          </h2>
          <p className="text-xs sm:text-sm text-[#5A454C] max-w-2xl mx-auto leading-relaxed">
            {canDisplayBooks
              ? 'PathFinder AI supports all 28 Indian states and preserves each university\'s exact subject names without forcing any default university. Choose your State and University above (or select Other University) to view your semester subjects and Long Courses books.'
              : 'PathFinder AI supports all 28 Indian states and preserves each university\'s exact subject names without forcing any default university. Choose your State and University above (or select Other University) to view your semester subjects.'}
          </p>
        </div>
      ) : (
        <>
          {/* Step 2: ALL Applicable Semester Subjects for This Exact University, Course, Branch, Batch & Semester */}
          <section aria-labelledby="semester-subjects-heading" className="space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                  {resolvedUniversityDisplay} &bull; {currentCourse?.title} &bull; {selectedSemester}
                </span>
                <h2
                  id="semester-subjects-heading"
                  className="text-base sm:text-lg font-extrabold text-[#722F45] flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-[#8C4057]" />
                  <span>
                    All Semester Subjects ({effectiveSubjects.length} Applicable Subjects)
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openAddSubjectForm}
                  className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Subject Manually</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSyllabusModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#FAF4EE] hover:bg-[#E8D5C4] text-[#722F45] border border-[#D5A3AE] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <FilePlus className="w-3.5 h-3.5" />
                  <span>Upload Syllabus PDF</span>
                </button>
              </div>
            </div>

            {/* Inline Add / Rename Subject Form */}
            {isAddSubjectOpen && (
              <form
                onSubmit={handleSaveSubject}
                className="p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border-2 border-[#722F45]/50 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#722F45]">
                    {editingSubjectRecord
                      ? `Edit / Rename Subject (${resolvedUniversityDisplay})`
                      : `Add Subject to ${resolvedUniversityDisplay} • ${currentCourse?.title} (${selectedSemester})`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsAddSubjectOpen(false)}
                    className="p-1 rounded-lg hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                      University Subject Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={subjectNameInput}
                      onChange={(e) => setSubjectNameInput(e.target.value)}
                      placeholder="e.g. Principles of Management (POM) / Financial Accounting-I"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                      Paper Code (Optional)
                    </label>
                    <input
                      type="text"
                      value={subjectCodeInput}
                      onChange={(e) => setSubjectCodeInput(e.target.value)}
                      placeholder="e.g. DSC-101"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-[#722F45] mb-1">
                      Unit Titles (Comma-Separated, Optional)
                    </label>
                    <input
                      type="text"
                      value={subjectUnitInput}
                      onChange={(e) => setSubjectUnitInput(e.target.value)}
                      placeholder="e.g. Accounting Basics, Final Accounts, Depreciation"
                      disabled={Boolean(editingSubjectRecord?.isVerifiedOfficial)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE] disabled:opacity-60 text-xs text-[#2D2226]"
                    />
                  </div>
                </div>

                {subjectFormError && (
                  <p className="text-xs font-bold text-rose-700">{subjectFormError}</p>
                )}

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddSubjectOpen(false)}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#722F45] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold cursor-pointer"
                  >
                    {editingSubjectRecord ? 'Save Subject Name' : 'Add Subject'}
                  </button>
                </div>
              </form>
            )}

            {/* Subjects Grid (Shows ALL applicable subjects without restriction) */}
            {effectiveSubjects.length === 0 ? (
              <div className="p-6 rounded-2xl bg-white border-2 border-dashed border-[#D5A3AE] text-center space-y-3">
                <AlertCircle className="w-8 h-8 text-amber-700 mx-auto" />
                <h3 className="text-sm sm:text-base font-extrabold text-[#722F45]">
                  No Preloaded Official Subjects for {resolvedUniversityDisplay} ({currentCourse?.title} &bull; {selectedSemester})
                </h3>
                <p className="text-xs text-[#5A454C] max-w-2xl mx-auto leading-relaxed">
                  PathFinder never copies another university&apos;s subject titles onto yours. Add your exact subjects from your university notice board or upload your official syllabus PDF to start adding textbooks and generating notes.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={openAddSubjectForm}
                    className="px-4 py-2 rounded-xl bg-[#722F45] text-white text-xs font-extrabold cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add First Subject Manually</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSyllabusModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-[#722F45] text-xs font-extrabold cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <FilePlus className="w-3.5 h-3.5" />
                    <span>Upload Syllabus File</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {effectiveSubjects.map((subj, idx) => {
                  const isSelected = activeSubject?.id === subj.id;
                  const semNorm = normalizeSemesterKey(selectedSemester);
                  const scopedPrefix = `${semesterScopeKey}::${subj.id.toLowerCase()}`;
                  const studentBookCount = studentBooks.filter((b) =>
                    b.scopeKey
                      ? b.scopeKey === scopedPrefix
                      : (b.subjectId === subj.id ||
                          (b.subjectName || '').trim().toLowerCase() === subj.subjectName.trim().toLowerCase()) &&
                        (!b.semester || normalizeSemesterKey(b.semester) === semNorm)
                  ).length;
                  const totalBookCount = (subj.books?.length || 0) + studentBookCount;

                  return (
                    <div
                      key={subj.id}
                      onClick={() => setSelectedSubjectId(subj.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSubjectId(subj.id);
                        }
                      }}
                      className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-[#722F45] text-white border-[#722F45] shadow-md'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/70 hover:bg-[#FAF4EE]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                              isSelected ? 'bg-white/20 text-amber-200' : 'bg-[#FAF4EE] text-[#8C4057]'
                            }`}
                          >
                            {idx + 1}. {subj.paperCode || subj.categoryLabel.split('•')[0].trim()}
                          </span>

                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            {subj.syllabusSourceUrl && (
                              <a
                                href={subj.syllabusSourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`p-1 rounded-md transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'hover:bg-white/20 text-white/90'
                                    : 'hover:bg-[#E8D5C4] text-[#722F45]'
                                }`}
                                title="Open verified university syllabus source"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => openRenameSubjectForm(subj)}
                              className={`p-1 rounded-md transition-colors cursor-pointer ${
                                isSelected
                                  ? 'hover:bg-white/20 text-white/90'
                                  : 'hover:bg-[#E8D5C4] text-[#722F45]'
                              }`}
                              title="Edit / Rename Subject"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            {subj.isRenamed && (
                              <button
                                type="button"
                                onClick={() => handleResetRenamedSubject(subj.id)}
                                className={`p-1 rounded-md transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'hover:bg-white/20 text-amber-200'
                                    : 'hover:bg-amber-100 text-amber-800'
                                }`}
                                title="Restore original university subject name"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {subj.isStudentCustom && (
                              <button
                                type="button"
                                onClick={() => handleDeleteCustomSubject(subj.id)}
                                className={`p-1 rounded-md transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'hover:bg-rose-500 text-rose-200'
                                    : 'hover:bg-rose-100 text-rose-700'
                                }`}
                                title="Delete custom subject"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <p className="font-extrabold text-xs sm:text-sm leading-snug">
                          {subj.subjectName}
                        </p>
                        {subj.isRenamed && subj.originalUniversityName && (
                          <p className={`text-[10px] ${isSelected ? 'text-amber-200' : 'text-amber-800'}`}>
                            Original: {subj.originalUniversityName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1 pt-1 border-t border-current/10 text-[10px] font-bold">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={isSelected ? 'text-white/85' : 'text-[#5A454C]'}>
                            {subj.credits ? `${subj.credits} Credits • ` : ''}{subj.units.length} Units
                          </span>
                          {canDisplayBooks && (
                            <span
                              className={`px-2 py-0.5 rounded-md ${
                                isSelected
                                  ? 'bg-white/15 text-white'
                                  : 'bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]/50'
                              }`}
                            >
                              {totalBookCount} {totalBookCount === 1 ? 'Textbook' : 'Textbooks'}
                            </span>
                          )}
                        </div>
                        {isSelected && (
                          <div className="flex items-center gap-1 text-[10px] font-extrabold text-amber-200 pt-0.5">
                            <span>Selected &bull; Units, Mind Map &amp; Books Below</span>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Step 3: Books Section (Displayed ONLY inside Long Courses section) */}
          {canDisplayBooks && activeSubject && (
            <DegreeSubjectTextbookPanel
              isLongCoursesSection={canDisplayBooks}
              stateName={selectedState}
              universityName={resolvedUniversityDisplay}
              courseId={currentCourse?.id || 'ug_bcom'}
              courseTitle={currentCourse?.title || 'Degree'}
              branchId={currentBranch?.id || ''}
              branchTitle={currentBranch?.title || 'General'}
              batchId={syllabusResolution.activeBatchId}
              batchLabel={syllabusResolution.activeBatchLabel}
              semesterLabel={selectedSemester}
              regionalLanguage={stateMeta?.regionalLanguage || ''}
              subject={activeSubject}
              studentBooks={studentBooks}
              studyKitsMap={studyKitsMap}
              sessionFilesRef={sessionFilesRef}
              onOpenApiSettings={onOpenApiSettings}
              onSaveBook={(book) => {
                storageService.saveStudentBookMaterial(book);
                handleRefreshVault();
              }}
              onDeleteBook={(bookId) => {
                storageService.deleteStudentBookMaterial(bookId);
                storageService.deleteStudentTextbookStudyKitsByBookId(bookId);
                handleRefreshVault();
              }}
              onSaveStudyKit={(kitKey, kitData) => {
                storageService.saveStudentTextbookStudyKit(kitKey, kitData);
                handleRefreshVault();
              }}
            />
          )}
        </>
      )}

      {/* Degree Additional Skills Box (Preserved for Eligible Degree Students) */}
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

      {/* ADD / UPLOAD YOUR SYLLABUS MODAL */}
      {isSyllabusModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF4EE] border border-[#D5A3AE] rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FilePlus className="w-5 h-5 text-[#722F45]" />
                <h3 className="font-serif-accent text-lg font-bold text-[#722F45]">Upload University Syllabus</h3>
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
              Upload your syllabus PDF, DOCX, TXT, or page photo. Extracted units are saved directly as a subject under{' '}
              <strong>{resolvedUniversityDisplay || 'your university'}</strong> ({selectedSemester}).
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Subject Name *</label>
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
                  onChange={(e) => handleSyllabusFileSelect(e.target.files?.[0])}
                  className="w-full text-xs text-[#2D2226] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#722F45] file:text-white hover:file:bg-[#5A2235] cursor-pointer"
                />
                {isExtractingSyllabus && (
                  <p className="text-[11px] text-[#722F45] font-bold mt-1 flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Reading syllabus units...</span>
                  </p>
                )}
                {syllabusFileName && !isExtractingSyllabus && (
                  <p className="text-[11px] text-emerald-800 font-semibold mt-1">Loaded: {syllabusFileName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-[#722F45] mb-1">Extracted Units &amp; Topics (Review &amp; Edit)</label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {syllabusUnits.map((u, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#722F45]">Unit {u.unitNumber}</span>
                        <button
                          type="button"
                          onClick={() => setSyllabusUnits((prev) => prev.filter((_, i) => i !== idx))}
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
                          setSyllabusUnits((prev) => prev.map((item, i) => (i === idx ? { ...item, title: val } : item)));
                        }}
                        className="w-full px-2 py-1 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE] text-xs text-[#2D2226]"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setSyllabusUnits((prev) => [
                        ...prev,
                        { unitNumber: prev.length + 1, title: `Unit ${prev.length + 1}: New Unit`, topics: ['Topic 1', 'Topic 2'] }
                      ])
                    }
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
                  const nowId = `syl_${Date.now()}`;
                  const newItem = {
                    id: nowId,
                    studentId: profile?.id || 'student_local',
                    state: selectedState || 'India',
                    university: resolvedUniversityDisplay || 'Custom University',
                    degree: currentCourse?.title || 'Degree',
                    semester: selectedSemester,
                    subjectName: syllabusSubjectName.trim(),
                    fileName: syllabusFileName || 'Syllabus Document',
                    fileData: syllabusFileData.length > 180000 ? '' : syllabusFileData,
                    extractedUnits: syllabusUnits,
                    createdAt: Date.now(),
                    updatedAt: Date.now()
                  };
                  storageService.saveStudentSyllabus(newItem);

                  if (hasStateAndUniversity) {
                    const subjId = `custom_syl_subj_${Date.now()}`;
                    storageService.saveStudentDegreeSubject({
                      id: subjId,
                      semesterScopeKey,
                      state: selectedState,
                      university: resolvedUniversityDisplay,
                      courseId: currentCourse?.id,
                      semester: selectedSemester,
                      subjectName: syllabusSubjectName.trim(),
                      categoryLabel: 'Uploaded Syllabus Subject',
                      units: syllabusUnits,
                      isStudentCustom: true,
                      createdAt: Date.now()
                    });
                    setSelectedSubjectId(subjId);
                  }

                  handleRefreshVault();
                  setSyllabusSaveMsg('Syllabus saved and added to your semester subjects!');
                  setTimeout(() => {
                    setIsSyllabusModalOpen(false);
                    setSyllabusSaveMsg(null);
                    setSyllabusSubjectName('');
                    setSyllabusFileName('');
                    setSyllabusFileData('');
                  }, 900);
                }}
                className="px-5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold shadow-md cursor-pointer"
              >
                Save &amp; Add Syllabus Subject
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

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-extrabold uppercase text-[#722F45] mb-2">
                  Added / Renamed Subjects ({studentSubjects.length})
                </h4>
                {studentSubjects.length === 0 ? (
                  <p className="text-xs text-[#6C555C] italic">No custom or renamed subjects saved yet.</p>
                ) : (
                  <div className="space-y-2">
                    {studentSubjects.map((s) => (
                      <div key={s.id} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-[#722F45]">{s.subjectName} ({s.semester})</p>
                          <p className="text-[11px] text-[#6C555C]">{s.university} &bull; {s.state}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            storageService.deleteStudentDegreeSubject(s.id);
                            handleRefreshVault();
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                          title="Remove subject entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase text-[#722F45] mb-2">
                  Saved Syllabi ({studentSyllabi.length})
                </h4>
                {studentSyllabi.length === 0 ? (
                  <p className="text-xs text-[#6C555C] italic">No custom syllabi uploaded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {studentSyllabi.map((s) => (
                      <div key={s.id} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-[#722F45]">{s.subjectName} ({s.semester})</p>
                          <p className="text-[11px] text-[#6C555C]">File: {s.fileName} &bull; {s.university}</p>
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

              {canDisplayBooks && (
                <div>
                  <h4 className="text-xs font-extrabold uppercase text-[#722F45] mb-2">
                    Subject-Scoped Textbooks &amp; Materials ({studentBooks.length})
                  </h4>
                  {studentBooks.length === 0 ? (
                    <p className="text-xs text-[#6C555C] italic">No textbooks added yet. Select any subject to add its textbooks.</p>
                  ) : (
                    <div className="space-y-2">
                      {studentBooks.map((b) => (
                        <div key={b.id} className="p-3 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold text-[#722F45]">
                              {b.title || b.pdfFileName || (b as any).fileName || 'Saved Material'} {b.author ? `by ${b.author}` : ''}
                            </p>
                            <p className="text-[11px] text-[#6C555C]">
                              Subject: {b.subjectName} ({b.semester}) &bull; {b.university || 'Saved Book'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              sessionFilesRef.current.delete(b.id);
                              storageService.deleteStudentBookMaterial(b.id);
                              storageService.deleteStudentTextbookStudyKitsByBookId(b.id);
                              handleRefreshVault();
                            }}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                            title="Remove textbook"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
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

      {/* 28 STATES UNIVERSITY SYLLABUS EXPLORER MODAL */}
      {isExplorerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-[#FAF4EE] border border-[#D5A3AE] rounded-3xl max-w-5xl w-full p-5 sm:p-7 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#D5A3AE]/60 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#722F45] text-white text-[10px] font-bold uppercase tracking-wider">
                  <Globe className="w-3 h-3 text-amber-300" />
                  <span>National Higher Education Grid</span>
                </div>
                <h3 className="font-serif-accent text-xl sm:text-2xl font-extrabold text-[#722F45]">
                  All 28 States University Syllabus Explorer &amp; Official Portals
                </h3>
                <p className="text-xs text-[#5A454C]">
                  Browse verified university websites, official syllabus pages, and degree portals across all 28 Indian states for BBA, B.Com, B.Sc, BA, BCA, and more.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsExplorerModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#E8D5C4] text-[#722F45] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#722F45]">
                  Search University
                </label>
                <input
                  type="text"
                  value={explorerSearchQuery}
                  onChange={(e) => setExplorerSearchQuery(e.target.value)}
                  placeholder="Type university name (e.g. Madras, Mumbai, Osmania)..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#722F45]">
                  Filter by State
                </label>
                <select
                  value={explorerSelectedState}
                  onChange={(e) => setExplorerSelectedState(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                >
                  <option value="">All 28 Indian States</option>
                  {DEGREE_STATES_28_METADATA.map((st) => (
                    <option key={st.state} value={st.state}>
                      {st.state} ({st.regionalLanguage})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#722F45]">
                  Filter by Degree Course
                </label>
                <select
                  value={explorerSelectedCourse}
                  onChange={(e) => setExplorerSelectedCourse(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D5A3AE] text-xs font-bold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                >
                  <option value="all">All Degree Programs (BBA, B.Com, B.Sc, BA, BCA)</option>
                  <option value="bcom">B.Com (Commerce &amp; Accounting)</option>
                  <option value="bba">BBA (Business Management)</option>
                  <option value="bca">BCA (Computer Applications)</option>
                  <option value="bsc">B.Sc (Science)</option>
                  <option value="ba">BA (Arts &amp; Humanities)</option>
                  <option value="btech">B.Tech / Engineering</option>
                </select>
              </div>
            </div>

            {/* University Cards Grid */}
            <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
              {(() => {
                const filteredStates = DEGREE_STATES_28_METADATA.filter(
                  (st) => !explorerSelectedState || st.state === explorerSelectedState
                );
                const query = explorerSearchQuery.toLowerCase().trim();

                const results: Array<{ state: string; regionalLanguage: string; uni: DegreeUniversityReference }> = [];
                for (const st of filteredStates) {
                  for (const uni of st.universityReferences) {
                    if (query && !uni.name.toLowerCase().includes(query) && !st.state.toLowerCase().includes(query)) {
                      continue;
                    }
                    results.push({ state: st.state, regionalLanguage: st.regionalLanguage, uni });
                  }
                }

                if (results.length === 0) {
                  return (
                    <div className="p-8 text-center bg-white rounded-2xl border border-[#D5A3AE]/50 space-y-2">
                      <AlertCircle className="w-8 h-8 text-[#8C4057] mx-auto opacity-70" />
                      <h4 className="font-bold text-sm text-[#722F45]">No universities found matching your search</h4>
                      <p className="text-xs text-[#6C555C]">Try adjusting your state filter or search keywords.</p>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {results.map(({ state, regionalLanguage, uni }, idx) => {
                      const hasSyllabusUrl = Boolean(uni.syllabusPageUrl);
                      const hasWebsiteUrl = Boolean(uni.officialWebsite);
                      const primaryUrl = uni.syllabusPageUrl || uni.officialWebsite;

                      return (
                        <div
                          key={`${state}-${uni.name}-${idx}`}
                          className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 hover:border-[#722F45] transition-all flex flex-col justify-between space-y-3 shadow-2xs"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]">
                                {state} &bull; {regionalLanguage}
                              </span>
                              <span className="text-[10px] font-bold text-[#6C555C] bg-gray-100 px-2 py-0.5 rounded">
                                {uni.universityType || 'University'}
                              </span>
                            </div>

                            <h4 className="font-extrabold text-sm text-[#722F45] leading-snug">
                              {uni.name}
                            </h4>

                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              {['B.Com', 'BBA', 'BCA', 'B.Sc', 'BA'].map((deg) => (
                                <span
                                  key={deg}
                                  className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-[#FAF4EE] text-[#8C4057]"
                                >
                                  {deg} Syllabus
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#D5A3AE]/30 flex items-center justify-between gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              hasSyllabusUrl
                                ? 'bg-emerald-100 text-emerald-800'
                                : hasWebsiteUrl
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}>
                              {uni.syllabusStatusLabel || (hasSyllabusUrl ? 'Official Syllabus Page — Verified' : hasWebsiteUrl ? 'Official University Website — Verified' : 'Syllabus Not Available')}
                            </span>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedState(state);
                                  setSelectedUniversityName(uni.name);
                                  setIsExplorerModalOpen(false);
                                  window.scrollTo({ top: 350, behavior: 'smooth' });
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FAF4EE] hover:bg-[#E8D5C4] text-[#722F45] border border-[#D5A3AE] text-xs font-extrabold transition-colors cursor-pointer"
                                title={`Select ${uni.name} in Degree Learning Hub`}
                              >
                                <span>Select in Hub</span>
                              </button>

                              {primaryUrl ? (
                                <a
                                  href={primaryUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold transition-colors shadow-2xs cursor-pointer"
                                >
                                  <span>{hasSyllabusUrl ? 'Open Syllabus Portal' : 'Official Website'}</span>
                                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                </a>
                              ) : (
                                <span className="text-xs font-bold text-gray-500 italic px-2 py-1 bg-gray-50 rounded-lg">
                                  Syllabus Not Available
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#D5A3AE]/60">
              <span className="text-xs text-[#6C555C]">
                Showing universities across all 28 Indian states with verified academic links.
              </span>
              <button
                type="button"
                onClick={() => setIsExplorerModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5A2235] text-white text-xs font-extrabold shadow-md cursor-pointer"
              >
                Close Explorer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
