import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BCOM_SEMESTERS_4_TO_6: DegreeSemesterEntry[] = [
  {
    semesterNumber: 4,
    semesterLabel: 'Semester 4',
    subtitle: 'Ratio Analysis, Monthly Closing MIS, Retail Margins, Practical Audit Papers, Tableau Finance & AI Variance Checks',
    modules: [
      buildCompactCourse({
        id: 'bcom_s4_fin_ratios',
        title: 'Financial Statement Analysis & Commercial Ratios',
        category: 'Financial Analysis',
        description: 'Interpret Balance Sheets, Cash Conversion Cycles, DuPont ROE, and working capital health for real Indian companies.',
        iconName: 'TrendingUp',
        tools: ['Excel Financial Model', 'Listed Annual Reports'],
        whereUsed: ['Equity Research', 'Corporate Credit Teams', 'Commercial Banking'],
        englishChannel: 'Corporate Finance Institute / Accounting Stuff',
        hindiChannel: 'Rachana Ranade / Accounting Masterclass',
        searchTopic: 'Financial Statement Analysis Ratios DuPont Working Capital BCom',
        lessonIds: ['bcom_s4_fr1', 'bcom_s4_fr2', 'bcom_s4_fr3'],
        lessonTitles: [
          'Liquidity & Solvency Diagnostics (Current Ratio, Quick Ratio, Debt-to-Equity)',
          'Working Capital Velocity: Inventory Days, Receivable Days & Cash Conversion Cycle',
          'DuPont ROE Decomposition & Peer Benchmarking Case Study'
        ],
        summaries: [
          'Measure short-term bill-paying ability vs long-term leverage risk from audited Balance Sheets.',
          'Calculate how many days cash stays locked in inventory and customer credit before returning.',
          'Break Return on Equity into Net Margin, Asset Turnover, and Financial Leverage to spot quality growth.'
        ],
        concepts: [
          'A company can look profitable on paper yet run out of cash to pay salaries if Receivables explode—Liquidity & Solvency ratios reveal hidden stress early.',
          'Cash Conversion Cycle (CCC = DIO + DSO - DPO) tells whether a business needs constant bank overdrafts or runs on negative working capital like DMart.',
          'DuPont analysis stops analysts from blindly praising high ROE when it is actually driven by risky excessive debt rather than operational margin.'
        ],
        whyImportant: 'Essential for credit analyst, commercial banker, and financial analyst roles evaluating company health.',
        codeOrFormula: [
          'Quick_Ratio = (Current_Assets - Inventory - Prepaid) / Current_Liabilities\nInterest_Coverage = EBIT / Interest_Expense',
          'CCC = DIO + DSO - DPO\nDSO = (Avg_Receivables / Credit_Sales) * 365',
          'DuPont_ROE = (Net_Profit / Sales) * (Sales / Avg_Assets) * (Avg_Assets / Avg_Equity)'
        ],
        keyTerms: [
          ['Quick Ratio', 'Strict short-term liquidity excluding slow-moving inventory.'],
          ['Cash Conversion Cycle', 'Net days cash remains tied up between paying suppliers and collecting from buyers.'],
          ['Interest Coverage', 'How many times operating profit covers annual debt interest obligations.'],
          ['DuPont ROE', 'Three-driver breakdown separating profitability, efficiency, and leverage.']
        ],
        branches: [
          ['Liquidity & Debt', ['Current vs Quick', 'Debt/Equity', 'Interest Coverage']],
          ['Working Capital', ['Inventory Days', 'Debtor Days', 'Payable Days']],
          ['Profitability', ['EBITDA Margin', 'ROCE vs ROE', 'DuPont 3-Step']],
          ['Red Flags', ['Rising DSO', 'Negative OCF', 'Debt-Driven ROE']]
        ],
        realLife: [
          'Rejecting a ₹50L credit limit because a distributor has 140 Debtor Days despite growing sales.',
          'Comparing two FMCG rivals via DuPont to find one earns ROE via faster shelf turnover rather than debt.',
          'Checking Interest Coverage < 1.5x before recommending corporate bond exposure.'
        ],
        mistakes: [
          'Assuming a Current Ratio of 4.0 is always healthy when 80% is unsellable dead stock.',
          'Comparing capital-heavy steel firms against asset-light IT firms using raw asset turnover.'
        ],
        practicalGoals: [
          'Compute Liquidity & Solvency scorecard for two listed companies in Excel.',
          'Build an automated 3-year Working Capital & CCC tracker.',
          'Present a 1-page DuPont ROE & credit health verdict comparing peer companies.'
        ],
        expectedOutputs: [
          'Liquidity & Debt Scorecard Sheet',
          '3-Year Cash Conversion Cycle Table',
          'Executive DuPont Peer Comparison Brief'
        ],
        quizzes: [
          { q: 'Why does Quick Ratio subtract Inventory from Current Assets?', opts: ['Inventory is a non-current asset', 'Inventory may take time or discounts to convert into immediate cash', 'Inventory is excluded by Companies Act', 'To increase the ratio artificially'], ans: 'B', exp: 'Quick Ratio tests immediate liquidity; inventory is slower to liquidate than cash or receivables.', hint: 'Immediate cash convertibility.', lvl: 'Beginner' },
          { q: 'Which metric measures how many times EBIT covers annual debt interest?', opts: ['Current Ratio', 'Asset Turnover', 'Interest Coverage Ratio', 'Gross Margin'], ans: 'C', exp: 'EBIT / Interest Expense shows debt servicing safety margin.', hint: 'Operating profit divided by interest.', lvl: 'Beginner' },
          { q: 'What does a rising DSO (Debtor Days) from 35 to 95 days usually signal?', opts: ['Faster customer cash collection', 'Slower collections or potential bad debts', 'Lower inventory holding costs', 'Zero credit sales'], ans: 'B', exp: 'Higher DSO means cash stays stuck with customers much longer.', hint: 'Days Sales Outstanding.', lvl: 'Beginner' },
          { q: 'How is Cash Conversion Cycle (CCC) calculated?', opts: ['DIO + DSO + DPO', 'DIO + DSO - DPO', 'DPO - DIO - DSO', 'Sales / Inventory'], ans: 'B', exp: 'CCC adds Inventory and Receivable days and subtracts Payable days.', hint: 'Supplier credit reduces cash lockup.', lvl: 'Intermediate' },
          { q: 'A negative Cash Conversion Cycle means:', opts: ['Company is bankrupt', 'Company collects cash from customers before paying suppliers', 'Company pays suppliers 90 days early', 'Company holds zero cash'], ans: 'B', exp: 'Retailers selling for cash while taking 45-day supplier credit achieve negative CCC.', hint: 'Cash arrives before vendor payment.', lvl: 'Intermediate' },
          { q: 'In DuPont 3-step ROE, which three ratios multiply together?', opts: ['Current Ratio × Quick Ratio × D/E', 'Net Profit Margin × Asset Turnover × Equity Multiplier', 'Gross Margin × Tax Rate × Cash Ratio', 'EBITDA × Depreciation × Debt'], ans: 'B', exp: 'DuPont decomposes ROE into Margin, Efficiency (Asset Turnover), and Leverage (Equity Multiplier).', hint: 'Profitability, efficiency, leverage.', lvl: 'Intermediate' },
          { q: 'Company A and B both show 24% ROE, but A uses 4x leverage while B uses 1.1x leverage. Who has higher financial risk?', opts: ['Company B', 'Company A', 'Both equal', 'Neither'], ans: 'B', exp: 'Company A relies heavily on debt (4x Equity Multiplier), raising fixed interest risk.', hint: 'High financial leverage.', lvl: 'Advanced' },
          { q: 'If Profit After Tax rises 20% while Operating Cash Flow stays negative, what should an analyst inspect?', opts: ['Receivables & Inventory buildup', 'Office wall paint', 'Logo design', 'Share ticker symbol'], ans: 'A', exp: 'Credit-driven sales or unsold inventory traps profit outside cash flow.', hint: 'Working capital consumption.', lvl: 'Advanced' },
          { q: 'Why benchmark ratios against direct industry peers rather than across unrelated sectors?', opts: ['Capital intensity and credit norms vary sharply by industry', 'All companies have identical margins', 'Accountants forbid cross-checks', 'Peers share the same bank account'], ans: 'A', exp: 'Airlines, SaaS, and Grocery retail operate on structurally different balance sheets.', hint: 'Sector business models differ.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s4_mis_close',
        title: 'MIS & Monthly Closing Reports',
        category: 'Corporate Accounting',
        description: 'Run structured Month-End Close checklists, Prepaid/Accrual schedules, and Management Information System (MIS) packs.',
        iconName: 'CalendarCheck',
        tools: ['Excel Close Checklist', 'MIS P&L Pack'],
        whereUsed: ['Corporate Finance Controllers', 'FP&A Teams', 'Global Shared Services'],
        englishChannel: 'Accounting Stuff / Corporate Finance Institute',
        hindiChannel: 'Accounting Masterclass / CA Rahul Garg',
        searchTopic: 'Month End Close Process Accruals Prepaids MIS Reporting Excel',
        lessonIds: ['bcom_s4_mc1', 'bcom_s4_mc2', 'bcom_s4_mc3'],
        lessonTitles: [
          'Month-End Close Calendar: Bank Recon, Cut-Off & Sub-Ledger Lock',
          'Accrual & Prepaid Amortization Schedules in Excel',
          'Building Management MIS Packs: Budget vs Actual Variance Commentary'
        ],
        summaries: [
          'Coordinate closing tasks from T+1 to T+5 so monthly P&L closes cleanly on schedule.',
          'Spread annual insurance/software bills evenly by month and accrue unbilled utilities accurately.',
          'Deliver leadership MIS tables explaining why revenue or expenses beat/missed monthly budget.'
        ],
        concepts: [
          'Month-End Close turns raw daily accounting into reliable monthly management P&L within 5 working days (T+5).',
          'Without Accrued Expense and Prepaid Schedules, April looks artificially unprofitable when you pay annual ₹1.2L insurance once.',
          'MIS is not a statutory tax filing—it is an internal decision pack grouping costs by department, branch, and budget variance.'
        ],
        whyImportant: 'Record-to-Report (R2R) & Month-End Close is one of the highest-volume hiring domains for B.Com graduates in MNCs.',
        codeOrFormula: [
          'Monthly_Prepaid_Amort = Total_Annual_Bill / 12\nClosing_Prepaid = Opening + Additions - Amortized',
          'Monthly_Accrual:\nDr. Electricity Expense ₹18,500 | Cr. Accrued Expenses Payable ₹18,500 (Auto-Reverse Next Month)',
          'Variance_% = (Actual - Budget) / ABS(Budget)'
        ],
        keyTerms: [
          ['Month-End Close', 'Standardized multi-day workflow finalizing monthly accounts accurately.'],
          ['Accrual Entry', 'Booking incurred expenses whose vendor invoice has not yet arrived.'],
          ['Prepaid Schedule', 'Spreadsheet tracking advance payments released month-by-month into P&L.'],
          ['Budget vs Actual', 'Variance report measuring operational overspend or revenue outperformance.']
        ],
        branches: [
          ['Close Timeline', ['T+1 Bank & Cash', 'T+3 Vendor Cut-off', 'T+5 Final MIS']],
          ['Adjusting Entries', ['Prepaid Releases', 'Expense Accruals', 'Depreciation Run']],
          ['MIS Structure', ['Department P&L', 'Cost Center Mapping', 'MoM & YoY Bridge']],
          ['Commentary', ['Price vs Volume', 'One-off Flags', 'Action Owners']]
        ],
        realLife: [
          'Amortizing a ₹2,40,000 annual cloud license at ₹20,000/month across 12 monthly MIS packs.',
          'Accruing March audit fees & courier bills so Q4 expenses match Q4 revenue.',
          'Writing crisp 2-line MIS variance notes explaining why Logistics spiked 14% due to festive rush.'
        ],
        mistakes: [
          'Forgetting to auto-reverse prior month Accruals once the real vendor invoice arrives (double booking expense).',
          'Dumping unexplained miscellaneous balances into "General Expenses" right before close.'
        ],
        practicalGoals: [
          'Create a T+1 to T+5 Month-End Close Task Tracker with sign-off checks.',
          'Build a 12-month Prepaid Insurance & Software Amortization Roll-Forward sheet.',
          'Generate a Department MIS Variance Table highlighting >10% favorable/unfavorable variances.'
        ],
        expectedOutputs: [
          'R2R Month-End Close Checklist',
          'Prepaid & Accrual Roll-Forward Schedule',
          'Executive MIS Budget-vs-Actual Pack'
        ],
        quizzes: [
          { q: 'If a company pays ₹1,20,000 on April 1 for 12 months of factory insurance, how much hits April MIS expense?', opts: ['₹1,20,000', '₹10,000', '₹60,000', '₹0'], ans: 'B', exp: '₹1,20,000 / 12 months = ₹10,000 per month under accrual matching.', hint: 'Divide annual cost by 12.', lvl: 'Beginner' },
          { q: 'Why are Accrued Expense entries usually set to auto-reverse on the 1st of next month?', opts: ['To delete accounting history', 'To avoid double-counting when the actual vendor invoice is booked next month', 'Because Excel deletes rows automatically', 'To hide expenses from auditors'], ans: 'B', exp: 'Auto-reversal offsets the actual bill posted in the following month.', hint: 'Prevent double expense booking.', lvl: 'Beginner' },
          { q: 'What does "T+5 Close" mean in corporate finance?', opts: ['Closing books 5 months late', 'Finalizing monthly accounts by the 5th working day of the next month', 'Paying 5% extra tax', 'Using 5 spreadsheets'], ans: 'B', exp: 'T+5 means Transaction month-end plus 5 business days.', hint: 'Close speed benchmark.', lvl: 'Beginner' },
          { q: 'In a Monthly MIS P&L, why separate "One-Off Legal Settlement" from "Core Operating Expenses"?', opts: ['To confuse shareholders', 'So management sees true recurring business run-rate clearly', 'To avoid GST', 'Because legal bills are always assets'], ans: 'B', exp: 'Separating non-recurring items prevents misjudging ongoing operational margins.', hint: 'Normalized recurring performance.', lvl: 'Intermediate' },
          { q: 'An Expense line has Budget ₹1,00,000 and Actual ₹1,18,000. How is this variance classified?', opts: ['18% Favorable', '18% Unfavorable (Overspend)', '82% Favorable', 'Zero variance'], ans: 'B', exp: 'Higher cost than budgeted is an unfavorable variance.', hint: 'Costs exceeded budget.', lvl: 'Intermediate' },
          { q: 'Which step should happen BEFORE locking the Accounts Payable sub-ledger at close?', opts: ['Deleting unpaid bills', 'Three-way GRN cut-off check ensuring received goods are accrued', 'Printing blank cheques', 'Ignoring bank fees'], ans: 'B', exp: 'Checking Goods Receipt Notes ensures liabilities for received stock are recorded.', hint: 'Cut-off completeness check.', lvl: 'Intermediate' },
          { q: 'If March accrual was ₹25,000 (auto-reversed April 1) and the real invoice arrived April 8 for ₹26,500, what is the net expense impact in April?', opts: ['₹51,500', '₹1,500 true-up', '₹25,000', '₹0'], ans: 'B', exp: '-₹25,000 reversal + ₹26,500 invoice = +₹1,500 net April adjustment.', hint: 'True-up difference.', lvl: 'Advanced' },
          { q: 'Why do MIS reports organize expenses by Cost Center (Sales, IT, Warehouse)?', opts: ['Each department head owns accountability for their specific spend', 'Statutory tax returns mandate color coding', 'To increase page count', 'Cost centers replace bank accounts'], ans: 'A', exp: 'Cost center P&Ls enable departmental budget ownership.', hint: 'Managerial accountability.', lvl: 'Advanced' },
          { q: 'Which reconciliation proves Prepaid Asset closing balance is completely supported?', opts: ['Trial Balance total equals sum of active unamortized contract schedules', 'Cash book equals Petty Cash', 'Sales equal GST return only', 'Inventory equals Debtors'], ans: 'A', exp: 'Every rupee sitting in Prepaid GL must tie out to active schedules.', hint: 'GL-to-schedule tie-out.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s4_retail_analytics',
        title: 'Business Analytics for Retail & Margins',
        category: 'Business Analytics',
        description: 'Analyze SKU gross margins, store profitability, basket size, discount leakage, and ABC inventory control.',
        iconName: 'ShoppingBag',
        tools: ['Excel Pivot / Power Query', 'Retail POS Dataset'],
        whereUsed: ['D2C & E-Commerce Brands', 'FMCG Distribution', 'Retail Chains'],
        englishChannel: 'Alex The Analyst / Leila Gharani',
        hindiChannel: 'Codebasics / Rishabh Mishra',
        searchTopic: 'Retail Margin Analysis ABC Inventory Discount Leakage Excel',
        lessonIds: ['bcom_s4_ra1', 'bcom_s4_ra2', 'bcom_s4_ra3'],
        lessonTitles: [
          'SKU Gross Margin vs Contribution Margin After Logistics & Commissions',
          'ABC Inventory Classification & Dead-Stock Turnover Flags',
          'Discount Leakage, Average Order Value (AOV) & Store Mix Analytics'
        ],
        summaries: [
          'Calculate real net SKU profitability after marketplace fees, shipping, and return rates.',
          'Rank inventory into A/B/C tiers by revenue contribution and flag slow-moving capital traps.',
          'Spot where heavy discounting erodes margin faster than sales volume grows.'
        ],
        concepts: [
          'A product sold for ₹1,000 costing ₹550 looks like a 45% winner—until you deduct ₹180 shipping, ₹120 marketplace fee, and ₹90 returns impact.',
          'ABC Classification follows Pareto logic: Class A items (top ~20% SKUs driving ~75% revenue) deserve tight daily tracking.',
          'Discount Leakage occurs when staff or promos stack discounts beyond approved margin floors.'
        ],
        whyImportant: 'Commerce graduates increasingly work as Category Finance Analysts in D2C, FMCG, and retail merchandising teams.',
        codeOrFormula: [
          'Contribution_Margin_% = (Net_Sales - COGS - Shipping - Platform_Fee) / Net_Sales',
          'Cumulative_Rev_% = SUM($D$2:D2) / SUM($D$2:$D$500)\n=IF(CumPct<=0.75,"A",IF(CumPct<=0.95,"B","C"))',
          'AOV = Total_Net_Revenue / Total_Completed_Orders'
        ],
        keyTerms: [
          ['Contribution Margin', 'Revenue remaining after variable product, freight, and selling commissions.'],
          ['ABC Analysis', 'Grouping SKUs by cumulative revenue value into A (high), B (medium), and C (low) tiers.'],
          ['Discount Leakage', 'Unintended margin loss from over-discounting or promo stacking.'],
          ['RTO Impact', 'Logistics loss on Return-to-Origin Cash-on-Delivery e-commerce orders.']
        ],
        branches: [
          ['Unit Economics', ['COGS & Landed Cost', 'Marketplace Fees', 'RTO & Shipping']],
          ['Inventory ABC', ['Pareto Ranking', 'Stockout Risk', 'Dead Stock Flags']],
          ['Promo Analytics', ['Discount Depth %', 'Margin Floor Check', 'AOV Lift']],
          ['Store Mix', ['Sales per Sq Ft', 'Regional Profitability', 'Category Mix']]
        ],
        realLife: [
          'Discovering a bestselling e-commerce SKU actually loses ₹32 per order once 22% COD returns are factored in.',
          'Freeing ₹8 Lakhs cash by liquidating Class C SKUs sitting unsold for 180+ days.',
          'Setting category-level minimum margin guardrails before festive sale approvals.'
        ],
        mistakes: [
          'Measuring retail margin purely on MRP instead of net realized invoice price.',
          'Ignoring return freight costs on rejected Cash-on-Delivery parcels.'
        ],
        practicalGoals: [
          'Build a SKU Unit Economics table including COGS, GST, freight, and commission.',
          'Classify 100 SKUs into A/B/C tiers using cumulative revenue % in Excel.',
          'Identify top 5 margin-diluting discount promos in a sample POS file.'
        ],
        expectedOutputs: [
          'SKU Contribution Margin Waterfall',
          'ABC Inventory Priority Matrix',
          'Promo & Discount Leakage Report'
        ],
        quizzes: [
          { q: 'Why does Contribution Margin deduct marketplace fees and shipping from Gross Profit?', opts: ['Those are fixed head-office rents', 'They vary directly per order sold and reduce true unit cash profit', 'GST forbids gross profit', 'Shipping is an asset'], ans: 'B', exp: 'Variable selling and fulfillment costs must be deducted to see per-order unit economics.', hint: 'Per-order variable costs.', lvl: 'Beginner' },
          { q: 'In ABC inventory analysis, which class represents the small share of SKUs generating ~70–80% of revenue?', opts: ['Class C', 'Class A', 'Class Z', 'Class D'], ans: 'B', exp: 'Class A SKUs drive the bulk of commercial revenue and demand strict stock control.', hint: 'Top Pareto tier.', lvl: 'Beginner' },
          { q: 'What does AOV stand for in retail & D2C analytics?', opts: ['Annual Operating Value', 'Average Order Value', 'Asset Over Valuation', 'Audit Output Verification'], ans: 'B', exp: 'AOV = Net Revenue divided by number of completed orders.', hint: 'Revenue per order.', lvl: 'Beginner' },
          { q: 'A SKU costs ₹400, sells for ₹600 (33% gross margin). If a 25% discount is applied, what happens to margin?', opts: ['Margin stays 33%', 'Selling price drops to ₹450, crushing gross margin down to ~11%', 'Margin doubles', 'Cost drops automatically'], ans: 'B', exp: 'Price falls to ₹450 while ₹400 cost remains constant: ₹50 / ₹450 = 11.1%.', hint: 'Recalculate net selling price.', lvl: 'Intermediate' },
          { q: 'Before calculating cumulative % for ABC ranking, what MUST you do to the SKU table?', opts: ['Sort SKUs alphabetically', 'Sort SKUs descending by total revenue', 'Sort by SKU ID ascending', 'Hide negative values'], ans: 'B', exp: 'Pareto ranking requires sorting highest-revenue items first.', hint: 'Largest contributors first.', lvl: 'Intermediate' },
          { q: 'Why is RTO (Return-to-Origin) deadly to e-commerce Cash-on-Delivery margins?', opts: ['You earn double profit', 'You pay two-way courier charges while earning zero revenue', 'Customers pay extra tax', 'Inventory disappears permanently'], ans: 'B', exp: 'Failed COD deliveries incur forward + reverse freight with no sale.', hint: 'Two-way shipping loss.', lvl: 'Intermediate' },
          { q: 'Which metric best detects whether sales staff are over-discounting just to hit revenue targets?', opts: ['Discount % by Sales Rep vs Gross Margin %', 'Total employee headcount', 'Electricity bill', 'Office square footage'], ans: 'A', exp: 'Comparing discount depth and realized margin by rep exposes leakage.', hint: 'Rep-level margin vs discount.', lvl: 'Advanced' },
          { q: 'A store raises AOV from ₹850 to ₹1,150 by bundling slow Class C accessories with Class A bestsellers. What improves?', opts: ['Fixed freight cost spreads over higher order value and slow stock clears', 'Inventory stops moving', 'COGS turns zero', 'GST rate doubles'], ans: 'A', exp: 'Bundling lifts basket size and liquidates slow-moving inventory efficiently.', hint: 'Basket expansion + inventory turn.', lvl: 'Advanced' },
          { q: 'If a category achieves 40% sales growth but total Gross Profit Rupees fall, what happened?', opts: ['Deep margin erosion from excess discounting or mix shift to low-margin items', 'Accounting software failed', 'Tax dropped', 'Rent declined'], ans: 'A', exp: 'Volume growth cannot offset steep percentage margin collapse.', hint: 'Price/mix vs volume.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s4_audit_papers',
        title: 'Practical Audit Working Papers & Vouching',
        category: 'Audit & Assurance',
        description: 'Execute real CA-firm audit procedures: tick-marking, sampling, bank confirmation, vouching, and audit trail documentation.',
        iconName: 'FileCheck2',
        tools: ['Audit Working Paper Templates', 'Sample Trial Balance'],
        whereUsed: ['Statutory Audit Firms', 'Internal Audit Teams', 'Risk Advisory'],
        englishChannel: 'Farhat Accounting Lectures / Edspira',
        hindiChannel: 'CA Kapil Goyal / Accounting Masterclass',
        searchTopic: 'Practical Audit Working Papers Vouching Verification Sampling',
        lessonIds: ['bcom_s4_au1', 'bcom_s4_au2', 'bcom_s4_au3'],
        lessonTitles: [
          'Vouching & Audit Trail: Matching Books Back to Third-Party Evidence',
          'Materiality, Stratified Sampling & Cut-Off Testing Around March 31',
          'Preparing Clean Audit Working Papers, Tick-Marks & Query Sheets'
        ],
        summaries: [
          'Verify expense authenticity using third-party bills, GSTIN matches, approval signatures, and bank debits.',
          'Pick high-value & risky transactions scientifically using materiality thresholds and year-end cut-off.',
          'Document audit work clearly so a Partner reviewing your Excel working paper understands every tick mark.'
        ],
        concepts: [
          'An audit motto says: "Work not documented is work not done." Clean Working Papers prove what sample you picked, what evidence you saw, and what exceptions arose.',
          'Cut-off testing around March 31 ensures goods delivered on April 2 are not prematurely booked as March sales to inflate annual revenue.',
          'Vouching checks internal authorization + external third-party evidence + correct accounting head.'
        ],
        whyImportant: 'Directly prepares B.Com students for Statutory Audit, Internal Audit, and Big-4 Risk Consulting internships.',
        codeOrFormula: [
          'Planning_Materiality = 5% * Profit_Before_Tax (or 0.5%-1% of Revenue)\nPerformance_Materiality = 75% * Planning_Materiality',
          'Audit_Sample = ALL_Items >= Materiality + Stratified_Random_Below_Threshold',
          'Cut_Off_Check: Dispatch_Challan_Date <= 31-Mar -> Eligible for FY Revenue'
        ],
        keyTerms: [
          ['Audit Working Paper', 'Structured file documenting samples tested, evidence inspected, and conclusions.'],
          ['Vouching', 'Inspecting original bills, contracts, and bank advices to validate transactions.'],
          ['Materiality', 'Rupee threshold above which an error could influence financial statement users.'],
          ['Cut-Off Testing', 'Checking late-March and early-April bills to ensure proper financial year placement.']
        ],
        branches: [
          ['Evidence Hierarchy', ['Third-Party Confirms', 'Original Invoices', 'Internal Memos']],
          ['Sampling & Risk', ['Materiality Limits', '100% High-Value', 'Random Stratification']],
          ['Key Assertions', ['Completeness', 'Occurrence', 'Cut-Off & Valuation']],
          ['Documentation', ['Cross-Referencing', 'Tick-Mark Legend', 'Exception Log']]
        ],
        realLife: [
          'Catching ₹4.2L of April dispatch invoices wrongly backdated into March 31 sales during cut-off vouching.',
          'Spotting a personal travel bill disguised inside "Business Conveyance" during expense sampling.',
          'Organizing an Expense Vouching sheet with tick-mark legend so senior managers review it in 5 minutes.'
        ],
        mistakes: [
          'Ticking an invoice as "Verified" just because total matches, while ignoring missing GSTIN or wrong FY date.',
          'Writing vague audit notes like "Checked okay" without mentioning invoice numbers tested.'
        ],
        practicalGoals: [
          'Perform 15-transaction expense vouching and log exceptions cleanly.',
          'Execute a March 31 Revenue Cut-Off test across 10 dispatch notes & invoices.',
          'Assemble a Partner-ready Working Paper with tick-mark legend and materiality calculation.'
        ],
        expectedOutputs: [
          'Vouching & Exception Log Sheet',
          'FY Cut-Off Testing Schedule',
          'Formatted Audit Working Paper Pack'
        ],
        quizzes: [
          { q: 'Which type of audit evidence is generally MOST reliable?', opts: ['Verbal assurance from client staff', 'Direct external confirmation from bank or independent third party', 'Handwritten sticky note', 'Unapproved draft email'], ans: 'B', exp: 'Independent external confirmations carry higher reliability than internal statements.', hint: 'Independent outside source.', lvl: 'Beginner' },
          { q: 'What is the purpose of Revenue Cut-Off testing around March 31?', opts: ['To delete April revenue permanently', 'To verify sales are recorded in the exact financial year goods/risk transferred', 'To increase audit fees', 'To skip GST reporting'], ans: 'B', exp: 'Cut-off prevents prematurely pulling April sales into March.', hint: 'Year-end period accuracy.', lvl: 'Beginner' },
          { q: 'Why must every Audit Working Paper include a Tick-Mark Legend?', opts: ['For decorative colors', 'So any reviewer knows exactly what verification each symbol represents', 'Required for printing logos', 'To hide errors'], ans: 'B', exp: 'Standardized tick marks document exact procedures performed per row.', hint: 'Reviewer clarity.', lvl: 'Beginner' },
          { q: 'If Planning Materiality is ₹5,00,000, how should you treat all single expenses above ₹5,00,000?', opts: ['Ignore them', 'Test 100% of items exceeding materiality threshold', 'Pick 1 randomly', 'Delete them'], ans: 'B', exp: 'Items individually exceeding materiality are tested 100% rather than sampled.', hint: 'Individually significant items.', lvl: 'Intermediate' },
          { q: 'During Travel Vouching, an invoice has no client GSTIN and relates to a family holiday hotel stay. Which assertion fails?', opts: ['Business Occurrence / Legitimacy', 'Mathematical addition', 'Font alignment', 'Currency symbol'], ans: 'A', exp: 'Personal expenses do not represent genuine business occurrences.', hint: 'Valid business purpose.', lvl: 'Intermediate' },
          { q: 'When testing Completeness of Liabilities (unrecorded bills), which source is best to test?', opts: ['Invoices booked in April/May bank statements for March services', 'Prior year sales brochures', 'Employee birthdays', 'Only March 1 cash receipts'], ans: 'A', exp: 'Post-year-end payments for prior-year services expose unrecorded March liabilities.', hint: 'Search for unrecorded liabilities.', lvl: 'Intermediate' },
          { q: 'Why is Performance Materiality set LOWER (e.g., 70–75%) than overall Planning Materiality?', opts: ['To provide a safety buffer against multiple small uncorrected errors adding up', 'To reduce audit work', 'To increase client profit', 'By random chance'], ans: 'A', exp: 'Multiple minor misstatements below overall materiality could aggregate above it.', hint: 'Aggregation safety buffer.', lvl: 'Advanced' },
          { q: 'If goods left the warehouse on April 2 via LR/e-Way Bill, yet the invoice is dated March 30, what adjustment is needed?', opts: ['Reverse March sale and shift revenue to April (next FY)', 'Keep in March', 'Book double revenue', 'Ignore e-Way Bill'], ans: 'A', exp: 'Physical dispatch and risk transfer occurred in April, not March.', hint: 'Dispatch governs recognition.', lvl: 'Advanced' },
          { q: 'What makes a clean Audit Exception Query Sheet actionable for the client CFO?', opts: ['Exact voucher ID, rupee amount, issue description, evidence missing & proposed adjustment', 'One word saying "Wrong"', 'Anonymous complaint', 'Blank column'], ans: 'A', exp: 'Specific voucher details allow rapid resolution and adjustment.', hint: 'Traceable details.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s4_tableau_fin',
        title: 'Tableau Finance Dashboards & Storytelling',
        category: 'Business Intelligence',
        description: 'Build interactive Revenue, Expense Waterfall, and Regional Profitability dashboards in Tableau Public.',
        iconName: 'PieChart',
        tools: ['Tableau Public', 'Excel Finance Datasets'],
        whereUsed: ['Financial BI Teams', 'Consulting Analytics', 'Management Reporting'],
        englishChannel: 'Tableau Tim / Alex The Analyst',
        hindiChannel: 'WsCube Tech / Codebasics',
        searchTopic: 'Tableau Finance Dashboard Profit Margin Map Tutorial',
        lessonIds: ['bcom_s4_tb1', 'bcom_s4_tb2', 'bcom_s4_tb3'],
        lessonTitles: [
          'Tableau Dimensions vs Measures & Connecting Accounting Tables',
          'Calculated Fields for Gross Margin %, YoY Growth & Dynamic Top-N',
          'Assembling Executive P&L & Regional Profitability Storyboards'
        ],
        summaries: [
          'Connect clean Excel/CSV ledgers into Tableau distinguishing categorical Dimensions from numeric Measures.',
          'Write calculated fields for Profit Margin %, YoY variance, and interactive Top-N customer filters.',
          'Design clean interactive executive dashboards with KPI cards, maps, and click-to-filter actions.'
        ],
        concepts: [
          'Tableau separates blue discrete Dimensions (Region, Account Head, Month) from green continuous Measures (Revenue, Cost).',
          'Never compute ratios row-by-row before aggregating: always write SUM([Profit]) / SUM([Revenue]) in Tableau so totals aggregate truthfully.',
          'Dashboard Action Filters let a CFO click "West Zone" on a map and instantly filter all expense charts to West Zone.'
        ],
        whyImportant: 'Knowing both Power BI and Tableau gives B.Com analysts huge versatility across finance and consulting teams.',
        codeOrFormula: [
          'Correct Aggregated Ratio:\nSUM([Gross Profit]) / SUM([Net Sales])',
          'Profit Status Color:\nIF [Gross Margin %] >= 0.25 THEN "Healthy" ELSE "Review" END',
          'YoY Variance:\n(SUM([Current Sales]) - SUM([Prior Sales])) / SUM([Prior Sales])'
        ],
        keyTerms: [
          ['Dimensions vs Measures', 'Descriptive slicing fields (blue) vs aggregatable numeric metrics (green).'],
          ['Aggregated Calc', 'Computing ratios on summed totals (`SUM(Profit)/SUM(Sales)`) rather than averaging row ratios.'],
          ['Dashboard Action', 'Clicking one chart dynamically filters connected charts across the canvas.'],
          ['Parameter', 'User-controlled slider or dropdown swapping metrics or Top-N thresholds live.']
        ],
        branches: [
          ['Data Prep', ['Dimensions/Measures', 'Date Hierarchy', 'Clean Joins']],
          ['Finance Calcs', ['SUM Ratio Rule', 'YoY Table Calc', 'Margin Thresholds']],
          ['Visual Design', ['KPI Cards', 'Pareto & Bars', 'Regional Maps']],
          ['Interactivity', ['Filter Actions', 'Top-N Parameters', 'Tooltips']]
        ],
        realLife: [
          'Revealing that South Zone drives high revenue but negative net margin due to freight subsidies.',
          'Allowing CFOs to toggle between ₹ Lakhs and % Margin using one Tableau Parameter.',
          'Building a public Tableau Finance portfolio link for campus placement resumes.'
        ],
        mistakes: [
          'Writing `[Profit]/[Sales]` without `SUM()` which calculates wrong unweighted averages of row percentages.',
          'Cramming 12 tiny pie charts onto one dashboard instead of 3 focused visuals.'
        ],
        practicalGoals: [
          'Load a 1,000-row multi-branch accounting ledger into Tableau Public.',
          'Create aggregated Margin %, YoY Growth, and Healthy/Review color flags.',
          'Publish an interactive Executive P&L Dashboard with region filter actions.'
        ],
        expectedOutputs: [
          'Clean Tableau Data Model',
          'Calculated Finance Metrics Sheet',
          'Interactive Published Tableau Finance Dashboard'
        ],
        quizzes: [
          { q: 'Why MUST Profit Margin % in Tableau be written as `SUM([Profit]) / SUM([Sales])` instead of `[Profit] / [Sales]`?', opts: ['Otherwise Tableau sums or averages individual row percentages inaccurately', 'SUM makes numbers smaller', 'Brackets are optional', 'Tableau has no division'], ans: 'A', exp: 'Aggregating numerator and denominator first computes true weighted overall margin.', hint: 'Weighted ratio accuracy.', lvl: 'Beginner' },
          { q: 'In Tableau, blue pills typically represent:', opts: ['Discrete Dimensions/categories', 'Continuous sums only', 'Errors', 'Deleted rows'], ans: 'A', exp: 'Blue pills indicate discrete categorical headers/slices.', hint: 'Discrete vs continuous.', lvl: 'Beginner' },
          { q: 'Which Tableau feature lets clicking a state on a map filter every other chart on the dashboard?', opts: ['Print Setup', 'Dashboard Filter Action', 'Font Bold', 'Workbook Rename'], ans: 'B', exp: 'Dashboard Filter Actions synchronize selections across sheets.', hint: 'Interactive dashboard action.', lvl: 'Beginner' },
          { q: 'What problem does a Top-N Parameter solve on a busy Customer Profit chart?', opts: ['Lets the user dynamically view Top 5, 10, or 20 clients cleanly', 'Deletes old clients from database', 'Exports PDF automatically', 'Hides negative numbers'], ans: 'A', exp: 'Parameters give stakeholders interactive control over Top-N cutoffs.', hint: 'Dynamic user input.', lvl: 'Intermediate' },
          { q: 'Why is a Horizontal Bar Chart almost always better than a Pie Chart for comparing 12 expense heads?', opts: ['Human eyes judge bar lengths far more accurately than 12 tiny pie angles', 'Bar charts have no labels', 'Pie charts cannot show rupees', 'Bar charts are always black'], ans: 'A', exp: 'Length comparison prevents visual distortion across many categories.', hint: 'Visual perception accuracy.', lvl: 'Intermediate' },
          { q: 'In Tableau Tooltips, what adds highest analytical value when hovering over a bar?', opts: ['Exact Revenue, Cost, Margin %, and YoY delta context', 'Repeating the chart title 3 times', 'Blank white box', 'Raw row index ID only'], ans: 'A', exp: 'Rich tooltips keep the chart uncluttered while revealing detail on hover.', hint: 'Contextual hover detail.', lvl: 'Intermediate' },
          { q: 'If one branch shows ₹10L sales at 40% margin and another shows ₹90L sales at 10% margin, what is the TRUE combined margin?', opts: ['25% (simple average)', '13% (₹13L total profit / ₹100L total sales)', '50%', '30%'], ans: 'B', exp: 'True margin = (4L + 9L) / (10L + 90L) = 13%.', hint: 'Weighted average proves SUM rule.', lvl: 'Advanced' },
          { q: 'Which chart best explains how Gross Revenue steps down through COGS, Rent, and Marketing to Net Profit?', opts: ['Waterfall / Bridge Chart', 'Scatter Plot', 'Word Cloud', 'Radar Chart'], ans: 'A', exp: 'Waterfall charts clearly visualize sequential positive and negative bridges.', hint: 'Bridge from sales to net profit.', lvl: 'Advanced' },
          { q: 'Before publishing a finance dashboard to Tableau Public, what MUST you confirm?', opts: ['Zero confidential client names, PANs, or unapproved real numbers exist in the extract', 'Font is comic sans', 'All sheets are hidden', 'No tooltips exist'], ans: 'A', exp: 'Tableau Public hosts datasets visibly; only anonymized/sample data belongs there.', hint: 'Data privacy governance.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s4_ai_variance',
        title: 'AI Copilots for Variance Checks & Recon',
        category: 'AI & Finance Tech',
        description: 'Use structured prompts with AI to draft variance notes, parse invoice fields, check Excel formulas, and review contracts safely.',
        iconName: 'Sparkles',
        tools: ['ChatGPT / Claude / Gemini', 'Excel'],
        whereUsed: ['FP&A Analyst Teams', 'Tax & Compliance Advisory', 'Accounts Automation'],
        englishChannel: 'Leila Gharani / Kevin Stratvert',
        hindiChannel: 'Codebasics / WsCube Tech',
        searchTopic: 'AI Tools for Accountants Excel Formulas Variance Commentary',
        lessonIds: ['bcom_s4_ai1', 'bcom_s4_ai2', 'bcom_s4_ai3'],
        lessonTitles: [
          'Data Privacy Guardrails: Anonymizing Client Ledgers Before AI Prompts',
          'Prompting AI for Complex Excel Formulas, Regex & Variance Narratives',
          'Human-in-the-Loop Verification for Tax Clauses & Financial Summaries'
        ],
        summaries: [
          'Strip PAN, GSTIN, employee salaries, and real client names before using public AI tools.',
          'Generate nested XLOOKUP/SUMIFS formulas and crisp executive variance summaries in seconds.',
          'Verify every AI-generated tax citation or calculation independently against official circulars.'
        ],
        concepts: [
          'AI speeds up finance workflows dramatically—but pasting unmasked client PANs, salary sheets, or GST filings into public models violates confidentiality.',
          'Giving AI exact column headers, edge cases, and sample anonymized rows produces working Excel formulas on the first try.',
          'AI can hallucinate obsolete Section numbers or tax rates; accountants always retain Human-in-the-Loop sign-off.'
        ],
        whyImportant: 'Modern finance firms want B.Com graduates who automate routine formula writing and reporting safely with AI.',
        codeOrFormula: [
          'Safe Prompt Rule:\nReplace "Reliance Vendor Pvt Ltd / PAN ABCDE1234F" -> "Vendor_A / Tax_ID_Masked"',
          'Formula Prompt Template:\n"Write an Excel XLOOKUP matching Column A Invoice_No to Sheet2 Column B, returning Status, or \\"Missing\\" if not found."',
          'Verification Gate:\nAI Output -> Cross-check against Official CBIC Notification / Excel Sum Audit'
        ],
        keyTerms: [
          ['Data Masking', 'Replacing real company names, bank accounts, and PANs with dummy aliases before prompting.'],
          ['Schema Prompting', 'Describing exact spreadsheet columns and edge cases for accurate formula generation.'],
          ['Hallucination Risk', 'AI confidently citing outdated tax limits, wrong formulas, or fictional sections.'],
          ['Human-in-the-Loop', 'Mandatory human professional review before any figure goes into final reports.']
        ],
        branches: [
          ['Privacy First', ['PII Redaction', 'Dummy Aliases', 'Enterprise vs Public']],
          ['Excel Copilot', ['Formula Generation', 'Formula Debugging', 'VBA/Power Query']],
          ['MIS Commentary', ['Bullet Summaries', 'Executive Tone', 'Trend Highlights']],
          ['Verification', ['Cross-Foot Totals', 'Check Official Laws', 'Audit Trail']]
        ],
        realLife: [
          'Asking AI to debug a broken `#N/A` nested `INDEX/MATCH` in 10 seconds using anonymized headers.',
          'Drafting a crisp CFO email summarizing 5 anonymized department expense variances.',
          'Catching an AI mistake quoting an old GST threshold before putting it in a client memo.'
        ],
        mistakes: [
          'Uploading real client bank statements or employee payroll sheets to free consumer chatbots.',
          'Copying an AI tax rate directly into a client filing without checking official CBIC/CBDT circulars.'
        ],
        practicalGoals: [
          'Create a masked, privacy-safe dataset template from a sample ledger.',
          'Prompt AI to generate and explain 3 multi-condition finance Excel formulas.',
          'Audit an AI-generated variance note to catch deliberate numerical/tax errors.'
        ],
        expectedOutputs: [
          'Anonymized Finance Prompt Pack',
          'Verified Multi-Condition Formula Sheet',
          'AI Audit & Fact-Check Checklist'
        ],
        quizzes: [
          { q: 'What MUST you do before pasting a client Trial Balance into a public AI tool?', opts: ['Bold all headers', 'Remove/mask real client names, PANs, GSTINs, and bank account numbers', 'Convert font to Arial', 'Add company logo'], ans: 'B', exp: 'Confidential client and tax identifiers must never enter public third-party models.', hint: 'Client confidentiality first.', lvl: 'Beginner' },
          { q: 'What helps AI write a working Excel formula on the first attempt?', opts: ['Saying "fix my sheet" with zero context', 'Giving exact sheet names, column letters, sample values, and error cases', 'Typing in all caps', 'Adding emojis'], ans: 'B', exp: 'Clear schema and edge-case instructions eliminate guesswork.', hint: 'Explicit spreadsheet schema.', lvl: 'Beginner' },
          { q: 'What does "Human-in-the-Loop" mean for finance teams using AI?', opts: ['Replacing all accountants with bots', 'A qualified human reviews and verifies numbers/laws before release', 'Sending AI drafts directly to GST portal', 'Running Excel without formulas'], ans: 'B', exp: 'Human professionals own final accuracy and legal compliance.', hint: 'Accountability & sign-off.', lvl: 'Beginner' },
          { q: 'If AI cites "Section 194J rate is 5% for all tech startups," how should a B.Com analyst respond?', opts: ['Trust it blindly', 'Verify current rates directly on the Income Tax India / CBDT portal', 'Forward immediately to CFO', 'Charge client extra'], ans: 'B', exp: 'Tax provisions evolve yearly; official statutory sources govern compliance.', hint: 'Check statutory source.', lvl: 'Intermediate' },
          { q: 'Why ask AI to explain a complex formula step-by-step alongside writing it?', opts: ['So you verify the logic handles blanks, duplicates, and rounding properly', 'To make the spreadsheet slower', 'To double file size', 'So bosses think it is magic'], ans: 'A', exp: 'Understanding formula logic prevents silent spreadsheet errors.', hint: 'Logic verification.', lvl: 'Intermediate' },
          { q: 'Which task is LOWEST risk and highest productivity for AI in a finance office?', opts: ['Drafting structured variance commentary from anonymized summary totals', 'Auto-filing tax returns without human login', 'Approving bank wire transfers autonomously', 'Inventing missing voucher bills'], ans: 'A', exp: 'Summarizing sanitized variances saves huge time with easy human verification.', hint: 'Safe drafting assistance.', lvl: 'Intermediate' },
          { q: 'AI suggests using `=SUM(A1:A100)` when rows contain hidden filtered totals. What risk did you catch?', opts: ['SUM includes hidden filtered rows, unlike SUBTOTAL(9,...) or AGGREGATE', 'SUM never adds positive numbers', 'A1:A100 is syntax invalid', 'Nothing is wrong'], ans: 'A', exp: 'Filtered tables require `SUBTOTAL(9, ...)` or `AGGREGATE` to avoid summing hidden rows.', hint: 'Filtered row aggregation.', lvl: 'Advanced' },
          { q: 'How can you test an AI-generated GST recon formula before rolling it out to 5,000 invoices?', opts: ['Run it on a 10-row mini test table containing known matches, mismatches, and missing blanks', 'Apply straight to production and email vendors', 'Skip testing', 'Delete old invoices'], ans: 'A', exp: 'Small unit-test edge cases prove formula accuracy safely.', hint: 'Edge-case unit testing.', lvl: 'Advanced' },
          { q: 'Which governance policy belongs in an accounting firm AI SOP?', opts: ['Zero unmasked client PII in public tools + mandatory human cross-footing before sign-off', 'Share client bank OTPs with bots', 'Never verify tax thresholds', 'Ban spreadsheets entirely'], ans: 'A', exp: 'Data privacy + human verification form core AI compliance.', hint: 'Privacy + verification SOP.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 5,
    semesterLabel: 'Semester 5',
    subtitle: 'Corporate Cash Flow Modeling, GSTR-9/2B Recon, Equity/Wealth Advisory, Cloud ERP Accounting, Forensic Checks & Capital Budgeting',
    modules: [
      buildCompactCourse({
        id: 'bcom_s5_cashflow_model',
        title: 'Corporate Financial Modeling & Cash Flow',
        category: 'Corporate Finance',
        description: 'Build linked 3-statement Excel projections, Operating/Investing/Financing cash flows, and sensitivity scenarios.',
        iconName: 'TrendingUp',
        tools: ['Excel 3-Statement Template'],
        whereUsed: ['Investment Banking Ops', 'Corporate Treasury', 'FP&A Planning'],
        englishChannel: 'Corporate Finance Institute / Kenji Explains',
        hindiChannel: 'Valuation School / The Valuation Lab',
        searchTopic: '3 Statement Financial Modeling Cash Flow Statement Excel',
        lessonIds: ['bcom_s5_cf1', 'bcom_s5_cf2', 'bcom_s5_cf3'],
        lessonTitles: [
          'Revenue Drivers, Cost Scaling & Working Capital Linkages',
          'Direct vs Indirect Cash Flow Statement (CFO, CFI, CFF) in Excel',
          'Base / Bull / Bear Scenario Modeling & Balance Sheet Balance Check'
        ],
        summaries: [
          'Connect sales volume & price assumptions cleanly to COGS, SG&A, and working capital schedules.',
          'Bridge Net Profit into Operating Cash Flow via Depreciation add-backs and working capital deltas.',
          'Switch seamlessly between Base, Best, and Worst scenarios while keeping Assets = Liabilities + Equity.'
        ],
        concepts: [
          'A true 3-Statement Model links Income Statement, Balance Sheet, and Cash Flow dynamically so changing Sales growth updates Ending Cash automatically.',
          'Cash Flow from Operations (Indirect Method) starts with Net Profit, adds back non-cash Depreciation, and subtracts cash absorbed by rising Debtors/Stock.',
          'If your Balance Sheet Check (`Assets - Liabilities - Equity`) equals ₹0.00 across every forecast year, your model is structurally sound.'
        ],
        whyImportant: 'Moves B.Com learners from historical bookkeeping into forward-looking corporate planning and valuation.',
        codeOrFormula: [
          'Indirect CFO:\nCFO = Net_Profit + Depreciation - Increase_in_AR - Increase_in_Inventory + Increase_in_AP',
          'Ending_Cash:\nClosing_Cash = Opening_Cash + CFO + CFI + CFF',
          'Model Audit Check:\n=ROUND(Total_Assets - (Total_Liabilities + Equity), 2) = 0'
        ],
        keyTerms: [
          ['3-Statement Model', 'Dynamically linked P&L, Balance Sheet, and Cash Flow forecast workbook.'],
          ['Indirect CFO', 'Reconciling accrual profit to actual cash via non-cash add-backs and working capital changes.'],
          ['Scenario Switch', 'CHOOSE or INDEX formula toggling Base, Upside, and Downside assumptions.'],
          ['Balance Check', 'Top-row formula confirming Assets always equal Liabilities + Equity.']
        ],
        branches: [
          ['Drivers', ['Price × Volume', 'Fixed vs Variable', 'WC Days']],
          ['Cash Bridges', ['CFO Operations', 'CFI CapEx', 'CFF Debt/Equity']],
          ['Debt & Assets', ['PP&E Roll-Forward', 'Loan Schedule', 'Interest Link']],
          ['Scenarios', ['Base/Bull/Bear', 'CHOOSE Switch', 'Zero Check']]
        ],
        realLife: [
          'Showing a SME founder why doubling sales growth without a credit line runs cash negative in Month 7.',
          'Stress-testing profit margins if raw material costs jump 8% in the Bear case.',
          'Presenting a clean 3-year cash runway plan to a commercial bank manager.'
        ],
        mistakes: [
          'Hardcoding numbers inside formulas instead of placing assumptions in blue-font input cells.',
          'Forgetting that an increase in Accounts Receivable reduces Operating Cash Flow.'
        ],
        practicalGoals: [
          'Forecast 3-year Revenue, EBITDA, and Net Profit driven by blue input assumptions.',
          'Build an Indirect Cash Flow Statement linking P&L and Working Capital.',
          'Wire a CHOOSE Scenario Selector and confirm ₹0.00 Balance Sheet check across all cases.'
        ],
        expectedOutputs: [
          'Driver-Based P&L Forecast',
          'Linked CFO/CFI/CFF Schedule',
          '3-Scenario Model with Zero Check'
        ],
        quizzes: [
          { q: 'In Indirect Operating Cash Flow, why is Depreciation ADDED back to Net Profit?', opts: ['Depreciation brings physical cash in', 'It is a non-cash expense that reduced Net Profit without spending cash', 'It is a bank loan', 'Tax authorities forbid depreciation'], ans: 'B', exp: 'Depreciation lowered accounting profit, so it must be added back to find cash flow.', hint: 'Non-cash expense add-back.', lvl: 'Beginner' },
          { q: 'If Inventory increases from ₹10L to ₹14L during the year, what is its impact on Operating Cash Flow?', opts: ['+₹4L cash inflow', '-₹4L cash outflow (cash tied up in stock)', 'Zero impact', '+₹14L'], ans: 'B', exp: 'Building higher inventory consumes cash.', hint: 'Asset rise uses cash.', lvl: 'Beginner' },
          { q: 'Purchase of new ₹25L factory machinery belongs under which Cash Flow section?', opts: ['Operating (CFO)', 'Investing (CFI)', 'Financing (CFF)', 'None'], ans: 'B', exp: 'Capital expenditure on fixed assets sits in Investing Cash Flow.', hint: 'Long-term asset CapEx.', lvl: 'Beginner' },
          { q: 'Why do financial modelers color-code hardcoded inputs BLUE and formulas BLACK?', opts: ['Visual clarity so reviewers immediately know which assumptions can be edited safely', 'Excel crashes without blue text', 'Tax law requirement', 'To hide mistakes'], ans: 'A', exp: 'Standard modeling color conventions reduce accidental formula overwriting.', hint: 'Model audit readability.', lvl: 'Intermediate' },
          { q: 'If Accounts Payable (Vendor Credit) rises by ₹3L, how does Operating Cash Flow change?', opts: ['Increases by ₹3L (cash retained by delaying vendor payout)', 'Decreases by ₹3L', 'Decreases by ₹6L', 'Zero'], ans: 'A', exp: 'Higher supplier credit preserves company cash.', hint: 'Liability rise retains cash.', lvl: 'Intermediate' },
          { q: 'Which Excel formula cleanly switches an assumption row between Scenario 1, 2, or 3 based on a selector cell?', opts: ['=CHOOSE($C$2, Base, Bull, Bear)', '=CONCATENATE()', '=LEN()', '=PROPER()'], ans: 'A', exp: 'CHOOSE pulls the matching scenario value cleanly from one control cell.', hint: 'Index-based selection.', lvl: 'Intermediate' },
          { q: 'Your modeled Balance Sheet is off by +₹50,000 in Year 2. Where is the most likely bug?', opts: ['A balance sheet delta (like +₹50k CapEx or Dividend) was omitted or flipped sign in Cash Flow', 'Font size mismatch', 'Gridlines turned off', 'Printer offline'], ans: 'A', exp: 'Every Balance Sheet movement must reflect cleanly in Income or Cash Flow.', hint: 'Missing or flipped Cash Flow link.', lvl: 'Advanced' },
          { q: 'Paying ₹5L equity dividends and repaying ₹10L bank term loan both appear inside:', opts: ['Investing Cash Flow', 'Financing Cash Flow (CFF)', 'Operating Cash Flow', 'Gross Profit'], ans: 'B', exp: 'Capital raising, repayments, and shareholder distributions belong in CFF.', hint: 'Debt & equity financing.', lvl: 'Advanced' },
          { q: 'What does a consistently negative Free Cash Flow despite positive EBITDA indicate?', opts: ['Heavy ongoing CapEx or bloated working capital is consuming all operating cash', 'Company has excess cash', 'Zero depreciation', 'No taxes exist'], ans: 'A', exp: 'FCF = CFO - CapEx; heavy capital reinvestment drains cash despite EBITDA.', hint: 'CapEx & WC drain.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s5_gst_audit_recon',
        title: 'Advanced GST Recon (GSTR-2B / GSTR-9)',
        category: 'Taxation & Compliance',
        description: 'Master annual GST reconciliation, Rule 36(4) ITC matching, Reverse Charge (RCM), and GSTR-9 annual closing checks.',
        iconName: 'FileSpreadsheet',
        tools: ['Excel / Power Query', 'GSTR-2B & Books JSON/CSV'],
        whereUsed: ['Tax Consultancy Firms', 'Corporate Indirect Tax', 'CA Articleship'],
        englishChannel: 'ClearTax Official / FinTaxPro',
        hindiChannel: 'CA Satbir Singh / FinTaxPro',
        searchTopic: 'GSTR 2B Reconciliation GSTR 9 Annual Return GST Audit Excel',
        lessonIds: ['bcom_s5_ga1', 'bcom_s5_ga2', 'bcom_s5_ga3'],
        lessonTitles: [
          'Automated GSTR-2B vs Purchase Register Reconciliation & Missing ITC Follow-Up',
          'Reverse Charge Mechanism (RCM), Blocked Credits (Sec 17(5)) & Credit Notes',
          'Annual GSTR-9 / 9C Turnover & ITC Tie-Out Against Audited Financials'
        ],
        summaries: [
          'Cross-match hundreds of purchase invoices against GSTR-2B using Supplier GSTIN + Invoice Number.',
          'Identify blocked ITC (motor vehicles, employee food) and self-assess GST under RCM on GTA/legal fees.',
          'Tie out 12 months of GSTR-1, GSTR-3B, and Books Turnover cleanly for annual GSTR-9 filing.'
        ],
        concepts: [
          'Under Rule 36(4), you can only claim Input Tax Credit reflected in your GSTR-2B auto-drafted statement—missing vendor filings directly cost your company cash.',
          'Section 17(5) blocks ITC on staff catering, personal travel, and standard passenger cars even if billed with GST.',
          'GSTR-9 compares entire Financial Year Books vs 12 months of monthly returns so no unadjusted variance survives.'
        ],
        whyImportant: 'Indirect tax reconciliation is a top-paying core B.Com skill across CA practices and corporate tax desks.',
        codeOrFormula: [
          'Unique_Recon_Key:\n=UPPER(TRIM(Supplier_GSTIN)) & "|" & UPPER(TRIM(Invoice_No))',
          'Books_vs_2B_Diff = Books_IGST + Books_CGST + Books_SGST - GSTR2B_Total',
          'ITC_Claimable = IF(AND(In_2B="Yes", NOT(Blocked_17_5)), Eligible_ITC, 0)'
        ],
        keyTerms: [
          ['GSTR-2B', 'Static monthly auto-generated Input Tax Credit statement governing ITC claim eligibility.'],
          ['Section 17(5)', 'Blocked Credit list where GST paid cannot be claimed as Input Tax Credit.'],
          ['RCM', 'Reverse Charge Mechanism where buyer pays GST directly (e.g., GTA freight, advocate fees).'],
          ['GSTR-9', 'Annual consolidated GST return reconciling full-year books with monthly filings.']
        ],
        branches: [
          ['2B Matching', ['GSTIN+Inv Key', 'Matched vs Mismatch', 'Vendor Reminders']],
          ['Eligibility Checks', ['Sec 17(5) Blocked', '180-Day Payment Rule', 'RCM Liability']],
          ['Amendments', ['Debit/Credit Notes', 'Cross-FY Claims', 'IGST vs CGST/SGST']],
          ['Annual Close', ['GSTR-1 vs Books', '3B vs Books', 'GSTR-9 Tables']]
        ],
        realLife: [
          'Holding back payment of the GST portion on a ₹2L vendor bill until the supplier files GSTR-1 so it appears in GSTR-2B.',
          'Flagging ₹18,000 of staff Diwali lunch GST mistakenly claimed as ITC under Section 17(5).',
          'Reconciling April–March GSTR-1 turnover to Audited Financial P&L Revenue before GSTR-9 filing.'
        ],
        mistakes: [
          'Matching purchase invoices purely on Invoice Number without concatenating Supplier GSTIN (causing false collisions).',
          'Forgetting the 180-day vendor payment rule requiring ITC reversal if supplier remains unpaid.'
        ],
        practicalGoals: [
          'Build a composite-key Excel GSTR-2B vs Purchase Register reconciliation.',
          'Screen a 20-line expense sample for Section 17(5) blocked credits and RCM.',
          'Prepare a 12-month Turnover & Tax Liability tie-out sheet for GSTR-9.'
        ],
        expectedOutputs: [
          'GSTR-2B Exception & Vendor Action Sheet',
          'Blocked ITC & RCM Audit Schedule',
          'Annual GSTR-9 Tie-Out Summary'
        ],
        quizzes: [
          { q: 'Why combine `Supplier_GSTIN & "|" & Invoice_No` as the lookup key for GSTR-2B reconciliation?', opts: ['Different vendors frequently issue identical invoice numbers like "INV-001"', 'Excel forbids text keys', 'To double tax rate', 'Required for font styling'], ans: 'A', exp: 'Composite GSTIN + Invoice key uniquely identifies each invoice across suppliers.', hint: 'Prevent cross-vendor collisions.', lvl: 'Beginner' },
          { q: 'Which statement is the statutory basis for claiming monthly Input Tax Credit?', opts: ['GSTR-2B', 'Company brochure', 'GSTR-9C only', 'Bank passbook'], ans: 'A', exp: 'Monthly ITC claims must align with credits appearing in GSTR-2B.', hint: 'Static monthly ITC statement.', lvl: 'Beginner' },
          { q: 'Under Section 17(5), GST paid on employee restaurant catering is generally:', opts: ['Fully claimable as ITC', 'Blocked ITC (ineligible for credit)', 'Doubled as refund', 'Exempt from books'], ans: 'B', exp: 'Food/beverages and outdoor catering generally fall under Section 17(5) blocked credits.', hint: 'Blocked credit category.', lvl: 'Beginner' },
          { q: 'What happens if a buyer fails to pay a supplier within 180 days from invoice date after claiming ITC?', opts: ['Buyer earns bonus credit', 'Buyer must reverse the claimed ITC with applicable interest until paid', 'Vendor loses GSTIN immediately', 'Nothing happens'], ans: 'B', exp: 'Section 16(2) requires reversing ITC if payment is delayed beyond 180 days.', hint: '180-day payment condition.', lvl: 'Intermediate' },
          { q: 'Under Reverse Charge Mechanism (RCM) on Advocate legal fees, who deposits the GST to the government?', opts: ['The Advocate only', 'The Business Recipient (and may claim ITC if eligible)', 'The Bank clerk', 'No GST applies'], ans: 'B', exp: 'Under RCM, liability shifts to the business recipient.', hint: 'Recipient pays GST.', lvl: 'Intermediate' },
          { q: 'If a vendor uploaded an invoice in GSTR-1 with ₹18,000 IGST instead of ₹9,000 CGST + ₹9,000 SGST, what should you do?', opts: ['Ignore and claim anyway', 'Place in Mismatch bucket and ask vendor to amend / issue clarification', 'Delete your Purchase Register', 'Pay ₹36,000 twice'], ans: 'B', exp: 'Head mismatches between IGST and CGST/SGST must be flagged cleanly.', hint: 'Tax head accuracy.', lvl: 'Intermediate' },
          { q: 'During GSTR-9 annual tie-out, Books Turnover is ₹5.20 Cr while GSTR-1 is ₹5.00 Cr because a ₹20L March invoice was reported in April GSTR-1. How is it handled?', opts: ['Show as a reconciling cross-FY timing difference in GSTR-9/9C schedules', 'Delete ₹20L revenue from Audited P&L', 'Pay double penalty', 'Ignore'], ans: 'A', exp: 'Timing adjustments disclosed cleanly in GSTR-9/9C bridge Books to monthly returns.', hint: 'Cross-year timing bridge.', lvl: 'Advanced' },
          { q: 'Why test `TRIM()` and uppercase cleaning before matching GSTR-2B Excel exports?', opts: ['Trailing spaces or lowercase letters break exact XLOOKUP matches', 'TRIM converts currency to USD', 'Uppercase changes tax percentage', 'To shrink sheet size'], ans: 'A', exp: 'Hidden spaces or case mismatch cause false "Not in 2B" errors.', hint: 'Clean string normalization.', lvl: 'Advanced' },
          { q: 'When a supplier issues a GST Credit Note for returned goods, what must the buyer do?', opts: ['Reduce Input Tax Credit accordingly in the books and GSTR-3B', 'Claim extra ITC', 'Book as Fixed Asset', 'Ignore'], ans: 'A', exp: 'Supplier Credit Notes reduce eligible buyer Input Tax Credit.', hint: 'ITC reduction on returns.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s5_wealth_advisory',
        title: 'Equity, Mutual Funds & Wealth Advisory',
        category: 'Financial Markets',
        description: 'Understand NISM wealth concepts, Mutual Fund metrics (CAGR, XIRR, Sharpe, Expense Ratio), asset allocation & tax rules.',
        iconName: 'Landmark',
        tools: ['Excel XIRR Calculator', 'AMFI Factsheets'],
        whereUsed: ['Wealth Management', 'Banking Relationship Managers', 'Fintech Investing Platforms'],
        englishChannel: 'Varsity by Zerodha / Shankar Nath',
        hindiChannel: 'CA Rachana Ranade / Pranjal Kamra',
        searchTopic: 'Mutual Fund XIRR Sharpe Ratio Asset Allocation India BCom',
        lessonIds: ['bcom_s5_wa1', 'bcom_s5_wa2', 'bcom_s5_wa3'],
        lessonTitles: [
          'SIP vs Lumpsum Returns: CAGR vs XIRR Calculation in Excel',
          'Evaluating Mutual Funds: Expense Ratio, Alpha, Beta & Sharpe Ratio',
          'Client Risk Profiling, Goal-Based Asset Allocation & Capital Gains Basics'
        ],
        summaries: [
          'Compute exact annualized SIP returns using Excel `XIRR` instead of misleading absolute returns.',
          'Compare Regular vs Direct plans, Expense Ratios, downside volatility, and risk-adjusted Sharpe Ratio.',
          'Construct balanced Equity/Debt/Gold goal portfolios aligned to horizon and tax efficiency.'
        ],
        concepts: [
          'You cannot use simple CAGR when someone invests ₹10,000 every month via SIP—each installment compounds for a different period, making Excel `XIRR` essential.',
          'A 1% difference in Expense Ratio compounded over 20 years quietly consumes nearly 18–20% of ending retirement wealth.',
          'Asset Allocation (matching equity volatility to >5-year goals and liquid debt to <2-year goals) protects clients from panic selling.'
        ],
        whyImportant: 'Prepares B.Com students for Banking RM, Wealth Advisory, Equity Ops, and NISM V-A certification roles.',
        codeOrFormula: [
          'SIP Annualized Return:\n=XIRR(Cashflow_Column, Date_Column)\n(Outflows negative -10000, Final Valuation positive +Val)',
          'CAGR:\n=(Ending_Value / Beginning_Value)^(1 / Years) - 1',
          'Sharpe_Ratio = (Portfolio_Return - Risk_Free_Rate) / Std_Deviation'
        ],
        keyTerms: [
          ['XIRR', 'Extended Internal Rate of Return measuring true annualized yield on irregular or monthly SIP cashflows.'],
          ['Expense Ratio', 'Annual fee percentage deducted by an AMC from fund NAV to manage investments.'],
          ['Sharpe Ratio', 'Excess return earned per unit of total volatility (standard deviation).'],
          ['Asset Allocation', 'Dividing capital across Equity, Debt, Cash, and Gold based on goal horizon & risk appetite.']
        ],
        branches: [
          ['Return Math', ['Absolute vs CAGR', 'SIP XIRR Function', 'Rolling Returns']],
          ['Fund Screening', ['Direct vs Regular', 'Alpha & Beta', 'Sharpe Ratio']],
          ['Client Planning', ['Emergency Fund', 'Horizon Matching', 'Rebalancing']],
          ['Tax & Rules', ['STCG vs LTCG', 'ELSS Lock-in', 'SEBI Risk-o-Meter']]
        ],
        realLife: [
          'Calculating a client 5-year ₹15,000/month SIP portfolio yield accurately using Excel `XIRR`.',
          'Showing how shifting an emergency corpus out of volatile Small Cap funds into Liquid Debt avoids crash losses.',
          'Comparing two Large Cap funds on 5-year Rolling Returns rather than cherry-picked 1-year peaks.'
        ],
        mistakes: [
          'Forgetting minus signs on SIP investment outflows inside Excel `XIRR`, triggering `#NUM!` error.',
          'Chasing last year #1 top performer without checking risk, expense ratio, or rolling consistency.'
        ],
        practicalGoals: [
          'Build an Excel SIP tracker computing accurate `XIRR` across 24 monthly dates.',
          'Compare 3 mutual fund factsheets on Expense Ratio, Beta, and Sharpe Ratio.',
          'Design a 3-goal client asset allocation plan (1-yr, 4-yr, 12-yr goals).'
        ],
        expectedOutputs: [
          'Verified SIP XIRR Calculator',
          'Mutual Fund Risk-Return Comparison Sheet',
          'Client Goal Allocation Proposal'
        ],
        quizzes: [
          { q: 'Which Excel function accurately calculates annualized return for monthly SIP investments?', opts: ['=CAGR()', '=XIRR(values, dates)', '=AVERAGE()', '=PMT()'], ans: 'B', exp: 'XIRR handles dated cash flows of varying durations accurately.', hint: 'Dated irregular/SIP cashflows.', lvl: 'Beginner' },
          { q: 'Why does Excel `XIRR` return `#NUM!` if every cash flow in your column is positive?', opts: ['XIRR requires at least one negative investment outflow and one positive redemption/value inflow', 'Excel lacks dates', 'Percentages are disabled', 'Needs currency symbol'], ans: 'A', exp: 'Investments must be negative (-) and ending value positive (+).', hint: 'Sign convention check.', lvl: 'Beginner' },
          { q: 'Direct Mutual Fund plans generally earn higher returns than Regular plans of the same scheme because:', opts: ['They buy different stocks', 'Lower Expense Ratio (no distributor commission deducted)', 'SEBI guarantees double return', 'Zero taxes apply'], ans: 'B', exp: 'Lower annual expense ratio compounds directly into higher NAV.', hint: 'No intermediary commission.', lvl: 'Beginner' },
          { q: 'Fund A has Sharpe Ratio 1.4 and Fund B has Sharpe Ratio 0.6. Which delivered better return per unit of risk?', opts: ['Fund B', 'Fund A', 'Both equal', 'Cannot compare'], ans: 'B', exp: 'Higher Sharpe Ratio reflects superior risk-adjusted excess return.', hint: 'Return per unit volatility.', lvl: 'Intermediate' },
          { q: 'A client needs ₹8 Lakhs guaranteed in 9 months for college fees. Which asset allocation fits best?', opts: ['100% Small Cap Equity', 'Liquid / Short-Term High-Quality Debt Fund', 'Crypto tokens', '10-year locked infrastructure fund'], ans: 'B', exp: 'Short horizons under 1 year cannot tolerate equity drawdown risk.', hint: 'Capital preservation first.', lvl: 'Intermediate' },
          { q: 'Why are 5-year Rolling Returns superior to Point-to-Point returns when evaluating equity funds?', opts: ['Rolling returns eliminate start/end-date cherry-picking bias across market cycles', 'Rolling returns are always larger', 'They ignore expense ratio', 'Point-to-point uses no dates'], ans: 'A', exp: 'Rolling windows show consistency regardless of when an investor entered.', hint: 'Consistency across cycles.', lvl: 'Intermediate' },
          { q: 'If Equity surges during a bull run pushing a balanced 60:40 portfolio to 78:22, what does disciplined Rebalancing do?', opts: ['Buys even more equity', 'Trims excess equity gains back toward 60:40 target to control risk', 'Sells everything to cash', 'Deletes debt funds'], ans: 'B', exp: 'Rebalancing systematically books high gains and restores target risk posture.', hint: 'Restore target risk mix.', lvl: 'Advanced' },
          { q: 'A fund carries Beta = 1.35 against Nifty 50. If Nifty falls 10%, how much is this fund expected to move purely from market sensitivity?', opts: ['-7.4%', '-13.5%', '+13.5%', '0%'], ans: 'B', exp: '1.35 × (-10%) = -13.5% higher downside sensitivity.', hint: 'Multiply Beta by index move.', lvl: 'Advanced' },
          { q: 'Why maintain a 6-month Emergency Cash/Liquid buffer BEFORE starting aggressive equity SIPs?', opts: ['Prevents forced selling of equity funds at market lows during job or medical shocks', 'Banks pay 50% on savings', 'Mandatory by GST Act', 'Improves Excel speed'], ans: 'A', exp: 'Liquidity prevents interrupting long-term compounding during emergencies.', hint: 'Avoid distress selling.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s5_cloud_erp',
        title: 'Cloud ERP Accounting (Zoho Books / QuickBooks)',
        category: 'Accounting Software',
        description: 'Manage cloud SaaS ledgers: bank feeds, automated recurring invoicing, multi-currency entries, and role permissions.',
        iconName: 'Cloud',
        tools: ['Zoho Books Free/Trial', 'QuickBooks Online Workflows'],
        whereUsed: ['US/UK Accounting KPOs', 'SaaS & D2C Startups', 'Virtual CFO Practices'],
        englishChannel: 'Zoho Books Official / Hector Garcia CPA',
        hindiChannel: 'Accounting Masterclass / MyOnlineCA',
        searchTopic: 'Zoho Books QuickBooks Online Cloud Accounting Bank Feeds Tutorial',
        lessonIds: ['bcom_s5_ce1', 'bcom_s5_ce2', 'bcom_s5_ce3'],
        lessonTitles: [
          'Cloud Chart of Accounts Setup, Item Masters & Automated Recurring Invoices',
          'Live Bank Feed Rules, Payment Gateway Payout Clearing & Multi-Currency FX',
          'User Roles, Approval Workflows, Client Portals & Audit Trail Logs'
        ],
        summaries: [
          'Configure cloud customer/vendor profiles, tax codes, and auto-scheduled monthly retainer invoices.',
          'Match bank statement feeds using categorization rules and handle USD-to-INR forex gain/loss.',
          'Lock past accounting periods, separate maker-checker roles, and inspect user audit trails.'
        ],
        concepts: [
          'Global remote KPO firms hire thousands of Indian B.Com graduates who know Cloud ERP tools like QuickBooks Online and Zoho Books.',
          'Automated Bank Feeds pull daily bank lines directly into a review queue where smart rules auto-suggest ledgers.',
          'Handling Payment Gateway clearing accounts (Razorpay/Stripe) cleanly separates Gross Sales, Gateway Fees, and Net Bank Payouts.'
        ],
        whyImportant: 'Opens high-paying remote bookkeeping, international KPO, and modern startup finance controller jobs.',
        codeOrFormula: [
          'Gateway Clearing Entry:\nGross Sale ₹1,000 -> Clearing A/c | Gateway Fee ₹24 -> Expense | Net Bank Deposit ₹976',
          'Realized Forex Gain/Loss:\nInvoice $1,000 @ ₹83.00 = ₹83,000 | Received @ ₹83.60 = ₹83,600 -> Cr. FX Gain ₹600',
          'Period Lock Rule: Lock_Date = End of Reconciled Month -> Prevent Backdated Edits'
        ],
        keyTerms: [
          ['Bank Feed Rules', 'Automated conditions tagging recurring bank deposits/charges to pre-set ledgers.'],
          ['Undeposited / Clearing A/c', 'Temporary bridge matching gross gateway sales against net bank settlements.'],
          ['Realized FX Gain/Loss', 'Rupee difference between invoice booking exchange rate and actual bank receipt rate.'],
          ['Period Lock', 'Security setting blocking staff from editing transactions in already-closed months.']
        ],
        branches: [
          ['Cloud Setup', ['Org & Tax Codes', 'Recurring Invoices', 'Customer Portals']],
          ['Bank Automation', ['Feed Connections', 'Rule Engine', 'Clearing Accounts']],
          ['Global Ops', ['Multi-Currency', 'Realized FX Gain', '1099 / TDS Tags']],
          ['Governance', ['Maker-Checker', 'Period Lock', 'Activity Audit Log']]
        ],
        realLife: [
          'Reconciling 300 daily Razorpay settlements inside Zoho Books using a Settlement Clearing Account.',
          'Booking a $2,500 US SaaS export invoice and recording realized ₹1,250 FX gain upon wire arrival.',
          'Setting an automatic Bank Rule tagging monthly AWS hosting charges cleanly.'
        ],
        mistakes: [
          'Booking net Razorpay bank deposit directly as Sales (understating true Sales and hiding gateway fees).',
          'Leaving closed FY months unlocked so junior staff accidentally alter filed GST numbers.'
        ],
        practicalGoals: [
          'Design a Cloud Chart of Accounts with Payment Gateway Clearing & Forex ledgers.',
          'Map 10 automated Bank Feed categorization rules + Gateway fee split.',
          'Configure a Maker-Checker Role & Period Lock governance checklist.'
        ],
        expectedOutputs: [
          'Cloud ERP Chart & Tax Map',
          'Gateway Clearing & FX Workflow',
          'Period-Lock & Audit Control Policy'
        ],
        quizzes: [
          { q: 'Why use a Payment Gateway Clearing Account for ₹10,000 online sales settled net as ₹9,764?', opts: ['So Gross Sales show full ₹10,000 and ₹236 fee is tracked separately', 'To hide sales from bank', 'Banks disallow gross accounting', 'To delete GST'], ans: 'A', exp: 'Booking only net cash understates revenue and conceals payment processing charges.', hint: 'Gross sales + separate fee.', lvl: 'Beginner' },
          { q: 'What is the purpose of Cloud Bank Feed Rules?', opts: ['Automatically categorize repetitive bank lines (like rent or SaaS bills) to save entry time', 'Delete bank statements', 'Change interest rates', 'Print paper cheques'], ans: 'A', exp: 'Rules speed up reconciliation while preserving review before confirmation.', hint: 'Automated ledger suggestion.', lvl: 'Beginner' },
          { q: 'Once March 31 GST & MIS close is finalized, what should the admin enable in Cloud ERP?', opts: ['Transaction Lock / Period Lock Date', 'Delete all users', 'Turn off backups', 'Change base currency'], ans: 'A', exp: 'Lock dates protect finalized prior periods against accidental backdated changes.', hint: 'Protect closed books.', lvl: 'Beginner' },
          { q: 'You billed an overseas client $1,000 at ₹83/USD (₹83,000) and received wire settlement at ₹84/USD (₹84,000). What is the extra ₹1,000?', opts: ['Realized Foreign Exchange Gain', 'Interest Expense', 'Bad Debt', 'Sales Return'], ans: 'A', exp: 'Favorable currency movement upon settlement creates Realized FX Gain.', hint: 'Currency settlement difference.', lvl: 'Intermediate' },
          { q: 'In Maker-Checker governance, why restrict Invoice Approval rights separately from Data Entry?', opts: ['Prevents single-person errors or unauthorized vendor payouts', 'Makes software slower', 'Increases printing paper', 'Avoids backups'], ans: 'A', exp: 'Segregation of duties detects mistakes and fraud early.', hint: 'Dual control.', lvl: 'Intermediate' },
          { q: 'Why inspect the Cloud ERP Activity / Audit Log before finalizing quarterly books?', opts: ['Reveals who modified, backdated, or voided invoices after initial entry', 'Measures monitor brightness', 'Updates tax rates', 'Counts customers'], ans: 'A', exp: 'Audit logs track every user edit with timestamps.', hint: 'User change tracking.', lvl: 'Intermediate' },
          { q: 'What causes a Bank Reconciliation discrepancy even when Bank Feed auto-imported all transactions?', opts: ['A duplicate manual bill payment was entered alongside the bank feed line without matching', 'Cloud timezone is always 10 years off', 'Cash balances never match', 'Currency turns invalid'], ans: 'A', exp: 'Creating new entries instead of matching to existing bills duplicates transactions.', hint: 'Match vs Create error.', lvl: 'Advanced' },
          { q: 'How should automatic recurring monthly SaaS retainer invoices save time while keeping accuracy?', opts: ['Auto-generate drafts or send with fixed pricing, payment links, and GST rules every 1st of month', 'Send blank PDFs', 'Skip tax codes', 'Bill random clients'], ans: 'A', exp: 'Recurring templates standardize monthly billing without manual repetition.', hint: 'Scheduled subscription billing.', lvl: 'Advanced' },
          { q: 'When closing an Indian export startup month in Zoho Books, which document links $ invoice to INR bank credit?', opts: ['FIRC / Bank Advice + Export LUT Invoice reference', 'Employee attendance sheet', 'Lunch menu', 'Office lease only'], ans: 'A', exp: 'Bank realization certificate / advice ties export invoice to inward FX credit.', hint: 'Export realization proof.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s5_forensic_fraud',
        title: 'Forensic Accounting & Fraud Red Flags',
        category: 'Audit & Risk',
        description: 'Detect Benford Law anomalies, duplicate vendor payments, ghost employees, and revenue channel stuffing.',
        iconName: 'ShieldAlert',
        tools: ['Excel Forensic Formulas', 'Benford Check Template'],
        whereUsed: ['Forensic Audit Teams', 'Big-4 Risk Advisory', 'Internal Vigilance'],
        englishChannel: 'Accounting Stuff / ACFE Insights',
        hindiChannel: 'CA Kapil Goyal / Finology Legal',
        searchTopic: 'Forensic Accounting Fraud Red Flags Benford Law Excel',
        lessonIds: ['bcom_s5_ff1', 'bcom_s5_ff2', 'bcom_s5_ff3'],
        lessonTitles: [
          'The Fraud Triangle & Procurement Schemes (Shell Vendors, Split POs)',
          'Excel Forensic Tests: Duplicate Bank Accounts, Weekend Entries & Round Amounts',
          'Benford Law First-Digit Testing & Revenue Channel Stuffing Indicators'
        ],
        summaries: [
          'Understand Pressure, Opportunity, Rationalization and common vendor kickback/ghost billing tricks.',
          'Write Excel forensic flags catching split invoices just below approval limits and duplicate vendor PANs.',
          'Spot unnatural digit patterns via Benford Law and fake year-end quarter-end sales spikes.'
        ],
        concepts: [
          'Fraud rarely looks like "Stealing Cash"—in companies it hides inside Split Purchase Orders (₹49,500 bills bypassing a ₹50,000 CFO limit) or two vendors sharing one bank account.',
          'Benford Law shows natural financial numbers start with digit "1" ~30.1% of the time and digit "9" only ~4.6%; fabricated numbers violate this curve.',
          'Channel Stuffing dumps excess unsold goods onto friendly dealers on March 30, only to accept quiet sales returns on April 5.'
        ],
        whyImportant: 'Equips future auditors and finance managers with investigative data-analytics reflexes beyond routine compliance.',
        codeOrFormula: [
          'Split PO Check:\n=COUNTIFS(Vendor_Col, A2, Date_Col, B2) > 1 (Multiple bills same day)',
          'Leading Digit (Benford):\n=VALUE(LEFT(TEXT(ABS(Amount),"0"),1))',
          'Threshold Avoidance Flag:\n=AND(Amount>=45000, Amount<50000)'
        ],
        keyTerms: [
          ['Fraud Triangle', 'Pressure, Opportunity, and Rationalization driving occupational fraud.'],
          ['Split PO / Smurfing', 'Breaking a ₹95,000 purchase into two ₹47,500 bills to bypass ₹50,000 manager sign-off.'],
          ['Benford Law', 'Natural distribution of leading digits (1 ≈ 30.1% down to 9 ≈ 4.6%) in authentic ledgers.'],
          ['Channel Stuffing', 'Pulling future demand into March via aggressive discounts or side-letter return promises.']
        ],
        branches: [
          ['Vendor Fraud', ['Shared Bank/Phone', 'Split PO Bills', 'Shell Addresses']],
          ['Payroll Fraud', ['Ghost Employees', 'Duplicate PAN/Bank', 'Overtime Spikes']],
          ['Data Forensics', ['Benford 1st Digit', 'Weekend Postings', 'Round-Number Flags']],
          ['Revenue Fraud', ['March 31 Spikes', 'April Credit Notes', 'Related Parties']]
        ],
        realLife: [
          'Uncovering an employee own side-company in Vendor Master by matching Employee Bank Account = Vendor Bank Account in Excel.',
          'Flagging 14 consecutive ₹49,800 stationery invoices submitted to dodge a ₹50,000 director approval.',
          'Detecting artificial revenue inflation when 35% of Q4 sales are reversed via Credit Notes in April Week 1.'
        ],
        mistakes: [
          'Assuming big audit errors only happen in million-rupee invoices while missing systematic ₹49,500 threshold splitting.',
          'Applying Benford Law to fixed-price items (like identical ₹999 subscriptions) where naturally every invoice starts with 9.'
        ],
        practicalGoals: [
          'Run cross-master Excel check matching Vendor Master bank accounts against Employee Payroll bank accounts.',
          'Write Threshold-Avoidance (`₹45k–₹49.9k`) and Weekend Posting forensic flags.',
          'Plot leading-digit Benford frequencies across 500 expense vouchers to flag anomalies.'
        ],
        expectedOutputs: [
          'Vendor-Employee Conflict Match Report',
          'Split-PO & Weekend Voucher Red-Flag Log',
          'Benford First-Digit Anomaly Chart'
        ],
        quizzes: [
          { q: 'A manager approval is required at ₹50,000, and a clerk submits three ₹49,500 invoices to the same vendor on Tuesday. What red flag is this?', opts: ['Normal discount', 'Split Invoice / Threshold Avoidance', 'Depreciation error', 'GST refund'], ans: 'B', exp: 'Splitting bills just below approval limits bypasses senior oversight.', hint: 'Threshold dodging.', lvl: 'Beginner' },
          { q: 'How can an Excel analyst quickly detect a Ghost Employee or secret self-owned vendor?', opts: ['Match Bank Account Numbers, Mobile Numbers, and PANs across Employee & Vendor Masters', 'Sort names alphabetically', 'Check office air conditioning', 'Count rows'], ans: 'A', exp: 'Cross-matching identifiers reveals hidden employee-vendor overlaps.', hint: 'Cross-master ID match.', lvl: 'Beginner' },
          { q: 'What are the three elements of the classic Fraud Triangle?', opts: ['Sales, Cost, Tax', 'Pressure, Opportunity, Rationalization', 'Cash, Bank, Inventory', 'Debit, Credit, Balance'], ans: 'B', exp: 'Donald Cressey Fraud Triangle pairs Pressure, Opportunity, and Rationalization.', hint: 'Psychological + control factors.', lvl: 'Beginner' },
          { q: 'Under Benford Law, approximately what % of natural accounting figures start with the leading digit "1"?', opts: ['5%', '11.1%', '30.1%', '90%'], ans: 'C', exp: 'Natural datasets follow logarithmic distribution (~30.1% start with 1, ~4.6% with 9).', hint: 'Highest leading digit share.', lvl: 'Intermediate' },
          { q: 'Why should Benford Law NOT be applied to fixed-rate ₹499 monthly internet fees?', opts: ['Naturally non-random fixed prices violate Benford assumptions', 'Excel lacks 4', 'Internet bills are tax free', 'Only negative numbers work'], ans: 'A', exp: 'Benford requires wide-ranging unconstrained amounts, not fixed catalog prices.', hint: 'Natural variation needed.', lvl: 'Intermediate' },
          { q: 'Huge sales recorded March 29–31 followed by massive Sales Return Credit Notes in April 1–10 strongly suggests:', opts: ['Channel Stuffing / Fictitious Quarter-End Sales', 'Great customer service', 'Lower GST rates', 'Zero inventory'], ans: 'A', exp: 'Reversing year-end shipments early in the new year signals artificial revenue boosting.', hint: 'Premature year-end sales.', lvl: 'Intermediate' },
          { q: 'Which Excel formula extracts the first non-zero leading digit of positive value in A2 for Benford testing?', opts: ['=VALUE(LEFT(TEXT(ABS(A2),"0"),1))', '=RIGHT(A2,1)', '=SUM(A2)', '=LEN(A2)'], ans: 'A', exp: 'LEFT(..., 1) on cleaned absolute integer string extracts leading digit.', hint: 'Extract leftmost digit.', lvl: 'Advanced' },
          { q: 'Why do forensic auditors inspect journal entries posted at 11:30 PM on Sundays by non-finance IDs?', opts: ['Unusual off-hours and unauthorized user postings often conceal override fraud', 'Sundays have cheaper electricity', 'Excel locks on Monday', 'GST portal mandates Sundays'], ans: 'A', exp: 'Timestamp and user-ID anomalies signal bypassed controls.', hint: 'Off-hours control override.', lvl: 'Advanced' },
          { q: 'Which internal control weakens Opportunity inside the Fraud Triangle fastest?', opts: ['Segregation of Duties + mandatory approval workflows + surprise reconciliations', 'Telling employees to be honest once a year', 'Removing passwords', 'Using one shared admin login'], ans: 'A', exp: 'Strong controls directly eliminate Opportunity.', hint: 'Reduce control opportunity.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s5_cap_budget',
        title: 'Corporate Capital Budgeting & Project Eval',
        category: 'Corporate Finance',
        description: 'Evaluate multi-year factory, store, or IT investments using NPV, IRR, Payback, and WACC discounting in Excel.',
        iconName: 'Calculator',
        tools: ['Excel Finance Functions (NPV, IRR)'],
        whereUsed: ['Corporate Strategy', 'Project Finance', 'CapEx Approval Committees'],
        englishChannel: 'Corporate Finance Institute / Professor Ryan',
        hindiChannel: 'Accounting Masterclass / Valuation School',
        searchTopic: 'Capital Budgeting NPV IRR Payback Period Excel India',
        lessonIds: ['bcom_s5_cb1', 'bcom_s5_cb2', 'bcom_s5_cb3'],
        lessonTitles: [
          'Time Value of Money, Cost of Capital (WACC) & Incremental Cash Flows',
          'Calculating Payback, NPV & IRR Correctly in Excel (Avoiding the NPV T0 Trap!)',
          'Sensitivity Matrix & Mutually Exclusive Project Decision Memo'
        ],
        summaries: [
          'Distinguish sunk costs from incremental cash inflows when evaluating new business projects.',
          'Compute Excel NPV properly (discounting Year 1..N cash flows, then subtracting Year 0 CapEx) alongside IRR.',
          'Build 2-way Excel Data Tables showing how project NPV holds up if Sales drop or WACC rises.'
        ],
        concepts: [
          'Excel `=NPV(rate, C1:CN)` starts discounting at Year 1, NOT Year 0—putting Year 0 outflow inside Excel `=NPV()` is one of the most famous finance interview mistakes!',
          'A ₹10 Lakh market research survey already paid last month is a Sunk Cost and never belongs inside future go/no-go project cash flows.',
          'When NPV > 0 at the company WACC hurdle rate, the project creates real shareholder value.'
        ],
        whyImportant: 'Core commercial decision skill for Treasury, Project Appraisal, and MBA-ready Corporate Finance tracks.',
        codeOrFormula: [
          'Correct Excel NPV:\n=NPV(WACC, CF_Year1:CF_Year5) + CF_Year0\n(where CF_Year0 is negative e.g. -1000000)',
          'IRR Check:\n=IRR(CF_Year0:CF_Year5) > WACC_Hurdle',
          'Discounted Payback: Year when Cumulative Discounted Cash Flow turns >= 0'
        ],
        keyTerms: [
          ['NPV (Net Present Value)', 'Present value of future net cash inflows minus initial Year 0 capital outlay.'],
          ['IRR', 'Discount rate making project NPV exactly equal to zero.'],
          ['Sunk Cost', 'Past irrecoverable spend that must be excluded from forward project decisions.'],
          ['WACC', 'Weighted Average Cost of Capital serving as the minimum acceptable hurdle rate.']
        ],
        branches: [
          ['Cash Flow Rules', ['Incremental Only', 'Ignore Sunk Costs', 'Tax Shield Effect']],
          ['Decision Metrics', ['Excel NPV T0 Fix', 'IRR vs Hurdle', 'Payback Period']],
          ['Capital Rationing', ['Profitability Index', 'Mutually Exclusive', 'Scale Differences']],
          ['Risk Testing', ['Break-even Volume', 'WACC Sensitivity', 'Executive Memo']]
        ],
        realLife: [
          'Evaluating whether opening a ₹40 Lakh new retail branch beats your 12% Cost of Capital.',
          'Fixing a junior analyst mistake that mispriced NPV by discounting Year 0 machinery cost by 1 year.',
          'Comparing an automated packing machine (high upfront cost, low running cost) vs manual line.'
        ],
        mistakes: [
          'Including Year 0 CapEx inside `=NPV(rate, C0:C5)` instead of adding `C0` outside `NPV()`.',
          'Using Accounting Net Profit instead of After-Tax Cash Flow (forgetting Depreciation add-back & working capital).'
        ],
        practicalGoals: [
          'Build a 5-year store expansion cash flow schedule ignoring past sunk survey fees.',
          'Calculate Payback, correct Excel NPV, IRR, and Profitability Index.',
          'Construct a sensitivity grid varying WACC (10%–16%) vs Revenue growth.'
        ],
        expectedOutputs: [
          'Incremental Project Cash Flow Table',
          'Verified NPV/IRR Evaluation Sheet',
          'CapEx Sensitivity & Decision Memo'
        ],
        quizzes: [
          { q: 'With Year 0 CapEx in B2 (-₹5,00,000) and Year 1–5 inflows in C2:G2, what is the CORRECT Excel NPV formula?', opts: ['=NPV(12%, B2:G2)', '=NPV(12%, C2:G2) + B2', '=IRR(C2:G2)', '=SUM(B2:G2)'], ans: 'B', exp: 'Excel NPV discounts from period 1 onward, so Year 0 (B2) must be added outside.', hint: 'Keep Year 0 outside NPV().', lvl: 'Beginner' },
          { q: 'Should a ₹2,00,000 feasibility study paid 3 months ago be included as an outflow when deciding today to launch or cancel?', opts: ['Yes, double it', 'No—it is an irrecoverable Sunk Cost regardless of today choice', 'Only if tax rate is 30%', 'Yes, in Year 5'], ans: 'B', exp: 'Sunk costs cannot be recovered either way and should not distort forward ROI.', hint: 'Irrecoverable past cost.', lvl: 'Beginner' },
          { q: 'If Project NPV is +₹3,40,000 at a 12% WACC hurdle rate, what does it mean?', opts: ['Project loses money', 'Project earns MORE than 12% required return and adds ₹3.4L net present wealth', 'IRR is below 12%', 'Payback is infinite'], ans: 'B', exp: 'Positive NPV means returns exceed cost of capital.', hint: 'Value creation above hurdle.', lvl: 'Beginner' },
          { q: 'When comparing two mutually exclusive projects of vastly different sizes (₹10L vs ₹1Cr), which metric decides total value added?', opts: ['NPV (higher absolute rupee value created)', 'Raw Payback days only', 'Project name length', 'Simple average return'], ans: 'A', exp: 'NPV measures absolute wealth added, resolving IRR scale distortion.', hint: 'Rupee wealth maximization.', lvl: 'Intermediate' },
          { q: 'Why does Depreciation still matter in Capital Budgeting cash flows even though it is non-cash?', opts: ['It reduces taxable profit, creating real Cash Tax Savings (Depreciation Tax Shield)', 'It enters bank account directly', 'Banks require it for branding', 'It has zero impact'], ans: 'A', exp: 'Depreciation lowers cash taxes paid by `Dep × Tax Rate`.', hint: 'Tax shield cash impact.', lvl: 'Intermediate' },
          { q: 'Under Capital Rationing (limited ₹50L CapEx budget across 5 independent projects), which ratio ranks efficiency per rupee spent?', opts: ['Profitability Index (PV of Future CFs / Initial Outlay)', 'Debt Ratio', 'Current Ratio', 'Gross Margin %'], ans: 'A', exp: 'Profitability Index selects highest present value bang-per-rupee invested.', hint: 'Value per rupee invested.', lvl: 'Intermediate' },
          { q: 'Why can unconventional projects (with big Year 0 CapEx, Year 1–3 inflows, and huge Year 4 factory cleanup outflow) produce multiple IRRs?', opts: ['Cash flow sign changes more than once cause multiple mathematical IRR roots; rely on NPV/MIRR', 'Excel ran out of rows', 'WACC turned negative', 'Depreciation vanished'], ans: 'A', exp: 'Multiple sign flips yield ambiguous IRRs; NPV remains reliable.', hint: 'Sign flip math trap.', lvl: 'Advanced' },
          { q: 'If a project recovers initial outlay in 2.4 years on Simple Payback, why is Discounted Payback always longer?', opts: ['Future inflows are worth less in today rupees after discounting by WACC', 'Discounting increases cash flows', 'Year 0 gets bigger', 'Taxes vanish'], ans: 'A', exp: 'Present value of each future inflow is smaller than nominal rupee value.', hint: 'Time value shrinkage.', lvl: 'Advanced' },
          { q: 'In a CapEx Board Memo, what belongs right alongside NPV = +₹12L?', opts: ['Key risk sensitivities (e.g., break-even utilization % & downside WACC impact)', 'Only clip art icons', 'Employee phone list', 'Previous month rent bill'], ans: 'A', exp: 'Decision makers need to see which assumption could flip NPV negative.', hint: 'Downside risk clarity.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 6,
    semesterLabel: 'Semester 6',
    subtitle: 'Capstone Commerce Portfolio: End-to-End Books, Statutory Audit Pack, BI Executive Suite, E-Com Settlements, Fintech Recon & Interview Prep',
    modules: [
      buildCompactCourse({
        id: 'bcom_s6_full_books',
        title: 'Capstone: End-to-End Company Books',
        category: 'Capstone Project',
        description: 'Close a complete 12-month SME accounting cycle: Opening Balance Sheet -> Vouchers -> GST/TDS -> Schedule III Final Accounts.',
        iconName: 'Award',
        tools: ['Tally / Excel Accounting Pack'],
        whereUsed: ['Job Portfolio Showcase', 'SME Finance Controller', 'CA Firm Readiness'],
        englishChannel: 'Accounting Stuff / Farhat Accounting',
        hindiChannel: 'Accounting Masterclass / Accounting Expert',
        searchTopic: 'End to End Company Accounting Cycle Finalization India Project',
        lessonIds: ['bcom_s6_fb1', 'bcom_s6_fb2', 'bcom_s6_fb3'],
        lessonTitles: [
          'Setting Up Opening Balances & Recording 30 Multi-Tax Commercial Transactions',
          'Year-End Adjustments: Depreciation, Bad Debt Provision, Prepaid & GST Set-Off',
          'Publishing Final Schedule III P&L, Balance Sheet & Audit-Ready Ledger Binder'
        ],
        summaries: [
          'Carry forward prior closing balances and post sales, purchases, salaries, TDS, and assets accurately.',
          'Pass closing entries for WDV Depreciation, Provision for Doubtful Debts, and GST ITC utilization.',
          'Generate clean Balance Sheet, P&L, and Cash Flow Statement tied to ₹0.00 trial balance variance.'
        ],
        concepts: [
          'Real employers rarely test isolated definitions—they ask: "Can you take an unadjusted Trial Balance, pass 6 year-end adjustments, and finalize the Balance Sheet?"',
          'GST Output Liability must be set off accurately in statutory order (IGST credit first, then CGST/SGST rules) before computing Net Cash GST payable.',
          'Documenting every year-end working paper makes your capstone portfolio verifiable in interviews.'
        ],
        whyImportant: 'Unifies every prior B.Com accounting, Excel, GST, and TDS skill into one portfolio-ready company closing project.',
        codeOrFormula: [
          'GST Set-Off Priority:\nUse IGST ITC -> IGST -> CGST/SGST\nThen CGST ITC -> CGST -> IGST (Never Cross CGST <-> SGST)',
          'Doubtful Debt Provision:\nClosing_Provision = 5% * Eligible_Debtors -> Adjust P&L Delta Only',
          'Final Check: Assets == Liabilities + Equity + Net_Profit'
        ],
        keyTerms: [
          ['Year-End Close', 'Finalizing all adjusting entries, tax provisions, and statutory schedules at FY end.'],
          ['GST Set-Off Rule', 'Statutory hierarchy determining how Input IGST/CGST/SGST offsets Output tax liability.'],
          ['Adjusted Trial Balance', 'Post-adjustment balance summary feeding Schedule III P&L and Balance Sheet.'],
          ['Final Accounts Binder', 'Complete PDF/Excel pack showing Statements, Notes, and Working Schedules.']
        ],
        branches: [
          ['Cycle Start', ['Opening BS Tie', '30 Multi-Type Entries', 'Bank Recon']],
          ['Closing Entries', ['WDV Depreciation', 'TDS & Accruals', 'GST Set-Off']],
          ['Statements', ['Schedule III P&L', 'Balance Sheet', 'Cash Flow']],
          ['Portfolio Pack', ['Notes to Accounts', 'Working Papers', 'Interview Pitch']]
        ],
        realLife: [
          'Walking into a B.Com placement interview holding a clean 12-month SME Closing Binder you built yourself.',
          'Spotting and fixing a ₹15,000 trial imbalance caused by a one-sided opening entry.',
          'Executing monthly-to-annual GST credit utilization cleanly with zero cross-credit violations.'
        ],
        mistakes: [
          'Attempting to utilize CGST Input Credit against SGST Output Tax (forbidden under GST law!).',
          'Forgetting to transfer Net Profit into Reserves & Surplus on the Balance Sheet.'
        ],
        practicalGoals: [
          'Enter Opening Balances + 30 mixed commercial/payroll/GST/TDS transactions cleanly.',
          'Compute and journalize Depreciation, Accruals, Doubtful Debts, and GST Set-Off.',
          'Produce balanced Schedule III P&L, Balance Sheet, and supporting schedules.'
        ],
        expectedOutputs: [
          'Balanced Pre & Post Adjustment Trial Balance',
          'GST Utilization & Year-End JV Pack',
          'Final Schedule III Financial Statement Binder'
        ],
        quizzes: [
          { q: 'Under Indian GST Set-Off rules, can CGST Input Credit ever be used to pay SGST Output Liability?', opts: ['Yes, always', 'No—CGST and SGST credits can never cross-utilize against each other', 'Only in March', 'Only on services'], ans: 'B', exp: 'CGST offsets CGST then IGST; SGST offsets SGST then IGST—never CGST against SGST.', hint: 'Strict CGST/SGST wall.', lvl: 'Beginner' },
          { q: 'Before utilizing CGST or SGST Input Tax Credit, which Input Credit MUST be exhausted completely first?', opts: ['SGST ITC', 'IGST ITC', 'CGST ITC', 'TDS Credit'], ans: 'B', exp: 'IGST Input Tax Credit must be completely exhausted before using CGST or SGST ITC.', hint: 'Inter-state credit priority.', lvl: 'Beginner' },
          { q: 'Where does Closing Stock appear when finalizing accounts from an Adjusted Trial Balance?', opts: ['Ignored completely', 'Reduces COGS on P&L (Credit) AND sits under Current Assets on Balance Sheet', 'Only under Liabilities', 'Bank overdraft'], ans: 'B', exp: 'Unsold stock reduces current period COGS and remains an inventory asset.', hint: 'Dual impact on P&L & BS.', lvl: 'Beginner' },
          { q: 'If Debtors are ₹4,00,000, Existing Provision is ₹12,000, and New Required Provision is 5% (₹20,000), how much hits this year P&L?', opts: ['₹20,000', '₹8,000 additional provision expense', '₹32,000', '₹0'], ans: 'B', exp: 'Only the incremental ₹8,000 top-up is charged to P&L.', hint: 'Incremental delta adjustment.', lvl: 'Intermediate' },
          { q: 'If Closing Trial Balance Debits exceed Credits by ₹2,400, what likely caused it?', opts: ['A ₹1,200 debit balance was accidentally listed on the credit side (2× effect)', 'Normal rounding', 'Company made profit', 'Too many sheets'], ans: 'A', exp: 'Flipping sides creates double the item difference (2 × ₹1,200 = ₹2,400).', hint: 'Divisible-by-2 side flip test.', lvl: 'Intermediate' },
          { q: 'After computing Net Profit After Tax in P&L, where does it flow on the Balance Sheet?', opts: ['Current Liabilities', 'Reserves & Surplus under Shareholders Equity', 'Fixed Assets', 'Cash in Hand'], ans: 'B', exp: 'Retained earnings / annual profit accumulates inside Reserves & Surplus.', hint: 'Equity accumulation.', lvl: 'Intermediate' },
          { q: 'Which check confirms TDS Payable closing balance is accurate at March 31?', opts: ['Matches March month TDS deductions due for deposit by April 30', 'Equals zero always', 'Equals Total Sales', 'Matches Inventory'], ans: 'A', exp: 'March TDS deducted in late FY becomes payable in April, reconciling closing payable.', hint: 'March liability due April.', lvl: 'Advanced' },
          { q: 'Why include a Summary Notes to Accounts schedule alongside the 1-page Balance Sheet?', opts: ['Breaks down line totals (PPE, Trade Payables ageing, Borrowings) transparently', 'Fills blank paper', 'Hides negative cash', 'Replaces bank statements'], ans: 'A', exp: 'Notes provide audit-grade transparency behind summarized Schedule III lines.', hint: 'Line-item drilldown.', lvl: 'Advanced' },
          { q: 'What makes a B.Com Final Accounts Capstone project impressive to a hiring CA or CFO?', opts: ['Zero balancing errors, clean working schedules, valid GST/TDS compliance, and clear narration', 'Colorful clip art only', 'Unreconciled suspense accounts', 'No supporting notes'], ans: 'A', exp: 'Clean tie-outs and zero unresolved Suspense show true professional rigor.', hint: 'Zero suspense, complete tie-out.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s6_audit_capstone',
        title: 'Statutory Audit Documentation Project',
        category: 'Audit & Assurance',
        description: 'Complete an end-to-end mini statutory audit file: Risk Assessment, Analytical Review, Sampling, Adjustments & Draft Report.',
        iconName: 'ClipboardCheck',
        tools: ['Excel Audit File', 'Audit Checklist'],
        whereUsed: ['Statutory Audit Firms', 'Big-4 Campus Hiring', 'Internal Audit'],
        englishChannel: 'Farhat Accounting Lectures / Edspira',
        hindiChannel: 'CA Kapil Goyal / Neeraj Arora',
        searchTopic: 'Statutory Audit File Documentation Analytical Review Case Study',
        lessonIds: ['bcom_s6_ac1', 'bcom_s6_ac2', 'bcom_s6_ac3'],
        lessonTitles: [
          'Preliminary Analytical Review: Spotting Unusual Expense & Margin Fluctuations',
          'Executing Lead Sheets for Cash, Debtors Ageing, Fixed Assets & Payables',
          'Summary of Unadjusted Errors, Management Letter & Audit Opinion Basics'
        ],
        summaries: [
          'Run YoY % analytical procedures across P&L & Balance Sheet to target audit hours at high-risk lines.',
          'Assemble standardized Lead Sheets tying sub-ledgers, bank confirms, and physical asset counts.',
          'Summarize proposed adjustments and classify Unmodified vs Qualified audit opinion triggers.'
        ],
        concepts: [
          'Lead Sheets sit at the top of every audit section (e.g., D-1 Debtors Lead Sheet) tying Prior Year, Draft Current Year, Audit Adjustments, and Final Balance.',
          'Preliminary Analytical Review asks: "Why did Power & Fuel drop 35% while Factory Production rose 20%?"—numbers tell stories before you touch a single voucher.',
          'The Summary of Unadjusted Differences (SUD) aggregates minor client errors to verify total remains well below Materiality.'
        ],
        whyImportant: 'Simulates real Big-4 / mid-size audit associate workflows from planning to reporting.',
        codeOrFormula: [
          'Analytical Variance:\nYoY_Delta_% = (Current_Draft - Prior_Audited) / Prior_Audited',
          'Lead Sheet Tie-Out:\nFinal_Audited = Draft_Books + Audit_Adjustment_Dr - Audit_Adjustment_Cr',
          'SUD Aggregate Check:\nABS(Sum_Unadjusted_Profit_Impact) < Planning_Materiality'
        ],
        keyTerms: [
          ['Lead Sheet', 'Top summary schedule linking Trial Balance lines to detailed audit working papers.'],
          ['Analytical Review', 'Comparing financial trends and ratios against prior periods and operational drivers.'],
          ['Debtors Ageing', 'Grouping unpaid customer bills by overdue buckets (0–30, 31–90, >180 days).'],
          ['SUD Schedule', 'Summary of Unadjusted Differences testing aggregate materiality before signing.']
        ],
        branches: [
          ['Planning', ['Risk Matrix', 'YoY Analytics', 'Materiality']],
          ['Lead Sheets', ['Cash & Bank', 'AR Ageing', 'FA Register']],
          ['Audit Tests', ['Confirmations', 'Subsequent Receipts', 'Vouching']],
          ['Completion', ['SUD Summary', 'Mgmt Letter', 'Opinion Types']]
        ],
        realLife: [
          'Spotting an unrecorded ₹1.8L rent accrual via YoY Analytical Review showing only 11 months of rent booked.',
          'Testing >180-day Debtors Ageing for doubtful debt write-offs using April cash collection checks.',
          'Writing a clean Management Representation & Control Weakness letter for a client owner.'
        ],
        mistakes: [
          'Ticking Debtors as "100% Recoverable" when ₹6L has remained unpaid for 420 days with zero response.',
          'Signing off a Lead Sheet whose closing total does not tie to the final Balance Sheet.'
        ],
        practicalGoals: [
          'Perform YoY Analytical Review flagging top 5 unexplained account variances.',
          'Build a Cash & Debtors Ageing Lead Sheet with proposed doubtful-debt adjustment.',
          'Draft a Summary of Unadjusted Differences and Audit Control Recommendations.'
        ],
        expectedOutputs: [
          'Analytical Review Risk Memo',
          'Tied-Out Cash & Debtors Lead Sheets',
          'SUD & Draft Audit Findings Pack'
        ],
        quizzes: [
          { q: 'Why does a client showing only 11 months of Rent Expense in YoY Analytical Review trigger an audit flag?', opts: ['Strongly signals a missing March rent accrual (Completeness error)', 'Landlords skip March free', 'Rent is always a fixed asset', 'Leap year issue'], ans: 'A', exp: 'Comparing expected 12 monthly payments against actual 11 flags unrecorded accruals.', hint: '12-month expectation test.', lvl: 'Beginner' },
          { q: 'What is the primary role of an Audit Lead Sheet?', opts: ['Links Trial Balance summary numbers directly to detailed working papers and final audit adjustments', 'Stores HR resumes', 'Tracks cafeteria menu', 'Replaces invoices'], ans: 'A', exp: 'Lead Sheets bridge GL balances to supporting audit evidence.', hint: 'Master tie-out schedule.', lvl: 'Beginner' },
          { q: 'When verifying >180-day overdue Trade Receivables, what subsequent-event check gives the strongest evidence of recoverability?', opts: ['Checking whether the customer actually paid cash in April/May bank statements', 'Asking salesperson casually', 'Checking invoice font', 'Ignoring ageing'], ans: 'A', exp: 'Subsequent cash collection proves a debtor was genuinely collectible.', hint: 'Post-year-end bank receipt.', lvl: 'Beginner' },
          { q: 'Which Audit Opinion applies when financial statements are materially true and fair with no pervasive misstatements?', opts: ['Adverse Opinion', 'Unmodified (Clean) Opinion', 'Disclaimer of Opinion', 'Rejected Opinion'], ans: 'B', exp: 'Unmodified opinion states books give a true and fair view.', hint: 'Clean audit report.', lvl: 'Intermediate' },
          { q: 'If a company refuses to adjust a ₹25L obsolete inventory write-down (Materiality = ₹4L), yet the rest of the statements are fair, what opinion fits?', opts: ['Unmodified Clean', 'Qualified Opinion ("Except for" the inventory misstatement)', 'Zero report', 'Praise letter'], ans: 'B', exp: 'Material but non-pervasive disagreement warrants a Qualified Opinion.', hint: 'Material non-pervasive issue.', lvl: 'Intermediate' },
          { q: 'Why verify Fixed Asset Additions above ₹50,000 against "put-to-use" date?', opts: ['Depreciation only starts once an asset is ready/put to use, not merely ordered', 'Suppliers forbid dates', 'Changes bank balance', 'Avoids GST'], ans: 'A', exp: 'Capitalizing CWIP early distorts Depreciation and Fixed Assets.', hint: 'Depreciation start trigger.', lvl: 'Intermediate' },
          { q: 'On a SUD Schedule, 4 minor unadjusted expense omissions equal ₹1.2L total against ₹5L Materiality. What is the standard step?', opts: ['Conclude aggregate misstatement is immaterial; request management to review/adjust anyway', 'Issue Disclaimer immediately', 'Delete audit file', 'Fire client'], ans: 'A', exp: 'While immaterial individually and in aggregate, errors are logged and shared with management.', hint: 'Aggregate below materiality.', lvl: 'Advanced' },
          { q: 'What belongs in an Auditor Management Letter (Internal Control Weakness Report)?', opts: ['Control gap observed, business risk/impact, and practical recommendation (e.g., lock period dates)', 'Staff gossip', 'Marketing slogans', 'Stock price predictions'], ans: 'A', exp: 'Management letters help companies strengthen operational controls.', hint: 'Gap -> Risk -> Fix.', lvl: 'Advanced' },
          { q: 'Why cross-reference Lead Sheet cells (`WP D-2`) cleanly across the audit file?', opts: ['Lets Partners trace any Balance Sheet rupee back to tested invoices in seconds', 'Slows down Excel', 'Required only for logos', 'Hides exceptions'], ans: 'A', exp: 'Cross-referencing creates a seamless reviewable audit trail.', hint: 'Partner review speed.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s6_fin_bi_suite',
        title: 'Executive Financial BI Portfolio',
        category: 'Business Intelligence',
        description: 'Deliver a polished end-to-end Finance BI project combining SQL/Power Query prep, Power BI P&L visuals, and video walkthrough.',
        iconName: 'BarChart3',
        tools: ['Power BI Desktop', 'Power Query', 'GitHub / PDF Portfolio'],
        whereUsed: ['Financial Analyst Hiring', 'BI Consulting', 'FP&A Analytics'],
        englishChannel: 'Guy in a Cube / Chandoo',
        hindiChannel: 'Codebasics / Rishabh Mishra',
        searchTopic: 'Power BI Financial Analyst Portfolio Project Income Statement Cash Flow',
        lessonIds: ['bcom_s6_bi1', 'bcom_s6_bi2', 'bcom_s6_bi3'],
        lessonTitles: [
          'Designing a Star-Schema Finance Data Model (Fact Ledger + Dim Accounts & Calendar)',
          'Building Dynamic P&L Matrix with YTD, YoY & Budget Toggle Slicers',
          'Publishing Case Study Portfolio: ReadMe, Insights Deck & 3-Min Walkthrough'
        ],
        summaries: [
          'Structure raw General Ledger transactions cleanly into Fact/Dimension tables with a continuous Date table.',
          'Use DAX `SWITCH()` measures and Budget comparisons inside an executive P&L visual.',
          'Package screenshots, business insights, and methodology notes for LinkedIn & recruiter interviews.'
        ],
        concepts: [
          'Amateurs load one messy flat file; professionals build a Star Schema linking `Fact_GL_Transactions` to `Dim_COA` (Account Map) and `Dim_Calendar`.',
          'Including an actual Schedule III / P&L Subtotal Hierarchy inside Power BI requires proper Sort-Order columns so Revenue sits above COGS, not alphabetically!',
          'Recruiters hire portfolios that explain business impact ("Identified ₹14L margin leak in North Region")—not just pretty dark-mode screenshots.'
        ],
        whyImportant: 'Gives B.Com graduates a concrete, demonstrable Finance Analytics project differentiating them from 95% of applicants.',
        codeOrFormula: [
          'YTD Revenue DAX:\nRevenue YTD = TOTALYTD([Total Revenue], Dim_Calendar[Date], "31/03")',
          'Dynamic Metric Selector:\nSelected Metric = SWITCH(SELECTEDVALUE(Metric_Tbl[Choice]), "Actual", [Actual], "Budget", [Budget], [Variance])',
          'Sort Column Fix: Sort [P&L_Line] by [Display_Order_Index] (1, 2, 3...)'
        ],
        keyTerms: [
          ['Star Schema', 'Central Fact transaction table connected via 1-to-many links to clean Dimension lookup tables.'],
          ['Fiscal Year End "31/03"', 'DAX parameter aligning Year-to-Date totals to the Indian April–March financial year.'],
          ['Sort-by-Column', 'Preventing Power BI from sorting P&L categories alphabetically instead of accounting order.'],
          ['Insight-First ReadMe', 'One-page case summary showing problem, model architecture, and top commercial findings.']
        ],
        branches: [
          ['Data Modeling', ['Fact Ledger', 'Dim COA & Date', '1-to-Many Links']],
          ['Indian FY DAX', ['TOTALYTD 31/03', 'Budget Variance', 'Gross Margin %']],
          ['Executive UX', ['P&L Matrix Sort', 'Variance KPI Cards', 'Drill-Through']],
          ['Career Showcase', ['Anonymized Demo', '3-Min Pitch', 'Insight Summary']]
        ],
        realLife: [
          'Configuring `TOTALYTD(..., "31/03")` so Power BI resets YTD Revenue on April 1 instead of January 1.',
          'Using a Sort Order index so "Revenue" stays Row 1 and "Net Profit" stays last rather than sorting A–Z.',
          'Sharing a 3-slide Finance BI summary during a campus interview to demonstrate job readiness.'
        ],
        mistakes: [
          'Forgetting Indian FY `"31/03"` parameter in `TOTALYTD`, causing Q4 Jan–Mar to look weirdly reset.',
          'Allowing bidirectional many-to-many relationships across uncleaned tables.'
        ],
        practicalGoals: [
          'Model Fact GL + Dim COA + Indian FY Calendar inside Power BI.',
          'Write April–March `TOTALYTD`, Budget Variance, and Sort-by-Column P&L visuals.',
          'Produce a 1-page Executive Insights Case Study documenting 3 concrete business findings.'
        ],
        expectedOutputs: [
          'Star-Schema Finance Model (.pbix)',
          'Indian FY P&L & Variance Dashboard',
          'Recruiter-Ready Portfolio Summary PDF'
        ],
        quizzes: [
          { q: 'Why include `"31/03"` inside Power BI `TOTALYTD([Revenue], Dim_Date[Date], "31/03")` for Indian companies?', opts: ['To align Year-to-Date accumulation with the April 1–March 31 Indian Financial Year', 'To convert rupees to dollars', 'To start year on March 1', 'Required for pie charts'], ans: 'A', exp: 'Default YTD resets Dec 31; `"31/03"` sets fiscal year-end cleanly to March 31.', hint: 'Indian FY fiscal parameter.', lvl: 'Beginner' },
          { q: 'If Power BI displays "COGS" above "Revenue" because C comes before R alphabetically, how do you fix it?', opts: ['Rename Revenue to A_Revenue', 'Use "Sort by Column" with a numeric P&L Display Order column', 'Delete COGS', 'Switch to Notepad'], ans: 'B', exp: 'Sort-by-Column enforces proper financial statement row sequence cleanly.', hint: 'Numeric sort order column.', lvl: 'Beginner' },
          { q: 'In a Star Schema finance model, what goes inside the Fact Table vs Dimension Table?', opts: ['Fact holds dated transaction rows/rupees; Dimensions hold descriptive lists (Calendar, Accounts, Branches)', 'Fact holds only colors; Dimensions hold rupees', 'Both are identical copies', 'No links needed'], ans: 'A', exp: 'Separating Fact transactions from descriptive Dimensions keeps DAX fast and clean.', hint: 'Transactions vs lookup attributes.', lvl: 'Beginner' },
          { q: 'Why create a dedicated continuous `Dim_Calendar` table even when your ledger already has invoice dates?', opts: ['Time Intelligence functions (`TOTALYTD`, `SAMEPERIODLASTYEAR`) require an unbroken date table', 'Makes file 10x heavier', 'Removes Sundays', 'To change clock timezone'], ans: 'A', exp: 'Continuous date tables without gaps enable reliable DAX time intelligence.', hint: 'Time-intelligence requirement.', lvl: 'Intermediate' },
          { q: 'Which direction should relationships normally flow in a clean Star Schema?', opts: ['One-to-Many (Single direction) from Dimension to Fact', 'Many-to-Many everywhere', 'Disconnected islands', 'Circular loops'], ans: 'A', exp: 'Single-direction 1:* prevents ambiguous filter propagation.', hint: 'Clean 1-to-many filtering.', lvl: 'Intermediate' },
          { q: 'How do you make one P&L visual let executives toggle smoothly between ₹ Lakhs and % of Revenue?', opts: ['Use a DAX Field Parameter or `SWITCH(SELECTEDVALUE(...))` measure', 'Create 20 duplicate pages', 'Edit source CSV daily', 'Turn off tooltips'], ans: 'A', exp: 'Dynamic selection keeps executive dashboards crisp and self-service.', hint: 'Dynamic DAX toggle.', lvl: 'Intermediate' },
          { q: 'What transforms a Power BI student project from "pretty chart" into a strong hireable case study?', opts: ['Quantified business insights, clean data model screenshot, and clear variance explanations', 'Using 15 neon colors', 'Hiding how data was cleaned', 'Zero numbers on visuals'], ans: 'A', exp: 'Hiring managers evaluate analytical storytelling and data modeling discipline.', hint: 'Business impact + architecture.', lvl: 'Advanced' },
          { q: 'Why add a Drill-Through page from Summary P&L Expense lines down to Voucher Detail?', opts: ['Lets CFOs right-click a high Travel spike and immediately inspect underlying vendor bills', 'Prevents exporting', 'Hides outliers', 'Deletes old years'], ans: 'A', exp: 'Drill-through bridges executive summary directly to voucher-level auditability.', hint: 'Summary-to-voucher traceability.', lvl: 'Advanced' },
          { q: 'Before uploading a Finance BI portfolio screenshot online, what check is mandatory?', opts: ['Confirm all company names, GSTINs, and figures are synthetic or anonymized', 'Include real client payroll', 'Remove axis labels', 'Use only pie charts'], ans: 'A', exp: 'Only sanitized or sample datasets may appear in public portfolios.', hint: 'Confidentiality hygiene.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s6_ecom_settlement',
        title: 'E-Commerce Settlement Accounting (Amazon/Flipkart)',
        category: 'Commercial Accounting',
        description: 'Reconcile marketplace payout files: gross sales, referral/closing fees, shipping, TCS/TDS under GST, and returns.',
        iconName: 'PackageCheck',
        tools: ['Excel / Power Query', 'Marketplace Settlement CSVs'],
        whereUsed: ['D2C Brands', 'E-Commerce CA Practices', 'Marketplace Sellers'],
        englishChannel: 'ClearTax / MyOnlineCA',
        hindiChannel: 'FinTaxPro / MyOnlineCA',
        searchTopic: 'Amazon Flipkart Seller Settlement Accounting TCS TDS GST Excel',
        lessonIds: ['bcom_s6_es1', 'bcom_s6_es2', 'bcom_s6_es3'],
        lessonTitles: [
          'Anatomy of Marketplace Settlement Reports: Sales, Refunds, Fees & TCS/TDS',
          'Order-ID Level Settlement Reconciliation: Unpaid Orders & Excess Fee Claims',
          'Reconciling GSTR-1 / TCS Credit (Sec 52) & Net Margin per Channel'
        ],
        summaries: [
          'Parse complex multi-column Amazon/Flipkart settlement CSVs into clean accounting vouchers.',
          'Match Order IDs shipped against Order IDs settled to catch missing payouts or overcharged shipping.',
          'Claim GST Electronic Cash Ledger TCS (0.5%/1%) and Income Tax Sec 194O TDS credits accurately.'
        ],
        concepts: [
          'An online seller selling ₹10 Lakhs on Amazon never receives ₹10 Lakhs in bank—Amazon deducts Commission, Fixed Closing Fee, Shipping, GST on Fees, TCS (GST), and Sec 194O TDS before transferring net cash.',
          'Booking only bank deposits destroys GST compliance because GSTR-1 must report Gross Taxable Sales, NOT net bank payout!',
          'Order-level reconciliation frequently recovers thousands of rupees from lost return claims or weight-slab shipping overcharges.'
        ],
        whyImportant: 'Booming D2C & marketplace brands desperately need accountants who understand multi-deduction settlement recon.',
        codeOrFormula: [
          'Net_Bank_Payout = Gross_Sales - Refunds - Marketplace_Fees - GST_on_Fees - GST_TCS - TDS_194O',
          'Order_Unsettled_Check:\n=XLOOKUP(Order_ID, Settlement_IDs, Net_Payout, "UNSETTLED_ALERT")',
          'Gross_Sale_Recon = Net_Bank_Deposit + Commission + Shipping + TCS + TDS'
        ],
        keyTerms: [
          ['Marketplace Settlement', 'Periodic payout breakdown showing gross orders less fees, refunds, TCS, and TDS.'],
          ['GST TCS (Sec 52)', 'Small tax collected by e-commerce operator credited directly to seller GST Cash Ledger.'],
          ['TDS Sec 194O', 'Income tax deducted by marketplace on gross e-commerce sales, reflected in seller 26AS/AIS.'],
          ['Weight Overcharge', 'Courier/marketplace billing excess shipping using wrong product slab weight.']
        ],
        branches: [
          ['Settlement Anatomy', ['Gross Order Value', 'Commission & Closing', 'Logistics & Storage']],
          ['Tax Credits', ['GST TCS Cash Ledger', '194O TDS in 26AS', 'Input GST on Fees']],
          ['Order Recon', ['Shipped vs Settled', 'Missing Returns', 'Fee Audit']],
          ['Accounting Entries', ['Clearing Ledger', 'Channel P&L', 'Claim Tickets']]
        ],
        realLife: [
          'Catching 18 shipped orders never paid out after customer return cancellations during Order-ID XLOOKUP.',
          'Claiming ₹22,000 of Input Tax Credit sitting inside monthly Amazon Seller Fee Tax Invoices.',
          'Bridging Gross Flipkart Sales in GSTR-1 cleanly against net NEFT deposits in Bank.'
        ],
        mistakes: [
          'Booking Net Marketplace NEFT deposit as "Sales Revenue" instead of Gross Order Sales.',
          'Forgetting to download monthly Marketplace Commission Tax Invoices to claim Input GST on fees.'
        ],
        practicalGoals: [
          'Clean a sample 100-row Amazon/Flipkart settlement CSV using Excel/Power Query.',
          'Run Order-ID reconciliation spotting unsettled orders & fee anomalies.',
          'Prepare the exact Journal Entry & Tax Credit tie-out (Gross Sales, Fees Input GST, TCS, 194O TDS).'
        ],
        expectedOutputs: [
          'Order-Level Settlement Recon Sheet',
          'Unsettled Order & Fee Dispute Log',
          'Marketplace Accounting & Tax Journal Pack'
        ],
        quizzes: [
          { q: 'Why MUST a marketplace seller report Gross Order Value—not net bank payout—in GSTR-1?', opts: ['Output GST applies on full customer taxable value before marketplace fee/TDS deductions', 'Banks dislike gross sales', 'Commission is exempt', 'GSTR-1 ignores sales'], ans: 'A', exp: 'Marketplace fees, TCS, and TDS are deductions after gross taxable supply.', hint: 'Taxable supply = gross price.', lvl: 'Beginner' },
          { q: 'Where does GST TCS deducted by Amazon/Flipkart show up for the seller to claim?', opts: ['Electronic Cash Ledger on the GST Portal (after filing TCS return acceptance)', 'Lost permanently', 'Only inside Tally settings', 'Employee salary slip'], ans: 'A', exp: 'E-commerce TCS flows into the seller Electronic Cash Ledger upon acceptance.', hint: 'GST Cash Ledger credit.', lvl: 'Beginner' },
          { q: 'Under which Income Tax Section do e-commerce marketplaces deduct TDS on gross seller sales?', opts: ['Section 194O', 'Section 80C', 'Section 17(5)', 'Section 192'], ans: 'A', exp: 'Section 194O governs TDS by e-commerce operators on platform sales.', hint: 'O for Online/Operator.', lvl: 'Beginner' },
          { q: 'If a seller ignores monthly Amazon Commission Invoices, what real money is left on the table?', opts: ['18% Input Tax Credit on marketplace & shipping fees', 'Extra sales', 'Free inventory', 'Zero impact'], ans: 'A', exp: 'Marketplaces charge 18% GST on their commission/shipping fees, claimable as Input ITC.', hint: 'ITC on platform fees.', lvl: 'Intermediate' },
          { q: 'If Gross Sales = ₹1,00,000, Fees+GST = ₹22,000, TCS+TDS = ₹1,500, what net cash hits the bank?', opts: ['₹1,00,000', '₹76,500', '₹78,000', '₹98,500'], ans: 'B', exp: '₹1,00,000 - ₹22,000 - ₹1,500 = ₹76,500 net settlement.', hint: 'Subtract fees and tax withholdings.', lvl: 'Intermediate' },
          { q: 'Why reconcile at Order-ID level rather than just comparing monthly bank totals?', opts: ['Catches individual lost returns, missing reimbursements, and weight-slab overcharges', 'Monthly totals never match', 'Order IDs have no fees', 'Faster to delete'], ans: 'A', exp: 'Granular Order-ID checks uncover hidden operational leaks and claimable losses.', hint: 'Granular leakage detection.', lvl: 'Intermediate' },
          { q: 'An item was returned by a customer and never came back to warehouse inventory, yet no reimbursement appeared. What action fits?', opts: ['Raise a Marketplace SAFE-T / Seller Reimbursement Claim citing Order ID & tracking proof', 'Write off silently immediately', 'Pay Amazon extra', 'Report in Sales'], ans: 'A', exp: 'Reconciled exception logs support recoverable carrier/marketplace claims.', hint: 'Evidence-backed claim ticket.', lvl: 'Advanced' },
          { q: 'Why match Sec 194O TDS in books against Form 26AS / AIS before filing Income Tax Return?', opts: ['Ensures marketplace actually deposited deducted TDS on gross turnover accurately', 'Changes GST rate', 'Lowers revenue', 'Skips audit'], ans: 'A', exp: '26AS/AIS verification confirms tax credits are safely claimable.', hint: 'Tax credit tie-out.', lvl: 'Advanced' },
          { q: 'How do accountants prevent double-counting when a March 30 order settles in the April 4 bank payout?', opts: ['Route gross sale through Marketplace Receivable Clearing Account until April bank settles it', 'Ignore March order', 'Book twice in April', 'Delete bank line'], ans: 'A', exp: 'Clearing Receivable reconciles timing lag cleanly across month-end.', hint: 'Marketplace Receivable bridge.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s6_fintech_recon',
        title: 'Fintech & UPI Payment Reconciliation',
        category: 'Fintech & Ops',
        description: 'Reconcile high-volume UPI, Card, Wallet, and POS settlements across Merchant Reports, Gateway Logs & Bank Statements.',
        iconName: 'Smartphone',
        tools: ['Excel / Power Query', 'Gateway & Bank CSVs'],
        whereUsed: ['Fintech Operations', 'Retail & QSR Chains', 'Payment Aggregators'],
        englishChannel: 'Corporate Finance Institute / Razorpay Learn',
        hindiChannel: 'Codebasics / Accounting Masterclass',
        searchTopic: 'UPI Payment Gateway Reconciliation Three Way Recon Excel',
        lessonIds: ['bcom_s6_fn1', 'bcom_s6_fn2', 'bcom_s6_fn3'],
        lessonTitles: [
          '3-Way Fintech Recon Architecture: POS/App Orders vs Gateway vs Bank Credit',
          'Handling T+1 Settlement Lags, Failed/Pending UPI & Chargeback Disputes',
          'Automating Daily High-Volume Exception Queues with Power Query'
        ],
        summaries: [
          'Link customer Order ID, Payment Gateway Transaction ID (UTR/RRN), and Bank Batch Settlement.',
          'Separate timing differences (Saturday UPI settling Monday) from true missing funds or chargebacks.',
          'Use Power Query merges to isolate 12 broken rows out of 5,000 daily UPI transactions in seconds.'
        ],
        concepts: [
          'When a busy café or fintech app takes 2,000 UPI payments a day, manual ticking is impossible—3-Way Reconciliation matches App/POS Logs -> Gateway Settlement -> Bank Credit automatically.',
          'Payment gateways batch hundreds of individual ₹150 UPI taps into one ₹48,200 NEFT deposit next morning (T+1), making Settlement Batch ID the vital bridge.',
          'Chargebacks and MDR (Merchant Discount Rate) fees explain why gateway batches rarely equal exact raw order sums.'
        ],
        whyImportant: 'Fintech operations, QSR retail finance, and payment startups actively hire commerce grads skilled in automated transaction recon.',
        codeOrFormula: [
          'Three-Way Tie:\nSUM(POS_UPI_Success) == SUM(Gateway_Captured) == Bank_Batch + MDR + GST_on_MDR + Chargebacks',
          'Power Query Anti-Join: Left Anti Join (POS vs Gateway) -> Instant Unmatched Exception List',
          'Settlement Aging = Today_Date - Txn_Date -> Flag if Status="Captured" & Settled="No" > T+2'
        ],
        keyTerms: [
          ['3-Way Recon', 'Cross-matching internal App/POS records, Payment Gateway logs, and Bank Statements.'],
          ['UTR / RRN', 'Unique Reference Number / Retrieval Reference Number tracking bank & UPI rail transfers.'],
          ['T+1 Settlement', 'Funds captured today hitting merchant bank account on the next business day.'],
          ['MDR & Chargeback', 'Card/payment processing fee and disputed customer transaction reversal.']
        ],
        branches: [
          ['Payment Rails', ['UPI / QR / RRN', 'Cards & MDR', 'Batch Settlements']],
          ['3-Way Matching', ['POS vs Gateway', 'Batch vs Bank UTR', 'Clearing Ledger']],
          ['Exceptions', ['T+1 Timing Lag', 'Success-Not-Settled', 'Chargebacks']],
          ['Automation', ['Power Query Joins', 'Daily Aging', 'Escalation SLA']]
        ],
        realLife: [
          'Isolating 3 "Money Debited from Customer UPI, Failed in App" tickets in 30 seconds via Power Query Anti-Join.',
          'Tracing why Saturday ₹1.8L card batch hit the bank on Monday minus 1.9% MDR + 18% GST.',
          'Catching a duplicate refund ticket before finance issues cash twice.'
        ],
        mistakes: [
          'Assuming Saturday night UPI sales missing from Sunday bank statement are stolen (T+1 banking holiday lag!).',
          'Matching solely on exact Rupee Amount instead of unique Transaction ID / RRN (many orders cost ₹499!).'
        ],
        practicalGoals: [
          'Build a 3-way mapping schema tying Order ID -> RRN/Txn ID -> Bank Batch UTR.',
          'Separate legitimate T+1 timing items from genuine T+3 Missing Settlement alerts.',
          'Execute a Power Query Anti-Join outputting an instant daily Exception Queue.'
        ],
        expectedOutputs: [
          '3-Way Fintech Recon Architecture Sheet',
          'Timing vs Exception Classification Table',
          'Automated Power Query Exception Queue'
        ],
        quizzes: [
          { q: 'Why is matching high-volume UPI payments purely by Rupee Amount (e.g., ₹299) unreliable?', opts: ['Hundreds of different customers pay identical ₹299 amounts daily; unique RRN/Order IDs are essential', 'Excel ignores numbers under 500', 'UPI only uses dollars', 'Rupees change overnight'], ans: 'A', exp: 'Unique transaction/RRN identifiers prevent false cross-order matches.', hint: 'Unique transaction key.', lvl: 'Beginner' },
          { q: 'What are the three sources in a Fintech 3-Way Reconciliation?', opts: ['Internal POS/App Logs, Payment Gateway Report, and Bank Statement', 'HR, Marketing, Security', 'Cash, Gold, Land', 'Only 3 Excel tabs of same bank'], ans: 'A', exp: 'Internal order capture, gateway processing, and bank settlement verify end-to-end money flow.', hint: 'Order -> Gateway -> Bank.', lvl: 'Beginner' },
          { q: 'Why does a Gateway deposit hitting your bank show ₹98,820 instead of ₹1,00,000 captured card sales?', opts: ['Gateway deducted MDR commission + 18% GST on MDR before settling net batch', 'Bank stole money randomly', 'Card sales are exempt', 'Currency dropped'], ans: 'A', exp: 'Processing MDR and GST on MDR are netted out prior to settlement.', hint: 'Processing fee deduction.', lvl: 'Beginner' },
          { q: 'Which Power Query join returns ONLY internal captured orders missing from the Gateway Settlement file?', opts: ['Left Anti Join', 'Inner Join', 'Full Outer Join', 'Cross Join'], ans: 'A', exp: 'Left Anti Join isolates unmatched records quickly without complex formulas.', hint: 'Unmatched left-side rows.', lvl: 'Intermediate' },
          { q: 'A UPI transaction captured Friday 11:45 PM is missing from Friday Bank Statement. How should an analyst classify it initially?', opts: ['Expected T+1 Timing Difference (verify Monday settlement batch)', 'Confirmed Fraud', 'Delete transaction', 'Write off immediately'], ans: 'A', exp: 'Late-night and weekend captures normally settle on the next working banking cycle.', hint: 'Settlement cutoff timing.', lvl: 'Intermediate' },
          { q: 'What is a Chargeback in card/online payment reconciliation?', opts: ['Disputed transaction reversed by issuing bank reducing merchant payout', 'Extra cash bonus', 'Electricity refund', 'GST exemption'], ans: 'A', exp: 'Customer/issuer disputes pull funds back unless merchant wins representment with delivery proof.', hint: 'Customer dispute reversal.', lvl: 'Intermediate' },
          { q: 'If 400 UPI orders settle as ONE combined ₹1,42,600 NEFT entry in the Bank Statement, which field links them?', opts: ['Settlement Batch ID + Bank UTR Reference', 'Customer first name', 'Product color', 'Store address'], ans: 'A', exp: 'Batch ID aggregates individual transactions to the exact Bank UTR deposit.', hint: 'One-to-many batch bridge.', lvl: 'Advanced' },
          { q: 'Customer money was debited via UPI, Gateway marks "Captured", yet App marks "Order Failed". What action resolves this?', opts: ['Auto-refund via Gateway API or reconcile & fulfill customer ticket cleanly within SLA', 'Keep customer money silently', 'Ask customer to pay twice', 'Delete bank row'], ans: 'A', exp: 'Broken state between Gateway capture and App order requires prompt reconciliation/refund.', hint: 'Customer-trust reconciliation.', lvl: 'Advanced' },
          { q: 'When should a missing Gateway settlement escalate from "Normal Timing" to "High-Priority Ops Escalation"?', opts: ['When captured funds remain unsettled past agreed T+2/T+3 SLA window without hold notice', 'After 10 minutes', 'After 2 years', 'Never'], ans: 'A', exp: 'Aging past SLA triggers formal gateway support escalation with Transaction IDs.', hint: 'SLA threshold trigger.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s6_interview_prep',
        title: 'Accounting Firm & Corporate Interview Prep',
        category: 'Career Readiness',
        description: 'Ace Big-4, CA firm, and MNC Finance interviews: technical rapid-fire, Excel live tests, GST/TDS cases & mock answers.',
        iconName: 'Briefcase',
        tools: ['Interview Question Bank', '1-Page Resume Checklist'],
        whereUsed: ['Campus Placements', 'Big-4 / MNC Finance Hiring', 'CA Articleship & Analyst Roles'],
        englishChannel: 'Corporate Finance Institute / Kenji Explains',
        hindiChannel: 'Accounting Masterclass / CA Rahul Garg',
        searchTopic: 'BCom Finance Accounting Interview Questions Answers India Big 4',
        lessonIds: ['bcom_s6_ip1', 'bcom_s6_ip2', 'bcom_s6_ip3'],
        lessonTitles: [
          'Core Technical Rapid-Fire: Golden Rules, Accruals, Deferred Tax & Cash Flow Links',
          'Practical GST, TDS, Working Capital & Live Excel Assessment Drills',
          'Quantified B.Com Resume Crafting, Case Walkthrough & Behavioral STAR Answers'
        ],
        summaries: [
          'Answer classic tricky interviewer questions (like "Where does ₹100 Depreciation impact all 3 statements?") fluently.',
          'Pass timed Excel & Tax practical screening tests cleanly under interview pressure.',
          'Rewrite vague college resumes into quantified skill-and-project bullets with confident STAR stories.'
        ],
        concepts: [
          'Top finance interviewers love testing connected thinking: "If Depreciation increases by ₹100 (at 30% tax rate), what happens to P&L, Cash Flow, and Balance Sheet?"',
          'Replacing weak resume fluff ("Good knowledge of MS Excel") with concrete proof ("Reconciled 500+ GSTR-2B rows using XLOOKUP & Power Query") wins interviews immediately.',
          'STAR structure (Situation, Task, Action, Result) turns semester capstone projects into compelling 90-second answers.'
        ],
        whyImportant: 'Converts 6 semesters of B.Com practical skill mastery directly into job offers.',
        codeOrFormula: [
          '3-Statement Interview Trick (+₹100 Dep @ 30% Tax):\nP&L: EBIT -₹100, Tax -₹30, Net Income -₹70\nCFO: -₹70 + ₹100 Dep = +₹30 Cash Up\nBS: Cash +₹30, Net PP&E -₹100 -> Assets -₹70 == Equity -₹70',
          'Resume Bullet Formula: [Action Verb] + [Specific Skill/Tool] + [Quantified Scope/Outcome]',
          'STAR Pitch: Situation -> Task -> Action (Your Tool) -> Measurable Result'
        ],
        keyTerms: [
          ['3-Statement Walk', 'Tracing a single accounting change cleanly across P&L, Cash Flow, and Balance Sheet.'],
          ['Deferred Tax (DTL/DTA)', 'Timing difference between Companies Act Book Depreciation and Income Tax Act Depreciation.'],
          ['STAR Method', 'Structured behavioral interview storytelling: Situation, Task, Action, Result.'],
          ['Quantified Bullet', 'Resume line citing exact tools, metrics, and outcomes instead of generic adjectives.']
        ],
        branches: [
          ['Accounting Core', ['3-Statement Impact', 'Working Capital', 'Deferred Tax']],
          ['Tax & Excel Tests', ['TDS Sec 194C/J/O', 'GSTR-2B Rules', 'XLOOKUP / Pivot']],
          ['Resume Craft', ['Project Bullets', 'Skill Stack Match', 'ATS Cleanliness']],
          ['Mock Delivery', ['90-Sec Intro', 'STAR Stories', 'Smart Questions']]
        ],
        realLife: [
          'Nailing the classic "₹100 Depreciation impact across all 3 statements" live on a Big-4 analyst panel.',
          'Passing a 20-minute pre-interview Excel test using `SUMIFS`, `XLOOKUP`, and Pivot Table ageing cleanly.',
          'Turning your End-to-End Books & Power BI Finance project into a confident 2-minute opening pitch.'
        ],
        mistakes: [
          'Listing "Expert in Excel & Tally" on a resume while failing basic `XLOOKUP` or GST Set-Off questions.',
          'Memorizing textbook definitions without being able to pass a practical journal entry.'
        ],
        practicalGoals: [
          'Walk through 5 classic 3-statement & working capital interview scenarios aloud/written.',
          'Complete a 15-minute timed mock screening across TDS, GSTR-2B, and Excel Pivot/Lookup tasks.',
          'Write a clean 1-page Quantified B.Com Finance Resume + 3 STAR project stories.'
        ],
        expectedOutputs: [
          '3-Statement Rapid-Fire Answer Guide',
          'Timed Practical Tax & Excel Drill Score',
          'ATS-Clean 1-Page B.Com Resume & STAR Script'
        ],
        quizzes: [
          { q: 'If Depreciation rises by ₹100 and the corporate tax rate is 30%, what is the NET impact on Cash Flow?', opts: ['-₹100 cash', '+₹30 cash saved via lower taxes', '-₹70 cash', '+₹100 cash'], ans: 'B', exp: 'Net Income drops -₹70, non-cash +₹100 Dep adds back -> Net Cash rises +₹30 (tax shield).', hint: 'Dep × Tax Rate cash shield.', lvl: 'Beginner' },
          { q: 'In that same +₹100 Depreciation (30% tax) question, why does the Balance Sheet still stay balanced?', opts: ['Cash +₹30 and Net PP&E -₹100 equals Assets -₹70, matching Equity (Retained Earnings) -₹70', 'Auditors force it', 'Liabilities rise ₹100', 'It does not balance'], ans: 'A', exp: 'Left side (-70) matches Right side (-70) cleanly.', hint: 'Assets = +30 - 100 = -70.', lvl: 'Beginner' },
          { q: 'Which resume bullet is strongest for a B.Com Accounts/Analyst applicant?', opts: ['Hardworking fast learner good at MS Office', 'Reconciled 400+ sample purchase invoices vs GSTR-2B in Excel using XLOOKUP & Pivot ageing', 'Studied commerce 3 years', 'Like numbers'], ans: 'B', exp: 'Specific action, tool, and scope prove practical capability immediately.', hint: 'Concrete tool + task + scope.', lvl: 'Beginner' },
          { q: 'Interviewer asks: "Why does a fast-growing profitable startup still run out of bank cash?" Best technical answer:', opts: ['Working capital bloat (uncollected Debtors & high Inventory) or heavy CapEx absorbs cash faster than EBITDA', 'Profits are always fake', 'Banks delete profit', 'Tax is 100%'], ans: 'A', exp: 'Accrual profit differs from cash when receivables, stock, or CapEx soak up liquidity.', hint: 'Working capital & CapEx.', lvl: 'Intermediate' },
          { q: 'What creates a Deferred Tax Liability (DTL)?', opts: ['Higher depreciation allowed under Tax Law early on makes taxable profit lower than book profit temporarily', 'Late GST filing', 'Paying staff bonus', 'Collecting customer cash'], ans: 'A', exp: 'Paying lower tax today while deferring tax to later reversal creates DTL.', hint: 'Book vs Tax depreciation timing.', lvl: 'Intermediate' },
          { q: 'In a live Excel test, the manager asks for Branch-wise Total Sales excluding "Cancelled" status. Fastest clean function?', opts: ['=SUMIFS(Sales, Branch, "North", Status, "<>Cancelled")', '=VLOOKUP()', '=COUNT()', '=LEFT()'], ans: 'A', exp: 'SUMIFS with `"<>Cancelled"` handles multi-criteria exclusion cleanly.', hint: 'Not-equal operator in SUMIFS.', lvl: 'Intermediate' },
          { q: 'When asked "Tell me about a time you caught an error in data," which framework structures the cleanest answer?', opts: ['STAR (Situation, Task, Action you took, Measurable Result)', 'Recite textbook definition of audit', 'Blame teammates', 'Say you never saw errors'], ans: 'A', exp: 'STAR showcases ownership, technical method, and impact succinctly.', hint: 'Structured behavioral story.', lvl: 'Advanced' },
          { q: 'Interviewer asks: "When should you NOT use an Average?" Best analytical reply:', opts: ['When data has extreme outliers/skew (use Median) or when averaging unweighted percentages (recompute from totals)', 'Never use average ever', 'Only on Mondays', 'Always use pie chart'], ans: 'A', exp: 'Skew and unweighted ratio averages are classic analytical traps.', hint: 'Outliers & ratio weighting.', lvl: 'Advanced' },
          { q: 'What is a smart closing question to ask a Finance Controller at the end of your interview?', opts: ['"What do the most successful 90-day associates on your close or recon team master first?"', '"Do I have to use Excel?"', '"When is lunch?"', '"None"'], ans: 'A', exp: 'Asking about 90-day success expectations signals eagerness to contribute practically.', hint: 'Role performance curiosity.', lvl: 'Advanced' }
        ]
      })
    ]
  }
];
