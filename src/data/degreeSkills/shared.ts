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
  const levels: Array<'Beginner' | 'Intermediate' | 'Advanced'> = ['Beginner', 'Intermediate', 'Advanced'];

  // Partition quizzes cleanly across the 3 lessons (minimum 3 per lesson)
  const chunkSize = Math.max(3, Math.ceil(spec.quizzes.length / 3));
  const lessons = [0, 1, 2].map((idx) => {
    const level = levels[idx];
    const lId = spec.lessonIds[idx];
    const lTitle = spec.lessonTitles[idx];
    const lQuizRaw = spec.quizzes.slice(idx * chunkSize, (idx + 1) * chunkSize);
    const quizItems = (lQuizRaw.length > 0 ? lQuizRaw : spec.quizzes.slice(-3)).map((item, qIdx) => ({
      id: `${lId}_q${qIdx + 1}`,
      question: item.q,
      options: item.opts,
      correctAnswer: item.ans,
      explanation: item.exp,
      hint: item.hint,
      level: item.lvl || level
    }));

    const termSlice = spec.keyTerms.slice(idx, idx + 3).length >= 2
      ? spec.keyTerms.slice(idx, idx + 3)
      : spec.keyTerms.slice(0, 3);

    const stageFocus =
      idx === 0
        ? `At the Beginner level, build clean intuition, setup hygiene in ${spec.tools[0]}, and read results accurately before automating.`
        : idx === 1
        ? `At the Intermediate level, connect multi-step transformations, handle real edge conditions, and combine ${termSlice.map(([t]) => t).join(' with ')} accurately.`
        : `At the Advanced level, focus on optimization, failure defense, peer-review readiness, and measurable industry impact.`;

    return {
      lessonId: lId,
      title: lTitle,
      level,
      summary: spec.summaries[idx],
      whatIsIt: `${spec.concepts[idx]} ${stageFocus}`,
      whyImportant: spec.whyImportant,
      howItWorks: `Follow a structured ${level.toLowerCase()} workflow in ${spec.title}: prepare inputs cleanly inside ${spec.tools.join(' / ')}, apply ${termSlice.map(([t]) => t).join(' and ')}, verify calculations/syntax line by line against edge cases, and package outputs cleanly for real-world stakeholders.`,
      codeOrFormula: spec.codeOrFormula[idx],
      stepByStep: [
        `Open ${spec.tools[0]} and inspect your raw dataset, workspace, or case parameters.`,
        `Apply ${termSlice[0]?.[0] || lTitle} systematically using the verified syntax or procedure.`,
        `Cross-check edge cases, formatting, or calculations to eliminate ${spec.mistakes[0].toLowerCase()}.`,
        `Export and verify the final deliverable: ${spec.expectedOutputs[idx]}.`
      ],
      keyTerms: termSlice,
      realLifeExamples: [spec.realLife[idx], spec.realLife[(idx + 1) % spec.realLife.length]] as [string, string],
      commonMistakes: spec.mistakes,
      branches: spec.branches,
      practicalObjective: spec.practicalGoals[idx],
      practicalSteps: [
        `Launch ${spec.tools.join(' or ')} and set up a clean workspace for "${lTitle}".`,
        `Follow the core syntax/formula shown in the lesson notes.`,
        `Test with a realistic scenario: ${spec.realLife[idx]}`,
        `Verify your result matches: ${spec.expectedOutputs[idx]}`
      ],
      expectedOutput: spec.expectedOutputs[idx],
      mcqs: quizItems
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
    stages: [lessons[0], lessons[1], lessons[2]]
  });
}

