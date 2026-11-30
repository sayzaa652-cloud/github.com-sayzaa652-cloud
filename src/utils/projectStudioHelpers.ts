import {
  IndustryProject,
  ProjectMilestoneItem,
  ProjectProgressRecord,
  ProjectToolItem,
  ProjectWorkStatus,
  StudentProfile,
} from '../types';

export type ProjectStudioCategory =
  | 'software_technical'
  | 'research_business'
  | 'creative_design';

export interface AdaptiveReportSection {
  key: string;
  legacyKey?: string;
  heading: string;
  guidance: string;
  evidencePrompt: string;
  evidenceGuidance: string;
  beginnerTip?: string;
}

export interface AdaptiveSlideGuide {
  slideNumber: number;
  title: string;
  whatToPut: string;
  visualTip: string;
  howToExplain: string;
  avoidTip: string;
}

export interface ProjectResearchPlan {
  methodTypeLabel: string;
  dataCollectionMode: string;
  informationNeeded: string[];
  whereToFind: string[];
  sourceReliabilityChecks: string[];
  organizationAndCitation: string;
  privacyAndEthics: string;
}

export interface ProjectExecutionPlaybook {
  showCodingAndPython: boolean;
  showAnalysisAndDashboard: boolean;
  codingSection?: {
    headline: string;
    whatCodingMeansHere: string;
    recommendedTools: string[];
    coreConcepts: Array<{ concept: string; plainMeaning: string }>;
    runningDebuggingTesting: string[];
    vibeCodingSteps: Array<{ stepNumber: number; title: string; detail: string }>;
    vibeCodingRule: string;
  };
  analysisSection?: {
    headline: string;
    hasDashboardStep: boolean;
    recommendedTools: string[];
    workflowSteps: Array<{ stage: string; detail: string }>;
    honestyReminder: string;
  };
}

export interface ProjectSelfCheckItem {
  id: string;
  label: string;
  detail: string;
}

export function getStableMilestoneId(_milestone: ProjectMilestoneItem, index: number): string {
  return `ms_${index + 1}`;
}

export function classifyProjectStudioCategory(project: IndustryProject): ProjectStudioCategory {
  const combined = `${project.streamId} ${project.specialization} ${project.projectFormat} ${project.title}`.toLowerCase();
  if (
    combined.includes('ui/ux') ||
    combined.includes('design') ||
    combined.includes('journalism') ||
    combined.includes('media') ||
    combined.includes('creative') ||
    combined.includes('portfolio case study') ||
    combined.includes('curriculum')
  ) {
    return 'creative_design';
  }
  if (
    project.streamId === 'it_cs' ||
    project.streamId === 'core_engineering' ||
    combined.includes('full-stack') ||
    combined.includes('web app') ||
    /\bapi\b/.test(combined) ||
    /\biot\b/.test(combined) ||
    /\bcad\b/.test(combined) ||
    combined.includes('embedded') ||
    combined.includes('python') ||
    combined.includes('vibe coding') ||
    (project.streamId !== 'arts_humanities_law' && combined.includes('software'))
  ) {
    return 'software_technical';
  }
  return 'research_business';
}

function getSectionEvidenceGuidance(heading: string, category: ProjectStudioCategory): string {
  const h = heading.toLowerCase();
  if (category === 'software_technical') {
    if (h.includes('overview') || h.includes('problem')) {
      return 'Evidence: Problem summary, target user persona, and clear In-Scope vs Out-of-Scope boundaries.';
    }
    if (h.includes('requirement') || h.includes('feature') || h.includes('objective')) {
      return 'Evidence: Feature checklist table mapping each requirement to user actions and acceptance criteria.';
    }
    if (h.includes('architecture') || h.includes('flow') || h.includes('tech')) {
      return 'Evidence: User flow diagram, folder/module structure, and tech stack justification (only tools actually used).';
    }
    if (h.includes('implementation') || h.includes('test') || h.includes('screenshot')) {
      return 'Evidence: Annotated application screenshots, valid + invalid input test table, and terminal/verification logs.';
    }
    return 'Evidence: Known limitations of Version 1 and concrete engineering improvements for future versions.';
  }

  if (category === 'creative_design') {
    if (h.includes('brief') || h.includes('problem')) {
      return 'Evidence: Audience brief, communication/design goal, and real-world constraints.';
    }
    if (h.includes('research') || h.includes('concept')) {
      return 'Evidence: Reference audit notes, moodboard/benchmark observations, and properly cited sources.';
    }
    if (h.includes('process') || h.includes('iteration')) {
      return 'Evidence: Early rough wireframes/drafts placed beside refined iterations with rationale.';
    }
    if (h.includes('prototype') || h.includes('test')) {
      return 'Evidence: High-resolution screen/artifact captures plus actual peer feedback and revision notes.';
    }
    return 'Evidence: Accessibility checks (contrast, readability), limitations, and portfolio export summary.';
  }

  if (h.includes('title') || h.includes('intro') || h.includes('abstract')) {
    return 'Evidence: Clear sample-project declaration, concise scope summary, and core research question.';
  }
  if (h.includes('objective') || h.includes('background') || h.includes('problem')) {
    return 'Evidence: 2–4 measurable objectives tied to domain context; cite textbooks or public policy sources accurately.';
  }
  if (h.includes('scope') || h.includes('limitation')) {
    return 'Evidence: Explicit dataset timeframe, sample bounds, assumptions, and clear separation of simulated vs public figures.';
  }
  if (h.includes('methodology') || h.includes('data') || h.includes('source')) {
    return 'Evidence: Step-by-step data collection/cleaning method, exact formulas/ratios used, and full source URLs/citations.';
  }
  if (h.includes('analysis') || h.includes('interpretation') || h.includes('finding')) {
    return 'Evidence: Clean summary tables, labeled charts, or Power BI/workbook dashboard screenshots with written interpretation.';
  }
  if (h.includes('recommend') || h.includes('conclusion')) {
    return 'Evidence: Recommendations directly supported by your calculations or qualitative evidence—avoid unsupported claims.';
  }
  return 'Evidence: Properly formatted citations for every public dataset, statute, annual report, or reference consulted.';
}

function getSectionBeginnerTip(
  heading: string,
  category: ProjectStudioCategory,
  project: IndustryProject
): string {
  const h = heading.toLowerCase();
  if (category === 'software_technical') {
    if (h.includes('overview') || h.includes('problem')) {
      return 'Write 3–4 plain sentences: who has the problem, what breaks today, and what your Version 1 build solves.';
    }
    if (h.includes('requirement') || h.includes('feature') || h.includes('objective')) {
      return 'Turn each bullet into a testable action (e.g., "User can enter X and see Y validation message").';
    }
    if (h.includes('architecture') || h.includes('flow')) {
      return 'Trace data in order: Input -> Processing/Rules -> Saved State -> Displayed Output.';
    }
    if (h.includes('implementation') || h.includes('test')) {
      return 'List at least 2 valid inputs and 2 invalid/edge inputs you personally ran and verified.';
    }
    return 'Be honest about what Version 1 does not handle yet—recruiters and faculty value realistic scope awareness.';
  }

  if (category === 'creative_design') {
    if (h.includes('brief') || h.includes('problem')) {
      return 'Define your audience and communication goal before mentioning colors, fonts, or software.';
    }
    if (h.includes('research') || h.includes('concept')) {
      return 'Explain 2–3 real reference examples or observations and what gap you noticed.';
    }
    if (h.includes('process') || h.includes('iteration')) {
      return 'Show what changed between Draft 1 and Draft 2—good design reports explain decisions, not just final polish.';
    }
    return 'Capture concrete peer feedback (even from 2–3 classmates) and note one edit you made in response.';
  }

  if (h.includes('title') || h.includes('abstract') || h.includes('intro')) {
    return `State your exact topic in ${project.specialization}, clarify it is a sample educational study, and keep the abstract under 150 words.`;
  }
  if (h.includes('objective') || h.includes('problem') || h.includes('question')) {
    return 'Write specific research questions you can actually answer with your chosen sources or calculations.';
  }
  if (h.includes('scope') || h.includes('limitation')) {
    return 'List the exact time period, geographic area, or sample size—and state clearly if sample numbers are illustrative.';
  }
  if (h.includes('methodology') || h.includes('data')) {
    return 'Describe your steps clearly enough that another student could repeat your source lookup or calculation from scratch.';
  }
  if (h.includes('analysis') || h.includes('finding')) {
    return 'Never leave a chart or table unexplained—follow every visual with 2–3 sentences interpreting what changed and why.';
  }
  if (h.includes('recommend') || h.includes('conclusion')) {
    return 'Tie every recommendation back to a specific finding from your own tables, texts, or observations.';
  }
  return 'Use consistent citations (author/organization, year, title, and verified URL) for every source you consulted.';
}

export function buildAdaptiveReportSections(project: IndustryProject): AdaptiveReportSection[] {
  const category = classifyProjectStudioCategory(project);

  const attachBeginnerTip = (sections: AdaptiveReportSection[]): AdaptiveReportSection[] =>
    sections.map((sec) => ({
      ...sec,
      beginnerTip: sec.beginnerTip || getSectionBeginnerTip(sec.heading, category, project),
    }));

  // Respect projects marked as not needing a formal traditional academic thesis report
  if (!project.academicReportOutline.applicable) {
    if (category === 'software_technical') {
      return attachBeginnerTip([
        {
          key: 'overview_features',
          heading: '1. Project Overview, Objectives & Core Features',
          guidance: `Summarize the problem "${project.title}" solves, target users, functional requirements, and In-Scope boundaries.`,
          evidencePrompt: 'Keep it crisp like a GitHub README—no formal thesis prose required.',
          evidenceGuidance: getSectionEvidenceGuidance('overview requirements', 'software_technical'),
        },
        {
          key: 'flow_architecture',
          heading: '2. User Flow, Tech Stack & Architecture',
          guidance: `Document the user workflow and how ${project.techStack.join(', ')} components interact.`,
          evidencePrompt: 'Include setup steps and a concise module or flow breakdown.',
          evidenceGuidance: getSectionEvidenceGuidance('architecture flow', 'software_technical'),
        },
        {
          key: 'implementation_testing',
          heading: '3. Implementation, Testing & Application Screenshots',
          guidance: 'Show verified inputs/outputs, bug fixes, and annotated screenshots of the working application.',
          evidencePrompt: 'Attach real test results and UI screenshots only.',
          evidenceGuidance: getSectionEvidenceGuidance('implementation testing screenshots', 'software_technical'),
        },
        {
          key: 'limitations_next',
          heading: '4. Known Limitations & Future Improvements',
          guidance: 'List honest Version 1 boundaries and concrete next engineering upgrades.',
          evidencePrompt: 'Avoid claiming untested features or live production readiness.',
          evidenceGuidance: getSectionEvidenceGuidance('limitations', 'software_technical'),
        },
      ]);
    }

    if (category === 'creative_design') {
      return attachBeginnerTip([
        {
          key: 'brief_research',
          heading: '1. Design Brief, Problem & Research',
          guidance: `State the user need, creative brief, and reference/research takeaways for "${project.title}".`,
          evidencePrompt: 'Keep it structured as a concise portfolio case study rather than an academic thesis.',
          evidenceGuidance: getSectionEvidenceGuidance('brief research', 'creative_design'),
        },
        {
          key: 'concepts_process',
          heading: '2. Concepts, Process & Prototype',
          guidance: 'Show early wireframes or drafts beside your refined prototype and design rationale.',
          evidencePrompt: 'Document actual iterations and visual hierarchy choices.',
          evidenceGuidance: getSectionEvidenceGuidance('process prototype', 'creative_design'),
        },
        {
          key: 'testing_portfolio',
          heading: '3. User Testing, Improvements & Portfolio Evidence',
          guidance: 'Record peer testing feedback, accessibility checks, and portfolio export notes.',
          evidencePrompt: 'Include only genuine critique and revisions completed.',
          evidenceGuidance: getSectionEvidenceGuidance('testing reflection', 'creative_design'),
        },
      ]);
    }

    return attachBeginnerTip([
      {
        key: 'workbook_brief',
        heading: '1. Executive Summary, Problem & Objectives',
        guidance: `Summarize the business/analytical question for "${project.title}" and your 2–3 core objectives.`,
        evidencePrompt: 'This project centers on a workbook, dashboard, or practical artifact rather than a full thesis report.',
        evidenceGuidance: getSectionEvidenceGuidance('title intro objectives', 'research_business'),
      },
      {
        key: 'sources_evidence',
        heading: '2. Data Sources, Tools & Dashboard / Workbook Evidence',
        guidance: `Document formulas, KPI definitions, and screenshots of your ${project.techStack.join(', ')} outputs.`,
        evidencePrompt: 'Clearly separate simulated sample data from public datasets and cite sources.',
        evidenceGuidance: getSectionEvidenceGuidance('analysis methodology data', 'research_business'),
      },
      {
        key: 'findings_limits',
        heading: '3. Key Findings, Recommendations & Limitations',
        guidance: 'List evidence-backed takeaways, practical recommendations, and honest dataset/scope limitations.',
        evidencePrompt: 'Cite every external reference consulted.',
        evidenceGuidance: getSectionEvidenceGuidance('recommendations limitations', 'research_business'),
      },
    ]);
  }

  if (category === 'software_technical') {
    return attachBeginnerTip([
      {
        key: 'overview',
        legacyKey: 'part1_sec_0',
        heading: '1. Project Overview & Problem Statement',
        guidance: `Explain the real problem addressed by "${project.title}" and why it matters in ${project.specialization}.`,
        evidencePrompt: 'Include target users, core objective, and clear In-Scope vs Out-of-Scope boundaries.',
        evidenceGuidance: getSectionEvidenceGuidance('overview', 'software_technical'),
      },
      {
        key: 'requirements',
        legacyKey: 'part1_sec_1',
        heading: '2. Objectives, Requirements & Key Features',
        guidance: 'List functional and non-functional requirements and the core features implemented in your build.',
        evidencePrompt: 'Map each feature to a concrete user action or technical capability.',
        evidenceGuidance: getSectionEvidenceGuidance('requirements', 'software_technical'),
      },
      {
        key: 'architecture',
        legacyKey: 'part1_sec_2',
        heading: '3. User Flow, Tech Stack & Architecture',
        guidance: `Document how your chosen tools (${project.techStack.join(', ')}) connect across inputs, processing, and outputs.`,
        evidencePrompt: 'Reference a simple flow diagram or folder/module breakdown in your repository README.',
        evidenceGuidance: getSectionEvidenceGuidance('architecture', 'software_technical'),
      },
      {
        key: 'implementation',
        legacyKey: 'part1_sec_3',
        heading: '4. Implementation, Testing & Application Screenshots',
        guidance: 'Explain key technical logic, edge cases handled, and real test checks with annotated screenshots.',
        evidencePrompt: 'Reference real test outputs, console/validation logs, or UI screenshots—never invent benchmarks.',
        evidenceGuidance: getSectionEvidenceGuidance('implementation', 'software_technical'),
      },
      {
        key: 'limitations',
        legacyKey: 'part1_sec_4',
        heading: '5. Limitations & Future Improvements',
        guidance: 'State current Version 1 constraints honestly and outline concrete next technical improvements.',
        evidencePrompt: 'Focus on measurable engineering upgrades grounded in your actual build.',
        evidenceGuidance: getSectionEvidenceGuidance('limitations', 'software_technical'),
      },
    ]);
  }

  if (category === 'creative_design') {
    return attachBeginnerTip([
      {
        key: 'brief',
        legacyKey: 'part1_sec_0',
        heading: '1. Design Brief & Problem Framing',
        guidance: `State the user need, communication/design challenge, and constraints for "${project.title}".`,
        evidencePrompt: 'Include audience persona, tone, and scope boundaries.',
        evidenceGuidance: getSectionEvidenceGuidance('brief', 'creative_design'),
      },
      {
        key: 'research',
        legacyKey: 'part1_sec_1',
        heading: '2. Research, Concepts & Benchmarks',
        guidance: 'Summarize primary observations, reference audits, or structured interviews/desk research you conducted.',
        evidencePrompt: 'Cite every reference or observation honestly.',
        evidenceGuidance: getSectionEvidenceGuidance('research', 'creative_design'),
      },
      {
        key: 'process',
        legacyKey: 'part1_sec_2',
        heading: '3. Process & Concept Iterations',
        guidance: 'Show wireframes, rough drafts, or early iterations before final visual polish.',
        evidencePrompt: 'Explain why you refined or replaced earlier layout/content choices.',
        evidenceGuidance: getSectionEvidenceGuidance('process', 'creative_design'),
      },
      {
        key: 'prototype',
        legacyKey: 'part1_sec_3',
        heading: '4. Final Prototype / Artifact & User Testing',
        guidance: 'Present final screens or artifacts alongside genuine peer feedback or usability checks.',
        evidencePrompt: 'List concrete edits made after testing.',
        evidenceGuidance: getSectionEvidenceGuidance('prototype', 'creative_design'),
      },
      {
        key: 'reflection',
        legacyKey: 'part1_sec_4',
        heading: '5. Improvements & Portfolio Evidence',
        guidance: 'Reflect on accessibility, readability, limitations, and next refinements for your portfolio.',
        evidencePrompt: 'Include final portfolio export or prototype link notes.',
        evidenceGuidance: getSectionEvidenceGuidance('reflection', 'creative_design'),
      },
    ]);
  }

  // Research / Finance / Commerce / Management / Science / Literature / Agriculture / Law
  if (
    Array.isArray(project.academicReportOutline.sections) &&
    project.academicReportOutline.sections.length > 0
  ) {
    return attachBeginnerTip(
      project.academicReportOutline.sections.map((sec, idx) => ({
        key: `part1_sec_${idx}`,
        heading: sec.heading,
        guidance: sec.guidance,
        evidencePrompt:
          'Summarize your actual work, tables, charts, calculations, or cited references—never invent numbers or sources.',
        evidenceGuidance: getSectionEvidenceGuidance(sec.heading, 'research_business'),
      }))
    );
  }

  return attachBeginnerTip([
    {
      key: 'title_intro',
      heading: '1. Title, Introduction & Problem Statement',
      guidance: `Define the exact problem and domain context for "${project.title}".`,
      evidencePrompt: 'Keep scope aligned with your selected academic level.',
      evidenceGuidance: getSectionEvidenceGuidance('title intro', 'research_business'),
    },
    {
      key: 'objectives_bg',
      heading: '2. Objectives & Background',
      guidance: `Outline 3–4 measurable objectives and relevant ${project.specialization} background.`,
      evidencePrompt: 'Cite real textbooks, standards, statutes, or public datasets only.',
      evidenceGuidance: getSectionEvidenceGuidance('objectives background', 'research_business'),
    },
    {
      key: 'methodology',
      heading: '3. Research Methodology, Data Sources & Tools',
      guidance: `Explain how you used ${project.techStack.join(', ')} and clearly mark simulated vs public datasets.`,
      evidencePrompt: 'State assumptions, formulas, or analytical steps transparently.',
      evidenceGuidance: getSectionEvidenceGuidance('methodology data sources', 'research_business'),
    },
    {
      key: 'analysis_findings',
      heading: '4. Analysis, Findings & Recommendations',
      guidance: 'Present tables, charts, or structured outputs strictly supported by your actual work.',
      evidencePrompt: 'Explain what the numbers or findings mean for decision-makers.',
      evidenceGuidance: getSectionEvidenceGuidance('analysis findings', 'research_business'),
    },
    {
      key: 'limitations_refs',
      heading: '5. Limitations, Conclusion & References',
      guidance: 'Document real limitations of your dataset/model and list all sources consulted.',
      evidencePrompt: 'Ensure conclusions follow logically from your analysis.',
      evidenceGuidance: getSectionEvidenceGuidance('limitations references', 'research_business'),
    },
  ]);
}

export function buildAdaptivePresentationSlides(project: IndustryProject): {
  slides: AdaptiveSlideGuide[];
  slideDesignTips: string[];
  speakingTips: string[];
  vivaQuestions: string[];
  recommendedTools: Array<{ name: string; reason: string }>;
} {
  const category = classifyProjectStudioCategory(project);
  const toolsJoined = `${project.techStack.join(' ')} ${project.toolsAndMaterials.map((t) => t.name).join(' ')}`.toLowerCase();
  const usesExcel = toolsJoined.includes('excel') || toolsJoined.includes('sheets');
  const usesBi =
    toolsJoined.includes('power bi') ||
    toolsJoined.includes('tableau') ||
    toolsJoined.includes('looker');

  const commonDesignTips = [
    'Keep 1 main idea per slide with at most 4–5 concise bullet lines (avoid pasting dense paragraphs).',
    'Label every chart axis, unit, and data source clearly; mark simulated sample figures honestly.',
    'Use crisp, cropped screenshots with numbered callouts (1, 2, 3) instead of shrinking full-screen windows.',
  ];

  if (category === 'software_technical') {
    const slides: AdaptiveSlideGuide[] = [
      {
        slideNumber: 1,
        title: 'Title, Role & Problem Statement',
        whatToPut: `Project name (${project.title}), your course/level (${project.academicLevel}), and the specific problem solved in 2 concise lines.`,
        visualTip: 'Clean cover layout with a 1-sentence value proposition.',
        howToExplain: 'State who the user is and the exact pain point you built this solution to fix in under 20 seconds.',
        avoidTip: 'Avoid crowding the cover slide with paragraphs or generic stock clip art.',
      },
      {
        slideNumber: 2,
        title: 'Problem Context, Objectives & Scope',
        whatToPut: 'Who faces this problem, 3 concrete build objectives, and Version 1 scope boundaries.',
        visualTip: 'Use a clean 3-item objective grid or before/after workflow contrast.',
        howToExplain: 'Clarify what Version 1 solves directly and what you intentionally kept out of scope.',
        avoidTip: 'Do not read long prose sentences off the slide.',
      },
      {
        slideNumber: 3,
        title: 'System Workflow, Architecture & Tools Used',
        whatToPut: `Block diagram showing data/user flow and why you chose ${project.techStack.slice(0, 4).join(', ')}.`,
        visualTip: 'Draw a clean 3–5 box workflow diagram (Input -> Processing -> Storage -> Output).',
        howToExplain: 'Trace one user action from input to saved/displayed output while explaining tool choices.',
        avoidTip: 'Do not paste raw code files onto slides.',
      },
      {
        slideNumber: 4,
        title: 'Core Features & Working Demonstration / Screenshots',
        whatToPut: 'Walk through 2–3 core features using real screenshots or a crisp live prototype demo.',
        visualTip: 'Annotate screenshots with numbered callouts matching your demo order.',
        howToExplain: 'Narrate what the user clicks, what validation runs, and what outcome appears on screen.',
        avoidTip: 'Avoid blurry screenshots or unannotated tiny UI text.',
      },
      {
        slideNumber: 5,
        title: 'Testing, Verification & Limitations',
        whatToPut: 'Real test cases verified (valid, invalid, edge cases) plus honest Version 1 limitations.',
        visualTip: 'Show a concise 4-row test table (Scenario -> Expected -> Verified Result).',
        howToExplain: 'Highlight one bug or edge case you caught during testing and explain how you fixed it.',
        avoidTip: 'Never claim performance benchmarks or production metrics you did not measure.',
      },
      {
        slideNumber: 6,
        title: 'Conclusion & Future Scope',
        whatToPut: 'Key engineering takeaways and 2 realistic next-phase upgrades.',
        visualTip: 'Two balanced columns: What Works Today vs Next Planned Upgrades.',
        howToExplain: 'Tie your closing back to the original problem statement and real verified deliverables.',
        avoidTip: 'Avoid generic "Thank You" slides with no summary takeaway.',
      },
    ];

    return {
      slides,
      slideDesignTips: [
        ...commonDesignTips,
        'Have 3 high-resolution backup screenshots ready so a live prototype demo never stalls on slow Wi-Fi.',
      ],
      speakingTips: [
        'Keep the live demo or screen walkthrough crisp (60–90 seconds) focused on core features.',
        'Explain *why* you chose each tool or data structure rather than reciting library names.',
        'Be upfront about Version 1 limitations and how you verified inputs and outputs.',
      ],
      vivaQuestions: [
        `Why did you choose ${project.techStack[0] || 'this tech stack'} for "${project.title}" over alternatives?`,
        'Walk through what happens end-to-end when invalid or edge-case input is submitted.',
        'Which module took the most debugging, and how did you verify the fix?',
        'What is the single biggest limitation of your current build, and how would you improve it next?',
      ],
      recommendedTools: [
        { name: 'Google Slides', reason: 'Fast cloud collaboration and clean embedding of UI screenshots and architecture diagrams.' },
        { name: 'Microsoft PowerPoint', reason: 'Reliable offline/classroom defense deck export to PDF or PPTX.' },
      ],
    };
  }

  if (category === 'creative_design') {
    const slides: AdaptiveSlideGuide[] = [
      {
        slideNumber: 1,
        title: 'Project Brief & Creative Objective',
        whatToPut: `Title (${project.title}), target audience, and the core user or communication challenge.`,
        visualTip: 'Feature one clean hero frame of your final artifact.',
        howToExplain: 'Frame the audience need and purpose of the piece in 2 crisp sentences.',
        avoidTip: 'Avoid decorative clutter that competes with your visual work.',
      },
      {
        slideNumber: 2,
        title: 'Background Research & User Insights',
        whatToPut: 'Key observations, editorial/reference audit takeaways, or real user pain points uncovered.',
        visualTip: 'Highlight 3 concise insight cards with source attribution.',
        howToExplain: 'Connect each observation directly to a decision you made in your design.',
        avoidTip: 'Do not invent user quotes or fabricated survey percentages.',
      },
      {
        slideNumber: 3,
        title: 'Concepts & Iteration Process',
        whatToPut: 'Side-by-side comparison of early wireframes/drafts versus your refined structure.',
        visualTip: 'Use "Early Draft -> Final Choice" callouts explaining what changed.',
        howToExplain: 'Explain why earlier layouts or copy drafts fell short and how iteration improved clarity.',
        avoidTip: 'Do not jump straight to final visuals without showing process.',
      },
      {
        slideNumber: 4,
        title: 'Final Prototype / Artifact & Design Rationale',
        whatToPut: `Explain hierarchy, accessibility, structure, and tool execution (${project.techStack.slice(0, 3).join(', ')}).`,
        visualTip: 'High-resolution cropped frames focusing on one flow or artifact per slide.',
        howToExplain: 'Walk through the viewer journey step by step.',
        avoidTip: 'Avoid squeezing 8 tiny screens onto one slide.',
      },
      {
        slideNumber: 5,
        title: 'Testing Feedback, Limitations & Portfolio Next Steps',
        whatToPut: 'Genuine peer critique/testing notes, accessibility checks, and next refinements.',
        visualTip: 'Simple checklist of revisions completed vs planned.',
        howToExplain: 'Show openness to feedback and describe one measurable revision you implemented.',
        avoidTip: 'Avoid claiming universal user approval without real feedback.',
      },
    ];

    return {
      slides,
      slideDesignTips: [
        ...commonDesignTips,
        'Leave generous whitespace around design frames so reviewers can inspect alignment and contrast.',
      ],
      speakingTips: [
        'Lead with the user problem before showing polished visuals so reviewers understand your intent.',
        'Explain *why* each layout, contrast, or structural choice supports readability and accessibility.',
        'Let annotated visuals carry the explanation while you narrate the decision rationale.',
      ],
      vivaQuestions: [
        'Who is the primary audience, and how did their needs shape your design choices?',
        'What changed most between your first rough draft and the final artifact?',
        'How did you verify readability, contrast, or structural clarity?',
        'If given one more week, what single element would you refine further?',
      ],
      recommendedTools: [
        { name: 'Canva (External)', reason: 'Clean visual grids for showing wireframes, mockups, posters, and before/after frames.' },
        { name: 'Google Slides / Microsoft PowerPoint', reason: 'Structured viva slide deck export for academic or portfolio reviews.' },
      ],
    };
  }

  // Research / Finance / Business / Commerce / Science / Law
  const slides: AdaptiveSlideGuide[] = [
    {
      slideNumber: 1,
      title: 'Title, Specialization & Problem Scope',
      whatToPut: `Title (${project.title}), ${project.academicLevel} / ${project.specialization}, and core question.`,
      visualTip: 'Executive cover slide with crisp subtitle stating scope and timeframe.',
      howToExplain: 'State the domain context and exact question your project investigates.',
      avoidTip: 'Avoid vague filler quotes or overcrowded title text.',
    },
    {
      slideNumber: 2,
      title: 'Problem Identified, Objectives & Why It Matters',
      whatToPut: 'Real-world/industry problem context and 3–4 measurable analytical objectives.',
      visualTip: 'Numbered objective cards pairing problem -> objective.',
      howToExplain: 'Explain why decision-makers in this field care about answering this question accurately.',
      avoidTip: 'Do not mix methodology steps into the objectives slide.',
    },
    {
      slideNumber: 3,
      title: 'Data Sources, Tools & Methodology',
      whatToPut: `List exact sources (clearly separating public filings/datasets vs simulated samples), tools (${project.techStack.slice(0, 3).join(', ')}), and key formulas/rules.`,
      visualTip: 'Simple 4-step workflow flow (Collect -> Clean -> Analyze -> Validate).',
      howToExplain: 'Be transparent about sample size, assumptions, and how you checked data hygiene.',
      avoidTip: 'Never present simulated practice data as real organizational records.',
    },
  ];

  if (usesExcel && usesBi) {
    slides.push({
      slideNumber: 4,
      title: 'Excel Analysis & Calculations',
      whatToPut: 'Key PivotTables, reconciliation checks, or core formula logic built in your spreadsheet.',
      visualTip: 'Show one clean summary table (4–6 rows) plus a brief formula callout.',
      howToExplain: 'Highlight which calculation drives your primary insight and how you checked formula accuracy.',
      avoidTip: 'Avoid pasting raw 20-column spreadsheet grids onto a slide.',
    });
    slides.push({
      slideNumber: 5,
      title: 'Power BI / Visual Dashboard Evidence',
      whatToPut: 'Annotated screenshot of your interactive KPI cards and 2–3 core charts.',
      visualTip: 'Crop dashboard cleanly with readable axis labels and 2 crisp takeaway callouts.',
      howToExplain: 'Guide listeners from the headline KPI down to the breakdown chart that explains why.',
      avoidTip: 'Avoid tiny unreadable slicers or unlabeled dual-axis charts.',
    });
  } else if (usesExcel) {
    slides.push({
      slideNumber: 4,
      title: 'Workbook Analysis & Summary Tables',
      whatToPut: 'Clean summary table, ratios, or PivotTable chart snapshots alongside 3 key observations.',
      visualTip: 'Crop tables/charts cleanly with readable labels and highlight key rows.',
      howToExplain: 'Walk through the headline number first, then explain what drives the comparison.',
      avoidTip: 'Avoid pasting raw multi-tab spreadsheets onto a slide.',
    });
  } else if (usesBi) {
    slides.push({
      slideNumber: 4,
      title: 'Dashboard Evidence & Visual Analysis',
      whatToPut: 'Annotated dashboard screenshot showing KPIs and 2–3 primary charts.',
      visualTip: 'High-contrast cropped dashboard visual with numbered chart takeaways.',
      howToExplain: 'Interpret what each chart reveals rather than merely naming chart types.',
      avoidTip: 'Avoid cluttered screenshots with overlapping tooltips.',
    });
  } else {
    slides.push({
      slideNumber: 4,
      title: 'Core Analysis & Structured Evidence',
      whatToPut: 'Present your comparison matrix, case calculations, statutory/policy framework, or diagnostic findings.',
      visualTip: 'Use a structured comparison table or visual framework diagram.',
      howToExplain: 'Show how evidence links systematically back to your research objectives.',
      avoidTip: 'Avoid walls of unformatted prose.',
    });
  }

  slides.push({
    slideNumber: slides.length + 1,
    title: 'Key Findings & Practical Recommendations',
    whatToPut: '2–3 evidence-backed findings paired directly with feasible recommendations.',
    visualTip: 'Pair each Finding on the left with its Recommendation on the right.',
    howToExplain: 'Reference specific evidence from your deliverables to justify every recommendation.',
    avoidTip: 'Do not invent findings or recommendations unsupported by your analysis.',
  });

  slides.push({
    slideNumber: slides.length + 1,
    title: 'Limitations, Conclusion & References',
    whatToPut: 'Honest limitations/assumptions, ethical/privacy notes, 2-sentence conclusion, and primary references.',
    visualTip: 'Clean split layout: Limitations & Ethics | Conclusion & Key References.',
    howToExplain: 'Frame scope limits professionally and close with what you learned.',
    avoidTip: 'Avoid citing sources you did not actually inspect.',
  });

  return {
    slides,
    slideDesignTips: [
      ...commonDesignTips,
      usesExcel || usesBi
        ? 'Summarize large tables into 4–6 decision rows on slides and keep full raw sheets in your workbook backup.'
        : 'Cite every public dataset, statute, or literature reference cleanly at the bottom of evidence slides.',
    ],
    speakingTips: [
      'State upfront whether figures come from public filings/datasets or an illustrative practice dataset.',
      'Walk listeners through one headline metric or finding first, then explain what drives it.',
      'Anchor every recommendation directly to your own verified deliverables.',
    ],
    vivaQuestions: [
      'What assumptions, rules, or formulas had the largest impact on your final findings?',
      'How did you verify data accuracy and check for calculation or classification errors?',
      'Which recommendation is most feasible in practice, and what risks or constraints apply?',
      'What are the key limitations of your dataset or analytical scope?',
    ],
    recommendedTools: [
      { name: 'Google Slides / Microsoft PowerPoint', reason: 'Best for structured executive/academic decks with clean summary tables and charts.' },
      ...(project.streamId === 'arts_humanities_law' || toolsJoined.includes('canva')
        ? [{ name: 'Canva (External)', reason: 'Helpful for visual seminar posters, thematic timelines, and community-facing slides.' }]
        : []),
    ],
  };
}

export function getToolUsageGuide(
  project: IndustryProject,
  tool: ProjectToolItem
): {
  howToUse: string;
  expectedOutput: string;
} {
  const toolLower = tool.name.toLowerCase();
  const matchedSteps = project.stepByStepInstructions.filter((s) => {
    const stepTool = s.toolUsed.toLowerCase();
    const firstWord = toolLower.split(/[\s/(]+/)[0];
    return (
      stepTool.includes(toolLower) ||
      toolLower.includes(stepTool) ||
      (firstWord.length >= 3 && stepTool.includes(firstWord))
    );
  });

  if (matchedSteps.length > 0) {
    const primary = matchedSteps[0];
    return {
      howToUse:
        primary.howToComplete ||
        `Use ${tool.name} during Step ${primary.stepNumber} (${primary.stageTitle}): ${primary.instruction}`,
      expectedOutput:
        primary.expectedOutput ||
        `Completed ${primary.stageTitle} work contributing toward ${project.expectedOutput}`,
    };
  }

  return {
    howToUse: `Use ${tool.name} for ${tool.purpose.charAt(0).toLowerCase() + tool.purpose.slice(1)} Follow ${tool.accessNote.toLowerCase()}`,
    expectedOutput: `Supporting project artifact aligned with "${project.title}" deliverables.`,
  };
}

export function getDeliverableEvidenceHint(
  project: IndustryProject,
  deliverableLabel: string,
  index: number
): string {
  const dLower = deliverableLabel.toLowerCase();
  const matchedStep = project.stepByStepInstructions.find((s) => {
    const stage = s.stageTitle.toLowerCase();
    const words = stage.split(/\s+/).filter((w) => w.length >= 4);
    return words.some((w) => dLower.includes(w));
  });

  if (matchedStep?.expectedOutput) {
    return `${matchedStep.expectedOutput}${matchedStep.howToVerify ? ` · Verify: ${matchedStep.howToVerify}` : ''}`;
  }

  const matchedMilestone = project.milestonesPlan[Math.min(index, Math.max(0, project.milestonesPlan.length - 1))];
  if (matchedMilestone?.expectedOutput) {
    return matchedMilestone.expectedOutput;
  }

  return `Saved artifact or documented output demonstrating "${deliverableLabel}" for ${project.title}.`;
}

export function getOptionalDeliverablesForProject(project: IndustryProject): Array<{
  id: string;
  label: string;
  evidenceHint: string;
}> {
  const category = classifyProjectStudioCategory(project);
  const items: Array<{ id: string; label: string; evidenceHint: string }> = [
    {
      id: 'opt_advanced_extension',
      label: `Advanced Extension: ${project.advancedExtension}`,
      evidenceHint: 'Optional stretch feature, sensitivity check, or comparative upgrade built after core V1 passes verification.',
    },
  ];

  if (category === 'software_technical') {
    items.push({
      id: 'opt_demo_walkthrough',
      label: 'Annotated Demo Screenshots or Short Walkthrough Deck',
      evidenceHint: 'Optional 4–6 slide summary or annotated UI screenshots for your GitHub README and portfolio.',
    });
  } else if (category === 'creative_design') {
    items.push({
      id: 'opt_peer_feedback_log',
      label: 'Before/After Revision Log from Peer Critique',
      evidenceHint: 'Optional side-by-side notes showing edits made after peer or user review.',
    });
  } else {
    items.push({
      id: 'opt_executive_slide_deck',
      label: 'Executive Summary Slide Deck (5–6 Slides)',
      evidenceHint: 'Optional concise PowerPoint / Google Slides summary highlighting key charts, findings, and limitations.',
    });
  }

  return items;
}

export function getProjectSubmissionRequirements(project: IndustryProject): {
  categoryLabel: string;
  evidenceChecklist: Array<{ label: string; level: 'Expected' | 'Optional'; detail: string }>;
} {
  const category = classifyProjectStudioCategory(project);
  const toolsJoined = `${project.techStack.join(' ')} ${project.toolsAndMaterials.map((t) => t.name).join(' ')}`.toLowerCase();
  const usesSpreadsheetOrBi =
    toolsJoined.includes('excel') ||
    toolsJoined.includes('sheets') ||
    toolsJoined.includes('power bi') ||
    toolsJoined.includes('tableau');

  if (category === 'software_technical') {
    return {
      categoryLabel: 'Software / Technical Implementation',
      evidenceChecklist: [
        {
          label: 'Code Repository or Working Prototype Link',
          level: 'Expected',
          detail: 'GitHub repository URL or hosted demo/prototype link showing your implementation.',
        },
        {
          label: 'Student Explanation & Outcomes Summary',
          level: 'Expected',
          detail: 'Written summary of architecture, features built, and verified results.',
        },
        {
          label: 'Testing & Verification Notes',
          level: 'Expected',
          detail: 'Key test cases checked (valid, invalid, edge cases) and screenshot summary.',
        },
        {
          label: 'Technical Documentation / Slides Link',
          level: 'Optional',
          detail: 'README/Architecture doc or presentation deck URL if prepared.',
        },
      ],
    };
  }

  if (category === 'creative_design') {
    return {
      categoryLabel: 'Design / Creative Portfolio Work',
      evidenceChecklist: [
        {
          label: 'Prototype / Portfolio Link',
          level: 'Expected',
          detail: 'Figma, Canva, portfolio webpage, or hosted media link.',
        },
        {
          label: 'Design Explanation & Process Summary',
          level: 'Expected',
          detail: 'Written summary of brief, iteration decisions, and accessibility checks.',
        },
        {
          label: 'Research Sources & User Testing Notes',
          level: 'Optional',
          detail: 'Peer review notes, references, and slide case-study URL if prepared.',
        },
      ],
    };
  }

  return {
    categoryLabel: 'Research, Commerce, Finance & Domain Analysis',
    evidenceChecklist: [
      {
        label: usesSpreadsheetOrBi
          ? 'Workbook / Dashboard Link or Analytical Report Link'
          : 'Analytical Report / Document Link',
        level: 'Expected',
        detail: usesSpreadsheetOrBi
          ? 'Link to your Excel/Sheets workbook, Power BI file/export, or Google Docs/PDF report.'
          : 'Link to your Google Docs, Drive PDF, Notion doc, or structured analysis.',
      },
      {
        label: 'Student Explanation & Key Findings',
        level: 'Expected',
        detail: 'Written summary of methodology, calculations/analysis, and grounded conclusions.',
      },
      {
        label: 'Data Sources, Citations & Verification Notes',
        level: 'Expected',
        detail: 'Clear list of public datasets/statutes/references vs simulated inputs plus accuracy checks.',
      },
      {
        label: 'Presentation Slides URL',
        level: 'Optional',
        detail: 'PowerPoint / Google Slides URL if presenting your findings.',
      },
    ],
  };
}

export function getProjectRecommendationDetails(
  project: IndustryProject,
  profile: StudentProfile | null,
  matchedStreamId: string,
  matchedSpecialization: string,
  matchedAcademicLevel: string,
  userSkills: string[]
): {
  relevanceScore: number;
  reasons: string[];
} {
  if (!profile) return { relevanceScore: 0, reasons: [] };

  let score = 0;
  const reasons: string[] = [];

  if (matchedStreamId !== 'All' && project.streamId === matchedStreamId) {
    score += 10;
    reasons.push(`Stream: ${project.streamLabel}`);
  }
  if (matchedSpecialization !== 'All' && project.specialization === matchedSpecialization) {
    score += 12;
    reasons.push(`Specialization: ${project.specialization}`);
  }
  if (
    matchedAcademicLevel !== 'All' &&
    (project.academicLevel === matchedAcademicLevel ||
      project.applicableLevels.includes(matchedAcademicLevel as any))
  ) {
    score += 5;
    reasons.push(`Academic Level: ${matchedAcademicLevel}`);
  }

  const projectHaystack = `${project.title} ${project.problemStatement} ${project.fieldRelevance} ${project.skillsPracticed.join(' ')} ${project.techStack.join(' ')} ${project.specialization}`.toLowerCase();

  // Match real saved career interests from profile
  const matchedInterests: string[] = [];
  (profile.interests || []).forEach((interest) => {
    const clean = interest.trim();
    if (clean.length >= 3 && projectHaystack.includes(clean.toLowerCase())) {
      matchedInterests.push(clean);
    }
  });
  if (matchedInterests.length > 0) {
    score += matchedInterests.length * 4;
    reasons.push(`Matches profile interest: ${matchedInterests.slice(0, 2).join(', ')}`);
  }

  // Match real saved career goals keywords from profile
  if (profile.careerGoals && profile.careerGoals.trim().length >= 3) {
    const goalTokens = profile.careerGoals
      .toLowerCase()
      .split(/[\s,;/|]+/)
      .filter((t) => t.length >= 4 && !['with', 'from', 'into', 'want', 'career', 'work', 'build', 'learn'].includes(t));
    const matchedGoalTokens = Array.from(new Set(goalTokens.filter((t) => projectHaystack.includes(t))));
    if (matchedGoalTokens.length > 0) {
      score += matchedGoalTokens.length * 3;
      reasons.push(`Aligns with career goal (${profile.careerGoals.trim().slice(0, 48)})`);
    }
  }

  // Match real tracked skills / skill gaps if available
  const matchedSkills: string[] = [];
  userSkills.forEach((sk) => {
    const clean = sk.trim();
    if (clean.length >= 2 && projectHaystack.includes(clean.toLowerCase())) {
      matchedSkills.push(clean);
    }
  });
  if (matchedSkills.length > 0) {
    score += matchedSkills.length * 3;
    reasons.push(`Builds on tracked skill: ${matchedSkills.slice(0, 2).join(', ')}`);
  }

  return { relevanceScore: score, reasons };
}

export const WORK_STATUS_META: Record<
  ProjectWorkStatus,
  { label: string; badgeClass: string }
> = {
  not_started: {
    label: 'Not Started',
    badgeClass: 'bg-white text-[#6C555C] border-[#D5A3AE]/60',
  },
  planning: {
    label: 'Planning',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  in_progress: {
    label: 'In Progress',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-300',
  },
  ready_to_submit: {
    label: 'Ready to Submit',
    badgeClass: 'bg-purple-50 text-purple-900 border-purple-300',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  },
};

export function getEffectiveWorkStatus(progress?: ProjectProgressRecord): ProjectWorkStatus {
  if (!progress) return 'not_started';
  if (progress.workStatus) return progress.workStatus;
  if (progress.status === 'completed') return 'completed';
  if (progress.status === 'in_progress') return 'in_progress';
  return 'not_started';
}

export function buildProjectResearchPlan(project: IndustryProject): ProjectResearchPlan {
  const category = classifyProjectStudioCategory(project);
  const combined = `${project.title} ${project.specialization} ${project.projectFormat} ${project.dataAndSourcesGuidance} ${project.techStack.join(' ')} ${project.toolsAndMaterials.map((t) => t.name).join(' ')}`.toLowerCase();

  const usesForms = combined.includes('forms') || combined.includes('survey');
  const usesPubMed = combined.includes('pubmed') || combined.includes('ncbi') || project.streamId === 'science_healthcare';
  const usesQgis = combined.includes('qgis') || combined.includes('google earth');
  const usesAgri = combined.includes('agricult') || combined.includes('crop') || combined.includes('soil') || combined.includes('mandi');
  const usesLit = project.specialization.toLowerCase().includes('literature') || combined.includes('close-reading') || combined.includes('translation');
  const usesExperiment = combined.includes('experiment') || combined.includes('garden') || combined.includes('fermentation') || combined.includes('dna');

  let methodTypeLabel = 'Secondary Research & Applied Analysis';
  let dataCollectionMode = 'Secondary public data, reference sources, and documented calculations';

  if (category === 'software_technical') {
    methodTypeLabel = 'Technical Documentation & Test-Driven Implementation';
    dataCollectionMode = 'Official language/framework documentation + self-authored valid/invalid test inputs (no survey needed)';
  } else if (usesExperiment) {
    methodTypeLabel = 'Controlled Home-Safe Experiment & Literature Grounding';
    dataCollectionMode = 'First-hand timed/measured lab observations paired with peer-reviewed abstracts';
  } else if (usesQgis) {
    methodTypeLabel = 'Geospatial Mapping & Open Public Dataset Synthesis';
    dataCollectionMode = 'Public satellite/OSM basemaps combined with official district or civic open statistics';
  } else if (usesLit) {
    methodTypeLabel = 'Primary Textual Analysis & Academic Literature Research';
    dataCollectionMode = 'Close reading of public-domain/assigned texts supported by peer-reviewed criticism (no spreadsheets/surveys needed)';
  } else if (usesForms) {
    methodTypeLabel = 'Anonymous Primary Survey + Secondary Benchmark Research';
    dataCollectionMode = 'Secondary benchmark context paired with a small, strictly anonymous adult survey (Google/Microsoft Forms)';
  } else if (category === 'creative_design') {
    methodTypeLabel = 'Design Discovery, Reference Audit & Peer Usability Feedback';
    dataCollectionMode = 'Reference benchmark notes + lightweight peer critique on draft iterations';
  }

  const whereToFind: string[] = [];
  if (category === 'software_technical') {
    whereToFind.push('Official MDN / Python / framework documentation and standard library references.');
    if (combined.includes('google scholar') || combined.includes('semantic scholar') || combined.includes('dataset')) {
      whereToFind.push('Open benchmark datasets (data.gov.in, UCI/Kaggle public CSVs) or Semantic Scholar papers where applicable.');
    }
  } else {
    if (usesLit || combined.includes('scholar')) {
      whereToFind.push('Google Scholar & Semantic Scholar for peer-reviewed articles, theses, and critical perspectives.');
    }
    if (usesPubMed) {
      whereToFind.push('PubMed / NCBI for biomedical, nutrition, pharmacy, and agricultural life-science abstracts.');
    }
    if (usesAgri || combined.includes('data.gov') || combined.includes('census') || combined.includes('civic')) {
      whereToFind.push('Official Open Government portals (data.gov.in, ICAR, MoSPI, Census, local municipal charters).');
    }
    if (project.streamId === 'commerce_accounting' || project.streamId === 'business_management') {
      whereToFind.push('Public company annual reports, RBI / SEBI circulars, or clearly labeled simulated practice records.');
    }
    if (combined.includes('kanoon') || project.specialization.toLowerCase().includes('law')) {
      whereToFind.push('Indian Kanoon and official court/statutory PDF portals for primary legal text.');
    }
    if (usesQgis) {
      whereToFind.push('Google Earth Web / QGIS OpenStreetMap layers for verified public boundaries and terrain.');
    }
    if (whereToFind.length === 0) {
      whereToFind.push('Google Scholar, official public portals, and textbook/domain reference manuals.');
    }
  }

  const informationNeeded: string[] = [
    `Core evidence aligned with "${project.deliverables[0] || project.expectedOutput}".`,
    project.dataAndSourcesGuidance,
  ];

  const sourceReliabilityChecks: string[] = [
    'Check author credentials, publisher/institution, and publication year before relying on any claim.',
    'Keep verified public/primary sources in a separate folder or tab from clearly labeled simulated practice figures.',
    category === 'software_technical'
      ? 'Verify library versions and test snippets directly in your own environment—never trust unverified code blogs blindly.'
      : 'Cross-check statistics or legal/literary citations against the primary release or full text whenever possible.',
  ];

  const organizationAndCitation =
    combined.includes('zotero') || usesLit || project.academicLevel === 'MBA / Postgraduate'
      ? 'Organize PDFs and notes by theme or sub-question, and track every citation cleanly in Zotero or a structured References log.'
      : 'Save sources in a dated project folder (01_Sources, 02_Working, 03_Outputs) and record URL, source title, and date accessed in your notes.';

  return {
    methodTypeLabel,
    dataCollectionMode,
    informationNeeded,
    whereToFind,
    sourceReliabilityChecks,
    organizationAndCitation,
    privacyAndEthics: project.safetyAndEthicsNote,
  };
}

export function buildProjectExecutionPlaybook(project: IndustryProject): ProjectExecutionPlaybook {
  const category = classifyProjectStudioCategory(project);
  const toolsJoined = `${project.title} ${project.projectFormat} ${project.techStack.join(' ')} ${project.toolsAndMaterials.map((t) => t.name).join(' ')}`.toLowerCase();

  const usesPythonOrColab =
    /\bpython\b/.test(toolsJoined) ||
    toolsJoined.includes('colab') ||
    toolsJoined.includes('jupyter') ||
    toolsJoined.includes('scikit') ||
    toolsJoined.includes('pandas');

  const usesCodeOrTechnicalBuild =
    category === 'software_technical' ||
    usesPythonOrColab ||
    toolsJoined.includes('github') ||
    toolsJoined.includes('vs code') ||
    toolsJoined.includes('sql') ||
    toolsJoined.includes('arduino') ||
    toolsJoined.includes('wokwi');

  const usesSpreadsheetOrBiOrSpatial =
    toolsJoined.includes('excel') ||
    toolsJoined.includes('sheets') ||
    toolsJoined.includes('calc') ||
    toolsJoined.includes('power bi') ||
    toolsJoined.includes('looker') ||
    toolsJoined.includes('tableau') ||
    toolsJoined.includes('qgis') ||
    toolsJoined.includes('google earth') ||
    toolsJoined.includes('pandas');

  const usesDashboardBi =
    toolsJoined.includes('power bi') ||
    toolsJoined.includes('looker') ||
    toolsJoined.includes('tableau') ||
    toolsJoined.includes('pivot charts');

  const codingToolsList: string[] = [];
  if (usesPythonOrColab) {
    codingToolsList.push('Google Colab / Jupyter Notebook (run Python cell-by-cell in browser or locally)');
    codingToolsList.push('Python 3 Official Docs');
  }
  if (toolsJoined.includes('vs code') || category === 'software_technical') {
    codingToolsList.push('VS Code + Local Terminal / Browser DevTools');
  }
  if (toolsJoined.includes('google ai studio') || toolsJoined.includes('vibe coding') || category === 'software_technical') {
    codingToolsList.push('External AI Coding Tool (e.g., Google AI Studio — used independently outside PathFinder AI)');
  }
  if (codingToolsList.length === 0 && usesCodeOrTechnicalBuild) {
    codingToolsList.push('Project-listed IDE / notebook environment + official technical docs');
  }

  const codingSection: ProjectExecutionPlaybook['codingSection'] = usesCodeOrTechnicalBuild
    ? {
        headline: usesPythonOrColab
          ? 'Beginner Coding, Python Essentials & Feature-by-Feature Vibe Coding'
          : 'Beginner Technical Build & Feature-by-Feature Vibe Coding Guide',
        whatCodingMeansHere:
          'Coding simply means writing clear step-by-step instructions so the computer transforms inputs into predictable outputs. Start small: read one block at a time rather than trying to understand an entire codebase at once.',
        recommendedTools: codingToolsList,
        coreConcepts: [
          {
            concept: 'Variables & Data Types',
            plainMeaning: 'Named containers holding numbers (`int`/`float`), text (`str`), booleans (`True/False`), or dates.',
          },
          {
            concept: 'Conditions (`if / elif / else`)',
            plainMeaning: 'Decision rules checking whether input is valid, empty, above a threshold, or matches a category.',
          },
          {
            concept: 'Loops (`for / while`)',
            plainMeaning: 'Repeating the same check or calculation cleanly across every row, file, or item in a list.',
          },
          {
            concept: 'Functions (`def`)',
            plainMeaning: 'Reusable named blocks taking inputs and returning one clean output so logic stays testable.',
          },
          {
            concept: 'Basic Data Structures (`list`, `dict`)',
            plainMeaning: 'Ordered lists (`[a, b, c]`) and key-value records (`{"name": "...", "score": 85}`) for organizing data.',
          },
        ],
        runningDebuggingTesting: [
          'Run in small pieces (one Colab cell or one function at a time) so you know immediately which line produced an output.',
          'Read error tracebacks from the bottom line up: Python/JS prints the exact error type (`KeyError`, `ValueError`, `SyntaxError`) and line number.',
          'Debug systematically with small `print(...)` checks on input types and lengths before changing logic randomly.',
          'Test with at least 3 cases: normal valid input, empty/missing input, and boundary/invalid input.',
        ],
        vibeCodingSteps: [
          { stepNumber: 1, title: 'Understand requirement', detail: 'Re-read the exact user action and expected output before prompting.' },
          { stepNumber: 2, title: 'Break into small features', detail: 'Split the build into tiny independent slices (e.g., input form -> validation -> summary).' },
          { stepNumber: 3, title: 'Write a clear single-feature prompt', detail: 'Specify inputs, outputs, and constraints for one feature at a time.' },
          { stepNumber: 4, title: 'Generate or modify code externally', detail: 'Use an external AI tool (e.g., Google AI Studio) outside PathFinder AI to draft that small piece.' },
          { stepNumber: 5, title: 'Read and understand the code', detail: 'Trace variables, conditions, and functions line by line—never paste code you cannot explain.' },
          { stepNumber: 6, title: 'Run the code', detail: 'Execute it locally or in Colab/Jupyter and inspect the actual behavior.' },
          { stepNumber: 7, title: 'Check for errors', detail: 'Note runtime exceptions, console warnings, or unexpected edge-case output.' },
          { stepNumber: 8, title: 'Debug and fix issues', detail: 'Ask why it failed, inspect variable values, and apply targeted fixes.' },
          { stepNumber: 9, title: 'Test the feature', detail: 'Verify valid, empty, and invalid inputs against your project requirements.' },
          { stepNumber: 10, title: 'Improve incrementally', detail: 'Add the next small feature only after the current slice passes verification.' },
          { stepNumber: 11, title: 'Review the complete project', detail: 'Run an end-to-end walkthrough across all features and document Version 1 limits.' },
        ],
        vibeCodingRule:
          'Never copy-paste AI output blindly. External AI tools are not integrated inside PathFinder AI—you stay responsible for reading, running, testing, and explaining every line in your viva.',
      }
    : undefined;

  const analysisTools: string[] = [];
  if (toolsJoined.includes('excel') || toolsJoined.includes('sheets') || toolsJoined.includes('calc')) {
    analysisTools.push('Microsoft Excel / Google Sheets / LibreOffice Calc (cleaning, formulas, PivotTables, charts)');
  }
  if (toolsJoined.includes('power bi') || toolsJoined.includes('looker') || toolsJoined.includes('tableau')) {
    analysisTools.push('Power BI / Looker Studio (interactive KPI filters and visual dashboards)');
  }
  if (usesPythonOrColab) {
    analysisTools.push('Python / Google Colab / Jupyter Notebook (reproducible cleaning, stats, and charts)');
  }
  if (toolsJoined.includes('qgis') || toolsJoined.includes('google earth')) {
    analysisTools.push('QGIS / Google Earth (spatial area measurement and zone overlays)');
  }

  const analysisSection: ProjectExecutionPlaybook['analysisSection'] = usesSpreadsheetOrBiOrSpatial
    ? {
        headline: usesDashboardBi
          ? 'Structured Analysis, Charts & Interactive Dashboard Workflow'
          : 'Structured Data Cleaning, Analysis & Interpretation Workflow',
        hasDashboardStep: usesDashboardBi,
        recommendedTools: analysisTools,
        workflowSteps: [
          {
            stage: '1. Organize Raw Information',
            detail: 'Put raw downloaded or survey data in a locked `01_Raw` sheet/tab—never overwrite original figures.',
          },
          {
            stage: '2. Clean & Validate',
            detail: 'Standardize dates/units, trim extra spaces, remove duplicate rows, and document how missing values were handled.',
          },
          {
            stage: '3. Select Method & Calculations',
            detail: 'Pick formulas/metrics tied directly to your question (totals, % shares, ratios, CAGR, averages, or spatial area).',
          },
          {
            stage: '4. Identify Patterns & Outliers',
            detail: 'Compare top vs bottom groups, seasonal shifts, or exceptions and verify no broken formula skewed the spike.',
          },
          {
            stage: '5. Interpret Findings Plainly',
            detail: 'Write 2–3 factual sentences per table explaining what changed and what decision or insight follows.',
          },
          {
            stage: usesDashboardBi ? '6. Build Charts & Dashboard' : '6. Create Clear Comparison Charts',
            detail: usesDashboardBi
              ? 'Connect your cleaned table to Power BI / Looker Studio / Pivot Charts with 3–4 readable KPIs and clean axis labels.'
              : 'Pick simple bar, line, or scatter charts with units, titles, and data-source footnotes instead of cluttered 3D visuals.',
          },
          {
            stage: '7. Document Limitations',
            detail: 'State sample size, missing periods, or simulated assumptions transparently.',
          },
        ],
        honestyReminder:
          'PathFinder AI does not fabricate sample findings or charts for you—all numbers, screenshots, and interpretations must come strictly from your own cleaned workbook, notebook, or map.',
      }
    : undefined;

  return {
    showCodingAndPython: usesCodeOrTechnicalBuild,
    showAnalysisAndDashboard: usesSpreadsheetOrBiOrSpatial,
    codingSection,
    analysisSection,
  };
}

export function buildProjectSelfCheckItems(project: IndustryProject): ProjectSelfCheckItem[] {
  const category = classifyProjectStudioCategory(project);
  const playbook = buildProjectExecutionPlaybook(project);

  const items: ProjectSelfCheckItem[] = [
    {
      id: 'sc_objective_scope',
      label: 'Project Objective & Requirements Met',
      detail: `Confirmed all Version 1 In-Scope goals and ${project.deliverables.length} required deliverables align with the problem statement.`,
    },
    {
      id: 'sc_sources_citations',
      label: 'Research Sources & References Verified',
      detail: 'Checked credibility and dates of all external papers, filings, texts, or datasets; cited every source cleanly.',
    },
  ];

  if (playbook.showAnalysisAndDashboard || category === 'research_business') {
    items.push({
      id: 'sc_method_data_calc',
      label: 'Data Quality, Methodology & Calculations Checked',
      detail: 'Re-checked formulas, units, sample boundaries, and confirmed simulated practice data is clearly labeled.',
    });
  }

  if (playbook.showCodingAndPython) {
    items.push({
      id: 'sc_code_testing',
      label: 'Code Understood, Debugged & Tested',
      detail: 'Ran the project end-to-end with valid, empty, and invalid inputs; can explain what every main function or cell does.',
    });
  }

  items.push({
    id: 'sc_report_presentation',
    label: 'Report Notes & Presentation Deck Ready',
    detail: 'Drafted clear sections with real evidence/screenshots and prepared concise slides + viva answers.',
  });

  items.push({
    id: 'sc_privacy_ethics',
    label: 'Privacy, Consent & Academic Integrity Verified',
    detail: 'No personal/sensitive data exposed, no fabricated findings or metrics, and original work confirmed.',
  });

  return items;
}
