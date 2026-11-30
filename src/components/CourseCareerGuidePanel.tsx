import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  ChevronDown,
  Compass,
  GraduationCap,
  Layers,
  Wrench,
  Briefcase,
  Sparkles,
  Award,
  Map as MapIcon,
  ArrowDown,
  CheckCircle2,
  Lightbulb,
  MapPin,
  PlayCircle,
  Info
} from 'lucide-react';
import {
  GuideStreamId,
  STREAM_COURSE_GUIDES,
  STREAM_GUIDE_LIST,
  getStateBoardGuidance
} from '../data/courseCareerGuideData';
import { ALL_BOARDS } from '../data/educationData';
import { getLocalizedGuideStreamsForBoard } from '../data/stateIntermediateStreams';
import { CareerInterestResult, StudentProfile } from '../types';

type AccordionSectionId =
  | 'about'
  | 'degrees'
  | 'subjects'
  | 'skills'
  | 'careers'
  | 'ai'
  | 'higher'
  | 'roadmap';

interface CourseCareerGuidePanelProps {
  activeStreamId: GuideStreamId;
  onSelectStream: (streamId: GuideStreamId) => void;
  profile?: StudentProfile | null;
  selectedBoard: string;
  onChangeBoard?: (board: string) => void;
  careerInterest?: CareerInterestResult | null;
  activeRecommendation?: CareerInterestResult['recommendations'][number] | null;
  fromQuiz?: boolean;
  onStartStreamAssessment?: (streamId: GuideStreamId, degreeTitle: string) => void;
  onExploreDegreeInCatalog?: (degreeId: string, streamId: GuideStreamId) => void;
  onApplyDegreePathwayToProfile?: (degreeId: string, streamId: GuideStreamId, degreeTitle: string) => void;
}

const DEFAULT_OPEN_SECTIONS: Record<AccordionSectionId, boolean> = {
  about: true,
  degrees: true,
  subjects: false,
  skills: false,
  careers: false,
  ai: false,
  higher: false,
  roadmap: true
};

export const CourseCareerGuidePanel: React.FC<CourseCareerGuidePanelProps> = ({
  activeStreamId,
  onSelectStream,
  profile,
  selectedBoard,
  onChangeBoard,
  careerInterest,
  activeRecommendation,
  fromQuiz,
  onStartStreamAssessment,
  onExploreDegreeInCatalog,
  onApplyDegreePathwayToProfile
}) => {
  const streamGuide = STREAM_COURSE_GUIDES[activeStreamId] || STREAM_COURSE_GUIDES.mpc;

  const [selectedDegreeId, setSelectedDegreeId] = useState<string>(
    () => streamGuide.degreeOptions[0]?.id || ''
  );

  const [openSections, setOpenSections] = useState<Record<AccordionSectionId, boolean>>(
    DEFAULT_OPEN_SECTIONS
  );

  // Sync selected degree whenever the active stream changes
  useEffect(() => {
    const firstDegree = STREAM_COURSE_GUIDES[activeStreamId]?.degreeOptions[0];
    if (firstDegree) {
      setSelectedDegreeId(firstDegree.id);
    }
    if (fromQuiz) {
      setOpenSections({
        about: true,
        degrees: true,
        subjects: false,
        skills: false,
        careers: false,
        ai: false,
        higher: false,
        roadmap: true
      });
    }
  }, [activeStreamId, fromQuiz]);

  const selectedDegree = useMemo(() => {
    return (
      streamGuide.degreeOptions.find((d) => d.id === selectedDegreeId) ||
      streamGuide.degreeOptions[0]
    );
  }, [streamGuide, selectedDegreeId]);

  const effectiveBoard = selectedBoard?.trim() || profile?.boardOrUniversity?.trim() || '';
  const boardGuidance = useMemo(
    () => getStateBoardGuidance(effectiveBoard),
    [effectiveBoard]
  );
  const localizedStreams = useMemo(
    () => getLocalizedGuideStreamsForBoard(effectiveBoard),
    [effectiveBoard]
  );
  const localizedStreamMeta = useMemo(
    () => localizedStreams.find((s) => s.id === streamGuide.id) || localizedStreams[0],
    [localizedStreams, streamGuide.id]
  );
  const displayStreamCode = localizedStreamMeta?.code || streamGuide.code;

  // Determine student's starting education level for the personalized roadmap
  const startingLevelLabel = useMemo(() => {
    const lvl = (profile?.educationLevel || '').toLowerCase();
    if (lvl.includes('10')) return 'Class 10 (Your Current Stage)';
    if (lvl.includes('diploma')) return 'Polytechnic / Diploma (Your Current Stage)';
    if (lvl.includes('undergraduate') || lvl.includes('bachelor')) {
      return `${profile?.classOrDegree || 'Undergraduate Degree'} (Your Current Stage)`;
    }
    if (lvl.includes('postgraduate') || lvl.includes('master')) {
      return `${profile?.classOrDegree || 'Postgraduate'} (Your Current Stage)`;
    }
    if (profile?.yearOfStudy) {
      return `Intermediate ${displayStreamCode} — ${profile.yearOfStudy} (Your Current Stage)`;
    }
    return `Class 10 / Intermediate ${displayStreamCode}`;
  }, [profile, displayStreamCode]);

  const isAlreadyPastIntermediate = useMemo(() => {
    const lvl = (profile?.educationLevel || '').toLowerCase();
    return lvl.includes('undergraduate') || lvl.includes('bachelor') || lvl.includes('postgraduate') || lvl.includes('master');
  }, [profile]);

  const toggleSection = (id: AccordionSectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllSections = (expanded: boolean) => {
    setOpenSections({
      about: expanded,
      degrees: expanded,
      subjects: expanded,
      skills: expanded,
      careers: expanded,
      ai: expanded,
      higher: expanded,
      roadmap: expanded
    });
  };

  const handleChooseDegree = (degreeId: string) => {
    setSelectedDegreeId(degreeId);
    // Automatically reveal degree-specific details so clicking a degree immediately shows changes
    setOpenSections((prev) => ({
      ...prev,
      about: true,
      roadmap: true
    }));
  };

  // Match saved quiz recommendation if user came via Courses tab directly after taking quiz
  const matchedRecommendation = useMemo(() => {
    if (activeRecommendation) return activeRecommendation;
    if (!careerInterest?.recommendations?.length) return null;
    return (
      careerInterest.recommendations.find((r) => r.streamKey === streamGuide.quizStreamKey) ||
      careerInterest.recommendations[0]
    );
  }, [activeRecommendation, careerInterest, streamGuide.quizStreamKey]);

  const roadmapNodes = useMemo(() => {
    const nodes: Array<{ step: string; title: string; detail: string; isCurrent?: boolean }> = [];

    if (!isAlreadyPastIntermediate) {
      if ((profile?.educationLevel || '').toLowerCase().includes('10')) {
        nodes.push({
          step: 'Step 1',
          title: startingLevelLabel,
          detail: `Build strong basics in core subjects under ${boardGuidance.shortLabel}.`,
          isCurrent: true
        });
        nodes.push({
          step: 'Step 2',
          title: `Intermediate ${displayStreamCode}`,
          detail: `${localizedStreamMeta?.shortTitle || streamGuide.standsFor} (${boardGuidance.shortLabel})`
        });
      } else {
        nodes.push({
          step: 'Step 1',
          title: `Intermediate ${displayStreamCode}`,
          detail: `${boardGuidance.shortLabel} · ${localizedStreamMeta?.subjectsHint || streamGuide.standsFor}`,
          isCurrent: Boolean(profile?.educationLevel?.toLowerCase().includes('intermediate'))
        });
      }
    } else {
      nodes.push({
        step: 'Step 1',
        title: startingLevelLabel,
        detail: `Connected to ${displayStreamCode} foundations (${boardGuidance.shortLabel})`,
        isCurrent: true
      });
    }

    nodes.push({
      step: `Step ${nodes.length + 1}`,
      title: `Choose Degree: ${selectedDegree.shortTitle}`,
      detail: `${selectedDegree.duration} · ${selectedDegree.eligibility}`
    });

    nodes.push({
      step: `Step ${nodes.length + 1}`,
      title: 'Learn Relevant Skills',
      detail: selectedDegree.roadmapFocus.skillsStep
    });

    nodes.push({
      step: `Step ${nodes.length + 1}`,
      title: 'Build Projects & Practical Experience',
      detail: selectedDegree.roadmapFocus.projectsStep
    });

    nodes.push({
      step: `Step ${nodes.length + 1}`,
      title: 'Internship or Practical Training',
      detail: selectedDegree.roadmapFocus.trainingStep
    });

    nodes.push({
      step: `Step ${nodes.length + 1}`,
      title: 'Career Opportunities or Higher Studies',
      detail: selectedDegree.roadmapFocus.outcomeStep
    });

    return nodes;
  }, [
    isAlreadyPastIntermediate,
    profile,
    startingLevelLabel,
    boardGuidance.shortLabel,
    displayStreamCode,
    localizedStreamMeta,
    streamGuide.standsFor,
    selectedDegree
  ]);

  const accordionMeta: Array<{
    id: AccordionSectionId;
    number: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'about',
      number: '1',
      title: 'About the Course',
      subtitle: `${displayStreamCode} Stream Overview & ${selectedDegree.shortTitle}`,
      icon: BookOpen
    },
    {
      id: 'degrees',
      number: '2',
      title: 'Degree Options',
      subtitle: `${streamGuide.degreeOptions.length} Relevant Degrees & Affordable Alternatives`,
      icon: GraduationCap
    },
    {
      id: 'subjects',
      number: '3',
      title: 'Subjects',
      subtitle: `What You Study in ${displayStreamCode} and ${selectedDegree.shortTitle}`,
      icon: Layers
    },
    {
      id: 'skills',
      number: '4',
      title: 'Skills',
      subtitle: 'Required Habits, Technical & Soft Skills, and Hands-On Projects',
      icon: Wrench
    },
    {
      id: 'careers',
      number: '5',
      title: 'Career Opportunities',
      subtitle: 'Connected Industries, Career Paths & Realistic Job Roles',
      icon: Briefcase
    },
    {
      id: 'ai',
      number: '6',
      title: 'AI and Future Careers',
      subtitle: 'How AI Tools Help & Skills You Still Need Independently',
      icon: Sparkles
    },
    {
      id: 'higher',
      number: '7',
      title: 'Higher Studies',
      subtitle: 'Master’s Degrees, Specializations & Competitive Exam Routes',
      icon: Award
    },
    {
      id: 'roadmap',
      number: '8',
      title: 'Career Roadmap',
      subtitle: `Personalized Step-by-Step Path for ${displayStreamCode} → ${selectedDegree.shortTitle}`,
      icon: MapIcon
    }
  ];

  return (
    <section
      id="course-guidance-explorer"
      aria-label="Course and Career Guidance Explorer"
      className="rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/80 shadow-md p-4 sm:p-7 space-y-6"
    >
      {/* Top Personalized Context & Quiz Connection Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-[#D5A3AE]/50">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#722F45] text-white text-[11px] font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Course &amp; Career Guide</span>
            </span>
            {fromQuiz && matchedRecommendation && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D5A3AE]/35 border border-[#722F45]/30 text-[#722F45] text-[11px] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Loaded from Find Stream Quiz ({matchedRecommendation.percentage}% Match)</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#D5A3AE]/70 text-[#722F45] text-[11px] font-semibold">
              <MapPin className="w-3 h-3" />
              <span>{boardGuidance.shortLabel}</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent leading-tight">
            {displayStreamCode} — {localizedStreamMeta?.shortTitle || streamGuide.fullName}
          </h2>
          <p className="text-xs sm:text-sm text-[#4A383E] leading-relaxed">
            {streamGuide.overview}
          </p>
        </div>

        {/* Expand/Collapse Controls & State/Board Picker */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
          {onChangeBoard && (
            <div className="w-full sm:w-72">
              <label
                htmlFor="guide-indian-board-select"
                className="block text-[10px] font-bold uppercase tracking-wider text-[#8C4057] mb-1"
              >
                Indian State / Board Context
              </label>
              <select
                id="guide-indian-board-select"
                value={selectedBoard}
                onChange={(e) => onChangeBoard(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-xs font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
              >
                {ALL_BOARDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAllSections(true)}
              className="px-3 py-2 rounded-xl bg-white hover:bg-[#F9ECE0] border border-[#D5A3AE] text-[#722F45] text-xs font-bold transition-colors cursor-pointer"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={() => setAllSections(false)}
              className="px-3 py-2 rounded-xl bg-white hover:bg-[#F9ECE0] border border-[#D5A3AE] text-[#5A454C] text-xs font-bold transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Saved Profile + Quiz Match Personalization Bar */}
      {(profile || matchedRecommendation) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {matchedRecommendation && (
            <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                  Your Quiz Recommendation
                </span>
                <span className="text-[11px] font-extrabold text-[#722F45] bg-[#F9ECE0] px-2 py-0.5 rounded-md border border-[#D5A3AE]/60">
                  {matchedRecommendation.score}/10 · {matchedRecommendation.percentage}% Match
                </span>
              </div>
              <p className="text-xs font-bold text-[#722F45]">{matchedRecommendation.title}</p>
              <p className="text-xs text-[#4A383E] leading-relaxed">
                {matchedRecommendation.rationale}
              </p>
            </div>
          )}

          {profile && (
            <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                Connected to Your Saved Profile
              </span>
              <p className="text-xs font-bold text-[#2D2226]">
                {profile.name}
                {profile.educationLevel ? ` · ${profile.educationLevel}` : ''}
                {profile.yearOfStudy ? ` (${profile.yearOfStudy})` : ''}
              </p>
              <p className="text-[11px] text-[#5A454C]">
                <strong>Board / University:</strong> {profile.boardOrUniversity || 'Not set'}
                {(profile.branchOrCombination || profile.streamOrGroup) && (
                  <>
                    {' '}
                    &middot; <strong>Saved Stream:</strong>{' '}
                    {profile.branchOrCombination || profile.streamOrGroup}
                  </>
                )}
              </p>
              {profile.interests?.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {profile.interests.slice(0, 5).map((intItem) => (
                    <span
                      key={intItem}
                      className="px-2 py-0.5 rounded-md bg-[#FAF4EE] border border-[#D5A3AE]/60 text-[10px] font-semibold text-[#722F45]"
                    >
                      {intItem}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* State-Localized Intermediate Stream Switcher Tabs */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C4057]">
            Switch Stream for {boardGuidance.shortLabel} to Compare Pathways
          </span>
          <span className="text-[11px] text-[#6C555C]">{localizedStreamMeta?.subjectsHint || streamGuide.boardAliases}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {STREAM_GUIDE_LIST.map((st) => {
            const loc = localizedStreams.find((l) => l.id === st.id);
            const isSelected = st.id === streamGuide.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onSelectStream(st.id)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-sm'
                    : 'bg-white text-[#2D2226] border-[#D5A3AE]/70 hover:border-[#722F45] hover:bg-[#FFF9F2]'
                }`}
              >
                <span className="block text-xs font-extrabold truncate">{loc?.code || st.code}</span>
                <span
                  className={`block text-[10px] truncate mt-0.5 ${
                    isSelected ? 'text-white/90' : 'text-[#6C555C]'
                  }`}
                >
                  {loc?.shortTitle || `${st.degreeOptions.length} Degree Paths`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Degree Selector Pills + Direct Explore / Apply Actions */}
      <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
              Selected Degree After {displayStreamCode}
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-[#722F45]">
              {selectedDegree.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#D5A3AE]/30 text-[#722F45] border border-[#D5A3AE]">
              {selectedDegree.duration}
            </span>
            {onExploreDegreeInCatalog && (
              <button
                type="button"
                onClick={() => onExploreDegreeInCatalog(selectedDegree.id, streamGuide.id)}
                className="px-3 py-1.5 rounded-lg border border-[#722F45] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-[11px] font-bold transition-colors cursor-pointer"
              >
                Explore in Degree Catalog
              </button>
            )}
            {onApplyDegreePathwayToProfile && (
              <button
                type="button"
                onClick={() => onApplyDegreePathwayToProfile(selectedDegree.id, streamGuide.id, selectedDegree.title)}
                className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold transition-colors cursor-pointer"
              >
                Apply Pathway to Profile
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {streamGuide.degreeOptions.map((deg) => {
            const isActiveDeg = deg.id === selectedDegree.id;
            return (
              <button
                key={deg.id}
                type="button"
                onClick={() => handleChooseDegree(deg.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActiveDeg
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-xs'
                    : deg.isAffordableAlternative
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:border-[#722F45]'
                    : 'bg-white text-[#2D2226] border-[#D5A3AE]/70 hover:border-[#722F45]'
                }`}
              >
                <span>{deg.shortTitle}</span>
                {deg.isAffordableAlternative && !isActiveDeg && (
                  <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-200/70 text-emerald-950">
                    Affordable
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Indian State & Board Relevance Card */}
      <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-[#722F45] flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#8C4057]" />
            <span>State &amp; Board Pathways: {boardGuidance.stateOrBoardName}</span>
          </h3>
        </div>
        <p className="text-[#4A383E] leading-relaxed">{boardGuidance.streamNamingNote}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
          {boardGuidance.entranceAndAdmissionRoutes.map((route, idx) => (
            <div
              key={idx}
              className="px-3 py-2 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/50 text-[11px] text-[#2D2226] flex items-start gap-2"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#722F45] shrink-0 mt-0.5" />
              <span>{route}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#6C555C] italic pt-0.5">
          <strong>Tip:</strong> {boardGuidance.practicalTip}
        </p>
      </div>

      {/* 8 Interactive Expandable Dropdown Sections */}
      <div className="space-y-3">
        {accordionMeta.map((sec) => {
          const Icon = sec.icon;
          const isOpen = openSections[sec.id];
          return (
            <div
              key={sec.id}
              className="rounded-2xl bg-white border border-[#D5A3AE]/75 overflow-hidden shadow-2xs transition-all"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`guide-section-${sec.id}`}
                onClick={() => toggleSection(sec.id)}
                className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FFF9F2] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-[#722F45] text-white' : 'bg-[#F9ECE0] text-[#722F45]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#722F45] leading-snug">
                      {sec.number}. {sec.title}
                    </h3>
                    <p className="text-[11px] text-[#6C555C] truncate">{sec.subtitle}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#722F45] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`guide-section-${sec.id}`}
                  className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#D5A3AE]/35 space-y-4 text-xs text-[#2D2226]"
                >
                  {/* 1. ABOUT THE COURSE */}
                  {sec.id === 'about' && (
                    <div className="space-y-4 pt-2">
                      <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2">
                        <h4 className="font-bold text-sm text-[#722F45]">
                          About {displayStreamCode} ({boardGuidance.shortLabel})
                        </h4>
                        <p className="leading-relaxed text-[#3D2C33]">
                          <strong>{localizedStreamMeta?.shortTitle || streamGuide.code}:</strong> {streamGuide.overview}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                          <div>
                            <p className="font-bold text-[#722F45] mb-1">What Students Learn in {displayStreamCode}:</p>
                            <ul className="space-y-1 list-disc pl-4 text-[#4A383E]">
                              {streamGuide.whatStudentsLearn.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="font-bold text-[#722F45] mb-1">Where Used in Real Life &amp; Who Enjoys It:</p>
                            <ul className="space-y-1 list-disc pl-4 text-[#4A383E]">
                              {streamGuide.realLifeUses.map((u, i) => (
                                <li key={i}>{u}</li>
                              ))}
                              {streamGuide.whoFindsInteresting.slice(0, 2).map((w, i) => (
                                <li key={`who-${i}`}>{w}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FFF9F2] border border-[#722F45]/30 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-sm text-[#722F45]">
                            Selected Degree: {selectedDegree.title}
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-md bg-[#F9ECE0] text-[#722F45] font-bold text-[11px] border border-[#D5A3AE]">
                            {selectedDegree.badge}
                          </span>
                        </div>
                        <p className="leading-relaxed text-[#2D2226]">{selectedDegree.aboutCourse}</p>
                        <p className="text-[11px] text-[#5A454C]">
                          <strong className="text-[#722F45]">Eligibility:</strong> {selectedDegree.eligibility}
                        </p>
                        <div>
                          <p className="font-bold text-[#722F45] mb-1">What You Will Learn in This Degree:</p>
                          <ul className="space-y-1 list-disc pl-4 text-[#3D2C33]">
                            {selectedDegree.whatStudentsLearn.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 2. DEGREE OPTIONS & AFFORDABLE ALTERNATIVES */}
                  {sec.id === 'degrees' && (
                    <div className="space-y-4 pt-2">
                      <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
                        <Lightbulb className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <div className="space-y-1 text-emerald-950">
                          <p className="font-bold text-xs">
                            Affordable Alternative Pathways After {displayStreamCode}
                          </p>
                          <p className="text-[11px] leading-relaxed">
                            {streamGuide.affordablePathwaysSummary}
                          </p>
                        </div>
                      </div>

                      <p className="text-[11px] text-[#6C555C]">
                        Click any degree card below to inspect its full subjects, skills, projects, AI impact, and career roadmap across all sections:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {streamGuide.degreeOptions.map((deg) => {
                          const isCurrent = deg.id === selectedDegree.id;
                          return (
                            <button
                              key={deg.id}
                              type="button"
                              onClick={() => handleChooseDegree(deg.id)}
                              className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                                isCurrent
                                  ? 'bg-[#FAF4EE] border-[#722F45] shadow-sm'
                                  : 'bg-white border-[#D5A3AE]/60 hover:border-[#722F45]'
                              }`}
                            >
                              <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                      deg.isAffordableAlternative
                                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                        : 'bg-[#F9ECE0] text-[#722F45] border border-[#D5A3AE]'
                                    }`}
                                  >
                                    {deg.badge}
                                  </span>
                                  <span className="text-[10px] font-semibold text-[#6C555C]">
                                    {deg.duration}
                                  </span>
                                </div>
                                <h4 className="font-bold text-xs sm:text-sm text-[#722F45]">
                                  {deg.title}
                                </h4>
                                <p className="text-[11px] text-[#4A383E] leading-relaxed">
                                  {deg.aboutCourse}
                                </p>
                                {deg.affordablePathwayNote && (
                                  <p className="text-[10px] text-emerald-900 bg-emerald-50/90 p-2 rounded-lg border border-emerald-200 leading-relaxed">
                                    <strong>Why this pathway helps:</strong> {deg.affordablePathwayNote}
                                  </p>
                                )}
                              </div>
                              <div className="pt-2 border-t border-[#D5A3AE]/35 flex items-center justify-between text-[11px] font-bold text-[#722F45]">
                                <span>{isCurrent ? 'Currently Selected' : 'Click to Explore Full Guide'}</span>
                                {isCurrent && <CheckCircle2 className="w-4 h-4" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 3. SUBJECTS */}
                  {sec.id === 'subjects' && (
                    <div className="space-y-4 pt-2">
                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider text-[#8C4057] mb-2">
                          {displayStreamCode} Core Subject Foundations
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {streamGuide.subjectsTeach.map((sub) => (
                            <div
                              key={sub.subject}
                              className="p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-1.5"
                            >
                              <h5 className="font-bold text-xs text-[#722F45]">{sub.subject}</h5>
                              <p className="text-[11px] text-[#3D2C33] leading-relaxed">
                                {sub.simpleMeaning}
                              </p>
                              <p className="text-[10px] text-[#5A454C] pt-1 border-t border-[#D5A3AE]/35">
                                <strong className="text-[#722F45]">Real-Life Use:</strong> {sub.realLifeUse}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                        <h4 className="font-bold text-xs text-[#722F45]">
                          Important Subjects in {selectedDegree.shortTitle}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedDegree.subjects.map((subj) => (
                            <span
                              key={subj}
                              className="px-3 py-1.5 rounded-lg bg-white border border-[#D5A3AE]/70 text-xs font-semibold text-[#2D2226]"
                            >
                              {subj}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 4. SKILLS & PROJECTS */}
                  {sec.id === 'skills' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2">
                        <h4 className="font-bold text-xs text-[#722F45]">Skills Required (Starting Out)</h4>
                        <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-[#3D2C33]">
                          {selectedDegree.skillsRequired.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                        <h4 className="font-bold text-xs text-[#722F45]">Skills to Develop During College</h4>
                        <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-[#3D2C33]">
                          {selectedDegree.skillsToDevelop.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2">
                        <h4 className="font-bold text-xs text-[#722F45]">Projects &amp; Practical Learning</h4>
                        <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-[#3D2C33]">
                          {selectedDegree.projectsAndPractical.map((p, i) => (
                            <li key={i}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* 5. CAREER OPPORTUNITIES */}
                  {sec.id === 'careers' && (
                    <div className="space-y-3 pt-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2">
                          <h4 className="font-bold text-xs text-[#722F45]">
                            Connected Industries ({displayStreamCode})
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {streamGuide.connectedIndustries.map((ind) => (
                              <span
                                key={ind}
                                className="px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE]/60 text-[11px] font-semibold text-[#2D2226]"
                              >
                                {ind}
                              </span>
                            ))}
                          </div>
                          <h4 className="font-bold text-xs text-[#722F45] pt-2">
                            Career Areas for {selectedDegree.shortTitle}
                          </h4>
                          <ul className="space-y-1 list-disc pl-4 text-[11px] text-[#3D2C33]">
                            {selectedDegree.careerOpportunities.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                          <h4 className="font-bold text-xs text-[#722F45]">
                            Relevant Job Roles (Entry to Growth Stages)
                          </h4>
                          <ul className="space-y-1.5 text-[11px] text-[#2D2226]">
                            {selectedDegree.jobRoles.map((role) => (
                              <li key={role} className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#722F45] shrink-0" />
                                <span className="font-semibold">{role}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="p-2.5 rounded-lg bg-white border border-[#D5A3AE]/50 text-[10px] text-[#5A454C] flex items-start gap-1.5 mt-2">
                            <Info className="w-3.5 h-3.5 text-[#8C4057] shrink-0 mt-0.5" />
                            <span>
                              No degree guarantees a job or fixed salary on its own—opportunities grow based on your practical skills, real projects, internships, and continuous learning.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 6. AI AND FUTURE CAREERS */}
                  {sec.id === 'ai' && (
                    <div className="space-y-3 pt-2">
                      <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2">
                        <h4 className="font-bold text-xs text-[#722F45]">
                          How AI Tools Are Used in {selectedDegree.shortTitle} Careers
                        </h4>
                        <p className="text-xs text-[#3D2C33] leading-relaxed">
                          {selectedDegree.aiInThisCareer.howAiHelps}
                        </p>
                        {matchedRecommendation?.aiReadinessFocus && (
                          <p className="text-[11px] text-[#5A454C] pt-1">
                            <strong className="text-[#722F45]">Your Quiz AI Focus:</strong>{' '}
                            {matchedRecommendation.aiReadinessFocus}
                          </p>
                        )}
                      </div>

                      <div className="p-4 rounded-xl bg-[#FFF9F2] border border-[#722F45]/30 space-y-2">
                        <h4 className="font-bold text-xs text-[#722F45]">
                          Essential Skills You Still Need to Learn Independently
                        </h4>
                        <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-[#2D2226]">
                          {selectedDegree.aiInThisCareer.independentSkillsNeeded.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                          <li>
                            Strong communication, analytical thinking, practical hands-on experience, and responsible AI checking.
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* 7. HIGHER STUDIES */}
                  {sec.id === 'higher' && (
                    <div className="p-4 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE]/60 space-y-2 pt-4 mt-2">
                      <h4 className="font-bold text-xs text-[#722F45]">
                        Higher Education &amp; Specialization Options After {selectedDegree.shortTitle}
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#2D2226]">
                        {selectedDegree.higherStudies.map((hs, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <GraduationCap className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
                            <span>{hs}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 8. PERSONALIZED CAREER ROADMAP */}
                  {sec.id === 'roadmap' && (
                    <div className="space-y-3 pt-2">
                      <p className="text-[11px] text-[#5A454C]">
                        Your step-by-step progression tailored for{' '}
                        <strong className="text-[#722F45]">{boardGuidance.shortLabel}</strong> ·{' '}
                        <strong className="text-[#722F45]">{displayStreamCode}</strong> ·{' '}
                        <strong className="text-[#722F45]">{selectedDegree.shortTitle}</strong>:
                      </p>

                      <div className="space-y-2">
                        {roadmapNodes.map((node, index) => (
                          <React.Fragment key={node.step}>
                            <div
                              className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                                node.isCurrent
                                  ? 'bg-[#722F45] text-white border-[#722F45]'
                                  : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/70'
                              }`}
                            >
                              <div className="space-y-0.5">
                                <span
                                  className={`text-[10px] font-extrabold uppercase tracking-wider ${
                                    node.isCurrent ? 'text-[#F9ECE0]' : 'text-[#8C4057]'
                                  }`}
                                >
                                  {node.step}
                                </span>
                                <h5 className="font-bold text-xs sm:text-sm">{node.title}</h5>
                                <p
                                  className={`text-[11px] leading-relaxed ${
                                    node.isCurrent ? 'text-white/90' : 'text-[#4A383E]'
                                  }`}
                                >
                                  {node.detail}
                                </p>
                              </div>
                            </div>
                            {index < roadmapNodes.length - 1 && (
                              <div className="flex justify-center">
                                <ArrowDown className="w-4 h-4 text-[#8C4057]" />
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Optional Practice Assessment CTA (stays inside course flow, no Study Hub redirect) */}
      {onStartStreamAssessment && (
        <div className="p-4 rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-[#722F45]">
              Want to test your readiness for {displayStreamCode}?
            </p>
            <p className="text-[11px] text-[#5A454C]">
              Take PathFinder AI&apos;s diagnostic assessment for {displayStreamCode} ({boardGuidance.shortLabel}) or browse every subject specialization in the catalog below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartStreamAssessment(streamGuide.id, selectedDegree.title)}
            className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow-xs"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Take {displayStreamCode} Readiness Test</span>
          </button>
        </div>
      )}
    </section>
  );
};
