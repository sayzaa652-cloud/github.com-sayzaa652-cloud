import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  TrendingUp, FolderGit2, ChevronRight, Globe, AlertCircle,
  GraduationCap, Info, MapPin, Filter, RotateCcw, CheckCircle2, Clock, Sparkles,
  Search, Archive, Layers
} from 'lucide-react';
import {
  SALARY_INSIGHTS_DATA,
  SALARY_LOCATIONS,
  SALARY_DISCLAIMER_BANNER,
  INDUSTRY_PROJECTS_DATA,
  formatINRAnnualRange,
  formatINRMonthlyApproxRange,
  formatUSDAnnualRange
} from '../data/careerAndSalaryData';
import {
  PROJECT_STREAMS,
  PROJECT_ACADEMIC_LEVELS,
  SAMPLE_PROJECT_DISCLAIMER,
  resolveProjectFiltersFromProfile
} from '../data/projects';
import { storageService } from '../services/storageService';
import { HandsOnProjectGuideView } from './HandsOnProjectGuideView';
import { ProjectSubmissionVault } from './ProjectSubmissionVault';
import { HandsOnProjectsAboutAndGuideBar } from './HandsOnProjectsGuidancePanels';
import {
  WORK_STATUS_META,
  getEffectiveWorkStatus,
  getProjectRecommendationDetails
} from '../utils/projectStudioHelpers';
import {
  StudentProfile,
  SalaryLocationCountry,
  ProjectStreamId,
  ProjectAcademicLevel,
  ProjectProgressRecord,
  ProjectWorkStatus,
  ProjectSubmissionStatus,
  ProjectStudioSubmissionRecord
} from '../types';

interface CareerGuidanceSectionProps {
  profile: StudentProfile | null;
  onExploreCourses: () => void;
  onOpenRoadmap: () => void;
}

const matchesProjectFilters = (
  project: (typeof INDUSTRY_PROJECTS_DATA)[number],
  streamId: ProjectStreamId | 'All',
  specialization: string,
  academicLevel: ProjectAcademicLevel | 'All',
  difficulty: 'All' | 'Beginner' | 'Intermediate' | 'Capstone'
) => {
  if (streamId !== 'All' && project.streamId !== streamId) return false;
  if (specialization !== 'All' && project.specialization !== specialization) return false;
  if (
    academicLevel !== 'All' &&
    project.academicLevel !== academicLevel &&
    !project.applicableLevels.includes(academicLevel)
  ) {
    return false;
  }
  if (difficulty !== 'All' && project.level !== difficulty) return false;
  return true;
};

export const CareerGuidanceSection: React.FC<CareerGuidanceSectionProps> = ({
  profile,
  onExploreCourses: _onExploreCourses,
  onOpenRoadmap: _onOpenRoadmap
}) => {
  const [activeTab, setActiveTab] = useState<'salary' | 'projects'>('salary');
  const [locationCountry, setLocationCountry] = useState<SalaryLocationCountry>('IN');
  const [selectedPathway, setSelectedPathway] = useState<string>('All');

  const profileMatch = useMemo(() => resolveProjectFiltersFromProfile(profile), [profile]);

  // Resolve safe initial project filters (widen gracefully if narrow combo yields 0)
  const initialProjectFilters = useMemo(() => {
    if (!profileMatch.isEligible) {
      return {
        streamId: 'All' as const,
        specialization: 'All',
        academicLevel: 'All' as const
      };
    }
    const { streamId, specialization, academicLevel } = profileMatch;
    if (
      INDUSTRY_PROJECTS_DATA.some((p) =>
        matchesProjectFilters(p, streamId, specialization, academicLevel, 'All')
      )
    ) {
      return { streamId, specialization, academicLevel };
    }
    if (
      INDUSTRY_PROJECTS_DATA.some((p) =>
        matchesProjectFilters(p, streamId, specialization, 'All', 'All')
      )
    ) {
      return { streamId, specialization, academicLevel: 'All' as const };
    }
    if (
      INDUSTRY_PROJECTS_DATA.some((p) =>
        matchesProjectFilters(p, streamId, 'All', academicLevel, 'All')
      )
    ) {
      return { streamId, specialization: 'All', academicLevel };
    }
    return {
      streamId,
      specialization: 'All',
      academicLevel: 'All' as const
    };
  }, [profileMatch]);

  const [selectedStreamId, setSelectedStreamId] = useState<ProjectStreamId | 'All'>(
    initialProjectFilters.streamId
  );
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>(
    initialProjectFilters.specialization
  );
  const [selectedAcademicLevel, setSelectedAcademicLevel] = useState<ProjectAcademicLevel | 'All'>(
    initialProjectFilters.academicLevel
  );
  const [selectedProjectLevel, setSelectedProjectLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Capstone'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<string>('All');
  const [selectedCareerRelevance, setSelectedCareerRelevance] = useState<string>('All');
  const [selectedWorkStatus, setSelectedWorkStatus] = useState<ProjectWorkStatus | 'All'>('All');
  const [selectedSubmissionStatus, setSelectedSubmissionStatus] = useState<ProjectSubmissionStatus | 'All'>('All');
  const [activeCollection, setActiveCollection] = useState<
    'all' | 'recommended' | 'foundation' | 'applied' | 'capstone' | 'in_progress' | 'ready_to_submit' | 'submitted'
  >('all');
  const [studioViewMode, setStudioViewMode] = useState<'catalog' | 'vault'>('catalog');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [initialWorkspaceTab, setInitialWorkspaceTab] = useState<
    'overview' | 'deliverables' | 'report' | 'presentation' | 'submit'
  >('overview');
  const [projectsProgress, setProjectsProgress] = useState<Record<string, ProjectProgressRecord>>(() =>
    storageService.getHandsOnProjectsProgress()
  );
  const [serverSubmissions, setServerSubmissions] = useState<ProjectStudioSubmissionRecord[]>([]);
  const [isLoadingSubmissions, setIsLoadingSubmissions] = useState<boolean>(false);
  const [submissionsError, setSubmissionsError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const projectsTopRef = useRef<HTMLDivElement | null>(null);
  const userSkills = useMemo(() => storageService.getAvailableStudentSkillsSummary(), []);

  const loadSubmissions = React.useCallback(async () => {
    setIsLoadingSubmissions(true);
    setSubmissionsError(null);
    const res = await storageService.fetchProjectSubmissionsWithStatus();
    setIsLoadingSubmissions(false);
    if (!res.ok) {
      setSubmissionsError(res.error || 'Could not load saved submissions.');
      return;
    }
    setServerSubmissions(res.submissions);
  }, []);

  useEffect(() => {
    void loadSubmissions();
  }, [loadSubmissions]);

  // Sync smart defaults if student updates profile
  useEffect(() => {
    setSelectedStreamId(initialProjectFilters.streamId);
    setSelectedSpecialization(initialProjectFilters.specialization);
    setSelectedAcademicLevel(initialProjectFilters.academicLevel);
    setSelectedProjectId(null);
  }, [initialProjectFilters]);

  const pathwayOptions = useMemo(() => {
    const unique = Array.from(new Set(SALARY_INSIGHTS_DATA.map((item) => item.careerPathway)));
    return ['All', ...unique];
  }, []);

  const filteredSalaryInsights = useMemo(() => {
    if (selectedPathway === 'All') return SALARY_INSIGHTS_DATA;
    return SALARY_INSIGHTS_DATA.filter((item) => item.careerPathway === selectedPathway);
  }, [selectedPathway]);

  const activeLocationMeta = useMemo(
    () => SALARY_LOCATIONS.find((loc) => loc.id === locationCountry) || SALARY_LOCATIONS[0],
    [locationCountry]
  );

  const specializationOptions = useMemo(() => {
    if (selectedStreamId !== 'All') {
      const streamCfg = PROJECT_STREAMS.find((s) => s.id === selectedStreamId);
      return streamCfg ? streamCfg.specializations : [];
    }
    return PROJECT_STREAMS.flatMap((s) => s.specializations);
  }, [selectedStreamId]);

  const formatOptions = useMemo(
    () => Array.from(new Set(INDUSTRY_PROJECTS_DATA.map((p) => p.projectFormat))).sort(),
    []
  );

  const skillOptions = useMemo(
    () => Array.from(new Set(INDUSTRY_PROJECTS_DATA.flatMap((p) => p.skillsPracticed))).sort(),
    []
  );

  const streamCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    for (const stream of PROJECT_STREAMS) {
      counts[stream.id] = 0;
    }
    for (const project of INDUSTRY_PROJECTS_DATA) {
      if (matchesProjectFilters(project, 'All', 'All', selectedAcademicLevel, selectedProjectLevel)) {
        counts.All += 1;
        counts[project.streamId] = (counts[project.streamId] || 0) + 1;
      }
    }
    return counts;
  }, [selectedAcademicLevel, selectedProjectLevel]);

  const studioProgressSummary = useMemo(() => {
    let inProgress = 0;
    let readyToSubmit = 0;
    let submitted = 0;
    const submittedIds = new Set<string>();

    serverSubmissions.forEach((s) => {
      if (s?.projectId) submittedIds.add(s.projectId);
    });

    INDUSTRY_PROJECTS_DATA.forEach((project) => {
      const rec = projectsProgress[project.id];
      const workStatus = getEffectiveWorkStatus(rec);
      const isSubmitted = rec?.submissionStatus === 'submitted' || submittedIds.has(project.id);
      if (workStatus === 'planning' || workStatus === 'in_progress') {
        inProgress += 1;
      }
      if (workStatus === 'ready_to_submit' || (workStatus === 'completed' && !isSubmitted)) {
        readyToSubmit += 1;
      }
      if (isSubmitted) {
        submitted += 1;
      }
    });

    return {
      inProgress,
      readyToSubmit,
      submitted,
      submittedProjectIds: submittedIds,
    };
  }, [projectsProgress, serverSubmissions]);

  const recommendedEntries = useMemo(() => {
    if (!profile || !profileMatch.isEligible || !profileMatch.matchedLabel) return [];
    let candidates = INDUSTRY_PROJECTS_DATA.filter((p) =>
      matchesProjectFilters(
        p,
        profileMatch.streamId,
        profileMatch.specialization,
        profileMatch.academicLevel,
        'All'
      )
    );
    if (candidates.length === 0) {
      candidates = INDUSTRY_PROJECTS_DATA.filter((p) =>
        matchesProjectFilters(p, profileMatch.streamId, 'All', profileMatch.academicLevel, 'All')
      );
    }
    if (candidates.length === 0 && profileMatch.streamId !== 'All') {
      candidates = INDUSTRY_PROJECTS_DATA.filter((p) => p.streamId === profileMatch.streamId);
    }
    return candidates
      .map((project) => ({
        project,
        ...getProjectRecommendationDetails(
          project,
          profile,
          profileMatch.streamId,
          profileMatch.specialization,
          profileMatch.academicLevel,
          userSkills
        ),
      }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  }, [profile, profileMatch, userSkills]);

  const recommendedProjects = useMemo(
    () => recommendedEntries.map((entry) => entry.project),
    [recommendedEntries]
  );

  const spotlightEntry = useMemo(() => {
    if (recommendedEntries.length === 0) return null;
    return (
      recommendedEntries.find(
        (entry) => !studioProgressSummary.submittedProjectIds.has(entry.project.id)
      ) || recommendedEntries[0]
    );
  }, [recommendedEntries, studioProgressSummary.submittedProjectIds]);

  const careerRelevanceOptions = useMemo(() => {
    const opts: Array<{ id: string; label: string }> = [];
    if (recommendedProjects.length > 0) {
      opts.push({
        id: 'profile_match',
        label: 'Aligned with My Profile, Interests & Goals',
      });
    }
    (profile?.interests || []).forEach((interest) => {
      const clean = interest.trim();
      if (!clean) return;
      const hasMatch = INDUSTRY_PROJECTS_DATA.some((p) =>
        `${p.title} ${p.problemStatement} ${p.fieldRelevance} ${p.specialization} ${p.skillsPracticed.join(' ')}`
          .toLowerCase()
          .includes(clean.toLowerCase())
      );
      if (hasMatch) {
        opts.push({ id: `interest:${clean}`, label: `Profile Interest: ${clean}` });
      }
    });
    PROJECT_STREAMS.forEach((s) => {
      opts.push({ id: `track:${s.id}`, label: s.label });
    });
    return opts;
  }, [recommendedProjects.length, profile?.interests]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INDUSTRY_PROJECTS_DATA.filter((project) => {
      if (
        !matchesProjectFilters(
          project,
          selectedStreamId,
          selectedSpecialization,
          selectedAcademicLevel,
          selectedProjectLevel
        )
      ) {
        return false;
      }

      if (selectedFormat !== 'All' && project.projectFormat !== selectedFormat) {
        return false;
      }

      if (selectedSkill !== 'All' && !project.skillsPracticed.includes(selectedSkill)) {
        return false;
      }

      if (selectedCareerRelevance !== 'All') {
        if (selectedCareerRelevance === 'profile_match') {
          if (!recommendedProjects.some((rp) => rp.id === project.id)) return false;
        } else if (selectedCareerRelevance.startsWith('interest:')) {
          const keyword = selectedCareerRelevance.slice('interest:'.length).toLowerCase();
          const haystack = `${project.title} ${project.problemStatement} ${project.fieldRelevance} ${project.specialization} ${project.skillsPracticed.join(' ')}`.toLowerCase();
          if (!haystack.includes(keyword)) return false;
        } else if (selectedCareerRelevance.startsWith('track:')) {
          const trackStream = selectedCareerRelevance.slice('track:'.length);
          if (project.streamId !== trackStream) return false;
        }
      }

      const rec = projectsProgress[project.id];
      const workStatus = getEffectiveWorkStatus(rec);
      const isSubmitted =
        rec?.submissionStatus === 'submitted' ||
        studioProgressSummary.submittedProjectIds.has(project.id);
      const subStatus: ProjectSubmissionStatus = isSubmitted ? 'submitted' : 'not_submitted';

      if (selectedWorkStatus !== 'All' && workStatus !== selectedWorkStatus) {
        return false;
      }

      if (selectedSubmissionStatus !== 'All' && subStatus !== selectedSubmissionStatus) {
        return false;
      }

      if (activeCollection === 'recommended') {
        if (!recommendedProjects.some((rp) => rp.id === project.id)) return false;
      } else if (activeCollection === 'foundation' && project.level !== 'Beginner') {
        return false;
      } else if (activeCollection === 'applied' && project.level !== 'Intermediate') {
        return false;
      } else if (activeCollection === 'capstone' && project.level !== 'Capstone') {
        return false;
      } else if (
        activeCollection === 'in_progress' &&
        workStatus !== 'planning' &&
        workStatus !== 'in_progress'
      ) {
        return false;
      } else if (
        activeCollection === 'ready_to_submit' &&
        workStatus !== 'ready_to_submit' &&
        !(workStatus === 'completed' && !isSubmitted)
      ) {
        return false;
      } else if (activeCollection === 'submitted' && !isSubmitted) {
        return false;
      }

      if (q) {
        const haystack = `${project.title} ${project.problemStatement} ${project.expectedOutput} ${project.specialization} ${project.streamLabel} ${project.skillsPracticed.join(' ')} ${project.techStack.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    selectedStreamId,
    selectedSpecialization,
    selectedAcademicLevel,
    selectedProjectLevel,
    selectedFormat,
    selectedSkill,
    selectedCareerRelevance,
    selectedWorkStatus,
    selectedSubmissionStatus,
    activeCollection,
    searchQuery,
    projectsProgress,
    studioProgressSummary.submittedProjectIds,
    recommendedProjects,
  ]);

  const activeGuideIndex = useMemo(
    () => (selectedProjectId ? filteredProjects.findIndex((p) => p.id === selectedProjectId) : -1),
    [selectedProjectId, filteredProjects]
  );

  const activeGuideProject = useMemo(() => {
    if (!selectedProjectId) return null;
    return INDUSTRY_PROJECTS_DATA.find((p) => p.id === selectedProjectId) || null;
  }, [selectedProjectId]);

  const handleSaveProjectProgress = (
    record: ProjectProgressRecord
  ): { ok: boolean; error?: string } => {
    const res = storageService.saveHandsOnProjectProgress(record);
    if (!res.ok) {
      setSaveError(res.error || 'Could not save progress to local storage.');
      return res;
    }
    setSaveError(null);
    setProjectsProgress((prev) => ({ ...prev, [record.projectId]: record }));
    if (Array.isArray(record.submissionsHistory) && record.submissionsHistory.length > 0) {
      setServerSubmissions((prev) => {
        const map = new Map(prev.map((s) => [s.submissionId, s]));
        record.submissionsHistory?.forEach((s) => map.set(s.submissionId, s));
        return Array.from(map.values()).sort((a, b) =>
          b.submittedAt.localeCompare(a.submittedAt)
        );
      });
    }
    return { ok: true };
  };

  const handleStreamSelect = (streamId: ProjectStreamId | 'All') => {
    setSelectedStreamId(streamId);
    setSelectedProjectId(null);
    if (streamId === 'All') {
      setSelectedSpecialization('All');
      return;
    }
    const streamCfg = PROJECT_STREAMS.find((s) => s.id === streamId);
    if (streamCfg && !streamCfg.specializations.includes(selectedSpecialization)) {
      setSelectedSpecialization('All');
    }
  };

  const handleResetProjectFilters = () => {
    setSelectedStreamId('All');
    setSelectedSpecialization('All');
    setSelectedAcademicLevel('All');
    setSelectedProjectLevel('All');
    setSelectedFormat('All');
    setSelectedSkill('All');
    setSelectedCareerRelevance('All');
    setSelectedWorkStatus('All');
    setSelectedSubmissionStatus('All');
    setActiveCollection('all');
    setSearchQuery('');
    setSelectedProjectId(null);
  };

  const handleApplyProfileMatch = () => {
    setSelectedStreamId(initialProjectFilters.streamId);
    setSelectedSpecialization(initialProjectFilters.specialization);
    setSelectedAcademicLevel(initialProjectFilters.academicLevel);
    setSelectedProjectLevel('All');
    setSelectedFormat('All');
    setSelectedSkill('All');
    setSelectedCareerRelevance('All');
    setSelectedWorkStatus('All');
    setSelectedSubmissionStatus('All');
    setActiveCollection('all');
    setSearchQuery('');
    setStudioViewMode('catalog');
    setSelectedProjectId(null);
  };

  const openProjectGuide = (
    projectId: string,
    tab: 'overview' | 'deliverables' | 'report' | 'presentation' | 'submit' = 'overview'
  ) => {
    setInitialWorkspaceTab(tab);
    setSelectedProjectId(projectId);
    setStudioViewMode('catalog');
    requestAnimationFrame(() => {
      projectsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/25 px-3 py-1 rounded-full border border-[#D5A3AE]">
          Careers &amp; Future Jobs
        </span>
        <h1 className="text-3xl font-extrabold text-[#722F45] mt-2 font-serif-accent">
          Career Guidance, Salaries &amp; Projects
        </h1>
        <p className="text-sm text-[#6C555C] mt-1 leading-relaxed">
          Explore illustrative salary ranges by career stage, required qualifications, and hands-on projects for your resume.
        </p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:inline-flex p-1.5 rounded-2xl bg-[#DFCEBE] border border-[#D5A3AE]/50 shadow-inner w-full sm:w-auto gap-1.5 sm:gap-1">
          <button
            onClick={() => setActiveTab('salary')}
            className={`flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'salary'
                ? 'bg-[#722F45] text-white shadow-md'
                : 'text-[#2D2226] hover:text-[#722F45]'
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            <span>Salary Ranges</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-[#722F45] text-white shadow-md'
                : 'text-[#2D2226] hover:text-[#722F45]'
            }`}
          >
            <FolderGit2 className="w-4 h-4 shrink-0" />
            <span>Hands-On Projects</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/20">
              {INDUSTRY_PROJECTS_DATA.length}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: SALARY RANGES */}
      {activeTab === 'salary' && (
        <div className="space-y-6">

          {/* Indicative Estimate Disclaimer Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-300/80 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-950 bg-amber-200/80 px-2.5 py-1 rounded-md border border-amber-300">
                <AlertCircle className="w-3.5 h-3.5 text-amber-900 shrink-0" />
                {SALARY_DISCLAIMER_BANNER.badge}
              </span>
              <span className="text-[11px] font-semibold text-amber-900">
                Showing: {activeLocationMeta.payTypeLabel}
              </span>
            </div>
            <p className="text-xs text-amber-950 leading-relaxed">
              <strong className="font-bold">{SALARY_DISCLAIMER_BANNER.title}: </strong>
              {SALARY_DISCLAIMER_BANNER.body}
            </p>
          </div>

          {/* Location Selector & Career Pathway Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/50">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Location &amp; Currency (India Default)</span>
              </div>
              <p className="text-[11px] text-[#6C555C]">
                Salaries differ by country and local market. Select a specific country below—no global average is used.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              {/* Country Selector */}
              <div className="grid grid-cols-2 sm:flex items-center gap-1 bg-[#DFCEBE] p-1 rounded-xl text-xs font-bold">
                {SALARY_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setLocationCountry(loc.id)}
                    className={`px-3 py-2 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                      locationCountry === loc.id
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'text-[#2D2226] hover:text-[#722F45]'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span>{loc.shortLabel}</span>
                  </button>
                ))}
              </div>

              {/* Career Pathway Filter */}
              <select
                aria-label="Filter by career pathway"
                value={selectedPathway}
                onChange={(e) => setSelectedPathway(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] focus:outline-none focus:border-[#722F45] cursor-pointer"
              >
                {pathwayOptions.map((pathway) => (
                  <option key={pathway} value={pathway}>
                    {pathway === 'All' ? `All Career Pathways (${SALARY_INSIGHTS_DATA.length} Roles)` : pathway}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Salary Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSalaryInsights.map((item) => (
              <div
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  {/* Pathway & Estimate Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/25 px-2.5 py-0.5 rounded">
                      {item.careerPathway}
                    </span>
                    <span className="text-[10px] font-bold text-amber-900 bg-amber-100 border border-amber-300/80 px-2 py-0.5 rounded">
                      {item.isIllustrativeEstimate
                        ? 'Illustrative estimate • Not guaranteed'
                        : 'Indicative estimate • Not guaranteed'}
                    </span>
                  </div>

                  {/* Distinct Career Role Title */}
                  <div>
                    <h3 className="font-extrabold text-base sm:text-lg text-[#722F45] leading-snug">
                      {item.roleTitle}
                    </h3>
                    <p className="text-[11px] font-medium text-[#6C555C] mt-0.5">
                      {locationCountry === 'IN'
                        ? 'India • Approx. annual gross salary / CTC'
                        : 'United States • Approx. annual gross base salary'}
                    </p>
                  </div>

                  {/* Qualification & Training Pathway Note */}
                  <div className="p-3 rounded-xl bg-white/80 border border-[#D5A3AE]/50 text-xs text-[#2D2226] space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#722F45]">
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span>Required Qualification &amp; Training Pathway</span>
                    </div>
                    <p className="text-[11px] text-[#5A454C] leading-relaxed">
                      {item.qualificationAndTrainingNote}
                    </p>
                  </div>

                  {/* Career Stages */}
                  <div className="space-y-2.5">
                    {item.stages.map((stage) => {
                      const inrRange = stage.indiaAnnualGrossCTC;
                      const usdRange = stage.usAnnualGrossUSD;

                      return (
                        <div
                          key={stage.stageKey}
                          className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/45 space-y-1.5"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5">
                            <div className="space-y-0.5">
                              <span className="text-xs font-extrabold text-[#2D2226] block">
                                {stage.stageLabel}
                              </span>
                              <span className="text-[11px] font-medium text-[#6C555C] block">
                                Experience / Stage: {stage.typicalExperience}
                              </span>
                            </div>

                            <div className="sm:text-right tabular-nums shrink-0">
                              {locationCountry === 'IN' ? (
                                inrRange ? (
                                  <>
                                    <strong className="text-xs sm:text-sm font-extrabold text-[#722F45] block">
                                      {formatINRAnnualRange(inrRange)}
                                    </strong>
                                    <span className="text-[10px] font-semibold text-[#6C555C] block">
                                      Approx. annual gross CTC
                                    </span>
                                    <span className="text-[10px] font-medium text-[#5A454C] block mt-0.5">
                                      {formatINRMonthlyApproxRange(inrRange)} (not take-home pay)
                                    </span>
                                  </>
                                ) : (
                                  <span className="text-[11px] text-[#6C555C] italic">
                                    Estimate not available
                                  </span>
                                )
                              ) : usdRange ? (
                                <>
                                  <strong className="text-xs sm:text-sm font-extrabold text-[#722F45] block">
                                    {formatUSDAnnualRange(usdRange)}
                                  </strong>
                                  <span className="text-[10px] font-semibold text-[#6C555C] block">
                                    United States • Approx. annual gross base
                                  </span>
                                </>
                              ) : (
                                <span className="text-[11px] font-medium text-amber-900 bg-amber-50 border border-amber-200 px-2 py-1 rounded inline-block">
                                  {stage.usUnavailableReason || 'US benchmark not available'}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="pt-1.5 border-t border-[#D5A3AE]/25 text-[11px] text-[#5A454C] leading-relaxed">
                            <strong className="text-[#722F45]">Qualification &amp; skills needed: </strong>
                            {stage.qualificationAndSkills}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Top Hiring Sectors */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#2D2226]">Top Hiring Sectors:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.topHiringSectors.map((sector, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[10px] bg-white border border-[#D5A3AE]/50 text-[#722F45] font-medium"
                        >
                          {sector}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Impact, Pay Variation & Source/Estimate Footer */}
                <div className="pt-3 border-t border-[#D5A3AE]/35 space-y-2 text-[11px]">
                  <p className="text-[#5A454C] italic leading-relaxed">
                    {item.aiImpactProjection}
                  </p>
                  <p className="text-[#6C555C] flex items-start gap-1.5 leading-relaxed">
                    <Info className="w-3.5 h-3.5 text-[#722F45] shrink-0 mt-0.5" />
                    <span>{item.payVariationNote}</span>
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px] font-semibold text-[#8C4057]">
                    <span>Indicative estimate — not guaranteed</span>
                    <span>
                      {item.source && item.lastUpdated
                        ? `Source: ${item.source} • Updated: ${item.lastUpdated}`
                        : item.source
                        ? `Source: ${item.source}`
                        : 'Illustrative student planning benchmark (no external survey cited)'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 2: HANDS-ON PROJECT STUDIO */}
      {activeTab === 'projects' && (
        <div ref={projectsTopRef} className="space-y-6">
          {!profileMatch.isEligible ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/25 px-2.5 py-1 rounded-md border border-[#D5A3AE]">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>Degree / UG &amp; MBA / PG Eligibility</span>
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#722F45]">
                Hands-On Projects Are Reserved for Degree &amp; Postgraduate Learners
              </h2>
              <p className="text-xs sm:text-sm text-[#2D2226] leading-relaxed max-w-3xl">
                {profileMatch.ineligibilityReason ||
                  'Hands-On Projects are designed specifically for Degree / Undergraduate, Diploma, and MBA / Postgraduate & Professional students. Explore Courses, Career Roadmaps, Salary Ranges, and Study Planet tailored to your current stage.'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={_onExploreCourses}
                  className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Explore Eligible Courses
                </button>
                <button
                  type="button"
                  onClick={_onOpenRoadmap}
                  className="px-4 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 hover:border-[#722F45] text-[#722F45] text-xs font-bold cursor-pointer transition-colors"
                >
                  Open Career Roadmap
                </button>
              </div>
            </div>
          ) : activeGuideProject ? (
            <HandsOnProjectGuideView
              project={activeGuideProject}
              progress={projectsProgress[activeGuideProject.id]}
              onSaveProgress={handleSaveProjectProgress}
              onBack={() => {
                setSelectedProjectId(null);
                requestAnimationFrame(() => {
                  projectsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
              }}
              onSelectNeighbor={(id) => openProjectGuide(id)}
              prevProject={activeGuideIndex > 0 ? filteredProjects[activeGuideIndex - 1] : null}
              nextProject={
                activeGuideIndex >= 0 && activeGuideIndex < filteredProjects.length - 1
                  ? filteredProjects[activeGuideIndex + 1]
                  : null
              }
              currentIndex={activeGuideIndex >= 0 ? activeGuideIndex : 0}
              totalFiltered={filteredProjects.length}
              initialWorkspaceTab={initialWorkspaceTab}
            />
          ) : (
            <>
              {/* Project Studio Header + Mode Switcher (Catalog vs Submission Vault) */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 space-y-4 shadow-xs">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/25 px-2.5 py-1 rounded-md border border-[#D5A3AE]">
                        <FolderGit2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Project Studio • {INDUSTRY_PROJECTS_DATA.length} Projects Across {PROJECT_STREAMS.length} Streams</span>
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#722F45]">
                      Hands-On Project Studio &amp; Deliverable Workspace
                    </h2>
                    <p className="text-xs text-[#5A454C] leading-relaxed max-w-2xl">
                      <strong className="text-[#722F45]">Sample college-style project library: </strong>
                      {SAMPLE_PROJECT_DISCLAIMER}
                    </p>
                  </div>

                  {/* Catalog vs Submission Vault Toggle */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setStudioViewMode('catalog')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        studioViewMode === 'catalog'
                          ? 'bg-[#722F45] text-white shadow-xs'
                          : 'bg-white border border-[#D5A3AE]/70 text-[#722F45] hover:border-[#722F45]'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Project Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudioViewMode('vault')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        studioViewMode === 'vault'
                          ? 'bg-[#722F45] text-white shadow-xs'
                          : 'bg-white border border-[#D5A3AE]/70 text-[#722F45] hover:border-[#722F45]'
                      }`}
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>Submission Vault ({studioProgressSummary.submitted})</span>
                    </button>
                  </div>
                </div>

                {/* Real Progress Summary Strip (Computed Strictly from Saved Records) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        In Progress
                      </span>
                      <strong className="text-lg font-extrabold text-amber-900">
                        {studioProgressSummary.inProgress}
                      </strong>
                    </div>
                    <Clock className="w-4 h-4 text-amber-700" />
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        Ready to Submit
                      </span>
                      <strong className="text-lg font-extrabold text-purple-900">
                        {studioProgressSummary.readyToSubmit}
                      </strong>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-purple-700" />
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#6C555C] block">
                        Submitted
                      </span>
                      <strong className="text-lg font-extrabold text-emerald-800">
                        {studioProgressSummary.submitted}
                      </strong>
                    </div>
                    <Archive className="w-4 h-4 text-emerald-700" />
                  </div>
                </div>

                {/* Profile Context Strip */}
                <div className="pt-2 border-t border-[#D5A3AE]/35 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  {profile && profileMatch.matchedLabel ? (
                    <p className="text-[#6C555C]">
                      Active Student Profile Context:{' '}
                      <strong className="text-[#722F45]">{profileMatch.matchedLabel}</strong>
                    </p>
                  ) : (
                    <p className="text-[#6C555C]">
                      <strong className="text-[#722F45]">Explore All Eligible Projects: </strong>
                      No complete student profile is saved yet — browse any stream, academic level, or specialization freely.
                    </p>
                  )}

                  {profile && profileMatch.matchedLabel && studioViewMode === 'catalog' && (
                    <button
                      type="button"
                      onClick={handleApplyProfileMatch}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE]/70 hover:border-[#722F45] font-bold text-[#722F45] cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Apply Profile Match</span>
                    </button>
                  )}
                </div>
              </div>

              {saveError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-900">
                  <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Save failed: </strong>
                    {saveError}
                  </span>
                </div>
              )}

              {studioViewMode === 'vault' ? (
                <ProjectSubmissionVault
                  projects={INDUSTRY_PROJECTS_DATA}
                  projectsProgress={projectsProgress}
                  serverSubmissions={serverSubmissions}
                  isLoading={isLoadingSubmissions}
                  loadError={submissionsError}
                  onRetryLoad={loadSubmissions}
                  onOpenProject={(id) => openProjectGuide(id, 'submit')}
                />
              ) : (
                <>
                  {/* Beginner-Friendly About Hands-On Projects & Research/Tools Resource Guide */}
                  <HandsOnProjectsAboutAndGuideBar />

                  {/* Recommended Project Spotlight (Grounded in Real Profile Data) or Explore All State */}
                  {spotlightEntry && profile && profileMatch.matchedLabel ? (
                    <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#722F45]/35 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A454C]">
                          <span className="inline-flex items-center gap-1 font-extrabold text-[#722F45]">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Recommended Project Spotlight</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Matched from {profileMatch.matchedLabel}</span>
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#722F45]">
                          {spotlightEntry.project.title}
                        </h3>
                        <p className="text-xs text-[#2D2226] leading-relaxed max-w-3xl">
                          {spotlightEntry.project.problemStatement}
                        </p>
                        <p className="text-[11px] text-[#5A454C]">
                          <strong>Why recommended: </strong>
                          {spotlightEntry.reasons.length > 0
                            ? spotlightEntry.reasons.join(' · ')
                            : `Aligned with ${spotlightEntry.project.streamLabel} (${spotlightEntry.project.specialization}) at ${spotlightEntry.project.academicLevel} level.`}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openProjectGuide(spotlightEntry.project.id, 'overview')}
                          className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap"
                        >
                          <span>Open Project Studio</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="text-sm font-extrabold text-[#722F45]">
                          Explore All Eligible Projects ({INDUSTRY_PROJECTS_DATA.length})
                        </h3>
                        <p className="text-xs text-[#5A454C] leading-relaxed">
                          Add your Degree/PG specialization, career interests, or skills in your student profile to unlock a tailored spotlight recommendation—or browse any stream below.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Non-Empty Collections Strip */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { id: 'all', label: `Explore All (${INDUSTRY_PROJECTS_DATA.length})`, show: true },
                      {
                        id: 'recommended',
                        label: `Recommended (${recommendedProjects.length})`,
                        show: recommendedProjects.length > 0,
                      },
                      {
                        id: 'foundation',
                        label: `Foundation (${INDUSTRY_PROJECTS_DATA.filter((p) => p.level === 'Beginner').length})`,
                        show: INDUSTRY_PROJECTS_DATA.some((p) => p.level === 'Beginner'),
                      },
                      {
                        id: 'applied',
                        label: `Applied Projects (${INDUSTRY_PROJECTS_DATA.filter((p) => p.level === 'Intermediate').length})`,
                        show: INDUSTRY_PROJECTS_DATA.some((p) => p.level === 'Intermediate'),
                      },
                      {
                        id: 'capstone',
                        label: `Capstone (${INDUSTRY_PROJECTS_DATA.filter((p) => p.level === 'Capstone').length})`,
                        show: INDUSTRY_PROJECTS_DATA.some((p) => p.level === 'Capstone'),
                      },
                      {
                        id: 'in_progress',
                        label: `In Progress (${studioProgressSummary.inProgress})`,
                        show: studioProgressSummary.inProgress > 0,
                      },
                      {
                        id: 'ready_to_submit',
                        label: `Ready to Submit (${studioProgressSummary.readyToSubmit})`,
                        show: studioProgressSummary.readyToSubmit > 0,
                      },
                      {
                        id: 'submitted',
                        label: `Submitted (${studioProgressSummary.submitted})`,
                        show: studioProgressSummary.submitted > 0,
                      },
                    ]
                      .filter((c) => c.show)
                      .map((col) => (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => {
                            setActiveCollection(col.id as any);
                            setSelectedProjectId(null);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            activeCollection === col.id
                              ? 'bg-[#2D2226] text-white shadow-xs'
                              : 'bg-[#FAF4EE] text-[#722F45] border border-[#D5A3AE]/60 hover:border-[#722F45]'
                          }`}
                        >
                          {col.label}
                        </button>
                      ))}
                  </div>

                  {/* Combined Multi-Axis Search & Filter Panel */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#722F45]">
                        <Filter className="w-3.5 h-3.5 shrink-0" />
                        <span>Search &amp; Filter Projects (Combined Filters)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#722F45] tabular-nums">
                          Showing {filteredProjects.length} of {INDUSTRY_PROJECTS_DATA.length} projects
                        </span>
                        {(selectedStreamId !== 'All' ||
                          selectedSpecialization !== 'All' ||
                          selectedAcademicLevel !== 'All' ||
                          selectedProjectLevel !== 'All' ||
                          selectedFormat !== 'All' ||
                          selectedSkill !== 'All' ||
                          selectedCareerRelevance !== 'All' ||
                          selectedWorkStatus !== 'All' ||
                          selectedSubmissionStatus !== 'All' ||
                          activeCollection !== 'all' ||
                          searchQuery.trim() !== '') && (
                          <button
                            type="button"
                            onClick={handleResetProjectFilters}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-[11px] font-bold text-white cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Reset</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Search Input */}
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#722F45] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search by project title, problem, specialization, skill, or tool..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs text-[#2D2226] focus:outline-none focus:border-[#722F45]"
                      />
                    </div>

                    {/* Stream Chips */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-[#6C555C] block">1. Stream</span>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStreamSelect('All')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            selectedStreamId === 'All'
                              ? 'bg-[#722F45] text-white shadow-xs'
                              : 'bg-white text-[#2D2226] border border-[#D5A3AE]/50 hover:border-[#722F45]'
                          }`}
                        >
                          All Streams ({streamCounts.All})
                        </button>
                        {PROJECT_STREAMS.map((stream) => (
                          <button
                            key={stream.id}
                            type="button"
                            onClick={() => handleStreamSelect(stream.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                              selectedStreamId === stream.id
                                ? 'bg-[#722F45] text-white shadow-xs'
                                : 'bg-white text-[#2D2226] border border-[#D5A3AE]/50 hover:border-[#722F45]'
                            }`}
                          >
                            {stream.shortLabel} ({streamCounts[stream.id] ?? 0})
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Specialization, Academic Level, Format, Skill, Work Status, Submission Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                      <div className="space-y-1">
                        <label htmlFor="project-specialization-select" className="text-[11px] font-bold text-[#6C555C] block">
                          2. Specialization
                        </label>
                        <select
                          id="project-specialization-select"
                          value={selectedSpecialization}
                          onChange={(e) => setSelectedSpecialization(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">
                            {selectedStreamId === 'All'
                              ? 'All Specializations (All Streams)'
                              : 'All Specializations in Stream'}
                          </option>
                          {specializationOptions.map((spec) => (
                            <option key={spec} value={spec}>
                              {spec}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="project-academic-level-select" className="text-[11px] font-bold text-[#6C555C] block">
                          3. Academic Level
                        </label>
                        <select
                          id="project-academic-level-select"
                          value={selectedAcademicLevel}
                          onChange={(e) => setSelectedAcademicLevel(e.target.value as ProjectAcademicLevel | 'All')}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">All Academic Levels</option>
                          {PROJECT_ACADEMIC_LEVELS.map((lvl) => (
                            <option key={lvl.id} value={lvl.id}>
                              {lvl.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="project-format-select" className="text-[11px] font-bold text-[#6C555C] block">
                          4. Project Format / Type
                        </label>
                        <select
                          id="project-format-select"
                          value={selectedFormat}
                          onChange={(e) => setSelectedFormat(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">All Project Formats</option>
                          {formatOptions.map((fmt) => (
                            <option key={fmt} value={fmt}>
                              {fmt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="project-skill-select" className="text-[11px] font-bold text-[#6C555C] block">
                          5. Skill Practiced
                        </label>
                        <select
                          id="project-skill-select"
                          value={selectedSkill}
                          onChange={(e) => setSelectedSkill(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">All Skills</option>
                          {skillOptions.map((sk) => (
                            <option key={sk} value={sk}>
                              {sk}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="project-work-status-select" className="text-[11px] font-bold text-[#6C555C] block">
                          6. Work Status
                        </label>
                        <select
                          id="project-work-status-select"
                          value={selectedWorkStatus}
                          onChange={(e) => setSelectedWorkStatus(e.target.value as ProjectWorkStatus | 'All')}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">All Work Statuses</option>
                          <option value="not_started">Not Started</option>
                          <option value="planning">Planning</option>
                          <option value="in_progress">In Progress</option>
                          <option value="ready_to_submit">Ready to Submit</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="project-submission-status-select" className="text-[11px] font-bold text-[#6C555C] block">
                          7. Submission Status
                        </label>
                        <select
                          id="project-submission-status-select"
                          value={selectedSubmissionStatus}
                          onChange={(e) => setSelectedSubmissionStatus(e.target.value as ProjectSubmissionStatus | 'All')}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">All Submission Statuses</option>
                          <option value="not_submitted">Not Submitted</option>
                          <option value="submitted">Submitted</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="project-career-relevance-select" className="text-[11px] font-bold text-[#6C555C] block">
                          8. Career Relevance
                        </label>
                        <select
                          id="project-career-relevance-select"
                          value={selectedCareerRelevance}
                          onChange={(e) => setSelectedCareerRelevance(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE]/70 bg-white text-xs font-bold text-[#722F45] cursor-pointer"
                        >
                          <option value="All">All Career Tracks</option>
                          {careerRelevanceOptions.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Complexity Pills */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-[#6C555C] block">
                        8. Project Complexity
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {(['All', 'Beginner', 'Intermediate', 'Capstone'] as const).map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setSelectedProjectLevel(lvl)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                              selectedProjectLevel === lvl
                                ? 'bg-[#722F45] text-white shadow-xs'
                                : 'bg-white text-[#2D2226] border border-[#D5A3AE]/50 hover:border-[#722F45]'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Projects Grid / Empty State */}
                  {filteredProjects.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 text-center space-y-3">
                      <p className="text-sm font-bold text-[#722F45]">
                        No projects match your current search or combined filters.
                      </p>
                      <p className="text-xs text-[#6C555C]">
                        Try clearing one filter or resetting all filters to view the full catalog.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetProjectFilters}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Project Filters</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {filteredProjects.map((project) => {
                        const rec = projectsProgress[project.id];
                        const completedStepsCount = rec?.completedStepNumbers.length ?? 0;
                        const totalStepsCount = project.stepByStepInstructions.length;
                        const completedDeliverablesCount = rec?.completedDeliverables?.length ?? 0;
                        const totalDeliverablesCount = project.deliverables.length;
                        const workStatus = getEffectiveWorkStatus(rec);
                        const workMeta = WORK_STATUS_META[workStatus];
                        const isSubmitted =
                          rec?.submissionStatus === 'submitted' ||
                          studioProgressSummary.submittedProjectIds.has(project.id);
                        const hasStarted = workStatus !== 'not_started' || completedStepsCount > 0;

                        return (
                          <div
                            key={project.id}
                            className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 hover:border-[#722F45] shadow-xs flex flex-col justify-between gap-4 transition-colors"
                          >
                            <div className="space-y-3">
                              {/* Unboxed Metadata Line (Stream · Specialization · Difficulty) */}
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#5A454C]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-bold text-[#722F45]">{project.streamLabel}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{project.specialization}</span>
                                </div>
                                <span
                                  className={`font-bold ${
                                    project.level === 'Beginner'
                                      ? 'text-emerald-800'
                                      : project.level === 'Intermediate'
                                      ? 'text-sky-800'
                                      : 'text-purple-900'
                                  }`}
                                >
                                  {project.level}
                                </span>
                              </div>

                              {/* Title + Academic Level + Duration + Type */}
                              <div className="space-y-1">
                                <h3 className="text-base font-extrabold text-[#722F45] leading-snug">
                                  {project.title}
                                </h3>
                                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#6C555C]">
                                  <span className="inline-flex items-center gap-1">
                                    <GraduationCap className="w-3.5 h-3.5 text-[#722F45]" />
                                    {project.applicableLevels.join(' / ')}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 text-[#722F45]" />
                                    {project.estimatedDuration}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{project.projectFormat}</span>
                                </div>
                              </div>

                              <p className="text-xs text-[#2D2226] leading-relaxed">
                                {project.problemStatement}
                              </p>

                              {/* Expected Outcome */}
                              <p className="text-xs text-[#5A454C] leading-relaxed">
                                <strong className="text-[#722F45]">Expected Outcome: </strong>
                                {project.expectedOutput}
                              </p>

                              {/* Skills Learned & Tools */}
                              <div className="space-y-1 text-[11px] text-[#5A454C]">
                                <p>
                                  <strong className="text-[#2D2226]">Skills Learned: </strong>
                                  {project.skillsPracticed.join(' · ')}
                                </p>
                                <p>
                                  <strong className="text-[#2D2226]">Tools: </strong>
                                  {project.techStack.join(' · ')}
                                </p>
                              </div>
                            </div>

                            {/* Card Footer: Separated Work Status & Submission Status + Action */}
                            <div className="pt-3 border-t border-[#D5A3AE]/40 flex flex-wrap items-center justify-between gap-2.5">
                              <div className="flex flex-wrap items-center gap-2 text-[11px] tabular-nums">
                                <span className={`font-bold px-2 py-0.5 rounded border ${workMeta.badgeClass}`}>
                                  {hasStarted
                                    ? `${workMeta.label} (${completedStepsCount}/${totalStepsCount} steps · ${completedDeliverablesCount}/${totalDeliverablesCount} deliv.)`
                                    : workMeta.label}
                                </span>
                                {isSubmitted && (
                                  <span className="font-bold text-emerald-800 inline-flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Submitted
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => openProjectGuide(project.id, 'overview')}
                                className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                              >
                                <span>{hasStarted ? 'Resume Workspace' : 'Open Project Studio'}</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      )}

    </div>
  );
};
