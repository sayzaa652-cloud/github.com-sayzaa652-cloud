import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Sparkles, Layers, ShieldCheck, CheckCircle2, 
  HelpCircle, Trophy, RotateCcw, ChevronRight, Copy, Check, 
  Lightbulb, ExternalLink, Flame, Zap, Award, Target, 
  Compass, PlayCircle, Eye, EyeOff, Hash, Grid, Combine,
  PieChart, GitBranch, ArrowRight, Layers3, AlertTriangle,
  FileText, Youtube, CheckSquare, ChevronDown, ChevronUp, ListOrdered,
  Monitor, Code, FileSpreadsheet, Brain, FlaskConical, MessageSquare, Shield, Globe, IndianRupee, GraduationCap, Building2,
  Activity, ZoomIn, ZoomOut, Maximize2
} from 'lucide-react';
import { ConceptVisualizationPanel } from './ConceptVisualizationPanel';
import { AdditionalSkillLessonViewer, QuizAttemptState } from './AdditionalSkillLessonViewer';
import { storageService } from '../services/storageService';
import { 
  SubjectCurriculumData, 
  ChapterLearningSuite, 
  QuizQuestion, 
  PracticeProblem,
  MiniProject,
  LearningResourceLink
} from '../data/mpcLearningHubData';
import { 
  MindMapBranch, 
  ConceptMindMapData 
} from '../data/mathMindMapData';
import {
  BoardClassLevel,
  BOARD_SELECTOR_LIST,
  getBoardConfig,
  getMindMapForBoardChapter,
  resolveBoardIdFromString
} from '../data/boardCurriculumData';
import { getAdditionalSkillsForStream } from '../data/additionalSkillsData';
import { getDegreeCatalog, DEGREE_CATALOG, resolveDegreeSkillsEntry } from '../data/degreeAdditionalSkillsData';
import { AdditionalSkillModule, StudentProfile } from '../types';
import { buildCourseModuleFromPlaylist, YouTubePlaylistCatalogData } from '../utils/youtubeCourseBuilder';
import {
  INDIAN_STATES_FOR_INTERMEDIATE,
  resolveStateFromProfileOrBoard,
  getRegionalLanguageForBoardOrState,
  extractChapterTopics,
  getTopicEnhancedMindMap,
  getTopicRealLifeUses,
  generateTopicQuiz10MCQs,
  getTopicYouTubeVideos,
  ChapterTopicItem
} from '../data/intermediateTopicEnhancer';

interface MpcCoreLearningHubProps {
  initialSubject?: 'math_1a' | 'math_1b' | 'physics_1' | 'chemistry_1';
  onLaunchAssessment?: (specialization: string, boardName?: string) => void;
  profile?: StudentProfile | null;
  syncedBoard?: string;
  syncedClassLevel?: BoardClassLevel;
  syncedStream?: string;
  syncedTab?: 'concepts' | 'mindmap' | 'visualization' | 'reallife' | 'quiz' | 'practice' | 'miniproject' | 'resources';
  initialHubMode?: 'academic' | 'additional_skills';
  initialAdditionalSkillsArea?: 'intermediate' | 'degree';
  initialDegreeKey?: string;
  initialDegreeYearIdx?: number;
  standaloneSkillsContext?: 'degree' | 'mba';
  onBack?: () => void;
  backLabel?: string;
}

function getStreamsForBoard(boardId: string): string[] {
  if (boardId.includes('Telangana') || boardId.includes('AP')) {
    return ['MPC', 'BiPC', 'MBiPC', 'MEC', 'CEC', 'HEC'];
  }
  if (boardId.includes('Maharashtra')) {
    return [
      'Science (PCM)',
      'Science (PCB)',
      'Science (PCMB)',
      'HSC Commerce (SP Track)',
      'HSC Commerce (Maths Track)',
      'HSC Arts / Humanities'
    ];
  }
  if (boardId.includes('Tamil Nadu')) {
    return [
      'Group 2503 (PCM / Computer Science)',
      'Group 2501 (Bio-Maths / PCMB)',
      'Group 2502 (Pure Science / PCB)',
      'Commerce (Group 2705 — Pol. Science)',
      'Commerce (Group 2708 — Business Maths)',
      'Arts / Humanities'
    ];
  }
  if (boardId.includes('Karnataka')) {
    return [
      'Science (PCM)',
      'Science (PCB)',
      'Science (PCMB)',
      'Commerce (HEBA)',
      'Commerce (SEBA)',
      'Commerce (CEBA)',
      'Commerce (BEBA / MEBA)',
      'Arts / Humanities (HEPS)'
    ];
  }
  if (boardId.includes('CBSE')) {
    return [
      'Science (PCM)',
      'Science (PCB)',
      'Commerce Electives (Acc, BSt, Eco)',
      'Commerce with Mathematics',
      'Humanities Electives'
    ];
  }
  if (boardId.includes('CISCE')) {
    return [
      'Science (PCM)',
      'Science (PCB)',
      'Commerce Electives (Acc, Comm, Eco)',
      'Commerce with Mathematics',
      'Humanities Electives'
    ];
  }
  if (boardId.includes('West Bengal')) {
    return [
      'Science (PCM)',
      'Science (Biological Sciences)',
      'Science (PCMB + CS)',
      'Commerce (Costing & Taxation)',
      'Commerce (Law & Auditing)',
      'Humanities / Arts'
    ];
  }
  if (boardId.includes('Kerala')) {
    return [
      'Science (PCM)',
      'Science (Biology)',
      'Science (Computer Science)',
      'Commerce (Acc, BSt, Eco)',
      'Humanities (History & Pol. Sci.)'
    ];
  }
  if (boardId.includes('Gujarat')) {
    return [
      'Science Group A (PCM)',
      'Science Group B (PCB)',
      'Science Group AB (PCMB)',
      'General Stream (Commerce & Statistics)',
      'Arts / Humanities'
    ];
  }
  if (boardId.includes('Assam')) {
    return [
      'HS Science (PCM)',
      'HS Science (PCB)',
      'HS Commerce (Finance & Banking)',
      'HS Arts / Humanities'
    ];
  }
  if (boardId.includes('Odisha')) {
    return [
      '+2 Science (PCM)',
      '+2 Science (PCB)',
      '+2 Science (CS & IT)',
      '+2 Commerce (BSM & Statistics)',
      '+2 Arts / Humanities'
    ];
  }
  if (boardId.includes('Bihar') || boardId.includes('Jharkhand')) {
    return [
      'I.Sc. (Mathematics — PCM)',
      'I.Sc. (Biology — PCB)',
      'I.Com. (Entrepreneurship & Accounts)',
      'I.A. (Humanities & Arts)'
    ];
  }
  if (boardId.includes('Punjab') || boardId.includes('Haryana') || boardId.includes('Himachal')) {
    return [
      'Non-Medical (PCM)',
      'Medical (PCB)',
      'Science (with Computer Science)',
      'Commerce (Acc, BSt, Eco)',
      'Arts / Humanities'
    ];
  }
  if (
    boardId.includes('Uttar Pradesh') ||
    boardId.includes('Rajasthan') ||
    boardId.includes('Madhya Pradesh') ||
    boardId.includes('Chhattisgarh') ||
    boardId.includes('Uttarakhand') ||
    boardId.includes('Goa') ||
    boardId.includes('Arunachal') ||
    boardId.includes('Manipur') ||
    boardId.includes('Meghalaya') ||
    boardId.includes('Mizoram') ||
    boardId.includes('Nagaland') ||
    boardId.includes('Sikkim') ||
    boardId.includes('Tripura')
  ) {
    return [
      'Science (PCM)',
      'Science (PCB)',
      'Science (PCMB)',
      'Commerce (Acc, BSt, Eco)',
      'Arts / Humanities'
    ];
  }
  return ['MPC', 'BiPC', 'Commerce'];
}

function normalizeStreamForBoard(rawStream: string | undefined, boardId: string): string {
  const allowed = getStreamsForBoard(boardId);
  if (!rawStream) return allowed[0];
  if (allowed.includes(rawStream)) return rawStream;
  const r = rawStream.toLowerCase();

  if (boardId.includes('Telangana') || boardId.includes('AP')) {
    if (r.includes('mbipc') || r.includes('pcmb')) return 'MBiPC';
    if (r.includes('bipc') || r.includes('pcb')) return 'BiPC';
    if (r.includes('mpc') || r.includes('pcm')) return 'MPC';
    if (r.includes('mec')) return 'MEC';
    if (r.includes('cec')) return 'CEC';
    if (r.includes('hec') || r.includes('humanities') || r.includes('arts')) return 'HEC';
    if (r.includes('commerce')) return 'MEC';
    return 'MPC';
  }
  if (boardId.includes('Maharashtra')) {
    if (r.includes('pcmb') || r.includes('mbipc')) return 'Science (PCMB)';
    if (r.includes('pcb') || r.includes('bipc')) return 'Science (PCB)';
    if (r.includes('pcm') || r.includes('mpc')) return 'Science (PCM)';
    if ((r.includes('commerce') || r.includes('mec')) && r.includes('math')) return 'HSC Commerce (Maths Track)';
    if (r.includes('commerce') || r.includes('secretarial') || r.includes('sp track') || r.includes('cec')) return 'HSC Commerce (SP Track)';
    if (r.includes('humanities') || r.includes('arts') || r.includes('hec')) return 'HSC Arts / Humanities';
    return 'Science (PCM)';
  }
  if (boardId.includes('Tamil Nadu')) {
    if (r.includes('2501') || r.includes('bio-math') || r.includes('pcmb') || r.includes('mbipc')) return 'Group 2501 (Bio-Maths / PCMB)';
    if (r.includes('2502') || r.includes('pure science') || r.includes('pcb') || r.includes('bipc')) return 'Group 2502 (Pure Science / PCB)';
    if (r.includes('2503') || r.includes('pcm') || r.includes('mpc')) return 'Group 2503 (PCM / Computer Science)';
    if (r.includes('2708') || ((r.includes('commerce') || r.includes('mec')) && r.includes('math'))) {
      return 'Commerce (Group 2708 — Business Maths)';
    }
    if (r.includes('2705') || r.includes('commerce') || r.includes('cec')) {
      return 'Commerce (Group 2705 — Pol. Science)';
    }
    if (r.includes('humanities') || r.includes('arts') || r.includes('hec')) return 'Arts / Humanities';
    return 'Group 2503 (PCM / Computer Science)';
  }
  if (boardId.includes('Karnataka')) {
    if (r.includes('pcmb') || r.includes('mbipc')) return 'Science (PCMB)';
    if (r.includes('pcb') || r.includes('bipc')) return 'Science (PCB)';
    if (r.includes('pcm') || r.includes('mpc')) return 'Science (PCM)';
    if (r.includes('seba') || (r.includes('commerce') && r.includes('stat'))) return 'Commerce (SEBA)';
    if (r.includes('ceba') || (r.includes('commerce') && r.includes('comp'))) return 'Commerce (CEBA)';
    if (r.includes('beba') || r.includes('meba') || ((r.includes('commerce') || r.includes('mec')) && r.includes('math'))) {
      return 'Commerce (BEBA / MEBA)';
    }
    if (r.includes('heba') || r.includes('commerce') || r.includes('cec')) return 'Commerce (HEBA)';
    if (r.includes('heps') || r.includes('humanities') || r.includes('arts') || r.includes('hec')) return 'Arts / Humanities (HEPS)';
    return 'Science (PCM)';
  }
  if (boardId.includes('CBSE')) {
    if (r.includes('pcb') || r.includes('bipc')) return 'Science (PCB)';
    if (r.includes('pcm') || r.includes('mpc')) return 'Science (PCM)';
    if ((r.includes('commerce') || r.includes('mec')) && r.includes('math')) return 'Commerce with Mathematics';
    if (r.includes('commerce') || r.includes('cec')) return 'Commerce Electives (Acc, BSt, Eco)';
    if (r.includes('humanities') || r.includes('arts') || r.includes('hec')) return 'Humanities Electives';
    return 'Science (PCM)';
  }
  if (boardId.includes('CISCE')) {
    if (r.includes('pcb') || r.includes('bipc')) return 'Science (PCB)';
    if (r.includes('pcm') || r.includes('mpc')) return 'Science (PCM)';
    if ((r.includes('commerce') || r.includes('mec')) && r.includes('math')) return 'Commerce with Mathematics';
    if (r.includes('commerce') || r.includes('cec')) return 'Commerce Electives (Acc, Comm, Eco)';
    if (r.includes('humanities') || r.includes('arts') || r.includes('hec')) return 'Humanities Electives';
    return 'Science (PCM)';
  }

  // Generic normalization across remaining 23 Indian State Boards
  if (r.includes('computer') && !r.includes('commerce') && allowed.some((a) => a.toLowerCase().includes('computer') || a.toLowerCase().includes('cs'))) {
    return allowed.find((a) => a.toLowerCase().includes('computer') || a.toLowerCase().includes('cs')) || allowed[0];
  }
  if (r.includes('pcmb') || r.includes('mbipc') || r.includes('group ab') || r.includes('2501') || r.includes('bio-math')) {
    return allowed.find((a) => a.toLowerCase().includes('pcmb') || a.toLowerCase().includes('group ab')) || allowed[0];
  }
  if (r.includes('pcb') || r.includes('bipc') || r.includes('bio') || r.includes('medical') || r.includes('2502')) {
    if (!r.includes('non-medical') && !r.includes('non_medical')) {
      return (
        allowed.find(
          (a) =>
            (a.toLowerCase().includes('pcb') || a.toLowerCase().includes('bio') || a.toLowerCase().includes('medical')) &&
            !a.toLowerCase().includes('non-medical')
        ) || allowed[0]
      );
    }
  }
  if (r.includes('commerce') || r.includes('i.com') || r.includes('mec') || r.includes('cec') || r.includes('general') || r.includes('comm')) {
    return (
      allowed.find(
        (a) =>
          a.toLowerCase().includes('commerce') ||
          a.toLowerCase().includes('i.com') ||
          a.toLowerCase().includes('general')
      ) || allowed[0]
    );
  }
  if (r.includes('humanities') || r.includes('arts') || r.includes('i.a.') || r.includes('hec') || r.includes('heps')) {
    return (
      allowed.find(
        (a) =>
          a.toLowerCase().includes('humanities') ||
          a.toLowerCase().includes('arts') ||
          a.toLowerCase().includes('i.a.')
      ) || allowed[0]
    );
  }
  return allowed[0];
}

export const MpcCoreLearningHub: React.FC<MpcCoreLearningHubProps> = ({
  initialSubject = 'math_1a',
  onLaunchAssessment,
  profile,
  syncedBoard,
  syncedClassLevel,
  syncedStream,
  syncedTab,
  initialHubMode,
  initialAdditionalSkillsArea,
  initialDegreeKey,
  initialDegreeYearIdx,
  standaloneSkillsContext,
  onBack,
  backLabel
}) => {
  const skillsModules = useMemo(() => {
    return getAdditionalSkillsForStream(profile?.streamOrGroup || profile?.specialization || 'mpc');
  }, [profile]);

  const degreeCatalog = useMemo(() => getDegreeCatalog(), []);

  const [additionalSkillsArea, setAdditionalSkillsArea] = useState<'intermediate' | 'degree'>(
    () => initialAdditionalSkillsArea || (standaloneSkillsContext ? 'degree' : 'intermediate')
  );
  const [selectedDegree, setSelectedDegree] = useState<string>(() => {
    const rawKey = initialDegreeKey || (standaloneSkillsContext === 'mba' ? 'mba' : 'bba');
    return resolveDegreeSkillsEntry(
      degreeCatalog,
      rawKey,
      `${profile?.course || ''} ${profile?.classOrDegree || ''} ${profile?.specialization || ''}`
    ).degree;
  });
  const [selectedDegreeYearIdx, setSelectedDegreeYearIdx] = useState<number>(() => {
    const rawKey = initialDegreeKey || (standaloneSkillsContext === 'mba' ? 'mba' : 'bba');
    const degEntry = resolveDegreeSkillsEntry(
      degreeCatalog,
      rawKey,
      `${profile?.course || ''} ${profile?.classOrDegree || ''} ${profile?.specialization || ''}`
    );
    const requested = initialDegreeYearIdx ?? 0;
    return Math.min(Math.max(0, requested), Math.max(0, degEntry.years.length - 1));
  });
  const [selectedDegreeSpecialization, setSelectedDegreeSpecialization] = useState<string>(() => {
    const rawSpec = (profile?.specialization || '').toLowerCase();
    const specs = ['Finance', 'Marketing', 'HR', 'Operations', 'Business Analytics'];
    return specs.find((s) => rawSpec.includes(s.toLowerCase())) || '';
  });

  const [liveSyncedPlaylists, setLiveSyncedPlaylists] = useState<
    Record<string, { data?: YouTubePlaylistCatalogData; error?: string }>
  >({});
  const [syncingPlaylistId, setSyncingPlaylistId] = useState<string | null>(null);

  const syncPlaylistFromYouTube = React.useCallback(
    async (playlistId?: string, forceRefresh = false) => {
      if (!playlistId) return;
      setSyncingPlaylistId(playlistId);
      try {
        const resp = await fetch(
          `/api/youtube/playlist?playlistId=${encodeURIComponent(playlistId)}${
            forceRefresh ? '&refresh=true' : ''
          }`
        );
        const json = await resp.json();
        if (!resp.ok || !json?.ok || !Array.isArray(json.videos) || json.videos.length === 0) {
          setLiveSyncedPlaylists((prev) => ({
            ...prev,
            [playlistId]: {
              error:
                json?.error ||
                'Unable to retrieve YouTube playlist videos right now. Please retry.',
            },
          }));
          return;
        }
        setLiveSyncedPlaylists((prev) => ({
          ...prev,
          [playlistId]: { data: json as YouTubePlaylistCatalogData },
        }));
      } catch {
        // Keep verified offline/catalog videos intact on transient network failure unless manually retried with forceRefresh
        if (forceRefresh) {
          setLiveSyncedPlaylists((prev) => ({
            ...prev,
            [playlistId]: {
              error: 'Network error while fetching YouTube playlist. Please check connection and retry.',
            },
          }));
        }
      } finally {
        setSyncingPlaylistId((prev) => (prev === playlistId ? null : prev));
      }
    },
    []
  );

  const currentDegreeCatalog = useMemo(() => {
    return degreeCatalog.find(d => d.degree === selectedDegree) || degreeCatalog[0];
  }, [degreeCatalog, selectedDegree]);

  const degreeModules = useMemo(() => {
    const yearObj = currentDegreeCatalog.years[selectedDegreeYearIdx] || currentDegreeCatalog.years[0];
    return yearObj.modules.map((mod) => {
      if (!mod.playlistId) return mod;
      const synced = liveSyncedPlaylists[mod.playlistId];
      if (!synced) return mod;
      if (synced.error) {
        return buildCourseModuleFromPlaylist(
          {
            id: mod.id,
            title: mod.title,
            category: mod.category,
            description: mod.description,
            iconName: mod.iconName,
            playlistId: mod.playlistId,
            playlistUrl: mod.playlistUrl,
          },
          null,
          synced.error
        );
      }
      if (synced.data) {
        return buildCourseModuleFromPlaylist(
          {
            id: mod.id,
            title: mod.title,
            category: mod.category,
            description: mod.description,
            iconName: mod.iconName,
            playlistId: mod.playlistId,
            playlistUrl: mod.playlistUrl,
          },
          synced.data
        );
      }
      return mod;
    });
  }, [currentDegreeCatalog, selectedDegreeYearIdx, liveSyncedPlaylists]);

  // Additional Skills State (persisted via storageService)
  const [initialSkillsProgress] = useState(() => storageService.getAdditionalSkillsProgress());
  const [selectedSkillCourseId, setSelectedSkillCourseId] = useState<string>(() => {
    const initialList = (initialAdditionalSkillsArea === 'degree' || standaloneSkillsContext) ? degreeModules : skillsModules;
    const savedCourseId = initialSkillsProgress.lastOpenedCourseId;
    if (savedCourseId && initialList.some((c) => c.id === savedCourseId)) {
      return savedCourseId;
    }
    return initialList[0]?.id || 'basic_computer_skills';
  });
  const [selectedSkillLessonId, setSelectedSkillLessonId] = useState<string>(() => {
    const initialList = (initialAdditionalSkillsArea === 'degree' || standaloneSkillsContext) ? degreeModules : skillsModules;
    const savedCourseId = initialSkillsProgress.lastOpenedCourseId;
    const savedLessonId = initialSkillsProgress.lastOpenedLessonId;
    const matchedCourse = initialList.find((c) => c.id === savedCourseId) || initialList[0];
    if (savedLessonId && matchedCourse?.lessons.some((l) => l.id === savedLessonId)) {
      return savedLessonId;
    }
    return matchedCourse?.lessons[0]?.id || 'comp_1';
  });

  const [intermediateSelectedCourseIds, setIntermediateSelectedCourseIds] = useState<string[]>(() => {
    if (initialSkillsProgress.intermediateSelectedCourseIds && initialSkillsProgress.intermediateSelectedCourseIds.length > 0) {
      return initialSkillsProgress.intermediateSelectedCourseIds;
    }
    return initialSkillsProgress.lastOpenedCourseId && skillsModules.some(c => c.id === initialSkillsProgress.lastOpenedCourseId)
      ? [initialSkillsProgress.lastOpenedCourseId]
      : skillsModules[0] ? [skillsModules[0].id] : [];
  });

  const [degreeSelectedCourseIds, setDegreeSelectedCourseIds] = useState<string[]>(() => {
    if (initialSkillsProgress.degreeSelectedCourseIds && initialSkillsProgress.degreeSelectedCourseIds.length > 0) {
      return initialSkillsProgress.degreeSelectedCourseIds;
    }
    return initialSkillsProgress.lastOpenedCourseId && degreeModules.some(c => c.id === initialSkillsProgress.lastOpenedCourseId)
      ? [initialSkillsProgress.lastOpenedCourseId]
      : degreeModules[0] ? [degreeModules[0].id] : [];
  });

  React.useEffect(() => {
    if (!selectedSkillCourseId) return;
    if (additionalSkillsArea === 'intermediate') {
      setIntermediateSelectedCourseIds(prev => {
        if (prev[0] === selectedSkillCourseId) return prev;
        return [selectedSkillCourseId, ...prev.filter(id => id !== selectedSkillCourseId)];
      });
    } else {
      setDegreeSelectedCourseIds(prev => {
        if (prev[0] === selectedSkillCourseId) return prev;
        return [selectedSkillCourseId, ...prev.filter(id => id !== selectedSkillCourseId)];
      });
    }
  }, [selectedSkillCourseId, additionalSkillsArea]);

  const activeSelectedCourseIds = additionalSkillsArea === 'intermediate' ? intermediateSelectedCourseIds : degreeSelectedCourseIds;

  const activeAdditionalSkillsModules = useMemo(() => {
    const rawModules = additionalSkillsArea === 'intermediate' ? skillsModules : degreeModules;
    if (!activeSelectedCourseIds || activeSelectedCourseIds.length === 0) return rawModules;

    const ordered: AdditionalSkillModule[] = [];
    const addedIds = new Set<string>();

    for (const id of activeSelectedCourseIds) {
      const mod = rawModules.find((c) => c.id === id);
      if (mod && !addedIds.has(mod.id)) {
        ordered.push(mod);
        addedIds.add(mod.id);
      }
    }

    for (const mod of rawModules) {
      if (!addedIds.has(mod.id)) {
        ordered.push(mod);
        addedIds.add(mod.id);
      }
    }

    return ordered;
  }, [additionalSkillsArea, skillsModules, degreeModules, activeSelectedCourseIds]);

  React.useEffect(() => {
    if (!standaloneSkillsContext && !initialHubMode && !initialAdditionalSkillsArea && !initialDegreeKey) {
      return;
    }
    const nextArea = initialAdditionalSkillsArea || (standaloneSkillsContext ? 'degree' : 'intermediate');
    const rawKey = initialDegreeKey || (standaloneSkillsContext === 'mba' ? 'mba' : 'bba');
    const degEntry = resolveDegreeSkillsEntry(
      degreeCatalog,
      rawKey,
      `${profile?.course || ''} ${profile?.classOrDegree || ''} ${profile?.specialization || ''}`
    );
    const nextDegree = degEntry.degree;
    const nextYearIdx = Math.min(Math.max(0, initialDegreeYearIdx ?? 0), Math.max(0, degEntry.years.length - 1));
    const nextModules = degEntry.years[nextYearIdx]?.modules || degEntry.years[0].modules;

    if (initialHubMode || standaloneSkillsContext) {
      setHubMode(initialHubMode || 'additional_skills');
    }
    setAdditionalSkillsArea(nextArea);
    setSelectedDegree(nextDegree);
    setSelectedDegreeYearIdx(nextYearIdx);

    if (nextArea === 'degree' && nextModules.length > 0) {
      setSelectedSkillCourseId((prev) =>
        nextModules.some((m) => m.id === prev) ? prev : nextModules[0].id
      );
      setSelectedSkillLessonId((prev) => {
        const hasPrev = nextModules.some((m) => m.lessons.some((l) => l.id === prev));
        return hasPrev ? prev : nextModules[0].lessons[0]?.id || '';
      });
    }

    if (rawKey === 'mba') {
      const rawSpec = (profile?.specialization || '').toLowerCase();
      const specs = degEntry.years[0]?.specializations || [];
      const matchedSpec = specs.find((s) => rawSpec.includes(s.toLowerCase()));
      if (matchedSpec) setSelectedDegreeSpecialization(matchedSpec);
    }
  }, [
    standaloneSkillsContext,
    initialHubMode,
    initialAdditionalSkillsArea,
    initialDegreeKey,
    initialDegreeYearIdx,
    degreeCatalog,
    profile?.course,
    profile?.classOrDegree,
    profile?.specialization
  ]);

  // Multi-State, Board, Class (11/12), Stream & Learning Mode State
  const [selectedBoard, setSelectedBoard] = useState<string>(() => {
    const resolved = resolveBoardIdFromString(syncedBoard || profile?.boardOrUniversity);
    return BOARD_SELECTOR_LIST.some((b) => b.id === resolved) ? resolved : 'Telangana Board';
  });
  const [selectedState, setSelectedState] = useState<string>(() => {
    const resolved = resolveBoardIdFromString(syncedBoard || profile?.boardOrUniversity);
    return resolveStateFromProfileOrBoard(profile?.state, resolved);
  });
  const [selectedClass, setSelectedClass] = useState<BoardClassLevel>(() => {
    if (syncedClassLevel) return syncedClassLevel;
    const rawYear = `${profile?.yearOfStudy || ''} ${profile?.classOrDegree || ''}`.toLowerCase();
    return rawYear.includes('12') || rawYear.includes('second') || rawYear.includes('2nd')
      ? 'Class 12'
      : 'Class 11';
  });
  const [selectedStream, setSelectedStream] = useState<string>(() => {
    const resolved = resolveBoardIdFromString(syncedBoard || profile?.boardOrUniversity);
    const activeBoard = BOARD_SELECTOR_LIST.some((b) => b.id === resolved) ? resolved : 'Telangana Board';
    return normalizeStreamForBoard(syncedStream || profile?.streamOrGroup || profile?.branchOrCombination, activeBoard);
  });
  const [hubMode, setHubMode] = useState<'academic' | 'additional_skills'>(
    () => initialHubMode || (standaloneSkillsContext ? 'additional_skills' : 'academic')
  );

  // Sync Learning Hub state/board/class/stream whenever saved student profile or catalog props change
  React.useEffect(() => {
    const rawBoard = syncedBoard || profile?.boardOrUniversity;
    if (!rawBoard && !syncedClassLevel && !syncedStream && !profile?.state) return;
    const resolved = rawBoard ? resolveBoardIdFromString(rawBoard) : selectedBoard;
    const nextBoard = BOARD_SELECTOR_LIST.some((b) => b.id === resolved) ? resolved : 'Telangana Board';
    const rawYear = `${profile?.yearOfStudy || ''} ${profile?.classOrDegree || ''}`.toLowerCase();
    const nextClass: BoardClassLevel =
      syncedClassLevel || (rawYear.includes('12') || rawYear.includes('second') || rawYear.includes('2nd') ? 'Class 12' : 'Class 11');
    setSelectedBoard(nextBoard);
    setSelectedState(resolveStateFromProfileOrBoard(profile?.state, nextBoard));
    setSelectedClass(nextClass);
    setSelectedStream(normalizeStreamForBoard(syncedStream || profile?.streamOrGroup || profile?.branchOrCombination, nextBoard));
    setSelectedChapterNum(1);
    setSelectedTopicId('all');
    if (syncedTab) setActiveTab(syncedTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.boardOrUniversity, profile?.state, profile?.streamOrGroup, profile?.branchOrCombination, profile?.yearOfStudy, profile?.classOrDegree, syncedBoard, syncedClassLevel, syncedStream, syncedTab]);

  const [completedSkillLessons, setCompletedSkillLessons] = useState<Record<string, boolean>>(
    () => initialSkillsProgress.completedLessons || {}
  );
  const [skillQuizStates, setSkillQuizStates] = useState<Record<string, QuizAttemptState>>(
    () => initialSkillsProgress.lessonQuizStates || {}
  );
  const [courseFinalQuizStates, setCourseFinalQuizStates] = useState<Record<string, QuizAttemptState>>(
    () => initialSkillsProgress.courseFinalQuizStates || {}
  );
  const [englishModuleViewMode, setEnglishModuleViewMode] = useState<'lesson' | 'coach'>('lesson');

  React.useEffect(() => {
    storageService.saveAdditionalSkillsProgress({
      completedLessons: completedSkillLessons,
      lessonQuizStates: skillQuizStates,
      courseFinalQuizStates,
      lastOpenedCourseId: selectedSkillCourseId,
      lastOpenedLessonId: selectedSkillLessonId,
      intermediateSelectedCourseIds,
      degreeSelectedCourseIds
    });
  }, [completedSkillLessons, skillQuizStates, courseFinalQuizStates, selectedSkillCourseId, selectedSkillLessonId, intermediateSelectedCourseIds, degreeSelectedCourseIds]);

  // Trigger live paginated YouTube sync once per playlist when inspecting a Degree skill module
  React.useEffect(() => {
    if (additionalSkillsArea !== 'degree') return;
    const currentCourse =
      degreeModules.find((c) => c.id === selectedSkillCourseId) || degreeModules[0];
    if (
      currentCourse?.playlistId &&
      !liveSyncedPlaylists[currentCourse.playlistId] &&
      syncingPlaylistId !== currentCourse.playlistId
    ) {
      void syncPlaylistFromYouTube(currentCourse.playlistId, false);
    }
  }, [
    additionalSkillsArea,
    degreeModules,
    selectedSkillCourseId,
    liveSyncedPlaylists,
    syncingPlaylistId,
    syncPlaylistFromYouTube
  ]);

  // AI English Communication Coach State
  const [englishLevel, setEnglishLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [preferredLang, setPreferredLang] = useState<string>('English');
  const [rolePlayScenario, setRolePlayScenario] = useState<string>('General Daily Conversation');
  const [coachInputText, setCoachInputText] = useState<string>('');
  const [speechSpeed, setSpeechSpeed] = useState<number>(1.0);
  const [coachMessages, setCoachMessages] = useState<Array<{
    id: string;
    sender: 'ai' | 'student';
    text: string;
    correction?: {
      original: string;
      corrected: string;
      explanation: string;
      alternatives: [string, string];
    };
    timestamp: string;
  }>>(() => {
    const saved = storageService.getMpcLearningState()?.englishCoachMessages;
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return [
      {
        id: 'msg_1',
        sender: 'ai',
        text: 'Welcome back! Yesterday you practiced introducing yourself and learned 5 new expressions with 3 grammar corrections. Let us continue today. How can I help you practice your English today?',
        timestamp: 'Today, 9:00 AM'
      }
    ];
  });

  const handleSendCoachMessage = () => {
    if (!coachInputText.trim()) return;
    const studentText = coachInputText.trim();
    setCoachInputText('');

    const studentMsg = {
      id: `msg_${Date.now()}`,
      sender: 'student' as const,
      text: studentText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    let correction: any = undefined;
    const lower = studentText.toLowerCase();
    if (lower.includes('yesterday i go') || lower.includes('mujhe kal') || lower.includes('nenu') || lower.includes('he do not') || lower.includes('i am go')) {
      correction = {
        original: studentText,
        corrected: lower.includes('yesterday i go') ? 'Yesterday I went to college.' : lower.includes('he do not') ? 'He does not know the answer.' : 'I have to go to college tomorrow.',
        explanation: preferredLang !== 'English' ? `Explanation in ${preferredLang}: Past tense requires "went" instead of "go", or third-person singular takes "does not".` : 'Grammar note: Ensure proper tense matching and subject-verb agreement.',
        alternatives: ['I planned to visit college yesterday.', 'Yesterday, I visited the campus.']
      };
    }

    const aiReplyText = correction
      ? `Your English sentence was: "${correction.original}". The corrected sentence is: "${correction.corrected}". Let us practice saying it again!`
      : `That is a wonderful and grammatically correct sentence! Another natural way to express this is: "I completely agree with that perspective." How would you like to expand on this topic?`;

    const aiMsg = {
      id: `msg_ai_${Date.now()}`,
      sender: 'ai' as const,
      text: aiReplyText,
      correction,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...coachMessages, studentMsg, aiMsg];
    setCoachMessages(updated);
    storageService.saveMpcLearningState({
      englishCoachMessages: updated,
      quizScores
    });

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(aiReplyText);
      utt.rate = speechSpeed;
      window.speechSynthesis.speak(utt);
    }
  };

  // Navigation State
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(() => {
    const initBoard = resolveBoardIdFromString(syncedBoard || profile?.boardOrUniversity);
    const rawYear = `${profile?.yearOfStudy || ''} ${profile?.classOrDegree || ''}`.toLowerCase();
    const initClass: BoardClassLevel =
      syncedClassLevel || (rawYear.includes('12') || rawYear.includes('second') || rawYear.includes('2nd') ? 'Class 12' : 'Class 11');
    if (initBoard === 'Telangana Board' && initClass === 'Class 11') return initialSubject;
    return getBoardConfig(initBoard, initClass).subjects[0]?.subjectId || '';
  });
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<
    'concepts' | 'mindmap' | 'visualization' | 'reallife' | 'quiz' | 'practice' | 'miniproject' | 'resources'
  >(syncedTab || 'concepts');
  const [mindMapViewMode, setMindMapViewMode] = useState<'radial' | 'hierarchy'>('radial');
  const [mindMapZoom, setMindMapZoom] = useState<number>(1);
  const [expandAllMindMapSubtopics, setExpandAllMindMapSubtopics] = useState<boolean>(true);
  const chapterTabsRef = React.useRef<HTMLDivElement | null>(null);

  // Quiz Game State
  const [quizDifficultyFilter, setQuizDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Challenging'>('All');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizExplanations, setShowQuizExplanations] = useState<Record<string, boolean>>({});
  const [quizScores, setQuizScores] = useState<Record<string, number>>(() => {
    return storageService.getMpcLearningState()?.quizScores || {};
  });

  // Practice Zone State: Hint and Explanation Toggles
  const [activeHints, setActiveHints] = useState<Record<string, boolean>>({});
  const [activeExplanations, setActiveExplanations] = useState<Record<string, boolean>>({});

  // Mind Map State
  const [activeBranchId, setActiveBranchId] = useState<string>('ch1_b1');

  // Copy Formula State & Inline Confirm Reset State
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmEnglishReset, setConfirmEnglishReset] = useState<boolean>(false);

  // Learning Resources Language Filter State
  const [resourceLangFilter, setResourceLangFilter] = useState<string>('All');

  const handleCopyText = (text: string, id: string) => {
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Switch State & optionally align default State Board
  const handleSelectState = (stateId: string) => {
    setSelectedState(stateId);
    const stateOpt = INDIAN_STATES_FOR_INTERMEDIATE.find(s => s.id === stateId);
    if (stateOpt && stateId !== 'All States / National') {
      handleSelectBoard(stateOpt.defaultBoardId, true);
    }
  };

  // Switch Educational Board strictly without falling back to another board's syllabus
  const handleSelectBoard = (boardId: string, preserveState = false) => {
    setSelectedBoard(boardId);
    if (!preserveState) {
      setSelectedState(resolveStateFromProfileOrBoard(undefined, boardId));
    }
    const defaultStream = getStreamsForBoard(boardId)[0];
    setSelectedStream(defaultStream);
    const nextConfig = getBoardConfig(boardId, selectedClass);
    setSelectedSubjectId(nextConfig.subjects[0]?.subjectId || '');
    setSelectedChapterNum(1);
    setSelectedTopicId('all');
    setResourceLangFilter('All');
    setQuizDifficultyFilter('All');
    setSelectedAnswers({});
    setShowQuizExplanations({});
    setActiveHints({});
    setActiveExplanations({});
  };

  // Switch Class 11 / Class 12 strictly within the active board
  const handleSelectClass = (cls: BoardClassLevel) => {
    const currentConfig = getBoardConfig(selectedBoard, selectedClass);
    const currentTitle = currentConfig.subjects.find(s => s.subjectId === selectedSubjectId)?.subjectTitle;
    setSelectedClass(cls);
    const nextConfig = getBoardConfig(selectedBoard, cls);
    const matchingSubject = currentTitle
      ? nextConfig.subjects.find(s => s.subjectTitle.toLowerCase() === currentTitle.toLowerCase())
      : undefined;
    setSelectedSubjectId(matchingSubject?.subjectId || nextConfig.subjects[0]?.subjectId || '');
    setSelectedChapterNum(1);
    setSelectedTopicId('all');
    setQuizDifficultyFilter('All');
    setSelectedAnswers({});
    setShowQuizExplanations({});
    setActiveHints({});
    setActiveExplanations({});
  };

  // Active Board Config & Available Streams
  const boardConfig = useMemo(() => getBoardConfig(selectedBoard, selectedClass), [selectedBoard, selectedClass]);

  const availableStreamsForBoard = useMemo(() => {
    return getStreamsForBoard(selectedBoard);
  }, [selectedBoard]);

  const boardSubjects = useMemo(() => {
    const rawSubjects = boardConfig.subjects;
    if (rawSubjects.length === 0) return [];
    const s = selectedStream.toLowerCase();
    const isCoreScienceMath = (title: string) =>
      title.includes('math') &&
      !title.includes('business') &&
      !title.includes('commerce') &&
      !title.includes('basic');

    let filtered: SubjectCurriculumData[] = rawSubjects;

    if (s.includes('pcmb') || s.includes('mbipc') || s.includes('group ab') || s.includes('2501') || s.includes('bio-math')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return (
          isCoreScienceMath(title) ||
          title.includes('phys') ||
          title.includes('chem') ||
          title.includes('bio') ||
          title.includes('botany') ||
          title.includes('zoology') ||
          (s.includes('cs') && title.includes('computer'))
        );
      });
    } else if (s.includes('2503') || ((s.includes('computer science') || s.includes('cs & it')) && !s.includes('commerce') && !s.includes('ceba'))) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return isCoreScienceMath(title) || title.includes('phys') || title.includes('chem') || title.includes('computer');
      });
    } else if (s.includes('mpc') || s.includes('pcm') || s.includes('group a') || s.includes('non-medical') || s.includes('maths group')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return isCoreScienceMath(title) || title.includes('phys') || title.includes('chem');
      });
    } else if (s.includes('pcb') || s.includes('bipc') || s.includes('group b') || s.includes('2502') || s.includes('pure science') || s.includes('biology') || s.includes('biological') || (s.includes('medical') && !s.includes('non-medical'))) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('phys') || title.includes('chem') || title.includes('bio') || title.includes('botany') || title.includes('zoology');
      });
    } else if (s.includes('costing')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('business') || title.includes('econ') || title.includes('costing');
      });
    } else if (s.includes('law & auditing')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('business') || title.includes('econ') || title.includes('commercial law');
      });
    } else if (s.includes('finance')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('business') || title.includes('econ') || title.includes('finance');
      });
    } else if (s.includes('entrepreneurship')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('business') || title.includes('econ') || title.includes('entrepreneurship');
      });
    } else if (s.includes('statistics') && (s.includes('commerce') || s.includes('general'))) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('commerce') || title.includes('business') || title.includes('econ') || title.includes('stat');
      });
    } else if (s.includes('heba')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('history') || title.includes('econ') || title.includes('business studies') || title.includes('account');
      });
    } else if (s.includes('seba')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title === 'statistics' || title.includes('econ') || title.includes('business studies') || title.includes('account');
      });
    } else if (s.includes('ceba')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('computer') || title.includes('econ') || title.includes('business studies') || title.includes('account');
      });
    } else if (s.includes('beba') || s.includes('meba')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('basic math') || title.includes('econ') || title.includes('business studies') || title.includes('account');
      });
    } else if (s.includes('2705')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('commerce') || title.includes('econ') || title.includes('political');
      });
    } else if (s.includes('2708')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('commerce') || title.includes('econ') || title.includes('business math');
      });
    } else if (s.includes('sp track')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('book-keeping') || title.includes('econ') || title.includes('organisation') || title.includes('secretarial');
      });
    } else if (s.includes('maths track')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('book-keeping') || title.includes('econ') || title.includes('organisation') || (title.includes('math') && title.includes('commerce'));
      });
    } else if (s.includes('commerce with math')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return isCoreScienceMath(title) || title.includes('account') || title.includes('business studies') || title.includes('commerce') || title.includes('econ');
      });
    } else if (s.includes('commerce electives')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return title.includes('account') || title.includes('business studies') || title.includes('commerce') || title.includes('econ');
      });
    } else if (s === 'cec' || s.includes('cec —') || s.includes('civics')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return (
          title.includes('civic') ||
          title.includes('political') ||
          title.includes('econ') ||
          title.includes('account') ||
          title.includes('commerce')
        );
      });
    } else if (s === 'mec' || s.includes('mec —') || s.includes('commerce') || s.includes('i.com')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return (
          (s.includes('mec') && isCoreScienceMath(title)) ||
          title.includes('econ') ||
          title.includes('account') ||
          title.includes('commerce') ||
          title.includes('business') ||
          title.includes('entrepreneurship')
        );
      });
    } else if (s.includes('hec') || s.includes('heps') || s.includes('humanities') || s.includes('arts') || s.includes('i.a.')) {
      filtered = rawSubjects.filter(sub => {
        const title = sub.subjectTitle.toLowerCase();
        return (
          !title.includes('commerce') &&
          !title.includes('business') &&
          (title.includes('history') || title.includes('econ') || title.includes('civic') || title.includes('political') || title.includes('sociol') || title.includes('geog'))
        );
      });
    }

    return filtered.length > 0 ? filtered : rawSubjects;
  }, [boardConfig.subjects, selectedStream]);

  // Keep selectedSubjectId synced to active stream's subjects
  React.useEffect(() => {
    if (boardSubjects.length > 0 && !boardSubjects.some(s => s.subjectId === selectedSubjectId)) {
      setSelectedSubjectId(boardSubjects[0].subjectId);
      setSelectedChapterNum(1);
    }
  }, [boardSubjects, selectedSubjectId]);

  // Current Subject (null when board curriculum is unavailable)
  const currentSubject: SubjectCurriculumData | null = useMemo(() => {
    if (!boardConfig.isAvailable || boardSubjects.length === 0) return null;
    return boardSubjects.find(s => s.subjectId === selectedSubjectId) || boardSubjects[0] || null;
  }, [boardConfig.isAvailable, boardSubjects, selectedSubjectId]);

  // Current Chapter (null when board curriculum is unavailable)
  const currentChapter: ChapterLearningSuite | null = useMemo(() => {
    if (!currentSubject || currentSubject.chapters.length === 0) return null;
    return (
      currentSubject.chapters.find(c => c.chapterNumber === selectedChapterNum) ||
      currentSubject.chapters[0] ||
      null
    );
  }, [currentSubject, selectedChapterNum]);

  // Current Chapter Topics (extracted per board/class/subject/chapter)
  const chapterTopics: ChapterTopicItem[] = useMemo(() => {
    if (!currentChapter || !currentSubject) return [];
    return extractChapterTopics(currentChapter, currentSubject.subjectTitle, boardConfig.shortName, selectedClass);
  }, [currentChapter, currentSubject, boardConfig.shortName, selectedClass]);

  const activeTopic: ChapterTopicItem | null = useMemo(() => {
    if (selectedTopicId === 'all') return null;
    return chapterTopics.find(t => t.id === selectedTopicId) || null;
  }, [chapterTopics, selectedTopicId]);

  // Keep selectedTopicId synced to current chapter
  React.useEffect(() => {
    if (selectedTopicId !== 'all' && !chapterTopics.some(t => t.id === selectedTopicId)) {
      setSelectedTopicId('all');
    }
  }, [chapterTopics, selectedTopicId]);

  // Concept Notes Table of Contents / Expandable state
  const [expandedNotes, setExpandedNotes] = useState<string[]>([]);

  React.useEffect(() => {
    if (currentChapter && currentChapter.conceptNotes) {
      setExpandedNotes(currentChapter.conceptNotes.map(n => n.id));
    } else {
      setExpandedNotes([]);
    }
  }, [selectedBoard, selectedClass, selectedChapterNum, selectedSubjectId, currentChapter]);

  const toggleNoteExpand = (noteId: string) => {
    setExpandedNotes(prev =>
      prev.includes(noteId) ? prev.filter(id => id !== noteId) : [...prev, noteId]
    );
  };

  // Base & Enhanced Mind Map strictly for selected state, board, class, stream, subject, chapter & topic
  const baseMindMap = useMemo(() => {
    if (!boardConfig.isAvailable || !currentSubject) return null;
    return getMindMapForBoardChapter(selectedBoard, currentSubject, selectedChapterNum, selectedClass);
  }, [boardConfig.isAvailable, selectedBoard, selectedClass, currentSubject, selectedChapterNum]);

  const currentMindMap = useMemo(() => {
    if (!boardConfig.isAvailable || !currentSubject || !currentChapter) return null;
    return getTopicEnhancedMindMap(
      baseMindMap,
      currentSubject,
      currentChapter,
      chapterTopics,
      activeTopic,
      boardConfig.shortName,
      selectedClass,
      selectedStream
    );
  }, [boardConfig.isAvailable, boardConfig.shortName, currentSubject, currentChapter, baseMindMap, chapterTopics, activeTopic, selectedClass, selectedStream]);

  // Active Branch in Mind Map
  const activeBranch = useMemo(() => {
    if (!currentMindMap) return null;
    return currentMindMap.branches.find(b => b.id === activeBranchId) || currentMindMap.branches[0];
  }, [currentMindMap, activeBranchId]);

  // Reset active branch when board, class, chapter, topic or subject changes
  React.useEffect(() => {
    if (currentMindMap && currentMindMap.branches.length > 0) {
      setActiveBranchId(currentMindMap.branches[0].id);
    }
  }, [selectedBoard, selectedClass, selectedChapterNum, selectedSubjectId, selectedTopicId, currentMindMap]);

  // Enhanced Real-Life Usage for active subject, chapter & topic
  const enhancedRealLifeUses = useMemo(() => {
    if (!currentSubject || !currentChapter) return [];
    return getTopicRealLifeUses(currentSubject.subjectTitle, currentChapter, activeTopic, boardConfig.shortName, selectedClass);
  }, [currentSubject, currentChapter, activeTopic, boardConfig.shortName, selectedClass]);

  // Guaranteed 10-MCQ Topic-Based Quiz aligned to active State/Board, Class, Stream, Subject, Chapter & Topic
  const topicQuiz10MCQs = useMemo(() => {
    if (!currentSubject || !currentChapter) return [];
    return generateTopicQuiz10MCQs(
      selectedBoard,
      boardConfig.shortName,
      selectedClass,
      selectedStream,
      currentSubject,
      currentChapter,
      activeTopic,
      chapterTopics
    );
  }, [selectedBoard, boardConfig.shortName, selectedClass, selectedStream, currentSubject, currentChapter, activeTopic, chapterTopics]);

  // Curated Related YouTube Video Links for active State, Board, Class, Stream, Subject, Chapter & Topic
  const topicYouTubeVideos = useMemo(() => {
    if (!currentSubject || !currentChapter) return [];
    return getTopicYouTubeVideos(
      selectedState,
      selectedBoard,
      boardConfig.shortName,
      selectedClass,
      selectedStream,
      currentSubject.subjectTitle,
      currentChapter,
      activeTopic
    );
  }, [selectedState, selectedBoard, boardConfig.shortName, selectedClass, selectedStream, currentSubject, currentChapter, activeTopic]);

  const activeRegionalLanguage = useMemo(
    () => getRegionalLanguageForBoardOrState(selectedState, selectedBoard),
    [selectedState, selectedBoard]
  );

  // Color theme definitions for mind map branches
  const COLOR_THEMES: Record<MindMapBranch['colorTheme'], {
    nodeBg: string;
    nodeBorder: string;
    badgeBg: string;
    stroke: string;
    text: string;
    lightBg: string;
    gradient: string;
  }> = {
    amber: {
      nodeBg: 'bg-[#FEF3C7]',
      nodeBorder: 'border-[#F59E0B]',
      badgeBg: 'bg-[#F59E0B]/20 text-[#78350F]',
      stroke: '#F59E0B',
      text: 'text-[#78350F]',
      lightBg: 'bg-[#FFFBEB]',
      gradient: 'from-[#F59E0B] to-[#D97706]'
    },
    emerald: {
      nodeBg: 'bg-[#D1FAE5]',
      nodeBorder: 'border-[#10B981]',
      badgeBg: 'bg-[#10B981]/20 text-[#065F46]',
      stroke: '#10B981',
      text: 'text-[#065F46]',
      lightBg: 'bg-[#ECFDF5]',
      gradient: 'from-[#10B981] to-[#059669]'
    },
    sky: {
      nodeBg: 'bg-[#E0F2FE]',
      nodeBorder: 'border-[#0EA5E9]',
      badgeBg: 'bg-[#0EA5E9]/20 text-[#075985]',
      stroke: '#0EA5E9',
      text: 'text-[#075985]',
      lightBg: 'bg-[#F0F9FF]',
      gradient: 'from-[#0EA5E9] to-[#0284C7]'
    },
    purple: {
      nodeBg: 'bg-[#F3E8FF]',
      nodeBorder: 'border-[#A855F7]',
      badgeBg: 'bg-[#A855F7]/20 text-[#581C87]',
      stroke: '#A855F7',
      text: 'text-[#581C87]',
      lightBg: 'bg-[#FAF5FF]',
      gradient: 'from-[#A855F7] to-[#7E22CE]'
    },
    rose: {
      nodeBg: 'bg-[#FFE4E6]',
      nodeBorder: 'border-[#F43F5E]',
      badgeBg: 'bg-[#F43F5E]/20 text-[#881337]',
      stroke: '#F43F5E',
      text: 'text-[#881337]',
      lightBg: 'bg-[#FFF1F2]',
      gradient: 'from-[#F43F5E] to-[#BE123C]'
    },
    indigo: {
      nodeBg: 'bg-[#E0E7FF]',
      nodeBorder: 'border-[#6366F1]',
      badgeBg: 'bg-[#6366F1]/20 text-[#3730A3]',
      stroke: '#6366F1',
      text: 'text-[#3730A3]',
      lightBg: 'bg-[#EEF2FF]',
      gradient: 'from-[#6366F1] to-[#4338CA]'
    },
    teal: {
      nodeBg: 'bg-[#CCFBF1]',
      nodeBorder: 'border-[#14B8A6]',
      badgeBg: 'bg-[#14B8A6]/20 text-[#134E4A]',
      stroke: '#14B8A6',
      text: 'text-[#134E4A]',
      lightBg: 'bg-[#F0FDF4]',
      gradient: 'from-[#14B8A6] to-[#0D9488]'
    },
    coral: {
      nodeBg: 'bg-[#FFEDD5]',
      nodeBorder: 'border-[#F97316]',
      badgeBg: 'bg-[#F97316]/20 text-[#7C2D12]',
      stroke: '#F97316',
      text: 'text-[#7C2D12]',
      lightBg: 'bg-[#FFF7ED]',
      gradient: 'from-[#F97316] to-[#EA580C]'
    }
  };

  const renderIconByName = (name: string, className = "w-4 h-4") => {
    switch (name) {
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Hash': return <Hash className={className} />;
      case 'Grid': return <Grid className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Combine': return <Combine className={className} />;
      case 'PieChart': return <PieChart className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Monitor': return <Monitor className={className} />;
      case 'Code': return <Code className={className} />;
      case 'FileSpreadsheet': return <FileSpreadsheet className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'FlaskConical': return <FlaskConical className={className} />;
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'Globe': return <Globe className={className} />;
      case 'IndianRupee': return <IndianRupee className={className} />;
      default: return <Lightbulb className={className} />;
    }
  };

  // Filtered Quiz Questions (Always 10 MCQs when Filter = 'All')
  const filteredQuizQuestions = useMemo(() => {
    if (quizDifficultyFilter === 'All') return topicQuiz10MCQs;
    return topicQuiz10MCQs.filter(q => q.difficulty === quizDifficultyFilter);
  }, [topicQuiz10MCQs, quizDifficultyFilter]);

  const quizScoreKey = `${selectedBoard}_${selectedClass}_${selectedSubjectId}_ch${selectedChapterNum}_${selectedTopicId}`;

  // Quiz Score Calculation
  const currentChapterQuizScore = useMemo(() => {
    return quizScores[quizScoreKey] || 0;
  }, [quizScores, quizScoreKey]);

  const answeredQuizCount = useMemo(() => {
    return topicQuiz10MCQs.reduce((cnt, q) => cnt + (selectedAnswers[q.id] !== undefined ? 1 : 0), 0);
  }, [topicQuiz10MCQs, selectedAnswers]);

  // Handle Option Select in Quiz
  const handleSelectQuizOption = (qId: string, optionIndex: number, _correctIndex: number) => {
    const nextAnswers = { ...selectedAnswers, [qId]: optionIndex };
    setSelectedAnswers(nextAnswers);
    setShowQuizExplanations(prev => ({ ...prev, [qId]: true }));

    const exactScore = topicQuiz10MCQs.reduce(
      (sum, q) => sum + (nextAnswers[q.id] === q.correctAnswerIndex ? 1 : 0),
      0
    );
    const updatedScores = { ...quizScores, [quizScoreKey]: exactScore };
    setQuizScores(updatedScores);
    storageService.saveMpcLearningState({
      englishCoachMessages: coachMessages,
      quizScores: updatedScores
    });
  };

  // Reset Chapter / Topic Quiz
  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setShowQuizExplanations({});
    const updatedScores = { ...quizScores, [quizScoreKey]: 0 };
    setQuizScores(updatedScores);
    storageService.saveMpcLearningState({
      englishCoachMessages: coachMessages,
      quizScores: updatedScores
    });
  };

  return (
    <div className="space-y-6">

      {/* Standalone Back Navigation Bar when opened from Degree / MBA Dashboard */}
      {standaloneSkillsContext && onBack && (
        <div className="p-4 rounded-2xl bg-[#722F45] text-white flex flex-wrap items-center justify-between gap-3 shadow-md">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-[#722F45] hover:bg-[#FAF4EE] text-xs font-extrabold transition-colors cursor-pointer shadow-xs"
          >
            <span>&larr; {backLabel || 'Back to Previous Dashboard'}</span>
          </button>
          <span className="text-xs font-bold text-[#E8D5C4]">
            {standaloneSkillsContext === 'mba'
              ? 'Degree & MBA Additional Skills • MBA Executive Track'
              : `Degree Additional Skills • ${currentDegreeCatalog.degreeLabel}`}
          </span>
        </div>
      )}

      {/* MULTI-STATE, BOARD & CLASS SELECTOR BAR (Hidden when opened directly in standalone Degree/MBA mode) */}
      {!standaloneSkillsContext && (
      <>
      <div className="p-4 rounded-2xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 space-y-3 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#722F45]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
              Select State, Educational Board &amp; Class:
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              aria-label="Select Indian State"
              value={selectedState}
              onChange={(e) => handleSelectState(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-[#D5A3AE] bg-white text-xs font-bold text-[#722F45] focus:outline-none focus:ring-2 focus:ring-[#722F45] cursor-pointer"
            >
              {INDIAN_STATES_FOR_INTERMEDIATE.map((st) => (
                <option key={st.id} value={st.id}>
                  State: {st.label}
                </option>
              ))}
            </select>

            {(['Class 11', 'Class 12'] as BoardClassLevel[]).map((cls) => {
              const isActiveClass = selectedClass === cls;
              return (
                <button
                  key={cls}
                  onClick={() => handleSelectClass(cls)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
                    isActiveClass
                      ? 'bg-[#722F45] text-amber-300 border-[#722F45] shadow-xs'
                      : 'bg-white text-[#722F45] border-[#D5A3AE] hover:bg-[#D5A3AE]/20'
                  }`}
                >
                  {cls}
                </button>
              );
            })}
            <span className="text-xs font-bold text-[#8C4057] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
              {boardConfig.classLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {BOARD_SELECTOR_LIST.map(board => {
            const isSelected = selectedBoard === board.id;
            const clsAvailability = board.classes[selectedClass]?.isAvailable;
            return (
              <button
                key={board.id}
                onClick={() => handleSelectBoard(board.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-sm'
                    : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45] hover:bg-[#FAF4EE]'
                }`}
              >
                <span>{board.label}</span>
                {isSelected ? (
                  <span className="text-[10px] bg-amber-300 text-amber-950 font-black px-1.5 py-0.5 rounded-md">
                    Active
                  </span>
                ) : (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-md ${
                    clsAvailability
                      ? 'text-emerald-800 bg-emerald-100'
                      : 'text-amber-900 bg-amber-100/80'
                  }`}>
                    {clsAvailability ? board.badge : 'Source Needed'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {boardConfig.isAvailable ? (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start sm:items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong>Verified Syllabus:</strong> {boardConfig.shortName} &bull; {boardConfig.classLabel} &bull; <strong>Academic Year:</strong> {boardConfig.academicYear}
              </span>
            </div>
            <a
              href={boardConfig.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-emerald-800 hover:underline shrink-0"
            >
              <span>Official Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start sm:items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong>{boardConfig.label} ({boardConfig.classLabel}):</strong> Official syllabus PDF could not be retrieved/verified from the source portal yet.
              </span>
            </div>
            <a
              href={boardConfig.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-amber-900 hover:underline shrink-0"
            >
              <span>Official Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* STREAM SELECTION BAR */}
      <div className="p-4 rounded-2xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 space-y-2.5 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#722F45]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#722F45]">
              Select Stream / Elective Combination:
            </span>
          </div>
          <span className="text-xs font-bold text-[#8C4057] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
            {selectedStream}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {availableStreamsForBoard.map(stream => {
            const isSelected = selectedStream === stream;
            return (
              <button
                key={stream}
                onClick={() => {
                  setSelectedStream(stream);
                  setSelectedChapterNum(1);
                  setSelectedAnswers({});
                  setShowQuizExplanations({});
                  setActiveHints({});
                  setActiveExplanations({});
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#722F45] text-amber-300 border-[#722F45] shadow-xs'
                    : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45] hover:bg-[#FAF4EE]'
                }`}
              >
                {stream}
              </button>
            );
          })}
        </div>
      </div>

      {/* HUB MODE TOGGLE: ACADEMIC CURRICULUM VS ADDITIONAL SKILLS */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60">
        <button
          onClick={() => setHubMode('academic')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            hubMode === 'academic'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#5A454C] hover:bg-[#D5A3AE]/20'
          }`}
        >
          <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{boardConfig.syllabusTabLabel}</span>
        </button>

        <button
          onClick={() => setHubMode('additional_skills')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            hubMode === 'additional_skills'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#5A454C] hover:bg-[#D5A3AE]/20'
          }`}
        >
          <GraduationCap className="w-4 h-4 text-amber-300 shrink-0" />
          <span>Additional Skills – Beyond the Textbook (8 Courses)</span>
        </button>
      </div>
      </>
      )}

      {hubMode === 'additional_skills' ? (
        /* =====================================================================
           ADDITIONAL SKILLS – BEYOND THE TEXTBOOK VIEW
           ===================================================================== */
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-linear-to-r from-[#FAF4EE] via-[#FFF9F2] to-[#FAF4EE] border-2 border-[#D5A3AE]/70 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
              Beyond the Textbook • Practical Skills & AI Readiness
            </span>
            <h3 className="text-2xl font-extrabold text-[#722F45]">
              {standaloneSkillsContext === 'mba'
                ? 'Degree & MBA Additional Skills Track'
                : standaloneSkillsContext === 'degree'
                ? 'Degree Additional Skills — Practical Career & Tech Mastery'
                : 'Practical Non-Academic Courses & Higher Education Skill Tracks'}
            </h3>
            <p className="text-xs sm:text-sm text-[#5A454C] leading-relaxed">
              Master practical coding, data spreadsheets, AI prompt engineering, business analytics, financial modeling, accounting, and professional readiness!
            </p>
          </div>

          {/* Sub-Toggle: Intermediate vs Degree & MBA Additional Skills (preserved for Intermediate hub; hidden in standalone Degree/MBA mode) */}
          {!standaloneSkillsContext && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 shadow-xs">
            <button
              type="button"
              onClick={() => {
                setAdditionalSkillsArea('intermediate');
                setSelectedSkillCourseId(skillsModules[0]?.id || 'basic_computer_skills');
                setSelectedSkillLessonId(skillsModules[0]?.lessons[0]?.id || 'comp_1');
              }}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                additionalSkillsArea === 'intermediate'
                  ? 'bg-[#722F45] text-white shadow-md'
                  : 'text-[#5A454C] hover:bg-[#FAF4EE]'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-amber-300" />
              <span>Intermediate Additional Skills (Class 11 & 12)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAdditionalSkillsArea('degree');
                setSelectedDegree('bba');
                setSelectedDegreeYearIdx(0);
                const firstMod = DEGREE_CATALOG[0].years[0].modules[0];
                setSelectedSkillCourseId(firstMod.id);
                setSelectedSkillLessonId(firstMod.lessons[0]?.id || '');
              }}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                additionalSkillsArea === 'degree'
                  ? 'bg-[#722F45] text-white shadow-md'
                  : 'text-[#5A454C] hover:bg-[#FAF4EE]'
              }`}
            >
              <Building2 className="w-4 h-4 text-amber-300" />
              <span>Degree & MBA Additional Skills (BBA, B.Com, BCA, BA, B.Sc, MBA)</span>
            </button>
          </div>
          )}

          {/* Degree & MBA Selector Panel (Visible only when 'degree' area is selected) */}
          {additionalSkillsArea === 'degree' && (
            <div className="p-5 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 space-y-4 shadow-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#722F45]" />
                  Select Degree Program:
                </span>
                <span className="text-xs font-bold text-[#8C4057] bg-white px-3 py-1 rounded-full border border-[#D5A3AE]">
                  {currentDegreeCatalog.degreeLabel}
                </span>
              </div>

              {/* Degree Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {degreeCatalog.map(deg => {
                  const isSelected = selectedDegree === deg.degree;
                  return (
                    <button
                      key={deg.degree}
                      onClick={() => {
                        setSelectedDegree(deg.degree);
                        setSelectedDegreeYearIdx(0);
                        setSelectedDegreeSpecialization('');
                        const firstMod = deg.years[0].modules[0];
                        setSelectedSkillCourseId(firstMod.id);
                        setSelectedSkillLessonId(firstMod.lessons[0]?.id || '');
                      }}
                      className={`p-3 rounded-2xl text-xs font-extrabold transition-all cursor-pointer border text-center flex flex-col items-center justify-center gap-1 ${
                        isSelected
                          ? 'bg-[#722F45] text-white border-[#722F45] shadow-md'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#FAF4EE]'
                      }`}
                    >
                      <span className="uppercase tracking-wider">{deg.degree.replace('_', ' ')}</span>
                      <span className={`text-[9px] font-semibold truncate max-w-full ${isSelected ? 'text-amber-200' : 'text-[#6C555C]'}`}>
                        {deg.degreeLabel.replace(/^\d+\.\s*/, '').split('(')[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Academic Year Selector for Active Degree */}
              <div className="pt-3 border-t border-[#D5A3AE]/40 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#722F45] block">
                  Select Academic Year / Track:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {currentDegreeCatalog.years.map((yr, yIdx) => {
                    const isSelected = selectedDegreeYearIdx === yIdx;
                    return (
                      <button
                        key={yIdx}
                        onClick={() => {
                          setSelectedDegreeYearIdx(yIdx);
                          const firstMod = yr.modules[0];
                          if (firstMod) {
                            setSelectedSkillCourseId(firstMod.id);
                            setSelectedSkillLessonId(firstMod.lessons[0]?.id || '');
                          }
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#722F45] text-amber-300 border-[#722F45] shadow-xs'
                            : 'bg-white text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#FAF4EE]'
                        }`}
                      >
                        {yr.yearLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Specialization pills if present */}
                {currentDegreeCatalog.years[selectedDegreeYearIdx]?.specializations && (
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-[#722F45]">Specialization Track:</span>
                    {currentDegreeCatalog.years[selectedDegreeYearIdx].specializations!.map(spec => (
                      <button
                        key={spec}
                        onClick={() => setSelectedDegreeSpecialization(spec)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                          selectedDegreeSpecialization === spec
                            ? 'bg-amber-600 text-white border-amber-700'
                            : 'bg-white text-[#722F45] border-[#D5A3AE]/60'
                        }`}
                      >
                        {spec}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Official Software Resources Section */}
              <div className="pt-4 border-t border-[#D5A3AE]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
                    <Monitor className="w-4 h-4 text-[#722F45]" />
                    Official Software &amp; Tool Resources (Free Student Editions / Downloads)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {[
                    { name: 'Microsoft Excel / Office 365', use: 'Spreadsheets, financial modeling & data analysis.', url: 'https://products.office.com/excel' },
                    { name: 'Power BI Desktop', use: 'Interactive executive dashboards & business intelligence.', url: 'https://powerbi.microsoft.com' },
                    { name: 'Python & Anaconda', use: 'Programming, data science & machine learning.', url: 'https://www.python.org' },
                    { name: 'Visual Studio Code', use: 'Code editor for Python, SQL & web development.', url: 'https://code.visualstudio.com' },
                    { name: 'Git & GitHub', use: 'Version control, code repositories & collaboration.', url: 'https://github.com' },
                    { name: 'Tally Prime', use: 'Enterprise accounting, GST & inventory management.', url: 'https://tallysolutions.com' },
                    { name: 'IBM SPSS Statistics', use: 'Statistical data analysis for social sciences & research.', url: 'https://www.ibm.com/products/spss-statistics' }
                  ].map((tool, tIdx) => (
                    <a
                      key={tIdx}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-2xl bg-white border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all space-y-1.5 block group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <strong className="text-[#722F45] font-extrabold group-hover:underline">{tool.name}</strong>
                        <ExternalLink className="w-3.5 h-3.5 text-[#722F45] shrink-0" />
                      </div>
                      <p className="text-[#5A454C] leading-snug">{tool.use}</p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Course Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeAdditionalSkillsModules.map(course => {
              const isSelected = selectedSkillCourseId === course.id;
              const completedCount = course.lessons.filter(l => completedSkillLessons[l.id]).length;
              const isUnavailable = Boolean(course.loadError) || course.lessons.length === 0;
              return (
                <button
                  key={course.id}
                  onClick={() => {
                    setSelectedSkillCourseId(course.id);
                    setSelectedSkillLessonId(course.lessons[0]?.id || '');
                  }}
                  className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'bg-[#722F45] text-white border-[#722F45] shadow-md ring-2 ring-[#722F45]/30'
                      : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45] hover:bg-[#D5A3AE]/20'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-white/20 text-white' : 'bg-[#D5A3AE]/30 text-[#722F45]'}`}>
                        {renderIconByName(course.iconName, "w-5 h-5")}
                      </div>
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isSelected ? 'bg-amber-300 text-amber-950' : 'bg-[#D5A3AE]/30 text-[#8C4057]'
                      }`}>
                        {course.category}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-sm sm:text-base leading-snug">
                      {course.title}
                    </h4>

                    <p className={`text-xs line-clamp-2 ${isSelected ? 'text-white/80' : 'text-[#5A454C]'}`}>
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D5A3AE]/40 flex items-center justify-between text-xs font-semibold">
                    <span>
                      {isUnavailable
                        ? 'Playlist Unavailable'
                        : `${course.lessons.length} ${course.lessons.length === 1 ? 'Lesson' : 'Lessons'}`}
                    </span>
                    <span className={isSelected ? 'text-amber-300' : 'text-[#722F45]'}>
                      {isUnavailable ? 'Retry Sync' : `${completedCount}/${course.lessons.length} Done`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Skill Course Viewer */}
          {(() => {
            const course = activeAdditionalSkillsModules.find(c => c.id === selectedSkillCourseId) || activeAdditionalSkillsModules[0];
            const activeLesson = course.lessons.find(l => l.id === selectedSkillLessonId) || course.lessons[0];
            const isSyncingCourse = Boolean(course.playlistId && syncingPlaylistId === course.playlistId);

            return (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Course Lessons Sidebar */}
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#722F45] text-white space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        Course Curriculum Roadmap
                      </span>
                      {course.lessons.length > 0 && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/15 text-white">
                          {course.lessons.length} {course.lessons.length === 1 ? 'Video' : 'Videos'}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-base flex items-center gap-2">
                      {renderIconByName(course.iconName, "w-5 h-5 text-amber-300")}
                      <span>{course.title}</span>
                    </h3>
                    {course.playlistId && (
                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/85">
                        <span className="truncate">{course.channelName || 'YouTube Playlist'}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isSyncingCourse}
                            onClick={() => syncPlaylistFromYouTube(course.playlistId, true)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold cursor-pointer disabled:opacity-60"
                          >
                            <RotateCcw className={`w-3 h-3 ${isSyncingCourse ? 'animate-spin' : ''}`} />
                            <span>{isSyncingCourse ? 'Syncing...' : 'Sync Playlist'}</span>
                          </button>
                          {course.playlistUrl && (
                            <a
                              href={course.playlistUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-amber-300 hover:underline font-bold"
                            >
                              <span>Playlist</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {course.lessons.length > 0 ? (
                    <div className={`space-y-2 ${course.lessons.length > 8 ? 'max-h-[72vh] overflow-y-auto pr-1' : ''}`}>
                      {course.lessons.map((lesson, idx) => {
                        const isSelected = activeLesson ? lesson.id === activeLesson.id : false;
                        const isDone = completedSkillLessons[lesson.id];
                        const lessonQuizScore = skillQuizStates[lesson.id];
                        const videoDuration = lesson.youtubeResources?.[0]?.duration;
                        return (
                          <button
                            key={lesson.id}
                            onClick={() => {
                              setSelectedSkillLessonId(lesson.id);
                              if (course.id === 'english_comm') {
                                setEnglishModuleViewMode('lesson');
                              }
                            }}
                            className={`w-full p-4 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'bg-[#722F45] text-white border-[#722F45] shadow-sm'
                                : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
                            }`}
                          >
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`text-[10px] font-extrabold uppercase ${
                                  isSelected ? 'text-amber-300' : 'text-[#8C4057]'
                                }`}>
                                  Lesson {idx + 1} • {videoDuration || `${lesson.durationMinutes} Mins`}
                                </span>
                                {lessonQuizScore?.submitted && (
                                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                                    isSelected
                                      ? 'bg-emerald-400/25 text-emerald-200 border border-emerald-300/40'
                                      : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                  }`}>
                                    Quiz {lessonQuizScore.score}/{lessonQuizScore.total}
                                  </span>
                                )}
                              </div>
                              <h4 className="font-extrabold text-xs sm:text-sm line-clamp-2">
                                {lesson.title}
                              </h4>
                            </div>

                            {isDone ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                            ) : (
                              <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#D5A3AE]'}`} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-2">
                      <p className="font-bold">No playable videos loaded for this playlist.</p>
                      <p>{course.loadError || 'Click Sync Playlist to retrieve videos from YouTube.'}</p>
                    </div>
                  )}
                </div>

                {/* Active Lesson Content Viewer */}
                <div className="lg:col-span-2 space-y-6 p-4 sm:p-6 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 min-w-0">
                  {(!activeLesson || course.loadError || course.lessons.length === 0) ? (
                    <div className="p-6 rounded-2xl bg-white border-2 border-rose-200 space-y-4 text-center">
                      <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
                        <AlertTriangle className="w-6 h-6" />
                      </div>
                      <div className="space-y-1.5 max-w-lg mx-auto">
                        <h4 className="text-lg font-extrabold text-[#722F45]">
                          YouTube Playlist Resource Unavailable
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5A454C] leading-relaxed">
                          {course.loadError || 'Unable to retrieve playlist videos from YouTube right now. PathFinder does not generate placeholder single lessons when playlist items are unavailable.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        {course.playlistId && (
                          <button
                            type="button"
                            disabled={isSyncingCourse}
                            onClick={() => syncPlaylistFromYouTube(course.playlistId, true)}
                            className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                          >
                            <RotateCcw className={`w-4 h-4 ${isSyncingCourse ? 'animate-spin' : ''}`} />
                            <span>{isSyncingCourse ? 'Retrying YouTube Sync...' : 'Retry Playlist Retrieval'}</span>
                          </button>
                        )}
                        {course.playlistUrl && (
                          <a
                            href={course.playlistUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-[#722F45] text-xs font-bold inline-flex items-center gap-2 hover:bg-[#FAF4EE]"
                          >
                            <Youtube className="w-4 h-4 text-rose-600" />
                            <span>Open Playlist on YouTube</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ) : null}
                  {course.id === 'english_comm' && (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl bg-white border border-[#D5A3AE]/60">
                      <button
                        type="button"
                        onClick={() => setEnglishModuleViewMode('lesson')}
                        className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          englishModuleViewMode === 'lesson'
                            ? 'bg-[#722F45] text-white shadow-xs'
                            : 'text-[#5A454C] hover:bg-[#FAF4EE]'
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Lesson Notes, Mind Map, Video &amp; Quiz</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEnglishModuleViewMode('coach')}
                        className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          englishModuleViewMode === 'coach'
                            ? 'bg-[#722F45] text-white shadow-xs'
                            : 'text-[#5A454C] hover:bg-[#FAF4EE]'
                        }`}
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>AI English Coach &amp; Role-Play</span>
                      </button>
                    </div>
                  )}

                  {course.id === 'english_comm' && englishModuleViewMode === 'coach' ? (
                    <div className="space-y-6">
                      {/* Welcome Back & Learning Memory Banner */}
                      <div className="p-5 rounded-2xl bg-linear-to-r from-amber-50 to-orange-50 border border-amber-200 space-y-3">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-amber-600" />
                            <h4 className="font-extrabold text-sm sm:text-base text-amber-950">
                              Welcome Back! (Persistent Student Memory Active)
                            </h4>
                          </div>
                          <span className="text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                            Streak: 5 Days Active 🔥
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                          Yesterday you practiced self-introduction, learned 5 new expressions with 3 grammar corrections. Let us revise your previous mistakes before today's 15-minute daily conversation!
                        </p>
                      </div>

                      {/* Coach Settings Bar: Level & Preferred Language */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-[#D5A3AE]/60">
                        <div>
                          <label className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block mb-1">
                            English Level
                          </label>
                          <select
                            value={englishLevel}
                            onChange={(e) => setEnglishLevel(e.target.value as any)}
                            className="w-full p-2.5 rounded-xl border border-[#D5A3AE] text-xs font-bold bg-[#FAF4EE] text-[#722F45] focus:outline-none cursor-pointer"
                          >
                            <option value="Beginner">Beginner Level</option>
                            <option value="Intermediate">Intermediate Level</option>
                            <option value="Advanced">Advanced Level</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block mb-1">
                            Explanation Language
                          </label>
                          <select
                            value={preferredLang}
                            onChange={(e) => setPreferredLang(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-[#D5A3AE] text-xs font-bold bg-[#FAF4EE] text-[#722F45] focus:outline-none cursor-pointer"
                          >
                            <option value="English">English</option>
                            <option value="Hindi">Hindi (हिंदी)</option>
                            <option value="Telugu">Telugu (తెలుగు)</option>
                            <option value="Urdu">Urdu (اردو)</option>
                            <option value="Marathi">Marathi (मराठी)</option>
                            <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                            <option value="Tamil">Tamil (தமிழ்)</option>
                            <option value="Bengali">Bengali (বাংলা)</option>
                            <option value="Malayalam">Malayalam (മലയാളം)</option>
                            <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                            <option value="Punjabi">Punjabi (ਪੰਜਾਬੀ)</option>
                            <option value="Odia">Odia (ଓଡ଼ିଆ)</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block mb-1">
                            Role-Play Situation
                          </label>
                          <select
                            value={rolePlayScenario}
                            onChange={(e) => setRolePlayScenario(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-[#D5A3AE] text-xs font-bold bg-[#FAF4EE] text-[#722F45] focus:outline-none cursor-pointer"
                          >
                            <option value="General Daily Conversation">General Daily Conversation</option>
                            <option value="College Conversation">College Conversation</option>
                            <option value="Talking to Teachers">Talking to Teachers</option>
                            <option value="Job Interview">Job Interview</option>
                            <option value="HR Interview">HR Interview</option>
                            <option value="Group Discussion">Group Discussion</option>
                            <option value="Public Speaking">Public Speaking</option>
                            <option value="Self-Introduction">Self-Introduction</option>
                            <option value="Customer Service">Customer Service</option>
                          </select>
                        </div>
                      </div>

                      {/* Interactive Chat & Grammar Correction Feed */}
                      <div className="p-5 rounded-3xl bg-white border-2 border-[#D5A3AE]/70 space-y-4">
                        <div className="flex items-center justify-between border-b border-[#D5A3AE]/40 pb-3 flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-[#722F45]" />
                            <h4 className="font-extrabold text-sm sm:text-base text-[#722F45]">
                              AI English Coach &amp; Role-Play ({rolePlayScenario})
                            </h4>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full border border-emerald-300">
                              Level: {englishLevel}
                            </span>
                            {confirmEnglishReset ? (
                              <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg">
                                <span className="text-[10px] font-bold text-rose-800">Reset chat?</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEnglishLevel('Beginner');
                                    setCoachMessages([{
                                      id: 'msg_reset',
                                      sender: 'ai',
                                      text: 'Starting fresh from Beginner level! Let us begin with a simple introduction. Tell me your name and what you love studying.',
                                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                    }]);
                                    setConfirmEnglishReset(false);
                                  }}
                                  className="text-[10px] font-bold bg-rose-700 hover:bg-rose-800 text-white px-2 py-0.5 rounded cursor-pointer"
                                >
                                  Yes
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmEnglishReset(false)}
                                  className="text-[10px] font-bold bg-white border border-rose-200 text-[#2D2226] px-2 py-0.5 rounded cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmEnglishReset(true)}
                                className="text-[10px] font-bold text-[#722F45] bg-[#D5A3AE]/30 hover:bg-[#D5A3AE]/50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                              >
                                Start Again from Beginner
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Messages Scroll Area */}
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
                          {coachMessages.map((msg) => (
                            <div
                              key={msg.id}
                              className={`flex flex-col ${msg.sender === 'student' ? 'items-end' : 'items-start'}`}
                            >
                              <div
                                className={`max-w-[92%] sm:max-w-[85%] min-w-0 break-words p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm space-y-2 ${
                                  msg.sender === 'student'
                                    ? 'bg-[#722F45] text-white rounded-br-none'
                                    : 'bg-[#FAF4EE] text-[#2D2226] border border-[#D5A3AE]/60 rounded-bl-none'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-4">
                                  <span className="text-[10px] font-extrabold opacity-80 uppercase tracking-wider">
                                    {msg.sender === 'student' ? 'You' : 'AI Communication Coach'}
                                  </span>
                                  {msg.sender === 'ai' && (
                                    <button
                                      onClick={() => {
                                        if ('speechSynthesis' in window) {
                                          window.speechSynthesis.cancel();
                                          const utt = new SpeechSynthesisUtterance(msg.text);
                                          utt.rate = speechSpeed;
                                          window.speechSynthesis.speak(utt);
                                        }
                                      }}
                                      className="p-1 rounded-lg bg-[#D5A3AE]/40 hover:bg-[#D5A3AE] text-[#722F45] transition-colors cursor-pointer text-[10px] font-bold flex items-center gap-1"
                                      title="Listen to AI Audio"
                                    >
                                      <span>🔊 Listen</span>
                                    </button>
                                  )}
                                </div>

                                <p className="leading-relaxed whitespace-pre-line font-medium">
                                  {msg.text}
                                </p>

                                {/* Grammar Correction Card if evaluated */}
                                {msg.correction && (
                                  <div className="mt-3 p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-2 text-xs">
                                    <div className="flex items-center gap-1.5 font-extrabold text-amber-900 uppercase tracking-wider text-[10px]">
                                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                                      <span>Grammar &amp; Sentence Correction Feedback:</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                      <div className="p-2 rounded-lg bg-rose-50 border border-rose-200">
                                        <span className="text-[10px] font-bold text-rose-800 block">1. What You Said:</span>
                                        <p className="font-semibold text-rose-950">{msg.correction.original}</p>
                                      </div>
                                      <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200">
                                        <span className="text-[10px] font-bold text-emerald-800 block">2. Corrected Sentence:</span>
                                        <p className="font-bold text-emerald-950">{msg.correction.corrected}</p>
                                      </div>
                                    </div>
                                    <div className="p-2 rounded-lg bg-white border border-amber-200 space-y-1">
                                      <span className="text-[10px] font-bold text-amber-900 block">3. Explanation ({preferredLang}):</span>
                                      <p className="text-amber-950">{msg.correction.explanation}</p>
                                    </div>
                                    <div className="p-2 rounded-lg bg-sky-50 border border-sky-200 space-y-1">
                                      <span className="text-[10px] font-bold text-sky-900 block">4. Alternative Natural Expressions:</span>
                                      <ul className="list-disc list-inside text-sky-950 font-medium space-y-0.5">
                                        {msg.correction.alternatives.map((alt, i) => (
                                          <li key={i}>{alt}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                )}
                              </div>
                              <span className="text-[9px] text-[#8C4057] mt-1 px-1">
                                {msg.timestamp}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Input & Voice Controls */}
                        <div className="space-y-3 pt-3 border-t border-[#D5A3AE]/50">
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                            <input
                              type="text"
                              value={coachInputText}
                              onChange={(e) => setCoachInputText(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleSendCoachMessage()}
                              placeholder="Type your response in English (or try 'Mujhe kal college jaana hai')..."
                              className="flex-1 min-w-0 p-3.5 rounded-2xl border-2 border-[#D5A3AE] text-xs sm:text-sm bg-[#FAF4EE] text-[#2D2226] focus:outline-none focus:border-[#722F45]"
                            />
                            <button
                              onClick={handleSendCoachMessage}
                              className="px-6 py-3.5 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] text-white font-bold text-xs sm:text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 shrink-0"
                            >
                              <span>Send</span>
                              <ArrowRight className="w-4 h-4 text-amber-300" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-[#6C555C]">
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-[#722F45]">Voice Speech Speed:</span>
                              {[0.8, 1.0, 1.25].map((spd) => (
                                <button
                                  key={spd}
                                  onClick={() => setSpeechSpeed(spd)}
                                  className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer border ${
                                    speechSpeed === spd
                                      ? 'bg-[#722F45] text-white border-[#722F45]'
                                      : 'bg-[#FAF4EE] text-[#722F45] border-[#D5A3AE]'
                                  }`}
                                >
                                  {spd}x
                                </button>
                              ))}
                            </div>
                            <span className="text-[11px] text-[#8C4057] italic">
                              💡 Tip: Try typing in Hindi or Telugu to test intelligent language switching!
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : activeLesson ? (
                    <AdditionalSkillLessonViewer
                      course={course}
                      lesson={activeLesson}
                      lessonIndex={Math.max(0, course.lessons.findIndex((l) => l.id === activeLesson.id))}
                      totalLessons={course.lessons.length}
                      isCompleted={Boolean(completedSkillLessons[activeLesson.id])}
                      onToggleComplete={(lessonId) =>
                        setCompletedSkillLessons((prev) => ({
                          ...prev,
                          [lessonId]: !prev[lessonId]
                        }))
                      }
                      onSelectLesson={(lessonId) => setSelectedSkillLessonId(lessonId)}
                      quizState={skillQuizStates[activeLesson.id]}
                      onSaveQuizState={(lessonId, nextState) =>
                        setSkillQuizStates((prev) => ({
                          ...prev,
                          [lessonId]: nextState
                        }))
                      }
                      courseFinalQuizState={courseFinalQuizStates[course.id]}
                      onSaveCourseFinalQuizState={(courseId, nextState) =>
                        setCourseFinalQuizStates((prev) => ({
                          ...prev,
                          [courseId]: nextState
                        }))
                      }
                    />
                  ) : null}
                </div>
              </div>
            );
          })()}
        </div>
      ) : !boardConfig.isAvailable || !currentSubject || !currentChapter ? (
        /* =====================================================================
           BOARD CURRICULUM UNAVAILABLE / SOURCE RESTRICTED STATE
           ===================================================================== */
        <div className="p-6 sm:p-10 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 text-center space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
              {boardConfig.label}
            </span>
            <span className="text-xs font-bold text-[#8C4057] bg-white px-3 py-1 rounded-full border border-[#D5A3AE]/60">
              {boardConfig.classLabel}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#722F45] font-serif-accent">
            Official Syllabus Document Needed
          </h2>
          <p className="text-xs sm:text-sm text-[#5A454C] max-w-2xl mx-auto leading-relaxed">
            {boardConfig.unavailableReason || `Syllabus content for ${boardConfig.label} (${boardConfig.classLabel}) could not be verified from the official source yet.`}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs">
            <a
              href={boardConfig.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#722F45] text-white font-bold inline-flex items-center gap-1.5 hover:bg-[#5C2436] transition-colors"
            >
              <span>Official Board Portal: {boardConfig.sourceUrl}</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            </a>
          </div>
        </div>
      ) : (
        /* =====================================================================
           BOARD-SPECIFIC ACADEMIC SYLLABUS VIEW
           ===================================================================== */
        <>
          {/* Top Banner Header */}
          <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-r from-[#FAF4EE] via-[#FFF9F2] to-[#FAF4EE] border-2 border-[#D5A3AE]/70 shadow-sm space-y-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
                    {boardConfig.shortName}
                  </span>
                  <span className="text-xs font-bold text-amber-950 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    {boardConfig.classLabel}
                  </span>
                  <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                    {boardConfig.academicYear}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
                  {boardConfig.hubTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A454C] leading-relaxed">
                  {boardConfig.hubSubtitle}
                </p>
                {boardConfig.verificationNotes && (
                  <p className="text-[11px] text-[#722F45] bg-amber-50/80 border border-amber-200 rounded-xl px-3 py-2">
                    <strong>Verification Note:</strong> {boardConfig.verificationNotes}
                  </p>
                )}
              </div>

              {/* Quick Assessment Launch Link */}
              {onLaunchAssessment && (
                <button
                  onClick={() => onLaunchAssessment(currentSubject.subjectTitle, `${boardConfig.label} ${selectedClass}`)}
                  className="px-5 py-3 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <PlayCircle className="w-4 h-4 text-amber-300" />
                  <span>Start 20-MCQ Assessment</span>
                </button>
              )}
            </div>

            {/* Official Document & Source PDF Links */}
            <div className="pt-3 border-t border-[#D5A3AE]/40 flex flex-wrap items-center gap-2 text-[11px] text-[#5A454C]">
              <span className="font-bold text-[#722F45]">Official Document:</span>
              <span>{boardConfig.officialDocumentTitle}</span>
              <a
                href={boardConfig.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#722F45] bg-white px-2.5 py-1 rounded-lg border border-[#D5A3AE]/60 hover:bg-[#FAF4EE]"
              >
                <span>Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              {boardConfig.additionalSourceUrls?.map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#722F45] bg-white px-2.5 py-1 rounded-lg border border-[#D5A3AE]/60 hover:bg-[#FAF4EE]"
                >
                  <span>{doc.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>

      {/* STEP 1: SUBJECT SELECTOR CARDS */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${boardSubjects.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-3`}>
        {boardSubjects.map(subj => {
          const isSelected = currentSubject.subjectId === subj.subjectId;
          return (
            <button
              key={subj.subjectId}
              onClick={() => {
                setSelectedSubjectId(subj.subjectId);
                setSelectedChapterNum(1);
                setSelectedTopicId('all');
                setSelectedAnswers({});
                setShowQuizExplanations({});
                setActiveHints({});
                setActiveExplanations({});
              }}
              className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#722F45] text-white border-[#722F45] shadow-md ring-2 ring-[#722F45]/30'
                  : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45] hover:bg-[#D5A3AE]/20'
              }`}
            >
              <div>
                <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                  isSelected ? 'text-amber-300' : 'text-[#8C4057]'
                }`}>
                  {subj.shortLabel}
                </span>
                <h3 className="font-extrabold text-sm sm:text-base leading-tight mt-1">
                  {subj.subjectTitle}
                </h3>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] font-semibold">
                <span className={isSelected ? 'text-white/80' : 'text-[#6C555C]'}>
                  {subj.chapters.length} Chapters
                </span>
                <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#D5A3AE]'}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* STEP 2: CHAPTER SELECTOR BAR */}
      <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-[#8C4057] shrink-0" />
            Chapters for {currentSubject.subjectTitle}:
          </span>
          <span className="text-xs font-bold text-[#6C555C]">
            Chapter {selectedChapterNum}: {currentChapter.chapterName}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {currentSubject.chapters.map(ch => {
            const isSelected = selectedChapterNum === ch.chapterNumber;
            return (
              <button
                key={ch.chapterNumber}
                onClick={() => {
                  setSelectedChapterNum(ch.chapterNumber);
                  setSelectedTopicId('all');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#722F45] text-white shadow-xs ring-2 ring-[#722F45]/40'
                    : 'bg-white border border-[#D5A3AE]/50 text-[#2D2226] hover:bg-[#D5A3AE]/20'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-[#D5A3AE]/30 text-[#722F45] text-[10px] font-extrabold flex items-center justify-center shrink-0">
                  {ch.chapterNumber}
                </span>
                <span className="truncate">{ch.chapterName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 3: TOPIC SELECTOR BAR (DYNAMICALLY ADAPTS ALL 5 LEARNING FEATURES) */}
      <div className="p-4 rounded-2xl bg-white border-2 border-[#D5A3AE]/70 space-y-2.5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5 uppercase tracking-wider">
            <Layers3 className="w-4 h-4 text-[#8C4057] shrink-0" />
            Select Topic inside Chapter {currentChapter.chapterNumber}:
          </span>
          <span className="text-[11px] font-bold text-[#722F45] bg-[#FAF4EE] px-2.5 py-0.5 rounded-full border border-[#D5A3AE]/60">
            {activeTopic ? `Active Topic: ${activeTopic.title}` : `All ${chapterTopics.length} Chapter Topics`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedTopicId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              selectedTopicId === 'all'
                ? 'bg-[#722F45] text-amber-300 border-[#722F45] shadow-xs'
                : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
            }`}
          >
            All Topics ({chapterTopics.length})
          </button>

          {chapterTopics.map((tp, tIdx) => {
            const isSelected = selectedTopicId === tp.id;
            return (
              <button
                key={tp.id}
                type="button"
                onClick={() => setSelectedTopicId(tp.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border text-left ${
                  isSelected
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                    : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
                }`}
              >
                <span className={`mr-1.5 font-extrabold ${isSelected ? 'text-amber-300' : 'text-[#8C4057]'}`}>
                  {currentChapter.chapterNumber}.{tIdx + 1}
                </span>
                <span>{tp.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CHAPTER SIMPLE INTRO BANNER */}
      <div className="p-5 rounded-2xl bg-white border-2 border-[#D5A3AE]/60 space-y-2 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-white bg-[#722F45] px-2.5 py-0.5 rounded shrink-0">
            Beginner English Intro
          </span>
          <h3 className="font-extrabold text-base text-[#2D2226]">
            Chapter {currentChapter.chapterNumber}: {currentChapter.chapterName}
            {activeTopic ? ` — ${activeTopic.title}` : ''}
          </h3>
        </div>
        <p className="text-xs text-[#3D2C33] leading-relaxed font-medium">
          {activeTopic ? activeTopic.simpleExplanation : currentChapter.introSimpleEnglish}
        </p>
      </div>

      {/* STEP 4: CHAPTER & TOPIC LEARNING SUITE MULTI-TAB BAR */}
      <div
        ref={chapterTabsRef}
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#E8D5C4]/70 border-2 border-[#D5A3AE] shadow-inner"
      >
        <button
          type="button"
          onClick={() => setActiveTab('concepts')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'concepts'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Concept Notes</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('mindmap')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'mindmap'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <GitBranch className="w-4 h-4 text-amber-300" />
          <span>Mind Map</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('visualization')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'visualization'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <Activity className="w-4 h-4 text-sky-400" />
          <span>Concept Visualization</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('reallife')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'reallife'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <Compass className="w-4 h-4 text-emerald-300" />
          <span>Real-Life Usage</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('quiz')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'quiz'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-300" />
          <span>Topic Quiz (10 MCQs)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('practice')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'practice'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <Target className="w-4 h-4 text-blue-300" />
          <span>Practice Zone</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('miniproject')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'miniproject'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <Zap className="w-4 h-4 text-purple-300" />
          <span>Mini Projects</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('resources')}
          className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'resources'
              ? 'bg-[#722F45] text-white shadow-md'
              : 'text-[#2D2226] hover:bg-white/50'
          }`}
        >
          <Youtube className="w-4 h-4 text-red-400" />
          <span>Related YouTube Videos</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* TAB 1: CONCEPT NOTES WITH TABLE OF CONTENTS & EXPANDABLE SECTIONS         */}
      {/* ========================================================================= */}
      {activeTab === 'concepts' && (
        <div className="space-y-6">

          {/* SELECTED TOPIC FOCUSED STRUCTURED NOTES (WHEN SPECIFIC TOPIC IS PICKED) */}
          {activeTopic && (
            <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#722F45] shadow-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5A3AE]/40 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-white bg-[#722F45] px-2.5 py-0.5 rounded">
                    Focused Topic Notes &bull; {boardConfig.shortName} ({selectedClass})
                  </span>
                  <h3 className="font-extrabold text-lg text-[#722F45] mt-1">
                    {activeTopic.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTopicId('all')}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-xs font-bold text-[#722F45] hover:bg-[#D5A3AE]/20 cursor-pointer"
                >
                  View All {chapterTopics.length} Topics
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-300 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block">
                  Definition &amp; Core Meaning:
                </span>
                <p className="text-xs text-[#2D2226] leading-relaxed font-medium">
                  {activeTopic.definition}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/50 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                  Important Concepts &amp; Key Points:
                </span>
                <ul className="space-y-1.5 text-xs text-[#2D2226]">
                  {activeTopic.importantConcepts.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeTopic.hasFormula && activeTopic.formula && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900">
                        Applicable Formula / Key Relation:
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(activeTopic.formula || '', activeTopic.id)}
                        className="text-xs text-[#722F45] font-bold hover:underline cursor-pointer flex items-center gap-1"
                      >
                        {copiedId === activeTopic.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <div className="font-mono font-bold text-xs text-[#722F45] break-words">
                      {activeTopic.formula}
                    </div>
                  </div>
                )}

                <div className={`p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/50 space-y-1 ${!activeTopic.hasFormula ? 'md:col-span-2' : ''}`}>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                    Worked Example:
                  </span>
                  <p className="text-xs text-[#2D2226] leading-relaxed font-medium">
                    {activeTopic.workedExample}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-300 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-900 block">
                    Common Mistakes to Avoid:
                  </span>
                  <ul className="space-y-1 text-xs text-rose-950">
                    {activeTopic.commonMistakes.map((m, idx) => (
                      <li key={idx}>&bull; {m}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-300 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-900 block">
                    Quick Revision Takeaway:
                  </span>
                  <p className="text-xs text-emerald-950 leading-relaxed font-medium">
                    {activeTopic.revisionTakeaway}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* TABLE OF CONTENTS NAVIGATION HEADER */}
          <div className="p-5 rounded-3xl bg-white border-2 border-[#D5A3AE]/70 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D5A3AE]/40 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#722F45] text-amber-300 flex items-center justify-center font-bold shadow-2xs">
                  <ListOrdered className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                    Table of Contents
                  </span>
                  <h3 className="font-extrabold text-base text-[#722F45] leading-tight">
                    Chapter {currentChapter.chapterNumber}: {currentChapter.chapterName}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-bold">
                <button
                  onClick={() => setExpandedNotes(currentChapter.conceptNotes.map(n => n.id))}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF4EE] hover:bg-[#D5A3AE]/30 text-[#722F45] border border-[#D5A3AE] transition-colors cursor-pointer"
                >
                  Expand All Subtopics
                </button>
                <button
                  onClick={() => setExpandedNotes([])}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF4EE] hover:bg-[#D5A3AE]/30 text-[#6C555C] border border-[#D5A3AE] transition-colors cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>

            {/* Subtopic Quick-Jump Pills */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6C555C] block">
                Numbered Subtopics ({currentChapter.conceptNotes.length}):
              </span>
              <div className="flex flex-wrap gap-2">
                {currentChapter.conceptNotes.map((note, index) => {
                  const isExpanded = expandedNotes.includes(note.id);
                  return (
                    <button
                      key={note.id}
                      onClick={() => {
                        if (!isExpanded) toggleNoteExpand(note.id);
                        setTimeout(() => {
                          const el = document.getElementById(`subtopic-${note.id}`);
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 45);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                        isExpanded
                          ? 'bg-[#722F45] text-white border-[#722F45] shadow-2xs'
                          : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:bg-[#D5A3AE]/20'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                        isExpanded ? 'bg-amber-300 text-[#722F45]' : 'bg-[#D5A3AE]/40 text-[#722F45]'
                      }`}>
                        {index + 1}
                      </span>
                      <span className="text-left break-words">{note.conceptHeading}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* EXPANDABLE ACCORDION CARDS FOR EACH SUBTOPIC */}
          {currentChapter.conceptNotes.map((note, index) => {
            const isExpanded = expandedNotes.includes(note.id);
            const matchedBranch = currentMindMap?.branches.find(
              b => b.title.toLowerCase().includes(note.conceptHeading.toLowerCase()) || 
                   note.conceptHeading.toLowerCase().includes(b.title.toLowerCase())
            ) || currentMindMap?.branches[index];

            return (
              <div
                key={note.id}
                id={`subtopic-${note.id}`}
                className="rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 shadow-xs overflow-hidden transition-all"
              >
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => toggleNoteExpand(note.id)}
                  className="w-full p-5 sm:p-6 bg-linear-to-r from-[#FAF4EE] via-white to-[#FAF4EE] hover:bg-[#FFFDF9] flex items-center justify-between gap-4 text-left border-b border-[#D5A3AE]/40 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-2xl bg-[#722F45] text-amber-300 font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                      {currentChapter.chapterNumber}.{index + 1}
                    </span>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                        Subtopic {currentChapter.chapterNumber}.{index + 1}
                      </span>
                      <h3 className="font-extrabold text-base text-[#722F45] leading-tight">
                        {note.conceptHeading}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline text-[11px] font-bold text-[#6C555C]">
                      {isExpanded ? 'Hide Details' : 'View Subtopic Notes'}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#D5A3AE]/30 flex items-center justify-center text-[#722F45]">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Accordion Expanded Body */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 space-y-5 bg-[#FAF4EE]">
                    
                    {/* Exact Textbook Definition Callout */}
                    {matchedBranch?.exactDefinition && (
                      <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-300 space-y-1 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block font-serif">
                          {boardConfig.definitionLabel}:
                        </span>
                        <blockquote className="text-xs italic text-[#2D2226] leading-relaxed font-serif">
                          "{matchedBranch.exactDefinition}"
                        </blockquote>
                      </div>
                    )}

                    {/* Detailed Simple English Explanation */}
                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1 shadow-2xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                        Detailed Explanation (Simple English):
                      </span>
                      <p className="text-xs text-[#2D2226] leading-relaxed font-medium">
                        {note.simpleMeaning}
                      </p>
                    </div>

                    {/* 4-5 Important Points & Properties */}
                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-2 shadow-2xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                        Important Points &amp; Properties ({note.keyPoints.length}):
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#2D2226]">
                        {note.keyPoints.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-snug">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Formula & Worked Example Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {note.formula && (
                        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-1.5 shadow-2xs">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                              Exact Textbook Formula:
                            </span>
                            <button
                              onClick={() => handleCopyText(note.formula || '', note.id)}
                              className="text-xs text-[#722F45] font-bold hover:underline cursor-pointer flex items-center gap-1"
                            >
                              {copiedId === note.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                          <div className="font-mono font-bold text-xs text-[#722F45] leading-relaxed break-words overflow-x-auto">
                            {note.formula}
                          </div>
                        </div>
                      )}

                      <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                          Textbook Worked Example:
                        </span>
                        <p className="text-xs text-[#2D2226] leading-relaxed font-medium">
                          {note.easyExample}
                        </p>
                      </div>
                    </div>

                    {/* Step-by-Step Textbook Solution Steps if available */}
                    {matchedBranch?.textbookExamples && matchedBranch.textbookExamples.length > 0 && (
                      <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-2 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-900 block">
                          Step-by-Step Solution Breakdown:
                        </span>
                        {matchedBranch.textbookExamples.map((ex, eIdx) => (
                          <div key={eIdx} className="space-y-1.5 bg-white p-3 rounded-xl border border-purple-100 text-xs">
                            <strong className="text-purple-950 font-bold block">{ex.problem}</strong>
                            <div className="space-y-1">
                              {ex.solutionSteps.map((step, sIdx) => (
                                <div key={sIdx} className="text-[11px] text-[#2D2226] leading-relaxed flex items-start gap-1.5">
                                  <span className="font-bold text-purple-700">{sIdx + 1}.</span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Student Common Mistakes & Short Revision Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-300 space-y-1.5 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-900 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                          Common Student Mistakes to Avoid:
                        </span>
                        <ul className="space-y-1 text-xs text-rose-950">
                          {note.commonMistakes.map((mst, mIdx) => (
                            <li key={mIdx} className="flex items-start gap-1.5">
                              <span className="text-rose-600 font-bold">&bull;</span>
                              <span className="leading-snug">{mst}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-300 space-y-1.5 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1">
                          <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
                          Short Revision Summary:
                        </span>
                        <p className="text-xs text-emerald-950 leading-relaxed font-medium">
                          {note.shortSummary}
                        </p>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: MULTI-LEVEL CONNECTED VISUAL & STRUCTURED MIND MAP                 */}
      {/* ========================================================================= */}
      {activeTab === 'mindmap' && (
        <div className="space-y-5">
          {currentMindMap && (
            <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                  Multi-Level Connected Mind Map &bull; {currentMindMap.tagline}
                </span>
                <h3 className="font-extrabold text-sm sm:text-base text-[#722F45]">
                  {currentMindMap.conceptHeading} ({currentMindMap.branches.length} Connected Branches)
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {mindMapViewMode === 'radial' && (
                  <div className="hidden sm:flex items-center gap-1 bg-[#FAF4EE] p-1 rounded-xl border border-[#D5A3AE]/60">
                    <button
                      type="button"
                      onClick={() => setMindMapZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(1))))}
                      title="Zoom Out"
                      className="p-1.5 rounded-lg text-[#722F45] hover:bg-white cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-bold text-[#722F45] px-1">
                      {Math.round(mindMapZoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setMindMapZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(1))))}
                      title="Zoom In"
                      className="p-1.5 rounded-lg text-[#722F45] hover:bg-white cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMindMapZoom(1)}
                      title="Reset Zoom"
                      className="p-1.5 rounded-lg text-[#5A454C] hover:bg-white cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandAllMindMapSubtopics((prev) => !prev)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                        expandAllMindMapSubtopics
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-[#722F45] border border-[#D5A3AE]/60'
                      }`}
                    >
                      {expandAllMindMapSubtopics ? 'All Subtopics Shown' : 'Focus Active Branch'}
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1.5 bg-[#FAF4EE] p-1 rounded-xl border border-[#D5A3AE]/60">
                  <button
                    type="button"
                    onClick={() => setMindMapViewMode('radial')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      mindMapViewMode === 'radial'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#5A454C] hover:text-[#722F45]'
                    }`}
                  >
                    Connected Map View
                  </button>
                  <button
                    type="button"
                    onClick={() => setMindMapViewMode('hierarchy')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      mindMapViewMode === 'hierarchy'
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#5A454C] hover:text-[#722F45]'
                    }`}
                  >
                    Structured Hierarchy Tree
                  </button>
                </div>
              </div>
            </div>
          )}

          {currentMindMap && mindMapViewMode === 'hierarchy' ? (
            <div className="p-5 sm:p-7 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 space-y-6 shadow-md">
              <div className="p-5 rounded-2xl bg-linear-to-r from-[#722F45] to-[#4A1D2D] text-white border-2 border-amber-300/80 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                    Central Concept Node &bull; {currentSubject.subjectTitle} (Ch. {currentMindMap.chapterNumber})
                  </span>
                  <h4 className="text-lg font-extrabold font-serif-accent">{currentMindMap.chapterName}</h4>
                  <p className="text-xs text-white/85 mt-1">{currentMindMap.summary}</p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-white/15 text-amber-200 text-xs font-bold shrink-0">
                  {currentMindMap.branches.length} Main Concepts
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentMindMap.branches.map((branch, idx) => {
                  const theme = COLOR_THEMES[branch.colorTheme];
                  const isActive = activeBranch?.id === branch.id;
                  return (
                    <div
                      key={branch.id}
                      onClick={() => setActiveBranchId(branch.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all space-y-3 ${theme.lightBg} ${theme.nodeBorder} ${
                        isActive ? 'ring-2 ring-amber-400 shadow-lg' : 'hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${theme.badgeBg}`}>
                          {branch.connectionLabel || `Concept ${idx + 1}`}
                        </span>
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white bg-linear-to-r ${theme.gradient}`}>
                          {renderIconByName(branch.iconName, "w-3.5 h-3.5")}
                        </div>
                      </div>

                      <h5 className={`font-extrabold text-sm ${theme.text}`}>{branch.title}</h5>
                      <p className="text-xs text-[#2D2226] leading-relaxed">{branch.whatDoesItMean}</p>

                      {branch.subtopics && branch.subtopics.length > 0 && (
                        <div className="pt-2 border-t border-black/10 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                            Connected Subtopics:
                          </span>
                          <ul className="space-y-1 text-[11px] text-[#2D2226]">
                            {branch.subtopics.map((st, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-1.5">
                                <span className="font-bold text-[#722F45]">&rarr;</span>
                                <span>{st}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {branch.formula && (
                        <div className="p-2.5 rounded-xl bg-white border border-amber-300 font-mono text-[11px] font-bold text-[#722F45] break-words">
                          {branch.formula}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : currentMindMap ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Multi-Level Connected Mind Map Canvas (7 Cols) */}
              <div className="lg:col-span-7 bg-linear-to-br from-[#FAF4EE] via-[#FFFDF9] to-[#FAF4EE] p-4 sm:p-5 rounded-3xl border-2 border-[#D5A3AE]/70 shadow-md flex flex-col justify-between overflow-hidden">
                
                {/* Mobile Connected Vertical Spine Tree (< sm) — shows Center -> Major Branches -> Connected Level-2 Subtopics */}
                <div className="sm:hidden space-y-3">
                  <div className="p-4 rounded-2xl bg-linear-to-br from-[#722F45] to-[#4A1D2D] text-white shadow-md border-2 border-amber-300/80 text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Layers className="w-4 h-4 text-amber-300" />
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                        Chapter {currentMindMap.chapterNumber} Center
                      </span>
                    </div>
                    <h4 className="font-extrabold text-base leading-tight font-serif-accent">
                      {currentMindMap.chapterName}
                    </h4>
                  </div>

                  <div className="border-l-4 border-[#722F45]/50 ml-3 pl-3 space-y-3">
                    {currentMindMap.branches.map((branch, idx) => {
                      const isActive = activeBranch?.id === branch.id;
                      const theme = COLOR_THEMES[branch.colorTheme];
                      return (
                        <div key={branch.id} className="relative space-y-1.5">
                          <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-[#D5A3AE] text-[#722F45]">
                            &rarr; {branch.connectionLabel || `Branch ${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveBranchId(branch.id)}
                            className={`w-full p-3 rounded-2xl border-2 flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
                              theme.nodeBg
                            } ${theme.nodeBorder} ${
                              isActive ? 'ring-2 ring-amber-400 shadow-md' : 'opacity-95'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white bg-linear-to-r ${theme.gradient}`}>
                                {renderIconByName(branch.iconName, "w-4 h-4")}
                              </div>
                              <div className="min-w-0">
                                <h5 className={`font-bold text-xs leading-tight break-words ${theme.text}`}>
                                  {branch.title}
                                </h5>
                              </div>
                            </div>
                            <ChevronRight className={`w-4 h-4 shrink-0 ${theme.text}`} />
                          </button>

                          {/* Mobile Level-2 Connected Subtopics */}
                          {branch.subtopics && branch.subtopics.length > 0 && (
                            <div className="ml-3 pl-3 border-l-2 border-dashed border-[#D5A3AE] space-y-1">
                              {branch.subtopics.slice(0, 3).map((st, sIdx) => (
                                <div
                                  key={sIdx}
                                  className="px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE]/50 text-[11px] text-[#2D2226] font-medium break-words"
                                >
                                  <span className="font-bold text-[#722F45] mr-1">&bull;</span>
                                  {st}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Desktop / Tablet Interactive Multi-Level Connected SVG Mind Map (>= sm) */}
                <div className="hidden sm:block w-full overflow-auto max-h-[640px] rounded-2xl bg-white/60 border border-[#D5A3AE]/40 p-2">
                  <div
                    style={{
                      width: `${Math.round(740 * mindMapZoom)}px`,
                      height: `${Math.round(580 * mindMapZoom)}px`
                    }}
                    className="relative mx-auto transition-all duration-200"
                  >
                    <svg
                      viewBox="0 0 1000 780"
                      className="absolute inset-0 w-full h-full pointer-events-none z-0"
                    >
                      <defs>
                        <marker id="mm-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                          <path d="M0,1 L7,4 L0,7 Z" fill="#722F45" />
                        </marker>
                      </defs>

                      {currentMindMap.branches.map((branch, idx) => {
                        const total = currentMindMap.branches.length;
                        const angle = (idx * ((2 * Math.PI) / total)) - Math.PI / 2;
                        const cx = 500;
                        const cy = 390;
                        const rx = 250;
                        const ry = 205;
                        const bx = cx + rx * Math.cos(angle);
                        const by = cy + ry * Math.sin(angle);

                        const cp1x = cx + rx * 0.45 * Math.cos(angle);
                        const cp1y = cy + ry * 0.45 * Math.sin(angle);
                        const cp2x = bx - rx * 0.2 * Math.cos(angle);
                        const cp2y = by - ry * 0.2 * Math.sin(angle);

                        const isActive = activeBranch?.id === branch.id;
                        const theme = COLOR_THEMES[branch.colorTheme];
                        const showSub = expandAllMindMapSubtopics || isActive;
                        const subtopics = (branch.subtopics || []).slice(0, 3);

                        // Midpoint for relationship label pill
                        const lx = (cx + bx) / 2;
                        const ly = (cy + by) / 2;

                        return (
                          <g key={branch.id}>
                            {/* Level 1 Curve: Center -> Major Concept */}
                            <path
                              d={`M ${cx} ${cy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${bx} ${by}`}
                              fill="none"
                              stroke={isActive ? theme.stroke : '#C08A9A'}
                              strokeWidth={isActive ? 4 : 2.5}
                              strokeDasharray={isActive ? 'none' : '5 3'}
                              markerEnd="url(#mm-arrow)"
                            />

                            {/* Relationship label badge */}
                            {branch.connectionLabel && (
                              <g transform={`translate(${lx}, ${ly})`}>
                                <rect
                                  x="-46"
                                  y="-10"
                                  width="92"
                                  height="20"
                                  rx="8"
                                  fill="#FFFFFF"
                                  stroke={theme.stroke}
                                  strokeWidth="1.2"
                                />
                                <text
                                  x="0"
                                  y="4"
                                  textAnchor="middle"
                                  fontSize="10"
                                  fontWeight="700"
                                  fill="#722F45"
                                >
                                  {branch.connectionLabel.slice(0, 15)}
                                </text>
                              </g>
                            )}

                            {/* Level 2 Connectors: Major Concept -> Supporting Subtopics */}
                            {showSub &&
                              subtopics.map((st, sIdx) => {
                                const spreadOffset = (sIdx - (subtopics.length - 1) / 2) * 0.26;
                                const subAngle = angle + spreadOffset;
                                const sx = bx + 145 * Math.cos(subAngle);
                                const sy = by + 125 * Math.sin(subAngle);
                                const clampedX = Math.max(85, Math.min(915, sx));
                                const clampedY = Math.max(32, Math.min(748, sy));
                                const labelText = st.length > 24 ? `${st.slice(0, 22)}..` : st;

                                return (
                                  <g key={`${branch.id}_sub_${sIdx}`}>
                                    <path
                                      d={`M ${bx} ${by} Q ${(bx + clampedX) / 2} ${by}, ${clampedX} ${clampedY}`}
                                      fill="none"
                                      stroke={theme.stroke}
                                      strokeWidth={isActive ? 2.2 : 1.5}
                                      strokeOpacity={isActive ? 0.95 : 0.65}
                                    />
                                    <rect
                                      x={clampedX - 72}
                                      y={clampedY - 13}
                                      width="144"
                                      height="26"
                                      rx="8"
                                      fill={isActive ? '#FFFFFF' : '#FAF4EE'}
                                      stroke={theme.stroke}
                                      strokeWidth={isActive ? '1.8' : '1.1'}
                                    />
                                    <text
                                      x={clampedX}
                                      y={clampedY + 4}
                                      textAnchor="middle"
                                      fontSize="10"
                                      fontWeight="700"
                                      fill="#2D2226"
                                    >
                                      {labelText}
                                    </text>
                                  </g>
                                );
                              })}
                          </g>
                        );
                      })}
                    </svg>

                    {/* Central Node (50%, 50%) */}
                    <div
                      style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                      className="absolute z-10 text-center"
                    >
                      <div className="p-4 rounded-3xl bg-linear-to-br from-[#722F45] to-[#4A1D2D] text-white shadow-2xl border-4 border-amber-300/85 w-[176px]">
                        <div className="w-8 h-8 rounded-xl bg-amber-400 text-[#722F45] flex items-center justify-center mx-auto mb-1.5 shadow-md font-bold">
                          <Layers className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-amber-300 bg-black/25 px-2 py-0.5 rounded-full inline-block mb-1">
                          Ch. {currentMindMap.chapterNumber} Center
                        </span>
                        <h4 className="font-extrabold text-xs leading-tight font-serif-accent break-words">
                          {currentMindMap.chapterName}
                        </h4>
                      </div>
                    </div>

                    {/* Level-1 Major Concept Nodes positioned along ellipse */}
                    {currentMindMap.branches.map((branch, idx) => {
                      const total = currentMindMap.branches.length;
                      const angle = (idx * ((2 * Math.PI) / total)) - Math.PI / 2;
                      const leftPct = 50 + 25 * Math.cos(angle);
                      const topPct = 50 + 26.3 * Math.sin(angle);

                      const isActive = activeBranch?.id === branch.id;
                      const theme = COLOR_THEMES[branch.colorTheme];

                      return (
                        <button
                          type="button"
                          key={branch.id}
                          style={{
                            left: `${leftPct}%`,
                            top: `${topPct}%`,
                            transform: 'translate(-50%, -50%)'
                          }}
                          onClick={() => setActiveBranchId(branch.id)}
                          className={`absolute z-20 cursor-pointer transition-all duration-200 text-left ${
                            isActive
                              ? 'scale-105 ring-4 ring-amber-400 shadow-xl z-30'
                              : 'hover:scale-105 opacity-95 shadow-md'
                          }`}
                        >
                          <div className={`p-2 rounded-2xl border-2 flex items-center gap-2 w-[156px] ${theme.nodeBg} ${theme.nodeBorder}`}>
                            <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-white bg-linear-to-r ${theme.gradient} shadow-2xs`}>
                              {renderIconByName(branch.iconName, "w-3 h-3")}
                            </div>
                            <div className="overflow-hidden min-w-0">
                              <span className="text-[8px] font-extrabold uppercase tracking-wider block text-gray-600 truncate">
                                {branch.connectionLabel || `Branch ${idx + 1}`}
                              </span>
                              <h5 className={`font-bold text-[10.5px] leading-tight truncate ${theme.text}`}>
                                {branch.title}
                              </h5>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-[#D5A3AE]/40 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6C555C]">
                  <span>Click any branch node to inspect full definition, formulas &amp; subtopics</span>
                  <span className="font-bold text-[#722F45]">
                    {currentMindMap.branches.length} Major Branches Connected
                  </span>
                </div>

              </div>

              {/* Active Branch Inspector (5 Cols) */}
              <div className="lg:col-span-5">
                {activeBranch ? (
                  <div className={`p-6 rounded-3xl border-2 shadow-xl space-y-4 ${COLOR_THEMES[activeBranch.colorTheme].lightBg} ${COLOR_THEMES[activeBranch.colorTheme].nodeBorder}`}>
                    
                    <div className="flex items-center gap-3 border-b border-black/10 pb-3">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white bg-linear-to-r ${COLOR_THEMES[activeBranch.colorTheme].gradient} shadow-md`}>
                        {renderIconByName(activeBranch.iconName, "w-5 h-5")}
                      </div>
                      <div>
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${COLOR_THEMES[activeBranch.colorTheme].badgeBg}`}>
                          Branch Breakdown &bull; {activeBranch.title}
                        </span>
                        <h3 className="font-extrabold text-base text-[#2D2226] leading-tight mt-0.5">
                          {activeBranch.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-1 p-3.5 rounded-2xl bg-white/90 border border-black/5 shadow-2xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                        What does it mean? (Simple English)
                      </span>
                      <p className="text-xs text-[#2D2226] leading-relaxed font-medium">
                        {activeBranch.whatDoesItMean}
                      </p>
                    </div>

                    {activeBranch.exactDefinition && (
                      <div className="space-y-1 p-3.5 rounded-2xl bg-amber-50/90 border border-amber-300 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block font-serif">
                          {boardConfig.definitionLabel}:
                        </span>
                        <blockquote className="text-xs italic text-[#2D2226] leading-relaxed">
                          "{activeBranch.exactDefinition}"
                        </blockquote>
                      </div>
                    )}

                    {activeBranch.symbolMeanings && activeBranch.symbolMeanings.length > 0 && (
                      <div className="space-y-1.5 p-3.5 rounded-2xl bg-white/90 border border-black/5 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                          Meaning of Symbols:
                        </span>
                        <ul className="space-y-1 text-xs text-[#2D2226]">
                          {activeBranch.symbolMeanings.map((sym, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-1.5 font-medium">
                              <span className="text-[#722F45] font-bold">&bull;</span>
                              <span>{sym}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="space-y-1.5 p-3.5 rounded-2xl bg-white/90 border border-black/5 shadow-2xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                        Key Points &amp; Properties ({activeBranch.keyPoints.length}):
                      </span>
                      <ul className="space-y-1 text-xs text-[#2D2226]">
                        {activeBranch.keyPoints.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-snug">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {activeBranch.formula && (
                      <div className="p-3.5 rounded-2xl bg-white/95 border border-amber-300 text-xs font-mono font-bold text-[#722F45] shadow-2xs leading-relaxed break-words overflow-x-auto">
                        {activeBranch.formula}
                      </div>
                    )}

                    {activeBranch.textbookExamples && activeBranch.textbookExamples.length > 0 && (
                      <div className="space-y-2 p-3.5 rounded-2xl bg-purple-50/80 border border-purple-200 text-xs shadow-2xs">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-900 block">
                          Textbook Solved Example:
                        </span>
                        {activeBranch.textbookExamples.map((ex, eIdx) => (
                          <div key={eIdx} className="space-y-1.5 bg-white p-2.5 rounded-xl border border-purple-200">
                            <strong className="text-purple-950 font-bold block">{ex.problem}</strong>
                            <div className="space-y-1">
                              {ex.solutionSteps.map((step, sIdx) => (
                                <div key={sIdx} className="text-[11px] text-[#2D2226] leading-relaxed">
                                  <span className="font-bold text-purple-700 mr-1">{sIdx + 1}.</span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeBranch.commonMistakes && activeBranch.commonMistakes.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-300 text-xs text-rose-950 space-y-1 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-900 block">
                          Common Student Mistake:
                        </span>
                        {activeBranch.commonMistakes.map((m, mIdx) => (
                          <p key={mIdx} className="leading-relaxed font-medium">⚠️ {m}</p>
                        ))}
                      </div>
                    )}

                    {activeBranch.practiceQuestions && activeBranch.practiceQuestions.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200 text-xs text-indigo-950 space-y-1.5 shadow-2xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900 block">
                          Practice Question:
                        </span>
                        {activeBranch.practiceQuestions.map((pq, qIdx) => (
                          <div key={qIdx} className="space-y-1 bg-white p-2.5 rounded-xl border border-indigo-100">
                            <p className="font-bold">{pq.question}</p>
                            <p className="text-emerald-800 font-bold text-[11px]">✓ Answer: {pq.answer}</p>
                            <p className="text-[#3D2C33] text-[11px] leading-relaxed">{pq.explanation}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeBranch.realLifeApp && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('reallife');
                          chapterTabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="w-full text-left p-3.5 rounded-2xl bg-emerald-100/80 hover:bg-emerald-100 border border-emerald-300 hover:border-emerald-500 text-xs text-emerald-950 font-medium transition-colors cursor-pointer"
                      >
                        <strong>Real-Life: </strong>{activeBranch.realLifeApp}
                        <span className="block mt-1 text-[11px] font-bold text-emerald-800">
                          Open Real-Life Uses Tab ►
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('concepts');
                        chapterTabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="w-full py-2.5 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      <BookOpen className="w-4 h-4 text-amber-300" />
                      <span>Open Full Concept Notes Tab ►</span>
                    </button>

                  </div>
                ) : (
                  <div className="p-6 text-center rounded-3xl bg-white border border-[#D5A3AE]/50 text-gray-500">
                    Select a branch to inspect its details.
                  </div>
                )}
              </div>

            </div>
          ) : null}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2B: INTERACTIVE CONCEPT VISUALIZATION                                 */}
      {/* ========================================================================= */}
      {activeTab === 'visualization' && (
        <ConceptVisualizationPanel
          subjectTitle={currentSubject.subjectTitle}
          chapter={currentChapter}
          selectedTopic={activeTopic}
          boardLabel={boardConfig.shortName}
          classLevel={selectedClass}
          stream={selectedStream}
        />
      )}

      {/* ========================================================================= */}
      {/* TAB 3: REAL-LIFE USES                                                     */}
      {/* ========================================================================= */}
      {activeTab === 'reallife' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-1">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-emerald-600" />
              Real-Life Applications &bull; Chapter {currentChapter.chapterNumber} ({currentChapter.chapterName})
              {activeTopic ? ` • ${activeTopic.title}` : ''}
            </h3>
            <p className="text-xs text-[#6C555C]">
              Relatable real-world scenarios explaining how <strong>{activeTopic ? activeTopic.title : currentChapter.chapterName}</strong> is applied across everyday life, industries, practical situations, and careers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {enhancedRealLifeUses.length > 0 ? (
              enhancedRealLifeUses.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 md:p-8 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/60 space-y-5 shadow-xs hover:border-[#722F45] transition-colors"
                >
                  <div className="flex items-center gap-3 border-b border-[#D5A3AE]/30 pb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#722F45] text-white flex items-center justify-center shadow-xs shrink-0">
                      {renderIconByName(item.iconName, "w-6 h-6 text-amber-300")}
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
                        Application #{idx + 1}
                      </span>
                      <h4 className="font-extrabold text-base text-[#2D2226]">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1.5 shadow-2xs">
                      <strong className="text-[#722F45] block font-extrabold text-[11px] uppercase tracking-wider">
                        1. What is this concept used for?
                      </strong>
                      <p className="text-[#3D2C33] leading-relaxed">
                        {item.whatIsItUsedFor || item.scenario}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1.5 shadow-2xs">
                      <strong className="text-[#722F45] block font-extrabold text-[11px] uppercase tracking-wider">
                        2. Where is it used in the real world?
                      </strong>
                      <p className="text-[#3D2C33] leading-relaxed">
                        {item.whereIsItUsed || 'Applied across professional laboratories, corporate sectors, industry engineering, and daily workflows.'}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1.5 shadow-2xs">
                      <strong className="text-[#722F45] block font-extrabold text-[11px] uppercase tracking-wider">
                        3. Simple, relatable example
                      </strong>
                      <p className="text-[#3D2C33] leading-relaxed">
                        {item.relatableExample || item.scenario}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1.5 shadow-2xs">
                      <strong className="text-[#722F45] block font-extrabold text-[11px] uppercase tracking-wider">
                        4. How is the concept applied?
                      </strong>
                      <p className="text-[#3D2C33] leading-relaxed">
                        {item.howIsItApplied || 'By measuring input variables, executing standard formulas or protocols, and evaluating outcomes.'}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1.5 shadow-2xs md:col-span-2 lg:col-span-2">
                      <strong className="text-[#722F45] block font-extrabold text-[11px] uppercase tracking-wider">
                        5. Industries, jobs or careers
                      </strong>
                      <p className="text-[#3D2C33] leading-relaxed">
                        {item.industriesAndCareers || 'Researchers, Industry Specialists, Engineers, Corporate Analysts, and Domain Practitioners.'}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center rounded-3xl bg-white border border-[#D5A3AE]/50 text-gray-500">
                Real-life applications for this chapter are currently being updated.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: QUIZ GAME                                                          */}
      {/* ========================================================================= */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          
          {/* Quiz Stats & Difficulty Filter Bar */}
          <div className="p-5 rounded-3xl bg-white border border-[#D5A3AE]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                  {boardConfig.shortName} &bull; {selectedClass} &bull; {selectedStream} &bull; Ch. {currentChapter.chapterNumber}
                </span>
                <h3 className="font-extrabold text-sm text-[#2D2226]">
                  {activeTopic ? activeTopic.title : currentChapter.chapterName} — Topic Quiz ({filteredQuizQuestions.length} MCQs)
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#722F45] bg-[#FAF4EE] px-3 py-1.5 rounded-xl border border-[#D5A3AE]">
                Answered: {answeredQuizCount} / {topicQuiz10MCQs.length}
              </span>
              <span className="text-xs font-bold text-[#722F45] bg-amber-100 px-3 py-1.5 rounded-xl border border-amber-300">
                Score: {currentChapterQuizScore} / {topicQuiz10MCQs.length}
              </span>
              <button
                onClick={handleResetQuiz}
                className="px-3 py-1.5 rounded-xl border border-[#D5A3AE] text-xs font-bold text-[#722F45] hover:bg-[#D5A3AE]/20 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Quiz</span>
              </button>
            </div>
          </div>

          {/* Difficulty Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-[#722F45] mr-1">Difficulty:</span>
            {(['All', 'Easy', 'Medium', 'Challenging'] as const).map(diff => (
              <button
                key={diff}
                onClick={() => setQuizDifficultyFilter(diff)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  quizDifficultyFilter === diff
                    ? 'bg-[#722F45] text-white shadow-2xs'
                    : 'bg-white border border-[#D5A3AE]/50 text-[#5A454C] hover:bg-[#D5A3AE]/20'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          {/* Quiz Question Cards */}
          <div className="space-y-6">
            {filteredQuizQuestions.map((q, idx) => {
              const selectedIdx = selectedAnswers[q.id];
              const isAnswered = selectedIdx !== undefined;
              const isCorrect = selectedIdx === q.correctAnswerIndex;

              return (
                <div
                  key={q.id}
                  className={`p-6 rounded-3xl border-2 transition-all shadow-xs space-y-4 bg-white ${
                    isAnswered
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-50/20'
                        : 'border-rose-400 bg-rose-50/20'
                      : 'border-[#D5A3AE]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-2.5 py-0.5 rounded">
                      Question {idx + 1} &bull; {q.difficulty}
                    </span>
                    {isAnswered && (
                      <span className={`text-xs font-extrabold px-3 py-0.5 rounded-full ${
                        isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {isCorrect ? 'Correct! +1' : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <h4 className="font-extrabold text-sm text-[#2D2226] leading-snug">
                    {q.question}
                  </h4>

                  {/* Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      let btnStyle = 'bg-[#FAF4EE] border-[#D5A3AE]/50 text-[#2D2226] hover:bg-[#D5A3AE]/30';
                      if (isAnswered) {
                        if (optIdx === q.correctAnswerIndex) {
                          btnStyle = 'bg-emerald-600 text-white border-emerald-700 font-bold';
                        } else if (optIdx === selectedIdx) {
                          btnStyle = 'bg-rose-600 text-white border-rose-700 font-bold';
                        } else {
                          btnStyle = 'bg-gray-100 border-gray-200 text-gray-400 opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleSelectQuizOption(q.id, optIdx, q.correctAnswerIndex)}
                          className={`p-3.5 rounded-2xl border text-xs text-left transition-all cursor-pointer font-medium ${btnStyle}`}
                        >
                          <span className="font-bold mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Instant Explanation Callout */}
                  {showQuizExplanations[q.id] && (
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 space-y-1 text-xs text-amber-950 shadow-2xs">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <strong className="text-amber-900 font-extrabold">
                          Correct Answer: {String.fromCharCode(65 + q.correctAnswerIndex)}. {q.options[q.correctAnswerIndex]}
                        </strong>
                      </div>
                      <p className="leading-relaxed pt-1">{q.explanation}</p>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: PRACTICE ZONE                                                      */}
      {/* ========================================================================= */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-1">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <Target className="w-4 h-4 text-blue-600" />
              Practice Zone &bull; Chapter {currentChapter.chapterNumber}
            </h3>
            <p className="text-xs text-[#6C555C]">
              Work through step-by-step problem sets with progressive hints and complete textbook-level solutions.
            </p>
          </div>

          <div className="space-y-6">
            {currentChapter.practiceProblems.map((prob, idx) => (
              <div
                key={prob.id}
                className="p-6 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/60 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5A3AE]/40 pb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-2.5 py-0.5 rounded">
                    Problem {idx + 1} &bull; {prob.category}
                  </span>
                  <span className="text-xs font-bold text-[#722F45] font-mono">
                    {prob.title}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/40 space-y-1 font-medium text-xs text-[#2D2226]">
                  <p className="leading-relaxed">{prob.problemText}</p>
                </div>

                {/* Actions: Show Hint & Show Full Solution Buttons */}
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    onClick={() => setActiveHints(prev => ({ ...prev, [prob.id]: !prev[prob.id] }))}
                    className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-700" />
                    <span>{activeHints[prob.id] ? 'Hide Hint' : 'Show Step-by-Step Hint'}</span>
                  </button>

                  <button
                    onClick={() => setActiveExplanations(prev => ({ ...prev, [prob.id]: !prev[prob.id] }))}
                    className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    {activeExplanations[prob.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{activeExplanations[prob.id] ? 'Hide Full Solution' : 'Show Full Worked Solution'}</span>
                  </button>
                </div>

                {/* Hint Step-by-Step Box */}
                {activeHints[prob.id] && (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 space-y-2 text-xs text-amber-950 shadow-2xs">
                    <strong className="text-amber-900 font-extrabold block">Step-by-Step Guidance Hints:</strong>
                    <ul className="space-y-1">
                      {prob.hintStepByStep.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-1.5">
                          <span className="text-amber-700 font-bold">&bull;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Full Explanation Box */}
                {activeExplanations[prob.id] && (
                  <div className="p-5 rounded-2xl bg-white border-2 border-emerald-400 space-y-3 text-xs text-[#2D2226] shadow-md">
                    <strong className="text-emerald-900 font-extrabold text-sm block border-b border-emerald-200 pb-2">
                      Complete Step-by-Step Worked Explanation:
                    </strong>
                    <p className="whitespace-pre-wrap leading-relaxed font-medium">
                      {prob.fullExplanation}
                    </p>
                    <div className="p-3 rounded-xl bg-emerald-100 text-emerald-950 font-bold text-xs">
                      Final Answer: {prob.finalAnswer}
                    </div>
                  </div>
                )}

              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: MINI PROJECTS                                                      */}
      {/* ========================================================================= */}
      {activeTab === 'miniproject' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-1">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-purple-600" />
              Hands-On Mini Projects &bull; Chapter {currentChapter.chapterNumber}
            </h3>
            <p className="text-xs text-[#6C555C]">
              Practical student projects designed to apply classroom mathematics and science concepts in tangible ways!
            </p>
          </div>

          <div className="space-y-6">
            {currentChapter.miniProjects.map((proj) => (
              <div
                key={proj.id}
                className="p-6 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/60 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5A3AE]/40 pb-3">
                  <h4 className="font-extrabold text-base text-[#722F45]">
                    {proj.title}
                  </h4>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-white bg-[#722F45] px-2.5 py-0.5 rounded shrink-0">
                    Student Project
                  </span>
                </div>

                <div className="space-y-1 p-3.5 rounded-2xl bg-white border border-[#D5A3AE]/40">
                  <strong className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">Objective:</strong>
                  <p className="text-xs text-[#2D2226] font-medium leading-relaxed">{proj.objective}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 p-3.5 rounded-2xl bg-white border border-[#D5A3AE]/40">
                    <strong className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">Materials Required:</strong>
                    <ul className="space-y-1 text-xs text-[#2D2226]">
                      {proj.materialsRequired.map((mat, mIdx) => (
                        <li key={mIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5 p-3.5 rounded-2xl bg-white border border-[#D5A3AE]/40">
                    <strong className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">Project Steps:</strong>
                    <ol className="space-y-1 text-xs text-[#2D2226]">
                      {proj.steps.map((st, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">{st}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-300 text-purple-950 space-y-1">
                  <strong className="text-[10px] font-bold uppercase tracking-wider text-purple-900 block">Expected Learning Outcome:</strong>
                  <p className="text-xs font-medium leading-relaxed">{proj.expectedOutcome}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 7: MULTILINGUAL LEARNING RESOURCES (ENGLISH, HINDI, TELUGU)           */}
      {/* ========================================================================= */}
      {activeTab === 'resources' && (
        <div className="space-y-6">
          
          {/* Header & Language Filter Bar */}
          <div className="p-5 rounded-3xl bg-white border border-[#D5A3AE]/60 space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#722F45] flex items-center gap-1.5">
                  <Youtube className="w-4.5 h-4.5 text-red-600" />
                  Related Educational YouTube Videos &bull; {activeTopic ? activeTopic.title : currentChapter.chapterName}
                </h3>
                <p className="text-xs text-[#6C555C]">
                  Curriculum-matched YouTube video links for <strong>{boardConfig.shortName} &bull; {selectedClass} &bull; {currentSubject.subjectTitle}</strong> covering <strong>{activeTopic ? activeTopic.title : currentChapter.chapterName}</strong> with zero unrelated topics.
                </p>
              </div>

              <span className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-xl shrink-0">
                {topicYouTubeVideos.length} Relevant Video Links
              </span>
            </div>

            {/* Language Selection Filter Bar */}
            <div className="flex items-center gap-2 pt-2 border-t border-[#D5A3AE]/40 flex-wrap">
              <span className="text-xs font-bold text-[#722F45] mr-1">Select Video Language:</span>
              {Array.from(new Set(['All', 'English', 'Hindi', activeRegionalLanguage])).map(lang => {
                const isActive = resourceLangFilter === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => setResourceLangFilter(lang)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#722F45] text-white shadow-xs ring-2 ring-[#722F45]/30'
                        : 'bg-[#FAF4EE] border border-[#D5A3AE]/60 text-[#5A454C] hover:bg-[#D5A3AE]/30'
                    }`}
                  >
                    <span>{lang === 'All' ? 'All Languages' : lang}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Multilingual Video Resource Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topicYouTubeVideos
              .filter(res => resourceLangFilter === 'All' || res.language === resourceLangFilter || !res.language)
              .map((res) => {
                const langBadgeColor = res.language === 'English'
                  ? 'bg-blue-100 text-blue-800 border-blue-300'
                  : res.language === 'Hindi'
                  ? 'bg-orange-100 text-orange-800 border-orange-300'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-300';

                return (
                  <a
                    key={res.id}
                    href={res.searchQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/60 hover:border-[#722F45] transition-all space-y-3 shadow-xs group block hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded border ${langBadgeColor}`}>
                          {res.language ? `${res.language}` : 'Multilingual'}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 bg-red-100 px-2.5 py-0.5 rounded border border-red-200">
                          {res.topicType}
                        </span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#722F45] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>

                    <div>
                      {res.topicName && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                          Topic: {res.topicName}
                        </span>
                      )}
                      <h4 className="font-extrabold text-sm text-[#2D2226] group-hover:text-[#722F45] leading-snug mt-0.5">
                        {res.title}
                      </h4>
                    </div>

                    <p className="text-xs text-[#5A454C] leading-relaxed">
                      {res.description}
                    </p>

                    <div className="pt-2 border-t border-[#D5A3AE]/40 flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-[#722F45] font-bold">
                      <span>Channel: {res.channelName || res.sourceName}</span>
                      {res.teacherName && <span className="text-gray-600 font-semibold">&bull; {res.teacherName}</span>}
                    </div>

                    <div className="w-full py-2 rounded-xl bg-[#722F45] text-white text-xs font-bold text-center group-hover:bg-[#5C2436] transition-colors flex items-center justify-center gap-2">
                      <PlayCircle className="w-4 h-4 text-amber-300" />
                      <span>Watch Video on YouTube ►</span>
                    </div>
                  </a>
                );
              })}
          </div>

        </div>
      )}

      </>
      )}

    </div>
  );
};
