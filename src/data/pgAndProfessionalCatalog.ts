import { CourseOption, GuidanceMetadata } from './degreeDiplomaCatalog';

const g = (
  skillsToDevelop: string[],
  suggestedTopics: string[],
  practicalActivities: string[],
  projectSuggestions: string[],
  careerRelevance: string,
  roadmapSteps: string[]
): GuidanceMetadata => ({
  skillsToDevelop,
  suggestedTopics,
  practicalActivities,
  projectSuggestions,
  careerRelevance,
  roadmapSteps
});

/**
 * Cleanly exposed Undergraduate Medical, Pharmacy, Nursing & Other Bachelor's pathways
 * (complementing B.Com, BBA, BCA, BA, B.Sc, B.Tech, Law, Allied Health & Life Sciences).
 */
export const EXTRA_UNDERGRADUATE_COURSES: CourseOption[] = [
  {
    id: 'ug_mbbs',
    track: 'Degree',
    educationLevel: 'Undergraduate',
    categoryTitle: 'Medical & Clinical Sciences',
    title: 'MBBS (Bachelor of Medicine & Bachelor of Surgery)',
    shortTag: 'UG Clinical Medicine',
    description:
      'Undergraduate clinical medicine program covering anatomy, physiology, biochemistry, pathology, pharmacology, microbiology, community medicine, and clinical decision-making.',
    specializations: [
      {
        id: 'ug_mbbs_core',
        title: 'General Medicine & Surgery (MBBS Core)',
        foundationLabel: 'UG Clinical & Pre-Clinical Medicine',
        bankKeys: ['medical_clinical_degree'],
        focusSummary:
          'Integrates pre-clinical physiology and pathology with clinical pharmacology, emergency diagnostics, and evidence-based patient management.',
        guidance: g(
          ['Clinical history taking & differential diagnosis', 'Rational pharmacotherapy & antimicrobial stewardship', 'Interpretation of ECG, ABG, CBC & biochemical panels'],
          ['Autonomic & cardiovascular pharmacology', 'Fluid-electrolyte & acid-base homeostasis', 'Pathophysiology of shock, sepsis & endocrine disorders'],
          ['Analyze 5 structured clinical case vignettes weekly with red-flag signs', 'Practice ABG and electrolyte compensation problem sets'],
          ['Primary Health Centre Triage Checklist & Referral Audit', 'Antibiotic Stewardship Chart Review Case Study'],
          'Prepares MBBS undergraduates for NEXT/NEET-PG readiness, clinical internships, residency interviews, and hospital patient care.',
          ['Master pre-clinical mechanisms alongside ward postings', 'Correlate lab investigations with clinical examination', 'Build structured diagnostic algorithms for common emergencies']
        )
      },
      {
        id: 'ug_mbbs_community',
        title: 'Community Medicine & Preventive Healthcare',
        foundationLabel: 'UG Preventive & Public Health',
        bankKeys: ['medical_clinical_degree', 'mph_public_health'],
        focusSummary:
          'Focuses on epidemiology, immunization schedules, outbreak investigation, maternal-child health programs, and primary care analytics.',
        guidance: g(
          ['Epidemiological study design & 2x2 table calculation', 'National immunization & disease surveillance protocols', 'Biostatistics & screening test validity (sensitivity/specificity)'],
          ['Descriptive vs analytical epidemiology', 'Maternal & child health indicators (MMR, IMR)', 'Occupational & environmental health hazards'],
          ['Compute odds ratio, relative risk, and PPV/NPV from screening datasets', 'Review national health programme operational guidelines'],
          ['District Dengue/Vector Surveillance Trend Report', 'Antenatal Care Coverage & Immunization Audit'],
          'Essential for MBBS community postings, UPSC CMS, NEET-PG PSM scoring, and public health leadership.',
          ['Strengthen biostatistics and screening metrics', 'Map field postings to national health indicators', 'Practice outbreak investigation step sequences']
        )
      }
    ]
  },
  {
    id: 'ug_bds',
    track: 'Degree',
    educationLevel: 'Undergraduate',
    categoryTitle: 'Medical & Clinical Sciences',
    title: 'BDS (Bachelor of Dental Surgery)',
    shortTag: 'UG Dental Surgery',
    description:
      'Undergraduate dental surgery assessment covering oral pathology, dental materials, local anaesthesia pharmacology, infection control, and systemic medical correlations.',
    specializations: [
      {
        id: 'ug_bds_core',
        title: 'General Dental Surgery & Oral Medicine',
        foundationLabel: 'UG Dental & Clinical Sciences',
        bankKeys: ['medical_clinical_degree'],
        focusSummary:
          'Combines oral-maxillofacial anatomy, systemic disease screening, dental pharmacology, and sterilization/asepsis standards.',
        guidance: g(
          ['Medical emergency management in the dental chair', 'Local anaesthetic & analgesic dosing safety', 'Infection control, autoclaving & biomedical waste norms'],
          ['Cranial nerve & trigeminal anatomy', 'Bleeding disorders & endocarditis prophylaxis', 'Oral mucosal lesions & diagnostic biopsy principles'],
          ['Practice ASA risk classification and medically compromised patient protocols', 'Review antibiotic prophylaxis indications'],
          ['Dental Clinic Infection Control & Sterilization Audit', 'Oral Cancer Early Screening Awareness Protocol'],
          'Builds strong readiness for clinical BDS rotations, NEET-MDS preparation, and safe independent dental practice.',
          ['Link systemic pharmacology to chairside safety', 'Master head-and-neck anatomical spaces', 'Document structured oral medicine case sheets']
        )
      }
    ]
  },
  {
    id: 'ug_bpharm',
    track: 'Degree',
    educationLevel: 'Undergraduate',
    categoryTitle: 'Pharmacy & Drug Sciences',
    title: 'B.Pharm (Bachelor of Pharmacy)',
    shortTag: 'UG Pharmacy',
    description:
      'Undergraduate pharmaceutical sciences assessment covering pharmaceutics, pharmacology, medicinal chemistry, pharmacognosy, GMP quality assurance, and regulatory affairs.',
    specializations: [
      {
        id: 'ug_bpharm_core',
        title: 'Pharmaceutics & Formulation Sciences',
        foundationLabel: 'UG Pharmaceutical Technology',
        bankKeys: ['pharmacy_degree_pg'],
        focusSummary:
          'Covers tablet/capsule formulation, dissolution kinetics, bioavailability, ICH stability testing, and sterile dosage manufacturing.',
        guidance: g(
          ['Formulation excipient selection & stability design', 'Dissolution & release kinetics modeling', 'cGMP documentation & batch manufacturing records'],
          ['Biopharmaceutics Classification System (BCS)', 'Rheology, particle size & powder flowability', 'ICH Q1A stability & sterile filtration validation'],
          ['Solve bioavailability, half-life, and loading-dose calculations', 'Audit a sample tablet dissolution profile against IP/USP limits'],
          ['Comparative Dissolution Study of Immediate vs Sustained Release Matrix', 'cGMP Deviation & CAPA Simulation Report'],
          'Direct preparation for pharmaceutical R&D, formulation QA/QC, GPAT, and NIPER admissions.',
          ['Master physicochemical pre-formulation properties', 'Practice pharmacokinetic equations', 'Learn ICH Q-series quality guidelines']
        )
      },
      {
        id: 'ug_bpharm_pharmacology',
        title: 'Pharmacology, Pharmacovigilance & Regulatory Affairs',
        foundationLabel: 'UG Clinical Pharmacology & Regulatory',
        bankKeys: ['pharmacy_degree_pg'],
        focusSummary:
          'Focuses on drug-receptor kinetics, ADME, adverse drug reaction causality assessment, and CDSCO/FDA regulatory submissions.',
        guidance: g(
          ['Receptor agonism/antagonism & therapeutic index evaluation', 'ICSR adverse event reporting & Naranjo causality scoring', 'Dossier preparation (CTD/eCTD) & Schedule Y norms'],
          ['CYP450 enzyme induction/inhibition interactions', 'Clinical trial phases I–IV endpoints', 'NDPS Act & Drugs and Cosmetics Act schedules'],
          ['Evaluate 5 drug-drug interaction cases using CYP pathways', 'Classify sample drug labels across Indian regulatory schedules'],
          ['Pharmacovigilance Signal Detection & ADR Case Series', 'Bioequivalence Study Protocol Summary'],
          'Supports careers in clinical research organizations (CROs), pharmacovigilance, regulatory affairs, and hospital pharmacy.',
          ['Strengthen autonomic and cardiovascular pharmacology', 'Learn MedDRA coding and ICSR workflows', 'Track CDSCO and ICH GCP guidelines']
        )
      }
    ]
  },
  {
    id: 'ug_nursing',
    track: 'Degree',
    educationLevel: 'Undergraduate',
    categoryTitle: 'Nursing & Clinical Care',
    title: 'Nursing (B.Sc. Nursing / Post-Basic B.Sc. Nursing)',
    shortTag: 'UG Nursing',
    description:
      'Undergraduate nursing science assessment covering medical-surgical nursing, pharmacology, patient safety, triage, obstetrics, paediatrics, and community health.',
    specializations: [
      {
        id: 'ug_nursing_bsc',
        title: 'B.Sc. Nursing (Clinical & Medical-Surgical)',
        foundationLabel: 'UG Nursing Practice',
        bankKeys: ['nursing_clinical_degree'],
        focusSummary:
          'Tests nursing process (ADPIE), medication safety checks, critical care monitoring, infection control, and maternal-child care.',
        guidance: g(
          ['IV infusion rate & weight-based medication calculations', 'Airway-Breathing-Circulation (ABC) triage prioritization', 'Catheter-associated & hospital-acquired infection prevention'],
          ['Fluid balance, shock monitoring & electrolyte alerts', 'Obstetric emergencies (PPH, eclampsia)', 'Mental health & therapeutic communication'],
          ['Practice IV drip rate & pediatric dose calculation drills daily', 'Review SBAR clinical handover checklists'],
          ['ICU Fall Prevention & Pressure Ulcer Braden Scale Audit', 'Structured SBAR Shift Handover Template Implementation'],
          'Prepares nursing graduates for NORCET (AIIMS), state nursing officer exams, NCLEX pathways, and ICU/ward leadership.',
          ['Master clinical prioritization and patient safety checks', 'Drills on drug dosing & antidotes', 'Document care plans using NANDA-NIC-NOC clarity']
        )
      },
      {
        id: 'ug_nursing_community',
        title: 'Community Health & Maternal-Child Nursing',
        foundationLabel: 'UG Community & Obstetric Nursing',
        bankKeys: ['nursing_clinical_degree'],
        focusSummary:
          'Covers immunization cold chain, antenatal risk screening, neonatal resuscitation (NBSU), and primary health outreach.',
        guidance: g(
          ['Cold-chain temperature monitoring & vaccine VVM reading', 'High-risk pregnancy screening & partograph plotting', 'IMNCI pediatric assessment & community nutrition education'],
          ['Universal Immunization Programme schedule', 'Postnatal & neonatal danger signs', 'Epidemiology of communicable & NCD burdens'],
          ['Plot and interpret a sample WHO partograph', 'Audit cold-chain vaccine storage checklists'],
          ['Rural Antenatal Anemia Screening & Follow-Up Tracker', 'Community Hypertension & Diabetes Camp Protocol'],
          'Equips graduates for Community Health Officer (CHO) roles, public health missions, and postgraduate M.Sc. Nursing.',
          ['Reinforce maternal-neonatal emergency steps', 'Master immunization & cold-chain metrics', 'Design culturally clear patient counselling aids']
        )
      }
    ]
  },
  {
    id: 'ug_other_bachelors',
    track: 'Degree',
    educationLevel: 'Undergraduate',
    categoryTitle: 'Interdisciplinary & Specialized Bachelor’s',
    title: "Other Bachelor's Degrees (B.Des / BHM / B.Arch / B.Ed / Liberal Studies)",
    shortTag: 'Other UG Degrees',
    description:
      'Assessment for specialized and multidisciplinary undergraduate degree students across Design, Hospitality, Architecture, Education, and Liberal Arts.',
    specializations: [
      {
        id: 'ug_other_design_arch',
        title: 'Design, Architecture & Spatial Studies (B.Des / B.Arch)',
        foundationLabel: 'UG Design & Spatial Thinking',
        bankKeys: ['other_degree_multidisciplinary', 'pg_march'],
        focusSummary:
          'Evaluates human-centred design research, usability ergonomics, sustainable materials, and visual communication systems.',
        guidance: g(
          ['User research, wireframing & heuristic usability evaluation', 'Passive solar orientation, daylighting & material lifecycle assessment', 'Design critique & structured portfolio storytelling'],
          ['WCAG accessibility & color contrast', 'Anthropometry & universal design standards', 'Sustainable building & circular product design'],
          ['Conduct a 5-user usability test on an everyday service interface', 'Sketch and annotate passive ventilation strategies for Indian climates'],
          ['Accessible Public Transit Wayfinding System Redesign', 'Net-Zero Campus Study Pavilion Concept Model'],
          'Supports undergraduate portfolios for product design studios, architectural internships, and CEED/GATE Architecture prep.',
          ['Document design iterations from problem framing to prototype', 'Verify ergonomics and accessibility metrics', 'Present clear case studies showing measurable impact']
        )
      },
      {
        id: 'ug_other_liberal_hosp_ed',
        title: 'Hospitality, Education & Multidisciplinary Honours',
        foundationLabel: 'UG Applied Multidisciplinary',
        bankKeys: ['other_degree_multidisciplinary'],
        focusSummary:
          'Assesses service operations, academic research methods, quantitative literacy, ethical governance, and digital communication.',
        guidance: g(
          ['Qualitative & quantitative research methodology', 'Service operations, budgeting & quality assurance', 'Persuasive academic writing & policy synthesis'],
          ['Sampling bias & survey reliability', 'Project risk & stakeholder communication', 'Digital ethics & media literacy'],
          ['Design an unbiased survey questionnaire and pilot test with 15 peers', 'Analyze a service workflow bottleneck using time-motion notes'],
          ['Campus Sustainability & Waste Audit Policy Brief', 'Service Excellence & Guest Feedback Analytics Dashboard'],
          'Builds versatile employability across corporate management traineeships, hospitality leadership, policy fellowships, and PG entrances.',
          ['Combine domain expertise with spreadsheet data literacy', 'Practice concise executive briefing', 'Build portfolio evidence with measurable outcomes']
        )
      }
    ]
  }
];

/**
 * Complete Postgraduate (Master's) Degree Courses (13 explicit PG pathways)
 */
export const POSTGRADUATE_COURSES: CourseOption[] = [
  {
    id: 'pg_mba',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Management',
    title: 'MBA (Master of Business Administration)',
    shortTag: 'PG Management',
    description:
      'Postgraduate management assessment covering Corporate Finance, Strategic Management, Marketing, Organizational Behaviour, Operations, Supply Chain, Business Analytics, Economics, Entrepreneurship, and Business Ethics.',
    specializations: [
      {
        id: 'mba_finance',
        title: 'Finance & Investment Banking',
        foundationLabel: 'PG Finance & Corporate Strategy',
        bankKeys: ['mba_management', 'degree_commerce_finance'],
        focusSummary:
          'Evaluates WACC, NPV/IRR capital budgeting, working capital optimization, DuPont ROE decomposition, valuation multiples, and risk governance.',
        guidance: g(
          ['DCF valuation, WACC & sensitivity modeling', 'Working capital cycle & treasury liquidity management', 'Corporate governance & capital structure optimization'],
          ['Capital budgeting conflicts (NPV vs IRR)', 'Operating vs financial leverage', 'M&A synergy valuation & distressed debt signals'],
          ['Build a 3-statement integrated financial model with WACC sensitivity table', 'Conduct a DuPont ROE comparison across two listed competitors'],
          ['Equity Research & DCF Valuation Report on an NSE-Listed Company', 'Working Capital & Cash Conversion Cycle Turnaround Case'],
          'Aligns directly with Investment Banking, Corporate Treasury, Equity Research, Credit Risk, and Finance Management Trainee roles.',
          ['Automate Excel financial models without hardcoded numbers', 'Master accounting-to-cashflow linkages', 'Practice case-based valuation trade-offs']
        )
      },
      {
        id: 'mba_marketing',
        title: 'Marketing, Brand Strategy & Growth',
        foundationLabel: 'PG Marketing & Consumer Strategy',
        bankKeys: ['mba_management'],
        focusSummary:
          'Covers STP segmentation, CAC-to-LTV unit economics, pricing elasticity, omni-channel brand positioning, and B2B/B2C go-to-market strategy.',
        guidance: g(
          ['Cohort-based CAC, LTV & payback period analytics', 'Brand architecture & category entry point strategy', 'Omnichannel pricing & trade promotion ROI'],
          ['Porter’s generic strategies & competitive moats', 'Marketing mix modeling & attribution pitfalls', 'D2C vs retail distribution economics'],
          ['Calculate blended vs paid CAC and 12-month retention cohorts from a sample funnel', 'Prepare a GTM launch memo for a tier-2 Indian city expansion'],
          ['D2C Brand Unit Economics & Retention Turnaround Plan', 'B2B SaaS Category Positioning & Pricing Experiment Design'],
          'Prepares candidates for Brand Manager, Product Marketing, Growth Strategy, and Management Consulting roles.',
          ['Anchor creative campaigns in unit-economics math', 'Conduct structured consumer interviews', 'Measure incrementality via A/B holdout tests']
        )
      },
      {
        id: 'mba_hr',
        title: 'Human Resource Management & OD',
        foundationLabel: 'PG People Strategy & Leadership',
        bankKeys: ['mba_management'],
        focusSummary:
          'Tests organizational design, competency-based hiring, compensation structuring, OKR performance systems, and Indian labour codes.',
        guidance: g(
          ['People analytics (attrition, span of control, offer-drop prediction)', 'Total rewards & variable pay design', 'Organizational change management & industrial relations'],
          ['Herzberg & Vroom expectancy in incentive design', 'Psychometric validity in structured interviewing', 'Board ESG & workplace compliance frameworks'],
          ['Design a structured 4-competency interview scorecard to reduce bias', 'Analyze attrition cohorts by manager span and tenure'],
          ['Hybrid Workforce Productivity & Engagement Diagnostic', 'Competency-Based Compensation & Career Architecture Blueprint'],
          'Directly supports HRBP, Talent Acquisition Lead, Compensation & Benefits, and Organisational Consulting careers.',
          ['Pair HR empathy with quantitative workforce metrics', 'Master employment compliance updates', 'Practice change-management stakeholder plans']
        )
      },
      {
        id: 'mba_operations',
        title: 'Operations & Supply Chain Management',
        foundationLabel: 'PG Operations & Supply Chain',
        bankKeys: ['mba_management'],
        focusSummary:
          'Assesses Little’s Law throughput, EOQ/safety stock inventory math, Lean Six Sigma DMAIC, bullwhip mitigation, and Theory of Constraints.',
        guidance: g(
          ['Bottleneck throughput optimization & TOC scheduling', 'Multi-echelon safety stock & EOQ modeling', 'Six Sigma DPMO calculation & root-cause Kaizen'],
          ['Bullwhip effect mitigation & S&OP alignment', 'Supplier risk tiering & make-vs-buy economics', 'Cold-chain & last-mile logistics optimization'],
          ['Solve capacity bottleneck and safety-stock service-level problems', 'Map a multi-step fulfillment process for waste elimination'],
          ['FMCG Distribution Network Safety-Stock Optimization Model', 'Hospital OPD Wait-Time Reduction Using Lean DMAIC'],
          'Targets Supply Chain Manager, Operations Excellence, Procurement Lead, and E-Commerce Fulfillment Leadership roles.',
          ['Use Little’s Law and variance math in operational decisions', 'Practice S&OP trade-off cases', 'Learn ERP inventory parameters and SQL reporting']
        )
      },
      {
        id: 'mba_analytics',
        title: 'Business Analytics & Strategy',
        foundationLabel: 'PG Analytics & Strategic Decision-Making',
        bankKeys: ['mba_management', 'mca_mtech_advanced'],
        focusSummary:
          'Integrates statistical experiment design, regression/classification interpretation, SQL/BI decision KPIs, and competitive strategy.',
        guidance: g(
          ['Experiment design (A/B power, Type I/II errors, uplift)', 'Predictive churn/demand model evaluation (AUC, precision-recall)', 'Translating model outputs into P&L impact'],
          ['Confounding vs causality in business dashboards', 'Customer lifetime value segmentation', 'Algorithmic fairness & data governance'],
          ['Audit an A/B test sample size and stopping-rule validity', 'Translate a logistic regression output into a retention campaign budget'],
          ['Dynamic Pricing Elasticity & Margin Simulation Study', 'Executive P&L Anomaly Detection & Driver Tree'],
          'Prepares graduates for Strategy & Analytics Consultant, Product Analyst, Revenue Operations, and Chief-of-Staff roles.',
          ['Bridge executive strategy questions to clean SQL/Python analysis', 'Quantify financial lift before building models', 'Communicate uncertainty clearly to CXOs']
        )
      },
      {
        id: 'mba_general',
        title: 'General Management, Entrepreneurship & Ethics',
        foundationLabel: 'PG Cross-Functional Leadership',
        bankKeys: ['mba_management'],
        focusSummary:
          'Synthesizes macroeconomics, competitive strategy, entrepreneurial unit economics, cross-functional leadership, and corporate ethics.',
        guidance: g(
          ['Cross-functional P&L ownership & capital allocation', 'New venture customer discovery & runway modeling', 'Ethical governance & ESG stakeholder balancing'],
          ['Five Forces & VRIO sustainable advantage', 'Macro interest-rate & inflation transmission to firms', 'Zero-to-one venture validation metrics'],
          ['Write a 2-page board investment memo evaluating market entry risks', 'Audit a startup’s burn rate, gross margin, and payback horizon'],
          ['New Market Entry Feasibility & Unit Economics Blueprint', 'ESG Supply-Chain Risk & Governance Audit'],
          'Prepares generalists for Management Trainee, Founder’s Office, General Management, and Venture Strategy careers.',
          ['Synthesize finance, operations, marketing & people lenses together', 'Practice structured MECE case frameworks', 'Build fluency in governance and risk']
        )
      }
    ]
  },
  {
    id: 'pg_mca',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Computing & IT',
    title: 'MCA (Master of Computer Applications)',
    shortTag: 'PG Computing',
    description:
      'Postgraduate computing assessment testing algorithms, data structures, debugging, OOP architecture, DBMS/SQL internals, OS concurrency, computer networks, cloud systems, and AI.',
    specializations: [
      {
        id: 'mca_software_eng',
        title: 'Software Engineering & Distributed Backend',
        foundationLabel: 'PG Software & Systems Engineering',
        bankKeys: ['tech_programming_dsa', 'mca_mtech_advanced'],
        focusSummary:
          'Focuses on algorithmic complexity, concurrency safety, REST/microservice resilience, SQL indexing, and clean OOP design.',
        guidance: g(
          ['Asymptotic complexity & optimal data-structure selection', 'Database indexing, isolation levels & query plan tuning', 'Idempotent APIs, caching & circuit-breaker design'],
          ['Hash/Tree/Graph trade-offs & dynamic programming', 'Deadlock prevention, thread pools & async I/O', 'SOLID patterns & unit/integration testing'],
          ['Trace and fix subtle off-by-one, null-dereference, and race bugs', 'Explain EXPLAIN ANALYZE output on a multi-join SQL query'],
          ['Rate-Limited Distributed URL & Analytics Microservice', 'ACID Ledger Engine with Idempotent Webhook Processing'],
          'Directly targets Backend Software Engineer, Full-Stack Developer, and SDE-1/SDE-2 product engineering roles.',
          ['Benchmark time and space complexity for every algorithm', 'Master SQL transactions and B+Tree indexing', 'Build fault-tolerant APIs with automated tests']
        )
      },
      {
        id: 'mca_ai_ml',
        title: 'Artificial Intelligence & Machine Learning',
        foundationLabel: 'PG AI/ML & Data Systems',
        bankKeys: ['mca_mtech_advanced', 'tech_programming_dsa'],
        focusSummary:
          'Covers supervised/unsupervised optimization, bias-variance regularization, transformer attention, RAG evaluation, and scalable ML pipelines.',
        guidance: g(
          ['Gradient descent, regularization & cross-validation discipline', 'Evaluation under class imbalance & data leakage checks', 'Vector search, LLM grounding & inference latency budgeting'],
          ['Self-attention scaling complexity', 'ROC-AUC vs PR-AUC trade-offs', 'Feature stores & model drift monitoring'],
          ['Diagnose overfitting and target leakage in a tabular ML pipeline', 'Implement cosine similarity retrieval with precision@k evaluation'],
          ['Hybrid Semantic + Keyword Document Search Engine', 'Real-Time Credit Fraud Scoring Pipeline with Drift Alerts'],
          'Prepares MCA graduates for ML Engineer, Applied AI Developer, and Data Science engineering roles.',
          ['Eliminate train/test leakage rigorously', 'Combine Python/PyTorch proficiency with backend APIs', 'Evaluate models on latency, cost, and accuracy']
        )
      },
      {
        id: 'mca_cloud_cyber',
        title: 'Cloud Computing, DevOps & Cybersecurity',
        foundationLabel: 'PG Cloud & Security Engineering',
        bankKeys: ['mca_mtech_advanced', 'tech_programming_dsa'],
        focusSummary:
          'Tests zero-trust authentication, TLS/PKI cryptography, Kubernetes scheduling, CI/CD blue-green deployments, and network defense.',
        guidance: g(
          ['Zero-trust IAM, OAuth2/JWT hardening & TLS handshake security', 'Container orchestration, autoscaling & observability metrics', 'OWASP Top 10 mitigation & infrastructure-as-code auditing'],
          ['CAP/PACELC distributed trade-offs', 'SQLi/XSS/SSRF prevention at architecture boundaries', 'SLO/SLI error budgets & incident response'],
          ['Audit sample backend endpoints for IDOR, SSRF, and JWT flaws', 'Design a multi-AZ fault-tolerant container deployment spec'],
          ['Zero-Trust API Gateway & Automated Vulnerability Scanner', 'Multi-Environment CI/CD Pipeline with Canary Rollback'],
          'Prepares candidates for Cloud Engineer, SRE, DevSecOps, and Application Security Engineer roles.',
          ['Automate deployments with IaC and health probes', 'Practice network packet & log forensics', 'Enforce least-privilege IAM everywhere']
        )
      }
    ]
  },
  {
    id: 'pg_mcom',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Commerce & Finance',
    title: 'M.Com (Master of Commerce)',
    shortTag: 'PG Commerce',
    description:
      'Postgraduate commerce assessment covering Ind AS financial reporting, advanced cost/management accounting, corporate tax planning, financial derivatives, econometrics, and auditing.',
    specializations: [
      {
        id: 'mcom_accounting_tax',
        title: 'Advanced Accounting & Corporate Taxation',
        foundationLabel: 'PG Financial Reporting & Tax Law',
        bankKeys: ['mcom_advanced', 'degree_commerce_finance'],
        focusSummary:
          'Tests Ind AS 115/116/12 reporting, deferred tax assets/liabilities, transfer pricing, GST ITC rules, and statutory audit risk.',
        guidance: g(
          ['Ind AS revenue & lease capitalization accounting', 'Deferred tax timing vs permanent difference computations', 'Corporate tax compliance, MAT & GST input-tax credit reconciliation'],
          ['Ind AS 116 ROU asset & lease liability schedules', 'Arm’s-length transfer pricing methods', 'CARO audit assertions & internal controls'],
          ['Prepare a deferred tax reconciliation schedule from sample depreciation differences', 'Audit GSTR-2B vs books ITC mismatches'],
          ['Listed Company Ind AS 116 Lease Impact & Ratio Analysis', 'Automated GST Input Tax Credit Reconciliation Workbook'],
          'Directly prepares M.Com students for Senior Accounts Officer, Tax Analyst, Audit Associate, and UGC-NET Commerce.',
          ['Transition from basic bookkeeping to Ind AS judgment', 'Master corporate tax & GST reconciliations', 'Combine accounting depth with Excel automation']
        )
      },
      {
        id: 'mcom_finance_banking',
        title: 'Banking, Financial Markets & Portfolio Analytics',
        foundationLabel: 'PG Finance & Econometrics',
        bankKeys: ['mcom_advanced', 'degree_commerce_finance'],
        focusSummary:
          'Covers CAPM/APT asset pricing, bond duration/convexity, Basel III bank capital adequacy, hedging derivatives, and time-series research.',
        guidance: g(
          ['Bond duration, yield-curve shifts & interest-rate risk hedging', 'Portfolio risk-adjusted metrics (Sharpe, Treynor, Alpha)', 'Financial econometrics & panel data hypothesis testing'],
          ['Black-Scholes intuition & put-call parity', 'Basel III CRAR & LCR/NSFR liquidity norms', 'Bank NPA provisioning & credit appraisal'],
          ['Calculate modified duration and price sensitivity for a corporate bond portfolio', 'Test CAPM beta stability across NIFTY sector stocks'],
          ['Indian Banking Asset Quality & CRAR Panel Study', 'Portfolio Volatility & Hedging Efficiency Backtest'],
          'Supports careers in Treasury Operations, Wealth Advisory, Equity/Credit Research, RBI/SEBI Grade B, and PhD Finance.',
          ['Quantify interest rate and market risks cleanly', 'Learn R/Python or advanced Excel statistical tools', 'Follow RBI/SEBI regulatory circulars']
        )
      }
    ]
  },
  {
    id: 'pg_msc',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Sciences',
    title: 'M.Sc (Master of Science)',
    shortTag: 'PG Science',
    description:
      'Subject-specialist postgraduate science assessment calibrated cleanly per discipline: Physics, Chemistry, Mathematics & Statistics, Biotechnology/Life Sciences, and Computer Science.',
    specializations: [
      {
        id: 'msc_physics',
        title: 'M.Sc Physics (Quantum, Electrodynamics, Stat Mech & Condensed Matter)',
        foundationLabel: 'PG Physics',
        bankKeys: ['msc_physics'],
        focusSummary:
          'Evaluates Lagrangian/Hamiltonian mechanics, quantum operators & perturbation theory, Maxwell stress tensor/waveguides, partition functions, and solid-state bands.',
        guidance: g(
          ['Analytical mechanics (Poisson brackets, canonical transformations)', 'Quantum Hilbert space, spin-orbit & variational approximation', 'Statistical ensembles & solid-state Fermi/BCS concepts'],
          ['Boundary-value electrodynamics & Poynting theorem', 'Degenerate & time-dependent perturbation theory', 'Brillouin zones, effective mass & Hall effect'],
          ['Solve canonical transformation and partition-function derivations weekly', 'Simulate 1D quantum tunneling transmission in Python'],
          ['Tight-Binding Band Structure Numerical Simulation (Python)', 'Ising Model Phase Transition Monte Carlo Notebook'],
          'Aligned with CSIR-NET Physical Sciences, GATE Physics, BARC OCES, TIFR/ISRO scientist exams, and semiconductor R&D.',
          ['Strengthen mathematical physics (Green’s functions, complex analysis)', 'Derive results from symmetries and conservation laws', 'Pair analytical derivations with numerical simulation']
        )
      },
      {
        id: 'msc_chemistry',
        title: 'M.Sc Chemistry (Organic, Inorganic, Physical & Spectroscopy)',
        foundationLabel: 'PG Chemical Sciences',
        bankKeys: ['msc_chemistry'],
        focusSummary:
          'Assesses pericyclic reactions, stereoselective catalysis, CFT/organometallic 18-electron rules, chemical thermodynamics, NMR/IR/Mass elucidation.',
        guidance: g(
          ['Woodward-Hoffmann orbital symmetry & asymmetric synthesis', 'Organometallic catalytic cycles & spectroscopic structure determination', 'Quantum chemistry, electrochemistry & reaction kinetics'],
          ['1H/13C NMR multiplicity & COSY/HMBC correlations', 'Jahn-Teller distortion & Tanabe-Sugano diagrams', 'Transition-state theory & Eyring kinetics'],
          ['Elucidate unknown organic molecules from combined IR + NMR + HRMS spectra', 'Practice catalytic cycle electron-counting & oxidative addition steps'],
          ['Combined Spectroscopic Unknown Structure Elucidation Portfolio', 'Green Catalytic Cross-Coupling Kinetic Optimization Study'],
          'Directly prepares for CSIR-NET Chemical Sciences, GATE Chemistry, Pharma Process R&D, and Analytical Method Development.',
          ['Master stereoelectronic control in organic mechanisms', 'Gain hands-on HPLC/GC-MS/NMR interpretation fluency', 'Connect thermodynamics to catalytic selectivity']
        )
      },
      {
        id: 'msc_math_stats',
        title: 'M.Sc Mathematics & Statistics',
        foundationLabel: 'PG Pure/Applied Math & Statistics',
        bankKeys: ['msc_math_stats'],
        focusSummary:
          'Covers real/complex analysis, abstract algebra, Hilbert spaces, measure-theoretic probability, maximum likelihood/CRLB, and stochastic processes.',
        guidance: g(
          ['Rigorous proof construction in analysis, algebra & topology', 'Asymptotic statistical inference, sufficiency & Neyman-Pearson testing', 'Markov chains, martingales & numerical linear algebra'],
          ['Cauchy residue theorem & Banach fixed-point applications', 'Rao-Blackwell / Lehmann-Scheffé UMVUE efficiency', 'PCA, SVD & generalized linear models'],
          ['Write complete epsilon-delta and isomorphism proofs without gaps', 'Verify Cramér-Rao lower bounds and simulate MCMC convergence in R/Python'],
          ['Bayesian Hierarchical Estimation vs Frequentist Simulation Study', 'Spectral Graph Clustering & SVD Matrix Compression Toolkit'],
          'Targets Quantitative Research, Actuarial Science, Biostatistics, Data Science, CSIR-NET Mathematical Sciences, and IIT/ISI PhDs.',
          ['Balance pure proof rigor with statistical computation (R/Python)', 'Master measure-theoretic expectations', 'Apply linear algebra decompositions to real datasets']
        )
      },
      {
        id: 'msc_biotech',
        title: 'M.Sc Biotechnology & Life Sciences',
        foundationLabel: 'PG Molecular & Applied Biology',
        bankKeys: ['msc_biotech_lifesci'],
        focusSummary:
          'Tests CRISPR/Cas9 editing, qPCR quantification, RNA-seq normalization, recombinant protein expression, bioprocess kinetics, and immunology.',
        guidance: g(
          ['Molecular cloning, CRISPR sgRNA design & qPCR ΔΔCt analysis', 'Bioinformatics alignment, differential expression & protein folding QC', 'Bioreactor mass transfer (kLa), downstream purification & GMP'],
          ['Epigenetic regulation & operon/enhancer control', 'ELISA, flow cytometry & monoclonal antibody engineering', 'Michaelis-Menten / Monod growth modeling'],
          ['Design sgRNA + primer pairs avoiding off-targets using NCBI/Ensembl workflows', 'Analyze normalized RNA-seq counts and volcano plot thresholds'],
          ['In-Silico CRISPR Knock-Out & Primer Specificity Pipeline', 'Fed-Batch Bioreactor Oxygen Transfer Optimization Model'],
          'Prepares graduates for Biopharma R&D, Bioinformatics Scientist, Clinical Genomics, CSIR-NET Life Sciences, and GATE XL/BT.',
          ['Combine wet-lab assay precision with R/Python bioinformatics', 'Understand statistical FDR correction in omics', 'Study regulatory biosimilar guidelines']
        )
      },
      {
        id: 'msc_cs_ds',
        title: 'M.Sc Computer Science & Data Science',
        foundationLabel: 'PG Computer & Data Science',
        bankKeys: ['mca_mtech_advanced', 'tech_programming_dsa'],
        focusSummary:
          'Evaluates algorithmic optimization, statistical learning theory, distributed storage engines, SQL query tuning, and deep learning architectures.',
        guidance: g(
          ['Algorithm analysis & probabilistic data structures', 'Statistical inference, gradient optimization & neural architectures', 'Distributed indexing, replication & cloud data pipelines'],
          ['Bias-variance & PAC learning intuition', 'B+Trees, LSM trees & Raft consensus', 'Transformer scalability & retrieval evaluation'],
          ['Implement and benchmark two ML baselines on a noisy real-world dataset', 'Trace distributed consistency trade-offs across network partitions'],
          ['End-to-End Lakehouse Anomaly Detection & Lineage Pipeline', 'Vector + BM25 Hybrid Search Benchmark Suite'],
          'Prepares M.Sc CS/DS graduates for Data Scientist, Applied Scientist, Backend Engineer, and GATE CS/DA roles.',
          ['Ground ML models in rigorous probability and linear algebra', 'Write production-quality modular Python/SQL', 'Benchmark compute cost and latency']
        )
      }
    ]
  },
  {
    id: 'pg_ma',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Arts, Economics & Humanities',
    title: 'M.A. (Master of Arts)',
    shortTag: 'PG Arts & Social Sciences',
    description:
      'Postgraduate arts and social sciences assessment covering advanced Micro/Macro/Econometrics (M.A. Economics), Psychological Research & Psychometrics, Polity, Sociology, and Critical Studies.',
    specializations: [
      {
        id: 'ma_economics',
        title: 'M.A. Economics (Micro, Macro & Econometrics)',
        foundationLabel: 'PG Economics & Quantitative Policy',
        bankKeys: ['ma_economics'],
        focusSummary:
          'Evaluates Slutsky/compensated demand, Nash & Bayesian games, IS-LM/Mundell-Fleming, Solow growth, OLS Gauss-Markov violations, IV/DID causal inference.',
        guidance: g(
          ['Causal econometrics (IV, Difference-in-Differences, Panel Fixed Effects)', 'Microeconomic optimization & game-theoretic equilibrium', 'Macroeconomic monetary-fiscal transmission & open-economy policy'],
          ['Endogeneity, heteroskedasticity & cointegration', 'Arrow’s impossibility & welfare theorems', 'Central bank inflation targeting & Taylor rule'],
          ['Replicate a policy evaluation using Difference-in-Differences in R/Stata/Python', 'Solve Slutsky decomposition and Cournot/Stackelberg duopoly problems'],
          ['Impact Evaluation of Rural Credit Access Using Panel Fixed Effects', 'RBI Monetary Policy Transmission & Inflation Expectations Study'],
          'Prepares candidates for Indian Economic Service (IES), Economic Consulting, Policy Think Tanks, RBI DEPR, and UGC-NET Economics.',
          ['Master econometric causal identification assumptions', 'Combine economic theory proofs with Stata/R/Python', 'Analyze live RBI and Union Budget fiscal tables']
        )
      },
      {
        id: 'ma_psychology',
        title: 'M.A. Psychology & Behavioural Research',
        foundationLabel: 'PG Psychology & Psychometrics',
        bankKeys: ['ma_humanities_psych'],
        focusSummary:
          'Assesses cognitive/clinical paradigms, psychometric reliability & factor validity, ANOVA/mixed experimental designs, and ethical APA research.',
        guidance: g(
          ['Psychometric scale construction (Cronbach’s α, EFA/CFA)', 'Clinical differential formulation & evidence-based CBT/ACT', 'Experimental design & behavioural nudge evaluation'],
          ['Construct vs criterion validity', 'Cognitive biases & dual-process decision research', 'Trauma-informed ethics & confidentiality limits'],
          ['Conduct reliability and item-total correlation analysis on a sample scale', 'Design a randomized behavioural intervention study controlling demand characteristics'],
          ['Psychometric Validation of Academic Burnout Scale Among PG Students', 'UX Cognitive Load & Choice Architecture Experiment'],
          'Supports careers in Clinical/Counselling Psychology (with RCI licensure), UX Research, Organisational Behaviour, and Behavioural Policy.',
          ['Strengthen statistical inference (ANOVA, regression, mediation)', 'Maintain strict informed consent and debriefing standards', 'Pair clinical empathy with quantitative rigor']
        )
      },
      {
        id: 'ma_pol_sci',
        title: 'M.A. Political Science, Public Policy & International Relations',
        foundationLabel: 'PG Polity, Policy & IR',
        bankKeys: ['ma_humanities_psych', 'ma_economics'],
        focusSummary:
          'Tests comparative federalism, political theory (Rawls/Sen), public policy cost-benefit & implementation analysis, and multilateral diplomacy.',
        guidance: g(
          ['Comparative institutional analysis & Indian federalism', 'Policy design, fiscal incidence & implementation bottlenecks', 'IR realism, institutionalism & Indo-Pacific trade strategy'],
          ['Rawls’ Veil of Ignorance vs Sen’s Capability Approach', 'Cooperative vs competitive fiscal federalism', 'Qualitative process tracing & archival triangulation'],
          ['Write a 1,000-word policy memo contrasting cash transfers vs in-kind subsidies', 'Code parliamentary committee evidence qualitatively'],
          ['Municipal Climate Adaptation Governance & Finance Audit', 'State-Level Welfare Delivery Last-Mile Friction Case Study'],
          'Aligns with UPSC CSE, Public Policy Fellowships (LAMP, CMGGA), Think Tanks, ESG Policy Advisory, and Academic Research.',
          ['Combine normative political theory with empirical policy metrics', 'Cite primary committee reports and datasets', 'Practice crisp policy-brief synthesis']
        )
      },
      {
        id: 'ma_english_media',
        title: 'M.A. Humanities, Sociology, History & Cultural Studies',
        foundationLabel: 'PG Humanities & Critical Inquiry',
        bankKeys: ['ma_humanities_psych'],
        focusSummary:
          'Evaluates critical theory, qualitative ethnography, archival historiography, discourse analysis, and academic research methodology.',
        guidance: g(
          ['Critical textual, discourse & ideological analysis', 'Ethnographic reflexivity & triangulation methodology', 'Historiographical source verification & argumentation'],
          ['Foucault/Bourdieu/Gramsci analytical frameworks', 'Subaltern & postcolonial critique', 'Academic citation & peer-review writing craft'],
          ['Annotate a primary archival document distinguishing empirical fact from framing', 'Conduct and code two semi-structured qualitative interviews'],
          ['Digital Public Sphere & Vernacular Media Framing Study', 'Urban Informal Labour Oral History & Ethnographic Archive'],
          'Prepares graduates for Publishing, Editorial Leadership, Corporate Communications, Civil Services, Teaching, and Doctoral Studies.',
          ['Build clear thesis-driven scholarly arguments', 'Triangulate qualitative themes systematically', 'Maintain impeccable citation and archival ethics']
        )
      }
    ]
  },
  {
    id: 'pg_mtech',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Engineering',
    title: 'M.Tech / M.E. (Master of Technology / Engineering)',
    shortTag: 'PG Engineering',
    description:
      'Specialized postgraduate engineering assessment calibrated to your exact branch: CSE/AI, VLSI/ECE, Power/Control, Thermal/Design, Structural/Civil, or Chemical Process.',
    specializations: [
      {
        id: 'mtech_cse_ai',
        title: 'Computer Science, AI & Distributed Systems',
        foundationLabel: 'PG CSE / AI Engineering',
        bankKeys: ['mca_mtech_advanced', 'tech_programming_dsa'],
        focusSummary:
          'Tests distributed consensus, OS internals, deep learning scaling, compiler/query optimization, and production algorithmic engineering.',
        guidance: g(
          ['Distributed consensus, replication & high-throughput storage', 'Deep learning optimization & LLM evaluation metrics', 'Concurrency safety & algorithmic complexity proofs'],
          ['Raft/Paxos guarantees & consistency models', 'Transformer KV-cache & attention scaling', 'Lock-free concurrency & zero-copy I/O'],
          ['Profile CPU/memory bottlenecks in a concurrent service', 'Design an evaluation harness testing retrieval + generation accuracy'],
          ['Distributed Log-Structured Storage Engine Prototype', 'Low-Latency Quantized Inference Benchmark & Profiler'],
          'Targets Systems Engineer, ML Infrastructure Engineer, Principal/Staff-track SDE, and R&D Labs.',
          ['Master systems profiling and memory hierarchies', 'Verify algorithmic bounds rigorously', 'Combine AI math with production infrastructure']
        )
      },
      {
        id: 'mtech_vlsi_ece',
        title: 'VLSI Design, Embedded Systems & Signal Processing (ECE)',
        foundationLabel: 'PG Electronics & VLSI',
        bankKeys: ['tech_core_engg_branch', 'mca_mtech_advanced'],
        focusSummary:
          'Covers CMOS static timing analysis (setup/hold), RTL pipelining, Nyquist/OFDM DSP, antenna arrays, and real-time embedded synchronization.',
        guidance: g(
          ['Static Timing Analysis (STA), setup/hold closure & clock skew', 'RTL synthesis, CDC synchronizers & low-power gating', 'DSP filter design & communication link budgets'],
          ['CMOS dynamic vs leakage power scaling', 'Two-flop synchronizer MTBF & FIFO depth sizing', 'Shannon channel capacity & MIMO modulation'],
          ['Compute max clock frequency and fix a setup violation via pipelining', 'Simulate an FIR bandpass filter and check quantized phase response'],
          ['RISC-V 5-Stage Pipelined Core with Hazard Forwarding in Verilog', 'OFDM Channel Estimation & BER Simulation in Python/MATLAB'],
          'Directly aligned with VLSI Front-End/Physical Design, Semiconductor R&D (Qualcomm, Intel, TI, Synopsys), and GATE ECE.',
          ['Master timing closure and CDC edge cases', 'Write synthesizable, lint-clean SystemVerilog', 'Pair DSP theory with hardware fixed-point budgets']
        )
      },
      {
        id: 'mtech_power_ee',
        title: 'Power Systems, Power Electronics & Control (EE / EEE)',
        foundationLabel: 'PG Electrical Engineering',
        bankKeys: ['tech_core_engg_branch'],
        focusSummary:
          'Focuses on smart-grid load flow, synchronous stability, PWM inverters, BLDC/PMSM drives, and state-space MIMO control.',
        guidance: g(
          ['Newton-Raphson load flow & fault MVA analysis', 'Power converter topologies, PWM harmonics & thermal design', 'State-space controllability, observability & LQR'],
          ['Equal-area criterion for transient stability', 'SVPWM modulation index & THD suppression', 'Grid-forming inverter droop control'],
          ['Solve per-unit symmetrical/unsymmetrical fault currents cleanly', 'Design a closed-loop PI/LQR controller checking phase margin'],
          ['Bidirectional EV Charger Three-Phase Inverter Control Simulation', 'Microgrid Transient Stability & Droop Sharing Model'],
          'Supports Power Grid R&D, EV Powertrain Drives, Renewable Energy Inverters, PSU Engineering, and GATE EE.',
          ['Verify per-unit conversions and stability margins', 'Simulate switching losses and EMI filters', 'Study IEEE 1547 grid-interconnection norms']
        )
      },
      {
        id: 'mtech_mech_design',
        title: 'Thermal, Fluid & Mechanical Design Engineering',
        foundationLabel: 'PG Mechanical & Aerospace',
        bankKeys: ['tech_core_engg_branch'],
        focusSummary:
          'Assesses FEA stress/fatigue life (Goodman/von Mises), compressible CFD, Brayton/Rankine cycle optimization, and robotics kinematics.',
        guidance: g(
          ['FEA mesh convergence & multi-axial fatigue failure criteria', 'Turbulence modeling (y+, RANS/LES) & heat exchanger sizing', 'Vibration modal analysis & rotor balancing'],
          ['Distortion energy (von Mises) vs Tresca safety factors', 'Nusselt/Prandtl convective correlations', 'Compressible shock & nozzle choking limits'],
          ['Perform a mesh-independence check on a stress-concentration bracket', 'Optimize Brayton regeneration effectiveness numerically'],
          ['EV Battery Pack Liquid Cold-Plate Conjugate Heat Transfer CFD', 'Topology Optimization & Fatigue Life Audit of Suspension Arm'],
          'Targets Automotive/Aerospace R&D, Turbomachinery Design, CAE/CFD Specialist, and ISRO/DRDO technical cadres.',
          ['Validate FEA/CFD simulations against closed-form hand bounds', 'Master ASME/ISO fatigue standards', 'Automate parametric CAD-CAE workflows']
        )
      },
      {
        id: 'mtech_civil_struct',
        title: 'Structural, Geotechnical & Transportation Engineering (Civil)',
        foundationLabel: 'PG Civil & Infrastructure',
        bankKeys: ['tech_core_engg_branch'],
        focusSummary:
          'Evaluates seismic ductility (IS 1893/13920), prestressed concrete, Terzaghi consolidation, and hydrological flood routing.',
        guidance: g(
          ['Response spectrum seismic analysis & strong-column weak-beam detailing', 'Geotechnical bearing capacity, pile settlement & slope stability', 'Life-cycle carbon & structural health monitoring'],
          ['Plastic hinge & base shear ductility reduction factor (R)', 'Consolidation drainage path (H^2 scaling)', 'Prestressed tendon eccentricity & loss budgets'],
          ['Verify seismic base shear and drift ratio limits per IS 1893', 'Compute time for 90% consolidation under double drainage'],
          ['Seismic Pushover & Ductility Retrofitting Study of RC Frame', 'Ground Improvement Prefabricated Vertical Drain Settlement Model'],
          'Prepares graduates for Structural Consultancy, Metro/Bridge Infrastructure, Geotechnical Engineering, and ESE/GATE Civil.',
          ['Pair structural software (ETABS/STAAD) with manual equilibrium checks', 'Master IS seismic & concrete codes', 'Evaluate embodied carbon alongside cost']
        )
      },
      {
        id: 'mtech_chemical_mat',
        title: 'Chemical Process, Catalysis & Materials Engineering',
        foundationLabel: 'PG Chemical & Materials',
        bankKeys: ['tech_core_engg_branch'],
        focusSummary:
          'Covers CSTR/PFR non-ideal reactor design, McCabe-Thiele/multicomponent distillation, pinch heat integration, and safety relief.',
        guidance: g(
          ['Heterogeneous catalytic kinetics & Thiele modulus transport limits', 'Process intensification & pinch heat-exchanger networks', 'HAZOP / LOPA process safety engineering'],
          ['Levenspiel plot CSTR vs PFR volume optimization', 'Reflux-stage trade-offs & azeotropic separation', 'Membrane & electrochemical reactor scaling'],
          ['Construct a pinch composite curve to compute minimum hot/cold utilities', 'Determine effectiveness factor under internal diffusion resistance'],
          ['Pinch Heat Integration & CO2 Capture Retrofit Flowsheet', 'Kinetic Modeling & Runaway Safety Audit of Exothermic CSTR'],
          'Targets Petrochemicals, Specialty Chemicals, Green Hydrogen/Battery Materials, Process Simulation, and IOCL/ONGC/BARC roles.',
          ['Master Aspen/DWSIM flowsheet mass-energy closure', 'Couple transport resistance with intrinsic kinetics', 'Embed process safety early in design']
        )
      }
    ]
  },
  {
    id: 'pg_llm',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Law & Governance',
    title: 'LLM (Master of Laws)',
    shortTag: 'PG Law',
    description:
      'Postgraduate legal research & jurisprudence assessment spanning Constitutional Interpretation, Jurisprudence, Corporate/Insolvency Law, International Arbitration, IP/Tech Law, and Criminal Justice.',
    specializations: [
      {
        id: 'llm_constitutional',
        title: 'Constitutional, Administrative & Comparative Public Law',
        foundationLabel: 'PG Constitutional & Public Law',
        bankKeys: ['pg_llm'],
        focusSummary:
          'Tests basic structure doctrine, Puttaswamy proportionality, federal legislative competence (Art. 254), and administrative judicial review.',
        guidance: g(
          ['Proportionality & Wednesbury reasonableness analysis', 'Federal list interpretation (pith & substance, repugnancy)', 'Comparative constitutionalism & doctrinal legal research'],
          ['Hart vs Kelsen vs Dworkin jurisprudential debates', 'Basic Structure limits on constituent power', 'Natural justice & reasoned administrative orders'],
          ['Write a doctrinal case comment tracing proportionality across Indian & comparative courts', 'Analyze statutory delegation limits under recent Supreme Court judgments'],
          ['Algorithmic State Decision-Making & Article 21 Procedural Safeguards Paper', 'Fiscal Federalism & GST Council Dispute Resolution Critique'],
          'Supports Judicial Clerkships, Constitutional Litigation, Public Policy Advisory, Academia (UGC-NET Law), and CLAT-PG.',
          ['Read full Constitution Bench ratios rather than headnotes', 'Master doctrinal and empirical socio-legal methods', 'Tighten legal citation precision']
        )
      },
      {
        id: 'llm_corporate_arb',
        title: 'Corporate Law, M&A, Insolvency & Commercial Arbitration',
        foundationLabel: 'PG Corporate & Dispute Resolution',
        bankKeys: ['pg_llm'],
        focusSummary:
          'Evaluates Kompetenz-Kompetenz, seat vs venue, IBC CoC commercial wisdom, fiduciary duties, and competition law combinations.',
        guidance: g(
          ['Arbitral jurisdiction, public policy challenge limits & seat selection', 'IBC resolution plans, waterfall priority & cross-border insolvency', 'Fiduciary governance & Competition Act merger thresholds'],
          ['New York Convention Art. V enforcement grounds', 'FDI & SEBI takeover trigger compliance', 'Shareholder oppression vs mismanagement remedies'],
          ['Draft an institutional multi-tier arbitration clause avoiding pathological ambiguity', 'Map creditor recovery outcomes under Section 53 IBC waterfall'],
          ['Emergency Arbitrator Enforceability in India-Seated vs Foreign-Seated Arbitrations', 'Distressed M&A Valuation & CoC Commercial Wisdom Analysis'],
          'Directly prepares for Tier-1 Law Firms, In-House General Counsel Tracks, International Arbitration Boutiques, and NCLT Practice.',
          ['Track Supreme Court arbitration & IBC rulings continuously', 'Practice commercial contract risk allocation', 'Combine statutory reading with financial literacy']
        )
      },
      {
        id: 'llm_ip_tech',
        title: 'Intellectual Property, AI Governance & Technology Law',
        foundationLabel: 'PG IP & Cyber Regulation',
        bankKeys: ['pg_llm'],
        focusSummary:
          'Covers TRIPS patentability (Sec. 3(d)), fair dealing, SEP FRAND licensing, DPDP Act data fiduciary duties, and AI copyright/liability.',
        guidance: g(
          ['Patent claim construction & pharmaceutical Evergreening tests (Sec. 3(d))', 'Data Protection (DPDP Act / GDPR) cross-border transfer & consent architecture', 'AI training-data licensing & intermediary safe-harbour limits'],
          ['Standard Essential Patents & FRAND injunctions', 'Safe harbour (Sec. 79 IT Act) due diligence', 'Trade secrets vs patent disclosure strategy'],
          ['Audit an app’s privacy notice against DPDP Act 2023 fiduciary duties', 'Compare transformative fair use vs Indian fair dealing jurisprudence'],
          ['Generative AI Copyright, Attribution & Intermediary Safe-Harbour Policy Brief', 'DPDP Act Cross-Border Fiduciary Compliance Matrix for SaaS'],
          'Targets Tech-Law Practices, Global Privacy/DPO Counsel, IP Litigation, and Platform Policy Teams.',
          ['Understand underlying AI/cloud technical architecture', 'Compare EU AI Act/GDPR with Indian statutory frameworks', 'Draft clear privacy and IP licensing clauses']
        )
      }
    ]
  },
  {
    id: 'pg_msw',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Social Sciences',
    title: 'MSW (Master of Social Work)',
    shortTag: 'PG Social Work',
    description:
      'Postgraduate social work assessment covering social casework, community organization, participatory rural appraisal, CSR/impact M&E, mental health intervention, and social welfare policy.',
    specializations: [
      {
        id: 'msw_community',
        title: 'Community Development, CSR & Program Evaluation',
        foundationLabel: 'PG Development & Social Impact',
        bankKeys: ['pg_msw'],
        focusSummary:
          'Evaluates Theory of Change, logframe M&E, Participatory Rural Appraisal (PRA), CSR Schedule VII governance, and rights-based advocacy.',
        guidance: g(
          ['Theory of Change & LFA impact indicator design', 'Participatory Rural Appraisal (PRA) & community mobilization', 'CSR Schedule VII compliance & SROI evaluation'],
          ['Baseline-endline mixed-methods evaluation', 'Livelihood SHG & Gram Sabha participatory planning', 'Ethical informed consent with vulnerable populations'],
          ['Build a complete Logframe Matrix (Inputs -> Outputs -> Outcomes -> Impact)', 'Facilitate a mock social mapping & seasonal calendar exercise'],
          ['CSR Livelihood Program Theory of Change & SROI Impact Audit', 'Urban Migrant Social Protection Access Baseline Study'],
          'Prepares MSW graduates for CSR Program Manager, NGO/UN Development Specialist, Monitoring & Evaluation Lead, and State Mission roles.',
          ['Master quantitative + qualitative M&E tools', 'Connect grassroots fieldwork to policy budgets', 'Ensure trauma-informed, rights-based ethics']
        )
      },
      {
        id: 'msw_medical_psych',
        title: 'Medical, Psychiatric & Counselling Social Work',
        foundationLabel: 'PG Clinical & Psychiatric SW',
        bankKeys: ['pg_msw'],
        focusSummary:
          'Tests biopsychosocial formulation, motivational interviewing, crisis de-escalation, Mental Healthcare Act rights, and family therapy.',
        guidance: g(
          ['Biopsychosocial assessment & safety planning', 'Motivational interviewing & trauma-informed care', 'Caregiver burnout prevention & multidisciplinary hospital coordination'],
          ['Mental Healthcare Act 2017 advance directives', 'Confidentiality vs duty-to-protect boundaries', 'De-addiction relapse prevention'],
          ['Draft a structured biopsychosocial intake and discharge follow-up plan', 'Role-play non-judgmental motivational interviewing responses'],
          ['Hospital Palliative Care Caregiver Distress & Support Intervention', 'Adolescent School Mental Health Referral Pathway Design'],
          'Leads to Hospital Psychiatric Social Worker, De-Addiction Counsellor, School/Rehab Specialist, and M.Phil Clinical tracks.',
          ['Ground clinical empathy in statutory mental health safeguards', 'Practice structured crisis triage', 'Maintain reflective supervision logs']
        )
      }
    ]
  },
  {
    id: 'pg_med',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Education',
    title: 'M.Ed (Master of Education)',
    shortTag: 'PG Education',
    description:
      'Postgraduate education assessment covering curriculum philosophy, Bloom’s taxonomy, item-response psychometrics, NEP 2020 pedagogy, inclusive UDL design, and teacher education.',
    specializations: [
      {
        id: 'med_curriculum',
        title: 'Curriculum Studies, Assessment & Inclusive Pedagogy',
        foundationLabel: 'PG Education & Assessment',
        bankKeys: ['pg_med_education'],
        focusSummary:
          'Covers constructivist/Vygotskian pedagogy, constructive alignment, item discrimination/Cronbach’s α, Universal Design for Learning, and NEP 2020.',
        guidance: g(
          ['Constructive alignment of learning outcomes & rubrics', 'Item difficulty, discrimination & diagnostic test validation', 'Universal Design for Learning (UDL) & RPwD Act 2016 accommodations'],
          ['Zone of Proximal Development & scaffolding', 'Formative feedback vs high-stakes grading', 'Foundational Literacy & Numeracy (FLN) remediation'],
          ['Calculate item difficulty index (p) and discrimination index (D) on sample test data', 'Redesign a lecture module using 3 UDL engagement & expression pathways'],
          ['Competency-Based Rubric & Item Analysis Toolkit for Secondary Science', 'UDL Inclusive Classroom Transition Audit Under NEP 2020'],
          'Prepares educators for Curriculum Designer, DIET/SCERT Faculty, EdTech Learning Scientist, Academic Dean, and UGC-NET Education.',
          ['Replace rote testing with diagnostic rubric design', 'Master educational statistics & action research', 'Champion inclusive, multilingual pedagogy']
        )
      }
    ]
  },
  {
    id: 'pg_mpharm',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Pharmacy',
    title: 'M.Pharm (Master of Pharmacy)',
    shortTag: 'PG Pharmacy',
    description:
      'Postgraduate pharmacy assessment covering Quality-by-Design (ICH Q8-Q10), targeted NDDS, PK/PD non-linear kinetics, impurity profiling, and regulatory dossier filings.',
    specializations: [
      {
        id: 'mpharm_pharmaceutics',
        title: 'Pharmaceutics, NDDS & Regulatory Quality (QbD)',
        foundationLabel: 'PG Drug Delivery & QbD',
        bankKeys: ['pharmacy_degree_pg'],
        focusSummary:
          'Evaluates ICH Q8 Design Space/DoE, lipid/polymeric nanocarriers, IVIVC correlation, polymorphic stability, and CTD regulatory science.',
        guidance: g(
          ['Quality-by-Design (QTPP, CQA, CPP) & factorial DoE optimization', 'IVIVC Level A modeling & controlled release kinetics', 'GMP root-cause CAPA & analytical method validation (ICH Q2)'],
          ['EPR effect & liposomal/nanoparticle clearance', 'Polymorph conversion & moisture sorption', 'Bioequivalence 90% CI (80–125%) criteria'],
          ['Define QTPP, CQAs, and Design Space for an extended-release matrix tablet', 'Evaluate bioequivalence AUC/Cmax 90% confidence intervals'],
          ['DoE-Optimized Solid Lipid Nanoparticle Formulation & Stability Study', 'Level-A IVIVC Modeling & Regulatory CTD Module 3 Summary'],
          'Targets Formulation R&D Scientist, Regulatory Affairs Manager, Analytical QA Lead, and Biopharma Operations.',
          ['Use statistical DoE (Design-Expert/R) over one-factor-at-a-time trials', 'Master ICH Q2/Q8/Q9/Q10 guidelines', 'Document data integrity (ALCOA+) strictly']
        )
      }
    ]
  },
  {
    id: 'pg_mph',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Public Health',
    title: 'MPH (Master of Public Health)',
    shortTag: 'PG Public Health',
    description:
      'Postgraduate public health assessment testing epidemiological bias/confounding, Cox/logistic regression, outbreak investigation, DALY/QALY health economics, and health systems.',
    specializations: [
      {
        id: 'mph_epidemiology',
        title: 'Epidemiology, Biostatistics & Health Systems',
        foundationLabel: 'PG Epidemiology & Health Policy',
        bankKeys: ['mph_public_health'],
        focusSummary:
          'Evaluates confounding vs effect modification, survival analysis, epidemic curve control, health financing (OOPE/UHC), and One Health surveillance.',
        guidance: g(
          ['Confounding control (stratification, Mantel-Haenszel, regression)', 'Outbreak investigation, R0 & herd immunity thresholds', 'Health technology assessment (ICER/DALY/QALY)'],
          ['Berkson’s, recall & lead-time bias mitigation', 'Kaplan-Meier & Cox proportional hazards interpretation', 'WHO 6 health system building blocks & UHC financing'],
          ['Distinguish confounding from effect modification using stratified 2x2 tables', 'Evaluate an outbreak spot-map and epi-curve to trace a point source'],
          ['District Dengue/Leptospirosis Spatial-Temporal Surveillance Audit', 'Cost-Effectiveness (ICER per DALY Averted) of NCD Screening'],
          'Prepares MPH graduates for WHO/UNICEF/ICMR Epidemiologist, State Health Systems Advisor, HEOR Analyst, and Global Health Research.',
          ['Master R/Stata/EpiInfo epidemiological workflows', 'Detect selection and information bias early', 'Translate evidence into budget-feasible state policy']
        )
      }
    ]
  },
  {
    id: 'pg_march',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Postgraduate Architecture & Urbanism',
    title: 'M.Arch (Master of Architecture)',
    shortTag: 'PG Architecture',
    description:
      'Postgraduate architecture assessment spanning bioclimatic passive design, urban morphology & TOD, structural long-span systems, heritage conservation, and embodied carbon LCA.',
    specializations: [
      {
        id: 'march_sustainable',
        title: 'Sustainable Architecture & Urban Design',
        foundationLabel: 'PG Architecture & Urbanism',
        bankKeys: ['pg_march'],
        focusSummary:
          'Evaluates psychrometric comfort, daylight autonomy (sDA/ASE), Urban Heat Island mitigation, Transit-Oriented Development (TOD), and whole-life carbon.',
        guidance: g(
          ['EnergyPlus/Ladybug daylight & thermal load simulation', 'Transit-Oriented Development (TOD) & FSI/FAR zoning economics', 'Whole-life carbon (A1–C4 LCA) & adaptive reuse conservation'],
          ['Adaptive thermal comfort (IMAC/ASHRAE 55)', 'Sponge city & blue-green stormwater infrastructure', 'ECBC envelope OTTV compliance'],
          ['Run a daylight autonomy (sDA) vs glare (ASE) trade-off audit on a facade', 'Evaluate embodied carbon savings of structural timber/geopolymer vs OPC'],
          ['Climate-Responsive Mixed-Use TOD Precinct Urban Design Framework', 'Net-Zero Operational + Low-Embodied-Carbon Institutional Retrofit'],
          'Prepares architects for Sustainability/BIM Specialist, Urban Designer, Green Building Consultant (IGBC/LEED/GRIHA), and Senior Design Architect.',
          ['Verify aesthetic form through quantitative solar/energy metrics', 'Master urban zoning and transit integration', 'Lead lifecycle carbon reduction']
        )
      }
    ]
  },
  {
    id: 'pg_other_masters',
    track: 'Degree',
    educationLevel: 'Postgraduate',
    categoryTitle: 'Interdisciplinary Master’s Tracks',
    title: "Other Master's Degrees (M.Des / MHA / MPA / Interdisciplinary)",
    shortTag: 'Other PG Degrees',
    description:
      'Postgraduate interdisciplinary assessment covering research design, quantitative/qualitative evaluation, operations strategy, digital governance, and domain leadership.',
    specializations: [
      {
        id: 'other_pg_mha_policy',
        title: 'Healthcare Administration, Public Policy & Multidisciplinary PG',
        foundationLabel: 'PG Applied Management & Research',
        bankKeys: ['other_degree_multidisciplinary', 'mph_public_health'],
        focusSummary:
          'Evaluates research validity, systems operations, fiscal/policy trade-offs, ethical governance, and stakeholder execution.',
        guidance: g(
          ['Mixed-methods research validation & bias auditing', 'Operations quality assurance & financial sustainability', 'Policy/stakeholder negotiation & executive communication'],
          ['Cost-benefit vs cost-effectiveness evaluation', 'Data privacy & institutional ethics', 'Change leadership in complex organizations'],
          ['Design a structured evaluation scorecard comparing two service delivery models', 'Audit key operational KPIs for bottlenecks and variance'],
          ['Hospital Outpatient Capacity & Patient Satisfaction Turnaround Plan', 'Digital Public Service Accessibility & Impact Evaluation'],
          'Equips interdisciplinary postgraduates for Program Manager, Hospital Operations Lead, Policy Analyst, and Consulting careers.',
          ['Anchor domain knowledge in measurable KPIs', 'Practice crisp decision memos', 'Combine ethical rigor with data fluency']
        )
      }
    ]
  }
];

/**
 * Complete Professional Qualification Courses (CA, CMA, CS, ACCA, Other Professional)
 */
export const PROFESSIONAL_COURSES: CourseOption[] = [
  {
    id: 'prof_ca',
    track: 'Degree',
    educationLevel: 'Professional',
    categoryTitle: 'Statutory Accounting & Audit',
    title: 'CA (Chartered Accountancy — ICAI)',
    shortTag: 'ICAI Chartered Accountant',
    description:
      'Rigorous ICAI-aligned Chartered Accountancy assessment covering Ind AS/AS Financial Reporting, Direct Tax & International Taxation, GST, Statutory Auditing (SAs), Costing, and Corporate Laws.',
    specializations: [
      {
        id: 'ca_integrated_core',
        title: 'CA Core: Financial Reporting, Tax, Audit & Corporate Law',
        foundationLabel: 'ICAI CA Statutory Competency',
        bankKeys: ['ca_professional'],
        focusSummary:
          'Tests Ind AS 115/116/36, MAT/TDS/clubbing & international tax, GST RCM/blocked credits (Sec. 17(5)), CARO/SA 700/701 audit opinions, and IBC/Companies Act.',
        guidance: g(
          ['Ind AS technical application & consolidated reporting adjustments', 'Direct Tax (PGBP, MAT, DTAA, TDS) & GST ITC/RCM compliance', 'Standards on Auditing (SA 315, 505, 700, 701) & CARO 2020'],
          ['Revenue 5-step model & variable consideration', 'Sec. 17(5) blocked credits & Time of Supply', 'Key Audit Matters vs Qualified/Adverse opinion triggers'],
          ['Prepare Ind AS consolidation working papers for non-controlling interest & goodwill', 'Audit a 10-transaction GST ledger for Sec. 17(5) and RCM exposures'],
          ['Ind AS 116 & 115 Transition Diagnostic on a Listed Retailer', 'Mock Statutory Audit Working-Paper File with SA 701 KAM Draft'],
          'Directly prepares articles and finalists for Big-4/Mid-Tier Audit, Tax Advisory, M&A Transaction Diligence, and CFO-track leadership.',
          ['Interpret bare sections and Standards on Auditing verbatim', 'Practice computation speed with clean working notes', 'Link tax, accounting, and audit implications simultaneously']
        )
      },
      {
        id: 'ca_tax_advisory',
        title: 'CA Direct & Indirect Tax Specialization (DT / GST)',
        foundationLabel: 'ICAI Tax & Regulatory',
        bankKeys: ['ca_professional'],
        focusSummary:
          'Deep focus on Income Tax disallowances, capital gains, transfer pricing, GST supply valuation, ITC matching, and appellate procedures.',
        guidance: g(
          ['Corporate tax optimization & MAT/AMT reconciliation', 'GST input tax credit eligibility & e-invoicing compliance', 'Cross-border withholding & DTAA relief'],
          ['Sec. 43B/40(a)(ia) disallowances', 'Rule 42/43 common ITC reversal', 'Transfer pricing TNMM/CUP benchmarking'],
          ['Solve comprehensive total income & MAT tax-liability reconciliations', 'Map GST Place of Supply across interstate B2B/B2C & export scenarios'],
          ['Comprehensive Corporate Income Tax & GST Litigation Risk Matrix', 'Cross-Border SaaS Withholding & Equalization Compliance Guide'],
          'Supports careers in Tax Consulting, Corporate Direct/Indirect Tax Heads, and Tax Litigation.',
          ['Stay current with Finance Act & GST Council circulars', 'Document statutory citations cleanly', 'Practice numerical tax adjustments without errors']
        )
      }
    ]
  },
  {
    id: 'prof_cma',
    track: 'Degree',
    educationLevel: 'Professional',
    categoryTitle: 'Cost, Management & Strategic Finance',
    title: 'CMA (Cost & Management Accountancy — ICMAI / IMA)',
    shortTag: 'Cost & Management Accountant',
    description:
      'Specialized Cost & Management Accounting assessment covering Process Costing, Marginal/Throughput Costing, Standard Variance Analysis, Transfer Pricing, Strategic Cost Control, and Cost Audit.',
    specializations: [
      {
        id: 'cma_cost_mgmt',
        title: 'Cost Accounting, Variance Control & Strategic Cost Management',
        foundationLabel: 'ICMAI CMA Core',
        bankKeys: ['cma_professional'],
        focusSummary:
          'Evaluates ABC costing, limiting-factor contribution, learning-curve labor hours, material/labor/overhead variances, and dual-rate transfer pricing.',
        guidance: g(
          ['Contribution per limiting factor & make-or-buy decisions', 'Multi-level variance decomposition (mix, yield, idle-capacity)', 'Target costing, Kaizen & throughput accounting (Goldratt)'],
          ['Equivalent units (FIFO vs Weighted Average)', 'Opportunity-cost floor in transfer pricing', 'CAS Cost Accounting Standards & Cost Audit (CRA-4)'],
          ['Build a dynamic Excel variance bridge explaining budgeted vs actual EBIT', 'Solve constrained product-mix linear optimization problems'],
          ['Multi-Product Plant Bottleneck Contribution & Target Costing Model', 'Monthly Variance Bridge & Margin Leakage Diagnostic'],
          'Prepares CMAs for Manufacturing Plant Controller, FP&A Manager, Cost Auditor, and Supply-Chain Finance leadership.',
          ['Separate sunk/allocated costs from relevant incremental cash flows', 'Master CAS standards and operational bottlenecks', 'Automate variance bridges in Power BI/Excel']
        )
      }
    ]
  },
  {
    id: 'prof_cs',
    track: 'Degree',
    educationLevel: 'Professional',
    categoryTitle: 'Corporate Governance & Securities Law',
    title: 'CS (Company Secretary — ICSI)',
    shortTag: 'ICSI Company Secretary',
    description:
      'ICSI-aligned corporate governance assessment covering Companies Act 2013, Secretarial Standards (SS-1/SS-2), SEBI (LODR/PIT/SAST), NCLT/IBC, FEMA, and Secretarial Audit.',
    specializations: [
      {
        id: 'cs_governance',
        title: 'Corporate Law, SEBI Compliance & Secretarial Governance',
        foundationLabel: 'ICSI Governance & Securities',
        bankKeys: ['cs_professional'],
        focusSummary:
          'Tests board quorum/resolutions (SS-1/SS-2), Related Party Transactions, Insider Trading UPSI windows, Open Offer triggers, CSR, and Secretarial Audit.',
        guidance: g(
          ['Companies Act 2013 compliance calendars & MCA e-filings', 'SEBI LODR, SAST Takeover & PIT Insider Trading governance', 'Board drafting, CSR Sec. 135 & Secretarial Audit (MR-3)'],
          ['Ordinary vs Special Resolution thresholds', 'Independent Director & Audit Committee composition', 'IBC Sec. 7/9/10 & NCLT compounding'],
          ['Draft legally airtight Board & AGM notices with explanatory statements (Sec. 102)', 'Trace SEBI SAST 25% & creeping acquisition open-offer triggers'],
          ['Listed Entity Annual SEBI LODR & SS-1/SS-2 Compliance Audit Checklist', 'M&A Scheme of Arrangement & NCLT Procedural Timeline'],
          'Directly targets Company Secretary & Compliance Officer, Corporate Secretarial Counsel, SEBI Regulatory Advisory, and Board Governance roles.',
          ['Keep exact statutory day-limits (30/45/60/120 days) sharp', 'Master Secretarial Standards SS-1 & SS-2', 'Practice accurate legal drafting of resolutions']
        )
      }
    ]
  },
  {
    id: 'prof_acca',
    track: 'Degree',
    educationLevel: 'Professional',
    categoryTitle: 'Global Accounting & IFRS',
    title: 'ACCA (Association of Chartered Certified Accountants)',
    shortTag: 'Global IFRS & Finance',
    description:
      'Global ACCA-aligned assessment testing IFRS/IAS (IFRS 9, 15, 16, IAS 36, 37, 21), Performance Management, Financial Management (WACC, FX hedging), Audit, and Strategic Business Leadership.',
    specializations: [
      {
        id: 'acca_global_core',
        title: 'IFRS Reporting, Performance & Strategic Business Leadership',
        foundationLabel: 'ACCA Global Competency',
        bankKeys: ['acca_professional'],
        focusSummary:
          'Evaluates IFRS 9 ECL impairment, IAS 36 CGU impairment, IAS 21 functional currency, throughput/limiting factor PM, FX hedging, and ISSB sustainability.',
        guidance: g(
          ['IFRS technical reporting (IFRS 9/15/16, IAS 12/36/37)', 'Corporate financial management & FX/interest hedging', 'Strategic Business Leader (SBL) risk, ESG & ISSB S1/S2 reporting'],
          ['Stage 1/2/3 Expected Credit Loss modeling', 'Money-market vs forward FX hedge comparison', 'IAS 36 Value-in-Use vs FVLCD recoverable amount'],
          ['Compare money-market hedge vs forward contract net cash flows numerically', 'Allocate goodwill & asset impairment across a CGU under IAS 36'],
          ['Multi-Currency Group Consolidation & IFRS 16 Impact Memorandum', 'ISSB IFRS S1/S2 Climate Risk Disclosure Readiness Assessment'],
          'Opens global mobility across Big-4 Advisory, MNC Controllerships, IFRS Reporting Specialists, and Shared-Service Finance Hubs.',
          ['Master IFRS conceptual framework principles', 'Combine technical accounting with strategic risk analysis', 'Stay updated on ISSB sustainability standards']
        )
      }
    ]
  },
  {
    id: 'prof_other',
    track: 'Degree',
    educationLevel: 'Professional',
    categoryTitle: 'Global Finance, Compliance & Risk Certifications',
    title: 'Other Professional Courses (CFA / US CPA / CFP / Actuarial / Banking)',
    shortTag: 'CFA / CPA / Risk',
    description:
      'Assessment for global finance, investment, accounting, and wealth-management certifications combining IFRS/GAAP reporting, management accounting, governance, and capital-market valuation.',
    specializations: [
      {
        id: 'prof_other_finance_risk',
        title: 'Investment Management, Global Accounting & Risk Compliance',
        foundationLabel: 'Multi-Credential Professional Track',
        bankKeys: ['other_professional'],
        focusSummary:
          'Cross-disciplinary professional test integrating financial reporting integrity, valuation/variance analytics, regulatory governance, and ethical standards.',
        guidance: g(
          ['Cross-standard financial statement adjustment (IFRS/GAAP/Ind AS)', 'Portfolio risk-return, cost variance & capital budgeting analysis', 'Corporate governance & fiduciary compliance ethics'],
          ['Earnings quality & accrual anomaly checks', 'Time-value & WACC valuation sensitivity', 'Regulatory compliance & fiduciary duty'],
          ['Analyze 3 annual reports for revenue recognition and lease adjustments', 'Solve multi-period DCF & variance sensitivity cases'],
          ['Cross-Border Financial Statement Comparability & Quality Report', 'Fiduciary Wealth & Risk-Adjusted Portfolio Allocation Case'],
          'Supports candidates pursuing CFA, US CPA, CFP, FRM, Actuarial pathways, or Banking Regulatory leadership.',
          ['Align financial reporting adjustments with valuation multiples', 'Master ethics and fiduciary standards', 'Verify quantitative derivations cleanly']
        )
      }
    ]
  }
];

export const ALL_PG_AND_PROF_COURSES: CourseOption[] = [
  ...EXTRA_UNDERGRADUATE_COURSES,
  ...POSTGRADUATE_COURSES,
  ...PROFESSIONAL_COURSES
];
