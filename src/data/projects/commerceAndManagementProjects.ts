import { IndustryProject } from '../../types';
import { createProject, VERIFIED_TOOLS } from './projectTypesAndMeta';
import { COMMERCE_AI_WORKFLOW } from './specializationWorkflows';

export const COMMERCE_AND_MANAGEMENT_PROJECTS: IndustryProject[] = [
  // ===========================================================================
  // STREAM 3: COMMERCE & ACCOUNTING — Accounting & Financial Statements (4)
  // ===========================================================================
  createProject({
    id: 'com_acc_1',
    title: 'Double-Entry Ledger, Trial Balance & Final Accounts Workbook (Simulated Shop)',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Accounting & Financial Statements',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Accounting Workbook',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Small family businesses often track cash in notebooks without separating capital, credit sales, depreciation, and accrued expenses. Record 25 fictional monthly transactions for a simulated stationery shop from Journal -> Ledger -> Trial Balance -> Trading/P&L Account & Balance Sheet.',
    fieldRelevance:
      'Builds foundational double-entry accuracy for first-year B.Com, BBA Accounting, and CA Foundation students.',
    learningOutcomes: [
      'Apply golden rules / modern accounting classification (`Assets = Liabilities + Equity`).',
      'Pass closing adjustments (closing stock, depreciation, prepaid rent, outstanding electricity).',
      'Reconcile a balanced Trial Balance and Balance Sheet with `SUMIF` formulas.'
    ],
    prerequisites: ['Basic debit/credit rules', 'Addition and percentage formulas in spreadsheets'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Create 25 fictional transactions for "Horizon Campus Stationery" (opening capital, credit purchases, cash/UPI sales, rent, salaries, equipment purchase, owner drawings) with clear dates and voucher numbers.',
    safetyAndEthicsNote:
      'Use purely simulated business transactions—never enter real shopkeepers’ private GSTINs, bank balances, or customer names.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Author 25 Simulated Journal Entries',
        toolUsed: 'LibreOffice Calc (or Google Sheets)',
        instruction: 'Build a `Journal` tab with Date, Voucher #, Debit Account, Credit Account, Narration, and Amount.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Automate Ledger & Trial Balance via `SUMIF`',
        toolUsed: 'LibreOffice Calc (or Google Sheets)',
        instruction: 'Use `SUMIF` formulas on a `Trial_Balance` sheet so Debit Total and Credit Total reconcile automatically to zero difference.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Add Year-End Adjustments & Final Accounts',
        toolUsed: 'LibreOffice Calc (or Google Sheets)',
        instruction: 'Prepare Trading Account, Profit & Loss Account, and Balance Sheet verifying `Assets == Liabilities + Capital + Net Profit`.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Short Financial Commentary',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain gross margin %, net profit %, and why cash balance differs from net profit.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Journal & Trial Balance', tasksSummary: 'Complete 25 simulated entries and `SUMIF` Trial Balance.' },
      { timeframe: 'Week 2', milestoneTitle: 'Adjustments & Final Accounts', tasksSummary: 'Prepare Trading/P&L, Balance Sheet, and 1-page commentary.' }
    ],
    deliverables: [
      'Multi-tab Accounting Workbook (`.xlsx`/`.ods` or Google Sheet)',
      'Balanced Trial Balance & Final Accounts with live `SUMIF` formulas',
      '1-page commentary explaining Cash vs. Profit difference'
    ],
    evaluationChecklist: [
      { id: 'com_acc_1_c1', criterion: 'Zero Formula Hardcoding', weightLabel: '30%', checkDetail: 'Trial Balance and Balance Sheet pull dynamically from Journal via formulas.' },
      { id: 'com_acc_1_c2', criterion: 'Accounting Equation Closure', weightLabel: '30%', checkDetail: 'Total Assets strictly equals Total Liabilities + Equity.' },
      { id: 'com_acc_1_c3', criterion: 'Adjustment Accuracy', weightLabel: '20%', checkDetail: 'Depreciation and outstanding expenses adjust both P&L and Balance Sheet.' },
      { id: 'com_acc_1_c4', criterion: 'Cash vs. Profit Insight', weightLabel: '20%', checkDetail: 'Commentary explains non-cash items and credit receivables clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Demonstrate changing one journal entry and watching the Trial Balance and Balance Sheet update live.',
      'Highlight the Cash vs. Profit explanation—a classic commerce interview question.'
    ],
    advancedExtension:
      'Add a Bank Reconciliation Statement (BRS) tab reconciling 4 simulated cheque-in-transit timing differences.',
    reportApplicable: true,
    skillsPracticed: ['Double-Entry Bookkeeping', 'Trial Balance Reconciliation', 'SUMIF Spreadsheet Automation', 'Final Accounts'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A dynamic multi-tab accounting workbook turning 25 simulated vouchers into reconciled Final Accounts.',
    aiIntegrationNote: 'Use AI to double-check adjustment journal rules, then verify `Assets == Liabilities + Equity` in your sheet.'
  }),

  createProject({
    id: 'com_acc_2',
    title: 'Five-Year Financial Statement & Ratio Analysis of Two Listed Companies',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Accounting & Financial Statements',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Company Financial Study',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Headline revenue growth alone can hide rising debt or deteriorating cash conversion. Compare five years of published annual reports of two listed Indian companies in the same sector (e.g., FMCG or IT Services) across profitability, liquidity, solvency, and operating cash flow.',
    fieldRelevance:
      'Mirrors real B.Com / M.Com / equity analyst company research using public annual financial statements.',
    learningOutcomes: [
      'Extract Income Statement, Balance Sheet, and Cash Flow figures from public annual reports.',
      'Compute Current Ratio, Debt-to-Equity, Operating Margin, ROE, and CFO/PAT cash conversion.',
      'Identify structural financial strengths and red flags between two peer companies.'
    ],
    prerequisites: ['Basic P&L and Balance Sheet structure', 'Spreadsheet ratio formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use official Investor Relations annual reports (PDFs) published on public company websites or exchange filings for any two listed peers over 5 consecutive fiscal years.',
    safetyAndEthicsNote:
      'Academic financial analysis only—explicitly state this is NOT investment advice or a buy/sell stock recommendation.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Select Peer Pair & Extract 5-Year Financials',
        toolUsed: 'LibreOffice Calc (or Google Sheets)',
        instruction: 'Build standardized 5-year Input Tables (Revenue, EBITDA, PAT, Total Debt, Equity, Current Assets/Liabilities, Operating Cash Flow) citing exact annual report page numbers.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Common-Size & Ratio Tables',
        toolUsed: 'LibreOffice Calc (or Google Sheets)',
        instruction: 'Calculate 5-year CAGR, Gross/Operating/Net margins, ROE (DuPont breakdown), Current Ratio, and CFO/Net Profit ratio.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Comparison Charts',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Plot 5-year Operating Margin vs. ROE and Cash Conversion trends side by side.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Peer Financial Study Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Draft an executive comparison explaining which company managed working capital and debt better, citing exact fiscal years.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Data Extraction', tasksSummary: 'Extract 5-year P&L, BS, and Cash Flow from public annual reports.' },
      { timeframe: 'Week 2', milestoneTitle: 'Ratios & Common-Size', tasksSummary: 'Calculate liquidity, profitability, DuPont ROE, and CFO/PAT.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Charts & Research Report', tasksSummary: 'Write analytical report with clear source citations and disclaimer.' }
    ],
    deliverables: [
      '5-Year Comparative Financial Model workbook',
      'Common-size statements & ratio trend charts',
      'Peer Financial Comparison Report with annual-report citations'
    ],
    evaluationChecklist: [
      { id: 'com_acc_2_c1', criterion: 'Source Citation Discipline', weightLabel: '25%', checkDetail: 'Every extracted number cites the exact FY annual report source.' },
      { id: 'com_acc_2_c2', criterion: 'Cash-Flow Scrutiny', weightLabel: '30%', checkDetail: 'Checks whether Net Profit is backed by Cash Flow from Operations (`CFO/PAT`).' },
      { id: 'com_acc_2_c3', criterion: 'DuPont Decomposition', weightLabel: '25%', checkDetail: 'Breaks ROE into Net Margin × Asset Turnover × Leverage.' },
      { id: 'com_acc_2_c4', criterion: 'Educational Scope', weightLabel: '20%', checkDetail: 'Explicitly avoids giving stock-tip or personal financial advice.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight one insight comparing accounting profit (`PAT`) against operating cash flow (`CFO`).',
      'Show DuPont ROE drivers rather than reciting raw ratios.'
    ],
    advancedExtension:
      'Add a 5-year Altman Z-Score or Interest Coverage stress test simulating a 200 bps interest rate rise.',
    reportApplicable: true,
    skillsPracticed: ['Annual Report Reading', 'Ratio & DuPont Analysis', 'Cash Flow Quality', 'Peer Benchmarking'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Public Annual Reports', 'Google Docs'],
    expectedOutput: 'A 5-year peer financial statement comparison workbook and analytical report citing official annual reports.',
    aiIntegrationNote: 'Use AI to clarify accounting line-item definitions (e.g., Lease Liabilities under Ind AS 116), never to fabricate annual report figures.'
  }),

  createProject({
    id: 'com_acc_3',
    title: 'Working Capital Cycle & Inventory Valuation (FIFO vs. Weighted Average) Case',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Accounting & Financial Statements',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Financial Analysis Case',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'During inflationary price swings, choosing FIFO vs. Weighted Average inventory costing changes reported Gross Profit, Closing Stock, and Working Capital ratios. Model a 3-month wholesale SKU ledger under both methods and analyze the working-capital cash impact.',
    fieldRelevance:
      'Connects Cost & Management Accounting theory directly to Cash Conversion Cycle (`DIO + DSO - DPO`) decisions.',
    learningOutcomes: [
      'Construct perpetual stock cards under FIFO and Weighted Average Cost (WAC) for 20 simulated batches.',
      'Quantify the Gross Profit and Closing Inventory divergence under rising vs. falling input prices.',
      'Compute Cash Conversion Cycle (DIO, DSO, DPO) and working-capital funding requirements.'
    ],
    prerequisites: ['Basic Cost of Goods Sold (`COGS`) formula', 'Spreadsheet lookup/conditional formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Create a 90-day simulated purchase-and-issue register (20 transactions) for a hypothetical wholesale grain/electronics distributor under two price scenarios: Scenario A (+15% rising purchase costs) and Scenario B (-10% falling costs).',
    safetyAndEthicsNote:
      'Use simulated batch prices; note applicable Ind AS 2 / IAS 2 standards neutrally (LIFO is excluded under Ind AS/IFRS).',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 20-Transaction Purchase & Issue Log',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Record opening inventory, 10 purchase lots at varying unit costs, and 10 customer dispatch quantities.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model Perpetual FIFO vs. Weighted Average Cards',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compute COGS and Ending Inventory under both FIFO and WAC across rising and falling price scenarios.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute Cash Conversion Cycle (`DIO + DSO - DPO`)',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Link inventory values with simulated Receivables (45 days) and Payables (30 days) to measure working-capital cash lockup.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Management Accounting Case Memo',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain why Ind AS 2 permits FIFO/WAC (not LIFO) and how faster inventory turnover frees cash.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Perpetual Stock Cards', tasksSummary: 'Complete FIFO and WAC cards under rising-price scenario.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'CCC Model & Case Memo', tasksSummary: 'Add falling-price scenario, CCC calculation, and case memo.' }
    ],
    deliverables: [
      'Dual-method FIFO vs. WAC stock ledger workbook',
      'Cash Conversion Cycle sensitivity summary',
      'Management Accounting Case Memo'
    ],
    evaluationChecklist: [
      { id: 'com_acc_3_c1', criterion: 'Stock Card Precision', weightLabel: '35%', checkDetail: '`Opening + Purchases - COGS == Closing Inventory` strictly balances in units and INR.' },
      { id: 'com_acc_3_c2', criterion: 'Inflation Effect Clarity', weightLabel: '25%', checkDetail: 'Correctly shows FIFO yields higher closing stock & gross profit when costs rise.' },
      { id: 'com_acc_3_c3', criterion: 'CCC Linkage', weightLabel: '20%', checkDetail: 'Connects inventory days (`DIO`) directly to working capital cash tied up.' },
      { id: 'com_acc_3_c4', criterion: 'Accounting Standard Note', weightLabel: '20%', checkDetail: 'Accurately notes Ind AS 2 / IFRS rules on cost formulas.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show side-by-side Gross Profit bars for FIFO vs. Weighted Average on the exact same physical sales.',
      'Explain why paper inventory profit during inflation does not mean extra cash in the bank.'
    ],
    advancedExtension:
      'Model Net Realizable Value (NRV) write-down testing (`lower of cost and NRV`) on a slow-moving damaged lot.',
    reportApplicable: true,
    skillsPracticed: ['FIFO & Weighted Average Costing', 'Working Capital & CCC', 'Ind AS 2 Concepts', 'Cost Accounting'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A comparative FIFO vs. Weighted Average inventory & Cash Conversion Cycle workbook with case memo.',
    aiIntegrationNote: 'Use AI to review perpetual WAC recalculation after each receipt, then verify unit balances manually.'
  }),

  createProject({
    id: 'com_acc_4',
    title: 'Ind AS / IFRS Revenue Recognition & Lease Accounting Impact Study',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Accounting & Financial Statements',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Commerce Research Report',
    estimatedDuration: '4 Weeks',
    problemStatement:
      'Operating leases and bundled software/service contracts can distort EBITDA, Debt, and Revenue timing if read superficially. Model the accounting impact of Ind AS 116 (Leases) and Ind AS 115 (5-step Revenue Recognition) on a simulated retail/telecom business and analyze how key financial ratios shift.',
    fieldRelevance:
      'Prepares M.Com, CA Inter/Final, and MBA Finance students for technical corporate reporting and financial statement analysis.',
    learningOutcomes: [
      'Build a Right-of-Use (ROU) Asset and Lease Liability amortization schedule over a 5-year simulated store lease.',
      'Allocate transaction price across bundled performance obligations under the 5-step revenue model.',
      'Quantify how lease capitalization alters EBITDA, EBIT, Debt-to-Equity, and Interest Coverage.'
    ],
    prerequisites: ['Intermediate financial accounting', 'Present Value (`PV`) spreadsheet formula'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Construct two simulated corporate scenarios: (1) a 5-year retail store lease (`₹12L/yr` rent, `9%` incremental borrowing rate), and (2) a bundled `₹60,000` device + 24-month maintenance contract evaluated against Ind AS 115/116 public summaries.',
    safetyAndEthicsNote:
      'Educational standards study using simulated numbers—consult qualified Chartered Accountants for real company statutory filings.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Model Ind AS 116 Lease Liability Schedule',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Discount 5 annual lease payments at 9%, build opening liability, interest expense, repayment, and straight-line ROU depreciation.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compare Pre-116 vs. Post-116 Ratios',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Measure the shift in EBITDA (rent removed!), Interest Expense, Total Debt, and Debt-to-Equity across Years 1–5.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Model Bundled Revenue Allocation (Ind AS 115)',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Allocate transaction price proportionally using standalone selling prices (`SSP`) between Day-1 hardware delivery and 24-month service obligation.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Commerce Research Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain why EBITDA rises under Ind AS 116 even though cash rent outflow stays identical.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'PV & Lease Schedule', tasksSummary: 'Build 5-year ROU asset and lease liability amortization table.' },
      { timeframe: 'Week 2', milestoneTitle: 'Ratio Impact & Ind AS 115', tasksSummary: 'Compare pre/post ratios and build bundled revenue allocation model.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Research Report', tasksSummary: 'Draft full commerce research paper with standard references.' }
    ],
    deliverables: [
      'Ind AS 116 & Ind AS 115 financial impact workbook',
      'Pre- vs. Post-standard ratio comparison table & chart',
      'Academic Commerce Research Report'
    ],
    evaluationChecklist: [
      { id: 'com_acc_4_c1', criterion: 'Amortization Closure', weightLabel: '30%', checkDetail: 'Lease liability amortizes to exactly `₹0` at end of Year 5.' },
      { id: 'com_acc_4_c2', criterion: 'Total Cash vs. P&L Insight', weightLabel: '30%', checkDetail: 'Proves cumulative 5-year profit and cash flow match while Year 1–2 expense is front-loaded.' },
      { id: 'com_acc_4_c3', criterion: 'SSP Allocation Math', weightLabel: '20%', checkDetail: 'Proportional SSP revenue allocation sums strictly to contract price.' },
      { id: 'com_acc_4_c4', criterion: 'Citation & Scope', weightLabel: '20%', checkDetail: 'References Ind AS 115/116 principles accurately with educational disclaimer.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight how Ind AS 116 artificially inflates EBITDA—every corporate analyst must adjust for lease depreciation.',
      'Show Year-1 vs. Year-5 expense cross-over chart.'
    ],
    advancedExtension:
      'Compare your simulated schedule against actual Note disclosures (Lease Liabilities note) from one listed Indian retailer’s annual report.',
    reportApplicable: true,
    skillsPracticed: ['Ind AS 116 Leases', 'Ind AS 115 Revenue', 'PV Amortization Modeling', 'EBITDA Normalization'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs', 'Zotero'],
    expectedOutput: 'An Ind AS 116/115 accounting impact workbook demonstrating EBITDA, Debt, and revenue timing shifts.',
    aiIntegrationNote: 'Use AI to review the 5-step Ind AS 115 framework, then verify every discounted cash flow cell yourself.'
  }),

  // ===========================================================================
  // STREAM 3: COMMERCE & ACCOUNTING — Taxation & Auditing (4)
  // ===========================================================================
  createProject({
    id: 'com_tax_1',
    title: 'Simulated GST Invoice Register (CGST/SGST/IGST) & Input Tax Credit Sheet',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Taxation & Auditing',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Taxation Education Workbook',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'New commerce students often confuse intra-state (`CGST + SGST`) vs. inter-state (`IGST`) billing and misunderstand how Input Tax Credit (ITC) prevents cascading tax. Build an educational GST invoice register and net-payable calculator for a simulated wholesaler.',
    fieldRelevance:
      'Provides practical Indian indirect-tax mechanics for B.Com Taxation, BBA Finance, and Vocational Accounting learners.',
    learningOutcomes: [
      'Distinguish intra-state (`CGST + SGST`) from inter-state (`IGST`) tax splits automatically using supplier/buyer state codes.',
      'Calculate Net GST Payable (`Output Tax - Eligible Input Tax Credit`) without cascading.',
      'Flag blocked/ineligible ITC sample entries for educational review.'
    ],
    prerequisites: ['Basic percentage calculations', 'Introductory commerce billing concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Create 15 simulated purchase bills and 15 simulated sales invoices across mixed rates (`5%`, `12%`, `18%`) and two states (e.g., Telangana and Maharashtra) using dummy tax IDs like `36SIMUL0001A1Z5`. Never use real vendor GSTINs.',
    safetyAndEthicsNote:
      'Educational GST simulation only—does not constitute tax filing or statutory compliance advice.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build Sales & Purchase Invoice Registers',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Record Invoice #, Seller State, Buyer State, Taxable Value, and Rate (`5%/12%/18%`) for 15 purchases and 15 sales.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Automate CGST/SGST vs. IGST Formulas',
        toolUsed: 'LibreOffice Calc (`IF` formulas)',
        instruction: 'Write `IF(SellerState=BuyerState, Taxable*Rate/2, 0)` for CGST/SGST and `IF(SellerState<>BuyerState, Taxable*Rate, 0)` for IGST.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute ITC Offset Summary',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Summarize Total Output Tax minus Eligible Input Tax Credit (marking 2 personal/blocked items as ineligible) to compute net cash GST payable.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft Educational Guide Note',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain how ITC avoids "tax on tax" compared to pre-GST cascading models.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Invoice Registers & Split Logic', tasksSummary: 'Create 30 simulated invoices with automated CGST/SGST/IGST formulas.' },
      { timeframe: 'Week 2', milestoneTitle: 'ITC Offset & Study Note', tasksSummary: 'Build ITC summary tab and write 1-page anti-cascading note.' }
    ],
    deliverables: [
      'Dynamic GST Purchase, Sales & ITC Offset Workbook',
      'Sample printable invoice template sheet',
      '1-page educational note on ITC and place-of-supply logic'
    ],
    evaluationChecklist: [
      { id: 'com_tax_1_c1', criterion: 'Tax Split Accuracy', weightLabel: '35%', checkDetail: 'Intra-state splits 50/50 CGST+SGST; inter-state charges full IGST.' },
      { id: 'com_tax_1_c2', criterion: 'Ineligible ITC Flagging', weightLabel: '25%', checkDetail: 'Excludes blocked personal items cleanly from eligible ITC total.' },
      { id: 'com_tax_1_c3', criterion: 'Fictional IDs Only', weightLabel: '20%', checkDetail: 'No real business names or authentic GSTIN numbers included.' },
      { id: 'com_tax_1_c4', criterion: 'Educational Disclaimer', weightLabel: '20%', checkDetail: 'States sample educational nature clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Toggle a bill’s Buyer State in the demo to show CGST+SGST automatically switching to IGST.',
      'Walk through a ₹100 -> ₹150 value-addition chain to demonstrate zero tax cascading.'
    ],
    advancedExtension:
      'Add an HSN-code summary pivot table grouping taxable value and tax collected by GST slab (`5%`, `12%`, `18%`).',
    reportApplicable: false,
    reportNonApplicableReason:
      'Best presented as an interactive formula workbook with a 1-page tax-mechanics summary sheet.',
    skillsPracticed: ['GST Mechanics (CGST/SGST/IGST)', 'Input Tax Credit', 'Conditional Excel Formulas', 'Invoice Register Design'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'An automated educational GST billing & Input Tax Credit workbook for 30 simulated invoices.',
    aiIntegrationNote: 'Use AI to review ITC set-off order principles, then build and audit every cell formula yourself.'
  }),

  createProject({
    id: 'com_tax_2',
    title: 'Direct Tax Regime Comparison & Marginal-Slab Simulator (Simulated Profiles)',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Taxation & Auditing',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Taxation Education Study',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Salaried taxpayers frequently misunderstand progressive tax slabs—assuming crossing a bracket taxes their entire income at the higher rate—or struggle to see when exemptions outweigh lower slab rates. Build a transparent, educational slab-comparison workbook across 6 fictional income profiles.',
    fieldRelevance:
      'Builds direct-taxation analytical fluency for B.Com Taxation, CA Inter, and personal finance education.',
    learningOutcomes: [
      'Implement piecewise progressive tax slab formulas accurately (marginal vs. effective tax rate).',
      'Compare two tax structures (lower-rate minimal-deduction vs. higher-rate deduction-eligible) across 6 simulated incomes.',
      'Identify exact deduction breakeven thresholds using sensitivity tables.'
    ],
    prerequisites: ['Percentage math', 'Spreadsheet `MAX`/`MIN` piecewise slab logic'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Define 6 fictional profiles (`Profile A: ₹6L`, `Profile B: ₹9L`, `Profile C: ₹12L`, `Profile D: ₹15L`, `Profile E: ₹20L`, `Profile F: ₹30L`) with clearly labeled illustrative slab rules from a specified fiscal year (never use real people’s salary slips).',
    safetyAndEthicsNote:
      'Strictly educational tax-math modeling—explicitly state slab rules change annually in Finance Acts and this tool does not provide tax filing advice.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Document Explicit Slab & Deduction Assumptions',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Create an `Assumptions` tab listing slab cutoffs, rates, standard deduction, and cess for both hypothetical regimes.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Piecewise Slab Formula Engine',
        toolUsed: 'LibreOffice Calc (`MAX(0, MIN(Income, Upper)-Lower)*Rate`)',
        instruction: 'Calculate exact tax per slab layer so marginal jumps never create discontinuities, plus effective tax rate (`Tax / Gross Income`).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Find Breakeven Deduction Curve',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Build a 2-way sensitivity table (`Gross Income × Eligible Deductions`) highlighting when deductions favor Regime A vs. Regime B.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Plain-Language Educational Summary',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Debunk the "higher bracket lowers take-home pay" myth with a clear worked example.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Assumptions & Slab Engine', tasksSummary: 'Build piecewise progressive calculator referencing `Assumptions` tab.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Breakeven Grid & Report', tasksSummary: 'Generate sensitivity chart and educational summary.' }
    ],
    deliverables: [
      'Dynamic Piecewise Tax Slab & Breakeven Workbook',
      'Effective vs. Marginal Tax Rate chart',
      'Educational Taxation Brief with fiscal-year scope note'
    ],
    evaluationChecklist: [
      { id: 'com_tax_2_c1', criterion: 'Piecewise Formula Accuracy', weightLabel: '35%', checkDetail: 'Computes progressive slab slices dynamically from the `Assumptions` table.' },
      { id: 'com_tax_2_c2', criterion: 'Marginal vs. Effective Clarity', weightLabel: '25%', checkDetail: 'Clearly separates marginal slab rate from overall effective tax %.' },
      { id: 'com_tax_2_c3', criterion: 'Breakeven Matrix', weightLabel: '20%', checkDetail: 'Sensitivity grid identifies exact deduction point where regimes cross over.' },
      { id: 'com_tax_2_c4', criterion: 'Disclaimer & Privacy', weightLabel: '20%', checkDetail: 'Uses fictional profiles and clearly disclaims official tax-advisory status.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the Effective vs. Marginal Rate line chart—visualizing progressive taxation is immediately impressive.',
      'Explain why putting rules in an `Assumptions` sheet makes the model maintainable every Budget year.'
    ],
    advancedExtension:
      'Add a surcharge marginal-relief test module for simulated high-income brackets.',
    reportApplicable: true,
    skillsPracticed: ['Progressive Slab Math', 'Sensitivity Breakeven Tables', 'Direct Tax Concepts', 'Model Separation'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A progressive tax-slab & deduction-breakeven simulator with marginal vs. effective rate charts.',
    aiIntegrationNote: 'Use AI to double-check `MAX(0, MIN(...))` slab formulas, then hand-verify 3 incomes across boundaries.'
  }),

  createProject({
    id: 'com_tax_3',
    title: 'Internal Control & Voucher Verification Audit Simulation (Campus Club)',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Taxation & Auditing',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Auditing Simulation',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Weak expense approvals and missing supporting vouchers expose organizations to duplicate payments and errors. Design an internal-control framework and execute a simulated 30-voucher audit exercise to detect planted discrepancies.',
    fieldRelevance:
      'Brings Auditing concepts—vouching, segregation of duties, audit trail, and exception reporting—to life for B.Com Auditing & CA students.',
    learningOutcomes: [
      'Design a 4-point segregation-of-duties workflow (Requester, Approver, Disburser, Reconciler).',
      'Cross-verify a simulated cash book against 30 sample payment vouchers and bank entries.',
      'Write structured Audit Observation Memos (Condition, Criteria, Cause, Effect, Recommendation).'
    ],
    prerequisites: ['Basic bookkeeping & bank reconciliation', 'Spreadsheet `XLOOKUP`/`VLOOKUP` or `COUNTIF`'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Create two simulated sheets (`Cash_Book_30` and `Voucher_Register_30`) with 5 planted audit exceptions: 1 duplicate invoice #, 1 missing approval signature, 1 arithmetic casting error, 1 unrecorded bank charge, and 1 out-of-policy reimbursement.',
    safetyAndEthicsNote:
      'Simulated club records only—never audit or publish real student organizations’ private financial receipts without official authorization.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Map Segregation-of-Duties Flowchart',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Diagram how purchase request, approval limit, payment release, and monthly bank reconciliation stay separated across roles.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Simulated Cash Book & Voucher Log',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Populate 30 sample entries embedding 5 realistic internal-control exceptions.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Automated Exception Checks',
        toolUsed: 'LibreOffice Calc (`COUNTIF`, `MATCH`)',
        instruction: 'Use formulas to flag duplicate invoice IDs, missing approvals, and amount mismatches between Cash Book and Bank Statement.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Audit Findings Report (5Cs Format)',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Document each finding using Condition, Criteria, Cause, Effect, and Practical Control Recommendation.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Control Design & Dataset', tasksSummary: 'Draw SoD flowchart and build 30-voucher simulated ledger.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Testing & Audit Memo', tasksSummary: 'Run `COUNTIF`/reconciliation checks and write 5Cs audit report.' }
    ],
    deliverables: [
      'Segregation-of-Duties control diagram',
      'Audit Working Paper workbook with exception flags',
      'Audit Findings & Control Improvement Memo (5Cs structure)'
    ],
    evaluationChecklist: [
      { id: 'com_tax_3_c1', criterion: 'Exception Detection', weightLabel: '35%', checkDetail: 'Formula working papers catch all 5 planted discrepancy types cleanly.' },
      { id: 'com_tax_3_c2', criterion: 'SoD Control Design', weightLabel: '25%', checkDetail: 'Ensures the same person cannot initiate, approve, and reconcile payments.' },
      { id: 'com_tax_3_c3', criterion: 'Audit Memo Structure', weightLabel: '25%', checkDetail: 'Every observation covers Condition, Criteria, Cause, Effect, and Recommendation.' },
      { id: 'com_tax_3_c4', criterion: 'Audit Trail Clarity', weightLabel: '15%', checkDetail: 'Cross-references exact voucher IDs (`VCH-014`, etc.).' }
    ],
    presentationAndPortfolioGuidance: [
      'Present one Audit Finding in the professional 5Cs format—Big 4 audit interviewers value concise exception writing.',
      'Show the `COUNTIF` duplicate-voucher formula live.'
    ],
    advancedExtension:
      'Add Benford’s Law first-digit frequency check on a larger 200-row simulated expense log.',
    reportApplicable: true,
    skillsPracticed: ['Vouching & Audit Trail', 'Segregation of Duties', 'Exception Testing in Excel', '5Cs Audit Reporting'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'An internal-control flowchart, automated audit working paper, and 5Cs Audit Findings Report.',
    aiIntegrationNote: 'Use AI to review the 5Cs audit reporting framework, then design and test all 5 exception checks yourself.'
  }),

  createProject({
    id: 'com_tax_4',
    title: 'Corporate Governance Disclosure & Audit Committee Review Study',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Taxation & Auditing',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Auditing & Governance Research Report',
    estimatedDuration: '4 Weeks',
    problemStatement:
      'Financial numbers alone miss governance risks such as related-party transactions, frequent auditor turnover, or low board independence. Conduct a structured corporate governance & audit-disclosure review comparing 3 listed companies using their public Annual Reports and Business Responsibility/Governance sections.',
    fieldRelevance:
      'Prepares M.Com, B.Com Corporate Secretaryship, CS, and MBA students for assurance, compliance, and risk advisory roles.',
    learningOutcomes: [
      'Build a 15-point governance & audit-disclosure scorecard grounded in public LODR/Companies Act principles.',
      'Review Independent Auditor Reports (Emphasis of Matter, Key Audit Matters, Related Party Disclosures).',
      'Compare governance transparency objectively across 3 peer companies.'
    ],
    prerequisites: ['Familiarity with Annual Report sections', 'Corporate governance / audit basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.rbi_sebi,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Download the public Corporate Governance Report and Independent Auditor’s Report sections from the Annual Reports of 3 listed Indian companies in different or peer sectors.',
    safetyAndEthicsNote:
      'Cite exact public annual report pages neutrally—do NOT allege fraud or make defamatory claims; frame findings strictly as disclosure presence, clarity, and risk questions.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design 15-Criterion Governance Scorecard',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Define binary/3-tier rubric items (Board Independence %, Audit Committee attendance, Key Audit Matters clarity, Related-Party Transaction disclosure, Whistleblower policy visibility).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Extract & Score 3 Annual Reports',
        toolUsed: 'LibreOffice Calc + Public Annual Reports',
        instruction: 'Score each criterion with exact page-number citations from the latest published annual reports.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Analyze Key Audit Matters (KAMs)',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Compare what auditors flagged as highest-risk areas (e.g., revenue estimates, tax litigations, impairment) across the 3 firms.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Governance Research Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Synthesize disclosure quality gaps, board oversight insights, and cited references.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '15-Point Scorecard', tasksSummary: 'Finalize rubric grounded in SEBI LODR / governance norms.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Annual Report Review', tasksSummary: 'Score 3 companies and summarize Key Audit Matters.' },
      { timeframe: 'Week 4', milestoneTitle: 'Research Report', tasksSummary: 'Write comparative governance & audit transparency report.' }
    ],
    deliverables: [
      '15-Point Corporate Governance Scorecard workbook with page citations',
      'Key Audit Matters (KAM) comparative matrix',
      'Academic Governance & Audit Disclosure Report'
    ],
    evaluationChecklist: [
      { id: 'com_tax_4_c1', criterion: 'Evidence-Based Scoring', weightLabel: '35%', checkDetail: 'Every score cites the exact section/page of a public annual report.' },
      { id: 'com_tax_4_c2', criterion: 'Neutral Analytical Tone', weightLabel: '25%', checkDetail: 'Evaluates disclosure quality objectively without unverified allegations.' },
      { id: 'com_tax_4_c3', criterion: 'KAM Interpretation', weightLabel: '20%', checkDetail: 'Explains why auditors highlighted specific accounting estimates.' },
      { id: 'com_tax_4_c4', criterion: 'Regulatory Grounding', weightLabel: '20%', checkDetail: 'References public SEBI LODR / Companies Act governance norms accurately.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight Key Audit Matters (KAMs)—most students skip the Auditor’s Report, yet that is where the real accounting risks live.',
      'Present the 3-company scorecard heatmap visually.'
    ],
    advancedExtension:
      'Track 3 consecutive years of Related-Party Transactions as a % of revenue across the 3 companies.',
    reportApplicable: true,
    skillsPracticed: ['Corporate Governance Analysis', 'Key Audit Matters Review', 'SEBI LODR Awareness', 'Qualitative Scoring'],
    techStack: ['LibreOffice Calc', 'Public Annual Reports', 'Google Docs', 'Zotero'],
    expectedOutput: 'A cited 3-company corporate governance scorecard and Key Audit Matters research report.',
    aiIntegrationNote: 'Use AI to understand what a "Key Audit Matter" is, then read and cite the actual annual report pages yourself.'
  }),

  // ===========================================================================
  // STREAM 3: COMMERCE & ACCOUNTING — Banking, Markets & Corporate Finance (4)
  // ===========================================================================
  createProject({
    id: 'com_bnk_1',
    title: 'Education Loan Amortization, Interest & Prepayment Comparison Model',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Banking, Markets & Corporate Finance',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Banking Education Model',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Students comparing bank loans often look only at monthly EMI without realizing how tenure length and early prepayments dramatically alter total interest paid. Build a dynamic month-by-month amortization and prepayment calculator.',
    fieldRelevance:
      'Applies compound interest, annuity EMI math (`PMT`), and retail banking literacy for B.Com Banking, BBA Finance, and financial literacy portfolios.',
    learningOutcomes: [
      'Build a full 84-month loan amortization schedule separating principal vs. interest each month.',
      'Compare 5-year vs. 7-year vs. 10-year tenures and moratorium interest accrual.',
      'Quantify interest saved and months shaved off by making one extra EMI per year.'
    ],
    prerequisites: ['Compound interest basics', 'Spreadsheet relative vs. absolute cell references (`$`)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Model an illustrative `₹8,00,000` simulated education loan at `9.5%` annual rate across 5-year, 7-year, and 10-year tenures using transparent textbook formulas (`r = rate/12`).',
    safetyAndEthicsNote:
      'Educational math tool only—not a bank quote or personal financial product recommendation.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compute Baseline EMIs with `PMT` Formula',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compare monthly EMI, total payment, and total interest across 60, 84, and 120 months.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Month-by-Month Amortization Schedule',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Track Opening Balance, Interest (`Opening * r`), Principal (`EMI - Interest`), Optional Extra Prepayment, and Closing Balance until `₹0`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Test Extra-Payment Scenarios & Chart Curves',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Plot Principal vs. Interest share over time and compare baseline vs. `+1 extra EMI/year` prepayment.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'EMI & 84-Month Table', tasksSummary: 'Build dynamic amortization table reconciling to zero.' },
      { timeframe: 'Week 2', milestoneTitle: 'Prepayment & Visual Brief', tasksSummary: 'Add prepayment comparison, charts, and 1-page summary.' }
    ],
    deliverables: [
      'Dynamic Loan Amortization & Prepayment Workbook',
      'Principal-vs-Interest Stacked Area Chart',
      '1-page educational comparison brief'
    ],
    evaluationChecklist: [
      { id: 'com_bnk_1_c1', criterion: 'Schedule Zero Closure', weightLabel: '35%', checkDetail: 'Final balance hits exactly `₹0` at loan payoff month.' },
      { id: 'com_bnk_1_c2', criterion: 'Dynamic Prepayment Handling', weightLabel: '30%', checkDetail: 'Caps final payment automatically when prepayment pays off balance early.' },
      { id: 'com_bnk_1_c3', criterion: 'Interest Rate Sensitivity', weightLabel: '20%', checkDetail: 'Tests +/- 1% floating rate change cleanly.' },
      { id: 'com_bnk_1_c4', criterion: 'Plain-Language Takeaway', weightLabel: '15%', checkDetail: 'Clearly explains front-loaded interest in early loan years.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight how extending tenure lowers monthly EMI but sharply increases total lifetime interest.',
      'Show the prepayment savings figure prominently.'
    ],
    advancedExtension:
      'Add a 12-month study moratorium simple-interest accrual toggle before EMI repayment begins.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Best presented as an interactive calculator workbook with clear summary comparison tables and charts.',
    skillsPracticed: ['Time Value of Money', 'Loan Amortization Math', 'Excel `PMT` & What-If Modeling', 'Banking Literacy'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'An interactive loan amortization & prepayment simulator quantifying tenure and extra-payment interest savings.',
    aiIntegrationNote: 'Use AI to understand the `PMT` formula derivation, then verify every row of the amortization table yourself.'
  }),

  createProject({
    id: 'com_bnk_2',
    title: 'Commercial Bank Asset Quality (GNPA/NNPA) & NIM Comparative Study',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Banking, Markets & Corporate Finance',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Banking Sector Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Profitability in banking means very little if loan quality is deteriorating. Compare 4-year trends in Net Interest Margin (NIM), CASA ratio, Gross NPA %, Net NPA %, and Provision Coverage Ratio (PCR) across two public/private banks.',
    fieldRelevance:
      'Teaches specialized banking metrics—distinct from manufacturing ratios—for B.Com Banking & Insurance and banking exam/analyst aspirants.',
    learningOutcomes: [
      'Define and calculate NIM, CASA %, GNPA %, NNPA %, Capital Adequacy (CRAR), and PCR.',
      'Contrast credit-risk buffers and cost-of-funds advantages between two commercial banks.',
      'Interpret RBI regulatory disclosure notes from public Pillar-3 / annual filings.'
    ],
    prerequisites: ['Basic commercial banking terms', 'Spreadsheet percentage calculations'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.rbi_sebi,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Extract 4 fiscal years of published key banking ratios from official public annual reports/investor presentations of two Indian commercial banks and cross-reference RBI statistical definitions.',
    safetyAndEthicsNote:
      'Educational sector analysis only—not investment advice or deposit safety guidance.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 4-Year Banking Metrics Sheet',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Tabulate Interest Earned, Interest Expended, Advances, Deposits, CASA %, GNPA %, NNPA %, PCR %, and CRAR for 2 banks over 4 years.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Analyze CASA vs. Cost of Funds & Credit Cost',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Plot 4-year GNPA/NNPA improvement curves alongside NIM and ROE trends.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Write Banking Comparative Brief',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain how high CASA lowers funding cost and how Provision Coverage Ratio buffers against loan defaults.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Metric Extraction', tasksSummary: 'Extract 4 years of banking ratios with citations.' },
      { timeframe: 'Week 2', milestoneTitle: 'Trend Charts & Analysis', tasksSummary: 'Analyze NIM, CASA, GNPA, and PCR relationships.' },
      { timeframe: 'Week 3', milestoneTitle: 'Sector Report', tasksSummary: 'Finalize report with RBI definition citations.' }
    ],
    deliverables: [
      '4-Year Bank Comparison Workbook',
      'Asset Quality & NIM trend charts',
      'Commercial Banking Sector Analysis Report'
    ],
    evaluationChecklist: [
      { id: 'com_bnk_2_c1', criterion: 'Banking Metric Literacy', weightLabel: '35%', checkDetail: 'Uses banking-specific metrics (NIM, CASA, GNPA, PCR, CRAR) instead of inventory ratios.' },
      { id: 'com_bnk_2_c2', criterion: 'Source Verification', weightLabel: '25%', checkDetail: 'Cites exact public annual report or RBI bulletin sources.' },
      { id: 'com_bnk_2_c3', criterion: 'Risk-Return Synthesis', weightLabel: '25%', checkDetail: 'Connects deposit mix (CASA) and provisioning (PCR) to profitability stability.' },
      { id: 'com_bnk_2_c4', criterion: 'Disclaimer Included', weightLabel: '15%', checkDetail: 'Clearly frames work as educational analysis, not stock advice.' }
    ],
    presentationAndPortfolioGuidance: [
      'Explain why comparing GNPA alone without Provision Coverage Ratio (`PCR`) gives an incomplete risk picture.',
      'Visualize 4-year trends cleanly with dual-bank line charts.'
    ],
    advancedExtension:
      'Compare Credit-Deposit (CD) ratio trends and Cost-to-Income operating efficiency between the two banks.',
    reportApplicable: true,
    skillsPracticed: ['Banking KPIs (NIM/CASA/NPA)', 'Credit Risk Buffers', 'RBI Disclosure Reading', 'Peer Comparison'],
    techStack: ['LibreOffice Calc', 'RBI / Bank Annual Reports', 'Google Docs'],
    expectedOutput: 'A 4-year two-bank comparative workbook and report covering NIM, CASA, GNPA/NNPA, and PCR.',
    aiIntegrationNote: 'Use AI to clarify regulatory definitions (`CRAR`, `Tier-1 Capital`), then pull and verify every bank figure yourself.'
  }),

  createProject({
    id: 'com_bnk_3',
    title: 'Simulated Diversification & Risk-Return Portfolio Tracker (Paper Trading Only)',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Banking, Markets & Corporate Finance',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Simulated Investment Study',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Beginners often judge investments purely by return without measuring volatility or drawdown. Construct two fictional `₹10,00,000` paper portfolios (Single-Sector Concentrated vs. Multi-Asset Diversified) and track simulated risk-adjusted performance over historical public index/asset data.',
    fieldRelevance:
      'Demonstrates portfolio diversification, standard deviation of returns, maximum drawdown, and Sharpe-ratio intuition safely with zero real money.',
    learningOutcomes: [
      'Compute daily/monthly returns, annualized volatility, and maximum drawdown in a spreadsheet or Python.',
      'Compare correlation benefits when combining equity index, short-term debt, and gold ETF proxies.',
      'Calculate simplified Sharpe-like return-to-volatility ratios.'
    ],
    prerequisites: ['Percentage returns & averages', 'Spreadsheet `STDEV.S` / `CORREL` formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.rbi_sebi,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use 24 months of simulated or historical public index monthly closing levels (or generate realistic correlated asset returns in Python/Calc). NEVER invest real money or prompt users to trade live.',
    safetyAndEthicsNote:
      'Strictly simulated paper-portfolio math—explicitly NOT financial/investment advice and requires zero real brokerage accounts or capital.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Assemble 24-Month Return Series',
        toolUsed: 'LibreOffice Calc (or Python / Google Colab)',
        instruction: 'Build monthly `%` returns for 4 asset baskets (Large-Cap Index, Cyclical Sector, Short Debt, Gold) across 24 months.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Correlation Matrix & Portfolio Weights',
        toolUsed: 'LibreOffice Calc (`CORREL`)',
        instruction: 'Build Portfolio A (100% single volatile sector) vs. Portfolio B (60% index / 25% debt / 15% gold) starting at `₹10,00,000` paper capital.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Measure Volatility & Max Drawdown',
        toolUsed: 'LibreOffice Calc (or Python)',
        instruction: 'Track cumulative wealth index, peak-to-trough maximum drawdown (`%`), annualized volatility, and return/volatility ratio.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Diversification Findings',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain how low/negative asset correlation cushioned Portfolio B during downturn months.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '24-Month Series & Correlation', tasksSummary: 'Build return table and 4×4 `CORREL` matrix.' },
      { timeframe: 'Week 2', milestoneTitle: 'Drawdown & Risk Metrics', tasksSummary: 'Compute Portfolio A vs. B wealth curves and max drawdown.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Paper Portfolio Report', tasksSummary: 'Plot wealth index chart and write risk-return analysis.' }
    ],
    deliverables: [
      'Paper Portfolio Risk-Return & Correlation Workbook',
      'Cumulative wealth & drawdown comparison chart',
      'Portfolio Diversification Study Report'
    ],
    evaluationChecklist: [
      { id: 'com_bnk_3_c1', criterion: 'Zero Real Money Required', weightLabel: '20%', checkDetail: 'Clearly operates on fictional `₹10L` paper capital with educational disclaimer.' },
      { id: 'com_bnk_3_c2', criterion: 'Correlation & Volatility Math', weightLabel: '30%', checkDetail: 'Uses `CORREL` and `STDEV` accurately across the 24-month series.' },
      { id: 'com_bnk_3_c3', criterion: 'Drawdown Tracking', weightLabel: '30%', checkDetail: 'Computes running peak and maximum peak-to-trough percentage drop.' },
      { id: 'com_bnk_3_c4', criterion: 'Balanced Interpretation', weightLabel: '20%', checkDetail: 'Explains risk-return trade-off rather than chasing highest nominal gain.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the Underwater Drawdown chart alongside cumulative returns—proves you understand downside risk.',
      'Keep the educational paper-simulation disclaimer clear.'
    ],
    advancedExtension:
      'Compare fixed-weight quarterly rebalancing vs. un-rebalanced buy-and-hold drift over the 24-month window.',
    reportApplicable: true,
    skillsPracticed: ['Portfolio Diversification', 'Correlation Matrices', 'Max Drawdown Analysis', 'Risk-Adjusted Return'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Python (Optional)', 'Google Docs'],
    expectedOutput: 'A simulated paper-portfolio workbook comparing concentrated vs. diversified volatility and drawdowns.',
    aiIntegrationNote: 'Use AI to review annualized volatility scaling (`× sqrt(12)` for monthly data), then verify spreadsheet formulas yourself.'
  }),

  createProject({
    id: 'com_bnk_4',
    title: 'Capital Budgeting (NPV, IRR & Sensitivity) Case for a Plant Expansion',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Banking, Markets & Corporate Finance',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Corporate Finance Case',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Management must decide whether to invest `₹2.5 Crore` in an automated packaging line over a 6-year horizon amid uncertain raw-material costs and capacity utilization. Build a full incremental after-tax cash flow model evaluating NPV, IRR, Payback, and Monte Carlo / Scenario sensitivity.',
    fieldRelevance:
      'Core Corporate Finance capital-allocation skill tested in M.Com, MBA Finance, and CFA Level I/II corporate issuers curricula.',
    learningOutcomes: [
      'Construct incremental after-tax free cash flows (excluding sunk costs, including depreciation tax shields and working-capital release).',
      'Compute NPV, IRR, MIRR, and Discounted Payback using dynamic discount rates (`WACC`).',
      'Run 2-way sensitivity tables (`Selling Price × Capacity Utilization`) and tornado drivers.'
    ],
    prerequisites: ['Time Value of Money (`NPV`, `IRR`)', 'Basic depreciation & tax concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use a simulated mid-size packaging expansion case (`CapEx ₹2.5 Cr`, `6-yr life`, `₹30L salvage`, `₹25L working capital`, `25%` tax rate, `12% WACC`, plus `₹15L` sunk R&D cost explicitly included as a trap to test exclusion).',
    safetyAndEthicsNote:
      'Simulated corporate finance case study—explicitly verify sunk costs are excluded from incremental cash flows.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Separate Incremental vs. Sunk Items',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Build an `Inputs` tab clearly flagging the `₹15L` prior feasibility study as a sunk cost excluded from Year 0 CapEx.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 6-Year Free Cash Flow Schedule',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Project Units, Revenue, Variable/Fixed OpEx, Depreciation, EBIT, Tax, Operating Cash Flow, Working Capital delta, and Terminal Salvage.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute NPV, IRR & 2-Way Sensitivity',
        toolUsed: 'LibreOffice Calc (and optional Python Colab)',
        instruction: 'Calculate `NPV`, `IRR`, `Discounted Payback`, and a 5×5 `WACC × Capacity Utilization` NPV matrix.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Executive Investment Memo',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Recommend Go / Conditional-Go / No-Go supported by downside breakeven utilization (`NPV = 0` threshold).'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Cash Flow Inputs & Sunk Filter', tasksSummary: 'Structure clean `Inputs` tab and Year 0–6 FCF schedule.' },
      { timeframe: 'Week 2', milestoneTitle: 'NPV/IRR & Sensitivity Matrix', tasksSummary: 'Build decision metrics and 2-way stress matrix.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Executive Decision Memo', tasksSummary: 'Determine `NPV = 0` breakeven point and write memo.' }
    ],
    deliverables: [
      'Dynamic Capital Budgeting & Sensitivity Workbook',
      'NPV Tornado / 2-Way Stress Heatmap',
      'Board-Style Investment Decision Memo'
    ],
    evaluationChecklist: [
      { id: 'com_bnk_4_c1', criterion: 'Incremental Cash Flow Discipline', weightLabel: '30%', checkDetail: 'Excludes sunk cost, taxes EBIT properly, adds back depreciation, releases working capital at Year 6.' },
      { id: 'com_bnk_4_c2', criterion: 'NPV Range Indexing', weightLabel: '25%', checkDetail: 'Applies `NPV(wacc, CF1:CF6) + CF0` properly (does not discount Year 0).' },
      { id: 'com_bnk_4_c3', criterion: 'Downside Breakeven', weightLabel: '25%', checkDetail: 'Identifies exact utilization % or margin drop where NPV turns negative.' },
      { id: 'com_bnk_4_c4', criterion: 'Executive Recommendation', weightLabel: '20%', checkDetail: 'Clear risk-aware Go/No-Go recommendation backed by model figures.' }
    ],
    presentationAndPortfolioGuidance: [
      'Mention the `NPV()` Excel trap (discounting Year 0 if included inside the range)—finance interviewers test this constantly.',
      'Highlight the downside breakeven capacity utilization.'
    ],
    advancedExtension:
      'Run a 2,000-trial Monte Carlo NPV simulation in Google Colab varying raw-material inflation and demand.',
    reportApplicable: true,
    skillsPracticed: ['Capital Budgeting (NPV/IRR)', 'Incremental Free Cash Flow', '2-Way Sensitivity Analysis', 'Executive Finance Memos'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Python (Optional)', 'Google Docs'],
    expectedOutput: 'A complete 6-year capital budgeting workbook with sensitivity stress tests and investment memo.',
    aiIntegrationNote: 'Use AI to review working-capital recovery in terminal year, then verify every cash flow row manually.'
  }),

  // ===========================================================================
  // STREAM 3: COMMERCE & ACCOUNTING — Commerce Analytics & E-Commerce (4)
  // ===========================================================================
  createProject({
    id: 'com_ecom_1',
    title: 'D2C Brand Unit Economics & Marketplace Commission Margin Calculator',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Commerce Analytics & E-Commerce',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Spreadsheet Business Model',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Many first-time online sellers price products by simple cost markup and accidentally lose money after marketplace commissions, shipping weight slabs, payment gateway fees, and product returns. Build an interactive D2C vs. Marketplace per-order margin calculator.',
    fieldRelevance:
      'Teaches e-commerce unit economics, contribution margin, and pricing math for B.Com E-Commerce, B.Com CA, and entrepreneurship learners.',
    learningOutcomes: [
      'Break down gross selling price into GST-exclusive net revenue, COGS, packaging, shipping, gateway/commission %, and return allowance.',
      'Compare direct website (D2C) vs. third-party marketplace net contribution per order.',
      'Calculate breakeven order volume to cover fixed monthly store overhead.'
    ],
    prerequisites: ['Percentages & profit margin formulas', 'Basic spreadsheet use'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Simulate 5 sample SKUs (e.g., Cotton Tote, Ceramic Mug, Backpack, Desk Lamp, Notebook Set) with illustrative product costs, shipping weights, assumed 2% payment gateway fee vs. 15% marketplace referral fee, and 8% return allowance.',
    safetyAndEthicsNote:
      'Use illustrative fee percentages—label assumed platform commissions clearly as sample planning estimates, not live platform rate cards.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'List Cost Components for 5 Sample SKUs',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Tabulate MRP, Selling Price, GST Rate, Product COGS, Packaging, Forward Shipping, and Return Rate %.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model Marketplace vs. Direct D2C Waterfall',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compute Contribution Margin (₹ and %) per unit across both sales channels side by side.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Find Monthly Fixed-Cost Breakeven',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Divide monthly fixed overhead (`₹35,000` sample) by weighted contribution margin to find breakeven orders/month.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '5-SKU Cost & Fee Matrix', tasksSummary: 'Build cost inputs and GST-exclusive net revenue formulas.' },
      { timeframe: 'Week 2', milestoneTitle: 'Channel Comparison & Breakeven', tasksSummary: 'Compare D2C vs. Marketplace margin and chart breakeven.' }
    ],
    deliverables: [
      '5-SKU E-Commerce Unit Economics Workbook',
      'Per-Order Margin Waterfall Chart',
      '1-page pricing recommendation note'
    ],
    evaluationChecklist: [
      { id: 'com_ecom_1_c1', criterion: 'GST-Exclusive Base', weightLabel: '25%', checkDetail: 'Separates GST out of inclusive selling price before calculating profit.' },
      { id: 'com_ecom_1_c2', criterion: 'Return-Cost Inclusion', weightLabel: '30%', checkDetail: 'Factors reverse shipping / damaged stock loss from simulated returns.' },
      { id: 'com_ecom_1_c3', criterion: 'Channel Contrast', weightLabel: '25%', checkDetail: 'Clearly shows ad-spend CAC trade-off on D2C vs. organic traffic + commission on marketplaces.' },
      { id: 'com_ecom_1_c4', criterion: 'Formula Hygiene', weightLabel: '20%', checkDetail: 'Zero hardcoded margin numbers; inputs drive all charts.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show one low-priced SKU (e.g., `₹249` mug) turning negative after shipping + return costs—audience remembers concrete traps immediately.',
      'Explain minimum bundle order value to restore positive margin.'
    ],
    advancedExtension:
      'Add a Customer Acquisition Cost (`CAC`) slider showing how paid ads change D2C first-order vs. repeat-order profitability.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Best presented as a live unit-economics calculator workbook with margin waterfall charts and pricing summary.',
    skillsPracticed: ['E-Commerce Unit Economics', 'Contribution Margin', 'Breakeven Modeling', 'Spreadsheet Waterfalls'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A 5-SKU D2C vs. Marketplace unit economics & breakeven workbook with margin waterfall charts.',
    aiIntegrationNote: 'Use AI to review inclusive-GST reverse formula (`Price / (1 + Rate)`), then audit all SKU rows yourself.'
  }),

  createProject({
    id: 'com_ecom_2',
    title: 'E-Commerce Return-to-Origin (RTO) & Payment Gateway Reconciliation Sheet',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Commerce Analytics & E-Commerce',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Operational Commerce Analysis',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Online brands lose significant revenue through un-reconciled payment gateway settlements and Cash-on-Delivery (COD) Return-to-Origin orders. Build an automated order-to-settlement reconciliation sheet comparing COD vs. Prepaid profitability.',
    fieldRelevance:
      'Bridges B.Com Computer Applications / E-Commerce accounting with real marketplace operations and MIS reconciliation.',
    learningOutcomes: [
      'Match 120 simulated order IDs against gateway settlement batches (`XLOOKUP`/`INDEX-MATCH`).',
      'Flag under-settled orders, pending payouts, and double-shipping RTO losses.',
      'Quantify COD vs. Prepaid net realization across regional zones.'
    ],
    prerequisites: ['Spreadsheet lookup functions (`VLOOKUP`/`INDEX-MATCH`/`COUNTIF`)', 'Pivot tables'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 120 fictional orders (`ORD-1001` to `ORD-1120`) and a matching 95-row simulated gateway payout CSV embedding 4 intentional anomalies (2 missing settlements, 1 fee overcharge, 1 duplicate payout entry) plus COD RTO flags.',
    safetyAndEthicsNote:
      'Fictional order IDs and city names only—never include real customer names, phone numbers, or delivery street addresses.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create Orders & Gateway Payout Tables',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Build `Orders_120` (Order ID, Payment Mode, Zone, Gross Value, Status) and `Payouts_Log` with 4 planted mismatches.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Automate Reconciliation Formulas',
        toolUsed: 'LibreOffice Calc (`INDEX/MATCH`, `SUMIFS`, `COUNTIF`)',
        instruction: 'Cross-match settled amounts against expected net amounts (`Gross - GatewayFee`), tagging `Matched`, `Short-Paid`, `Unsettled`, or `Duplicate`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Analyze COD RTO Impact by Zone',
        toolUsed: 'LibreOffice Calc Pivot Table',
        instruction: 'Pivot RTO % and reverse-logistics cost by Payment Mode (COD vs. Prepaid) and shipping zone.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic Orders & Payouts', tasksSummary: 'Build 120-row dataset with planted settlement discrepancies.' },
      { timeframe: 'Week 2', milestoneTitle: 'Reconciliation Engine', tasksSummary: 'Implement automated lookup reconciliation and mismatch flags.' },
      { timeframe: 'Week 3', milestoneTitle: 'RTO Pivot & Action Brief', tasksSummary: 'Analyze COD vs. Prepaid margin gap and write MIS brief.' }
    ],
    deliverables: [
      'Automated Order-to-Gateway Reconciliation Workbook',
      'Exception Audit List catching all 4 planted anomalies',
      'COD vs. Prepaid RTO Profitability Brief'
    ],
    evaluationChecklist: [
      { id: 'com_ecom_2_c1', criterion: 'Reconciliation Precision', weightLabel: '35%', checkDetail: 'Flags missing payouts, fee overcharges, and duplicates automatically via formulas.' },
      { id: 'com_ecom_2_c2', criterion: 'Pivot Summary Accuracy', weightLabel: '25%', checkDetail: 'Pivot table cleanly contrasts COD RTO cost against Prepaid realization.' },
      { id: 'com_ecom_2_c3', criterion: 'Zero Personal PII', weightLabel: '20%', checkDetail: 'Contains zero customer names, phone numbers, or personal addresses.' },
      { id: 'com_ecom_2_c4', criterion: 'Actionable MIS Proposal', weightLabel: '20%', checkDetail: 'Proposes realistic COD-reduction steps (e.g., prepaid discount vs. RTO cost math).' }
    ],
    presentationAndPortfolioGuidance: [
      'Demonstrate how much prepaid discount (`₹40`) is still cheaper than a 22% COD RTO rate.',
      'Show the automated `Status` column highlighting mismatches in amber/red.'
    ],
    advancedExtension:
      'Replicate the reconciliation query in SQLite using `LEFT JOIN` and `GROUP BY HAVING COUNT(*) > 1`.',
    reportApplicable: true,
    skillsPracticed: ['MIS Reconciliation', 'INDEX-MATCH / SUMIFS', 'Pivot Table Analytics', 'COD vs. Prepaid Economics'],
    techStack: ['LibreOffice Calc / Google Sheets', 'SQLite (Optional)', 'Google Docs'],
    expectedOutput: 'An automated order-to-settlement reconciliation workbook detecting fee errors and quantifying COD RTO impact.',
    aiIntegrationNote: 'Use AI to compare `INDEX/MATCH` vs. `SUMIFS` edge cases on duplicates, then verify all 4 planted errors yourself.'
  }),

  createProject({
    id: 'com_ecom_3',
    title: 'Regional Retail Sales Cohort & Discount Elasticity Pivot Dashboard',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Commerce Analytics & E-Commerce',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Spreadsheet Dashboard',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Heavy seasonal discounting can boost top-line unit volume while silently destroying net gross profit. Analyze 1,000 simulated transactions across 4 regions and 4 discount tiers (`0%`, `10%`, `20%`, `30%`) to build an interactive executive pivot dashboard.',
    fieldRelevance:
      'Connects commerce profitability with business-intelligence dashboarding and pricing discipline.',
    learningOutcomes: [
      'Clean and standardize a 1,000-row synthetic transaction table (date parsing, category typos, negative return adjustments).',
      'Build linked Pivot Tables and Slicers comparing Gross Revenue, Discount Cost, and Gross Margin %.',
      'Identify which discount tier maximizes total Gross Profit Rupees rather than vanity GMV.'
    ],
    prerequisites: ['Basic spreadsheet formulas', 'Introductory Pivot Tables'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.looker_or_charts
    ],
    dataAndSourcesGuidance:
      'Generate 1,000 synthetic retail rows using Python or spreadsheet `RANDBETWEEN` formulas (`OrderDate`, `Region`, `Category`, `Units`, `ListPrice`, `UnitCost`, `DiscountPct`), intentionally planting 10 whitespace/casing inconsistencies to practice cleaning.',
    safetyAndEthicsNote:
      'Synthetic transaction dataset only; clearly show both Revenue and Gross Profit on every chart so high-discount spikes are not misinterpreted as success.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Clean Synthetic 1,000-Row Transaction Log',
        toolUsed: 'Google Sheets / LibreOffice Calc',
        instruction: 'Standardize category casing (`TRIM`/`PROPER`), compute Net Revenue and Gross Margin (`NetRev - Units*Cost`), and verify zero `#REF!`/`#VALUE!` errors.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Multi-Pivot Analytical Sheets',
        toolUsed: 'Google Sheets / LibreOffice Calc',
        instruction: 'Create pivots by Region × Category, Month trend, and Discount Tier (`0%`, `10%`, `20%`, `30%`) showing Average Order Value and Margin %.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Assemble Interactive Dashboard Tab',
        toolUsed: 'Google Sheets (with Slicers) / Looker Studio',
        instruction: 'Combine KPI summary cards, 3 clean charts, and Region/Category slicers on one screen.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Dataset & Data Cleaning', tasksSummary: 'Generate and clean 1,000-row CSV with derived margin columns.' },
      { timeframe: 'Week 2', milestoneTitle: 'Pivot Tables', tasksSummary: 'Build regional, monthly, and discount-tier pivot analyses.' },
      { timeframe: 'Week 3', milestoneTitle: 'Dashboard & Pricing Note', tasksSummary: 'Assemble slicer dashboard and summarize optimal discount tier.' }
    ],
    deliverables: [
      'Cleaned 1,000-row dataset + Interactive Pivot Dashboard',
      'Discount Tier Revenue vs. Gross Profit Comparison Chart',
      '1-page Commercial Pricing Insights Brief'
    ],
    evaluationChecklist: [
      { id: 'com_ecom_3_c1', criterion: 'Cleaning Documentation', weightLabel: '20%', checkDetail: 'Documents exact text/date standardization formulas applied.' },
      { id: 'com_ecom_3_c2', criterion: 'Profit vs. Volume Insight', weightLabel: '35%', checkDetail: 'Demonstrates where `20%–30%` discounting erodes total Gross Profit Rupees.' },
      { id: 'com_ecom_3_c3', criterion: 'Interactive Filtering', weightLabel: '25%', checkDetail: 'Slicers/filters update all dashboard KPIs and charts consistently.' },
      { id: 'com_ecom_3_c4', criterion: 'Visual Clarity', weightLabel: '20%', checkDetail: 'Zero cluttered 3D pie charts—uses clean bars, lines, and clear units.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk through the Discount Tier chart showing Revenue climbing at 30% off while Gross Profit drops—this proves commercial acumen.',
      'Demonstrate Region slicer updating every KPI card live.'
    ],
    advancedExtension:
      'Connect the cleaned Google Sheet into Looker Studio for an interactive shareable web dashboard.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Dashboard analytics projects are best evaluated via the live interactive dashboard, data cleaning log, and 1-page commercial insights brief.',
    skillsPracticed: ['Pivot Table Dashboards', 'Data Cleaning', 'Discount Margin Elasticity', 'KPI Design'],
    techStack: ['Google Sheets / LibreOffice Calc', 'Looker Studio', 'Slicers'],
    expectedOutput: 'An interactive 1,000-row retail pivot dashboard revealing discount-tier profitability trade-offs.',
    aiIntegrationNote: 'Use AI to review `TRIM`/`PROPER` cleaning formulas, then verify pivot totals match raw `SUM` totals.'
  }),

  createProject({
    id: 'com_ecom_4',
    title: 'Omnichannel Marketplace Working-Capital & Profitability Research Study',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Commerce Analytics & E-Commerce',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Commerce Research Report',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Brands expanding from single-channel retail into third-party marketplaces and quick-commerce face longer payout cycles, split inventory pools, and rising fulfillment fees. Model an omnichannel cash-flow and profitability comparison and compile a postgraduate commerce research report.',
    fieldRelevance:
      'Synthesizes M.Com / MBA / B.Com FinTech & E-Commerce concepts: working capital lockup, channel economics, and digital commerce strategy.',
    learningOutcomes: [
      'Model working-capital requirements across Own Store, Marketplace, and Quick-Commerce channels (payout lag `2 days` vs. `14 days` vs. `21 days`).',
      'Evaluate contribution margin after fulfillment, ad-take rate, and inventory holding costs.',
      'Synthesize quantitative simulation with public Indian e-commerce/retail sector filings.'
    ],
    prerequisites: ['Unit economics & working capital basics', 'Spreadsheet modeling'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Combine public annual-report disclosures from one listed omnichannel retailer (for real-world context on inventory days & store vs. online mix) with a simulated 12-month 3-channel financial model.',
    safetyAndEthicsNote:
      'Clearly separate cited public annual-report benchmarks from your simulated 3-channel cash-flow projections.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Extract Public Omnichannel Benchmark Context',
        toolUsed: 'Google Docs + Public Annual Reports',
        instruction: 'Review one listed retailer’s public commentary on online share, inventory days, and fulfillment expenses.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 12-Month 3-Channel P&L & Cash Model',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compare Own D2C vs. Horizontal Marketplace vs. Quick-Commerce across commission, dark-store/warehouse fees, ad spend, and payout lag days.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Working-Capital Growth Stress Test',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Simulate 2× festive sales growth and calculate peak cash deficit caused by 21-day marketplace payout delays.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Commerce Research Paper',
        toolUsed: 'Google Docs / LibreOffice Writer + Zotero',
        instruction: 'Write full academic research report with Methodology, Quantitative Findings, Channel Mix Recommendations, and References.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Benchmark Review', tasksSummary: 'Summarize public retail channel context and define assumptions.' },
      { timeframe: 'Week 2–3', milestoneTitle: '3-Channel Cash & P&L Model', tasksSummary: 'Complete 12-month model and festive growth cash stress test.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Research Report', tasksSummary: 'Finalize full postgraduate commerce research paper.' }
    ],
    deliverables: [
      '12-Month 3-Channel Profitability & Working-Capital Workbook',
      'Festive Cash-Crunch Stress Test Chart',
      'Formal Commerce Research Report with References'
    ],
    evaluationChecklist: [
      { id: 'com_ecom_4_c1', criterion: 'P&L vs. Cash Separation', weightLabel: '35%', checkDetail: 'Proves a profitable channel can still create a cash crunch under 21-day payout lag.' },
      { id: 'com_ecom_4_c2', criterion: 'Benchmark Attribution', weightLabel: '25%', checkDetail: 'Clearly separates public company facts from simulated model assumptions.' },
      { id: 'com_ecom_4_c3', criterion: 'Strategic Recommendations', weightLabel: '20%', checkDetail: 'Proposes SKU-tier channel routing backed by contribution math.' },
      { id: 'com_ecom_4_c4', criterion: 'Report Rigor', weightLabel: '20%', checkDetail: 'Follows formal methodology, findings, limitations, and citations.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with the festive-month cash-crunch paradox: revenue doubles, P&L shows profit, yet cash balance dips due to settlement lag.',
      'Show your channel-routing decision table by product price tier.'
    ],
    advancedExtension:
      'Model invoice factoring / short-term working-capital overdraft interest cost during festive peaks.',
    reportApplicable: true,
    skillsPracticed: ['Omnichannel Economics', 'Working Capital Cash Modeling', 'Channel Strategy', 'Academic Research'],
    techStack: ['LibreOffice Calc', 'Google Docs', 'Zotero', 'Public Filings'],
    expectedOutput: 'A 3-channel omnichannel P&L & working-capital simulation paired with a formal commerce research report.',
    aiIntegrationNote: 'Use AI to structure your literature review outline, then build and verify every cash-flow cell independently.'
  }),

  createProject({
    id: 'com_ecom_5',
    title: 'AI-Assisted Expense Categorization & Invoice Summary Prototype (No-Code Commerce Workflow)',
    streamId: 'commerce_accounting',
    streamLabel: 'Commerce & Accounting',
    specialization: 'Commerce Analytics & E-Commerce',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Beginner',
    projectFormat: 'No-Code AI Business Prototype & Accuracy Audit',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Designed specifically for B.Com, BBA, and M.Com students with zero coding background following the 15-Step No-Coding Commerce AI Workflow. You define an accounting categorization problem, design structured inputs/outputs, build a spreadsheet + guided AI assistant workflow (e.g., Google AI Studio or structured prompt template), audit AI classifications against a manual accounting answer key, check data privacy, and document real limitations.',
    problemStatement:
      'Small retail and service businesses spend hours every month sorting mixed vendor bills (courier slips, stationery receipts, software subscriptions, utility bills) into accounting expense heads. Design and audit a no-code AI-assisted expense categorization & GST-flagging prototype on 25 strictly simulated invoices with mandatory human accounting sign-off.',
    fieldRelevance:
      'Modern commerce and accounting teams use AI document helpers daily, yet firms need professionals who can validate accuracy, spot misclassified tax/personal items, and enforce financial privacy—without writing software code.',
    targetUsers: [
      'Small business bookkeepers and B.Com / BBA accounting trainees reviewing monthly vendor bills',
      'Audit or MIS leads checking classification accuracy and exceptions before ledger posting'
    ],
    objectives: [
      'Define the commercial task, human-in-the-loop boundary, and exact input/output fields before testing any AI tool',
      'Build a 25-row simulated vendor invoice dataset paired with a manually verified Chart of Accounts answer key',
      'Test a no-code AI classification prompt/prototype and measure exact accuracy % across standard vs. ambiguous bills',
      'Document privacy guardrails, real misclassification examples, and why automated posting without review is unsafe'
    ],
    requirements: [
      'Google Sheets or LibreOffice Calc (PivotTable + accuracy check formulas)',
      'Google AI Studio (no-code prompt workspace) or structured text helper—zero programming required',
      'Strictly simulated vendor bills (`SIM-INV-001` to `025`) with NO real GSTINs, PANs, bank details, or client names'
    ],
    scopeBoundary: {
      inScope: [
        'Categorizing 25 simulated text-format expense descriptions into 6 defined expense heads + Flag-for-Review',
        'Structured spreadsheet comparison comparing Prototype Output vs. Manual Accounting Answer Key (`IF(AI=Manual, 1, 0)`)',
        'Privacy audit and human-review escalation rules'
      ],
      outOfScope: [
        'Automated statutory GST return filing, ERP API integration, or processing real client financial documents',
        'Claiming 100% autonomous bookkeeping accuracy without human review'
      ]
    },
    learningOutcomes: [
      'Execute the 15-Step No-Coding Commerce AI Workflow from problem scoping to accuracy verification.',
      'Separate structured bookkeeping rules from probabilistic AI suggestions.',
      'Measure precision/error rates using simple Excel/Sheets formulas (`COUNTIF`, PivotTables).',
      'Apply strict financial privacy hygiene (zero PII, zero real tax IDs).'
    ],
    prerequisites: ['Basic understanding of business expense categories', 'Basic Excel / Google Sheets formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_ai_studio,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Author 25 fictional bill descriptions in a spreadsheet (including 5 intentionally ambiguous edge cases like "Mixed stationery & personal gift card" or "Coffee shop receipt without GST breakup"). Never upload real company bills or personal bank statements.',
    safetyAndEthicsNote:
      'FINANCIAL PRIVACY & AUDIT SAFETY: Use 100% synthetic invoices. Never paste real PANs, GSTINs, Aadhaar numbers, or bank records into external tools, and never fabricate test accuracy numbers.',
    workflowGuide: COMMERCE_AI_WORKFLOW,
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Steps 1–4: Frame Business Problem, Human Boundary & Input/Output Table',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Define the 6 target expense heads (`Office Supplies`, `Courier & Freight`, `Software/IT`, `Utilities`, `Travel`, `Needs Human Review`), input columns, and exact AI responsibility boundary.',
        whyItMatters: 'Prevents vague AI experiments by locking down clear accounting categories and flagging rules upfront.',
        howToComplete: 'Write a 1-page Commercial Spec listing the 6 Chart of Accounts heads and defining when a bill must be flagged (`Needs Human Review`) instead of guessed.',
        expectedOutput: '1-page Business Problem & Chart of Accounts Spec.',
        howToVerify: 'Confirm every sample expense type maps clearly to one defined account or `Needs Human Review`.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Steps 5–8: Create 25 Simulated Bills & Build No-Code Prototype',
        toolUsed: 'Google Sheets + Google AI Studio',
        instruction: 'Build 25 synthetic invoices with your manual answer key hidden in a verification tab, test 5 invoices first in Google AI Studio, refine the structured prompt instructions, then run all 25.',
        whyItMatters: 'Testing 5 bills before 25 exposes unclear category definitions quickly without wasting effort.',
        howToComplete: 'Design a clean structured prompt asking only for `Category`, `Confidence (High/Low)`, and `Reason`, then paste outputs into your comparison tab.',
        expectedOutput: '25 simulated invoices processed with structured AI category outputs.',
        howToVerify: 'Verify every output uses only your 6 approved category labels with zero invented account names.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Steps 9–12: Audit Accuracy %, Inspect Errors & Run Privacy Check',
        toolUsed: 'LibreOffice Calc / Google Sheets (PivotTable + `COUNTIF`)',
        instruction: 'Compare AI outputs row-by-row against your manual accounting key, calculate exact match %, inspect every misclassification, and verify zero real financial PII exists.',
        whyItMatters: 'Proves the prototype’s real reliability quantitatively instead of trusting plausible-sounding AI text.',
        howToComplete: 'Add `=IF(AI_Cat=Manual_Cat, "Match", "Error")` and summarize match rates by category using a PivotTable.',
        expectedOutput: 'Reconciliation Accuracy Table + Error Analysis Log + Privacy Checklist.',
        howToVerify: 'Verify at least 3 intentionally ambiguous bills were either flagged for human review or analyzed in your error log.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Steps 13–15: Compile Business Report & Present Honest Limitations',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Draft a commerce evaluation report summarizing time saved vs. review effort, exact observed accuracy %, failure patterns, and governance rules.',
        whyItMatters: 'Decision-makers trust commerce graduates who report real limitations and audit controls honestly.',
        howToComplete: 'Include the PivotTable summary chart, 2 actual misclassified examples, and a clear "Human Review Required" workflow diagram.',
        expectedOutput: 'Complete Business Evaluation Report + summary slide bullets.',
        howToVerify: 'Check that every percentage in your report matches your spreadsheet PivotTable 100%.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Problem Spec, 25 Simulated Bills & Manual Key',
        tasksSummary: 'Complete Steps 1–6: Chart of Accounts rules, synthetic dataset, and manual answer key.',
        expectedOutput: '25-row synthetic bill workbook with locked accounting key.',
        verificationCheck: 'Zero real GSTINs, bank details, or personal identifiers in the sheet.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'No-Code Prototype Run & Accuracy Audit',
        tasksSummary: 'Complete Steps 7–12: 5-bill pilot, full 25-bill run, PivotTable accuracy audit, and error review.',
        expectedOutput: 'Row-by-row AI vs. Manual accuracy workbook.',
        verificationCheck: 'Exact accuracy % and category breakdown verified via formulas.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Governance Report & Presentation Prep',
        tasksSummary: 'Complete Steps 13–15: honest limitations report and human-in-the-loop presentation.',
        expectedOutput: 'Final Business Report + 5-slide summary notes.',
        verificationCheck: 'All cited numbers reconcile directly to the PivotTable.'
      }
    ],
    testingAndVerification: [
      'Taxonomy test: Confirm 100% of outputs map strictly to the 6 approved Chart of Accounts categories.',
      'Ambiguity test: Check how mixed/vague invoices (e.g., `"Amazon order - misc items"`) are handled—must flag for review, not guess silently.',
      'Formula reconciliation: Match Count + Error Count strictly equals 25 invoices.',
      'Privacy scan: Confirm zero real business names, PANs, GSTINs, or bank account numbers appear anywhere.'
    ],
    commonMistakes: [
      'Allowing AI to invent new category names instead of sticking to the firm’s Chart of Accounts.',
      'Reporting 100% accuracy or skipping difficult/ambiguous bills to make the prototype look better.',
      'Uploading real family business invoices or personal bank CSVs into public AI tools.'
    ],
    limitations: [
      'Tested on 25 simulated text-format descriptions rather than noisy scanned thermal paper receipts (OCR).',
      'Requires human accounting sign-off for tax eligibility (blocked ITC) and mixed personal/business bills.'
    ],
    deliverables: [
      '25-Bill Simulated Dataset & Manual Accounting Answer Key',
      'Spreadsheet Accuracy Audit Workbook (with PivotTable & `IF` check formulas)',
      'No-Code AI Governance & Limitations Business Report'
    ],
    evaluationChecklist: [
      { id: 'com_ecom_5_c1', criterion: 'Chart of Accounts Discipline', weightLabel: '25%', checkDetail: 'Outputs conform strictly to defined accounting heads + human-review flag.' },
      { id: 'com_ecom_5_c2', criterion: 'Verified Accuracy Math', weightLabel: '30%', checkDetail: 'Uses spreadsheet formulas to compute exact match % against manual answer key.' },
      { id: 'com_ecom_5_c3', criterion: 'Error & Limitation Honesty', weightLabel: '25%', checkDetail: 'Shows real misclassifications and never claims autonomous tax compliance.' },
      { id: 'com_ecom_5_c4', criterion: 'Privacy & Simulation Ethics', weightLabel: '20%', checkDetail: 'Uses strictly simulated invoices with zero real taxpayer/bank PII.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show one bill the AI misclassified alongside why a human accountant caught it—this demonstrates commercial audit judgment.',
      'Present your PivotTable accuracy by category clearly.'
    ],
    advancedExtension:
      'Add a rule-based spreadsheet keyword check (`IFS` / `REGEXMATCH`) and compare Pure Spreadsheet Rules vs. AI Prototype accuracy and review time.',
    reportApplicable: true,
    skillsPracticed: ['No-Code AI Prototyping', 'Chart of Accounts Mapping', 'Audit Accuracy Measurement', 'Financial Data Privacy'],
    techStack: ['Google Sheets / LibreOffice Calc', 'Google AI Studio', 'PivotTables', 'Google Docs'],
    expectedOutput: 'A no-code AI expense categorization prototype audited with exact PivotTable accuracy against 25 simulated invoices.',
    aiIntegrationNote: 'AI assists categorization inside your human-in-the-loop design, but YOU author the accounting key, run the formula audit, and enforce privacy boundaries.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT (BBA / MBA level) — Finance (4 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_fin_1',
    title: 'Startup 12-Month Operating Budget & Break-Even Planner (Simulated Café)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Finance',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Budgeting Simulation',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'New business founders frequently launch with enthusiasm but run out of cash in Month 4 because fixed rent and staff costs outpace gradual customer ramp-up. Build a 12-month operating budget, cash runway tracker, and break-even planner for a simulated campus café.',
    fieldRelevance:
      'Builds core BBA Finance & Entrepreneurship budgeting, fixed-vs.-variable cost classification, and break-even intuition.',
    learningOutcomes: [
      'Separate initial CapEx (coffee machine, furniture) from monthly fixed and variable OpEx.',
      'Compute daily cup break-even volume (`Fixed Costs / Contribution per Cup`).',
      'Track cumulative monthly cash balance to identify the minimum startup cash buffer required.'
    ],
    prerequisites: ['Basic arithmetic & percentages', 'Introductory spreadsheet formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Construct a purely simulated local café model (e.g., `₹4.5L` initial setup, `₹55,000/month` rent+salaries+utilities, average order `₹140` with `38%` ingredient cost, ramping from 25 to 75 orders/day across Months 1–12).',
    safetyAndEthicsNote:
      'Simulated planning model only—never encourage real personal borrowing or investment based on unvalidated student assumptions.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build Cost & Pricing Assumptions Tab',
        toolUsed: 'LibreOffice Calc',
        instruction: 'List CapEx items, monthly fixed expenses, and per-unit beverage/snack COGS %.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Break-Even Units & Revenue',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate daily break-even orders and verify at `Sales = Fixed + Variable`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Project 12-Month P&L & Cash Runway',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Model gradual footfall ramp across Months 1–12, plotting monthly Profit and Cumulative Cash Balance to find the lowest cash trough.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Cost Split & Break-Even', tasksSummary: 'Set up Assumptions tab and compute daily break-even.' },
      { timeframe: 'Week 2', milestoneTitle: '12-Month Cash Runway', tasksSummary: 'Build 12-month projection, cash trough chart, and 1-page plan.' }
    ],
    deliverables: [
      '12-Month Operating Budget & Break-Even Workbook',
      'Cumulative Cash Runway ("Valley of Death") Chart',
      '1-page Budget Summary Note'
    ],
    evaluationChecklist: [
      { id: 'mgmt_fin_1_c1', criterion: 'Fixed vs. Variable Split', weightLabel: '30%', checkDetail: 'Separates fixed rent/salaries from variable ingredient COGS cleanly.' },
      { id: 'mgmt_fin_1_c2', criterion: 'Cash Trough Accuracy', weightLabel: '30%', checkDetail: 'Includes initial CapEx + Month 1–4 operating losses in required capital.' },
      { id: 'mgmt_fin_1_c3', criterion: 'Formula Linkage', weightLabel: '20%', checkDetail: 'Changing ticket size or rent updates break-even and cash runway automatically.' },
      { id: 'mgmt_fin_1_c4', criterion: 'Realistic Ramp', weightLabel: '20%', checkDetail: 'Models gradual customer growth instead of instant Day-1 full capacity.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the minimum cash trough month—this shows founders why working capital buffer matters beyond break-even.',
      'Demonstrate changing daily rent or price live in the spreadsheet.'
    ],
    advancedExtension:
      'Add Bear (-20% footfall), Base, and Bull (+20% footfall) scenario toggles using `INDEX`/`CHOOSE`.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Best presented as an interactive budgeting workbook with break-even & cash runway charts and a concise summary.',
    skillsPracticed: ['Operating Budgeting', 'Break-Even Analysis', 'Cash Runway Planning', 'Scenario Toggles'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A dynamic 12-month simulated startup operating budget, break-even calculator, and cash trough chart.',
    aiIntegrationNote: 'Use AI to brainstorm typical small-café expense categories so nothing is forgotten, then verify every formula yourself.'
  }),

  createProject({
    id: 'mgmt_fin_2',
    title: 'Corporate Profitability, DuPont ROE & Capital Structure Benchmark Report',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Finance',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Company Financial Report',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Two companies can report identical 18% Return on Equity (ROE), yet one achieves it via superior operating margins while the other relies on risky financial leverage. Perform a 4-year DuPont ROE and solvency comparison across 3 listed peers in a chosen sector.',
    fieldRelevance:
      'Core BBA Finance skill connecting corporate income statements, balance sheet efficiency, and leverage risk.',
    learningOutcomes: [
      'Decompose ROE into Net Profit Margin × Asset Turnover × Equity Multiplier across 3 companies.',
      'Assess leverage safety using Debt-to-Equity, Net Debt/EBITDA, and Interest Coverage.',
      'Write a management-style financial benchmark report comparing business models.'
    ],
    prerequisites: ['Basic financial statements', 'Spreadsheet financial formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Extract 4 years of public financial statements from the investor-relations annual reports of 3 listed Indian companies in the same industry (e.g., Retail, Consumer Appliances, or Pharma).',
    safetyAndEthicsNote:
      'Educational corporate finance study—explicitly state findings do not constitute stock recommendations or investment advice.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Standardize 4-Year Peer Financials',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Record Revenue, EBIT, Interest, PAT, Total Assets, Total Debt, Cash, and Shareholders’ Equity for 3 peers over 4 years.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 3-Step DuPont & Solvency Matrix',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Use average Assets and average Equity where possible, computing Margin, Asset Turnover, Leverage, Interest Coverage, and Net Debt/EBITDA.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Visualize ROE Drivers',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Plot Net Margin vs. Asset Turnover bubble/bar comparisons across all 3 peers.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft Corporate Finance Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain which firm exhibits highest capital efficiency vs. leverage-driven ROE.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Peer Financials', tasksSummary: 'Extract 4-year data for 3 peers with report citations.' },
      { timeframe: 'Week 2', milestoneTitle: 'DuPont & Solvency', tasksSummary: 'Compute DuPont ROE components and leverage ratios.' },
      { timeframe: 'Week 3', milestoneTitle: 'Benchmark Report', tasksSummary: 'Create charts and finalize management benchmark report.' }
    ],
    deliverables: [
      '3-Peer 4-Year DuPont & Solvency Workbook',
      'ROE Driver Breakdown Visuals',
      'Corporate Financial Benchmark Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_fin_2_c1', criterion: 'DuPont Identity Closure', weightLabel: '30%', checkDetail: '`Margin × Turnover × Equity Multiplier` reproduces ROE accurately.' },
      { id: 'mgmt_fin_2_c2', criterion: 'Leverage Risk Check', weightLabel: '25%', checkDetail: 'Evaluates Interest Coverage and Net Debt/EBITDA alongside ROE.' },
      { id: 'mgmt_fin_2_c3', criterion: 'Data Citations', weightLabel: '25%', checkDetail: 'Cites exact fiscal years and public annual reports.' },
      { id: 'mgmt_fin_2_c4', criterion: 'Educational Framing', weightLabel: '20%', checkDetail: 'Includes clear non-investment-advice disclaimer.' }
    ],
    presentationAndPortfolioGuidance: [
      'Contrast two peers cleanly: "Company A wins on Asset Turnover; Company B wins on Margin"—shows real business insight.',
      'Use average Balance Sheet denominators when dividing flow metrics like Revenue or PAT.'
    ],
    advancedExtension:
      'Add a 5-Factor DuPont decomposition separating Tax Burden (`PAT/EBT`) and Interest Burden (`EBT/EBIT`).',
    reportApplicable: true,
    skillsPracticed: ['DuPont ROE Decomposition', 'Capital Structure Risk', 'Peer Benchmarking', 'Annual Report Analysis'],
    techStack: ['LibreOffice Calc', 'Public Annual Reports', 'Google Docs', 'Zotero'],
    expectedOutput: 'A 3-peer 4-year DuPont ROE & leverage workbook and corporate financial benchmark report.',
    aiIntegrationNote: 'Use AI to check 3-step vs. 5-step DuPont definitions, then extract and compute every ratio yourself.'
  }),

  createProject({
    id: 'mgmt_fin_3',
    title: 'Integrated 3-Statement Financial Forecast & Scenario Model (Simulated Firm)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Finance',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Financial Modeling Case',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Forecasting Revenue and Profit alone breaks down when working capital, capital expenditure, and debt repayments are ignored. Build an integrated 5-year Income Statement, Balance Sheet, and Cash Flow Statement model that balances strictly (`Assets == L + E`) across Bull, Base, and Bear cases.',
    fieldRelevance:
      'Gold-standard practical skill for BBA Finance, Investment Banking Analyst, and FP&A internships.',
    learningOutcomes: [
      'Link Net Income, Depreciation, CapEx, Working Capital (`AR/Inv/AP`), and Debt Schedule across all 3 statements.',
      'Verify dynamic Balance Sheet balancing (`Balance Check = 0.00`) under any scenario toggle.',
      'Model revenue growth, gross margin, and receivable-days sensitivity.'
    ],
    prerequisites: ['Accounting 3-statement linkages', 'Intermediate Excel/Calc modeling'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Start from 2 years of simulated historical statements (`FY24–FY25`) for a fictional mid-size consumer electronics assembler (`₹120 Cr` revenue) and project 5 forecast years (`FY26–FY30`) under Bull, Base, and Bear assumptions.',
    safetyAndEthicsNote:
      'Simulated corporate modeling case—never hardcode balance sheet plug numbers to force balance; fix true cash-flow linkages instead.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build Historicals & Scenario Drivers',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Enter 2 historical years and create a Scenario Switch (`1=Base, 2=Bull, 3=Bear`) driving Revenue %, COGS %, and DSO/DIO/DPO.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Link Supporting Schedules (PP&E, Working Capital, Debt)',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Build roll-forwards for Net PP&E (`Opening + CapEx - Depr`), Working Capital (`AR + Inv - AP`), and Term Loan amortization.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Connect Cash Flow Statement to Ending Cash',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Link CFO + CFI + CFF ending cash directly onto the Balance Sheet and add a prominent `Balance Check = Assets - (L+E)` row confirming `0.00` in all 3 scenarios.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Historicals & Schedules', tasksSummary: 'Build scenario driver switch and PP&E/WC/Debt schedules.' },
      { timeframe: 'Week 2–3', milestoneTitle: '3-Statement Linkage', tasksSummary: 'Link IS -> CFS -> BS and verify `0.00` balance check across Bull/Base/Bear.' },
      { timeframe: 'Week 4', milestoneTitle: 'FP&A Executive Brief', tasksSummary: 'Summarize peak funding need and margin sensitivity.' }
    ],
    deliverables: [
      'Integrated 3-Statement Dynamic Financial Model',
      'Zero-error Balance Sheet verification across 3 scenarios',
      '1-page FP&A Model Summary Memo'
    ],
    evaluationChecklist: [
      { id: 'mgmt_fin_3_c1', criterion: 'True Balance Check = 0', weightLabel: '35%', checkDetail: 'Assets equal Liabilities + Equity across every year in Base, Bull, and Bear without plugs.' },
      { id: 'mgmt_fin_3_c2', criterion: 'Schedule Integrity', weightLabel: '25%', checkDetail: 'Working capital cash deltas match Balance Sheet changes with proper signs.' },
      { id: 'mgmt_fin_3_c3', criterion: 'Dynamic Scenario Switch', weightLabel: '20%', checkDetail: 'Changing scenario selector `1/2/3` updates all 3 statements cleanly.' },
      { id: 'mgmt_fin_3_c4', criterion: 'Clean Formatting', weightLabel: '20%', checkDetail: 'Color-codes hardcoded inputs vs. formulas and keeps units consistent.' }
    ],
    presentationAndPortfolioGuidance: [
      'Toggle the Scenario selector live during demos while keeping the `Balance Check = 0.00` row visible—proves genuine modeling skill.',
      'Avoid circular interest-on-average-cash loops by basing interest on Beginning Debt.'
    ],
    advancedExtension:
      'Add an unlevered Free Cash Flow (`FCFF`) DCF valuation tab on top of your 5-year forecast.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Financial modeling cases are best reviewed via the live 3-statement workbook, scenario toggle verification, and a concise FP&A assumptions memo.',
    skillsPracticed: ['3-Statement Modeling', 'Working Capital Roll-Forwards', 'Scenario Analysis', 'FP&A Forecasting'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'An integrated 5-year 3-statement financial forecast balancing strictly (`0.00`) across Bull, Base, and Bear cases.',
    aiIntegrationNote: 'Use AI to review Cash Flow sign conventions (`+` increase in AP, `-` increase in AR), then verify `Balance Check = 0` yourself.'
  }),

  createProject({
    id: 'mgmt_fin_4',
    title: 'M&A Valuation, Accretion/Dilution & Strategic Synergy Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Finance',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Strategic Finance Case',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Acquirers often overpay in M&A deals by assuming optimistic revenue synergies without modeling integration costs or financing mix (`Cash vs. Stock vs. Debt`). Conduct an MBA-level M&A case evaluating standalone DCF/Comps valuation, EPS accretion/dilution, and synergy realization risk for a simulated mid-cap acquisition.',
    fieldRelevance:
      'Mirrors MBA Finance investment-banking and corporate-development case competitions.',
    learningOutcomes: [
      'Value a simulated target via DCF (`WACC` + Terminal Value) and illustrative Trading Multiples (`EV/EBITDA`).',
      'Model pro-forma EPS Accretion/Dilution across 100% Cash, 100% Stock, and 50/50 Debt-Equity structures.',
      'Quantify minimum cost synergies required for the deal to break even on Year-2 EPS.'
    ],
    prerequisites: ['3-statement financial modeling', 'DCF & WACC concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Build a fictional mid-cap buyer (`Alpha Logistics Ltd.`) and target (`Beta Cold-Chain Pvt. Ltd.`) with full simulated income statements, share counts, debt interest rates, and illustrative industry multiple ranges.',
    safetyAndEthicsNote:
      'Fictional M&A case study—explicitly avoid using confidential non-public company information or making live market stock calls.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build Target Standalone DCF & Comps Football Field',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Project 5-year target FCFF, discount at illustrative WACC (`11.5%`), compute Gordon Growth & Exit Multiple terminal values, and build a valuation summary.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model Purchase Consideration & Financing Mix',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Test a `20%` acquisition premium funded via Cash/Debt vs. New Shares vs. Hybrid, accounting for foregone cash interest and new debt interest.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compute Pro-Forma EPS Accretion/Dilution & Synergy Breakeven',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate Year 1 and Year 2 EPS impact with and without integration costs, finding exact pre-tax synergies needed for EPS neutrality.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Investment Committee Strategy Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Evaluate strategic rationale, cultural integration risks, and walk-away maximum bid price.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'DCF & Comps Valuation', tasksSummary: 'Value fictional target standalone across WACC/terminal sensitivities.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Merger Consequences Model', tasksSummary: 'Build Cash/Debt/Stock financing and EPS accretion/dilution sheet.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'IC Case Report', tasksSummary: 'Write board-level strategic rationale and risk report.' }
    ],
    deliverables: [
      'Target Valuation & Merger Accretion/Dilution Workbook',
      'Valuation Football-Field & Financing Sensitivity Matrix',
      'MBA Investment Committee Strategic Case Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_fin_4_c1', criterion: 'DCF Consistency', weightLabel: '25%', checkDetail: 'Enterprise Value to Equity Value bridge adjusts properly for Net Debt.' },
      { id: 'mgmt_fin_4_c2', criterion: 'Accretion/Dilution Math', weightLabel: '30%', checkDetail: 'Correctly models foregone interest on cash, interest on new debt, and share dilution.' },
      { id: 'mgmt_fin_4_c3', criterion: 'Synergy Skepticism', weightLabel: '25%', checkDetail: 'Separates Year-1 integration costs from recurring cost synergies.' },
      { id: 'mgmt_fin_4_c4', criterion: 'Walk-Away Discipline', weightLabel: '20%', checkDetail: 'States a clear maximum bid price supported by downside sensitivity.' }
    ],
    presentationAndPortfolioGuidance: [
      'Contrast EPS Accretion vs. Economic Value Creation (`ROIC > WACC`)—shows true MBA-level corporate finance maturity.',
      'Present a concise 1-page Deal Summary Dashboard before diving into schedules.'
    ],
    advancedExtension:
      'Include Purchase Price Allocation (PPA) goodwill creation and incremental intangible amortization impact on GAAP/Ind AS EPS.',
    reportApplicable: true,
    skillsPracticed: ['DCF & Comps Valuation', 'M&A Accretion/Dilution', 'Deal Financing Mix', 'Synergy Risk Analysis'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs', 'Zotero'],
    expectedOutput: 'An MBA-level M&A valuation and accretion/dilution model paired with an Investment Committee strategy report.',
    aiIntegrationNote: 'Use AI to review Enterprise Value to Equity Value bridge rules, then audit every share-count and tax-shield cell yourself.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT — Business & Data Analytics (4 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_ba_1',
    title: 'Monthly Sales KPI, Product Mix & Margin Analysis in Excel/Sheets',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Business & Data Analytics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Excel/Sheets & BI Dashboard Analysis',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Business owners see daily total cash receipts without knowing which product lines drive profit, which days peak, or which SKUs stagnate. Clean a 300-row simulated store ledger and build a crisp Monthly KPI, PivotTable, and Pareto (80/20) workbook.',
    fieldRelevance:
      'Foundational spreadsheet & BI analytics workflow (Excel formulas, `SUMIFS`, PivotTables, KPI calculations, charts, and optional Power BI Desktop view) for BBA Business Analytics and MIS roles.',
    learningOutcomes: [
      'Calculate core retail KPIs: Total Revenue, Gross Profit, Margin %, Average Order Value, and MoM Growth %.',
      'Build PivotTables and a Pareto 80/20 ranking table identifying the top 20% SKUs generating ~80% of margin.',
      'Present findings cleanly on a 1-page printable executive sheet or Power BI / Looker view.'
    ],
    prerequisites: ['Basic spreadsheet sums & percentages'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.looker_or_charts,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Create a 300-row simulated 6-month store sales table (18 SKUs across 3 categories: Electronics Accessories, Stationery, Bags) with Date, Day of Week, Units, Price, and Unit Cost.',
    safetyAndEthicsNote:
      'Purely synthetic store data; verify all percentage averages use weighted sums (`Total Margin / Total Revenue`), never naive averages of percentages.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Prepare & Audit 300-Row Sales Table',
        toolUsed: 'LibreOffice Calc (or Google Sheets)',
        instruction: 'Add derived columns for Month, Weekday, Revenue, COGS, and Gross Profit.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Monthly KPIs & Pareto 80/20 Table',
        toolUsed: 'LibreOffice Calc (`SUMIFS`, Sort, Cumulative %)',
        instruction: 'Sort all 18 SKUs by descending Gross Profit and compute cumulative `%` share to spot the top Pareto contributors.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Create KPI Summary & Decision Memo',
        toolUsed: 'Google Sheets / LibreOffice Calc + Google Docs',
        instruction: 'Build a Monthly Trend line chart, Weekday bar chart, and write 3 concrete inventory/promo decisions backed by the numbers.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Dataset & Derived Metrics', tasksSummary: 'Build 300-row ledger and Monthly KPI summary formulas.' },
      { timeframe: 'Week 2', milestoneTitle: 'Pareto Chart & Action Brief', tasksSummary: 'Complete 80/20 SKU ranking, charts, and 1-page brief.' }
    ],
    deliverables: [
      'Monthly Sales KPI & Pareto 80/20 Workbook',
      '3 executive charts (Monthly Trend, Category Margin, Pareto Curve)',
      '1-page Data-Based Decisions Brief'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ba_1_c1', criterion: 'Weighted Margin Accuracy', weightLabel: '30%', checkDetail: 'Calculates category margin % via `SUM(Profit)/SUM(Revenue)`, not `AVERAGE()`.' },
      { id: 'mgmt_ba_1_c2', criterion: 'Pareto Logic', weightLabel: '25%', checkDetail: 'Ranks SKUs descending and computes cumulative margin share cleanly.' },
      { id: 'mgmt_ba_1_c3', criterion: 'Visual Restraint', weightLabel: '25%', checkDetail: 'Charts have clear titles, zero gridline clutter, and consistent currency formatting.' },
      { id: 'mgmt_ba_1_c4', criterion: 'Actionable Decisions', weightLabel: '20%', checkDetail: 'Recommendations link directly to top/bottom SKU findings.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the weighted-average margin formula trap—interviewers check for that immediately.',
      'Lead with 3 bullet decisions supported by your Pareto table.'
    ],
    advancedExtension:
      'Add dynamic Top-N / Bottom-N SKU filter formulas (`LARGE`/`SMALL` or Pivot Top-5 filter).',
    reportApplicable: false,
    reportNonApplicableReason:
      'Excel analytics tasks are best presented as a clean KPI dashboard workbook paired with a 1-page executive decisions note.',
    skillsPracticed: ['KPI Calculations', 'Pareto 80/20 Analysis', 'SUMIFS & Pivots', 'Weighted Margins'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A multi-month KPI & Pareto 80/20 spreadsheet workbook with actionable SKU decisions.',
    aiIntegrationNote: 'Use AI to review Pareto cumulative % formula syntax, then verify SKU sums against grand totals yourself.'
  }),

  createProject({
    id: 'mgmt_ba_2',
    title: 'Subscription Cohort Retention, Churn & Funnel KPI Dashboard',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Business & Data Analytics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Interactive BI Dashboard',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Growing new signups can mask severe Month-2 user drop-off ("leaky bucket" syndrome). Analyze a simulated 2,000-user EdTech subscription event log using SQL/Python and build a Cohort Retention Heatmap and Acquisition Funnel Dashboard.',
    fieldRelevance:
      'Teaches SaaS/consumer product analytics—acquisition funnel conversion, cohort retention matrices, and LTV:CAC intuition.',
    learningOutcomes: [
      'Compute monthly signup cohorts (`Month 0` to `Month 5` retention %) from raw simulated activity logs.',
      'Measure funnel drop-off (`Visit -> Signup -> Trial -> Paid -> Month-3 Retained`) by acquisition channel.',
      'Identify which channel brings sticky long-term users vs. high-churn discount hunters.'
    ],
    prerequisites: ['SQL `GROUP BY` or Pandas/Pivot Tables', 'Basic conversion rate math'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.sqlite,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.looker_or_charts
    ],
    dataAndSourcesGuidance:
      'Write a short Python generator creating 2,000 fictional users (`user_0001`..`user_2000`) across 3 channels (`Organic Search`, `Campus Referral`, `Paid Social`) and 6 months of simulated renewal/activity events.',
    safetyAndEthicsNote:
      'Use synthetic user IDs only—zero emails, names, IP addresses, or device fingerprints.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Generate Synthetic Funnel & Activity CSV',
        toolUsed: 'Python / Google Colab',
        instruction: 'Emit `users.csv` (signup month, channel, funnel stage) and `monthly_activity.csv` with realistic channel retention differences.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Cohort Retention Table',
        toolUsed: 'SQLite or Python / Google Colab',
        instruction: 'Group users by `signup_month` and `months_since_signup` (`0..5`), dividing active users by Month-0 cohort size.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design Retention Heatmap & Funnel Dashboard',
        toolUsed: 'Google Sheets / Looker Studio',
        instruction: 'Apply conditional color scaling to the cohort triangle matrix alongside channel CAC vs. 6-month LTV bars.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic Log & Funnel SQL', tasksSummary: 'Generate 2,000-user synthetic dataset and funnel conversion query.' },
      { timeframe: 'Week 2', milestoneTitle: 'Cohort Matrix', tasksSummary: 'Compute 6-month retention triangle by signup cohort and channel.' },
      { timeframe: 'Week 3', milestoneTitle: 'BI Dashboard & Memo', tasksSummary: 'Assemble conditional heatmap dashboard and channel budget note.' }
    ],
    deliverables: [
      'Synthetic event generator + SQL/Python cohort script',
      'Conditional Cohort Retention Heatmap & Funnel Dashboard',
      'Channel Reallocation Recommendation Brief'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ba_2_c1', criterion: 'Cohort Denominator Accuracy', weightLabel: '35%', checkDetail: 'Month `k` retention divides strictly by Month-0 cohort size (Month 0 = `100%`).' },
      { id: 'mgmt_ba_2_c2', criterion: 'Channel Segmentation', weightLabel: '25%', checkDetail: 'Compares Paid Social vs. Referral not just on signup volume, but Month-3 retention.' },
      { id: 'mgmt_ba_2_c3', criterion: 'Funnel Logic', weightLabel: '20%', checkDetail: 'Funnel stages monotonically decrease with clear stage-to-stage drop %.' },
      { id: 'mgmt_ba_2_c4', criterion: 'Zero Real PII', weightLabel: '20%', checkDetail: 'Uses anonymized `user_xxxx` IDs exclusively.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the "Channel Quality vs. Quantity" insight: Paid ads look cheap at signup, yet Referrals win on 6-month retention.',
      'Display the triangle cohort heatmap prominently.'
    ],
    advancedExtension:
      'Estimate 12-month customer lifetime value (LTV) per channel using empirical retention decay.',
    reportApplicable: true,
    skillsPracticed: ['Cohort Retention Analysis', 'Funnel Analytics', 'SQL / Pandas Aggregation', 'BI Dashboarding'],
    techStack: ['Python / Google Colab', 'SQLite', 'Google Sheets / Looker Studio'],
    expectedOutput: 'A cohort retention heatmap & funnel dashboard contrasting acquisition channels on long-term retention.',
    aiIntegrationNote: 'Use AI to verify SQL date-diff cohort grouping syntax, then verify Month-0 = 100% across all rows yourself.'
  }),

  createProject({
    id: 'mgmt_ba_3',
    title: 'A/B Pricing & Discount Experiment Evaluation using Hypothesis Testing',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Business & Data Analytics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Data-Based Decision Report',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Teams often declare an A/B test a "winner" after seeing a 1% conversion bump without checking statistical power, sample size, or average order margin. Design and analyze a simulated e-commerce checkout experiment (`Free Shipping >= ₹499` vs. `Flat 10% Off`) using statistical hypothesis testing.',
    fieldRelevance:
      'Applies Business Statistics (`p-value`, confidence intervals, Type I/II error, minimum sample size) directly to management decision-making.',
    learningOutcomes: [
      'Compute minimum required sample size (`power = 80%`, `α = 0.05`) before analyzing results.',
      'Run two-proportion z-tests on conversion rate and Welch’s t-test on net margin per visitor.',
      'Avoid "peeking bias" and evaluate guardrail metrics (gross margin per session, not just clicks).'
    ],
    prerequisites: ['Mean, standard deviation, basic probability', 'Introductory Python or Excel stats'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Simulate 4,000 randomized checkout sessions (`2,000 Control`, `2,000 Treatment`) in Python with order conversion (`0/1`), basket value, and net contribution margin columns.',
    safetyAndEthicsNote:
      'Simulated experiment data only; emphasize pre-registering primary + guardrail metrics so teams do not cherry-pick winners.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compute Power & Minimum Sample Size',
        toolUsed: 'Python / Google Colab (`statsmodels`)',
        instruction: 'Calculate sample size needed to detect a realistic `+2.0%` absolute lift from `10%` baseline conversion.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Simulate Randomized Control vs. Treatment Logs',
        toolUsed: 'Python / Google Colab',
        instruction: 'Generate 4,000 sessions testing balance across mobile/desktop segments (Sample Ratio Check).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Statistical Tests & Guardrail Checks',
        toolUsed: 'Python / Google Colab (`scipy.stats`)',
        instruction: 'Compute 95% confidence intervals and p-values for both Conversion Rate AND Net Profit per Session.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Experiment Decision Memo',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Recommend Ship / Iterate / Reject with clear business interpretation of statistical vs. practical significance.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Power & Experiment Design', tasksSummary: 'Define primary/guardrail metrics and sample-size math.' },
      { timeframe: 'Week 2', milestoneTitle: 'Simulation & Hypothesis Tests', tasksSummary: 'Run z-test, Welch t-test, and Sample Ratio Mismatch check.' },
      { timeframe: 'Week 3', milestoneTitle: 'Decision Memo', tasksSummary: 'Plot 95% CI error bars and write Ship/No-Ship memo.' }
    ],
    deliverables: [
      'A/B Power & Hypothesis Testing Colab Notebook',
      '95% Confidence Interval Comparison Chart (Conversion vs. Profit/Visitor)',
      'Experiment Decision Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ba_3_c1', criterion: 'Pre-Test Sample Sizing', weightLabel: '25%', checkDetail: 'Computes minimum sample size before evaluating simulated outcomes.' },
      { id: 'mgmt_ba_3_c2', criterion: 'Guardrail Metric Inclusion', weightLabel: '30%', checkDetail: 'Tests Net Profit/Session alongside Conversion Rate so margin-destroying lifts are caught.' },
      { id: 'mgmt_ba_3_c3', criterion: 'Confidence Intervals Shown', weightLabel: '25%', checkDetail: 'Reports 95% CIs rather than relying blindly on `p < 0.05` alone.' },
      { id: 'mgmt_ba_3_c4', criterion: 'SRM Sanity Check', weightLabel: '20%', checkDetail: 'Verifies 50/50 split balance via chi-square Sample Ratio Mismatch check.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight why a statistically significant conversion win can still fail if profit per visitor drops—senior analytics managers love guardrail discipline.',
      'Explain Sample Ratio Mismatch (SRM) in plain language.'
    ],
    advancedExtension:
      'Demonstrate in a simulation loop how daily "peeking" inflates false-positive rate far above 5%.',
    reportApplicable: true,
    skillsPracticed: ['A/B Testing & Power Analysis', 'Hypothesis Testing', 'Confidence Intervals', 'Guardrail Metrics'],
    techStack: ['Python', 'SciPy / Statsmodels', 'Google Colab', 'Google Docs'],
    expectedOutput: 'A complete A/B pricing experiment notebook with power analysis, SRM check, 95% CIs, and Ship/No-Ship memo.',
    aiIntegrationNote: 'Use AI to review Welch t-test vs. z-test formulas, then verify p-values and CIs directly in Colab.'
  }),

  createProject({
    id: 'mgmt_ba_4',
    title: 'Executive Balanced Scorecard & Predictive Revenue Operations Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Business & Data Analytics',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Applied Analytics Report',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Leadership teams often track dozens of disconnected spreadsheets across Sales, Operations, Customers, and Finance. Design a Kaplan-Norton Balanced Scorecard integrated with an automated SQL/Python driver tree identifying which operational KPIs actually drive quarterly EBITDA.',
    fieldRelevance:
      'Combines MBA corporate strategy (Balanced Scorecard) with quantitative predictive analytics for Business Analytics / Strategy & Ops roles.',
    learningOutcomes: [
      'Structure 12–16 KPIs across Financial, Customer, Internal Process, and Learning/Growth perspectives.',
      'Run multiple regression / feature-importance analysis on 24 months of simulated regional branch KPIs to rank EBITDA drivers.',
      'Design a 1-page Executive Scorecard Mockup with red/amber/green threshold governance.'
    ],
    prerequisites: ['Management KPIs & P&L basics', 'Regression / Python or Excel Analysis ToolPak'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 24 months × 12 fictional regional service branches (288 branch-month rows) tracking Lead Conversion %, On-Time Delivery %, Repeat Customer %, Employee Training Hours, Attrition %, Ticket Volume, and Branch EBITDA.',
    safetyAndEthicsNote:
      'Simulated multi-branch dataset only; verify multicollinearity and avoid overfitting before recommending operational budget shifts.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Map Strategy & KPI Driver Tree',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Connect Financial -> Customer -> Process -> People KPIs in a cause-and-effect Balanced Scorecard map.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Analyze 288 Branch-Month Rows',
        toolUsed: 'Python / Google Colab (`pandas`, `statsmodels`)',
        instruction: 'Standardize predictor variables, check VIF multicollinearity, and quantify which non-financial KPIs best explain EBITDA variation.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Executive Scorecard Workbook',
        toolUsed: 'LibreOffice Calc / Google Sheets',
        instruction: 'Create RAG status thresholds, target vs. actual variance, and quarterly management actions.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write MBA Applied Analytics Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Present strategic scorecard governance, statistical findings, limitations, and 90-day rollout roadmap.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Scorecard Strategy Map', tasksSummary: 'Finalize 4-perspective KPI definitions and driver tree.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Regression & Variance Model', tasksSummary: 'Analyze 288 simulated branch rows and verify driver stability.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Executive Scorecard & Report', tasksSummary: 'Build RAG scorecard and finalize MBA analytics report.' }
    ],
    deliverables: [
      'Kaplan-Norton Strategy Map & KPI Dictionary',
      'Python Regression Driver Notebook + Executive RAG Scorecard',
      'MBA Applied Analytics Strategy Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ba_4_c1', criterion: 'Balanced 4-Perspective Design', weightLabel: '25%', checkDetail: 'Covers Financial, Customer, Internal Process, and Learning/Growth evenly.' },
      { id: 'mgmt_ba_4_c2', criterion: 'Statistical Rigor', weightLabel: '30%', checkDetail: 'Checks multicollinearity and out-of-sample R² rather than blind p-value chasing.' },
      { id: 'mgmt_ba_4_c3', criterion: 'Actionable Thresholds', weightLabel: '25%', checkDetail: 'Every KPI has an owner, cadence, and trigger threshold.' },
      { id: 'mgmt_ba_4_c4', criterion: 'Executive Synthesis', weightLabel: '20%', checkDetail: 'Connects regression coefficients back into realistic leadership interventions.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the Strategy Map linking Training Hours -> On-Time Delivery -> Repeat Orders -> EBITDA.',
      'Emphasize leading indicators (Process/Customer) vs. lagging indicators (Financial).'
    ],
    advancedExtension:
      'Add a time-lag test checking whether Month `t` training/delivery improvements predict Month `t+2` EBITDA.',
    reportApplicable: true,
    skillsPracticed: ['Balanced Scorecard Strategy', 'Driver Tree Regression', 'Executive KPI Governance', 'Applied Analytics'],
    techStack: ['Python / Google Colab', 'LibreOffice Calc', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'An MBA Balanced Scorecard Strategy Map, branch-driver regression study, and RAG executive dashboard.',
    aiIntegrationNote: 'Use AI to review VIF multicollinearity thresholds, then inspect regression diagnostics directly in Colab.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT — Marketing (4 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_mkt_1',
    title: 'Local Brand Positioning & Competitor 4Ps Audit Report',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Marketing',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Competitor Analysis Report',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Many small consumer brands compete purely by copying competitor discounts because they have never mapped their positioning clearly. Conduct a structured 4Ps (Product, Price, Place, Promotion) and perceptual-map audit comparing 4 competing consumer brands in one category.',
    fieldRelevance:
      'Builds core BBA Marketing fundamentals—STP (Segmentation, Targeting, Positioning), 4Ps comparison, and competitive differentiation.',
    learningOutcomes: [
      'Audit 4 real public consumer brands (e.g., packaged snacks, student backpacks, or bottled beverages) across Product, Price, Place, and Promotion.',
      'Plot a 2-axis Perceptual Positioning Map (e.g., Price Tier vs. Perceived Functional Focus).',
      'Identify one underserved market white-space opportunity.'
    ],
    prerequisites: ['Basic marketing 4Ps vocabulary', 'Simple spreadsheet table/scatter chart'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Use publicly visible product listings, official brand websites, and store shelf prices across 4 competing consumer brands in a single everyday category.',
    safetyAndEthicsNote:
      'Compare publicly published features and pricing factually—never invent fake negative reviews or disparage local small businesses unfairly.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 4Ps Competitor Comparison Matrix',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Record SKU sizes, MRP per 100g/unit, distribution channels, tagline messaging, and promo hooks for 4 brands.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Plot 2D Perceptual Positioning Map',
        toolUsed: 'LibreOffice Calc or Diagrams.net',
        instruction: 'Score all 4 brands along two clear consumer axes and plot them to visualize crowded clusters vs. open white space.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Write Positioning & Differentiation Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Propose an illustrative new entrant positioning statement ("For [Target], Brand X is the only...") backed by your matrix.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '4Ps Public Audit', tasksSummary: 'Complete standardized 4Ps table across 4 brands.' },
      { timeframe: 'Week 2', milestoneTitle: 'Perceptual Map & Report', tasksSummary: 'Plot positioning map and draft recommendations.' }
    ],
    deliverables: [
      '4-Brand Standardized 4Ps Audit Spreadsheet',
      '2-Axis Perceptual Positioning Map Graphic',
      'Competitor Positioning & White-Space Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_mkt_1_c1', criterion: 'Normalized Price Comparison', weightLabel: '25%', checkDetail: 'Compares unit-normalized price (e.g., ₹ per 100g or per feature tier), not raw pack prices.' },
      { id: 'mgmt_mkt_1_c2', criterion: 'Distinct STP Logic', weightLabel: '30%', checkDetail: 'Defines clear target segment and distinct positioning rather than "high quality, low price".' },
      { id: 'mgmt_mkt_1_c3', criterion: 'Evidence-Based 4Ps', weightLabel: '25%', checkDetail: 'Cites real public packaging/site facts objectively.' },
      { id: 'mgmt_mkt_1_c4', criterion: 'Visual Map Clarity', weightLabel: '20%', checkDetail: 'Perceptual map axes are orthogonal and clearly labeled.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with your 2-axis Perceptual Map so listeners spot the crowded corner vs. open niche in 5 seconds.',
      'Explain why unit-price normalization changed the apparent ranking.'
    ],
    advancedExtension:
      'Add a public social/content engagement audit comparing educational vs. promotional posts across 2 weeks.',
    reportApplicable: true,
    skillsPracticed: ['4Ps Marketing Audit', 'Perceptual Positioning Maps', 'STP Strategy', 'Competitive Benchmarking'],
    techStack: ['LibreOffice Calc', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'A standardized 4-brand 4Ps audit matrix, 2D perceptual positioning map, and market white-space report.',
    aiIntegrationNote: 'Use AI to refine STP positioning statement structure, then gather and verify every brand price and feature yourself.'
  }),

  createProject({
    id: 'mgmt_mkt_2',
    title: 'Anonymous Student Consumer-Behaviour Survey on Quick-Commerce Choices',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Marketing',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Survey-Based Research',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Quick-commerce and local kirana stores compete fiercely on speed, delivery fees, trust, and impulse basket size. Conduct an optional, strictly anonymous consumer-behaviour study among consenting adult peers to quantify which factors drive channel choice.',
    fieldRelevance:
      'Teaches primary marketing research—neutral questionnaire design, Likert-scale cross-tabulation, and unbiased interpretation.',
    learningOutcomes: [
      'Design a 10-question unbiased, optional anonymous survey (avoiding leading questions).',
      'Cross-tabulate ordering frequency against delivery-fee sensitivity and category preference.',
      'Present descriptive findings honestly including sample-size and convenience-sampling limitations.'
    ],
    prerequisites: ['Basic survey & percentage concepts', 'Spreadsheet cross-tab / Pivot Tables'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Configure Google Forms with "Collect email addresses" turned OFF, a clear consent/purpose header at the top, and collect 30–50 optional anonymous responses from consenting adult peers/friends. Never collect names, phone numbers, or addresses.',
    safetyAndEthicsNote:
      'Survey must be strictly optional, anonymous, and permission-based—never coerce classmates or record any personally identifiable fields.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draft Neutral Questionnaire & Pilot Check',
        toolUsed: 'Google Forms (Anonymous Mode)',
        instruction: 'Write 10 structured questions (usage frequency, top categories, 5-point Likert importance ratings for speed/price/reliability, open pain point) with consent notice.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Collect & Clean Anonymous Responses',
        toolUsed: 'Google Sheets / LibreOffice Calc',
        instruction: 'Export anonymous CSV responses, verify zero PII exists, and standardize multi-select category tags.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Cross-Tabulate Segments & Visualize',
        toolUsed: 'LibreOffice Calc Pivot Tables',
        instruction: 'Compare Heavy Users vs. Occasional Users on delivery-fee sensitivity and impulse buying.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Consumer Research Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Document methodology, sample demographics (age band only), cross-tab insights, and sampling limitations.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Survey Design & Pilot', tasksSummary: 'Test neutral wording on 3 peers and launch anonymous form.' },
      { timeframe: 'Week 2', milestoneTitle: 'Cross-Tab Analysis', tasksSummary: 'Export CSV, build Pivot cross-tabs, and plot Likert bar charts.' },
      { timeframe: 'Week 3', milestoneTitle: 'Research Report', tasksSummary: 'Write consumer findings, marketing takeaways, and limitations.' }
    ],
    deliverables: [
      'Blank Questionnaire Copy with Anonymous Consent Header',
      'Aggregated Cross-Tab & Likert Visualization Workbook',
      'Consumer-Behaviour Research Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_mkt_2_c1', criterion: 'Anonymity & Consent', weightLabel: '25%', checkDetail: 'Zero emails/names collected; explicit voluntary consent note included.' },
      { id: 'mgmt_mkt_2_c2', criterion: 'Unbiased Wording', weightLabel: '25%', checkDetail: 'Questions avoid leading nudges toward quick-commerce or kirana.' },
      { id: 'mgmt_mkt_2_c3', criterion: 'Cross-Tab Depth', weightLabel: '30%', checkDetail: 'Segments respondents rather than only showing flat pie charts.' },
      { id: 'mgmt_mkt_2_c4', criterion: 'Honest Limitations', weightLabel: '20%', checkDetail: 'Notes student convenience sample size cannot represent the whole city.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show diverging stacked bar charts for 5-point Likert ratings—far cleaner than 5 separate pie charts.',
      'Highlight how convenience sampling limits generalizability (shows research maturity).'
    ],
    advancedExtension:
      'Run a Chi-Square test of independence between frequency tier and delivery-fee sensitivity.',
    reportApplicable: true,
    skillsPracticed: ['Anonymous Survey Design', 'Cross-Tabulation', 'Consumer Behaviour Analysis', 'Sampling Limitations'],
    techStack: ['Google Forms', 'LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'An anonymous consumer-behaviour survey dataset, cross-tab workbook, and structured marketing research report.',
    aiIntegrationNote: 'Use AI to critique draft survey questions for leading bias, then collect and analyze real anonymous responses yourself.'
  }),

  createProject({
    id: 'mgmt_mkt_3',
    title: 'Multi-Channel Product Launch Campaign Plan & Simulated ROAS Budget',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Marketing',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Campaign Strategy Report',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Digital marketing campaigns frequently burn budgets on high-click vanity ads that fail to convert profitably. Design a 6-week launch campaign for a fictional sustainable student water bottle brand (`EcoFlask`), modeling full-funnel metrics (CTR, CPC, CVR, CAC, and ROAS) across 3 channels.',
    fieldRelevance:
      'Connects BBA Marketing / Digital Marketing creativity with performance-marketing math (`CPM`, `CPC`, `CAC`, `ROAS`, `Break-Even ROAS`).',
    learningOutcomes: [
      'Build a channel-by-channel budget allocation model across Search Ads, Short-Form Social, and Campus Creator Partnerships.',
      'Calculate projected Impressions -> Clicks -> Landing Page Visits -> Orders -> ROAS & Net Margin.',
      'Craft cohesive ad messaging and landing-page wireframe tailored to each funnel stage (Awareness, Consideration, Conversion).'
    ],
    prerequisites: ['Basic percentage math', 'Marketing funnel stages'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use a simulated `₹1,50,000` 6-week launch budget with illustrative industry CPC/CTR/CVR ranges (`Search: ₹12 CPC / 3.2% CVR`, `Social: ₹6 CPC / 1.4% CVR`, `Creator: ₹35k flat / tracked code`) clearly marked as planning assumptions—never spend real ad money.',
    safetyAndEthicsNote:
      'Simulated media plan only—requires zero real ad spend or live ad-account access; avoid deceptive claims or greenwashing in sample ad copy.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define Launch Target & Break-Even ROAS',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Given fictional `₹799` price and `45%` gross margin before ads, compute exact Break-Even ROAS (`1 / 0.45 = 2.22x`).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model 3-Channel Funnel & Weekly Pacing',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Build weekly spend, CPC/CTR assumptions, projected conversions, CAC, and blended ROAS with Conservative/Base/Optimistic toggles.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Wireframe Landing Page & Ad Variations',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Design 1 mobile product landing-page wireframe and 3 funnel-stage creative copy concepts (strictly honest product claims).'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Campaign Strategy Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Explain weekly stop-loss/reallocation rules if one channel misses Break-Even ROAS by Week 3.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Break-Even & Funnel Math', tasksSummary: 'Compute Break-Even ROAS and 3-channel funnel sheet.' },
      { timeframe: 'Week 2', milestoneTitle: 'Wireframe & Creative', tasksSummary: 'Design mobile landing-page wireframe and A/B ad copy.' },
      { timeframe: 'Week 3', milestoneTitle: 'Campaign Report', tasksSummary: 'Document testing roadmap, stop-loss rules, and report.' }
    ],
    deliverables: [
      '3-Channel Media Budget & ROAS Funnel Workbook',
      'Mobile Landing-Page Wireframe (Figma/PNG)',
      '6-Week Campaign Strategy & Optimization Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_mkt_3_c1', criterion: 'Break-Even ROAS Grounding', weightLabel: '30%', checkDetail: 'Computes `1 / Gross Margin %` and compares every channel against it.' },
      { id: 'mgmt_mkt_3_c2', criterion: 'Funnel Consistency', weightLabel: '25%', checkDetail: 'Impressions -> Clicks -> Orders -> Revenue math links cleanly without errors.' },
      { id: 'mgmt_mkt_3_c3', criterion: 'Ethical Messaging', weightLabel: '20%', checkDetail: 'Sample ad copy avoids fake scarcity countdowns or unverified eco claims.' },
      { id: 'mgmt_mkt_3_c4', criterion: 'Optimization Rules', weightLabel: '25%', checkDetail: 'Specifies concrete Week-2/3 budget reallocation criteria.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with Break-Even ROAS (`2.22x`)—many marketers forget margin when celebrating `2.0x ROAS` (which actually loses money!).',
      'Show the mobile landing page wireframe right next to the ad creative to prove message match.'
    ],
    advancedExtension:
      'Add a Post-Purchase Email/WhatsApp retention flow estimating 90-day repeat-order LTV impact.',
    reportApplicable: true,
    skillsPracticed: ['ROAS & CAC Modeling', 'Media Mix Allocation', 'Conversion Wireframing', 'Campaign Optimization'],
    techStack: ['LibreOffice Calc', 'Figma', 'Google Docs'],
    expectedOutput: 'A simulated 3-channel launch ROAS budget workbook, landing wireframe, and campaign strategy report.',
    aiIntegrationNote: 'Use AI to brainstorm A/B headline angles, then verify Break-Even ROAS and funnel math yourself.'
  }),

  createProject({
    id: 'mgmt_mkt_4',
    title: 'Brand Repositioning & Market-Entry Go-To-Market (GTM) Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Marketing',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Strategic Marketing Case',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'A legacy regional packaged-foods brand faces stagnant urban growth as younger buyers shift toward high-protein, clean-label snacks. Develop an MBA-level Go-To-Market (GTM) repositioning case covering brand architecture, SKU tiering, channel conflict, and 2-year P&L impact.',
    fieldRelevance:
      'Mirrors MBA Brand Management & Consulting case projects balancing brand equity protection with new-segment expansion.',
    learningOutcomes: [
      'Evaluate Brand Extension vs. Sub-Brand vs. Standalone Brand architecture options.',
      'Address distributor/kirana vs. quick-commerce channel pricing conflict.',
      'Build a 24-month GTM launch forecast balancing trade margins, sampling spend, and cannibalization risk.'
    ],
    prerequisites: ['STP & 4Ps mastery', 'Contribution margin & P&L basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Base the case on a fictional legacy brand ("Deccan Heritage Foods", `₹180 Cr` simulated revenue) supplemented by real public consumer-category trends cited from published retail/FMCG annual reports.',
    safetyAndEthicsNote:
      'Simulated brand case—clearly separate cited industry facts from fictional company assumptions.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Diagnose Legacy Equity & Cannibalization Risk',
        toolUsed: 'Google Docs + Diagrams.net',
        instruction: 'Map current SKU portfolio vs. target urban consumer needs and evaluate sub-brand vs. endorsed-brand architecture.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Design Channel-Conflict Guardrails',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Structure pack-size differentiation (`₹20` kirana sachet vs. `₹149` multipack quick-commerce SKU) so trade margins stay aligned.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Model 24-Month GTM P&L & Payback',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Project phased city rollout (2 metro test cities -> 6 cities), factoring slotting fees, digital media, and 12% cannibalization.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write MBA GTM Strategy Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Compile Executive Summary, Brand Architecture Decision, Channel Playbook, Financial Model, and Risk Mitigation Plan.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Brand Diagnosis & Architecture', tasksSummary: 'Complete brand architecture trade-off matrix.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Channel & 24-Month Model', tasksSummary: 'Build price-pack architecture and 24-month GTM P&L.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Strategic GTM Report', tasksSummary: 'Finalize full MBA strategy case report.' }
    ],
    deliverables: [
      'Brand Architecture & Price-Pack Matrix',
      '24-Month Phased GTM P&L Workbook (with cannibalization check)',
      'MBA Go-To-Market Strategic Case Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_mkt_4_c1', criterion: 'Channel Conflict Solution', weightLabel: '25%', checkDetail: 'Uses concrete pack-size/channel differentiation rather than ignoring kirana backlash.' },
      { id: 'mgmt_mkt_4_c2', criterion: 'Cannibalization Accounted', weightLabel: '25%', checkDetail: 'Subtracts estimated cannibalized legacy margin from incremental GTM profit.' },
      { id: 'mgmt_mkt_4_c3', criterion: 'Phased Test-and-Scale', weightLabel: '25%', checkDetail: 'Validates repeat purchase in 2 pilot cities before national rollout.' },
      { id: 'mgmt_mkt_4_c4', criterion: 'Strategic Coherence', weightLabel: '25%', checkDetail: 'Connects positioning, pricing, trade margins, and P&L seamlessly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the Price-Pack Architecture table—FMCG recruiters immediately recognize pack-size channel conflict management.',
      'Show pilot-city go/no-go stage gates.'
    ],
    advancedExtension:
      'Model a sensitivity table showing how pilot repeat-purchase rate (`20%` vs. `35%`) alters Year-2 marketing payback.',
    reportApplicable: true,
    skillsPracticed: ['Brand Architecture', 'Price-Pack Channel Strategy', 'Cannibalization Modeling', 'GTM Rollout'],
    techStack: ['LibreOffice Calc', 'Google Docs', 'Diagrams.net', 'Zotero'],
    expectedOutput: 'An MBA brand-repositioning and GTM case featuring price-pack architecture, 24-month P&L, and rollout playbook.',
    aiIntegrationNote: 'Use AI to stress-test distributor objections, then build the cannibalization P&L math yourself.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT — Human Resource Management (HRM) (4 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_hr_1',
    title: 'Structured Job Description, Competency Matrix & Interview Scorecard Pack',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Human Resource Management (HRM)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'HR Toolkit & Plan',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Unstructured interviews suffer from gut-feel bias and mismatched expectations between HR and hiring managers. Design a complete, fair structured-hiring toolkit for a simulated entry-level role (e.g., Junior Operations Associate).',
    fieldRelevance:
      'Teaches foundational HRM job analysis, KSAO competency mapping, behavioral interviewing (`STAR`), and bias-reduced scoring rubrics.',
    learningOutcomes: [
      'Write a clear, inclusive Job Description separating Must-Have competencies from Nice-to-Have skills.',
      'Build a 5-competency weighted Interview Scorecard with anchored 1–5 behavioral rating descriptors.',
      'Draft standardized interview questions avoiding illegal/biased personal inquiries.'
    ],
    prerequisites: ['Basic organizational concepts', 'Word processor & spreadsheet basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Design the toolkit for a fictional mid-size company ("Vanguard Campus Services") hiring a "Junior Operations & Customer Associate". Keep sample candidate test scorecards completely fictional (`Candidate A`, `Candidate B`).',
    safetyAndEthicsNote:
      'Explicitly exclude discriminatory personal questions (age, marital status, religion, family plans) and keep sample evaluations strictly competency-based.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Conduct Role Analysis & Draft Inclusive JD',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Define 5 core responsibilities, realistic entry-level qualifications, and a 30/60/90-day success expectation.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Anchored Behavioral Interview Scorecard',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Map 5 competencies (`Problem Solving`, `Communication`, `Attention to Detail`, `Teamwork`, `Ownership`) to `STAR` questions and 1–5 behavior anchors.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Test Scoring on 3 Fictional Candidate Profiles',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Populate 3 fictional candidate scores to verify weighted-average totals and tie-breaker calibration notes work cleanly.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Job Analysis & JD', tasksSummary: 'Complete inclusive JD and 5-competency KSAO map.' },
      { timeframe: 'Week 2', milestoneTitle: 'Scorecard & Calibration', tasksSummary: 'Build anchored Excel scorecard and test with 3 fictional candidates.' }
    ],
    deliverables: [
      'Inclusive Job Description & 30/60/90-Day Role Brief',
      'Weighted Structured Interview Scorecard Workbook',
      'Interviewer Calibration & Bias-Avoidance Checklist'
    ],
    evaluationChecklist: [
      { id: 'mgmt_hr_1_c1', criterion: 'Anchored Rating Scale', weightLabel: '30%', checkDetail: 'Clearly defines what a "1", "3", and "5" answer sounds like—not bare numbers.' },
      { id: 'mgmt_hr_1_c2', criterion: 'Bias & Fairness Audit', weightLabel: '30%', checkDetail: 'Zero personal/discriminatory prompts; avoids inflated 5-year experience demands for entry roles.' },
      { id: 'mgmt_hr_1_c3', criterion: 'JD-to-Rubric Alignment', weightLabel: '20%', checkDetail: 'Every interview question maps directly to a listed JD responsibility.' },
      { id: 'mgmt_hr_1_c4', criterion: 'Weighted Scoring Math', weightLabel: '20%', checkDetail: 'Spreadsheet weights sum to 100% and calculate candidate rankings cleanly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show how anchored 1–5 descriptors prevent two interviewers from interpreting "Good communication" differently.',
      'Highlight the inclusive JD audit removing unnecessary barrier criteria.'
    ],
    advancedExtension:
      'Add a 15-minute practical work-sample exercise rubric (e.g., sorting a mock delivery schedule) paired with the interview.',
    reportApplicable: false,
    reportNonApplicableReason:
      'HR hiring toolkits are best delivered as an actionable Job Description, weighted Scorecard workbook, and Interviewer Guide.',
    skillsPracticed: ['Job Analysis & JD Design', 'STAR Behavioral Questions', 'Anchored Rubrics', 'Fair Hiring Practices'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A complete structured-hiring pack with inclusive JD, anchored 1–5 interview scorecard, and bias checklist.',
    aiIntegrationNote: 'Use AI to review JD wording for exclusionary jargon, then design your competency anchors and weights yourself.'
  }),

  createProject({
    id: 'mgmt_hr_2',
    title: 'Recruitment Funnel Conversion, Time-to-Hire & Cost-per-Hire Analysis',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Human Resource Management (HRM)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'HR Analytics Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'HR teams often blame "lack of applicants" when hires take 60+ days, yet the real bottleneck may be slow hiring-manager screening or final offer dropouts. Analyze a simulated 400-applicant recruitment dataset to diagnose funnel bottlenecks, source quality, and Cost-per-Hire.',
    fieldRelevance:
      'Builds high-demand People Analytics / HR Operations skills using real talent-acquisition KPIs (`Time-to-Fill`, `Stage Yield %`, `Offer Acceptance Rate`, `Cost-per-Hire`).',
    learningOutcomes: [
      'Compute stage-to-stage conversion rates (`Applied -> Screened -> Interviewed -> Offered -> Joined`) by source channel.',
      'Measure stage cycle-time bottlenecks (days spent waiting at each stage).',
      'Calculate Cost-per-Hire across Campus Drives, Referrals, Job Portals, and Agencies.'
    ],
    prerequisites: ['Spreadsheet Pivot Tables & `AVERAGEIFS`/`COUNTIFS`', 'Basic HR recruitment stages'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 400 fictional anonymized candidate pipeline rows (`CAN-0001`..`CAN-0400`) across 4 sourcing channels and 3 departments with synthetic stage timestamps and channel spend totals. Never use real applicant resumes or personal info.',
    safetyAndEthicsNote:
      'Use anonymized candidate IDs only; include a fairness parity check on stage pass rates without collecting sensitive personal identifiers.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 400-Row Anonymized ATS Log',
        toolUsed: 'LibreOffice Calc (or Python)',
        instruction: 'Create synthetic records tracking Source Channel, Department, Applied Date, Screened Date, Interview Date, Offer Date, Joined Flag, and Channel Spend.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Stage Conversion & Days-in-Stage',
        toolUsed: 'LibreOffice Calc (`Pivot Tables`, `AVERAGEIFS`)',
        instruction: 'Identify which stage causes the longest calendar delay (e.g., 18 days between Screen and Panel Interview) and which channel yields highest Offer Acceptance.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Calculate Cost-per-Hire & Write HR Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Compare Referral vs. Agency Cost-per-Hire and draft 3 operational SLA fixes (e.g., 48-hour manager review SLAs).'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic ATS Log', tasksSummary: 'Build 400-row anonymized pipeline log with realistic stage timestamps.' },
      { timeframe: 'Week 2', milestoneTitle: 'Funnel & Cycle-Time Pivots', tasksSummary: 'Compute stage yields, days-in-stage, and Cost-per-Hire.' },
      { timeframe: 'Week 3', milestoneTitle: 'HR Analytics Report', tasksSummary: 'Plot funnel & bottleneck bars and write SLA recommendations.' }
    ],
    deliverables: [
      '400-Row Simulated ATS Funnel & Cost-per-Hire Workbook',
      'Stage Bottleneck & Channel Yield Visuals',
      'Talent Acquisition Analytics Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_hr_2_c1', criterion: 'Bottleneck Diagnosis', weightLabel: '30%', checkDetail: 'Pinpoints exact slow stage in days rather than quoting overall average alone.' },
      { id: 'mgmt_hr_2_c2', criterion: 'Cost-per-Hire Formula', weightLabel: '25%', checkDetail: 'Divides total internal/external channel cost strictly by `Joined` hires (not offers).' },
      { id: 'mgmt_hr_2_c3', criterion: 'Channel Quality Contrast', weightLabel: '25%', checkDetail: 'Shows low-volume high-yield Referral outperforming noisy high-volume portals.' },
      { id: 'mgmt_hr_2_c4', criterion: 'Candidate Privacy', weightLabel: '20%', checkDetail: 'Strictly anonymized `CAN-xxxx` IDs—zero PII.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the horizontal "Days Spent Per Stage" waterfall—visually exposes hiring-manager scheduling delays immediately.',
      'Contrast Cost-per-Applicant vs. Cost-per-Joined-Hire.'
    ],
    advancedExtension:
      'Add a 90-day new-hire retention rate column to compute "Quality-Adjusted Cost-per-Hire".',
    reportApplicable: true,
    skillsPracticed: ['People Analytics', 'Recruitment Funnel Math', 'Time-to-Hire Diagnostics', 'Cost-per-Hire'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'An HR recruitment funnel workbook diagnosing stage cycle delays, source yields, and Cost-per-Hire.',
    aiIntegrationNote: 'Use AI to review `Cost-per-Hire` denominator conventions, then verify every Pivot average yourself.'
  }),

  createProject({
    id: 'mgmt_hr_3',
    title: 'Optional Anonymous Team Engagement Survey & Action-Plan Research',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Human Resource Management (HRM)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Anonymous Survey Research',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Employee and student-club engagement surveys often fail because respondents fear identification or never see follow-up action. Conduct an optional, strictly anonymous engagement & workload-clarity study among consenting adult club/internship peers and build an actionable improvement plan.',
    fieldRelevance:
      'Applies HR organizational behaviour concepts—psychological safety, role clarity, recognition, and eNPS—with strict survey ethics.',
    learningOutcomes: [
      'Design a 12-item anonymous engagement survey (Role Clarity, Feedback, Workload Balance, Belonging, eNPS).',
      'Apply minimum anonymity-threshold reporting rules (never report subgroup slices with `< 5` respondents).',
      'Translate lowest-scoring drivers into a concrete 60-day HR/Team Action Plan.'
    ],
    prerequisites: ['Basic HR / Organizational Behaviour concepts', 'Spreadsheet averages & charts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Run Google Forms in strict anonymous mode (email collection OFF, no name/roll-number fields) with an explicit consent notice for 20–40 consenting adult college club members, volunteers, or working peers. Enforce a `>= 5` minimum group-size rule before displaying any subgroup breakdown.',
    safetyAndEthicsNote:
      'Participation must be 100% optional, anonymous, and permission-based. Never publish quotes that could identify an individual in a small team.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design Anonymous Survey with Consent Notice',
        toolUsed: 'Google Forms (Anonymous Mode)',
        instruction: 'Include 10 five-point Likert statements across 4 engagement pillars + 1 optional 0–10 recommendation score + 1 optional open comment.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Aggregate Scores & Enforce Minimum Group Size',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compute `% Favorable (4–5)`, `% Neutral (3)`, `% Unfavorable (1–2)` and eNPS (`% Promoters - % Detractors`), suppressing any slice under 5 people.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Priority Impact Matrix & Action Plan',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Identify the top 2 lowest-scoring drivers and design specific, measurable follow-up actions with owners and timelines.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Survey & Ethics Setup', tasksSummary: 'Verify anonymous settings, consent text, and pilot questions.' },
      { timeframe: 'Week 2', milestoneTitle: 'Favorable % & eNPS', tasksSummary: 'Analyze exported anonymous CSV respecting `n >= 5` rule.' },
      { timeframe: 'Week 3', milestoneTitle: 'Action-Plan Report', tasksSummary: 'Write engagement report with 60-day action tracker.' }
    ],
    deliverables: [
      'Anonymous Questionnaire + Consent Protocol',
      'Favorable/Neutral/Unfavorable & eNPS Analysis Sheet',
      'Engagement Research & 60-Day Action Plan Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_hr_3_c1', criterion: 'Strict Privacy Safeguards', weightLabel: '30%', checkDetail: 'Zero PII fields, voluntary consent notice, and `n >= 5` subgroup suppression rule.' },
      { id: 'mgmt_hr_3_c2', criterion: 'Net Favorable & eNPS Math', weightLabel: '25%', checkDetail: 'Computes `% Favorable (4–5)` and eNPS accurately rather than relying only on raw mean.' },
      { id: 'mgmt_hr_3_c3', criterion: 'Driver Prioritization', weightLabel: '25%', checkDetail: 'Distinguishes quick-win communication gaps from structural workload issues.' },
      { id: 'mgmt_hr_3_c4', criterion: 'Actionable Follow-Up', weightLabel: '20%', checkDetail: 'Pairs every bottom-2 finding with concrete actions and success metrics.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the `n >= 5` anonymity threshold—HR leaders look immediately for whether you protect respondent trust.',
      'Present `% Favorable / Neutral / Unfavorable` 100% stacked bars cleanly.'
    ],
    advancedExtension:
      'Compute Pearson correlation between individual pillar scores (e.g., Feedback Frequency) and overall Recommendation Score.',
    reportApplicable: true,
    skillsPracticed: ['Employee Engagement & eNPS', 'Survey Anonymity Ethics', 'Organizational Diagnosis', 'HR Action Planning'],
    techStack: ['Google Forms', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'An ethical anonymous engagement survey analysis with eNPS, stacked driver charts, and a 60-day action plan.',
    aiIntegrationNote: 'Use AI to review survey questions for clarity, then maintain strict anonymity and compute every percentage yourself.'
  }),

  createProject({
    id: 'mgmt_hr_4',
    title: 'Annual Training Needs Analysis (TNA), Kirkpatrick Evaluation & Retention Case (MBA)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Human Resource Management (HRM)',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA HR Strategy Report',
    estimatedDuration: '4 Weeks',
    problemStatement:
      'Many organizations spend training budgets on generic workshops that fail to reduce early attrition or improve productivity. Build an MBA-level Training Needs Analysis (TNA), Kirkpatrick 4-level evaluation framework, and 90-day onboarding retention business case for a simulated 300-person firm.',
    fieldRelevance:
      'Applies strategic HRM Learning & Development (`ADDIE`, `Kirkpatrick Level 1–4`), attrition cost modeling, and HR ROI justification.',
    learningOutcomes: [
      'Quantify the true annual financial cost of preventable first-year attrition (replacement + ramp-up loss).',
      'Map competency gaps across 3 job families into a prioritized Training Needs Matrix.',
      'Design Kirkpatrick Level 1–4 measurement metrics and estimate conservative Training ROI.'
    ],
    prerequisites: ['HRM fundamentals', 'Spreadsheet financial cost-benefit math'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Construct a simulated 300-employee firm ("Apex B2B Support & Ops") experiencing 28% early attrition in 0–6 month hires, with simulated skill-assessment gap scores and training vendor/internal workshop cost assumptions.',
    safetyAndEthicsNote:
      'Simulated company and anonymized skill-score matrix only; evaluate ROI conservatively rather than claiming inflated 500% returns.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Quantify Attrition & Skill-Gap Baseline',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate replacement cost per leaver (recruiting + manager hours + lost ramp productivity) and map competency gaps by role.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Design Prioritized Annual Training Plan',
        toolUsed: 'Google Docs + Diagrams.net',
        instruction: 'Build an ADDIE-aligned training calendar targeting high-impact 90-day onboarding and first-line manager coaching gaps.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Specify Kirkpatrick Level 1–4 Metrics & ROI',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Define Level 1 (Reaction), Level 2 (Pre/Post Assessment), Level 3 (Manager 60-day behavior rubric), Level 4 (Attrition drop from 28% -> 20%) and compute net benefit vs. total training cost.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Attrition Cost & TNA', tasksSummary: 'Compute replacement cost and role competency gap matrix.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Curriculum & Kirkpatrick Design', tasksSummary: 'Build ADDIE calendar, Level 1–4 metrics, and ROI model.' },
      { timeframe: 'Week 4', milestoneTitle: 'MBA Strategy Report', tasksSummary: 'Write executive HR business case with sensitivity table.' }
    ],
    deliverables: [
      'Attrition Cost & Training ROI Workbook',
      'TNA Matrix & Kirkpatrick 4-Level Evaluation Map',
      'MBA Strategic L&D and Retention Business Case'
    ],
    evaluationChecklist: [
      { id: 'mgmt_hr_4_c1', criterion: 'Conservative Costing', weightLabel: '30%', checkDetail: 'Includes trainee time-off-work opportunity cost in total training expense.' },
      { id: 'mgmt_hr_4_c2', criterion: 'Kirkpatrick Completeness', weightLabel: '25%', checkDetail: 'Measures behavior transfer (Level 3) and business outcome (Level 4), not just feedback forms.' },
      { id: 'mgmt_hr_4_c3', criterion: 'Manager Capability Focus', weightLabel: '25%', checkDetail: 'Addresses root causes of early attrition beyond classroom slide decks.' },
      { id: 'mgmt_hr_4_c4', criterion: 'Sensitivity Check', weightLabel: '20%', checkDetail: 'Shows breakeven attrition reduction % needed to pay back the program.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight including employee learning-hours opportunity cost—CFOs respect HR leaders who count full economic cost.',
      'Explain Kirkpatrick Level 3 (60-day on-the-job observation) clearly.'
    ],
    advancedExtension:
      'Add a Control-Group pilot design (Pilot Batch vs. Standard Onboarding Batch over 1 quarter) to isolate real Level-4 impact.',
    reportApplicable: true,
    skillsPracticed: ['Training Needs Analysis', 'Kirkpatrick Levels 1–4', 'Attrition Cost Modeling', 'Strategic HR ROI'],
    techStack: ['LibreOffice Calc', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'An MBA Training Needs Analysis, attrition cost & ROI workbook, and Kirkpatrick Level 1–4 HR strategy case.',
    aiIntegrationNote: 'Use AI to review Kirkpatrick Level 3 vs. Level 4 examples, then build and stress-test the ROI model yourself.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT — Retail Management (4 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_ret_1',
    title: 'Neighborhood Store Merchandising, Planogram & Footfall Observation Study',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Retail Management',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Store Operations Study',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Many small neighborhood stores stack high-margin impulse items in low-visibility corners while blocking entrances with slow-moving bulk stock. Observe public store layout principles safely and design an optimized shelf Planogram and customer-flow map for a simulated mini-mart.',
    fieldRelevance:
      'Introduces core BBA Retail Management concepts—decompression zone, eye-level margin placement, hot/cold aisle flow, and impulse checkout zones.',
    learningOutcomes: [
      'Diagram customer walking path, "decompression zone", and hot/cold shelf zones.',
      'Assign simulated SKU categories across Eye-Level, Touch-Level, Reach-Level, and Stoop-Level shelves.',
      'Connect shelf placement directly to gross margin % and basket add-on potential.'
    ],
    prerequisites: ['Basic retail gross margin concepts', 'Diagramming or drawing tools'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Design a simulated `600 sq. ft.` neighborhood mini-mart floor plan and 4-shelf gondola planogram using 20 fictional SKUs (staples, snacks, beverages, personal care) with illustrative gross margin tiers (`12%` staples vs. `32%` snacks/personal care).',
    safetyAndEthicsNote:
      'Do NOT take photos inside private retail stores or record shoppers/staff without explicit shop-owner permission. Base diagrams on public retail principles and your simulated layout.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draw Before/After Store Floor Flow',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Sketch entrance decompression space, right-turn staple anchor placement (dairy/rice at back to pull traffic through aisles), and impulse checkout counter.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 4-Tier Shelf Planogram',
        toolUsed: 'Figma or Diagrams.net',
        instruction: 'Map 20 fictional SKUs onto Top (Reach), Eye-Level (Prime Margin), Waist, and Bottom (Heavy Bulk Staples) shelves.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Calculate Shelf Space vs. Margin Share',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Check whether shelf facing % aligns with category gross-profit contribution and document recommendations.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Floor Flow & SKU Margins', tasksSummary: 'Create simulated 20-SKU margin sheet and store floor flow.' },
      { timeframe: 'Week 2', milestoneTitle: 'Planogram & Operations Note', tasksSummary: 'Finalize 4-tier shelf planogram and merchandising brief.' }
    ],
    deliverables: [
      'Before/After Store Traffic-Flow Diagram',
      '4-Tier Shelf Planogram Graphic',
      'Category Margin vs. Shelf-Facing Analysis Sheet & Brief'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ret_1_c1', criterion: 'Ergonomic & Safety Logic', weightLabel: '25%', checkDetail: 'Places heavy bulk bags on bottom shelves and keeps aisles >= 3 ft clear.' },
      { id: 'mgmt_ret_1_c2', criterion: 'Eye-Level Margin Alignment', weightLabel: '30%', checkDetail: 'Allocates prime eye-level facings to higher-margin impulse/repeat SKUs rather than low-margin staples.' },
      { id: 'mgmt_ret_1_c3', criterion: 'Traffic Pull Anchor', weightLabel: '25%', checkDetail: 'Places daily destination staples (milk/bread) toward rear to maximize store exposure.' },
      { id: 'mgmt_ret_1_c4', criterion: 'Privacy & Consent', weightLabel: '20%', checkDetail: 'Zero unauthorized store photos or shopper recordings.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show Before vs. After store traffic heat-paths side by side.',
      'Explain "Eye level is buy level" backed by your margin facing table.'
    ],
    advancedExtension:
      'Estimate Gross Margin Return on Space (`GMROS = Gross Profit / Linear Shelf Feet`) across categories.',
    reportApplicable: true,
    skillsPracticed: ['Visual Merchandising', 'Planogram Design', 'Store Traffic Flow', 'Category Margin Allocation'],
    techStack: ['Diagrams.net', 'Figma', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'A mini-mart traffic-flow diagram, 4-tier shelf planogram, and margin-aligned merchandising study.',
    aiIntegrationNote: 'Use AI to review retail decompression-zone principles, then design the 20-SKU planogram and GMROS sheet yourself.'
  }),

  createProject({
    id: 'mgmt_ret_2',
    title: 'Retail SKU Inventory Turnover, Shrinkage & Reorder Level Analysis',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Retail Management',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Inventory & Merchandising Model',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Retail stores tie up cash in slow-moving dead stock while losing sales when bestsellers go out of stock or expire. Build a 50-SKU retail inventory workbook calculating Inventory Turnover, Days of Inventory, Shrinkage %, Reorder Points, and GMROI.',
    fieldRelevance:
      'Core Retail Operations & Buying analytics (`GMROI`, `Inventory Turnover`, `Stockout vs. Overstock`, `Shrinkage`).',
    learningOutcomes: [
      'Compute Inventory Turnover Ratio, Days on Hand (`DOH`), and Gross Margin Return on Investment (`GMROI`).',
      'Set dynamic Reorder Points (`Daily Demand × Lead Time + Safety Buffer`) across fast vs. slow SKUs.',
      'Flag aged slow-moving stock (>90 days on hand) for markdown clearance.'
    ],
    prerequisites: ['Basic retail COGS & average inventory formulas', 'Spreadsheet `IF`/`SUMIFS`'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate a simulated 50-SKU supermarket/apparel inventory snapshot (Category, Unit Cost, Selling Price, Avg Stock Units, Annual COGS Units, Supplier Lead Time Days, Recorded Physical Count vs. System Count for shrinkage testing).',
    safetyAndEthicsNote:
      'Purely simulated SKU inventory logs; frame shrinkage causes neutrally (damage, expiry, billing error, theft controls) without accusing individuals.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 50-SKU Inventory & Physical Count Table',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Populate 50 fictional SKUs spanning Fresh/FMCG, Packaged Foods, Personal Care, and General Merchandise with physical vs. book stock variance.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Turnover, GMROI & Reorder Alerts',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate `GMROI = Gross Margin ₹ / Average Inventory Cost ₹`, Days on Hand, Shrinkage %, and dynamic Reorder Flag (`Current Stock <= Reorder Point`).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Segment Action Matrix & Write Retail Memo',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Group SKUs into Reorder Now, Markdown/Clearance (>90 DOH), and High-Shrinkage Audit Priority.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '50-SKU Dataset', tasksSummary: 'Create simulated SKU table with lead times and shrinkage variances.' },
      { timeframe: 'Week 2', milestoneTitle: 'GMROI & Reorder Formulas', tasksSummary: 'Implement Turnover, DOH, GMROI, and automated Reorder Flags.' },
      { timeframe: 'Week 3', milestoneTitle: 'Markdown & Audit Report', tasksSummary: 'Produce category comparison charts and Retail Operations Memo.' }
    ],
    deliverables: [
      '50-SKU Retail Inventory, GMROI & Reorder Workbook',
      'Category GMROI vs. Inventory Turnover Chart',
      'Retail Inventory & Shrinkage Control Memo'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ret_2_c1', criterion: 'GMROI & Turnover Math', weightLabel: '30%', checkDetail: 'Computes GMROI using inventory at Cost (not retail selling price).' },
      { id: 'mgmt_ret_2_c2', criterion: 'Dynamic Reorder Alerts', weightLabel: '30%', checkDetail: 'Triggers `REORDER` when Current Stock drops below `Demand*LeadTime + Buffer`.' },
      { id: 'mgmt_ret_2_c3', criterion: 'Shrinkage Reconciliation', weightLabel: '20%', checkDetail: 'Quantifies physical-vs-system variance in both units and ₹ cost.' },
      { id: 'mgmt_ret_2_c4', criterion: 'Clearance Discipline', weightLabel: '20%', checkDetail: 'Flags dead stock (>90 DOH) to free up cash rather than holding indefinitely.' }
    ],
    presentationAndPortfolioGuidance: [
      'Explain why `GMROI` beats raw Gross Margin %: a `15%` margin milk SKU turning 30×/year beats a `45%` margin gadget sitting on the shelf for 8 months.',
      'Demo filtering the sheet to `REORDER NOW` items.'
    ],
    advancedExtension:
      'Add an automated markdown discount simulator showing cash recovered by discounting >90-day seasonal stock by 25%.',
    reportApplicable: true,
    skillsPracticed: ['GMROI & Inventory Turnover', 'Reorder Point Formulas', 'Shrinkage Variance', 'Markdown Planning'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A 50-SKU retail inventory workbook calculating GMROI, shrinkage variance, and dynamic reorder/markdown alerts.',
    aiIntegrationNote: 'Use AI to verify GMROI cost-basis formula, then audit all 50 SKU flags yourself.'
  }),

  createProject({
    id: 'mgmt_ret_3',
    title: 'Retail Store Service Quality (SERVQUAL) & Anonymous Customer-Experience Audit',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Retail Management',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Customer Experience Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Stores invest heavily in discounts yet lose repeat shoppers due to slow billing queues, missing price tags, or unhelpful floor signage. Apply the academic SERVQUAL gap model (`Expectation - Perception`) via an optional, anonymous customer-experience survey to diagnose service gaps.',
    fieldRelevance:
      'Connects Retail Management service-operations theory (`SERVQUAL`: Tangibles, Reliability, Responsiveness, Assurance, Empathy) with real quantitative gap analysis.',
    learningOutcomes: [
      'Operationalize the 5 SERVQUAL dimensions into a balanced 10-pair Expectation vs. Perception questionnaire.',
      'Compute weighted Gap Scores (`Perception - Expectation`) across dimensions to isolate negative service deficits.',
      'Draft practical store-operations fixes (signage, queue triage, price-tag audits) rather than vague slogans.'
    ],
    prerequisites: ['Basic marketing/retail service concepts', 'Spreadsheet averages & bar charts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Run an optional, strictly anonymous Google Form among 25–40 consenting adult shoppers/peers reflecting on general supermarket or bookstore experiences (do NOT single out named individual store employees).',
    safetyAndEthicsNote:
      'Anonymous, voluntary respondents only; never film store employees, record staff names, or publish defamatory claims about a named local shop.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build SERVQUAL 5-Dimension Survey',
        toolUsed: 'Google Forms (Anonymous Mode)',
        instruction: 'Create 10 Expectation vs. Perception 5-point pairs covering Store Cleanliness/Signage, Stock Availability, Checkout Speed, Staff Politeness, and Return Clarity.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Dimension Gap Scores (`P - E`)',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate average Expectation, average Perception, and net Gap (`P - E`) for each of the 5 SERVQUAL dimensions.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Plot Importance-Performance Matrix & Action Report',
        toolUsed: 'LibreOffice Calc + Google Docs',
        instruction: 'Plot Expectation (Importance) vs. Perception (Performance) quadrant chart and propose operational fixes for top negative gaps.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'SERVQUAL Instrument', tasksSummary: 'Build anonymous 5-dimension Expectation/Perception form.' },
      { timeframe: 'Week 2', milestoneTitle: 'Gap Scores & Matrix', tasksSummary: 'Compute `P - E` gaps and Importance-Performance scatter plot.' },
      { timeframe: 'Week 3', milestoneTitle: 'CX Audit Report', tasksSummary: 'Draft operational retail CX recommendations and references.' }
    ],
    deliverables: [
      'SERVQUAL Questionnaire & Consent Note',
      'Gap Score (`P - E`) & Importance-Performance Workbook',
      'Retail Customer-Experience Audit Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ret_3_c1', criterion: 'SERVQUAL Fidelity', weightLabel: '30%', checkDetail: 'Covers all 5 SERVQUAL dimensions with matched Expectation and Perception items.' },
      { id: 'mgmt_ret_3_c2', criterion: 'Gap Prioritization', weightLabel: '25%', checkDetail: 'Focuses fixes on high-expectation + large-negative-gap areas.' },
      { id: 'mgmt_ret_3_c3', criterion: 'Privacy & Fair Framing', weightLabel: '25%', checkDetail: 'Anonymous survey; critiques processes rather than naming individual workers.' },
      { id: 'mgmt_ret_3_c4', criterion: 'Operational Specificity', weightLabel: '20%', checkDetail: 'Proposes concrete process fixes (e.g., express `<5 item` basket lane).' }
    ],
    presentationAndPortfolioGuidance: [
      'Present the 4-quadrant Importance-Performance chart—visually isolates "Concentrate Here" fixes in seconds.',
      'Cite Parasuraman, Zeithaml & Berry’s SERVQUAL framework cleanly.'
    ],
    advancedExtension:
      'Compare SERVQUAL gaps between Weekday Evening vs. Weekend Peak shoppers.',
    reportApplicable: true,
    skillsPracticed: ['SERVQUAL Gap Analysis', 'Importance-Performance Matrix', 'Anonymous CX Research', 'Store Operations'],
    techStack: ['Google Forms', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'A SERVQUAL `Perception - Expectation` gap workbook, Importance-Performance quadrant chart, and retail CX report.',
    aiIntegrationNote: 'Use AI to verify SERVQUAL dimension definitions, then collect and calculate every gap score yourself.'
  }),

  createProject({
    id: 'mgmt_ret_4',
    title: 'Omnichannel Click-and-Collect Store Expansion & Unit Margin Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Retail Management',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Retail Strategy Case',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Rising last-mile delivery costs squeeze pure-play online retail margins, while brick-and-mortar stores suffer high fixed rent. Evaluate an MBA-level Omnichannel Buy-Online-Pickup-in-Store (BOPIS) expansion case comparing Same-Store Sales lift, store picking labor, and 3-year Store Payback across 3 city tiers.',
    fieldRelevance:
      'Prepares MBA Retail & Operations students for corporate strategy, retail expansion, and omnichannel P&L management.',
    learningOutcomes: [
      'Model a 3-year Store-Level P&L incorporating Rent, Store Staff, Inventory Carrying Cost, Online-to-Store Halo, and BOPIS picking labor.',
      'Compare Tier-1 High-Street vs. Tier-1 Mall vs. Tier-2 Neighborhood store formats.',
      'Calculate Rent-to-Revenue % guardrails (`<= 10–12%`) and Store Capital Payback Period.'
    ],
    prerequisites: ['Retail unit economics & store P&L concepts', 'NPV/Payback basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Construct a simulated specialty apparel/lifestyle retailer ("UrbanCraft Retail") testing 3 candidate store formats (`1,200 sq. ft.` Tier-2 High Street, `1,800 sq. ft.` Metro Mall, `900 sq. ft.` Dark-Store + Pickup Hub) with illustrative lease, CapEx fit-out, footfall, and BOPIS attachment assumptions.',
    safetyAndEthicsNote:
      'Simulated corporate expansion case—explicitly state illustrative lease and conversion rates vary widely by micro-market.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Map BOPIS Inventory & Fulfillment Flow',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Diagram unified inventory visibility between warehouse, store shelf, customer checkout, and 2-hour pickup SLA.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 3-Format Store P&L & Payback Model',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Project 36 months per format including fit-out CapEx, fixed rent escalations (`5%/yr`), BOPIS shipping savings, and cross-sell margin.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Stress-Test Rent-to-Sales & Footfall Drops',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Measure how a `-15%` conversion miss pushes Tier-1 Mall Rent-to-Revenue past dangerous levels while Tier-2 stays resilient.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft MBA Retail Expansion Case Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Recommend phased rollout sequence, lease negotiation guardrails, and omnichannel store-staff KPI incentives.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'BOPIS Architecture', tasksSummary: 'Map unified inventory flow and define 3 store format assumptions.' },
      { timeframe: 'Week 2–3', milestoneTitle: '36-Month Store P&L', tasksSummary: 'Build 3-format P&L, Rent-to-Sales guardrails, and payback model.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'MBA Strategy Report', tasksSummary: 'Run `-15%` stress test and finalize board expansion report.' }
    ],
    deliverables: [
      'BOPIS Store Fulfillment Process Diagram',
      '3-Format 36-Month Store P&L & Stress-Test Workbook',
      'MBA Omnichannel Retail Expansion Case Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ret_4_c1', criterion: 'Rent-to-Revenue Discipline', weightLabel: '25%', checkDetail: 'Tracks Rent-to-Revenue % and annual escalation clauses explicitly.' },
      { id: 'mgmt_ret_4_c2', criterion: 'True BOPIS Costing', weightLabel: '30%', checkDetail: 'Balances shipping savings against store-associate picking minutes and stock-sync buffer.' },
      { id: 'mgmt_ret_4_c3', criterion: 'Incentive Alignment', weightLabel: '25%', checkDetail: 'Solves store-staff resistance by crediting BOPIS sales toward store targets.' },
      { id: 'mgmt_ret_4_c4', criterion: 'Downside Stress Test', weightLabel: '20%', checkDetail: 'Models `-15%` footfall sensitivity across all 3 formats.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight store-manager incentive alignment—BOPIS fails in real retail when stores bear picking labor without getting revenue credit.',
      'Compare Store Payback Months side by side across the 3 formats.'
    ],
    advancedExtension:
      'Add a cannibalization sensitivity factor accounting for existing online orders shifting to free store pickup.',
    reportApplicable: true,
    skillsPracticed: ['Omnichannel BOPIS Strategy', 'Store Unit P&L Modeling', 'Rent-to-Sales Guardrails', 'Retail Rollout'],
    techStack: ['LibreOffice Calc', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'An MBA omnichannel BOPIS expansion model comparing 3 store formats across 36-month P&L, payback, and stress tests.',
    aiIntegrationNote: 'Use AI to brainstorm BOPIS operational edge cases (out-of-stock at pickup), then model P&L and payback yourself.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT — Operations & Supply Chain (4 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_ops_1',
    title: 'Campus Canteen Service Queue & Peak-Hour Process Flowchart Study',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Operations & Supply Chain',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Process Improvement Study',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Students often abandon campus food counters during 15-minute breaks because order payment, preparation, and pickup happen at one single bottleneck window. Map the current process, measure simulated cycle times, and redesign the workflow to cut peak wait time.',
    fieldRelevance:
      'Introduces Operations Management fundamentals—Value Stream Mapping, bottleneck identification (Theory of Constraints), cycle time vs. takt time, and Little’s Law (`L = λ · W`).',
    learningOutcomes: [
      'Draw Current-State vs. Future-State Value Stream / Swimlane flowcharts.',
      'Separate Value-Added prep time from Non-Value-Added queue wait time.',
      'Quantify peak-hour throughput gain from splitting Cashier/Token vs. Food Pickup stations.'
    ],
    prerequisites: ['Basic averages & division (`customers/minute`)', 'Flowchart basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Model a simulated 30-minute break rush (60 arriving students) using realistic step timings (Menu choice `20s`, Payment `35s`, Assembly `45s`, Handover `15s`)—or observe anonymized aggregate queue counts publicly without filming anyone.',
    safetyAndEthicsNote:
      'Never film staff or students, and never block walkways while observing; keep timings anonymized and aggregate.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Map Current-State Single-Window Flow',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Diagram every step from joining queue to receiving tray, noting cycle time (`CT`) at each station.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Identify Bottleneck & Compute Queue Backlog',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compare Arrival Rate (`2 students/min`) vs. Current Bottleneck Capacity (`~0.52 students/min`) over a 20-minute break.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design Future-State Parallel Workflow',
        toolUsed: 'Diagrams.net + LibreOffice Calc',
        instruction: 'Split QR self-order/cashier token from dual assembly lanes + fast-grab pre-packed items, recalculating peak wait time reduction.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Current-State Map & Cycle Math', tasksSummary: 'Draw current flowchart and quantify bottleneck queue buildup.' },
      { timeframe: 'Week 2', milestoneTitle: 'Future-State Redesign', tasksSummary: 'Design parallel stations, calculate new wait time, and write study.' }
    ],
    deliverables: [
      'Current vs. Future-State Process Flowcharts',
      'Cycle-Time & Bottleneck Capacity Workbook',
      'Process Improvement Study Brief'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ops_1_c1', criterion: 'Bottleneck Math Accuracy', weightLabel: '35%', checkDetail: 'Throughput is governed by the slowest station (`min(capacities)`), not sum of times.' },
      { id: 'mgmt_ops_1_c2', criterion: 'Zero-CapEx Quick Wins', weightLabel: '25%', checkDetail: 'Proposes practical layout/pre-packing fixes before expensive equipment.' },
      { id: 'mgmt_ops_1_c3', criterion: 'Diagram Clarity', weightLabel: '20%', checkDetail: 'Clear Swimlanes showing Customer, Cashier, and Kitchen roles.' },
      { id: 'mgmt_ops_1_c4', criterion: 'Privacy Respect', weightLabel: '20%', checkDetail: 'Zero photos or names of canteen workers/students.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the single-lane vs. split-station throughput numbers (`0.5/min` -> `1.8/min`) right on your comparison slide.',
      'Explain Little’s Law (`WIP = Throughput × Wait Time`) in one intuitive sentence.'
    ],
    advancedExtension:
      'Simulate 20 random arrival intervals in Python/Calc to measure variability spikes when groups of 4 friends arrive together.',
    reportApplicable: true,
    skillsPracticed: ['Bottleneck Analysis', 'Value Stream Mapping', 'Cycle Time vs. Takt Time', 'Lean Process Redesign'],
    techStack: ['Diagrams.net', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'A Current-vs.-Future canteen process flowchart and cycle-time capacity workbook cutting peak queue delays.',
    aiIntegrationNote: 'Use AI to review Little’s Law intuition, then compute bottleneck throughput per minute yourself.'
  }),

  createProject({
    id: 'mgmt_ops_2',
    title: 'ABC-XYZ Inventory Classification & EOQ Safety-Stock Model (Simulated SKUs)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Operations & Supply Chain',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Inventory & Logistics Model',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Managing 100 warehouse parts with the exact same ordering rule wastes planner time on cheap bolts while risking stockouts on high-value erratic components. Build a combined ABC (annual consumption value) × XYZ (demand variability) matrix paired with Economic Order Quantity (EOQ) and Safety Stock formulas.',
    fieldRelevance:
      'Core BBA Operations & Supply Chain inventory control toolkit used across manufacturing, FMCG, and e-commerce fulfillment.',
    learningOutcomes: [
      'Classify 40 simulated warehouse SKUs into a 9-cell ABC × XYZ policy matrix.',
      'Calculate Economic Order Quantity (`EOQ = sqrt(2DS/H)`) balancing ordering vs. holding cost.',
      'Compute statistical Safety Stock (`Z × sqrt(LT·σ_D² + D²·σ_LT²)`) accounting for both demand and supplier lead-time variability.'
    ],
    prerequisites: ['Square root & standard deviation in spreadsheets', 'Basic inventory terms'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 40 simulated spare-part/FMCG SKUs with 12-month historical demand columns (so `STDEV.S` measures real `X/Y/Z` CV variability), unit cost, ordering cost (`₹600/PO`), holding % (`22%/yr`), and supplier lead time mean + std dev.',
    safetyAndEthicsNote:
      'Simulated warehouse SKU data only; state assumed service levels (`98%` for AX vs. `90%` for CZ) transparently.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compute ABC Value & XYZ Variability Tiers',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Rank SKUs by `Annual Units × Unit Cost` (`A <= 80%`, `B <= 95%`, `C <= 100%`) and by Coefficient of Variation `CV = σ/μ` (`X <= 0.25`, `Y <= 0.50`, `Z > 0.50`).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement EOQ & Variability-Aware Safety Stock',
        toolUsed: 'LibreOffice Calc (`SQRT`, `NORM.S.INV`)',
        instruction: 'Assign service-level Z-scores by ABC×XYZ segment, calculate EOQ, Safety Stock, and Reorder Point for all 40 SKUs.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build 3×3 Policy Matrix & Cost Comparison',
        toolUsed: 'LibreOffice Calc + Google Docs',
        instruction: 'Compare total holding + ordering cost under your ABC×XYZ policy vs. a naive uniform "30 days stock for everything" rule.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '40-SKU 12-Month Demand Table', tasksSummary: 'Build simulated demand history and ABC/XYZ classification.' },
      { timeframe: 'Week 2', milestoneTitle: 'EOQ & Safety Stock Engine', tasksSummary: 'Compute Z-score safety stock, EOQ, and Reorder Points.' },
      { timeframe: 'Week 3', milestoneTitle: 'Policy Matrix & Cost Report', tasksSummary: 'Compare uniform vs. differentiated cost and draft Ops report.' }
    ],
    deliverables: [
      '40-SKU ABC-XYZ & EOQ Safety-Stock Workbook',
      '3×3 Differentiated Inventory Policy Table',
      'Inventory Optimization Analysis Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ops_2_c1', criterion: '9-Cell ABC×XYZ Logic', weightLabel: '30%', checkDetail: 'Combines both value share (`ABC`) and demand stability (`CV` -> `XYZ`).' },
      { id: 'mgmt_ops_2_c2', criterion: 'Lead-Time Variability', weightLabel: '25%', checkDetail: 'Safety stock formula incorporates supplier lead-time uncertainty, not demand noise alone.' },
      { id: 'mgmt_ops_2_c3', criterion: 'Uniform-Rule Benchmark', weightLabel: '25%', checkDetail: 'Quantifies working-capital savings over a flat 30-day buffer rule.' },
      { id: 'mgmt_ops_2_c4', criterion: 'Clean Formula Structure', weightLabel: '20%', checkDetail: 'EOQ and `NORM.S.INV` update dynamically when service level or holding % changes.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the `AZ` quadrant (high value + erratic demand)—requires tight planner review or vendor consignment rather than blind safety-stock hoarding.',
      'Show your total inventory-cash reduction % vs. uniform 30-day stock.'
    ],
    advancedExtension:
      'Simulate 52 weeks of stochastic demand on 3 sample SKUs to verify your 98% cycle-service level holds empirically.',
    reportApplicable: true,
    skillsPracticed: ['ABC-XYZ Segmentation', 'EOQ Optimization', 'Safety Stock Statistics', 'Service-Level Policies'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs'],
    expectedOutput: 'A 40-SKU ABC-XYZ & EOQ safety-stock workbook quantifying inventory cash savings vs. uniform buffering.',
    aiIntegrationNote: 'Use AI to check combined demand + lead-time safety stock variance formula, then test edge cases in Calc.'
  }),

  createProject({
    id: 'mgmt_ops_3',
    title: 'Last-Mile Delivery Route Consolidation & Logistics Cost Analysis',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Operations & Supply Chain',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Logistics Efficiency Analysis',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Dispatching small vans on unclustered first-come-first-served routes inflates fuel cost, driver overtime, and late-delivery penalties. Model a simulated 25-stop regional hub delivery network comparing ad-hoc dispatch vs. clustered Milk-Run / Clarke-Wright savings routing.',
    fieldRelevance:
      'Applies Logistics & Distribution Management—vehicle fill rate, distance-per-drop, fuel cost/unit, and time-window trade-offs.',
    learningOutcomes: [
      'Build a symmetric Euclidean/road-factor distance matrix across a central depot and 25 simulated drop points.',
      'Compare naive radial routing vs. zone-clustered / nearest-neighbor + 2-opt consolidated milk-runs.',
      'Quantify savings in total km, vehicle count, fill-rate %, and logistics cost per kg.'
    ],
    prerequisites: ['Basic coordinate distance math', 'Python or spreadsheet optimization'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 25 fictional retail drop nodes on a `40 km × 40 km` city grid (`x, y` coordinates, order weight `30–180 kg`, van capacity `1,000 kg`, road-circuity factor `1.3x`)—zero real customer addresses.',
    safetyAndEthicsNote:
      'Synthetic grid coordinates only; include realistic driver shift time limits and unload time (`12 mins/stop`) so routes stay humanly feasible.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create 25-Node Synthetic Delivery Grid',
        toolUsed: 'Python / Google Colab (or LibreOffice Calc)',
        instruction: 'Define Depot `(20, 20)` and 25 customer drops with synthetic kg payloads and calculate total daily demand.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Simulate Naive Unclustered Dispatch',
        toolUsed: 'Python / Google Colab',
        instruction: 'Assign stops strictly in order-arrival sequence until van reaches `1,000 kg` or `8-hr` shift cap; record total km and vans used.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Implement Consolidated Sector Routing + 2-Opt',
        toolUsed: 'Python / Google Colab',
        instruction: 'Cluster drops by angular/geographic zone and run simple nearest-neighbor + 2-opt crossing removal, ensuring capacity & shift constraints hold.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Plot Before/After Routes & Cost Brief',
        toolUsed: 'Python + Google Docs',
        instruction: 'Plot both route maps side by side and calculate monthly INR diesel/vehicle savings and CO₂ reduction.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: '25-Node Grid & Constraints', tasksSummary: 'Build distance matrix, capacity, and shift-hour constraints.' },
      { timeframe: 'Week 2', milestoneTitle: 'Baseline vs. Consolidated Solver', tasksSummary: 'Code arrival-order baseline vs. sector + 2-opt routing.' },
      { timeframe: 'Week 3', milestoneTitle: 'Route Maps & Logistics Brief', tasksSummary: 'Compute cost/kg savings and document operational limits.' }
    ],
    deliverables: [
      'Python / Spreadsheet Routing & Cost Workbook',
      'Before vs. After 2D Route Map Plots',
      'Last-Mile Logistics Efficiency Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ops_3_c1', criterion: 'Feasible Shift & Weight Caps', weightLabel: '30%', checkDetail: 'Every route respects both `1,000 kg` payload and `8-hr` driver shift time.' },
      { id: 'mgmt_ops_3_c2', criterion: 'Realistic Road Circuity', weightLabel: '20%', checkDetail: 'Applies road factor (`~1.25–1.35x`) rather than impossible straight-line crow-flies km.' },
      { id: 'mgmt_ops_3_c3', criterion: 'Cost-per-kg Reduction', weightLabel: '30%', checkDetail: 'Quantifies km saved, vehicle utilization %, and rupee cost per kg delivered.' },
      { id: 'mgmt_ops_3_c4', criterion: 'Clear Route Visuals', weightLabel: '20%', checkDetail: 'Side-by-side plots make crossing elimination immediately clear.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the uncrossed Before/After route plots—logistics recruiters immediately grasp spatial consolidation.',
      'Mention driver unload time and shift caps to show real-world operational grounding.'
    ],
    advancedExtension:
      'Add morning-only delivery time-window constraints for 5 priority stops and measure cost of strict windows.',
    reportApplicable: true,
    skillsPracticed: ['Last-Mile Route Consolidation', 'Capacity & Shift Constraints', 'Cost-per-kg Modeling', 'Python Visualization'],
    techStack: ['Python / Google Colab', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'A 25-stop delivery routing model comparing ad-hoc dispatch vs. consolidated milk-runs with cost/kg metrics.',
    aiIntegrationNote: 'Use AI to review 2-opt edge-swap logic, then verify every route’s weight and shift-hour sum directly.'
  }),

  createProject({
    id: 'mgmt_ops_4',
    title: 'Supply Chain Disruption Resilience & Dual-Sourcing Strategy Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Operations & Supply Chain',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Operations Strategy Case',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Single-sourcing a critical component from the cheapest supplier minimizes unit purchase price in calm quarters—yet a 3-week port or factory disruption halts entire assembly lines. Evaluate an MBA-level Risk-Adjusted Total Landed Cost model comparing Single-Source vs. 80/20 Dual-Source vs. Nearshore Buffer strategies.',
    fieldRelevance:
      'Strategic Supply Chain Risk Management & Procurement case directly aligned with post-2020 global operations leadership.',
    learningOutcomes: [
      'Compute Total Landed Cost (unit price + freight + duties + working-capital transit inventory + quality rework).',
      'Model expected annual disruption cost (`Probability × Duration × Lost Contribution Margin/Day`) using scenario simulation.',
      'Determine the exact unit-price premium where paying an 80/20 backup supplier becomes NPV-positive.'
    ],
    prerequisites: ['Supply chain landed-cost concepts', 'Expected value & Excel/Python simulation'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Simulate a mid-size appliance manufacturer sourcing a critical PCB assembly (`120,000 units/yr`, `₹18L/day` lost factory contribution during line stoppage) comparing: Option A (100% low-cost overseas supplier), Option B (80% overseas + 20% pre-qualified domestic supplier at +12% unit price), and Option C (100% overseas + 3 weeks strategic safety stock).',
    safetyAndEthicsNote:
      'Simulated procurement case study—frame geopolitical/weather disruption probabilities transparently as illustrative stress-test bands.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Map End-to-End Supply Risk Nodes',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Diagram Tier-1/Tier-2 dependencies, ocean/port chokepoints, and Time-to-Recover (`TTR`) vs. Time-to-Survive (`TTS`).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Total Landed Cost Workbook',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compare Option A, B, and C across FOB price, freight, customs duty, transit pipeline capital, and warehousing cost.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Simulate Disruption Scenarios',
        toolUsed: 'Python / Google Colab (or Calc Data Table)',
        instruction: 'Test 0-day, 14-day, and 35-day disruption events across disruption probabilities (`2%` to `15%/yr`) to chart Expected Total Annual Cost.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write MBA Procurement Strategy Case',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Recommend an actionable 80/20 active-backup strategy including minimum quarterly volume commitments to keep the second supplier warm.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'TTR/TTS Risk Map', tasksSummary: 'Diagram supply chokepoints and Total Landed Cost baseline.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Disruption Stress Simulation', tasksSummary: 'Compare Options A, B, and C across disruption duration & probability.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'MBA Strategy Report', tasksSummary: 'Finalize board procurement recommendation and contract clauses.' }
    ],
    deliverables: [
      'TTR vs. TTS Supply Risk Map',
      'Total Landed Cost & Disruption Breakeven Workbook',
      'MBA Supply Chain Resilience Strategy Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ops_4_c1', criterion: 'Total Landed Cost Completeness', weightLabel: '25%', checkDetail: 'Includes freight, duties, and in-transit working capital—not FOB unit price alone.' },
      { id: 'mgmt_ops_4_c2', criterion: 'TTR vs. TTS Framing', weightLabel: '25%', checkDetail: 'Quantifies how long buffer stock survives (`TTS`) vs. supplier recovery (`TTR`).' },
      { id: 'mgmt_ops_4_c3', criterion: 'Warm-Backup Realism', weightLabel: '25%', checkDetail: 'Explains why an 80/20 split keeps tooling active vs. a cold paper-only backup.' },
      { id: 'mgmt_ops_4_c4', criterion: 'Probability Breakeven', weightLabel: '25%', checkDetail: 'Identifies exact disruption probability where dual-sourcing beats single-sourcing.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the "Cold Backup Myth": a backup vendor with zero current orders still needs 8–12 weeks to ramp during a crisis.',
      'Show the Crossover Chart plotting Expected Annual Cost vs. Disruption Probability.'
    ],
    advancedExtension:
      'Run a 1,000-year Monte Carlo simulation in Google Colab comparing Value-at-Risk (95th percentile worst-year cost) across Options A, B, and C.',
    reportApplicable: true,
    skillsPracticed: ['Total Landed Cost', 'Dual-Sourcing Strategy', 'TTR vs. TTS Risk Modeling', 'Monte Carlo Stress Testing'],
    techStack: ['LibreOffice Calc', 'Python / Google Colab', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'A Total Landed Cost and disruption-breakeven study comparing single-source, 80/20 dual-source, and strategic buffer options.',
    aiIntegrationNote: 'Use AI to review TTR/TTS supply-resilience terminology, then calculate every landed-cost and breakeven point yourself.'
  }),

  // ===========================================================================
  // STREAM 4: BUSINESS & MANAGEMENT — Entrepreneurship & New Ventures (2 projects)
  // ===========================================================================
  createProject({
    id: 'mgmt_ent_1',
    title: 'Local Venture Customer Discovery, Unit Costing & Lean Business Model Prototype',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Entrepreneurship & New Ventures',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Venture Discovery & Unit Economics Case',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Guides BBA Entrepreneurship and undergraduate startup builders to test a practical local venture idea rigorously before spending money—strictly separating validated customer interview evidence from founder guesses, modeling true unit costs/revenues, and assessing startup risks.',
    problemStatement:
      'Student startup ideas often fail because founders fall in love with a solution without proving customers actually pay for it or checking whether delivery costs erase unit profit. Design and test a Lean Business Model for a small campus/neighborhood venture (e.g., Hostel Laundry Pickup or Shared Textbook Rental) backed by structured customer discovery, transparent cost/revenue math, and an Evidence-vs.-Assumptions log.',
    fieldRelevance:
      'Teaches authentic venture validation (Lean Canvas, Mom-Test neutral interviews, contribution margin, and startup risk matrices) expected in BBA Entrepreneurship and college incubators.',
    targetUsers: [
      'Undergraduate entrepreneurship students validating a campus or local service idea safely',
      'Incubator mentors evaluating customer-discovery rigor and unit-economic discipline'
    ],
    objectives: [
      'Separate every claim in your venture pitch into "Observed Evidence" vs. "Unvalidated Assumption"',
      'Conduct 10 optional, anonymous, non-leading problem-discovery conversations with consenting peers',
      'Model honest per-unit Cost, Selling Price, Gross Margin, Monthly Fixed Overhead, and Break-Even Volume',
      'Identify the top 4 venture risks and define low-cost pre-launch validation experiments'
    ],
    requirements: [
      'Spreadsheet workbook (LibreOffice Calc / Google Sheets) for unit costing & break-even',
      'Lean Canvas & Evidence-vs.-Assumption Register in Google Docs / Diagrams.net',
      'Strictly non-leading interviews—zero friend/family flattery questions ("Would you buy my app?")'
    ],
    scopeBoundary: {
      inScope: [
        'Lean Canvas + Problem/Solution fit validation via 10 anonymous peer problem interviews',
        'Per-unit BOM/labor costing, monthly fixed costs, break-even volume, and 4-risk mitigation table',
        'Clear label distinguishing real interview counts from hypothetical pricing assumptions'
      ],
      outOfScope: [
        'Taking real customer money, incorporating a legal entity, raising debt/loans, or fabricating survey numbers',
        '5-year hockey-stick valuation projections unsupported by unit math'
      ]
    },
    learningOutcomes: [
      'Apply non-leading problem-discovery interviewing ("Tell me about the last time you struggled with...").',
      'Build an explicit Evidence vs. Assumptions Register so wishful guesses are never disguised as facts.',
      'Calculate unit contribution margin, fixed-cost break-even, and realistic startup cash needed.'
    ],
    prerequisites: ['Basic arithmetic & profit-margin concepts', 'Willingness to talk neutrally with potential users'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Conduct 10 short anonymous problem interviews (or use clearly labeled illustrative interview notes if conducting as a solo desk simulation) plus real local price quotes for packaging/delivery inputs.',
    safetyAndEthicsNote:
      'Educational venture planning only—never collect deposits/real payments without business registration, never borrow personal money based on untested assumptions, and keep interviewee notes anonymous.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draft Lean Canvas & Tag Every Box as an Assumption',
        toolUsed: 'Diagrams.net / Google Docs',
        instruction: 'Complete a 1-page Lean Canvas and tag every box (`Problem`, `Customer`, `Revenue`, `Cost`) as `[ASSUMPTION - UNTESTED]` initially.',
        whyItMatters: 'Prevents treating a founder’s hypothesis as proven fact on Day 1.',
        howToComplete: 'Write down your top 3 riskiest assumptions (e.g., "Students will pay ₹60/kg for 24-hr pickup") that would kill the venture if false.',
        expectedOutput: 'Tagged Lean Canvas + Top-3 Risky Assumptions list.',
        howToVerify: 'Verify at least 3 claims are phrased as testable yes/no hypotheses.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Run Neutral Problem Interviews & Log Evidence',
        toolUsed: 'Google Docs (Anonymous Tally)',
        instruction: 'Ask 10 consenting peers about past behavior ("How did you handle this last week?" "What did it cost?") without pitching your idea first.',
        whyItMatters: 'Asking "Would you use this?" yields polite lies; asking about past actions uncovers real pain and current spend.',
        howToComplete: 'Record anonymized findings in an Evidence-vs.-Assumptions table, updating each claim to `Confirmed`, `Refuted`, or `Still Unproven`.',
        expectedOutput: '10-interview Anonymous Discovery Log + updated Evidence Register.',
        howToVerify: 'Ensure zero leading pitch questions appear in your interview guide.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Honest Unit Costing & Break-Even Sheet',
        toolUsed: 'LibreOffice Calc / Google Sheets',
        instruction: 'List every direct cost (materials, delivery fuel/rider, packaging, payment fee), fixed monthly cost, contribution margin, and break-even customers/month.',
        whyItMatters: 'Revenue growth accelerates bankruptcy if each order loses money after delivery and rework.',
        howToComplete: 'Include an explicit founder-labor or part-time helper cost so unit economics do not rely on unpriced free labor forever.',
        expectedOutput: 'Dynamic Unit Costing, Contribution Margin & Break-Even Workbook.',
        howToVerify: 'Verify `Break-Even Units = Fixed Costs / (Unit Price - Variable Cost)` dynamically updates when unit price drops 15%.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Risk Matrix & Low-Cost Validation Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Document operational/demand/pricing risks, design a zero-code weekend concierge test plan, and clearly separate observed evidence from financial estimates.',
        whyItMatters: 'Shows entrepreneurial discipline: testing demand cheaply before locking into leases or inventory.',
        howToComplete: 'Compile Executive Summary, Evidence vs. Assumptions table, Unit Economics chart, and Risk Matrix.',
        expectedOutput: 'Complete Venture Discovery & Unit Economics Report.',
        howToVerify: 'Confirm every chart clearly labels whether inputs came from observed interviews or illustrative quotes.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Lean Canvas & Interview Guide',
        tasksSummary: 'Tag risky assumptions and draft neutral problem-discovery script.',
        expectedOutput: 'Tagged Lean Canvas + non-leading interview guide.',
        verificationCheck: 'Zero "Would you buy my product?" questions.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Discovery Evidence & Unit Costing',
        tasksSummary: 'Log 10 interviews in Evidence Register and build unit economics + break-even workbook.',
        expectedOutput: 'Evidence Register + Unit Costing & Break-Even Sheet.',
        verificationCheck: 'Direct costs include delivery, packaging, and realistic labor.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Risk Matrix & Venture Report',
        tasksSummary: 'Complete Risk Register, concierge test plan, and final report.',
        expectedOutput: 'Complete Venture Discovery & Unit Economics Report.',
        verificationCheck: 'Assumptions and observed evidence remain clearly separated throughout.'
      }
    ],
    testingAndVerification: [
      'Assumption audit: Every number in the workbook links to either an interview/quote source or an `[ASSUMPTION]` tag.',
      'Price-drop stress check: Test a 15% lower willingness-to-pay to verify whether contribution margin stays positive.',
      'Anonymity verification: Confirm zero interviewee names, phone numbers, or personal details appear in deliverables.'
    ],
    commonMistakes: [
      'Asking friends "Is this a cool idea?" and recording "100% customer validation."',
      'Forgetting delivery/packaging/return waste in unit costs.',
      'Mixing proven facts with unverified financial guesses in the same summary paragraph.'
    ],
    limitations: [
      'Early discovery sample (10 peers) and stated willingness-to-pay still require real paid pilot validation before full launch.',
      'Local vendor quotes may vary by season and volume.'
    ],
    deliverables: [
      'Tagged Lean Canvas + Evidence vs. Assumptions Register',
      'Unit Costing, Contribution Margin & Break-Even Workbook',
      'Venture Risk Matrix & Concierge Validation Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ent_1_c1', criterion: 'Evidence vs. Assumptions Separation', weightLabel: '30%', checkDetail: 'Clearly separates verified interview/quote facts from untested founder guesses.' },
      { id: 'mgmt_ent_1_c2', criterion: 'Neutral Discovery Quality', weightLabel: '25%', checkDetail: 'Interview guide examines past customer behavior without leading pitches.' },
      { id: 'mgmt_ent_1_c3', criterion: 'Unit Costing Realism', weightLabel: '25%', checkDetail: 'Includes packaging, delivery, wastage, and realistic labor in per-unit cost.' },
      { id: 'mgmt_ent_1_c4', criterion: 'Risk & Test Plan', weightLabel: '20%', checkDetail: 'Proposes a cheap, safe validation test before committing fixed capital.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your "Evidence vs. Assumptions" table on Slide 2—startup mentors immediately respect intellectual honesty.',
      'Walk through one assumption that changed after talking to peers.'
    ],
    advancedExtension:
      'Add a 6-month Cash Burn & Minimum Working Capital Buffer tab tracking weekly cash in vs. supplier payments.',
    reportApplicable: true,
    skillsPracticed: ['Customer Discovery', 'Evidence vs. Assumptions', 'Unit Economics', 'Startup Risk Analysis'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Google Docs', 'Diagrams.net'],
    expectedOutput: 'An evidence-tagged Lean Canvas, unit costing & break-even workbook, and venture risk validation report.',
    aiIntegrationNote: 'Use AI to critique your interview questions for leading bias, never to invent fake customer interview quotes.'
  }),

  createProject({
    id: 'mgmt_ent_2',
    title: 'Venture Market-Entry, Working-Capital Runway & Risk-Adjusted Unit Economics Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Entrepreneurship & New Ventures',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Venture Viability & Capital Allocation Case',
    estimatedDuration: '4–5 Weeks',
    projectOverview:
      'An MBA-level New Venture Feasibility & Capital Allocation case designed for founders and venture analysts evaluating an early-stage B2B or D2C launch. Rather than writing an optimistic pitch deck, you build a testable 18-month cash-runway model, separate TAM/SAM/SOM evidence from assumptions, stress-test CAC payback and working capital, and define quantitative Go/Pivot/Kill stage gates.',
    problemStatement:
      'Early-stage ventures frequently raise or burn seed capital while scaling unprofitable channels—misreading vanity Gross Merchandise Value (GMV), underestimating B2B receivable lag, and ignoring CAC inflation after early adopters saturate. Build a rigorous MBA market-entry, 18-month working-capital runway, and risk-adjusted unit-economics case for a new venture concept.',
    fieldRelevance:
      'Mirrors Venture Capital investment memos and corporate new-venture stage-gate reviews—requiring analytical discipline across cohort LTV/CAC, cash conversion, downside sensitivity, and milestone-based capital efficiency.',
    targetUsers: [
      'MBA Entrepreneurship / Strategy students building an investor-grade feasibility study',
      'Incubator boards or seed-investment committees evaluating venture viability and risk controls'
    ],
    objectives: [
      'Construct a bottom-up SOM market sizing grounded in verifiable public counts—strictly separating evidence from assumptions',
      'Model 18-month Unit Economics (CM1, CM2 after fulfillment/ads, CAC Payback Months, and LTV/CAC)',
      'Quantify working-capital cash trough under Slow Adoption (-25% demand, +20% CAC) and Receivable Lag stress scenarios',
      'Establish explicit Stage-Gate Go / Pivot / Stop thresholds tied to observed pilot KPIs'
    ],
    requirements: [
      'Multi-tab financial model (Assumptions & Evidence Registry, Cohort Unit Economics, 18-Month Monthly Cash Runway, 2-Way Sensitivity Table)',
      'Public industry/census sources for bottom-up market sizing (e.g., data.gov.in, MSME reports)',
      'Board-ready Venture Feasibility Memo with clear Go/Pivot/Kill triggers'
    ],
    scopeBoundary: {
      inScope: [
        'Bottom-up market sizing + 24-point Evidence vs. Assumptions Audit Table',
        'CM1/CM2 unit economics, CAC payback, 18-month cash-runway model, and Bear/Base/Bull sensitivity matrix',
        'Pre-mortem risk register and capital-efficient Phase-1 pilot triggers'
      ],
      outOfScope: [
        'Fabricated traction metrics, unverified top-down "1% of $100B market" claims, or securities-solicitation advice',
        'Multi-year IPO valuation multiples'
      ]
    },
    learningOutcomes: [
      'Build bottom-up market sizing instead of flawed top-down percentage claims.',
      'Distinguish CM1 (Product Margin) from CM2 (Margin after shipping, payment fees, returns, and marketing).',
      'Model cash-runway impact of inventory lead times and B2B receivable lags.',
      'Design objective Stage-Gate decision rules to limit downside capital loss.'
    ],
    prerequisites: ['Corporate finance & working capital fundamentals', 'Intermediate Excel/Calc scenario modeling'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Ground customer/business-count baselines in public datasets (`data.gov.in`, RBI/MSME public statistics, or listed peer filings for gross-margin benchmarks) while tagging every venture-specific conversion, CAC, and churn input explicitly as `[ASSUMPTION]`.',
    safetyAndEthicsNote:
      'Academic venture feasibility case only—never use simulated projections to solicit real outside investors without audited disclosures.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Bottom-Up Market Sizing & Evidence vs. Assumptions Ledger',
        toolUsed: 'Open Gov Data (`data.gov.in`) + LibreOffice Calc',
        instruction: 'Build a bottom-up TAM -> SAM -> reachable 18-month SOM model from verifiable public counts, plus a numbered ledger marking every input `[FACT - CITED]` vs. `[ASSUMPTION]`.',
        whyItMatters: 'Top-down "1% of India" claims signal weak analytical rigor; bottom-up sizing forces concrete channel math.',
        howToComplete: 'Cite exact public counts (e.g., target SMEs or campus clinics in 2 launch cities), realistic contact reach, and assumed pilot conversion.',
        expectedOutput: 'Bottom-up Market Sizing sheet + Evidence vs. Assumptions Ledger.',
        howToVerify: 'Verify every `[FACT]` cell has an exact source URL/year and every unverified rate is tagged `[ASSUMPTION]`.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model CM1, CM2, CAC Payback & 18-Month Cash Runway',
        toolUsed: 'LibreOffice Calc / Google Sheets',
        instruction: 'Separate CM1 (Revenue - COGS) from CM2 (CM1 - fulfillment - returns - acquisition cost), then project 18 monthly cash flows including inventory & receivable lags.',
        whyItMatters: 'Profitable unit economics on paper still trigger insolvency if inventory must be paid upfront while clients pay 45 days later.',
        howToComplete: 'Build linked Monthly Cohort, P&L, Working Capital, and Cash Balance tabs showing exact Month-by-Month runway.',
        expectedOutput: 'Integrated 18-Month Venture Cash & Cohort Economics Workbook.',
        howToVerify: 'Confirm Month 18 Ending Cash strictly equals `Opening Capital + Cumulative Net Cash Flow`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Bear/Base/Bull Sensitivity & CAC Inflation Stress Test',
        toolUsed: 'LibreOffice Calc (Data Table / Scenario Matrix)',
        instruction: 'Test how `+25% CAC`, `-20% repeat retention`, and `+30 day receivable delay` shift peak capital required and CAC payback months.',
        whyItMatters: 'Reveals which 2 assumptions actually drive survival risk before real money is committed.',
        howToComplete: 'Build a 2-variable sensitivity table (Retention % vs. CAC ₹) highlighting capital-efficient vs. cash-burn zones.',
        expectedOutput: '2-Way Sensitivity Matrix + Cash Trough Comparison Chart.',
        howToVerify: 'Verify Bear scenario accurately increases peak funding need and stretches CAC payback months.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft Venture Feasibility Memo & Stage-Gate Triggers',
        toolUsed: 'Google Docs + Zotero',
        instruction: 'Write an MBA-grade Venture Decision Memo defining top 5 failure modes (Pre-Mortem), risk mitigations, and exact Phase-1 Go/Pivot/Kill metrics.',
        whyItMatters: 'Great venture leaders define upfront what evidence triggers a pivot rather than escalating commitment blindly.',
        howToComplete: 'Include quantitative Phase-1 gates (e.g., `If pilot 60-day repeat < 18% or CM2 < ₹0 after Month 3 -> Pivot pricing/segment`).',
        expectedOutput: 'MBA Venture Viability Memo + Pre-Mortem Risk Matrix.',
        howToVerify: 'Ensure every recommendation ties directly to sensitivity numbers and cited evidence.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Bottom-Up Sizing & Evidence Ledger',
        tasksSummary: 'Verify public market counts and construct Evidence vs. Assumptions table.',
        expectedOutput: 'Bottom-up SOM sheet + tagged assumptions register.',
        verificationCheck: 'Zero fabricated statistics or unsupported top-down claims.'
      },
      {
        timeframe: 'Week 2–3',
        milestoneTitle: '18-Month Runway, CM1/CM2 & Working Capital',
        tasksSummary: 'Build integrated cohort economics and monthly cash-flow model.',
        expectedOutput: 'Linked 18-month financial workbook reconciling P&L and cash.',
        verificationCheck: 'Cash balance reconciles to the rupee across inventory/receivable delays.'
      },
      {
        timeframe: 'Week 4–5',
        milestoneTitle: 'Sensitivity Stress Test & Stage-Gate Memo',
        tasksSummary: 'Run Bear/Base/Bull sensitivity, Pre-Mortem risks, and Go/Pivot/Kill memo.',
        expectedOutput: 'Complete MBA Venture Viability Report & Sensitivity Deck.',
        verificationCheck: 'Stage-gate thresholds tie explicitly to sensitivity break-even points.'
      }
    ],
    testingAndVerification: [
      'Cash vs. P&L reconciliation: Verify cumulative net cash reflects CapEx, inventory build, and receivable lag accurately.',
      'Unit margin sanity check: Confirm CM2 accounts for shipping, gateway fees, return loss, and customer acquisition cost.',
      'Downside resilience test: Verify Bear case (`-25%` demand, `+20%` CAC) does not hide silent negative cash balances.'
    ],
    commonMistakes: [
      'Calling CM1 ("Selling Price minus Product Cost") true unit profitability while ignoring shipping, returns, and CAC.',
      'Using top-down "1% of a giant industry" estimates instead of bottom-up customer reach math.',
      'Omitting explicit pivot/kill triggers when early pilot assumptions fail.'
    ],
    limitations: [
      'Pre-launch venture projections remain sensitive to real-world CAC inflation and churn once marketing scales beyond early adopters.',
      'Simulated pricing/retention rates must be verified through live Phase-1 customer transactions.'
    ],
    deliverables: [
      'Bottom-Up Sizing & Evidence-vs.-Assumptions Audit Workbook',
      '18-Month CM1/CM2, Working-Capital Runway & 2-Way Sensitivity Model',
      'MBA Venture Feasibility Memo with Pre-Mortem Risks & Go/Pivot/Kill Gates'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ent_2_c1', criterion: 'Evidence vs. Assumptions Rigor', weightLabel: '25%', checkDetail: 'Clearly separates verified public market data from venture assumptions.' },
      { id: 'mgmt_ent_2_c2', criterion: 'CM1/CM2 & Working Capital', weightLabel: '30%', checkDetail: 'Correctly separates CM1 from post-fulfillment/CAC CM2 and models cash lag.' },
      { id: 'mgmt_ent_2_c3', criterion: 'Sensitivity & Runway Stress Test', weightLabel: '25%', checkDetail: 'Quantifies peak cash trough under Bear demand & CAC inflation.' },
      { id: 'mgmt_ent_2_c4', criterion: 'Stage-Gate Risk Governance', weightLabel: '20%', checkDetail: 'Defines concrete numeric Go/Pivot/Kill triggers to cap downside loss.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with your Evidence vs. Assumptions table and CM1 -> CM2 waterfall—venture partners evaluate analytical honesty in the first 60 seconds.',
      'Show the Bear-case Cash Trough chart alongside your Phase-1 pilot Go/Pivot/Kill gates.'
    ],
    advancedExtension:
      'Compare Bootstrapped Growth vs. Seed-Funded Growth dilution and runway trade-offs across two hiring timelines.',
    reportApplicable: true,
    skillsPracticed: ['Bottom-Up Market Sizing', 'CM1/CM2 Unit Economics', 'Cash Runway Modeling', 'Stage-Gate Venture Risk'],
    techStack: ['LibreOffice Calc / Google Sheets', 'data.gov.in', 'Google Docs', 'Zotero'],
    expectedOutput: 'An MBA-level venture feasibility workbook (bottom-up SOM, CM1/CM2, 18-month cash runway, sensitivity) and Stage-Gate Decision Memo.',
    aiIntegrationNote: 'Use AI to challenge blind spots in your Pre-Mortem risk list, never to fabricate market stats or conversion assumptions.'
  })
];
