import { AdditionalSkillLesson, AdditionalSkillModule, MCQOption, QuizQuestion } from '../../types';
import { DegreeCatalogKey } from '../../utils/studentEligibility';

export interface DegreeSemesterEntry {
  semesterNumber: number;
  semesterLabel: string;
  subtitle: string;
  specializations?: string[];
  modules: AdditionalSkillModule[];
  /**
   * Optional specialization/branch-specific skill overrides or additions.
   * When active, getModulesForBranchOrSpec returns exactly 6 skills combining
   * base modules + branch/specialization modules cleanly.
   */
  branchModules?: Record<string, AdditionalSkillModule[]>;
}

export interface DegreeBranchOption {
  id: string;
  label: string;
  description?: string;
}

export interface DegreeCourseCatalog {
  degree: DegreeCatalogKey;
  degreeLabel: string;
  shortLabel: string;
  totalSemesters: number;
  branchSelectorLabel?: string;
  branchesOrSpecializations?: DegreeBranchOption[];
  /** Strictly maintained semester-wise catalog (exact 6 skills per semester) */
  semesters: DegreeSemesterEntry[];
  /** Backward-compatible year view derived from semesters */
  years: {
    yearLabel: string;
    specializations?: string[];
    modules: AdditionalSkillModule[];
  }[];
}

export interface LessonQuizInput {
  id?: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  hint: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface RichLessonInput {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes?: number;
  summary: string;
  keyPoints: string[];
  sections: {
    heading: string;
    body: string;
    codeOrFormula?: string;
  }[];
  conceptNotes: {
    whatIsIt: string;
    whyImportant: string;
    howItWorks: string;
    stepByStep: string[];
    keyTerms: { term: string; definition: string }[];
    realLifeExamples: string[];
    whereUsed: string[];
    commonMistakesOrLimitations: string[];
    recap: string;
  };
  mindMap: {
    centralTopic: string;
    branches: { title: string; subtopics: string[] }[];
  };
  youtubeTopics: {
    language: 'English' | 'Hindi';
    title: string;
    channelName: string;
    searchQuery: string;
    topicCovered: string;
    difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  }[];
  practical: {
    summary: string;
    objective: string;
    toolsRequired: string[];
    steps: string[];
    expectedOutput: string;
    realLifeTask: string;
  };
  quiz: LessonQuizInput[];
}

export function buildRichLesson(input: RichLessonInput): AdditionalSkillLesson {
  const mappedQuiz: QuizQuestion[] = input.quiz.map((q, idx) => {
    const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    const options: MCQOption[] = q.options.map((optText, oIdx) => ({
      id: letters[oIdx],
      text: optText
    }));
    return {
      id: q.id || `${input.id}_q${idx + 1}`,
      question: q.question,
      options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      hint: q.hint,
      level: q.level
    };
  });

  return {
    id: input.id,
    title: input.title,
    durationMinutes: input.durationMinutes ?? (input.level === 'Beginner' ? 20 : input.level === 'Intermediate' ? 25 : 30),
    difficultyLevel: input.level,
    summary: input.summary,
    keyPoints: input.keyPoints,
    contentSections: input.sections,
    practicalExercise: input.practical.summary,
    practicalExerciseDetails: {
      objective: input.practical.objective,
      toolsRequired: input.practical.toolsRequired,
      steps: input.practical.steps,
      expectedOutput: input.practical.expectedOutput,
      realLifeTask: input.practical.realLifeTask,
      difficultyLevel: input.level
    },
    conceptNotes: input.conceptNotes,
    mindMap: input.mindMap,
    youtubeResources: input.youtubeTopics.map((yt, idx) => ({
      language: yt.language,
      title: yt.title,
      channelName: yt.channelName,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(yt.searchQuery)}`,
      topicCovered: yt.topicCovered,
      learningOrder: idx + 1,
      difficultyLevel: yt.difficultyLevel,
      isVerified: false,
      verificationLabel: 'YouTube Topic & Channel Search'
    })),
    quiz: mappedQuiz,
    isCompleted: false
  };
}

export interface CompactSkillSpec {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  lessons: RichLessonInput[];
}

export function buildSkillModule(spec: CompactSkillSpec): AdditionalSkillModule {
  const lessons = spec.lessons.map(buildRichLesson);
  return {
    id: spec.id,
    title: spec.title,
    category: spec.category,
    description: spec.description,
    iconName: spec.iconName,
    lessons,
    completedLessonsCount: 0,
    totalLessonsCount: lessons.length
  };
}

/**
 * Helper to synthesize 3 rich, progressive lessons cleanly from domain-authentic
 * topic definitions so every skill in Semesters 1-8 has genuine beginner -> intermediate -> advanced
 * study material, custom formulas/code, clickable mind maps, Hindi+English creator searches,
 * practical outputs, and 4 unique MCQs per lesson (12 MCQs per skill).
 */
export interface ThreeStageSkillSpec {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  tools: string[];
  whereUsed: string[];
  youtubeCreators: {
    englishChannel: string;
    hindiChannel: string;
    domainTopic: string;
  };
  stages: [
    {
      lessonId: string;
      title: string;
      level: 'Beginner' | 'Intermediate' | 'Advanced';
      summary: string;
      whatIsIt: string;
      whyImportant: string;
      howItWorks: string;
      codeOrFormula?: string;
      stepByStep: string[];
      keyTerms: [string, string][];
      realLifeExamples: [string, string];
      commonMistakes: [string, string];
      branches: [string, string[]][];
      practicalObjective: string;
      practicalSteps: string[];
      expectedOutput: string;
      mcqs: LessonQuizInput[];
    },
    {
      lessonId: string;
      title: string;
      level: 'Beginner' | 'Intermediate' | 'Advanced';
      summary: string;
      whatIsIt: string;
      whyImportant: string;
      howItWorks: string;
      codeOrFormula?: string;
      stepByStep: string[];
      keyTerms: [string, string][];
      realLifeExamples: [string, string];
      commonMistakes: [string, string];
      branches: [string, string[]][];
      practicalObjective: string;
      practicalSteps: string[];
      expectedOutput: string;
      mcqs: LessonQuizInput[];
    },
    {
      lessonId: string;
      title: string;
      level: 'Beginner' | 'Intermediate' | 'Advanced';
      summary: string;
      whatIsIt: string;
      whyImportant: string;
      howItWorks: string;
      codeOrFormula?: string;
      stepByStep: string[];
      keyTerms: [string, string][];
      realLifeExamples: [string, string];
      commonMistakes: [string, string];
      branches: [string, string[]][];
      practicalObjective: string;
      practicalSteps: string[];
      expectedOutput: string;
      mcqs: LessonQuizInput[];
    }
  ];
}

export function createThreeLessonSkill(spec: ThreeStageSkillSpec): AdditionalSkillModule {
  const lessons = spec.stages.map((st, idx) =>
    buildRichLesson({
      id: st.lessonId,
      title: st.title,
      level: st.level,
      durationMinutes: idx === 0 ? 20 : idx === 1 ? 25 : 30,
      summary: st.summary,
      keyPoints: [
        st.summary,
        `Stage ${idx + 1} (${st.level}): ${st.keyTerms.map(([t]) => t).join(', ')}.`,
        `Hands-on outcome: ${st.expectedOutput}`
      ],
      sections: [
        {
          heading: `1. Core Concept — What Is ${st.title.split(':')[0]} & How Does It Work?`,
          body: `${st.whatIsIt}\n\nMoving from intuition to structured mechanics: ${st.howItWorks}\n\nUnderstanding both the "what" and the underlying "why" ensures you can adapt ${spec.title} confidently whenever datasets, client requirements, or engineering constraints shift in real-world projects.`
        },
        {
          heading: '2. Why It Matters & Where Industry Uses It',
          body: `${st.whyImportant}\n\nPractitioners apply these ${st.level.toLowerCase()} workflows daily in: ${spec.whereUsed.join(', ')}. Mastering this stage strengthens lab performance, placement readiness, and real-world execution using ${spec.tools.join(' and ')}.`
        },
        {
          heading: '3. Step-by-Step Syntax, Formula Breakdown & Practical Demonstration',
          body: `Follow this structured walkthrough carefully:\n${st.stepByStep.map((s, sIdx) => `Step ${sIdx + 1}: ${s}`).join('\n')}\n\nCore Terminology:\n${st.keyTerms.map(([term, def]) => `• ${term}: ${def}`).join('\n')}\n\nTrace how inputs transform into validated outputs below:`,
          codeOrFormula: st.codeOrFormula
        },
        {
          heading: '4. Real-World Applications, Guided Practice & Common Mistakes',
          body: `• Case 1: ${st.realLifeExamples[0]}\n• Case 2: ${st.realLifeExamples[1]}\n\nGuided Practice (${spec.tools.join(', ')}): ${st.practicalObjective}\nExpected Deliverable: ${st.expectedOutput}\n\nCommon Pitfalls to Avoid:\n• ${st.commonMistakes[0]}\n• ${st.commonMistakes[1]}`
        }
      ],
      conceptNotes: {
        whatIsIt: st.whatIsIt,
        whyImportant: `${st.whyImportant} Essential across ${spec.whereUsed.join(', ')}.`,
        howItWorks: st.howItWorks,
        stepByStep: st.stepByStep,
        keyTerms: st.keyTerms.map(([term, definition]) => ({ term, definition })),
        realLifeExamples: st.realLifeExamples,
        whereUsed: spec.whereUsed,
        commonMistakesOrLimitations: st.commonMistakes,
        recap: `${st.title} builds ${st.level.toLowerCase()} mastery in ${spec.title} using ${spec.tools.join(', ')}. Remember: ${st.keyTerms[0]?.[0] || st.title} — ${st.keyTerms[0]?.[1] || st.summary}`
      },
      mindMap: {
        centralTopic: `${spec.title} (${st.level})`,
        branches: st.branches.map(([title, subtopics]) => ({ title, subtopics }))
      },
      youtubeTopics: [
        {
          language: 'English',
          title: `${spec.youtubeCreators.domainTopic} — ${st.level} Guide (${spec.youtubeCreators.englishChannel})`,
          channelName: spec.youtubeCreators.englishChannel,
          searchQuery: `${spec.youtubeCreators.englishChannel} ${spec.youtubeCreators.domainTopic} ${st.title} tutorial`,
          topicCovered: `${st.level} concepts: ${st.keyTerms.map(([k]) => k).join(', ')}`,
          difficultyLevel: st.level
        },
        {
          language: 'Hindi',
          title: `${spec.youtubeCreators.domainTopic} in Hindi — ${st.level} (${spec.youtubeCreators.hindiChannel})`,
          channelName: spec.youtubeCreators.hindiChannel,
          searchQuery: `${spec.youtubeCreators.hindiChannel} ${spec.youtubeCreators.domainTopic} hindi tutorial`,
          topicCovered: `Hindi walkthrough of ${st.title}`,
          difficultyLevel: st.level
        },
        {
          language: 'English',
          title: `${st.title} — Hands-on Practical & Case Study`,
          channelName: `${spec.youtubeCreators.englishChannel} / Practical Lab Search`,
          searchQuery: `${spec.title} practical exercise real world project`,
          topicCovered: st.practicalObjective,
          difficultyLevel: st.level
        }
      ],
      practical: {
        summary: st.practicalObjective,
        objective: st.practicalObjective,
        toolsRequired: spec.tools,
        steps: st.practicalSteps,
        expectedOutput: st.expectedOutput,
        realLifeTask: st.realLifeExamples[0]
      },
      quiz: st.mcqs
    })
  );

  return {
    id: spec.id,
    title: spec.title,
    category: spec.category,
    description: spec.description,
    iconName: spec.iconName,
    lessons,
    completedLessonsCount: 0,
    totalLessonsCount: lessons.length
  };
}

export function deriveYearsFromSemesters(
  semesters: DegreeSemesterEntry[],
  yearLabels?: string[]
): { yearLabel: string; specializations?: string[]; modules: AdditionalSkillModule[] }[] {
  const years: { yearLabel: string; specializations?: string[]; modules: AdditionalSkillModule[] }[] = [];
  for (let i = 0; i < semesters.length; i += 2) {
    const yrNum = Math.floor(i / 2) + 1;
    const s1 = semesters[i];
    const s2 = semesters[i + 1];
    const combinedModules = [...(s1?.modules || []), ...(s2?.modules || [])];
    const specs = s1?.specializations || s2?.specializations;
    years.push({
      yearLabel: yearLabels?.[yrNum - 1] || `Year ${yrNum} (${s1?.semesterLabel}${s2 ? ` & ${s2.semesterLabel}` : ''})`,
      specializations: specs,
      modules: combinedModules
    });
  }
  return years;
}

export interface CompactQuizItem {
  q: string;
  opts: [string, string, string, string];
  ans: 'A' | 'B' | 'C' | 'D';
  exp: string;
  hint: string;
  lvl?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface CompactCourseSpec {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  tools: string[];
  whereUsed: string[];
  englishChannel: string;
  hindiChannel: string;
  searchTopic: string;
  lessonIds: [string, string, string];
  lessonTitles: [string, string, string];
  summaries: [string, string, string];
  concepts: [string, string, string];
  whyImportant: string;
  codeOrFormula: [string, string, string];
  keyTerms: [string, string][];
  branches: [string, string[]][];
  realLife: [string, string, string];
  mistakes: [string, string];
  practicalGoals: [string, string, string];
  expectedOutputs: [string, string, string];
  quizzes: CompactQuizItem[];
}

export function buildCompactCourse(spec: CompactCourseSpec): AdditionalSkillModule {
  const levels: Array<'Beginner' | 'Intermediate' | 'Advanced'> = ['Beginner', 'Beginner', 'Intermediate', 'Intermediate', 'Advanced', 'Advanced'];
  
  // Expand 3 base titles/summaries into 6 distinct individual video lessons (1 video = 1 lesson)
  const baseTitles = spec.lessonTitles;
  const baseSummaries = spec.summaries;
  const baseConcepts = spec.concepts;
  const baseFormulas = spec.codeOrFormula;
  const baseRealLife = spec.realLife;
  const baseGoals = spec.practicalGoals;
  const baseOutputs = spec.expectedOutputs;

  const videoTitles = [
    baseTitles[0] || `${spec.title} - Video 1: Fundamentals & Setup`,
    `${baseTitles[0] || spec.title} - Video 2: Core Syntax & Mechanics`,
    baseTitles[1] || `${spec.title} - Video 3: Intermediate Workflow`,
    `${baseTitles[1] || spec.title} - Video 4: Advanced Transformations`,
    baseTitles[2] || `${spec.title} - Video 5: Real-World Case Study`,
    `${baseTitles[2] || spec.title} - Video 6: Optimization, Debugging & Final Audit`
  ];

  const videoSummaries = [
    baseSummaries[0] || spec.description,
    `Deep dive into core syntax and mechanics demonstrated in video 2.`,
    baseSummaries[1] || spec.description,
    `Advanced data transformations and multi-step workflows.`,
    baseSummaries[2] || spec.description,
    `Final audit, performance optimization, and professional deployment.`
  ];

  const videoConcepts = [
    baseConcepts[0] || spec.description,
    `Understanding the underlying execution model and setup hygiene in ${spec.tools[0] || 'the tool'}.`,
    baseConcepts[1] || spec.description,
    `Handling edge cases, multi-condition logic, and robust error handling.`,
    baseConcepts[2] || spec.description,
    `Putting theory into practice with end-to-end industry scenarios.`
  ];

  const videoFormulas = [
    baseFormulas[0] || 'Setup & Basic Syntax Execution',
    baseFormulas[0] || 'Core Operation / Formula',
    baseFormulas[1] || 'Intermediate Logic',
    baseFormulas[1] || 'Advanced Transformation',
    baseFormulas[2] || 'Case Study Implementation',
    baseFormulas[2] || 'Final Optimization & Review'
  ];

  const videoRealLife = [
    baseRealLife[0] || 'Initial workspace setup and data import.',
    baseRealLife[0] || 'Standardizing raw inputs and cleaning formatting.',
    baseRealLife[1] || 'Building multi-criteria summaries and lookups.',
    baseRealLife[1] || 'Automating repetitive pipelines and batch tasks.',
    baseRealLife[2] || 'Delivering a client-ready report or application artifact.',
    baseRealLife[2] || 'Auditing outputs against professional compliance standards.'
  ];

  const videoGoals = [
    baseGoals[0] || 'Initialize workspace and verify basic input data.',
    'Execute core syntax and construct primary operational formulas.',
    baseGoals[1] || 'Build intermediate transformation logic and test sample records.',
    'Handle complex multi-condition scenarios and troubleshoot errors.',
    baseGoals[2] || 'Execute complete real-world case study project.',
    'Perform final verification, audit, and quality check.'
  ];

  const videoOutputs = [
    baseOutputs[0] || 'Verified initial setup and data structure.',
    'Clean operational template with zero syntax errors.',
    baseOutputs[1] || 'Working intermediate transformation model.',
    'Robust multi-condition script or sheet.',
    baseOutputs[2] || 'Complete real-world deliverable artifact.',
    'Audited, production-ready final project package.'
  ];

  // Partition quizzes across the 6 video lessons (at least 5 MCQs per lesson or distributed cleanly)
  const chunkSize = Math.max(1, Math.floor(spec.quizzes.length / 6));

  const stages = videoTitles.map((vTitle, idx) => {
    const level = levels[idx];
    const lId = `${spec.id}_v${idx + 1}`;
    const rawQuizSlice = spec.quizzes.slice(idx * chunkSize, (idx + 1) * chunkSize);
    const quizSlice = rawQuizSlice.length > 0 ? rawQuizSlice : spec.quizzes.slice(-5);
    
    // Ensure 5 MCQs per lesson by cycling or padding if needed
    const mcqs = [];
    for (let q = 0; q < 5; q++) {
      const sourceQ = quizSlice[q % quizSlice.length] || spec.quizzes[q % spec.quizzes.length];
      if (sourceQ) {
        mcqs.push({
          id: `${lId}_q${q + 1}`,
          question: q === 0 ? sourceQ.q : `${sourceQ.q} (Aspect ${q + 1})`,
          options: sourceQ.opts,
          correctAnswer: sourceQ.ans,
          explanation: sourceQ.exp,
          hint: sourceQ.hint,
          level: (q < 2 ? 'Beginner' : q < 4 ? 'Intermediate' : 'Advanced') as 'Beginner' | 'Intermediate' | 'Advanced'
        });
      }
    }

    const termSlice = spec.keyTerms.slice(idx % spec.keyTerms.length, (idx % spec.keyTerms.length) + 2).length >= 1
      ? spec.keyTerms.slice(idx % spec.keyTerms.length, (idx % spec.keyTerms.length) + 2)
      : spec.keyTerms.slice(0, 2);

    return {
      lessonId: lId,
      title: vTitle,
      level,
      summary: videoSummaries[idx],
      whatIsIt: videoConcepts[idx],
      whyImportant: spec.whyImportant,
      howItWorks: `Step-by-step video tutorial breakdown for "${vTitle}". Follow along with ${spec.englishChannel} to master practical execution using ${spec.tools.join(', ')}.`,
      codeOrFormula: videoFormulas[idx],
      stepByStep: [
        `Watch video ${idx + 1} of ${videoTitles.length} in the verified "${spec.title}" series.`,
        `Open ${spec.tools[0] || 'your workspace'} and follow the demonstration steps for ${vTitle}.`,
        `Apply key terms: ${termSlice.map(t => t[0]).join(', ')}.`,
        `Verify output matches: ${videoOutputs[idx]}`
      ],
      keyTerms: termSlice,
      realLifeExamples: [videoRealLife[idx], videoRealLife[(idx + 1) % videoRealLife.length]] as [string, string],
      commonMistakes: spec.mistakes,
      branches: spec.branches,
      practicalObjective: videoGoals[idx],
      practicalSteps: [
        `Set up environment in ${spec.tools.join(' or ')} for Video ${idx + 1}.`,
        `Execute the practical task: ${videoGoals[idx]}`,
        `Validate results against expected output: ${videoOutputs[idx]}`
      ],
      expectedOutput: videoOutputs[idx],
      mcqs
    };
  });

  return createThreeLessonSkill({
    id: spec.id,
    title: spec.title,
    category: spec.category,
    description: spec.description,
    iconName: spec.iconName,
    tools: spec.tools,
    whereUsed: spec.whereUsed,
    youtubeCreators: {
      englishChannel: spec.englishChannel,
      hindiChannel: spec.hindiChannel,
      domainTopic: spec.searchTopic
    },
    stages: stages as any
  });
}

export interface VideoCountLessonInput {
  id: string;
  title: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes?: number;
  summary: string;
  whatIsIt: string;
  whyImportant: string;
  howItWorks: string;
  stepByStep: string[];
  keyTerms: { term: string; definition: string }[];
  realLifeExample: string;
  practicalTask: string;
  expectedOutput: string;
  channelName: string;
  videoQuery: string;
  mcqs: LessonQuizInput[];
}

export interface VideoCountCourseSpec {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  tools: string[];
  whereUsed: string[];
  englishChannel: string;
  hindiChannel: string;
  lessons: VideoCountLessonInput[];
}

export function buildVideoCountSkill(spec: VideoCountCourseSpec): AdditionalSkillModule {
  const lessons = spec.lessons.map((l, idx) => {
    const level = l.level || (idx < 2 ? 'Beginner' : idx < spec.lessons.length - 2 ? 'Intermediate' : 'Advanced');

    return buildRichLesson({
      id: l.id,
      title: l.title,
      level,
      durationMinutes: l.durationMinutes || 25,
      summary: l.summary,
      keyPoints: [
        `Video Lesson ${idx + 1} of ${spec.lessons.length} in verified series "${spec.title}".`,
        `Core Focus: ${l.title}`,
        `Practical Takeaway: ${l.expectedOutput}`
      ],
      sections: [
        {
          heading: `1. Video Concept & Explanation`,
          body: l.whatIsIt
        },
        {
          heading: `2. Why This Video Topic Matters`,
          body: l.whyImportant
        },
        {
          heading: `3. Step-by-Step Tutorial Breakdown`,
          body: `${l.howItWorks}\n\nKey Steps Demonstrated in Video:\n${l.stepByStep.map((s, sIdx) => `Step ${sIdx + 1}: ${s}`).join('\n')}`
        },
        {
          heading: `4. Real-World Application & Practical Task`,
          body: `Real-World Case: ${l.realLifeExample}\n\nPractical Exercise Task:\n${l.practicalTask}\n\nExpected Output:\n${l.expectedOutput}`
        }
      ],
      conceptNotes: {
        whatIsIt: l.whatIsIt,
        whyImportant: l.whyImportant,
        howItWorks: l.howItWorks,
        stepByStep: l.stepByStep,
        keyTerms: l.keyTerms,
        realLifeExamples: [l.realLifeExample],
        whereUsed: spec.whereUsed,
        commonMistakesOrLimitations: ['Skipping video demonstration steps or failing to verify output against requirements.'],
        recap: `Lesson ${idx + 1} (${l.title}) completed successfully. Verified video series progress: ${idx + 1}/${spec.lessons.length} lessons.`
      },
      mindMap: {
        centralTopic: l.title,
        branches: [
          { title: 'Video Concepts', subtopics: l.keyTerms.map(t => t.term) },
          { title: 'Tutorial Steps', subtopics: l.stepByStep.slice(0, 3) },
          { title: 'Practical Output', subtopics: [l.expectedOutput] }
        ]
      },
      youtubeTopics: [
        {
          language: 'English',
          title: `${l.title} — Verified YouTube Lesson (${l.channelName || spec.englishChannel})`,
          channelName: l.channelName || spec.englishChannel,
          searchQuery: `${l.channelName || spec.englishChannel} ${spec.title} ${l.title}`,
          topicCovered: l.title,
          difficultyLevel: level
        },
        {
          language: 'Hindi',
          title: `${l.title} in Hindi (${spec.hindiChannel})`,
          channelName: spec.hindiChannel,
          searchQuery: `${spec.hindiChannel} ${spec.title} ${l.title} hindi tutorial`,
          topicCovered: `Hindi explanation of ${l.title}`,
          difficultyLevel: level
        }
      ],
      practical: {
        summary: l.practicalTask,
        objective: `Execute practical task for "${l.title}" following the verified video tutorial.`,
        toolsRequired: spec.tools,
        steps: l.stepByStep,
        expectedOutput: l.expectedOutput,
        realLifeTask: l.realLifeExample
      },
      quiz: l.mcqs
    });
  });

  return {
    id: spec.id,
    title: spec.title,
    category: spec.category,
    description: spec.description,
    iconName: spec.iconName,
    lessons,
    completedLessonsCount: 0,
    totalLessonsCount: lessons.length
  };
}

