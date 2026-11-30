import { EnhancedMindMapData, EnhancedMindMapBranch } from './intermediateTopicEnhancer';

export type DegreeDomain =
  | 'commerce_mgmt'
  | 'cs_tech'
  | 'engineering'
  | 'science_math'
  | 'life_science_medical'
  | 'arts_humanities'
  | 'law';

export interface DegreeTopicDefinition {
  term: string;
  meaning: string;
}

export interface DegreeTopicSubconcept {
  title: string;
  summary: string;
  keyPoints: string[];
}

export interface DegreeTopicFormula {
  label: string;
  expression: string;
  explanation: string;
}

export interface DegreeTopicExample {
  title: string;
  problemOrScenario: string;
  steps: string[];
  solution: string;
}

export interface DegreeTopicQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DegreeTopicInput {
  id: string;
  title: string;
  subjectName: string;
  semesterHint: string;
  domain: DegreeDomain;
  tags: string[];
  introduction: string;
  beginnerExplanation: string;
  definitions: DegreeTopicDefinition[];
  mainConcepts: DegreeTopicSubconcept[];
  stepByStep: string[];
  formulas?: DegreeTopicFormula[];
  solvedExamples: DegreeTopicExample[];
  realLifeApplications: string[];
  keyTakeaways: string[];
  quiz: DegreeTopicQuizQuestion[];
}

export interface DegreeTopicRecord extends DegreeTopicInput {
  formulas: DegreeTopicFormula[];
  mindMap: EnhancedMindMapData;
}

export function buildDegreeTopicMindMap(topic: DegreeTopicInput): EnhancedMindMapData {
  const branches: EnhancedMindMapBranch[] = [];

  branches.push({
    id: `${topic.id}_intro`,
    title: 'Introduction & Key Terms',
    iconName: 'BookOpen',
    colorTheme: 'amber',
    connectionLabel: 'Foundations',
    whatDoesItMean: topic.introduction,
    exactDefinition: topic.definitions[0] ? `${topic.definitions[0].term}: ${topic.definitions[0].meaning}` : undefined,
    keyPoints: topic.definitions.map((d) => `${d.term}: ${d.meaning}`),
    subtopics: topic.definitions.map((d) => d.term),
    formula: topic.formulas?.[0]?.expression
  });

  const conceptBranches: Array<{ color: EnhancedMindMapBranch['colorTheme']; icon: string }> = [
    { color: 'sky', icon: 'Layers' },
    { color: 'emerald', icon: 'Compass' },
    { color: 'purple', icon: 'Sparkles' }
  ];

  topic.mainConcepts.slice(0, 3).forEach((concept, idx) => {
    const style = conceptBranches[idx % conceptBranches.length];
    branches.push({
      id: `${topic.id}_concept_${idx + 1}`,
      title: concept.title,
      iconName: style.icon,
      colorTheme: style.color,
      connectionLabel: `Core Pillar ${idx + 1}`,
      whatDoesItMean: concept.summary,
      keyPoints: concept.keyPoints,
      subtopics: concept.keyPoints.map((pt) => pt.split(':')[0]?.trim() || pt)
    });
  });

  if (topic.formulas && topic.formulas.length > 0) {
    branches.push({
      id: `${topic.id}_formulas`,
      title: 'Key Formulas & Rules',
      iconName: 'Hash',
      colorTheme: 'indigo',
      connectionLabel: 'Quantitative Rules',
      whatDoesItMean: topic.formulas.map((f) => `${f.label}: ${f.expression}`).join(' | '),
      keyPoints: topic.formulas.map((f) => `${f.label}: ${f.expression} (${f.explanation})`),
      subtopics: topic.formulas.map((f) => f.label),
      formula: topic.formulas[0].expression
    });
  } else {
    branches.push({
      id: `${topic.id}_steps`,
      title: 'Step-by-Step Method',
      iconName: 'Combine',
      colorTheme: 'indigo',
      connectionLabel: 'How It Works',
      whatDoesItMean: topic.stepByStep[0] || `Structured workflow for ${topic.title}.`,
      keyPoints: topic.stepByStep,
      subtopics: topic.stepByStep.map((_, i) => `Step ${i + 1}`)
    });
  }

  branches.push({
    id: `${topic.id}_examples_apps`,
    title: 'Solved Examples & Real-Life Use',
    iconName: 'Lightbulb',
    colorTheme: 'teal',
    connectionLabel: 'Practice & Reality',
    whatDoesItMean: topic.solvedExamples[0]?.problemOrScenario || topic.realLifeApplications[0] || '',
    keyPoints: [
      ...topic.solvedExamples.map((ex) => `Example (${ex.title}): ${ex.solution}`),
      ...topic.keyTakeaways.slice(0, 2).map((k) => `Takeaway: ${k}`)
    ],
    subtopics: [
      ...topic.solvedExamples.map((ex) => ex.title),
      ...topic.realLifeApplications.slice(0, 2)
    ],
    example: topic.solvedExamples[0]?.solution,
    realLifeApp: topic.realLifeApplications[0]
  });

  if (topic.formulas && topic.formulas.length > 0 && topic.stepByStep.length > 0) {
    branches.push({
      id: `${topic.id}_workflow`,
      title: 'Step-by-Step Procedure',
      iconName: 'Zap',
      colorTheme: 'coral',
      connectionLabel: 'Execution Steps',
      whatDoesItMean: topic.stepByStep.slice(0, 2).join(' -> '),
      keyPoints: topic.stepByStep,
      subtopics: topic.stepByStep.map((_, i) => `Step ${i + 1}`)
    });
  }

  return {
    id: `mindmap_${topic.id}`,
    chapterNumber: 1,
    centralIcon: 'Layers',
    subject: topic.subjectName,
    chapterName: topic.title,
    selectedTopicTitle: topic.title,
    conceptHeading: `${topic.title} — Concept Map`,
    tagline: `${topic.subjectName} (${topic.semesterHint})`,
    summary: topic.beginnerExplanation,
    branches
  };
}

export function hydrateDegreeTopics(inputs: DegreeTopicInput[]): DegreeTopicRecord[] {
  return inputs.map((item) => ({
    ...item,
    formulas: item.formulas ?? [],
    mindMap: buildDegreeTopicMindMap(item)
  }));
}
