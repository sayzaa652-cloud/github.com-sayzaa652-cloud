/**
 * PathFinder AI — Complete Student Growth & AI Readiness Platform
 * 
 * Visual Theme: Burgundy (#722F45), Warm Beige (#E8D5C4), Dusty Pink (#D5A3AE)
 * Features:
 * - 4 Mentor-Recommended Core Features:
 *   1. Skill Assessment (Academic Knowledge, Aptitude, Practical Skills & AI Readiness + Preserved 20-MCQ diagnostics)
 *   2. Personalized Learning Roadmap (Milestones, Prerequisites & Explainable AI rationale)
 *   3. Skill Gap Tracker & 4-Week Improvement Plan (Progressive Hints, Socratic Scaffolding & Reflection Prompts)
 *   4. AI Mentor & Mentor-in-the-Loop (Socratic Hint Assistant + Educator Review & Verification Portal)
 * - Career Guidance & Salary Insights (INR & USD, Entry/Mid/Senior Brackets, Capstone Projects & Interdisciplinary Pathways)
 * - Study Planet (Planner, Notes, Pomodoro, Grades, Goals & Habits, Skills in Progress, Exam Countdown Planner)
 * - Preserved 20-MCQ Diagnostics for MPC, MBiPC, MEC, CEC, HEC and 300+ specializations
 * - 10-Question Stream Discovery Quiz
 * - Student Profile Management & Portfolio Export/Import
 */

import React, { useState, useEffect } from 'react';
import { Navbar, NavTab } from './components/Navbar';
import { Hero } from './components/Hero';
import { StudentOnboardingModal } from './components/StudentOnboardingModal';
import { EducationHierarchySelector } from './components/EducationHierarchySelector';
import { CareerInterestQuiz } from './components/CareerInterestQuiz';
import { AssessmentEngine } from './components/AssessmentEngine';
import { AIReadinessSection } from './components/AIReadinessSection';
import { ProfileView } from './components/ProfileView';

// Newly added mentor-recommended core features & hub components
import { PersonalizedLearningRoadmap } from './components/PersonalizedLearningRoadmap';
import { SkillGapTracker } from './components/SkillGapTracker';
import { MentorPortal } from './components/MentorPortal';
import { CareerGuidanceSection } from './components/CareerGuidanceSection';
import { StudyPlanetPlanner } from './components/StudyPlanetPlanner';
import { ComprehensiveSkillAssessment } from './components/ComprehensiveSkillAssessment';
import { AIChatView } from './components/AIChatView';
import { EnglishVoiceChatbot } from './components/EnglishVoiceChatbot';
import { DegreeDiplomaAssessmentSection } from './components/DegreeDiplomaAssessmentSection';
import { WeeklyQuizView } from './components/WeeklyQuizView';
import { StudentPrivacyDashboard } from './components/StudentPrivacyDashboard';
import { AdminHealthDashboard } from './components/AdminHealthDashboard';

import { Assessment, StudentProfile, AssessmentResult, CareerInterestResult } from './types';
import { storageService } from './services/storageService';
import { authService } from './services/authService';
import { getOrGenerateAssessment } from './services/assessmentGenerator';
import { CURATED_ASSESSMENTS } from './data/curatedAssessments';
import { buildIntermediateStreamAssessment } from './data/intermediateStreamAssessments';
import { BoardClassLevel } from './data/boardCurriculumData';
import {
  INTERMEDIATE_STATES_AND_BOARDS,
  IntermediateStateStreamOption,
  buildStateBoardIntermediateAssessment,
  getIntermediateStateBoardConfig,
  inferIntermediateStateBoardId
} from './data/intermediateStateCurriculum';
import { BrainCircuit, Sparkles, Target, ArrowRight, GraduationCap, MapPin } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [profile, setProfile] = useState<StudentProfile | null>(() => storageService.getProfile());
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [creatingNewProfile, setCreatingNewProfile] = useState(false);
  const activeStudentId = storageService.getOrCreateStudentId(profile);
  
  // Current active assessment
  const [activeAssessment, setActiveAssessment] = useState<Assessment | null>(null);

  // Toggle for 4D Comprehensive Assessment & separate Degree/Diploma Assessment inside Assessments tab
  const [isTaking4DAssessment, setIsTaking4DAssessment] = useState(false);
  const [assessmentTabMode, setAssessmentTabMode] = useState<'intermediate_4d' | 'degree_diploma'>('intermediate_4d');
  const [customBenchmarkSubjects, setCustomBenchmarkSubjects] = useState('Geography, Sociology, Political Science');
  const [selectedInterStateBoardId, setSelectedInterStateBoardId] = useState<string>(() =>
    inferIntermediateStateBoardId(profile)
  );
  const [selectedInterClass, setSelectedInterClass] = useState<BoardClassLevel>(() => {
    const rawYear = `${profile?.yearOfStudy || ''} ${profile?.classOrDegree || ''}`.toLowerCase();
    return rawYear.includes('12') || rawYear.includes('second') || rawYear.includes('2nd')
      ? 'Class 12'
      : 'Class 11';
  });
  
  // Records
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>(() => storageService.getAssessmentResults());
  const [careerInterest, setCareerInterest] = useState<CareerInterestResult | null>(() => storageService.getCareerInterestResult());
  const [selectedExplorerCourse, setSelectedExplorerCourse] = useState<string | null>(null);
  const [selectedExplorerRec, setSelectedExplorerRec] = useState<CareerInterestResult['recommendations'][number] | null>(null);
  const [explorerFromQuiz, setExplorerFromQuiz] = useState(false);

  const navigateToTab = (tab: NavTab, options?: { start4D?: boolean; fromQuiz?: boolean }) => {
    setActiveAssessment(null);
    setIsTaking4DAssessment(Boolean(options?.start4D));
    if (tab === 'explorer') {
      setExplorerFromQuiz(Boolean(options?.fromQuiz));
    } else {
      setExplorerFromQuiz(false);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApiSettings = () => {
    navigateToTab('profile');
    setTimeout(() => {
      document.getElementById('api-configuration-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 150);
  };

  // Sync authenticated server student session on app boot
  useEffect(() => {
    let mounted = true;
    authService.refreshSessionAndByok().then(({ session }) => {
      if (!mounted) return;
      if (session.authenticated && session.student?.studentId) {
        storageService.syncAuthenticatedWorkspace(session.student.studentId);
        handleRefreshFromStorage();
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Refresh records on change
  useEffect(() => {
    setAssessmentResults(storageService.getAssessmentResults());
    setCareerInterest(storageService.getCareerInterestResult());
  }, [activeAssessment, activeTab, isTaking4DAssessment]);

  // Keep Intermediate State/Board & Class aligned when profile updates
  useEffect(() => {
    if (profile?.state || profile?.boardOrUniversity) {
      setSelectedInterStateBoardId(inferIntermediateStateBoardId(profile));
    }
    if (profile?.yearOfStudy || profile?.classOrDegree) {
      const rawYear = `${profile.yearOfStudy || ''} ${profile.classOrDegree || ''}`.toLowerCase();
      setSelectedInterClass(
        rawYear.includes('12') || rawYear.includes('second') || rawYear.includes('2nd')
          ? 'Class 12'
          : 'Class 11'
      );
    }
  }, [profile?.state, profile?.boardOrUniversity, profile?.yearOfStudy, profile?.classOrDegree]);

  const activeInterStateBoard = getIntermediateStateBoardConfig(selectedInterStateBoardId);

  const handleSaveProfile = (newProfile: StudentProfile) => {
    let profileToSave = newProfile;
    if (creatingNewProfile) {
      const freshId = storageService.createFreshStudentWorkspaceId();
      profileToSave = { ...newProfile, id: freshId };
      setCreatingNewProfile(false);
    } else if (!profile?.id) {
      // Connect existing pre-onboarding student ID if registering initial profile
      const currentActiveId = activeStudentId || storageService.getActiveStudentId();
      profileToSave = { ...newProfile, id: currentActiveId };
    }
    storageService.saveProfile(profileToSave);
    setProfile(storageService.getProfile());
    setAssessmentResults(storageService.getAssessmentResults());
    setCareerInterest(storageService.getCareerInterestResult());
  };

  const handleRefreshFromStorage = () => {
    setProfile(storageService.getProfile());
    setAssessmentResults(storageService.getAssessmentResults());
    setCareerInterest(storageService.getCareerInterestResult());
  };

  const handleSetAsProfile = (
    spec: string,
    group: string,
    level: string,
    studyType?: string,
    courseTitle?: string,
    extra?: {
      boardOrUniversity?: string;
      state?: string;
      yearOfStudy?: string;
      semester?: string;
      interests?: string[];
      careerGoals?: string;
      studentName?: string;
    }
  ) => {
    const now = new Date().toISOString();
    const resolvedCourse = courseTitle || profile?.classOrDegree || profile?.course || group || spec;
    const isSemesterTrackedLevel =
      level.toLowerCase().includes('undergraduate') ||
      level.toLowerCase().includes('bachelor') ||
      level.toLowerCase().includes('postgraduate') ||
      level.toLowerCase().includes('master') ||
      level.toLowerCase().includes('diploma') ||
      level.toLowerCase().includes('polytechnic');

    const updated: StudentProfile = {
      id: profile?.id || activeStudentId,
      name: extra?.studentName?.trim() || profile?.name || 'Student',
      age: profile?.age,
      educationLevel: level,
      boardOrUniversity: extra?.boardOrUniversity?.trim() || profile?.boardOrUniversity || 'Telangana Intermediate (TSBIE)',
      state: extra?.state?.trim() || profile?.state,
      classOrDegree: resolvedCourse,
      course: resolvedCourse,
      streamOrGroup: group,
      branchOrCombination: group,
      specialization: spec,
      studyType: studyType || undefined,
      academicYear: profile?.academicYear || '2025–2026',
      yearOfStudy: extra?.yearOfStudy?.trim() || profile?.yearOfStudy || '1st Year',
      semester: isSemesterTrackedLevel ? (extra?.semester?.trim() || profile?.semester || 'Semester 1') : '',
      interests: extra?.interests && extra.interests.length > 0 ? extra.interests : (profile?.interests || []),
      careerGoals: extra?.careerGoals?.trim() ?? (profile?.careerGoals || ''),
      email: profile?.email || '',
      createdAt: profile?.createdAt || now,
      updatedAt: now
    };
    handleSaveProfile(updated);
  };

  const handleLaunchAssessment = (
    educationLevel: string, 
    courseOrGroup: string, 
    specialization: string,
    boardName?: string,
    customSubjects?: string[]
  ) => {
    const board = boardName || profile?.boardOrUniversity || 'Telangana Intermediate (TSBIE)';
    const assessment = getOrGenerateAssessment(educationLevel, courseOrGroup, specialization, board, customSubjects);
    setActiveAssessment(assessment);
    setIsTaking4DAssessment(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBenchmarkLaunch = (streamKey: string) => {
    setIsTaking4DAssessment(false);
    const matchedStream =
      activeInterStateBoard.streams.find((s) => s.id === streamKey) ||
      activeInterStateBoard.streams[0];
    if (matchedStream) {
      const stateAssessment = buildStateBoardIntermediateAssessment({
        stateBoardId: activeInterStateBoard.id,
        classLevel: selectedInterClass,
        streamOption: matchedStream
      });
      setActiveAssessment(stateAssessment);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const board = profile?.boardOrUniversity || 'Telangana Intermediate (TSBIE)';
    const assessment = buildIntermediateStreamAssessment(streamKey, board) || CURATED_ASSESSMENTS[streamKey];
    if (assessment) {
      setActiveAssessment(assessment);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleLaunchAssessment('Intermediate (11th & 12th / +2)', streamKey.toUpperCase(), `${streamKey.toUpperCase()} Core`, board);
    }
  };

  const handleStateStreamLaunch = (streamOption: IntermediateStateStreamOption, customList?: string[]) => {
    setIsTaking4DAssessment(false);
    const assessment = buildStateBoardIntermediateAssessment({
      stateBoardId: activeInterStateBoard.id,
      classLevel: selectedInterClass,
      streamOption,
      customSubjects: customList
    });
    setActiveAssessment(assessment);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#E8D5C4] text-[#2D2226] selection:bg-[#D5A3AE]/50 selection:text-[#722F45] overflow-x-clip">
      
      {/* Primary Navigation */}
      <Navbar
        activeTab={activeAssessment ? 'assessments' : activeTab}
        setActiveTab={(tab) => navigateToTab(tab)}
        profile={profile}
        onOpenProfileModal={() => {
          setCreatingNewProfile(false);
          setIsProfileModalOpen(true);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        
        {/* If an active test is running, render AssessmentEngine exclusively */}
        {activeAssessment ? (
          <AssessmentEngine
            assessment={activeAssessment}
            studentName={profile?.name || 'Student'}
            onExit={() => setActiveAssessment(null)}
            onRetake={() => {
              const fresh = getOrGenerateAssessment(
                activeAssessment.educationLevel,
                activeAssessment.courseOrGroup,
                activeAssessment.specialization,
                profile?.boardOrUniversity || 'Telangana Intermediate (TSBIE)'
              );
              setActiveAssessment(fresh);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewRoadmap={() => {
              setActiveAssessment(null);
              setActiveTab('roadmap');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewSkillGaps={() => {
              setActiveAssessment(null);
              setActiveTab('skill-gaps');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <div className="space-y-12">
                <Hero
                  onGetStarted={() => navigateToTab('quiz')}
                  onExplore={() => navigateToTab('explorer')}
                  onTakeBenchmarkTest={handleBenchmarkLaunch}
                  onOpenChat={() => navigateToTab('chat')}
                  onOpenAssessments={() => navigateToTab('assessments')}
                  onOpenAIReadiness={() => navigateToTab('ai-readiness')}
                />
                
                {/* 4 Mentor Core Features Showcase on Home */}
                <div className="max-w-6xl mx-auto px-4">
                  <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#FAF4EE] border border-[#D5A3AE]/60 shadow-xs space-y-6">
                    <div className="text-center max-w-2xl mx-auto">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
                        Core Growth Engine
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] mt-2 font-serif-accent">
                        4 Pillars of Student Mastery &amp; AI Scaffolding
                      </h2>
                      <p className="text-xs text-[#6C555C] mt-1">
                        Designed with explainable guidance, progressive hints, and human educator validation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      
                      {/* Pillar 1 */}
                      <div 
                        onClick={() => navigateToTab('assessments', { start4D: true })}
                        className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/50 hover:border-[#722F45] transition-all cursor-pointer group shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-10 h-10 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-bold text-sm mb-3">
                            1
                          </div>
                          <h3 className="font-bold text-sm text-[#722F45] group-hover:text-[#5C2436]">
                            4D Skill Assessment
                          </h3>
                          <p className="text-xs text-[#6C555C] mt-1.5 leading-relaxed">
                            Academic knowledge, aptitude, practical application &amp; AI readiness.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#722F45] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Take Assessment &rarr;
                        </span>
                      </div>

                      {/* Pillar 2 */}
                      <div 
                        onClick={() => navigateToTab('roadmap')}
                        className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/50 hover:border-[#722F45] transition-all cursor-pointer group shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-10 h-10 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-bold text-sm mb-3">
                            2
                          </div>
                          <h3 className="font-bold text-sm text-[#722F45] group-hover:text-[#5C2436]">
                            Personalized Roadmap
                          </h3>
                          <p className="text-xs text-[#6C555C] mt-1.5 leading-relaxed">
                            Custom learning path with Explainable AI rationale &amp; reflection prompts.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#722F45] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          View Roadmap &rarr;
                        </span>
                      </div>

                      {/* Pillar 3 */}
                      <div 
                        onClick={() => navigateToTab('skill-gaps')}
                        className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/50 hover:border-[#722F45] transition-all cursor-pointer group shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-10 h-10 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-bold text-sm mb-3">
                            3
                          </div>
                          <h3 className="font-bold text-sm text-[#722F45] group-hover:text-[#5C2436]">
                            Skill Gap Tracker
                          </h3>
                          <p className="text-xs text-[#6C555C] mt-1.5 leading-relaxed">
                            Structured 4-week recovery plan with progressive hints and zero AI spoonfeeding.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#722F45] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Fix Skill Gaps &rarr;
                        </span>
                      </div>

                      {/* Pillar 4 */}
                      <div 
                        onClick={() => navigateToTab('mentor')}
                        className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/50 hover:border-[#722F45] transition-all cursor-pointer group shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-10 h-10 rounded-xl bg-[#722F45] text-white flex items-center justify-center font-bold text-sm mb-3">
                            4
                          </div>
                          <h3 className="font-bold text-sm text-[#722F45] group-hover:text-[#5C2436]">
                            AI &amp; Teacher Mentor
                          </h3>
                          <p className="text-xs text-[#6C555C] mt-1.5 leading-relaxed">
                            Socratic hint guide paired with Mentor-in-the-Loop teacher verification.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#722F45] mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Consult Mentors &rarr;
                        </span>
                      </div>

                    </div>
                  </div>
                </div>

                <EducationHierarchySelector
                  onStartAssessment={handleLaunchAssessment}
                  profile={profile}
                  onSetAsProfile={handleSetAsProfile}
                  onOpenOnboarding={() => {
                    setCreatingNewProfile(false);
                    setIsProfileModalOpen(true);
                  }}
                  onOpenApiSettings={handleOpenApiSettings}
                  careerInterest={careerInterest}
                />
              </div>
            )}

            {activeTab === 'quiz' && (
              <CareerInterestQuiz
                key={activeStudentId}
                onSelectCourse={(courseTitle, recommendation) => {
                  setSelectedExplorerCourse(courseTitle);
                  setSelectedExplorerRec(recommendation || null);
                  navigateToTab('explorer', { fromQuiz: true });
                }}
                onExploreHierarchy={() => navigateToTab('explorer')}
              />
            )}

            {activeTab === 'explorer' && (
              <EducationHierarchySelector
                onStartAssessment={handleLaunchAssessment}
                profile={profile}
                onSetAsProfile={handleSetAsProfile}
                onOpenOnboarding={() => {
                  setCreatingNewProfile(false);
                  setIsProfileModalOpen(true);
                }}
                onOpenApiSettings={handleOpenApiSettings}
                initialSelectedCourse={selectedExplorerCourse}
                initialRecommendation={selectedExplorerRec}
                careerInterest={careerInterest}
                fromQuiz={explorerFromQuiz}
              />
            )}

            {activeTab === 'weekly-quiz' && (
              <WeeklyQuizView
                key={activeStudentId}
                profile={profile}
                onOpenProfileModal={() => {
                  setCreatingNewProfile(false);
                  setIsProfileModalOpen(true);
                }}
              />
            )}

            {activeTab === 'assessments' && (
              <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
                
                {/* Check if student is currently taking the 4D assessment */}
                {isTaking4DAssessment ? (
                  <div>
                    <div className="mb-4">
                      <button
                        onClick={() => setIsTaking4DAssessment(false)}
                        className="text-xs font-bold text-[#722F45] hover:underline cursor-pointer"
                      >
                        &larr; Back to Diagnostic Assessments Catalog
                      </button>
                    </div>
                    <ComprehensiveSkillAssessment
                      profile={profile}
                      onViewRoadmap={() => navigateToTab('roadmap')}
                      onViewSkillGaps={() => navigateToTab('skill-gaps')}
                      onRetakeCurriculum20MCQ={(spec) => handleLaunchAssessment(profile?.educationLevel || 'Undergraduate', spec, spec, profile?.boardOrUniversity)}
                    />
                  </div>
                ) : (
                  <>
                    {/* Clean Mode Switcher separating Existing Intermediate/4D from New Degree & Diploma System */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF4EE] border border-[#D5A3AE]/70 rounded-2xl p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setAssessmentTabMode('intermediate_4d')}
                          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                            assessmentTabMode === 'intermediate_4d'
                              ? 'bg-[#722F45] text-white'
                              : 'bg-white text-[#722F45] border border-[#D5A3AE]/60 hover:bg-[#FFF9F2]'
                          }`}
                        >
                          Intermediate &amp; 4D Assessments
                        </button>
                        <button
                          type="button"
                          onClick={() => setAssessmentTabMode('degree_diploma')}
                          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                            assessmentTabMode === 'degree_diploma'
                              ? 'bg-[#722F45] text-white'
                              : 'bg-white text-[#722F45] border border-[#D5A3AE]/60 hover:bg-[#FFF9F2]'
                          }`}
                        >
                          <GraduationCap className="w-4 h-4" />
                          <span>Degree &amp; Diploma Assessments (25 MCQs)</span>
                        </button>
                      </div>
                      <span className="text-xs text-[#6C555C] px-2 font-medium">
                        {assessmentTabMode === 'degree_diploma'
                          ? 'B.Com · BBA · BA · B.Sc · BCA · B.Tech · Medical & Health · Diplomas'
                          : 'Intermediate MPC, BiPC, MEC, CEC, HEC & 4D Diagnostic'}
                      </span>
                    </div>

                    {assessmentTabMode === 'degree_diploma' ? (
                      <DegreeDiplomaAssessmentSection key={activeStudentId} profile={profile} />
                    ) : (
                      <>
                        {/* Hero Banner for Degree & Diploma Assessment System */}
                        <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                          <div className="space-y-1.5 max-w-2xl">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#8C4057]">
                              <span>Dedicated Higher Education Pathway System</span>
                              <span aria-hidden="true">·</span>
                              <span>Section A (15 Course MCQs) + Section B (10 Aptitude MCQs)</span>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-extrabold text-[#722F45] font-serif-accent">
                              Degree &amp; Diploma Assessment System
                            </h2>
                            <p className="text-xs text-[#6C555C] leading-relaxed">
                              Choose your Indian State, Degree or Diploma, Course, and Specialization across Commerce, Management, Arts, Science, BCA, 30 B.Tech branches, Medical/Nursing/Pharmacy/Allied Health, and Diplomas.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => setAssessmentTabMode('degree_diploma')}
                            className="w-full md:w-auto px-5 py-3 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-extrabold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 min-h-[44px]"
                          >
                            <GraduationCap className="w-4 h-4" />
                            <span>Open Degree &amp; Diploma Assessment</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Hero Banner for 4-Dimensional Skill Assessment */}
                        <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
                          <div className="space-y-2 max-w-2xl">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/30 px-3 py-1 rounded-full border border-[#D5A3AE]">
                                Mentor Core Feature 1
                              </span>
                              <span className="text-xs font-bold text-[#8C4057]">
                                Comprehensive Diagnostic
                              </span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
                              4-Dimensional Skill &amp; AI Readiness Assessment
                            </h2>
                            <p className="text-xs text-[#6C555C] leading-relaxed">
                              Holistically assess Academic Knowledge, Aptitude &amp; Logical Reasoning, Practical Domain Skills, and AI Readiness to calibrate your Personalized Roadmap and auto-populate your 4-week Skill Gap Tracker.
                            </p>
                          </div>

                          <button
                            onClick={() => setIsTaking4DAssessment(true)}
                            className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-extrabold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0 min-h-[44px]"
                          >
                            <BrainCircuit className="w-4 h-4" />
                            <span>Launch 4D Assessment</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                    <div className="text-center max-w-3xl mx-auto pt-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#722F45] bg-[#D5A3AE]/25 px-3 py-1 rounded-full border border-[#D5A3AE]">
                        Preserved &amp; State-Aligned Assessment System
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] mt-2 font-serif-accent">
                        Curriculum Benchmark Assessments
                      </h1>
                      <p className="text-sm text-[#6C555C] mt-1">
                        Choose your State or National Board and Class below to load state-specific Intermediate streams and curriculum-aligned benchmark tests.
                      </p>
                    </div>

                    {/* State / Board & Class Selection Panel (All 28 Indian States + CBSE + CISCE) */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xs space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="inter-state-board-select"
                            className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            <span>1. Select Indian State / Board</span>
                          </label>
                          <select
                            id="inter-state-board-select"
                            value={activeInterStateBoard.id}
                            onChange={(e) => setSelectedInterStateBoardId(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5A3AE] text-xs sm:text-sm font-semibold text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                          >
                            <optgroup label="Indian States (All 28 States)">
                              {INTERMEDIATE_STATES_AND_BOARDS.filter((item) => item.category === 'state').map((st) => (
                                <option key={st.id} value={st.id}>
                                  {st.name} — {st.boardCode}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="National Boards">
                              {INTERMEDIATE_STATES_AND_BOARDS.filter((item) => item.category === 'national_board').map((nb) => (
                                <option key={nb.id} value={nb.id}>
                                  {nb.name}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>2. Select Class / Academic Year</span>
                          </label>
                          <div className="grid grid-cols-2 gap-2 p-1 bg-white border border-[#D5A3AE] rounded-xl">
                            {([
                              { id: 'Class 11' as BoardClassLevel, label: activeInterStateBoard.class11Label },
                              { id: 'Class 12' as BoardClassLevel, label: activeInterStateBoard.class12Label }
                            ]).map((clsOpt) => (
                              <button
                                key={clsOpt.id}
                                type="button"
                                onClick={() => setSelectedInterClass(clsOpt.id)}
                                className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap truncate ${
                                  selectedInterClass === clsOpt.id
                                    ? 'bg-[#722F45] text-white'
                                    : 'text-[#722F45] hover:bg-[#FAF4EE]'
                                }`}
                              >
                                {clsOpt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#D5A3AE]/40 text-xs text-[#6C555C]">
                        <div>
                          <strong className="text-[#722F45]">{activeInterStateBoard.boardFullName}</strong>
                          <span className="mx-1.5" aria-hidden="true">&middot;</span>
                          <span>{activeInterStateBoard.syllabusSourceNote}</span>
                        </div>
                        <span className="text-[11px] font-bold text-[#722F45] bg-white px-2.5 py-1 rounded-lg border border-[#D5A3AE]/60 shrink-0 self-start sm:self-auto">
                          {activeInterStateBoard.streams.length} State Streams Loaded
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {activeInterStateBoard.streams.map((streamOpt) => (
                        <div
                          key={streamOpt.id}
                          className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/50 hover:border-[#722F45] transition-all shadow-xs flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <span className="text-[10px] font-bold uppercase text-[#722F45]">
                                {activeInterStateBoard.boardCode} &middot; {selectedInterClass === 'Class 12' ? activeInterStateBoard.class12Label : activeInterStateBoard.class11Label}
                              </span>
                              <span className="text-[10px] font-bold text-[#722F45] px-2 py-0.5 rounded bg-[#D5A3AE]/30 border border-[#D5A3AE]/60">
                                {streamOpt.questionCount} Questions
                              </span>
                            </div>
                            <h3 className="font-bold text-sm text-[#722F45] leading-snug">
                              {streamOpt.title}
                            </h3>
                            <p className="text-xs text-[#6C555C] mt-2 leading-relaxed">
                              {streamOpt.description}
                            </p>
                          </div>

                          <div className="mt-5 pt-3 border-t border-[#D5A3AE]/30">
                            <button
                              type="button"
                              onClick={() => handleStateStreamLaunch(streamOpt)}
                              className="w-full py-2.5 min-h-[40px] rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>Launch Assessment</span>
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Preserved Card: Other Specialization / Custom Combination */}
                      <div className="p-5 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/50 hover:border-[#722F45] transition-all shadow-xs flex flex-col justify-between sm:col-span-2 lg:col-span-3">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-bold uppercase text-[#722F45]">
                              {activeInterStateBoard.boardCode} &middot; {selectedInterClass === 'Class 12' ? activeInterStateBoard.class12Label : activeInterStateBoard.class11Label}
                            </span>
                            <span className="text-[10px] font-bold text-[#722F45] px-2 py-0.5 rounded bg-[#D5A3AE]/30 border border-[#D5A3AE]/60">
                              Custom + 10 Aptitude
                            </span>
                          </div>
                          <h3 className="font-bold text-sm text-[#722F45] leading-snug">
                            {activeInterStateBoard.streams.length + 1}. Other Specialization / Custom Combination
                          </h3>
                          <p className="text-xs text-[#6C555C] mt-2 leading-relaxed">
                            Enter your custom subjects (e.g. Geography, Sociology, Computer Science, Electronics) to receive tailored {activeInterStateBoard.name} ({selectedInterClass}) questions + 10 Aptitude questions.
                          </p>
                          <div className="mt-3">
                            <label className="block text-[11px] font-bold text-[#722F45] mb-1">
                              Custom Subjects (comma-separated):
                            </label>
                            <input
                              type="text"
                              value={customBenchmarkSubjects}
                              onChange={(e) => setCustomBenchmarkSubjects(e.target.value)}
                              placeholder="e.g. Geography, Sociology, Computer Science"
                              className="w-full px-3 py-2 rounded-xl bg-white border border-[#D5A3AE]/70 text-xs text-[#2D2226] focus:outline-none focus:ring-1 focus:ring-[#722F45]"
                            />
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-[#D5A3AE]/30">
                          <button
                            type="button"
                            onClick={() => {
                              const parsed = customBenchmarkSubjects
                                .split(/[,;\n]+/)
                                .map((s) => s.trim())
                                .filter(Boolean);
                              const customOption: IntermediateStateStreamOption = {
                                id: 'custom_inter_spec',
                                code: 'Custom Combination',
                                title: 'Other Specialization / Custom Combination',
                                subjects: parsed.length > 0 ? parsed : ['Mathematics', 'Physics', 'Economics'],
                                description: 'Custom Intermediate subject combination',
                                questionCount: 30
                              };
                              handleStateStreamLaunch(customOption, parsed);
                            }}
                            className="w-full py-2.5 min-h-[40px] rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>Launch Assessment</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Direct Link to Explorer for remaining specializations */}
                    <div className="p-6 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/60 text-center shadow-xs">
                      <h3 className="font-bold text-base text-[#722F45]">
                        Need an assessment for a specific specialization?
                      </h3>
                      <p className="text-xs text-[#6C555C] mt-1 max-w-lg mx-auto">
                        PathFinder AI provides scalable 20-MCQ diagnostics for all 61 Diplomas, 22 BBAs, 18 BCAs, 16 B.Coms, 74 B.Sc combinations, 55 B.Tech branches, 50 M.Techs, 30 M.Scs, and 26 Professional licensures.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateToTab('explorer')}
                        className="mt-4 px-6 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                      >
                        Open Course Hierarchy Explorer
                      </button>
                    </div>
                      </>
                    )}
                  </>
                )}

              </div>
            )}

            {/* Core Feature 2: Personalized Learning Roadmap */}
            {activeTab === 'roadmap' && (
              <PersonalizedLearningRoadmap
                key={activeStudentId}
                profile={profile}
                assessmentResults={assessmentResults}
                onExploreCourses={() => navigateToTab('explorer')}
                onLaunchAssessment={(spec) => handleLaunchAssessment(profile?.educationLevel || 'Undergraduate', spec, spec, profile?.boardOrUniversity)}
              />
            )}

            {/* Core Feature 3: Skill Gap Tracker */}
            {activeTab === 'skill-gaps' && (
              <SkillGapTracker
                key={activeStudentId}
                profile={profile}
                assessmentResults={assessmentResults}
                onOpenProfileModal={() => {
                  setCreatingNewProfile(false);
                  setIsProfileModalOpen(true);
                }}
                onTakeAssessment={(spec) =>
                  handleLaunchAssessment(
                    profile?.educationLevel?.trim() || 'General Diagnostic',
                    [profile?.branchOrCombination || profile?.streamOrGroup || profile?.classOrDegree || spec, profile?.yearOfStudy]
                      .filter(Boolean)
                      .join(' '),
                    spec,
                    profile?.boardOrUniversity
                  )
                }
              />
            )}

            {/* Conversational AI Chatbot (ChatGPT-style) */}
            {activeTab === 'chat' && (
              <AIChatView
                key={activeStudentId}
                profile={profile}
                assessmentResults={assessmentResults}
                onOpenApiSettings={handleOpenApiSettings}
              />
            )}

            {/* Real-Time English Voice Chatbot (Gemini Live API) */}
            {activeTab === 'voice-coach' && (
              <EnglishVoiceChatbot
                key={activeStudentId}
                profile={profile}
                onOpenApiSettings={handleOpenApiSettings}
              />
            )}

            {/* Core Feature 4: AI Socratic Mentor & Mentor-in-the-Loop */}
            {activeTab === 'mentor' && (
              <MentorPortal
                key={activeStudentId}
                profile={profile}
                assessmentResults={assessmentResults}
                onExploreCourses={() => navigateToTab('explorer')}
                onOpenRoadmap={() => navigateToTab('roadmap')}
                onOpenApiSettings={handleOpenApiSettings}
              />
            )}

            {/* Career Guidance, Salary Benchmarks & Capstone Projects */}
            {activeTab === 'careers' && (
              <CareerGuidanceSection
                profile={profile}
                onExploreCourses={() => navigateToTab('explorer')}
                onOpenRoadmap={() => navigateToTab('roadmap')}
              />
            )}

            {activeTab === 'study-planet' && (
              <StudyPlanetPlanner
                key={activeStudentId}
                studentId={activeStudentId}
                onProfileUpdated={handleRefreshFromStorage}
                onOpenApiSettings={handleOpenApiSettings}
              />
            )}

            {activeTab === 'ai-readiness' && (
              <AIReadinessSection
                key={activeStudentId}
                profile={profile}
                onExploreCourses={() => navigateToTab('explorer')}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                profile={profile}
                onEditProfile={() => {
                  setCreatingNewProfile(false);
                  setIsProfileModalOpen(true);
                }}
                assessmentResults={assessmentResults}
                careerInterest={careerInterest}
                onRetakeAssessment={(spec) => {
                  const courseOrStream = [
                    profile?.branchOrCombination || profile?.streamOrGroup || profile?.classOrDegree || spec,
                    profile?.yearOfStudy
                  ]
                    .filter(Boolean)
                    .join(' ');
                  handleLaunchAssessment(
                    profile?.educationLevel || 'Undergraduate',
                    courseOrStream || spec,
                    spec,
                    profile?.boardOrUniversity
                  );
                }}
                onRetakeQuiz={() => navigateToTab('quiz')}
                onPortfolioImported={handleRefreshFromStorage}
                onOpenPrivacyDashboard={() => navigateToTab('privacy')}
                onStartNewProfile={() => {
                  setCreatingNewProfile(true);
                  setIsProfileModalOpen(true);
                }}
              />
            )}

            {activeTab === 'privacy' && (
              <StudentPrivacyDashboard
                profile={profile}
                activeStudentId={activeStudentId}
                onOpenAccountSettings={handleOpenApiSettings}
                onWorkspaceUpdated={handleRefreshFromStorage}
              />
            )}

            {activeTab === 'admin-health' && <AdminHealthDashboard />}
          </>
        )}

      </main>

      {/* Student Onboarding & Profile Modal */}
      <StudentOnboardingModal
        isOpen={isProfileModalOpen}
        onClose={() => {
          setIsProfileModalOpen(false);
          setCreatingNewProfile(false);
        }}
        initialProfile={creatingNewProfile ? null : profile}
        onSaveProfile={handleSaveProfile}
      />

      {/* Footer */}
      {activeTab !== 'chat' && (
        <footer className="no-print bg-[#FAF4EE] border-t border-[#D5A3AE]/50 py-8 mt-12 transition-colors text-xs text-[#6C555C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} PathFinder AI &mdash; Complete Student Growth &amp; AI Readiness Platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[#722F45]">
              <button type="button" onClick={() => navigateToTab('chat')} className="hover:underline py-1 cursor-pointer">AI Chat</button>
              <button type="button" onClick={() => navigateToTab('voice-coach')} className="hover:underline py-1 cursor-pointer">English Voice</button>
              <button type="button" onClick={() => navigateToTab('roadmap')} className="hover:underline py-1 cursor-pointer">Learning Roadmap</button>
              <button type="button" onClick={() => navigateToTab('skill-gaps')} className="hover:underline py-1 cursor-pointer">Skill Gap Tracker</button>
              <button type="button" onClick={() => navigateToTab('mentor')} className="hover:underline py-1 cursor-pointer">Mentorship</button>
              <button type="button" onClick={() => navigateToTab('privacy')} className="hover:underline py-1 cursor-pointer">Privacy Center</button>
              <button type="button" onClick={() => navigateToTab('admin-health')} className="hover:underline py-1 cursor-pointer">AI Health Admin</button>
            </div>
          </div>
        </footer>
      )}

    </div>
  );
}
