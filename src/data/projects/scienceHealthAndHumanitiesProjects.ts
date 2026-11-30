import { IndustryProject } from '../../types';
import { createProject, VERIFIED_TOOLS } from './projectTypesAndMeta';

export const SCIENCE_HEALTH_AND_HUMANITIES_PROJECTS: IndustryProject[] = [
  // ===========================================================================
  // STREAM 5: SCIENCE, LIFE SCIENCES & HEALTHCARE
  // Specialization 1: Clinical, Allied Health & Public Health (4 projects)
  // ===========================================================================
  createProject({
    id: 'sci_clin_1',
    title: 'Seasonal Vector-Borne & Waterborne Illness Awareness Audit (Open Public Data)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Clinical, Allied Health & Public Health',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Public Health Data Study & Awareness Brief',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Preventable seasonal illnesses surge around monsoon months when communities overlook early sanitation checklists. Analyze public district-level surveillance summaries alongside an optional, anonymous community sanitation-awareness tally to design a bilingual prevention guide.',
    fieldRelevance:
      'Introduces B.Sc. Nursing, Public Health, and Allied-Health undergraduates to epidemiological trend reading, prevention communication, and non-clinical public health awareness.',
    learningOutcomes: [
      'Calculate simple seasonal incidence rates per 10,000 population from public health summaries.',
      'Compare symptom-red-flag escalation pathways vs. home prevention habits.',
      'Design an evidence-referenced community prevention leaflet.'
    ],
    prerequisites: ['Basic biology (infectious disease transmission)', 'Percentage & ratio math'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use publicly published district health bulletins or open government health datasets (`data.gov.in` / WHO fact sheets). Do NOT collect medical histories or patient names.',
    safetyAndEthicsNote:
      'Educational public-health awareness study only—never provide clinical diagnosis, medication advice, or collect identifiable patient records.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Gather Public Seasonal Incidence Summaries',
        toolUsed: 'Open Government Data (data.gov.in)',
        instruction: 'Download 3–5 years of aggregated state or district dengue/malaria/diarrheal counts (or build a cited classroom summary table).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Monthly Trend Curves',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Normalize raw case totals per 100,000 residents and plot monthly bar/line charts showing monsoon peaks.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Draft Community Prevention Checklist',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write a 1-page visual awareness guide focusing on standing-water elimination, safe drinking water, and when to visit a primary health center.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Verify Sources & Format Report',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Cite WHO, ICMR, or Ministry of Health educational guidelines accurately in your references section.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Public Data Selection', tasksSummary: 'Extract seasonal aggregated numbers and check source dates.' },
      { timeframe: 'Week 2', milestoneTitle: 'Trend Charts & Interpretation', tasksSummary: 'Build normalized spreadsheets and identify peak-risk months.' },
      { timeframe: 'Week 3', milestoneTitle: 'Prevention Brief & Review', tasksSummary: 'Produce 1-page community leaflet and sample academic report.' }
    ],
    deliverables: [
      'Aggregated public-health trend workbook (`public_health_trends.ods`)',
      'One-page community sanitation & early-referral awareness leaflet',
      'Short college-style report with cited government/WHO sources'
    ],
    evaluationChecklist: [
      { id: 'sci_clin_1_c1', criterion: 'Normalized Rate Accuracy', weightLabel: '30%', checkDetail: 'Uses rates per population rather than misleading raw counts across districts.' },
      { id: 'sci_clin_1_c2', criterion: 'Non-Clinical Safety Boundary', weightLabel: '25%', checkDetail: 'Encourages qualified medical care rather than home prescribing.' },
      { id: 'sci_clin_1_c3', criterion: 'Source Citation Hygiene', weightLabel: '25%', checkDetail: 'Every statistic links to a named public bulletin or simulated note.' },
      { id: 'sci_clin_1_c4', criterion: 'Leaflet Clarity', weightLabel: '20%', checkDetail: 'Plain, respectful language readable by students and families.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present a single before/after monsoon trend chart and walk through 3 practical community prevention actions.',
      'Highlight data literacy and public health communication skills.'
    ],
    advancedExtension:
      'Add a district-wise rainfall vs. lagged case-count correlation check using public meteorological summaries.',
    reportApplicable: true,
    skillsPracticed: ['Epidemiological Rate Math', 'Public Health Data Literacy', 'Health Communication', 'Citation Accuracy'],
    techStack: ['Open Public Health Data', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Normalized seasonal public-health chart deck and a 1-page non-clinical community awareness leaflet.',
    aiIntegrationNote: 'Use AI to simplify technical public-health terms into plain language—verify all epidemiological facts against official WHO/MoHFW briefs.'
  }),

  createProject({
    id: 'sci_clin_2',
    title: 'Hospital Outpatient Waiting-Time & Triage Flow Simulation',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Clinical, Allied Health & Public Health',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Healthcare Operations Simulation & Flow Study',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Public and teaching hospital outpatient departments (OPDs) face morning registration bottlenecks that delay elderly or urgent visitors. Build a synthetic queue simulation to test staggered token slots and fast-track triage desk staffing.',
    fieldRelevance:
      'Connects Allied Health, Nursing, and Healthcare Management students with real hospital workflow bottlenecks using safe synthetic arrival logs.',
    learningOutcomes: [
      'Map OPD patient touchpoints (registration, vitals, consultation, pharmacy).',
      'Model average wait times across baseline vs. staggered appointment scenarios.',
      'Recommend staffing and signage adjustments grounded in queuing evidence.'
    ],
    prerequisites: ['Spreadsheet formulas (AVERAGE, PERCENTILE)', 'Basic healthcare workflow awareness'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 200 synthetic morning OPD visit timestamps (`arrival_min`, `vitals_min`, `consult_min`, `priority_flag`) representing typical rush-hour skew. Never record real hospital patient data or names.',
    safetyAndEthicsNote:
      'Simulation only—do not photograph patients, shadow restricted wards without written institutional permission, or use real Electronic Health Records.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draw Current OPD Process Map',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Map the end-to-end visitor flow from token counter to vitals desk, consultation room, and exit.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Create Synthetic Rush-Hour Log',
        toolUsed: 'Google Sheets',
        instruction: 'Simulate 200 morning arrivals clustered between 8:30 AM and 10:30 AM with vitals and consult durations.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Test Staggered Slots & Fast-Track Desk',
        toolUsed: 'Python / Google Colab',
        instruction: 'Compare baseline single-queue wait time (mean and 90th percentile) against 30-minute staggered arrival windows and a dedicated senior/urgent vitals lane.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Synthesize Flow Improvement Brief',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Document bottlenecks, queue reduction %, signage ideas, and simulation assumptions.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Workflow Map & Arrival Model', tasksSummary: 'Complete OPD flowchart and 200-row synthetic arrival sheet.' },
      { timeframe: 'Week 2', milestoneTitle: 'Baseline Queue Metrics', tasksSummary: 'Compute average, median, and 90th-percentile waiting minutes.' },
      { timeframe: 'Week 3', milestoneTitle: 'Scenario Testing & Trade-offs', tasksSummary: 'Evaluate staggered slots + dual vitals station.' },
      { timeframe: 'Week 4', milestoneTitle: 'Final Report', tasksSummary: 'Complete charts, signage checklist, and academic write-up.' }
    ],
    deliverables: [
      'OPD touchpoint diagram (PNG/SVG)',
      'Synthetic queue simulation sheet / Colab notebook',
      'Healthcare flow optimization report'
    ],
    evaluationChecklist: [
      { id: 'sci_clin_2_c1', criterion: 'Realistic Queue Assumptions', weightLabel: '25%', checkDetail: 'Arrival cluster and service durations reflect plausible clinic constraints.' },
      { id: 'sci_clin_2_c2', criterion: 'Percentile Reporting', weightLabel: '30%', checkDetail: 'Reports both mean and worst-10% waiting times rather than averages alone.' },
      { id: 'sci_clin_2_c3', criterion: 'Privacy & Ethics Compliance', weightLabel: '20%', checkDetail: 'Zero real patient identifiers; synthetic setup documented clearly.' },
      { id: 'sci_clin_2_c4', criterion: 'Actionable Recommendations', weightLabel: '25%', checkDetail: 'Low-cost operational improvements (signage, slot windows) evaluated realistically.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show side-by-side histograms of waiting time before and after staggered slot windows.',
      'Useful for BHA, MPH, B.Sc Nursing, and Healthcare Analytics portfolios.'
    ],
    advancedExtension:
      'Add a no-show rate sensitivity parameter (e.g., 10% vs. 20% missed slots) to see how overbooking affects doctor idle time vs. patient wait.',
    reportApplicable: true,
    skillsPracticed: ['Healthcare Workflow Mapping', 'Discrete Queue Simulation', 'Bottleneck Analysis', 'Service Operations'],
    techStack: ['Diagrams.net', 'Google Sheets', 'Python / Google Colab'],
    expectedOutput: 'Simulated OPD bottleneck study comparing baseline vs. staggered-slot waiting times.',
    aiIntegrationNote: 'Use AI to review Python queue loop logic—verify timestamps and queue arithmetic manually on a 10-patient trace.'
  }),

  createProject({
    id: 'sci_clin_3',
    title: 'Post-Injury Physiotherapy Adherence & Ergonomic Self-Check Guide (Educational)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Clinical, Allied Health & Public Health',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Allied Health Education Study & Anonymous Survey',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Desk-based college students frequently report neck and lower-back stiffness from prolonged laptop posture, yet few know evidence-based ergonomic habits or when to seek professional physiotherapy care. Design an anonymous campus posture-habit survey and educational ergonomics toolkit.',
    fieldRelevance:
      'Directly relevant to BPT/MPT Physiotherapy, Occupational Therapy, and Sports/Allied Health students studying preventive ergonomics and adherence barriers.',
    learningOutcomes: [
      'Design a short, anonymous questionnaire measuring desk hours and break habits.',
      'Summarize common barriers to regular posture breaks using descriptive statistics.',
      'Distinguish general preventive ergonomics from individualized clinical diagnosis.'
    ],
    prerequisites: ['Basic musculoskeletal anatomy', 'Descriptive statistics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Optionally survey 25–40 consenting adult peers anonymously with zero names/emails collected (or use a simulated 35-response benchmark sheet). Reference open WHO/OSHA office ergonomics guidelines.',
    safetyAndEthicsNote:
      'Do NOT diagnose back pain, prescribe therapeutic exercises for injured individuals, or promise pain relief. Include a clear "consult a licensed physiotherapist/physician for persistent pain or numbness" notice.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Literature & Ergonomic Benchmark Review',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Collect 4–5 peer-reviewed or official workplace-ergonomics standards (screen height, chair lumbar posture, micro-breaks).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Anonymous Habit Survey',
        toolUsed: 'Google Forms (Anonymous Survey Mode)',
        instruction: 'Draft 8 closed-ended habit questions (hours seated, screen setup, break frequency) with explicit consent text and zero personal identifiers.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Analyze Barriers & Habit Clusters',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Tabulate responses by study-hour brackets and identify the top 3 adherence obstacles (e.g., forgetting breaks during exams).'
      },
      {
        stepNumber: 4,
        stageTitle: 'Design Visual Desk-Setup Poster',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Create a 1-page printable ergonomic posture diagram with a prominent professional-referral disclaimer.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Standards & Anonymous Form', tasksSummary: 'Verify ergonomic guidelines and configure consent-first form.' },
      { timeframe: 'Week 2', milestoneTitle: 'Data Collection & Tally', tasksSummary: 'Gather anonymous responses (or simulated dataset) and summarize counts.' },
      { timeframe: 'Week 3', milestoneTitle: 'Poster & Report Completion', tasksSummary: 'Deliver visual desk guide and final academic report.' }
    ],
    deliverables: [
      'Anonymous survey instrument with consent banner',
      'Frequency breakdown spreadsheet and charts',
      'Printable ergonomic awareness poster + academic study report'
    ],
    evaluationChecklist: [
      { id: 'sci_clin_3_c1', criterion: 'Ethical Survey Design', weightLabel: '25%', checkDetail: 'Optional, anonymous, adult-consenting questions with zero PII.' },
      { id: 'sci_clin_3_c2', criterion: 'Preventive vs. Clinical Boundary', weightLabel: '30%', checkDetail: 'Clearly separates desk ergonomics from clinical physiotherapy diagnosis.' },
      { id: 'sci_clin_3_c3', criterion: 'Visual Communication Quality', weightLabel: '25%', checkDetail: 'Poster shows clear angles/distances backed by cited ergonomic guides.' },
      { id: 'sci_clin_3_c4', criterion: 'Data Synthesis', weightLabel: '20%', checkDetail: 'Insightful interpretation of break barriers rather than raw percentages only.' }
    ],
    presentationAndPortfolioGuidance: [
      'Include your printable Figma ergonomic poster alongside key survey percentages in a portfolio case study.',
      'Explain how adherence reminders work better when paired with 45-minute study blocks.'
    ],
    advancedExtension:
      'Prototype a simple browser Pomodoro micro-break checklist card highlighting 2 non-strain eye/shoulder posture resets.',
    reportApplicable: true,
    skillsPracticed: ['Preventive Ergonomics', 'Anonymous Survey Design', 'Health Behavior Analysis', 'Visual Education'],
    techStack: ['Google Forms', 'LibreOffice Calc', 'Figma', 'Zotero'],
    expectedOutput: 'Desk-habit barrier analysis and an evidence-referenced preventive ergonomics poster.',
    aiIntegrationNote: 'Use AI only to polish neutral, non-leading survey wording—double-check every anatomical reference against textbooks.'
  }),

  createProject({
    id: 'sci_clin_4',
    title: 'Rural Primary Health Center (PHC) Cold-Chain Capacity & Stockout Risk Audit',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Clinical, Allied Health & Public Health',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Public Health Logistics Capstone Study',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Routine immunization and heat-sensitive diagnostics depend on uninterrupted 2°C–8°C cold-chain equipment and timely stock replenishment. Model multi-month synthetic vial demand, power-backup holdover time, and reorder buffers across a cluster of primary clinics.',
    fieldRelevance:
      'Ideal capstone for MPH, MHA, Pharmacy Management, and Public Health students evaluating rural healthcare supply resilience.',
    learningOutcomes: [
      'Calculate cold-box volume capacity (liters per 100 doses) under synthetic population targets.',
      'Model safety-stock thresholds under seasonal demand spikes and power-outage scenarios.',
      'Draft an operational SOP checklist for daily temperature logging and escalation.'
    ],
    prerequisites: ['Public health delivery concepts', 'Spreadsheet modeling or Python basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use WHO PQS public cold-chain volume standards and open rural population statistics (`data.gov.in`) combined with synthetic clinic consumption logs.',
    safetyAndEthicsNote:
      'Planning model only—do not inspect active hospital pharmacies without authorization or publish real facility security details.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compile Public Cold-Chain Benchmarks',
        toolUsed: 'Open Government Data (data.gov.in)',
        instruction: 'Gather public catchment population figures and standard immunization schedule dose volumes per infant/year.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model Fridge Capacity & Reorder Buffers',
        toolUsed: 'Google Sheets',
        instruction: 'Build a multi-clinic capacity calculator comparing monthly peak load, buffer stock (25%), and max/min stock alerts.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Map Temperature-Excursion Escalation SOP',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Create a clear decision flowchart for power-cut holdover monitoring and quarantine labeling—following official guidelines.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Executive Policy & Logistics Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Synthesize capacity gaps, solar ice-lined refrigerator (ILR) upgrade trade-offs, and monitoring audit checklists.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Catchment Sizing & Standards', tasksSummary: 'Gather public population counts and vial-volume benchmarks.' },
      { timeframe: 'Week 2', milestoneTitle: 'Capacity & Stockout Model', tasksSummary: 'Build dynamic Google Sheets buffer and utilization tabs.' },
      { timeframe: 'Week 3', milestoneTitle: 'Outage Stress Test & SOP', tasksSummary: 'Simulate 48-hour power outage impact and draw escalation flowchart.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Capstone Brief & Review', tasksSummary: 'Finalize policy recommendations and reference list.' }
    ],
    deliverables: [
      'Multi-clinic cold-chain sizing & reorder workbook',
      'Cold-chain excursion escalation flowchart',
      'Postgraduate-level public health logistics report'
    ],
    evaluationChecklist: [
      { id: 'sci_clin_4_c1', criterion: 'Volumetric & Buffer Math', weightLabel: '30%', checkDetail: 'Accurately converts target doses into net storage liters plus safety buffer.' },
      { id: 'sci_clin_4_c2', criterion: 'Failure-Mode Scenario Testing', weightLabel: '25%', checkDetail: 'Tests both surge-campaign demand and grid power outage delays.' },
      { id: 'sci_clin_4_c3', criterion: 'SOP Clarity', weightLabel: '25%', checkDetail: 'Escalation steps align with standard WHO/UIP cold-chain rules.' },
      { id: 'sci_clin_4_c4', criterion: 'Executive Synthesis', weightLabel: '20%', checkDetail: 'Quantifies cost-vs-reliability trade-offs clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with a visual capacity-utilization bar chart showing which clinic hits >85% storage during drive weeks.',
      'Strong capstone artifact for MPH, MHA, and NGO health-operations interviews.'
    ],
    advancedExtension:
      'Add a multi-stop route planner estimating ice-pack coolant weight across 4 sub-centers.',
    reportApplicable: true,
    skillsPracticed: ['Cold-Chain Sizing', 'Public Health Supply Chain', 'Risk Modeling', 'SOP Design'],
    techStack: ['Google Sheets', 'Open Gov Data', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'Cold-chain utilization & stockout-risk spreadsheet model with an excursion-response SOP.',
    aiIntegrationNote: 'Use AI to cross-check report readability—verify all storage temperature thresholds directly from official immunization handbooks.'
  }),

  // ===========================================================================
  // Specialization 2: Biotechnology, Genetics & Microbiology (4 projects)
  // ===========================================================================
  createProject({
    id: 'sci_bio_1',
    title: 'Safe Kitchen-Grade DNA Extraction & Fruit-Yield Comparison (Household Lab)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Biotechnology, Genetics & Microbiology',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Safe Educational Experiment & Lab Observation Report',
    estimatedDuration: '1–2 Weeks',
    problemStatement:
      'First-year life-science undergraduates read about DNA structure long before seeing nucleic acids in a lab. Safely compare visible precipitated DNA strands from three non-hazardous fruits (banana, strawberry, kiwi) using household salt, mild dish detergent, and chilled rubbing alcohol under adult/lab supervision.',
    fieldRelevance:
      'Builds hands-on appreciation for cell lysis, protein separation, and alcohol precipitation—the same principles used in molecular biology extraction kits.',
    learningOutcomes: [
      'Explain the biochemical role of detergent (membrane lysis), salt (neutralizing backbone charges), and cold ethanol/isopropanol (precipitation).',
      'Run repeatable controlled trials using identical sample weights and timing.',
      'Document qualitative yield and experimental error sources cleanly.'
    ],
    prerequisites: ['Basic cell structure (cell wall, membrane, nucleus)', 'Kitchen scale or measuring spoons'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Record visual strand-volume scores (1–5 scale), filtration clarity, and time-to-precipitation across 3 replicates per fruit in a clean lab log table.',
    safetyAndEthicsNote:
      'NON-HAZARDOUS EDUCATIONAL PROTOCOL: Use only household dish soap, table salt, fruit, and store-bought chilled 70% rubbing alcohol (keep away from flames/heat, wear safety glasses/apron, wash hands, do NOT ingest solutions). No pathogens, human samples, or strong acids/bases.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Standardize Extraction Buffer & Controls',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write a fixed protocol using equal mass (e.g., 30g) of each fruit, identical lysis time (5 min), and identical chilled alcohol volume.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Perform Controlled Triplicate Trials',
        toolUsed: 'Household Safe Lab Materials (supervised)',
        instruction: 'Mash each fruit sample gently, filter through a clean coffee filter, layer chilled alcohol slowly down the glass wall, and observe after 3 minutes.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Log Observations & Ploidy Context',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Record qualitative yield scores, cloudiness notes, and compare findings against public chromosome/ploidy facts (e.g., octoploid strawberry vs. triploid banana).'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Lab Report with Error Analysis',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Explain why pectin/starch co-precipitation affects purity and cite standard textbook extraction chemistry.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1 (Days 1–3)', milestoneTitle: 'Protocol & Safety Setup', tasksSummary: 'Prepare table templates, safety checklist, and uniform sample weights.' },
      { timeframe: 'Week 1 (Days 4–7)', milestoneTitle: 'Triplicate Extraction Runs', tasksSummary: 'Execute controlled fruit comparisons and photograph clear results.' },
      { timeframe: 'Week 2', milestoneTitle: 'Analysis & Lab Report', tasksSummary: 'Compare ploidy vs. observed precipitate and write clean error discussion.' }
    ],
    deliverables: [
      'Controlled trial log table (3 fruits × 3 trials)',
      'Labeled comparison photos showing precipitated strands',
      'Scientific lab report explaining lysis, salt shielding, and purity limits'
    ],
    evaluationChecklist: [
      { id: 'sci_bio_1_c1', criterion: 'Controlled Variable Discipline', weightLabel: '30%', checkDetail: 'Keeps mass, detergent ratio, filter method, and alcohol temp constant.' },
      { id: 'sci_bio_1_c2', criterion: 'Biochemical Explanation', weightLabel: '30%', checkDetail: 'Accurately explains membrane lipids, DNA phosphate polarity, and precipitation.' },
      { id: 'sci_bio_1_c3', criterion: 'Safety Compliance', weightLabel: '20%', checkDetail: 'Documents safe handling of rubbing alcohol away from heat/flames.' },
      { id: 'sci_bio_1_c4', criterion: 'Honest Limitation Note', weightLabel: '20%', checkDetail: 'Notes that visible clump includes co-precipitated polysaccharides/pectin.' }
    ],
    presentationAndPortfolioGuidance: [
      'Include a crisp 3-column photo comparison card showing strawberry vs. banana vs. kiwi interface layers.',
      'Great science-fair or college foundation portfolio entry.'
    ],
    advancedExtension:
      'Test whether adding pineapple juice (bromelain protease) before alcohol precipitation visibly reduces protein/cloudiness.',
    reportApplicable: true,
    skillsPracticed: ['Controlled Experimentation', 'Biochemistry Fundamentals', 'Error Analysis', 'Lab Documentation'],
    techStack: ['Household Safe Reagents', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Controlled multi-fruit DNA precipitation log with biochemical interpretation and labeled photos.',
    aiIntegrationNote: 'Use AI to quiz yourself on why NaCl and cold ethanol work—verify all chemistry statements against NCERT/Campbell Biology.'
  }),

  createProject({
    id: 'sci_bio_2',
    title: 'Bioinformatics Sequence Alignment & Conserved Motif Explorer (NCBI BLAST)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Biotechnology, Genetics & Microbiology',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Computational Bioinformatics Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'How do biologists confirm whether a newly sequenced protein across species shares an evolutionary origin and functional active site? Use public NCBI GenBank/BLAST records to align hemoglobin or insulin homologs across 6 vertebrates and inspect conserved amino acid motifs.',
    fieldRelevance:
      'Core computational skill for B.Sc/M.Sc Biotechnology, Microbiology, Genetics, and Bioinformatics roles—Zero wet-lab cost.',
    learningOutcomes: [
      'Retrieve verified FASTA sequences from NCBI GenBank with accession IDs.',
      'Interpret BLAST percentage identity, query coverage, and E-value metrics.',
      'Identify conserved vs. variable residue blocks across vertebrate homologs.'
    ],
    prerequisites: ['Central dogma (DNA → RNA → Protein)', '20 amino acid properties (basic)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.ncbi,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use only public reference FASTA records from `ncbi.nlm.nih.gov` (e.g., human, mouse, zebrafish, chicken insulin or hemoglobin beta chains). Record exact accession numbers.',
    safetyAndEthicsNote:
      'Purely computational study using benign model vertebrate proteins—never analyze select pathogens or biosecurity-sensitive sequences.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Retrieve Reference FASTA Sequences',
        toolUsed: 'NCBI GenBank / BLAST',
        instruction: 'Download FASTA protein sequences for 6 vertebrate species for your chosen model gene (e.g., Insulin or RuBisCO) and record accession IDs.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Run Pairwise BLASTp Comparisons',
        toolUsed: 'NCBI GenBank / BLAST',
        instruction: 'Align the human reference sequence against the 5 other species and log % identity, positives, gaps, and E-values.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute Amino Acid Composition in Python',
        toolUsed: 'Python / Google Colab',
        instruction: 'Write a small Biopython or pure-Python script to compare sequence lengths, hydrophobic residue % and conserved positions across the FASTA file.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Summarize Evolutionary & Structural Meaning',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Discuss why active-site or disulfide-bond cysteines remain 100% conserved even across distantly related vertebrates.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'FASTA Collection & Accession Log', tasksSummary: 'Gather 6 clean verified sequences and confirm isoform consistency.' },
      { timeframe: 'Week 2', milestoneTitle: 'BLAST Matrix & Python Stats', tasksSummary: 'Tabulate BLAST scores and run Python residue composition check.' },
      { timeframe: 'Week 3', milestoneTitle: 'Conserved Motif Report', tasksSummary: 'Interpret conserved cysteines/domains and compile bibliography.' }
    ],
    deliverables: [
      'Accession-verified FASTA sequence collection',
      'BLAST identity/E-value comparison table and Python Colab notebook',
      'Bioinformatics study report explaining conserved functional domains'
    ],
    evaluationChecklist: [
      { id: 'sci_bio_2_c1', criterion: 'Accession Traceability', weightLabel: '25%', checkDetail: 'Every sequence has exact NCBI accession ID and species name.' },
      { id: 'sci_bio_2_c2', criterion: 'BLAST Metric Interpretation', weightLabel: '30%', checkDetail: 'Explains E-value and query coverage accurately—not just % identity.' },
      { id: 'sci_bio_2_c3', criterion: 'Reproducible Script', weightLabel: '25%', checkDetail: 'Python notebook cleanly parses FASTA headers and summarizes residues.' },
      { id: 'sci_bio_2_c4', criterion: 'Biological Insight', weightLabel: '20%', checkDetail: 'Links conserved residues to real structural/functional roles.' }
    ],
    presentationAndPortfolioGuidance: [
      'Include a species-similarity heatmap or % identity bar chart alongside annotated motif highlights.',
      'Demonstrates both domain biology and Python/NCBI tooling fluency.'
    ],
    advancedExtension:
      'Compare evolutionary distance vs. sequence divergence time using a simple neighbor-joining similarity matrix in Python.',
    reportApplicable: true,
    skillsPracticed: ['NCBI GenBank & BLAST', 'FASTA Parsing in Python', 'Sequence Homology', 'Molecular Evolution'],
    techStack: ['NCBI BLAST', 'Python / Google Colab', 'LibreOffice Calc', 'Zotero'],
    expectedOutput: 'Multi-species BLAST comparison table, Python FASTA analyzer notebook, and motif conservation report.',
    aiIntegrationNote: 'Use AI to review Python string-parsing syntax—always check accession numbers and BLAST outputs directly on NCBI.'
  }),

  createProject({
    id: 'sci_bio_3',
    title: 'Safe Natural Fermentation Kinetics Study (Bread Yeast & Sugar Substrates)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Biotechnology, Genetics & Microbiology',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Safe Microbiology Experiment & Kinetic Growth Curve',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Industrial bioprocesses rely on measuring how substrate type and temperature change microbial metabolic rates. Safely measure CO₂ gas displacement from food-grade baker’s yeast (`Saccharomyces cerevisiae`) across glucose, sucrose, and starch solutions at controlled warm water-bath temperatures.',
    fieldRelevance:
      'Demonstrates enzyme specificity, lag-vs-exponential metabolic kinetics, and aseptic controls safely using food-grade yeast rather than wild microbes.',
    learningOutcomes: [
      'Measure cumulative CO₂ volume (balloon circumference or water displacement) over 60 minutes.',
      'Compare yeast enzymatic speed across monosaccharide, disaccharide, and polysaccharide substrates.',
      'Plot rate curves and explain why starch requires prior amylase breakdown.'
    ],
    prerequisites: ['Cellular respiration & fermentation basics', 'Graph plotting'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Log measurements every 5 minutes for 60 minutes across 4 setups (No-sugar Control, Glucose/Dextrose, Sucrose, Cornstarch) in duplicate.',
    safetyAndEthicsNote:
      'SAFE MICROBIOLOGY RULE: Use ONLY sealed store-bought baker’s yeast (`Saccharomyces cerevisiae`)—NEVER swab toilets, soil, food spoilage, or unknown environmental plates at home. Discard yeast mixtures down the sink with plenty of water and wash hands thoroughly.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design Controlled Substrate Trials',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Fix yeast mass (e.g., 2g), sugar concentration (5% w/v), water temperature (~35°C lukewarm), and bottle headspace across all tubes.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Measure Gas Evolution Over Time',
        toolUsed: 'Safe Baker’s Yeast & Warm Water Setup',
        instruction: 'Record balloon circumference or inverted cylinder gas height every 5 minutes for 60 minutes, including a yeast-only negative control.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Plot Kinetic Curves & Slope Rates',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Graph CO₂ indicator vs. time for each substrate and compute the peak 15-minute slope rate.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Discuss Biochemical Pathway Bottlenecks',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain sucrase/invertase cleavage of sucrose vs. inability of baker’s yeast to rapidly metabolize intact starch.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Apparatus Calibration & Trial 1', tasksSummary: 'Standardize water bath temperature and run first full 60-min comparison.' },
      { timeframe: 'Week 2', milestoneTitle: 'Replicate Run & Rate Analysis', tasksSummary: 'Repeat trials for consistency and plot mean curves with error bars.' },
      { timeframe: 'Week 3', milestoneTitle: 'Bioprocess Report', tasksSummary: 'Write enzyme kinetics interpretation and industrial fermentation parallels.' }
    ],
    deliverables: [
      'Time-series kinetics dataset (`yeast_kinetics.ods`)',
      'Multi-curve fermentation chart comparing 4 substrates',
      'Microbiology/bioprocess lab report'
    ],
    evaluationChecklist: [
      { id: 'sci_bio_3_c1', criterion: 'Negative Control Included', weightLabel: '25%', checkDetail: 'Includes yeast + water (no sugar) baseline to isolate endogenous activity.' },
      { id: 'sci_bio_3_c2', criterion: 'Temperature Consistency', weightLabel: '25%', checkDetail: 'Documents starting and ending water temperatures clearly.' },
      { id: 'sci_bio_3_c3', criterion: 'Biosafety Compliance', weightLabel: '25%', checkDetail: 'Uses strictly commercial food-grade baker’s yeast and safe disposal.' },
      { id: 'sci_bio_3_c4', criterion: 'Enzymatic Reasoning', weightLabel: '25%', checkDetail: 'Correctly links lag/slope differences to sugar transport and hydrolysis.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the clean kinetic curve showing slope differences between glucose, sucrose, starch, and blank control.',
      'Good bridge project for Biotech, Food Tech, and Industrial Microbiology.'
    ],
    advancedExtension:
      'Repeat glucose fermentation across three safe temperatures (15°C, 35°C, 55°C) to observe thermal activation and enzyme denaturation.',
    reportApplicable: true,
    skillsPracticed: ['Fermentation Kinetics', 'Enzyme Specificity', 'Controlled Replicates', 'Bioprocess Interpretation'],
    techStack: ['Food-Grade Baker’s Yeast', 'LibreOffice Calc', 'Python / Google Colab'],
    expectedOutput: 'Time-series fermentation kinetic plots comparing glucose, sucrose, starch, and negative control.',
    aiIntegrationNote: 'Use AI to double-check ideal gas law unit conversions if converting balloon circumference to approximate CO₂ volume.'
  }),

  createProject({
    id: 'sci_bio_4',
    title: 'Literature-Based Gene-Variant & Drug-Target Annotation Pipeline (Public OMIM/ClinVar Summaries)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Biotechnology, Genetics & Microbiology',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Bioinformatics Data Pipeline & Annotation Brief',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Genomics trainees often face thousands of raw variant rows without a structured way to filter well-characterized clinical classifications from uncertain variants. Build a reproducible Python notebook over public reference NCBI/ClinVar example datasets to summarize variant classes, gene frequencies, and review-status evidence levels.',
    fieldRelevance:
      'Builds high-value clinical bioinformatics, data curation, and reproducible notebook habits for M.Sc Biotech, Genetics, and Computational Biology graduates.',
    learningOutcomes: [
      'Parse tab-delimited public variant annotation tables cleanly in Python.',
      'Filter entries by review-status confidence stars and variant consequence type.',
      'Summarize gene-level burden and evidence gaps without making diagnostic claims.'
    ],
    prerequisites: ['Introductory Python (pandas or csv)', 'Molecular genetics (missense, nonsense, frameshift)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.ncbi,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use public de-identified reference variant summaries from NCBI (`ncbi.nlm.nih.gov`) filtered to 1–2 well-studied example genes (e.g., CFTR or HBB subset) or a documented synthetic VCF-style CSV.',
    safetyAndEthicsNote:
      'STRICTLY EDUCATIONAL BIOINFORMATICS: Never upload private patient DNA files to public notebooks or output personal medical/genetic risk advice.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Select Public Reference Gene Dataset',
        toolUsed: 'NCBI GenBank / BLAST',
        instruction: 'Download public reference summary rows for 2 well-documented model genes (e.g., HBB and PAH) via NCBI public portals.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Clean & Categorize Variant Consequences',
        toolUsed: 'Python / Google Colab',
        instruction: 'Group entries by molecular consequence (missense, nonsense, splice, synonymous) and review-status tier.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Visualize Evidence Quality Breakdown',
        toolUsed: 'Python / Google Colab',
        instruction: 'Plot stacked charts showing how many variants carry strong expert-panel consensus vs. "Uncertain Significance (VUS)".'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Methodological Limitations Brief',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain population sampling bias in genomic databases and why automated scripts never replace genetic counselors.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Gene Selection & Schema Audit', tasksSummary: 'Inspect public NCBI summary columns and document field definitions.' },
      { timeframe: 'Week 2', milestoneTitle: 'Python Cleaning & Grouping', tasksSummary: 'Build reproducible cleaning pipeline handling missing annotations.' },
      { timeframe: 'Week 3', milestoneTitle: 'Visual Summary & VUS Audit', tasksSummary: 'Generate consequence and evidence-tier charts.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Ethics Review & Final Report', tasksSummary: 'Add genetic-counseling ethics section and finalize capstone.' }
    ],
    deliverables: [
      'Reproducible Colab / Python annotation notebook',
      'Cleaned gene-variant summary CSV and evidence-tier charts',
      'Postgraduate bioinformatics report on VUS interpretation & database bias'
    ],
    evaluationChecklist: [
      { id: 'sci_bio_4_c1', criterion: 'Pipeline Reproducibility', weightLabel: '30%', checkDetail: 'Notebook runs cleanly top-to-bottom on public reference CSVs.' },
      { id: 'sci_bio_4_c2', criterion: 'Molecular Classification Accuracy', weightLabel: '25%', checkDetail: 'Distinguishes missense, nonsense, frameshift, and synonymous cleanly.' },
      { id: 'sci_bio_4_c3', criterion: 'VUS & Database Bias Insight', weightLabel: '25%', checkDetail: 'Critically examines why uncertain variants and under-represented ancestry matter.' },
      { id: 'sci_bio_4_c4', criterion: 'Clinical Ethics Disclaimer', weightLabel: '20%', checkDetail: 'Explicitly frames output as literature-curation practice, not clinical diagnosis.' }
    ],
    presentationAndPortfolioGuidance: [
      'Showcase your evidence-tier stacked bar chart and explain what "Uncertain Significance" means in real genomics.',
      'Standout M.Sc Biotech / Bioinformatics GitHub portfolio project.'
    ],
    advancedExtension:
      'Cross-reference amino acid change positions against protein domain coordinates from NCBI RefSeq annotations.',
    reportApplicable: true,
    skillsPracticed: ['Variant Annotation Parsing', 'Python Data Curation', 'Clinical Genomics Literacy', 'Bioethics'],
    techStack: ['NCBI Portals', 'Python / Google Colab', 'VS Code', 'Zotero'],
    expectedOutput: 'Reproducible variant-consequence breakdown notebook and critical review of database evidence gaps.',
    aiIntegrationNote: 'Use AI to debug pandas grouping syntax—never rely on AI memory for specific variant pathogenicity statuses.'
  }),

  // ===========================================================================
  // Specialization 3: Pharmacy, Nutrition & Lab Diagnostics (4 projects)
  // ===========================================================================
  createProject({
    id: 'sci_phm_1',
    title: 'Packaged Food Nutrition-Label Audit vs. ICMR-NIN Daily Guidelines',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Pharmacy, Nutrition & Lab Diagnostics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Nutritional Label Analysis & Consumer Literacy Study',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Packaged snacks and drinks often display serving sizes far smaller than what a young adult actually consumes in one sitting, masking high added sugar and sodium. Audit 20 everyday packaged food labels against public ICMR-NIN / WHO daily intake reference limits.',
    fieldRelevance:
      'Builds quantitative label-reading, unit conversion, and public nutrition literacy for B.Sc. Nutrition & Dietetics, Food Science, and B.Pharm undergraduates.',
    learningOutcomes: [
      'Convert "per 100g" and "per serving" nutrition panels to realistic single-pack intake values.',
      'Compare added sugar and sodium content against WHO/ICMR-NIN reference daily ceilings.',
      'Explain deceptive serving-size framing using clean comparative bar charts.'
    ],
    prerequisites: ['Basic percentage & unit scaling (g, mg, kcal)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Record publicly printed nutrition-fact labels from 20 common grocery items (biscuits, noodles, packaged juices, savory snacks, breakfast cereals) alongside WHO/ICMR-NIN public dietary guidelines.',
    safetyAndEthicsNote:
      'Educational food-label analysis only—do not create personal diet plans or therapeutic nutrition regimens for individuals with medical conditions.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Photograph & Transcribe 20 Public Labels',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Log brand category (anonymized e.g., Beverage A, Snack B), pack weight, stated serving size, kcal, added sugar (g), and sodium (mg).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Normalize by Typical Single-Pack Consumption',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Create formulas comparing stated "per serving" numbers vs. full small-pack totals as % of reference daily limits.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Comparison Charts',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Plot ranked horizontal bar charts highlighting hidden sugar/sodium spikes across categories.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Author Consumer Label-Reading Guide',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Summarize practical tips (check ingredient order, check per-100g vs. pack weight) backed by cited nutrition references.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Label Transcription & Normalization', tasksSummary: 'Log 20 packages and validate unit conversions (mg to g).' },
      { timeframe: 'Week 2', milestoneTitle: 'Charts & Literacy Report', tasksSummary: 'Rank categories against WHO/NIN limits and write final report.' }
    ],
    deliverables: [
      '20-product normalized nutrition audit workbook',
      'Ranked sugar and sodium comparison charts',
      'Consumer nutrition-label literacy report'
    ],
    evaluationChecklist: [
      { id: 'sci_phm_1_c1', criterion: 'Conversion Accuracy', weightLabel: '30%', checkDetail: 'Scales per-100g and per-serving figures to actual pack sizes without arithmetic slips.' },
      { id: 'sci_phm_1_c2', criterion: 'Reference Guideline Citation', weightLabel: '25%', checkDetail: 'Accurately cites WHO or ICMR-NIN daily sugar/sodium reference values.' },
      { id: 'sci_phm_1_c3', criterion: 'Visual Clarity', weightLabel: '25%', checkDetail: 'Charts clearly separate Beverages, Snacks, and Cereals.' },
      { id: 'sci_phm_1_c4', criterion: 'Objective Tone', weightLabel: '20%', checkDetail: 'Avoids brand defamation or medical diet prescriptions.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show one "single small bottle vs. stated 200ml serving" visual side-by-side—it immediately engages any audience.',
      'Excellent foundation artifact for Nutrition, Food Science, and Public Health students.'
    ],
    advancedExtension:
      'Score each item against FSSAI/WHO front-of-pack warning threshold criteria to see how many items would trigger high-sugar or high-sodium flags.',
    reportApplicable: true,
    skillsPracticed: ['Nutritional Calculation', 'Food Label Auditing', 'Data Visualization', 'Public Health Literacy'],
    techStack: ['LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Normalized 20-product nutrition workbook and consumer label-reading audit report.',
    aiIntegrationNote: 'Use AI only to proofread explanations—always transcribe numbers manually from physical food labels.'
  }),

  createProject({
    id: 'sci_phm_2',
    title: 'Pharmacovigilance Signal-Detection Case Exercise Using Synthetic Adverse-Event Logs',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Pharmacy, Nutrition & Lab Diagnostics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Pharmacy Safety Analytics Study',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'After medicines enter widespread use, pharmacovigilance analysts monitor spontaneous safety reports to distinguish background reporting noise from disproportionate adverse-event signals. Build a safe, synthetic 500-row ICSRs table to compute Proportional Reporting Ratios (PRR) and explain signal-validation steps.',
    fieldRelevance:
      'Directly mirrors entry-level Pharmacovigilance Associate, Clinical Data Analyst, and Pharm.D / B.Pharm regulatory affairs workflows.',
    learningOutcomes: [
      'Construct a 2×2 contingency matrix (Drug-Event, Drug-Other, Other-Event, Other-Other).',
      'Calculate Proportional Reporting Ratio (PRR) and Chi-square screening flags in spreadsheets or Python.',
      'Explain why statistical disproportionality is only a hypothesis requiring clinical review—not proof of causation.'
    ],
    prerequisites: ['Basic pharmacology terminology', '2×2 contingency tables & ratios'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use a purely fictional drug list (`Drug_Alpha`, `Drug_Beta`, `Drug_Gamma`) and generic event categories in a 500-row synthetic CSV so no real patients or proprietary brand claims are involved.',
    safetyAndEthicsNote:
      'EDUCATIONAL METHODOLOGY ONLY: Never collect real patient adverse event forms, never give medication stop/start advice, and state explicitly that synthetic PRR flags do not establish medical causation.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Generate Synthetic 500-Row Case Table',
        toolUsed: 'Python / Google Colab',
        instruction: 'Simulate 500 anonymous coded reports with fields: `report_id`, `fictional_drug`, `event_term`, `age_band`, and `seriousness_flag`.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute 2×2 Contingency Matrix & PRR',
        toolUsed: 'Google Sheets',
        instruction: 'Use `COUNTIFS` formulas to build the 2×2 table for each Drug–Event pair and calculate PRR = [a/(a+b)] / [c/(c+d)].'
      },
      {
        stepNumber: 3,
        stageTitle: 'Screen Flags vs. Minimum Case Count',
        toolUsed: 'Google Sheets',
        instruction: 'Apply standard textbook screening rules (e.g., case count ≥ 3 and PRR ≥ 2) and note why tiny counts (n=1) are excluded.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Signal Assessment & Limitations Brief',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain confounding factors (under-reporting, Weber effect, indication bias) and regulatory reporting standards (MedDRA/PvPI concepts).'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic Dataset & Schema', tasksSummary: 'Generate 500 synthetic coded records and verify clean distributions.' },
      { timeframe: 'Week 2', milestoneTitle: '2×2 Contingency & PRR', tasksSummary: 'Implement PRR formulas in Google Sheets and cross-check in Python.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Validation Essay & Report', tasksSummary: 'Document confounding factors and compile formal academic report.' }
    ],
    deliverables: [
      'Synthetic 500-row pharmacovigilance workbook with live PRR formulas',
      'Signal screening summary table (high vs. false-positive flags)',
      'Pharmacovigilance methodology report'
    ],
    evaluationChecklist: [
      { id: 'sci_phm_2_c1', criterion: '2×2 Matrix Accuracy', weightLabel: '30%', checkDetail: 'Cells a, b, c, d sum cleanly to total synthetic reports without double counting.' },
      { id: 'sci_phm_2_c2', criterion: 'Signal Screening Nuance', weightLabel: '30%', checkDetail: 'Explains why PRR is hypothesis-generating rather than causal proof.' },
      { id: 'sci_phm_2_c3', criterion: 'Synthetic Isolation', weightLabel: '20%', checkDetail: 'Uses fictional drug names and zero real patient records.' },
      { id: 'sci_phm_2_c4', criterion: 'Regulatory Literacy', weightLabel: '20%', checkDetail: 'Correctly describes standard PV concepts (ICSR, seriousness, dechallenge).' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk interviewers through the 2×2 contingency formula and explain why N ≥ 3 prevents noisy false alarms.',
      'Standout portfolio piece for B.Pharm, M.Pharm, Pharm.D, and Clinical Research aspirants.'
    ],
    advancedExtension:
      'Compute Reporting Odds Ratio (ROR) with 95% confidence intervals alongside PRR in Python to compare metric sensitivity.',
    reportApplicable: true,
    skillsPracticed: ['Pharmacovigilance Concepts', '2×2 Contingency Math', 'Disproportionality Metrics (PRR)', 'Data Quality'],
    techStack: ['Google Sheets', 'Python / Google Colab', 'Google Docs', 'Zotero'],
    expectedOutput: 'Interactive 2×2 PRR calculator over synthetic ICSRs plus a pharmacovigilance signal-validation report.',
    aiIntegrationNote: 'Use AI to verify the algebra of ROR confidence intervals—check all spreadsheet cell counts manually.'
  }),

  createProject({
    id: 'sci_phm_3',
    title: 'Clinical Diagnostic Lab Turnaround Time (TAT) & Quality-Control Chart Simulator',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Pharmacy, Nutrition & Lab Diagnostics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Lab Quality Control & Levey-Jennings Analysis',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Medical laboratory technicians rely on daily internal quality-control (IQC) runs and Westgard rules to spot analyzer drift before patient samples are released. Simulate 30 days of synthetic glucose/cholesterol control measurements and build an automated Levey-Jennings control chart with Westgard rule flags.',
    fieldRelevance:
      'Directly teaches B.Sc MLT, Biochemistry, and Diagnostic Lab Management students how statistical QC protects diagnostic accuracy.',
    learningOutcomes: [
      'Compute mean, standard deviation (SD), and ±1SD / ±2SD / ±3SD control limits.',
      'Plot a 30-day Levey-Jennings chart highlighting random vs. systematic shift errors.',
      'Implement simple `1-2s` warning and `1-3s` / `2-2s` rejection indicators in spreadsheets.'
    ],
    prerequisites: ['Mean & standard deviation basics', 'Spreadsheet formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 30 synthetic daily QC control readings around an educational target (e.g., Target Mean = 100 mg/dL, SD = 2.5 mg/dL), intentionally inserting 1 random spike and 1 systematic reagent drift in days 22–26.',
    safetyAndEthicsNote:
      'Purely mathematical/simulated QC dataset—no human blood, biological specimens, or real lab patient records involved.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Set Control Target & Synthetic 30-Day Series',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Enter 30 simulated daily readings with known baseline Mean and SD, injecting a `1-3s` spike on Day 11 and a `4-1s` drift on Days 23–26.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Automated Westgard Flag Formulas',
        toolUsed: 'Google Sheets',
        instruction: 'Write `IF` / `AND` spreadsheet logic computing z-score = `(Value - Mean)/SD` and automatically flagging warning vs. out-of-control days.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Create Levey-Jennings Chart',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Plot the 30-day series with horizontal reference lines at Mean, ±1SD, ±2SD, and ±3SD.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Root-Cause Checklist',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Distinguish common causes of random error (bubbles, pipetting) vs. systematic shift (reagent aging, calibration drift) per textbook QC protocols.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Baseline QC Sheet', tasksSummary: 'Set up synthetic values, z-scores, and control bands.' },
      { timeframe: 'Week 2', milestoneTitle: 'Westgard Logic & Chart', tasksSummary: 'Automate rule flags and format Levey-Jennings plot.' },
      { timeframe: 'Week 3', milestoneTitle: 'Lab QC Report', tasksSummary: 'Explain random vs. systematic troubleshooting steps cleanly.' }
    ],
    deliverables: [
      'Automated Levey-Jennings & Westgard QC workbook',
      'Annotated 30-day control chart highlighting drift and spike events',
      'Diagnostic quality-control report'
    ],
    evaluationChecklist: [
      { id: 'sci_phm_3_c1', criterion: 'Z-Score & SD Math', weightLabel: '30%', checkDetail: 'Control boundaries (±1SD, ±2SD, ±3SD) calculate dynamically from baseline.' },
      { id: 'sci_phm_3_c2', criterion: 'Westgard Rule Logic', weightLabel: '30%', checkDetail: 'Correctly triggers warning (`1-2s`) vs. rejection (`1-3s`, `2-2s`) flags.' },
      { id: 'sci_phm_3_c3', criterion: 'Chart Readability', weightLabel: '20%', checkDetail: 'Horizontal SD lines are clearly labeled and color-coded.' },
      { id: 'sci_phm_3_c4', criterion: 'Diagnostic Troubleshooting', weightLabel: '20%', checkDetail: 'Separates random vs. systematic error root causes accurately.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight your annotated Levey-Jennings chart showing the exact day systematic drift began.',
      'Highly practical credential for MLT, Clinical Biochemistry, and Hospital Lab Quality interviews.'
    ],
    advancedExtension:
      'Add a Turnaround Time (TAT) tracker sheet comparing pre-analytical, analytical, and post-analytical delay minutes.',
    reportApplicable: true,
    skillsPracticed: ['Levey-Jennings Charting', 'Westgard QC Rules', 'Statistical Process Control', 'Lab Quality Assurance'],
    techStack: ['LibreOffice Calc', 'Google Sheets', 'Google Docs'],
    expectedOutput: 'Live spreadsheet Levey-Jennings QC simulator with automated Westgard rule alerts and troubleshooting report.',
    aiIntegrationNote: 'Use AI to double-check nested spreadsheet `IF` formulas—test every rule manually on dummy extreme values.'
  }),

  createProject({
    id: 'sci_phm_4',
    title: 'Hospital Formulary ABC-VED Inventory Optimization Model (Simulated Pharmacy)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Pharmacy, Nutrition & Lab Diagnostics',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Hospital Pharmacy Analytics & Inventory Study',
    estimatedDuration: '4 Weeks',
    problemStatement:
      'Hospital pharmacies must avoid life-saving stockouts while preventing slow-moving inventory from expiring on shelves. Apply combined ABC (annual cost value) and VED (Vital, Essential, Desirable) matrix analysis over a simulated 60-item hospital formulary.',
    fieldRelevance:
      'Standard postgraduate Hospital Pharmacy, Pharm.D, and Healthcare Management capstone technique used in hospital formulary committees.',
    learningOutcomes: [
      'Classify 60 simulated formulary items into ABC expenditure tiers (70% / 20% / 10% cumulative spend).',
      'Cross-tabulate ABC tiers against educational VED criticality categories into a 9-cell matrix.',
      'Formulate differentiated review cycles and safety-stock policies for Category I (AV/AE/AD/BV/CV) items.'
    ],
    prerequisites: ['Spreadsheet sorting/cumulative sums', 'Basic hospital pharmacy inventory concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Construct a 60-item synthetic formulary table using generic therapeutic class names (e.g., Generic Antibiotic-1, IV Fluid-1), unit cost, simulated annual quantity, and V/E/D classification.',
    safetyAndEthicsNote:
      'Educational inventory simulation only—never prescribe medications, adjust clinical dosing, or use confidential hospital procurement pricing.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create 60-Item Generic Formulary Table',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'List 60 generic item codes, realistic illustrative unit costs, simulated annual consumption, and V/E/D tags.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Run ABC Pareto & Cumulative Spend Formulas',
        toolUsed: 'Google Sheets',
        instruction: 'Sort items by descending annual spend, calculate cumulative % expenditure, and assign A (<70%), B (70–90%), and C (>90%) classes.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build the 3×3 ABC-VED Matrix Pivot',
        toolUsed: 'Google Sheets',
        instruction: 'Cross-tabulate counts and budget share across all 9 cells and group into Category I (tight control), II (moderate), and III (bulk review).'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft Formulary Control Policy Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Recommend reorder frequencies, expiry audits (FEFO), and capital freed from low-criticality overstock.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic Formulary Setup', tasksSummary: 'Build 60 generic items with realistic price and usage skew.' },
      { timeframe: 'Week 2', milestoneTitle: 'ABC & VED Cross-Tabulation', tasksSummary: 'Complete cumulative Pareto curves and 9-cell matrix.' },
      { timeframe: 'Week 3', milestoneTitle: 'Category I–III Policy Design', tasksSummary: 'Calculate working-capital vs. stockout buffer trade-offs.' },
      { timeframe: 'Week 4', milestoneTitle: 'Capstone Report', tasksSummary: 'Finalize academic report with references and management summary.' }
    ],
    deliverables: [
      'Dynamic ABC-VED formulary optimization workbook',
      'Pareto chart and 9-cell spend-vs-criticality summary table',
      'Hospital pharmacy inventory control capstone report'
    ],
    evaluationChecklist: [
      { id: 'sci_phm_4_c1', criterion: 'Pareto Formula Accuracy', weightLabel: '30%', checkDetail: 'Cumulative percentage spends sort descending and match exact A/B/C cutoffs.' },
      { id: 'sci_phm_4_c2', criterion: 'ABC-VED Matrix Grouping', weightLabel: '25%', checkDetail: 'Correctly defines Category I (AV, AE, AD, BV, CV), II, and III.' },
      { id: 'sci_phm_4_c3', criterion: 'Policy Differentiation', weightLabel: '25%', checkDetail: 'Shows why high-cost Vital items vs. low-cost Vital items need different order cadences.' },
      { id: 'sci_phm_4_c4', criterion: 'Expiry & FEFO Integration', weightLabel: '20%', checkDetail: 'Addresses shelf-life rotation alongside cost control.' }
    ],
    presentationAndPortfolioGuidance: [
      'Feature the 9-cell ABC-VED heatmap showing what % of budget sits in Category I items.',
      'Classic, high-impact portfolio project for M.Pharm, Pharm.D, MHA, and MBA Healthcare.'
    ],
    advancedExtension:
      'Add an FSN (Fast, Slow, Non-moving) overlay flag to identify simulated items at risk of sitting untouched for >6 months.',
    reportApplicable: true,
    skillsPracticed: ['ABC-VED Matrix Analysis', 'Hospital Inventory Control', 'Pareto Modeling', 'Pharmacy Management'],
    techStack: ['Google Sheets', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Interactive 60-item ABC-VED hospital formulary matrix and inventory policy capstone report.',
    aiIntegrationNote: 'Use AI to review spreadsheet `SUMIFS` syntax—verify ABC boundary cutoffs manually.'
  }),

  // ===========================================================================
  // Specialization 4: Physical Sciences (Physics, Chemistry & Math) (4 projects)
  // ===========================================================================
  createProject({
    id: 'sci_phy_1',
    title: 'Pendulum & Projectile Motion Video-Physics Error Lab (Spreadsheet Modeling)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Physical Sciences (Physics, Chemistry & Math)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Safe Classical Mechanics Lab & Error Analysis',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Textbook physics formulas assume zero air resistance and frictionless pivots, yet real measurements always scatter around theory. Measure simple pendulum period across 6 string lengths (from 20 cm to 120 cm) safely at home/lab, plot `T²` vs. `L`, and estimate local gravitational acceleration `g` with uncertainty bounds.',
    fieldRelevance:
      'Core experimental physics skill: linearizing nonlinear relationships (`T = 2π√(L/g)`), least-squares regression, and quantifying human reaction-time uncertainty.',
    learningOutcomes: [
      'Linearize quadratic/square-root laws (`T² = (4π²/g)·L`) to extract physical constants from slope.',
      'Reduce reaction-time error by timing 20 oscillations per trial across 3 trials per length.',
      'Quantify percentage error relative to standard `9.81 m/s²`.'
    ],
    prerequisites: ['High school kinematics & simple harmonic motion', 'Basic graphing'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Collect 18 physical measurements (6 string lengths × 3 runs of 20 swings) using a small heavy bob (e.g., metal washer/nut tied to cotton thread), ruler, and phone stopwatch.',
    safetyAndEthicsNote:
      'Use only a light bob (<50g) swinging at small angles (<15°) clear of glass or faces. Completely non-hazardous mechanics experiment.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Calibrate Pendulum Length & Small Angle',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Measure length `L` from pivot point to center of mass of the bob for 6 lengths (0.20 m to 1.20 m) and keep release angle ≤ 12°.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Time 20 Oscillations per Trial',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Record time for 20 full back-and-forth swings 3 times per length, divide by 20 for period `T`, and compute `T²`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Fit Linear Regression `T²` vs. `L`',
        toolUsed: 'Python / Google Colab',
        instruction: 'Plot `T²` (y-axis) vs. `L` (x-axis), calculate linear slope `m` and intercept, and estimate `g = 4π² / m`.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Evaluate Uncertainty & Systematic Bias',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Compare your measured `g` to `9.81 m/s²` and discuss non-zero y-intercept, string stretch, or air drag.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Apparatus & Timing Trials', tasksSummary: 'Gather 18 clean measurements across 6 string lengths.' },
      { timeframe: 'Week 2', milestoneTitle: 'Regression & Error Report', tasksSummary: 'Compute `g`, plot residuals, and complete physics lab report.' }
    ],
    deliverables: [
      'Raw & averaged measurement spreadsheet',
      'Linearized `T² vs L` regression plot with error bars',
      'Experimental physics report with percentage error & uncertainty breakdown'
    ],
    evaluationChecklist: [
      { id: 'sci_phy_1_c1', criterion: 'Measurement Discipline', weightLabel: '30%', checkDetail: 'Times 20 swings per trial and measures to bob center of mass.' },
      { id: 'sci_phy_1_c2', criterion: 'Regression Extraction of g', weightLabel: '30%', checkDetail: 'Extracts `g` properly from `4π² / slope` rather than single-point arithmetic.' },
      { id: 'sci_phy_1_c3', criterion: 'Error & Residual Discussion', weightLabel: '25%', checkDetail: 'Distinguishes random reaction scatter from systematic length offset.' },
      { id: 'sci_phy_1_c4', criterion: 'Report Neatness', weightLabel: '15%', checkDetail: 'Includes clear SI units on every axis and table column.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight how measuring 20 swings shrinks stopwatch error by 20×—a classic experimental physics insight.',
      'Great B.Sc. Physics Semester 1 or Engineering Mechanics lab extension.'
    ],
    advancedExtension:
      'Test whether changing release angle from 10° to 45° visibly breaks the small-angle approximation.',
    reportApplicable: true,
    skillsPracticed: ['Data Linearization', 'Least-Squares Regression', 'Uncertainty Propagation', 'Experimental Physics'],
    techStack: ['LibreOffice Calc', 'Python / Google Colab', 'Google Docs'],
    expectedOutput: 'Linearized `T² vs L` regression chart yielding experimental `g` with uncertainty analysis.',
    aiIntegrationNote: 'Use AI to check standard error-of-slope formulas in Python—collect every measurement yourself.'
  }),

  createProject({
    id: 'sci_phy_2',
    title: 'Safe Natural pH Indicator Colorimetry Lab (Red Cabbage Anthocyanins)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Physical Sciences (Physics, Chemistry & Math)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Safe Analytical Chemistry Experiment',
    estimatedDuration: '1–2 Weeks',
    problemStatement:
      'Synthetic lab indicators like phenolphthalein are unavailable outside chemistry labs, yet red cabbage anthocyanins shift reversibly across the entire pH spectrum. Extract a mild water-based cabbage indicator and calibrate color RGB values across safe household solutions (lemon juice, vinegar, tap water, baking soda solution).',
    fieldRelevance:
      'Connects acid-base equilibria, conjugated organic chromophores, and digital RGB colorimetry—safe for B.Sc. Chemistry, Biochemistry, and Pharmacy undergraduates.',
    learningOutcomes: [
      'Observe reversible structural color changes of anthocyanin pigments across acidic, neutral, and mild alkaline ranges.',
      'Quantify color shifts objectively using smartphone camera RGB sampling in an image viewer or Python.',
      'Evaluate light interference and pigment oxidation over 24 hours.'
    ],
    prerequisites: ['pH scale basics (acids < 7, neutral = 7, bases > 7)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use ONLY mild household solutions: diluted lemon juice, white vinegar, drinking water, milk, and 1 tsp baking soda dissolved in water. Record Red/Green/Blue pixel averages for each cup under uniform daylight.',
    safetyAndEthicsNote:
      'NON-HAZARDOUS SAFETY RULE: NEVER use drain cleaner, bleach, toilet cleaner, ammonia, or strong acids/bases! Mixing household bleach or strong alkalis is dangerous. Stick strictly to vinegar, lemon juice, water, and baking soda.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Prepare Aqueous Red Cabbage Extract',
        toolUsed: 'Kitchen Safe Hot-Water Steep',
        instruction: 'Steep chopped red cabbage leaves in warm-to-hot water for 15 minutes (adult supervision for hot water), strain into a clean jar, and cool to room temp.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Test 5 Safe Household Solutions',
        toolUsed: 'Clean Clear Cups on White Paper',
        instruction: 'Add equal indicator drops to lemon juice, vinegar, tap water, milk, and baking soda solution; photograph all 5 cups side-by-side under consistent lighting.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Extract RGB Ratios & Plot Calibration',
        toolUsed: 'Python / Google Colab',
        instruction: 'Sample RGB color values from each cup photo and plot Red/Green ratio across estimated pH ~2 to ~9.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Equilibrium & Stability Findings',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain how protonation alters double-bond conjugation in anthocyanins and test whether 24-hour storage shifts hue.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Indicator Prep & Photo Trials', tasksSummary: 'Extract indicator, test 5 safe liquids, capture standardized lighting photo.' },
      { timeframe: 'Week 2', milestoneTitle: 'RGB Quantification & Report', tasksSummary: 'Compute RGB ratios, test 24h stability, and write chemistry report.' }
    ],
    deliverables: [
      'Standardized color-array photograph across 5 safe pH solutions',
      'RGB intensity table and Red/Green ratio curve',
      'Analytical chemistry lab report'
    ],
    evaluationChecklist: [
      { id: 'sci_phy_2_c1', criterion: 'Strict Reagent Safety', weightLabel: '30%', checkDetail: 'Uses zero harsh cleaners, bleach, or corrosive chemicals.' },
      { id: 'sci_phy_2_c2', criterion: 'Standardized Photography', weightLabel: '25%', checkDetail: 'Captures all samples together on white background to avoid exposure drift.' },
      { id: 'sci_phy_2_c3', criterion: 'Quantitative RGB Analysis', weightLabel: '25%', checkDetail: 'Converts visual color into numerical RGB metrics rather than subjective guesses.' },
      { id: 'sci_phy_2_c4', criterion: 'Organic Chemistry Context', weightLabel: '20%', checkDetail: 'Accurately describes anthocyanin protonation and stability limits.' }
    ],
    presentationAndPortfolioGuidance: [
      'Place the full-spectrum rainbow cup strip at the top of your report alongside the quantitative RGB curve.',
      'Demonstrates analytical instrumentation thinking without specialized spectrophotometers.'
    ],
    advancedExtension:
      'Prepare serial 1:10 dilutions of vinegar (1×, 0.1×, 0.01×) to verify logarithmic pH shifts (~1 unit per 10× dilution).',
    reportApplicable: true,
    skillsPracticed: ['Acid-Base Equilibria', 'Digital Colorimetry', 'Controlled Lighting Setup', 'Analytical Chemistry'],
    techStack: ['Household Safe Ingredients', 'Python / Google Colab', 'LibreOffice Calc'],
    expectedOutput: 'Safe anthocyanin pH calibration spectrum paired with numerical RGB colorimetry curves.',
    aiIntegrationNote: 'Use AI to understand anthocyanin ring forms—double-check safety list before testing any solution.'
  }),

  createProject({
    id: 'sci_phy_3',
    title: 'SIR Epidemic & Resource-Delay Differential Simulation (Numerical Modeling)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Physical Sciences (Physics, Chemistry & Math)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Applied Mathematics & Numerical Modeling Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Many science students learn calculus derivatives abstractly without seeing how coupled differential equations model real-world outbreaks. Numerically integrate the classical Susceptible–Infected–Recovered (SIR) model using Euler and RK4 methods in Python or spreadsheets to study reproduction number `R₀` and flattening-the-curve timing.',
    fieldRelevance:
      'Connects Applied Mathematics, Physics numerical methods, and Quantitative Biology for B.Sc Math/Physics/Stats and engineering-science undergraduates.',
    learningOutcomes: [
      'Discretize coupled ODEs (`dS/dt`, `dI/dt`, `dR/dt`) cleanly using Euler and Runge-Kutta (RK4) steps.',
      'Compute numerical convergence error when step size `Δt` shrinks from 2 days to 0.1 days.',
      'Interpret threshold condition `R₀ > 1` and early vs. late contact-reduction effects.'
    ],
    prerequisites: ['Introductory calculus (derivatives)', 'Basic Python loops or spreadsheet row-stepping'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use pure theoretical parameter sweeps (e.g., Population N = 10,000, recovery rate γ = 1/7 day⁻¹, contact parameter β varied so R₀ ranges 0.8 to 3.0). Cross-verify total `S + I + R = N` conservation at every time step.',
    safetyAndEthicsNote:
      'Abstract mathematical compartmental modeling exercise—not a real-world public-health forecast for any specific community or disease.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Verify Equations & Conservation Law',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write out `dS/dt`, `dI/dt`, `dR/dt` and prove algebraically that `d(S+I+R)/dt = 0`.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Euler Stepper in Spreadsheet & Python',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Build a 120-day discrete table first in Calc (`Δt = 0.5 day`) so every update step is transparent.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compare Euler vs. RK4 & Parameter Sweeps',
        toolUsed: 'Python / Google Colab',
        instruction: 'Implement 4th-order Runge-Kutta in Python and plot peak-infected height across `R₀ = 0.9, 1.5, 2.5, 3.5` plus early vs. delayed intervention.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Numerical Analysis Report',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Document numerical stability, step-size error, and key mathematical assumptions (homogeneous mixing).'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Spreadsheet Euler Prototype', tasksSummary: 'Build discrete 120-day spreadsheet verifying `S+I+R=N`.' },
      { timeframe: 'Week 2', milestoneTitle: 'Python RK4 & Sweeps', tasksSummary: 'Code RK4 solver and generate `R₀` sensitivity curves.' },
      { timeframe: 'Week 3', milestoneTitle: 'Mathematical Report', tasksSummary: 'Compare numerical methods and discuss compartmental model limits.' }
    ],
    deliverables: [
      'Transparent Euler spreadsheet prototype',
      'Python Colab notebook comparing Euler vs. RK4 and `R₀` sweeps',
      'Applied mathematics modeling report'
    ],
    evaluationChecklist: [
      { id: 'sci_phy_3_c1', criterion: 'Mass Conservation Check', weightLabel: '25%', checkDetail: 'Verifies `S(t) + I(t) + R(t) = N` within floating-point tolerance.' },
      { id: 'sci_phy_3_c2', criterion: 'Numerical Step Comparison', weightLabel: '30%', checkDetail: 'Compares coarse vs. fine `Δt` and Euler vs. RK4 accuracy.' },
      { id: 'sci_phy_3_c3', criterion: 'Threshold Clarity', weightLabel: '25%', checkDetail: 'Clearly demonstrates why `R₀ < 1` decays immediately.' },
      { id: 'sci_phy_3_c4', criterion: 'Assumption Critique', weightLabel: '20%', checkDetail: 'Lists real-world limits (age mixing, stochasticity, immunity waning).' }
    ],
    presentationAndPortfolioGuidance: [
      'Overlay a dashed hospital-capacity line on your `I(t)` peak curves to illustrate the mathematical meaning of intervention timing.',
      'Compelling portfolio showcase for B.Sc Math, Physics, Statistics, and Data Science tracks.'
    ],
    advancedExtension:
      'Extend from SIR to SEIR by adding an Exposed (`E`) latent compartment and compare peak delay.',
    reportApplicable: true,
    skillsPracticed: ['Coupled ODE Modeling', 'Runge-Kutta Integration', 'Sensitivity Analysis', 'Python Scientific Computing'],
    techStack: ['Python / Google Colab', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'RK4 numerical simulation notebook and spreadsheet comparing `R₀` and timing interventions.',
    aiIntegrationNote: 'Use AI to inspect RK4 slope weighting (`k1, k2, k3, k4`)—verify conservation sum `S+I+R` mathematically.'
  }),

  createProject({
    id: 'sci_phy_4',
    title: 'Monte Carlo Option / Portfolio Tail-Risk & Brownian Diffusion Simulator (Stochastic Math)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Physical Sciences (Physics, Chemistry & Math)',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Stochastic Physics & Quantitative Math Study',
    estimatedDuration: '4 Weeks',
    problemStatement:
      'Random walks unify thermal particle diffusion in physics and uncertainty modeling in statistics. Build a Monte Carlo simulator in Python testing 10,000 random-walk paths to measure convergence rates (`1/√N`), hitting-time distributions, and extreme tail percentiles.',
    fieldRelevance:
      'Bridges M.Sc Physics/Mathematics/Statistics students into quantitative modeling, computational science, and stochastic simulation.',
    learningOutcomes: [
      'Simulate 1D/2D random walks and geometric Brownian diffusion paths efficiently via NumPy vectorization.',
      'Verify theoretical variance growth (`σ²t`) and `1/√N` Monte Carlo standard-error scaling empirically.',
      'Compare Gaussian vs. heavy-tailed (Student-t) step shocks on extreme-event frequency.'
    ],
    prerequisites: ['Probability distributions (Normal, variance)', 'Python & NumPy basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Purely synthetic random-number generation (`numpy.random.default_rng` with fixed reproducible seed). Compare empirical percentiles against analytical closed-form normal formulas.',
    safetyAndEthicsNote:
      'Theoretical stochastic mathematics simulation only—do not use as financial trading advice or real-money betting.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Verify 1D Random Walk Diffusion Scaling',
        toolUsed: 'Python / Google Colab',
        instruction: 'Simulate 5,000 walkers over 500 steps and verify mean-squared displacement grows linearly with `t`.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Measure `1/√N` Convergence Speed',
        toolUsed: 'Python / Google Colab',
        instruction: 'Run path counts `N = 100, 1,000, 10,000, 100,000` across 20 seeds and plot log-log standard error vs. `N`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compare Normal vs. Heavy-Tailed Steps',
        toolUsed: 'Python / Google Colab',
        instruction: 'Replace normal increments with Student-t (`df = 3`) scaled to equal variance and compare 99th-percentile boundary crossings.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Mathematical Monograph',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain central limit behavior, fat-tail surprises, and variance-reduction ideas (antithetic variates).'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Vectorized Walk Engine', tasksSummary: 'Implement seeded NumPy simulator and diffusion checks.' },
      { timeframe: 'Week 2', milestoneTitle: 'Convergence Log-Log Proof', tasksSummary: 'Demonstrate empirical `1/√N` slope = -0.5 on log-log axes.' },
      { timeframe: 'Week 3', milestoneTitle: 'Heavy-Tail Experiment', tasksSummary: 'Compare Gaussian vs. Student-t extreme crossings.' },
      { timeframe: 'Week 4', milestoneTitle: 'Final Capstone Write-Up', tasksSummary: 'Document antithetic variate speedups and formal math summary.' }
    ],
    deliverables: [
      'Vectorized Monte Carlo Colab notebook with fixed seeds',
      'Log-log convergence plot and Gaussian-vs-fat-tail comparison charts',
      'Postgraduate stochastic simulation report'
    ],
    evaluationChecklist: [
      { id: 'sci_phy_4_c1', criterion: 'Reproducible Random Seeding', weightLabel: '20%', checkDetail: 'Uses explicit PRNG seed so results reproduce identically.' },
      { id: 'sci_phy_4_c2', criterion: 'Empirical Scaling Verification', weightLabel: '30%', checkDetail: 'Verifies both `⟨x²⟩ ∝ t` and `SE ∝ N^-0.5` visually and numerically.' },
      { id: 'sci_phy_4_c3', criterion: 'Heavy-Tail Insight', weightLabel: '30%', checkDetail: 'Shows equal-variance distributions still have radically different extreme tails.' },
      { id: 'sci_phy_4_c4', criterion: 'Vectorized Efficiency', weightLabel: '20%', checkDetail: 'Avoids slow nested Python loops for 100k-path benchmarks.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the log-log convergence plot and the 99th-percentile tail surprise between Gaussian and Student-t.',
      'Strong quantitative foundation project for M.Sc Physics, Math, Statistics, and Quant Prep.'
    ],
    advancedExtension:
      'Implement antithetic variates (`+Z` paired with `-Z`) and measure how much estimator variance drops at fixed runtime.',
    reportApplicable: true,
    skillsPracticed: ['Monte Carlo Simulation', 'Stochastic Diffusion', 'NumPy Vectorization', 'Heavy-Tail Statistics'],
    techStack: ['Python / Google Colab', 'VS Code', 'Google Docs', 'Zotero'],
    expectedOutput: 'Vectorized Monte Carlo simulator proving diffusion scaling, `1/√N` convergence, and heavy-tail risk effects.',
    aiIntegrationNote: 'Use AI to optimize NumPy broadcasting—verify closed-form theoretical targets independently by hand.'
  }),

  // ===========================================================================
  // STREAM 6: ARTS, HUMANITIES, SOCIAL SCIENCES & LAW
  // Specialization 1: Law & Legal Studies (4 projects)
  // ===========================================================================
  createProject({
    id: 'art_law_1',
    title: 'Everyday Consumer Protection & E-Commerce Return-Rights Plain-Language Guide',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Law & Legal Studies',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Civic Legal Literacy & Statutory Breakdown',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'College students and families frequently face defective online deliveries, hidden cancellation fees, or misleading product claims without knowing the step-by-step grievance ladder under the Consumer Protection Act, 2019 (India). Build a plain-language citizen guide mapping statutory rights, complaint timelines, and official e-Daakhil portal stages.',
    fieldRelevance:
      'Ideal foundation for 5-Year Integrated LLB, 3-Year LLB, and Legal Awareness clinic undergraduates translating dense statutes into civic literacy.',
    learningOutcomes: [
      'Locate exact statutory definitions of "consumer," "deficiency in service," and "unfair trade practice."',
      'Map pecuniary jurisdiction tiers (District, State, National Commissions) accurately.',
      'Draft a clear, non-advisory awareness flowchart for self-help escalation.'
    ],
    prerequisites: ['Reading comprehension of civic institutions'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.indian_kanoon,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Read the official text of the Consumer Protection Act, 2019 and E-Commerce Rules, 2020 on official Ministry / Indian Kanoon public pages.',
    safetyAndEthicsNote:
      'EDUCATIONAL LEGAL LITERACY ONLY: Explicitly state this guide is for academic/public education and is NOT legal advice or representation for any real dispute.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Extract Key Statutory Sections',
        toolUsed: 'Indian Kanoon / Official Court Portals',
        instruction: 'Read Sections 2(7), 2(47), 34, 47, and 58 of the Consumer Protection Act, 2019 and verify exact statutory wording.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Map the 4-Step Grievance Escalation Ladder',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Draw a clean flowchart: Platform Grievance Officer → National Consumer Helpline → Evidence Checklist → Consumer Commission.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Create 3 Illustrative Hypothetical Scenarios',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write 3 fictional classroom scenarios (defective headphones, unrefunded ticket, dark-pattern drip pricing) showing which statutory concepts apply.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Verify Citations & Add Educational Disclaimer',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Verify section numbers and current pecuniary jurisdiction rules against official gazette notifications.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Statutory Reading & Notes', tasksSummary: 'Verify Act sections and current pecuniary limits.' },
      { timeframe: 'Week 2', milestoneTitle: 'Flowchart & Citizen Guide', tasksSummary: 'Complete grievance flowchart, fictional cases, and report.' }
    ],
    deliverables: [
      'Consumer grievance escalation flowchart (PNG)',
      'Plain-language rights summary with exact statutory citations',
      'Educational legal awareness report with non-advice notice'
    ],
    evaluationChecklist: [
      { id: 'art_law_1_c1', criterion: 'Statutory Precision', weightLabel: '30%', checkDetail: 'Cites exact sections and checks current Commission pecuniary limits.' },
      { id: 'art_law_1_c2', criterion: 'Plain-Language Translation', weightLabel: '30%', checkDetail: 'Explains legal terms clearly without distorting statutory scope.' },
      { id: 'art_law_1_c3', criterion: 'Legal Advice Disclaimer', weightLabel: '20%', checkDetail: 'Clearly states educational purpose; advises qualified counsel for live cases.' },
      { id: 'art_law_1_c4', criterion: 'Flowchart Usability', weightLabel: '20%', checkDetail: 'Visual progression from vendor grievance to formal commission is crisp.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present the 4-step grievance flowchart alongside one fictional dark-pattern case analysis.',
      'Strong civic-law entry piece for 5-year BA LLB / BBA LLB / B.Com LLB applicants.'
    ],
    advancedExtension:
      'Compare India’s E-Commerce dark-pattern guidelines (CCPA) against two illustrative UI checkout examples.',
    reportApplicable: true,
    skillsPracticed: ['Statutory Reading', 'Legal Flowcharting', 'Plain-Language Drafting', 'Civic Law Literacy'],
    techStack: ['Indian Kanoon / Official Gazette', 'Diagrams.net', 'Google Docs', 'Zotero'],
    expectedOutput: 'Plain-language Consumer Protection 2019 flowchart and statutory case-illustration brief.',
    aiIntegrationNote: 'NEVER trust AI for statute section numbers or pecuniary limits—verify every single number against official Act text.'
  }),

  createProject({
    id: 'art_law_2',
    title: 'Landmark Constitutional Privacy & Free-Speech Case-Brief Compendium',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Law & Legal Studies',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Doctrinal Case-Brief Analysis & Matrix',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Law students struggle to trace how constitutional doctrines evolve across decades when reading long judgments one at a time. Analyze 5 landmark public judgments (e.g., Article 19(1)(a) & Article 21 privacy jurisprudence) using standardized IRAC/FILAC case briefs and build a doctrinal evolution matrix.',
    fieldRelevance:
      'Core doctrinal research and brief-writing discipline expected across every semester of LLB, BA LLB, and judicial-services preparation.',
    learningOutcomes: [
      'Distill 100+ page public judgments into crisp Facts, Issues, Rules, Holdings, and Ratio Decidendi.',
      'Separate binding ratio from persuasive obiter dicta.',
      'Trace how later benches overruled or expanded earlier proportionality tests.'
    ],
    prerequisites: ['Basic Indian Constitution structure (Part III Fundamental Rights)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.indian_kanoon,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Read actual published judgment texts on `indiankanoon.org` or official Supreme Court portals (e.g., *Kharak Singh*, *Maneka Gandhi*, *Shreya Singhal*, *K.S. Puttaswamy*, *Anuradha Bhasin*). Verify bench size and citation year directly.',
    safetyAndEthicsNote:
      'Academic doctrinal research (Indian constitutional context) only—this educational summary is NOT legal advice. Never fabricate case citations or quote unverified paragraphs from memory.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Verify Citations & Bench Strengths',
        toolUsed: 'Indian Kanoon / Official Court Portals',
        instruction: 'Look up the 5 selected judgments directly, noting exact year, bench size (e.g., 9-Judge Bench), and majority/concurring opinions.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Write 5 Standardized FILAC/IRAC Case Briefs',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Limit each brief to 1–1.5 crisp pages separating Facts, Constitutional Issue, Applicable Test, Ratio, and Significance.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Doctrinal Timeline Matrix',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Create a comparison grid tracking each case’s Constitutional Article, Standard of Review (rational nexus → arbitrariness → proportionality), and Overruled/Affirmed status.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Synthesize Doctrinal Essay & Bibliography',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Write a 1,200-word synthesis tracing the shift from "procedure established by law" to substantive proportionality.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Primary Judgment Verification', tasksSummary: 'Verify 5 official citations and complete briefs 1–2.' },
      { timeframe: 'Week 2', milestoneTitle: 'Briefs 3–5 & Comparison Grid', tasksSummary: 'Finish remaining 3 briefs and build doctrinal timeline matrix.' },
      { timeframe: 'Week 3', milestoneTitle: 'Synthesis Essay & Proofing', tasksSummary: 'Verify every quote against primary text and polish citations.' }
    ],
    deliverables: [
      '5 standardized single-case FILAC briefs with verified citations',
      'Doctrinal evolution comparison matrix spreadsheet',
      'Synthesis essay on proportionality & privacy jurisprudence'
    ],
    evaluationChecklist: [
      { id: 'art_law_2_c1', criterion: 'Zero Fabricated Citations', weightLabel: '35%', checkDetail: 'Every case year, bench size, and holding verified against primary judgment.' },
      { id: 'art_law_2_c2', criterion: 'Ratio vs. Obiter Precision', weightLabel: '25%', checkDetail: 'Identifies exact binding principle cleanly.' },
      { id: 'art_law_2_c3', criterion: 'Doctrinal Continuity', weightLabel: '25%', checkDetail: 'Clearly explains how later benches modified earlier tests.' },
      { id: 'art_law_2_c4', criterion: 'Citation Formatting', weightLabel: '15%', checkDetail: 'Consistent Bluebook / OSCOLA / ILI legal citation style.' }
    ],
    presentationAndPortfolioGuidance: [
      'Use your 5-row doctrinal comparison matrix as a single-slide visual overview during moot or internship interviews.',
      'Demonstrates rigorous primary-source reading.'
    ],
    advancedExtension:
      'Add a short comparative column contrasting the four-prong *Puttaswamy* proportionality test with the European ECHR proportionality test.',
    reportApplicable: true,
    skillsPracticed: ['Case Briefing (IRAC/FILAC)', 'Constitutional Analysis', 'Primary Judgment Reading', 'Legal Citation'],
    techStack: ['Indian Kanoon / Court Portals', 'Google Docs', 'LibreOffice Calc', 'Zotero'],
    expectedOutput: 'Verified 5-case constitutional brief compendium and doctrinal evolution matrix.',
    aiIntegrationNote: 'NEVER use AI to generate case names, bench sizes, or legal quotes—AI frequently hallucinates citations. Read primary judgments directly.'
  }),

  createProject({
    id: 'art_law_3',
    title: 'Sample Software Terms-of-Service & Privacy Notice Gap Audit (DPDP Principles)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Law & Legal Studies',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Technology Law & Contract Drafting Audit',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Many small web apps copy generic privacy notices that lack plain-language consent details, retention timelines, or withdrawal steps. Create a fictional student-app privacy policy sample and audit it systematically against core data-protection principles (purpose limitation, consent notice, erasure rights, grievance contact).',
    fieldRelevance:
      'Bridges Corporate/Cyber Law, Contract Drafting, and Privacy Compliance careers (LLB, LLM, CS, and Policy trainees).',
    learningOutcomes: [
      'Deconstruct commercial privacy notices into concrete statutory checklist items.',
      'Spot vague "broad sharing" or indefinite-retention clauses in draft agreements.',
      'Redraft ambiguous legal clauses into clear, enforceable plain English.'
    ],
    prerequisites: ['Basic contract concepts (offer, consent, liability)', 'Interest in cyber/privacy law'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.indian_kanoon,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Read the Digital Personal Data Protection Act, 2023 statutory text via official gazette / Indian Kanoon alongside a self-authored fictional student app notice ("StudyBuddy Fictional App")—avoid targeting private startups unethically.',
    safetyAndEthicsNote:
      'Academic drafting exercise only—do not offer paid GDPR/DPDP legal compliance audits or publish defamatory claims about real companies.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Extract Core Privacy Notice Checklist',
        toolUsed: 'Indian Kanoon / Official Court Portals',
        instruction: 'Review Sections 5, 6, 8, 11, and 12 of DPDP Act 2023 and build a 12-point rubric (Notice clarity, itemized purpose, withdrawal ease, grievance email).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Author a Flawed Sample "Before" Notice',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write a 400-word fictional app privacy notice containing common realistic flaws (bundled consent, "share with partners as needed," zero retention window).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Score Gaps & Draft Redline Fixes',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Grade each of the 12 checklist criteria (Pass/Partial/Gap) and record exact statutory rationale for every flagged clause.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Produce Clean "After" Notice & Memo',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Deliver a side-by-side redline comparison and plain-English consent banner mockup.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '12-Point Statutory Rubric', tasksSummary: 'Extract DPDP notice/consent obligations into spreadsheet checklist.' },
      { timeframe: 'Week 2', milestoneTitle: 'Sample Audit & Gap Scoring', tasksSummary: 'Audit fictional notice and document exact clause gaps.' },
      { timeframe: 'Week 3', milestoneTitle: 'Redrafted Policy & Memo', tasksSummary: 'Deliver clean plain-language revision and academic memo.' }
    ],
    deliverables: [
      '12-point data-protection compliance checklist sheet',
      'Side-by-side "Flawed Draft vs. Redlined Clause" comparison document',
      'Legal memo explaining plain-language consent design'
    ],
    evaluationChecklist: [
      { id: 'art_law_3_c1', criterion: 'Checklist Completeness', weightLabel: '25%', checkDetail: 'Covers notice, itemized purpose, withdrawal parity, children’s data, and grievance officer.' },
      { id: 'art_law_3_c2', criterion: 'Redline Specificity', weightLabel: '30%', checkDetail: 'Rewrites replace vague phrases ("reasonable period") with clear criteria.' },
      { id: 'art_law_3_c3', criterion: 'Statutory Grounding', weightLabel: '25%', checkDetail: 'Every audit flag cites exact section numbers cleanly.' },
      { id: 'art_law_3_c4', criterion: 'Non-Advisory Framing', weightLabel: '20%', checkDetail: 'Explicit educational notice stating sample redlines are not legal advice.' }
    ],
    presentationAndPortfolioGuidance: [
      'A 2-column "Before Clause vs. Plain-English Redraft" slide shows recruiters immediate practical contract-drafting skill.',
      'Valuable for Cyber Law, Tech Policy, and In-House Counsel internships.'
    ],
    advancedExtension:
      'Design a 1-screen UI consent-notice wireframe in Figma showing clear itemized toggles without dark patterns.',
    reportApplicable: true,
    skillsPracticed: ['Privacy Law Analysis', 'Contract Redlining', 'Compliance Auditing', 'Plain-Language Legal Writing'],
    techStack: ['Indian Kanoon / Gazette', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: '12-point privacy compliance audit sheet and side-by-side contract redline memo.',
    aiIntegrationNote: 'Use AI to check readability score of redrafted prose—verify all statutory section requirements directly from official Act text.'
  }),

  createProject({
    id: 'art_law_4',
    title: 'Comparative AI Copyright & Open-Licensing Policy Brief (International Frameworks)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Law & Legal Studies',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Comparative Legal Research Capstone',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Creators, educators, and technology companies face uncertainty over how copyright authorship, text-and-data mining (TDM) exceptions, and Creative Commons attribution apply to generative-AI workflows. Compare statutory approaches across three jurisdictions (India, EU, and USA) in a structured policy memo.',
    fieldRelevance:
      'High-demand LLM, IPR, and Tech-Policy research topic combining copyright statutes, fair-dealing jurisprudence, and policy design.',
    learningOutcomes: [
      'Contrast human-authorship thresholds across Indian Copyright Act, US Copyright Office guidance, and EU frameworks.',
      'Compare "fair use" (US) vs. "fair dealing" (India) vs. explicit TDM opt-out exceptions (EU DSM Directive).',
      'Formulate balanced, evidence-backed policy options for educational repositories.'
    ],
    prerequisites: ['Foundational Intellectual Property / Copyright concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.indian_kanoon,
      VERIFIED_TOOLS.zotero,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Cite primary statutory provisions (Indian Copyright Act 1957 Sec. 2(d) & Sec. 52, EU DSM Directive Art. 3–4, US Copyright Act §107) and official public policy papers.',
    safetyAndEthicsNote:
      'Academic comparative-policy research across India, EU, and US statutes—this is NOT legal advice. Do not advise clients on commercial litigation or distribute copyrighted datasets.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compile Three-Jurisdiction Primary Sources',
        toolUsed: 'Indian Kanoon / Official Court Portals',
        instruction: 'Gather exact statutory clauses and official Copyright Office / government policy guidance notes across India, US, and EU.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 6-Dimension Comparative Matrix',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Compare Authorship, Training Exception, Opt-out Mechanism, Attribution, Deepfake/Personality Rights, and Enforcement across all 3 jurisdictions.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Evaluate Stakeholder Trade-offs',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Analyze impacts symmetrically across artists/journalists, public-university researchers, and open-source builders.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Finalize Policy White Paper & Bibliography',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Write a 2,500-word structured policy paper proposing transparent dataset attribution standards.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Primary Statute Collection', tasksSummary: 'Verify official statutory text across India, US, and EU.' },
      { timeframe: 'Week 2', milestoneTitle: 'Comparative Matrix', tasksSummary: 'Complete 6-dimension matrix highlighting genuine statutory differences.' },
      { timeframe: 'Week 3', milestoneTitle: 'Stakeholder Impact Draft', tasksSummary: 'Balance creator rights and non-commercial research access.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Final White Paper', tasksSummary: 'Polish citations in Zotero and finalize executive recommendations.' }
    ],
    deliverables: [
      '3-jurisdiction comparative copyright & TDM matrix',
      'Full bibliography curated in Zotero (primary statutes + policy papers)',
      'Postgraduate comparative IPR policy report'
    ],
    evaluationChecklist: [
      { id: 'art_law_4_c1', criterion: 'Cross-Jurisdiction Accuracy', weightLabel: '30%', checkDetail: 'Clearly distinguishes fair use vs. closed fair dealing vs. EU TDM opt-outs.' },
      { id: 'art_law_4_c2', criterion: 'Balanced Stakeholder Analysis', weightLabel: '25%', checkDetail: 'Avoids one-sided lobbying claims; weighs creator livelihood and public research.' },
      { id: 'art_law_4_c3', criterion: 'Citation Integrity', weightLabel: '25%', checkDetail: 'Every statute and government circular is verified directly.' },
      { id: 'art_law_4_c4', criterion: 'Recommendation Feasibility', weightLabel: '20%', checkDetail: 'Proposals fit existing institutional realities.' }
    ],
    presentationAndPortfolioGuidance: [
      'Open with your 3-jurisdiction matrix visual to anchor the complex comparison immediately.',
      'Strong writing sample for LLM applications, IPR law firms, and digital policy think tanks.'
    ],
    advancedExtension:
      'Draft a model Creative Commons + AI-Training preference notice block for a university open-access thesis repository.',
    reportApplicable: true,
    skillsPracticed: ['Comparative Legal Research', 'IP & Copyright Law', 'Policy Writing', 'Reference Management'],
    techStack: ['Indian Kanoon / Primary Statutes', 'Zotero', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'Three-jurisdiction AI copyright comparative matrix and formal IPR policy white paper.',
    aiIntegrationNote: 'Do NOT ask AI to list court cases or statutory wording—always look up and verify official legislative texts directly.'
  }),

  // ===========================================================================
  // Specialization 2: Economics, Public Policy & History (4 projects)
  // ===========================================================================
  createProject({
    id: 'art_eco_1',
    title: 'Household Inflation Basket Comparison: Official CPI Weights vs. Student Monthly Reality',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Economics, Public Policy & History',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Applied Microeconomics & Price-Index Study',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Headline national Consumer Price Index (CPI) numbers reflect an average family’s spending basket, which often differs sharply from a hostel/day-scholar student’s spending on food, transit, textbooks, and mobile data. Track a 12-item local price basket across 4–8 weeks or historical official CPI sub-indices (with clear INR units and time period) to compute a "Student Personal Price Index."',
    fieldRelevance:
      'Makes macroeconomics and index-number construction concrete for B.A. / B.Sc. Economics, Public Policy, and Commerce undergraduates.',
    learningOutcomes: [
      'Construct Laspeyres weighted price indices from item expenditure shares.',
      'Compare official national CPI category weights against a sample student monthly budget.',
      'Explain why two households experience different inflation rates at the same headline figure.'
    ],
    prerequisites: ['Weighted averages & percentage change'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Download official MoSPI/CPI category weights (`data.gov.in` / RBI public tables) and track 12 everyday student items (mess/tiffin, bus pass, milk, rice, notebook, mobile recharge) from public retail price tags.',
    safetyAndEthicsNote:
      'Educational economics exercise—no personal bank data or real student identities needed.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Fetch Official CPI Category Weights',
        toolUsed: 'Open Government Data (data.gov.in)',
        instruction: 'Record official CPI weights (Food & Beverages, Housing, Transport, Education, Telecom) from public government releases.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Define Sample Student Monthly Basket',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Assign realistic hypothetical student budget weights totaling 100% across 12 everyday goods and services.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute Weighted Index vs. Official CPI',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Apply Laspeyres index math across baseline vs. current-year category inflation rates to see where student inflation diverges.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Interpret Purchasing-Power Findings',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain food/commute sensitivity and why weighted indices outperform simple unweighted price averages.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'CPI Data & Basket Setup', tasksSummary: 'Gather public CPI category inflation numbers and build 100%-weight sheet.' },
      { timeframe: 'Week 2', milestoneTitle: 'Index Calculation & Essay', tasksSummary: 'Calculate weighted student index and write economics interpretation.' }
    ],
    deliverables: [
      'Student-vs-Official CPI weighted index workbook',
      'Category weight comparison bar chart',
      'Microeconomics & price-index report'
    ],
    evaluationChecklist: [
      { id: 'art_eco_1_c1', criterion: 'Weight Normalization', weightLabel: '25%', checkDetail: 'All category weights sum cleanly to 100%.' },
      { id: 'art_eco_1_c2', criterion: 'Laspeyres Formula Accuracy', weightLabel: '30%', checkDetail: 'Computes weighted inflation accurately rather than averaging raw % changes.' },
      { id: 'art_eco_1_c3', criterion: 'Public Data Citation', weightLabel: '25%', checkDetail: 'Cites official MoSPI/RBI reference month and series.' },
      { id: 'art_eco_1_c4', criterion: 'Economic Interpretation', weightLabel: '20%', checkDetail: 'Explains Engel’s law and food-share sensitivity clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show side-by-side pie/bar charts of Official CPI Basket vs. Student Hostel Basket.',
      'Memorable economics-club or college admission project.'
    ],
    advancedExtension:
      'Compare rural vs. urban official CPI inflation trends over 3 years using RBI public time-series tables.',
    reportApplicable: true,
    skillsPracticed: ['Index Number Math', 'Macroeconomic Data Literacy', 'Spreadsheets', 'Economic Writing'],
    techStack: ['Open Gov Data / RBI Tables', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'Weighted Student Price Index workbook contrasting personal basket inflation with official CPI.',
    aiIntegrationNote: 'Use AI to double-check index formulas—verify all official CPI category numbers against MoSPI/RBI releases.'
  }),

  createProject({
    id: 'art_eco_2',
    title: 'District Municipal Budget & Public-Service Allocation Dashboard (Open Civic Data)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Economics, Public Policy & History',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Public Policy & Fiscal Transparency Study',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Citizens rarely read 200-page municipal or state budget PDFs, making it difficult to track whether capital spending on water, sanitation, and local schools actually matches announcements. Extract public civic budget tables from `data.gov.in` or official city portals to build a visual per-capita allocation analysis.',
    fieldRelevance:
      'Trains BA Economics, Public Administration, Political Science, and MPP students in fiscal-budget literacy and civic accountability.',
    learningOutcomes: [
      'Distinguish Revenue Expenditure (salaries/maintenance) from Capital Expenditure (long-term infrastructure).',
      'Compare "Budget Estimates (BE)" vs. "Revised Estimates (RE)" vs. "Actuals" to measure execution gaps.',
      'Normalize civic spending into transparent per-capita metrics.'
    ],
    prerequisites: ['Basic percentage & inflation adjustment concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.looker_or_charts,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use official public city/state budget summaries (`data.gov.in` or state finance portals) across 3 fiscal years alongside Census/official population estimates.',
    safetyAndEthicsNote:
      'Use only publicly published official government budget figures—present balanced fiscal trade-offs objectively without partisan commentary.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Collect 3-Year Public Budget Tables',
        toolUsed: 'Open Government Data (data.gov.in)',
        instruction: 'Transcribe BE, RE, and Actual figures across 5–6 key civic heads (Water/Sanitation, Roads, Health, Education, Admin) for 3 years.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Execution Ratios & Real Growth',
        toolUsed: 'Google Sheets',
        instruction: 'Calculate `Actual / Budget Estimate %`, capital vs. revenue split, and per-capita spend per sector.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Civic Fiscal Dashboard',
        toolUsed: 'Spreadsheet Pivot Charts / Looker Studio',
        instruction: 'Create clean charts comparing planned vs. spent amounts and 3-year sector share trends.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Policy Brief on Spending Trade-offs',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Identify under-spent capital heads and explain common procurement/capacity bottlenecks neutrally.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Budget Extraction', tasksSummary: 'Verify official PDF/CSV tables and standardize units (Lakhs/Crores).' },
      { timeframe: 'Week 2', milestoneTitle: 'Execution & Per-Capita Math', tasksSummary: 'Compute BE-vs-Actual gaps and capital ratios.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Dashboard & Policy Brief', tasksSummary: 'Build visual charts and non-partisan public finance report.' }
    ],
    deliverables: [
      'Standardized 3-year municipal/state fiscal dataset',
      'Planned-vs-Actual execution gap charts',
      'Public policy fiscal-transparency brief'
    ],
    evaluationChecklist: [
      { id: 'art_eco_2_c1', criterion: 'Capital vs. Revenue Clarity', weightLabel: '25%', checkDetail: 'Accurately separates recurring admin/salary costs from asset creation.' },
      { id: 'art_eco_2_c2', criterion: 'BE vs. Actual Tracking', weightLabel: '30%', checkDetail: 'Highlights budget execution reliability rather than announced numbers alone.' },
      { id: 'art_eco_2_c3', criterion: 'Unit & Source Hygiene', weightLabel: '25%', checkDetail: 'Consistent currency units and verified official source URLs.' },
      { id: 'art_eco_2_c4', criterion: 'Objective Policy Tone', weightLabel: '20%', checkDetail: 'Focuses on institutional capacity and fiscal facts.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the "Announced (BE) vs. Actually Spent (Actual)" grouped bar chart—it tells an instant civic story.',
      'Strong artifact for Public Policy fellowships, UPSC/State-PCS optional prep, and Governance consulting.'
    ],
    advancedExtension:
      'Adjust 3-year nominal budget totals using official GDP deflator or CPI to inspect inflation-adjusted real spending growth.',
    reportApplicable: true,
    skillsPracticed: ['Public Finance Literacy', 'Fiscal Execution Auditing', 'Data Visualization', 'Policy Analysis'],
    techStack: ['Open Gov Data', 'Google Sheets', 'Looker Studio / Charts', 'Google Docs'],
    expectedOutput: 'Three-year BE-vs-Actual civic budget workbook, fiscal dashboard, and policy brief.',
    aiIntegrationNote: 'Use AI only to explain fiscal terminology (BE/RE/Actuals)—always verify every rupee figure from official budget tables.'
  }),

  createProject({
    id: 'art_eco_3',
    title: 'Primary-Source Oral History & Local Heritage Micro-Archive (Ethics-First Study)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Economics, Public Policy & History',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Historical Fieldwork & Archival Study',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Textbook history emphasizes national political timelines while neighborhood artisanal trades, local school traditions, and small-town market changes often go unrecorded. Record 2–3 consenting adult family/community elders’ stories (or analyze digitized public archive letters/newspapers) to build an annotated oral-history micro-archive.',
    fieldRelevance:
      'Teaches BA/MA History, Anthropology, and Cultural Studies students primary-source triangulation, audio preservation, and archival ethics.',
    learningOutcomes: [
      'Conduct semi-structured oral-history interviews using informed consent and non-leading prompts.',
      'Transcribe, timestamp, and cross-verify personal recollections against public historical timelines.',
      'Organize metadata (speaker consent status, decade covered, place, keywords) cleanly.'
    ],
    prerequisites: ['Basic note-taking and historical context reading'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.audacity,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Interview 2–3 consenting adult family members or local elders about a specific historical theme (e.g., 1970s–1990s local transport, craftsmanship, or schooling), OR analyze public-domain historical gazetteers if interviews are unavailable.',
    safetyAndEthicsNote:
      'ETHICAL ARCHIVE RULE: Obtain explicit consent before recording; keep names/addresses optional or pseudonymous; avoid sensitive trauma or medical topics; respect requests to omit any portion.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draft Consent Checklist & Open Questions',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write 8 open-ended questions focusing on daily work, pricing, transport, and community life across a chosen decade, plus a clear consent script.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Record & Edit Clean Audio Excerpts',
        toolUsed: 'Audacity',
        instruction: 'Record short 10–15 minute conversations in a quiet room, trim long silences, and export clean archival clips.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Transcribe & Cross-Check Against Public Context',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Transcribe key passages verbatim and add footnotes cross-checking events/prices against published local history sources.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Build Archival Metadata Catalog',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Create a searchable index table listing clip ID, theme tags, decade, consent status, and summary.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Background Reading & Questions', tasksSummary: 'Research decade context and finalize consent script.' },
      { timeframe: 'Week 2', milestoneTitle: 'Recordings & Audio Cleanup', tasksSummary: 'Conduct consenting conversations and edit cleanly in Audacity.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Transcription & Historical Essay', tasksSummary: 'Annotate transcripts with public historical triangulation.' }
    ],
    deliverables: [
      'Clean archival audio excerpts (or public-domain primary source dossier)',
      'Timestamped annotated transcripts + searchable metadata index',
      'Micro-history synthesis report comparing lived memory vs. secondary histories'
    ],
    evaluationChecklist: [
      { id: 'art_eco_3_c1', criterion: 'Consent & Respectful Ethics', weightLabel: '25%', checkDetail: 'Documents clear participant consent and privacy preferences.' },
      { id: 'art_eco_3_c2', criterion: 'Source Triangulation', weightLabel: '30%', checkDetail: 'Compares oral recollections thoughtfully against published historical records.' },
      { id: 'art_eco_3_c3', criterion: 'Metadata & Archival Quality', weightLabel: '25%', checkDetail: 'Transcripts carry clean timestamps, keywords, and speaker notes.' },
      { id: 'art_eco_3_c4', criterion: 'Historical Synthesis', weightLabel: '20%', checkDetail: 'Connects individual local stories to broader economic/social shifts.' }
    ],
    presentationAndPortfolioGuidance: [
      'Pair a 60-second clean audio clip quote with one period photograph/timeline card in your presentation.',
      'Standout portfolio piece for MA History, Museum Studies, Cultural Heritage, and Journalism.'
    ],
    advancedExtension:
      'Add a bilingual glossary explaining regional occupational terms or units of measurement mentioned in the interviews.',
    reportApplicable: true,
    skillsPracticed: ['Oral History Interviewing', 'Archival Metadata', 'Primary-Source Triangulation', 'Audio Preservation'],
    techStack: ['Audacity', 'Google Docs', 'LibreOffice Calc', 'Zotero'],
    expectedOutput: 'Annotated oral-history micro-archive with timestamped transcripts, metadata sheet, and historical essay.',
    aiIntegrationNote: 'Do NOT use AI to rewrite direct interviewee quotes—preserve exact spoken phrasing and edit only your analytical commentary.'
  }),

  createProject({
    id: 'art_eco_4',
    title: 'Difference-in-Differences Policy Evaluation Tutorial Using Open Socioeconomic Panel Data',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Economics, Public Policy & History',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Econometrics & Causal Policy Evaluation Study',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Simply comparing a region before and after a public program launches confuses policy impact with broader national economic trends. Demonstrate the Difference-in-Differences (DiD) quasi-experimental evaluation framework over open state/district panel indicators (or simulated pre/post control panels) in Python or spreadsheets.',
    fieldRelevance:
      'Gold-standard empirical policy research skill for MA Economics, MPP, Development Economics, and Social-Impact Consulting roles.',
    learningOutcomes: [
      'Formulate treatment vs. comparison groups and test pre-treatment parallel-trends visually.',
      'Estimate the two-way DiD interaction coefficient (`Treatment × Post`) with standard errors.',
      'Critique omitted-variable threats, spillover bias, and composition shifts.'
    ],
    prerequisites: ['Introductory linear regression', 'Microeconomics / policy concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use multi-year public state/district educational or infrastructure panel data (`data.gov.in`) paired with a transparent synthetic policy-timing scenario if exact rollout dates differ.',
    safetyAndEthicsNote:
      'Methodological causal-inference study—document clearly if any treatment cutoff is illustrative/simulated rather than an official impact claim.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Assemble Balanced Multi-Year Panel',
        toolUsed: 'Open Government Data (data.gov.in)',
        instruction: 'Prepare a clean long-format panel (`region_id`, `year`, `outcome_metric`, `treated_group`, `post_period`) spanning at least 3 pre-years and 2 post-years.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Check Parallel-Trends Assumption Visually',
        toolUsed: 'Python / Google Colab',
        instruction: 'Plot mean outcome trajectories for treatment vs. comparison groups across all pre-periods before running regressions.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Estimate 2×2 & Regression DiD Models',
        toolUsed: 'Python / Google Colab',
        instruction: 'Verify manual `(Post_T - Pre_T) - (Post_C - Pre_C)` matches OLS `y ~ treat + post + treat*post` and check clustered/robust standard errors.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Limitations & Falsification Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Run a placebo pre-period test and discuss internal vs. external validity.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Panel Formatting & Audit', tasksSummary: 'Clean missing years and confirm balanced panel structure.' },
      { timeframe: 'Week 2', milestoneTitle: 'Parallel Trends Visual Check', tasksSummary: 'Plot pre-period trajectories and justify comparison group.' },
      { timeframe: 'Week 3', milestoneTitle: 'DiD Estimation & Placebo Run', tasksSummary: 'Compute OLS DiD model and placebo-date check.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Econometrics Capstone Paper', tasksSummary: 'Finalize tables, threats-to-validity critique, and citations.' }
    ],
    deliverables: [
      'Clean balanced panel CSV and Colab econometrics notebook',
      'Parallel-trends trajectory figure and regression table',
      'Postgraduate causal-inference policy paper'
    ],
    evaluationChecklist: [
      { id: 'art_eco_4_c1', criterion: 'Parallel-Trends Verification', weightLabel: '30%', checkDetail: 'Tests and plots multiple pre-periods rather than assuming parallel trends blindly.' },
      { id: 'art_eco_4_c2', criterion: '2×2 vs. Regression Consistency', weightLabel: '25%', checkDetail: 'Shows exact equivalence between difference-of-means and interaction term.' },
      { id: 'art_eco_4_c3', criterion: 'Placebo & Validity Critique', weightLabel: '25%', checkDetail: 'Identifies realistic threats (spillovers, concurrent shocks).' },
      { id: 'art_eco_4_c4', criterion: 'Academic Writing Rigor', weightLabel: '20%', checkDetail: 'Clear causal language distinguishing correlation from DiD identification.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with the classic two-line pre/post parallel-trends chart showing the counterfactual dotted line.',
      'Highly valued by J-PAL/IDinsight-style research fellowships and MA Economics programs.'
    ],
    advancedExtension:
      'Add an event-study lead/lag plot estimating year-by-year coefficients relative to `t = -1`.',
    reportApplicable: true,
    skillsPracticed: ['Difference-in-Differences', 'Panel Data Cleaning', 'Econometric Regression', 'Causal Inference'],
    techStack: ['Python / Google Colab', 'Open Gov Data', 'LibreOffice Calc', 'Zotero'],
    expectedOutput: 'Balanced-panel DiD econometrics notebook with parallel-trends plots, placebo check, and policy paper.',
    aiIntegrationNote: 'Use AI to check `statsmodels` OLS formula syntax—interpret p-values and identification threats yourself.'
  }),

  // ===========================================================================
  // Specialization 3: Psychology & Social Research (4 projects)
  // ===========================================================================
  createProject({
    id: 'art_psy_1',
    title: 'Screen-Time, Notification Habits & Self-Reported Focus Study (Anonymous Survey)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Psychology & Social Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Introductory Behavioral Research & Survey Analysis',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Students often suspect late-night short-video scrolling hurts next-day focus, yet few measure which specific phone habit (phone on desk vs. bedtime notifications vs. total hours) correlates most strongly with perceived distraction. Run a benign, anonymous habit-and-focus survey among 25–40 consenting adult peers (or a simulated dataset).',
    fieldRelevance:
      'Teaches BA Psychology, Sociology, and Behavioral Science starters how to design non-leading questions, guard against correlation-vs-causation fallacies, and summarize Likert scales.',
    learningOutcomes: [
      'Write neutral Likert-scale survey items avoiding loaded or leading wording.',
      'Tabulate ordinal/interval responses into grouped summary tables and scatter/box comparisons.',
      'Explain clearly why cross-sectional survey correlation does NOT prove phone use alone causes low focus.'
    ],
    prerequisites: ['Basic descriptive stats (mean, median, grouped bar charts)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Collect 25–40 optional, anonymous adult peer responses (disable email collection; zero names/roll numbers) OR analyze a clearly labeled synthetic 40-student table.',
    safetyAndEthicsNote:
      'BEHAVIORAL ETHICS RULE: Do NOT ask diagnostic mental-health/depression/self-harm screening questions, do not survey minors without formal institutional approval, and never claim clinical findings.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design Non-Leading Questionnaire',
        toolUsed: 'Google Forms (Anonymous Survey Mode)',
        instruction: 'Write 8 neutral questions covering study-desk phone placement, bedtime screen cutoff, notification frequency, and perceived 45-min focus score (1–5).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Clean & Anonymize Tabulated Data',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Export responses without timestamps if small group, encode Likert choices cleanly, and check for blank rows.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compare Focus Scores Across Habit Groups',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Compare median/mean focus scores across "Phone on desk vs. Phone in another room/silent" using grouped bar charts.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Correlation vs. Causation Discussion',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Discuss reverse causality (e.g., tired/stressed students may scroll more) and sample-size limits.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Ethics Check & Survey Launch', tasksSummary: 'Review questions for neutrality and collect optional anonymous replies.' },
      { timeframe: 'Week 2', milestoneTitle: 'Descriptive Charts', tasksSummary: 'Build grouped averages and median comparisons.' },
      { timeframe: 'Week 3', milestoneTitle: 'Research Report', tasksSummary: 'Discuss confounding variables and cite attention-psychology basics.' }
    ],
    deliverables: [
      'Anonymous Google Form design with consent statement',
      'Cleaned descriptive analysis workbook and grouped charts',
      'Psychology research report discussing bias and correlation limits'
    ],
    evaluationChecklist: [
      { id: 'art_psy_1_c1', criterion: 'Neutral Question Wording', weightLabel: '25%', checkDetail: 'Avoids loaded phrasing ("How badly do phones ruin your grades?").' },
      { id: 'art_psy_1_c2', criterion: 'Privacy & Non-Clinical Scope', weightLabel: '25%', checkDetail: 'Strictly anonymous; avoids clinical psychiatric scales without oversight.' },
      { id: 'art_psy_1_c3', criterion: 'Correlation Restraint', weightLabel: '30%', checkDetail: 'Explicitly avoids claiming causal proof from cross-sectional survey data.' },
      { id: 'art_psy_1_c4', criterion: 'Chart Clarity', weightLabel: '20%', checkDetail: 'Shows group sample sizes (`n=...`) right on chart labels.' }
    ],
    presentationAndPortfolioGuidance: [
      'Always display sample size `n` on every bar—professors immediately notice statistical honesty.',
      'Solid introductory behavioral research artifact for BA Psychology / Liberal Arts admissions.'
    ],
    advancedExtension:
      'Compute Spearman rank correlation in spreadsheets/Python between bedtime screen delay and morning alertness score.',
    reportApplicable: true,
    skillsPracticed: ['Survey Design', 'Research Ethics', 'Descriptive Statistics', 'Scientific Skepticism'],
    techStack: ['Google Forms', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Anonymous habit-and-focus survey dataset, grouped visualizations, and methodologically careful report.',
    aiIntegrationNote: 'Use AI to check survey items for double-barreled or leading phrasing—write interpretation yourself.'
  }),

  createProject({
    id: 'art_psy_2',
    title: 'Memory & Retrieval-Practice Classroom Experiment (Spacing vs. Cramming Protocol)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Psychology & Social Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Cognitive Psychology Experiment',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Students hear endlessly that "active recall beats rereading," yet rarely see experimental evidence gathered cleanly. Run a benign, randomized two-group word-pair or fact-recall mini-experiment among consenting adult classmates comparing Passive Rereading vs. Self-Testing retrieval after a 48-hour delay.',
    fieldRelevance:
      'Teaches experimental psychology fundamentals: random assignment, counterbalancing, blind scoring, and independent-samples comparison.',
    learningOutcomes: [
      'Assign consenting adult participants randomly into Control (Reread) and Treatment (Retrieval Practice) arms.',
      'Maintain standardized study time (e.g., exactly 10 minutes total) across both arms.',
      'Analyze 48-hour delayed recall scores and compute effect size (Cohen’s `d`).'
    ],
    prerequisites: ['Basic experimental design (control vs. treatment)', 'Mean & SD'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use a neutral 20-item trivia or unfamiliar vocabulary list (e.g., 20 benign Swahili/Japanese-English word pairs or science facts) across 20–30 consenting adult peers coded by anonymous participant IDs.',
    safetyAndEthicsNote:
      'Minimal-risk educational cognitive game—participation must be completely voluntary with clear opt-out, and scores must remain anonymous (never tied to course grades).',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Standardize 20-Pair Study Material',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Create 20 balanced unfamiliar word pairs and fix exact study duration (e.g., 4 min initial study + 6 min condition task).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Run Randomized Two-Arm Session & 48h Quiz',
        toolUsed: 'Google Forms (Anonymous Survey Mode)',
        instruction: 'Give Group A 6 min of extra passive reading; give Group B 6 min of blank-recall practice with feedback. Administer an identical 48h recall test via anonymous ID.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compare Group Distributions & Cohen’s d',
        toolUsed: 'Python / Google Colab',
        instruction: 'Plot boxplots for both groups, run Welch’s t-test (or permutation test), and compute Cohen’s `d` effect size.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write APA-Style Experimental Report',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Structure your paper into Introduction, Method (Participants, Materials, Procedure), Results, Discussion, and Roediger & Karpicke-style citations.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Materials & Pilot Run', tasksSummary: 'Verify word pairs aren’t too easy/impossible on a 2-person pilot.' },
      { timeframe: 'Week 2', milestoneTitle: 'Experimental Sessions + 48h Test', tasksSummary: 'Conduct time-matched sessions and gather coded 48h scores.' },
      { timeframe: 'Week 3', milestoneTitle: 'Stats & APA Report', tasksSummary: 'Compute Welch t-test, Cohen’s d, and complete APA-format paper.' }
    ],
    deliverables: [
      'Time-matched experimental protocol & word-pair stimulus sheet',
      'Anonymous participant score sheet & Colab statistical notebook',
      'APA-structured cognitive psychology experimental report'
    ],
    evaluationChecklist: [
      { id: 'art_psy_2_c1', criterion: 'Time-on-Task Equality', weightLabel: '25%', checkDetail: 'Both groups spend identical total minutes studying so effort isn’t confounded.' },
      { id: 'art_psy_2_c2', criterion: 'Randomization & Coding', weightLabel: '25%', checkDetail: 'Uses random assignment and anonymous participant IDs.' },
      { id: 'art_psy_2_c3', criterion: 'Effect Size & Distribution', weightLabel: '30%', checkDetail: 'Reports SD, boxplot spread, and Cohen’s `d`—not just p-value.' },
      { id: 'art_psy_2_c4', criterion: 'APA Structure', weightLabel: '20%', checkDetail: 'Clean Method/Results/Discussion sections with primary memory-science refs.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the dual boxplot showing both median shift and score spread at 48 hours.',
      'Standout empirical artifact for BA/B.Sc Psychology, Cognitive Science, and Education Masters.'
    ],
    advancedExtension:
      'Compare immediate (5-minute) recall vs. 48-hour delayed recall to inspect whether cramming only wins short-term.',
    reportApplicable: true,
    skillsPracticed: ['Randomized Experimental Design', 'Cognitive Psychology', 'Effect Size & t-Tests', 'APA Reporting'],
    techStack: ['Google Forms', 'Python / Google Colab', 'Google Docs', 'Zotero'],
    expectedOutput: 'Controlled retrieval-practice experiment data, statistical notebook, and APA-style research paper.',
    aiIntegrationNote: 'Use AI to check APA 7 table formatting—verify all statistical tests and references independently.'
  }),

  createProject({
    id: 'art_psy_3',
    title: 'Qualitative Thematic Coding of Open-Ended Commuter Stress Reflections (Social Research)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Psychology & Social Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Qualitative Thematic Analysis Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Quantitative multiple-choice surveys miss *why* daily college commuters experience exhaustion or safety friction. Collect 15–20 brief anonymous paragraph reflections from consenting adult student commuters and execute systematic inductive thematic coding with an explicit codebook.',
    fieldRelevance:
      'Trains Sociology, Social Work, Anthropology, UX Research, and Qualitative Psychology students in rigorous Braun & Clarke-style thematic coding.',
    learningOutcomes: [
      'Build a transparent qualitative codebook (Code Name, Definition, Inclusion Rule, Exemplar Quote).',
      'Avoid cherry-picking quotes by documenting theme prevalence counts honestly.',
      'Verify inter-coder clarity via a 5-response peer cross-check.'
    ],
    prerequisites: ['Academic writing & reading comprehension'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Collect 15–20 short, anonymous written paragraphs via Google Forms ("Describe one positive and one frustrating moment in your daily campus commute") from consenting adult peers—or use a curated simulated corpus.',
    safetyAndEthicsNote:
      'Strip any identifying landmarks, bus numbers tied to individuals, or names from quoted excerpts before publishing your codebook table.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Collect Anonymous Commute Reflections',
        toolUsed: 'Google Forms (Anonymous Survey Mode)',
        instruction: 'Ask 3 short open-ended prompts (commute mode/duration band + 2 reflection prompts) with clear consent and zero emails collected.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Familiarize & Perform Line-by-Line Open Coding',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Put each response on a row and tag short descriptive codes (e.g., "schedule uncertainty", "peer companionship", "overcrowding") across all responses.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Consolidate into Codebook & Overarching Themes',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Group related codes into 3–4 higher-level themes, define inclusion/exclusion rules, and count how many respondents mentioned each theme.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Run Peer Codebook Check & Final Essay',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Have a classmate independently code 5 responses using your codebook, resolve ambiguities, and write up findings.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Reflection Collection & Scrubbing', tasksSummary: 'Gather 15–20 anonymous paragraphs and scrub identifiers.' },
      { timeframe: 'Week 2', milestoneTitle: 'Open Coding & Codebook', tasksSummary: 'Code every row systematically and organize 3–4 candidate themes.' },
      { timeframe: 'Week 3', milestoneTitle: 'Inter-Coder Check & Paper', tasksSummary: 'Refine definitions and deliver qualitative methods report.' }
    ],
    deliverables: [
      'Scrubbed anonymous response & coding spreadsheet',
      'Structured qualitative codebook with definitions and anonymized quotes',
      'Qualitative social-research report'
    ],
    evaluationChecklist: [
      { id: 'art_psy_3_c1', criterion: 'Systematic Full-Corpus Coding', weightLabel: '30%', checkDetail: 'Codes every response rather than selectively pulling dramatic quotes.' },
      { id: 'art_psy_3_c2', criterion: 'Codebook Precision', weightLabel: '30%', checkDetail: 'Defines clear boundary rules showing when a code applies vs. does not.' },
      { id: 'art_psy_3_c3', criterion: 'Anonymization Discipline', weightLabel: '20%', checkDetail: 'Removes any specific route/name clues from quotes.' },
      { id: 'art_psy_3_c4', criterion: 'Reflexivity Note', weightLabel: '20%', checkDetail: 'Reflects honestly on researcher assumptions and sample skew.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present your 4-row Theme → Sub-codes → Prevalence Count → Representative Quote summary table.',
      'Strong methodological sample for MSW, MA Sociology/Psychology, and UX Researcher portfolios.'
    ],
    advancedExtension:
      'Compare theme frequencies across short (<30 min) vs. long (>60 min) commute groups.',
    reportApplicable: true,
    skillsPracticed: ['Thematic Analysis', 'Codebook Construction', 'Qualitative Research Ethics', 'UX/Social Field Methods'],
    techStack: ['Google Forms', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Complete qualitative codebook, coded reflection matrix, and thematic social-research report.',
    aiIntegrationNote: 'Do NOT hand-off primary thematic coding to AI—perform human reading and tagging yourself to build real qualitative judgment.'
  }),

  createProject({
    id: 'art_psy_4',
    title: 'Psychometric Scale Reliability & Factor-Structure Audit (Synthetic Likert Survey)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Psychology & Social Research',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Psychometrics & Quantitative Methods Study',
    estimatedDuration: '4 Weeks',
    problemStatement:
      'Many student questionnaires average 10 items into a "total score" without checking whether reverse-coded items work or whether the items actually measure one coherent construct. Generate a 200-respondent synthetic 12-item Likert dataset (representing 2 sub-scales: Academic Self-Efficacy & Test Anxiety) and evaluate item-total correlations, Cronbach’s alpha, and dimensionality in Python.',
    fieldRelevance:
      'Essential postgraduate skill for M.Sc/MA Psychology, Organizational Behavior (HRM), Educational Measurement, and Survey Methodologists.',
    learningOutcomes: [
      'Handle reverse-coded Likert items (`6 - x`) properly before computing scale scores.',
      'Calculate Cronbach’s alpha (`α`) and "alpha-if-item-deleted" diagnostics.',
      'Run exploratory Principal Component / Factor scree check to distinguish 2 sub-constructs.'
    ],
    prerequisites: ['Correlation & variance', 'Introductory Python or statistics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Generate a seeded 200-row × 12-item synthetic 1–5 Likert dataset in Python where 2 items are reverse-worded and 1 deliberately flawed "noisy" item tests whether your audit catches weak item-total correlation.',
    safetyAndEthicsNote:
      'Purely methodological psychometric simulation—do not administer or claim clinical validation of diagnostic mental-health instruments.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Simulate 2-Factor 12-Item Likert Dataset',
        toolUsed: 'Python / Google Colab',
        instruction: 'Generate 200 synthetic respondents across 6 Efficacy items (1 reverse-coded), 5 Anxiety items (1 reverse-coded), and 1 deliberately noisy distractor item.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Reverse-Score & Inspect Item Correlations',
        toolUsed: 'Python / Google Colab',
        instruction: 'Verify what goes wrong if you forget to reverse-score, then recode properly and plot a 12×12 correlation heatmap.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute Cronbach’s Alpha & Scree Plot',
        toolUsed: 'Python / Google Colab',
        instruction: 'Write a clean Cronbach’s `α` function computing sub-scale reliability and "alpha-if-deleted" to isolate the noisy item, then plot eigenvalues.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Psychometric Audit Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain why high overall alpha can hide two distinct sub-factors and document exact item-retention decisions.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic Survey Matrix', tasksSummary: 'Generate reproducible 200×12 dataset with documented ground truth.' },
      { timeframe: 'Week 2', milestoneTitle: 'Reverse-Coding & Alpha Script', tasksSummary: 'Implement Cronbach’s alpha and alpha-if-deleted diagnostics.' },
      { timeframe: 'Week 3', milestoneTitle: 'Scree & Factor Loadings', tasksSummary: 'Inspect eigenvalues and orthogonal/oblique loadings.' },
      { timeframe: 'Week 4', milestoneTitle: 'Psychometric Monograph', tasksSummary: 'Complete technical report discussing reliability vs. validity.' }
    ],
    deliverables: [
      'Python Colab psychometric diagnostics notebook',
      'Correlation heatmap, scree plot, and alpha-if-deleted table',
      'Postgraduate psychometrics methodology paper'
    ],
    evaluationChecklist: [
      { id: 'art_psy_4_c1', criterion: 'Reverse-Scoring Verification', weightLabel: '25%', checkDetail: 'Explicitly checks and recodes reverse items before reliability math.' },
      { id: 'art_psy_4_c2', criterion: 'Cronbach’s Alpha & Item Drop', weightLabel: '30%', checkDetail: 'Accurately identifies weak/noisy item via corrected item-total correlation.' },
      { id: 'art_psy_4_c3', criterion: 'Dimensionality Check', weightLabel: '25%', checkDetail: 'Demonstrates 2 underlying factors via scree plot rather than assuming unidimensionality.' },
      { id: 'art_psy_4_c4', criterion: 'Reliability ≠ Validity Note', weightLabel: '20%', checkDetail: 'Explains clearly why internal consistency does not guarantee construct validity.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the 12×12 correlation heatmap side-by-side with the "Alpha-if-Item-Deleted" diagnostic bar.',
      'Standout quantitative psychology & HR-people-analytics artifact.'
    ],
    advancedExtension:
      'Compute McDonald’s Omega (`ω`) alongside Cronbach’s `α` to compare assumptions under non-tau-equivalent loadings.',
    reportApplicable: true,
    skillsPracticed: ['Psychometrics', 'Cronbach’s Alpha', 'Factor Analysis / PCA', 'Python Statistical Diagnostics'],
    techStack: ['Python / Google Colab', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'Reproducible psychometric reliability and factor-scree audit notebook over synthetic survey data.',
    aiIntegrationNote: 'Use AI to inspect Python eigenvalue sorting—verify Cronbach’s alpha formula step-by-step against textbook definitions.'
  }),

  // ===========================================================================
  // Specialization 4: Journalism, Media & UX Design (4 projects)
  // ===========================================================================
  createProject({
    id: 'art_ux_1',
    title: 'Local Civic Story & Audio Mini-Documentary (Fact-Checked Journalism Package)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Journalism, Media & UX Design',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Multimedia Journalism & Fact-Checking Portfolio',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Beginning journalism students often confuse opinion essays with verified reporting. Produce a tight 800-word local feature story paired with a 3-minute audio clip on a constructive civic topic (e.g., neighborhood library usage, local bus accessibility, or urban tree canopy), grounded in at least 3 verified sources and a public fact-check log.',
    fieldRelevance:
      'Builds foundational reporting ethics, primary verification, interview editing, and AP-style structure for BA Journalism, Mass Communication, and English students.',
    learningOutcomes: [
      'Structure a feature story with an anecdotal lead, nut graf, multi-source evidence, and clean attribution.',
      'Record and edit crisp 3-minute broadcast audio with voice narration and natural ambient sound.',
      'Maintain a transparent source-verification sheet checking every claim and number.'
    ],
    prerequisites: ['Basic essay writing', 'Phone voice recorder'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.audacity,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Combine 2 consenting adult local voices (e.g., librarian, regular commuter, shopkeeper) with at least 1 official public record/report so claims are corroborated.',
    safetyAndEthicsNote:
      'JOURNALISM ETHICS: Identify yourself as a student working on a sample learning project, get permission before recording anyone, never invent quotes, and avoid reporting on private disputes or minors.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Pitch Story & Draft Verification Plan',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write a 3-sentence pitch identifying your specific local angle, 2 interviewee roles, and 1 public dataset/record to verify context.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Conduct Interviews & Edit 3-Min Audio',
        toolUsed: 'Audacity',
        instruction: 'Capture voice clips plus 10 seconds of ambient room tone, splice clean narrator bridges, normalize levels, and export WAV/MP3.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Write 800-Word Feature Article',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Draft active-voice journalism copy with attributed direct quotes and zero unverified adjectives.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Complete Line-by-Line Fact-Check Sheet',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Log every name spelling, title, date, and number in your piece alongside the primary proof source.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Pitch & Field Interviews', tasksSummary: 'Secure consenting adult interviews and check background public figures.' },
      { timeframe: 'Week 2', milestoneTitle: 'Audio Edit & Feature Draft', tasksSummary: 'Assemble 3-minute audio story and 800-word print companion.' },
      { timeframe: 'Week 3', milestoneTitle: 'Fact-Check Audit', tasksSummary: 'Verify every fact and Polish attribution.' }
    ],
    deliverables: [
      '800-word local journalism feature article',
      'Edited 3-minute audio package (Audacity export + transcript)',
      'Line-by-line fact-checking verification table'
    ],
    evaluationChecklist: [
      { id: 'art_ux_1_c1', criterion: 'Multi-Source Verification', weightLabel: '30%', checkDetail: 'Uses at least 3 independent verified sources/records—no single-source claims.' },
      { id: 'art_ux_1_c2', criterion: 'Reporting Ethics & Consent', weightLabel: '25%', checkDetail: 'Documents permission and transparent student-project disclosure.' },
      { id: 'art_ux_1_c3', criterion: 'Audio Clarity & Pacing', weightLabel: '25%', checkDetail: 'Clean voice leveling without harsh background hum or abrupt cuts.' },
      { id: 'art_ux_1_c4', criterion: 'Fact-Check Rigor', weightLabel: '20%', checkDetail: 'Every statistic and name spelling maps cleanly in the fact-check log.' }
    ],
    presentationAndPortfolioGuidance: [
      'Pair your clean 800-word story PDF with an embedded audio link/player and your fact-check sheet—editors love seeing verification discipline.',
      'Great entry portfolio sample for Journalism, Mass Comm, and Media fellowships.'
    ],
    advancedExtension:
      'Create an accompanying 3-card vertical social-summary visual summarizing the key verified civic numbers accurately.',
    reportApplicable: false,
    reportNonApplicableReason:
      'As a multimedia journalism production project, an editorial pitch memo, fact-check verification log, and script/transcript serve better than an academic thesis outline.',
    skillsPracticed: ['Feature Reporting', 'Audio Documentary Editing', 'Fact-Checking', 'Journalistic Ethics'],
    techStack: ['Audacity', 'Google Docs', 'LibreOffice Calc'],
    expectedOutput: 'Fact-checked 800-word civic feature story, 3-minute Audacity audio package, and verification sheet.',
    aiIntegrationNote: 'NEVER use AI to write quotes, describe scenes you didn’t witness, or draft article prose—keep reporting 100% authentic.'
  }),

  createProject({
    id: 'art_ux_2',
    title: 'Accessible Library / Transit Website Heuristic Audit & Figma Redesign Prototype',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Journalism, Media & UX Design',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'UX Research & Interactive Design Prototype',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Public library catalogs and local transit timetable sites frequently bury core tasks (checking book availability, finding route timings) behind cluttered menus and tiny low-contrast links. Conduct a Nielsen 10-Heuristic & WCAG contrast audit on a sample public-service layout and design a streamlined, mobile-first Figma prototype.',
    fieldRelevance:
      'Core industry UX case-study structure combining usability heuristics, accessibility auditing, task flows, and interactive wireframing.',
    learningOutcomes: [
      'Evaluate existing user journeys using Jakob Nielsen’s 10 Usability Heuristics and WCAG AA contrast ratios.',
      'Redesign key information architecture (IA) flows to cut user clicks cleanly.',
      'Build an interactive desktop + mobile Figma prototype tested with 3 consenting peers.'
    ],
    prerequisites: ['Basic digital literacy', 'Willingness to sketch wireframes first'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Evaluate a public civic website (e.g., public city bus portal or municipal library catalog) purely from public front-end pages, plus 3 brief 10-minute think-aloud usability checks with consenting adult peers.',
    safetyAndEthicsNote:
      'Constructive UX critique only—do not attempt automated scraping, login probing, or harsh personal criticism of developers.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define 2 Core Tasks & Heuristic Scorecard',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Pick 2 realistic tasks (e.g., "Find Sunday bus/library hours" and "Search item availability") and rate friction against Nielsen’s 10 heuristics + contrast checks.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Simplify Information Architecture Flow',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Draw a Before-vs-After user task flow reducing buried sub-menus into direct search and quick-status cards.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design Accessible Prototype Screens',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Build 5–6 connected mobile & desktop screens in Figma with ≥4.5:1 text contrast, clear tap targets (≥44px), and plain error states.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Run 3 Peer Think-Aloud Checks & Case Study',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Ask 3 peers to complete both tasks on your Figma prototype, log stumble points, iterate 1 fix, and document the case study.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Heuristic & Contrast Audit', tasksSummary: 'Complete heuristic friction matrix and task-flow diagram.' },
      { timeframe: 'Week 2', milestoneTitle: 'Low-Fi & Mid-Fi Figma Screens', tasksSummary: 'Build responsive 5-screen prototype in Figma.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Peer Usability Test & Iteration', tasksSummary: 'Test with 3 peers, refine 1 friction point, and publish case study.' }
    ],
    deliverables: [
      'Nielsen 10-Heuristic & WCAG contrast audit spreadsheet',
      'Clickable Figma mobile & desktop redesign prototype',
      'UX case study showing Before/After flows and peer test revisions'
    ],
    evaluationChecklist: [
      { id: 'art_ux_2_c1', criterion: 'Evidence-Backed Critique', weightLabel: '25%', checkDetail: 'Ties every redesign choice to a specific heuristic or usability observation.' },
      { id: 'art_ux_2_c2', criterion: 'Accessibility Discipline', weightLabel: '25%', checkDetail: 'Checks text contrast ≥4.5:1 and tap-target sizing explicitly.' },
      { id: 'art_ux_2_c3', criterion: 'Prototype Completeness', weightLabel: '25%', checkDetail: 'Covers empty, loading, or error states—not only happy screens.' },
      { id: 'art_ux_2_c4', criterion: 'Documented Iteration', weightLabel: '25%', checkDetail: 'Shows at least one visible UI change made after peer think-aloud testing.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the "Before vs. After click-count reduction" and the specific screen changed after your 3 peer usability tests.',
      'Essential UX/Product Design internship portfolio piece.'
    ],
    advancedExtension:
      'Add a screen-reader focus-order annotation overlay across your primary search screen in Figma.',
    reportApplicable: false,
    reportNonApplicableReason:
      'This is an applied UX Design & Research project—a structured UX Case Study (heuristic scorecard, IA diagram, Figma prototype link, and usability test log) is the authentic industry format.',
    skillsPracticed: ['Heuristic Evaluation', 'WCAG Accessibility Design', 'Figma Prototyping', 'Think-Aloud Usability Testing'],
    techStack: ['Figma', 'Diagrams.net', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'Heuristic audit sheet, clickable accessible Figma prototype, and iterated UX case study.',
    aiIntegrationNote: 'Use AI to review copy clarity on button labels—design layout hierarchy and run usability observations yourself.'
  }),

  createProject({
    id: 'art_ux_3',
    title: 'Data-Journalism Explainer Package Using Public Literacy or Rainfall Records',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Journalism, Media & UX Design',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Data Journalism & Visual Storytelling Package',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Readers tune out raw government CSVs, yet compelling visual stories turn numbers into civic understanding. Clean a multi-year public state dataset from `data.gov.in` (e.g., district library/school access or seasonal rainfall departures) and craft a 900-word data-driven explainer backed by 3 clear annotated charts.',
    fieldRelevance:
      'Unites Journalism, Quantitative Social Science, and Information Design—mirroring data desks at newsrooms and policy think tanks.',
    learningOutcomes: [
      'Spot outliers, missing denominators, and unit mismatches in public CSV releases.',
      'Choose honest chart scales (zero-baseline bar charts, direct line labels) avoiding visual distortion.',
      'Weave data insights cleanly with human-scale context and methodological transparency.'
    ],
    prerequisites: ['Spreadsheet sorting/pivots', 'Feature writing basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Download a public open-government CSV (`data.gov.in` / IMD public climate summaries) spanning at least 5 years or 15 districts so genuine comparisons emerge.',
    safetyAndEthicsNote:
      'Always preserve zero baselines on bar charts, report missing-data caveats openly, and publish your cleaning steps transparently.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Clean Public CSV & Log Caveats',
        toolUsed: 'Google Sheets',
        instruction: 'Import public dataset, standardize district names, handle missing cells explicitly, and document cleaning notes in a separate README tab.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Uncover 3 Verifiable Story Angles',
        toolUsed: 'Google Sheets',
        instruction: 'Rank top/bottom districts, compute 5-year shifts, and verify denominator normalization (per-capita or percentage).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design 3 Annotated Editorial Charts',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Export clean base charts and annotate key inflection points, source lines, and clear takeaways directly inside Figma.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write 900-Word Explainer + Methodology Box',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Pair crisp explanatory prose with a transparent "How We Analyzed This Data" box at the end.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Dataset Acquisition & Cleaning', tasksSummary: 'Standardize public CSV and document missing values.' },
      { timeframe: 'Week 2', milestoneTitle: 'Angles & Editorial Charts', tasksSummary: 'Verify 3 story findings and design annotated charts.' },
      { timeframe: 'Week 3', milestoneTitle: 'Explainer & Methodology Box', tasksSummary: 'Publish cohesive 900-word visual story and audit math.' }
    ],
    deliverables: [
      'Cleaned Google Sheets workbook with data-cleaning log tab',
      '3 editorial annotated charts formatted for mobile and desktop reading',
      '900-word data-journalism explainer + methodology note'
    ],
    evaluationChecklist: [
      { id: 'art_ux_3_c1', criterion: 'Chart Honesty', weightLabel: '30%', checkDetail: 'Uses accurate denominators, zero baselines for bars, and clear source captions.' },
      { id: 'art_ux_3_c2', criterion: 'Cleaning Transparency', weightLabel: '25%', checkDetail: 'Methodology note explains missing rows and excluded anomalies cleanly.' },
      { id: 'art_ux_3_c3', criterion: 'Narrative Integration', weightLabel: '25%', checkDetail: 'Prose explains *why* the chart matters instead of repeating numbers verbatim.' },
      { id: 'art_ux_3_c4', criterion: 'Typography & Mobile Legibility', weightLabel: '20%', checkDetail: 'Chart labels stay readable at mobile widths.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight one annotated chart where a single callout arrow explains an otherwise confusing spike.',
      'Highly sought-after skill combination for Media, Communications, and Policy Analytics.'
    ],
    advancedExtension:
      'Add a downloadable clean CSV summary link or side-by-side small-multiples grid across regions.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Data journalism projects culminate in an editorial explainer package plus a transparent "Data & Methodology" box rather than an abstract thesis.',
    skillsPracticed: ['Data Journalism', 'CSV Cleaning & Normalization', 'Editorial Chart Design', 'Visual Storytelling'],
    techStack: ['Open Gov Data', 'Google Sheets', 'Figma', 'Google Docs'],
    expectedOutput: 'Cleaned multi-year civic workbook, 3 editorial annotated charts, and 900-word data explainer.',
    aiIntegrationNote: 'Never let AI summarize unverified data rows—inspect outliers directly in your spreadsheet first.'
  }),

  createProject({
    id: 'art_ux_4',
    title: 'Multi-Channel Misinformation Verification & Source-Provenance Framework (Media Literacy Capstone)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Journalism, Media & UX Design',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Media Studies & Information-Design Capstone',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Forwarded claims combining out-of-context photos, spliced quotes, and fabricated statistics travel fast across campus and community chats. Build a structured 10-case educational verification workbook (using publicly already-debunked archived examples or synthetic mockups) and design an intuitive "30-Second Verification Card" UX pattern.',
    fieldRelevance:
      'Capstone connecting MA Journalism/Media Studies, Strategic Communications, Trust & Safety, and UX Information Design.',
    learningOutcomes: [
      'Apply lateral reading, reverse-metadata checks, and primary-archive corroboration systematically.',
      'Categorize manipulation archetypes (false context, manipulated chart axis, misattributed quote, synthetic media).',
      'Translate verification friction into a low-jargon UX warning & provenance badge prototype.'
    ],
    prerequisites: ['Media literacy fundamentals', 'Research & UX wireframing'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Analyze 10 documented public case types (using non-partisan historical/environmental/consumer examples from established IFCN fact-checking archives or crafted synthetic mockups)—avoid partisan electoral targeting or real individuals’ private posts.',
    safetyAndEthicsNote:
      'Educational media-literacy framework—do not target private individuals or publish unverified accusations.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 10-Case Manipulation Taxonomy Sheet',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Classify 10 public/synthetic viral-claim types by Claim Format, Manipulation Mechanism, Primary Proof Needed, and Lateral-Reading Steps.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Document Lateral-Reading Audit Protocol',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Create a repeatable 5-step verification SOP (Who posted? Original date/location? Primary institution? Independent corroboration?).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design In-Feed "Context & Provenance" UX Prototype',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Design calm, non-preachy mobile context cards showing original date, primary source link, and clear "Why this context matters" microcopy.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Synthesize Media Literacy Capstone Report',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Cite academic research on "pre-bunking," lateral reading, and warning-banner fatigue.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Case Taxonomy Matrix', tasksSummary: 'Compile 10 benign/public claim archetypes cleanly.' },
      { timeframe: 'Week 2', milestoneTitle: 'Lateral-Reading SOP', tasksSummary: 'Document reproducible verification workflow.' },
      { timeframe: 'Week 3', milestoneTitle: 'Figma Provenance UI', tasksSummary: 'Prototype non-patronizing mobile context cards.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Capstone Synthesis', tasksSummary: 'Integrate academic media-psychology citations and UX rationale.' }
    ],
    deliverables: [
      '10-case manipulation taxonomy & lateral-reading workbook',
      'Figma mobile provenance-card & pre-bunking UX prototype',
      'Postgraduate media-studies & trust-design capstone paper'
    ],
    evaluationChecklist: [
      { id: 'art_ux_4_c1', criterion: 'Taxonomy Analytical Depth', weightLabel: '25%', checkDetail: 'Separates out-of-context genuine media from fabricated data clearly.' },
      { id: 'art_ux_4_c2', criterion: 'Lateral-Reading Rigor', weightLabel: '25%', checkDetail: 'Traces claims back to primary records rather than surface domain looks.' },
      { id: 'art_ux_4_c3', criterion: 'UX Friction Balance', weightLabel: '25%', checkDetail: 'Provenance UI uses calm neutral tone proven to reduce backfire effect.' },
      { id: 'art_ux_4_c4', criterion: 'Academic Literature Grounding', weightLabel: '25%', checkDetail: 'Cites peer-reviewed pre-bunking / lateral-reading studies cleanly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Pair your taxonomy matrix with the interactive Figma provenance card to demonstrate rare cross-disciplinary Media + UX thinking.',
      'Standout capstone for MA Media, Strategic Comms, Trust & Safety, and Product Design.'
    ],
    advancedExtension:
      'Test your 30-second verification card microcopy with 5 consenting peers using 2 mock headlines to see comprehension speed.',
    reportApplicable: true,
    skillsPracticed: ['Lateral Reading', 'Media Forensics Literacy', 'Trust & Safety UX', 'Information Design'],
    techStack: ['LibreOffice Calc', 'Figma', 'Google Docs', 'Zotero'],
    expectedOutput: '10-case verification taxonomy, Figma provenance-card prototype, and academic media-literacy capstone.',
    aiIntegrationNote: 'Use AI only to brainstorm neutral warning phrasing—conduct all primary-source verification steps manually.'
  }),

  // ===========================================================================
  // Specialization 5: Education & Learning Design (2 projects)
  // ===========================================================================
  createProject({
    id: 'art_edu_1',
    title: 'Interactive Concept-Misconception Quiz & Lesson Aid Prototype (Privacy-Safe Study)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Education & Learning Design',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Instructional Design & Lesson Prototype',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Built for B.Ed., BA Education, and Learning Design undergraduates solving real classroom comprehension problems. You diagnose common student misconceptions on one foundational topic, design targeted diagnostic multiple-choice questions with formative explanations per distractor, and pilot an anonymous, zero-PII comprehension check.',
    problemStatement:
      'Traditional end-of-chapter tests mark answers right or wrong without diagnosing *why* a learner chose a wrong option. Design a 12-question misconception-diagnostic lesson aid (e.g., Fractions/Percentages, Balance Sheet Equations, or Cause-vs.-Correlation) where every wrong option maps to a specific conceptual misunderstanding and gives supportive feedback.',
    fieldRelevance:
      'Directly trains B.Ed. and BA Education undergraduates in formative assessment, distractor analysis, Bloom’s Taxonomy alignment, and privacy-safe classroom feedback.',
    targetUsers: [
      'School or college educators needing quick diagnostic checks to spot concept gaps early',
      'B.Ed. / Education undergraduates practicing evidence-based instructional design'
    ],
    objectives: [
      'Map 4 documented student misconceptions for one syllabus topic using Bloom’s Taxonomy levels',
      'Design 12 diagnostic questions where each wrong choice tests a distinct misconception rather than silly tricks',
      'Author immediate, non-judgmental corrective mini-explanations for every option',
      'Test clarity anonymously with 5–10 consenting adult peers or educators without recording student names/scores'
    ],
    requirements: [
      'Google Forms (Quiz/Feedback mode with email collection disabled) or simple local HTML/Slides interactive quiz',
      'Concept Blueprint & Misconception Map in Google Docs / Diagrams.net',
      'Strict learner-privacy rule: zero minors’ data, zero real student names, zero identifiable gradebooks'
    ],
    scopeBoundary: {
      inScope: [
        '1-topic Concept & Misconception Blueprint + 12 diagnostic items with distractor rationales',
        '1-page Remediation Mini-Lesson Guide matched to the top 2 misconceptions',
        'Optional anonymous peer/teacher usability feedback tally (5–10 adults)'
      ],
      outOfScope: [
        'Collecting personal data or test scores from school minors without formal institutional ethics approval',
        'Automated high-stakes student grading or ranking'
      ]
    },
    learningOutcomes: [
      'Apply formative assessment principles and diagnostic distractor engineering.',
      'Align learning objectives, instruction, and assessment items cleanly (Constructive Alignment).',
      'Enforce strict educational data privacy when piloting classroom prototypes.'
    ],
    prerequisites: ['Subject mastery of one chosen school/college topic', 'Basic Google Forms or slide deck skills'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Anchor misconceptions in open pedagogical literature or standard textbook error patterns. Pilot test wording optionally with 5–10 consenting adult peers anonymously—never record real children’s names or school IDs.',
    safetyAndEthicsNote:
      'PRIVACY & SAFE PEDAGOGY: Never test on minors or upload identifiable student answer sheets; keep any pilot check strictly anonymous among consenting adults.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build Concept Map & Top-4 Misconception Catalog',
        toolUsed: 'Diagrams.net + Google Docs',
        instruction: 'Choose one concrete topic, list 3 prerequisite ideas, and catalog 4 exact misconceptions learners commonly make.',
        whyItMatters: 'Good teaching targets the root misunderstanding rather than repeating the same textbook definition louder.',
        howToComplete: 'For each misconception, write an example wrong answer and explain the hidden faulty mental rule behind it.',
        expectedOutput: '1-page Concept Blueprint & 4-Misconception Table.',
        howToVerify: 'Verify every misconception describes a plausible learner reasoning pattern rather than a typo.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Author 12 Diagnostic Questions & Formative Feedback',
        toolUsed: 'Google Forms (Anonymous Quiz Mode)',
        instruction: 'Write 12 items mapping each distractor option (`A/B/C/D`) to a specific misconception and writing 2-sentence constructive feedback per option.',
        whyItMatters: 'Formative feedback immediately corrects faulty reasoning instead of leaving learners guessing why they missed a mark.',
        howToComplete: 'Turn OFF email collection and write supportive, non-patronizing feedback text for both right and wrong answers.',
        expectedOutput: 'Interactive 12-item diagnostic quiz with complete distractor feedback.',
        howToVerify: 'Test selecting every wrong option yourself and verify the matched misconception hint appears.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design 1-Page Visual Remediation Aid & Pilot Usability',
        toolUsed: 'Google Docs + LibreOffice Calc',
        instruction: 'Create a visual mini-lesson addressing the hardest misconception and gather anonymous clarity ratings from 5 consenting adult peers.',
        whyItMatters: 'Tests whether learners actually understand your explanations without confusing jargon.',
        howToComplete: 'Ask 5 peers which question wording felt confusing, tabulate findings in Calc, and revise 2 ambiguous items.',
        expectedOutput: 'Visual Mini-Lesson Aid + Before/After Item Revision Log.',
        howToVerify: 'Document at least 2 concrete wording improvements driven by peer clarity feedback.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Concept Blueprint & Misconception Table',
        tasksSummary: 'Map prerequisites and 4 documented conceptual misconceptions.',
        expectedOutput: 'Concept Blueprint & 4-Misconception Matrix.',
        verificationCheck: 'Every misconception reflects real learner reasoning errors.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: '12-Item Diagnostic Quiz & Distractor Feedback',
        tasksSummary: 'Build anonymous quiz with option-specific formative explanations.',
        expectedOutput: 'Complete interactive Google Form / local quiz prototype.',
        verificationCheck: 'Email collection disabled; all 48 option branches tested.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Remediation Aid, Peer Clarity Check & Report',
        tasksSummary: 'Create 1-page visual aid, run adult peer clarity check, and document revisions.',
        expectedOutput: 'Visual Lesson Aid + Educational Design Report.',
        verificationCheck: 'Shows documented wording fixes and zero minor/student PII.'
      }
    ],
    testingAndVerification: [
      'Branching check: Test submitting all 12 items intentionally choosing wrong distractors to confirm helpful diagnostic feedback renders.',
      'Privacy audit: Confirm Google Form disables email/name collection and zero minor data exists.',
      'Clarity validation: Verify readability level suits the target learner grade.'
    ],
    commonMistakes: [
      'Writing obvious throwaway wrong choices ("None of the above / 9999") that fail to diagnose how students think.',
      'Collecting respondent names or emails in a classroom pilot without anonymization.',
      'Giving "Wrong!" feedback with zero explanation of the underlying concept.'
    ],
    limitations: [
      'Usability tested on adult peers rather than longitudinal classroom pretest/posttest gain.',
      'Covers one focused topic deeply rather than an entire semester syllabus.'
    ],
    deliverables: [
      'Concept Blueprint & 4-Misconception Diagnostic Matrix',
      'Interactive 12-Item Formative Quiz Prototype',
      '1-Page Visual Remediation Aid & Peer-Revision Report'
    ],
    evaluationChecklist: [
      { id: 'art_edu_1_c1', criterion: 'Diagnostic Distractor Quality', weightLabel: '30%', checkDetail: 'Each wrong option maps intentionally to a concrete misconception.' },
      { id: 'art_edu_1_c2', criterion: 'Formative Feedback Clarity', weightLabel: '25%', checkDetail: 'Explains *why* an answer misses and nudges toward the right mental model.' },
      { id: 'art_edu_1_c3', criterion: 'Privacy & Ethics Compliance', weightLabel: '25%', checkDetail: 'Zero minor PII collected; pilot limited to anonymous consenting adults.' },
      { id: 'art_edu_1_c4', criterion: 'Documented Iteration', weightLabel: '20%', checkDetail: 'Shows concrete item revisions based on peer clarity review.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk through 1 sample diagnostic question showing what each wrong option reveals about student thinking.',
      'Strong portfolio artifact for B.Ed., EdTech Curriculum Design, and Instructional Design roles.'
    ],
    advancedExtension:
      'Translate the 12-item diagnostic blueprint into a bilingual (English + regional language) vocabulary-bridged lesson sheet.',
    reportApplicable: true,
    skillsPracticed: ['Formative Assessment', 'Diagnostic Distractor Design', 'Constructive Alignment', 'Learner Privacy'],
    techStack: ['Google Forms (Anonymous)', 'Google Docs', 'Diagrams.net', 'LibreOffice Calc'],
    expectedOutput: 'A misconception-diagnostic 12-item quiz prototype, visual remediation aid, and documented clarity revision report.',
    aiIntegrationNote: 'Use AI to brainstorm plausible student error patterns for your topic, then review every question and pedagogy note yourself.'
  }),

  createProject({
    id: 'art_edu_2',
    title: 'Curriculum Outcome Alignment & Formative Assessment Effectiveness Study (PG Education)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Education & Learning Design',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Postgraduate Curriculum & Assessment Audit',
    estimatedDuration: '4–5 Weeks',
    projectOverview:
      'A postgraduate M.Ed. / MA Education / Academic Leadership capstone auditing how closely a public syllabus, classroom learning activities, and sample assessment papers actually align—identifying hidden cognitive-level gaps (e.g., teaching concepts at Application level while testing only rote recall) and designing a balanced assessment blueprint.',
    problemStatement:
      'College and school syllabi frequently state ambitious critical-thinking objectives ("analyze," "evaluate," "apply"), yet actual semester question papers test 85% rote memorization—leading to shallow cramming. Conduct a quantitative Constructive Alignment & Cognitive-Demand Audit of one public course syllabus plus 3 anonymized/synthetic sample exam sets and design an evidence-backed redesign blueprint.',
    fieldRelevance:
      'Essential competency for M.Ed., MA Education, Higher-Education Quality Assurance (NAAC/OBE), and EdTech Assessment Architects.',
    targetUsers: [
      'Postgraduate education scholars, curriculum designers, and department exam coordinators',
      'Academic quality committees auditing Outcome-Based Education (OBE) alignment'
    ],
    objectives: [
      'Map Course Learning Outcomes (CLOs) against revised Bloom’s Taxonomy cognitive levels and knowledge dimensions',
      'Quantify exact mark-weightage alignment vs. drift across 3 sample public/synthetic exam papers',
      'Design an aligned Table of Specifications (Assessment Blueprint) balancing recall, transfer, and open rubric items',
      'Calculate workload and grading-feasibility trade-offs so teachers can implement the redesign realistically'
    ],
    requirements: [
      'Public open syllabus PDF (university/board public curriculum) + 3 public past/model question papers or synthetic assessment sets',
      'Spreadsheet Alignment Matrix & Chi-Square/Distribution summary in LibreOffice Calc / Google Sheets',
      'Formal Postgraduate Curriculum Research Report with APA citations'
    ],
    scopeBoundary: {
      inScope: [
        'Quantitative Bloom-level coding of 1 public course syllabus and 3 model/public papers (~60–90 questions)',
        'Constructive Alignment Matrix, mark-share mismatch charts, and redesigned Assessment Blueprint + analytic rubric',
        'Teacher-workload feasibility check (minutes to grade per 40-student class)'
      ],
      outOfScope: [
        'Accessing confidential internal student exam scripts or criticizing individual named teachers',
        'Claiming causal student score improvements without a controlled empirical trial'
      ]
    },
    learningOutcomes: [
      'Execute rigorous syllabus-to-exam content coding using a transparent coding rubric.',
      'Quantify cognitive-demand gaps (Intended Curriculum vs. Assessed Curriculum).',
      'Build an Outcome-Based Education (OBE) Table of Specifications with practical grading rubrics.'
    ],
    prerequisites: ['Bloom’s Revised Taxonomy / Biggs Constructive Alignment concepts', 'Spreadsheet frequency/charting skills'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Use strictly publicly available university/board course syllabi and public model/sample question papers (or clearly labeled synthetic benchmark items)—zero private student grades or restricted institutional papers.',
    safetyAndEthicsNote:
      'Academic curriculum study only—analyze public syllabi objectively without naming individual faculty authors, and never use private student answer sheets.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define Coding Protocol & Extract Course Outcomes',
        toolUsed: 'Google Docs + Zotero',
        instruction: 'Select 1 public course syllabus, extract all Learning Outcomes, and define explicit rules classifying questions across Bloom’s levels (`Remember`, `Understand`, `Apply`, `Analyze/Evaluate`).',
        whyItMatters: 'Without clear boundary rules, Bloom coding becomes subjective guesswork.',
        howToComplete: 'Write 2 concrete anchor examples per Bloom level before coding any question paper.',
        expectedOutput: 'Course Outcome Inventory + Standardized Bloom Coding Protocol.',
        howToVerify: 'Test coding 5 sample questions twice a day apart to confirm consistent classification.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Code 3 Public/Model Question Sets & Quantify Drift',
        toolUsed: 'LibreOffice Calc / Google Sheets',
        instruction: 'Code every question’s outcome tag, Bloom level, and mark weight across 3 public/model papers, then compare Intended Outcome % vs. Assessed Marks %.',
        whyItMatters: 'Turns vague complaints about "rote exams" into hard quantitative evidence.',
        howToComplete: 'Use `SUMIFS` and PivotTables to compute exact % of marks testing `Remember` vs. `Apply/Analyze`.',
        expectedOutput: 'Coded Item Matrix + Intended-vs.-Assessed Alignment Chart.',
        howToVerify: 'Confirm total coded marks per paper equal 100% of the paper’s maximum marks.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design Balanced Table of Specifications & Rubric',
        toolUsed: 'LibreOffice Calc + Google Docs',
        instruction: 'Draft a redesigned Assessment Blueprint (formative micro-tasks + balanced summative paper) paired with a fast 4-criterion analytic grading rubric.',
        whyItMatters: 'New assessments fail in real schools if they triple teacher grading hours.',
        howToComplete: 'Estimate teacher grading minutes per student (`~4 min/script`) to verify the redesign stays feasible for a 50-student class.',
        expectedOutput: 'OBE Table of Specifications + Teacher-Feasible Analytic Rubric.',
        howToVerify: 'Check that all Course Learning Outcomes receive non-zero balanced coverage.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Postgraduate Curriculum Effectiveness Report',
        toolUsed: 'Google Docs + Zotero',
        instruction: 'Synthesize literature (Biggs, Anderson & Krathwohl), alignment findings, blueprint redesign, and study limitations into an APA-style paper.',
        whyItMatters: 'Demonstrates research-grade curriculum leadership combining theory, data, and classroom feasibility.',
        howToComplete: 'Cite primary educational-measurement papers cleanly and state limitations (single-coder bias, public paper scope).',
        expectedOutput: 'Postgraduate Curriculum Alignment & Assessment Research Report.',
        howToVerify: 'Ensure every chart percentage matches the Excel/Calc PivotTable.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Syllabus Extraction & Coding Protocol',
        tasksSummary: 'Select public syllabus and lock Bloom coding anchor rules.',
        expectedOutput: 'CLO Inventory + Coding Rulebook.',
        verificationCheck: 'Coding rules distinguish `Understand` from `Apply` unambiguously.'
      },
      {
        timeframe: 'Week 2–3',
        milestoneTitle: 'Question Coding & Alignment Gap Quantification',
        tasksSummary: 'Code 3 model papers and plot Intended vs. Assessed mark gaps.',
        expectedOutput: 'Spreadsheet Alignment Workbook & Drift Charts.',
        verificationCheck: 'Coded mark sums reconcile 100% against each paper’s total.'
      },
      {
        timeframe: 'Week 4–5',
        milestoneTitle: 'Blueprint Redesign, Grading Feasibility & Paper',
        tasksSummary: 'Build Table of Specifications, rubric, workload check, and APA report.',
        expectedOutput: 'Complete Postgraduate Curriculum Research Report.',
        verificationCheck: 'Includes explicit single-coder and public-sample limitations.'
      }
    ],
    testingAndVerification: [
      'Mark reconciliation: Sum of coded question marks equals total paper marks across all 3 papers.',
      'Intra-rater reliability check: Re-code a 15-question random subset after 48 hours and report agreement %.',
      'Privacy & source check: Uses strictly public syllabi and model/synthetic items—zero confidential student data.'
    ],
    commonMistakes: [
      'Coding a textbook problem as "Analyze" merely because the verb "Analyze" appears in the question stem while only memorized bullet points are expected.',
      'Proposing elaborate open projects without calculating realistic teacher grading time per 50 students.',
      'Omitting intra-rater coding checks or limitations.'
    ],
    limitations: [
      'Analyzes intended syllabi and paper tasks rather than live classroom delivery or actual student answer scripts.',
      'Single-researcher Bloom coding may retain subjective boundary interpretations.'
    ],
    deliverables: [
      'Standardized Bloom Coding Rulebook & Public Syllabus CLO Table',
      'Intended-vs.-Assessed Alignment Workbook (PivotTables + Gap Charts)',
      'Redesigned OBE Table of Specifications, Analytic Rubric & PG Research Paper'
    ],
    evaluationChecklist: [
      { id: 'art_edu_2_c1', criterion: 'Coding Protocol Rigor', weightLabel: '25%', checkDetail: 'Uses explicit task-cognitive rules and documents intra-rater consistency check.' },
      { id: 'art_edu_2_c2', criterion: 'Quantitative Alignment Math', weightLabel: '30%', checkDetail: 'Accurately quantifies mark share across Bloom levels and CLOs.' },
      { id: 'art_edu_2_c3', criterion: 'Feasible Blueprint & Rubric', weightLabel: '25%', checkDetail: 'Redesigned blueprint balances cognitive depth with realistic grading time.' },
      { id: 'art_edu_2_c4', criterion: 'Literature & Ethics Grounding', weightLabel: '20%', checkDetail: 'Cites Biggs/Krathwohl cleanly and maintains strict anonymity/limitations.' }
    ],
    presentationAndPortfolioGuidance: [
      'Open with a single stacked bar chart comparing "Syllabus Promised Outcomes" vs. "Actual Exam Mark Weights"—audiences grasp alignment drift immediately.',
      'Highlight your teacher grading-time feasibility check.'
    ],
    advancedExtension:
      'Pair with a second consenting peer coder on 20 items to compute Cohen’s Kappa inter-rater reliability in Python/Calc.',
    reportApplicable: true,
    skillsPracticed: ['Constructive Alignment', 'Bloom Taxonomy Auditing', 'Assessment Blueprints', 'Educational Measurement'],
    techStack: ['LibreOffice Calc', 'Google Docs', 'Zotero', 'Diagrams.net'],
    expectedOutput: 'A quantitative syllabus-to-exam alignment workbook, redesigned OBE Table of Specifications, and PG curriculum paper.',
    aiIntegrationNote: 'Use AI only to review APA formatting—perform all Bloom-level classification and mark calculations manually to preserve coding integrity.'
  })
];
