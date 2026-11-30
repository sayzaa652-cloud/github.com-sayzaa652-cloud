import { 
  AIReadinessDiagnostic, 
  AIReadinessQuestion, 
  AIReadinessSkillScore, 
  AIReadinessAssessmentAttempt,
  AIReadinessFourWeekPlan
} from '../types';

export const AI_READINESS_QUESTIONS: AIReadinessQuestion[] = [
  // Area A: Basic AI Understanding
  {
    id: 'q1',
    area: 'A',
    areaName: 'Basic AI Understanding',
    question: 'When you ask a generative AI model a question about a rare historical event or complex formula, how does it generate the response?',
    options: [
      { text: 'It predicts the most likely next words based on vast training data, which means it can occasionally generate plausible-sounding errors or hallucinations.', points: 3, explanation: 'Correct understanding of statistical pattern prediction and potential hallucinations.' },
      { text: 'It connects directly to a verified live database to retrieve exact facts every time.', points: 1, explanation: 'Common misconception; LLMs generate token probabilities rather than direct database queries unless grounded.' },
      { text: 'It thinks consciously and reasons through logic just like a human brain.', points: 0, explanation: 'AI models simulate linguistic reasoning through neural network weights without conscious awareness.' },
      { text: 'I am not sure how it produces answers.', points: 1, explanation: 'No penalty for honesty; foundational learning recommended.' }
    ]
  },
  {
    id: 'q2',
    area: 'A',
    areaName: 'Basic AI Understanding',
    question: 'Which of the following best describes the main limitation of current general-purpose generative AI models?',
    options: [
      { text: 'They can hallucinate incorrect facts with high confidence and lack real-world physical common sense or deep contextual reasoning.', points: 3, explanation: 'Spot on: confidence does not equal factual accuracy.' },
      { text: 'They are completely useless for any academic or professional work.', points: 0, explanation: 'Incorrect; AI is a powerful assistant when used critically.' },
      { text: 'They always refuse to answer questions if they are uncertain.', points: 1, explanation: 'Incorrect; generative models tend to produce fluent completions even when uncertain.' },
      { text: 'They require quantum computers to run.', points: 1, explanation: 'Incorrect; they run on standard cloud GPUs.' }
    ]
  },

  // Area B: Prompting & Communication
  {
    id: 'q3',
    area: 'B',
    areaName: 'Prompting & Communication',
    question: 'You want an AI tool to help you understand a difficult concept in your subject. What prompt structure gives the most useful learning result?',
    options: [
      { text: '"Act as an expert tutor in [subject]. Explain [concept] in simple terms for a student, give 2 real-world examples, and quiz me with 2 practice questions."', points: 3, explanation: 'Excellent: sets role, clear task, format, and interactive follow-up.' },
      { text: '"Explain [concept]."', points: 1, explanation: 'Too brief; lacks context and learning format.' },
      { text: '"Do my homework for [concept]."', points: 0, explanation: 'Counterproductive to learning and academic integrity.' },
      { text: '"Tell me everything about this subject in one sentence."', points: 1, explanation: 'Too broad and uninformative.' }
    ]
  },
  {
    id: 'q4',
    area: 'B',
    areaName: 'Prompting & Communication',
    question: 'The AI gives an explanation that is too advanced or abstract. What is the best follow-up response?',
    options: [
      { text: '"That is too technical. Please rewrite it using an everyday analogy and break it down into 3 numbered steps."', points: 3, explanation: 'Effective iterative refinement with specific constraints.' },
      { text: '"You are wrong. Start over."', points: 1, explanation: 'Too vague; does not guide the model on what adjustment is needed.' },
      { text: '"Never mind, I give up."', points: 0, explanation: 'Quits prematurely instead of utilizing dialogue capability.' },
      { text: '"Give me a completely unrelated topic."', points: 1, explanation: 'Abandons the learning objective.' }
    ]
  },

  // Area C: AI Application in the Student’s Subject
  {
    id: 'q5',
    area: 'C',
    areaName: 'AI Application in Subject',
    question: 'How can you responsibly use AI to support your coursework or specialization projects?',
    options: [
      { text: 'To brainstorm project outlines, explain difficult textbook chapters, practice quiz questions, and structure study notes.', points: 3, explanation: 'Ideal application as a study partner and conceptual accelerator.' },
      { text: 'To generate my entire thesis report and assignment answers word-for-word without reading them.', points: 0, explanation: 'Violates academic integrity and short-circuits genuine skill development.' },
      { text: 'To format raw data tables or check grammar in my final drafts.', points: 2, explanation: 'Good tactical use, though broader study support is also possible.' },
      { text: 'I do not use AI for my subject at all.', points: 1, explanation: 'Safe, but missing opportunities for guided skill enhancement.' }
    ]
  },
  {
    id: 'q6',
    area: 'C',
    areaName: 'AI Application in Subject',
    question: 'When tackling a complex research or problem-solving task in your field, what is the best division of labor between you and AI?',
    options: [
      { text: 'I define the core research question, hypothesis, and final verification; AI helps brainstorm angles, draft outlines, and summarize notes.', points: 3, explanation: 'Maintains human agency and critical leadership while leveraging AI leverage.' },
      { text: 'AI does 100% of the thinking and writing while I submit it directly.', points: 0, explanation: 'Outsources critical thinking entirely.' },
      { text: 'I do all the work manually and refuse to consult any digital aids.', points: 1, explanation: 'Overly restrictive in modern professional environments.' },
      { text: 'I let AI pick the topic and write the conclusion.', points: 1, explanation: 'Yields ownership of learning outcomes.' }
    ]
  },

  // Area D: Verification & Critical Thinking
  {
    id: 'q7',
    area: 'D',
    areaName: 'Verification & Critical Thinking',
    question: 'You ask an AI assistant for historical dates or scientific citations to include in your project report. What must you do before submitting?',
    options: [
      { text: 'Independently verify every citation, statistic, and date against authoritative textbooks, official portals, or peer-reviewed papers.', points: 3, explanation: 'Essential verification habit to catch potential AI hallucinations.' },
      { text: 'Include them directly because AI is trained on the internet.', points: 0, explanation: 'Risky; AI frequently hallucinates plausible-sounding citations.' },
      { text: 'Only check if the spelling looks correct.', points: 1, explanation: 'Insufficient for rigorous academic standards.' },
      { text: 'Guess whether they look right.', points: 1, explanation: 'Unreliable.' }
    ]
  },
  {
    id: 'q8',
    area: 'D',
    areaName: 'Verification & Critical Thinking',
    question: 'You notice that an AI-generated calculation or argument contains a logical flaw. What does this demonstrate?',
    options: [
      { text: 'That AI outputs require active human oversight, domain judgment, and critical thinking at all times.', points: 3, explanation: 'Acknowledges that human expertise remains irreplaceable.' },
      { text: 'That computers are smarter than humans overall.', points: 0, explanation: 'Fundamentally incorrect.' },
      { text: 'That the internet no longer has correct information.', points: 1, explanation: 'Incorrect attribution.' },
      { text: 'That I should never use technology again.', points: 1, explanation: 'Overreaction to a normal tool limitation.' }
    ]
  },

  // Area E: Responsible AI & Digital Safety
  {
    id: 'q9',
    area: 'E',
    areaName: 'Responsible AI & Digital Safety',
    question: 'What type of information should you NEVER paste into a public AI chat interface or third-party cloud tool?',
    options: [
      { text: 'Private personal data (passwords, phone numbers, medical records), confidential corporate secrets, or unpublished exam papers.', points: 3, explanation: 'Crucial data privacy and institutional confidentiality rule.' },
      { text: 'Public historical facts and general physics formulas.', points: 1, explanation: 'Public facts are safe to share.' },
      { text: 'My favorite recipes.', points: 2, explanation: 'Completely harmless.' },
      { text: 'I do not need to worry about what I paste online.', points: 0, explanation: 'Dangerous cybersecurity oversight.' }
    ]
  },
  {
    id: 'q10',
    area: 'E',
    areaName: 'Responsible AI & Digital Safety',
    question: 'Your institution has an academic integrity policy regarding generative AI. What is the most responsible approach?',
    options: [
      { text: 'Follow guidelines transparently, acknowledge AI assistance where required, and ensure the core submitted work reflects my own understanding.', points: 3, explanation: 'Embodies ethical transparency and academic honesty.' },
      { text: 'Hide all AI usage completely so no one ever finds out.', points: 0, explanation: 'Deceptive practice violating academic codes.' },
      { text: 'Assume school rules do not apply to digital tools.', points: 1, explanation: 'Ignorance of institutional standards.' },
      { text: 'Only follow rules when someone is watching.', points: 0, explanation: 'Unethical.' }
    ]
  }
];

export function calculateAIReadinessDiagnostic(
  userAnswers: Record<string, number>,
  specialization: string
): AIReadinessAssessmentAttempt {
  const areas: Array<{ key: 'A' | 'B' | 'C' | 'D' | 'E'; name: string; desc: string; qIds: string[] }> = [
    { key: 'A', name: 'Basic AI Understanding', desc: 'Understanding how AI models work, generative capabilities, and hallucinations.', qIds: ['q1', 'q2'] },
    { key: 'B', name: 'Prompting & Communication', desc: 'Giving AI clear instructions, context, constraints, and iterative follow-ups.', qIds: ['q3', 'q4'] },
    { key: 'C', name: 'AI Application in Subject', desc: `Applying AI tools to study, research, and solve problems in ${specialization}.`, qIds: ['q5', 'q6'] },
    { key: 'D', name: 'Verification & Critical Thinking', desc: 'Checking AI outputs against reliable sources and exercising independent judgment.', qIds: ['q7', 'q8'] },
    { key: 'E', name: 'Responsible AI & Digital Safety', desc: 'Protecting privacy, adhering to academic integrity, and avoiding sensitive data leaks.', qIds: ['q9', 'q10'] },
  ];

  let totalEarned = 0;
  let totalMax = 0;

  const skillScores: AIReadinessSkillScore[] = areas.map((area) => {
    let earned = 0;
    const max = area.qIds.length * 3; // 6 points per area
    area.qIds.forEach((qId) => {
      const pts = userAnswers[qId];
      if (typeof pts === 'number' && !isNaN(pts)) {
        earned += Math.max(0, Math.min(3, pts));
      }
    });

    totalEarned += earned;
    totalMax += max;

    const rawPct = Math.round((earned / max) * 100);
    let status: AIReadinessSkillScore['status'] = 'Developing';
    if (rawPct >= 80) status = 'Leading';
    else if (rawPct >= 65) status = 'Proficient';
    else if (rawPct >= 40) status = 'Developing';
    else status = 'Needs Foundation';

    return {
      areaKey: area.key,
      areaName: area.name,
      score: rawPct,
      earnedPoints: earned,
      maxPoints: max,
      description: area.desc,
      status,
    };
  });

  const overallScore = Math.round((totalEarned / totalMax) * 100);

  let level: AIReadinessAssessmentAttempt['level'] = 'Competent';
  if (overallScore >= 90) level = 'Pioneer';
  else if (overallScore >= 78) level = 'Advanced';
  else if (overallScore >= 65) level = 'Competent';
  else if (overallScore >= 50) level = 'Emerging';
  else level = 'Beginner';

  // Sort skill scores to find strongest and priority gap
  const sorted = [...skillScores].sort((a, b) => b.score - a.score);
  const strongestSkill = sorted[0].areaName;
  const priorityGap = sorted[sorted.length - 1].areaName;

  return {
    id: `aria_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    version: 2,
    completedAt: new Date().toISOString(),
    overallScore,
    level,
    skillScores,
    userAnswers,
    strongestSkill,
    priorityGap,
  };
}

// Fallback legacy calculation for old records if any
export function calculateAIReadiness(
  specialization: string,
  assessmentScore?: number
): AIReadinessDiagnostic {
  const specLower = (specialization || '').toLowerCase();
  let baseScore = assessmentScore !== undefined ? assessmentScore : 68;

  if (specLower.includes('ai') || specLower.includes('machine learning') || specLower.includes('data science')) {
    baseScore = Math.min(96, baseScore + 10);
  } else if (specLower.includes('computer') || specLower.includes('software') || specLower.includes('it') || specLower.includes('bca')) {
    baseScore = Math.min(94, baseScore + 6);
  }

  let level: AIReadinessDiagnostic['level'] = 'Competent';
  if (baseScore >= 90) level = 'Pioneer';
  else if (baseScore >= 78) level = 'Advanced';
  else if (baseScore >= 65) level = 'Competent';
  else if (baseScore >= 50) level = 'Emerging';
  else level = 'Beginner';

  const pillars = [
    {
      pillar: 'Basic AI Understanding',
      score: Math.min(100, baseScore + 4),
      description: 'Knowing how AI models work, what they do well, and where they make mistakes.',
      status: (baseScore >= 75 ? 'Proficient' : baseScore >= 60 ? 'Developing' : 'Needs Foundation') as any
    },
    {
      pillar: 'Writing Good Prompts',
      score: Math.min(100, Math.max(40, baseScore - 2)),
      description: 'Giving clear instructions, background details, and asking step-by-step questions.',
      status: (baseScore >= 80 ? 'Leading' : baseScore >= 65 ? 'Proficient' : 'Developing') as any
    },
    {
      pillar: 'Using AI in Your Subject',
      score: Math.min(100, baseScore + 2),
      description: `Applying smart AI tools to ${specialization || 'your chosen subject'} to study and solve problems faster.`,
      status: (baseScore >= 70 ? 'Proficient' : 'Developing') as any
    },
    {
      pillar: 'Safe, Honest & Ethical Use',
      score: Math.min(100, Math.max(50, baseScore - 6)),
      description: 'Spotting mistakes, protecting private data, and using AI tools honestly in your studies.',
      status: (baseScore >= 75 ? 'Proficient' : 'Developing') as any
    }
  ];

  // Domain impact analysis and subject content
  let domainImpactAnalysis = '';
  let futureSkillsRoadmap: string[] = [];
  let recommendedAITools: AIReadinessDiagnostic['recommendedAITools'] = [];
  let subjectSections: AIReadinessDiagnostic['subjectSections'] = undefined;

  if (specLower.includes('mpc') || specLower.includes('mathematics') || specLower.includes('physics') || specLower.includes('science')) {
    domainImpactAnalysis = 'Artificial intelligence assists in solving complex calculus problems, modeling physics simulations, and analyzing experimental data sets with high precision.';
    futureSkillsRoadmap = [
      'Master prompt engineering for step-by-step mathematical problem breakdown',
      'Utilize AI graphing tools to visualize multi-variable equations instantly',
      'Cross-check AI numerical derivations against standard textbook theorems',
      'Explore virtual scientific lab simulations for safe experimentation'
    ];
    recommendedAITools = [
      { name: 'Wolfram Alpha / Math Solver', category: 'Calculus & Algebra', whyCrucial: 'Computes exact mathematical derivations and step-by-step solutions.', useCaseForDomain: 'Checking homework derivations and exploring function curves.' },
      { name: 'PhET Interactive Simulations', category: 'Physics & Chemistry', whyCrucial: 'Visualizes physical laws and chemical interactions dynamically.', useCaseForDomain: 'Simulating circuit boards and projectile motion.' }
    ];
  } else if (specLower.includes('commerce') || specLower.includes('b.com') || specLower.includes('bba') || specLower.includes('accounting') || specLower.includes('finance')) {
    domainImpactAnalysis = 'Commerce and financial management leverage AI for automated ledger reconciliation, cash-flow forecasting, risk modeling, and market trend analysis.';
    futureSkillsRoadmap = [
      'Automate financial statement analysis and variance checks using advanced spreadsheet formulas',
      'Use AI to parse regulatory circulars and corporate annual reports quickly',
      'Build predictive revenue and cost models using structured prompts',
      'Maintain rigorous data privacy standards for financial client records'
    ];
    recommendedAITools = [
      { name: 'Microsoft Excel Copilot / Sheets AI', category: 'Spreadsheets & Ledger Analysis', whyCrucial: 'Instantly generates PivotTables, variance formulas, and financial charts.', useCaseForDomain: 'Auditing income statements and balance sheet reconciliations.' },
      { name: 'Financial Research Assistant', category: 'Market Analysis', whyCrucial: 'Summarizes economic indicators and company quarterly earnings reports.', useCaseForDomain: 'Studying corporate financial health and stock performance.' }
    ];
  } else if (specLower.includes('it') || specLower.includes('computer') || specLower.includes('software') || specLower.includes('bca') || specLower.includes('engineering')) {
    domainImpactAnalysis = 'Software engineering and IT are transformed by AI coding assistants that accelerate code generation, automated unit testing, debugging, and cloud architecture design.';
    futureSkillsRoadmap = [
      'Master AI pair-programming assistants for rapid prototyping and boilerplate generation',
      'Learn systematic debugging by analyzing stack traces with AI explanation tools',
      'Design secure database schemas and optimized SQL queries with AI support',
      'Understand API security limits and secure credential handling'
    ];
    recommendedAITools = [
      { name: 'Cursor / GitHub Copilot', category: 'Smart IDE Assistant', whyCrucial: 'Accelerates syntax writing, function completion, and refactoring.', useCaseForDomain: 'Building web applications and backend APIs efficiently.' },
      { name: 'AI Debugging Assistant', category: 'Error Analysis', whyCrucial: 'Parses complex exception logs and suggests robust bug fixes.', useCaseForDomain: 'Troubleshooting runtime crashes and asynchronous bugs.' }
    ];
  } else if (specLower.includes('art') || specLower.includes('humanities') || specLower.includes('literat') || specLower.includes('history') || specLower.includes('social') || specLower.includes('law')) {
    domainImpactAnalysis = 'Arts, humanities, and legal studies benefit from AI text analysis, historical archive searching, structural outlining, and multilingual translation tools.';
    futureSkillsRoadmap = [
      'Use AI to synthesize arguments and locate primary source references across digital libraries',
      'Practice close-reading comparative texts with AI-assisted thematic tagging',
      'Prepare structured essay outlines and bibliography cross-checks',
      'Preserve authentic authorial voice and rigorous academic citation standards'
    ];
    recommendedAITools = [
      { name: 'Google Scholar / Semantic Scholar', category: 'Academic Research', whyCrucial: 'Discovers peer-reviewed papers, citations, and critical commentary.', useCaseForDomain: 'Gathering credible sources for literary or historical essays.' },
      { name: 'Zotero / Reference Assistant', category: 'Citation Management', whyCrucial: 'Organizes bibliographies in APA, MLA, or Chicago formats.', useCaseForDomain: 'Formatting research paper citations and footnotes.' }
    ];
  } else {
    domainImpactAnalysis = `Artificial intelligence provides powerful research assistance, summarization, and problem-solving support across ${specialization}.`;
    futureSkillsRoadmap = [
      'Practice structured prompt engineering for research synthesis and study outlining',
      'Use AI summary tools to distill lengthy academic papers and reports',
      'Maintain strict verification habits against authoritative textbooks',
      'Adhere strictly to institutional data privacy and academic integrity rules'
    ];
    recommendedAITools = [
      { name: 'AI Study & Research Assistant', category: 'General Productivity', whyCrucial: 'Summarizes complex reading material and generates practice questions.', useCaseForDomain: 'Preparing for examinations and reviewing research notes.' },
      { name: 'Writing & Grammar Coach', category: 'Communication', whyCrucial: 'Refines essay structure, clarity, and professional tone.', useCaseForDomain: 'Polishing academic reports and presentation scripts.' }
    ];
  }

  return {
    score: baseScore,
    level,
    pillars,
    domainImpactAnalysis,
    futureSkillsRoadmap,
    recommendedAITools,
    subjectSections
  };
}

export function generateFourWeekPlan(
  priorityGap: string,
  specialization: string
): AIReadinessFourWeekPlan {
  const gap = (priorityGap || '').toLowerCase();
  if (gap.includes('understanding') || gap.includes('basic')) {
    return {
      week1Learn: { title: 'Week 1: Fundamentals of Generative AI', desc: `Study how Large Language Models work, token probabilities, and why hallucinations occur in ${specialization}.` },
      week2Practice: { title: 'Week 2: Fact-Checking & Hallucination Spotting', desc: 'Take 3 AI-generated answers in your subject and intentionally audit every factual claim against your textbook.' },
      week3Apply: { title: 'Week 3: Subject Concept Mapping', desc: `Use AI to explain a complex topic in ${specialization} at three difficulty levels (beginner, college, expert).` },
      week4Project: { title: 'Week 4: AI Capability Audit Report', desc: 'Write a 1-page report summarizing what AI does accurately in your field versus where human expertise is mandatory.' },
    };
  }
  if (gap.includes('prompt') || gap.includes('communication')) {
    return {
      week1Learn: { title: 'Week 1: The Anatomy of a Great Prompt', desc: 'Learn the 4 pillars of effective prompting: Role, Context, Task Constraint, and Output Format.' },
      week2Practice: { title: 'Week 2: Iterative Prompt Dialogue', desc: 'Practice refining a prompt through 3 successive follow-up instructions to get a precisely formatted study guide.' },
      week3Apply: { title: 'Week 3: Subject Problem-Solving Prompting', desc: `Create a reusable prompt template tailored for solving numerical or analytical problems in ${specialization}.` },
      week4Project: { title: 'Week 4: Prompting Playbook Creation', desc: 'Compile a personal 5-prompt playbook for summarizing notes, outlining projects, and practicing quiz questions.' },
    };
  }
  if (gap.includes('application') || gap.includes('subject')) {
    return {
      week1Learn: { title: 'Week 1: Mapping AI Tools to Your Subject', desc: `Identify 2 verified AI tools or digital assistants relevant specifically to ${specialization}.` },
      week2Practice: { title: 'Week 2: Workflow Integration', desc: 'Use AI to organize raw research notes or draft an assignment outline for an active course project.' },
      week3Apply: { title: 'Week 3: Data & Case Analysis', desc: `Apply structured AI assistance to analyze a case study or practice dataset in ${specialization}.` },
      week4Project: { title: 'Week 4: Subject Workflow Integration Mini-Project', desc: 'Complete a small practical project in your field demonstrating how AI accelerated your research while preserving your own analysis.' },
    };
  }
  if (gap.includes('verification') || gap.includes('critical')) {
    return {
      week1Learn: { title: 'Week 1: Recognizing AI Blind Spots', desc: 'Study common failure modes in AI reasoning, outdated cutoff dates, and biased outputs.' },
      week2Practice: { title: 'Week 2: Cross-Verification Drill', desc: 'Cross-reference 5 AI claims against peer-reviewed journals, official datasets, or authoritative textbooks.' },
      week3Apply: { title: 'Week 3: Spotting Subtle Errors', desc: `Examine an AI-generated solution in ${specialization} containing an intentional or subtle logical error and correct it.` },
      week4Project: { title: 'Week 4: Critical Audit Portfolio', desc: 'Document 3 instances where you caught an AI mistake and describe how your subject knowledge ensured accuracy.' },
    };
  }
  // Responsible AI / Digital Safety
  return {
    week1Learn: { title: 'Week 1: Data Privacy & Confidentiality Rules', desc: 'Learn what constitutes personal identifiable information (PII), proprietary secrets, and safe input hygiene.' },
    week2Practice: { title: 'Week 2: Institutional Policy Review', desc: 'Read your school/university academic integrity code regarding generative AI and summarize permitted boundaries.' },
    week3Apply: { title: 'Week 3: Ethical Citation Practice', desc: 'Draft an acknowledgement statement and bibliography for a sample assignment utilizing AI assistance ethically.' },
    week4Project: { title: 'Week 4: Responsible AI Student Charter', desc: 'Create a personal 5-point charter for ethical AI usage, privacy protection, and transparent academic attribution.' },
  };
}
