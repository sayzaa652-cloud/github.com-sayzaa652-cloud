export interface SkillDayPlan {
  dayNumber: number;
  phase: 'Foundations' | 'Core Practice' | 'Practical Application';
  topic: string;
  objective: string;
  activity: string;
  completed: boolean;
  completedAt?: string;
  learningLog: string;
}

export interface TrackedSkillItem {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  days: SkillDayPlan[];
}

interface DayBlueprint {
  dayNumber: number;
  phase: SkillDayPlan['phase'];
  buildTopic: (skill: string) => string;
  buildObjective: (skill: string) => string;
  buildActivity: (skill: string) => string;
}

const FIFTEEN_DAY_BLUEPRINTS: DayBlueprint[] = [
  // Phase 1: Foundations (Days 1–5)
  {
    dayNumber: 1,
    phase: 'Foundations',
    buildTopic: (skill) => `Orientation & Big Picture of ${skill}`,
    buildObjective: (skill) =>
      `Understand what ${skill} covers, where it is used in practice, and set a realistic 15-day learning intention.`,
    buildActivity: (skill) =>
      `Write a 5-line overview in your own words explaining why you are learning ${skill}, what you already know, and one outcome you want by Day 15.`
  },
  {
    dayNumber: 2,
    phase: 'Foundations',
    buildTopic: (skill) => `Core Terminology & Key Concepts in ${skill}`,
    buildObjective: (skill) =>
      `Become comfortable with the basic vocabulary and foundational terms learners encounter first in ${skill}.`,
    buildActivity: (skill) =>
      `Identify 6–8 fundamental terms in ${skill}, write a plain-language definition for each, and note one connection between two of those terms.`
  },
  {
    dayNumber: 3,
    phase: 'Foundations',
    buildTopic: (skill) => `Workspace Setup & Essential Fundamentals of ${skill}`,
    buildObjective: (skill) =>
      `Prepare the basic tools, notebook, or environment needed to practice ${skill} smoothly without friction.`,
    buildActivity: (skill) =>
      `Organize your learning materials or practice setup for ${skill} and list the 3–5 core rules or starting principles you will follow.`
  },
  {
    dayNumber: 4,
    phase: 'Foundations',
    buildTopic: (skill) => `Breaking Down Basic Building Blocks in ${skill}`,
    buildObjective: (skill) =>
      `See how a simple ${skill} task is put together step by step from smaller foundational parts.`,
    buildActivity: (skill) =>
      `Take one beginner-level example in ${skill}, break it into individual steps from start to finish, and explain what each part does.`
  },
  {
    dayNumber: 5,
    phase: 'Foundations',
    buildTopic: (skill) => `First Guided Beginner Exercise & Foundations Check`,
    buildObjective: (skill) =>
      `Confirm you can recall and use the basic ideas of ${skill} independently before moving to deeper practice.`,
    buildActivity: (skill) =>
      `Complete one short 15–20 minute beginner exercise in ${skill} without looking at your notes first, then check and correct any gaps.`
  },

  // Phase 2: Core Practice (Days 6–10)
  {
    dayNumber: 6,
    phase: 'Core Practice',
    buildTopic: (skill) => `Essential Techniques & Core Patterns in ${skill}`,
    buildObjective: (skill) =>
      `Learn the primary methods or repeatable workflows used regularly in ${skill}.`,
    buildActivity: (skill) =>
      `Study two core techniques in ${skill}, write down when to use each one, and practice both on short mini-drills.`
  },
  {
    dayNumber: 7,
    phase: 'Core Practice',
    buildTopic: (skill) => `Structured Practice & Common Beginner Pitfalls`,
    buildObjective: (skill) =>
      `Recognize frequent mistakes beginners make in ${skill} and learn how to spot and fix them early.`,
    buildActivity: (skill) =>
      `List 4–5 common errors or misunderstandings in ${skill} and work through one short fix or correction check for each.`
  },
  {
    dayNumber: 8,
    phase: 'Core Practice',
    buildTopic: (skill) => `Combining Multiple Concepts in ${skill}`,
    buildObjective: (skill) =>
      `Move beyond isolated drills by connecting two or more foundational concepts together in ${skill}.`,
    buildActivity: (skill) =>
      `Design or complete a medium practice task in ${skill} that requires combining what you practiced on Days 4 and 6.`
  },
  {
    dayNumber: 9,
    phase: 'Core Practice',
    buildTopic: (skill) => `Guided Problem-Solving & Fluency Practice`,
    buildObjective: (skill) =>
      `Build confidence, accuracy, and steadier pacing when applying ${skill} under light structure.`,
    buildActivity: (skill) =>
      `Run a focused 25-minute practice session on ${skill} problems or exercises, noting which steps feel smooth and which still slow you down.`
  },
  {
    dayNumber: 10,
    phase: 'Core Practice',
    buildTopic: (skill) => `Mid-Point Review & Targeted Gap Consolidation`,
    buildObjective: (skill) =>
      `Consolidate Days 1–9 learning so core foundations stay solid before starting applied work.`,
    buildActivity: (skill) =>
      `Review your Daily Learning Logs from Days 1–9, summarize your 5 biggest takeaways in ${skill}, and redo one exercise you found tricky.`
  },

  // Phase 3: Practical Application (Days 11–15)
  {
    dayNumber: 11,
    phase: 'Practical Application',
    buildTopic: (skill) => `Real-World Contexts & Practical Scenarios for ${skill}`,
    buildObjective: (skill) =>
      `Connect ${skill} concepts to authentic classroom, teaching, study, or everyday scenarios.`,
    buildActivity: (skill) =>
      `Choose one realistic scenario where ${skill} creates value and outline step by step how you would approach it from scratch.`
  },
  {
    dayNumber: 12,
    phase: 'Practical Application',
    buildTopic: (skill) => `Planning a Mini-Application or Practice Piece in ${skill}`,
    buildObjective: (skill) =>
      `Scope a realistic, self-contained practical output demonstrating your beginner-to-applied grasp of ${skill}.`,
    buildActivity: (skill) =>
      `Create a clear plan for a small ${skill} mini-project, demonstration, or lesson activity: define its goal, inputs, steps, and success check.`
  },
  {
    dayNumber: 13,
    phase: 'Practical Application',
    buildTopic: (skill) => `Hands-On Creation — Building Your ${skill} Output (Part 1)`,
    buildObjective: (skill) =>
      `Apply everything learned so far to produce the first complete draft of your practical ${skill} task.`,
    buildActivity: (skill) =>
      `Execute the core steps of your Day 12 plan to produce a working draft, practice artifact, or structured solution in ${skill}.`
  },
  {
    dayNumber: 14,
    phase: 'Practical Application',
    buildTopic: (skill) => `Testing, Self-Review & Refinement in ${skill} (Part 2)`,
    buildObjective: (skill) =>
      `Evaluate your own practical work critically and improve clarity, accuracy, or quality.`,
    buildActivity: (skill) =>
      `Inspect your Day 13 ${skill} output against your Day 12 success check, fix at least two weak areas, and polish the final version.`
  },
  {
    dayNumber: 15,
    phase: 'Practical Application',
    buildTopic: (skill) => `Final Showcase, Teach-Back Summary & Next Steps`,
    buildObjective: (skill) =>
      `Demonstrate mastery of foundational ${skill} by explaining it clearly and planning continued growth.`,
    buildActivity: (skill) =>
      `Write a clear beginner-friendly summary explaining ${skill} as if teaching someone new, review your finished output, and list your next 2 focus goals.`
  }
];

export function generate15DaySkillRoadmap(rawSkillName: string): SkillDayPlan[] {
  const skillName = rawSkillName.trim();
  return FIFTEEN_DAY_BLUEPRINTS.map((bp) => ({
    dayNumber: bp.dayNumber,
    phase: bp.phase,
    topic: bp.buildTopic(skillName),
    objective: bp.buildObjective(skillName),
    activity: bp.buildActivity(skillName),
    completed: false,
    learningLog: ''
  }));
}

export function regenerateRoadmapTopicsForRenamedSkill(
  existingDays: SkillDayPlan[],
  rawNewSkillName: string
): SkillDayPlan[] {
  const skillName = rawNewSkillName.trim();
  return FIFTEEN_DAY_BLUEPRINTS.map((bp) => {
    const prev = existingDays.find((d) => d.dayNumber === bp.dayNumber);
    return {
      dayNumber: bp.dayNumber,
      phase: bp.phase,
      topic: bp.buildTopic(skillName),
      objective: bp.buildObjective(skillName),
      activity: bp.buildActivity(skillName),
      completed: prev ? prev.completed : false,
      completedAt: prev?.completedAt,
      learningLog: prev ? prev.learningLog : ''
    };
  });
}
