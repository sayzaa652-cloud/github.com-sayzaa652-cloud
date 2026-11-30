export type CareerCategoryId =
  | 'it_tech'
  | 'medical'
  | 'education'
  | 'commerce_business'
  | 'marketing_media'
  | 'fashion_creative'
  | 'engineering_law_science'
  | 'other_fields';

export type StudentStageLevel = 'intermediate' | 'undergraduate' | 'graduate';

export interface ToolWithPurpose {
  name: string;
  purpose: string;
}

export interface CareerRoadmapAbout {
  whatIsIt: string;
  whatProfessionalsDo: string;
  dailyResponsibilities: string[];
  whereTheyWork: string[];
  relevantIndustries: string[];
  careerOpportunities: string[];
  educationalQualifications: string[];
  thingsToUnderstandBeforeChoosing: string[];
}

export interface WhatToStudyGuide {
  requiredQualifications: string[];
  recommendedStudy: string[];
  optionalCertificatesAndSpecializations: string[];
  practicalExperienceAndTraining: string[];
  countryAndLevelNotes: {
    intermediate: string;
    undergraduate: string;
    graduate: string;
  };
  regulatoryVerificationNote: string;
  nonQualificationWarning?: string;
}

export interface CareerJobRequirements {
  jobDescriptionSkills: string[];
  technicalSkills: string[];
  softSkills: string[];
  softwareAndTools: string[];
  commonResponsibilities: string[];
  typicalWorkTasks: string[];
  qualificationsNeeded: string[];
  waysToDemonstrateCompetency: string[];
  honestyNote: string;
}

export interface CareerPracticalProject {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  purpose: string;
  skillsRequired: string[];
  instructions: string;
  stepsToComplete: string[];
  toolsRequired: string[];
  whatYouWillLearn: string[];
  whatYouCanDemonstrate: string;
}

export interface SkillLearningTopic {
  heading: string;
  explanation: string;
  keyConcepts?: string[];
}

export interface SkillFreeResource {
  title: string;
  provider: string;
  url: string;
  resourceType: 'Official Docs' | 'Free Course' | 'Video Search' | 'Guide';
}

export interface RoadmapSkillNode {
  id: string;
  stageNumber: number;
  stageTitle: string;
  orderInStage: number;
  title: string;
  level: 'Foundation' | 'Intermediate' | 'Advanced' | 'Specialization';
  estimatedDuration: string;
  aboutSkill: string;
  whyItMatters: string;
  whereUsedInRealWork: string;
  whatYouShouldKnowFirst?: string[];
  whatToLearn: string[];
  toolsWithPurpose?: ToolWithPurpose[];
  learningGuidance: SkillLearningTopic[];
  freeResources: SkillFreeResource[];
  practicalActivity: {
    title: string;
    steps: string[];
    outcome: string;
  };
  expectedResultProof?: string;
  checkUnderstandingPrompts?: string[];
  whatToLearnNext?: string;
  handsOnProjectId?: string;
  jobDescriptionRelevance: string;
  prerequisiteIds: string[];
  nextRecommendedIds: string[];
}

export interface CareerStage {
  stageNumber: number;
  title: string;
  subtitle: string;
  summary: string;
  educationAdaptation: {
    intermediate: string;
    undergraduate: string;
    graduate: string;
  };
}

export interface SpecializationNodeOverride {
  nodeId: string;
  title?: string;
  aboutSkill?: string;
  whyItMatters?: string;
  whatToLearn?: string[];
  toolsWithPurpose?: ToolWithPurpose[];
  practicalActivity?: {
    title: string;
    steps: string[];
    outcome: string;
  };
  expectedResultProof?: string;
  checkUnderstandingPrompts?: string[];
  whatToLearnNext?: string;
}

export interface CareerSpecializationOption {
  id: string;
  title: string;
  summary: string;
  focusAreas: string[];
  additionalResponsibilities?: string[];
  studyFocus?: {
    requiredQualifications?: string[];
    recommendedStudy?: string[];
    optionalCertificatesAndSpecializations?: string[];
    practicalExperienceAndTraining?: string[];
    regulatoryNote?: string;
  };
  recommendedTools?: ToolWithPurpose[];
  nodeOverrides?: SpecializationNodeOverride[];
  extraNodes?: RoadmapSkillNode[];
}

export interface CareerPathwayDefinition {
  id: string;
  categoryId: CareerCategoryId;
  categoryLabel: string;
  title: string;
  tagline: string;
  educationSystemNote?: string;
  about: CareerRoadmapAbout;
  whatToStudy?: WhatToStudyGuide;
  specializations?: CareerSpecializationOption[];
  stages: CareerStage[];
  nodes: RoadmapSkillNode[];
  jobRequirements: CareerJobRequirements;
  practicalProjects: CareerPracticalProject[];
}

export interface CareerRoadmapProgressState {
  selectedCareerId: string;
  selectedSpecializationByCareer?: Record<string, string>;
  studentStageLevel: StudentStageLevel;
  completedNodesByCareer: Record<string, string[]>;
  completedProjectsByCareer: Record<string, string[]>;
  notesByNode: Record<string, string>;
}
