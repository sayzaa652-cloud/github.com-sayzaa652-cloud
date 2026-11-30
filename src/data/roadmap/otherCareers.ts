import { CareerPathwayDefinition, CareerStage, RoadmapSkillNode } from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

interface OtherBlueprint {
  id: string;
  title: string;
  tagline: string;
  educationSystemNote?: string;
  about: CareerPathwayDefinition['about'];
  stages: CareerStage[];
  nodes: RoadmapSkillNode[];
  jobRequirements: CareerPathwayDefinition['jobRequirements'];
  practicalProjects: CareerPathwayDefinition['practicalProjects'];
}

function makeOtherStages(role: string, trackNote: string): CareerStage[] {
  return [
    {
      stageNumber: 1,
      title: 'Stage 1: Conceptual Clarity & Core Literacy',
      subtitle: `Build strong foundational frameworks, inquiry habits, and domain literacy for ${role}`,
      summary: `Understand how professionals in ${role} think, gather evidence, and structure real problems.`,
      educationAdaptation: {
        intermediate: `Connect school subjects (Science, Humanities, Arts, or Math) to real careers and maintain small self-driven notebooks/projects.`,
        undergraduate: `Pair Bachelor’s theory with seminars, lab/field observations, and clean analytical or creative artifacts.`,
        graduate: `Deepen specialist depth (${trackNote}) and compile clear evidence-backed portfolio samples.`
      }
    },
    {
      stageNumber: 2,
      title: 'Stage 2: Domain Methods & Applied Tools',
      subtitle: `Learn the core investigative, creative, quantitative, or operational tools used in ${role}`,
      summary: `Practice the primary methods—experimental design, field research, design tools, media craft, or process systems—on realistic tasks.`,
      educationAdaptation: {
        intermediate: `Complete short guided practical exercises using free tools and reliable primary sources.`,
        undergraduate: `Use coursework labs, internships, or campus clubs to apply professional methods consistently.`,
        graduate: `Demonstrate independent execution using respected industry/academic tools and ethical standards.`
      }
    },
    {
      stageNumber: 3,
      title: 'Stage 3: Synthesis, Evidence & Critique',
      subtitle: 'Turn raw observations, experiments, or drafts into rigorous, audience-ready outputs',
      summary: 'Evaluate quality critically, minimize bias or errors, and connect data/context into coherent decisions.',
      educationAdaptation: {
        intermediate: 'Practice explaining what your experiment, essay, or design achieved and what could be improved.',
        undergraduate: 'Seek mentor/peer critique on drafts, lab reports, or field findings and refine based on feedback.',
        graduate: 'Deliver end-to-end analyses, campaigns, or research briefs calibrated to real stakeholder needs.'
      }
    },
    {
      stageNumber: 4,
      title: 'Stage 4: Portfolio Readiness & Ethical Practice',
      subtitle: 'Package verifiable work samples, clear communication, and long-term career adaptability',
      summary: 'Present practical work samples clearly, understand licensure/higher-study realities honestly, and articulate your value.',
      educationAdaptation: {
        intermediate: 'Curate your strongest 2 projects in a neat folder or simple portfolio document.',
        undergraduate: 'Publish 2 refined portfolio samples and explore summer fellowships, labs, or studio internships.',
        graduate: 'Align portfolio deliverables directly to target roles or competitive Master’s/Ph.D./professional applications.'
      }
    }
  ];
}

const OTHER_BLUEPRINTS: OtherBlueprint[] = [
  {
    id: 'science',
    title: 'Science',
    tagline: 'Apply the scientific method, laboratory precision, quantitative data analysis, and scientific writing across Physics, Chemistry, Biology, or Earth Sciences.',
    educationSystemNote: 'In India, Science tracks span B.Sc/M.Sc (IISERs, NISER, Central Universities), CSIR-NET/GATE, R&D labs (CSIR, ISRO, DRDO, Pharma/Biotech), and scientific communication.',
    about: {
      whatIsIt: 'Applied & Pure Science investigates how physical, chemical, biological, and environmental systems work through controlled observation, reproducible experimentation, and mathematical modeling.',
      whatProfessionalsDo: 'Scientists and Lab Analysts design controlled experiments, calibrate instruments, maintain error-free lab notebooks, analyze experimental uncertainty in Python/Excel, and publish or apply technical findings.',
      dailyResponsibilities: [
        'Run controlled lab assays, spectroscopy/chromatography/microscopy checks, or field sampling cleanly',
        'Maintain reproducible protocols, safety compliance, and precise measurement logs',
        'Analyze experimental data with error bars, curve fitting, and statistical significance tests',
        'Write concise technical lab reports, SOPs, and literature summaries'
      ],
      whereTheyWork: ['Pharma, biotech & chemical R&D labs', 'National institutes (CSIR, ISRO, DRDO, ICAR, ICMR)', 'Environmental & quality-testing labs', 'Universities & industrial materials R&D'],
      relevantIndustries: ['Pharmaceuticals & Biotech', 'Chemicals & Materials', 'Clean Energy & Environment', 'Space & Defense R&D', 'Food & Agri-Science'],
      careerOpportunities: ['Lab Analyst / Quality Control Scientist', 'R&D Chemist / Biologist / Physicist', 'Clinical / Biotech Associate', 'Environmental Scientist', 'Senior Scientist (M.Sc/Ph.D. track)'],
      educationalQualifications: ['B.Sc / M.Sc in Physics, Chemistry, Life Sciences, Biotech, or Environmental Science', 'Ph.D. + CSIR-NET/GATE commonly required for autonomous Principal Investigator roles'],
      thingsToUnderstandBeforeChoosing: [
        'Bench science rewards patience when experiments fail 9 times before working cleanly on the 10th.',
        'Pairing classical lab skills with data analysis (Excel, Statistics, Python) sharply expands job options beyond pure academia.'
      ]
    },
    stages: makeOtherStages('Science', 'M.Sc / CSIR-NET / Lab R&D & QA'),
    nodes: [
      buildSkillNode({
        id: 'sci-method',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Scientific Method, Lab Safety & Measurement Uncertainty',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Designing controlled experiments (independent/dependent/control variables), calibrating equipment, handling significant figures, and recording clean lab notebooks.',
        whyItMatters: 'Without controls and uncertainty bounds, experimental observations cannot be trusted or reproduced.',
        whereUsedInRealWork: 'Every chemistry, biology, physics, and QC lab.',
        whatToLearn: ['Control groups, blind design & confounding factors', 'Random vs systematic error & propagation of uncertainty', 'Good Laboratory Practice (GLP) safety & clean record logs'],
        learningGuidance: [
          {
            heading: '1. Negative Results Are Still Data',
            explanation: 'Never cherry-pick data points to match a textbook number—log anomalies transparently and trace systematic instrument or calibration drift.',
            keyConcepts: ['Controlled variables', 'Systematic vs Random error', 'Good Laboratory Practice']
          }
        ],
        freeResources: [
          { title: 'Khan Academy Science & Experimental Design', provider: 'Khan Academy', url: 'https://www.khanacademy.org/science', resourceType: 'Free Course' },
          ytSearchResource('Experimental Design Measurement Uncertainty & Lab Notebooks', 'scientific method experimental design error analysis uncertainty physics chemistry')
        ],
        practicalActivity: {
          title: 'Design a Controlled Home/Classroom Experiment Protocol',
          steps: ['Formulate a testable hypothesis (e.g., water evaporation or pendulum period vs angle/length).', 'Define controls, 3 trials, and sources of measurement error.'],
          outcome: 'Reproducible lab protocol & error log.'
        },
        handsOnProjectId: 'sci-proj-1',
        jobDescriptionRelevance: 'Core screening topic for Lab QC, R&D Trainee, and M.Sc/IISER interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['sci-stats', 'sci-excel']
      }),
      buildSkillNode({
        id: 'sci-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Lab Logs & Calibration Curves',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Plotting calibration standards, computing dilution concentrations, and logging daily QC checks start in clean spreadsheets.',
        whereUsedInRealWork: 'QC labs, assay dilutions, and experimental summary tables.',
        handsOnProjectId: 'sci-proj-1',
        jobDescriptionRelevance: 'Expected daily skill in QC/QA and industrial science roles.',
        prerequisiteIds: ['sci-method'],
        nextRecommendedIds: ['sci-python']
      }),
      buildSkillNode({
        id: 'sci-stats',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Experimental Statistics & Reproducibility',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'statistics_probability',
        whyItMatters: 'ANOVA, t-tests, standard error, and R² calibration checks tell scientists whether a difference is real or measurement noise.',
        whereUsedInRealWork: 'Clinical assays, material testing, and ecological sampling.',
        handsOnProjectId: 'sci-proj-1',
        jobDescriptionRelevance: 'Mandatory for R&D scientists and quality testing labs.',
        prerequisiteIds: ['sci-method'],
        nextRecommendedIds: ['sci-python']
      }),
      buildSkillNode({
        id: 'sci-python',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Scientific Data Analysis in Python (Pandas & Plotting)',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        templateKey: 'python_data_analysis',
        whyItMatters: 'Modern labs output thousands of sensor, genomic, or spectral rows too complex for manual spreadsheet work.',
        whereUsedInRealWork: 'Bioinformatics, spectroscopy analysis, climate datasets, and automated lab plots.',
        handsOnProjectId: 'sci-proj-2',
        jobDescriptionRelevance: 'Python + data skills dramatically boost pay and versatility for science graduates.',
        prerequisiteIds: ['sci-stats', 'sci-excel'],
        nextRecommendedIds: ['sci-writing']
      }),
      buildSkillNode({
        id: 'sci-writing',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Scientific Writing, Citation Hygiene & Literature Reviews',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Clear IMRaD reports (Introduction, Methods, Results, Discussion) let peers verify and build upon your findings.',
        whereUsedInRealWork: 'Lab reports, regulatory QC dossiers, and journal manuscripts.',
        handsOnProjectId: 'sci-proj-2',
        jobDescriptionRelevance: 'Critical for fellowships, M.Sc/Ph.D. admits, and R&D documentation.',
        prerequisiteIds: ['sci-python'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Controlled experimental design', 'Laboratory safety & GLP records', 'Statistical error analysis', 'Technical scientific reporting'],
      technicalSkills: ['Domain lab techniques (Titration/Spectroscopy/PCR/Physics setups)', 'Applied Statistics & Excel', 'Python data plotting (advantage)'],
      softSkills: ['Patience with repeated trials', 'Strict scientific integrity', 'Clean record-keeping'],
      softwareAndTools: ['Microsoft Excel', 'Python (NumPy/Pandas/Matplotlib) or R', 'Zotero / Mendeley citations'],
      commonResponsibilities: ['Running lab/field tests reliably', 'Calibrating equipment & validating controls', 'Reporting results accurately'],
      typicalWorkTasks: ['Plotting calibration curve linearity and checking sample variance', 'Writing an SOP or IMRaD lab summary'],
      qualificationsNeeded: ['B.Sc/M.Sc in core science discipline; M.Sc/Ph.D. unlocks senior R&D scientist roles'],
      waysToDemonstrateCompetency: ['Clean Python/Excel analysis of an open scientific dataset (weather, genomics, air quality)', 'Structured IMRaD lab report'],
      honestyNote: 'Industrial science roles often distinguish strongly between B.Sc QC/Testing tracks and M.Sc/Ph.D. R&D tracks.'
    },
    practicalProjects: [
      {
        id: 'sci-proj-1',
        title: 'Controlled Experimental Log & Error Analysis Report',
        level: 'Beginner',
        purpose: 'Practice rigorous experimental design, repeated measurement, standard deviation, and error-bar plotting.',
        skillsRequired: ['Experimental controls', 'Excel stats', 'Uncertainty analysis'],
        instructions: 'Design a simple repeatable physical/chemical/environmental test, collect 15+ measurements across 3 conditions, and write a full IMRaD summary.',
        stepsToComplete: ['Write clear hypothesis and control variables.', 'Collect multi-trial data in Excel.', 'Plot mean ± standard deviation and discuss systematic errors.'],
        toolsRequired: ['Microsoft Excel', 'Word/Docs'],
        whatYouWillLearn: ['Quantifying experimental uncertainty honestly'],
        whatYouCanDemonstrate: 'Disciplined scientific habits.'
      },
      {
        id: 'sci-proj-2',
        title: 'Public Environmental or Biomedical Dataset Analysis in Python',
        level: 'Intermediate',
        purpose: 'Apply reproducible scientific Python + statistical comparison to real open-access data (e.g., CPCB air quality or NASA climate logs).',
        skillsRequired: ['Pandas/Matplotlib', 'Hypothesis tests', 'Scientific writing'],
        instructions: 'Clean a multi-year public scientific CSV, test one seasonal or regional hypothesis statistically, and publish figures with IMRaD interpretation.',
        stepsToComplete: ['Download verified open science data.', 'Clean missing sensor flags and visualize error bounds.', 'Publish reproducible notebook + 2-page IMRaD summary.'],
        toolsRequired: ['Python (Colab/Jupyter)', 'GitHub'],
        whatYouWillLearn: ['Computational science reproducibility'],
        whatYouCanDemonstrate: 'Modern data-fluent Scientist readiness.'
      }
    ]
  },

  {
    id: 'research',
    title: 'Research',
    tagline: 'Frame original questions, evaluate peer-reviewed literature critically, design ethical studies, and produce rigorous quantitative or qualitative evidence.',
    about: {
      whatIsIt: 'Research spans academic, policy, market, clinical, and UX inquiry—systematically investigating complex questions using verified methods so decisions rest on solid evidence rather than guesswork.',
      whatProfessionalsDo: 'Researchers conduct systematic literature reviews, design unbiased surveys or experiments, analyze qualitative interviews or statistical models, uphold ethics/consent standards, and publish clear policy or academic reports.',
      dailyResponsibilities: [
        'Search academic/policy databases (Google Scholar, PubMed, JSTOR) and synthesize literature gaps',
        'Design research protocols, survey instruments, or qualitative interview guides with IRB/ethics safeguards',
        'Clean and analyze quantitative datasets (R/Python/Excel) or code qualitative transcripts rigorously',
        'Draft structured peer-reviewed papers, policy briefs, or grant proposals with verified citations'
      ],
      whereTheyWork: ['Universities & Think Tanks / Policy Institutes', 'Corporate R&D & User/Market Research teams', 'Clinical & Public Health Research organizations', 'NGOs & International Development agencies'],
      relevantIndustries: ['Public Policy & Economics', 'Higher Education & Think Tanks', 'Healthcare & Clinical Trials', 'Market & User Research', 'Technology R&D'],
      careerOpportunities: ['Research Assistant / Associate', 'Policy / Think-Tank Analyst', 'Clinical Research Coordinator', 'Market / Qualitative Researcher', 'Doctoral Fellow / Principal Investigator'],
      educationalQualifications: ['Bachelor’s/Master’s degree in target domain + strong methods portfolio', 'Ph.D. / NET / Fellowship tracks for autonomous academic & lead think-tank careers'],
      thingsToUnderstandBeforeChoosing: [
        'Good research requires tolerating ambiguity and proving yourself wrong—never torture data to confirm a pre-decided opinion.',
        'Early research assistantships often involve patient data cleaning, coding transcripts, and formatting citations before leading big studies.'
      ]
    },
    stages: makeOtherStages('Research', 'Research Methodology + Stats/Qual Coding + Publications'),
    nodes: [
      buildSkillNode({
        id: 'res-lit-design',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Research Question Framing & Systematic Literature Review',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Narrowing broad topics into falsifiable research questions, evaluating study quality (sample size, bias, peer review), and organizing citations via Zotero.',
        whyItMatters: 'Every credible study begins by understanding what prior evidence already established and where gaps remain.',
        whereUsedInRealWork: 'Policy briefs, thesis proposals, and grant applications.',
        whatToLearn: ['Formulating sharp, answerable research questions (PICO / Finer criteria)', 'Evaluating study bias, confounding, and predatory journals', 'Citation management with Zotero'],
        learningGuidance: [
          {
            heading: '1. Read Primary Studies, Not Just News Headlines',
            explanation: 'Media summaries frequently exaggerate small correlational papers—check the actual sample size, control group, and limitations section.',
            keyConcepts: ['Falsifiable questions', 'Peer-review quality', 'Zotero citations']
          }
        ],
        freeResources: [
          { title: 'Zotero Citation Manager & Docs', provider: 'Zotero', url: 'https://www.zotero.org/', resourceType: 'Official Docs' },
          ytSearchResource('How to Conduct a Literature Review & Frame Research Questions', 'systematic literature review how to read research paper Zotero tutorial')
        ],
        practicalActivity: {
          title: 'Build an Annotated Bibliography of 8 Peer-Reviewed Papers',
          steps: ['Pick one focused question.', 'Summarize method, sample, main finding, and 1 limitation across 8 credible papers using Zotero.'],
          outcome: 'Structured literature synthesis matrix.'
        },
        handsOnProjectId: 'res-proj-1',
        jobDescriptionRelevance: 'Screened directly in Research Assistant, Think-Tank, and Master’s interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['res-methods', 'res-stats']
      }),
      buildSkillNode({
        id: 'res-methods',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Qualitative & Survey Design + Research Ethics',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Writing neutral non-leading survey questions, designing semi-structured interview guides, thematic coding, and enforcing informed consent & anonymization.',
        whyItMatters: 'Leading survey phrasing ("Don’t you agree traffic is terrible?") invalidates months of fieldwork.',
        whereUsedInRealWork: 'Field surveys, policy evaluations, and qualitative social/UX studies.',
        whatToLearn: ['Avoiding leading/double-barreled survey questions', 'Informed consent, privacy & participant anonymization', 'Thematic coding of qualitative interview notes'],
        learningGuidance: [
          {
            heading: '1. Protect Participant Privacy Always',
            explanation: 'Strip names and identifying combinations cleanly from raw field files before analysis or sharing.',
            keyConcepts: ['Instrument bias', 'Informed consent', 'Thematic coding']
          }
        ],
        freeResources: [
          { title: 'Pew Research Survey Methodology Guides', provider: 'Pew Research Center', url: 'https://www.pewresearch.org/methods/', resourceType: 'Guide' },
          ytSearchResource('Qualitative Research Thematic Analysis & Survey Design', 'qualitative research thematic analysis survey design research ethics')
        ],
        practicalActivity: {
          title: 'Pilot-Test a 10-Question Neutral Survey',
          steps: ['Draft a short study-habit survey avoiding leading wording.', 'Pilot with 5 peers to catch confusing questions and revise cleanly.'],
          outcome: 'Validated survey instrument + ethics checklist.'
        },
        handsOnProjectId: 'res-proj-1',
        jobDescriptionRelevance: 'Core for Policy, Development, Market, and Academic Research Associates.',
        prerequisiteIds: ['res-lit-design'],
        nextRecommendedIds: ['res-synthesis']
      }),
      buildSkillNode({
        id: 'res-stats',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Quantitative Methods & Statistical Inference',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'statistics_probability',
        whyItMatters: 'Understanding sampling error, regression controls, and p-value misuse keeps empirical claims honest.',
        whereUsedInRealWork: 'Impact evaluations, econometrics, biostatistics, and survey weighting.',
        handsOnProjectId: 'res-proj-2',
        jobDescriptionRelevance: 'Essential quantitative filter for Research Analyst openings.',
        prerequisiteIds: ['res-lit-design'],
        nextRecommendedIds: ['res-synthesis']
      }),
      buildSkillNode({
        id: 'res-synthesis',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Data Analysis & Reproducible Workflows (Excel / Python)',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        templateKey: 'python_data_analysis',
        whyItMatters: 'Scripted reproducible cleaning lets any peer verify every table and figure from raw data.',
        whereUsedInRealWork: 'Empirical manuscripts and think-tank datasets.',
        handsOnProjectId: 'res-proj-2',
        jobDescriptionRelevance: 'R/Python/Stata reproducibility is heavily sought in modern research teams.',
        prerequisiteIds: ['res-methods', 'res-stats'],
        nextRecommendedIds: ['res-writing']
      }),
      buildSkillNode({
        id: 'res-writing',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Policy Briefs, Academic Writing & Visual Evidence',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Dense jargon hides findings; clear policy briefs and structured papers turn rigorous research into real-world impact.',
        whereUsedInRealWork: 'Working papers, executive policy memos, and seminar defenses.',
        handsOnProjectId: 'res-proj-2',
        jobDescriptionRelevance: 'Writing samples are virtually always required when applying for research roles.',
        prerequisiteIds: ['res-synthesis'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Literature synthesis', 'Quantitative & qualitative study design', 'Statistical & thematic analysis', 'Clear evidence-based writing'],
      technicalSkills: ['Research design & sampling ethics', 'Applied Statistics', 'Python / R / Excel analysis', 'Zotero & academic writing'],
      softSkills: ['Intellectual honesty about limitations', 'Patience with messy sources', 'Clear non-jargon synthesis'],
      softwareAndTools: ['Zotero', 'Python / R / Excel', 'Google Forms / KoboToolbox / Qualtrics', 'Docs / LaTeX'],
      commonResponsibilities: ['Conducting literature reviews & field surveys', 'Cleaning & analyzing empirical data', 'Drafting reports & policy briefs'],
      typicalWorkTasks: ['Coding 15 anonymized interview transcripts into clear themes', 'Running regression/group comparisons and documenting limitations'],
      qualificationsNeeded: ['Bachelor’s/Master’s degree + strong writing sample & quantitative/qualitative methods proof'],
      waysToDemonstrateCompetency: ['Original 4-page Literature + Empirical Policy Brief with open data scripts', 'Annotated bibliography + validated survey report'],
      honestyNote: 'Research fellowships and assistantships value intellectual precision and clean writing samples far above inflated claims.'
    },
    practicalProjects: [
      {
        id: 'res-proj-1',
        title: 'Annotated Literature Matrix & Neutral Survey Pilot',
        level: 'Beginner',
        purpose: 'Build strong secondary synthesis and primary unbiased data-collection habits.',
        skillsRequired: ['Literature critique', 'Zotero citations', 'Survey ethics'],
        instructions: 'Review 8 credible papers on an education/health/economic question, identify one gap, and design a consented, non-leading pilot survey.',
        stepsToComplete: ['Synthesize 8 papers in a structured matrix.', 'Draft & pilot-test a 10-question survey.', 'Document revisions made after pilot feedback.'],
        toolsRequired: ['Zotero', 'Excel', 'Forms'],
        whatYouWillLearn: ['Preventing wording bias & citation sloppiness'],
        whatYouCanDemonstrate: 'Disciplined early-stage Research Associate readiness.'
      },
      {
        id: 'res-proj-2',
        title: 'Empirical Policy / Research Brief from Open Public Data',
        level: 'Intermediate',
        purpose: 'Produce a publication-grade writing sample combining statistical rigor with clear policy interpretation.',
        skillsRequired: ['Statistical inference', 'Python/Excel charts', 'Policy writing'],
        instructions: 'Analyze open public data (census, health, education, or labor survey), compute subgroup comparisons with confidence bounds, and write a 3-page brief.',
        stepsToComplete: ['Clean dataset & document variable definitions.', 'Generate clear figures with limitations noted.', 'Write Executive Summary -> Methods -> Findings -> Caveats.'],
        toolsRequired: ['Python / Excel', 'Docs'],
        whatYouWillLearn: ['Connecting data limitations honestly to recommendations'],
        whatYouCanDemonstrate: 'Think-tank & Research Analyst portfolio readiness.'
      }
    ]
  },

  {
    id: 'psychology',
    title: 'Psychology',
    tagline: 'Study human cognition, emotion, behavior, and mental health scientifically—preparing for counseling, clinical, organizational, or research pathways.',
    educationSystemNote: 'In India, practicing as a licensed Clinical Psychologist requires an RCI-recognized M.Phil / postgraduate clinical training pathway after a Master’s in Psychology; counseling, HR/Organizational Psychology, UX Research, and Educational Psychology offer distinct paths.',
    about: {
      whatIsIt: 'Psychology examines how humans perceive, learn, feel, relate, and cope—applying scientific research and ethical evidence-based practice across mental health, schools, workplaces, and user behavior.',
      whatProfessionalsDo: 'Psychologists and behavioral specialists conduct assessments, deliver supervised counseling or therapy (when appropriately licensed), design behavioral or workplace well-being programs, and analyze human behavior data.',
      dailyResponsibilities: [
        'Understand cognitive, developmental, social, and abnormal psychology frameworks accurately',
        'Apply ethical confidentiality, active listening, and strict scope-of-practice boundaries',
        'Administer and interpret validated behavioral scales or psychological research studies',
        'Design school well-being, organizational culture, or behavioral intervention programs'
      ],
      whereTheyWork: ['Hospitals & mental health clinics (licensed clinical/counseling tracks)', 'Schools & university counseling centers', 'Corporate HR, L&D & Organizational Behavior teams', 'UX & Behavioral Science research teams'],
      relevantIndustries: ['Healthcare & Mental Health', 'Education & Student Wellness', 'Corporate HR & Organizational Consulting', 'Technology (UX & Behavioral Research)'],
      careerOpportunities: ['Counseling Psychologist (Master’s + supervised hours)', 'Clinical Psychologist (RCI-licensed track)', 'Industrial-Organizational (I-O) Specialist', 'School / Educational Counselor', 'Behavioral / UX Researcher'],
      educationalQualifications: [
        'B.A./B.Sc Psychology -> M.A./M.Sc Psychology (Counseling, Clinical, or I-O specialization)',
        'RCI-approved Clinical Psychology qualification required in India for statutory Clinical Psychologist diagnosis/practice; supervised hours mandatory for ethical counseling'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Never offer medical diagnoses or therapy without proper postgraduate licensure and clinical supervision—ethics and client safety come first.',
        'Research methodology, statistics, and emotional resilience (preventing burnout) are huge parts of serious psychology training.'
      ]
    },
    stages: makeOtherStages('Psychology', 'M.A./M.Sc Psychology + Supervised Practice / RCI Rules'),
    nodes: [
      buildSkillNode({
        id: 'psy-foundations',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Core Psychology Foundations (Cognitive, Developmental & Social)',
        level: 'Foundation',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Mastering scientific foundations of memory, attention, learning/conditioning, lifespan development, social influence, and biopsychology.',
        whyItMatters: 'Separates evidence-based psychological science from pop-psychology myths.',
        whereUsedInRealWork: 'Academic exams, behavioral program design, and client psychoeducation.',
        whatToLearn: ['Cognitive processes (memory, attention, cognitive biases)', 'Developmental stages & attachment foundations', 'Biopsychology & stress physiology basics'],
        learningGuidance: [
          {
            heading: '1. Separate Science from Pop Myths',
            explanation: 'Critical psychology asks "What controlled evidence supports this claim?" rather than repeating viral personality labels.',
            keyConcepts: ['Cognitive biases', 'Conditioning & Learning', 'Biopsychosocial model']
          }
        ],
        freeResources: [
          { title: 'OpenStax Psychology 2e Free Textbook', provider: 'OpenStax', url: 'https://openstax.org/details/books/psychology-2e', resourceType: 'Free Course' },
          ytSearchResource('Introduction to Psychology Cognitive Developmental Social', 'introduction to psychology full course cognitive social developmental')
        ],
        practicalActivity: {
          title: 'Debunk 3 Pop-Psychology Myths Using Textbook Evidence',
          steps: ['Select 3 popular claims (e.g., learning styles or left/right brain myths) and contrast them with peer-reviewed evidence.'],
          outcome: 'Evidence-grounded psychology brief.'
        },
        handsOnProjectId: 'psy-proj-1',
        jobDescriptionRelevance: 'Core syllabus for B.A./M.A. entrances (CUET-PG) and research tracks.',
        prerequisiteIds: [],
        nextRecommendedIds: ['psy-methods', 'psy-ethics']
      }),
      buildSkillNode({
        id: 'psy-ethics',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Active Listening, Ethics & Scope-of-Practice Boundaries',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Practicing non-judgmental active listening, confidentiality rules, crisis referral protocols, and recognizing exact scope boundaries between peer support, counseling, and clinical psychiatry.',
        whyItMatters: 'Ethical boundaries protect vulnerable people from harm and protect practitioners legally.',
        whereUsedInRealWork: 'School wellness desks, HR support, and supervised counseling intakes.',
        whatToLearn: ['APA / RCI ethical principles (Beneficence, Confidentiality, Informed Consent)', 'Reflective listening vs unsolicited advice-giving', 'Crisis escalation & mandatory referral boundaries'],
        learningGuidance: [
          {
            heading: '1. Know When to Refer Upward',
            explanation: 'Trainees and non-clinical specialists must recognize red flags (severe depression, self-harm risk, psychosis) and escalate immediately to qualified clinicians/supervisors.',
            keyConcepts: ['Informed consent', 'Confidentiality limits', 'Scope of practice']
          }
        ],
        freeResources: [
          { title: 'APA Ethical Principles of Psychologists', provider: 'American Psychological Association', url: 'https://www.apa.org/ethics/code', resourceType: 'Official Docs' },
          ytSearchResource('Counseling Skills Active Listening & Ethics Boundaries', 'counseling psychology active listening microskills ethics boundaries')
        ],
        practicalActivity: {
          title: 'Case-Scenario Ethical Boundary Audit',
          steps: ['Review 5 realistic student/workplace scenarios and identify ethical duties, confidentiality limits, and when referral is mandatory.'],
          outcome: 'Clean ethical decision log.'
        },
        handsOnProjectId: 'psy-proj-1',
        jobDescriptionRelevance: 'Essential in M.A. interviews, school counselor screenings, and I-O consulting.',
        prerequisiteIds: ['psy-foundations'],
        nextRecommendedIds: ['psy-applied']
      }),
      buildSkillNode({
        id: 'psy-methods',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Psychological Research Methods, Psychometrics & Statistics',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'statistics_probability',
        whyItMatters: 'Evaluating whether a test or therapy actually works relies on reliability, validity, and experimental controls.',
        whereUsedInRealWork: 'Psychometric test validation, clinical studies, and workplace surveys.',
        handsOnProjectId: 'psy-proj-2',
        jobDescriptionRelevance: 'Mandatory for postgraduate programs, UX Research, and HR People Analytics.',
        prerequisiteIds: ['psy-foundations'],
        nextRecommendedIds: ['psy-applied']
      }),
      buildSkillNode({
        id: 'psy-applied',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Applied Tracks: Counseling vs Clinical vs I-O vs Behavioral UX',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Comparing real qualification ladders and daily work across Clinical Psychology (RCI), Counseling Psychology, Organizational/I-O Psychology, and Behavioral UX Research.',
        whyItMatters: 'Many psychology undergraduates choose tracks blindly without realizing RCI licensing rules or non-clinical corporate paths.',
        whereUsedInRealWork: 'Choosing M.A./M.Sc specializations, internships, and career applications.',
        whatToLearn: ['India RCI Clinical Psychologist qualification path vs Counseling tracks', 'I-O Psychology (employee engagement, assessments, culture)', 'Behavioral Science & UX Research crossover skills'],
        learningGuidance: [
          {
            heading: '1. Match Qualification to Practice Right',
            explanation: 'Verify current RCI (Rehabilitation Council of India) notifications before enrolling in clinical postgraduate programs.',
            keyConcepts: ['RCI Licensure', 'I-O Psychology', 'Supervised Practicum']
          }
        ],
        freeResources: [
          { title: 'Rehabilitation Council of India (RCI) Official Site', provider: 'RCI India', url: 'https://rehabcouncil.nic.in/', resourceType: 'Official Docs' },
          ytSearchResource('Careers in Psychology Clinical Counseling IO UX Explained', 'psychology career paths clinical counseling organizational IO UX')
        ],
        practicalActivity: {
          title: 'Design an Evidence-Based Stress or Study Habit Workshop Outline',
          steps: ['Create a non-clinical psychoeducation module grounded in CBT/behavioral habit research (never diagnostic therapy).'],
          outcome: 'Structured workshop facilitation guide.'
        },
        handsOnProjectId: 'psy-proj-2',
        jobDescriptionRelevance: 'Clarity of specialization direction improves Master’s SOPs and corporate applications.',
        prerequisiteIds: ['psy-ethics', 'psy-methods'],
        nextRecommendedIds: ['psy-comm']
      }),
      buildSkillNode({
        id: 'psy-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Case Formulation Communication & Research Synthesis',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Presenting behavioral findings respectfully to families, teachers, or product managers drives real adoption.',
        whereUsedInRealWork: 'School review meetings, organizational reports, and journal summaries.',
        handsOnProjectId: 'psy-proj-2',
        jobDescriptionRelevance: 'Strong clear synthesis strengthens research and HR/UX interviews.',
        prerequisiteIds: ['psy-applied'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Evidence-based behavioral theory', 'Research & psychometric analysis', 'Ethical listening & confidentiality', 'Clear program/report communication'],
      technicalSkills: ['Experimental & survey research design', 'Applied Statistics (SPSS / R / Excel / Python)', 'Psychometric reliability/validity checks'],
      softSkills: ['Non-judgmental empathy', 'Strict boundary & ethics discipline', 'Emotional self-care'],
      softwareAndTools: ['Excel / SPSS / JASP / Jamovi (free stats tool)', 'Zotero', 'Forms / Qualtrics'],
      commonResponsibilities: ['Conducting behavioral research or assessments', 'Facilitating workshops under appropriate credentials', 'Documenting confidential observations cleanly'],
      typicalWorkTasks: ['Analyzing anonymous student well-being survey scores in JASP/Excel', 'Drafting a literature synthesis on workplace burnout interventions'],
      qualificationsNeeded: ['B.A./B.Sc -> M.A./M.Sc Psychology; RCI recognition required in India for Clinical Psychologist licensure; I-O & UX tracks enter corporate roles after Master’s/portfolio'],
      waysToDemonstrateCompetency: ['Quantitative behavioral study or literature review in JASP/Excel', 'Well-researched non-clinical psychoeducation workshop design'],
      honestyNote: 'Never market yourself as a therapist or clinical diagnostician without completing accredited postgraduate clinical training and licensure.'
    },
    practicalProjects: [
      {
        id: 'psy-proj-1',
        title: 'Ethics & Cognitive Bias Literature Synthesis Brief',
        level: 'Beginner',
        purpose: 'Build sharp scientific literacy and ethical reasoning around psychological claims.',
        skillsRequired: ['Literature critique', 'Ethical boundaries', 'Academic writing'],
        instructions: 'Review 6 peer-reviewed studies on procrastination, sleep, or social media well-being and draft an accessible evidence brief with ethical caveats.',
        stepsToComplete: ['Extract study methods and sample limitations.', 'Identify real vs overstated conclusions.', 'Write a 2-page student-friendly psychoeducation summary.'],
        toolsRequired: ['Zotero', 'Docs'],
        whatYouWillLearn: ['Translating research responsibly without hype'],
        whatYouCanDemonstrate: 'Scientific & ethical maturity.'
      },
      {
        id: 'psy-proj-2',
        title: 'Anonymous Behavioral Survey Study Using Open Stats (JASP / Excel)',
        level: 'Intermediate',
        purpose: 'Practice ethical consent, validated Likert scoring, reliability checks, and clean statistical reporting.',
        skillsRequired: ['Survey design', 'Descriptive & inferential stats', 'Ethical anonymization'],
        instructions: 'Design a short anonymous study on exam stress vs sleep habits (with consent notice), summarize distributions, and report correlation/group differences honestly.',
        stepsToComplete: ['Include clear voluntary consent header.', 'Check distribution skewness & subgroup differences in JASP/Excel.', 'Write IMRaD report explicitly noting non-causal correlational limits.'],
        toolsRequired: ['Forms', 'JASP (free) or Excel'],
        whatYouWillLearn: ['Practical behavioral data discipline'],
        whatYouCanDemonstrate: 'Postgraduate research, I-O, and UX Research readiness.'
      }
    ]
  },

  {
    id: 'humanities',
    title: 'Humanities',
    tagline: 'Cultivate deep critical reading, historical context, ethical reasoning, and persuasive writing for careers in policy, publishing, law, civil services, and heritage.',
    about: {
      whatIsIt: 'Humanities—encompassing History, Literature, Philosophy, Languages, Ethics, and Cultural Studies—examines human ideas, institutions, values, and narratives across time.',
      whatProfessionalsDo: 'Humanities graduates translate nuanced texts, archival evidence, and ethical frameworks into policy analysis, editorial publishing, legal reasoning, communications, education, and museum/heritage curation.',
      dailyResponsibilities: [
        'Analyze primary historical, literary, or legal texts critically for bias, context, and argument',
        'Synthesize massive reading material into crisp, persuasive memos, essays, or briefs',
        'Edit manuscripts, policy documents, or cultural exhibitions for clarity and accuracy',
        'Bridge ethical, cultural, and human perspectives into law, governance, or tech decisions'
      ],
      whereTheyWork: ['Publishing, journalism & editorial houses', 'Civil services, public policy & diplomacy', 'Law firms & legal research (with LL.B.)', 'Museums, universities, NGOs & corporate communications'],
      relevantIndustries: ['Public Policy & Civil Services', 'Publishing & Media', 'Legal & Governance', 'Education & Museums', 'Corporate Communications & CSR'],
      careerOpportunities: ['Policy / Legislative Research Associate', 'Editorial & Publishing Associate', 'Corporate Communications Specialist', 'Archivist / Museum Curator', 'Law / Civil Services / Academic Track'],
      educationalQualifications: ['B.A. / M.A. in History, English, Philosophy, Political Science, or Languages; often paired with LL.B., UPSC/State PSC, Journalism, or Policy Master’s'],
      thingsToUnderstandBeforeChoosing: [
        'Humanities builds unmatched critical thinking and writing—pair it intentionally with a practical execution track (Policy, Law, Editing, UX Writing, or Teaching) for strong career clarity.',
        'Clear, jargon-free prose is your superpower; dense unreadable essays rarely persuade outside narrow academic circles.'
      ]
    },
    stages: makeOtherStages('Humanities', 'Editorial / Policy / Law / Civil Services clarity'),
    nodes: [
      buildSkillNode({
        id: 'hum-critical-reading',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Critical Reading, Source Criticism & Argument Mapping',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Deconstructing complex primary texts, identifying implicit assumptions, spotting logical fallacies, and comparing competing historical/philosophical interpretations.',
        whyItMatters: 'Whether reading a government bill, legal judgment, or historical archive, spotting weak evidence quickly is essential.',
        whereUsedInRealWork: 'Editorial fact-checking, legal briefs, and policy reviews.',
        whatToLearn: ['Primary vs secondary sources & provenance checks', 'Identifying premises, conclusions & hidden assumptions', 'Steel-manning opposing viewpoints before critiquing'],
        learningGuidance: [
          {
            heading: '1. Steel-Man Before You Critique',
            explanation: 'Summarize an author’s strongest valid argument fairly before pointing out gaps—that builds immediate intellectual credibility.',
            keyConcepts: ['Primary source criticism', 'Logical fallacies', 'Steel-manning']
          }
        ],
        freeResources: [
          { title: 'Stanford Encyclopedia of Philosophy', provider: 'Stanford University', url: 'https://plato.stanford.edu/', resourceType: 'Official Docs' },
          ytSearchResource('Critical Thinking Argument Mapping & Primary Sources', 'critical thinking argument analysis primary vs secondary sources humanities')
        ],
        practicalActivity: {
          title: 'Compare Two Primary Accounts of One Historical or Policy Debate',
          steps: ['Select two primary editorials or speeches on one issue.', 'Map each author’s claims, evidence quality, and blind spots cleanly.'],
          outcome: 'Balanced comparative source brief.'
        },
        handsOnProjectId: 'hum-proj-1',
        jobDescriptionRelevance: 'Directly tested in Civil Services mains, Policy Fellowships, and Law/Editorial exams.',
        prerequisiteIds: [],
        nextRecommendedIds: ['hum-writing', 'hum-archives']
      }),
      buildSkillNode({
        id: 'hum-writing',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Persuasive Writing, Copyediting & Narrative Clarity',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Writing crisp, well-structured essays, op-eds, policy summaries, and editing rough drafts ruthlessly for precision, grammar, tone, and factual verification.',
        whyItMatters: 'Organizations desperately need writers who can turn complex legal, social, or cultural topics into crisp 800-word explanations.',
        whereUsedInRealWork: 'Publishing houses, think tanks, CSR reports, and UX/editorial teams.',
        whatToLearn: ['Cutting passive bloat and redundant jargon', 'Line-editing vs structural developmental editing', 'Chicago/MLA/APA style & factual verification'],
        learningGuidance: [
          {
            heading: '1. Edit Ruthlessly for the Reader',
            explanation: 'Cut every word that does not add meaning; read sentences aloud to catch awkward rhythm instantly.',
            keyConcepts: ['Active clarity', 'Structural editing', 'Fact-checking discipline']
          }
        ],
        freeResources: [
          { title: 'Purdue OWL Writing & Style Lab', provider: 'Purdue University', url: 'https://owl.purdue.edu/', resourceType: 'Official Docs' },
          ytSearchResource('Clear Persuasive Writing & Editing Principles', 'clear writing editing non fiction essays style guide university')
        ],
        practicalActivity: {
          title: 'Edit a Dense 1,200-Word Academic Excerpt Down to 500 Crisp Words',
          steps: ['Preserve every core argument and citation while cutting repetition and jargon by half.'],
          outcome: 'Before/After editorial writing sample.'
        },
        handsOnProjectId: 'hum-proj-1',
        jobDescriptionRelevance: 'Writing tests are standard across Editorial, Communications, and Policy roles.',
        prerequisiteIds: ['hum-critical-reading'],
        nextRecommendedIds: ['hum-digital']
      }),
      buildSkillNode({
        id: 'hum-archives',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Archival Research, Oral History & Ethical Documentation',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Locating archival/public records, conducting respectful oral history interviews, organizing metadata, and preserving cultural context accurately.',
        whyItMatters: 'Original archival and community documentation gives Humanities graduates distinctive depth no generic summary can match.',
        whereUsedInRealWork: 'Museums, heritage trusts, documentaries, and social history projects.',
        whatToLearn: ['National/digital archive search strategies', 'Ethical consent & attribution in oral history', 'Cataloguing artifacts/sources with clean metadata'],
        learningGuidance: [
          {
            heading: '1. Preserve Context & Provenance',
            explanation: 'Always log who created a source, when, for what audience, and under what constraints.',
            keyConcepts: ['Provenance', 'Oral history ethics', 'Digital archives']
          }
        ],
        freeResources: [
          { title: 'National Digital Library of India (NDLI)', provider: 'Ministry of Education India', url: 'https://ndl.iitkgp.ac.in/', resourceType: 'Official Docs' },
          ytSearchResource('Archival Research & Oral History Methods Explained', 'archival research oral history interview methodology humanities')
        ],
        practicalActivity: {
          title: 'Document One Local Heritage Site or Community Story',
          steps: ['Use public archives or a consented elder interview to write a well-cited 600-word local history profile.'],
          outcome: 'Original archival profile.'
        },
        handsOnProjectId: 'hum-proj-2',
        jobDescriptionRelevance: 'Strong asset for Heritage, Publishing, Journalism, and Academic fellowships.',
        prerequisiteIds: ['hum-critical-reading'],
        nextRecommendedIds: ['hum-digital']
      }),
      buildSkillNode({
        id: 'hum-digital',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Digital Humanities, Data Literacy & AI Verification',
        level: 'Intermediate',
        estimatedDuration: '2–3 weeks',
        templateKey: 'ai_workplace_literacy',
        whyItMatters: 'Modern humanities pros verify sources rigorously (spotting fabricated AI citations!), organize archives digitally, and interpret public statistics cleanly.',
        whereUsedInRealWork: 'Digital exhibitions, policy fact-checks, and modern editorial rooms.',
        handsOnProjectId: 'hum-proj-2',
        jobDescriptionRelevance: 'Combines classic humanities rigor with modern digital fluency.',
        prerequisiteIds: ['hum-writing', 'hum-archives'],
        nextRecommendedIds: ['hum-portfolio']
      }),
      buildSkillNode({
        id: 'hum-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Applied Portfolio Positioning (Policy, Law, Publishing & Comms)',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Translating a Humanities degree into tangible employer outcomes requires curated briefs, edited pieces, or policy memos.',
        whereUsedInRealWork: 'Fellowship interviews, editorial applications, and NGO communications.',
        handsOnProjectId: 'hum-proj-2',
        jobDescriptionRelevance: 'Bridges academic essays cleanly into professional career deliverables.',
        prerequisiteIds: ['hum-digital'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Primary source & policy synthesis', 'Crisp persuasive writing & editing', 'Archival / qualitative inquiry', 'Cross-cultural & ethical judgment'],
      technicalSkills: ['Copyediting & citation standards', 'Digital archival research', 'Spreadsheet / qualitative evidence literacy'],
      softSkills: ['Intellectual nuance & empathy', 'Deadline reliability', 'Calm articulation'],
      softwareAndTools: ['Zotero', 'Google Workspace / Word Track Changes', 'NDLI / JSTOR / Public Archives', 'CMS / Markdown basics'],
      commonResponsibilities: ['Researching & drafting memos, articles, or exhibits', 'Editing manuscripts & checking citations', 'Bridging human context into policy or products'],
      typicalWorkTasks: ['Summarizing a 60-page legislative consultation paper into a 2-page brief', 'Copyediting a feature essay and verifying all historical dates'],
      qualificationsNeeded: ['B.A./M.A. in Humanities + clear writing/editing/policy portfolio; LL.B., B.Ed., or UPSC/Policy tracks depending on goal'],
      waysToDemonstrateCompetency: ['Portfolio of 3 published or polished briefs/essays + Before/After edit sample', 'Original archival or policy memo'],
      honestyNote: 'Generalist Humanities degrees shine brightest when paired early with curated writing samples and a focused domain track.'
    },
    practicalProjects: [
      {
        id: 'hum-proj-1',
        title: '2-Page Policy / Cultural Briefing + Before-After Copyedit Showcase',
        level: 'Beginner',
        purpose: 'Prove you can write concisely for non-academic decision-makers and edit complex prose cleanly.',
        skillsRequired: ['Source synthesis', 'Copyediting', 'Persuasive clarity'],
        instructions: 'Take a current civic, heritage, or educational debate, synthesize 5 credible sources into a crisp 2-page brief, and showcase one 500-word copyedit.',
        stepsToComplete: ['Verify 5 primary/scholarly sources.', 'Write concise brief with clear headings.', 'Include annotated Before/After editing showcase.'],
        toolsRequired: ['Word / Docs', 'Zotero'],
        whatYouWillLearn: ['Writing for real-world time-constrained readers'],
        whatYouCanDemonstrate: 'Editorial, Communications, and Policy readiness.'
      },
      {
        id: 'hum-proj-2',
        title: 'Digital Local Archive / Oral History Mini-Exhibition',
        level: 'Intermediate',
        purpose: 'Blend archival rigor, ethical interviewing, and digital storytelling.',
        skillsRequired: ['Archival search', 'Ethical consent', 'Curatorial writing'],
        instructions: 'Curate 5 archival documents/photographs or 2 consented community interviews around a local street, craft, or school history with verified citations.',
        stepsToComplete: ['Log source provenance cleanly.', 'Verify historical facts against 2 independent records.', 'Publish clean illustrated digital dossier or slide exhibition.'],
        toolsRequired: ['NDLI / Public Archives', 'Slides / Notion'],
        whatYouWillLearn: ['Curation & metadata accuracy'],
        whatYouCanDemonstrate: 'Heritage, Publishing, and Humanities Research capability.'
      }
    ]
  },

  {
    id: 'creative-industries',
    title: 'Creative Industries',
    tagline: 'Combine storytelling, production workflows, visual/audio craft, copyright ethics, and audience strategy across media, film, events, publishing, and studios.',
    about: {
      whatIsIt: 'Creative Industries turn original artistic ideas—film, animation, music, publishing, live events, gaming, and cultural experiences—into finished, audience-ready productions managed sustainably.',
      whatProfessionalsDo: 'Creative practitioners and producers develop concepts, manage pre-production/production/post-production pipelines, license creative IP ethically, collaborate across writers/editors/designers, and ship projects on budget and deadline.',
      dailyResponsibilities: [
        'Develop creative briefs, treatments, storyboards, or event concepts aligned to audience & budget',
        'Coordinate production schedules, talent/vendor call sheets, and revision cycles cleanly',
        'Execute hands-on creative craft (editing, writing, art direction, sound, or event production)',
        'Manage licensing, copyright attributions, and multi-platform distribution plans'
      ],
      whereTheyWork: ['Media & OTT production studios', 'Creative & advertising agencies', 'Music, gaming & publishing houses', 'Cultural festivals, experiential events & independent studios'],
      relevantIndustries: ['Film, Video & OTT Media', 'Gaming & Animation', 'Advertising & Brand Studios', 'Publishing & Live Events', 'Music & Audio Production'],
      careerOpportunities: ['Creative Producer / Production Coordinator', 'Art Director / Concept Lead', 'Video & Post-Production Specialist', 'Script / Narrative Coordinator', 'Independent Studio Founder'],
      educationalQualifications: ['Degree/Diploma in Mass Comm, Film, Fine Arts, Design, or any field backed by a strong showreel/portfolio and shipped collaborations'],
      thingsToUnderstandBeforeChoosing: [
        'Creative careers succeed on reliability, collaborative ego-free revisions, and shipping finished work—not waiting around for rare inspiration.',
        'Understanding budgets, contracts, copyright, and deadlines protects artists from exploitation and missed opportunities.'
      ]
    },
    stages: makeOtherStages('Creative Industries', 'Showreel / Shipped Productions / Creative Operations'),
    nodes: [
      buildSkillNode({
        id: 'cre-story-brief',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Story Structure, Creative Briefs & Audience Craft',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Translating vague creative ideas into tight treatments, loglines, moodboards, and 3-act/hook-value-payoff narrative structures.',
        whyItMatters: 'Teams fail on production days when the creative brief never defined tone, audience, length, or core emotion.',
        whereUsedInRealWork: 'Film/ad pitches, game narratives, festival themes, and studio briefs.',
        whatToLearn: ['Core narrative tension & emotional arc', 'Writing crisp 1-page treatments & creative briefs', 'Building focused visual/audio moodboards'],
        learningGuidance: [
          {
            heading: '1. Constraint Fuels Creativity',
            explanation: 'Knowing you have 90 seconds, 2 locations, and ₹15,000 sharpens stronger creative solutions than unlimited imaginary budgets.',
            keyConcepts: ['Creative Brief', 'Treatment & Logline', 'Pacing & Arc']
          }
        ],
        freeResources: [
          { title: 'Pixar in a Box: Art of Storytelling', provider: 'Khan Academy & Pixar', url: 'https://www.khanacademy.org/computing/pixar/storytelling', resourceType: 'Free Course' },
          ytSearchResource('Visual Storytelling & Writing Creative Briefs Tutorial', 'storytelling structure creative brief moodboard film media production')
        ],
        practicalActivity: {
          title: 'Write a 1-Page Treatment & Moodboard for a 2-Minute Short Piece',
          steps: ['Define audience, hook, 3-beat arc, visual mood references, and constraint checklist.'],
          outcome: 'Production-ready creative treatment.'
        },
        handsOnProjectId: 'cre-proj-1',
        jobDescriptionRelevance: 'Evaluated in Agency Creative, Studio Coordinator, and Media Production applications.',
        prerequisiteIds: [],
        nextRecommendedIds: ['cre-pipeline', 'cre-ip']
      }),
      buildSkillNode({
        id: 'cre-pipeline',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Production Pipelines (Pre-Prod -> Shoot/Build -> Post)',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Breaking productions into shot lists, storyboards, call sheets, asset naming hygiene, and structured feedback rounds (v1 rough -> v2 fine -> final master).',
        whyItMatters: 'Disorganized files (`final_final_v7_REAL.mp4`) and missing schedules ruin studio margins and team morale.',
        whereUsedInRealWork: 'Video/audio studios, agency shoots, animation pipelines, and live events.',
        whatToLearn: ['Shot lists, storyboards & call sheets', 'Strict file versioning & backup hygiene (3-2-1 rule)', 'Giving & receiving actionable creative feedback notes with timecodes'],
        learningGuidance: [
          {
            heading: '1. File Naming Saves Hours',
            explanation: 'Use consistent `YYYYMMDD_Project_Asset_v01` naming and separate raw source media from edits and exports cleanly.',
            keyConcepts: ['Pre-production schedules', 'Asset hygiene', 'Timecoded review notes']
          }
        ],
        freeResources: [
          { title: 'DaVinci Resolve Free Training Guides', provider: 'Blackmagic Design', url: 'https://www.blackmagicdesign.com/products/davinciresolve/training', resourceType: 'Official Docs' },
          ytSearchResource('Film & Media Production Pipeline Shot Lists Call Sheets', 'media production workflow storyboard shot list call sheet post production')
        ],
        practicalActivity: {
          title: 'Build a Complete 1-Day Production Sheet & Budget',
          steps: ['Create a shot list, hourly schedule, equipment/props checklist, and micro-budget spreadsheet for a 2-minute video or campus showcase.'],
          outcome: 'Studio-ready production packet.'
        },
        handsOnProjectId: 'cre-proj-2',
        jobDescriptionRelevance: 'Directly aligns with Creative Producer & Studio Coordinator roles.',
        prerequisiteIds: ['cre-story-brief'],
        nextRecommendedIds: ['cre-execution']
      }),
      buildSkillNode({
        id: 'cre-ip',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Copyright, Licensing Ethics & Creative Business Basics',
        level: 'Intermediate',
        estimatedDuration: '2 weeks',
        aboutSkill: 'Understanding copyright ownership, Creative Commons vs Royalty-Free commercial licenses, talent release forms, client contracts, and pricing creative work fairly.',
        whyItMatters: 'Using unlicensed background music or vague client scopes causes copyright strikes, lawsuits, and unpaid overtime.',
        whereUsedInRealWork: 'Every agency deliverable, YouTube/OTT release, and freelance commission.',
        whatToLearn: ['Creative Commons tiers & commercial music/font licensing', 'Scope of Work (defining revision limits & deliverables)', 'Basic release forms & creator attribution'],
        learningGuidance: [
          {
            heading: '1. Always Verify Commercial License Terms',
            explanation: '"Free to download" fonts and music tracks often ban commercial client use—keep a license folder for every asset.',
            keyConcepts: ['Commercial licensing', 'Scope & Revision limits', 'IP & attribution']
          }
        ],
        freeResources: [
          { title: 'Creative Commons License Guide', provider: 'Creative Commons', url: 'https://creativecommons.org/share-your-work/cclicenses/', resourceType: 'Official Docs' },
          ytSearchResource('Copyright Licensing & Contracts for Creatives Explained', 'copyright licensing creative commons freelance creative contracts scope')
        ],
        practicalActivity: {
          title: 'Draft a 1-Page Scope of Work & Asset License Log',
          steps: ['Define deliverables, 2 revision rounds, timeline, and royalty-free license proof for a mock client video/design project.'],
          outcome: 'Protective creative business template.'
        },
        handsOnProjectId: 'cre-proj-2',
        jobDescriptionRelevance: 'Professional business hygiene wins long-term client & studio trust.',
        prerequisiteIds: ['cre-story-brief'],
        nextRecommendedIds: ['cre-execution']
      }),
      buildSkillNode({
        id: 'cre-execution',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Digital Craft Execution & Iterative Critique',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Hands-on assembly in your chosen medium (video editing/color/sound in DaVinci Resolve, illustration/motion, or spatial/event staging) using constructive critique loops.',
        whyItMatters: 'Audiences judge finished rhythm, clean audio, and visual polish—not the raw effort spent behind the scenes.',
        whereUsedInRealWork: 'Editing suites, studio sprints, and festival deliverables.',
        whatToLearn: ['Clean pacing, sound balance (-14 LUFS/clean voice), and visual consistency', 'Handling rough-cut feedback without ego', 'Cross-platform aspect ratios & export checks'],
        learningGuidance: [
          {
            heading: '1. Fix Audio First in Media',
            explanation: 'Viewers forgive modest visuals far quicker than echoey, clipping, or drowned-out dialogue.',
            keyConcepts: ['Audio clarity', 'Pacing & Rhythm', 'Export QC']
          }
        ],
        freeResources: [
          { title: 'Blender & DaVinci Free Creator Docs', provider: 'Blender / Blackmagic', url: 'https://docs.blender.org/', resourceType: 'Official Docs' },
          ytSearchResource('Video Editing Pacing Sound Design & Color Basics', 'video editing storytelling pacing audio mixing DaVinci Resolve beginners')
        ],
        practicalActivity: {
          title: 'Produce a 90-Second Finished Creative Piece',
          steps: ['Shoot/assemble, mix clean audio/music (licensed!), gather peer feedback on a rough cut, and ship a refined final version.'],
          outcome: 'Shipped showreel piece.'
        },
        handsOnProjectId: 'cre-proj-1',
        jobDescriptionRelevance: 'Shipped workreel artifacts decide hiring in studios and agencies.',
        prerequisiteIds: ['cre-pipeline', 'cre-ip'],
        nextRecommendedIds: ['cre-pitch']
      }),
      buildSkillNode({
        id: 'cre-pitch',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Showreel Curation & Client/Studio Pitching',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'A tight 60–90 second showreel leading with your strongest 10 seconds opens doors far faster than an hour of unedited clips.',
        whereUsedInRealWork: 'Studio pitches, agency interviews, and grant applications.',
        handsOnProjectId: 'cre-proj-2',
        jobDescriptionRelevance: 'Showreel clarity makes or breaks studio callbacks.',
        prerequisiteIds: ['cre-execution'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Creative conceptualization & briefs', 'Pre-to-post production management', 'Medium-specific craft execution', 'Copyright & client scope literacy'],
      technicalSkills: ['Storyboarding / Shot lists', 'Editing/Design/Audio software (DaVinci Resolve, Adobe/Figma/Blender)', 'Asset organization & export standards'],
      softSkills: ['Receptive to revision feedback', 'Deadline reliability', 'Team orchestration'],
      softwareAndTools: ['DaVinci Resolve / Premiere', 'Figma / Canva / Photoshop', 'Notion / Excel production sheets'],
      commonResponsibilities: ['Managing studio/agency workflows', 'Delivering polished visual/media assets', 'Coordinating shoots or events smoothly'],
      typicalWorkTasks: ['Turning client notes into an updated v2 cut on schedule', 'Building a call sheet and license tracker for a 3-person shoot'],
      qualificationsNeeded: ['Strong curated showreel/portfolio of shipped creative works (often outweighs formal degree)'] ,
      waysToDemonstrateCompetency: ['60–90 second showreel highlighting exact role credited on each clip', 'Complete pre-production packet + shipped final short piece'],
      honestyNote: 'Always credit collaborators honestly on showreels and specify exactly which parts you executed.'
    },
    practicalProjects: [
      {
        id: 'cre-proj-1',
        title: 'Concept-to-Final 90-Second Story Piece (With Rough-Cut Log)',
        level: 'Beginner',
        purpose: 'Ship an original mini-documentary, motion story, or audio piece showing full creative cycle.',
        skillsRequired: ['Creative brief', 'Storyboard', 'Editing & clean audio'],
        instructions: 'Write a 1-page treatment, capture/assemble original + CC-licensed assets, document 2 improvements made after peer rough-cut feedback, and export final.',
        stepsToComplete: ['Write treatment & shot plan.', 'Assemble rough cut & gather feedback.', 'Mix clean sound & publish final with full asset credits.'],
        toolsRequired: ['Smartphone/Camera', 'DaVinci Resolve / Audacity'],
        whatYouWillLearn: ['Finishing creative work cleanly under constraints'],
        whatYouCanDemonstrate: 'End-to-end Creative Production reliability.'
      },
      {
        id: 'cre-proj-2',
        title: 'Studio Production Bible: Budget, Schedule & Licensing Pack',
        level: 'Intermediate',
        purpose: 'Demonstrate the operational side of Creative Industries that studios pay reliably for.',
        skillsRequired: ['Production scheduling', 'Budgeting in Excel', 'IP/Scope contracts'],
        instructions: 'Create a complete pre-production dossier for an imaginary campus film festival, music showcase, or brand campaign video.',
        stepsToComplete: ['Build Excel budget + contingency sheet.', 'Draft call sheet, risk checklist, and talent/asset licensing log.', 'Summarize in a clean client pitch deck.'],
        toolsRequired: ['Excel', 'Slides / Notion'],
        whatYouWillLearn: ['Preventing scope creep and legal pitfalls'],
        whatYouCanDemonstrate: 'Creative Producer & Agency Coordinator readiness.'
      }
    ]
  },

  {
    id: 'design',
    title: 'Design',
    tagline: 'Solve visual, communication, spatial, and product problems through deliberate typography, form, grid systems, color theory, and brand craft.',
    about: {
      whatIsIt: 'Design spans Graphic & Brand Identity Design, Editorial/Packaging Design, Industrial/Spatial concepts, and Visual Communication—shaping how physical and digital objects communicate clearly.',
      whatProfessionalsDo: 'Designers translate brand positioning and functional constraints into cohesive visual identities, posters, packaging dielines, typography systems, editorial layouts, and print/digital assets.',
      dailyResponsibilities: [
        'Interpret client/product briefs into visual directions and moodboards',
        'Design logos, brand guidelines, packaging, and campaign layouts with grid precision',
        'Select deliberate type pairings, color palettes (RGB & CMYK print awareness), and imagery',
        'Prepare clean print-ready or vector/digital production files cleanly'
      ],
      whereTheyWork: ['Brand & Graphic Design Studios', 'In-house Brand Teams (FMCG, Tech, Fashion)', 'Publishing, Packaging & Advertising Agencies', 'Independent Design Practices'],
      relevantIndustries: ['Branding & Agencies', 'FMCG & Packaging', 'Publishing & Editorial', 'Fashion & Architecture/Retail', 'Technology Brand Teams'],
      careerOpportunities: ['Graphic / Visual Designer', 'Brand Identity Designer', 'Packaging & Editorial Designer', 'Motion / Art Director', 'Senior Design Lead'],
      educationalQualifications: ['B.Des / BFA / Diploma (NID/NIFT/IDC or general degree + top-notch curated visual portfolio)', 'Real portfolio quality + grid/typography mastery is paramount'],
      thingsToUnderstandBeforeChoosing: [
        'Design is problem-solving within constraints (brand voice, printing cost, readability at small sizes)—not personal self-expression alone.',
        'Mastering typography, whitespace, and alignment separates disciplined designers instantly from template decorators.'
      ]
    },
    stages: makeOtherStages('Design', 'Typography + Grid + Brand Systems + Print/Digital Production'),
    nodes: [
      buildSkillNode({
        id: 'des-elements',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Visual Principles: Typography, Grid Systems & Color Theory',
        level: 'Foundation',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Mastering typographic anatomy, pairing fonts intentionally, Swiss grid alignment, visual hierarchy, color harmony, and negative space.',
        whyItMatters: 'Over 80% of visual communication is typography and layout structure—bad spacing breaks even great illustrations.',
        whereUsedInRealWork: 'Every poster, book spread, social banner, and brand guide.',
        whatToLearn: ['Type hierarchy (leading, tracking, contrast, pairing max 2 families)', 'Modular & column grid systems + margins', 'Color psychology, contrast & RGB vs CMYK basics'],
        learningGuidance: [
          {
            heading: '1. Alignment & Contrast Solve Most Layout Messes',
            explanation: 'Before adding decorative gradients or stickers, snap every element onto an intentional column grid and test readability in grayscale.',
            keyConcepts: ['Swiss Grid', 'Typographic Hierarchy', 'Negative Space', 'RGB vs CMYK']
          }
        ],
        freeResources: [
          { title: 'Thinking with Type (Ellen Lupton Guide)', provider: 'Thinking with Type', url: 'https://thinkingwithtype.com/', resourceType: 'Free Course' },
          ytSearchResource('Graphic Design Foundations Typography Grid Color Theory', 'graphic design basics typography grid systems color theory beginners')
        ],
        practicalActivity: {
          title: 'Design a Pure Typographic Event Poster (No Photos)',
          steps: ['Create an A3 poster using only typography, grid alignment, and max 2 colors—forcing hierarchy through scale and whitespace alone.'],
          outcome: 'Disciplined typographic layout study.'
        },
        handsOnProjectId: 'des-proj-1',
        jobDescriptionRelevance: 'Typography & layout taste is evaluated within 10 seconds of opening any design portfolio.',
        prerequisiteIds: [],
        nextRecommendedIds: ['des-vector', 'des-brand']
      }),
      buildSkillNode({
        id: 'des-vector',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Vector Illustration, Layout & Production Tools (Figma / Inkscape / Illustrator)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Mastering Bezier pen tool precision, clean vector logo geometry, photo compositing, and print/digital export specs (SVG, PDF/X, bleed & trim marks).',
        whyItMatters: 'Logos must scale cleanly from a 16px favicon to a 10-foot hoarding without blurry pixels.',
        whereUsedInRealWork: 'Brand marks, packaging dielines, editorial spreads, and icon sets.',
        whatToLearn: ['Clean Bezier curves & minimalist node construction', 'Vector scaling (SVG/EPS) vs Raster DPI (300 DPI for print)', 'Bleed, safe margins & print-ready PDF exports'],
        learningGuidance: [
          {
            heading: '1. Test Logos in Tiny Single-Color First',
            explanation: 'A strong brand mark works clearly in pure black on white at 24px size before adding color palettes.',
            keyConcepts: ['Bezier precision', '300 DPI vs Vector SVG', 'Bleed & Print prep']
          }
        ],
        freeResources: [
          { title: 'Inkscape Free Vector Tutorials', provider: 'Inkscape', url: 'https://inkscape.org/learn/', resourceType: 'Official Docs' },
          ytSearchResource('Vector Logo & Editorial Layout Design Tutorial', 'vector logo design bezier pen tool print layout Inkscape Illustrator')
        ],
        practicalActivity: {
          title: 'Construct a Scalable Single-Color Icon Set (6 Icons)',
          steps: ['Design 6 cohesive icons on a consistent 24px pixel grid with uniform stroke weight.'],
          outcome: 'Crisp vector icon kit.'
        },
        handsOnProjectId: 'des-proj-1',
        jobDescriptionRelevance: 'Clean vector execution is mandatory for Brand & Packaging designers.',
        prerequisiteIds: ['des-elements'],
        nextRecommendedIds: ['des-packaging']
      }),
      buildSkillNode({
        id: 'des-brand',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Brand Identity Systems & Visual Guidelines',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Translating brand personality and audience positioning into cohesive logos, primary/secondary color tokens, typography rules, photography tone, and brand books.',
        whyItMatters: 'Clients do not just need a logo—they need a repeatable visual system their whole team can use consistently.',
        whereUsedInRealWork: 'Startup rebrands, FMCG launches, and agency retainers.',
        whatToLearn: ['Brand strategy -> visual moodboard translation', 'Logo lockups (primary, stacked, icon mark, clearspace)', 'Writing clear Brand Guidelines (Dos & Don’ts)'],
        learningGuidance: [
          {
            heading: '1. Design a System, Not One Isolated Mark',
            explanation: 'Show how typography, color rules, social cards, and packaging look together as a recognizable family.',
            keyConcepts: ['Logo Lockups', 'Brand Guidelines', 'Visual Consistency']
          }
        ],
        freeResources: [
          { title: 'Figma Brand & Graphic Design Guides', provider: 'Figma', url: 'https://www.figma.com/resource-library/', resourceType: 'Guide' },
          ytSearchResource('How to Design a Complete Brand Identity System', 'brand identity design process logo guidelines typography packaging')
        ],
        practicalActivity: {
          title: 'Build a 6-Page Brand Style Guide for a Local Venture',
          steps: ['Create logo clearspace rules, hex/CMYK palette, font hierarchy, and 2 real mockups (e.g., signage & business card).'],
          outcome: 'Cohesive brand guideline booklet.'
        },
        handsOnProjectId: 'des-proj-2',
        jobDescriptionRelevance: 'Brand system projects anchor strong agency & studio portfolios.',
        prerequisiteIds: ['des-elements'],
        nextRecommendedIds: ['des-packaging']
      }),
      buildSkillNode({
        id: 'des-packaging',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Packaging, Editorial Layout & Real-World Mockups',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Applying hierarchy, mandatory legal/nutrition labeling, shelf visibility, and multi-page editorial pacing to tangible print/digital deliverables.',
        whyItMatters: 'Packaging and editorial work prove you can handle dense real-world text—not just minimal blank posters.',
        whereUsedInRealWork: 'FMCG product launches, magazines, annual reports, and pitch decks.',
        whatToLearn: ['Front-of-pack hierarchy vs back-of-pack dense info layout', 'Multi-page spreads & pacing', 'Realistic presentation mockups without distortion'],
        learningGuidance: [
          {
            heading: '1. Respect Shelf Distance & Reading Distance',
            explanation: 'A cereal box must read clearly from 6 feet away (brand + product name), while nutrition/usage text reads comfortably at 12 inches.',
            keyConcepts: ['Shelf hierarchy', 'Dielines', 'Editorial pacing']
          }
        ],
        freeResources: [
          { title: 'Canva & Print Production Basics', provider: 'Print & Editorial Guides', url: 'https://www.figma.com/resource-library/', resourceType: 'Guide' },
          ytSearchResource('Packaging Design Dielines & Editorial Layout Tutorial', 'packaging design dieline typography hierarchy editorial layout tutorial')
        ],
        practicalActivity: {
          title: 'Design a Front + Back Product Label With Real Regulatory Text',
          steps: ['Lay out a coffee, spice, or skincare label containing ingredients, weight, barcode space, and clear brand hierarchy.'],
          outcome: 'Realistic print-ready label layout.'
        },
        handsOnProjectId: 'des-proj-2',
        jobDescriptionRelevance: 'Demonstrates commercial design readiness across retail & agency roles.',
        prerequisiteIds: ['des-vector', 'des-brand'],
        nextRecommendedIds: ['des-portfolio']
      }),
      buildSkillNode({
        id: 'des-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Portfolio Presentation & Rationale Articulation',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Clients and creative directors hire designers who explain WHY type, color, and layout choices serve the business goal.',
        whereUsedInRealWork: 'Client design presentations and studio interviews.',
        handsOnProjectId: 'des-proj-2',
        jobDescriptionRelevance: 'Articulating design rationale wins senior creative roles.',
        prerequisiteIds: ['des-packaging'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Typography & grid precision', 'Brand identity & visual systems', 'Vector & print/digital production', 'Clear client rationale'],
      technicalSkills: ['Figma / Illustrator / Inkscape / Photoshop', 'Color spaces (RGB/CMYK) & print prep', 'Editorial & packaging layout'],
      softSkills: ['Accepting critique constructively', 'Translating vague feedback cleanly', 'Deadline discipline'],
      softwareAndTools: ['Figma', 'Inkscape / Adobe Illustrator / Photoshop / InDesign', 'Behance / Portfolio site'],
      commonResponsibilities: ['Crafting visual campaigns & brand systems', 'Preparing final print/social files', 'Maintaining visual consistency across channels'],
      typicalWorkTasks: ['Redesigning a 12-page company brochure on a clean modular grid', 'Updating packaging artwork with revised SKU details'],
      qualificationsNeeded: ['Strong curated portfolio of 4–6 deeply resolved brand/editorial/visual projects; B.Des/BFA helpful but portfolio dominates'],
      waysToDemonstrateCompetency: ['Case study showing sketches -> grid -> color tokens -> real applications (packaging/signage/social)', 'Clean typographic poster series'],
      honestyNote: 'Never display uncredited stock illustrations as your own hand-drawn work; curate 4 sharp projects rather than 20 rushed graphics.'
    },
    practicalProjects: [
      {
        id: 'des-proj-1',
        title: 'Typographic Poster Trio & Custom Vector Icon Grid',
        level: 'Beginner',
        purpose: 'Master pure layout alignment, hierarchy, contrast, and clean vector geometry before decorative effects.',
        skillsRequired: ['Swiss grid', 'Typography hierarchy', 'Vector icon craft'],
        instructions: 'Design a cohesive 3-poster cultural festival series on a strict column grid plus 6 matching vector navigation icons.',
        stepsToComplete: ['Set consistent margins & grid.', 'Establish strict 3-level type hierarchy.', 'Export crisp print PDF + SVG icons.'],
        toolsRequired: ['Figma / Inkscape'],
        whatYouWillLearn: ['Structural visual discipline'],
        whatYouCanDemonstrate: 'Strong Graphic Design fundamentals.'
      },
      {
        id: 'des-proj-2',
        title: 'Complete Brand Identity & Packaging Case Study',
        level: 'Intermediate',
        purpose: 'Show cohesive systems thinking across logo, typography, brand book, packaging label, and social templates.',
        skillsRequired: ['Brand strategy', 'Brand guidelines', 'Packaging hierarchy'],
        instructions: 'Create a grounded visual identity for an original regional food, craft, or bookstore brand—complete with guidelines and print-ready package layout.',
        stepsToComplete: ['Define brand story & audience.', 'Build vector logo lockups + palette + typography spec.', 'Lay out front/back packaging with realistic info and present rationale in 6 slides.'],
        toolsRequired: ['Figma / Inkscape', 'Mockup / Slides'],
        whatYouWillLearn: ['Real-world commercial brand packaging constraints'],
        whatYouCanDemonstrate: 'Brand & Visual Designer studio readiness.'
      }
    ]
  },

  {
    id: 'digital-content',
    title: 'Digital Content',
    tagline: 'Research, script, produce, edit, distribute, and measure helpful multi-format content across video, newsletters, social platforms, and websites.',
    about: {
      whatIsIt: 'Digital Content combines editorial storytelling, clear audience education, short/long-form video/audio production, and platform analytics to grow engaged communities and brand trust sustainably.',
      whatProfessionalsDo: 'Digital Content Creators and Strategists research audience questions, script high-retention hooks and clear narratives, shoot/edit crisp video or written articles, repurpose across channels, and track retention metrics honestly.',
      dailyResponsibilities: [
        'Research trending audience questions, search intent, and community feedback',
        'Write concise hooks, scripts, newsletters, and educational explainers',
        'Record, edit, caption, and thumbnail-test video/audio content cleanly',
        'Analyze watch-time retention curves, click-through rates, and reader conversions'
      ],
      whereTheyWork: ['Creator-led media brands & EdTech platforms', 'In-house brand content & social teams', 'Podcast/video studios & digital newsrooms', 'Independent creator businesses'],
      relevantIndustries: ['EdTech & Online Learning', 'Media & Publishing', 'SaaS & D2C Brands', 'Creator Economy'],
      careerOpportunities: ['Content Strategist / Copywriter', 'Video Producer & Content Editor', 'Social Media & Community Lead', 'Technical / Educational Content Creator', 'Head of Content'],
      educationalQualifications: ['Any field + live published content portfolio (articles, newsletters, YouTube/short-form explainers, analytics growth case studies)'],
      thingsToUnderstandBeforeChoosing: [
        'Consistency, audience empathy, and editing ruthlessly outlast viral luck—most audiences care whether you solve their confusion clearly.',
        'Beware of burnout and clickbait dishonesty; sustainable content brands earn long-term reader trust.'
      ]
    },
    stages: makeOtherStages('Digital Content', 'Editorial Strategy + Production + Retention Analytics'),
    nodes: [
      buildSkillNode({
        id: 'dc-audience-hooks',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Audience Research, Topic Framing & Retention Scripting',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Crafting honest compelling hooks (Promise + Curiosity without clickbait), clear narrative beats, and conversational pacing tailored to written vs video formats.',
        whyItMatters: 'Great editing cannot save a rambling script where the viewer never knows why the topic matters in the first 10 seconds.',
        whereUsedInRealWork: 'YouTube explainers, brand newsletters, tutorials, and carousel posts.',
        whatToLearn: ['Mining real audience questions (comments, Reddit, search autocomplete)', 'Hook -> Setup -> Value Beats -> Clear Takeaway structure', 'Writing for the ear (short active sentences) vs reading'],
        learningGuidance: [
          {
            heading: '1. One Clear Promise Per Piece',
            explanation: 'Never cram 5 unrelated topics into one video or article; deliver one sharp promise thoroughly so viewers feel rewarded.',
            keyConcepts: ['Honest Hooks', 'Pacing Beats', 'Audience Search Intent']
          }
        ],
        freeResources: [
          { title: 'YouTube Creator Academy / Help Guides', provider: 'YouTube', url: 'https://www.youtube.com/creators/', resourceType: 'Official Docs' },
          ytSearchResource('Scriptwriting Storytelling & Retention Hooks for Creators', 'digital content scriptwriting retention hooks storytelling YouTube')
        ],
        practicalActivity: {
          title: 'Write 3 Contrasting Hooks & Full Outline for One Educational Topic',
          steps: ['Pick a concept you know well.', 'Write 3 distinct opening hooks (Question, Surprising Stat, Common Mistake) and a 60-second script.'],
          outcome: 'Tested script outline.'
        },
        handsOnProjectId: 'dc-proj-1',
        jobDescriptionRelevance: 'Evaluated directly in Content Writer, Social Strategist, and Creator Producer tests.',
        prerequisiteIds: [],
        nextRecommendedIds: ['dc-production', 'dc-repurpose']
      }),
      buildSkillNode({
        id: 'dc-production',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Clean Audio/Video Production, Captions & Thumbnail Clarity',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Recording clear speech (lighting + mic placement), editing tight pacing (cutting dead air cleanly), adding accurate accessible captions, and designing readable high-contrast thumbnails.',
        whyItMatters: 'Phone cameras today are plenty sharp—poor audio, dark lighting, and cluttered thumbnails lose viewers before content even starts.',
        whereUsedInRealWork: 'In-house studio shoots, founder thought-leadership videos, and EdTech lessons.',
        whatToLearn: ['Natural window lighting & cheap lav/phone mic placement', 'Tight J/L cuts & readable B-roll/screen capture', 'Designing 3-element clear thumbnails (readable at mobile size!)'],
        learningGuidance: [
          {
            heading: '1. Test Thumbnails at Postage-Stamp Size',
            explanation: 'Shrink your thumbnail to 150px wide—if you cannot read the 3-word text and emotion in 1 second, simplify it.',
            keyConcepts: ['Audio clarity', 'J/L cuts & pacing', 'Mobile-legible thumbnails']
          }
        ],
        freeResources: [
          { title: 'DaVinci Resolve Creator Guides', provider: 'Blackmagic Design', url: 'https://www.blackmagicdesign.com/products/davinciresolve/training', resourceType: 'Official Docs' },
          ytSearchResource('Clean Smartphone Video Lighting Audio & Editing Basics', 'smartphone video lighting microphone audio editing thumbnails tutorial')
        ],
        practicalActivity: {
          title: 'Produce a 60-Second Screen/Camera Explainer With Captions',
          steps: ['Record with clean natural lighting and close mic.', 'Edit dead air cleanly, add accurate readable captions, and create 2 thumbnail options.'],
          outcome: 'Polished short-form explainer.'
        },
        handsOnProjectId: 'dc-proj-1',
        jobDescriptionRelevance: 'Core multimedia skill demanded across modern marketing & EdTech teams.',
        prerequisiteIds: ['dc-audience-hooks'],
        nextRecommendedIds: ['dc-analytics']
      }),
      buildSkillNode({
        id: 'dc-repurpose',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Content Systems, Multi-Platform Repurposing & Editorial Calendars',
        level: 'Intermediate',
        estimatedDuration: '2–3 weeks',
        aboutSkill: 'Turning one deeply researched pillar piece (e.g., an 8-minute explainer or guide) smoothly into a newsletter, carousel, and 3 focused short clips without sounding repetitive.',
        whyItMatters: 'Smart content engines create sustainable publishing schedules without burning out teams.',
        whereUsedInRealWork: 'Editorial calendars, B2B founder branding, and community newsletters.',
        whatToLearn: ['Pillar -> Micro content pyramid', 'Platform-native formatting (YouTube vs LinkedIn vs Newsletter)', 'Batching scripts, shoots, and scheduling cleanly'],
        learningGuidance: [
          {
            heading: '1. Adapt Format, Not Just Copy-Paste',
            explanation: 'A LinkedIn carousel needs scannable standalone slides; a short video needs visual movement every 4–6 seconds.',
            keyConcepts: ['Content Pyramid', 'Batch workflows', 'Editorial Calendars']
          }
        ],
        freeResources: [
          { title: 'HubSpot Content Marketing Certification', provider: 'HubSpot Academy', url: 'https://academy.hubspot.com/courses/content-marketing', resourceType: 'Free Course' },
          ytSearchResource('Content Calendar & Repurposing System Tutorial', 'content marketing calendar repurposing workflow creators')
        ],
        practicalActivity: {
          title: 'Build a 2-Week Multi-Format Content Calendar',
          steps: ['Map 1 core research topic across 1 long article/video, 1 newsletter edition, and 3 native micro-posts in a structured tracker.'],
          outcome: 'Repeatable content calendar.'
        },
        handsOnProjectId: 'dc-proj-2',
        jobDescriptionRelevance: 'High-value operational skill for Content Strategist & Social Lead hires.',
        prerequisiteIds: ['dc-audience-hooks'],
        nextRecommendedIds: ['dc-analytics']
      }),
      buildSkillNode({
        id: 'dc-analytics',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Content Analytics (Retention, CTR & Conversion) + AI Verification',
        level: 'Intermediate',
        estimatedDuration: '2–3 weeks',
        templateKey: 'ai_workplace_literacy',
        whyItMatters: 'Diagnosing whether a post failed due to weak packaging (low CTR), weak intro (30-second drop-off), or shallow substance—while never publishing unverified AI fluff—grows channels reliably.',
        whereUsedInRealWork: 'Weekly creator/brand retrospectives and SEO content audits.',
        handsOnProjectId: 'dc-proj-2',
        jobDescriptionRelevance: 'Analytical iteration separates strategic content leads from hobby posters.',
        prerequisiteIds: ['dc-production', 'dc-repurpose'],
        nextRecommendedIds: ['dc-monetize']
      }),
      buildSkillNode({
        id: 'dc-monetize',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Ethical Sponsorships, Disclosure & Audience Trust',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Transparent paid disclosure (ASCI/FTC norms) and genuine product vetting protect your audience reputation for years.',
        whereUsedInRealWork: 'Brand partnerships, media kits, and editorial ethics.',
        handsOnProjectId: 'dc-proj-2',
        jobDescriptionRelevance: 'Mature commercial judgment sought by established brands and agencies.',
        prerequisiteIds: ['dc-analytics'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Audience-first scripting & copywriting', 'Video/audio editing & thumbnail craft', 'Editorial calendar execution', 'Retention & engagement analytics'],
      technicalSkills: ['Hook & narrative scripting', 'Editing (DaVinci Resolve/CapCut/Premiere) & Figma/Canva', 'Analytics interpretation (CTR, Watch Time, Reads)'],
      softSkills: ['Consistent publishing discipline', 'Authentic curiosity', 'Receptive to analytics feedback'],
      softwareAndTools: ['DaVinci Resolve / CapCut', 'Figma / Canva', 'Notion / Google Sheets', 'YouTube Studio / Analytics'],
      commonResponsibilities: ['Publishing multi-format educational or brand content', 'Running monthly editorial calendars', 'Iterating based on retention analytics'],
      typicalWorkTasks: ['Editing an 8-minute product walkthrough with crisp captions and B-roll', 'Turning a webinar transcript into a high-read newsletter + 3 short clips'],
      qualificationsNeeded: ['Live published portfolio (articles, newsletters, video explainers, or brand case studies) matters far more than degree title'],
      waysToDemonstrateCompetency: ['3 polished shipped pieces across formats (e.g., 1 article + 1 short explainer + 1 carousel)', 'Analytics retrospective showing how iteration improved CTR or retention'],
      honestyNote: 'Building an authentic audience takes sustained months of consistent helpful output; avoid fake follower metrics or uncredited reposting.'
    },
    practicalProjects: [
      {
        id: 'dc-proj-1',
        title: 'Multi-Format Explainer Pack (Script -> 90s Video + 2 Thumbnails)',
        level: 'Beginner',
        purpose: 'Prove ability to take an idea from audience research through engaging script, clean audio/video edit, and mobile-clear packaging.',
        skillsRequired: ['Retention scripting', 'Audio/video editing', 'Thumbnail hierarchy'],
        instructions: 'Choose one genuinely useful student or career tip, script a 90s explainer, record/edit cleanly with captions, and design 2 contrasting thumbnails.',
        stepsToComplete: ['Write 3 hook variations and final tight script.', 'Edit cleanly with captions & licensed background audio.', 'Test thumbnail readability at 150px mobile scale.'],
        toolsRequired: ['Phone/Screen Recorder', 'DaVinci Resolve / CapCut', 'Figma/Canva'],
        whatYouWillLearn: ['Visual pacing and clear packaging'],
        whatYouCanDemonstrate: 'Hands-on Digital Content Producer craft.'
      },
      {
        id: 'dc-proj-2',
        title: 'Pillar-to-Micro Repurposing Calendar & Performance Audit',
        level: 'Intermediate',
        purpose: 'Showcase systematic content operations and honest metric diagnosis.',
        skillsRequired: ['Content calendar ops', 'Multi-platform adaptation', 'Retention/CTR thinking'],
        instructions: 'Turn 1 deep topic guide into a 5-piece cross-channel sprint (Newsletter, LinkedIn Carousel, 2 Shorts, Blog Summary) with clear KPI tracking metrics.',
        stepsToComplete: ['Create structured Notion/Sheet editorial tracker.', 'Draft platform-native adaptations.', 'Document target KPIs and A/B test plan for packaging.'],
        toolsRequired: ['Notion / Excel', 'Canva / Figma'],
        whatYouWillLearn: ['Sustainable multi-channel publishing systems'],
        whatYouCanDemonstrate: 'Content Strategist & Social Media Lead readiness.'
      }
    ]
  },

  {
    id: 'social-sciences',
    title: 'Social Sciences',
    tagline: 'Analyze societies, economies, public institutions, governance, and community development using empirical fieldwork, policy analysis, and data.',
    about: {
      whatIsIt: 'Social Sciences—including Economics, Sociology, Political Science, Public Policy, Geography, and Development Studies—study how social structures, policies, markets, and institutions affect human lives.',
      whatProfessionalsDo: 'Social Science professionals evaluate government and NGO welfare programs, analyze demographic/economic surveys, conduct participatory fieldwork, advise ESG/sustainability initiatives, and draft public policy briefs.',
      dailyResponsibilities: [
        'Examine census, NSSO, household survey, or socioeconomic indicators cleanly',
        'Conduct community interviews, focus groups, and ethical field observations',
        'Evaluate whether public or CSR programs actually reached target beneficiaries',
        'Write actionable policy briefs, impact evaluations, and grant reports'
      ],
      whereTheyWork: ['Public Policy Think Tanks & Legislative Fellowships', 'NGOs, Foundations & CSR Departments', 'Multilateral & Development Agencies (UN, World Bank, State Missions)', 'ESG, Urban Planning & Economic Consultancies'],
      relevantIndustries: ['Public Policy & Governance', 'Social Impact & NGOs', 'Corporate CSR & ESG', 'Economic & Urban Consulting', 'Journalism & Academia'],
      careerOpportunities: ['Policy Analyst / Fellow', 'Monitoring & Evaluation (M&E) Associate', 'Development / Field Researcher', 'CSR / ESG Program Coordinator', 'Economist / Urban Planner (Master’s track)'],
      educationalQualifications: ['B.A./B.Sc -> M.A./MPP/MSW in Economics, Sociology, Political Science, Public Policy, or Development Studies'],
      thingsToUnderstandBeforeChoosing: [
        'Empathy alone does not design effective policy—rigorous Monitoring & Evaluation (M&E), budgets, and unintended-consequence analysis are vital.',
        'Combining qualitative field empathy with Excel/Stats/GIS data makes Social Science graduates stand out sharply in policy and CSR hiring.'
      ]
    },
    stages: makeOtherStages('Social Sciences', 'Policy Analysis + M&E + Fieldwork + Data'),
    nodes: [
      buildSkillNode({
        id: 'ss-theory-institutions',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Social Institutions, Public Policy & Economic Reasoning',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding how laws, local governance (Panchayati Raj / Urban bodies), public budgets, market incentives, and social stratification shape real-world outcomes.',
        whyItMatters: 'Well-meaning programs fail repeatedly when designers ignore local power dynamics, budget constraints, and behavioral incentives.',
        whereUsedInRealWork: 'Legislative research, civic advocacy, and CSR strategy.',
        whatToLearn: ['Stakeholder & institutional power mapping', 'Public budget & fiscal trade-off literacy', 'Logical Framework (Inputs -> Activities -> Outputs -> Outcomes -> Impact)'],
        learningGuidance: [
          {
            heading: '1. Distinguish Outputs from Outcomes',
            explanation: 'Distributing 1,000 textbooks is an Output; whether children actually improve reading fluency 6 months later is an Outcome.',
            keyConcepts: ['Outputs vs Outcomes', 'Stakeholder Mapping', 'Institutional Incentives']
          }
        ],
        freeResources: [
          { title: 'PRS Legislative Research (India Policy Briefs)', provider: 'PRS India', url: 'https://prsindia.org/', resourceType: 'Official Docs' },
          ytSearchResource('Public Policy Analysis & Theory of Change Explained', 'public policy analysis theory of change inputs outputs outcomes')
        ],
        practicalActivity: {
          title: 'Build a Theory of Change Map for a Local Civic Issue',
          steps: ['Pick one issue (urban waste, school attendance, or water access).', 'Map Inputs -> Outputs -> Measurable Outcomes and 2 unintended risks.'],
          outcome: 'Crisp Theory of Change diagram.'
        },
        handsOnProjectId: 'ss-proj-1',
        jobDescriptionRelevance: 'Core thinking evaluated in Policy Fellowships, Development Consulting, and MSW/MPP tracks.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ss-field', 'ss-data']
      }),
      buildSkillNode({
        id: 'ss-field',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Ethical Fieldwork, Focus Groups & Qualitative Coding',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Conducting respectful community focus groups and stakeholder interviews, preventing researcher power bias, and coding themes systematically.',
        whyItMatters: 'Survey numbers tell WHAT happened; thoughtful listening in communities reveals WHY.',
        whereUsedInRealWork: 'Needs assessments, NGO baseline studies, and impact evaluations.',
        whatToLearn: ['Informed consent in local languages & respectful interviewing', 'Triangulating claims across diverse community voices', 'Thematic matrix coding of field notes'],
        learningGuidance: [
          {
            heading: '1. Listen Without Preaching',
            explanation: 'Fieldwork fails when outsiders lecture respondents—ask open questions and verify sensitive claims safely.',
            keyConcepts: ['Focus Group Discussions', 'Triangulation', 'Ethical Consent']
          }
        ],
        freeResources: [
          { title: 'J-PAL Poverty Action Research Resources', provider: 'J-PAL', url: 'https://www.povertyactionlab.org/research-resources', resourceType: 'Guide' },
          ytSearchResource('Fieldwork Focus Groups & Monitoring Evaluation M&E Basics', 'monitoring and evaluation M&E qualitative fieldwork focus groups')
        ],
        practicalActivity: {
          title: 'Design an Ethical Community Interview Protocol',
          steps: ['Draft consent script + 8 open-ended questions for a local civic service evaluation (e.g., public library or transit accessibility).'],
          outcome: 'Field-ready interview protocol.'
        },
        handsOnProjectId: 'ss-proj-1',
        jobDescriptionRelevance: 'Essential for NGO Program Associates, CSR teams, and Development Consultants.',
        prerequisiteIds: ['ss-theory-institutions'],
        nextRecommendedIds: ['ss-me-excel']
      }),
      buildSkillNode({
        id: 'ss-data',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 2,
        title: 'Demographic & Socioeconomic Data Literacy (Stats + Excel)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'statistics_probability',
        whyItMatters: 'Checking per-capita adjustments, inflation-adjusted spending, and sample bias prevents distorted policy claims.',
        whereUsedInRealWork: 'Census/NFHS/PLFS analysis and district impact scorecards.',
        handsOnProjectId: 'ss-proj-2',
        jobDescriptionRelevance: 'Quantitative comfort makes Social Science graduates highly competitive for Policy & M&E roles.',
        prerequisiteIds: ['ss-theory-institutions'],
        nextRecommendedIds: ['ss-me-excel']
      }),
      buildSkillNode({
        id: 'ss-me-excel',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Monitoring & Evaluation (M&E) Tracking in Excel',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Donors, governments, and CSR boards require structured Excel trackers measuring program targets across districts.',
        whereUsedInRealWork: 'Quarterly CSR/NGO impact dashboards and survey tabulations.',
        handsOnProjectId: 'ss-proj-2',
        jobDescriptionRelevance: 'Excel Pivot + M&E tracking appears in nearly every Program & M&E Associate posting.',
        prerequisiteIds: ['ss-field', 'ss-data'],
        nextRecommendedIds: ['ss-policy-brief']
      }),
      buildSkillNode({
        id: 'ss-policy-brief',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Policy Memos, Stakeholder Advocacy & Grant Writing',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Busy administrators read 2-page action briefs—not 70-page theses; clear writing drives real policy change.',
        whereUsedInRealWork: 'Think tanks, legislative briefs, and CSR funding pitches.',
        handsOnProjectId: 'ss-proj-2',
        jobDescriptionRelevance: 'Policy memo writing samples are standard screening tests.',
        prerequisiteIds: ['ss-me-excel'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Policy & institutional analysis', 'Monitoring & Evaluation (M&E)', 'Qualitative fieldwork & interviews', 'Socioeconomic data & brief writing'],
      technicalSkills: ['Theory of Change / Logical Frameworks', 'Applied Stats & Intermediate Excel', 'Survey/Focus group design'],
      softSkills: ['Cultural humility & listening', 'Objective analytical balance', 'Clear multi-stakeholder writing'],
      softwareAndTools: ['Microsoft Excel', 'KoboToolbox / Google Forms', 'QGIS (optional GIS bonus)', 'Zotero'],
      commonResponsibilities: ['Evaluating program outcomes', 'Conducting district/community consultations', 'Drafting policy briefs and donor reports'],
      typicalWorkTasks: ['Cleaning a 400-household baseline survey in Excel Pivot Tables', 'Summarizing a parliamentary bill into a 2-page brief'],
      qualificationsNeeded: ['B.A./M.A. in Economics, Political Science, Sociology, Public Policy, or MSW + M&E/policy writing samples'],
      waysToDemonstrateCompetency: ['2-page Policy Brief backed by public Census/NFHS/PRS data', 'Complete Theory of Change + M&E indicator framework for a local initiative'],
      honestyNote: 'Development & policy careers bridge grassroots empathy with rigorous budgets and honest impact measurement.'
    },
    practicalProjects: [
      {
        id: 'ss-proj-1',
        title: 'Civic Theory of Change & M&E Indicator Framework',
        level: 'Beginner',
        purpose: 'Practice designing measurable social/civic programs instead of vague good intentions.',
        skillsRequired: ['Logical framework', 'Stakeholder mapping', 'Ethical fieldwork design'],
        instructions: 'Select a community challenge (e.g., library access or local sanitation), build a Logic Model, define 6 measurable indicators, and draft ethical field questions.',
        stepsToComplete: ['Map primary & secondary stakeholders.', 'Build Inputs -> Outputs -> Outcomes table.', 'Draft consented interview guide with risk safeguards.'],
        toolsRequired: ['Docs / Slides'],
        whatYouWillLearn: ['Preventing vanity output metrics'],
        whatYouCanDemonstrate: 'Program Associate & CSR readiness.'
      },
      {
        id: 'ss-proj-2',
        title: 'District Socioeconomic Scorecard & 2-Page Policy Brief',
        level: 'Intermediate',
        purpose: 'Combine real public government/survey statistics with concise policy recommendations.',
        skillsRequired: ['Excel Pivot Tables', 'Demographic math', 'Policy writing'],
        instructions: 'Compare 5 districts or states using verified public indicators (literacy, health access, or labor participation) in Excel and draft a 2-page policy brief.',
        stepsToComplete: ['Clean public CSV indicators and normalize per-capita rates.', 'Create clear comparative charts.', 'Write concise Policy Problem -> Evidence -> Options -> Trade-offs memo.'],
        toolsRequired: ['Microsoft Excel', 'Docs'],
        whatYouWillLearn: ['Fair statistical normalization across population sizes'],
        whatYouCanDemonstrate: 'Policy Analyst & Think-Tank Fellowship readiness.'
      }
    ]
  },

  {
    id: 'operations',
    title: 'Operations',
    tagline: 'Coordinate logistics, facilities, service delivery, inventory flows, quality checks, and team execution across physical and service industries.',
    about: {
      whatIsIt: 'Operations (Operational Delivery & Service Execution) keeps factories, hospitals, warehouses, campuses, hotels, and logistics hubs running safely, smoothly, and on schedule every day.',
      whatProfessionalsDo: 'Operations Specialists plan daily shift rosters and dispatch schedules, oversee quality/safety compliance, resolve urgent supply or service breakdowns, track throughput and cost per unit, and implement continuous lean improvements.',
      dailyResponsibilities: [
        'Run daily shift briefings, resource allocation, and dispatch/service schedules',
        'Monitor on-time fulfillment, safety/quality checklists, and equipment readiness',
        'Resolve immediate delivery exceptions, vendor delays, or customer bottlenecks calmly',
        'Track weekly throughput, waste/defect reduction, and unit cost metrics in Excel'
      ],
      whereTheyWork: ['Logistics, warehousing & fleet hubs', 'Hospitals, hospitality & retail chains', 'Manufacturing plants & industrial facilities', 'EdTech, campus & service operations'],
      relevantIndustries: ['Logistics & Fleet Fulfillment', 'Manufacturing & Plant Ops', 'Hospitality & Healthcare Ops', 'Retail Stores & Warehousing'],
      careerOpportunities: ['Operations Coordinator / Shift Supervisor', 'Logistics & Hub Executive', 'Facility & Quality Ops Specialist', 'Supply & Dispatch Planner', 'Plant / Regional Operations Manager'],
      educationalQualifications: ['Any Degree or Diploma (BBA, B.Com, B.Tech, Hospitality/Logistics)', 'Strong operational discipline, Excel fluency, and safety/Lean Six Sigma foundations'],
      thingsToUnderstandBeforeChoosing: [
        'Unlike pure desk jobs, Operational Delivery often involves dynamic shift coordination, frontline people management, and immediate problem-solving when real-world delays happen.',
        'Respecting frontline teams while holding clear checklist standards builds high-trust operational leadership.'
      ]
    },
    stages: makeOtherStages('Operations', 'Shift Scheduling + Quality/Safety + Logistics + Excel KPIs'),
    nodes: [
      buildSkillNode({
        id: 'ops-flow-safety',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 1,
        title: 'Operational Flow, Capacity & Workplace Quality/Safety',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding throughput capacity, shift handovers, 5S workplace organization, safety/quality compliance checklists, and preventive maintenance.',
        whyItMatters: 'One missed safety check or disorganized warehouse bay creates cascading delays and injuries.',
        whereUsedInRealWork: 'Warehouses, hospital clinics, factory floors, and event logistics.',
        whatToLearn: ['Throughput, Capacity Utilization & Bottleneck math', '5S (Sort, Set in order, Shine, Standardize, Sustain) visual discipline', 'Quality checklists & incident escalation protocols'],
        learningGuidance: [
          {
            heading: '1. Standardize Before Speeding Up',
            explanation: 'Speeding up a chaotic workstation only produces faster errors—apply 5S organization and clear checklists first.',
            keyConcepts: ['5S Discipline', 'Capacity vs Demand', 'Quality Checklists']
          }
        ],
        freeResources: [
          { title: 'ASQ Lean & 5S Quality Guides', provider: 'American Society for Quality', url: 'https://asq.org/quality-resources/lean', resourceType: 'Guide' },
          ytSearchResource('5S Lean Operations Capacity Bottlenecks Explained', '5S methodology lean operations throughput bottleneck capacity planning')
        ],
        practicalActivity: {
          title: 'Design a 5S Audit & Shift Handover Checklist',
          steps: ['Create a crisp 10-point opening/closing shift checklist for a busy clinic reception, campus lab, or retail stockroom.'],
          outcome: 'Practical operational handover standard.'
        },
        handsOnProjectId: 'ops-proj-1',
        jobDescriptionRelevance: 'Core topic in Operations Supervisor & Supply Hub interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ops-excel', 'ops-logistics']
      }),
      buildSkillNode({
        id: 'ops-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Conceptual Clarity & Core Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Shift & Dispatch Logs',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Tracking daily attendance, dispatch counts, and defect totals quickly relies on clean spreadsheets.',
        whereUsedInRealWork: 'Shift handover sheets and daily hub trackers.',
        handsOnProjectId: 'ops-proj-1',
        jobDescriptionRelevance: 'Required daily literacy in almost every operations team.',
        prerequisiteIds: ['ops-flow-safety'],
        nextRecommendedIds: ['ops-kpi-excel']
      }),
      buildSkillNode({
        id: 'ops-logistics',
        stageNumber: 2,
        stageTitle: 'Stage 2: Domain Methods & Applied Tools',
        orderInStage: 1,
        title: 'Scheduling, Dispatch Coordination & Vendor Execution',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Planning weekly staff shift rosters cleanly around peak demand, coordinating last-mile/vendor arrivals, and handling sudden disruptions calmly.',
        whyItMatters: 'Overstaffing quiet hours wastes payroll while understaffing rush hours breaks customer SLAs.',
        whereUsedInRealWork: 'Courier hubs, hospital appointments, retail stores, and fleet routing.',
        whatToLearn: ['Demand-aligned shift scheduling & peak buffers', 'First-In-First-Out (FIFO) inventory rotation', 'Calm exception triage when vehicles or vendors run late'],
        learningGuidance: [
          {
            heading: '1. Build Peak-Hour Buffers Deliberately',
            explanation: 'Never schedule 100% of capacity back-to-back with zero slack; small delays compound exponentially without small recovery windows.',
            keyConcepts: ['Peak Shift Rosters', 'FIFO Rotation', 'Exception Playbooks']
          }
        ],
        freeResources: [
          { title: 'Supply Chain & Logistics Fundamentals', provider: 'OpenLearn / Logistics Guides', url: 'https://www.open.edu/openlearn/', resourceType: 'Free Course' },
          ytSearchResource('Warehouse Operations FIFO Dispatch & Shift Scheduling', 'warehouse logistics operations FIFO shift scheduling dispatch coordination')
        ],
        practicalActivity: {
          title: 'Build a Weekly Peak-Aligned Shift Roster',
          steps: ['Given hourly customer/order demand across Mon–Sun and 8 staff members (max 48h/week, 1 off day), schedule balanced coverage in Excel.'],
          outcome: 'Conflict-free weekly staffing roster.'
        },
        handsOnProjectId: 'ops-proj-2',
        jobDescriptionRelevance: 'Directly aligns with Hub Executive, Store Ops, and Coordinator roles.',
        prerequisiteIds: ['ops-flow-safety'],
        nextRecommendedIds: ['ops-kpi-excel']
      }),
      buildSkillNode({
        id: 'ops-kpi-excel',
        stageNumber: 3,
        stageTitle: 'Stage 3: Synthesis, Evidence & Critique',
        orderInStage: 1,
        title: 'Cost-Per-Unit, Defect & SLA Analytics (Intermediate Excel)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Pinpointing which shift, route, or machine creates the highest scrap or late dispatches turns gut feelings into targeted savings.',
        whereUsedInRealWork: 'Weekly plant/hub KPI scorecards and cost-per-order audits.',
        handsOnProjectId: 'ops-proj-2',
        jobDescriptionRelevance: 'Excel Pivot + defect/SLA analysis moves coordinators into Manager tracks.',
        prerequisiteIds: ['ops-excel', 'ops-logistics'],
        nextRecommendedIds: ['ops-leadership']
      }),
      buildSkillNode({
        id: 'ops-leadership',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Readiness & Ethical Practice',
        orderInStage: 1,
        title: 'Frontline Communication, Coaching & Incident Debriefs',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Running crisp 10-minute shift huddles and blameless post-incident debriefs builds loyal, high-performing frontline teams.',
        whereUsedInRealWork: 'Daily shift standups and regional operations reviews.',
        handsOnProjectId: 'ops-proj-2',
        jobDescriptionRelevance: 'People leadership + reliability defines great Operations Managers.',
        prerequisiteIds: ['ops-kpi-excel'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Shift & resource scheduling', 'Quality & safety checklist enforcement', 'Dispatch / service coordination', 'Throughput & cost KPI tracking'],
      technicalSkills: ['5S / Lean fundamentals & FIFO', 'Intermediate Excel (Pivot Tables, XLOOKUP, rosters)', 'Root Cause Analysis'],
      softSkills: ['Calm composure during urgent disruptions', 'Fair frontline team communication', 'Accountability'],
      softwareAndTools: ['Microsoft Excel', 'WMS / ERP / Fleet dashboards', 'Checklists & ticketing tools'],
      commonResponsibilities: ['Managing daily operational targets', 'Reducing waste, delays & safety incidents', 'Coordinating vendors & frontline shifts'],
      typicalWorkTasks: ['Adjusting dispatch plan when 2 delivery vans break down mid-morning', 'Auditing weekly defect/damage rates across shifts in Excel'],
      qualificationsNeeded: ['Degree or Diploma + demonstrated coordination initiative, Excel KPI skills, and reliability'],
      waysToDemonstrateCompetency: ['Excel Demand-Based Shift Roster + Peak Buffer Planner', 'Weekly Hub Cost-Per-Order & Defect Pivot Scorecard'],
      honestyNote: 'Service and logistics operations often follow customer-peak hours including early mornings, weekends, or rotational shifts—verify role schedules upfront.'
    },
    practicalProjects: [
      {
        id: 'ops-proj-1',
        title: '5S Workplace Standard & Shift Handover System',
        level: 'Beginner',
        purpose: 'Eliminate lost time and missed handoffs in a busy multi-shift environment.',
        skillsRequired: ['5S visual standards', 'Checklist design', 'Handover clarity'],
        instructions: 'Design a complete Shift Handover log and 5S visual audit scorecard tailored to a clinic, stockroom, or local hub.',
        stepsToComplete: ['Define clear handover fields (pending tasks, equipment issues, stock alerts).', 'Create 5S scoring sheet (0–5 scale).', 'Write brief 10-minute shift huddle guide.'],
        toolsRequired: ['Excel / Docs'],
        whatYouWillLearn: ['Preventing shift-to-shift communication drops'],
        whatYouCanDemonstrate: 'Disciplined Frontline Operations readiness.'
      },
      {
        id: 'ops-proj-2',
        title: 'Demand-Aligned Shift Roster & Unit-Cost Operations Scorecard',
        level: 'Intermediate',
        purpose: 'Connect hourly staffing coverage directly to throughput efficiency and cost-per-order in Excel.',
        skillsRequired: ['Excel formulas', 'Pivot Tables', 'Capacity planning'],
        instructions: 'Build an interactive Excel workbook matching 8 staff shifts against hourly order peaks and analyzing weekly cost-per-order & defect %.',
        stepsToComplete: ['Model hourly capacity vs order demand.', 'Verify labor law rest-day constraints with formulas.', 'Summarize weekly unit cost & delay causes in Pivot Charts.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Balancing service SLAs against labor/cost efficiency'],
        whatYouCanDemonstrate: 'Operations Coordinator & Hub Manager capability.'
      }
    ]
  }
];

export const OTHER_FIELDS_CAREERS: CareerPathwayDefinition[] = OTHER_BLUEPRINTS.map((bp) => ({
  id: bp.id,
  categoryId: 'other_fields',
  categoryLabel: 'Other Fields',
  title: bp.title,
  tagline: bp.tagline,
  educationSystemNote: bp.educationSystemNote,
  about: bp.about,
  stages: bp.stages,
  nodes: bp.nodes,
  jobRequirements: bp.jobRequirements,
  practicalProjects: bp.practicalProjects
}));
