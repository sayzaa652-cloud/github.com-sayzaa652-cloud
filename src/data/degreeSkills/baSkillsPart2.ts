import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BA_SEMESTERS_4_TO_6: DegreeSemesterEntry[] = [
  {
    semesterNumber: 4,
    semesterLabel: 'Semester 4',
    subtitle: 'Applied Analysis & Policy Craft: Mixed-Methods Research, Policy Brief Writing, NGO/Grant Proposals, Digital Publishing, Public Budgets & Specialization Electives',
    modules: [
      buildCompactCourse({
        id: 'ba_s4_mixed_methods',
        title: 'Mixed-Methods Research & Field Synthesis',
        category: 'Research Methods',
        description: 'Combine quantitative survey datasets with qualitative interviews cleanly using triangulation and sequential design.',
        iconName: 'Layers',
        tools: ['Excel / Sheets', 'Interview Matrix'],
        whereUsed: ['Development NGOs', 'Think-Tanks', 'Social Impact Audits'],
        englishChannel: 'Grad Coach / Research Shorts',
        hindiChannel: 'Research Methodology Hindi / StudyIQ',
        searchTopic: 'Mixed Methods Research Triangulation Explanatory Sequential Design',
        lessonIds: ['ba_s4_mm1', 'ba_s4_mm2', 'ba_s4_mm3'],
        lessonTitles: [
          'Why Mixed-Methods? Combining "What Happened" (Stats) + "Why" (Interviews)',
          'Explanatory Sequential vs Convergent Triangulation Designs',
          'Integrating Quantitative Charts & Participant Quotes into One Cohesive Report'
        ],
        summaries: [
          'See how surveys quantify scale while interviews uncover lived causes behind unexpected numbers.',
          'Sequence follow-up interviews cleanly after quantitative surveys reveal puzzling district gaps.',
          'Pair key numeric charts beside short illustrative quotes without cherry-picking extremes.'
        ],
        concepts: [
          'Quantitative surveys tell you *that* 42% of rural youth dropped a digital course in Week 2—qualitative interviews tell you *why* (shared family smartphones and evening power cuts)!',
          'Triangulation compares numeric records, interviews, and field observations to see where evidence converges or clashes.',
          'Never treat qualitative quotes as statistical proof of `% prevalence`, and never treat raw survey counts as complete human explanation.'
        ],
        whyImportant: 'Modern NGOs, multilateral agencies, and policy evaluators specifically hire researchers fluent in both numbers and human stories.',
        codeOrFormula: [
          'Explanatory Sequential Flow:\nPhase 1 Quant Survey (n=400) -> Spot Anomaly -> Phase 2 Targeted Interviews (n=20) -> Joint Display',
          'Joint Display Table Columns:\nTheme | Quantitative Stat (%) | Representative Qualitative Quote | Convergence Note',
          'Rule: Quant answers How Much/Many; Qual answers How & Why!'
        ],
        keyTerms: [
          ['Triangulation', 'Cross-checking multiple methods/sources (surveys + interviews + archives) to strengthen validity.'],
          ['Explanatory Sequential', 'Collecting/analyzing quantitative data first, then using qualitative interviews to explain surprises.'],
          ['Joint Display', 'Side-by-side table integrating numeric findings directly with matching thematic quotes.'],
          ['Divergence Check', 'Investigating genuinely when qualitative stories contradict official numeric averages.']
        ],
        branches: [
          ['Why Mix?', ['Scale + Context', 'Method Complementary', 'Avoid Single-Lens']],
          ['Study Designs', ['Explanatory Sequential', 'Exploratory First', 'Convergent Parallel']],
          ['Integration', ['Joint Display Grid', 'Explain Outliers', 'Fair Quote Selection']],
          ['Rigour', ['State Limits Clearly', 'Bias Reflexivity', 'Clean Audit Trail']]
        ],
        realLife: [
          'Pairing municipal attendance numbers (Quant) with teacher focus groups (Qual) in an education evaluation.',
          'Selecting 12 interview respondents purposefully from outliers revealed inside Phase 1 survey data.',
          'Using a Joint Display table so busy NGO donors grasp both numbers and human voices on 1 page.'
        ],
        mistakes: [
          'Running a survey AND 10 interviews separately and stapling them as disconnected chapters without integrating findings.',
          'Quoting only the most dramatic extreme interview while ignoring what 80% of respondents actually said.'
        ],
        practicalGoals: [
          'Select the right Mixed-Methods design (Sequential vs Convergent) for 3 real social study prompts.',
          'Build a 4-row Joint Display table pairing numeric indicators with illustrative qualitative themes.',
          'Draft an Integration paragraph explaining a divergence between quantitative data and interview findings.'
        ],
        expectedOutputs: [
          'Mixed-Methods Design Selection Plan',
          '4-Theme Joint Display Matrix',
          'Divergence Analysis Brief'
        ],
        quizzes: [
          { q: 'What unique strength does Mixed-Methods Research offer over quantitative surveys alone?', opts: ['Quant measures prevalence/scale while Qual uncovers human mechanisms and "why" behind numbers', 'Needs half the effort', 'Eliminates ethics review', 'Replaces math'], ans: 'A', exp: 'Numbers and lived narratives answer complementary facets of social questions.', hint: 'Scale + human why.', lvl: 'Beginner' },
          { q: 'In an "Explanatory Sequential" study, what comes FIRST?', opts: ['Quantitative survey/data collection to map patterns, followed by targeted qualitative interviews explaining surprises', 'Publishing final book', 'Interviews then delete numbers', 'Random guessing'], ans: 'A', exp: 'Quant -> Qual sequential follow-up explains anomalous or intriguing quantitative findings.', hint: 'Quant first, Qual explains.', lvl: 'Beginner' },
          { q: 'What is a "Joint Display" in mixed-methods reporting?', opts: ['A structured table or visual aligning quantitative stats directly beside matching qualitative themes and quotes', 'Two projectors', 'Dual passwords', 'Pie chart only'], ans: 'A', exp: 'Joint displays integrate numeric and textual evidence transparently in one view.', hint: 'Side-by-side integration table.', lvl: 'Beginner' },
          { q: 'When survey metrics show high scheme enrollment (85%) yet field interviews reveal widespread dissatisfaction, how should an ethical researcher proceed?', opts: ['Investigate the Divergence directly (e.g., paper enrollment vs broken payouts) rather than hiding the contradiction', 'Delete interviews', 'Change 85% to 20%', 'Ignore both'], ans: 'A', exp: 'Method divergence often uncovers crucial hidden operational failures.', hint: 'Explore contradictions honestly.', lvl: 'Intermediate' },
          { q: 'Why is "Exploratory Sequential" (Qual first -> Quant survey second) ideal when studying an unfamiliar emerging community issue?', opts: ['Initial interviews reveal exact local vocabulary and real categories needed to build an accurate follow-up survey', 'Saves SPSS license', 'Faster only', 'Skips sampling'], ans: 'A', exp: 'Exploratory qualitative groundwork prevents writing out-of-touch questionnaire options.', hint: 'Learn categories before surveying.', lvl: 'Intermediate' },
          { q: 'What ethical mistake occurs when picking qualitative quotes solely for shock value?', opts: ['Cherry-picking unrepresentative dramatic outliers distorts reader perception of typical lived experience', 'Makes text shorter', 'Improves grammar', 'Required by APA'], ans: 'A', exp: 'Select illustrative quotes transparently reflecting both common patterns and notable variation.', hint: 'Representative quote fairness.', lvl: 'Intermediate' },
          { q: 'What is "Methodological Triangulation"?', opts: ['Cross-validating a finding using distinct methods (e.g., administrative ledger + household survey + direct observation)', 'Drawing 3-sided charts', 'Testing 3 states only', 'Tripling sample size'], ans: 'A', exp: 'Converging lines of independent evidence reduce single-method blind spots.', hint: 'Multi-method cross-check.', lvl: 'Advanced' },
          { q: 'Why include a short "Researcher Reflexivity" note in field studies?', opts: ['Acknowledges how the researcher’s role, language, or institutional framing could shape participant responses', 'Lists personal hobbies', 'Replaces citations', 'Doubles survey counts'], ans: 'A', exp: 'Reflexivity improves transparency around interviewer-respondent power dynamics.', hint: 'Observer framing awareness.', lvl: 'Advanced' },
          { q: 'If two teams run a Convergent Parallel study, when do they merge datasets?', opts: ['During analysis/interpretation after collecting both streams independently around the same timeframe', 'Before collecting any data', 'Never merge', 'Delete qualitative files'], ans: 'A', exp: 'Parallel collection converges cleanly at interpretation to check alignment.', hint: 'Parallel collect, merge in analysis.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s4_grant_ngo',
        title: 'NGO Project Design, Grants & Logical Frameworks',
        category: 'Development Sector',
        description: 'Write winning NGO concept notes, Logical Framework Matrices (LogFrame), KPIs & Theory of Change plans.',
        iconName: 'Target',
        tools: ['LogFrame Template', 'Theory of Change Canvas'],
        whereUsed: ['NGOs & Foundations', 'CSR Teams', 'Social Impact Fellowships'],
        englishChannel: 'Tools4Dev / Philanthropy Univ',
        hindiChannel: 'Development Sector India / StudyIQ',
        searchTopic: 'NGO LogFrame Logical Framework Theory of Change Grant Writing',
        lessonIds: ['ba_s4_gn1', 'ba_s4_gn2', 'ba_s4_gn3'],
        lessonTitles: [
          'Theory of Change: Inputs -> Activities -> Outputs -> Outcomes -> Impact',
          'Building a Clear Logical Framework (LogFrame) Matrix with Measurable KPIs',
          'Grant Concept Note Writing & Realistic Line-Item Program Budgets'
        ],
        summaries: [
          'Stop confusing Outputs ("Distributed 500 books") with true Outcomes ("Students improved reading fluency +30%").',
          'Connect Activities, Objectively Verifiable Indicators, Data Sources, and Key Risks inside a clean LogFrame.',
          'Write concise donor-ready Concept Notes backed by realistic itemized budgets.'
        ],
        concepts: [
          'Biggest rookie mistake in NGO proposals: claiming `"Conducted 10 workshops"` is an Impact—conducting 10 workshops is just an Output; measurable Outcome asks `"Did farmers actually adopt safer crop storage 6 months later?"`',
          'A Theory of Change forces every grant team to make hidden assumptions explicit (`"IF mothers receive stipends AND local clinics have nurses, THEN checkups rise"`).',
          'SMART Indicators make donor M&E (Monitoring & Evaluation) verifiable cleanly without fluff.'
        ],
        whyImportant: 'CSR foundations, UNICEF/UNDP internships, Gandhi Fellowship, and NGOs test LogFrame & Outcome thinking directly.',
        codeOrFormula: [
          'Results Chain:\nInputs (Budget/Staff) -> Activities (Trainings) -> Outputs (# Trained) -> Outcomes (Behavior/Skill Shift) -> Impact (Long-Term Change)',
          'LogFrame Columns:\nGoal/Objective | SMART Indicator (Target + Date) | Means of Verification | External Assumptions',
          'Output vs Outcome Check: Can count at workshop door = Output | Sustained change 3–6 mo later = Outcome'
        ],
        keyTerms: [
          ['Theory of Change', 'Causal pathway mapping how specific activities lead step-by-step to long-term social impact + assumptions.'],
          ['Output vs Outcome', 'Immediate deliverable count (# kits/sessions) vs meaningful real-world change among participants.'],
          ['LogFrame Matrix', '4×4 planning grid aligning goals, measurable KPIs, verification sources, and external risks.'],
          ['Means of Verification', 'Exact real document/record proving an indicator was met (e.g., independent baseline/endline test).']
        ],
        branches: [
          ['Results Chain', ['Inputs & Activities', 'Outputs vs Outcomes', 'Causal Assumptions']],
          ['LogFrame Grid', ['SMART KPIs', 'Verification Proofs', 'Risk Mitigation']],
          ['Grant Pitching', ['Problem Need Stats', 'Target Beneficiary Fit', 'Sustainability Plan']],
          ['Budget Hygiene', ['Activity-Linked Cost', 'Realistic Unit Rates', 'M&E Allocation']]
        ],
        realLife: [
          'Winning CSR funding by shifting a pitch from `"We will hold 20 career camps"` to tracking `"60% of graduates placed/enrolled within 90 days"`.',
          'Catching a fatal hidden assumption inside an EdTech NGO pitch (schools lacked working electricity/tablets!).',
          'Matching every grant budget line strictly back to concrete LogFrame activities.'
        ],
        mistakes: [
          'Claiming sweeping impact (`"We will eradicate regional poverty in 6 months"`) on a ₹4 Lakh pilot grant!',
          'Setting KPIs with zero realistic Means of Verification (`"Empowerment increased"` with no baseline/endline measurement).'
        ],
        practicalGoals: [
          'Convert 5 vague social wishes into clean Input -> Activity -> Output -> Outcome chains.',
          'Complete a 4-row Logical Framework Matrix with SMART indicators and realistic Means of Verification.',
          'Draft a 1-page Grant Concept Note + 6-line Activity-Based Budget for a community project.'
        ],
        expectedOutputs: [
          'Results Chain & Assumptions Map',
          'Completed 4-Column LogFrame Matrix',
          '1-Page NGO Concept Note & Budget'
        ],
        quizzes: [
          { q: 'In NGO Monitoring & Evaluation, `"Trained 200 rural youth in digital bookkeeping"` is classified as an:', opts: ['Impact', 'Output (immediate deliverable count of program activity)', 'External Assumption', 'Input only'], ans: 'B', exp: 'Outputs count immediate deliverables produced; Outcomes measure resulting capability/income change afterward.', hint: 'Direct deliverable count.', lvl: 'Beginner' },
          { q: 'What is a meaningful OUTCOME indicator for that same 200-youth training grant 6 months later?', opts: ['"% of trainees actively earning from bookkeeping/accounts roles 6 months post-program"', '"Number of chairs rented"', '"Pages printed in booklet"', '"Hours trainer spoke"'], ans: 'A', exp: 'Outcomes track durable behavior, skill application, or livelihood improvement.', hint: 'Real post-training change.', lvl: 'Beginner' },
          { q: 'What belongs in the "Means of Verification" column of a LogFrame Matrix?', opts: ['Exact evidence source proving KPI progress (e.g., Baseline/Endline scores, attendance logs, bank slips)', 'Donor wishes', 'Blank box', 'Marketing slogans'], ans: 'A', exp: 'Every KPI must name the real artifact verifying achievement.', hint: 'Concrete audit proof.', lvl: 'Beginner' },
          { q: 'Why include an explicit "Assumptions / External Risks" column in a Theory of Change?', opts: ['Surfaces critical external conditions outside NGO control (e.g., monsoon access, partner clinic staffing) early', 'Guarantees zero failure', 'Inflates budget', 'Replaces evaluation'], ans: 'A', exp: 'Explicit assumptions prevent naive blind-spot failures during execution.', hint: 'Surface critical dependencies.', lvl: 'Intermediate' },
          { q: 'Why do experienced grant reviewers immediately distrust a small 1-year pilot claiming `"Will eliminate district malnutrition"`?', opts: ['Grossly overpromises unrealistic systemic Impact beyond project scale, time, and budget', 'Malnutrition cannot be measured', 'Reviewers dislike short grants', 'Budget too small to read'], ans: 'A', exp: 'Credible proposals distinguish modest achievable Pilot Outcomes from multi-decade systemic Impact.', hint: 'Proportionate credible scope.', lvl: 'Intermediate' },
          { q: 'Why allocate ~5–10% of an NGO program budget specifically to M&E (Baseline/Endline tracking)?', opts: ['Without baseline and follow-up measurement, teams cannot prove whether funds actually helped communities', 'Required for office tea', 'M&E prints logos', 'Slows disbursement'], ans: 'A', exp: 'Budgeting M&E upfront prevents unmeasured guesswork at year-end.', hint: 'Fund honest measurement.', lvl: 'Intermediate' },
          { q: 'If 80% of school girls enrolled in a scholarship pilot drop out due to unsafe afternoon bus routes, which part of the Theory of Change broke?', opts: ['An unaddressed external/structural Assumption (safe commute) blocked Outputs from converting into Outcomes', 'Students disliked scholarships', 'Output counting failed', 'LogFrame font broke'], ans: 'A', exp: 'Diagnosing broken assumptions guides real program redesign (adding safe transport partners).', hint: 'Broken causal link assumption.', lvl: 'Advanced' },
          { q: 'What makes a Grant Program Budget look credible to a CSR Foundation Finance Officer?', opts: ['Every rupee line traces transparently to specific LogFrame activities using realistic local unit rates', 'Round lump-sum `"Misc: ₹10,00,000"`', '90% head-office salaries, 10% field', 'Zero unit quantities'], ans: 'A', exp: 'Activity-linked unit budgets prove operational realism and fiscal stewardship.', hint: 'Traceable unit-rate costing.', lvl: 'Advanced' },
          { q: 'Why include a Community Feedback / Exit Sustainability plan inside a 2-page Concept Note?', opts: ['Shows how benefits endure once initial grant funding ends and ensures community ownership rather than dependency', 'Doubles page limit', 'Replaces indicators', 'Hides costs'], ans: 'A', exp: 'Donors prioritize durable community-owned systems over temporary handouts.', hint: 'Durability beyond grant.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s4_budgets_econ',
        title: 'Understanding Public Budgets & Fiscal Data',
        category: 'Economics & Policy',
        description: 'Decode Union/State Budgets, Revenue vs Capital Expenditure, Fiscal Deficit & Municipal Spend tracking clearly.',
        iconName: 'Landmark',
        tools: ['Union Budget At-a-Glance PDFs', 'Excel/Sheets'],
        whereUsed: ['Economic Journalism', 'Civil Services Prep', 'Policy Advocacy'],
        englishChannel: 'PRS Legislative Research / Economist',
        hindiChannel: 'Mrunal Patel / Sansad TV Budget',
        searchTopic: 'How to Read Union Budget India Revenue vs Capital Expenditure Fiscal Deficit',
        lessonIds: ['ba_s4_be1', 'ba_s4_be2', 'ba_s4_be3'],
        lessonTitles: [
          'Reading Budget Documents: BE vs RE vs Actuals (Don’t Get Fooled by Headlines!)',
          'Revenue Expenditure vs Capital Expenditure & Fiscal Deficit Quality',
          'Tracking Education/Health Allocations as % of GDP & Real State Comparisons'
        ],
        summaries: [
          'Distinguish Budget Estimates (BE), Revised Estimates (RE), and Actual audited spend to spot unspent schemes.',
          'Evaluate whether government borrowing funds long-term productive CapEx assets or routine salaries/interest.',
          'Compare ministry budgets fairly using % of GDP / % of Total Budget rather than misleading raw crores.'
        ],
        concepts: [
          'Every February, news headlines scream `"Ministry X gets ₹50,000 Crore!"`—smart policy analysts immediately flip back to last year’s **Budget Estimate (BE) vs Revised Estimate (RE) vs Actuals** to check whether the ministry only managed to spend 62% of last year allocation!',
          'Capital Expenditure (building ports, rail tracks, rural schools) boosts future productive growth far more than Revenue Expenditure (routine salaries, subsidies, debt interest).',
          'Looking at `Budget Allocation % of GDP` reveals true fiscal priority over time cleanly.'
        ],
        whyImportant: 'Essential literacy for Economics, Pol-Sci, Public Policy, and Economic Journalism students.',
        codeOrFormula: [
          'Three Budget Columns:\nActuals (t-2 Audited) -> BE (t-1 Promised) -> RE (t-1 Mid-Year Reality) -> BE (t Current Year)',
          'Utilization_% = Actuals_Spend / Original_Budget_Estimate\nFiscal_Deficit = Total_Spend - Non_Debt_Receipts',
          'Priority Check: Compare (Scheme_BE_t vs Scheme_RE_t-1), NOT only (BE_t vs BE_t-1)!'
        ],
        keyTerms: [
          ['BE vs RE vs Actuals', 'Initial Feb promise (Budget Estimate), mid-year reality (Revised), and audited final spend (Actuals).'],
          ['Capital vs Revenue Spend', 'Asset-creating infrastructure/investments (CapEx) vs recurring consumption/interest/subsidies (RevEx).'],
          ['Fiscal Deficit', 'Net annual government borrowing gap (`Total Expenditure - Total Non-Borrowing Receipts`).'],
          ['Budget Utilization %', 'Share of originally promised allocation actually disbursed/spent on the ground by year-end.']
        ],
        branches: [
          ['Budget Anatomy', ['BE vs RE vs Actuals', 'Receipts Tax/Non-Tax', 'Devolution to States']],
          ['Spend Quality', ['CapEx Asset Build', 'Interest & Subsidies', 'Committed Liabilities']],
          ['Fiscal Health', ['Fiscal Deficit % GDP', 'Primary Deficit', 'Debt Trajectory']],
          ['Social Analysis', ['Health/Edu % GDP', 'Inflation-Adjusted', 'CAG Audit Links']]
        ],
        realLife: [
          'Catching in a budget article that a Youth Scheme only spent 54% (RE) of last year’s headline ₹1,000 Cr promise.',
          'Checking Fiscal Deficit as `% of Nominal GDP` rather than panicking over raw rupee crores growing with the economy.',
          'Breaking down municipal ward budgets cleanly for local citizen accountability.'
        ],
        mistakes: [
          'Comparing New Year `BE` strictly against last year `BE` while ignoring steep mid-year `RE` cuts or underspending!',
          'Confusing Total Revenue Receipts with Tax Revenue alone (ignoring GST devolution, dividends, disinvestment).'
        ],
        practicalGoals: [
          'Extract BE, RE, and Actuals columns from a public Ministry budget table into Sheets and compute Utilization %.',
          'Analyze Capital vs Revenue share shift over 5 years in Excel/Sheets.',
          'Write a crisp 250-word Budget Reality Check separating headline promise from Revised/Actual trend.'
        ],
        expectedOutputs: [
          'Ministry BE-RE-Actuals Utilization Sheet',
          '5-Year CapEx vs RevEx Trend Chart',
          '250-Word Fact-Checked Budget Brief'
        ],
        quizzes: [
          { q: 'Why MUST analysts always compare a new Ministry Budget Estimate (`BE`) against prior year `Revised Estimates (RE)` and `Actuals`—not just prior `BE`?', opts: ['Reveals whether earlier grand promises actually got spent on the ground or silently went unspent/slashed mid-year', 'RE numbers are always bigger', 'Actuals are guesses', 'BE forbids comparisons'], ans: 'A', exp: 'Comparing BE-to-RE/Actuals exposes true execution and mid-year reallocations.', hint: 'Promised vs actually spent.', lvl: 'Beginner' },
          { q: 'Which expense counts as Productive Capital Expenditure (CapEx) rather than Revenue Expenditure?', opts: ['Routine office stationery', 'Constructing a public hospital wing or Metro rail corridor creating multi-decade physical capacity', 'Monthly interest payment on old bonds', 'Fuel subsidy'], ans: 'B', exp: 'CapEx creates durable physical/productive assets yielding future economic returns.', hint: 'Long-term asset creation.', lvl: 'Beginner' },
          { q: 'Why express Fiscal Deficit and Education Budgets as `% of GDP` when comparing 2005 vs 2025?', opts: ['Adjusts automatically for massive economic expansion and inflation over 20 years', 'GDP stays constant', 'Crores look too small', 'Hides taxes'], ans: 'A', exp: 'Normalizing by Nominal GDP gives true relative scale across decades.', hint: 'Scale relative to economic size.', lvl: 'Beginner' },
          { q: 'What is "Primary Deficit" (`Fiscal Deficit minus Interest Payments`) telling economists?', opts: ['Whether the government is borrowing solely to service old historical debt vs funding current-year primary policy gaps', 'Total GST revenue', 'State surplus', 'Municipal rent'], ans: 'A', exp: 'Primary deficit isolates current-year fiscal balance excluding inherited interest costs.', hint: 'Exclude historical interest burden.', lvl: 'Intermediate' },
          { q: 'Ministry A shows `"₹1,200 Cr BE -> ₹650 Cr RE -> ₹610 Cr Actuals"` two years running. What systemic issue likely exists?', opts: ['Persistent implementation bottleneck or delayed fund-release preventing ~50% utilization', 'Zero demand for anything', 'Too much CapEx', 'Accounting rounding'], ans: 'A', exp: 'Chronic large gaps between BE and Actuals point to procedural, absorption, or release bottlenecks.', hint: 'Execution absorption bottleneck.', lvl: 'Intermediate' },
          { q: 'Why do high "Committed Expenditures" (Debt Interest + Salaries + Pensions) restrict a State Government policy flexibility?', opts: ['They absorb 65–80% of annual tax revenues before a single rupee can go toward new schools, clinics, or roads', 'Salaries earn interest', 'Banks ban budgets', 'CapEx becomes free'], ans: 'A', exp: 'Rigid committed liabilities crowd out discretionary developmental capital spend.', hint: 'Crowding out fresh CapEx.', lvl: 'Intermediate' },
          { q: 'When evaluating a Free-Electricity or Subsidy scheme economically, what holistic check prevents one-sided reporting?', opts: ['Track who captures true benefit share (wealthy vs smallholders) + opportunity cost on alternative public health/agri investments', 'Praise headline only', 'Ignore fiscal source', 'Skip beneficiaries'], ans: 'A', exp: 'Incidence analysis + opportunity cost evaluate fiscal efficiency fairly.', hint: 'Incidence + opportunity cost.', lvl: 'Advanced' },
          { q: 'Why does "Off-Budget Borrowing" (pushing public debt onto PSU corporations instead of official Union/State budget deficits) worry fiscal watchdogs?', opts: ['Obscures true public debt burden while creating real taxpayer repayment liabilities later', 'Lowers interest rate to 0%', 'Helps CapEx vanish', 'Improves transparency'], ans: 'A', exp: 'Transparent budgets bring off-budget liabilities onto official fiscal accounts.', hint: 'Hidden public debt transparency.', lvl: 'Advanced' },
          { q: 'In India’s federal system, what role do Finance Commission grants play alongside Central/State Budgets?', opts: ['Recommend vertical and horizontal tax-revenue sharing formulas balancing poorer states’ fiscal capacities with Union funds', 'Print currency notes', 'Run private banks', 'Audit college exams'], ans: 'A', exp: 'Finance Commissions structure cooperative fiscal federalism across Union and States.', hint: 'Constitutional tax devolution.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s4_ux_research',
        title: 'Digital Product & UX Qualitative Research',
        category: 'Applied Humanities',
        description: 'Apply BA ethnography, user interviews, usability testing & persona mapping in tech product and UX Research teams.',
        iconName: 'Users',
        tools: ['User Interview Script', 'Figma / Miro Journey Map'],
        whereUsed: ['UX Research (UXR) Tech Roles', 'Civic Tech Portals', 'Product Startups'],
        englishChannel: 'NNgroup / AJ&Smart',
        hindiChannel: 'Design Pilot / Abhinav Chhikara',
        searchTopic: 'UX Research Methods User Interviews Usability Testing Humanities Career',
        lessonIds: ['ba_s4_ux1', 'ba_s4_ux2', 'ba_s4_ux3'],
        lessonTitles: [
          'Why Tech Companies Hire Humanities Grads as UX Researchers (UXR)',
          'Conducting Non-Leading Usability Tests & "Think-Aloud" Observation',
          'Synthesizing User Pain Points into Journey Maps & Product Fixes'
        ],
        summaries: [
          'Translate qualitative observation and interviewing skills directly into fast-growing UX Research careers.',
          'Stop defending your app during user tests—give real tasks and watch quietly where users struggle!',
          'Synthesize 5 user test sessions into an actionable Severity-Ranked Friction Matrix for designers/engineers.'
        ],
        concepts: [
          'Tech companies desperately need BA Sociology/Anthropology/Literature graduates because engineers build fast, yet often have blind spots around how real non-technical humans actually misunderstand confusing flows!',
          'Rule #1 of Usability Testing: NEVER ask `"Would you use this feature?"` (people politely lie "Yes!"). Give a real task (`"Try downloading your fee receipt without my help"`) and watch silently!',
          'Testing just **5 representative users** uncovers ~80–85% of major usability roadblocks rapidly.'
        ],
        whyImportant: 'Opens high-growth modern corporate & startup UX Research career pathways specifically suited to BA humanities strengths.',
        codeOrFormula: [
          'Usability Script Golden Rule:\nTask Only: "Imagine you want to renew your library book—show me what you would click." (Zip lips & observe!)',
          'Friction Severity Scale:\nP0 Blocker (Cannot complete task) | P1 Major Confusion | P2 Minor Friction',
          'Synthesis Flow: Video/Notes -> Sticky Themes -> User Journey Map -> Top 3 Ranked Fixes'
        ],
        keyTerms: [
          ['UX Research (UXR)', 'Studying real human behavior, mental models, and frustrations to guide digital product design.'],
          ['Think-Aloud Protocol', 'Asking testers to narrate expectations aloud while attempting a realistic app task silently observed.'],
          ['Behavioral vs Attitudinal', 'Watching what people *actually do* in tasks vs asking hypothetical opinions about future use.'],
          ['Customer Journey Map', 'Visual timeline tracking user steps, emotions, and exact breakdown pain points end-to-end.']
        ],
        branches: [
          ['BA -> UXR Bridge', ['Ethnographic Lens', 'Observation Skills', 'Active Listening']],
          ['Usability Lab', ['Realistic Task Prompts', 'Shut Up & Observe', '5-User Sweet Spot']],
          ['Synthesis', ['Affinity Clustering', 'Journey Mapping', 'Severity Tagging']],
          ['Action Impact', ['Short Insight Clips', 'Concrete UI Fixes', 'Accessible Tech']]
        ],
        realLife: [
          'Watching 5 first-year students struggle for 3 minutes to locate an unlabelled `"Export"` icon on a university portal.',
          'Turning rambling interview feedback into a sharp 1-page Journey Map highlighting exact checkout drop-off steps.',
          'Landing a UX Research internship by presenting a 5-user usability audit of a real local bus/scholarship app.'
        ],
        mistakes: [
          'Saying `"No, click the blue icon at top-right!"` mid-test when a user looks confused (ruins observation validity!).',
          'Asking `"Do you like our new green button?"` instead of observing whether they ever notice or understand what it does.'
        ],
        practicalGoals: [
          'Write a non-leading 4-task Usability Test Script for a college portal or public service website.',
          'Observe 2 peers attempting the tasks with zero hints using Think-Aloud protocol and log exact stumble points.',
          'Deliver a crisp Severity-Ranked Top-3 UX Improvement Recommendation Brief.'
        ],
        expectedOutputs: [
          'Non-Leading Usability Task Script',
          'Observed Think-Aloud Friction Log',
          '3-Fix UX Journey & Priority Brief'
        ],
        quizzes: [
          { q: 'Why do experienced UX Researchers prefer watching someone attempt a realistic task over asking `"Would you use this app?"`?', opts: ['Hypothetical future opinions are notoriously unreliable; watching real task behavior exposes true mental-model friction', 'Users never talk', 'Tasks take 1 second', 'Engineers forbid questions'], ans: 'A', exp: 'Observed behavior beats speculative self-reporting consistently.', hint: 'Observed behavior > hypothetical claims.', lvl: 'Beginner' },
          { q: 'During a Usability Test, the user hovers confusedly for 15 seconds looking for the Fee Receipt button. What should the facilitator say?', opts: ['"Click the gear icon at top-left!"', '"What are you looking for right now, and what would you expect that button to say?" (neutral probe, zero hints)', '"You missed it"', 'Take the mouse'], ans: 'B', exp: 'Neutral open probes uncover broken mental models without rescuing the user artificially.', hint: 'Probe expectations, never rescue.', lvl: 'Beginner' },
          { q: 'According to Jakob Nielsen research, roughly how many representative users per round catch ~80%+ of major usability obstacles quickly?', opts: ['5 users per focused round', '5,000 users minimum', '1 user', '500 users'], ans: 'A', exp: 'Iterative 5-user rounds surface major friction rapidly so teams fix and re-test.', hint: 'Lean iterative sample.', lvl: 'Beginner' },
          { q: 'Why are BA Humanities (Sociology, Anthropology, Literature, Pol-Sci) graduates frequently strong UX Researchers?', opts: ['Trained rigorously in open interviewing, contextual observation, thematic coding, and human empathy without leading bias', 'They memorize CSS grid syntax', 'They manage servers', 'Only artists use computers'], ans: 'A', exp: 'Qualitative inquiry and human systems intuition translate directly into product research.', hint: 'Human inquiry & synthesis skills.', lvl: 'Intermediate' },
          { q: 'What distinguishes a Generative Discovery Interview from an Evaluative Usability Test?', opts: ['Discovery explores current habits/needs *before* designing solutions; Usability tests an existing prototype/flow for friction', 'Both are identical', 'Discovery tests button colors', 'Usability avoids users'], ans: 'A', exp: 'Discovering real problems first prevents building slick interfaces for the wrong need.', hint: 'Explore need vs test prototype.', lvl: 'Intermediate' },
          { q: 'Why rank Usability Issues cleanly into P0 (Blocker) vs P2 (Minor Polish) when presenting to busy Engineering teams?', opts: ['Helps engineers fix task-breaking roadblocks immediately rather than getting lost in cosmetic complaints', 'Hides bugs', 'Deletes P2 forever', 'Skips design'], ans: 'A', exp: 'Impact-prioritized findings drive immediate product action.', hint: 'Actionable severity triage.', lvl: 'Intermediate' },
          { q: 'How do UX Researchers fix "Confirmation Bias" when analyzing 6 user interview recordings?', opts: ['Tag both positive and negative episodes systematically via Affinity Mapping rather than pulling 1 clip confirming founder favorite idea', 'Ignore failed tests', 'Interview only friends', 'Stop recording'], ans: 'A', exp: 'Systematic thematic coding guards against founder wishful thinking.', hint: 'Systematic unbiased synthesis.', lvl: 'Advanced' },
          { q: 'Why test rural/low-bandwidth or screen-reader accessibility contexts explicitly instead of only testing on campus fast Wi-Fi MacBooks?', opts: ['Exposes real-world barriers (slow 3G spinners, confusing Hindi/English jargon, keyboard traps) invisible in privileged offices', 'Wi-Fi runs slower', 'Laptops lack speakers', 'CSS stops working'], ans: 'A', exp: 'Inclusive edge-environment testing reveals critical exclusionary defects.', hint: 'Real-world inclusive coverage.', lvl: 'Advanced' },
          { q: 'What turns a UX Research student case study into an impressive portfolio piece for recruiters?', opts: ['Clear problem context, unedited task setup, real user quotes/friction evidence, and concrete before/after redesign impact', '10 pages of buzzwords with zero user contact', 'Generic color palettes', 'Hiding mistakes'], ans: 'A', exp: 'Evidence -> Insight -> Design Action proves genuine research impact.', hint: 'Evidence-to-action narrative.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s4_civic_leadership',
        title: 'Community Facilitation & Stakeholder Fieldwork',
        category: 'Social Impact',
        description: 'Run structured Focus Group Discussions (FGDs), stakeholder mapping, conflict mediation & ethical community reporting.',
        iconName: 'Users',
        tools: ['FGD Moderator Guide', 'Stakeholder Power-Interest Grid'],
        whereUsed: ['Social Work & NGOs', 'Public Consultation', 'CSR Community Teams'],
        englishChannel: 'Tools4Dev / Participatory Methods',
        hindiChannel: 'Development Sector India / StudyIQ',
        searchTopic: 'Focus Group Discussion FGD Moderation Stakeholder Mapping Methods',
        lessonIds: ['ba_s4_cl1', 'ba_s4_cl2', 'ba_s4_cl3'],
        lessonTitles: [
          'Stakeholder Power-Interest Mapping Before Entering Any Community Field',
          'Moderating Productive Focus Group Discussions (Stopping 1 Loud Voice!)',
          'Closing the Loop: Sharing Findings Back Respectfully with Communities'
        ],
        summaries: [
          'Map beneficiaries, local gatekeepers, officials, and silent groups clearly before starting fieldwork.',
          'Keep 6–8 person FGDs inclusive so shy women/youth speak comfortably alongside vocal community elders.',
          'Avoid "extractive parachute research" by sharing simple plain-language takeaways back locally.'
        ],
        concepts: [
          'In Focus Group Discussions (FGDs), one assertive dominant person often monopolizes 70% of talking time while everyone nods silently—skilled moderators gently invite quieter voices (`"Thank you, let’s also hear from folks in the back corner..."`).',
          'Stakeholder Mapping reveals who has High Power / High Interest vs marginalized High-Need / Low-Voice groups.',
          'Ethical fieldwork avoids "Parachute Research" (extracting data for your degree and disappearing forever) by giving crisp local summaries back.'
        ],
        whyImportant: 'Crucial human leadership skill for Sociology, Social Work, Public Policy, and Rural/Urban Development fellowships.',
        codeOrFormula: [
          'FGD Ideal Size: 6–8 homogeneous/comfortable participants | Duration: 45–60 min | 1 Moderator + 1 Note-Taker',
          'Stakeholder 2×2 Grid:\nHigh Power + High Interest (Manage Closely) | Low Power + High Impact (Amplify Voices!)',
          'Anti-Dominance Bridge: "That perspective is clear—before moving on, did anyone experience something different?"'
        ],
        keyTerms: [
          ['Focus Group (FGD)', 'Facilitated 6–8 person group discussion surfacing shared norms, disagreements, and lived constraints.'],
          ['Power-Interest Grid', '2×2 stakeholder map plotting institutional influence against stake in project outcomes.'],
          ['Parachute Research', 'Extractive fieldwork taking community data with zero transparent return or follow-up benefit.'],
          ['Note-Taker Pairing', 'Separating FGD facilitation from verbatim/non-verbal note-taking so moderators stay fully present.']
        ],
        branches: [
          ['Stakeholder Map', ['Gatekeepers & Leaders', 'Silent Marginalized', 'Institutional Allies']],
          ['FGD Moderation', ['6–8 Group Comfort', 'Balance Voices', 'Watch Body Language']],
          ['Respect & Ethics', ['Local Language Fit', 'Zero False Promises', 'Safety & Privacy']],
          ['Feedback Loop', ['Plain Takeaways', 'Local Language Summary', 'Long-Term Trust']]
        ],
        realLife: [
          'Running separate Focus Groups for women commuters vs male auto drivers so both speak freely without intimidation.',
          'Pairing Moderator + dedicated Note-Taker during a 50-minute village water-committee FGD.',
          'Leaving a clean 1-page Hindi/local-language visual summary poster with the local library after dissertation fieldwork.'
        ],
        mistakes: [
          'Putting village elders/employers and junior workers inside the exact same FGD room (power hierarchy silences honest critique!).',
          'Trying to moderate an 8-person conversation while simultaneously scribbling frantic notes head-down.'
        ],
        practicalGoals: [
          'Create a 4-quadrant Stakeholder Power-Interest Grid for a realistic local civic project.',
          'Write a 60-minute Focus Group Moderator Guide with opening icebreaker and anti-dominance prompts.',
          'Design a 1-page Community Feedback Takeaway Summary avoiding academic jargon.'
        ],
        expectedOutputs: [
          'Stakeholder Power-Interest Matrix',
          '60-Min Balanced FGD Moderator Guide',
          'Jargon-Free Community Feedback Sheet'
        ],
        quizzes: [
          { q: 'Why should researchers avoid mixing supervisors/powerful local employers inside the exact same Focus Group as junior workers?', opts: ['Power hierarchy intimidates subordinates into polite silence instead of honest critique', 'Rooms lack enough chairs', 'Audio recorders fail', 'Saves 10 minutes'], ans: 'A', exp: 'Safe homogeneous group composition unlocks frank dialogue.', hint: 'Power imbalance silences honesty.', lvl: 'Beginner' },
          { q: 'What is the ideal group size for most productive Focus Group Discussions (FGDs)?', opts: ['2 people', '6 to 8 participants (large enough for diverse views, small enough everyone speaks)', '45 participants', '1 person'], ans: 'B', exp: '6–8 participants keeps conversation rich without fragmenting into side chatter.', hint: 'Sweet spot for group voice.', lvl: 'Beginner' },
          { q: 'Why pair 1 Moderator with 1 dedicated Note-Taker during live FGDs?', opts: ['Moderator maintains eye contact, tracks group energy, and balances speakers while Note-Taker logs quotes and seating/non-verbals', 'Twice as loud', 'Replaces consent', 'Hides speakers'], ans: 'A', exp: 'Splitting roles keeps facilitation empathetic and documentation accurate.', hint: 'Divide facilitation & capture.', lvl: 'Beginner' },
          { q: 'What polite verbal technique stops one loud participant from hijacking an entire Focus Group?', opts: ['"Thank you for sharing that clearly—before we shift, I’d love to hear from folks who haven’t spoken yet or saw something different"', 'Tell them to be quiet rudely', 'End meeting early', 'Agree completely'], ans: 'A', exp: 'Warm validation + intentional floor redirect keeps psychological safety intact.', hint: 'Validate then broaden floor.', lvl: 'Intermediate' },
          { q: 'What does "Extractive / Parachute Research" mean ethically?', opts: ['Outsiders drop in, extract interviews/data for career publications, and vanish without sharing findings or accountability locally', 'Studying aviation', 'Using online surveys', 'Collaborating deeply'], ans: 'A', exp: 'Closing the feedback loop in accessible local formats respects participant contributions.', hint: 'Respectful reciprocal return.', lvl: 'Intermediate' },
          { q: 'Why watch non-verbal cues (sudden silence, side glances, crossed arms) alongside spoken transcripts in FGDs?', opts: ['Group consensus smiles frequently mask unspoken discomfort or taboo disagreement worth gentle private follow-up', 'Transcription requires gestures', 'Video requires lighting', 'Not relevant'], ans: 'A', exp: 'Group norms often suppress explicit verbal dissent; non-verbals hint at hidden nuance.', hint: 'Hidden group tension cues.', lvl: 'Intermediate' },
          { q: 'On a Stakeholder Power-Interest Grid, how should you handle High-Need / Low-Power beneficiaries (e.g., informal street vendors)?', opts: ['Proactively create safe accessible spaces to amplify their direct lived priorities rather than letting loud High-Power elites speak for them', 'Ignore since power is low', 'Meet only city commissioners', 'Skip interviews'], ans: 'A', exp: 'Ethical civic research amplifies underrepresented directly affected groups intentionally.', hint: 'Proactively include marginalized stake.', lvl: 'Advanced' },
          { q: 'When conducting FGDs on sensitive topics (health, domestic workload, debt), why NEVER guarantee `"Everything stays 100% secret forever"` recklessly in a 8-person group?', opts: ['Facilitators cannot legally control what the other 7 peer participants repeat outside the room; explicitly establish shared group confidentiality norms honestly!', 'Nobody listens', 'Forms forbid groups', 'Audio leaks always'], ans: 'A', exp: 'Be honest about group-setting limits while reinforcing shared confidentiality agreements.', hint: 'Honest group privacy boundaries.', lvl: 'Advanced' },
          { q: 'What makes a Community Feedback Takeaway Poster successful after finishing a semester BA field study?', opts: ['Translated into local spoken language, using crisp visuals & plain actionable community takeaways—not 40 pages of SPSS jargon', 'Printing raw regression tables in 8pt English', 'Mailing only to university', 'Charging entrance fee'], ans: 'A', exp: 'Accessible plain-language return builds lasting community trust.', hint: 'Accessible local return.', lvl: 'Advanced' }
        ]
      })
    ],
    branchModules: {
      economics: [
        buildCompactCourse({
          id: 'ba_s4_econ_metrics',
          title: 'Applied Econometrics & Regression Interpretation',
          category: 'Economics Track',
          description: 'Understand OLS regression tables, R-squared, omitted variable bias & reading empirical economics papers cleanly.',
          iconName: 'TrendingUp',
          tools: ['Excel Regression / Jamovi', 'RBI / World Bank CSVs'],
          whereUsed: ['Economic Consulting', 'RBI/Policy Research', 'MA Economics Prep'],
          englishChannel: 'Ben Lambert / Marginal Revolution Univ',
          hindiChannel: 'Amit Chatterjee Econometrics / StudyIQ',
          searchTopic: 'Applied Econometrics OLS Regression Omitted Variable Bias Interpretation',
          lessonIds: ['ba_s4_em1', 'ba_s4_em2', 'ba_s4_em3'],
          lessonTitles: [
            'Simple & Multiple OLS Regression: Reading Slope Coefficients Ceteris Paribus',
            'Dummy Variables, Log-Linear Models (% Elasticity) & Omitted Variable Bias',
            'Reading Real Empirical Economics Regression Tables Without Fear'
          ],
          summaries: [
            'Interpret regression slope `beta` accurately ("holding X2 constant") rather than as deterministic fate.',
            'Translate `log(wage)` regressions into intuitive % gains and spot Omitted Variable Bias.',
            'Read published 4-column policy evaluation regression tables fluently including SEs and Fixed Effects.'
          ],
          concepts: [
            'Every empirical Economics paper summarizes findings inside a multi-column OLS Regression table—once you know Coefficient + Standard Error (`*** p<0.01`) + Controls, academic papers unlock instantly!',
            'If Schooling correlates with Wages, Ability/Family Wealth sits as an Omitted Variable unless controlled—otherwise OLS overstates schooling returns upward.',
            'In `ln(Wage) = b0 + b1*EduYears`, `b1 = 0.08` translates roughly to `+8% wage gain per extra year of education`!'
          ],
          whyImportant: 'Essential bridge for BA Economics students targeting MA Economics, RBI/policy research, and economic consulting.',
          codeOrFormula: [
            'OLS: Y = b0 + b1*X1 + b2*X2 + u  ("b1 = change in Y per 1-unit X1, holding X2 fixed")',
            'Log-Level Interpretation:\nln(Y) = b0 + b1*X -> 1-unit X rise ≈ (100 * b1)% change in Y',
            'OVB Sign Bias: Bias = Effect(Omitted->Y) * Corr(Included_X, Omitted)'
          ],
          keyTerms: [
            ['Ceteris Paribus', '"Holding other included control variables constant" while interpreting a partial regression slope.'],
            ['Omitted Variable Bias', 'Distorted slope estimates caused by leaving out an important factor correlated with both X and Y.'],
            ['Dummy Variable', 'Binary `0 / 1` indicator capturing qualitative groups (e.g., `1 = Rural`, `0 = Urban`) relative to base.'],
            ['Log-Linear Elasticity', 'Using `ln(Y)` so slope measures proportional percentage impact cleanly.']
          ],
          branches: [
            ['OLS Core', ['Intercept & Slope', 'Ceteris Paribus', 'Residuals & R^2']],
            ['Functional Form', ['Dummy 0/1 Base', 'Log-Level % Effect', 'Log-Log Elasticity']],
            ['Causal Traps', ['Omitted Variable Bias', 'Multicollinearity', 'Reverse Causality']],
            ['Paper Reading', ['Standard Errors ()', 'Stars p<0.05', 'Fixed Effects Row']]
          ],
          realLife: [
            'Interpreting a World Bank wage regression showing `+9.2%` return per schooling year controlling for Urban residence and experience.',
            'Spotting why a high `R^2 = 0.92` on non-stationary trending macro time series can still be total spurious nonsense!',
            'Reading `(0.014)` parenthetical standard errors underneath `0.085***` cleanly in 5 seconds.'
          ],
          mistakes: [
            'Including BOTH `Male_Dummy` AND `Female_Dummy` alongside an intercept (Dummy Variable Trap / perfect collinearity!).',
            'Assuming `R^2 = 0.25` makes a human social-science regression useless (real human behavior naturally contains huge noise!).'
          ],
          practicalGoals: [
            'Run a 2-predictor Multiple Regression in Excel/Jamovi interpreting slopes ceteris paribus.',
            'Convert a raw Wage dataset into `ln(Wage)` log-level form and interpret percentage returns.',
            'Annotate a real 3-column academic Economics regression table summarizing controls, significance, and OVB risks.'
          ],
          expectedOutputs: [
            'Multiple OLS Interpretation Sheet',
            'Log-Wage Return Model',
            'Annotated Empirical Paper Table'
          ],
          quizzes: [
            { q: 'In `Wage = 12000 + 2500*EduYears + 900*ExpYears`, what does `2500` mean cleanly?', opts: ['Each extra year of education associates with ₹2,500 higher monthly wage, holding Experience Years constant', 'Everyone starts at ₹2,500', 'Experience equals zero', 'Causal proof with no bias'], ans: 'A', exp: 'Multiple OLS slopes reflect partial associations holding included controls constant.', hint: 'Partial ceteris paribus slope.', lvl: 'Beginner' },
            { q: 'Why MUST you omit one reference category (include `Rural_Dummy`, NOT both `Rural` + `Urban` dummies alongside an Intercept)?', opts: ['Including all category dummies plus intercept creates perfect collinearity (Dummy Variable Trap)', 'Excel dislikes urban rows', 'Doubles R-squared', 'Deletes intercept'], ans: 'A', exp: 'If `Rural + Urban = 1` always, predictors become linearly dependent.', hint: 'Avoid dummy variable trap.', lvl: 'Beginner' },
            { q: 'In `ln(Income) = 9.5 + 0.07 * SchoolingYears`, roughly how much % income change corresponds to 1 extra year of schooling?', opts: ['+0.07%', '+7% approximately', '+₹9.5', '+70%'], ans: 'B', exp: 'In log-level form, `100 * beta` gives approximate percentage change per unit X.', hint: 'Multiply slope by 100 for %.', lvl: 'Beginner' },
            { q: 'Why can a social-science study predicting human earnings report `R^2 = 0.28` and still be deeply valuable and published?', opts: ['Human lives involve massive idiosyncratic variation; policy care focuses on unbiased `beta` treatment effects, not 99% prediction fit', 'R^2 never exceeds 0.30 anywhere', 'All regressions are guesses', 'Software rounds down'], ans: 'A', exp: 'Causal policy inference cares about unbiased slope identification rather than inflating R^2.', hint: 'Unbiased slope > high R^2.', lvl: 'Intermediate' },
            { q: 'If bright driven students both pursue longer Education AND earn higher Wages naturally regardless of degrees, omitting "Motivation/Ability" biases OLS return-to-schooling:', opts: ['Upward (overstating pure causal schooling benefit via positive Omitted Variable Bias)', 'Downward to zero', 'Makes slope negative', 'Zero impact'], ans: 'A', exp: 'Positive correlation with X and positive effect on Y creates upward OVB.', hint: 'Positive selection bias.', lvl: 'Intermediate' },
            { q: 'When reading `0.142***` with `(0.031)` beneath it in a journal table, how big is the t-statistic roughly?', opts: ['`0.142 / 0.031 ≈ 4.58` (highly significant since `|t| > 2`)', '`0.142 * 0.031`', '`0.031 / 0.142`', '0.111'], ans: 'A', exp: 'Estimate divided by standard error yields t-ratio (~4.6 -> p < 0.01).', hint: 'Coeff / SE = t-ratio.', lvl: 'Intermediate' },
            { q: 'Why do District/State "Fixed Effects" in panel regressions help control time-invariant regional bias?', opts: ['Absorb all unchanging geographic, cultural, and historical baseline differences across districts automatically', 'Freeze prices permanently', 'Delete state names', 'Remove standard errors'], ans: 'A', exp: 'Fixed effects compare within-district changes over time, purging static confounders.', hint: 'Control static regional traits.', lvl: 'Advanced' },
            { q: 'Why does regressing trending Ice Cream Sales over 1990–2025 against trending Smartphone Ownership yield `R^2 = 0.95`?', opts: ['Spurious Time-Trend Regression—both simply grew over time independently without any real relationship!', 'Smartphones sell ice cream', 'Excel broken', 'R^2 proves causality'], ans: 'A', exp: 'Trending non-stationary time series correlate spuriously unless detrended/differenced.', hint: 'Spurious common time trend.', lvl: 'Advanced' },
            { q: 'What is the purpose of checking Heteroskedasticity-Robust Standard Errors in cross-sectional economic surveys?', opts: ['Wage variance naturally widens among higher-income/educated groups; robust SEs keep p-values & confidence intervals valid', 'Makes slopes twice as big', 'Deletes rich households', 'Replaces OLS'], ans: 'A', exp: 'Robust (White) standard errors protect inference when error spread is non-constant.', hint: 'Valid SEs under unequal spread.', lvl: 'Advanced' }
          ]
        })
      ],
      psychology: [
        buildCompactCourse({
          id: 'ba_s4_psy_metrics',
          title: 'Psychological Measurement & Psychometrics (Optional)',
          category: 'Psychology Track',
          description: 'Master scale Reliability (Cronbach alpha), Validity types, standardized Z/T-scores & ethical psychological testing norms.',
          iconName: 'Brain',
          tools: ['Jamovi / SPSS Reliability Tools', 'APA Testing Standards'],
          whereUsed: ['Psychology Labs (Optional)', 'HR Psychometric Assessment', 'Clinical/Educational Research'],
          englishChannel: 'QuantPsych / Andy Field',
          hindiChannel: 'Psychology Hindi / Research Adda',
          searchTopic: 'Psychometrics Reliability Cronbach Alpha Construct Validity Psychology',
          lessonIds: ['ba_s4_pm1', 'ba_s4_pm2', 'ba_s4_pm3'],
          lessonTitles: [
            'Reliability vs Validity: Test-Retest, Inter-Rater & Cronbach’s Alpha',
            'Construct, Content & Criterion Validity in Behavioral Scales',
            'Norms, Standard Scores (Z-Scores, IQ/T-Scores) & Ethical Testing Rules'
          ],
          summaries: [
            'See why a consistently miscalibrated weighing scale is Reliable yet totally Invalid!',
            'Verify whether a scale truly measures its intended psychological construct rather than random reading ability.',
            'Convert raw test scores cleanly into population Z-scores and percentiles without mislabeling individuals.'
          ],
          concepts: [
            'A broken bathroom scale showing `+5 kg` consistently every morning has High Reliability (repeatable) and Zero Validity (inaccurate!)—psychological tests require BOTH.',
            'Cronbach’s Alpha (`>= 0.70`–`0.85`) tests internal consistency across multi-item Likert scales—while remembering an excessively high `0.97` often signals redundant reworded questions.',
            'Never diagnose or label anyone casually using unstandardized online quiz pop-ups lacking peer-reviewed Indian/local norms.'
          ],
          whyImportant: 'Exclusive elective for BA Psychology students building scientific rigor in behavioral measurement.',
          codeOrFormula: [
            'Z_Score = (Raw_Score - Population_Mean) / Population_SD\nT_Score = 50 + 10 * Z_Score',
            'Internal Consistency Check: Reverse-score negative items FIRST -> Compute Cronbach Alpha (Target ~0.70–0.90)',
            'Validity Triad: Content (domain coverage) + Construct (convergent/discriminant) + Criterion (predictive)'
          ],
          keyTerms: [
            ['Reliability', 'Consistency and repeatability of measurement scores across time, items, or raters.'],
            ['Validity', 'Degree to which evidence and theory support interpreting test scores for their intended construct.'],
            ['Cronbach’s Alpha', 'Internal consistency index assessing how closely a set of items hang together as a scale.'],
            ['Normative Z / T-Score', 'Expressing an individual raw score relative to a reference normative group mean and SD.']
          ],
          branches: [
            ['Reliability', ['Test-Retest Stability', 'Inter-Rater Agreement', 'Cronbach Alpha']],
            ['Validity Proof', ['Content Coverage', 'Convergent/Discrim', 'Predictive Criterion']],
            ['Score Scaling', ['Percentile Ranks', 'Z-Score Formula', 'T-Score (M=50,SD=10)']],
            ['Test Ethics', ['Cultural Norm Fit', 'No Pop Diagnosis', 'Confidential Reports']]
          ],
          realLife: [
            'Evaluating why a translated Western anxiety questionnaire needs cultural adaptation and local norms before screening Indian college students.',
            'Catching a broken negative alpha (`-0.35`) in Jamovi because Item #4 was forgotten in reverse scoring!',
            'Explaining to a parent clearly why a 68th percentile score sits comfortably above average rather than `"failing out of 100"`.'
          ],
          mistakes: [
            'Equating `"Cronbach Alpha = 0.85"` with proof of Validity (consistent items can still consistently measure the wrong thing!).',
            'Treating Percentile Rank `75th` as `"75% correct answers"`!'
          ],
          practicalGoals: [
            'Compute Cronbach’s Alpha on a 6-item scale (after reverse scoring negative items) in Excel/Jamovi.',
            'Convert 10 raw student behavioral scores into Z-scores, T-scores, and Percentile interpretations.',
            'Critique an unvalidated pop quiz vs an APA-standard psychometric instrument.'
          ],
          expectedOutputs: [
            'Reliability & Reverse-Score Check Sheet',
            'Z-Score & T-Score Conversion Table',
            'Psychometric Critique Memo'
          ],
          quizzes: [
            { q: 'If a digital clock consistently runs exactly 15 minutes fast every single day, it demonstrates:', opts: ['High Reliability (consistent) but Poor Validity (inaccurate true time)', 'High Validity, Zero Reliability', 'Zero Reliability and High Validity', 'Both high'], ans: 'A', exp: 'Repeatability without accuracy equals reliability without validity.', hint: 'Consistent yet inaccurate.', lvl: 'Beginner' },
            { q: 'If a student scores at the **84th Percentile** on a standardized aptitude norm, what does `84` mean?', opts: ['Got 84% of questions right', 'Scored equal to or higher than 84% of the normative reference group (~Z = +1.0)', 'Failed 16 tests', 'IQ = 84'], ans: 'B', exp: 'Percentiles denote relative standing within a reference group, not raw % correct.', hint: 'Relative norm standing.', lvl: 'Beginner' },
            { q: 'Why does forgetting to reverse-score negative items cause a crazy low or negative Cronbach’s Alpha?', opts: ['Opposite item directions cancel out positive inter-item covariance mathematically', 'Jamovi deletes variables', 'Alpha ignores Likert scales', 'Needs Z-scores first'], ans: 'A', exp: 'Positively keyed items correlate negatively with unreversed negative items.', hint: 'Conflicting item polarity.', lvl: 'Beginner' },
            { q: 'Can a psychological test achieve High Validity if its Reliability is near zero (random erratic scores)?', opts: ['No—random noisy scores cannot reliably measure any real construct (Reliability is a necessary floor for Validity)', 'Yes always', 'Only for personality', 'Only on Sundays'], ans: 'A', exp: 'Unreliable measurement caps maximum possible validity.', hint: 'Reliability bounds validity.', lvl: 'Intermediate' },
            { q: 'If `Mean = 40` and `SD = 8`, what is a raw score of `52` expressed as a T-Score (`50 + 10*Z`)?', opts: ['Z = +1.5 -> T-Score = 65', 'T = 52', 'T = 40', 'T = 12'], ans: 'A', exp: 'Z = (52 - 40)/8 = +1.5; T = 50 + 10(1.5) = 65.', hint: 'Compute Z first, then 50+10Z.', lvl: 'Intermediate' },
            { q: 'What does "Discriminant Validity" demonstrate for a new Stress Scale?', opts: ['Stress scores do NOT overly correlate identically with completely distinct constructs (like IQ or Height)', 'Test discriminates unfairly', 'Items are all identical', 'Alpha equals 1.0'], ans: 'A', exp: 'Construct validity requires converging with related traits while diverging from distinct ones.', hint: 'Distinct from unrelated traits.', lvl: 'Intermediate' },
            { q: 'Why does a Cronbach’s Alpha of `0.98` on a 10-item scale often signal a subtle design flaw rather than perfection?', opts: ['Likely indicates bloated redundant items asking the exact same phrasing 10 ways without covering construct breadth', 'Alpha > 0.90 is mathematically impossible', 'Means random noise', 'Software bug'], ans: 'A', exp: 'Extreme redundancy inflates alpha while narrowing real construct breadth.', hint: 'Item redundancy trap.', lvl: 'Advanced' },
            { q: 'Why is applying Western normative cutoffs directly to rural Indian clinical screening scores ethically risky?', opts: ['Cultural wording, language nuance, and baseline reference norms differ substantially—requiring local validation & norms', 'Numbers change continent', 'Excel stops converting', 'T-scores invert'], ans: 'A', exp: 'Cross-cultural fairness requires validated translation and local normative calibration.', hint: 'Cultural & normative fairness.', lvl: 'Advanced' },
            { q: 'When two trained clinical observers rate the same child video behaviors independently, which reliability metric checks agreement beyond chance?', opts: ['Cohen’s Kappa (Inter-Rater Reliability adjusting for chance agreement)', 'Mean age', 'Variance only', 'Standard error'], ans: 'A', exp: 'Cohen’s Kappa (or ICC for continuous ratings) quantifies true rater agreement.', hint: 'Chance-corrected rater agreement.', lvl: 'Advanced' }
          ]
        })
      ]
    }
  },
  {
    semesterNumber: 5,
    semesterLabel: 'Semester 5',
    subtitle: 'Specialization & Empirical Depth: Qualitative Research, Digital Media & SEO, Legal/Policy Drafting, Advanced Data & Electives',
    modules: [
      buildCompactCourse({
        id: 'deg_ba_y3_analysis',
        title: 'Qualitative Coding & Thematic Analysis',
        category: 'Research Methods',
        description: 'Transcode interviews systematically, build Thematic Codebooks (Braun & Clarke), avoid anecdotal bias & write rich findings.',
        iconName: 'TrendingUp',
        tools: ['Excel / Taguette (Free Open QDA)'],
        whereUsed: ['Sociology & Anthropology', 'UX Research', 'NGO Evaluations'],
        englishChannel: 'Delve / Grad Coach Qualitative',
        hindiChannel: 'Research Methodology Hindi / StudyIQ',
        searchTopic: 'Braun Clarke Thematic Analysis Qualitative Coding Tutorial',
        lessonIds: ['deg_ba_y3_an1', 'deg_ba_y3_an2', 'deg_ba_y3_an3'],
        lessonTitles: [
          'Open Coding & Inductive vs Deductive Codebooks (Braun & Clarke 6 Phases)',
          'Moving from Descriptive Codes to Analytical Themes Using Taguette / Excel',
          'Writing Compelling Qualitative Findings Without "He Said, She Said" Lists'
        ],
        summaries: [
          'Read transcripts closely to assign crisp open codes rather than jumping straight to pre-baked conclusions.',
          'Cluster related codes systematically into genuine analytical Themes capturing underlying meaning.',
          'Weave verbatim participant quotes inside interpretive prose rather than dumping unanalyzed transcripts.'
        ],
        concepts: [
          'A Theme in Braun & Clarke Thematic Analysis is NOT simply a topic bucket like `"Challenges"`—a real Theme states an insightful shared pattern (`"Invisible Digital Gatekeeping: How Shared Family Phones Limit Women’s Study Hours"`).',
          'Keep an explicit Codebook (`Code Name | Clear Definition | Inclusion/Exclusion Rule | Sample Quote`) so two coders stay consistent!',
          'Always distinguish Inductive coding (emerging ground-up from data) vs Deductive coding (applying an existing theoretical lens).'
        ],
        whyImportant: 'Mastery of rigorous Qualitative Analysis separates real researchers from casual opinion summarizers.',
        codeOrFormula: [
          'Braun & Clarke 6 Phases:\n1. Familiarize -> 2. Initial Codes -> 3. Search Themes -> 4. Review Themes -> 5. Define/Name -> 6. Write Narrative',
          'Codebook Entry:\n[Code: SHARED_DEVICE] | Rule: Mentions sharing phone with sibling/parent | Excludes: Own laptop issues',
          'Quote Sandwich: Analytical Claim -> Concise Quote ("...") -> Interpretive Link'
        ],
        keyTerms: [
          ['Thematic Analysis', 'Systematic 6-phase method identifying, organizing, and interpreting patterns of meaning across qualitative texts.'],
          ['Codebook', 'Shared reference dictionary defining exact code boundaries and example quotes for consistent coding.'],
          ['Inductive vs Deductive', 'Bottom-up data-driven coding vs top-down theory-driven framework coding.'],
          ['Negative Case Analysis', 'Deliberately hunting and explaining transcripts that contradict your emerging theme.']
        ],
        branches: [
          ['Transcript Prep', ['Verbatim Clean', 'Anonymize Names', 'Read Twice First']],
          ['Coding Craft', ['Line-by-Line Open', 'Codebook Rules', 'Inductive/Deductive']],
          ['Theme Synthesis', ['Group Codes -> Themes', 'Negative Case Check', 'Thematic Map']],
          ['Qualitative Prose', ['Quote Sandwich', 'Vivid Not Verbose', 'Audit Trail']]
        ],
        realLife: [
          'Coding 18 gig-worker interview transcripts inside free Taguette or Excel into 4 sharp analytical themes.',
          'Checking Negative Cases ("2 riders actually *preferred* flexible shifts despite instability") so findings stay balanced and nuanced.',
          'Weaving 2-sentence quotes seamlessly inside policy memos rather than pasting 12-line raw monologues.'
        ],
        mistakes: [
          'Listing your interview questions themselves (`"Answers to Question 3"`) and pretending those are analytical Themes!',
          'Pasting huge unedited 15-line block quotes back-to-back with zero analytical commentary.'
        ],
        practicalGoals: [
          'Perform open line-by-line coding on 2 sample short transcripts using an explicit 6-code Codebook.',
          'Cluster 12 open codes into 3 distinct analytical Themes with descriptive definitions + 1 Negative Case note.',
          'Write a polished 250-word Qualitative Findings section using the Quote Sandwich technique.'
        ],
        expectedOutputs: [
          'Defined 6-Code Qualitative Codebook',
          'Thematic Map & Negative Case Note',
          'Quote-Integrated Findings Draft'
        ],
        quizzes: [
          { q: 'In Braun & Clarke Thematic Analysis, why is `"Challenges Faced by Students"` a weak Theme name?', opts: ['It is just an empty topic label (usually the interview question itself) rather than stating the actual analytical pattern discovered', 'Word "Students" is banned', 'Too short', 'Themes need numbers'], ans: 'A', exp: 'Strong themes capture meaningful shared insights/patterns across participants, not question headers.', hint: 'Analytical insight > topic bucket.', lvl: 'Beginner' },
          { q: 'What is "Inductive Coding" in qualitative research?', opts: ['Developing codes organically bottom-up from the raw transcripts rather than forcing predetermined categories first', 'Using electrical coils', 'Only counting word counts', 'Deleting surprises'], ans: 'A', exp: 'Inductive analysis stays closely grounded in participant voices.', hint: 'Bottom-up from data.', lvl: 'Beginner' },
          { q: 'What is the "Quote Sandwich" rule when presenting participant quotes in a research paper?', opts: ['Introduce analytical point -> Insert crisp focused verbatim quote -> Explain explicitly how quote illustrates or extends the theme', 'Put 3 quotes in a row with no text', 'Use fake quotes', 'Translate to Latin'], ans: 'A', exp: 'Interpreting quotes ties empirical voice cleanly to research claims.', hint: 'Frame -> Quote -> Interpret.', lvl: 'Beginner' },
          { q: 'Why create a shared Qualitative Codebook BEFORE two teammates code 30 interviews separately?', opts: ['Ensures both coders apply each code boundary consistently (Inter-Coder Reliability) instead of inventing overlapping private meanings', 'Doubles file size', 'Replaces transcripts', 'Skips reading'], ans: 'A', exp: 'Clear inclusion/exclusion definitions prevent coding drift across teams.', hint: 'Shared boundary consistency.', lvl: 'Intermediate' },
          { q: 'What is "Negative Case Analysis" in qualitative fieldwork?', opts: ['Actively searching for and discussing participants whose experiences contradict your main emerging theme to refine nuance', 'Removing unhappy respondents', 'Counting negative integers', 'Closing interviews early'], ans: 'A', exp: 'Engaging exceptions strengthens qualitative trustworthiness and prevents oversimplification.', hint: 'Examine disconfirming exceptions.', lvl: 'Intermediate' },
          { q: 'Why read through ALL transcripts once before assigning your first formal codes (Phase 1 Familiarization)?', opts: ['Builds holistic grasp of tone, contradictions, and recurring ideas before locking premature narrow tags', 'Wastes 10 hours', 'Software requires waiting', 'Deletes typos'], ans: 'A', exp: 'Early immersion improves code precision dramatically.', hint: 'Holistic immersion before tagging.', lvl: 'Intermediate' },
          { q: 'Why prefer free open-source tools like Taguette (or structured Excel code sheets) over highlighting random colors in 20 Word files?', opts: ['Lets you click 1 code and export every matching tagged excerpt across all 20 participants instantly in seconds', 'Word lacks colors', 'Taguette translates languages', 'Deletes duplicates'], ans: 'A', exp: 'Retrieval by code across documents turns manual hunting into fast cross-case synthesis.', hint: 'Instant cross-transcript retrieval.', lvl: 'Advanced' },
          { q: 'Why avoid reporting fake statistical precision like `"66.7% of interviewees"` when your qualitative purposive sample is `n = 6`?', opts: ['Percentages imply misleading generalizable precision on tiny non-random samples; write `"4 of 6 participants described..."` transparently', '6 divided by 6 fails', 'Percentages look ugly', 'SPSS crashes'], ans: 'A', exp: 'Honest counts preserve qualitative transparency without false quantitative posturing.', hint: 'Avoid misleading % on tiny N.', lvl: 'Advanced' },
          { q: 'How do you establish an "Audit Trail" in qualitative thematic analysis?', opts: ['Keep raw anonymized transcripts, dated codebook versions, and thematic-map evolution notes showing how themes emerged transparently', 'Hide drafts', 'Destroy raw notes early', 'Use 1 word summary'], ans: 'A', exp: 'Documented analytic steps assure readers conclusions grew transparently from data.', hint: 'Traceable analytic evolution.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_ba_y3_digital',
        title: 'Digital Content Strategy, SEO & Portfolios',
        category: 'Digital Media',
        description: 'Build search-friendly digital writing (SEO intent, structure, meta titles), email newsletters & public creative portfolios.',
        iconName: 'Globe',
        tools: ['Google Search Console Basics', 'Notion / Portfolio Site'],
        whereUsed: ['Digital Publishing', 'Content Marketing', 'PR & Personal Branding'],
        englishChannel: 'Ahrefs Academy / Moz',
        hindiChannel: 'WsCube Tech SEO / Digital Pratik',
        searchTopic: 'SEO Content Writing Search Intent On Page Optimization Portfolio',
        lessonIds: ['deg_ba_y3_dig1', 'deg_ba_y3_dig2', 'deg_ba_y3_dig3'],
        lessonTitles: [
          'Search Intent & Helpful Content: Writing for Real Humans First, Google Second',
          'On-Page SEO Structure: Clean H1/H2s, Meta Descriptions, Links & Readability',
          'Building a Publishable BA Writing, Research & Media Portfolio'
        ],
        summaries: [
          'Understand Informational vs Comparison vs Transactional search intent instead of robotic keyword stuffing.',
          'Optimize headings, scannable formatting, internal links, and image alt-text cleanly.',
          'Host 4–6 strong writing/data samples cleanly on Notion, Medium, or Substack with clear navigation.'
        ],
        concepts: [
          'Old-school `"Keyword Stuffing"` (repeating `"best BA jobs"` 25 times in unnatural sentences) gets penalized by modern search engines—answer the reader’s exact **Search Intent** better and clearer than any competing page!',
          'Structure digital articles for skimmers: clear H2 subheadings every 200 words, bolded key phrases, short 3-line paragraphs, and descriptive link text.',
          'Show—don’t just tell—editorial ability with a clean 1-link Portfolio hosting 4 curated clips (Op-Ed, Data Explainer, Policy Brief, Book Review).'
        ],
        whyImportant: 'Equips BA students for fast-hiring digital publishing, SEO editorial, communications, and creator-economy roles.',
        codeOrFormula: [
          'On-Page Clean Checklist:\n1 Clear H1 | Descriptive Slug (/urban-bus-policy) | Meta Title < 60 chars | Alt Text on Visuals',
          'Descriptive Link Fix:\nBad: "Read more [here]" -> Good: "Read the [2025 RBI Financial Stability Report]"',
          'Portfolio Stack: 150-word Bio + 4 Curated Writing/Research Samples + Clear Contact Link'
        ],
        keyTerms: [
          ['Search Intent', 'The underlying goal behind a user query (learning a concept, comparing options, or buying).'],
          ['Meta Description', 'Concise ~150-character search snippet convincing searchers your page answers their exact question.'],
          ['Scannable Formatting', 'Descriptive H2s, short paragraphs, lists, and clear visual breaks helping web readers scan quickly.'],
          ['Curated Portfolio', 'Focused showcase of 4–6 best polished pieces tailored to target media/policy roles.']
        ],
        branches: [
          ['Search Intent', ['Informational Guide', 'No Keyword Stuffing', 'Answer Questions Fast']],
          ['Web Structure', ['H1 -> H2 Hierarchy', 'Descriptive URLs', 'Meaningful Links']],
          ['Analytics Basics', ['CTR & Impressions', 'Bounce vs Dwell', 'Update Evergreen']],
          ['Personal Brand', ['4–6 Best Samples', 'Notion/Substack Host', 'Readable Bio']]
        ],
        realLife: [
          'Ranking a clean student explainer on `"How to Read Union Budget BE vs RE"` on Page 1 via clear structure and intent match.',
          'Replacing generic `"Click here"` hyperlinks with descriptive anchor text helping both SEO and blind screen-reader users!',
          'Sending a single tidy Notion/Substack portfolio URL inside internship emails instead of attaching 5 chaotic Word `.docx` files.'
        ],
        mistakes: [
          'Stuffing target keywords awkwardly into every second line (reads spammy and triggers Google helpful-content drops).',
          'Linking `"Click here"` 10 times instead of naming the actual destination report.'
        ],
        practicalGoals: [
          'Outline a 700-word digital explainer article matched to real Informational Search Intent with clean H2s & meta tags.',
          'Audit and fix a sample messy blog draft on readability, descriptive anchor links, slug, and alt-text.',
          'Draft your 4-Piece Curated Portfolio Index + concise Bio ready to publish online.'
        ],
        expectedOutputs: [
          'Intent-Mapped SEO Article Blueprint',
          'On-Page SEO & Accessibility Audit Fix',
          '4-Sample BA Digital Portfolio Outline'
        ],
        quizzes: [
          { q: 'Why does Google’s modern ranking system penalize robotic "Keyword Stuffing" (`repeating exact phrases 25 times`)?', opts: ['Damages human readability; modern search prioritizes helpful comprehensive answers matching true Search Intent', 'Keywords cost money', 'HTML forbids repeating words', 'CSS hides keywords'], ans: 'A', exp: 'Modern search rewards natural clarity, depth, and real intent satisfaction.', hint: 'Human readability & intent first.', lvl: 'Beginner' },
          { q: 'Why is `[Read the NFHS-5 Literacy Summary]` far better hyperlink anchor text than `Click [here]`?', opts: ['Signals exact link topic to both search engines and screen-reader users navigating by link lists', 'Uses shorter words', 'Turns blue automatically', 'Requires no URL'], ans: 'A', exp: 'Descriptive anchor text improves both accessibility and SEO context.', hint: 'Accessibility + search context.', lvl: 'Beginner' },
          { q: 'What is the main purpose of an effective ~150-character Meta Description on an article?', opts: ['Summarizes value clearly in search snippets to earn higher qualified Click-Through Rate from humans', 'Directly boosts keyword rank #1 automatically', 'Hides headline', 'Replaces article body'], ans: 'A', exp: 'Compelling accurate meta snippets improve organic CTR cleanly.', hint: 'Search snippet persuasion.', lvl: 'Beginner' },
          { q: 'Why break long 1,200-word web articles with clear H2 subheadings and 3-line paragraphs rather than 25-line academic text blocks?', opts: ['Digital screen readers scan first before committing; clear visual structure sharply increases full-article completion', 'Long paragraphs crash Chrome', 'Academic books are banned online', 'H2s delete ads'], ans: 'A', exp: 'Scannable pacing matches real web reading habits without sacrificing depth.', hint: 'Screen scannability retention.', lvl: 'Intermediate' },
          { q: 'Which URL slug is cleanest and most durable for an article published in 2026?', opts: ['`/post?id=49182&cat=3`', '`/guide-union-budget-reading` (clean readable lowercase words, no fragile year unless year-specific)', '`/MY_ESSAY_FINAL_V2.DOCX`', '`/a/b/c/123`'], ans: 'B', exp: 'Short semantic evergreen slugs read clearly and survive yearly content refreshes.', hint: 'Clean descriptive evergreen slug.', lvl: 'Intermediate' },
          { q: 'Why add concise Image `alt` text (`"Bar chart showing rural vs urban enrolment 2015–2024"`) on web visuals?', opts: ['Describes visuals accurately to blind screen-reader users, slow-loading browsers, and image search', 'Changes image resolution', 'Adds border shadows', 'Compresses PNG'], ans: 'A', exp: 'Descriptive alt text serves accessibility first and search discoverability second.', hint: 'Visual accessibility description.', lvl: 'Intermediate' },
          { q: 'What makes a BA Writing Portfolio vastly easier for busy editors to evaluate than attaching 6 `.docx` files to an email?', opts: ['One clean public web link (Notion/Substack/site) organized with short context blurbs, diverse 4-piece range, and PDF/live views', 'Sending a 40MB ZIP folder', 'Uploading raw unedited homework', 'Password-locking everything'], ans: 'A', exp: 'Zero-friction 1-click curation signals digital professionalism immediately.', hint: 'Curated 1-click web showcase.', lvl: 'Advanced' },
          { q: 'Google Search Console shows 5,000 Impressions on your explainer yet only 0.4% CTR (clicks). What should you inspect and test first?', opts: ['Rewrite the Page Title and Meta Description to clarify value and match exact searcher curiosity better', 'Delete the website', 'Add 50 random links', 'Change font to Times New Roman'], ans: 'A', exp: 'High impressions + low CTR indicates search snippet title/description fails to attract clicks.', hint: 'Optimize snippet title/meta.', lvl: 'Advanced' },
          { q: 'Why periodically refresh ("Update Evergreen Guide") your top-performing policy/data explainers annually?', opts: ['Keeping figures, links, and dates fresh preserves reader trust and compounding search traffic over years', 'Deletes comments', 'Resets domain name', 'Hides old views'], ans: 'A', exp: 'Maintaining accuracy sustains both credibility and long-term evergreen reach.', hint: 'Compounding fresh value.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s5_policy_drafting',
        title: 'Legislative Analysis & Policy Drafting Lab',
        category: 'Policy & Governance',
        description: 'Read Bills & Government Notifications carefully, map Clause-by-Clause impacts & draft crisp consultation memos.',
        iconName: 'Scale',
        tools: ['PRS Bill Summaries', 'Clause Impact Matrix'],
        whereUsed: ['Think-Tanks', 'LAMP / Legislative Fellowships', 'Legal & Compliance Policy'],
        englishChannel: 'PRS Legislative Research / Law Insider',
        hindiChannel: 'Sansad TV / Finology Legal',
        searchTopic: 'How to Read Legislation Bills PRS India Policy Consultation Submission',
        lessonIds: ['ba_s5_pd1', 'ba_s5_pd2', 'ba_s5_pd3'],
        lessonTitles: [
          'Anatomy of a Parliamentary Bill: Statement of Objects, Definitions & Rules',
          'Clause-by-Clause Impact Matrix: Spotting Ambiguous "May" vs "Shall"',
          'Drafting Constructive Public Consultation Feedback on Draft Policies'
        ],
        summaries: [
          'Navigate real Bills cleanly—reading Definitions, Penalties, and Delegated Rulemaking powers instead of guesswork.',
          'Spot where vague discretionary wording ("appropriate government *may*") creates huge enforcement uncertainty.',
          'Write professional constructive public comments referencing exact Clause numbers and practical fixes.'
        ],
        concepts: [
          'In legal & policy texts, every word shifts power: `"The authority SHALL publish within 30 days"` creates a mandatory legal duty, whereas `"MAY publish as prescribed"` creates wide optional discretion!',
          'Always check **Section 2 (Definitions)** first—redefining one single word (`"Platform"` or `"Small Vendor"`) silently expands or excludes millions of people!',
          'Constructive policy submissions cite `"Clause 14(2)(b)"`, explain concrete real-world friction, and propose crisp alternate wording.'
        ],
        whyImportant: 'Direct prep for LAMP Fellowship, PRS/think-tank internships, public administration, and law/policy careers.',
        codeOrFormula: [
          'Drafting Signal Words:\n"SHALL" = Mandatory Duty | "MAY" = Discretion | "DEEMED" = Legal Fiction | "NOTWITHSTANDING" = Overrides Prior Clause',
          'Clause Impact Grid:\nClause # | Current Text | Affected Group | Practical Friction Risk | Proposed Alternative Text',
          'Public Comment Rule: Cite Exact Clause -> State Concrete Ground Risk -> Offer Actionable Redline!'
        ],
        keyTerms: [
          ['Delegated Legislation', 'Details left by Parliament inside a Bill for Ministries to fill later via "Rules & Notifications".'],
          ['`Shall` vs `May`', 'Binding mandatory statutory obligation (`shall`) vs discretionary permission (`may`).'],
          ['Non-Obstante Clause', 'Phrase like `"Notwithstanding anything contained..."` letting a specific clause override conflicting rules.'],
          ['Redline Amendment', 'Proposing exact strike-through/replacement legal text alongside policy critique.']
        ],
        branches: [
          ['Bill Structure', ['Objects & Reasons', 'Sec 2 Definitions', 'Rulemaking Powers']],
          ['Close Reading', ['Shall vs May', 'Broad Exceptions', 'Penalty Proportionality']],
          ['Impact Mapping', ['Who Gains/Bears Cost?', 'Compliance Burden', 'Appeal Safeguards']],
          ['Consultation', ['Cite Exact Clause', 'Evidence Grounding', 'Draft Redline Fix']]
        ],
        realLife: [
          'Spot-checking a Draft Municipal Vendor Policy and catching that Definition 2(d) excluded daily-wage cycle carts.',
          'Submitting crisp clause-referenced comments to a Ministry MyGov / Draft Rules public consultation.',
          'Tracking how an Act empowers Rules without strict legislative oversight.'
        ],
        mistakes: [
          'Commenting angrily `"This whole policy is terrible"` with zero Clause references or practical alternatives (gets ignored completely by drafting teams!).',
          'Skipping Section 2 Definitions and misreading everyday English meanings instead of statutory defined terms.'
        ],
        practicalGoals: [
          'Deconstruct 1 sample public Draft Rule/Bill summary mapping Definitions, Duties (`shall`), and Discretion (`may`).',
          'Complete a 4-row Clause-by-Clause Impact Matrix identifying affected groups & ambiguity.',
          'Draft a constructive 1-page Public Consultation Comment with 2 specific redline suggestions.'
        ],
        expectedOutputs: [
          'Bill Anatomy & Definitions Map',
          'Clause-by-Clause Impact Grid',
          'Constructive Clause-Cited Consultation Memo'
        ],
        quizzes: [
          { q: 'Why MUST policy readers carefully inspect Section 2 (Definitions) of a Draft Bill before reading operational clauses?', opts: ['Statutory definitions strictly control who and what is covered throughout the Act, often differing sharply from casual dictionary meanings', 'Definitions contain budget totals', 'Section 2 lists penalties', 'Optional intro'], ans: 'A', exp: 'Narrow or broad statutory definitions silently expand or restrict entire laws.', hint: 'Defined scope governs every clause.', lvl: 'Beginner' },
          { q: 'In statutory drafting, what crucial difference separates `"The Board SHALL disclose"` vs `"The Board MAY disclose"`?', opts: ['`SHALL` imposes a binding mandatory duty; `MAY` grants optional discretion', 'Both are identical', '`MAY` means strictly forbidden', '`SHALL` only applies next year'], ans: 'A', exp: 'Modal verb choice governs enforceability and citizen rights.', hint: 'Mandatory duty vs optional power.', lvl: 'Beginner' },
          { q: 'What makes a citizen or think-tank response to a Government Public Consultation Draft actually get read seriously by drafters?', opts: ['Citing exact Clause numbers, explaining real operational gaps with evidence, and proposing crisp practical redline wording', 'Submitting a 1-line slogan insult', 'Sending blank email', 'Ignoring clause numbers'], ans: 'A', exp: 'Specific clause-level alternatives let drafting officers integrate fixes directly.', hint: 'Specific clause + constructive fix.', lvl: 'Beginner' },
          { q: 'What risk arises when a short Act leaves core safeguards, fees, and appeal timelines entirely to future "Rules as may be prescribed" (Excessive Delegated Legislation)?', opts: ['Essential citizen protections lack Parliamentary debate and can shift unpredictably via executive notifications', 'Act prints faster', 'Courts ban all rules', 'Zero effect'], ans: 'A', exp: 'Core principles and safeguards belong in primary legislation rather than unconstrained delegation.', hint: 'Executive discretion without oversight.', lvl: 'Intermediate' },
          { q: 'When a clause begins `"Notwithstanding anything contained in Section 8..."`, how does it interact with Section 8?', opts: ['Overrides Section 8 whenever a conflict arises between the two provisions', 'Deletes Section 8 permanently from print', 'Requires following Section 8 first', 'Invalidates Act'], ans: 'A', exp: 'Non-obstante clauses carve out explicit prevailing exceptions.', hint: 'Prevailing override clause.', lvl: 'Intermediate' },
          { q: 'Why verify whether a Draft Regulation includes clear "Time-Bound Disposal + Independent Appeal Mechanism"?', opts: ['Without deadlines and appeal rights, even well-meaning citizen applications stall indefinitely at local desks', 'Appeals reduce paperwork only', 'Deadlines forbid digitization', 'Not relevant to governance'], ans: 'A', exp: 'Procedural justice hinges on predictable timelines and review recourse.', hint: 'Accountable grievance redress.', lvl: 'Intermediate' },
          { q: 'What is "Disproportionate Compliance Burden" when evaluating a new licensing rule affecting tiny corner shops alongside giant corporations?', opts: ['Identical complex audit filings crush small neighborhood businesses cleanly unless tiered thresholds exempt micro-enterprises', 'Big firms pay more tax', 'Shops cannot read rules', 'Everyone benefits equally'], ans: 'A', exp: 'Proportionality analysis spots hidden small-business squeeze early.', hint: 'Regressive SME burden.', lvl: 'Advanced' },
          { q: 'Why read the accompanying "Statement of Objects and Reasons" alongside operative clauses?', opts: ['Reveals official legislative problem statement so analysts can test whether the operative text actually solves—or overshoots—stated goals', 'Lists court judges', 'Provides GDP tables', 'Replaces definitions'], ans: 'A', exp: 'Testing means-to-stated-ends consistency exposes overbroad or ineffective drafting.', hint: 'Test means vs stated objective.', lvl: 'Advanced' },
          { q: 'What ethical safeguard matters when summarizing public legislative drafts for general media readers?', opts: ['Quote exact Bill status (Draft for consultation vs Introduced Bill vs Passed Act) so readers never mistake proposals for enforceable law', 'Report drafts as already passed law', 'Omit dates', 'Invent penalties'], ans: 'A', exp: 'Distinguishing consultation drafts from enacted Acts prevents widespread civic confusion.', hint: 'Draft vs Enacted Law accuracy.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s5_geo_mapping',
        title: 'Geographic Information & Civic Mapping (QGIS Intro)',
        category: 'Data & Mapping',
        description: 'Understand geospatial layers (points, lines, polygons), district mapping & spatial equity visualization with open QGIS/Datawrapper.',
        iconName: 'MapPin',
        tools: ['Datawrapper Maps / QGIS Intro'],
        whereUsed: ['Urban Planning', 'Climate & Rural Policy', 'Electoral & Census Analysis'],
        englishChannel: 'Ujaval Gandhi (Spatial Thoughts) / Datawrapper',
        hindiChannel: 'GIS India / StudyIQ Mapping',
        searchTopic: 'QGIS Basics Vector Shapefile Spatial Mapping Public Policy',
        lessonIds: ['ba_s5_gm1', 'ba_s5_gm2', 'ba_s5_gm3'],
        lessonTitles: [
          'Spatial Thinking: Points (Schools), Lines (Bus Routes) & Polygons (Wards)',
          'Joining Census CSV Tables to District GeoJSON / Boundary Maps Cleanly',
          'Mapping Service Gaps & Spatial Equity Without Projection/Color Mistakes'
        ],
        summaries: [
          'Organize spatial features cleanly into Points, Lines, and Polygons alongside Latitude/Longitude basics.',
          'Join district-level literacy/health CSV rows cleanly onto GeoJSON boundaries using matching LGD/Census codes.',
          'Expose spatial deserts ("Which wards sit >2km from any primary health center?") transparently.'
        ],
        concepts: [
          'Joining CSV stats to India District Maps by District Name alone fails constantly because one file writes `"Bengaluru Urban"` while another writes `"Bangalore"`—always join by standardized Census / LGD numeric codes whenever available!',
          'Spatial analysis unlocks invisible inequities: aggregate district averages look healthy, while ward-level mapping shows 4 outer settlements completely stranded from public clinics.',
          'Always verify Coordinate Reference Systems (`WGS84 EPSG:4326` Lat/Lon) before layering spatial datasets.'
        ],
        whyImportant: 'Spatial data skills supercharge Economics, Geography, Pol-Sci, Sociology, and Urban Policy careers.',
        codeOrFormula: [
          'Vector Types:\nPoint = Hospital/Bus Stop (x,y) | Line = Metro/Road | Polygon = District/Ward Boundary',
          'Clean Geo-Join Rule:\nJoin Map Polygon <-> Census CSV on LGD_Code / Census_Code (avoid spelling mismatches!)',
          'Spatial Question: Distance Buffer (e.g., 1km walk radius around metro stations) -> Unserved Population %'
        ],
        keyTerms: [
          ['Vector Layers', 'Geospatial shapes represented as Points, Lines, or Polygons linked to an attribute table.'],
          ['GeoJSON / Shapefile', 'Standard spatial boundary formats storing coordinates plus attribute columns.'],
          ['Attribute Join', 'Linking external CSV indicators onto boundary polygons using shared unique district/ward IDs.'],
          ['Spatial Buffer', 'Distance zone (e.g., 500m radius) drawn around transit stops or clinics to test service reach.']
        ],
        branches: [
          ['Spatial Core', ['Point/Line/Polygon', 'Lat/Lon WGS84', 'GeoJSON Intro']],
          ['Geo-Joins', ['Standard LGD Codes', 'Spot Spelling Bugs', 'Rate Normalization']],
          ['Equity Analysis', ['Service Deserts', 'Walk-Radius Buffers', 'Urban Heat/Flood']],
          ['Map Ethics', ['Clear Legend Scale', 'Boundary Attribution', 'Colorblind Ramps']]
        ],
        realLife: [
          'Mapping 20 municipal clinics across ward boundaries to highlight 3 peripheral slums needing mobile clinics.',
          'Fixing failed Datawrapper CSV district uploads caused by `"Gurgaon"` vs `"Gurugram"` mismatches cleanly.',
          'Using sequential blue-green ramps rather than jarring rainbow colors on thematic maps.'
        ],
        mistakes: [
          'Attempting CSV-to-map joins solely on inconsistent district spellings instead of clean standardized codes.',
          'Mapping raw totals onto irregular ward polygons (making huge rural wards look worse than tiny dense urban wards!).'
        ],
        practicalGoals: [
          'Classify 6 civic infrastructure examples cleanly into Point, Line, and Polygon layers.',
          'Standardize a sample 15-district CSV matching clean GeoJSON IDs/names with zero unmatched nulls.',
          'Design a clear Normalized District Equity Map (or spatial specification) documenting data vintage and breaks.'
        ],
        expectedOutputs: [
          'Spatial Layer Classification Plan',
          'Standardized Geo-Matched District CSV',
          'Spatial Equity Map & Method Note'
        ],
        quizzes: [
          { q: 'Why do GIS analysts match Census CSVs to District Maps using standardized LGD / Census Codes instead of district text names?', opts: ['Eliminates silent failed matches from spelling shifts like `"Allahabad/Prayagraj"` or `"Belgaum/Belagavi"`', 'Names cannot be stored in CSV', 'Codes color maps brighter', 'Saves 50% disk'], ans: 'A', exp: 'Unique persistent IDs guarantee accurate 1-to-1 boundary joins.', hint: 'Avoid spelling mismatches.', lvl: 'Beginner' },
          { q: 'In GIS vector mapping, how are Bus Routes, Bus Stops, and Municipal Wards represented respectively?', opts: ['Lines, Points, Polygons', 'Polygons, Lines, Points', 'Points, Polygons, Lines', 'All Points'], ans: 'A', exp: 'Routes = Lines, Stops = Points, Enclosed Areas = Polygons.', hint: '0D point, 1D line, 2D area.', lvl: 'Beginner' },
          { q: 'What spatial question can a 1-km "Buffer Zone" around public libraries answer cleanly?', opts: ['Which residential neighborhoods fall inside vs outside comfortable 15-minute walking access', 'Book ticket price', 'Library employee names', 'Electricity voltage'], ans: 'A', exp: 'Buffer proximity analysis reveals geographic coverage deserts cleanly.', hint: 'Proximity access coverage.', lvl: 'Beginner' },
          { q: 'Why avoid Rainbow color palettes (`Red -> Yellow -> Green -> Blue -> Purple`) on continuous Choropleth maps?', opts: ['Human eyes perceive arbitrary jumps between rainbow hues inaccurately; sequential light-to-dark ramps preserve true numeric order', 'Rainbow uses more ink', 'Monitors reject purple', 'Browsers crash'], ans: 'A', exp: 'Perceptually uniform sequential ramps accurately reflect low-to-high progression.', hint: 'Perceptual numeric ordering.', lvl: 'Intermediate' },
          { q: 'If two district CSV rows drop silently (`NULL`) during a QGIS/Datawrapper Attribute Join, what must you check first?', opts: ['Trailing spaces, uppercase/lowercase variance, or renamed historical district boundaries missing in the lookup key', 'Monitor resolution', 'Font family', 'Internet speed'], ans: 'A', exp: 'Always verify join completeness (`null_count == 0`) before coloring maps.', hint: 'Audit unmatched join rows.', lvl: 'Intermediate' },
          { q: 'What is the "Modifiable Areal Unit Problem (MAUP)" in civic mapping?', opts: ['Drawing ward/grid boundaries differently can change apparent spatial patterns or percentages even for identical households', 'Map printers jam', 'GPS batteries die', 'Colors invert'], ans: 'A', exp: 'Spatial aggregation results depend sensitively on boundary scale and zoning.', hint: 'Boundary-dependent aggregation.', lvl: 'Intermediate' },
          { q: 'When choosing classification breaks (Equal Interval vs Quantiles vs Natural Breaks) on a choropleth map, why check the data distribution histogram first?', opts: ['Skewed data under Equal Intervals dumps 90% of districts into 1 pale bucket hiding real variation', 'Histograms delete outliers', 'Breaks change coordinates', 'Only 2 colors exist'], ans: 'A', exp: 'Inspection prevents flattened meaningless single-color maps on skewed regional indicators.', hint: 'Match breaks to distribution skew.', lvl: 'Advanced' },
          { q: 'Why MUST public spatial datasets storing household survey coordinates jitter/blur GPS pins to ward centroid or grid before publishing?', opts: ['Exact GPS coordinates reveal individual respondents’ private homes—violating anonymity ethics even without names!', 'GPS crashes Excel', 'Pins look too big', 'Saves battery'], ans: 'A', exp: 'Spatial aggregation/masking protects household re-identification privacy.', hint: 'Geospatial privacy masking.', lvl: 'Advanced' },
          { q: 'What attribution check applies when publishing maps using official or OpenStreetMap boundaries?', opts: ['Verify official boundary accuracy requirements, credit OSM/Survey source, and explicitly document boundary year', 'Delete map copyright notice', 'Guess coordinates', 'Skip legend'], ans: 'A', exp: 'Proper geographic attribution and boundary-year clarity preserve legal and scholarly standards.', hint: 'Source + boundary year clarity.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s5_career_comms',
        title: 'Editorial Pitching, Interviews & Fellowship Prep',
        category: 'Career Readiness',
        description: 'Prepare winning applications for Think-Tanks, Fellowships (Gandhi/LAMP/TeachForIndia), Journalism & MA Programs.',
        iconName: 'Briefcase',
        tools: ['SOP / Pitch Templates', 'Mock Panel Rubrics'],
        whereUsed: ['Fellowship Applications', 'Editorial Freelancing', 'Campus Placements'],
        englishChannel: 'Poynter / Oxford Careers',
        hindiChannel: 'Drishti IAS / StudyIQ Careers',
        searchTopic: 'Statement of Purpose SOP Writing Fellowship Interview Journalism Pitch',
        lessonIds: ['ba_s5_cc1', 'ba_s5_cc2', 'ba_s5_cc3'],
        lessonTitles: [
          'How to Pitch Editors & Think-Tanks (3-Paragraph Article Pitch Formula)',
          'Writing Standout Statements of Purpose (SOPs) for Fellowships & MA Programs',
          'Handling Panel Interviews: Current Affairs Depth, Ethics & Composure'
        ],
        summaries: [
          'Pitch crisp timed story ideas (`Hook + Why Now + Why You`) instead of vague `"Can I write for you?"` emails.',
          'Write honest, concrete SOPs linking your past fieldwork/reading cleanly to clear future questions.',
          'Prepare structured, balanced perspectives on 5 current socio-economic issues without memorized robotic clichés.'
        ],
        concepts: [
          'Busy editors delete 90% of `"Sir I want to write articles"` pitches instantly—a winning 180-word Pitch leads with a specific Headline, 2 sentences on *Why Now / Exclusive Angle*, and 1 link to your portfolio!',
          'Great Fellowship SOPs skip childhood dreams (`"Since Class 5 I wanted to serve society..."`) and start right inside a specific turning-point field insight or research question.',
          'Balanced panel answers recognize genuine trade-offs rather than chanting one-sided slogans.'
        ],
        whyImportant: 'Guides Semester 5 students smoothly ahead of Semester 6 applications, fellowships, and media placements.',
        codeOrFormula: [
          '3-Paragraph Editor Pitch:\n1. Proposed Headline + Hook Angle -> 2. Reporting Plan & Sources -> 3. Why You + 2 Clip Links',
          'SOP Arc: Specific Concrete Trigger -> Actions & Skills Built -> Clear Program Fit -> Future Question',
          'Balanced Panel Answer: Core Stance + 2 Supporting Facts + Acknowledge 1 Counter-Tradeoff + Realistic Fix'
        ],
        keyTerms: [
          ['Story Pitch', 'Short proposal selling an editor a specific article angle—never just a broad topic.'],
          ['Statement of Purpose', 'Evidence-backed academic/fellowship essay connecting past initiative to clear program fit.'],
          ['Angle vs Topic', '`"Urban transport"` is a broad topic; `"Why women skip unlit feeder buses after 7 PM"` is a pitchable angle.'],
          ['Balanced Nuance', 'Articulating a clear reasoned view while fairly recognizing competing constraints.']
        ],
        branches: [
          ['Media Pitching', ['Angle Not Topic', 'Why Now Hook', '2 Clip Links']],
          ['SOP Craft', ['Cut Childhood Cliché', 'Concrete Field Proof', 'Specific Program Fit']],
          ['Current Affairs', ['Facts + History', 'Multi-Stakeholder View', 'Pragmatic Solutions']],
          ['Panel Poise', ['Calm Admitting Unknowns', 'Structured 60s Reply', 'Smart Closing Q']]
        ],
        realLife: [
          'Turning a vague `"Want to write on climate"` pitch into `"How 3 Pune housing societies cut summer water bills 25% via greywater retrofits"`.',
          'Rewriting a generic fellowship essay into a vivid 500-word SOP grounded in your Semester 4 civic fieldwork.',
          'Discussing Digital Public Infrastructure or Gig-Worker Welfare in a balanced 90-second panel response.'
        ],
        mistakes: [
          'Submitting identical generic `"I love your prestigious university"` SOPs where you forgot to change the university name!',
          'Writing broad topics (`"Mental health"` or `"Unemployment"`) instead of a specific reportable story angle.'
        ],
        practicalGoals: [
          'Write a crisp 180-word 3-paragraph Editorial/Magazine Pitch on an original specific angle.',
          'Draft the opening 250 words of a Fellowship/MA Statement of Purpose anchored in concrete work (zero childhood clichés).',
          'Prepare structured 3-point balanced briefings on 3 current Indian policy/social topics.'
        ],
        expectedOutputs: [
          '180-Word Editorial Pitch Email',
          'Concrete Evidence-Driven SOP Opening',
          '3-Topic Balanced Panel Briefing Sheet'
        ],
        quizzes: [
          { q: 'Which editorial pitch subject/idea is a concrete **Story Angle** rather than a vague broad **Topic**?', opts: ['"Indian Agriculture"', '"Why Small Tomato Farmers in Nashik Still Lose 30% Margin Despite Cold Storage Subsidies"', '"I want to write about youth"', '"Economy article idea"'], ans: 'B', exp: 'Specific tension, place, and mechanism create an immediately commissionable angle.', hint: 'Specific tension > broad noun.', lvl: 'Beginner' },
          { q: 'Why cut opening sentences like `"Since my childhood I have always been deeply passionate about helping society"` from Fellowship SOPs?', opts: ['Reviewers read hundreds of identical generic openings; start directly with a concrete experience, observation, or question', 'Childhood words are illegal', 'Saves 1 page only', 'PDFs delete intros'], ans: 'A', exp: 'Concrete specific openings signal maturity and distinguish your voice immediately.', hint: 'Skip generic warm-up clichés.', lvl: 'Beginner' },
          { q: 'Why keep a clean link to 2–3 published or portfolio writing samples directly inside a freelance pitch email?', opts: ['Proves immediately you can write clearly on deadline without forcing editors to reply asking for proof', 'Makes email longer', 'Replaces headline', 'Required by law'], ans: 'A', exp: 'Frictionless proof of craft boosts cold-pitch reply rates sharply.', hint: 'Frictionless proof of craft.', lvl: 'Beginner' },
          { q: 'When tailoring an SOP to two different Masters/Fellowship programs, what paragraph MUST be customized genuinely for each?', opts: ['Why THAT specific curriculum, faculty/field track, and cohort uniquely fit your concrete research goals', 'Your date of birth', 'Your school grades', 'Your email signature'], ans: 'A', exp: 'Specific program-fit research proves genuine intent rather than bulk spam.', hint: 'Genuine tailored program fit.', lvl: 'Intermediate' },
          { q: 'In a Fellowship interview panel, why is acknowledging 1 genuine trade-off in your own policy opinion a strength rather than weakness?', opts: ['Signals mature real-world thinking capable of weighing complex competing constraints rather than dogmatic slogans', 'Shows confusion', 'Forces panel to agree', 'Shortens interview'], ans: 'A', exp: 'Nuanced reasoning builds huge intellectual credibility with selection committees.', hint: 'Balanced critical maturity.', lvl: 'Intermediate' },
          { q: 'When pitching a sensitive community feature story, why tell the editor WHO you plan to interview and what primary docs you’ll check?', opts: ['Demonstrates reporting feasibility and rigor so editors trust you can actually deliver the story cleanly', 'Gives away secret contacts', 'Fills 2 pages', 'Skips editing'], ans: 'A', exp: 'Concrete reporting plans de-risk commissioning new writers.', hint: 'Prove execution feasibility.', lvl: 'Intermediate' },
          { q: 'If you realize mid-SOP draft that you listed 9 unrelated college clubs, how should you edit for maximum impact?', opts: ['Keep only the 2–3 deep initiatives tying logically into a unified intellectual arc, cutting scattered fluff', 'Add 5 more clubs', 'Shrink margins to 0.3"', 'Bold every club name'], ans: 'A', exp: 'Coherent narrative depth beats a scattered laundry list.', hint: 'Cohesive thematic arc.', lvl: 'Advanced' },
          { q: 'What happens when an interview candidate tries to bluff an unknown factual question in a UPSC/think-tank panel?', opts: ['Veteran panelists spot bluffing in 5 seconds and lose trust—saying `"I am not certain of that exact figure..."` preserves integrity', 'Panel ignores it', 'Always earns bonus points', 'Changes topic smoothly'], ans: 'A', exp: 'Composed honesty outperforms transparent bluffing consistently.', hint: 'Integrity under scrutiny.', lvl: 'Advanced' },
          { q: 'Why track submitted pitches, fellowship deadlines, and referee reminder dates cleanly in a Tracker Sheet?', opts: ['Prevents missed recommendation letters and lets you politely follow up on unanswered pitches after 7–10 business days', 'Replaces resume', 'Hides rejections', 'Faster writing'], ans: 'A', exp: 'Structured follow-up discipline turns cold outreach into real opportunities.', hint: 'Consistent application ops.', lvl: 'Advanced' }
        ]
      })
    ],
    branchModules: {
      economics: [
        buildCompactCourse({
          id: 'ba_s5_macro_data',
          title: 'Macroeconomic Indicators & Monetary Policy Lab',
          category: 'Economics Track',
          description: 'Track RBI repo rate cycles, CPI Core vs Headline inflation, Balance of Payments & GDP real growth cleanly.',
          iconName: 'TrendingUp',
          tools: ['RBI DBIE Portal', 'Excel/Sheets'],
          whereUsed: ['Economic Research', 'Banking & Markets', 'Policy Consulting'],
          englishChannel: 'Marginal Revolution Univ / Economist',
          hindiChannel: 'Mrunal Economy / StudyIQ',
          searchTopic: 'RBI Monetary Policy CPI Inflation GDP Deflator BoP India Economy',
          lessonIds: ['ba_s5_mc1', 'ba_s5_mc2', 'ba_s5_mc3'],
          lessonTitles: [
            'Headline vs Core CPI Inflation & RBI Repo Rate Transmission',
            'GDP Growth: Real vs Nominal, GVA Sector Shares & Base-Year Revisions',
            'External Sector: Current Account Deficit (CAD), FX Reserves & Rupee Moves'
          ],
          summaries: [
            'Track why RBI watches Core Inflation (excluding volatile food/fuel) alongside Headline CPI.',
            'Understand GVA vs GDP (`GVA + Net Indirect Taxes`) and why quarterly YoY bases swing headlines.',
            'Connect Trade Deficit, IT Services Exports, Remittances, and RBI FX intervention cleanly.'
          ],
          concepts: [
            'Tomatoes spiking 200% for 4 weeks pushes Headline CPI sharply, while Core CPI strips volatile food & energy to test whether underlying persistent inflation is heating up!',
            'A massive Q1 rebound (+20%) right after a pandemic crash (-23%) mostly reflects a **Base Effect**, not an extra boom—always check 2-year / pre-shock levels!',
            'India routinely runs a Merchandise Trade Deficit (oil/electronics imports) cushioned heavily by a massive Services Export & Remittance surplus.'
          ],
          whyImportant: 'Gives Economics specialists fluency reading live RBI MPC minutes and macro indicators.',
          codeOrFormula: [
            'GDP = GVA_at_Basic_Prices + Product_Taxes - Product_Subsidies',
            'Real_Growth_% ≈ Nominal_Growth_% - GDP_Deflator_Inflation_%',
            'BoP Identity: Current_Account + Capital/Financial_Account + Reserve_Change = 0'
          ],
          keyTerms: [
            ['Headline vs Core CPI', 'Full consumer basket inflation vs stripped index excluding volatile food and fuel items.'],
            ['Repo Rate', 'Policy rate at which RBI lends short-term funds to banks, anchoring broader loan/deposit rates.'],
            ['Base Effect', 'Distorted YoY percentage jumps caused by an unusually low or high comparison figure 12 months prior.'],
            ['Current Account', 'Net balance of goods trade, services trade, primary income, and diaspora remittances.']
          ],
          branches: [
            ['Inflation & RBI', ['Headline vs Core', 'MPC 4% ±2 Band', 'Policy Transmission']],
            ['Output & Growth', ['GVA vs GDP', 'Real vs Nominal', 'Base Effect Trap']],
            ['External Sector', ['Goods vs Services', 'CAD % GDP', 'FX Reserves Buffer']],
            ['Data Lab', ['RBI DBIE CSVs', 'YoY vs MoM SA', 'Macro Briefing']]
          ],
          realLife: [
            'Explaining why RBI paused Repo Rate cuts even when Headline CPI dipped briefly due to stubborn vegetable volatility risks.',
            'Computing India’s Services Export cushion offsetting crude oil import shocks inside RBI quarterly BoP tables.',
            'Checking Month-on-Month momentum alongside YoY figures to avoid Base Effect illusion.'
          ],
          mistakes: [
            'Confusing `"Inflation fell from 7% to 5%"` with `"Prices went down!"` (prices are still rising 5% faster—Disinflation ≠ Deflation!).',
            'Equating Merchandise Trade Deficit directly with total Current Account Deficit while forgetting IT Services & Remittances!'
          ],
          practicalGoals: [
            'Plot 24 months of Headline vs Core CPI alongside RBI Repo Rate changes in Sheets.',
            'Decompose a sample Indian quarterly GDP release into GVA Agriculture/Industry/Services shares.',
            'Write a 200-word Monetary Policy Committee (MPC) Watcher Note based on real macro series.'
          ],
          expectedOutputs: [
            'CPI vs Repo Rate Tracker',
            'Quarterly GVA Decomposition Table',
            '200-Word RBI MPC Policy Brief'
          ],
          quizzes: [
            { q: 'If annual CPI inflation falls from 7% last month to 5% this month, what happened to grocery & overall prices?', opts: ['Prices dropped 2% below last year', 'Prices are still rising 5% YoY, just at a slower pace (Disinflation, NOT Deflation!)', 'Prices froze completely', 'GDP turned negative'], ans: 'B', exp: 'Positive inflation falling from 7% to 5% means prices still grow, merely slower.', hint: 'Disinflation != falling price level.', lvl: 'Beginner' },
            { q: 'Why do central banks closely watch Core CPI alongside Headline CPI?', opts: ['Stripping volatile vegetable/fuel spikes reveals persistent underlying demand-driven inflation pressure', 'Core excludes housing', 'Headline uses fake prices', 'RBI sets vegetable prices'], ans: 'A', exp: 'Monetary policy acts slowly over 3–6 quarters and cannot cool temporary monsoon crop shocks.', hint: 'Filter transient food/fuel noise.', lvl: 'Beginner' },
            { q: 'How does India finance/narrow a large Merchandise Goods Trade Deficit without perpetual crisis?', opts: ['Strong Net Services Exports (IT/GCC) + steady Diaspora Remittances + Capital inflows', 'Printing gold', 'Banning imports entirely', 'Closing banks'], ans: 'A', exp: 'Invisibles (services + remittances) cushion merchandise deficits substantially in India’s BoP.', hint: 'Services & remittances cushion.', lvl: 'Beginner' },
            { q: 'What is the arithmetic bridge between GVA (Gross Value Added) and GDP at market prices?', opts: ['`GDP = GVA + Net Product Taxes (Taxes minus Subsidies)`', '`GDP = GVA - Exports`', '`GDP = GVA * Inflation`', 'Both identical'], ans: 'A', exp: 'GDP adds net indirect taxes on products to producer-price GVA.', hint: 'Producer GVA + net product taxes.', lvl: 'Intermediate' },
            { q: 'Why can a sudden `"18% YoY GDP surge"` in one quarter mislead analysts if the prior year same quarter had suffered a `-15%` lockdown crash?', opts: ['Base Effect math bounces off a depressed denominator even if absolute economic level barely recovered to pre-crash output', 'Lockdowns double output', 'Formula broke', 'Nominal prices dropped'], ans: 'A', exp: 'Checking multi-year cumulative level avoids Base Effect distortion.', hint: 'Depressed prior-year denominator.', lvl: 'Intermediate' },
            { q: 'When RBI raises the Repo Rate by +50 bps, how does it cool overheating inflation?', opts: ['Raises bank funding costs -> higher loan EMIs & deposit rates -> moderates excess credit demand over several quarters', 'Lowers GST immediately', 'Cuts electricity rates', 'Prints cash'], ans: 'A', exp: 'Interest rate transmission slows credit-financed consumption and anchors inflation expectations.', hint: 'Cost-of-credit transmission.', lvl: 'Intermediate' },
            { q: 'Why measure Current Account Deficit (CAD) as `% of GDP` alongside short-term external debt vs Foreign Exchange Reserves?', opts: ['Tests external shock resilience (import-cover months & rollover coverage) relative to economic size', 'Reserves never change', 'CAD must equal zero always', 'Rupees fixed forever'], ans: 'A', exp: 'Sustainable external financing depends on GDP scale and FX reserve buffers.', hint: 'External resilience ratios.', lvl: 'Advanced' },
            { q: 'If Nominal GDP grew 11% while Real GDP grew 7%, roughly what was overall economy-wide GDP Deflator inflation?', opts: ['~4%', '~18%', '~77%', '~1.5%'], ans: 'A', exp: 'Nominal growth ≈ Real growth + Deflator inflation (`11% - 7% = 4%`).', hint: 'Nominal minus Real growth.', lvl: 'Advanced' },
            { q: 'Why might bank lending rates take 2–3 quarters to reflect an RBI Repo cut fully ("Transmission Lag")?', opts: ['Existing fixed-term deposits stay locked at older higher interest rates while banks manage Asset-Liability spreads', 'Banks ignore RBI rules', 'Computers run quarterly', 'Cash vanishes'], ans: 'A', exp: 'Deposit repricing lags slow immediate pass-through into marginal lending costs.', hint: 'Sticky deposit funding costs.', lvl: 'Advanced' }
          ]
        })
      ],
      psychology: [
        buildCompactCourse({
          id: 'ba_s5_psy_exp',
          title: 'Experimental Psychology & APA Reporting (Optional)',
          category: 'Psychology Track',
          description: 'Design between- vs within-subjects experiments, control demand characteristics & report behavioral findings cleanly.',
          iconName: 'Brain',
          tools: ['Jamovi / PsyToolkit Intro', 'APA 7th Methods Template'],
          whereUsed: ['Psychology Labs (Optional)', 'Behavioral Science', 'Cognitive/UX Research'],
          englishChannel: 'CrashCourse Psychology / Andy Field',
          hindiChannel: 'Psychology Hindi / Research Adda',
          searchTopic: 'Experimental Design Random Assignment Counterbalancing APA Lab Report',
          lessonIds: ['ba_s5_pe1', 'ba_s5_pe2', 'ba_s5_pe3'],
          lessonTitles: [
            'True Experiments vs Quasi-Experiments: Random Assignment & IV/DV Control',
            'Within-Subjects Counterbalancing & Controlling Demand Characteristics',
            'Writing Clean APA 7th Lab Reports (Methods, Results, Ethics & Limitations)'
          ],
          summaries: [
            'Isolate cause-and-effect cleanly using random assignment, manipulated Independent Variables, and blinded protocols.',
            'Defeat order/practice fatigue effects in repeated-measures studies using Latin-Square counterbalancing.',
            'Structure replicable APA Methods, transparent Descriptive + Test tables, and honest Confound Limitations.'
          ],
          concepts: [
            'Correlation surveys tell us sleepy students score lower—an Experiment randomly assigns Condition A (8h sleep) vs Condition B (5h sleep) so pre-existing study habits cancel out equally between groups!',
            'If every participant tests Easy Task first and Hard Task second, fatigue ruins results—Counterbalancing flips task order for half the participants!',
            'Single/Double-Blinding keeps participants and experimenters unaware of condition assignment so subtle body-language cues don’t create Demand Characteristics.'
          ],
          whyImportant: 'Core experimental laboratory rigor exclusively tailored for BA Psychology learners.',
          codeOrFormula: [
            'Random Assignment -> Equalizes Unknown Confounders Across Control & Experimental Groups',
            'Counterbalancing (AB / BA): Group 1 runs Task A -> Task B | Group 2 runs Task B -> Task A',
            'APA Lab Sections: Abstract -> Intro/Hypothesis -> Method (Participants/Materials/Procedure) -> Results -> Discussion'
          ],
          keyTerms: [
            ['Random Assignment', 'Assigning enrolled participants by chance to conditions so baseline differences balance probabilistically.'],
            ['Counterbalancing', 'Varying condition/task presentation order across participants to cancel fatigue or practice effects.'],
            ['Demand Characteristics', 'Subtle study cues tipping participants off to the hypothesis, causing artificial compliance.'],
            ['Debriefing', 'Post-session ethical explanation clarifying true study purpose and answering participant questions warmly.']
          ],
          branches: [
            ['Causal Control', ['Random Assignment', 'Manipulate IV', 'Quasi vs True Exp']],
            ['Repeated Measures', ['Practice/Fatigue', 'AB/BA Counterbalance', 'Washout Intervals']],
            ['Bias Guards', ['Blinding Protocols', 'Cover Story / Deception', 'Manipulation Check']],
            ['APA Reporting', ['Replicable Method', 'Exact p & Effect Size', 'Ethics & Debrief']]
          ],
          realLife: [
            'Using AB/BA counterbalancing when testing whether background noise impairs reading speed in 30 student volunteers.',
            'Spotting why letting students *choose* the Meditation vs Control group breaks causal claims (self-selection bias!).',
            'Conducting a warm respectful Debriefing session explaining experiment goals once data collection finishes.'
          ],
          mistakes: [
            'Confusing Random *Sampling* (who enters the study) with Random *Assignment* (who enters Treatment vs Control!).',
            'Running all participants through Condition A before Condition B without counterbalancing practice/boredom.'
          ],
          practicalGoals: [
            'Design a counterbalanced 2-condition behavioral experiment controlling 3 key confounders cleanly.',
            'Distinguish Random Sampling vs Random Assignment across 4 realistic study scenarios.',
            'Draft a replicable APA 7th Method & Debriefing protocol section.'
          ],
          expectedOutputs: [
            'Counterbalanced Experimental Design Spec',
            'Confound & Bias Control Matrix',
            'APA 7th Method & Ethics Protocol'
          ],
          quizzes: [
            { q: 'What is the crucial causal function of **Random Assignment** inside an experiment?', opts: ['Distributes pre-existing participant traits (motivation, baseline stress, sleep) evenly across treatment and control groups', 'Picks people randomly from India census', 'Replaces consent', 'Doubles sample size'], ans: 'A', exp: 'Random assignment neutralizes baseline confounding between comparison groups.', hint: 'Equalize baseline confounders.', lvl: 'Beginner' },
            { q: 'Why apply **AB / BA Counterbalancing** when every participant completes both Silence and Music memory trials?', opts: ['Cancels progressive practice learning or mental fatigue effects across trial order', 'Deletes half the participants', 'Makes music louder', 'Replaces control'], ans: 'A', exp: 'Flipping condition sequence distributes order effects evenly.', hint: 'Cancel order & fatigue bias.', lvl: 'Beginner' },
            { q: 'What happens ethically immediately after finishing an experiment that used mild temporary cover-story framing?', opts: ['Full respectful **Debriefing** explaining true purpose, thanking participants, and offering right to withdraw data', 'Hide forever', 'Publish names online', 'Charge fee'], ans: 'A', exp: 'APA ethics require timely transparent debriefing following any benign deception.', hint: 'Transparent post-study debrief.', lvl: 'Beginner' },
            { q: 'Why is letting volunteers *pick* whether they join the Mindfulness group vs Waitlist Control a Quasi-Experiment rather than True Experiment?', opts: ['Self-selection leaves systematic baseline differences (more motivated volunteers in treatment) rather than random assignment', 'Waitlists use spreadsheets', 'Mindfulness has no IV', 'Sample < 100'], ans: 'A', exp: 'Without random assignment, self-selection confounds outcomes.', hint: 'Self-selection confound.', lvl: 'Intermediate' },
            { q: 'How does **Experimenter Blinding** protect behavioral reaction-time or rating trials?', opts: ['Prevents researchers from unconsciously smiling, slowing timers, or scoring generously for the treatment group', 'Turns off room lights', 'Hides instructions', 'Deletes outliers'], ans: 'A', exp: 'Double-blinding blocks subtle expectancy biases from experimenter and participant alike.', hint: 'Block experimenter expectancy bias.', lvl: 'Intermediate' },
            { q: 'What is a "Manipulation Check" inside a mood or framing experiment?', opts: ['Quick verification confirming the experimental stimulus actually induced the intended state (e.g., higher urgency)', 'Checking if mouse works', 'Testing SPSS install', 'Removing negative scores'], ans: 'A', exp: 'Verifying manipulation efficacy prevents misinterpreting failed treatments.', hint: 'Verify IV manipulation worked.', lvl: 'Intermediate' },
            { q: 'Compare Random *Sampling* vs Random *Assignment*: if 60 Psychology undergrads are randomly assigned to Group A/B, which validity is strong vs limited?', opts: ['Strong Internal Validity (causal effect inside sample), limited External Validity (generalizing beyond undergrads)', 'Strong External, zero Internal', 'Both zero', 'Both 100%'], ans: 'A', exp: 'Assignment secures causal internal validity; sampling breadth governs external generalization.', hint: 'Internal causal vs External general.', lvl: 'Advanced' },
            { q: 'When testing a visual cue intervention, why avoid telling participants `"We hypothesize red warnings speed reactions"` upfront?', opts: ['Triggers Demand Characteristics where eager participants alter behavior intentionally to confirm or resist the guess', 'Red takes too long', 'Participants ignore English', 'Ethics bans red'], ans: 'A', exp: 'Masking specific hypotheses preserves natural unselfconscious behavior.', hint: 'Prevent hypothesis-guessing bias.', lvl: 'Advanced' },
            { q: 'What ethical safeguard makes reporting exact Exclusion Rules (e.g., excluding failed attention checks) BEFORE seeing final p-values mandatory?', opts: ['Prevents post-hoc cherry-picking of outliers just to nudge `p = 0.06` down to `p = 0.04`', 'Makes dataset bigger', 'Hides attrition', 'Speeds Jamovi'], ans: 'A', exp: 'Pre-specifying exclusion rules safeguards scientific honesty against p-hacking.', hint: 'Pre-registered clean exclusions.', lvl: 'Advanced' }
          ]
        })
      ]
    }
  },
  {
    semesterNumber: 6,
    semesterLabel: 'Semester 6',
    subtitle: 'Capstone & Launch: Research Dissertation Portfolio, Public Policy / Media Capstone, Career Interviews, Digital Archive & Specialization Track',
    modules: [
      buildCompactCourse({
        id: 'ba_s6_capstone',
        title: 'BA Research Dissertation & Capstone Studio',
        category: 'Capstone Project',
        description: 'Execute an original end-to-end BA thesis/capstone: Research Question -> Literature Gap -> Field/Data Analysis -> Viva.',
        iconName: 'Award',
        tools: ['Zotero + Docs + Sheets/SPSS'],
        whereUsed: ['Final Year Dissertation', 'MA / Fellowship Applications', 'Think-Tank Writing Samples'],
        englishChannel: 'Grad Coach Dissertation Series / Andy Stapleton',
        hindiChannel: 'Research Methodology Hindi / StudyIQ',
        searchTopic: 'Undergraduate Dissertation Thesis Writing Viva Defense Guide',
        lessonIds: ['ba_s6_cp1', 'ba_s6_cp2', 'ba_s6_cp3'],
        lessonTitles: [
          'Scoping an Achievable Thesis Question & Building Your Chapter Outline',
          'Drafting Cohesive Methods, Evidence Chapters & Honest Limitations',
          'Polishing Final Dissertation Binder & Acing Your Oral Viva Defense'
        ],
        summaries: [
          'Pick a tightly bounded doable question (1 ward, 1 decade, 2 newspapers) rather than a 500-page PhD topic.',
          'Connect Literature Gap -> Methods -> Findings -> Limitations seamlessly across consistent chapters.',
          'Present 5 crisp thesis slides and defend methodological choices calmly during Viva Voce.'
        ],
        concepts: [
          'Most BA dissertations stall because students pick impossible planetary questions (`"Impact of Globalization on Indian Culture"`); great undergrad theses scope cleanly (`"Shift in Youth Gig-Work Participation Across 2 Wards in Pune, 2020–2025"`).',
          'Including an honest **Limitations** subsection ("Small convenience sample `n=45`; findings reflect urban campus youth") earns marks for scholarly maturity—hiding flaws loses them!',
          'Viva panels ask 3 predictable questions: Why this topic? Why this method/sample? What surprised you most or would you improve next?'
        ],
        whyImportant: 'Turns final-semester thesis requirements into a polished writing & research sample you can send to employers and top universities.',
        codeOrFormula: [
          'Achievable Thesis Scope:\nNarrow Geography + Clear Time Window + Manageable Source/Sample Set',
          'Golden Thread Check:\nResearch Question == Method Tested == Chapters Discussed == Conclusion Answered!',
          'Viva 3-Minute Deck: Why It Matters -> Research Gap -> Method -> Top 2 Findings -> Limitation & Next Step'
        ],
        keyTerms: [
          ['Research Gap', 'Specific unanswered tension or under-studied local context motivating your thesis inquiry.'],
          ['Golden Thread', 'Keeping exact research questions aligned tightly across Intro, Literature, Method, Findings, and Conclusion.'],
          ['Scope Bounding', 'Setting realistic time, location, and sample borders so you finish deeply rather than drowning.'],
          ['Viva Voce', 'Oral thesis examination testing genuine ownership, critical thinking, and honest defense of limits.']
        ],
        branches: [
          ['Tight Scoping', ['Local/Focused Bounds', 'Doable Data Plan', 'Clear Gap']],
          ['Chapter Architecture', ['Golden Thread Align', 'Synthesized Lit Review', 'Replicable Method']],
          ['Honest Rigour', ['Transparent Limits', 'Ethical Consent Note', 'Verified Citations']],
          ['Viva Defense', ['3-Min Overview', 'Own Top Decisions', 'Calm Q&A']]
        ],
        realLife: [
          'Narrowing `"Women in Indian Cinema"` down to `"Portrayal of Working Women in 6 Post-2018 Hindi Streaming Dramas"` and finishing deeply with sharp thematic coding.',
          'Repurposing your 30-page BA dissertation cleanly into a crisp 10-page MA Admission Writing Sample.',
          'Handling `"Why only 35 interviews?"` in Viva calmly by discussing saturation and time-bounded depth.'
        ],
        mistakes: [
          'Leaving Bibliography formatting and Table of Contents checks for 11 PM the night before binding.',
          'Changing your research question halfway through Chapter 4 without updating Chapter 1 Intro and Conclusion!'
        ],
        practicalGoals: [
          'Narrow a broad BA interest into a tight, bounded Dissertation Proposal with 1-sentence Golden Thread.',
          'Draft a Chapter Alignment Audit ensuring Literature, Methods, Findings, and Limitations match 100%.',
          'Prepare a 5-slide Viva Defense summary + answers to the 5 toughest expected panel questions.'
        ],
        expectedOutputs: [
          'Bounded BA Thesis Proposal Spec',
          'Chapter Golden-Thread Audit Matrix',
          '5-Slide Viva Defense Pack'
        ],
        quizzes: [
          { q: 'Why do experienced advisors tell BA seniors to narrow massive thesis topics down to a specific city, timeframe, or small set of texts?', opts: ['Tight scope lets you execute deep original primary evidence and finish strongly on time rather than skimming superficially', 'Books forbid >20 pages', 'Google Scholar hides broad topics', 'Shorter titles save ink'], ans: 'A', exp: 'Focused boundaries unlock genuine depth and empirical rigor.', hint: 'Depth via tight bounding.', lvl: 'Beginner' },
          { q: 'What is the "Golden Thread" in a strong dissertation?', opts: ['Exact alignment tying Intro research question -> Literature gap -> Methods -> Findings -> Conclusion consistently', 'Gold cover printing', 'Using 10 colors', 'Citing 100 random books'], ans: 'A', exp: 'Every chapter must visibly advance the exact central question.', hint: 'End-to-end thesis alignment.', lvl: 'Beginner' },
          { q: 'Does writing an honest "Limitations" paragraph admitting a modest sample size hurt your dissertation grade?', opts: ['No—transparent reflection on sample/method limits demonstrates critical maturity and protects valid interpretation', 'Yes, always hide flaws', 'Deletes half your marks', 'Requires redoing degree'], ans: 'A', exp: 'Self-aware critical evaluation is prized by academic examiners.', hint: 'Scholarly maturity & honesty.', lvl: 'Beginner' },
          { q: 'If Chapter 4 Findings shifted slightly as unexpected interview themes emerged, what MUST you check before submitting?', opts: ['Revisit Chapter 1 Intro & Abstract so stated questions and roadmap still align seamlessly with final findings', 'Leave Intro contradicting Chapter 4', 'Delete Abstract', 'Skip Conclusion'], ans: 'A', exp: 'Updating Intro/Abstract last preserves seamless structural coherence.', hint: 'Sync Intro & Abstract last.', lvl: 'Intermediate' },
          { q: 'How can a 30-page BA dissertation remain directly useful for post-college job or MA applications?', opts: ['Trim/polish the cleanest 10-page analytical chapter into an impressive Writing Sample + summarize top 2 findings on your portfolio', 'Throw away immediately after graduation', 'Attach unformatted raw 90MB doc', 'Keep secret'], ans: 'A', exp: 'Polished analytical writing samples unlock fellowships, think-tanks, and graduate admissions.', hint: 'Repurpose as career Writing Sample.', lvl: 'Intermediate' },
          { q: 'In an oral Viva Voce defense, why is being asked `"Why did you choose qualitative interviews instead of a huge survey?"` a great opportunity rather than an attack?', opts: ['Lets you justify method fit intentionally ("Exploring complex motivations...") instead of guessing', 'Panel wants you to fail', 'Surveys are always better', 'Change topic mid-viva'], ans: 'A', exp: 'Examiners test whether you chose methods thoughtfully for your question.', hint: 'Justify method-question fit.', lvl: 'Intermediate' },
          { q: 'Why finish full Zotero bibliography verification and PDF visual proofing at least 48 hours BEFORE final print/portal deadline?', opts: ['Catches broken cross-references, orphan headings, missing page numbers, and sudden printer formatting shifts calmly', 'Printers run faster at midnight', 'Saves 1 word', 'Zotero expires'], ans: 'A', exp: '48-hour buffer prevents last-minute panic crashes and formatting disasters.', hint: 'Buffer for final polish QA.', lvl: 'Advanced' },
          { q: 'What separates a strong Conclusion chapter from a lazy repeat of Intro?', opts: ['Synthesizes what the findings mean together for theory/policy, answers the central question directly, and points concrete next-research directions without introducing brand-new unanalyzed data', 'Copy-pastes Intro paragraph word-for-word', 'Drops 10 brand-new unexamined charts', 'Ends mid-sentence'], ans: 'A', exp: 'Conclusions synthesize significance and future paths cleanly.', hint: 'Synthesize meaning, no new raw data.', lvl: 'Advanced' },
          { q: 'When sharing your BA thesis openly online, what participant-protection check is mandatory?', opts: ['Verify all interview appendices use pseudonyms (`P1`, `P2`) and strip identifying personal details or private consent signatures', 'Upload signed consent forms with real phone numbers', 'Keep real full names', 'Skip review'], ans: 'A', exp: 'Always scrub raw identifiers and consent forms before public archiving.', hint: 'Strip participant PII before upload.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s6_policy_media_proj',
        title: 'Civic / Media Portfolio Capstone Showcase',
        category: 'Capstone Project',
        description: 'Package a cohesive 3-artifact public portfolio: 1 Policy/Data Explainer + 1 Longform Essay + 1 Audio/Visual Brief.',
        iconName: 'Globe',
        tools: ['Substack / Notion / Flourish / Canva'],
        whereUsed: ['Media & Editorial Jobs', 'Policy Think-Tanks', 'Social Impact Careers'],
        englishChannel: 'Poynter / Datawrapper',
        hindiChannel: 'The Lallantop / StudyIQ',
        searchTopic: 'Journalism Policy Writing Portfolio Building Examples Tips',
        lessonIds: ['ba_s6_pm1', 'ba_s6_pm2', 'ba_s6_pm3'],
        lessonTitles: [
          'Curating a Cohesive Thematic Niche Across Your Top 3–4 Pieces',
          'Adding Multi-Format Depth: Data Chart + Clear Prose + 90-Sec Video/Audio Summary',
          'Cold-Outreach Strategy: Sending Your Portfolio to Real Editors, NGOs & Think-Tanks'
        ],
        summaries: [
          'Organize your best semester pieces under one sharp bio and thematic focus rather than random links.',
          'Pair strong writing with interactive charts and short explainer scripts showing multimedia versatility.',
          'Track smart tailored outreach emails to target editorial desks, fellowships, and policy teams.'
        ],
        concepts: [
          'An editor or policy director clicking your portfolio wants clarity in 10 seconds: Who are you, what issues do you dig into, and here are 3 polished clickable artifacts proving it!',
          'Combining written analysis + 1 clean data visual + 1 short crisp summary clip makes BA graduates hugely versatile in modern newsrooms and NGOs.',
          'Personalize outreach emails around 1 specific report or article the recipient team recently published.'
        ],
        whyImportant: 'Converts years of essays and charts into a concrete public proof-of-work asset.',
        codeOrFormula: [
          'Portfolio Hero: [Your Name] — Exploring [2 Key Domains] via Field Research, Data Charts & Policy Writing',
          '3-Piece Variety: 1. Data-Backed Civic Explainer | 2. Deep Longform Essay/Brief | 3. Field/Audio Interview Feature',
          'Outreach Hook: Mention 1 recent work of theirs -> Share 1 tailored sample link -> Polite 15-min chat ask'
        ],
        keyTerms: [
          ['Proof-of-Work', 'Tangible published/hosted artifacts proving capability far stronger than resume bullet adjectives.'],
          ['Thematic Bio', 'Crisp 2-sentence positioning linking your academic focus to real civic/industry problems.'],
          ['Multimedia Versatility', 'Pairing sharp prose alongside clean charts and concise spoken/audio storytelling.'],
          ['Warm Outreach', 'Tailored respectful messages referencing a recipient team’s specific recent project or publication.']
        ],
        branches: [
          ['Curation', ['Top 3–4 Pieces Only', 'Thematic Positioning', 'Zero Dead Links']],
          ['Multi-Format', ['Prose + Clean Visual', '90s Explainer Script', 'Mobile Readable']],
          ['Polish & Verify', ['Fact-Check All Clips', 'Clean Sources', 'Fast Load']],
          ['Launch Outreach', ['Target List 15 Orgs', 'Tailored Intro Note', 'Polite Follow-Up']]
        ],
        realLife: [
          'Landing a think-tank research internship after attaching a clean Notion link showcasing a 2-page Policy Brief + Datawrapper district map.',
          'Repurposing a semester survey paper into a crisp 600-word public explainer with 2 clean charts.',
          'Sending 10 deeply researched tailored emails instead of 200 blind copy-pasted `"Dear Sir/Madam"` blasts.'
        ],
        mistakes: [
          'Linking 18 messy half-finished Google Docs saying `"Request Access"` when recruiters click them!',
          'Forgetting to test portfolio links in an Incognito browser window before sending applications.'
        ],
        practicalGoals: [
          'Assemble a 3-Artifact Portfolio Index verifying public view permissions across every link.',
          'Write a crisp 90-second Companion Explainer Script summarizing your flagship essay/brief.',
          'Draft 2 genuinely tailored Outreach Messages to realistic target media/policy/NGO orgs.'
        ],
        expectedOutputs: [
          'Public-Verified 3-Artifact Portfolio Index',
          '90-Second Explainer Script',
          '2 Tailored Outreach Emails'
        ],
        quizzes: [
          { q: 'What single technical oversight breaks almost 30% of student Google Drive/Notion portfolios sent to recruiters?', opts: ['Forgetting to set link sharing to `"Anyone with link can View"`—leaving recruiters staring at an `"Access Denied"` lock screen!', 'Using Arial font', 'Adding charts', 'Short titles'], ans: 'A', exp: 'Always test every portfolio URL inside a logged-out Incognito window before sending.', hint: 'Incognito permission check.', lvl: 'Beginner' },
          { q: 'Why showcase your TOP 3–4 polished diverse pieces rather than uploading all 22 college assignments?', opts: ['Judges judge your portfolio by your weakest link; tight curation highlights peak quality fast', 'Websites limit to 4 links', 'PDFs delete extras', 'Essays cannot be read'], ans: 'A', exp: 'High-signal curation prevents mediocre early drafts from diluting your strongest work.', hint: 'Quality over clutter.', lvl: 'Beginner' },
          { q: 'What belongs in a crisp 2-sentence Thematic Portfolio Bio?', opts: ['Specific issues you investigate, core methods/tools used (field surveys, data visuals, policy writing), and target career focus', 'High school roll number', 'Generic adjectives like "hardworking"', 'Zodiac sign'], ans: 'A', exp: 'Specific positioning anchors reader expectations immediately.', hint: 'Focus + tools + direction.', lvl: 'Beginner' },
          { q: 'Why send 10 deeply tailored outreach messages referencing a recipient team’s actual recent work rather than 200 copy-paste blasts?', opts: ['Shows genuine intellectual alignment and earns real human replies while copy-paste mass blasts get deleted as spam', 'Takes less typing', 'Email providers ban >10 words', 'Think-tanks require 200'], ans: 'A', exp: 'Personalized context proves real research and initiative.', hint: 'Personal relevance beats spam.', lvl: 'Intermediate' },
          { q: 'How does pairing a written brief with a clean chart AND a 90-second video/audio summary script help BA grads?', opts: ['Demonstrates modern multi-format communication flexibility sought by digital media, comms, and NGO teams', 'Replaces reading completely', 'Doubles file weight', 'Skips fact-checking'], ans: 'A', exp: 'Multi-format storytelling widens career applicability significantly.', hint: 'Modern multimedia reach.', lvl: 'Intermediate' },
          { q: 'If a polished sample piece was co-authored in a 3-student group project, how should your portfolio credit it?', opts: ['Transparently list co-authors and clarify specifically which sections/charts you led or authored', 'Claim 100% solo authorship silently', 'Omit teammate names', 'Delete project'], ans: 'A', exp: 'Transparent attribution builds trust and prevents awkward panel cross-checks.', hint: 'Honest contribution clarity.', lvl: 'Intermediate' },
          { q: 'Before putting a college policy critique on a public portfolio, why verify tone and factual fairness carefully?', opts: ['Public writing stays searchable by future employers—fair, evidence-backed critique impresses, while sloppy personal attacks backfire', 'Browsers ban criticism', 'Google deletes opinions', 'Requires paid license'], ans: 'A', exp: 'Constructive rigor endures well as a permanent professional calling card.', hint: 'Long-term public reputation.', lvl: 'Advanced' },
          { q: 'What smart low-pressure closing question works best in a cold networking email to a policy researcher or journalist?', opts: ['"If you have 10 minutes next week, I’d be grateful to ask two quick questions about breaking into urban policy research"', '"Give me a job immediately"', '"Read my 40-page thesis tonight"', '"Are you hiring?"'], ans: 'A', exp: 'Respecting busy calendars with a crisp informational chat ask lowers friction dramatically.', hint: 'Low-friction informational ask.', lvl: 'Advanced' },
          { q: 'How should you keep a BA Portfolio alive smoothly after Semester 6 ends?', opts: ['Add 1 crisp new data explainer or book/policy review every month or two so dates stay current', 'Never touch it for 4 years', 'Delete after first job', 'Hide bio'], ans: 'A', exp: 'Steady light updates signal continuous curiosity and growth.', hint: 'Living proof-of-work.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s6_exam_career',
        title: 'Civil Services / MA Entrance & Structured Essay Lab',
        category: 'Career & Competitive Prep',
        description: 'Master timed analytical essay writing, current-affairs synthesis, reading comprehension & structured decision frameworks.',
        iconName: 'BookOpen',
        tools: ['Timer Rubric', 'Current-Affairs Issue Tracker'],
        whereUsed: ['UPSC / State PCS Prep', 'CUET-PG / MA Entrances', 'Think-Tank Written Tests'],
        englishChannel: 'Drishti IAS English / Sleepy Classes',
        hindiChannel: 'Drishti IAS / StudyIQ IAS',
        searchTopic: 'Structured Essay Writing UPSC Mains PESTEL Framework Analysis',
        lessonIds: ['ba_s6_ec1', 'ba_s6_ec2', 'ba_s6_ec3'],
        lessonTitles: [
          'Rapid Brainstorming Under Time Limits: PESTEL & Multi-Stakeholder Grids',
          'Multi-Dimensional Essay Flow: Historical -> Economic -> Ethical -> Pragmatic',
          'Timed 250-Word Analytical Answers: Crisp Subheadings, Flowcharts & Balanced Close'
        ],
        summaries: [
          'Use PESTEL (Political, Economic, Social, Tech, Environmental, Legal) in 3 minutes to unlock rich essay points fast.',
          'Connect abstract quotes or social prompts across micro-individual, national, and global dimensions seamlessly.',
          'Write crisp timed answers with mini hub-spoke diagrams and optimistic realistic conclusions.'
        ],
        concepts: [
          'Under exam timers, students blank out or write 4 paragraphs saying the exact same economic point—spending 3 minutes mapping **PESTEL** + Stakeholders gives you 8 distinct rich angles instantly!',
          'Never jump straight into writing on line 1 without a 3-minute structural skeleton; coherent transitions beat frantic speed.',
          'Maintain an evergreen **Issue Sheet** (not 1,000 scattered daily news clippings!) grouping updates cleanly by Theme.'
        ],
        whyImportant: 'Directly sharpens timed analytical writing prized in UPSC/PCS Mains, MA/Law entrances, and think-tank written assessments.',
        codeOrFormula: [
          'P.E.S.T.E.L. Brainstorm:\nPolitical | Economic | Social | Technological | Environmental | Legal-Ethical',
          '3-Minute Essay Skeleton:\nHook (Scene/Stat) -> Prompt Definition -> 4 Dimensions (PESTEL) -> Challenges -> Way Forward -> Echo Close',
          'Timed Answer Check: Address ALL sub-parts of Directive Word ("Critically Evaluate" ≠ "Enumerate"!)!'
        ],
        keyTerms: [
          ['PESTEL Matrix', 'Six-lens brainstorming tool ensuring multidimensional coverage across Politics, Economy, Society, Tech, Environment, Law.'],
          ['Directive Word', 'Action verb in an exam prompt (`Discuss`, `Critically Analyze`, `Compare`) dictating exact analytical balance.'],
          ['Thematic Issue Notes', 'Consolidating ongoing news under durable policy themes (Energy, Health, Federalism) rather than raw dates.'],
          ['Temporal Arc', 'Tracing an issue smoothly across Historical Roots -> Present Reality -> Future Horizon.']
        ],
        branches: [
          ['Brainstorming', ['PESTEL 6-Lens', 'Micro-to-Global', 'Historical Arc']],
          ['Directives', ['Critically Examine', 'Elucidate vs Compare', 'Answer All Parts']],
          ['Presentation', ['Crisp Subheadings', 'Mini Hub Diagrams', 'Data Anchors']],
          ['Revision Ops', ['Thematic Issue Folder', 'Timed 250w Drills', 'Self-Score Rubric']]
        ],
        realLife: [
          'Dissecting a philosophical prompt (`"Technology multiplies reach faster than wisdom"`) cleanly across social, ethical, and regulatory angles in 5 minutes.',
          'Answering `"Critically Analyze Direct Benefit Transfers"` fairly with both inclusion gains and last-mile digital exclusion risks.',
          'Drawing a clean 4-node hub-and-spoke diagram in 15 seconds saving 40 cluttered words.'
        ],
        mistakes: [
          'Ignoring the second half of a two-part question prompt because you ran out of time writing long history in paragraph 1!',
          'Hoarding 600 unrevised daily newspaper PDFs instead of building crisp 2-page thematic issue briefs.'
        ],
        practicalGoals: [
          'Run a timed 4-minute PESTEL + Temporal Brainstorm Outline on a broad essay prompt.',
          'Write one crisp 250-word timed "Critically Analyze" answer covering pros, constraints, data, and way forward.',
          'Consolidate 1 current topic into a clean 1-page Thematic Issue Note with Constitutional/Data anchors.'
        ],
        expectedOutputs: [
          'Timed 4-Minute PESTEL Essay Skeleton',
          'Balanced 250-Word Timed Drill Answer',
          '1-Page Thematic Issue Reference Sheet'
        ],
        quizzes: [
          { q: 'What does the Directive `"Critically Analyze"` ask for in an essay or UPSC/MA exam prompt?', opts: ['Only praise the policy 100%', 'Balanced evaluation weighing strengths/evidence alongside gaps, risks, and reasoned synthesis', 'List dates chronologically only', 'Attack harshly without facts'], ans: 'B', exp: '"Critically" means disciplined balanced appraisal of both merits and limitations.', hint: 'Balanced pros + limitations.', lvl: 'Beginner' },
          { q: 'How does spending 3 minutes sketching a **PESTEL** brainstorm help before writing a 1,000-word timed essay?', opts: ['Generates diverse Political, Economic, Social, Tech, Environmental, and Legal angles so paragraphs never repeat one narrow lane', 'Fills half the word count', 'Replaces conclusion', 'Uses 3 pencils'], ans: 'A', exp: 'Structured multi-lens planning builds rich cohesive breadth quickly.', hint: 'Multi-dimensional breadth.', lvl: 'Beginner' },
          { q: 'Why consolidate current affairs into **Thematic Issue Sheets** (e.g., `"Urban Water"` or `"Gig Economy"`) rather than saving 300 chronological daily PDFs?', opts: ['Exams & panels ask thematic synthesis across months; isolated daily dates are impossible to revise quickly', 'Thematic sheets delete facts', 'Daily news changes laws', 'PDFs corrupt'], ans: 'A', exp: 'Theme-clustered notes make revision rapid and analytical.', hint: 'Thematic > scattered dates.', lvl: 'Beginner' },
          { q: 'If a 15-mark question asks TWO parts (`"Trace causes of rural distress AND evaluate crop insurance reforms"`), what common mistake ruins scores?', opts: ['Writing 80% on causes and leaving only 2 rushed lines for evaluating crop insurance reforms', 'Using clean subheadings', 'Citing official data', 'Adding balanced fix'], ans: 'A', exp: 'Allocate clear subheadings and word budget proportionally across every sub-part.', hint: 'Respect proportional sub-parts.', lvl: 'Intermediate' },
          { q: 'Why conclude public-policy exam answers on a constructive, realistic "Way Forward" rather than apocalyptic despair?', opts: ['Administrators and policy analysts must diagnose bottlenecks realistically while proposing feasible institutional improvements', 'Optimism invents fake stats', 'Way forward skips body', 'Required by grammar'], ans: 'A', exp: 'Pragmatic solutions-oriented closes demonstrate administrative maturity.', hint: 'Constructive realistic solutions.', lvl: 'Intermediate' },
          { q: 'What makes a tiny 15-second Hub-and-Spoke diagram effective inside written exam answers?', opts: ['Summarizes 4 interrelated drivers visually in seconds, giving evaluators immediate structural clarity', 'Replaces every paragraph', 'Needs compass & ruler', 'Hides lack of content'], ans: 'A', exp: 'Crisp visual signposts break monotony and communicate relationships instantly.', hint: 'Visual structural clarity.', lvl: 'Intermediate' },
          { q: 'When tackling an abstract philosophical essay prompt (`"Silence speaks louder than noise"`), how do you keep it grounded rather than vague poetry?', opts: ['Anchor each abstract claim in concrete historical, psychological, diplomatic, and everyday civic examples', 'Write 10 pages of rhymes', 'Repeat the prompt 12 times', 'Avoid concrete nouns'], ans: 'A', exp: 'Grounding philosophy in vivid real-world illustrations proves intellectual command.', hint: 'Ground abstraction in real cases.', lvl: 'Advanced' },
          { q: 'How do you self-grade your own timed 250-word practice answers effectively without an expensive coaching tutor?', opts: ['Score strictly against a 4-check rubric: All sub-parts answered? Concrete data/example used? Balanced? Under strict 9-minute timer?', 'Count pages only', 'Check handwriting loops', 'Never reread'], ans: 'A', exp: 'Structured timed self-audits accelerate writing discipline rapidly.', hint: 'Rubric-based timed self-audit.', lvl: 'Advanced' },
          { q: 'Why weave brief Constitutional Articles / Committee names / NFHS numbers naturally rather than dumping a laundry list of 15 acronyms in one line?', opts: ['One apt relevant anchor reinforces an argument cleanly; crammed acronym lists feel artificial and shallow', 'Committees are secret', 'Numbers reduce readability', 'Shorter papers'], ans: 'A', exp: 'Relevance and contextual integration beat mechanical name-dropping.', hint: 'Apt integration > name-dropping.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s6_digital_archive',
        title: 'Digital Archiving, Metadata & Knowledge Preservation',
        category: 'Digital Humanities',
        description: 'Preserve oral histories, heritage records & personal/NGO knowledge bases using clean metadata schemas and open formats.',
        iconName: 'Archive',
        tools: ['Dublin Core Metadata Sheet', 'Markdown / CSV Open Formats'],
        whereUsed: ['Museums & Archives', 'Oral History Projects', 'NGO Knowledge Management'],
        englishChannel: 'Digital Humanities Now / Programming Historian',
        hindiChannel: 'National Digital Library India / IGNCA',
        searchTopic: 'Digital Archiving Metadata Dublin Core Oral History Preservation',
        lessonIds: ['ba_s6_da1', 'ba_s6_da2', 'ba_s6_da3'],
        lessonTitles: [
          'Why Digital Files Rot: Open Non-Proprietary Formats (`CSV`, `PDF/A`, `Markdown`)',
          'Dublin Core Metadata Standards & Durable File Naming Conventions',
          'Building a Searchable Community / Oral History Mini-Archive'
        ],
        summaries: [
          'Preserve research safely using plain open formats (`CSV`, `TXT/MD`, `PDF/A`, `WAV`) instead of locked proprietary apps.',
          'Tag archived photos, audio interviews, and letters consistently with Creator, Date (`YYYY-MM-DD`), Place, and Rights.',
          'Organize an accessible multi-item digital archive folder + CSV catalog index anyone can browse cleanly.'
        ],
        concepts: [
          'Try opening a 1998 proprietary software file today—you often cannot! Archivists store durable records in open, plain-text or ISO standards (`CSV`, `PDF/A`, `Markdown`, `UTF-8`) backed up across 3-2-1 copies.',
          'Filename `Interview_Final_2.mp3` tells future researchers nothing—`2026-02-14_Pune_VendorOralHistory_P04.wav` stays sorted chronologically and understandable 30 years from now!',
          'Dublin Core’s simple 15-field metadata (`Title, Creator, Subject, Date, Rights`) makes heritage/NGO archives instantly searchable.'
        ],
        whyImportant: 'Unlocks emerging Digital Humanities, Heritage Archiving, Museum Studies, and NGO Knowledge Management roles.',
        codeOrFormula: [
          'ISO File Naming:\nYYYY-MM-DD_Location_Collection_ItemID_v01.ext (Zero spaces, sortable!)',
          '3-2-1 Backup Rule:\n3 Copies | 2 Different Media Types (Laptop + External Drive) | 1 Offsite Cloud Copy',
          'Open Format Map: Tables -> .csv (UTF-8) | Notes -> .md/.txt | Docs -> .pdf (PDF/A) | Audio -> .wav/.flac'
        ],
        keyTerms: [
          ['Bit Rot & Obsolescence', 'Digital loss when proprietary software dies or uncopied drives silently degrade over years.'],
          ['Dublin Core Metadata', 'Simple universal standard (`Title`, `Creator`, `Date`, `Rights`, `Coverage`) describing archival items cleanly.'],
          ['ISO-8601 Date (`YYYY-MM-DD`)', 'International date format guaranteeing folders and files sort chronologically everywhere.'],
          ['3-2-1 Backup Rule', 'Keeping 3 copies across 2 media types with 1 offsite copy against theft/fire/drive failure.']
        ],
        branches: [
          ['Open Formats', ['CSV UTF-8', 'Markdown Notes', 'Uncompressed WAV']],
          ['Naming & Order', ['YYYY-MM-DD Prefix', 'No Spaces/Final_v9', 'Stable Item IDs']],
          ['Dublin Core', ['Creator & Date', 'Geographic Tag', 'License & Consent']],
          ['Stewardship', ['3-2-1 Backups', 'Checksum Verify', 'README Index']]
        ],
        realLife: [
          'Digitizing 25 family/community heritage letters cleanly with a searchable CSV Dublin Core catalog and `YYYY-MM-DD` scans.',
          'Replacing chaotic NGO shared drives (`New Folder (3)/Doc1.docx`) with an ISO-named Knowledge Index.',
          'Checking whether participant oral-history consent explicitly permits public online listening vs archive-only research!'
        ],
        mistakes: [
          'Saving years of interview notes exclusively inside a single commercial app with zero Markdown/CSV export.',
          'Storing your only copy of dissertation recordings on one USB pendrive (lost or corrupted = total tragedy!).'
        ],
        practicalGoals: [
          'Rename 10 messy archival files cleanly into strict `YYYY-MM-DD_Location_Topic_ID` ISO standard.',
          'Build a 10-row Dublin Core Metadata Index CSV linking Title, Creator, Date, Place, Format, and Rights.',
          'Write a clean archive `README_INDEX.txt` + 3-2-1 preservation checklist for a student/NGO collection.'
        ],
        expectedOutputs: [
          'ISO-Standard File Renaming Pack',
          'Dublin Core CSV Metadata Catalog',
          '3-2-1 Archive README & Rights Policy'
        ],
        quizzes: [
          { q: 'Why do archivists format digital filenames starting with `2026-03-18_...` (`YYYY-MM-DD`) instead of `18-03-2026` or `March18`?', opts: ['ISO `YYYY-MM-DD` automatically sorts alphabetically AND chronologically in every OS worldwide', 'Computers forbid March', 'Shorter numbers', 'Required by Word'], ans: 'A', exp: 'Big-endian year-month-day prefix enforces exact chronological sort across operating systems.', hint: 'Chronological alphanumeric sort.', lvl: 'Beginner' },
          { q: 'What does the classic **3-2-1 Backup Rule** specify?', opts: ['3 total copies, across 2 different storage media types, with at least 1 copy stored offsite/cloud', '3 folders on same desktop', '2 passwords, 1 drive', 'Delete after 3 years'], ans: 'A', exp: 'Geographic and media redundancy protects against local drive failure, theft, and fire.', hint: 'Copies + Media + Offsite.', lvl: 'Beginner' },
          { q: 'Why preserve research tables in plain `.csv` (UTF-8) and notes in `.md`/`.txt` alongside formatted `.docx`?', opts: ['Plain open formats remain readable decades later even if specific paid apps change or vanish', 'CSV adds colors', 'TXT runs faster', 'Word deletes tables'], ans: 'A', exp: 'Open non-proprietary standards eliminate long-term software lock-in.', hint: 'Future-proof open standards.', lvl: 'Beginner' },
          { q: 'What crucial legal/ethical field inside Dublin Core Metadata (`Rights`) prevents future archivists from accidentally publishing private oral histories?', opts: ['Explicitly records copyright license AND participant consent boundaries (`Public CC-BY` vs `Academic Restricted Until 2040`)', 'Lists file size MB', 'Tracks font family', 'Sets screen brightness'], ans: 'A', exp: 'Persistent Rights metadata preserves donor/interviewee consent constraints cleanly.', hint: 'Preserve usage & consent rights.', lvl: 'Intermediate' },
          { q: 'Why include a plain `README.txt` inside the top folder of any archival collection?', opts: ['Documents folder structure, naming rules, abbreviation meanings, and creator contacts for future researchers', 'Auto-encrypts folder', 'Replaces Excel', 'Deletes old drafts'], ans: 'A', exp: 'Self-documenting directories prevent orphan cryptic data.', hint: 'Self-documenting collection guide.', lvl: 'Intermediate' },
          { q: 'Why store master archival interviews as uncompressed `.wav` (or lossless `.flac`) rather than strictly tiny heavily compressed `.mp3`?', opts: ['Lossless masters preserve full acoustic clarity for future transcription/restoration while compressed copies serve streaming', 'WAV files hold zero audio', 'MP3 cannot play on web', 'WAV uses 1 KB'], ans: 'A', exp: 'Preserve highest-fidelity lossless masters alongside lightweight access derivatives.', hint: 'Lossless master + light derivative.', lvl: 'Intermediate' },
          { q: 'What does verifying a SHA-256 Checksum (`fixity check`) accomplish when transferring precious historical scans?', opts: ['Proves mathematically zero silent bit corruption occurred during copying or long-term storage', 'Compresses TIFFs', 'Translates Hindi letters', 'Speeds Wi-Fi'], ans: 'A', exp: 'Fixity checksums detect invisible silent file corruption immediately.', hint: 'Verify bit-level integrity.', lvl: 'Advanced' },
          { q: 'Why normalize Hindi/Devanagari or multilingual archival spreadsheets strictly as **UTF-8** CSV?', opts: ['Prevents `"????"` mojibake text corruption across Mac, Windows, and Linux spreadsheet tools', 'UTF-8 drops accents', 'Limits to English only', 'Adds bold styling'], ans: 'A', exp: 'UTF-8 encoding preserves multi-script diacritics and regional scripts reliably.', hint: 'Prevent multilingual encoding garble.', lvl: 'Advanced' },
          { q: 'If an NGO builds a 10-year research archive inside a single free startup SaaS tool, what exit safeguard prevents total institutional memory loss?', opts: ['Verify scheduled full open-format export (`Markdown + CSV + media`) to an organization-owned cloud/drive regularly', 'Trust startup forever blindly', 'Store only screenshots', 'Share 1 personal Gmail'], ans: 'A', exp: 'Periodic open exports guarantee platform independence.', hint: 'Maintain clean exit portability.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'ba_s6_policy_eval',
        title: 'Impact Evaluation, RCTs & Evidence Policy',
        category: 'Policy & Evaluation',
        description: 'Understand Counterfactuals, Before-After traps, RCTs vs Difference-in-Differences & reading J-PAL style impact studies.',
        iconName: 'TrendingUp',
        tools: ['Impact Logic Worksheet', 'J-PAL Case Summaries'],
        whereUsed: ['Development Consulting', 'Monitoring & Evaluation', 'Economics & Policy Prep'],
        englishChannel: 'J-PAL / Marginal Revolution Univ',
        hindiChannel: 'StudyIQ / Economics on Your Tips',
        searchTopic: 'Impact Evaluation Counterfactual RCT Difference in Differences J PAL',
        lessonIds: ['ba_s6_pe1', 'ba_s6_pe2', 'ba_s6_pe3'],
        lessonTitles: [
          'The Counterfactual Problem: Why Simple "Before vs After" Misleads Policymakers',
          'Randomized Controlled Trials (RCTs) & Difference-in-Differences (DiD) Plainly',
          'Cost-Effectiveness & Scaling Pilots Without Losing Quality'
        ],
        summaries: [
          'See why measuring a scheme purely Before-and-After confuses program effect with outside monsoon/economy shifts!',
          'Understand how Control groups (RCTs) and Parallel-Trends (DiD) isolate true program causal impact.',
          'Compare Programs fairly by Impact-per-₹1,000 spent and diagnose why hot NGO pilots shrink at state scale.'
        ],
        concepts: [
          'Suppose a school tutoring NGO launches in June and average marks jump +12% by March—did tutoring work, or did the entire state pass an easier exam? Without a **Counterfactual Control Group**, Before-After tricks you completely!',
          'Difference-in-Differences (DiD) tracks Treatment vs Comparison districts *both before and after* launch—subtracting the shared background drift!',
          'Great ideas tested with hand-picked passionate staff ("Goldilocks pilots") often fade at 10,000-school scale ("Voltage Drop") unless tested inside real government bureaucracy.'
        ],
        whyImportant: 'Equips BA Economics, Sociology, Pol-Sci, and Social Work seniors to evaluate real programs rigorously.',
        codeOrFormula: [
          'True Impact = Observed_With_Program - Counterfactual_Without_Program',
          'DiD Estimator:\nImpact = (Treat_Post - Treat_Pre) - (Control_Post - Control_Pre)',
          'Cost-Effectiveness Ratio = Total_Program_Cost / Measurable_Outcome_Units_Gained'
        ],
        keyTerms: [
          ['Counterfactual', 'What would have happened to the exact same participants over time *without* the program.'],
          ['Before-After Fallacy', 'Crediting a program for changes actually driven by seasonal recovery, inflation, or broader economic trends.'],
          ['Difference-in-Differences', 'Comparing pre-to-post change in a treated group against pre-to-post change in an untreated comparison group.'],
          ['Implementation Voltage Drop', 'Pilot effect shrinking sharply when scaled across routine overburdened public administration.']
        ],
        branches: [
          ['Causal Logic', ['Counterfactual Need', 'Before-After Trap', 'Selection Bias']],
          ['Eval Methods', ['RCT Gold Standard', 'Diff-in-Diff (DiD)', 'Parallel Trends']],
          ['Real-World Limits', ['Spillover Effects', 'Hawthorne Effect', 'External Validity']],
          ['Policy Scale', ['Cost-Effectiveness', 'Admin Capacity', 'Pilot Voltage Drop']]
        ],
        realLife: [
          'Showing why a skills program whose enrollees happened to be the most ambitious self-starters inflated placement stats via Selection Bias.',
          'Computing a clean 4-cell Difference-in-Differences table evaluating a midday meal upgrade across two districts.',
          'Comparing Cost per Extra Learning Year across two education interventions before advising a CSR board.'
        ],
        mistakes: [
          'Comparing Participants who volunteered vs Non-Participants who refused to volunteer (massive Selection Bias!).',
          'Assuming a 50-student university-staffed pilot performs identically across 5,000 remote schools without local training checks.'
        ],
        practicalGoals: [
          'Diagnose 3 flawed "Before-After" or "Self-Selected Volunteer" impact claims.',
          'Compute and interpret a 2×2 Difference-in-Differences table cleanly in Sheets.',
          'Compare 2 hypothetical education interventions using Impact-per-₹1,000 Cost-Effectiveness + Scale Risks.'
        ],
        expectedOutputs: [
          'Counterfactual Fallacy Audit Sheet',
          '2×2 Diff-in-Diff Calculation & Chart',
          'Cost-Effectiveness & Scale Memo'
        ],
        quizzes: [
          { q: 'Why does a simple "Before vs After" comparison (`Students scored 52% before tutoring and 65% after`) NOT prove tutoring caused the +13% jump?', opts: ['Natural maturation, easier exams, or wider economic changes happen over time even without any program (missing Counterfactual!)', 'Before scores are always fake', 'Percentages cannot subtract', 'RCTs forbid tests'], ans: 'A', exp: 'Time trends confound pure before-after measures whenever an untreated control group is missing.', hint: 'Missing untreated counterfactual.', lvl: 'Beginner' },
          { q: 'Why NOT compare volunteers who eagerly signed up for a job bootcamp against people who skipped it?', opts: ['Self-selection bias: eager volunteers would likely get better jobs anyway even without the bootcamp', 'Volunteers talk too much', 'Non-volunteers have no phones', 'Excel forbids comparisons'], ans: 'A', exp: 'Unobserved motivation differs systematically between self-selected volunteers and non-joiners.', hint: 'Volunteer selection bias.', lvl: 'Beginner' },
          { q: 'What is the basic arithmetic of **Difference-in-Differences (DiD)**?', opts: ['`(Treat_After - Treat_Before) minus (Control_After - Control_Before)`', '`Treat_After + Control_After`', '`Treat_Before / Control_Before`', '`After - Before` only'], ans: 'A', exp: 'Subtracting the comparison group time shift removes shared background trends.', hint: 'Compare pre-post shifts across groups.', lvl: 'Beginner' },
          { q: 'Treatment District reading scores jumped from 40 to 55 (+15), while similar Control District rose naturally from 42 to 50 (+8). What is the DiD program estimate?', opts: ['+15', '+7 points (`15 - 8`)', '+8', '+55'], ans: 'B', exp: 'Removing the +8 shared background trend leaves +7 net program impact.', hint: '15 minus 8 background trend.', lvl: 'Intermediate' },
          { q: 'What crucial assumption must hold for a Difference-in-Differences study to stay credible?', opts: ['Parallel Trends: absent the program, Treatment and Control groups would have followed similar trajectories over time', 'Both start at exact zero', 'Sample size equals 100', 'Random assignment occurred'], ans: 'A', exp: 'Pre-program trend checks test whether the control group provides a plausible counterfactual trend.', hint: 'Shared pre-treatment trajectory.', lvl: 'Intermediate' },
          { q: 'What is "Spillover Bias" if you randomize free crop-advice apps across individual farmers inside the SAME tight-knit village?', opts: ['Treatment farmers share tips over evening tea with Control neighbors, washing down the measured difference even though the app worked!', 'Phones spill water', 'Village census fails', 'Costs double'], ans: 'A', exp: 'Cluster randomization at *village* level prevents local social contamination.', hint: 'Neighbors share treatment info.', lvl: 'Intermediate' },
          { q: 'Why do brilliant 10-school NGO pilots often suffer "Voltage Drop" when scaled across an entire State government system?', opts: ['Hand-picked founder energy, tight local supervision, and special budgets disappear inside routine overburdened bureaucracy', 'State electricity drops', 'Students stop learning', 'SPSS stops running'], ans: 'A', exp: 'Process evaluations alongside real system constraints test scalable feasibility early.', hint: 'Bureaucratic scale friction.', lvl: 'Advanced' },
          { q: 'How does Cost-Effectiveness Analysis help a Ministry with a fixed ₹10 Crore budget compare two successful RCT programs?', opts: ['Divides each program’s total cost by actual outcome units delivered (e.g., extra learning months per ₹1,000), maximizing social return', 'Picks whichever had fancier PDF', 'Spends randomly', 'Ignores cost completely'], ans: 'A', exp: 'Effectiveness without cost ignores budget opportunity cost.', hint: 'Impact per rupee spent.', lvl: 'Advanced' },
          { q: 'Why pre-register an Impact Evaluation analysis plan (primary outcome, subgroup splits) publicly *before* collecting endline data?', opts: ['Stops teams from fishing through 30 secondary outcomes after the fact to publish whichever one accidentally looked positive', 'Replaces IRB ethics', 'Collects data faster', 'Avoids control groups'], ans: 'A', exp: 'Pre-analysis plans enforce honest hypothesis accountability.', hint: 'Prevent outcome fishing.', lvl: 'Advanced' }
        ]
      })
    ],
    branchModules: {
      journalism: [
        buildCompactCourse({
          id: 'ba_s6_data_journ',
          title: 'Investigative & Data Journalism Studio',
          category: 'Journalism Track',
          description: 'Turn messy public datasets, RTI replies, court records & interviews into verifiable data-driven stories.',
          iconName: 'Newspaper',
          tools: ['Google Sheets / Datawrapper', 'RTI & Public Portals'],
          whereUsed: ['Newsrooms', 'Data Desks', 'Investigative Media'],
          englishChannel: 'DataJournalism.com / Poynter',
          hindiChannel: 'The Lallantop / Newslaundry',
          searchTopic: 'Data Journalism Investigative Reporting Bulletproof Fact Check',
          lessonIds: ['ba_s6_dj1', 'ba_s6_dj2', 'ba_s6_dj3'],
          lessonTitles: [
            'Interviewing Datasets Like Human Sources (Outliers, Missing Years & Caveats)',
            'Bulletproofing Investigative Drafts: Line-by-Line Fact-Check & Legal Review',
            'Writing High-Impact Local Accountability Stories with Interactive Visuals'
          ],
          summaries: [
            'Interrogate public CSVs with skeptical journalist questions—checking definitions, denominators, and outliers.',
            'Color-highlight and cross-verify every single name, date, figure, and quote before publication.',
            'Combine local human reporting with clean interactive charts that hold civic power accountable.'
          ],
          concepts: [
            'Treat datasets like a tricky human interviewee: ask who collected it, what was left uncounted (e.g., unreported crimes vs actual crimes!), and what shifted definitions mid-series!',
            'Pre-publication Bulletproofing assigns a verifier to touch every proper noun, percentage, date, and document copy line-by-line.',
            'Great local journalism beats vague national commentary by zooming closely into your own city bus network, hostel tenders, or river quality.'
          ],
          whyImportant: 'Specialized newsroom craft tailored directly to BA Journalism & Mass Communication students.',
          codeOrFormula: [
            'Reporter vs Dataset Qs:\n1. Who compiled this? 2. Did reporting rules change? 3. What is unrecorded? 4. Per-capita check?',
            'Line-by-Line Fact-Check:\nGreen = Primary Doc Verified | Yellow = Secondary Quote Checked | Red = Hold Until Confirmed!',
            'Accountability Arc: Systemic Pattern (Data) -> Human Consequence (Scene) -> Official Response (Right of Reply)'
          ],
          keyTerms: [
            ['Interviewing Data', 'Questioning dataset origin, missing categories, reporting lag, and definitional breaks critically.'],
            ['Bulletproofing', 'Exhaustive pre-publish line-by-line verification tying every fact to primary documents.'],
            ['Reporting vs Incidence', 'Understanding why `"Reported Police Cases +30%"` may reflect safer easier reporting rather than higher real crime!'],
            ['Right-of-Reply Trail', 'Archiving dated written queries sent to officials before publication proving fairness.']
          ],
          branches: [
            ['Data Skepticism', ['Reporting != Reality', 'Definition Shifts', 'Denominator Check']],
            ['Verification', ['Line-by-Line Audit', 'Archive Screenshots', 'Confirm Proper Nouns']],
            ['Story Craft', ['Systemic + Human', 'Local Accountability', 'Visual Anchor']],
            ['Editorial Rigour', ['Save Query Trails', 'Fair Headlines', 'Clear Corrections']]
          ],
          realLife: [
            'Checking why a municipal crime dataset jumped 40% in 2023—discovering an online FIR portal launched that year, not a sudden crime wave!',
            'Bulletproofing a 900-word local transit investigation with every tender number and official reply saved in a folder.',
            'Pairing one commuter mother’s daily wait with 12-month fleet breakdown RTI numbers.'
          ],
          mistakes: [
            'Treating official government portal CSVs as infallible without checking sudden missing months or unadjusted inflation.',
            'Writing sensationalized headlines exaggerating nuance carefully qualified inside paragraph 5!'
          ],
          practicalGoals: [
            'Audit a public municipal/state CSV listing 4 methodological caveats ("What this dataset hides").',
            'Perform a Line-by-Line Bulletproofing Audit tagging every claim inside a 300-word draft.',
            'Outline an original Local Accountability Story combining 1 public dataset + 2 human perspectives + Right of Reply.'
          ],
          expectedOutputs: [
            'Dataset Caveat Interrogation Memo',
            'Color-Coded Fact-Check Audit Sheet',
            'Local Accountability Story Blueprint'
          ],
          quizzes: [
            { q: 'City A launched easy online complaint filing in 2024, and recorded complaints jumped 45%. What critical distinction MUST a data journalist explain?', opts: ['Higher *reported* complaints often reflects improved accessibility/reporting rather than true *incidence* surge', 'Online portals invent fake citizens', 'Crime definitely jumped 45%', 'Delete 2024 data'], ans: 'A', exp: 'Reporting mechanisms strongly shape administrative counts; distinguish reporting from true prevalence.', hint: 'Reporting rate != actual incidence.', lvl: 'Beginner' },
            { q: 'What is "Bulletproofing" in investigative journalism?', opts: ['Line-by-line verification tying every single name, date, number, and quote back to primary documents before publication', 'Adding passwords to PDF', 'Writing longer headlines', 'Hiding sources'], ans: 'A', exp: 'Exhaustive fact verification prevents legal defamation risk and factual embarrassment.', hint: 'Line-by-line primary proof check.', lvl: 'Beginner' },
            { q: 'Why send written Right-of-Reply questions with a fair deadline BEFORE publishing critical accountability findings?', opts: ['Gives officials fair chance to correct misunderstandings or supply missing context cleanly archived on record', 'Lets officials delete the story', 'Saves writing paragraphs', 'Slows SEO'], ans: 'A', exp: 'Documented timely Right-of-Reply proves journalistic fairness and strengthens accuracy.', hint: 'Fairness + documented record.', lvl: 'Beginner' },
            { q: 'In 2022, a ministry changed `"Employed"` definition from 180 workdays/year down to 30 workdays/year. Plotting 2018–2024 as one unbroken line is:', opts: ['Dishonest unless clearly annotated as a structural definitional break—never compare apples to oranges silently', 'Totally fine silently', 'Statistical normalization', 'Better visualization'], ans: 'A', exp: 'Methodology breaks invalidate direct multi-year line comparisons unless marked or adjusted.', hint: 'Annotate definitional breaks.', lvl: 'Intermediate' },
            { q: 'Why archive screenshots (`archive.today` / timestamped PDFs) of public web pages and tenders you cite?', opts: ['Official websites and social posts frequently get quietly edited or deleted after investigative stories publish', 'PNGs load faster', 'Word bans URLs', 'Saves battery'], ans: 'A', exp: 'Timestamped evidentiary archives preserve proof if primary pages vanish later.', hint: 'Preserve volatile web evidence.', lvl: 'Intermediate' },
            { q: 'What makes a local investigative story about your own city/campus far stronger for a young reporter than opining on global geopolitics?', opts: ['Access to primary local records, physical site verification, real affected residents, and original unreported accountability impact', 'Global stories need zero reading', 'Local stories have no numbers', 'Shorter flights'], ans: 'A', exp: 'Original local primary reporting beats recycled armchair global commentary.', hint: 'Original primary local access.', lvl: 'Intermediate' },
            { q: 'If an enthusiastic copy editor proposes a clickbait headline claiming `"100% Proof of Scam"` when your text proves `"Unexplained ₹12L Irregularity"`, what MUST you do?', opts: ['Push back immediately so headline accuracy strictly matches what verified documents actually prove', 'Accept clickbait for extra views', 'Remove body nuances', 'Quit journalism'], ans: 'A', exp: 'Headlines carry equal legal and ethical responsibility as body text.', hint: 'Headline must match verified proof.', lvl: 'Advanced' },
            { q: 'Why keep original unedited calculation Sheets (`raw` tab untouched + `clean` tab documented) when publishing a data story?', opts: ['Reproducibility lets senior editors or curious readers verify every calculation step cleanly', 'Uses double disk only', 'Hides formulas', 'Excel requires 2 tabs'], ans: 'A', exp: 'Clean Raw -> Script/Formula separation speeds internal editorial audit.', hint: 'Reproducible data pipeline.', lvl: 'Advanced' },
            { q: 'When an independent whistleblower shares leaked documents on condition of anonymity, what two rules apply immediately?', opts: ['Independently corroborate authenticity via external records/cross-checks AND guard digital communication/metadata stripping carefully', 'Publish unverified immediately', 'Email PDF straight back to accused department', 'Print sender name'], ans: 'A', exp: 'Protect source identity rigorously while demanding higher corroboration for leaked records.', hint: 'Verify authenticity + protect source.', lvl: 'Advanced' }
          ]
        })
      ],
      psychology: [
        buildCompactCourse({
          id: 'ba_s6_psy_ethics',
          title: 'Counseling Observation, Screening & Ethics (Optional)',
          category: 'Psychology Track',
          description: 'Learn non-clinical active listening boundaries, biopsychosocial intake framing, referral ethics & mental-health literacy.',
          iconName: 'HeartHandshake',
          tools: ['Intake & Referral Checklist', 'APA Ethics Principles'],
          whereUsed: ['Psychology Tracks (Optional)', 'School/College Counseling Prep', 'HR Wellbeing'],
          englishChannel: 'APA Ethics / Psych Hub',
          hindiChannel: 'Psychology Hindi / NIMHANS Public',
          searchTopic: 'Counseling Ethics Active Listening Confidentiality Boundaries Referral',
          lessonIds: ['ba_s6_pe1', 'ba_s6_pe2', 'ba_s6_pe3'],
          lessonTitles: [
            'Scope of Practice: BA Graduate Support Boundaries vs Licensed Clinical Care',
            'Reflective Active Listening, Empathy vs Advice-Giving & Intake Frameworks',
            'Confidentiality Limits (Duty of Harm Prevention) & Warm Clinical Referrals'
          ],
          summaries: [
            'Understand strictly what undergraduate psychology trainees may observe/facilitate vs what demands licensed clinical diagnosis.',
            'Master non-judgmental reflective listening instead of rushing to fix problems with unsolicited advice.',
            'Know clear confidentiality boundaries (imminent self-harm/abuse exceptions) and warm referral protocols.'
          ],
          concepts: [
            'Rule #1 of Psychological Ethics: **Competence Boundaries**—completing a BA in Psychology gives strong foundational literacy, NOT license to diagnose disorders or run unsupervised therapy!',
            'Reflective listening ("It sounds like feeling unheard at home made exam prep overwhelming") validates without rushing into `"Just don’t worry, wake up at 5 AM!"`.',
            'Confidentiality is sacred—with clear explicit legal/ethical limits explained upfront regarding imminent safety risk to self or others.'
          ],
          whyImportant: 'Instills deeply responsible ethical boundaries exclusively for BA Psychology students preparing for MA Clinical/Counseling tracks.',
          codeOrFormula: [
            'Competence Boundary:\nBA Level = Psychoeducation, Research, Supervised Observation | Licensed MA/MPhil/RCI = Clinical Diagnosis & Psychotherapy',
            'Reflective Response: Mirror Emotion + Core Context ("You feel exhausted balancing...") -> Avoid Dismissive Fix!',
            'Confidentiality Disclosure (Upfront): Safe Private Space EXCEPT imminent risk of harm to self/others or mandatory reporting'
          ],
          keyTerms: [
            ['Scope of Competence', 'Practicing strictly within verified training/licensure boundaries and referring clinical needs promptly.'],
            ['Reflective Listening', 'Paraphrasing feelings and core meaning accurately so speakers feel genuinely understood without judgment.'],
            ['Limits of Confidentiality', 'Disclosing upfront that privacy holds strictly unless imminent self-harm, violence, or child-abuse risks arise.'],
            ['Warm Referral', 'Helping connect a distressed person smoothly to a verified licensed helpline/counselor rather than dropping numbers cold.']
          ],
          branches: [
            ['Ethics Core', ['Competence Limits', 'No BA Diagnosis', 'Dual Relationships']],
            ['Listening Craft', ['Reflective Empathy', 'Open Non-Judgment', 'No Instant Fix']],
            ['Safety Rules', ['Explain Limits Early', 'Harm Escalation', 'Supervisor Notify']],
            ['Referral Prep', ['Campus Counseling', 'Tele-MANAS / Verified', 'Warm Handoff']]
          ],
          realLife: [
            'Declining respectfully when a friend asks `"Can you officially diagnose my cousin’s OCD from this checklist?"` and guiding them to RCI-licensed clinical care.',
            'Replacing dismissive `"Think positive!"` with calm empathetic validation during peer listening exercises.',
            'Clearly stating confidentiality boundaries upfront before any structured intake practice session.'
          ],
          mistakes: [
            'Practicing pseudo-therapy or giving diagnostic labels casually based on undergraduate textbooks ("You definitely have BPD!").',
            'Promising `"No matter what you tell me—even suicide plans—I will keep 100% secret!"` (dangerous & violates ethical duty of safety care!).'
          ],
          practicalGoals: [
            'Map 5 realistic scenarios cleanly into "BA Peer/Psychoeducation Support" vs "Immediate Licensed Clinical Referral".',
            'Rewrite 5 dismissive advice-giving responses into warm non-judgmental Reflective Listening statements.',
            'Draft a clear Informed Confidentiality & Warm Referral Card listing verified national/campus care pathways.'
          ],
          expectedOutputs: [
            'Scope-of-Practice Triage Scenarios',
            'Reflective Listening Dialogue Sheet',
            'Ethical Confidentiality & Referral Guide'
          ],
          quizzes: [
            { q: 'After completing a BA in Psychology, may a graduate ethically conduct independent clinical diagnoses or psychotherapy without postgraduate clinical training/licensure?', opts: ['Yes, BA is full license', 'No—practicing outside verified Scope of Competence violates core APA/RCI psychological ethics; refer to licensed professionals', 'Only on family members', 'Only online'], ans: 'B', exp: 'Clear competence boundaries protect clients from misdiagnosis and harm.', hint: 'Strict scope-of-competence ethics.', lvl: 'Beginner' },
            { q: 'Which response demonstrates authentic Reflective Listening rather than dismissive unsolicited advice?', opts: ['"Just wake up early and stop stressing!"', '"It sounds exhausting trying to focus on finals while carrying everything at home—what feels heaviest right now?"', '"Everyone fails sometimes, move on"', '"My cousin felt worse"'], ans: 'B', exp: 'Validation + open gentle curiosity builds real emotional safety.', hint: 'Validate emotion + core context.', lvl: 'Beginner' },
            { q: 'Why explain **Limits of Confidentiality** (self-harm/safety exceptions) at the VERY START rather than waiting until someone discloses danger?', opts: ['Informed consent respects participant autonomy so surprises don’t shatter trust during a crisis', 'Saves time later', 'Forbids talking', 'Required only for research papers'], ans: 'A', exp: 'Transparent upfront disclosure honors autonomy and crisis duty of care simultaneously.', hint: 'Transparent upfront informed consent.', lvl: 'Beginner' },
            { q: 'What is a "Dual Relationship" hazard in counseling & psychology ethics?', opts: ['Providing formal counseling support to your own close friend, sibling, or employee where personal ties impair objectivity', 'Talking to two clients in one day', 'Using two notebooks', 'Co-authoring papers'], ans: 'A', exp: 'Dual/multiple relationships blur boundaries and compromise professional judgment.', hint: 'Conflict of personal & helper roles.', lvl: 'Intermediate' },
            { q: 'How does a "Warm Referral" differ from handing someone a dusty helpline sheet at the door?', opts: ['Walking through options collaboratively, checking comfort/availability, and supporting the initial connection with consent', 'Calling without asking consent', 'Refusing help abruptly', 'Diagnosing before referring'], ans: 'A', exp: 'Warm handoffs cut drop-off sharply when distressed people feel overwhelmed.', hint: 'Supportive guided transition.', lvl: 'Intermediate' },
            { q: 'If a peer says `"I feel completely hopeless and have a plan to hurt myself tonight,"` what is the immediate ethical priority?', opts: ['Stay calm, do not leave them isolated alone if in immediate danger, and immediately engage emergency/campus clinical crisis support & guardians as protocol requires', 'Promise absolute secrecy forever', 'Give a 5-point study timetable', 'Wait 2 weeks'], ans: 'A', exp: 'Imminent life-safety overrides routine confidentiality every time.', hint: 'Imminent safety care first.', lvl: 'Intermediate' },
            { q: 'Why does the Biopsychosocial Framework view distress across Biological, Psychological, AND Social-Environmental factors together?', opts: ['Prevents blaming purely individual willpower while accounting for sleep/medical health, thought patterns, and financial/family stress simultaneously', 'Ignores emotions', 'Replaces medicine', 'Only studies biology'], ans: 'A', exp: 'Holistic biopsychosocial framing avoids reductionist one-factor errors.', hint: 'Multi-factor holistic lens.', lvl: 'Advanced' },
            { q: 'Why avoid sharing anonymized juicy client/peer stories for laughs on social media or WhatsApp even after hiding real names?', opts: ['Unique specifics often still make individuals recognizable ("deductive disclosure") and erode public trust in mental health spaces', 'WhatsApp blocks long stories', 'Fonts turn gray', 'Saves 1 KB'], ans: 'A', exp: 'Respecting dignity includes preventing deductive re-identification and casual gossip.', hint: 'Dignity & deductive privacy.', lvl: 'Advanced' },
            { q: 'Why do professional counselors themselves rely on regular Clinical Supervision and personal self-care boundaries?', opts: ['Prevents burnout, blind-spot countertransference, and subtle boundary drift across heavy emotional work', 'Supervisors do their paperwork', 'Required only in Year 1', 'Doubles salary'], ans: 'A', exp: 'Ongoing supervision sustains ethical clarity and sustainable care.', hint: 'Prevent burnout & blind spots.', lvl: 'Advanced' }
          ]
        })
      ]
    }
  }
];
