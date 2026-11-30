import {
  IndustryProject,
  ProjectAcademicLevel,
  ProjectChecklistCriterion,
  ProjectMilestoneItem,
  ProjectReportSupport,
  ProjectStepItem,
  ProjectStreamId,
  ProjectToolItem,
  ProjectWorkflowGuide,
  StudentProfile
} from '../../types';

export interface ProjectStreamConfig {
  id: ProjectStreamId;
  label: string;
  shortLabel: string;
  description: string;
  specializations: string[];
}

export const SAMPLE_PROJECT_DISCLAIMER =
  'Sample college-style project for independent learning and portfolio practice—not an official requirement of any specific university or board.';

export const PROJECT_ACADEMIC_LEVELS: Array<{
  id: ProjectAcademicLevel;
  label: string;
  shortLabel: string;
  note: string;
}> = [
  {
    id: 'Undergraduate',
    label: 'Degree / Undergraduate & Diploma',
    shortLabel: 'Degree / UG',
    note: 'Applied software, analytical, laboratory, creative, and field-study projects suited for BBA, B.Com, BCA, B.Sc, B.Tech, BA, LLB, B.Des, Allied Health, and Polytechnic Diploma students.'
  },
  {
    id: 'MBA / Postgraduate',
    label: 'MBA / Postgraduate & Professional',
    shortLabel: 'MBA / PG',
    note: 'Strategic, research-oriented, decision-support, and system-architecture projects suited for MBA (all specializations), M.Com, M.Sc, MCA, M.Tech, MA, LLM, and CA/CFA.'
  }
];

export const PROJECT_STREAMS: ProjectStreamConfig[] = [
  {
    id: 'it_cs',
    label: 'IT & Computer Science',
    shortLabel: 'IT & CS',
    description: 'BCA, MCA, B.Tech/M.Tech CSE & IT, B.Sc/M.Sc CS/DS/AI, Diploma Computer/IT',
    specializations: [
      'Software & Web Development',
      'Data Science & AI/ML',
      'Cybersecurity & Cloud/Networks',
      'Databases & Mobile Applications'
    ]
  },
  {
    id: 'core_engineering',
    label: 'Core Engineering & Electronics',
    shortLabel: 'Core Engineering',
    description: 'B.E./B.Tech & M.Tech (ECE, EEE, Mechanical, Civil, Robotics, Mechatronics) & Polytechnic Diploma',
    specializations: [
      'Electronics, Embedded & IoT (ECE/EEE)',
      'Mechanical, EV & Robotics',
      'Civil, Environmental & Energy Systems'
    ]
  },
  {
    id: 'commerce_accounting',
    label: 'Commerce & Accounting',
    shortLabel: 'Commerce',
    description: 'B.Com, M.Com, CA, CMA, CS, ACCA, CFA, Taxation & Financial Markets',
    specializations: [
      'Accounting & Financial Statements',
      'Taxation & Auditing',
      'Banking, Markets & Corporate Finance',
      'Commerce Analytics & E-Commerce'
    ]
  },
  {
    id: 'business_management',
    label: 'Business & Management',
    shortLabel: 'Business & Mgmt',
    description: 'BBA (UG) and MBA (PG level) across Finance, Analytics, Marketing, HR, Retail, Operations & Entrepreneurship',
    specializations: [
      'Finance',
      'Business & Data Analytics',
      'Marketing',
      'Human Resource Management (HRM)',
      'Retail Management',
      'Operations & Supply Chain',
      'Entrepreneurship & New Ventures'
    ]
  },
  {
    id: 'science_healthcare',
    label: 'Science, Life Sciences & Healthcare',
    shortLabel: 'Science & Health',
    description: 'B.Sc/M.Sc Sciences, Agriculture, Biotech, MBBS, B.Pharm/M.Pharm, Nursing, Nutrition & Allied Health',
    specializations: [
      'Clinical, Allied Health & Public Health',
      'Biotechnology, Genetics & Microbiology',
      'Pharmacy, Nutrition & Lab Diagnostics',
      'Physical Sciences (Physics, Chemistry & Math)',
      'Agriculture, Environmental & Earth Sciences'
    ]
  },
  {
    id: 'arts_humanities_law',
    label: 'Arts, Humanities, Social Sciences & Law',
    shortLabel: 'Arts & Law',
    description: 'BA, MA, LLB, Integrated LLB, LLM, Literature, Economics, Sociology, Geography, Psychology, Education, Journalism & UX',
    specializations: [
      'Law & Legal Studies',
      'Economics, Public Policy & History',
      'Psychology & Social Research',
      'Journalism, Media & UX Design',
      'Education & Learning Design',
      'Literature, Languages & Humanities Research'
    ]
  }
];

export const VERIFIED_TOOLS: Record<string, ProjectToolItem> = {
  libreoffice_calc: {
    name: 'LibreOffice Calc (Spreadsheet)',
    purpose: 'Build multi-sheet workbooks, financial formulas, pivot tables, and printable charts offline.',
    isFreeOrOpenSource: true,
    accessNote: 'Free open-source desktop office suite (Windows, macOS, Linux).',
    freeAlternative: 'Google Sheets (free in browser with a Google account) or WPS Spreadsheets.',
    verifiedUrl: 'https://www.libreoffice.org/'
  },
  google_sheets: {
    name: 'Google Sheets',
    purpose: 'Create interactive calculation models, pivot dashboards, and collaborative data tables in the browser.',
    isFreeOrOpenSource: true,
    accessNote: 'Free browser-based tool with a standard Google account; works on desktop and mobile.',
    freeAlternative: 'LibreOffice Calc (offline open-source spreadsheet).',
    verifiedUrl: 'https://docs.google.com/'
  },
  google_docs_writer: {
    name: 'Google Docs / Microsoft Word / LibreOffice Writer',
    purpose: 'Draft structured reports, literary analyses, executive summaries, case briefs, and properly formatted citations.',
    isFreeOrOpenSource: true,
    accessNote: 'Available free in browser (Google Docs / Word Web) or offline (LibreOffice Writer).',
    freeAlternative: 'Markdown editor in VS Code or plain-text structured notes.',
    verifiedUrl: 'https://docs.google.com/'
  },
  google_forms: {
    name: 'Google Forms / Microsoft Forms (Anonymous Survey Mode)',
    purpose: 'Collect optional, anonymous questionnaire responses without recording email addresses or names.',
    isFreeOrOpenSource: true,
    accessNote: 'Free browser tool; disable "Collect email addresses" or personal-info fields to keep responses anonymous.',
    freeAlternative: 'Paper tally sheets digitized manually into LibreOffice Calc.',
    verifiedUrl: 'https://docs.google.com/'
  },
  vscode: {
    name: 'Visual Studio Code (VS Code)',
    purpose: 'Write, debug, and organize application code, SQL scripts, and technical README documentation.',
    isFreeOrOpenSource: true,
    accessNote: 'Free code editor available for Windows, macOS, and Linux.',
    freeAlternative: 'Browser-based code sandboxes or plain text editor with terminal.',
    verifiedUrl: 'https://code.visualstudio.com/'
  },
  python_colab: {
    name: 'Python / Jupyter Notebook / Google Colab',
    purpose: 'Run data analysis, statistical tests, simulations, or ML experiments directly in reproducible notebooks.',
    isFreeOrOpenSource: true,
    accessNote: 'Python and Jupyter are open-source; Google Colab provides a free browser notebook runtime (session limits apply).',
    freeAlternative: 'Local JupyterLab / Python installation.',
    verifiedUrl: 'https://colab.research.google.com/'
  },
  python_local: {
    name: 'Python 3 + Standard Libraries',
    purpose: 'Develop CLI utilities, APIs, engineering calculators, and reproducible analysis scripts.',
    isFreeOrOpenSource: true,
    accessNote: 'Free open-source programming language from python.org.',
    freeAlternative: 'Google Colab in the browser for script execution.',
    verifiedUrl: 'https://www.python.org/'
  },
  sqlite: {
    name: 'SQLite / DB Browser for SQLite',
    purpose: 'Design relational tables, enforce foreign keys, and benchmark SQL queries locally without server setup.',
    isFreeOrOpenSource: true,
    accessNote: 'Public-domain embedded SQL engine; runs cleanly on low-spec laptops.',
    freeAlternative: 'PostgreSQL locally or online SQL fiddle tools.',
    verifiedUrl: 'https://sqlite.org/'
  },
  postgresql: {
    name: 'PostgreSQL',
    purpose: 'Test production-style schemas, EXPLAIN ANALYZE query plans, indexes, and analytical SQL views.',
    isFreeOrOpenSource: true,
    accessNote: 'Free open-source relational database system.',
    freeAlternative: 'SQLite with EXPLAIN QUERY PLAN for lightweight local testing.',
    verifiedUrl: 'https://www.postgresql.org/'
  },
  figma: {
    name: 'Figma (Starter Plan)',
    purpose: 'Create low/high-fidelity wireframes, user flows, planograms, and clickable UI prototypes.',
    isFreeOrOpenSource: false,
    accessNote: 'Offers a free Starter plan in browser for individual student wireframes and prototypes.',
    freeAlternative: 'Penpot (open-source browser design tool) or paper-and-pencil wireframes.',
    verifiedUrl: 'https://www.figma.com/'
  },
  wokwi: {
    name: 'Wokwi / Tinkercad Circuits',
    purpose: 'Simulate microcontrollers, LEDs, temperature sensors, and digital logic safely in the browser.',
    isFreeOrOpenSource: false,
    accessNote: 'Browser-based electronics simulators with free student/tier access for standard components.',
    freeAlternative: 'Logisim-evolution (open-source digital logic simulator) or Tinkercad.',
    verifiedUrl: 'https://wokwi.com/'
  },
  tinkercad: {
    name: 'Tinkercad 3D / Circuits',
    purpose: 'Model beginner 3D CAD parts or simulate basic electrical/Arduino circuits in a browser.',
    isFreeOrOpenSource: false,
    accessNote: 'Free browser-based Autodesk educational tool (account required).',
    freeAlternative: 'FreeCAD (open-source desktop CAD) or Onshape Free educational account.',
    verifiedUrl: 'https://www.tinkercad.com/'
  },
  ncbi: {
    name: 'NCBI GenBank / BLAST',
    purpose: 'Inspect public reference DNA/protein sequences and run sequence similarity alignments.',
    isFreeOrOpenSource: true,
    accessNote: 'Publicly accessible U.S. National Library of Medicine bioinformatics portal.',
    freeAlternative: 'Public educational FASTA examples in a text editor + Python string comparison.',
    verifiedUrl: 'https://www.ncbi.nlm.nih.gov/'
  },
  indian_kanoon: {
    name: 'Indian Kanoon / Official Court Portals',
    purpose: 'Look up publicly published judgments and statutory text for academic legal reading.',
    isFreeOrOpenSource: true,
    accessNote: 'Publicly searchable legal database; always verify final text against official court/gazette releases.',
    freeAlternative: 'Official Supreme Court / Ministry of Law public PDF portals.',
    verifiedUrl: 'https://indiankanoon.org/'
  },
  data_gov_in: {
    name: 'Open Government Data (data.gov.in)',
    purpose: 'Download verified public datasets (health, agriculture, demographics, civic budgets) for analysis.',
    isFreeOrOpenSource: true,
    accessNote: 'Official Indian open government data portal (availability varies by dataset).',
    freeAlternative: 'Create a clearly documented simulated CSV dataset in LibreOffice Calc.',
    verifiedUrl: 'https://data.gov.in/'
  },
  rbi_sebi: {
    name: 'RBI / SEBI Public Reports',
    purpose: 'Access official banking statistics, monetary policy notes, and public capital market circulars.',
    isFreeOrOpenSource: true,
    accessNote: 'Official public regulatory websites for educational finance and commerce research.',
    freeAlternative: 'Public annual reports on company investor-relations pages or simulated statements.',
    verifiedUrl: 'https://www.rbi.org.in/'
  },
  audacity: {
    name: 'Audacity',
    purpose: 'Record, trim, normalize volume, and export clean podcast or oral-history audio files.',
    isFreeOrOpenSource: true,
    accessNote: 'Free open-source audio editor for desktop.',
    freeAlternative: 'Built-in voice recorder app + written interview transcript.',
    verifiedUrl: 'https://www.audacityteam.org/'
  },
  zotero: {
    name: 'Zotero / Citation Checklist',
    purpose: 'Organize academic references, URLs, and APA/MLA/IEEE bibliography entries cleanly.',
    isFreeOrOpenSource: true,
    accessNote: 'Free open-source reference manager.',
    freeAlternative: 'Manual bibliography table in Google Docs / LibreOffice Writer.',
    verifiedUrl: 'https://www.zotero.org/'
  },
  draw_diagrams: {
    name: 'Diagrams.net (draw.io)',
    purpose: 'Draw system architecture diagrams, ERDs, process flowcharts, and value-stream maps.',
    isFreeOrOpenSource: true,
    accessNote: 'Free browser and desktop diagramming tool (no login required).',
    freeAlternative: 'Hand-drawn neat flowchart photographed or Google Drawings.'
  },
  looker_or_charts: {
    name: 'Spreadsheet Pivot Charts / Power BI Desktop / Looker Studio',
    purpose: 'Turn cleaned KPI tables and PivotTables into interactive visual dashboards with filters and trend charts.',
    isFreeOrOpenSource: true,
    accessNote: 'Google Sheets & Looker Studio run free in the browser; Power BI Desktop is free on Windows.',
    freeAlternative: 'LibreOffice Calc PivotTables & Charts or Python Matplotlib exports.'
  },
  google_ai_studio: {
    name: 'Google AI Studio / Guided AI Prototyping',
    purpose: 'Prototype beginner web tools or structured text/document helpers via clear briefs, then inspect and test every output.',
    isFreeOrOpenSource: false,
    accessNote: 'Free browser workspace with a Google account (subject to free-tier usage limits).',
    freeAlternative: 'Manual prompt testing + VS Code HTML/CSS/JS local prototype.',
    verifiedUrl: 'https://aistudio.google.com/'
  },
  google_scholar: {
    name: 'Google Scholar',
    purpose: 'Search peer-reviewed journal articles, academic theses, books, and citation counts across disciplines.',
    isFreeOrOpenSource: true,
    accessNote: 'Free public academic search engine; check open-access PDF links or institutional library access.',
    freeAlternative: 'Semantic Scholar, DOAJ (Directory of Open Access Journals), or CORE.',
    verifiedUrl: 'https://scholar.google.com/'
  },
  semantic_scholar: {
    name: 'Semantic Scholar',
    purpose: 'Discover peer-reviewed research papers, TL;DR summaries, and citation networks across science, CS, and humanities.',
    isFreeOrOpenSource: true,
    accessNote: 'Free open research discovery portal by Allen Institute for AI.',
    freeAlternative: 'Google Scholar or OpenAlex.',
    verifiedUrl: 'https://www.semanticscholar.org/'
  },
  pubmed: {
    name: 'PubMed (NIH / NLM)',
    purpose: 'Search peer-reviewed biomedical, clinical, nutrition, pharmacy, and agricultural life-sciences abstracts.',
    isFreeOrOpenSource: true,
    accessNote: 'Free public literature archive maintained by the U.S. National Library of Medicine.',
    freeAlternative: 'Europe PMC or PubMed Central (open full-text articles).',
    verifiedUrl: 'https://pubmed.ncbi.nlm.nih.gov/'
  },
  qgis_google_earth: {
    name: 'QGIS / Google Earth',
    purpose: 'Inspect satellite terrain, measure distances/areas, overlay district boundaries, and build thematic spatial maps.',
    isFreeOrOpenSource: true,
    accessNote: 'QGIS is free open-source desktop GIS; Google Earth Web runs free in browser without installation.',
    freeAlternative: 'OpenStreetMap export + traced schematic boundary diagram in Diagrams.net.',
    verifiedUrl: 'https://qgis.org/'
  },
  canva: {
    name: 'Canva (Free Tier / Education)',
    purpose: 'Design clean academic posters, community awareness leaflets, infographics, and readable slide visuals.',
    isFreeOrOpenSource: false,
    accessNote: 'Free tier available in browser (use free elements only); Canva for Education supports eligible schools/universities.',
    freeAlternative: 'Google Slides, LibreOffice Impress, or Figma Starter.',
    verifiedUrl: 'https://www.canva.com/'
  },
  slides_powerpoint: {
    name: 'Google Slides / Microsoft PowerPoint / LibreOffice Impress',
    purpose: 'Create concise viva defense decks, chart walkthroughs, and executive presentation slides.',
    isFreeOrOpenSource: true,
    accessNote: 'Google Slides and LibreOffice Impress are free; PowerPoint Web is free with a Microsoft account.',
    freeAlternative: 'LibreOffice Impress (offline open-source presentation software).',
    verifiedUrl: 'https://docs.google.com/presentation/'
  }
};

export function buildAcademicReportOutline(
  projectTitle: string,
  focusLabel: string,
  applicable = true,
  nonApplicableReason?: string
): ProjectReportSupport {
  if (!applicable) {
    return {
      applicable: false,
      note:
        nonApplicableReason ||
        'This is an applied software/technical build project rather than a traditional thesis report. Use clean technical documentation (README, architecture diagram, setup steps, and test verification log) instead of forcing a formal academic report.'
    };
  }

  return {
    applicable: true,
    note: `Adapt this college-style report outline for "${projectTitle}"—only include sections relevant to your findings and cite every source or simulated assumption clearly.`,
    sections: [
      {
        heading: '1. Title Page & Abstract',
        guidance: `Project title, your name, academic level, specialization (${focusLabel}), sample-project declaration, and a 150-word executive summary of what you analyzed and found.`
      },
      {
        heading: '2. Introduction & Background',
        guidance: 'Introduce the domain context, why the topic matters in real organizations or society, and key terms defined in plain language.'
      },
      {
        heading: '3. Objectives & Research Problem',
        guidance: 'State 2–4 specific, measurable questions your study answers and clearly state the exact problem statement.'
      },
      {
        heading: '4. Scope & Limitations',
        guidance: 'Define the time window, sample size, simulated assumptions, or geographic boundaries so readers know what is—and is not—covered.'
      },
      {
        heading: '5. Methodology & Data Sources',
        guidance: 'Explain step by step how you collected or simulated data, which tools/formulas you used, and list public sources or survey consent rules.'
      },
      {
        heading: '6. Analysis & Interpretation',
        guidance: 'Present tables, charts, ratios, or qualitative themes and explain what the numbers or patterns actually mean—not just raw figures.'
      },
      {
        heading: '7. Findings, Recommendations & Conclusion',
        guidance: 'Summarize top insights backed by your analysis, propose practical next actions, and conclude with personal learning reflections.'
      },
      {
        heading: '8. References & Appendices',
        guidance: 'Cite all public datasets, annual reports, statutes, or textbooks consulted, plus attach survey blanks or calculation sheets if helpful.'
      }
    ]
  };
}

export interface ProjectDraftInput {
  id: string;
  title: string;
  streamId: ProjectStreamId;
  streamLabel: string;
  specialization: string;
  academicLevel: ProjectAcademicLevel;
  applicableLevels?: ProjectAcademicLevel[];
  level: 'Beginner' | 'Intermediate' | 'Capstone';
  projectFormat: string;
  estimatedDuration: string;
  projectOverview?: string;
  problemStatement: string;
  fieldRelevance: string;
  targetUsers?: string[];
  objectives?: string[];
  requirements?: string[];
  scopeBoundary?: {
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
  testingAndVerification?: string[];
  commonMistakes?: string[];
  limitations?: string[];
  deliverables: string[];
  evaluationChecklist: ProjectChecklistCriterion[];
  presentationAndPortfolioGuidance: string[];
  advancedExtension: string;
  reportApplicable?: boolean;
  reportNonApplicableReason?: string;
  skillsPracticed: string[];
  techStack: string[];
  expectedOutput: string;
  aiIntegrationNote: string;
}

function buildDefaultTargetUsers(input: ProjectDraftInput): string[] {
  const spec = input.specialization;
  if (input.streamId === 'it_cs') {
    return [
      `Students, faculty, or everyday users needing a reliable ${input.projectFormat.toLowerCase()} for ${spec}`,
      `Peer developers or reviewers evaluating your ${input.techStack[0] || 'technical'} implementation`
    ];
  }
  if (input.streamId === 'core_engineering') {
    return [
      `Engineering students and lab instructors exploring ${spec} models safely`,
      `Technical project evaluators reviewing design sizing, simulation assumptions, and test logs`
    ];
  }
  if (input.streamId === 'commerce_accounting') {
    return [
      `Small business operators, finance learners, or audit reviewers studying ${spec}`,
      `Academic evaluators checking formula integrity, citations, and reconciliation accuracy`
    ];
  }
  if (input.streamId === 'business_management') {
    return [
      `${input.academicLevel === 'MBA / Postgraduate' ? 'Business decision-makers, managers, and strategy reviewers' : 'Team leads, business analysts, and BBA peers'} in ${spec}`,
      `Case-study evaluators verifying KPI definitions, assumptions, and practical recommendations`
    ];
  }
  if (input.streamId === 'science_healthcare') {
    return [
      `Students, educators, and community learners studying ${spec} within safe educational boundaries`,
      `Academic reviewers checking data hygiene, safety disclaimers, and reproducibility`
    ];
  }
  return [
    `Students, researchers, and everyday readers seeking clear, evidence-backed analysis in ${spec}`,
    `Reviewers verifying source provenance, ethics compliance, and structured conclusions`
  ];
}

function buildEnrichedSteps(input: ProjectDraftInput): ProjectStepItem[] {
  const totalSteps = input.stepByStepInstructions.length;
  return input.stepByStepInstructions.map((step, idx) => {
    const deliverableHint = input.deliverables[Math.min(idx, Math.max(0, input.deliverables.length - 1))] || input.expectedOutput;
    const criterionHint = input.evaluationChecklist[Math.min(idx, Math.max(0, input.evaluationChecklist.length - 1))];
    const prevStage = idx > 0 ? input.stepByStepInstructions[idx - 1].stageTitle : 'project brief';

    const whyItMatters =
      step.whyItMatters ||
      (idx === 0
        ? `Establishes the foundation for "${input.title}" before building later stages—preventing rework and unclear assumptions.`
        : idx === totalSteps - 1
        ? `Validates accuracy, checks against "${criterionHint?.criterion || 'quality standards'}", and packages your final work for review.`
        : `Builds directly on "${prevStage}" so the ${input.projectFormat.toLowerCase()} works reliably and meets "${criterionHint?.criterion || input.specialization}".`);

    const howToComplete =
      step.howToComplete ||
      `Open ${step.toolUsed}, review the inputs required for "${step.stageTitle}", complete the task in small verifiable increments (${step.instruction}), and save a dated checkpoint.`;

    const expectedOutput =
      step.expectedOutput ||
      (idx === totalSteps - 1
        ? `Completed final artifact aligned with: ${deliverableHint}`
        : `Completed "${step.stageTitle}" artifact inside ${step.toolUsed} contributing directly toward ${deliverableHint}.`);

    const howToVerify =
      step.howToVerify ||
      (criterionHint
        ? `Verify against "${criterionHint.criterion}": ${criterionHint.checkDetail}`
        : `Re-check inputs, outputs, and source notes for "${step.stageTitle}" with at least 2 test cases before moving to the next step.`);

    return {
      ...step,
      whyItMatters,
      howToComplete,
      expectedOutput,
      howToVerify
    };
  });
}

function buildEnrichedMilestones(input: ProjectDraftInput): ProjectMilestoneItem[] {
  return input.milestonesPlan.map((m, idx) => {
    const targetDeliverable =
      input.deliverables[Math.min(idx, Math.max(0, input.deliverables.length - 1))] || input.expectedOutput;
    const targetCheck =
      input.evaluationChecklist[Math.min(idx, Math.max(0, input.evaluationChecklist.length - 1))];
    return {
      ...m,
      expectedOutput:
        m.expectedOutput || `${m.milestoneTitle} draft/artifact contributing to: ${targetDeliverable}`,
      verificationCheck:
        m.verificationCheck ||
        (targetCheck
          ? `Check "${targetCheck.criterion}": ${targetCheck.checkDetail}`
          : `Confirm all "${m.milestoneTitle}" items are saved, tested, and documented cleanly.`)
    };
  });
}

export function createProject(input: ProjectDraftInput): IndustryProject {
  const reportApplicable = input.reportApplicable ?? true;
  const enrichedSteps = buildEnrichedSteps(input);
  const enrichedMilestones = buildEnrichedMilestones(input);

  const defaultObjectives = [
    ...input.learningOutcomes,
    `Produce ${input.expectedOutput.charAt(0).toLowerCase() + input.expectedOutput.slice(1)}`
  ];

  const defaultRequirements = [
    `Tools & Environment: ${input.toolsAndMaterials.map((t) => t.name).join(', ')}`,
    `Data & Sources: ${input.dataAndSourcesGuidance}`,
    `Deliverables Required: ${input.deliverables.join('; ')}`
  ];

  const defaultScopeBoundary = {
    inScope: [
      `Core ${input.projectFormat.toLowerCase()} deliverables for ${input.specialization} (${input.estimatedDuration})`,
      ...input.deliverables.slice(0, 2)
    ],
    outOfScope: [
      'Unverified live production claims, proprietary/private data collection, or paid enterprise integrations',
      `Advanced extensions beyond Version 1 (save for later iteration: ${input.advancedExtension})`
    ]
  };

  const defaultTestingAndVerification = [
    ...input.evaluationChecklist.map((c) => `${c.criterion} (${c.weightLabel}): ${c.checkDetail}`),
    `Verify compliance with safety & ethics boundary: ${input.safetyAndEthicsNote}`
  ];

  const defaultCommonMistakes = [
    `Skipping validation on "${input.evaluationChecklist[0]?.criterion || 'core inputs'}" before moving to the final deliverable.`,
    `Mixing simulated/illustrative assumptions with real-world facts without labeling sources (${input.dataAndSourcesGuidance.slice(0, 120)}...).`,
    `Accepting AI-generated text, formulas, or code without running manual checks or explaining how it works.`
  ];

  const defaultLimitations = [
    `Built as an independent ${input.academicLevel} sample project (${input.estimatedDuration}) using safe public or simulated inputs rather than live organizational systems.`,
    input.safetyAndEthicsNote
  ];

  return {
    id: input.id,
    title: input.title,
    streamId: input.streamId,
    streamLabel: input.streamLabel,
    specialization: input.specialization,
    domain: `${input.streamLabel} / ${input.specialization}`,
    academicLevel: input.academicLevel,
    applicableLevels: input.applicableLevels ?? [input.academicLevel],
    level: input.level,
    projectFormat: input.projectFormat,
    estimatedDuration: input.estimatedDuration,
    sampleDisclaimer: SAMPLE_PROJECT_DISCLAIMER,
    projectOverview:
      input.projectOverview ||
      `${input.title} is a ${input.academicLevel} ${input.projectFormat.toLowerCase()} in ${input.specialization} (${input.estimatedDuration}). ${input.fieldRelevance}`,
    problemStatement: input.problemStatement,
    fieldRelevance: input.fieldRelevance,
    targetUsers: input.targetUsers ?? buildDefaultTargetUsers(input),
    objectives: input.objectives ?? defaultObjectives,
    requirements: input.requirements ?? defaultRequirements,
    scopeBoundary: input.scopeBoundary ?? defaultScopeBoundary,
    learningOutcomes: input.learningOutcomes,
    prerequisites: input.prerequisites,
    toolsAndMaterials: input.toolsAndMaterials,
    dataAndSourcesGuidance: input.dataAndSourcesGuidance,
    safetyAndEthicsNote: input.safetyAndEthicsNote,
    workflowGuide: input.workflowGuide,
    stepByStepInstructions: enrichedSteps,
    milestonesPlan: enrichedMilestones,
    testingAndVerification: input.testingAndVerification ?? defaultTestingAndVerification,
    commonMistakes: input.commonMistakes ?? defaultCommonMistakes,
    limitations: input.limitations ?? defaultLimitations,
    deliverables: input.deliverables,
    evaluationChecklist: input.evaluationChecklist,
    presentationAndPortfolioGuidance: input.presentationAndPortfolioGuidance,
    advancedExtension: input.advancedExtension,
    academicReportOutline: buildAcademicReportOutline(
      input.title,
      input.specialization,
      reportApplicable,
      input.reportNonApplicableReason
    ),
    skillsPracticed: input.skillsPracticed,
    techStack: input.techStack,
    expectedOutput: input.expectedOutput,
    aiIntegrationNote: input.aiIntegrationNote
  };
}

export interface ProfileProjectMatch {
  isEligible: boolean;
  ineligibilityReason?: string;
  streamId: ProjectStreamId | 'All';
  specialization: string | 'All';
  academicLevel: ProjectAcademicLevel | 'All';
  matchedLabel: string;
}

export function resolveProjectFiltersFromProfile(profile?: StudentProfile | null): ProfileProjectMatch {
  if (!profile) {
    return {
      isEligible: true,
      streamId: 'All',
      specialization: 'All',
      academicLevel: 'All',
      matchedLabel: ''
    };
  }

  const levelRaw = (profile.educationLevel || '').toLowerCase();
  const degreeRaw = `${profile.classOrDegree || ''} ${profile.course || ''}`.toLowerCase();
  const branchRaw = `${profile.branchOrCombination || ''} ${profile.streamOrGroup || ''}`.toLowerCase();
  const specRaw = `${profile.specialization || ''} ${profile.lawSpecialization || ''} ${profile.careerGoals || ''}`.toLowerCase();
  const combined = `${levelRaw} ${degreeRaw} ${branchRaw} ${specRaw}`.toLowerCase();

  // Hands-On Projects are strictly for Degree / Undergraduate (+ Diploma) and MBA / Postgraduate (+ Professional) students.
  // Intermediate (Class 11–12) and Class 10 profiles are NOT eligible for Hands-On Projects.
  if (
    levelRaw.includes('intermediate') ||
    levelRaw.includes('class 10') ||
    levelRaw.includes('secondary') ||
    /\b(10th|11th|12th|class 10|class 11|class 12)\b/i.test(levelRaw)
  ) {
    return {
      isEligible: false,
      ineligibilityReason:
        'Hands-On Projects are designed specifically for Degree / Undergraduate, Diploma, and MBA / Postgraduate & Professional students. Intermediate and Class 10 students can explore Courses, Assessments, Roadmaps, and Study Planet—and update their profile anytime when moving to college or degree studies.',
      streamId: 'All',
      specialization: 'All',
      academicLevel: 'Undergraduate',
      matchedLabel: ''
    };
  }

  // 1. Resolve Academic Level (treat MBA strictly as MBA / Postgraduate academic level, NOT a stream)
  let academicLevel: ProjectAcademicLevel = 'Undergraduate';
  if (
    levelRaw.includes('postgraduate') ||
    /\bmba\b|\bm\.tech\b|\bm\.e\b|\bm\.sc\b|\bm\.com\b|\bmca\b|\bm\.a\b|\bllm\b|\bm\.pharm\b|\bm\.des\b|\bmph\b|\bmpt\b|\bmha\b|\bcfa\b/i.test(
      degreeRaw + ' ' + specRaw
    )
  ) {
    academicLevel = 'MBA / Postgraduate';
  }

  // 2. Resolve Stream & Specialization (strict priority order to prevent mis-mapping)

  // Check Law, Integrated Law & Legal Studies BEFORE BBA/BCom/BSc/BA checks
  if (
    /\bll\.?b\b|\bllm\b|law|legal|advocacy|arbitration|constitutional|corporate.*law|cyber.*law|ipr|jurisprudence/i.test(
      degreeRaw + ' ' + branchRaw + ' ' + specRaw
    )
  ) {
    return {
      isEligible: true,
      streamId: 'arts_humanities_law',
      specialization: 'Law & Legal Studies',
      academicLevel,
      matchedLabel: `Arts, Humanities & Law • ${academicLevel} • Law & Legal Studies`
    };
  }

  // Check Business & Management (BBA / MBA — MBA is academic level, not stream)
  if (
    /\bbba\b|\bmba\b|business administration|management diploma|hospital administration|healthcare management|entrepreneurship/i.test(
      combined
    )
  ) {
    let specialization: string = 'All';
    if (/entrepreneur|family business|venture/i.test(specRaw)) specialization = 'Entrepreneurship & New Ventures';
    else if (/financ|investment|banking|fintech/i.test(specRaw)) specialization = 'Finance';
    else if (/analytic|business intelligence|artificial intelligence|systems management|information technology|data/i.test(specRaw))
      specialization = 'Business & Data Analytics';
    else if (/market|brand|digital marketing/i.test(specRaw)) specialization = 'Marketing';
    else if (/human resource|\bhrm\b|\bhr\b/i.test(specRaw)) specialization = 'Human Resource Management (HRM)';
    else if (/retail|merchandising/i.test(specRaw)) specialization = 'Retail Management';
    else if (/operation|supply chain|logistics|project management|healthcare management|hospital administration|rural|agribusiness/i.test(specRaw))
      specialization = 'Operations & Supply Chain';

    return {
      isEligible: true,
      streamId: 'business_management',
      specialization,
      academicLevel,
      matchedLabel: `Business & Management • ${academicLevel}${specialization !== 'All' ? ` • ${specialization}` : ''}`
    };
  }

  // Check Commerce & Accounting (B.Com / M.Com / CA / CMA / CS / ACCA)
  if (
    /b\.?com|m\.?com|commerce|account|tax|audit|chartered|\bcma\b|\bacca\b/i.test(combined)
  ) {
    let specialization: string = 'All';
    if (/tax|audit|gst|governance/i.test(specRaw)) specialization = 'Taxation & Auditing';
    else if (/bank|market|finance|investment/i.test(specRaw)) specialization = 'Banking, Markets & Corporate Finance';
    else if (/computer|e-commerce|ecommerce|analytic|fintech/i.test(specRaw + ' ' + branchRaw))
      specialization = 'Commerce Analytics & E-Commerce';
    else if (/account|general|honours|professional/i.test(specRaw)) specialization = 'Accounting & Financial Statements';

    return {
      isEligible: true,
      streamId: 'commerce_accounting',
      specialization,
      academicLevel,
      matchedLabel: `Commerce & Accounting • ${academicLevel}${specialization !== 'All' ? ` • ${specialization}` : ''}`
    };
  }

  // Check IT & Computer Science BEFORE Science/Healthcare so B.Sc. Computer Science / MPCS / MSCS / MSDS map to IT & CS
  if (
    /\bbca\b|\bmca\b|\bcse\b|computer science|information technology|computer applications|software|web development|mobile application|data science|data computing|artificial intelligence|machine learning|cyber|cloud|blockchain|msds|mscs|mpcs|msdc|mecs|mcde|information systems/i.test(
      combined
    )
  ) {
    let specialization: string = 'All';
    const itSpecTarget = `${specRaw} ${branchRaw}`;
    if (/ai|artificial|machine learning|data science|data computing|msds|analytics|statistics.*computer/i.test(itSpecTarget))
      specialization = 'Data Science & AI/ML';
    else if (/cyber|security|cloud|network|devops/i.test(itSpecTarget))
      specialization = 'Cybersecurity & Cloud/Networks';
    else if (/database|mobile|sql|app/i.test(itSpecTarget))
      specialization = 'Databases & Mobile Applications';
    else if (/software|web|full-stack|computer|general|bca|mca|mscs|mpcs/i.test(`${itSpecTarget} ${degreeRaw}`))
      specialization = 'Software & Web Development';

    return {
      isEligible: true,
      streamId: 'it_cs',
      specialization,
      academicLevel,
      matchedLabel: `IT & Computer Science • ${academicLevel}${specialization !== 'All' ? ` • ${specialization}` : ''}`
    };
  }

  // Check Arts, Humanities, Literature, Education & Design (BA, MA, B.Ed, M.Ed, BSW, MSW, B.Des, M.Des, UI/UX)
  if (
    /humanities|political|history|sociolog|psycholog|journalism|mass comm|linguistic|philosophy|public admin|social work|\bbsw\b|\bmsw\b|literature|\benglish\b|languages|\bb\.?a\b|\bm\.?a\b|\bb\.des\b|\bm\.des\b|\bb\.ed\b|\bm\.ed\b|education|ui\/ux|ux design/i.test(
      combined
    )
  ) {
    let specialization: string = 'All';
    if (/education|\bb\.ed\b|\bm\.ed\b|teaching|pedagogy/i.test(combined))
      specialization = 'Education & Learning Design';
    else if (/\benglish\b|literature|linguistic|languages|\bhindi\b|regional|philosophy/i.test(combined))
      specialization = 'Literature, Languages & Humanities Research';
    else if (/psycholog|sociolog|social work|\bbsw\b|\bmsw\b|anthropolog|counsel/i.test(combined))
      specialization = 'Psychology & Social Research';
    else if (/journalism|media|design|ux|animation|performing|fine arts/i.test(combined))
      specialization = 'Journalism, Media & UX Design';
    else if (/econom|history|political|public admin|geography|international/i.test(combined))
      specialization = 'Economics, Public Policy & History';

    return {
      isEligible: true,
      streamId: 'arts_humanities_law',
      specialization,
      academicLevel,
      matchedLabel: `Arts, Humanities & Law • ${academicLevel}${specialization !== 'All' ? ` • ${specialization}` : ''}`
    };
  }

  // Check Science, Life Sciences, Agriculture & Healthcare (MBBS, Nursing, Pharmacy, B.Sc Bio/Agri/Geo/Phys/Chem, Allied Health)
  if (
    /mbbs|bds|bams|bhms|nursing|pharm|physio|mlt|imaging|radiol|dialysis|optom|cardiac|respiratory|emergency medical|clinical research|public health|nutrition|dietetics|biotech|microbiolog|biochem|genetic|botany|zoology|biology|forensic|allied health|physics|chemistry|agricult|horticult|sericult|fisheries|environmental science|geolog|geography|b\.?sc|m\.?sc/i.test(
      combined
    )
  ) {
    let specialization: string = 'All';
    if (/agricult|horticult|sericult|fisheries|agronomy|soil|environmental|geolog|geography/i.test(combined))
      specialization = 'Agriculture, Environmental & Earth Sciences';
    else if (/biotech|microbiolog|genetic|bioinfo|botany|zoology|biology|biochem/i.test(combined))
      specialization = 'Biotechnology, Genetics & Microbiology';
    else if (/pharm|nutrition|diet|food|mlt|lab|clinical research|forensic/i.test(combined))
      specialization = 'Pharmacy, Nutrition & Lab Diagnostics';
    else if (/physics|chemistry|math|statistics/i.test(combined))
      specialization = 'Physical Sciences (Physics, Chemistry & Math)';
    else specialization = 'Clinical, Allied Health & Public Health';

    return {
      isEligible: true,
      streamId: 'science_healthcare',
      specialization,
      academicLevel,
      matchedLabel: `Science & Healthcare • ${academicLevel}${specialization !== 'All' ? ` • ${specialization}` : ''}`
    };
  }

  // Check Core Engineering & Electronics (ECE, EEE, Mech, Civil, Robotics, Aerospace, Auto, Polytechnic)
  if (
    /\bece\b|\beee\b|electronics|electrical|mechanical|civil|robotics|mechatron|automob|aerospace|aeronaut|vlsi|embedded|instrumentation|chemical|energy|engineering|polytechnic|architecture/i.test(
      combined
    )
  ) {
    let specialization: string = 'All';
    if (/ece|eee|electronic|electrical|vlsi|embedded|signal|telecom|instrumentation/i.test(combined))
      specialization = 'Electronics, Embedded & IoT (ECE/EEE)';
    else if (/mech|robot|auto|aero|mechatron|production|manufacturing|cad/i.test(combined))
      specialization = 'Mechanical, EV & Robotics';
    else if (/civil|structural|environ|energy|geo|transport|construction|architecture/i.test(combined))
      specialization = 'Civil, Environmental & Energy Systems';

    return {
      isEligible: true,
      streamId: 'core_engineering',
      specialization,
      academicLevel,
      matchedLabel: `Core Engineering & Electronics • ${academicLevel}${specialization !== 'All' ? ` • ${specialization}` : ''}`
    };
  }

  return {
    isEligible: true,
    streamId: 'All',
    specialization: 'All',
    academicLevel,
    matchedLabel: academicLevel
  };
}
