import {
  SubjectCurriculumData,
  ChapterLearningSuite,
  ConceptNoteItem,
  QuizQuestion,
  PracticeProblem,
  MiniProject,
  LearningResourceLink,
  RealLifeApplication
} from './mpcLearningHubData';

export type BoardClassLevel = 'Class 11' | 'Class 12';

export interface BoardClassCurriculum {
  classLevel: BoardClassLevel;
  classDisplayName: string;
  academicYear: string;
  officialDocumentTitle: string;
  sourceUrl: string;
  additionalSourceUrls?: Array<{ label: string; url: string }>;
  verificationStatus: 'verified' | 'partial' | 'unverified';
  isAvailable: boolean;
  unavailableReason?: string;
  verificationNotes?: string;
  hubTitle: string;
  hubSubtitle: string;
  syllabusTabLabel: string;
  subjects: SubjectCurriculumData[];
}

export interface BoardCurriculumConfig {
  id: string;
  label: string;
  shortName: string;
  classLabel: string;
  badge: string;
  academicYear: string;
  officialDocumentTitle: string;
  sourceUrl: string;
  additionalSourceUrls?: Array<{ label: string; url: string }>;
  hubTitle: string;
  hubSubtitle: string;
  syllabusTabLabel: string;
  definitionLabel: string;
  isAvailable: boolean;
  unavailableReason?: string;
  verificationNotes?: string;
  subjects: SubjectCurriculumData[];
  classes: Record<BoardClassLevel, BoardClassCurriculum>;
}

export interface ChapterBlueprint {
  chapterNumber: number;
  chapterName: string;
  introSimpleEnglish: string;
  notes: Array<{
    conceptHeading: string;
    simpleMeaning: string;
    keyPoints: string[];
    formula?: string;
    easyExample: string;
    commonMistakes: string[];
    shortSummary: string;
  }>;
  realLifeUses: RealLifeApplication[];
  quizzes: Array<{
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
    difficulty: 'Easy' | 'Medium' | 'Challenging';
  }>;
  practice: {
    title: string;
    problemText: string;
    hints: string[];
    fullExplanation: string;
    finalAnswer: string;
  };
  miniProject: {
    title: string;
    objective: string;
    materialsRequired: string[];
    steps: string[];
    expectedOutcome: string;
  };
}

export interface SimpleChapterSpec {
  num: number;
  name: string;
  unitLabel?: string;
  formula: string;
  tip: string;
  keyTopics: string[];
  example?: string;
  realLife?: string;
  distractors?: [string, string, string];
  iconName?: string;
}

export function createBoardResources(
  boardTag: string,
  boardSearchLabel: string,
  subjectName: string,
  chapterNum: number,
  chapterName: string
): LearningResourceLink[] {
  const encChapter = encodeURIComponent(chapterName);
  const encSubj = encodeURIComponent(subjectName);
  const encBoard = encodeURIComponent(boardSearchLabel);
  const cleanSubj = subjectName.toLowerCase().replace(/[^a-z0-9]/g, '');

  return [
    {
      id: `${boardTag}_${cleanSubj}_res_${chapterNum}_en`,
      title: `${chapterName} — ${boardSearchLabel} Concept Walkthrough`,
      topicType: 'Concept Explanation',
      topicName: `${boardSearchLabel} ${chapterName}`,
      language: 'English',
      teacherName: 'Board Subject Faculty',
      channelName: 'NCERT / Official Board Tutorials',
      searchQueryUrl: `https://www.youtube.com/results?search_query=${encChapter}+${encSubj}+${encBoard}+English`,
      sourceName: boardSearchLabel,
      description: `Detailed English lecture aligned strictly with ${boardSearchLabel} ${subjectName} syllabus for ${chapterName}.`
    },
    {
      id: `${boardTag}_${cleanSubj}_res_${chapterNum}_rev`,
      title: `${chapterName} — ${boardSearchLabel} Full Revision & Solved Problems`,
      topicType: 'Formula & Derivation',
      topicName: `${chapterName} Revision`,
      language: 'Hindi',
      teacherName: 'Board Exam Faculty',
      channelName: 'Board Exam Revision Channels',
      searchQueryUrl: `https://www.youtube.com/results?search_query=${encChapter}+${encSubj}+${encBoard}+one+shot`,
      sourceName: 'Revision Series',
      description: `Complete chapter revision, key laws, and textbook solved examples for ${boardSearchLabel} ${chapterName}.`
    },
    {
      id: `${boardTag}_${cleanSubj}_res_${chapterNum}_prac`,
      title: `${chapterName} — ${boardSearchLabel} Exam Practice Questions`,
      topicType: 'Numerical Problem Solving',
      topicName: `${boardSearchLabel} Practice Questions`,
      language: 'English',
      teacherName: 'Board Exam Mentor',
      channelName: 'Official Practice & Sample Papers',
      searchQueryUrl: `https://www.youtube.com/results?search_query=${encChapter}+${encSubj}+${encBoard}+important+questions`,
      sourceName: 'Board Practice',
      description: `Step-by-step board exam question solving and sample paper practice for ${boardSearchLabel}.`
    }
  ];
}

export function buildChapter(
  boardTag: string,
  boardSearchLabel: string,
  subjectName: string,
  bp: ChapterBlueprint
): ChapterLearningSuite {
  const cleanSubj = subjectName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const prefix = `${boardTag}_${cleanSubj}_c${bp.chapterNumber}`;

  const conceptNotes: ConceptNoteItem[] = bp.notes.map((n, idx) => ({
    id: `${prefix}_n${idx + 1}`,
    conceptHeading: n.conceptHeading,
    simpleMeaning: n.simpleMeaning,
    keyPoints: n.keyPoints,
    terminology: [{ term: n.conceptHeading, definition: n.shortSummary }],
    formula: n.formula,
    easyExample: n.easyExample,
    commonMistakes: n.commonMistakes,
    shortSummary: n.shortSummary
  }));

  const quizQuestions: QuizQuestion[] = bp.quizzes.map((q, idx) => ({
    id: `${prefix}_q${idx + 1}`,
    question: q.question,
    options: q.options as [string, string, string, string],
    correctAnswerIndex: q.correctAnswerIndex,
    explanation: q.explanation,
    difficulty: q.difficulty
  }));

  const practiceProblems: PracticeProblem[] = [
    {
      id: `${prefix}_p1`,
      title: bp.practice.title,
      category: 'Textbook Exercise',
      problemText: bp.practice.problemText,
      hintStepByStep: bp.practice.hints,
      fullExplanation: bp.practice.fullExplanation,
      finalAnswer: bp.practice.finalAnswer
    }
  ];

  const miniProjects: MiniProject[] = [
    {
      id: `${prefix}_mp1`,
      title: bp.miniProject.title,
      objective: bp.miniProject.objective,
      materialsRequired: bp.miniProject.materialsRequired,
      steps: bp.miniProject.steps,
      expectedOutcome: bp.miniProject.expectedOutcome
    }
  ];

  return {
    chapterNumber: bp.chapterNumber,
    chapterName: bp.chapterName,
    introSimpleEnglish: bp.introSimpleEnglish,
    conceptNotes,
    realLifeUses: bp.realLifeUses,
    quizQuestions,
    practiceProblems,
    miniProjects,
    learningResources: createBoardResources(boardTag, boardSearchLabel, subjectName, bp.chapterNumber, bp.chapterName)
  };
}

export function buildRichChapters(
  boardTag: string,
  boardSearchLabel: string,
  subjectName: string,
  specs: SimpleChapterSpec[]
): ChapterLearningSuite[] {
  const subjLower = subjectName.toLowerCase();
  const isBioLike = subjLower.includes('bio') || subjLower.includes('botany') || subjLower.includes('zoology');
  const isCommerceLike =
    subjLower.includes('comm') ||
    subjLower.includes('account') ||
    subjLower.includes('business stud') ||
    subjLower.includes('econ') ||
    subjLower.includes('stat');

  const defaultIcon = isBioLike
    ? 'Brain'
    : subjLower.includes('chem')
    ? 'FlaskConical'
    : subjLower.includes('phys')
    ? 'Zap'
    : subjLower.includes('account') || subjLower.includes('econ')
    ? 'IndianRupee'
    : subjLower.includes('comm') || subjLower.includes('business stud')
    ? 'Building2'
    : subjLower.includes('stat')
    ? 'PieChart'
    : 'Sparkles';

  const defaultDistractors: [string, string, string] = isBioLike
    ? ['Ohm’s Law: V = IR', 'Quadratic Formula: x = (−b ± √D) / 2a', 'Ideal Gas Law: PV = nRT']
    : subjLower.includes('chem')
    ? ['Newton’s Second Law: F = ma', 'Pythagorean Identity: sin²θ + cos²θ = 1', 'Hardy–Weinberg: p + q = 1']
    : subjLower.includes('phys')
    ? ['pH = −log[H⁺]', 'Hardy–Weinberg: p² + 2pq + q² = 1', 'nCr = n! / (r!(n − r)!)']
    : isCommerceLike
    ? ['Newton’s Second Law: F = ma', 'Ideal Gas Law: PV = nRT', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂']
    : ['PV = nRT', 'F = G m₁m₂ / r²', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'];

  return specs.map((ch) => {
    const distractors = ch.distractors || defaultDistractors;
    const unitPrefix = ch.unitLabel ? `${ch.unitLabel} • ` : '';
    const bp: ChapterBlueprint = {
      chapterNumber: ch.num,
      chapterName: ch.name,
      introSimpleEnglish: `${boardSearchLabel} ${subjectName} — ${unitPrefix}Chapter ${ch.num} (${ch.name}): ${ch.tip}`,
      notes: [
        {
          conceptHeading: `${ch.name} — Core Syllabus Topics`,
          simpleMeaning: ch.tip,
          keyPoints: ch.keyTopics.length > 0 ? ch.keyTopics : [
            `Prescribed in ${boardSearchLabel} ${subjectName} Chapter ${ch.num}: ${ch.name}.`,
            'Covers official definitions, core principles, and board-prescribed concepts.'
          ],
          formula: ch.formula,
          easyExample:
            ch.example ||
            `Review the key principle (${ch.formula}) alongside a standard ${boardSearchLabel} textbook example from ${ch.name}.`,
          commonMistakes: [
            'Skipping definitions, standard sign/unit conventions, or prescribed textbook conditions.'
          ],
          shortSummary: `${unitPrefix}${ch.name} builds core conceptual mastery for ${boardSearchLabel}.`
        },
        {
          conceptHeading: `${ch.name} — Key Principles & Exam Focus`,
          simpleMeaning: `Focuses on applying ${ch.keyTopics.slice(0, 3).join(', ') || ch.name} accurately in board theory and problem-solving questions.`,
          keyPoints: [
            `Board Focus: ${boardSearchLabel} (${subjectName})`,
            `Core Rule / Law: ${ch.formula}`,
            ...(ch.keyTopics.slice(0, 2))
          ],
          formula: ch.formula,
          easyExample: `Practice writing structured step-by-step answers and labeled explanations for ${ch.name}.`,
          commonMistakes: [
            'Mixing up similar terms or forgetting step-by-step reasoning in board answers.'
          ],
          shortSummary: `Quick revision checklist for ${ch.name} in ${boardSearchLabel}.`
        }
      ],
      realLifeUses: [
        {
          title: `Real-World Application of ${ch.name}`,
          scenario:
            ch.realLife ||
            (isCommerceLike
              ? `${ch.name} applies directly to business operations, financial reporting, banking, taxation, and economic decision-making.`
              : `${ch.name} connects ${subjectName} theory to real-world science, technology, engineering, and healthcare applications.`),
          whatIsItUsedFor: `Used to master and apply core principles of ${ch.name} for solving theoretical and practical problems in ${subjectName}.`,
          whereIsItUsed: `Applied in professional research labs, corporate planning, industry engineering, healthcare systems, and everyday decision-making.`,
          relatableExample: `Applying ${ch.formula || ch.keyTopics[0] || ch.name} in a standard textbook or workplace case study for ${ch.name}.`,
          howIsItApplied: `By identifying key parameters, applying ${ch.formula}, and verifying the results against empirical or board-prescribed benchmarks.`,
          industriesAndCareers: `Researchers, Industry Specialists, Engineers, Corporate Analysts, and Domain Practitioners.`,
          iconName: ch.iconName || defaultIcon
        }
      ],
      quizzes: [
        {
          question: `Which key principle or formula is central to ${boardSearchLabel} ${subjectName} Chapter ${ch.num} (${ch.name})?`,
          options: [ch.formula, distractors[0], distractors[1], distractors[2]],
          correctAnswerIndex: 0,
          explanation: `${ch.formula} is a core rule prescribed in ${boardSearchLabel} ${subjectName} — ${ch.name}.`,
          difficulty: 'Easy'
        },
        {
          question: `Which of the following topics is officially covered in ${ch.name} (${boardSearchLabel})?`,
          options: [
            ch.keyTopics[0] || ch.name,
            'Medieval European Guild History',
            'Macroeconomic Fiscal Deficit Accounting',
            'Constitutional Writ Jurisdiction'
          ],
          correctAnswerIndex: 0,
          explanation: `"${ch.keyTopics[0] || ch.name}" is directly prescribed in the official ${boardSearchLabel} ${subjectName} syllabus for ${ch.name}.`,
          difficulty: 'Medium'
        }
      ],
      practice: {
        title: `${boardSearchLabel} Practice: ${ch.name}`,
        problemText: `Explain and apply the primary concept of ${ch.name} (${ch.formula}) covering: ${ch.keyTopics.slice(0, 3).join('; ')}.`,
        hints: [
          `Identify the core terms in ${ch.name}: ${ch.keyTopics[0] || ch.name}.`,
          `Write down and apply ${ch.formula} clearly.`
        ],
        fullExplanation: `Start from the prescribed ${boardSearchLabel} definitions for ${ch.name}, verify conditions and units, and apply ${ch.formula} step by step.`,
        finalAnswer: `Verified against ${boardSearchLabel} ${subjectName} (${ch.formula})`
      },
      miniProject: {
        title: `${ch.name} Visual Revision Sheet`,
        objective: `Create a one-page concept map summarizing all official topics in ${ch.name}.`,
        materialsRequired: ['A4 sheet / notebook', 'Colored pens'],
        steps: [
          `List key topics: ${ch.keyTopics.slice(0, 3).join(', ')}.`,
          `Highlight ${ch.formula} and work through one textbook example.`
        ],
        expectedOutcome: `Ready-to-revise summary sheet for ${boardSearchLabel} ${subjectName}.`
      }
    };

    return buildChapter(boardTag, boardSearchLabel, subjectName, bp);
  });
}
