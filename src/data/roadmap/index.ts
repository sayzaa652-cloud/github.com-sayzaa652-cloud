import { StudentProfile } from '../../types';
import {
  CareerCategoryId,
  CareerPathwayDefinition,
  RoadmapSkillNode,
  StudentStageLevel
} from '../../types/careerRoadmapTypes';
import { COMMERCE_BUSINESS_CAREERS } from './commerceBusinessCareers';
import { CORE_AND_HEALTH_CAREERS, buildUnifiedDoctorPathway } from './coreRolesAndHealthSpecialists';
import { CREATIVE_AND_DOMAIN_CAREERS } from './creativeAndDomainCareers';
import { EDUCATION_CAREERS } from './educationCareers';
import { IT_TECH_CAREERS } from './itTechCareers';
import { MEDICAL_CAREERS } from './medicalCareers';
import {
  enrichCareerPathway,
  getPathwayStorageKey,
  resolveSpecializationAwarePathway
} from './nodeEnrichment';
import { OTHER_FIELDS_CAREERS } from './otherCareers';
import { applyCareerOverlay } from './specializationOverlays';

export { getPathwayStorageKey, resolveSpecializationAwarePathway };

const UNIFIED_DOCTOR_PATHWAY = buildUnifiedDoctorPathway(MEDICAL_CAREERS);
const MEDICAL_SPECIALTY_IDS = new Set(MEDICAL_CAREERS.map((m) => m.id));

const RAW_COMBINED: CareerPathwayDefinition[] = [
  ...CORE_AND_HEALTH_CAREERS.filter((c) => c.categoryId === 'it_tech'),
  ...IT_TECH_CAREERS,
  UNIFIED_DOCTOR_PATHWAY,
  ...CORE_AND_HEALTH_CAREERS.filter((c) => c.categoryId === 'medical'),
  ...EDUCATION_CAREERS,
  ...COMMERCE_BUSINESS_CAREERS,
  ...CREATIVE_AND_DOMAIN_CAREERS,
  ...OTHER_FIELDS_CAREERS
];

// Deduplicate by id while preserving order, then apply overlays & enrichment
const seenIds = new Set<string>();
export const ALL_CAREER_PATHWAYS: CareerPathwayDefinition[] = RAW_COMBINED.filter((p) => {
  if (seenIds.has(p.id)) return false;
  seenIds.add(p.id);
  return true;
}).map((pathway) => enrichCareerPathway(applyCareerOverlay(pathway)));

export const FEATURED_CORE_ROLE_IDS = [
  'front-end-developer',
  'data-analytics',
  'accounting',
  'business-analytics',
  'content-writer',
  'python-developer',
  'cybersecurity',
  'digital-marketing'
];

export interface CareerCategoryInfo {
  id: CareerCategoryId;
  label: string;
  description: string;
  count: number;
}

const CATEGORY_META: Array<{ id: CareerCategoryId; label: string; description: string }> = [
  {
    id: 'it_tech',
    label: 'Technology & Software',
    description: 'Front-End, Python, Software, Data Analytics, AI/ML, Cybersecurity, Cloud, UI/UX & QA'
  },
  {
    id: 'medical',
    label: 'Healthcare & Medicine',
    description: 'Doctor (MBBS & 21 Medical Specialties), Pharmacist, Registered Nurse & Physiotherapist'
  },
  {
    id: 'education',
    label: 'Education & Research',
    description: 'School Teacher (Subject Specializations), Primary, Higher Secondary, Lecturer & Professor'
  },
  {
    id: 'commerce_business',
    label: 'Business, Commerce & HR',
    description: 'Accountant, Business Analyst, HR Specialist, Finance, Banking, Tax, Audit & Operations'
  },
  {
    id: 'marketing_media',
    label: 'Marketing, Writing & Media',
    description: 'Digital Marketing Executive (SEO/Social/Ads), Content Writer, Journalist & Brand Marketing'
  },
  {
    id: 'fashion_creative',
    label: 'Fashion & Creative Design',
    description: 'Fashion Designer (Apparel, Textiles, Sustainability, Styling), Graphic Design & Creative Arts'
  },
  {
    id: 'engineering_law_science',
    label: 'Engineering, Science & Law',
    description: 'Lawyer / Advocate, Mechanical, Civil & Electronics Engineers, Science, Psychology & Humanities'
  }
];

export const CAREER_CATEGORIES: CareerCategoryInfo[] = CATEGORY_META.map((meta) => ({
  ...meta,
  count: ALL_CAREER_PATHWAYS.filter((p) => p.categoryId === meta.id).length
}));

const PATHWAY_MAP = new Map<string, CareerPathwayDefinition>(
  ALL_CAREER_PATHWAYS.map((pathway) => [pathway.id, pathway])
);

export function normalizeSavedCareerSelection(
  careerId?: string | null,
  specializationId?: string | null
): { careerId: string; specializationId: string } {
  if (careerId && MEDICAL_SPECIALTY_IDS.has(careerId)) {
    return {
      careerId: 'doctor',
      specializationId: specializationId || careerId
    };
  }
  if (careerId && PATHWAY_MAP.has(careerId)) {
    return {
      careerId,
      specializationId: specializationId || ''
    };
  }
  return {
    careerId: 'front-end-developer',
    specializationId: ''
  };
}

export function getCareerPathwayById(id?: string | null): CareerPathwayDefinition {
  if (id && MEDICAL_SPECIALTY_IDS.has(id)) {
    return PATHWAY_MAP.get('doctor') ?? ALL_CAREER_PATHWAYS[0];
  }
  if (id && PATHWAY_MAP.has(id)) {
    return PATHWAY_MAP.get(id)!;
  }
  return PATHWAY_MAP.get('front-end-developer') ?? ALL_CAREER_PATHWAYS[0];
}

export function resolveStageLevelFromProfile(profile?: StudentProfile | null): StudentStageLevel {
  const level = (profile?.educationLevel || '').toLowerCase();
  if (level.includes('postgraduate') || level.includes('graduate_job') || level.includes('professional')) {
    return 'graduate';
  }
  if (level.includes('undergraduate') || level.includes('diploma')) {
    return 'undergraduate';
  }
  return 'intermediate';
}

export function resolveCareerAndSpecFromProfile(profile?: StudentProfile | null): {
  careerId: string;
  specializationId: string;
} {
  if (!profile) return { careerId: 'front-end-developer', specializationId: '' };

  const haystack = [
    profile.careerGoals,
    profile.specialization,
    profile.branchOrCombination,
    profile.course,
    profile.streamOrGroup,
    ...(profile.interests || [])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const rules: Array<[RegExp, string, string?]> = [
    [/front[\s-]*end|react\s*dev/i, 'front-end-developer'],
    [/python\s*dev|fastapi|django/i, 'python-developer'],
    [/data\s*analy/i, 'data-analytics'],
    [/business\s*analy/i, 'business-analytics'],
    [/data\s*scien/i, 'data-science'],
    [/machine\s*learn/i, 'machine-learning'],
    [/artificial\s*intel|\bai\b|\bllm\b/i, 'artificial-intelligence'],
    [/cyber\s*sec|\bethical\s*hack|\bsoc\b/i, 'cybersecurity'],
    [/cloud|devops|\baws\b|\bazure\b/i, 'cloud-computing'],
    [/ui\s*\/?\s*ux|user\s*experience|product\s*design/i, 'ui-ux-design'],
    [/qa|software\s*test|sdet/i, 'qa-software-testing'],
    [/it\s*support|helpdesk/i, 'it-support'],
    [/network|ccna/i, 'networking'],
    [/web\s*dev/i, 'web-development'],
    [/software|sde|cse|computer\s*science|\bmca\b|\bbca\b/i, 'software-development'],
    [/fashion|apparel|textile|garment/i, 'fashion-designer'],
    [/content\s*writ|copywrit|technical\s*writ/i, 'content-writer'],
    [/journalis|mass\s*comm|bjmc|mjmc|report/i, 'journalist'],
    [/\blaw\b|legal|\bllb\b|\bllm\b|advocate|litigation/i, 'lawyer'],
    [/mechanical/i, 'mechanical-engineer'],
    [/civil\s*eng|structural/i, 'civil-engineer'],
    [/electronic|\bece\b|\beee\b|vlsi|embedded/i, 'electronics-engineer'],
    [/pharmac|b\.pharm|m\.pharm|pharm\.d/i, 'pharmacist'],
    [/nurs|\bgnm\b/i, 'registered-nurse'],
    [/physio|\bbpt\b|\bmpt\b/i, 'physiotherapist'],
    [/cardiol/i, 'doctor', 'cardiology'],
    [/neurosurg/i, 'doctor', 'neurosurgery'],
    [/neurol/i, 'doctor', 'neurology'],
    [/dermatol/i, 'doctor', 'dermatology'],
    [/pediatr|paediatr/i, 'doctor', 'pediatrics'],
    [/orthoped/i, 'doctor', 'orthopedics'],
    [/radiol/i, 'doctor', 'radiology'],
    [/anesthes|anaesthes/i, 'doctor', 'anesthesiology'],
    [/psychiat/i, 'doctor', 'psychiatry'],
    [/obstet|gynecol/i, 'doctor', 'obstetrics-gynecology'],
    [/ophthalm/i, 'doctor', 'ophthalmology'],
    [/\bent\b|otolaryng/i, 'doctor', 'ent'],
    [/pathol/i, 'doctor', 'pathology'],
    [/oncol/i, 'doctor', 'oncology'],
    [/emergency\s*med/i, 'doctor', 'emergency-medicine'],
    [/pulmonol/i, 'doctor', 'pulmonology'],
    [/gastroenter/i, 'doctor', 'gastroenterology'],
    [/nephrol/i, 'doctor', 'nephrology'],
    [/endocrinol/i, 'doctor', 'endocrinology'],
    [/surgery|surgeon/i, 'doctor', 'general-surgery'],
    [/mbbs|neet|bipc|medical|doctor|medicine/i, 'doctor', 'general-medicine'],
    [/financial\s*analy|fp&a/i, 'financial-analysis'],
    [/investment\s*research|equity\s*research/i, 'investment-research'],
    [/chartered\s*account|account|\bca\b/i, 'accounting'],
    [/audit/i, 'auditing'],
    [/tax|\bgst\b/i, 'taxation'],
    [/bank/i, 'banking'],
    [/human\s*resource|\bhr\b/i, 'human-resources'],
    [/\bseo\b/i, 'digital-marketing', 'seo'],
    [/social\s*media/i, 'digital-marketing', 'social-media'],
    [/digital\s*market/i, 'digital-marketing'],
    [/market/i, 'marketing'],
    [/entrepreneur|startup|founder/i, 'entrepreneurship'],
    [/business\s*op/i, 'business-operations'],
    [/business\s*manage|\bmba\b|\bbba\b/i, 'business-management'],
    [/finance|\bcec\b|\bmec\b|commerce|b\.com/i, 'finance'],
    [/primary\s*teach/i, 'primary-teacher'],
    [/higher\s*secondary|junior\s*lecturer/i, 'higher-secondary-teacher'],
    [/assistant\s*prof/i, 'assistant-professor'],
    [/professor/i, 'professor'],
    [/lecturer/i, 'college-lecturer'],
    [/academic\s*research/i, 'academic-researcher'],
    [/teach|b\.ed|ctet|education/i, 'school-teacher'],
    [/psychol/i, 'psychology'],
    [/humanities|history|literature|philosophy/i, 'humanities'],
    [/social\s*scien|sociology|political|policy/i, 'social-sciences'],
    [/digital\s*content|creator|youtube/i, 'digital-content'],
    [/creative\s*industr|film/i, 'creative-industries'],
    [/graphic|brand\s*design|design|b\.des/i, 'design'],
    [/research/i, 'research'],
    [/operations/i, 'operations'],
    [/science|physics|chemistry|biology|mpc/i, 'science']
  ];

  for (const [pattern, careerId, specId] of rules) {
    if (pattern.test(haystack)) {
      return { careerId, specializationId: specId || '' };
    }
  }

  return { careerId: 'front-end-developer', specializationId: '' };
}

export function resolveCareerIdFromProfile(profile?: StudentProfile | null): string {
  return resolveCareerAndSpecFromProfile(profile).careerId;
}

export type SkillNodeProgressStatus = 'completed' | 'unlocked' | 'locked';

export interface EvaluatedSkillNodeState {
  node: RoadmapSkillNode;
  status: SkillNodeProgressStatus;
  missingPrerequisiteIds: string[];
  missingPrerequisiteTitles: string[];
}

export interface ConditionalProgressionResult {
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  nodeStates: Record<string, EvaluatedSkillNodeState>;
  recommendedNextNode: RoadmapSkillNode | null;
  recommendationReason: string;
  unlockedNodes: RoadmapSkillNode[];
  lockedNodes: RoadmapSkillNode[];
  stageTipForStudentLevel: string;
}

export function getConditionalProgression(
  pathway: CareerPathwayDefinition,
  completedIds: string[],
  studentStageLevel: StudentStageLevel
): ConditionalProgressionResult {
  const completedSet = new Set(completedIds);
  const titleById = new Map(pathway.nodes.map((n) => [n.id, n.title]));
  const nodeStates: Record<string, EvaluatedSkillNodeState> = {};

  const unlockedNodes: RoadmapSkillNode[] = [];
  const lockedNodes: RoadmapSkillNode[] = [];

  const sortedNodes = [...pathway.nodes].sort((a, b) =>
    a.stageNumber !== b.stageNumber ? a.stageNumber - b.stageNumber : a.orderInStage - b.orderInStage
  );

  for (const node of sortedNodes) {
    const isCompleted = completedSet.has(node.id);
    const missingPrerequisiteIds = node.prerequisiteIds.filter((preId) => !completedSet.has(preId));
    const missingPrerequisiteTitles = missingPrerequisiteIds.map((preId) => titleById.get(preId) || preId);

    const status: SkillNodeProgressStatus = isCompleted
      ? 'completed'
      : missingPrerequisiteIds.length === 0
      ? 'unlocked'
      : 'locked';

    nodeStates[node.id] = {
      node,
      status,
      missingPrerequisiteIds,
      missingPrerequisiteTitles
    };

    if (status === 'unlocked') {
      unlockedNodes.push(node);
    } else if (status === 'locked') {
      lockedNodes.push(node);
    }
  }

  const recommendedNextNode: RoadmapSkillNode | null =
    unlockedNodes.length > 0
      ? [...unlockedNodes].sort((a, b) => {
          const aHasCompletedPrereq = a.prerequisiteIds.some((id) => completedSet.has(id)) ? 0 : 1;
          const bHasCompletedPrereq = b.prerequisiteIds.some((id) => completedSet.has(id)) ? 0 : 1;
          if (aHasCompletedPrereq !== bHasCompletedPrereq) return aHasCompletedPrereq - bHasCompletedPrereq;
          return a.stageNumber !== b.stageNumber ? a.stageNumber - b.stageNumber : a.orderInStage - b.orderInStage;
        })[0]
      : null;

  let recommendationReason = '';
  if (completedIds.length === 0 && recommendedNextNode) {
    recommendationReason = `Recommended starting step: Begin at Stage 1 with "${recommendedNextNode.title}" so later skills build cleanly.`;
  } else if (recommendedNextNode) {
    if (recommendedNextNode.prerequisiteIds.length > 0) {
      const doneNames = recommendedNextNode.prerequisiteIds
        .map((id) => titleById.get(id))
        .filter(Boolean)
        .join(' & ');
      recommendationReason = `Unlocked next: Because you completed ${doneNames}, you are ready for "${recommendedNextNode.title}".`;
    } else {
      recommendationReason = `Ready next: "${recommendedNextNode.title}" has no pending prerequisites and moves you forward cleanly.`;
    }
  } else if (pathway.nodes.length > 0 && completedIds.length >= pathway.nodes.length) {
    recommendationReason = `All ${pathway.nodes.length} roadmap skills in ${pathway.title} are marked complete! Focus on practical projects and job readiness.`;
  }

  const activeStageNumber = recommendedNextNode?.stageNumber ?? pathway.stages[pathway.stages.length - 1]?.stageNumber ?? 1;
  const activeStage = pathway.stages.find((s) => s.stageNumber === activeStageNumber) ?? pathway.stages[0];
  const stageTipForStudentLevel = activeStage ? activeStage.educationAdaptation[studentStageLevel] : '';

  const totalCount = pathway.nodes.length;
  const completedCount = sortedNodes.filter((n) => completedSet.has(n.id)).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    completedCount,
    totalCount,
    progressPercent,
    nodeStates,
    recommendedNextNode,
    recommendationReason,
    unlockedNodes,
    lockedNodes,
    stageTipForStudentLevel
  };
}
