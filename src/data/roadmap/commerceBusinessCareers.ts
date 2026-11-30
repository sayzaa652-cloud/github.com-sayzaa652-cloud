import { CareerPathwayDefinition, CareerStage, RoadmapSkillNode } from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

interface CommerceBlueprint {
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

function makeCommerceStages(role: string, certNote: string): CareerStage[] {
  return [
    {
      stageNumber: 1,
      title: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
      subtitle: `Understand business terminology, numbers, and core workflows in ${role}`,
      summary: `Build reliable intuition for how businesses earn money, manage obligations, and organize structured records in ${role}.`,
      educationAdaptation: {
        intermediate: `Focus on Commerce/Accounts/Economics clarity in Class 11–12 and practice simple Excel tracking sheets.`,
        undergraduate: `Connect B.Com / BBA / BMS coursework to real company reports, spreadsheets, and entry-level case exercises.`,
        graduate: `Audit your fundamentals against job descriptions and refresh core Excel, domain regulations, and analytical speed.`
      }
    },
    {
      stageNumber: 2,
      title: 'Stage 2: Core Domain Execution & Tools',
      subtitle: `Learn the primary frameworks, software, and compliance rules used by ${role} practitioners`,
      summary: `Move from theory to repeatable execution using industry-standard tools, clean workflows, and real business templates.`,
      educationAdaptation: {
        intermediate: `Explore free software walk-throughs and understand what junior analysts or associates actually build daily.`,
        undergraduate: `Practice hands-on exercises alongside semester exams and explore internships or college commerce-club projects.`,
        graduate: `Target domain credentials (${certNote}) while building realistic work samples you can walk through in interviews.`
      }
    },
    {
      stageNumber: 3,
      title: 'Stage 3: Analytical Reasoning & Reporting',
      subtitle: 'Turn raw transactions, campaigns, or operational metrics into clear management decisions',
      summary: 'Combine quantitative checks, structured reporting, and stakeholder communication to explain why numbers moved.',
      educationAdaptation: {
        intermediate: 'Practice summarizing what a simple table or chart means in 3 clear sentences.',
        undergraduate: 'Build dashboards, variance tables, or strategy briefs from realistic multi-month sample datasets.',
        graduate: 'Simulate real workplace deliverables: monthly review decks, diagnostic memos, and exception reports.'
      }
    },
    {
      stageNumber: 4,
      title: 'Stage 4: Applied Portfolio & Professional Readiness',
      subtitle: 'Demonstrate verifiable judgment, ethics, and job-ready deliverables',
      summary: 'Package practical projects cleanly, master structured interview scenarios, and build ethical workplace habits.',
      educationAdaptation: {
        intermediate: 'Keep an organized folder of college/school case summaries and spreadsheet exercises.',
        undergraduate: 'Publish 2 portfolio case studies or live internship summaries and practice structured commerce interviews.',
        graduate: 'Refine your CV around measurable problem-solving projects, prepare live case walk-throughs, and apply strategically.'
      }
    }
  ];
}

const COMMERCE_BLUEPRINTS: CommerceBlueprint[] = [
  {
    id: 'accounting',
    title: 'Accounting',
    tagline: 'Record, classify, reconcile, and report financial transactions accurately so organizations know their true financial health.',
    educationSystemNote: 'In India, Accounting careers span B.Com/M.Com roles as well as statutory credentials like CA (ICAI), CMA (ICMAI), CS, ACCA, or CPA.',
    about: {
      whatIsIt: 'Accounting is the structured language of business—tracking every rupee earned, spent, owed, or owned into reliable ledgers and financial statements.',
      whatProfessionalsDo: 'Accountants maintain books of accounts, reconcile bank and vendor balances, verify invoices, file statutory returns (GST, TDS), and prepare Balance Sheets, P&L statements, and Cash Flow reports.',
      dailyResponsibilities: [
        'Record sales, purchase, expense, and payroll journal entries accurately',
        'Reconcile bank statements, vendor ledgers (Accounts Payable), and customer dues (Accounts Receivable)',
        'Verify GST invoices, input tax credits, and TDS deductions before monthly deadlines',
        'Prepare month-end trial balances, depreciation schedules, and variance notes'
      ],
      whereTheyWork: ['Corporate finance teams', 'Chartered Accountancy & audit firms', 'Manufacturing & retail companies', 'Startups & SaaS firms', 'Accounting KPOs & shared service centers'],
      relevantIndustries: ['Professional Services & CA Firms', 'Banking & Financial Services', 'Manufacturing & FMCG', 'E-commerce & Technology', 'Healthcare & Infrastructure'],
      careerOpportunities: ['Accounts Executive', 'Junior Accountant', 'General Ledger Specialist', 'Management Accountant', 'Finance Controller / Chartered Accountant'],
      educationalQualifications: [
        'B.Com / BBA (Finance & Accounting) for corporate entry roles',
        'CA (ICAI) or CMA (ICMAI) for statutory audit, signing authority, or senior controllership',
        'Practical fluency in Excel, TallyPrime / Zoho Books / ERP (SAP/Oracle basics)'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Accuracy, patience, and deadline discipline matter more than flashy speed—monthly closes (GST/TDS/payroll) follow strict calendars.',
        'Modern accounting relies heavily on software automation; accountants must understand accounting logic deeply to spot system errors rather than merely typing bills.'
      ]
    },
    stages: makeCommerceStages('Accounting', 'CA / CMA / Tally & GST certification'),
    nodes: [
      buildSkillNode({
        id: 'acc-double-entry',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Double-Entry Bookkeeping & Accounting Cycle',
        level: 'Foundation',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Mastering debits, credits, the accounting equation (Assets = Liabilities + Equity), trial balances, accruals, and how transactions flow into P&L and Balance Sheet.',
        whyItMatters: 'Every ERP and accounting software runs on double-entry logic; without it, you cannot diagnose misclassified entries.',
        whereUsedInRealWork: 'Daily journal postings, month-end accrual adjustments, and preparing audit-ready trial balances.',
        whatToLearn: [
          'Accounting equation and Golden Rules / Modern classification of accounts',
          'Journal entries, ledgers, trial balance, and adjusting entries (accruals, prepayments, depreciation)',
          'Distinguishing Profit & Loss (performance) vs. Balance Sheet (position) vs. Cash Flow'
        ],
        learningGuidance: [
          {
            heading: '1. Modern Debit & Credit Intuition',
            explanation: 'Instead of memorizing mechanical rules blindly, track whether Assets/Expenses rise (Debit) or Liabilities/Income/Equity rise (Credit).',
            keyConcepts: ['Accounting Equation', 'Chart of Accounts', 'Accrual vs Cash basis']
          },
          {
            heading: '2. Reading the Three Financial Statements Together',
            explanation: 'Trace how a credit sale affects Revenue in the P&L, Accounts Receivable on the Balance Sheet, and later Cash Flow when paid.',
            keyConcepts: ['Trial Balance', 'Income Statement', 'Balance Sheet', 'Cash Flow linkage']
          }
        ],
        freeResources: [
          { title: 'Accounting Principles Free Course', provider: 'AccountingCoach', url: 'https://www.accountingcoach.com/', resourceType: 'Free Course' },
          ytSearchResource('Double Entry Accounting & Trial Balance Explained', 'double entry accounting journal entries trial balance beginners')
        ],
        practicalActivity: {
          title: '30-Transaction Monthly Bookkeeping Cycle',
          steps: [
            'Invent 30 realistic transactions for a small trading shop (capital, rent, inventory purchase, credit sales, utilities).',
            'Post journal entries, summarize into a Trial Balance, and prepare a simple P&L and Balance Sheet.'
          ],
          outcome: 'Clean balanced financial statements created from raw transactions.'
        },
        handsOnProjectId: 'acc-proj-1',
        jobDescriptionRelevance: 'Listed on virtually 100% of Junior Accountant and Accounts Executive job postings.',
        prerequisiteIds: [],
        nextRecommendedIds: ['acc-excel-basics', 'acc-tally-erp']
      }),
      buildSkillNode({
        id: 'acc-excel-basics',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Accounting Schedules',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Accountants manage fixed-asset registers, expense trackers, and bank reconciliations in spreadsheets every day.',
        whereUsedInRealWork: 'Preparing prepaid expense trackers, aging schedules, and variance tables.',
        handsOnProjectId: 'acc-proj-1',
        jobDescriptionRelevance: 'Employers test basic Excel accuracy before trusting candidates with ledgers.',
        prerequisiteIds: ['acc-double-entry'],
        nextRecommendedIds: ['acc-excel-recon']
      }),
      buildSkillNode({
        id: 'acc-tally-erp',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Accounting Software (TallyPrime / Zoho Books) & GST Basics',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Operating structured accounting software to configure ledgers, record vouchers, track inventory/receivables, and reconcile GST invoices.',
        whyItMatters: 'Indian SMEs, CA firms, and mid-size companies operate daily ledgers in TallyPrime, Zoho Books, or cloud ERPs.',
        whereUsedInRealWork: 'Voucher entry, GST invoice validation, GSTR-2B reconciliation, and TDS ledger checks.',
        whatToLearn: [
          'Creating company profiles, Chart of Accounts, and GST/TDS ledger masters',
          'Recording Payment, Receipt, Sales, Purchase, Contra, and Journal vouchers',
          'Generating Trial Balance, Day Book, Ageing Reports, and GST summaries'
        ],
        learningGuidance: [
          {
            heading: '1. Clean Master Setup Prevents Reporting Errors',
            explanation: 'Mapping GST tax rates, HSN codes, and vendor PAN/TDS categories accurately during setup stops downstream compliance mismatches.',
            keyConcepts: ['Voucher types', 'Party masters', 'CGST/SGST/IGST ledgers']
          }
        ],
        freeResources: [
          { title: 'GST Portal Learning & Help', provider: 'GST Council India', url: 'https://www.gst.gov.in/help/helpmodules', resourceType: 'Official Docs' },
          ytSearchResource('TallyPrime Full Practical Course with GST', 'TallyPrime full course GST voucher entry reconciliation')
        ],
        practicalActivity: {
          title: 'Vendor & Sales Ledger Workflow Simulation',
          steps: [
            'Map 10 sample supplier and customer invoices with GST breakups into a structured voucher log.',
            'Verify total Output GST minus Input Tax Credit payable.'
          ],
          outcome: 'Practical grasp of voucher controls and GST ledger matching.'
        },
        handsOnProjectId: 'acc-proj-2',
        jobDescriptionRelevance: 'Hands-on TallyPrime / Zoho Books / ERP voucher familiarity is frequently required in entry-level commerce roles.',
        prerequisiteIds: ['acc-double-entry'],
        nextRecommendedIds: ['acc-excel-recon']
      }),
      buildSkillNode({
        id: 'acc-excel-recon',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Reconciliations & Intermediate Excel (XLOOKUP, Pivot Tables)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Comparing 500 bank lines or GSTR-2B supplier rows manually fails under pressure; XLOOKUP and Pivot Tables spot mismatches in minutes.',
        whereUsedInRealWork: 'Bank reconciliation statements (BRS), vendor ledger matching, and AP/AR aging summaries.',
        handsOnProjectId: 'acc-proj-2',
        jobDescriptionRelevance: 'VLOOKUP/XLOOKUP and Pivot Tables appear in nearly all corporate finance & accounting tests.',
        prerequisiteIds: ['acc-excel-basics', 'acc-tally-erp'],
        nextRecommendedIds: ['acc-financial-close']
      }),
      buildSkillNode({
        id: 'acc-financial-close',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Month-End Close & Financial Statement Review',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Executing an organized monthly close checklist—verifying accruals, depreciation, cash reconciliations, and drafting clear variance notes for management.',
        whyItMatters: 'Separates data-entry clerks from reliable accountants who catch misstatements before audit.',
        whereUsedInRealWork: 'Monthly close calendars, statutory audit schedules, and MIS packs.',
        whatToLearn: [
          'Structured month-end close checklist (Cash, AR, AP, Inventory, Fixed Assets, Tax)',
          'Identifying anomalies like negative balances or sudden expense spikes',
          'Writing concise variance explanations'
        ],
        learningGuidance: [
          {
            heading: '1. Audit Trail Discipline',
            explanation: 'Always store invoice backups, working formulas, and clear reconciliation notes so an external auditor or manager can verify every number independently.',
            keyConcepts: ['Month-end checklist', 'Supporting schedules', 'Variance analysis']
          }
        ],
        freeResources: [
          { title: 'IFRS Foundation Educational Materials', provider: 'IFRS', url: 'https://www.ifrs.org/supporting-implementation/', resourceType: 'Official Docs' },
          ytSearchResource('Month End Close Process & Reconciliations Explained', 'accounting month end close checklist bank reconciliation variance')
        ],
        practicalActivity: {
          title: 'Build a Month-End Close Checklist & Variance Summary',
          steps: [
            'Compare two simulated months of P&L expenses.',
            'Highlight top 3 variances above 10% and write a clear 1-paragraph management explanation.'
          ],
          outcome: 'Interview-ready demonstration of close ownership.'
        },
        handsOnProjectId: 'acc-proj-2',
        jobDescriptionRelevance: 'Shows employers you understand end-to-end ledger integrity, not isolated entries.',
        prerequisiteIds: ['acc-excel-recon'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['General ledger accounting', 'Bank & vendor reconciliations', 'GST & TDS compliance support', 'Month-end close schedules'],
      technicalSkills: ['Double-entry bookkeeping', 'Trial Balance & Financial Statements', 'Intermediate Excel (XLOOKUP, SUMIFS, Pivot Tables)', 'Accounting ERP / TallyPrime'],
      softSkills: ['Attention to detail', 'Ethical integrity', 'Deadline ownership', 'Clear written notes'],
      softwareAndTools: ['Microsoft Excel', 'TallyPrime / Zoho Books', 'QuickBooks / SAP FICO / Oracle basics', 'GST Portal'],
      commonResponsibilities: ['Posting & verifying invoices', 'Reconciling bank statements and supplier accounts', 'Supporting internal and statutory audits'],
      typicalWorkTasks: ['Matching 200+ bank transactions against book ledgers', 'Preparing monthly Accounts Receivable aging alerts', 'Compiling TDS deduction sheets'],
      qualificationsNeeded: ['B.Com / M.Com / BBA Finance', 'Optional professional tracks: CA / CMA / ACCA for senior/signing roles'],
      waysToDemonstrateCompetency: ['Documented mock full-cycle bookkeeping workbook', 'Automated BRS Excel reconciliation template using XLOOKUP'],
      honestyNote: 'Accounting hiring depends heavily on accuracy, ethics, and employer-specific ERP rules; real workplace experience builds speed over time.'
    },
    practicalProjects: [
      {
        id: 'acc-proj-1',
        title: 'End-to-End Small Business Bookkeeping & Financial Statements Workbook',
        level: 'Beginner',
        purpose: 'Simulate one full month of transactions from raw vouchers through Trial Balance, P&L, and Balance Sheet in Excel.',
        skillsRequired: ['Double-entry logic', 'Excel formulas', 'Balance Sheet balancing'],
        instructions: 'Create a structured Excel workbook with separate tabs for Chart of Accounts, Journal Entries, Trial Balance (using SUMIFS), P&L, and Balance Sheet.',
        stepsToComplete: [
          'Set up 15 account codes across Assets, Liabilities, Equity, Revenue, and Expenses.',
          'Enter 30 balanced debit/credit rows.',
          'Use SUMIFS to aggregate ledger balances automatically into Trial Balance, P&L, and Balance Sheet.'
        ],
        toolsRequired: ['Microsoft Excel or Google Sheets'],
        whatYouWillLearn: ['Automated ledger roll-ups', 'Zero-difference balancing checks', 'Accrual adjustment logic'],
        whatYouCanDemonstrate: 'Formula-driven accounting judgment rather than static manual totals.'
      },
      {
        id: 'acc-proj-2',
        title: 'Automated Bank & GST Invoice Reconciliation Tracker',
        level: 'Intermediate',
        purpose: 'Replicate a core corporate accounting task: spotting unmatched payments, bank charges, and missing vendor GST bills.',
        skillsRequired: ['XLOOKUP', 'Pivot Tables', 'Reconciliation logic'],
        instructions: 'Compare a simulated 150-row bank statement against a 150-row Cash Book using formulas to flag timing differences and missing entries.',
        stepsToComplete: [
          'Match Reference IDs with XLOOKUP and IFERROR.',
          'Categorize unmatched items into "Cheque Issued Not Cleared", "Bank Charges", or "Missing Entry".',
          'Summarize reconciliation status in a management Pivot summary.'
        ],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Fast reconciliation techniques', 'Exception reporting'],
        whatYouCanDemonstrate: 'Practical readiness for Accounts Executive and Audit Assistant interviews.'
      }
    ]
  },

  {
    id: 'finance',
    title: 'Finance',
    tagline: 'Manage capital, cash flow, risk, budgeting, and funding decisions across organizations and financial markets.',
    educationSystemNote: 'Finance careers accommodate B.Com/BBA/Economics graduates, MBAs in Finance, and credentials such as CFA or FRM.',
    about: {
      whatIsIt: 'Finance focuses on how money is raised, allocated, invested, and safeguarded over time—balancing return, liquidity, and risk.',
      whatProfessionalsDo: 'Finance professionals build cash-flow forecasts, evaluate investment proposals, manage working capital, monitor debt/equity funding, and advise leadership on financial risks.',
      dailyResponsibilities: [
        'Track cash inflows, outflows, and short-term working capital needs',
        'Prepare annual budgets and monthly actual-vs-budget variance reviews',
        'Evaluate capital expenditure proposals using Time Value of Money (NPV/IRR)',
        'Monitor credit exposure, interest rate risks, and debt covenants'
      ],
      whereTheyWork: ['Corporate Treasury & FP&A departments', 'Commercial & Investment Banks', 'Asset management & fintech companies', 'Corporate consulting firms'],
      relevantIndustries: ['Corporate Enterprises', 'Banking & Fintech', 'Insurance', 'Infrastructure & Energy', 'Venture & Private Equity'],
      careerOpportunities: ['Corporate Finance Analyst', 'Treasury Associate', 'FP&A Analyst', 'Credit Analyst', 'Finance Manager / CFO track'],
      educationalQualifications: ['B.Com / BBA / B.A. Economics / B.Tech', 'MBA Finance or CFA (Chartered Financial Analyst) for institutional investment & senior corporate roles'],
      thingsToUnderstandBeforeChoosing: [
        'Finance is forward-looking and decision-oriented, unlike backward-looking bookkeeping—comfort with uncertainty and assumptions is vital.',
        'Strong command of accounting statements is mandatory because financial models rely on accurate historical financials.'
      ]
    },
    stages: makeCommerceStages('Finance', 'CFA / NISM / MBA Finance'),
    nodes: [
      buildSkillNode({
        id: 'fin-tvm-statements',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Time Value of Money & Financial Statement Literacy',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding discounting, compounding, NPV, IRR, working capital, and interpreting P&L, Balance Sheet, and Cash Flow.',
        whyItMatters: 'Every loan, bond, stock, and factory expansion decision rests on valuing future cash flows today.',
        whereUsedInRealWork: 'Capital budgeting approvals, loan amortization checks, and corporate liquidity reviews.',
        whatToLearn: ['Present Value, Future Value, Compounding, Annuity basics', 'NPV & IRR decision rules', 'Free Cash Flow vs Accounting Net Profit'],
        learningGuidance: [
          {
            heading: '1. Cash Is King: Why Profit ≠ Cash',
            explanation: 'A profitable company can still run out of cash if receivables pile up or inventory sits unsold. Always examine Working Capital and Operating Cash Flow.',
            keyConcepts: ['Working Capital', 'Discount Rate (WACC concept)', 'NPV vs IRR']
          }
        ],
        freeResources: [
          { title: 'Corporate Finance & Markets Intro', provider: 'Khan Academy', url: 'https://www.khanacademy.org/economics-finance-domain/core-finance', resourceType: 'Free Course' },
          ytSearchResource('Time Value of Money NPV IRR Explained Clearly', 'time value of money NPV IRR corporate finance beginners')
        ],
        practicalActivity: {
          title: 'Compare Two Capital Projects Using NPV & Payback',
          steps: ['Model 5-year cash inflows for two equipment options in Excel.', 'Use =NPV() and =IRR() functions to decide which creates more value at a 12% hurdle rate.'],
          outcome: 'Quantitative project evaluation sheet.'
        },
        handsOnProjectId: 'fin-proj-1',
        jobDescriptionRelevance: 'Core screening topic for Corporate Finance, Treasury, and Banking interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['fin-excel']
      }),
      buildSkillNode({
        id: 'fin-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals & Financial Functions',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Spreadsheets remain the universal calculator of corporate finance teams globally.',
        whereUsedInRealWork: 'Budget trackers, loan schedules (=PMT), and financial ratio tables.',
        handsOnProjectId: 'fin-proj-1',
        jobDescriptionRelevance: 'Zero-error Excel formula fluency is expected on day one.',
        prerequisiteIds: ['fin-tvm-statements'],
        nextRecommendedIds: ['fin-excel-modeling']
      }),
      buildSkillNode({
        id: 'fin-excel-modeling',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Intermediate Excel, Ratio Analysis & Budgeting',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Cleaning multi-department expense exports and slicing budget variances via Pivot Tables and SUMIFS drives FP&A work.',
        whereUsedInRealWork: 'Annual operating budgets, liquidity ratios, and monthly KPI packs.',
        handsOnProjectId: 'fin-proj-2',
        jobDescriptionRelevance: 'FP&A and Treasury teams require XLOOKUP, SUMIFS, and dynamic Pivot reporting.',
        prerequisiteIds: ['fin-excel'],
        nextRecommendedIds: ['fin-risk-capital']
      }),
      buildSkillNode({
        id: 'fin-risk-capital',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Working Capital, Capital Structure & Risk Management',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Balancing debt vs. equity financing, managing cash conversion cycles, and understanding interest rate and currency risks.',
        whyItMatters: 'Smart capital structure protects companies during downturns and lowers financing cost.',
        whereUsedInRealWork: 'Treasury cash forecasting, creditworthiness evaluations, and debt schedule management.',
        whatToLearn: ['Receivable Days, Payable Days, Inventory Days (Cash Conversion Cycle)', 'Debt-to-Equity & Interest Coverage ratios', 'Sensitivity & scenario analysis (Best/Base/Worst case)'],
        learningGuidance: [
          {
            heading: '1. Scenario Thinking',
            explanation: 'Never build a single-number forecast; test how profit and cash react if sales drop 15% or interest rates rise 2%.',
            keyConcepts: ['Cash Conversion Cycle', 'Leverage & Coverage Ratios', 'Sensitivity Tables']
          }
        ],
        freeResources: [
          { title: 'Corporate Finance Institute Free Resources', provider: 'CFI', url: 'https://corporatefinanceinstitute.com/resources/', resourceType: 'Guide' },
          ytSearchResource('Working Capital & Financial Ratios Explained', 'working capital cash conversion cycle financial ratios analysis')
        ],
        practicalActivity: {
          title: '3-Scenario Cash Flow Stress Test',
          steps: ['Build a 12-month cash forecast with Base, Optimistic (+15% revenue), and Conservative (-20% revenue) cases.', 'Identify which month shows minimum cash balance.'],
          outcome: 'Scenario-tested cash liquidity plan.'
        },
        handsOnProjectId: 'fin-proj-2',
        jobDescriptionRelevance: 'Demonstrates commercial judgment sought in Corporate Finance & Treasury roles.',
        prerequisiteIds: ['fin-excel-modeling'],
        nextRecommendedIds: ['fin-storytelling']
      }),
      buildSkillNode({
        id: 'fin-storytelling',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Executive Finance Communication & Variance Memos',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Senior leaders rely on finance teams to translate dense tables into clear business trade-offs.',
        whereUsedInRealWork: 'Monthly CFO reviews, budget approval decks, and lender updates.',
        handsOnProjectId: 'fin-proj-2',
        jobDescriptionRelevance: 'Stakeholder presentation skills differentiate analysts ready for manager tracks.',
        prerequisiteIds: ['fin-risk-capital'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Budgeting & forecasting', 'Financial ratio & variance analysis', 'Cash flow management', 'Scenario modeling'],
      technicalSkills: ['Financial accounting interpretation', 'Time Value of Money (NPV/IRR)', 'Intermediate Excel & financial functions', 'Sensitivity analysis'],
      softSkills: ['Commercial judgment', 'Structured communication', 'Integrity under pressure'],
      softwareAndTools: ['Microsoft Excel', 'Power BI / ERP reporting modules', 'PowerPoint / Google Slides'],
      commonResponsibilities: ['Monitoring cash balances & working capital', 'Explaining monthly revenue/cost variances', 'Preparing investment business cases'],
      typicalWorkTasks: ['Updating 13-week rolling cash forecasts', 'Computing Debt-Service Coverage & ROI metrics for new projects'],
      qualificationsNeeded: ['Bachelor’s in Commerce/Finance/Economics', 'MBA Finance, CFA, or NISM modules valued for specialized tracks'],
      waysToDemonstrateCompetency: ['Public company ratio & cash-flow memo', '12-month startup budget & sensitivity model'],
      honestyNote: 'Titles vary significantly across banks, startups, and corporations; verifiable Excel models matter greatly in interviews.'
    },
    practicalProjects: [
      {
        id: 'fin-proj-1',
        title: '5-Year Capital Investment & Loan Evaluation Model',
        level: 'Beginner',
        purpose: 'Evaluate whether expanding a small business unit makes financial sense using NPV, IRR, and debt repayment schedules.',
        skillsRequired: ['Excel formulas', 'NPV/IRR', 'Loan amortization'],
        instructions: 'Construct an interactive Excel model testing upfront capex, revenue growth, operating margins, and bank loan EMI using =PMT().',
        stepsToComplete: ['Build assumptions tab with clearly colored inputs.', 'Project 5 years of cash flows and loan interest/principal split.', 'Calculate NPV, IRR, and Payback Period.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Dynamic Excel modeling hygiene', 'Investment appraisal rules'],
        whatYouCanDemonstrate: 'Ability to connect operational assumptions to cash return metrics.'
      },
      {
        id: 'fin-proj-2',
        title: 'Listed Company Financial Health & Liquidity Scorecard',
        level: 'Intermediate',
        purpose: 'Assess 3 years of real annual report financials for an Indian or global listed firm.',
        skillsRequired: ['Ratio analysis', 'Variance commentary', 'Executive brief writing'],
        instructions: 'Extract Revenue, EBITDA, Net Profit, Debt, Cash, and Working Capital from a public annual report and evaluate financial resilience.',
        stepsToComplete: ['Compute Profitability, Liquidity, Leverage, and Efficiency ratios across 3 years.', 'Benchmark key margins against one peer competitor.', 'Write a 1-page financial health memo.'],
        toolsRequired: ['Microsoft Excel', 'Company Annual Report PDF'],
        whatYouWillLearn: ['Reading real annual reports', 'Benchmarking financial performance'],
        whatYouCanDemonstrate: 'Real-world corporate financial literacy beyond classroom problems.'
      }
    ]
  },

  {
    id: 'financial-analysis',
    title: 'Financial Analysis',
    tagline: 'Analyze financial statements, build 3-statement models, track KPIs, and forecast performance to guide management or investment choices.',
    about: {
      whatIsIt: 'Financial Analysis transforms historical financial data and operational drivers into structured forecasts, valuation ranges, and variance insights.',
      whatProfessionalsDo: 'Financial Analysts build integrated 3-statement models, track unit economics, prepare FP&A dashboards, and assess company profitability and valuation.',
      dailyResponsibilities: [
        'Analyze monthly actuals vs. budget across business units',
        'Build and maintain driver-based revenue and cost models in Excel',
        'Create executive dashboards (Excel / Power BI) tracking gross margin, burn rate, or EBITDA',
        'Prepare concise commentary explaining financial trends to leadership'
      ],
      whereTheyWork: ['Corporate FP&A teams', 'Equity & credit research firms', 'Consulting & transaction advisory practices', 'High-growth startups & MNCs'],
      relevantIndustries: ['Technology & SaaS', 'Banking & Financial Services', 'Consulting', 'Retail & Consumer Goods', 'Manufacturing'],
      careerOpportunities: ['Junior Financial Analyst', 'FP&A Analyst', 'Financial Modeling Associate', 'Senior Financial Analyst', 'Finance Business Partner'],
      educationalQualifications: ['B.Com / BBA / Economics / Engineering + Finance coursework', 'CFA / FMVA / MBA Finance valued for competitive analytical roles'],
      thingsToUnderstandBeforeChoosing: [
        'Clean spreadsheet design matters enormously—messy hardcoded numbers break trust immediately.',
        'Expect a mix of spreadsheet modeling, SQL/Power BI data pulls, and executive storytelling.'
      ]
    },
    stages: makeCommerceStages('Financial Analysis', 'CFA Level I / Financial Modeling certifications'),
    nodes: [
      buildSkillNode({
        id: 'fa-excel-base',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Excel Fundamentals & Financial Hygiene',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Financial analysts spend hours daily inside spreadsheets; clean structure is non-negotiable.',
        whereUsedInRealWork: 'Revenue schedules, expense trackers, and raw dataset checks.',
        handsOnProjectId: 'fa-proj-1',
        jobDescriptionRelevance: 'Baseline requirement across all Financial Analyst job descriptions.',
        prerequisiteIds: [],
        nextRecommendedIds: ['fa-excel-inter']
      }),
      buildSkillNode({
        id: 'fa-excel-inter',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Intermediate Excel: XLOOKUP, SUMIFS & Pivot Variance Tables',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Budget vs. Actual comparisons across dozens of cost centers rely directly on SUMIFS, XLOOKUP, and Pivot Tables.',
        whereUsedInRealWork: 'Monthly FP&A variance packs and cost-center reporting.',
        handsOnProjectId: 'fa-proj-1',
        jobDescriptionRelevance: 'Tested directly in practically every Financial Analyst Excel assignment.',
        prerequisiteIds: ['fa-excel-base'],
        nextRecommendedIds: ['fa-three-statement', 'fa-powerbi']
      }),
      buildSkillNode({
        id: 'fa-three-statement',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: '3-Statement Financial Modeling & Driver Forecasting',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Linking Income Statement, Balance Sheet, and Cash Flow Statement dynamically in Excel so changing a single growth or margin assumption updates every statement cleanly.',
        whyItMatters: 'Core technical skill separating generalists from true Financial Analysts.',
        whereUsedInRealWork: '5-year strategic plans, M&A models, and debt-capacity reviews.',
        whatToLearn: [
          'Forecasting revenue via price × volume drivers rather than arbitrary flat % guesses',
          'Linking Net Income, Depreciation, Capex, Working Capital, and Cash Balance',
          'Checking Balance Sheet equilibrium (Assets - Liabilities - Equity = 0)'
        ],
        learningGuidance: [
          {
            heading: '1. Color-Coding & Formula Discipline',
            explanation: 'Use blue font for hardcoded historical inputs, black for same-sheet formulas, and green for cross-sheet links so anyone auditing your workbook follows logic instantly.',
            keyConcepts: ['Driver-based revenue', 'Working capital schedule', 'Zero-check Balance Sheet']
          }
        ],
        freeResources: [
          { title: 'ASimpleModel Financial Modeling Basics', provider: 'ASimpleModel', url: 'https://www.asimplemodel.com/', resourceType: 'Free Course' },
          ytSearchResource('3 Statement Financial Modeling in Excel Step by Step', '3 statement financial modeling in Excel beginners step by step')
        ],
        practicalActivity: {
          title: 'Build a Linked 3-Year Historical + 3-Year Forecast Model',
          steps: ['Take 3 years of simplified financials for a listed firm.', 'Link P&L, Balance Sheet, and Cash Flow cleanly with zero Balance Sheet errors.'],
          outcome: 'Clean integrated financial model.'
        },
        handsOnProjectId: 'fa-proj-2',
        jobDescriptionRelevance: 'Explicitly tested in FP&A, Corporate Finance, and Advisory case rounds.',
        prerequisiteIds: ['fa-excel-inter'],
        nextRecommendedIds: ['fa-storytelling']
      }),
      buildSkillNode({
        id: 'fa-powerbi',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 2,
        title: 'Power BI Financial & KPI Dashboards',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        templateKey: 'power_bi',
        whyItMatters: 'Modern finance teams increasingly deliver automated Power BI margin and revenue dashboards instead of emailing 20 static tabs.',
        whereUsedInRealWork: 'Regional profitability dashboards, revenue mix tracking, and monthly CFO KPI portals.',
        handsOnProjectId: 'fa-proj-1',
        jobDescriptionRelevance: 'Appears steadily in modern FP&A and Commercial Finance job postings.',
        prerequisiteIds: ['fa-excel-inter'],
        nextRecommendedIds: ['fa-storytelling']
      }),
      buildSkillNode({
        id: 'fa-storytelling',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Variance Commentary & Executive Decision Briefs',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Executives ask "why did gross margin fall 2%?"—not "what is cell G42?". Clear narrative turns analysis into action.',
        whereUsedInRealWork: 'Monthly Board decks and Business Review meetings.',
        handsOnProjectId: 'fa-proj-2',
        jobDescriptionRelevance: 'Strong written synthesis accelerates progression toward Finance Business Partner roles.',
        prerequisiteIds: ['fa-three-statement', 'fa-powerbi'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Budget vs Actual variance analysis', '3-statement financial modeling', 'KPI dashboarding', 'Decision support memos'],
      technicalSkills: ['Advanced Excel (XLOOKUP, SUMIFS, Pivot Tables, Modeling)', 'Financial accounting fluency', 'Power BI / SQL basics'],
      softSkills: ['Analytical curiosity', 'Structured business writing', 'Cross-functional collaboration'],
      softwareAndTools: ['Microsoft Excel', 'Microsoft Power BI', 'PowerPoint', 'ERP reporting exports'],
      commonResponsibilities: ['Preparing monthly MIS & variance commentary', 'Maintaining annual forecast models', 'Ad-hoc unit economics analysis'],
      typicalWorkTasks: ['Explaining price vs. volume drivers of revenue change', 'Refreshing weekly Power BI margin dashboards'],
      qualificationsNeeded: ['B.Com / BBA / Economics / Finance / Engineering', 'CFA / FMVA / MBA Finance optional advantage'],
      waysToDemonstrateCompetency: ['Clean 3-statement Excel workbook with zero errors', 'Interactive financial variance dashboard'],
      honestyNote: 'Domain familiarity (SaaS, Retail, Manufacturing) strongly shapes metrics; tailor sample models to real companies.'
    },
    practicalProjects: [
      {
        id: 'fa-proj-1',
        title: 'Monthly Budget vs. Actual FP&A Dashboard',
        level: 'Beginner',
        purpose: 'Build an automated workbook + Power BI report comparing budgeted vs. actual revenue and expenses across departments.',
        skillsRequired: ['SUMIFS', 'Pivot Tables', 'Power BI DAX', 'Variance % logic'],
        instructions: 'Calculate absolute and percentage variances, tagging favorable vs. unfavorable shifts across regions and cost centers.',
        stepsToComplete: ['Clean budget & actual CSV tables.', 'Compute Variance = Actual - Budget and Variance %.', 'Build interactive Power BI or Excel executive summary dashboard.'],
        toolsRequired: ['Microsoft Excel', 'Power BI Desktop'],
        whatYouWillLearn: ['Favorable vs unfavorable variance sign conventions', 'Executive KPI formatting'],
        whatYouCanDemonstrate: 'Immediate readiness for corporate FP&A reporting.'
      },
      {
        id: 'fa-proj-2',
        title: 'Integrated 3-Statement Forecast & Sensitivity Case Study',
        level: 'Intermediate',
        purpose: 'Forecast a public company’s next 3 years of profitability, cash flow, and balance sheet health.',
        skillsRequired: ['3-statement modeling', 'Ratio analysis', 'Sensitivity analysis'],
        instructions: 'Use 3 years of historical public financial statements to project 3 future years under Base, Upside, and Downside assumptions.',
        stepsToComplete: ['Input historical P&L, Balance Sheet, Cash Flow.', 'Model revenue drivers, margins, and working capital days.', 'Verify Balance Sheet check = 0 across all years and summarize insights in 4 slides.'],
        toolsRequired: ['Microsoft Excel', 'PowerPoint'],
        whatYouWillLearn: ['Connecting operational drivers to cash flow', 'Audit-proof Excel formula structure'],
        whatYouCanDemonstrate: 'Professional financial modeling competence.'
      }
    ]
  },

  {
    id: 'business-analytics',
    title: 'Business Analytics',
    tagline: 'Bridge business strategy and data by translating operational, sales, and customer datasets into clear KPIs and profitable decisions.',
    about: {
      whatIsIt: 'Business Analytics combines structured problem-solving, spreadsheets, SQL, and BI dashboards to diagnose business performance and recommend measurable improvements.',
      whatProfessionalsDo: 'Business Analysts investigate why churn rose, which products drive profit, how operations bottleneck, and deliver interactive KPI dashboards and requirement specs.',
      dailyResponsibilities: [
        'Define business questions and KPI formulas with sales, ops, or product teams',
        'Clean and join operational data using Excel, SQL, or Power Query',
        'Design interactive Power BI dashboards with drill-downs and filters',
        'Present clear recommendations backed by revenue, margin, or conversion evidence'
      ],
      whereTheyWork: ['E-commerce & retail companies', 'Consulting firms', 'Banks & fintech', 'SaaS & logistics enterprises'],
      relevantIndustries: ['E-Commerce & Retail', 'Management Consulting', 'Banking & Insurance', 'Supply Chain & Logistics', 'SaaS'],
      careerOpportunities: ['Junior Business Analyst', 'BI / Reporting Analyst', 'Operations Analyst', 'Product / Growth Analyst', 'Analytics Manager'],
      educationalQualifications: ['Any quantitative or commerce degree (BBA, B.Com, B.Sc, B.Tech, Economics)', 'Proven projects in Excel, SQL, Power BI, and structured case thinking'],
      thingsToUnderstandBeforeChoosing: [
        'Business context matters just as much as technical tools—a pretty chart that answers the wrong business question adds zero value.',
        'You will frequently translate vague stakeholder requests into precise data definitions.'
      ]
    },
    stages: makeCommerceStages('Business Analytics', 'PL-300 Power BI / SQL portfolio'),
    nodes: [
      buildSkillNode({
        id: 'ba-excel-1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Excel Fundamentals & Business Metrics',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Spreadsheets are the fastest way to inspect small operational tables, check totals, and compute core business KPIs.',
        whereUsedInRealWork: 'Quick ad-hoc sizing, revenue breakdowns, and sanity-checking exports.',
        handsOnProjectId: 'ba-proj-1',
        jobDescriptionRelevance: 'Expected in 100% of Business Analyst roles.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ba-excel-2']
      }),
      buildSkillNode({
        id: 'ba-excel-2',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Intermediate Excel: Cleaning, XLOOKUP & Pivot Dashboards',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Real company exports arrive messy; cleaning duplicates, blending lookup tables, and slicing KPIs via Pivot Tables happens daily.',
        whereUsedInRealWork: 'Weekly sales reviews, customer cohort summaries, and discount impact checks.',
        handsOnProjectId: 'ba-proj-1',
        jobDescriptionRelevance: 'Almost every Business Analyst screening includes an Excel Pivot/Lookup case.',
        prerequisiteIds: ['ba-excel-1'],
        nextRecommendedIds: ['ba-sql', 'ba-powerbi']
      }),
      buildSkillNode({
        id: 'ba-sql',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 2,
        title: 'SQL Databases for Business Questions',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        templateKey: 'sql_databases',
        whyItMatters: 'Company transaction databases hold millions of rows; SQL lets you extract exact customer and order slices independently.',
        whereUsedInRealWork: 'Querying repeat purchase rate, regional returns, and funnel drop-offs.',
        handsOnProjectId: 'ba-proj-2',
        jobDescriptionRelevance: 'SQL is among the top 2 technical filters for Business Analyst interviews.',
        prerequisiteIds: ['ba-excel-2'],
        nextRecommendedIds: ['ba-powerbi']
      }),
      buildSkillNode({
        id: 'ba-powerbi',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Power BI: Power Query, Star Schema, DAX & Executive Dashboards',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'power_bi',
        whyItMatters: 'Replaces repetitive manual reporting with refreshable multi-table dashboards leadership can slice in real time.',
        whereUsedInRealWork: 'Automated weekly sales, margin, inventory, and customer KPI trackers.',
        handsOnProjectId: 'ba-proj-2',
        jobDescriptionRelevance: 'High-demand BI skill paired directly with Excel and SQL.',
        prerequisiteIds: ['ba-excel-2'],
        nextRecommendedIds: ['ba-comm']
      }),
      buildSkillNode({
        id: 'ba-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Business Problem Framing & Stakeholder Storytelling',
        level: 'Advanced',
        estimatedDuration: '2–3 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Insights only create impact when managers clearly understand what changed, why it matters, and what action to take next.',
        whereUsedInRealWork: 'Weekly Business Reviews (WBRs) and Product/Marketing recommendations.',
        handsOnProjectId: 'ba-proj-2',
        jobDescriptionRelevance: 'Case interviews test structured framing and clarity of recommendations.',
        prerequisiteIds: ['ba-sql', 'ba-powerbi'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Requirement gathering & KPI definition', 'SQL data extraction', 'Power BI / Excel dashboarding', 'Business insight recommendations'],
      technicalSkills: ['Excel (XLOOKUP, SUMIFS, Pivot Tables)', 'SQL (JOINs, GROUP BY, CTEs)', 'Power BI (Power Query, Data Modeling, DAX)'],
      softSkills: ['Structured problem-solving', 'Stakeholder communication', 'Commercial curiosity'],
      softwareAndTools: ['Microsoft Excel', 'PostgreSQL / MySQL', 'Microsoft Power BI', 'PowerPoint'],
      commonResponsibilities: ['Monitoring core revenue & customer KPIs', 'Diagnosing operational bottlenecks', 'Automating recurring management reports'],
      typicalWorkTasks: ['Writing SQL queries to measure customer retention cohorts', 'Building a Power BI sales margin dashboard with regional slicers'],
      qualificationsNeeded: ['Bachelor’s degree in Commerce, Business, Economics, Science, or Engineering', 'Demonstrated analytics portfolio projects'],
      waysToDemonstrateCompetency: ['Clean multi-table Power BI dashboard backed by documented DAX measures', 'SQL business case repository answering 15+ operational questions'],
      honestyNote: 'Tool proficiency gets you shortlisted; clear business reasoning wins offers.'
    },
    practicalProjects: [
      {
        id: 'ba-proj-1',
        title: 'Retail Discount & Profitability Audit in Excel',
        level: 'Beginner',
        purpose: 'Identify whether heavy discounting is hurting net profit across product categories.',
        skillsRequired: ['Data cleaning', 'XLOOKUP', 'Pivot Tables'],
        instructions: 'Clean a messy multi-category order sheet and use Pivot Tables to compare Revenue vs. Net Margin by discount tier.',
        stepsToComplete: ['Clean duplicate orders and category typos.', 'Group discount bands (0%, 1–10%, 11–25%, >25%).', 'Summarize profitability impact and write 3 actionable recommendations.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Profitability vs volume trade-offs', 'Pivot grouping'],
        whatYouCanDemonstrate: 'Commercial awareness beyond building pretty charts.'
      },
      {
        id: 'ba-proj-2',
        title: 'E-Commerce Sales & Customer Retention BI Suite (SQL + Power BI)',
        level: 'Intermediate',
        purpose: 'Combine SQL querying with a Power BI executive dashboard tracking repeat purchases, returns, and category margins.',
        skillsRequired: ['SQL JOINs/CTEs', 'Power Query', 'Star Schema modeling', 'DAX measures'],
        instructions: 'Write SQL queries to validate customer cohort trends, then model Orders/Customers/Products in Power BI into a 2-page interactive report.',
        stepsToComplete: ['Write 10 SQL checks on revenue, top products, and repeat buyers.', 'Build 1:* relationships in Power BI Model View.', 'Publish clean KPI cards, regional filters, and a 4-slide executive insight summary.'],
        toolsRequired: ['PostgreSQL/SQLite', 'Power BI Desktop', 'PowerPoint'],
        whatYouWillLearn: ['End-to-end BI workflow', 'Multi-table DAX calculations'],
        whatYouCanDemonstrate: 'Full modern Business Analyst stack in one cohesive deliverable.'
      }
    ]
  },

  {
    id: 'banking',
    title: 'Banking',
    tagline: 'Serve individuals and businesses through deposits, credit underwriting, risk compliance, treasury operations, and relationship advisory.',
    educationSystemNote: 'In India, banking spans public-sector exams (IBPS PO/Clerk, SBI PO, RBI Grade B), private retail/corporate banks, and NISM/IIBF (JAIIB/CAIIB) certifications.',
    about: {
      whatIsIt: 'Banking connects savers with borrowers while safeguarding payments, credit quality, regulatory compliance (KYC/AML), and financial stability.',
      whatProfessionalsDo: 'Bankers assess borrower creditworthiness, advise retail or corporate clients, manage branch or digital operations, enforce RBI/AML norms, and structure working capital loans.',
      dailyResponsibilities: [
        'Verify customer KYC documentation and monitor suspicious transaction alerts',
        'Assess retail or MSME loan applications using income, CIBIL/credit score, and cash flows',
        'Advise clients on deposits, credit facilities, trade finance, and wealth products',
        'Reconcile branch or clearing operations cleanly under regulatory timelines'
      ],
      whereTheyWork: ['Public & Private Sector Commercial Banks', 'Small Finance & Payment Banks', 'NBFCs & Housing Finance Firms', 'Central / Regulatory institutions (RBI, NABARD)'],
      relevantIndustries: ['Retail Banking', 'Corporate & MSME Lending', 'Trade Finance', 'Treasury & Payments', 'Risk & Compliance'],
      careerOpportunities: ['Probationary Officer / Branch Associate', 'Credit Analyst / Underwriter', 'Relationship Manager', 'AML/KYC Compliance Analyst', 'Branch / Regional Manager'],
      educationalQualifications: ['Any recognized Bachelor’s degree (Commerce/Finance/Economics helpful)', 'IIBF certifications (JAIIB/CAIIB), NISM modules, or competitive IBPS/SBI preparation depending on track'],
      thingsToUnderstandBeforeChoosing: [
        'Retail branch roles emphasize client trust, ethical advisory, and targets, whereas Credit/Risk/Operations roles focus heavily on financial documents and compliance.',
        'Strict regulatory compliance (KYC, Anti-Money Laundering, RBI guidelines) is mandatory.'
      ]
    },
    stages: makeCommerceStages('Banking', 'IIBF / NISM / IBPS-SBI preparation'),
    nodes: [
      buildSkillNode({
        id: 'bnk-core',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Banking Principles, RBI Framework & Products',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding how commercial banks earn Net Interest Margin, manage CRR/SLR liquidity, process payments (UPI/NEFT/RTGS), and serve retail vs. corporate clients.',
        whyItMatters: 'Strong grasp of banking mechanics underpins both bank exams and private banking interviews.',
        whereUsedInRealWork: 'Customer advisory, branch operations, and credit policy interpretation.',
        whatToLearn: ['CASA deposits, Term Loans, Working Capital (CC/OD)', 'Net Interest Margin (NIM) & NPAs', 'RBI monetary tools (Repo, CRR, SLR) & payment rails'],
        learningGuidance: [
          {
            heading: '1. Balance Sheet of a Bank',
            explanation: 'In banking, customer deposits are Liabilities and loans disbursed are Assets—the opposite of a normal trading firm!',
            keyConcepts: ['CASA ratio', 'Gross & Net NPA', 'Capital Adequacy Ratio']
          }
        ],
        freeResources: [
          { title: 'RBI Financial Education Portal', provider: 'Reserve Bank of India', url: 'https://www.rbi.org.in/financialeducation/Home.aspx', resourceType: 'Official Docs' },
          ytSearchResource('Banking Awareness & Core Concepts Explained', 'banking awareness RBI repo CRR SLR CASA NPA explained')
        ],
        practicalActivity: {
          title: 'Compare Retail vs MSME Credit Products',
          steps: ['Create a comparison matrix covering Term Loan, Cash Credit, Overdraft, and Letter of Credit across purpose, collateral, and repayment.'],
          outcome: 'Structured credit product reference sheet.'
        },
        handsOnProjectId: 'bnk-proj-1',
        jobDescriptionRelevance: 'Directly tested in IBPS/SBI interviews and private bank trainee rounds.',
        prerequisiteIds: [],
        nextRecommendedIds: ['bnk-kyc', 'bnk-excel']
      }),
      buildSkillNode({
        id: 'bnk-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals & Loan Calculations',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Calculating EMIs (=PMT), interest schedules, and verifying customer bank statement averages requires clean spreadsheets.',
        whereUsedInRealWork: 'EMI affordability checks and daily branch MIS.',
        handsOnProjectId: 'bnk-proj-1',
        jobDescriptionRelevance: 'Essential analytical base for credit and operations roles.',
        prerequisiteIds: ['bnk-core'],
        nextRecommendedIds: ['bnk-credit']
      }),
      buildSkillNode({
        id: 'bnk-kyc',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'KYC, Anti-Money Laundering (AML) & Risk Controls',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Customer due diligence (CDD), verifying official identity/business documents, and spotting unusual cash or wire patterns.',
        whyItMatters: 'Regulatory penalties for weak KYC/AML compliance are severe; banks hire dedicated KYC/AML analysts globally.',
        whereUsedInRealWork: 'Account onboarding, transaction monitoring alerts, and sanctions screening.',
        whatToLearn: ['Customer Due Diligence & Beneficial Ownership', 'Red flags for structuring / shell transactions', 'Data privacy & audit logging'],
        learningGuidance: [
          {
            heading: '1. Risk-Based Due Diligence',
            explanation: 'Low-risk salaried accounts require standard verification, whereas high-volume cash businesses or cross-border wires require Enhanced Due Diligence (EDD).',
            keyConcepts: ['KYC / CDD / EDD', 'Transaction monitoring', 'Suspicious Transaction Reports']
          }
        ],
        freeResources: [
          { title: 'FATF Risk-Based Guidance Overview', provider: 'FATF', url: 'https://www.fatf-gafi.org/en/publications.html', resourceType: 'Official Docs' },
          ytSearchResource('KYC and AML Compliance Fundamentals', 'KYC AML compliance banking transaction monitoring beginners')
        ],
        practicalActivity: {
          title: 'KYC Alert Triage Exercise',
          steps: ['Review 5 simulated customer account profiles (mismatched income vs deposits, rapid round-tripping).', 'Document why each warrants clearance or escalation.'],
          outcome: 'Clear compliance investigation notes.'
        },
        handsOnProjectId: 'bnk-proj-2',
        jobDescriptionRelevance: 'Core skill for KYC/AML Operations, Risk, and Branch Compliance teams.',
        prerequisiteIds: ['bnk-core'],
        nextRecommendedIds: ['bnk-credit']
      }),
      buildSkillNode({
        id: 'bnk-credit',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Credit Underwriting & Financial Ratio Checks',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Evaluating the 5 Cs of Credit—Character, Capacity, Capital, Collateral, Conditions—plus DSCR, Current Ratio, and Debt-to-Equity.',
        whyItMatters: 'Approving safe loans grows bank profit; catching risky borrowers prevents Non-Performing Assets (NPAs).',
        whereUsedInRealWork: 'MSME and corporate credit appraisal memos (CAM).',
        whatToLearn: ['Debt Service Coverage Ratio (DSCR) & Fixed Obligation to Income Ratio (FOIR)', 'Analyzing 6-month bank statements for cash discipline', 'Drafting concise credit appraisal notes'],
        learningGuidance: [
          {
            heading: '1. Repayment Capacity First',
            explanation: 'Collateral is a backup safety net—first verify whether genuine operating cash flow comfortably covers EMI/interest (DSCR > 1.25x).',
            keyConcepts: ['DSCR & FOIR', 'Working capital cycle', 'Credit bureau score reading']
          }
        ],
        freeResources: [
          { title: 'MSME Credit & Financial Literacy Guides', provider: 'SIDBI / RBI', url: 'https://www.rbi.org.in/', resourceType: 'Official Docs' },
          ytSearchResource('Credit Analysis & DSCR Calculation Explained', 'credit underwriting DSCR FOIR bank loan appraisal tutorial')
        ],
        practicalActivity: {
          title: 'Draft a 1-Page MSME Credit Appraisal Memo',
          steps: ['Analyze a sample small business P&L, existing EMIs, and proposed loan amount.', 'Compute DSCR and recommend Approve, Reduce Limit, or Decline with reasons.'],
          outcome: 'Structured Credit Appraisal Note.'
        },
        handsOnProjectId: 'bnk-proj-1',
        jobDescriptionRelevance: 'Directly aligns with Credit Analyst, NBFC Underwriter, and Commercial Banking roles.',
        prerequisiteIds: ['bnk-excel', 'bnk-kyc'],
        nextRecommendedIds: ['bnk-comm']
      }),
      buildSkillNode({
        id: 'bnk-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Ethical Client Advisory & Stakeholder Communication',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Long-term banking careers depend on explaining risks transparently without mis-selling.',
        whereUsedInRealWork: 'Client financial reviews and credit committee presentations.',
        handsOnProjectId: 'bnk-proj-2',
        jobDescriptionRelevance: 'Separates trusted advisors and managers from transactional staff.',
        prerequisiteIds: ['bnk-credit'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Credit risk appraisal', 'KYC/AML due diligence', 'Retail/corporate banking operations', 'Ethical client advisory'],
      technicalSkills: ['Banking ratios (DSCR, FOIR, NPA, CASA)', 'Excel loan & financial modeling', 'Regulatory awareness (RBI/KYC)'],
      softSkills: ['Ethical judgment', 'Client empathy & communication', 'Accuracy with documentation'],
      softwareAndTools: ['Microsoft Excel', 'Core Banking Systems (Finacle/Flexcube awareness)', 'Compliance case tools'],
      commonResponsibilities: ['Evaluating loan applications', 'Onboarding & verifying KYC records', 'Servicing customer accounts ethically'],
      typicalWorkTasks: ['Computing borrower FOIR/DSCR', 'Clearing daily AML screening queues', 'Explaining loan terms clearly to applicants'],
      qualificationsNeeded: ['Bachelor’s degree in any discipline', 'IBPS/SBI exams for PSU banks; NISM/IIBF certifications strengthen private & compliance profiles'],
      waysToDemonstrateCompetency: ['Sample MSME Credit Appraisal Memo workbook', 'Documented KYC/AML case study checklist'],
      honestyNote: 'Banking spans very different paths—sales/relationship management, credit analytics, compliance, and government exams; target the track matching your strengths.'
    },
    practicalProjects: [
      {
        id: 'bnk-proj-1',
        title: 'MSME Credit Underwriting & EMI Stress-Test Workbook',
        level: 'Intermediate',
        purpose: 'Build an Excel credit scorecard evaluating whether a small business safely qualifies for a ₹25 lakh term loan.',
        skillsRequired: ['Excel PMT', 'DSCR & Current Ratio', 'Credit memo writing'],
        instructions: 'Input borrower revenue, expenses, existing obligations, and proposed interest rate; stress-test repayment under a 15% revenue drop.',
        stepsToComplete: ['Build EMI amortization table using =PMT().', 'Compute DSCR and Current Ratio.', 'Write a half-page risk & recommendation memo.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Practical credit risk math', 'Stress testing cash flow'],
        whatYouCanDemonstrate: 'Credit Analyst & NBFC underwriting readiness.'
      },
      {
        id: 'bnk-proj-2',
        title: 'KYC / AML Transaction Red-Flag Audit Matrix',
        level: 'Beginner',
        purpose: 'Practice identifying suspicious account activity patterns cleanly and objectively.',
        skillsRequired: ['KYC/AML logic', 'Structured documentation'],
        instructions: 'Classify 10 simulated banking alerts (cash structuring, dormant account spike, mismatched profile) with clear investigation steps.',
        stepsToComplete: ['Review transaction anomalies.', 'Assign risk tier and required verification documents.', 'Summarize findings cleanly.'],
        toolsRequired: ['Excel / Word'],
        whatYouWillLearn: ['AML investigation reasoning', 'Audit-ready escalation notes'],
        whatYouCanDemonstrate: 'Compliance and banking operations attention to detail.'
      }
    ]
  },

  {
    id: 'auditing',
    title: 'Auditing',
    tagline: 'Independently inspect financial records, internal controls, and compliance systems to verify accuracy and prevent fraud or error.',
    educationSystemNote: 'In India, statutory financial audit signing requires a Chartered Accountant (CA - ICAI), while Internal Audit, Risk Assurance, and Big-4 Audit Associate roles also recruit strong B.Com/M.Com graduates and CIA/CISA aspirants.',
    about: {
      whatIsIt: 'Auditing is the systematic, independent examination of financial statements, operational processes, and internal controls to give stakeholders assurance that records are reliable.',
      whatProfessionalsDo: 'Auditors test samples of transactions, evaluate whether company controls prevent errors, conduct physical/inventory checks, verify compliance, and document findings in working papers.',
      dailyResponsibilities: [
        'Trace invoices, contracts, and bank receipts to verify recorded revenues and expenses (vouching)',
        'Test internal controls—such as whether two approvals exist before large vendor payments',
        'Perform analytical procedures comparing current margins/balances against prior periods',
        'Document clean audit working papers and draft exception findings for management'
      ],
      whereTheyWork: ['Chartered Accountancy & Big-4 assurance firms', 'Corporate Internal Audit departments', 'Government audit agencies (CAG) & Bank concurrent audit teams'],
      relevantIndustries: ['Public Accounting & Assurance', 'Banking & Financial Services', 'Manufacturing & Pharma', 'IT & Risk Consulting'],
      careerOpportunities: ['Audit Assistant / Associate', 'Internal Auditor', 'Risk & Controls Analyst (SOX / IFC)', 'IT / Information Systems Auditor (CISA)', 'Statutory Audit Manager / Partner (CA)'],
      educationalQualifications: ['B.Com / BBA for Audit Associate & Internal Audit analyst tracks', 'CA (ICAI) for statutory audit authority; CIA or CISA for internal/IT audit leadership'],
      thingsToUnderstandBeforeChoosing: [
        'Auditing requires professional skepticism—politely verifying evidence rather than taking explanations on trust alone.',
        'Documentation discipline is everything: in audit, work that is not clearly documented is treated as not done.'
      ]
    },
    stages: makeCommerceStages('Auditing', 'CA / CIA / CISA audit methodology'),
    nodes: [
      buildSkillNode({
        id: 'aud-principles',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Audit Principles, Assertions & Evidence',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding financial statement assertions (Existence, Completeness, Accuracy, Valuation, Cut-off) and what constitutes sufficient reliable audit evidence.',
        whyItMatters: 'Auditors do not blindly tick boxes; every test verifies a specific assertion.',
        whereUsedInRealWork: 'Designing audit test steps for cash, revenue, inventory, and payables.',
        whatToLearn: ['Statutory vs Internal Audit objectives', 'Management Assertions (Completeness vs Existence)', 'Materiality and Audit Risk concepts'],
        learningGuidance: [
          {
            heading: '1. Direction of Testing Matters',
            explanation: 'Testing from source invoice -> ledger checks Completeness (nothing missing); testing from ledger -> source invoice checks Existence/Occurrence (nothing fabricated).',
            keyConcepts: ['Vouching vs Tracing', 'Materiality threshold', 'Professional skepticism']
          }
        ],
        freeResources: [
          { title: 'ICAI Auditing Standards Overview', provider: 'ICAI Knowledge', url: 'https://www.icai.org/', resourceType: 'Official Docs' },
          ytSearchResource('Auditing Fundamentals Assertions & Evidence Explained', 'auditing fundamentals assertions vouching tracing materiality')
        ],
        practicalActivity: {
          title: 'Map 5 Assertions to Audit Tests',
          steps: ['Pick Revenue and Inventory.', 'Write one concrete verification test each for Completeness, Existence, and Cut-off.'],
          outcome: 'Clear audit assertion mapping matrix.'
        },
        handsOnProjectId: 'aud-proj-1',
        jobDescriptionRelevance: 'Tested directly in Audit Associate and Big-4 technical interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['aud-excel']
      }),
      buildSkillNode({
        id: 'aud-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Audit Schedules',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Lead sheets, sample selections, and tick-mark tie-outs live inside clean spreadsheets.',
        whereUsedInRealWork: 'Tie-out of trial balances to financial statements.',
        handsOnProjectId: 'aud-proj-1',
        jobDescriptionRelevance: 'Foundational speed and accuracy tool for every audit team.',
        prerequisiteIds: ['aud-principles'],
        nextRecommendedIds: ['aud-data-testing']
      }),
      buildSkillNode({
        id: 'aud-controls',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Internal Controls (P2P / O2C) & Process Walkthroughs',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Evaluating Procure-to-Pay (P2P), Order-to-Cash (O2C), and Segregation of Duties to find control gaps before fraud occurs.',
        whyItMatters: 'Strong internal controls reduce error rates across thousands of routine transactions.',
        whereUsedInRealWork: 'Internal Financial Controls (IFC), SOX testing, and process audits.',
        whatToLearn: ['Segregation of Duties (SoD)', '3-Way Match (PO + GRN + Invoice)', 'Preventive vs Detective controls'],
        learningGuidance: [
          {
            heading: '1. The 3-Way Match Rule',
            explanation: 'Before paying a vendor, verify Purchase Order (was it approved?), Goods Receipt Note (did items actually arrive?), and Vendor Invoice (do quantities and prices match?).',
            keyConcepts: ['3-Way Match', 'Maker-Checker control', 'Control deficiency']
          }
        ],
        freeResources: [
          { title: 'IIA Internal Audit Framework Basics', provider: 'Institute of Internal Auditors', url: 'https://www.theiia.org/', resourceType: 'Official Docs' },
          ytSearchResource('Internal Controls P2P O2C Audit Walkthrough', 'internal audit procure to pay order to cash controls 3 way match')
        ],
        practicalActivity: {
          title: 'Spot 4 Control Weaknesses in a Sample Process',
          steps: ['Review a short procurement story where one person creates vendors and approves payments.', 'Identify risks and propose practical Maker-Checker controls.'],
          outcome: 'Risk & Control Matrix (RCM) draft.'
        },
        handsOnProjectId: 'aud-proj-2',
        jobDescriptionRelevance: 'Core skill for Internal Audit and Risk Advisory interviews.',
        prerequisiteIds: ['aud-principles'],
        nextRecommendedIds: ['aud-data-testing']
      }),
      buildSkillNode({
        id: 'aud-data-testing',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Audit Data Analytics & Exception Testing in Excel',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Modern auditors scan 100% of population data for duplicate invoices, weekend postings, and outlier amounts before sampling.',
        whereUsedInRealWork: 'Journal entry testing, duplicate vendor payment checks, and cut-off testing.',
        handsOnProjectId: 'aud-proj-1',
        jobDescriptionRelevance: 'Data-driven auditing using Excel XLOOKUP/Pivot Tables is standard across Big-4 & corporate audit teams.',
        prerequisiteIds: ['aud-excel', 'aud-controls'],
        nextRecommendedIds: ['aud-reporting']
      }),
      buildSkillNode({
        id: 'aud-reporting',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Audit Working Papers & Finding Reports',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Audit findings must clearly state Criteria, Condition, Cause, Effect, and Recommendation without accusatory language.',
        whereUsedInRealWork: 'Management letters, Audit Committee decks, and working-paper review notes.',
        handsOnProjectId: 'aud-proj-2',
        jobDescriptionRelevance: 'Clear written reporting differentiates top audit associates rapidly.',
        prerequisiteIds: ['aud-data-testing'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Substantive vouching & tie-outs', 'Internal control testing (P2P/O2C)', 'Audit sampling & exception analytics', 'Working paper documentation'],
      technicalSkills: ['Financial accounting & audit assertions', 'Intermediate Excel (Pivot Tables, XLOOKUP, duplicate checks)', 'Risk & Control Matrices'],
      softSkills: ['Professional skepticism', 'Diplomatic inquiry', 'Extreme thoroughness'],
      softwareAndTools: ['Microsoft Excel', 'Audit documentation tools / ERP read-only views', 'Power BI / SQL (advantage)'],
      commonResponsibilities: ['Executing assigned audit program sections', 'Documenting evidence cleanly', 'Drafting issue summaries'],
      typicalWorkTasks: ['Testing 25 sales invoices for year-end cut-off accuracy', 'Checking duplicate vendor invoices across 10,000 rows'],
      qualificationsNeeded: ['B.Com / M.Com for Associate/Internal Audit tracks', 'CA (ICAI) required for statutory audit signing; CIA/CISA valued globally'],
      waysToDemonstrateCompetency: ['Excel duplicate-payment & cut-off audit exception workbook', 'Sample Risk & Control Matrix for Procure-to-Pay'],
      honestyNote: 'Busy-season deadlines require steady organization; hands-on evidence discipline is learned actively on engagements.'
    },
    practicalProjects: [
      {
        id: 'aud-proj-1',
        title: 'Procure-to-Pay Journal & Duplicate Invoice Audit Test',
        level: 'Intermediate',
        purpose: 'Simulate full-population audit analytics on 300 vendor disbursements to uncover duplicate payments and missing approvals.',
        skillsRequired: ['Excel Pivot Tables', 'XLOOKUP', 'Duplicate logic', 'Audit working papers'],
        instructions: 'Scan a 300-row payment log for duplicate Invoice Numbers, weekend postings, and payments exceeding PO amounts.',
        stepsToComplete: ['Flag duplicate vendor + invoice pairs using formulas.', 'Cross-check payment amount against approved PO table via XLOOKUP.', 'Summarize exceptions in a neat Audit Finding Sheet.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Full-population audit analytics', 'Exception quantification'],
        whatYouCanDemonstrate: 'Data-first auditing readiness.'
      },
      {
        id: 'aud-proj-2',
        title: 'Internal Control Risk & Control Matrix (RCM)',
        level: 'Beginner',
        purpose: 'Design preventive and detective controls for a retail inventory & cash cycle.',
        skillsRequired: ['Control design', 'Segregation of Duties', 'Technical writing'],
        instructions: 'Map 6 common operational risks in cash/inventory handling to specific controls and test procedures.',
        stepsToComplete: ['List 6 process risks.', 'Define control owner, frequency, and verification test for each.', 'Draft one structured 5-part Audit Observation note.'],
        toolsRequired: ['Excel / Docs'],
        whatYouWillLearn: ['Risk-based audit thinking', 'Criteria-Condition-Cause-Effect reporting'],
        whatYouCanDemonstrate: 'Structured Internal Audit judgment.'
      }
    ]
  },

  {
    id: 'taxation',
    title: 'Taxation',
    tagline: 'Navigate direct and indirect tax laws—Income Tax, GST, TDS, and filings—to keep businesses compliant and tax-efficient legally.',
    educationSystemNote: 'Taxation work in India centers on Income Tax Act (Direct Tax), GST & Customs (Indirect Tax), TDS/TCS, and corporate advisory (CA/CMA/LLB/Commerce tracks).',
    about: {
      whatIsIt: 'Taxation focuses on computing tax liabilities accurately, claiming legitimate deductions/credits, filing statutory returns on time, and supporting tax assessments ethically.',
      whatProfessionalsDo: 'Tax associates prepare Income Tax returns, reconcile GSTR-1/2B/3B, calculate monthly TDS deductions, verify tax provisions, and prepare supporting schedules for scrutiny notices.',
      dailyResponsibilities: [
        'Calculate monthly TDS under relevant sections (194C, 194J, 192, etc.) and prepare challans',
        'Reconcile company purchase registers against GSTR-2B before filing monthly GSTR-3B',
        'Prepare income tax computation schedules across heads of income and permissible deductions',
        'Organize compliance calendars and documentation for tax audits or notices'
      ],
      whereTheyWork: ['CA & Tax Advisory Firms (Big-4 & mid-size)', 'Corporate Tax departments', 'Payroll & Legal compliance teams', 'Independent Tax Practice (with required credentials)'],
      relevantIndustries: ['Tax & Legal Consulting', 'Corporate Enterprises', 'E-commerce & Fintech', 'Manufacturing & Exports'],
      careerOpportunities: ['Tax Executive / Associate', 'GST Compliance Specialist', 'Direct Tax Analyst', 'Transfer Pricing Associate', 'Tax Manager / Chartered Accountant'],
      educationalQualifications: ['B.Com / BBA / LL.B for compliance & analyst roles', 'CA (ICAI), CMA, or Tax Law specialization for senior representation and Tax Audit signing'],
      thingsToUnderstandBeforeChoosing: [
        'Tax laws evolve every annual Budget/Finance Act and via notifications—continuous reading is part of the job.',
        'Strict ethical boundaries apply: legitimate tax planning uses legal provisions; tax evasion carries heavy penalties.'
      ]
    },
    stages: makeCommerceStages('Taxation', 'Direct/Indirect Tax practice & CA/LLB tracks'),
    nodes: [
      buildSkillNode({
        id: 'tax-direct',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Direct Tax Foundations (Income Heads & TDS Basics)',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding residential status, 5 heads of income (Salary, House Property, Business/Profession, Capital Gains, Other Sources), and basic TDS withholding rules.',
        whyItMatters: 'Every salaried individual and registered business interacts with Income Tax and TDS throughout the financial year.',
        whereUsedInRealWork: 'Salary tax projections, vendor TDS deductions, and annual ITR computations.',
        whatToLearn: ['Financial Year vs Assessment Year', 'Old vs New tax regime structure overview', 'Core TDS logic (deduct before paying, deposit monthly, file quarterly)'],
        learningGuidance: [
          {
            heading: '1. Computation Order',
            explanation: 'Compute Gross Total Income across the 5 heads first, apply eligible deductions, compute slab/special tax, add surcharge/cess, and then subtract TDS/Advance Tax paid.',
            keyConcepts: ['FY vs AY', '5 Heads of Income', 'TDS & Form 26AS / AIS']
          }
        ],
        freeResources: [
          { title: 'Income Tax Department Learning Portal', provider: 'Income Tax India', url: 'https://www.incometax.gov.in/iec/foportal/help/all-topics', resourceType: 'Official Docs' },
          ytSearchResource('Income Tax Basics 5 Heads & TDS Explained India', 'Income tax basics 5 heads of income TDS explained beginners India')
        ],
        practicalActivity: {
          title: 'Build a Personal Salary + Capital Gains Tax Estimator',
          steps: ['Compute taxable income and net tax payable for a fictional salaried employee with savings interest.', 'Check impact of TDS already deducted.'],
          outcome: 'Transparent tax computation sheet.'
        },
        handsOnProjectId: 'tax-proj-1',
        jobDescriptionRelevance: 'Core conceptual screen for Direct Tax Executive & Payroll roles.',
        prerequisiteIds: [],
        nextRecommendedIds: ['tax-gst', 'tax-excel']
      }),
      buildSkillNode({
        id: 'tax-gst',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Indirect Tax & GST Workflow (GSTR-1, 2B, 3B & ITC)',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Mastering CGST/SGST vs IGST supply rules, Input Tax Credit (ITC) eligibility, GSTR-1 sales reporting, and GSTR-2B purchase reconciliation.',
        whyItMatters: 'GST compliance happens every single month across virtually every registered Indian business.',
        whereUsedInRealWork: 'Monthly GST filings, blocking ineligible ITC claims, and vendor follow-ups.',
        whatToLearn: ['Intra-state vs Inter-state Place of Supply basics', 'Eligible vs Blocked Input Tax Credit (Sec 17(5) awareness)', 'GSTR-1 -> GSTR-2B -> GSTR-3B reconciliation flow'],
        learningGuidance: [
          {
            heading: '1. Why GSTR-2B Reconciliation Matters',
            explanation: 'You can only safely claim GST credit if your supplier uploaded the invoice properly and it appears in GSTR-2B; unmatched invoices risk interest notices.',
            keyConcepts: ['Output Tax vs ITC', 'GSTR-2B matching', 'HSN/SAC codes']
          }
        ],
        freeResources: [
          { title: 'GST Official Help Modules', provider: 'GSTN India', url: 'https://www.gst.gov.in/help/helpmodules', resourceType: 'Official Docs' },
          ytSearchResource('GST Practical Workflow GSTR-1 2B 3B Explained', 'GST GSTR 1 2B 3B reconciliation input tax credit tutorial')
        ],
        practicalActivity: {
          title: 'Simulate Monthly GST Liability Calculation',
          steps: ['Take 15 outward supply invoices and 15 inward purchase bills.', 'Compute Output Tax, eligible Input Tax Credit, and net cash challan payable.'],
          outcome: 'Monthly GST working sheet.'
        },
        handsOnProjectId: 'tax-proj-2',
        jobDescriptionRelevance: 'High-demand practical skill across CA firms and corporate tax desks.',
        prerequisiteIds: ['tax-direct'],
        nextRecommendedIds: ['tax-recon-excel']
      }),
      buildSkillNode({
        id: 'tax-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Tax Schedules',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Clean tax computations depend on error-free slab formulas and summary totals.',
        whereUsedInRealWork: 'Advance tax calculators and TDS registers.',
        handsOnProjectId: 'tax-proj-1',
        jobDescriptionRelevance: 'Required daily tool in every tax office.',
        prerequisiteIds: ['tax-direct'],
        nextRecommendedIds: ['tax-recon-excel']
      }),
      buildSkillNode({
        id: 'tax-recon-excel',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Intermediate Excel: GSTR-2B & 26AS Data Matching',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Matching thousands of portal invoice rows against company purchase books is impossible manually without XLOOKUP and Pivot Tables.',
        whereUsedInRealWork: 'GSTR-2B vs Purchase Register matching and Form 26AS vs Books reconciliation.',
        handsOnProjectId: 'tax-proj-2',
        jobDescriptionRelevance: 'Top practical test in GST & Corporate Tax Executive hiring.',
        prerequisiteIds: ['tax-gst', 'tax-excel'],
        nextRecommendedIds: ['tax-compliance-comm']
      }),
      buildSkillNode({
        id: 'tax-compliance-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Statutory Compliance Calendars & Notice Documentation',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Explaining reconciliation differences clearly to vendors, clients, or tax officers prevents penalties.',
        whereUsedInRealWork: 'Client compliance summaries and assessment response folders.',
        handsOnProjectId: 'tax-proj-2',
        jobDescriptionRelevance: 'Client communication trust builds long-term tax advisory growth.',
        prerequisiteIds: ['tax-recon-excel'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Monthly GST computation & GSTR reconciliation', 'TDS calculation & quarterly return prep', 'Income tax computation schedules', 'Compliance calendar management'],
      technicalSkills: ['Direct Tax & TDS provisions', 'GST ITC & return rules', 'Intermediate Excel (XLOOKUP, SUMIFS, Pivot Tables)'],
      softSkills: ['Precision with dates & numbers', 'Continuous legal reading habit', 'Ethical compliance'],
      softwareAndTools: ['Microsoft Excel', 'TallyPrime / Zoho Books', 'Income Tax & GST Portals'],
      commonResponsibilities: ['Preparing monthly tax working files', 'Reconciling portal vs books data', 'Drafting clean audit/notice schedules'],
      typicalWorkTasks: ['Matching 400 purchase bills against GSTR-2B before the 20th deadline', 'Preparing quarterly TDS Form 26Q working sheet'],
      qualificationsNeeded: ['B.Com / M.Com / LL.B', 'CA / CMA for tax audit signing and senior representation'],
      waysToDemonstrateCompetency: ['Excel GSTR-2B vs Purchase Register reconciliation workbook', 'TDS & Income Tax computation template'],
      honestyNote: 'Tax thresholds and forms change via Finance Acts; always verify against the current assessment year’s official notifications.'
    },
    practicalProjects: [
      {
        id: 'tax-proj-1',
        title: 'Dynamic TDS & Salary Tax Computation Workbook',
        level: 'Beginner',
        purpose: 'Automate monthly vendor TDS tracking and basic employee tax estimates using Excel formulas.',
        skillsRequired: ['Excel IF/SUMIFS', 'TDS threshold logic'],
        instructions: 'Create a vendor payment register classifying contractor (194C) vs professional (194J) deductions and summarizing monthly challan liability.',
        stepsToComplete: ['Build vendor master tab with rate codes.', 'Compute TDS automatically using XLOOKUP + IF.', 'Generate monthly TDS summary Pivot Table.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Automated compliance registers', 'Section-wise summary logic'],
        whatYouCanDemonstrate: 'Clean practical tax accounting capability.'
      },
      {
        id: 'tax-proj-2',
        title: 'GSTR-2B vs Purchase Register Reconciliation Model',
        level: 'Intermediate',
        purpose: 'Replicate one of the most common monthly tasks in Indian GST teams.',
        skillsRequired: ['XLOOKUP', 'SUMIFS', 'Reconciliation categorization'],
        instructions: 'Compare 200 simulated purchase invoices in Books against GSTR-2B portal data and flag Matched, Amount Mismatch, Missing in 2B, and Missing in Books.',
        stepsToComplete: ['Standardize invoice numbers and GSTIN formatting.', 'Use XLOOKUP to compare tax values.', 'Summarize Blocked vs Claimable Input Tax Credit.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Real GST ITC risk control', 'High-speed Excel reconciliation'],
        whatYouCanDemonstrate: 'Immediate day-one value for CA firms and corporate tax desks.'
      }
    ]
  },

  {
    id: 'human-resources',
    title: 'Human Resources',
    tagline: 'Attract, onboard, develop, compensate, and support people while building fair, compliant, high-performing workplaces.',
    about: {
      whatIsIt: 'Human Resources (HR) aligns an organization’s people strategy with business goals—managing hiring, onboarding, performance systems, payroll/compliance, and workplace culture.',
      whatProfessionalsDo: 'HR professionals partner with hiring managers to recruit talent, structure fair compensation, administer employee lifecycle policies, resolve workplace concerns, and track retention metrics.',
      dailyResponsibilities: [
        'Screen resumes, coordinate structured interviews, and manage offer rollouts',
        'Lead smooth onboarding and maintain accurate HRIS employee records',
        'Administer monthly attendance, leave, and payroll inputs cleanly',
        'Analyze attrition, hiring turnaround time, and training effectiveness'
      ],
      whereTheyWork: ['Corporate HR departments across tech, banking, retail, and manufacturing', 'Executive search & staffing agencies', 'HR consulting firms'],
      relevantIndustries: ['IT & Software', 'Banking & Consulting', 'Healthcare & Hospitals', 'Manufacturing & Logistics', 'Education'],
      careerOpportunities: ['HR Executive / Coordinator', 'Talent Acquisition Specialist', 'HR Operations & Payroll Specialist', 'HR Business Partner (HRBP)', 'People Analytics / L&D Manager'],
      educationalQualifications: ['BBA / B.Com / B.A. Psychology / Sociology', 'MBA in HR / PGDM PM&IR valued for corporate HRBP and leadership tracks'],
      thingsToUnderstandBeforeChoosing: [
        'HR is not just event planning—it involves difficult conversations, confidentiality, labour law compliance, and quantitative workforce tracking.',
        'Strong empathy must be balanced with objective fairness and business judgment.'
      ]
    },
    stages: makeCommerceStages('Human Resources', 'SHRM / HR Analytics / MBA HR'),
    nodes: [
      buildSkillNode({
        id: 'hr-lifecycle',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Employee Lifecycle, Recruitment & Onboarding',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Managing structured hiring—from writing clear job descriptions and structured interview scorecards to smooth 90-day onboarding.',
        whyItMatters: 'Hiring well and onboarding smoothly drastically lowers early employee turnover.',
        whereUsedInRealWork: 'Talent Acquisition, ATS pipeline management, and induction programs.',
        whatToLearn: ['Role intake & competency-based job descriptions', 'Structured interviews vs biased unstructured chats', 'Offer, documentation & 30-60-90 day onboarding plans'],
        learningGuidance: [
          {
            heading: '1. Structured Interviewing',
            explanation: 'Use consistent behavioral rubrics ("Tell me about a time you handled a missed deadline") for every candidate so hiring decisions stay fair and evidence-based.',
            keyConcepts: ['Competency rubrics', 'Candidate experience', 'Time-to-hire vs Quality-of-hire']
          }
        ],
        freeResources: [
          { title: 'AIHR HR Basics & Guides', provider: 'Academy to Innovate HR', url: 'https://www.aihr.com/blog/', resourceType: 'Guide' },
          ytSearchResource('Human Resources Management & Recruitment Basics', 'human resources management employee lifecycle recruitment onboarding')
        ],
        practicalActivity: {
          title: 'Design a Structured Interview Scorecard & 30-Day Onboarding Plan',
          steps: ['Pick an entry-level role (e.g., Junior Analyst).', 'Draft 5 competency interview questions with a 1–5 scoring rubric plus a Week 1–4 onboarding checklist.'],
          outcome: 'Recruiter-ready hiring & onboarding kit.'
        },
        handsOnProjectId: 'hr-proj-1',
        jobDescriptionRelevance: 'Directly aligns with Talent Acquisition and HR Generalist interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['hr-excel']
      }),
      buildSkillNode({
        id: 'hr-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for HR Operations',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Attendance trackers, headcount rosters, and recruitment funnel sheets all rely on spreadsheets.',
        whereUsedInRealWork: 'Monthly attendance roll-ups and offer tracking.',
        handsOnProjectId: 'hr-proj-2',
        jobDescriptionRelevance: 'Required baseline skill across HR Ops and Generalist roles.',
        prerequisiteIds: ['hr-lifecycle'],
        nextRecommendedIds: ['hr-compliance', 'hr-analytics']
      }),
      buildSkillNode({
        id: 'hr-compliance',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Payroll Logic, Statutory Benefits & Workplace Policy',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding CTC vs Gross vs Net Take-Home pay, PF/ESIC/Gratuity basics, leave policies, and confidential grievance handling.',
        whyItMatters: 'Payroll errors break employee trust immediately, and compliance gaps create legal risk.',
        whereUsedInRealWork: 'HR Operations, Payroll processing, and Employee Relations.',
        whatToLearn: ['Salary structure breakdown (Basic, HRA, PF, PT, TDS)', 'POSH & workplace fairness essentials', 'Confidential employee file handling'],
        learningGuidance: [
          {
            heading: '1. CTC vs In-Hand Clarity',
            explanation: 'Candidates often get confused between Cost-to-Company (CTC) and monthly take-home pay; good HR builds clear, transparent salary breakups.',
            keyConcepts: ['CTC vs Gross vs Net', 'EPF / ESIC basics', 'Confidentiality']
          }
        ],
        freeResources: [
          { title: 'EPFO Official Member & Employer Guides', provider: 'EPFO India', url: 'https://www.epfindia.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('Payroll Processing CTC vs Net Salary & PF Explained India', 'payroll calculation CTC gross net salary PF ESI India HR')
        ],
        practicalActivity: {
          title: 'Build a Transparent CTC-to-Take-Home Calculator',
          steps: ['Create a clean Excel calculator splitting annual CTC into Basic, HRA, Employer PF, Employee PF, and monthly net salary before tax.'],
          outcome: 'Working HR salary breakdown template.'
        },
        handsOnProjectId: 'hr-proj-1',
        jobDescriptionRelevance: 'High practical value for HR Operations & Generalist openings.',
        prerequisiteIds: ['hr-excel'],
        nextRecommendedIds: ['hr-analytics']
      }),
      buildSkillNode({
        id: 'hr-analytics',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'HR Metrics & People Analytics (Intermediate Excel)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Measuring attrition rate, source-of-hire conversion, and department headcount trends turns HR into a strategic partner.',
        whereUsedInRealWork: 'Monthly leadership headcount reviews and retention diagnostics.',
        handsOnProjectId: 'hr-proj-2',
        jobDescriptionRelevance: 'People Analytics & Excel Pivot skills differentiate modern HR candidates.',
        prerequisiteIds: ['hr-excel', 'hr-compliance'],
        nextRecommendedIds: ['hr-comm']
      }),
      buildSkillNode({
        id: 'hr-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Policy Communication & Stakeholder Mediation',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'HR policies only work when communicated clearly, empathetically, and consistently across teams.',
        whereUsedInRealWork: 'Appraisal rollouts, policy handbooks, and conflict resolution.',
        handsOnProjectId: 'hr-proj-2',
        jobDescriptionRelevance: 'Strong written clarity and tact are essential for HRBP progression.',
        prerequisiteIds: ['hr-analytics'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['End-to-end recruitment & onboarding', 'HRIS & payroll coordination', 'Employee relations & policy compliance', 'HR KPI reporting'],
      technicalSkills: ['Structured interviewing', 'Intermediate Excel (Pivot Tables, XLOOKUP)', 'Payroll & statutory awareness (PF/ESIC/Leave)'],
      softSkills: ['Confidentiality & discretion', 'Active listening', 'Fairness & conflict resolution'],
      softwareAndTools: ['Microsoft Excel', 'ATS & HRIS platforms (Zoho People, Keka, Darwinbox, Workday)', 'LinkedIn Recruiter basics'],
      commonResponsibilities: ['Managing open hiring pipelines', 'Running smooth employee onboarding', 'Tracking monthly headcount & attrition'],
      typicalWorkTasks: ['Preparing monthly payroll attendance variance files', 'Coordinating 15 hiring manager feedback debriefs'],
      qualificationsNeeded: ['Bachelor’s degree (BBA/B.Com/Psychology)', 'MBA HR / PGDM helpful for corporate HRBP roles'],
      waysToDemonstrateCompetency: ['Excel HR Attrition & Hiring Funnel Dashboard', 'Structured Job Description + Interview Scorecard kit'],
      honestyNote: 'HR requires balancing employee advocacy with organizational fairness and strict legal confidentiality.'
    },
    practicalProjects: [
      {
        id: 'hr-proj-1',
        title: 'Full Recruitment Kit & CTC Salary Breakup Sheet',
        level: 'Beginner',
        purpose: 'Demonstrate structured hiring and transparent compensation communication.',
        skillsRequired: ['Job analysis', 'Rubric design', 'Excel formulas'],
        instructions: 'Design a job scorecard, 5 behavioral questions, 30-day onboarding checklist, and an automated CTC-to-Take-Home calculator.',
        stepsToComplete: ['Define 4 key role competencies.', 'Create scoring rubric & interview guide.', 'Build Excel CTC calculator with dynamic percentages.'],
        toolsRequired: ['Excel / Google Docs'],
        whatYouWillLearn: ['Bias-reducing hiring workflows', 'Transparent offer structuring'],
        whatYouCanDemonstrate: 'Ready-to-deploy HR Generalist & Recruiter fundamentals.'
      },
      {
        id: 'hr-proj-2',
        title: 'Employee Attrition & Hiring Funnel Analytics Dashboard',
        level: 'Intermediate',
        purpose: 'Diagnose which departments experience highest turnover and which hiring channels yield best retention.',
        skillsRequired: ['Excel XLOOKUP/COUNTIFS', 'Pivot Tables', 'Executive storytelling'],
        instructions: 'Analyze a 300-employee sample roster to compute annualized attrition %, tenure bands, and recruiting conversion.',
        stepsToComplete: ['Clean roster dates and tenure formulas.', 'Build Pivot Tables slicing attrition by department and manager.', 'Write a 3-point retention insight brief.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Computing attrition & time-to-fill accurately', 'Data-backed HR storytelling'],
        whatYouCanDemonstrate: 'Modern People Analytics mindset.'
      }
    ]
  },

  {
    id: 'marketing',
    title: 'Marketing',
    tagline: 'Understand customer needs, position products credibly, craft compelling messaging, and drive sustainable brand demand.',
    about: {
      whatIsIt: 'Marketing bridges product value and customer awareness—researching markets, defining audience segments, positioning brands, and planning campaigns across offline and digital channels.',
      whatProfessionalsDo: 'Marketers conduct customer interviews, analyze competitor positioning, plan product launches, coordinate creative/content teams, and track brand awareness and pipeline impact.',
      dailyResponsibilities: [
        'Research customer pain points, buying triggers, and competitor messaging',
        'Define clear target segments, value propositions, and go-to-market messaging',
        'Plan multi-channel campaign calendars across events, content, partnerships, and ads',
        'Measure campaign ROI, brand recall, and sales conversion feedback'
      ],
      whereTheyWork: ['FMCG & consumer brands', 'B2B technology & SaaS marketing teams', 'Advertising & brand agencies', 'Retail & healthcare organizations'],
      relevantIndustries: ['FMCG & Consumer Goods', 'Technology & SaaS', 'Media & Advertising', 'Healthcare & EdTech', 'Retail'],
      careerOpportunities: ['Marketing Executive', 'Brand Associate', 'Product Marketing Specialist', 'Campaign Manager', 'Brand / Marketing Manager'],
      educationalQualifications: ['BBA / B.Com / Mass Communication / Any degree + strong brand/consumer portfolio', 'MBA Marketing common for FMCG/Enterprise Brand Manager tracks'],
      thingsToUnderstandBeforeChoosing: [
        'Marketing is NOT just creative slogans—pricing, distribution, product fit, and customer research drive whether campaigns succeed.',
        'Great marketers pair empathy for customers with disciplined metric tracking.'
      ]
    },
    stages: makeCommerceStages('Marketing', 'Brand & Product Marketing portfolio'),
    nodes: [
      buildSkillNode({
        id: 'mkt-research',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Customer Research, Segmentation & Positioning (STP)',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Mastering Segmentation, Targeting, and Positioning (STP), customer interviews, and crafting value propositions grounded in real buyer problems.',
        whyItMatters: 'Promoting to "everyone" wastes budget; sharp positioning makes customers immediately recognize why a product fits them.',
        whereUsedInRealWork: 'Product launches, brand messaging frameworks, and sales enablement.',
        whatToLearn: ['Customer pain-point interviews & survey hygiene', 'Demographic vs Behavioral segmentation', 'Value Proposition & Positioning Statements'],
        learningGuidance: [
          {
            heading: '1. Sell Benefits & Outcomes, Not Just Features',
            explanation: 'Customers rarely buy specifications—they buy what the product solves for their daily life, time, confidence, or budget.',
            keyConcepts: ['STP Framework', 'Buyer Personas', 'Competitive Differentiation']
          }
        ],
        freeResources: [
          { title: 'HubSpot Inbound & Marketing Guides', provider: 'HubSpot Academy', url: 'https://academy.hubspot.com/', resourceType: 'Free Course' },
          ytSearchResource('Marketing Positioning STP & Value Proposition Explained', 'marketing STP segmentation targeting positioning value proposition')
        ],
        practicalActivity: {
          title: 'Competitive Positioning Audit of Two Brands',
          steps: ['Pick two competing consumer brands (e.g., two earphones or beverage brands).', 'Map their target audience, price tier, core promise, and 3 differentiators.'],
          outcome: 'Crisp 1-page competitor positioning brief.'
        },
        handsOnProjectId: 'mkt-proj-1',
        jobDescriptionRelevance: 'Core thinking evaluated in Brand & Product Marketing interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['mkt-gtm', 'mkt-excel']
      }),
      buildSkillNode({
        id: 'mkt-gtm',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Go-To-Market (GTM) Planning & Campaign Execution',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Structuring full product/campaign launches across awareness, consideration, and conversion stages with clear creative briefs and timelines.',
        whyItMatters: 'Coordinating content, design, sales, and budget cleanly separates strategic marketers from ad-hoc posters.',
        whereUsedInRealWork: 'New product rollouts, seasonal promotions, and B2B launch campaigns.',
        whatToLearn: ['Awareness -> Consideration -> Conversion funnel', 'Writing actionable creative briefs', 'Channel selection (Retail, Partnerships, PR, Digital)'],
        learningGuidance: [
          {
            heading: '1. Every Campaign Needs One Clear Goal',
            explanation: 'Decide upfront whether a campaign aims for Awareness (reach/recall), Leads (signups/demos), or Immediate Sales—mixing all three muddies execution.',
            keyConcepts: ['Marketing Funnel', 'Creative Brief', 'GTM Checklist']
          }
        ],
        freeResources: [
          { title: 'Google Digital Garage Fundamentals', provider: 'Google', url: 'https://skillshop.exceedlms.com/student/catalog', resourceType: 'Free Course' },
          ytSearchResource('Go To Market Strategy Framework for Beginners', 'go to market GTM strategy marketing launch plan beginners')
        ],
        practicalActivity: {
          title: 'Draft a 4-Week Product Launch Campaign Brief',
          steps: ['Outline target persona, key message, 3 channels, weekly milestones, and success metrics for a mock local product.'],
          outcome: 'Structured GTM brief ready for creative & sales alignment.'
        },
        handsOnProjectId: 'mkt-proj-2',
        jobDescriptionRelevance: 'Directly aligns with Marketing Executive & Brand Associate deliverables.',
        prerequisiteIds: ['mkt-research'],
        nextRecommendedIds: ['mkt-metrics']
      }),
      buildSkillNode({
        id: 'mkt-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Campaign Budgets & Tracking',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Tracking campaign spend, leads, and regional sales requires clean spreadsheet habits.',
        whereUsedInRealWork: 'Monthly marketing budget sheets and funnel tracking.',
        handsOnProjectId: 'mkt-proj-2',
        jobDescriptionRelevance: 'Expected across modern marketing operations.',
        prerequisiteIds: ['mkt-research'],
        nextRecommendedIds: ['mkt-metrics']
      }),
      buildSkillNode({
        id: 'mkt-metrics',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Marketing ROI, Funnel Metrics & Intermediate Excel',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Marketers who prove Customer Acquisition Cost (CAC), conversion lift, and ROI keep budgets during downturns.',
        whereUsedInRealWork: 'Quarterly campaign post-mortems and channel budget allocation.',
        handsOnProjectId: 'mkt-proj-2',
        jobDescriptionRelevance: 'Data-literate marketers are strongly preferred over intuition-only candidates.',
        prerequisiteIds: ['mkt-gtm', 'mkt-excel'],
        nextRecommendedIds: ['mkt-storytelling']
      }),
      buildSkillNode({
        id: 'mkt-storytelling',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Brand Storytelling & Stakeholder Pitching',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Persuading leadership to fund campaigns or winning client pitches depends on crisp narrative structure.',
        whereUsedInRealWork: 'Campaign pitch decks and agency/client reviews.',
        handsOnProjectId: 'mkt-proj-1',
        jobDescriptionRelevance: 'Core differentiator in marketing presentations and case rounds.',
        prerequisiteIds: ['mkt-metrics'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Market & competitor research', 'Positioning & messaging', 'Campaign execution', 'Funnel & ROI tracking'],
      technicalSkills: ['STP & Go-To-Market planning', 'Spreadsheet campaign/budget analysis', 'Copywriting clarity'],
      softSkills: ['Customer empathy', 'Creative + analytical balance', 'Cross-functional coordination'],
      softwareAndTools: ['Microsoft Excel', 'Canva / Figma basics', 'Google Analytics / CRM basics', 'PowerPoint'],
      commonResponsibilities: ['Running seasonal or product campaigns', 'Researching customer behavior', 'Tracking leads and sales impact'],
      typicalWorkTasks: ['Drafting a campaign brief for designers', 'Comparing lead cost across 4 channels in Excel'],
      qualificationsNeeded: ['BBA/B.Com/Mass Comm/Any degree with strong campaign case studies', 'MBA Marketing for FMCG/Brand tracks'],
      waysToDemonstrateCompetency: ['Go-To-Market launch deck for a real or mock product', 'Competitor & customer insight case study'],
      honestyNote: 'Marketing roles vary widely between creative brand work, B2B growth, and field sales support—check exact job scope.'
    },
    practicalProjects: [
      {
        id: 'mkt-proj-1',
        title: 'Customer Insight & Brand Positioning Case Study',
        level: 'Beginner',
        purpose: 'Practice interviewing users and turning raw feedback into sharp brand positioning.',
        skillsRequired: ['Customer research', 'STP framework', 'Presentation writing'],
        instructions: 'Survey 10 peers about a common student product (e.g., study app or budget backpack) and write a positioning brief + value proposition.',
        stepsToComplete: ['Run a 5-question survey with 10 people.', 'Synthesize top 3 buying drivers.', 'Create a 5-slide Positioning & Messaging deck.'],
        toolsRequired: ['Google Forms', 'PowerPoint / Slides'],
        whatYouWillLearn: ['Evidence-based positioning', 'Customer language synthesis'],
        whatYouCanDemonstrate: 'Real customer research instead of guesswork.'
      },
      {
        id: 'mkt-proj-2',
        title: '4-Week Go-To-Market Campaign & Budget ROI Model',
        level: 'Intermediate',
        purpose: 'Combine creative campaign planning with disciplined budget and conversion math.',
        skillsRequired: ['GTM planning', 'Excel modeling', 'Funnel conversion math'],
        instructions: 'Plan a ₹1,00,000 launch campaign across 3 channels, estimating impressions, clicks, leads, and customer acquisition cost.',
        stepsToComplete: ['Draft creative brief & weekly calendar.', 'Build Excel budget + funnel projection sheet.', 'Run sensitivity check on conversion rate changes.'],
        toolsRequired: ['Microsoft Excel', 'Slides'],
        whatYouWillLearn: ['Connecting campaign ideas to unit economics'],
        whatYouCanDemonstrate: 'Commercially grounded marketing thinking.'
      }
    ]
  },

  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    tagline: 'Acquire, engage, and convert customers across search, social, content, email, and paid performance channels using measurable analytics.',
    about: {
      whatIsIt: 'Digital Marketing uses online channels—SEO, content, social media, performance ads, email automation, and web analytics—to drive measurable customer acquisition and retention.',
      whatProfessionalsDo: 'Digital Marketers optimize websites for search, run targeted Meta/Google ad experiments, write conversion-focused landing copy, track GA4 analytics, and refine customer funnels.',
      dailyResponsibilities: [
        'Audit website SEO health, search intent keywords, and organic content performance',
        'Set up, test, and optimize paid ad campaigns (CTR, CPC, ROAS, CPA)',
        'Design email/CRM lifecycle drips and A/B test landing page messaging',
        'Analyze funnel drop-offs in Google Analytics 4 (GA4) and spreadsheets'
      ],
      whereTheyWork: ['D2C & e-commerce brands', 'Digital performance agencies', 'SaaS & EdTech startups', 'In-house corporate growth teams'],
      relevantIndustries: ['E-Commerce & D2C', 'SaaS & EdTech', 'Media & Agencies', 'Fintech & Consumer Apps'],
      careerOpportunities: ['Digital Marketing Executive', 'SEO Specialist', 'Performance Marketing Analyst', 'Content & Social Strategist', 'Growth Marketing Lead'],
      educationalQualifications: ['Any graduate degree or diploma', 'Hands-on portfolio, Google Skillshop / GA4 fluency, and live campaign metrics outweigh formal degrees'],
      thingsToUnderstandBeforeChoosing: [
        'Algorithms and ad platforms change constantly; foundational psychology and analytics skills outlast specific platform hacks.',
        'Avoid vanity metrics (empty likes/views)—businesses pay for qualified leads, revenue, and retention.'
      ]
    },
    stages: makeCommerceStages('Digital Marketing', 'Google Skillshop / GA4 / SEO portfolio'),
    nodes: [
      buildSkillNode({
        id: 'dm-seo-content',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Search Intent, SEO Fundamentals & Landing Copy',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding how search engines crawl, index, and rank helpful pages—covering keyword intent, on-page structure, and clear conversion copy.',
        whyItMatters: 'Organic search compounds over time without paying for every click.',
        whereUsedInRealWork: 'Blog/product page optimization, SEO audits, and landing page wireframes.',
        whatToLearn: ['Informational vs Commercial vs Transactional search intent', 'Title tags, H1/H2 structure, internal links, page speed', 'Writing clear benefit-led headlines and CTAs'],
        learningGuidance: [
          {
            heading: '1. Answer Real User Intent Better Than Competitors',
            explanation: 'Modern SEO rewards genuinely helpful, clear, fast-loading pages structured around what searchers actually want to solve—never keyword stuffing.',
            keyConcepts: ['Search Intent', 'On-page SEO', 'Conversion Rate Optimization (CRO)']
          }
        ],
        freeResources: [
          { title: 'Google SEO Starter Guide', provider: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', resourceType: 'Official Docs' },
          ytSearchResource('SEO Full Beginner Course & On-Page Audit', 'SEO fundamentals keyword research on page audit tutorial')
        ],
        practicalActivity: {
          title: 'On-Page SEO Audit of a Real Website',
          steps: ['Audit 3 pages of a local business or blog for title clarity, heading hierarchy, mobile readability, and CTA visibility.', 'Write specific improvement recommendations.'],
          outcome: 'Practical SEO audit scorecard.'
        },
        handsOnProjectId: 'dm-proj-1',
        jobDescriptionRelevance: 'Listed in nearly every Digital Marketing & Content Associate description.',
        prerequisiteIds: [],
        nextRecommendedIds: ['dm-paid-crm', 'dm-excel']
      }),
      buildSkillNode({
        id: 'dm-paid-crm',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Performance Ads (Google/Meta Concepts) & Email Lifecycle',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Structuring targeted ad campaigns, writing A/B creative tests, calculating ROAS/CAC, and automating welcome/retention email flows.',
        whyItMatters: 'Paid acquisition and lifecycle email directly move revenue when tested scientifically.',
        whereUsedInRealWork: 'D2C performance agencies, SaaS lead gen, and CRM retention.',
        whatToLearn: ['Campaign -> Ad Set -> Creative hierarchy', 'Core metrics: CPM, CTR, CPC, CPA, ROAS', 'Email segmentation and A/B subject/CTA testing'],
        learningGuidance: [
          {
            heading: '1. Test One Variable at a Time',
            explanation: 'Change either the hook/headline OR the audience OR the landing page in an A/B test so you know cleanly what drove the lift.',
            keyConcepts: ['CTR vs Conversion Rate', 'ROAS vs Profitability', 'A/B testing hygiene']
          }
        ],
        freeResources: [
          { title: 'Google Ads & Analytics Training', provider: 'Google Skillshop', url: 'https://skillshop.exceedlms.com/student/catalog', resourceType: 'Free Course' },
          ytSearchResource('Performance Marketing Metrics CTR CPC ROAS Explained', 'performance marketing CTR CPC CPA ROAS analytics explained')
        ],
        practicalActivity: {
          title: 'Ad Creative & Funnel Math Simulation',
          steps: ['Draft 2 contrasting ad hooks for a mock course or product.', 'Model clicks, landing page conversion %, and net ROAS in a spreadsheet.'],
          outcome: 'Test matrix and projected ROAS model.'
        },
        handsOnProjectId: 'dm-proj-2',
        jobDescriptionRelevance: 'Core filter for Performance Marketing & Growth Executive roles.',
        prerequisiteIds: ['dm-seo-content'],
        nextRecommendedIds: ['dm-analytics']
      }),
      buildSkillNode({
        id: 'dm-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Campaign Reporting',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Organizing keyword lists, UTM links, and ad spend logs starts in spreadsheets.',
        whereUsedInRealWork: 'Weekly channel trackers and keyword clustering.',
        handsOnProjectId: 'dm-proj-1',
        jobDescriptionRelevance: 'Required daily reporting foundation.',
        prerequisiteIds: ['dm-seo-content'],
        nextRecommendedIds: ['dm-analytics']
      }),
      buildSkillNode({
        id: 'dm-analytics',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Web Analytics (GA4 Concepts), UTMs & Intermediate Excel',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Without clean UTM tagging and Pivot Table funnel analysis, you cannot tell which channel truly converted buyers.',
        whereUsedInRealWork: 'Attribution tracking, GA4 traffic reports, and weekly channel dashboards.',
        handsOnProjectId: 'dm-proj-2',
        jobDescriptionRelevance: 'GA4 + Excel Pivot reporting is expected in mid/junior performance roles.',
        prerequisiteIds: ['dm-paid-crm', 'dm-excel'],
        nextRecommendedIds: ['dm-storytelling']
      }),
      buildSkillNode({
        id: 'dm-storytelling',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Client Reporting & Responsible AI Content Workflows',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'ai_workplace_literacy',
        whyItMatters: 'Using AI safely for ad/SEO brainstorming while editing strictly for brand accuracy and presenting clear client ROI keeps agencies competitive.',
        whereUsedInRealWork: 'Monthly client ROI reviews and content production pipelines.',
        handsOnProjectId: 'dm-proj-2',
        jobDescriptionRelevance: 'High-value agency and growth team workflow.',
        prerequisiteIds: ['dm-analytics'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['SEO & keyword research', 'Paid campaign optimization', 'GA4 & UTM funnel tracking', 'Conversion copywriting'],
      technicalSkills: ['SEO audits', 'Funnel math (CTR, CPC, CAC, ROAS)', 'Excel Pivot reporting', 'GA4 / Tag basics'],
      softSkills: ['Experimentation mindset', 'Audience empathy', 'Clear client communication'],
      softwareAndTools: ['Google Analytics 4', 'Google Search Console', 'Microsoft Excel', 'Canva / Email CRM tools'],
      commonResponsibilities: ['Managing ad budgets & creative tests', 'Growing organic search traffic', 'Reporting weekly ROAS & leads'],
      typicalWorkTasks: ['Auditing 20 landing pages for SEO and conversion gaps', 'Analyzing 30 days of ad exports in Excel Pivot Tables'],
      qualificationsNeeded: ['Any Bachelor’s degree or practical portfolio', 'Live case studies / Google Skillshop certificates strengthen entry applications'],
      waysToDemonstrateCompetency: ['Published SEO audit & content plan', 'Excel Performance Ad Funnel & ROAS diagnostic'],
      honestyNote: 'Avoid promising overnight viral growth; real digital marketing relies on disciplined testing and unit economics.'
    },
    practicalProjects: [
      {
        id: 'dm-proj-1',
        title: 'Complete On-Page SEO & Keyword Opportunity Audit',
        level: 'Beginner',
        purpose: 'Identify high-intent search gaps and structural fixes for a real website.',
        skillsRequired: ['Search intent mapping', 'On-page SEO', 'Spreadsheet organization'],
        instructions: 'Audit 5 pages of an educational or local commerce site, document broken metadata/weak CTAs, and build a 10-topic keyword plan.',
        stepsToComplete: ['Inspect titles, H1s, page load, and mobile UX.', 'Group 15 keyword ideas by user intent.', 'Deliver a prioritized fix roadmap.'],
        toolsRequired: ['Browser DevTools', 'Excel / Sheets'],
        whatYouWillLearn: ['Practical technical & content SEO', 'Prioritizing fixes by impact'],
        whatYouCanDemonstrate: 'Agency-ready SEO analysis skills.'
      },
      {
        id: 'dm-proj-2',
        title: 'Multi-Channel Paid Funnel & ROAS Diagnostic Dashboard',
        level: 'Intermediate',
        purpose: 'Spot wasted ad spend across Google Search, Instagram, and YouTube campaigns.',
        skillsRequired: ['Excel Pivot Tables', 'ROAS/CPA math', 'UTM hygiene'],
        instructions: 'Clean a 400-row campaign export, calculate CTR, CPC, CPA, and ROAS by creative/audience, and recommend budget reallocation.',
        stepsToComplete: ['Standardize UTM campaign names.', 'Build Pivot summary comparing CAC vs target.', 'Present 3 budget shift recommendations.'],
        toolsRequired: ['Microsoft Excel', 'PowerPoint'],
        whatYouWillLearn: ['Diagnosing ad fatigue vs landing page leaks'],
        whatYouCanDemonstrate: 'Data-driven Performance Marketing judgment.'
      }
    ]
  },

  {
    id: 'business-management',
    title: 'Business Management',
    tagline: 'Coordinate people, budgets, strategy, and cross-functional teams to align daily execution with long-term company goals.',
    about: {
      whatIsIt: 'Business Management integrates strategy, operations, finance, marketing, and leadership so organizations execute consistently and adapt to market changes.',
      whatProfessionalsDo: 'Management associates and managers set quarterly targets (OKRs), monitor departmental budgets and KPIs, resolve cross-team bottlenecks, and coach team members.',
      dailyResponsibilities: [
        'Track departmental KPIs, revenue targets, and project milestones',
        'Run structured team meetings with clear owners and deadlines',
        'Coordinate between Sales, Operations, Finance, and HR to unblock issues',
        'Evaluate vendor contracts, pricing tweaks, or expansion plans'
      ],
      whereTheyWork: ['Corporates (Management Trainee tracks)', 'Retail & franchise networks', 'Startups (Founder’s Office / Chief of Staff)', 'Consulting & service firms'],
      relevantIndustries: ['Retail & FMCG', 'Technology & Startups', 'Manufacturing', 'Hospitality & Healthcare Services', 'Consulting'],
      careerOpportunities: ['Management Trainee', 'Assistant Manager', 'Business Coordinator / Founder’s Office', 'Project / Program Manager', 'General Manager'],
      educationalQualifications: ['BBA / B.Com / Any Bachelor’s degree with leadership initiative', 'MBA / PGDM frequently pursued for corporate General Management tracks'],
      thingsToUnderstandBeforeChoosing: [
        'Freshers rarely become "managers" immediately—you start by mastering coordination, data tracking, and small-team ownership.',
        'Accountability means owning outcomes even when unexpected problems happen across teams.'
      ]
    },
    stages: makeCommerceStages('Business Management', 'MBA / PMP-CAPM / General Management'),
    nodes: [
      buildSkillNode({
        id: 'bm-strategy',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Business Strategy, Unit Economics & Goal Setting (OKRs)',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding how a business creates profit (Revenue drivers minus Fixed & Variable costs) and translating strategy into measurable Objectives & Key Results.',
        whyItMatters: 'Managers who understand unit economics spot unprofitable growth early.',
        whereUsedInRealWork: 'Quarterly planning, branch P&L ownership, and pricing reviews.',
        whatToLearn: ['Fixed vs Variable cost & Break-even intuition', 'SWOT / Porter Five Forces pragmatically', 'Cascading OKRs & KPIs cleanly'],
        learningGuidance: [
          {
            heading: '1. Clarity Beats Complexity',
            explanation: 'Every team should know the 2–3 numbers that define success this quarter, who owns each one, and how often they are reviewed.',
            keyConcepts: ['Contribution Margin', 'Break-even point', 'OKRs & Accountability']
          }
        ],
        freeResources: [
          { title: 'OpenLearn Business & Management Courses', provider: 'Open University', url: 'https://www.open.edu/openlearn/money-business/free-courses', resourceType: 'Free Course' },
          ytSearchResource('Unit Economics Break Even & OKRs for Managers', 'unit economics contribution margin break even OKRs business management')
        ],
        practicalActivity: {
          title: 'Break-Even & Quarterly OKR Plan for a Local Cafe',
          steps: ['Estimate fixed rent/salaries vs per-cup cost and price.', 'Compute monthly cups needed to break even and write 3 quarterly OKRs.'],
          outcome: 'Practical business P&L & goal blueprint.'
        },
        handsOnProjectId: 'bm-proj-1',
        jobDescriptionRelevance: 'Tested in Management Trainee & Founder’s Office case interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['bm-excel', 'bm-project']
      }),
      buildSkillNode({
        id: 'bm-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for P&L & Team Trackers',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Every manager inspects budgets, targets, and team trackers in spreadsheets daily.',
        whereUsedInRealWork: 'Monthly branch P&L sheets and target trackers.',
        handsOnProjectId: 'bm-proj-1',
        jobDescriptionRelevance: 'Universal baseline tool across management tracks.',
        prerequisiteIds: ['bm-strategy'],
        nextRecommendedIds: ['bm-analytics']
      }),
      buildSkillNode({
        id: 'bm-project',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Project Management, Delegation & Cross-Team Execution',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Breaking ambiguous goals into milestone timelines, RACI ownership matrices, risk registers, and crisp meeting follow-ups.',
        whyItMatters: 'Ideas fail mostly in execution gaps between departments.',
        whereUsedInRealWork: 'New store openings, software rollouts, and Founder’s Office initiatives.',
        whatToLearn: ['Work Breakdown Structure & critical path basics', 'RACI responsibility matrix (Responsible, Accountable, Consulted, Informed)', 'Running 15-minute action-driven reviews'],
        learningGuidance: [
          {
            heading: '1. Single Point of Accountability',
            explanation: 'When "everyone" owns a task, nobody owns it. Use RACI so every deliverable has one clear Accountable owner.',
            keyConcepts: ['RACI matrix', 'Milestone dependencies', 'Risk mitigation']
          }
        ],
        freeResources: [
          { title: 'Project Management Basics Guide', provider: 'Atlassian Work Life', url: 'https://www.atlassian.com/work-management/project-management', resourceType: 'Guide' },
          ytSearchResource('Project Management RACI & Milestone Planning Tutorial', 'project management basics RACI matrix milestone planning beginners')
        ],
        practicalActivity: {
          title: 'Build a RACI & 6-Week Launch Tracker',
          steps: ['Plan a 6-week college fest or store launch across Ops, Marketing, Finance, and Vendors.', 'Assign RACI owners and identify 3 schedule risks.'],
          outcome: 'Execution-ready project tracker.'
        },
        handsOnProjectId: 'bm-proj-2',
        jobDescriptionRelevance: 'Highly valued in Management Trainee, Operations Lead, and PM roles.',
        prerequisiteIds: ['bm-strategy'],
        nextRecommendedIds: ['bm-analytics']
      }),
      buildSkillNode({
        id: 'bm-analytics',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Performance Dashboards & Intermediate Excel',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Managers monitor multiple stores, reps, or projects by slicing summary Pivot Tables cleanly.',
        whereUsedInRealWork: 'Weekly business scorecards and regional comparisons.',
        handsOnProjectId: 'bm-proj-2',
        jobDescriptionRelevance: 'Quantitative comfort accelerates management promotions.',
        prerequisiteIds: ['bm-excel', 'bm-project'],
        nextRecommendedIds: ['bm-comm']
      }),
      buildSkillNode({
        id: 'bm-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Executive Decisions & Leadership Communication',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Aligning teams and briefing executives clearly drives organizational momentum.',
        whereUsedInRealWork: 'Quarterly business reviews and board memos.',
        handsOnProjectId: 'bm-proj-1',
        jobDescriptionRelevance: 'Core competency evaluated in management interviews.',
        prerequisiteIds: ['bm-analytics'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Cross-functional project execution', 'P&L & budget ownership', 'KPI monitoring & OKRs', 'Team coordination'],
      technicalSkills: ['Unit economics & break-even analysis', 'Intermediate Excel reporting', 'Project planning (RACI / milestones)'],
      softSkills: ['Accountability', 'Decisive clarity', 'Conflict resolution & coaching'],
      softwareAndTools: ['Microsoft Excel', 'Notion / Jira / Asana', 'PowerPoint / Google Workspace'],
      commonResponsibilities: ['Driving quarterly targets', 'Unblocking inter-team dependencies', 'Reviewing vendor and budget performance'],
      typicalWorkTasks: ['Running Monday KPI standups and assigning owners', 'Evaluating branch margin dips in Excel'],
      qualificationsNeeded: ['BBA / B.Com / Any degree with execution track record', 'MBA / PGDM common for structured corporate MT pipelines'],
      waysToDemonstrateCompetency: ['Documented project plan + RACI you led in college/work', 'Mini P&L & Break-even Expansion Case Study'],
      honestyNote: 'Leadership trust is earned by reliable follow-through on small commitments before managing large teams.'
    },
    practicalProjects: [
      {
        id: 'bm-proj-1',
        title: 'Small Business Unit Economics & Expansion Case Brief',
        level: 'Beginner',
        purpose: 'Evaluate whether opening a second retail branch is financially and operationally viable.',
        skillsRequired: ['Break-even math', 'Excel modeling', 'Executive summary'],
        instructions: 'Model monthly fixed costs, gross margin per order, payback period, and staffing requirements in Excel + 5 summary slides.',
        stepsToComplete: ['List all fixed vs variable costs.', 'Calculate break-even daily orders.', 'Present go/no-go decision with 3 operational risks.'],
        toolsRequired: ['Microsoft Excel', 'PowerPoint'],
        whatYouWillLearn: ['Connecting strategy to unit profitability'],
        whatYouCanDemonstrate: 'General Management commercial maturity.'
      },
      {
        id: 'bm-proj-2',
        title: 'Cross-Functional Project Playbook & KPI Tracker',
        level: 'Intermediate',
        purpose: 'Build a reusable milestone, RACI, and weekly KPI dashboard for a 4-team rollout.',
        skillsRequired: ['Project planning', 'Excel Pivot Tables', 'Risk registers'],
        instructions: 'Design a workbook combining task milestones, RACI owners, status RAG indicators, and a regional performance Pivot sheet.',
        stepsToComplete: ['Build milestone & RACI tab.', 'Create conditional status flags (On Track / At Risk).', 'Add management summary chart.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Structured execution governance'],
        whatYouCanDemonstrate: 'Management Trainee & Founder’s Office readiness.'
      }
    ]
  },

  {
    id: 'business-operations',
    title: 'Business Operations',
    tagline: 'Design, measure, and streamline supply chains, service workflows, inventory, and SOPs so organizations run reliably at scale.',
    about: {
      whatIsIt: 'Business Operations focuses on the engine room of a company—turning orders, inventory, logistics, and customer delivery into repeatable, low-error, cost-efficient processes.',
      whatProfessionalsDo: 'Operations professionals map workflows to eliminate bottlenecks, manage vendor SLAs and inventory levels, write clear SOPs, and track fulfillment speed and quality.',
      dailyResponsibilities: [
        'Monitor daily fulfillment SLAs, delivery delays, and defect/return rates',
        'Manage inventory replenishment, vendor performance, and warehouse/service schedules',
        'Document Standard Operating Procedures (SOPs) and train frontline staff',
        'Conduct Root Cause Analysis (5 Whys) whenever operational errors spike'
      ],
      whereTheyWork: ['E-commerce & quick-commerce logistics', 'Manufacturing & supply chain firms', 'Fintech / SaaS BizOps teams', 'Hospitals & service networks'],
      relevantIndustries: ['E-Commerce & Logistics', 'Manufacturing', 'Technology BizOps', 'Healthcare Operations', 'Retail Supply Chain'],
      careerOpportunities: ['Operations Executive / Analyst', 'Supply Chain Coordinator', 'BizOps Associate', 'Process Excellence (Lean/Six Sigma) Analyst', 'Operations Manager'],
      educationalQualifications: ['BBA / B.Com / B.Tech / Supply Chain & Operations courses', 'Lean Six Sigma Green Belt concepts + strong Excel/SQL analysis valued'],
      thingsToUnderstandBeforeChoosing: [
        'Operations requires staying calm when real-world disruptions hit (late trucks, vendor failures, sudden demand spikes).',
        'Measuring cycle time and defect rates objectively beats blaming individuals.'
      ]
    },
    stages: makeCommerceStages('Business Operations', 'Lean Six Sigma / Supply Chain / BizOps'),
    nodes: [
      buildSkillNode({
        id: 'bo-process',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Process Mapping, SOPs & Bottleneck Thinking',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Documenting end-to-end workflows clearly, identifying bottlenecks, and writing foolproof Standard Operating Procedures (SOPs).',
        whyItMatters: 'You cannot improve or automate a process until every step, handoff, and failure point is visible.',
        whereUsedInRealWork: 'Warehouse dispatch, customer support escalation, and onboarding flows.',
        whatToLearn: ['Flowcharts & Swimlane diagrams', 'Writing crisp checklists & SOPs', 'Root Cause Analysis (5 Whys & Fishbone)'],
        learningGuidance: [
          {
            heading: '1. Fix the Process, Not Just Symptoms',
            explanation: 'Ask "Why?" five times to uncover systemic causes—such as unclear handoffs or missing validation fields—rather than telling staff to "try harder".',
            keyConcepts: ['Swimlane maps', '5 Whys Root Cause', 'Cycle Time vs Lead Time']
          }
        ],
        freeResources: [
          { title: 'Process Improvement & Lean Guides', provider: 'ASQ Resources', url: 'https://asq.org/quality-resources/lean', resourceType: 'Guide' },
          ytSearchResource('Process Mapping Lean Bottlenecks & 5 Whys Explained', 'process mapping bottlenecks 5 whys lean operations beginners')
        ],
        practicalActivity: {
          title: 'Map & Improve a Everyday Queue or Order Process',
          steps: ['Document a 7-step campus canteen or online delivery process.', 'Identify 2 wait-time bottlenecks and draft a 1-page SOP fix.'],
          outcome: 'Clean process map and SOP.'
        },
        handsOnProjectId: 'bo-proj-1',
        jobDescriptionRelevance: 'Core Operations & BizOps interview scenario.',
        prerequisiteIds: [],
        nextRecommendedIds: ['bo-excel', 'bo-inventory']
      }),
      buildSkillNode({
        id: 'bo-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Operational Logs',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Daily SLA logs, dispatch trackers, and capacity sheets depend on fast spreadsheet fluency.',
        whereUsedInRealWork: 'Tracking turnaround times and daily order volumes.',
        handsOnProjectId: 'bo-proj-1',
        jobDescriptionRelevance: 'Essential baseline in every ops job.',
        prerequisiteIds: ['bo-process'],
        nextRecommendedIds: ['bo-excel-inter']
      }),
      buildSkillNode({
        id: 'bo-inventory',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Supply Chain, SLAs & Inventory Basics',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Managing vendor Service Level Agreements (SLAs), Reorder Points, Safety Stock, and balancing stockouts against excess holding cost.',
        whyItMatters: 'Running out of stock loses sales; holding too much traps cash.',
        whereUsedInRealWork: 'Retail procurement, quick-commerce dark stores, and manufacturing planning.',
        whatToLearn: ['Safety stock & Reorder Point formulas', 'OTIF (On-Time In-Full) vendor scorecards', 'Capacity planning fundamentals'],
        learningGuidance: [
          {
            heading: '1. Measure Vendors by OTIF',
            explanation: 'Track both On-Time arrival AND In-Full quantity; partial deliveries still halt production or customer fulfillment.',
            keyConcepts: ['OTIF %', 'Safety Stock', 'SLA Compliance']
          }
        ],
        freeResources: [
          { title: 'Supply Chain & Inventory Concepts', provider: 'MIT OpenCourseWare Intro', url: 'https://ocw.mit.edu/', resourceType: 'Free Course' },
          ytSearchResource('Inventory Management Reorder Point Safety Stock OTIF', 'inventory management reorder point safety stock OTIF explained')
        ],
        practicalActivity: {
          title: 'Calculate Reorder Points for 10 SKUs',
          steps: ['Given daily demand and supplier lead days, calculate Reorder Point and Safety Stock in Excel.'],
          outcome: 'Replenishment alert sheet.'
        },
        handsOnProjectId: 'bo-proj-2',
        jobDescriptionRelevance: 'Directly aligns with Supply Chain & Operations Executive roles.',
        prerequisiteIds: ['bo-process'],
        nextRecommendedIds: ['bo-excel-inter']
      }),
      buildSkillNode({
        id: 'bo-excel-inter',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'SLA Analytics & Intermediate Excel (XLOOKUP, Pivot Tables)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Pinpointing which hub, shift, or courier causes late deliveries requires slicing thousands of order rows cleanly.',
        whereUsedInRealWork: 'Daily hub SLA scorecards and return-reason analysis.',
        handsOnProjectId: 'bo-proj-2',
        jobDescriptionRelevance: 'Excel Pivot/Lookup SLA tests are standard in Ops Analyst hiring.',
        prerequisiteIds: ['bo-excel', 'bo-inventory'],
        nextRecommendedIds: ['bo-comm']
      }),
      buildSkillNode({
        id: 'bo-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Operational Reviews & Escalation Communication',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Operations leads brief leadership calmly during outages with root causes and corrective actions.',
        whereUsedInRealWork: 'Weekly Ops Reviews and vendor SLA negotiations.',
        handsOnProjectId: 'bo-proj-1',
        jobDescriptionRelevance: 'Key to stepping up into Operations Manager roles.',
        prerequisiteIds: ['bo-excel-inter'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Process mapping & SOP design', 'SLA & KPI tracking', 'Vendor & inventory coordination', 'Root cause problem-solving'],
      technicalSkills: ['Intermediate Excel (Pivot Tables, XLOOKUP, SLA flags)', 'Lean / bottleneck analysis', 'Inventory & OTIF formulas'],
      softSkills: ['Calm execution under pressure', 'Structured follow-through', 'Vendor negotiation'],
      softwareAndTools: ['Microsoft Excel', 'SQL / Power BI (plus)', 'ERP / WMS / Ticketing systems'],
      commonResponsibilities: ['Monitoring daily fulfillment health', 'Improving turnaround times & lowering defects', 'Coordinating vendors & field teams'],
      typicalWorkTasks: ['Auditing delayed shipments across 5 hubs in Excel', 'Updating an onboarding SOP to cut errors by half'],
      qualificationsNeeded: ['Any Bachelor’s degree (BBA/B.Com/B.Tech)', 'Practical Excel Ops dashboards + Lean principles'],
      waysToDemonstrateCompetency: ['Excel Hub SLA & Delay Root-Cause Dashboard', 'Clean Process Map + 1-page SOP sample'],
      honestyNote: 'Many Business Operations teams have fast-moving schedules; reliability and data discipline earn rapid trust.'
    },
    practicalProjects: [
      {
        id: 'bo-proj-1',
        title: 'Service Bottleneck Audit & Standard Operating Procedure (SOP)',
        level: 'Beginner',
        purpose: 'Diagnose delays in a multi-step service workflow and redesign a clear SOP.',
        skillsRequired: ['Process mapping', '5 Whys RCA', 'SOP writing'],
        instructions: 'Map a simulated 8-step order or ticket resolution workflow, pinpoint rework loops, and write a clean checklist SOP.',
        stepsToComplete: ['Draw current-state workflow with cycle times.', 'Run 5 Whys on the slowest step.', 'Deliver streamlined SOP and KPI targets.'],
        toolsRequired: ['Docs / Slides / Draw.io'],
        whatYouWillLearn: ['Eliminating wasted handoffs', 'Writing unambiguous checklists'],
        whatYouCanDemonstrate: 'Process excellence mindset.'
      },
      {
        id: 'bo-proj-2',
        title: 'Delivery SLA & Courier OTIF Performance Dashboard',
        level: 'Intermediate',
        purpose: 'Identify which regional hubs and courier partners drive late deliveries and returns.',
        skillsRequired: ['Excel date formulas', 'XLOOKUP', 'Pivot Tables'],
        instructions: 'Analyze 500 shipment logs with Promised Date vs Actual Delivery Date to compute On-Time % and delay drivers.',
        stepsToComplete: ['Calculate Delay Days = Actual - Promised.', 'Flag Late (>0 days) and SLA Breach (>2 days).', 'Summarize OTIF % by courier and city in Pivot Charts + 3 action bullets.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Operational SLA diagnostics', 'Prioritizing high-impact fixes'],
        whatYouCanDemonstrate: 'BizOps & Supply Chain Analyst readiness.'
      }
    ]
  },

  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    tagline: 'Spot real unsolved customer problems, validate solutions leanly, manage cash flow wisely, and build sustainable ventures.',
    about: {
      whatIsIt: 'Entrepreneurship is the discipline of identifying meaningful customer problems and building a viable, repeatable business model that delivers value profitably—from family enterprises to tech startups.',
      whatProfessionalsDo: 'Founders talk directly to customers, build lean prototypes/MVPs, close early sales, manage unit economics and runway, hire founding teams, and iterate relentlessly on feedback.',
      dailyResponsibilities: [
        'Conduct customer discovery interviews to test whether a problem is truly urgent',
        'Manage cash flow, pricing, vendor payments, and monthly burn/profit',
        'Sell the earliest product versions personally and gather honest user feedback',
        'Refine operations, positioning, and team priorities weekly'
      ],
      whereTheyWork: ['Self-founded startups & digital businesses', 'SMEs & family business modernization', 'Social enterprises & local service ventures'],
      relevantIndustries: ['Technology & SaaS', 'D2C & Local Retail', 'B2B Services & Agencies', 'AgriTech, EdTech & Clean Energy'],
      careerOpportunities: ['Startup Founder / Co-founder', 'Small Business Owner', 'Product / Venture Builder', 'Founder’s Office Operator'],
      educationalQualifications: ['No fixed degree required—real customer insight, financial discipline, sales grit, and domain competence determine survival'],
      thingsToUnderstandBeforeChoosing: [
        'Entrepreneurship involves high uncertainty, irregular income early on, and total responsibility for payroll, customers, and legal compliance.',
        'Validate whether real strangers will pay BEFORE spending months or family savings building blindly.'
      ]
    },
    stages: makeCommerceStages('Entrepreneurship', 'Lean Validation & Financial Runway discipline'),
    nodes: [
      buildSkillNode({
        id: 'ent-discovery',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Problem Discovery & Lean Validation',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Testing assumptions cheaply through structured customer interviews and low-cost Minimum Viable Products (MVPs) before heavy spending.',
        whyItMatters: 'Building something nobody wants is the #1 reason ventures fail.',
        whereUsedInRealWork: 'Early idea testing, pre-orders, and service pilots.',
        whatToLearn: ['Asking non-leading discovery questions (The Mom Test mindset)', 'Value Proposition Canvas', 'Low-cost MVP experiments (landing page, manual concierge)'],
        learningGuidance: [
          {
            heading: '1. Ask About Past Behavior, Not Future Hypotheticals',
            explanation: 'Instead of "Would you buy my app?", ask "How did you solve this problem last month, and what did it cost you?"',
            keyConcepts: ['Customer Discovery', 'MVP validation', 'Willingness to pay']
          }
        ],
        freeResources: [
          { title: 'Y Combinator Startup Library', provider: 'Y Combinator', url: 'https://www.ycombinator.com/library', resourceType: 'Guide' },
          ytSearchResource('Customer Discovery Lean Startup MVP Validation', 'lean startup customer discovery interviews MVP validation')
        ],
        practicalActivity: {
          title: 'Conduct 10 Structured Problem Interviews',
          steps: ['Pick a real everyday frustration around you.', 'Interview 10 target users about how they currently cope and spend money/time on it—without pitching yet.'],
          outcome: 'Evidence-based validation log.'
        },
        handsOnProjectId: 'ent-proj-1',
        jobDescriptionRelevance: 'Core foundation for venture builders, founders, and early product managers.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ent-unit-econ', 'ent-sales']
      }),
      buildSkillNode({
        id: 'ent-unit-econ',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Cash Flow, Pricing & Unit Economics in Excel',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Profitable-looking ventures go bankrupt when founders confuse revenue with cash flow or ignore customer acquisition cost.',
        whereUsedInRealWork: 'Monthly cash runway sheets, product pricing, and break-even checks.',
        handsOnProjectId: 'ent-proj-2',
        jobDescriptionRelevance: 'Financial literacy separates sustainable founders from cash-blind ideas.',
        prerequisiteIds: ['ent-discovery'],
        nextRecommendedIds: ['ent-gtm']
      }),
      buildSkillNode({
        id: 'ent-sales',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 2,
        title: 'Founder-Led Sales, Negotiations & Customer Retention',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Closing your first 10–50 paying customers honestly, handling objections constructively, and ensuring repeat satisfaction.',
        whyItMatters: 'If the founder cannot explain and sell the product early, hiring a salesperson will not save it.',
        whereUsedInRealWork: 'Cold outreach, partnership deals, and early onboarding calls.',
        whatToLearn: ['Consultative listening & objection handling', 'Pricing tiers & simple proposals', 'Measuring customer retention vs churn'],
        learningGuidance: [
          {
            heading: '1. Listen 70%, Speak 30%',
            explanation: 'Great early sales calls diagnose whether your solution genuinely fits the buyer’s priority rather than pushing scripts.',
            keyConcepts: ['Consultative selling', 'First 10 customers', 'Retention feedback loops']
          }
        ],
        freeResources: [
          { title: 'YC Guide to Getting Your First Customers', provider: 'Y Combinator', url: 'https://www.ycombinator.com/library', resourceType: 'Guide' },
          ytSearchResource('How Founders Get First Customers Sales Basics', 'startup founder led sales first 10 customers consultative selling')
        ],
        practicalActivity: {
          title: 'Draft a 1-Page Pilot Proposal & Objection Sheet',
          steps: ['Write a simple 1-page offer for a local business or student service.', 'List top 5 buyer objections and honest, clear responses.'],
          outcome: 'Practical pilot sales sheet.'
        },
        handsOnProjectId: 'ent-proj-1',
        jobDescriptionRelevance: 'Critical founder & business development competency.',
        prerequisiteIds: ['ent-discovery'],
        nextRecommendedIds: ['ent-gtm']
      }),
      buildSkillNode({
        id: 'ent-gtm',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Legal Registration, Compliance Basics & Growth Tracking',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Knowing basic entity choices (Sole Proprietorship, LLP, Pvt Ltd), GST/MSME thresholds, partner equity agreements, and tracking weekly traction metrics.',
        whyItMatters: 'Preventing co-founder disputes and statutory compliance fines protects everything you build.',
        whereUsedInRealWork: 'Incorporation setup, vendor contracts, and weekly metric dashboards.',
        whatToLearn: ['Entity types & GST threshold awareness', 'Co-founder vesting & written agreements', 'Tracking 1–2 North Star weekly metrics'],
        learningGuidance: [
          {
            heading: '1. Put Agreements in Writing Early',
            explanation: 'Whether co-founders or early freelancers, clarify ownership, vesting, and roles cleanly on paper while everyone gets along.',
            keyConcepts: ['Entity structure basics', 'Founder vesting', 'Compliance discipline']
          }
        ],
        freeResources: [
          { title: 'Startup India Learning & Compliance Guides', provider: 'Startup India', url: 'https://www.startupindia.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('Startup Registration Compliance & Equity Basics India', 'startup legal registration LLP Pvt Ltd founder equity basics India')
        ],
        practicalActivity: {
          title: 'Assemble a Venture Launch & Compliance Checklist',
          steps: ['Map legal, banking, invoicing, and tax checkpoints required before taking commercial payments.'],
          outcome: 'Venture readiness checklist.'
        },
        handsOnProjectId: 'ent-proj-2',
        jobDescriptionRelevance: 'Prevents costly legal & accounting mistakes for new founders.',
        prerequisiteIds: ['ent-unit-econ', 'ent-sales'],
        nextRecommendedIds: ['ent-pitch']
      }),
      buildSkillNode({
        id: 'ent-pitch',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Clear Pitching, Storytelling & Partner Communication',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Whether pitching customers, banks, incubators, or co-founders, clarity builds immediate credibility.',
        whereUsedInRealWork: 'Customer demos, bank loan decks, and incubator applications.',
        handsOnProjectId: 'ent-proj-1',
        jobDescriptionRelevance: 'High-leverage communication for raising support or winning enterprise deals.',
        prerequisiteIds: ['ent-gtm'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Customer discovery & validation', 'Unit economics & cash management', 'Early sales & marketing', 'Operations & compliance ownership'],
      technicalSkills: ['Financial & cash-flow spreadsheet modeling', 'Lean MVP testing', 'Sales proposal writing'],
      softSkills: ['Resilience in uncertainty', 'Honest self-correction', 'Bias for ethical action'],
      softwareAndTools: ['Microsoft Excel / Sheets', 'Figma / Canva / No-code builders', 'Accounting/Invoicing tools (Zoho/Tally)'],
      commonResponsibilities: ['Talking to customers weekly', 'Managing cash runway & pricing', 'Shipping product improvements rapidly'],
      typicalWorkTasks: ['Updating weekly cash & sales funnel sheet', 'Closing pilot users and resolving early support tickets personally'],
      qualificationsNeeded: ['No formal degree mandate; practical financial literacy and validated customer proof are crucial'],
      waysToDemonstrateCompetency: ['Documented customer discovery log + real pilot revenue/users', '12-month cash runway & unit economics Excel model'],
      honestyNote: 'Most startups evolve significantly from their initial idea; prioritize low-risk learning over premature large borrowing.'
    },
    practicalProjects: [
      {
        id: 'ent-proj-1',
        title: 'Lean Customer Validation & Zero-Budget MVP Pilot',
        level: 'Beginner',
        purpose: 'Validate a real problem with actual users before investing capital.',
        skillsRequired: ['Customer interviews', 'MVP design', 'Pitching'],
        instructions: 'Interview 10 potential customers, build a free clickable/manual service prototype, and test whether at least 3 users commit time or pre-orders.',
        stepsToComplete: ['Write unbiased interview script.', 'Synthesize findings into a 1-page Lean Canvas.', 'Run a 7-day manual pilot and document lessons learned.'],
        toolsRequired: ['Forms / WhatsApp / Canva / Excel'],
        whatYouWillLearn: ['Real-world demand testing', 'Pivoting based on evidence'],
        whatYouCanDemonstrate: 'Execution capability beyond slide decks.'
      },
      {
        id: 'ent-proj-2',
        title: '12-Month Venture Cash Flow & Unit Economics Model',
        level: 'Intermediate',
        purpose: 'Ensure every sale actually improves cash flow and understand break-even timing.',
        skillsRequired: ['Excel modeling', 'CAC/LTV math', 'Runway stress-testing'],
        instructions: 'Model monthly fixed costs, cost per order, customer acquisition cost, and working capital lag across 12 months.',
        stepsToComplete: ['Define price, COGS, and delivery/marketing cost per order.', 'Compute contribution margin per unit.', 'Identify minimum cash buffer needed before break-even.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Runway discipline', 'Unit economics sensitivity'],
        whatYouCanDemonstrate: 'Financially responsible venture planning.'
      }
    ]
  },

  {
    id: 'investment-research',
    title: 'Investment Research',
    tagline: 'Evaluate businesses, industries, financial statements, and valuations objectively to publish clear, evidence-backed investment insights.',
    educationSystemNote: 'In India, Investment Research professionals work across mutual funds, brokerages, PMS, and global research KPOs; NISM Research Analyst certification (SEBI regulation) applies to public securities advisory.',
    about: {
      whatIsIt: 'Investment Research involves deep industry analysis, financial modeling, management quality checks, and company valuation to determine what an asset is worth compared to its market price.',
      whatProfessionalsDo: 'Research Analysts read annual reports and earnings transcripts, track sector indicators, update DCF and comparable valuation models, and write institutional research memos.',
      dailyResponsibilities: [
        'Read company annual reports, quarterly filings, and management concall transcripts',
        'Analyze industry supply-demand trends, competitive moats, and regulatory risks',
        'Update financial models (DCF, P/E, EV/EBITDA multiples) after quarterly earnings',
        'Write objective investment memos summarizing thesis, valuation, and key downside risks'
      ],
      whereTheyWork: ['Institutional Equity & Credit Research desks', 'Mutual Funds & Asset Management Companies (AMCs)', 'Global Research KPOs', 'Private Equity / Venture Research teams'],
      relevantIndustries: ['Asset Management & Mutual Funds', 'Brokerage & Institutional Equities', 'Credit Rating Agencies', 'Private Equity / VC'],
      careerOpportunities: ['Junior Equity Research Associate', 'Credit Research Analyst', 'Sector Analyst', 'Fund Analyst', 'Portfolio Manager track'],
      educationalQualifications: ['B.Com / Economics / Finance / Engineering', 'CFA charter progression + NISM Series XV (Research Analyst) for India public-market compliance'],
      thingsToUnderstandBeforeChoosing: [
        'Good research is never about stock tips or hype—it demands skeptical reading of footnotes, cash flows, and governance risks.',
        'Long reading hours (filings, macro reports, transcripts) make up the bulk of the craft.'
      ]
    },
    stages: makeCommerceStages('Investment Research', 'CFA / NISM Series XV Research Analyst'),
    nodes: [
      buildSkillNode({
        id: 'ir-reading',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 1,
        title: 'Reading Annual Reports, Governance & Competitive Moats',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Decoding Management Discussion & Analysis (MD&A), Cash Flow quality, Related-Party footnotes, and durable competitive advantages (moats).',
        whyItMatters: 'Financial numbers tell what happened; footnotes and governance disclosures reveal whether profits are sustainable and trustworthy.',
        whereUsedInRealWork: 'Initiating coverage on a company and screening out accounting red flags.',
        whatToLearn: ['Operating Cash Flow vs Net Profit conversion (CFO/EBITDA)', 'Return on Capital Employed (ROCE) & ROE drivers', 'Checking Related-Party Transactions & Auditor qualifications'],
        learningGuidance: [
          {
            heading: '1. Follow the Cash, Not Just EPS',
            explanation: 'If a company reports growing accounting profit for 4 years while Operating Cash Flow stays weak and receivables balloon, investigate immediately.',
            keyConcepts: ['ROCE vs Cost of Capital', 'Cash conversion', 'Competitive Moats & Red Flags']
          }
        ],
        freeResources: [
          { title: 'SEBI Investor & Securities Education', provider: 'SEBI', url: 'https://investor.sebi.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('How to Read an Annual Report & Red Flags India', 'how to read annual report financial red flags ROCE equity research')
        ],
        practicalActivity: {
          title: '5-Point Annual Report Quality Audit',
          steps: ['Download any listed firm’s Annual Report.', 'Check 5-year CFO vs Net Profit, ROCE trend, Debt trend, and Auditor Report notes.'],
          outcome: 'Clean business quality & governance checklist.'
        },
        handsOnProjectId: 'ir-proj-1',
        jobDescriptionRelevance: 'Directly tested in Equity & Credit Research case interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ir-excel', 'ir-sector']
      }),
      buildSkillNode({
        id: 'ir-excel',
        stageNumber: 1,
        stageTitle: 'Stage 1: Commercial Foundations & Spreadsheet Literacy',
        orderInStage: 2,
        title: 'Excel Fundamentals for Historical Spreads',
        level: 'Foundation',
        estimatedDuration: '2 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Spreading 5–10 years of company financials cleanly in Excel is every research associate’s daily starting point.',
        whereUsedInRealWork: 'Building peer comparison tables and historical ratio sheets.',
        handsOnProjectId: 'ir-proj-1',
        jobDescriptionRelevance: 'Mandatory technical baseline across all research desks.',
        prerequisiteIds: ['ir-reading'],
        nextRecommendedIds: ['ir-valuation']
      }),
      buildSkillNode({
        id: 'ir-sector',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Domain Execution & Tools',
        orderInStage: 1,
        title: 'Industry Value Chain & Competitive Analysis',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Mapping upstream suppliers, pricing power, industry capacity utilization, and sector-specific KPIs (ARPU in telecom, NIM in banks, SSSG in retail).',
        whyItMatters: 'Great company picking fails if you misunderstand structural industry headwinds.',
        whereUsedInRealWork: 'Sector primer reports and quarterly earnings trackers.',
        whatToLearn: ['Industry-specific unit KPIs', 'Pricing power vs commodity cyclicality', 'Comparing 3 peers side-by-side'],
        learningGuidance: [
          {
            heading: '1. Know the Sector’s True Drivers',
            explanation: 'Each industry runs on 2–3 core operating KPIs (e.g., Same-Store Sales Growth in retail, Occupancy & ARR in hotels). Track those first.',
            keyConcepts: ['Industry Value Chain', 'Pricing Power', 'Peer Benchmarking']
          }
        ],
        freeResources: [
          { title: 'Damodaran Online Valuation & Industry Data', provider: 'NYU Stern (Prof. Aswath Damodaran)', url: 'https://pages.stern.nyu.edu/~adamodar/', resourceType: 'Free Course' },
          ytSearchResource('Industry & Competitive Analysis Equity Research', 'industry analysis competitive moat peer comparison equity research')
        ],
        practicalActivity: {
          title: '3-Peer Sector Scorecard',
          steps: ['Compare 3 listed firms in the same Indian sector across revenue growth, EBITDA margin, ROCE, and debt/equity.'],
          outcome: 'Side-by-side peer comparison matrix.'
        },
        handsOnProjectId: 'ir-proj-2',
        jobDescriptionRelevance: 'Expected in sector analyst interviews.',
        prerequisiteIds: ['ir-reading'],
        nextRecommendedIds: ['ir-valuation']
      }),
      buildSkillNode({
        id: 'ir-valuation',
        stageNumber: 3,
        stageTitle: 'Stage 3: Analytical Reasoning & Reporting',
        orderInStage: 1,
        title: 'Valuation Models (DCF & Relative Multiples) in Excel',
        level: 'Advanced',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Building Discounted Cash Flow (FCFF/WACC/Terminal Value) and Relative Valuation (P/E, EV/EBITDA, P/B) models with sensitivity tables.',
        whyItMatters: 'A wonderful company at an extreme valuation can still make a poor investment; valuation anchors decisions in cash-flow math.',
        whereUsedInRealWork: 'Initiating coverage reports and buy-side investment committee pitches.',
        whatToLearn: ['Free Cash Flow to Firm (FCFF) & WACC logic', 'Terminal Value assumptions & sanity checks', 'Relative Multiples (P/E vs EV/EBITDA vs P/B)'],
        learningGuidance: [
          {
            heading: '1. Garbage In, Garbage Out',
            explanation: 'A tiny tweak in Terminal Growth Rate or WACC swings DCF value sharply—always pair DCF with peer multiples and a 2-way Sensitivity Table.',
            keyConcepts: ['FCFF & WACC', 'Terminal Value', 'EV/EBITDA vs P/E', 'Sensitivity Grid']
          }
        ],
        freeResources: [
          { title: 'Aswath Damodaran Free Valuation Lectures', provider: 'NYU Stern', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/webcasts.htm', resourceType: 'Free Course' },
          ytSearchResource('DCF Valuation and EV EBITDA Multiples Tutorial', 'DCF valuation FCFF WACC relative multiples equity research Excel')
        ],
        practicalActivity: {
          title: 'Build a Simple DCF + Peer Multiples Grid',
          steps: ['Forecast 5 years of Free Cash Flow for a public firm and discount at an illustrative WACC.', 'Create a 5x5 sensitivity grid across WACC and Terminal Growth.'],
          outcome: 'Valuation sensitivity sheet.'
        },
        handsOnProjectId: 'ir-proj-2',
        jobDescriptionRelevance: 'Core technical requirement for Equity & Investment Research hiring.',
        prerequisiteIds: ['ir-excel', 'ir-sector'],
        nextRecommendedIds: ['ir-memo']
      }),
      buildSkillNode({
        id: 'ir-memo',
        stageNumber: 4,
        stageTitle: 'Stage 4: Applied Portfolio & Professional Readiness',
        orderInStage: 1,
        title: 'Initiating Coverage Research Reports & Thesis Defense',
        level: 'Advanced',
        estimatedDuration: '2–3 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Convincing a portfolio manager requires a crisp 2-page thesis stating clearly what could go wrong (pre-mortem), not just upside hype.',
        whereUsedInRealWork: 'Institutional research notes and investment committee reviews.',
        handsOnProjectId: 'ir-proj-2',
        jobDescriptionRelevance: 'Sample research report writing samples are routinely requested in hiring.',
        prerequisiteIds: ['ir-valuation'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Annual report & earnings analysis', 'DCF & relative valuation modeling', 'Industry benchmarking', 'Institutional research writing'],
      technicalSkills: ['Financial statement & cash-flow forensics', 'Excel valuation & sensitivity modeling', 'Sector KPI tracking'],
      softSkills: ['Independent critical thinking', 'Intellectual honesty about risks', 'Concise analytical writing'],
      softwareAndTools: ['Microsoft Excel', 'Public exchange filings (BSE/NSE/SEC)', 'Screening tools (Screener.in / Bloomberg / Capital IQ basics)'],
      commonResponsibilities: ['Tracking assigned sector companies', 'Updating earnings models quarterly', 'Writing structured investment memos'],
      typicalWorkTasks: ['Summarizing key takeaways from a 20-page management concall transcript', 'Refreshing an EV/EBITDA peer valuation grid'],
      qualificationsNeeded: ['Bachelor’s in Finance/Commerce/Economics/Engineering', 'CFA progression + SEBI/NISM Series XV for regulated Indian research roles'],
      waysToDemonstrateCompetency: ['Original 3–5 page Initiating Coverage report on a real listed company', 'Clean Excel DCF + Peer Multiples workbook'],
      honestyNote: 'No valuation model predicts market prices with certainty; focus on transparent assumptions and balanced risk analysis.'
    },
    practicalProjects: [
      {
        id: 'ir-proj-1',
        title: 'Accounting Quality & Peer Benchmarking Scorecard',
        level: 'Beginner',
        purpose: 'Compare financial quality and capital efficiency across 3 competitors using real annual reports.',
        skillsRequired: ['Annual report reading', 'ROCE/Cash-flow checks', 'Excel tables'],
        instructions: 'Extract 5 years of key numbers for 3 listed companies in one sector and rank cash conversion, leverage, and margin stability.',
        stepsToComplete: ['Collect 5-year financials from official filings.', 'Compute ROCE, Operating Cash/EBITDA, and Debt/Equity.', 'Summarize quality winner and key red flags.'],
        toolsRequired: ['Microsoft Excel', 'Official Filings'],
        whatYouWillLearn: ['Separating accounting profit from cash quality'],
        whatYouCanDemonstrate: 'Disciplined fundamental analysis.'
      },
      {
        id: 'ir-proj-2',
        title: 'Mini Initiating Coverage Report & Excel Valuation Model',
        level: 'Intermediate',
        purpose: 'Produce an authentic buy-side/sell-side style investment memo backed by a working valuation workbook.',
        skillsRequired: ['3-statement forecasting', 'DCF & Multiples', 'Risk writing'],
        instructions: 'Write a structured 3-page research note on one listed company covering Business Model, Moat, Financials, Valuation Range, and Top 3 Risks.',
        stepsToComplete: ['Build clean historical + 5-year forecast & DCF sensitivity grid in Excel.', 'Compare EV/EBITDA and P/E against sector peers.', 'Write a balanced 3-page memo highlighting thesis and falsification triggers.'],
        toolsRequired: ['Microsoft Excel', 'Word / Docs'],
        whatYouWillLearn: ['Defending valuation assumptions cleanly'],
        whatYouCanDemonstrate: 'Interview-ready portfolio artifact for Equity/Credit Research.'
      }
    ]
  }
];

export const COMMERCE_BUSINESS_CAREERS: CareerPathwayDefinition[] = COMMERCE_BLUEPRINTS.map((bp) => ({
  id: bp.id,
  categoryId: 'commerce_business',
  categoryLabel: 'Commerce & Business',
  title: bp.title,
  tagline: bp.tagline,
  educationSystemNote: bp.educationSystemNote,
  about: bp.about,
  stages: bp.stages,
  nodes: bp.nodes,
  jobRequirements: bp.jobRequirements,
  practicalProjects: bp.practicalProjects
}));
