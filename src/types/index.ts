/**
 * PathFinder AI — Type Definitions
 */

export type EducationLevelId =
  | 'class_10'
  | 'intermediate'
  | 'diploma'
  | 'undergraduate'
  | 'postgraduate'
  | 'professional'
  | 'other';

export interface StudentProfile {
  id: string;
  name: string;
  educationLevel: string;
  boardOrUniversity: string;
  classOrDegree: string;
  streamOrGroup: string;
  course: string;
  branchOrCombination: string;
  specialization: string;
  academicYear: string;
  yearOfStudy: string; // e.g. "First Year", "Second Year"
  semester?: string;
  studyType?: string; // e.g. "B.Sc. Honours", "B.Sc. Honours with Research", "B.Sc. General / Pass"
  previousQualification?: string; // e.g. Previous Bachelor's degree for LLB or completed LLB for LLM
  intermediateStream?: string; // e.g. MPC, BiPC, MEC, CEC, HEC, or Other for 5-Year Integrated Law courses
  lawSpecialization?: string; // e.g. Constitutional Law, Corporate Law for LLM
  interests: string[];
  careerGoals: string;
  email?: string;
  phone?: string;
  age?: number;
  state?: string;
  collegeName?: string;
  secondLanguage?: string;
  selectedElectives?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BookmarkItem {
  id: string;
  studentId?: string;
  itemType: 'lesson' | 'note' | 'roadmap' | 'career' | 'resource' | 'other';
  itemId: string;
  title: string;
  subject?: string;
  createdAt: string;
}

export interface EducationSpecialization {
  id: string;
  title: string;
  code?: string;
  category?: string;
  description?: string;
  careerPaths?: string[];
  suggestedAssessments?: string[];
}

export interface EducationBranchOrGroup {
  id: string;
  title: string;
  code?: string;
  category?: string;
  specializations: EducationSpecialization[];
  boardsAllowed?: string[];
  yearsAllowed?: string[];
  semestersAllowed?: string[];
}

export interface EducationCourse {
  id: string;
  title: string;
  code?: string;
  category?: string;
  branchesOrGroups: EducationBranchOrGroup[];
}

export interface EducationLevelConfig {
  id: EducationLevelId;
  name: string;
  shortLabel: string;
  description: string;
  iconName: string;
  qualifications: {
    id: string;
    title: string;
    courses: EducationCourse[];
  }[];
}

export interface CareerInterestQuestion {
  id: number;
  question: string;
  options: {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
    stream: 'tech_ai' | 'bio_health' | 'finance_business' | 'humanities_social';
  }[];
}

export interface CareerInterestResult {
  id: string;
  studentId?: string;
  date: string;
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  scores: {
    tech_ai: number;
    bio_health: number;
    finance_business: number;
    humanities_social: number;
  };
  recommendations: {
    streamKey: 'tech_ai' | 'bio_health' | 'finance_business' | 'humanities_social';
    title: string;
    score: number;
    percentage: number;
    rationale: string;
    recommendedCourses: string[];
    potentialCareers: string[];
    aiReadinessFocus: string;
  }[];
  isTied: boolean;
}

export interface MCQOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: MCQOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  subtopic?: string;
}

export interface Assessment {
  id: string;
  title: string;
  educationLevel: string;
  courseOrGroup: string;
  specialization: string;
  totalQuestions: number; // 20
  timeLimitMinutes: number;
  description: string;
  topicsCovered: string[];
  questions: AssessmentQuestion[];
  isCurated?: boolean;
}

export interface TopicScore {
  topic: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface LearningResource {
  title: string;
  type: 'Course' | 'Interactive Book' | 'Practice Lab' | 'Roadmap' | 'Video Series';
  provider: string;
  description: string;
  linkText: string;
  focusArea: string;
}

export interface AssessmentResult {
  id: string;
  studentId?: string;
  assessmentId: string;
  assessmentTitle: string;
  specialization: string;
  educationLevel: string;
  studentName: string;
  completedAt: string;
  score: number; // out of 20
  totalQuestions: number; // 20
  percentage: number;
  timeSpentSeconds: number;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  topicPerformance: TopicScore[];
  difficultyPerformance: {
    difficulty: 'Easy' | 'Medium' | 'Hard';
    correct: number;
    total: number;
  }[];
  skillGaps: string[];
  strengths: string[];
  recommendedResources: LearningResource[];
  aiInsightNote?: string;
}

export interface AIReadinessDiagnostic {
  score: number; // 0 - 100
  level: 'Beginner' | 'Emerging' | 'Competent' | 'Advanced' | 'Pioneer';
  pillars: {
    pillar: string;
    score: number;
    description: string;
    status: 'Needs Foundation' | 'Developing' | 'Proficient' | 'Leading';
  }[];
  domainImpactAnalysis: string;
  futureSkillsRoadmap: string[];
  recommendedAITools: {
    name: string;
    category: string;
    whyCrucial: string;
    useCaseForDomain: string;
  }[];
  subjectSections?: {
    subject: string;
    description: string;
    tools: {
      name: string;
      category: string;
      whyCrucial: string;
      useCaseForDomain: string;
    }[];
  }[];
}

export interface AIReadinessSkillScore {
  areaKey: 'A' | 'B' | 'C' | 'D' | 'E';
  areaName: string;
  score: number; // 0 - 100
  earnedPoints: number;
  maxPoints: number;
  description: string;
  status: 'Needs Foundation' | 'Developing' | 'Proficient' | 'Leading';
}

export interface AIReadinessAssessmentAttempt {
  id: string;
  studentId?: string;
  version: number;
  completedAt: string;
  overallScore: number;
  level: 'Beginner' | 'Emerging' | 'Competent' | 'Advanced' | 'Pioneer';
  skillScores: AIReadinessSkillScore[];
  userAnswers: Record<string, number>;
  selectedOptionIndices?: Record<string, number>;
  strongestSkill: string;
  priorityGap: string;
  usageFrequency?: string;
}

export interface AIReadinessQuestionOption {
  text: string;
  points: number; // 0 to 3
  explanation?: string;
}

export interface AIReadinessQuestion {
  id: string;
  area: 'A' | 'B' | 'C' | 'D' | 'E';
  areaName: string;
  question: string;
  options: AIReadinessQuestionOption[];
  isMultiSelect?: boolean;
}

export interface AIReadinessFourWeekPlan {
  week1Learn: { title: string; desc: string };
  week2Practice: { title: string; desc: string };
  week3Apply: { title: string; desc: string };
  week4Project: { title: string; desc: string };
}

// -------------------------------------------------------------
// FEATURE 2: PERSONALIZED LEARNING ROADMAP
// -------------------------------------------------------------
export interface RoadmapMilestone {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  whyRecommended: string; // Explainable AI rationale
  completed: boolean;
  skillsAcquired: string[];
  tools: string[];
  practicalExercise: string;
  miniProject: string;
  expectedOutcome: string;
  nextConnectedSkill: string;
  recommendedResources: LearningResource[];
  reflectionPrompt: string;
  x?: number;
  y?: number;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  estimatedWeeks: number;
  summary: string;
  whyRecommended: string; // Explainable AI rationale for phase
  milestones: RoadmapMilestone[];
}

export interface PersonalizedRoadmap {
  id: string;
  studentId: string;
  specialization: string;
  targetCareer: string;
  generatedAt: string;
  aiRationaleSummary: string;
  phases: RoadmapPhase[];
  overallProgress: number; // 0 - 100
}

// -------------------------------------------------------------
// FEATURE 3: SKILL GAP TRACKER & 4-WEEK IMPROVEMENT PLAN
// -------------------------------------------------------------
export interface DailyPlanTask {
  id: string;
  dayNumber: number;
  title: string;
  description: string;
  taskType: 'Theory Rebuild' | 'Guided Practice' | 'Timed Drill' | 'AI Integration' | 'Reflection';
  estimatedMinutes: number;
  completed: boolean;
  hint?: string; // Reduces AI dependency
  reflectionQuestion?: string;
}

export interface ConceptExplanation {
  summary: string;
  keyPoints: string[];
  realWorldExample: string;
  syllabusVerificationNote?: string;
  propertiesAndDefinitions?: { term: string; definition: string }[];
}

export interface FormulaItem {
  name: string;
  formula: string;
  variableDefinitions: string;
  usageTip: string;
}

export interface SolvedExample {
  id: string;
  problemStatement: string;
  givenData: string;
  stepByStepSolution: {
    stepNumber: number;
    title: string;
    description: string;
    mathOrFormula?: string;
  }[];
  finalAnswer: string;
  conceptTakeaway: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: MCQOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  hint: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface VisualLearningItem {
  mindMapTitle: string;
  centralConcept: string;
  nodes: {
    id: string;
    label: string;
    subtext: string;
    keyFormulaOrRule?: string;
    branches?: string[];
  }[];
  diagramSummary?: string;
  formulaCards?: FormulaItem[];
}

export interface RealLifeApplication {
  id: string;
  title: string;
  field: string; // e.g., "Satellite Orbit Trajectory", "Structural Engineering", "E-Commerce Recommendation Algorithms"
  realWorldScenario: string;
  howConceptIsUsed: string;
  practicalTakeaway: string;
}

export interface PracticeZoneItem {
  id: string;
  title: string;
  category: 'Textbook Standard' | 'Numerical Problem' | 'Application Challenge';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  problemText: string;
  givenParameters?: string;
  stepByStepSolution: {
    stepNumber: number;
    title: string;
    explanation: string;
    mathOrFormula?: string;
  }[];
  finalAnswer: string;
  examTip: string;
}

export interface MiniProjectChallenge {
  id: string;
  title: string;
  subjectContext: string;
  objective: string;
  instructions: string[];
  expectedDeliverable: string;
  sampleSolutionGuide: string;
  rubricCriteria: {
    criterion: string;
    maxPoints: number;
    description: string;
  }[];
}

export interface ProjectSubmissionRecord {
  projectId: string;
  studentResponse: string;
  submittedAt: string;
  scoreAchieved: number; // e.g. 18 / 20
  feedbackText: string;
  isPassed: boolean;
}

export interface WeeklyProgressTest {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  passingScore: number;
  isCompleted?: boolean;
  scoreAchieved?: number;
}

export interface WeeklyPlan {
  weekNumber: number; // 1 to 4
  title: string;
  focusArea: string;
  objective: string;
  whyThisWeek: string; // Explainable AI
  tasks: DailyPlanTask[];
  isCompleted: boolean;
  conceptExplanation?: ConceptExplanation;
  formulas?: FormulaItem[];
  solvedExamples?: SolvedExample[];
  practiceQuiz?: QuizQuestion[];
  quizGameQuestions?: QuizQuestion[];
  weeklyProgressTest?: WeeklyProgressTest;
  visualLearning?: VisualLearningItem;
  realLifeApplications?: RealLifeApplication[];
  practiceZone?: PracticeZoneItem[];
  miniProject?: MiniProjectChallenge;
}

export interface SkillGapItem {
  id: string;
  studentId?: string;
  skillName: string;
  domain: string;
  currentProficiency: number; // 0 - 100
  targetProficiency: number; // e.g. 85
  status: 'Mastered' | 'Developing' | 'Needs Improvement' | 'Not Assessed';
  isAssessed: boolean;
  correctAnswers: number;
  incorrectAnswers: number;
  totalQuestions: number;
  identifiedFrom: string;
  subjectScoreBreakdown?: {
    subject: string;
    score: number;
    total: number;
    percentage: number;
  };
  fourWeekPlan: WeeklyPlan[];
  practiceDrill: {
    question: string;
    conceptClue: string; // Hint 1
    methodology: string; // Hint 2
    workedApproach: string;
  };
}

export interface AdditionalSkillLesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  keyPoints: string[];
  contentSections: {
    heading: string;
    body: string;
    codeOrFormula?: string;
  }[];
  practicalExercise?: string;
  practicalExerciseDetails?: {
    objective: string;
    steps: string[];
    realLifeTask: string;
    toolsRequired?: string[];
    expectedOutput?: string;
    difficultyLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  };
  difficultyLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  quiz?: QuizQuestion[];
  isCompleted: boolean;
  conceptNotes?: {
    whatIsIt: string;
    whyImportant: string;
    howItWorks?: string;
    stepByStep?: string[];
    keyTerms?: { term: string; definition: string }[];
    realLifeExamples?: string[];
    whereUsed?: string[];
    commonMistakesOrLimitations?: string[];
    recap?: string;
  };
  mindMap?: {
    centralTopic: string;
    branches: {
      title: string;
      subtopics: string[];
    }[];
  };
  youtubeResources?: {
    language: 'English' | 'Hindi' | 'Alternative';
    title: string;
    channelName: string;
    url: string;
    topicCovered: string;
    learningOrder: number;
    duration?: string;
    videoId?: string;
    difficultyLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
    isVerified?: boolean;
    verificationLabel?: string;
  }[];
}

export interface AdditionalSkillModule {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  playlistId?: string;
  playlistUrl?: string;
  playlistTitle?: string;
  channelName?: string;
  loadError?: string;
  lessons: AdditionalSkillLesson[];
  completedLessonsCount: number;
  totalLessonsCount: number;
}

// -------------------------------------------------------------
// FEATURE 4: AI SOCRATIC MENTOR & TEACHER REVIEW (MENTOR-IN-THE-LOOP)
// -------------------------------------------------------------
export interface MentorMessage {
  id: string;
  sender: 'student' | 'ai_mentor' | 'human_mentor';
  text: string;
  timestamp: string;
  mode?: 'explain' | 'socratic_hint' | 'concept_explainer' | 'reflection_prompt';
  explainableRationale?: string;
  reflectionQuestion?: string;
}

export interface MentorReview {
  id: string;
  mentorName: string;
  mentorRole: string; // e.g. "Senior Professor / Academic Mentor"
  institutionOrDept: string;
  reviewedStudentId?: string;
  reviewDate: string;
  overallRating: 'Distinction' | 'Satisfactory' | 'Needs Improvement';
  comments: string;
  verifiedSkills: string[];
  recommendedFocus: string;
  approvedMilestones: string[];
}

export interface StudentReflection {
  id: string;
  studentId?: string;
  prompt: string;
  response: string;
  date: string;
  skillContext: string;
}

// -------------------------------------------------------------
// FEATURE 5: CAREER GUIDANCE, SALARY & PROJECTS
// -------------------------------------------------------------
export type SalaryLocationCountry = 'IN' | 'US';

export type SalaryStageKey = 'entry' | 'mid' | 'senior';

export interface SalaryAmountRange {
  min: number;
  max: number | null;
  isPlus?: boolean;
}

export interface SalaryStageDetail {
  stageKey: SalaryStageKey;
  stageLabel: 'Entry-level after required qualification' | 'Mid-career' | 'Senior / Lead';
  typicalExperience: string;
  qualificationAndSkills: string;
  indiaAnnualGrossCTC?: SalaryAmountRange;
  usAnnualGrossUSD?: SalaryAmountRange;
  usUnavailableReason?: string;
}

export interface SalaryInsight {
  id: string;
  streamId: string;
  careerPathway: string;
  roleTitle: string;
  industry: string;
  qualificationAndTrainingNote: string;
  stages: SalaryStageDetail[];
  topHiringSectors: string[];
  aiImpactProjection: string;
  payVariationNote: string;
  isIllustrativeEstimate: boolean;
  source?: string;
  lastUpdated?: string;
}

export type ProjectStreamId =
  | 'it_cs'
  | 'core_engineering'
  | 'commerce_accounting'
  | 'business_management'
  | 'science_healthcare'
  | 'arts_humanities_law';

export type ProjectAcademicLevel =
  | 'Undergraduate'
  | 'MBA / Postgraduate';

export interface ProjectToolItem {
  name: string;
  purpose: string;
  isFreeOrOpenSource: boolean;
  accessNote: string;
  freeAlternative: string;
  verifiedUrl?: string;
}

export interface ProjectStepItem {
  stepNumber: number;
  stageTitle: string;
  toolUsed: string;
  instruction: string;
  whyItMatters?: string;
  howToComplete?: string;
  expectedOutput?: string;
  howToVerify?: string;
}

export interface ProjectMilestoneItem {
  timeframe: string;
  milestoneTitle: string;
  tasksSummary: string;
  expectedOutput?: string;
  verificationCheck?: string;
}

export interface ProjectWorkflowPhase {
  phaseLabel: string;
  summary: string;
  keyActions: string[];
  conceptsNeeded?: string[];
}

export interface ProjectWorkflowGuide {
  workflowTitle: string;
  audienceNote: string;
  phases: ProjectWorkflowPhase[];
}

export interface ProjectChecklistCriterion {
  id: string;
  criterion: string;
  weightLabel: string;
  checkDetail: string;
}

export interface ProjectReportSectionOutline {
  heading: string;
  guidance: string;
}

export interface ProjectReportSupport {
  applicable: boolean;
  note: string;
  sections?: ProjectReportSectionOutline[];
}

export type ProjectWorkStatus =
  | 'not_started'
  | 'planning'
  | 'in_progress'
  | 'ready_to_submit'
  | 'completed';

export type ProjectSubmissionStatus = 'not_submitted' | 'submitted';

export type ProjectReviewStatus = 'not_submitted' | 'submitted_awaiting_review';

export interface ProjectSubmissionEvidence {
  repoUrl?: string;
  demoUrl?: string;
  reportUrl?: string;
  presentationUrl?: string;
  workbookOrDatasetUrl?: string;
  studentExplanation: string;
  testingOrVerificationNotes?: string;
  dataSourcesAndCitations?: string;
  screenshotNotes?: string;
}

export interface ProjectStudioSubmissionRecord {
  submissionId: string;
  studentId: string;
  projectId: string;
  projectTitle: string;
  streamId: string;
  specialization: string;
  academicLevel: string;
  workStatusAtSubmission: ProjectWorkStatus;
  submissionVersion: number;
  submittedAt: string;
  reviewStatus: ProjectReviewStatus;
  milestoneProgress: {
    completedSteps: number[];
    totalSteps: number;
    completedDeliverables: string[];
    checkedRubricIds: string[];
  };
  rubricCriteria: Array<{
    id: string;
    criterion: string;
    weightLabel: string;
  }>;
  evidence: ProjectSubmissionEvidence;
}

export interface ProjectProgressRecord {
  projectId: string;
  completedStepNumbers: number[];
  completedMilestones?: string[];
  checkedRubricIds: string[];
  selfCheckIds?: string[];
  status: 'not_started' | 'in_progress' | 'completed';
  workStatus?: ProjectWorkStatus;
  completedDeliverables?: string[];
  completedOptionalDeliverables?: string[];
  reportDrafts?: Record<string, string>;
  submissionStatus?: ProjectSubmissionStatus;
  reviewStatus?: ProjectReviewStatus;
  submittedAt?: string;
  submissionVersion?: number;
  submissionEvidence?: ProjectSubmissionEvidence;
  submissionsHistory?: ProjectStudioSubmissionRecord[];
  studentNotes?: string;
  updatedAt: string;
}

export interface IndustryProject {
  id: string;
  title: string;
  streamId: ProjectStreamId;
  streamLabel: string;
  specialization: string;
  domain: string;
  academicLevel: ProjectAcademicLevel;
  applicableLevels: ProjectAcademicLevel[];
  level: 'Beginner' | 'Intermediate' | 'Capstone';
  projectFormat: string;
  estimatedDuration: string;
  sampleDisclaimer: string;
  projectOverview: string;
  problemStatement: string;
  fieldRelevance: string;
  targetUsers: string[];
  objectives: string[];
  requirements: string[];
  scopeBoundary: {
    inScope: string[];
    outOfScope: string[];
  };
  learningOutcomes: string[];
  prerequisites: string[];
  toolsAndMaterials: ProjectToolItem[];
  dataAndSourcesGuidance: string;
  safetyAndEthicsNote: string;
  workflowGuide?: ProjectWorkflowGuide;
  stepByStepInstructions: ProjectStepItem[];
  milestonesPlan: ProjectMilestoneItem[];
  testingAndVerification: string[];
  commonMistakes: string[];
  limitations: string[];
  deliverables: string[];
  evaluationChecklist: ProjectChecklistCriterion[];
  presentationAndPortfolioGuidance: string[];
  advancedExtension: string;
  academicReportOutline: ProjectReportSupport;
  skillsPracticed: string[];
  techStack: string[];
  expectedOutput: string;
  aiIntegrationNote: string;
}

export interface StudyPlanSlot {
  id: string;
  studentId?: string;
  timeSlot: string; // e.g. "06:00 PM - 07:30 PM"
  subject: string;
  topic: string;
  taskType: 'Deep Study' | 'Revision' | 'Problem Solving' | 'Practice Test';
  completed: boolean;
  notes?: string;
}

export interface SmartNoteItem {
  id: string;
  studentId?: string;
  subject: string;
  topic: string;
  summaryBulletPoints: string[];
  keyFormulasOrConcepts: string[];
  commonExamPitfalls: string[];
  aiCrossDisciplinaryNote: string;
}

// -------------------------------------------------------------
// FEATURE 6: COMPANY-BASED APTITUDE PREPARATION & MOCK TESTS
// -------------------------------------------------------------
export type AptitudeCategoryId =
  | 'quantitative'
  | 'logical'
  | 'verbal'
  | 'data_interpretation'
  | 'role_specific';

export type AptitudePracticeMode =
  | 'daily'
  | 'topic_wise'
  | 'company_based'
  | 'job_role_based'
  | 'fresher_placement'
  | 'experienced_aptitude'
  | 'mba_placement';

export type AptitudeTimingMode = 'timed' | 'untimed';

export interface AptitudeQuestion {
  id: string;
  question: string;
  dataContext?: string;
  options: MCQOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  category: AptitudeCategoryId;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface AptitudeTopicBreakdown {
  topic: string;
  category: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface AptitudeTestAttempt {
  id: string;
  studentId: string;
  completedAt: string;
  company: string;
  jobRole: string;
  education: string;
  degree: string;
  specialization: string;
  experienceLevel: 'fresher' | 'experienced';
  yearsOfExperience?: number;
  practiceMode: AptitudePracticeMode;
  timingMode: AptitudeTimingMode;
  testTypeLabel: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  timeSpentSeconds: number;
  topicPerformance: AptitudeTopicBreakdown[];
  weakTopics: string[];
  strengthTopics: string[];
  recommendedTopics: string[];
  extractedSkillsUsed?: string[];
  hasJobDescription?: boolean;
  difficultyLevel?: string;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  questions: AptitudeQuestion[];
}

// -------------------------------------------------------------
// FEATURE 7: DEGREE, PG, PROFESSIONAL & DIPLOMA 30-MCQ ASSESSMENT SYSTEM
// -------------------------------------------------------------
export type DegreeOrDiplomaTrack = 'Degree' | 'Diploma';

export type HigherEdLevel =
  | 'Undergraduate'
  | 'Postgraduate'
  | 'Professional'
  | 'Diploma';

export type InstitutionCategory =
  | 'Affiliated College'
  | 'Constituent College'
  | 'Autonomous College'
  | 'Deemed-to-be University'
  | 'Central University'
  | 'State University'
  | 'Private University'
  | 'Other Recognised Institution';

export interface DegreeDiplomaQuestion {
  id: string;
  section: 'A' | 'B';
  sectionLabel: 'Course-Specific Assessment' | 'Aptitude' | 'General Aptitude';
  topic: string;
  question: string;
  options: MCQOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  difficulty: 'Foundation' | 'Introductory' | 'Applied' | 'Degree' | 'Advanced';
  skillDimension?: 'Analytical' | 'Technical' | 'Clinical' | 'Strategic' | 'Regulatory' | 'Core';
}

export interface DegreeDiplomaTopicBreakdown {
  topic: string;
  section: 'A' | 'B';
  correct: number;
  total: number;
  percentage: number;
}

export interface DegreeDiplomaKnowledgeGap {
  topic: string;
  accuracyPercent: number;
  missedConcepts: string[];
}

export interface DegreeDiplomaAnalyticalSummary {
  score: number;
  total: number;
  percentage: number;
  level: 'Strong' | 'Developing' | 'Needs Improvement';
  summary: string;
}

export interface DegreeDiplomaAssessmentResult {
  id: string;
  studentId?: string;
  studentName: string;
  indianState: string;
  regionType?: 'State' | 'Union Territory';
  universityName?: string;
  universityType?: string;
  universityVerified?: boolean;
  institutionName?: string;
  institutionCategory?: InstitutionCategory | string;
  institutionVerified?: boolean;
  track: DegreeOrDiplomaTrack;
  educationLevel?: HigherEdLevel;
  categoryTitle: string;
  courseId: string;
  courseTitle: string;
  specializationId: string;
  specializationTitle: string;
  foundationLabel: string;
  completedAt: string;
  totalScore: number; // out of 30
  totalQuestions: number; // 30
  percentage: number;
  sectionAScore: number; // out of 20
  sectionATotal: number; // 20
  sectionBScore: number; // out of 10
  sectionBTotal: number; // 10
  timeSpentSeconds: number;
  topicPerformance: DegreeDiplomaTopicBreakdown[];
  strengthTopics: string[];
  weakTopics: string[];
  knowledgeGaps?: DegreeDiplomaKnowledgeGap[];
  analyticalSkills?: DegreeDiplomaAnalyticalSummary;
  relevantProfessionalSkills?: string[];
  careerDirections?: string[];
  recommendedSkillsToLearn?: string[];
  suggestedImprovementAreas?: string[];
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  questions: DegreeDiplomaQuestion[];
}



