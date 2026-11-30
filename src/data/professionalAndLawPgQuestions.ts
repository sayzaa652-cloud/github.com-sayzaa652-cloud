import { RawMCQ } from './degreeDiplomaQuestionsPart1';

/**
 * 1. Chartered Accountancy (CA) — 20 distinct CA-level MCQs
 */
export const CA_PROFESSIONAL_BANK: RawMCQ[] = [
  {
    id: 'ca_1',
    topic: 'Financial Accounting & Ind AS',
    question:
      'Under Ind AS 16 (Property, Plant and Equipment), when an entity acquires machinery with a legally mandated site-restoration obligation at the end of 10 years, how is the restoration cost treated initially?',
    options: [
      'Capitalized into the initial cost of the machinery at present value, with a corresponding provision recognized under Ind AS 37',
      'Expensed entirely in Profit & Loss only when Year 10 cash outflow occurs',
      'Deducted directly from Securities Premium Reserve',
      'Ignored until external statutory audit finalization'
    ],
    explanation:
      'Ind AS 16 requires including the initial estimate (present value) of dismantling/restoration obligations in the asset’s carrying cost.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_2',
    topic: 'Advanced Accounting',
    question:
      'In a business combination accounted under Ind AS 103, bargain purchase gain (negative goodwill) arises when fair value of net identifiable assets exceeds purchase consideration. Where is it recognized (absent rare exceptional circumstances)?',
    options: [
      'Directly in Other Comprehensive Income (OCI) and accumulated in Capital Reserve equity',
      'Amortized over 10 years inside Operating Revenue',
      'Written off against Trade Receivables',
      'Credited to Deferred Tax Liability'
    ],
    explanation:
      'Ind AS 103 requires reassessing fair values first and recognizing genuine bargain purchase gain in OCI -> Capital Reserve (unlike IFRS 3 P&L).',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_3',
    topic: 'Cost Accounting',
    question:
      'Division A sells a component externally at ₹400/unit (variable cost ₹240/unit) and has zero spare capacity. Division B requests the component internally. What is the minimum optimal transfer price?',
    options: ['₹400 per unit', '₹240 per unit', '₹160 per unit', '₹320 per unit'],
    explanation:
      'Transfer price = Variable cost (240) + Lost external contribution (400 − 240 = 160) = ₹400/unit when operating at full capacity.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'ca_4',
    topic: 'Financial Management',
    question:
      'A company issues 10% irredeemable preference shares of ₹100 face value at 5% discount with 2% flotation cost on face value (no dividend tax). What is the cost of preference capital (Kp)?',
    options: ['10.75%', '10.00%', '10.53%', '9.30%'],
    explanation:
      'Net proceeds NP = 100 − 5 − 2 = ₹93. Annual preference dividend D = ₹10. Kp = 10 / 93 = 10.75%.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'ca_5',
    topic: 'Direct Taxation',
    question:
      'Under Section 40A(3) of the Income Tax Act, 1961, business expenditure paid otherwise than by account-payee cheque/bank draft/electronic clearing in excess of what threshold on a single day to one person is disallowed?',
    options: ['₹10,000 (₹35,000 for plying/hiring goods carriages)', '₹50,000 across all trades', '₹2,00,000', '₹2,000'],
    explanation:
      'Section 40A(3) disallows cash business payments exceeding ₹10,000 in a single day to a single party (₹35,000 for transport operators).',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_6',
    topic: 'Indirect Taxation (GST)',
    question:
      'Under Section 17(5) of the CGST Act, Input Tax Credit (ITC) on motor vehicles for transportation of persons (approved seating capacity ≤ 13 including driver) is:',
    options: [
      'Blocked, unless used for further supply of such vehicles, passenger transport, or driving training',
      'Unconditionally allowed 100% for every corporate executive car',
      'Eligible only if paid via cash voucher',
      'Claimed inside Income Tax Depreciation Schedule instead'
    ],
    explanation:
      'Section 17(5)(a) places passenger vehicles ≤13 capacity under blocked credits except for specified taxable business uses.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_7',
    topic: 'Auditing & Assurance',
    question:
      'Under SA 315 and SA 330, when the statutory auditor assesses "Risk of Material Misstatement" as high and tests of controls reveal frequent overrides, how must the audit strategy respond?',
    options: [
      'Increase extent of substantive procedures, perform audit tests closer to period end, and obtain more persuasive external evidence',
      'Rely solely on management’s oral representation letter and skip physical verification',
      'Eliminate sampling completely and issue an unmodified report early',
      'Reduce substantive testing sample sizes'
    ],
    explanation:
      'Higher detection risk control requires lowering acceptable detection risk via expanded, year-end, independent substantive testing.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_8',
    topic: 'Auditing & Assurance',
    question:
      'Under Section 141(3) of the Companies Act, 2013, a practicing Chartered Accountant is disqualified from being appointed statutory auditor of a company if:',
    options: [
      'The auditor or their partner holds any security/interest in the company (or its subsidiary/holding/associate), subject to specified relative tolerance',
      'The auditor resides in a different Indian state',
      'The auditor also holds an LLB degree',
      'The company earns revenue from exports'
    ],
    explanation:
      'Auditor independence mandates zero direct equity/debt ownership by the auditor or firm partner in the audit client group.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_9',
    topic: 'Business & Corporate Law',
    question:
      'Under the Companies Act, 2013 (Section 185), a company is generally prohibited from advancing any loan or giving a guarantee/security to:',
    options: [
      'Its Directors or any firm/private company in which such Director is a partner/director (unless special resolution & conditions under Sec 185(2) apply)',
      'Trade suppliers on standard 30-day credit terms',
      'Its own full-time salaried factory workers for medical emergencies',
      'Public scheduled commercial banks'
    ],
    explanation:
      'Section 185 prevents diversion of corporate funds to directors or interested entities without strict statutory compliance.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_10',
    topic: 'Corporate Accounting',
    question:
      'Under Section 68 of the Companies Act, 2013, when a company buys back equity shares out of free reserves, an amount equal to the nominal value of shares bought back must be transferred to:',
    options: [
      'Capital Redemption Reserve (CRR) Account',
      'Revaluation Reserve',
      'Debenture Redemption Fund',
      'Contingency Dividend Pool'
    ],
    explanation:
      'Capital Redemption Reserve preserves the permanent capital buffer when equity is extinguished through free reserves.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_11',
    topic: 'Financial Analysis',
    question:
      'Entity X reports Net Income ₹24 Cr, weighted average shares 4 Cr, and has 1 Cr convertible bonds (after-tax interest ₹2 Cr) convertible into 1 Cr equity shares. What is Diluted EPS?',
    options: ['₹5.20', '₹6.00', '₹4.80', '₹6.50'],
    explanation:
      'Basic EPS = 24 / 4 = ₹6.00. Diluted numerator = 24 + 2 = ₹26 Cr; denominator = 4 + 1 = 5 Cr. Diluted EPS = 26 / 5 = ₹5.20 (dilutive).',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'ca_12',
    topic: 'Economics for Finance',
    question:
      'If an economy exhibits high inflation simultaneously alongside stagnant real GDP growth and rising unemployment, economists diagnose:',
    options: ['Stagflation', 'Demand-pull boom', 'Deflationary liquidity trap', 'Ricardian equivalence'],
    explanation: 'Stagflation combines supply-shock price inflation with stagnant output and high unemployment.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'ca_13',
    topic: 'Direct Taxation',
    question:
      'Under the Income Tax Act, Minimum Alternate Tax (MAT) under Section 115JB applies to companies (outside Section 115BAA opt-in) when:',
    options: [
      'Normal tax payable on total income is less than 15% of adjusted Book Profit',
      'Company turnover is below ₹10 Lakhs',
      'The company only exports IT services',
      'Depreciation on straight-line basis equals tax WDV'
    ],
    explanation:
      'MAT ensures profitable book-profit companies pay minimum tax (15% of book profit plus surcharge/cess) unless opting for concessional Sec 115BAA.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_14',
    topic: 'Cost Accounting',
    question:
      'In Marginal Costing vs Absorption Costing, when production units EXCEED sales units during a period, which statement holds true?',
    options: [
      'Absorption costing reports HIGHER profit because fixed manufacturing overhead gets inventoried in closing stock',
      'Marginal costing always reports higher profit regardless of stock build',
      'Both report identical net profit in all inventory scenarios',
      'Closing stock is valued at zero under absorption costing'
    ],
    explanation:
      'Under absorption costing, a share of fixed production overhead stays deferred on the balance sheet inside unsold closing inventory.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'ca_15',
    topic: 'Auditing & Assurance',
    question:
      'CARO 2020 (Companies Auditor’s Report Order) requires the statutory auditor to report specifically on:',
    options: [
      'Physical verification of PPE/inventory, title deeds of immovable property, statutory dues arrears, and fraud noticed during the year',
      'Daily lunch menu quality in company canteens',
      'Competitor marketing advertising spend',
      'Employee personal income tax filings'
    ],
    explanation:
      'CARO 2020 mandates structured clause-by-clause compliance reporting on fixed assets, inventory, loans, statutory dues, and fraud.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_16',
    topic: 'Financial Management',
    question:
      'Using Walter’s Dividend Model, if Internal Rate of Return (r = 16%) exceeds Cost of Equity (Ke = 12%), what payout ratio maximizes share price?',
    options: [
      '0% payout (retaining 100% of earnings for reinvestment)',
      '100% payout',
      '50% fixed payout',
      'Dividend policy is irrelevant under Walter’s model'
    ],
    explanation:
      'In Walter’s growth-firm case (r > Ke), retaining profits earns higher returns internally than shareholders can earn elsewhere.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'ca_17',
    topic: 'Ind AS & Financial Reporting',
    question:
      'Under Ind AS 36 (Impairment of Assets), an asset is impaired when its Carrying Amount exceeds its Recoverable Amount. How is Recoverable Amount defined?',
    options: [
      'Higher of Fair Value less Costs of Disposal and Value in Use (discounted future cash flows)',
      'Lower of Historical Cost and Replacement Insurance Value',
      'Original Purchase Price minus 10% scrap reserve',
      'Gross Undiscounted Future Revenue'
    ],
    explanation:
      'An enterprise would either sell the asset (FVLCD) or keep using it (VIU), so Recoverable Amount equals the higher of the two.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_18',
    topic: 'Indirect Taxation (GST)',
    question:
      'When does "Reverse Charge Mechanism (RCM)" apply under GST law?',
    options: [
      'The recipient of specified goods/services (like GTA or legal services by an advocate to a business) is liable to pay GST directly to the government',
      'Customer claims cashback on MRP invoices',
      'Government refunds customs duty on domestic retail sales',
      'Only exempt agricultural sellers pay output GST'
    ],
    explanation: 'Under RCM (Sec 9(3)/9(4)), statutory liability to deposit tax shifts from supplier to registered recipient.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_19',
    topic: 'Business & Corporate Law',
    question:
      'Under the Insolvency and Bankruptcy Code (IBC), 2016, what is the standard initial Corporate Insolvency Resolution Process (CIRP) timeline (extendable up to 270 / max 330 days with litigation)?',
    options: ['180 days from insolvency commencement date', '30 days', '5 years', '60 days non-extendable'],
    explanation: 'Section 12 IBC mandates completing CIRP within 180 days initially (extendable once by 90 days; outer limit 330 days).',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'ca_20',
    topic: 'Financial Accounting & Ind AS',
    question:
      'Under Ind AS 2, inventories are measured at the lower of Cost and Net Realizable Value (NRV). If raw material costs ₹100/unit, replacement cost fell to ₹80/unit, and finished goods still sell profitably above cost, how is raw material valued?',
    options: [
      'At Cost (₹100/unit), because raw materials are NOT written down if the finished product sells at or above cost',
      'At ₹80/unit immediately in all cases',
      'At ₹0 until manufactured',
      'At Selling Price of finished goods'
    ],
    explanation:
      'Ind AS 2 specifies raw materials held for production are not written down below cost when finished products are expected to realize at/above cost.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  }
];

/**
 * 2. Cost & Management Accountancy (CMA) — 20 distinct CMA-level MCQs
 */
export const CMA_PROFESSIONAL_BANK: RawMCQ[] = [
  {
    id: 'cma_1',
    topic: 'Cost Accounting',
    question:
      'A factory incurs ₹18,00,000 fixed overheads and normal capacity is 60,000 machine hours. If actual hours worked = 54,000 and standard hours for actual output = 56,000, what is Fixed Overhead Volume Variance?',
    options: ['₹1,20,000 Adverse', '₹1,20,000 Favorable', '₹60,000 Favorable', '₹1,80,000 Adverse'],
    explanation:
      'FOAR = 18,00,000 / 60,000 = ₹30/hr. Absorbed = 56,000 × 30 = ₹16,80,000 vs Budgeted ₹18,00,000 => ₹1,20,000 Adverse.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_2',
    topic: 'Activity-Based Costing (ABC)',
    question:
      'Why does traditional single-rate overhead allocation (based on direct labor hours) distort product profitability when batch sizes differ sharply?',
    options: [
      'It over-costs high-volume simple products and under-costs low-volume complex products requiring frequent setups and inspections',
      'It under-costs low-volume products only when electricity prices fall',
      'It double-counts direct raw material invoices',
      'It treats depreciation as variable selling expense'
    ],
    explanation:
      'Low-volume specialty batches consume disproportionate setup, material-handling, and QA cost drivers missed by volume-based allocation.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_3',
    topic: 'Management Accounting & Decisions',
    question:
      'Product X yields ₹40 contribution/machine-hour and Product Y yields ₹55 contribution/machine-hour. Machine hours are capped at 2,000 hrs/month. Ignoring minimums, how should capacity be allocated?',
    options: [
      'Prioritize Product Y up to its full market demand before allocating remaining machine hours to Product X',
      'Prioritize whichever product has higher selling price per unit',
      'Split 1,000 hours equally between X and Y',
      'Maximize direct labor wages per unit'
    ],
    explanation:
      'In limiting-factor (bottleneck) optimization, rank products by contribution per unit of the scarce resource (machine hour).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_4',
    topic: 'Cost Accounting',
    question:
      'In Process Costing using the FIFO method, Equivalent Units of Production for conversion costs during the month equal:',
    options: [
      'Work done to finish opening WIP + Units started & completed + Equivalent work on closing WIP',
      'Units started & completed + Closing WIP units (ignoring opening WIP)',
      'Total units transferred out regardless of opening completion percentage',
      'Closing inventory units multiplied by selling price'
    ],
    explanation:
      'FIFO separates prior-period work inside opening WIP and counts only the remaining percentage completed in the current period.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_5',
    topic: 'Financial Management',
    question:
      'Expected annual cash inflows from a ₹5,00,000 machine are ₹1,60,000 for 5 years. If the PVIFA (12%, 5 years) is 3.605, what is the machine’s Net Present Value?',
    options: ['+₹76,800', '+₹3,00,000', '−₹76,800', '+₹5,76,800'],
    explanation: 'PV of inflows = 1,60,000 × 3.605 = ₹5,76,800. NPV = 5,76,800 − 5,00,000 = +₹76,800.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_6',
    topic: 'Cost Audit & CAS',
    question:
      'Under Section 148 of the Companies Act, 2013 read with Cost Records and Audit Rules, Cost Audit reports (Form CRA-4) are filed by specified companies with:',
    options: [
      'The Central Government (MCA portal) via Board approval within 30 days of receiving the Cost Audit Report',
      'Reserve Bank of India Monetary Policy Committee',
      'Local Municipal Commercial Tax Ward',
      'National Green Tribunal'
    ],
    explanation:
      'Cost Auditors submit CRA-3 to the Board within 180 days of FY close, and the company files CRA-4 with MCA within 30 days.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cma_7',
    topic: 'Strategic Performance Management',
    question:
      'Division M has Operating Profit (NOPAT) = ₹45 Lakhs, Invested Capital = ₹250 Lakhs, and Cost of Capital = 12%. What is its Economic Value Added (EVA)?',
    options: ['+₹15 Lakhs', '+₹30 Lakhs', '+₹18 Lakhs', '−₹15 Lakhs'],
    explanation: 'EVA = NOPAT − (Invested Capital × WACC) = 45 − (250 × 0.12) = 45 − 30 = +₹15 Lakhs.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_8',
    topic: 'Target Costing & Lifecycle',
    question:
      'A competitive market caps a smart meter’s price at ₹2,000 and management requires a 20% profit margin on selling price. Current engineering cost estimate is ₹1,780. What is Target Cost and Cost Gap?',
    options: [
      'Target Cost = ₹1,600; Cost Reduction Gap = ₹180/unit',
      'Target Cost = ₹1,667; Cost Gap = ₹113/unit',
      'Target Cost = ₹2,000; Cost Gap = ₹220/unit',
      'Target Cost = ₹1,400; Cost Gap = ₹380/unit'
    ],
    explanation:
      'Target Cost = Target Selling Price − Desired Profit = 2,000 − (20% of 2,000) = 2,000 − 400 = ₹1,600. Gap = 1,780 − 1,600 = ₹180.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_9',
    topic: 'Taxation (Direct & GST)',
    question:
      'In GST valuation (Section 15 CGST Act), which item is INCLUDED in the taxable value of supply of goods?',
    options: [
      'Incidental packing charges, freight charged by supplier before delivery, and municipal/other taxes besides GST',
      'GST itself (CGST/SGST/IGST)',
      'Trade discount recorded explicitly on the invoice before supply',
      'Subsidies directly provided by Central/State Governments'
    ],
    explanation:
      'Section 15(2) includes incidental expenses and non-GST taxes while excluding pre-supply invoice discounts and government subsidies.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cma_10',
    topic: 'Operations Research & Linear Programming',
    question:
      'In Linear Programming (Simplex method) for production scheduling, what does the "Shadow Price" of a binding raw-material constraint signify?',
    options: [
      'The maximum additional contribution profit gained by relaxing that bottleneck resource by one extra unit',
      'Black-market purchase cost of scrap waste',
      'Zero marginal value of slack machine hours',
      'Book depreciation rate of unused machines'
    ],
    explanation: 'Shadow price equals the dual value — incremental objective improvement per unit expansion of a scarce constraint.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_11',
    topic: 'Corporate Accounting',
    question:
      'In Joint Product accounting, costs incurred BEFORE the split-off point are sunk for further-processing decisions. How should a manager decide whether to sell Product Z at split-off or process further?',
    options: [
      'Process further ONLY if Incremental Revenue after split-off exceeds Incremental Processing Cost',
      'Allocate joint costs by physical weight first, then compare against total unit cost',
      'Always process every joint product further regardless of market price',
      'Compare historical sunk joint cost against scrap value'
    ],
    explanation: 'Joint costs prior to split-off are irrelevant sunk costs; decisions depend purely on incremental revenue vs incremental cost.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_12',
    topic: 'Working Capital & Treasury',
    question:
      'Raw Material Storage = 30 days, WIP = 15 days, Finished Goods = 25 days, Debtors Collection = 40 days, Creditors Payment = 35 days. What is the Net Operating Cash Conversion Cycle?',
    options: ['75 days', '110 days', '145 days', '55 days'],
    explanation: 'CCC = (30 + 15 + 25 + 40) − 35 = 110 − 35 = 75 days.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_13',
    topic: 'Cost Accounting Standards',
    question:
      'Under Cost Accounting Standard CAS-4 (Cost of Production for Captive Consumption), captive transfers for valuation/internal control exclude:',
    options: [
      'Abnormal idle time losses, demurrages, and selling/distribution expenses unrelated to captive production',
      'Direct raw materials and direct labor',
      'Factory power and production depreciation',
      'Quality control testing overheads'
    ],
    explanation: 'Abnormal costs and external selling overheads are excluded from normal captive production cost under CAS-4.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cma_14',
    topic: 'Budgeting & Control',
    question:
      'What defines Zero-Based Budgeting (ZBB) compared with traditional incremental budgeting?',
    options: [
      'Every department must justify every rupee of expenditure from a zero base for the upcoming cycle based on cost-benefit outcomes',
      'Previous year budgets simply rise automatically by inflation + 5%',
      'Revenues are budgeted at zero conservatively',
      'Capital expenditure requires no managerial sign-off'
    ],
    explanation: 'ZBB challenges legacy baseline spending by rebuilding decision packages from scratch each cycle.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'cma_15',
    topic: 'Business Law & Ethics',
    question:
      'Under the Payment of Bonus Act / Code on Wages principles, statutory minimum bonus protection applies even when an eligible establishment incurs:',
    options: [
      'Allocable surplus shortfall or operating loss in an accounting year (subject to statutory exemption rules)',
      '100% automation of plant lines',
      'Zero revenue over five decades',
      'Change in company brand logo'
    ],
    explanation: 'Statutory minimum bonus (8.33%) is generally payable regardless of allocable surplus once an establishment crosses infancy exemption.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cma_16',
    topic: 'Variance Analysis',
    question:
      'Actual material price ₹52/kg vs Standard ₹50/kg; Actual quantity purchased & used = 10,000 kg vs Standard quantity allowed for output = 9,600 kg. What is Material Usage Variance?',
    options: ['₹20,000 Adverse', '₹20,800 Adverse', '₹20,000 Favorable', '₹40,000 Adverse'],
    explanation: 'Usage variance = (SQ − AQ) × SP = (9,600 − 10,000) × 50 = −400 × 50 = ₹20,000 Adverse.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_17',
    topic: 'Financial Analysis',
    question:
      'In Break-Even sensitivity for a multi-product firm with fixed costs ₹12,00,000 and weighted-average P/V ratio 40%, what is the Break-Even Sales Revenue?',
    options: ['₹30,00,000', '₹4,80,000', '₹20,00,000', '₹48,00,000'],
    explanation: 'BEP Sales = Fixed Costs / P/V Ratio = 12,00,000 / 0.40 = ₹30,00,000.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_18',
    topic: 'Auditing & Internal Control',
    question:
      'Operational / Management Audit differs from Financial Statutory Audit primarily because Operational Audit evaluates:',
    options: [
      'Economy, Efficiency, and Effectiveness (3 Es) of organizational processes and future operational improvement',
      'Strictly arithmetic compliance of closing cash vouchers only',
      'Income Tax Challan due dates alone',
      'Share certificate stamp paper denominations'
    ],
    explanation: 'Operational auditing examines process bottlenecks, waste, and strategic effectiveness beyond historical financial assertions.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'cma_19',
    topic: 'Economics & Pricing',
    question:
      'Under Cost-Plus Pricing when a product is heavily customized with zero close market substitutes, how is markup calculated on full cost if target Return on Capital Employed (ROCE) governs pricing?',
    options: [
      'Required Markup = (Target Profit from Capital Employed) / Total Budgeted Cost or Volume',
      'Always fixed at 5% above direct labor only',
      'Discounted by marginal variable overhead alone',
      'Set equal to statutory GST slab'
    ],
    explanation: 'Capital-return-based cost-plus pricing builds required asset ROI directly into total unit cost markup.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'cma_20',
    topic: 'Risk Management',
    question:
      'In Learning Curve theory (e.g., 80% learning curve), when cumulative aircraft/batch production DOUBLES from 10 to 20 units, what happens to cumulative average labor hours per unit?',
    options: [
      'It drops to 80% of the prior cumulative average time per unit',
      'It drops by 80%, leaving only 20%',
      'It increases by 20% due to fatigue',
      'It stays flat forever after unit 2'
    ],
    explanation: 'An 80% learning curve means each doubling of cumulative output reduces cumulative average time per unit to 80% of its prior value.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  }
];

/**
 * 3. Company Secretary (CS) — 20 distinct CS-level MCQs
 */
export const CS_PROFESSIONAL_BANK: RawMCQ[] = [
  {
    id: 'cs_1',
    topic: 'Company Law & Governance',
    question:
      'Under Section 203 of the Companies Act, 2013 read with Rule 8 of Appointment & Remuneration Rules, every listed company and every other public/private company meeting prescribed paid-up share capital of ____ or more must appoint a whole-time Company Secretary:',
    options: ['₹10 Crore', '₹1 Crore', '₹50 Lakh', '₹500 Crore'],
    explanation: 'Rule 8 / 8A prescribes mandatory appointment of a whole-time CS for companies with paid-up share capital of ₹10 Crore or more.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_2',
    topic: 'Secretarial Audit',
    question:
      'Under Section 204 of the Companies Act, 2013, Secretarial Audit Report in Form MR-3 issued by a Practicing Company Secretary is annexed to:',
    options: [
      'The Board’s Report laid before shareholders at the Annual General Meeting',
      'The statutory Auditor’s Tax Audit Form 3CD',
      'GST Annual Return GSTR-9C',
      'SEBI IPO Red Herring Prospectus cover page only'
    ],
    explanation: 'Section 204 mandates annexing MR-3 to the Board’s Report for listed and specified large public companies.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_3',
    topic: 'Board Meetings & Resolutions',
    question:
      'Under Section 173 of the Companies Act, 2013, what is the maximum permissible gap between two consecutive Board Meetings, and minimum number of Board Meetings in a calendar year?',
    options: [
      'Maximum gap 120 days; minimum 4 Board Meetings in a year',
      'Maximum gap 180 days; minimum 2 Board Meetings',
      'Maximum gap 90 days; minimum 6 Board Meetings',
      'No limit as long as an AGM is held'
    ],
    explanation: 'Companies must hold at least 4 Board Meetings annually with no more than 120 days between consecutive meetings.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_4',
    topic: 'SEBI & Capital Markets Law',
    question:
      'Under SEBI (Substantial Acquisition of Shares and Takeovers — SAST) Regulations, acquiring shares/voting rights carrying what threshold triggers a mandatory Open Offer?',
    options: ['25% or more of voting rights (or creeping >5% within 25–75%)', '10% equity', '51% only', '5% equity'],
    explanation: 'Regulation 3(1) of SEBI Takeover Code triggers an open offer at the 25% voting-rights threshold.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_5',
    topic: 'SEBI & Insider Trading',
    question:
      'Under SEBI (Prohibition of Insider Trading) Regulations, 2015, trading window closure for designated persons typically begins from:',
    options: [
      'The end of every quarter until 48 hours after declaration of financial results',
      'Only 1 hour before AGM voting begins',
      'After annual dividend payment date',
      'Only when stock price moves 20% in a day'
    ],
    explanation: 'Trading window stays closed from quarter-end through 48 hours post public disclosure of financial results.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_6',
    topic: 'Secretarial Standards (SS-1 & SS-2)',
    question:
      'Issued by ICSI under Section 118(10) of the Companies Act, 2013, Secretarial Standards SS-1 and SS-2 respectively govern:',
    options: [
      'Meetings of the Board of Directors (SS-1) and General Meetings (SS-2)',
      'Cost Audit (SS-1) and Income Tax Assessment (SS-2)',
      'GST E-way Bills (SS-1) and Customs Valuation (SS-2)',
      'Factory Safety (SS-1) and Boiler Inspection (SS-2)'
    ],
    explanation: 'Compliance with SS-1 (Board Meetings) and SS-2 (General Meetings) is mandatory under Section 118(10).',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_7',
    topic: 'Corporate Law & Oppression',
    question:
      'Which judicial forum exercises jurisdiction over Corporate Insolvency (IBC), Mergers/Amalgamations (Sections 230–232), and Oppression & Mismanagement petitions (Sections 241–242) in India?',
    options: [
      'National Company Law Tribunal (NCLT)',
      'Consumer Disputes Redressal Commission',
      'Income Tax Appellate Tribunal',
      'Labour Conciliation Officer'
    ],
    explanation: 'NCLT is the specialized quasi-judicial tribunal under the Companies Act, 2013 and IBC, 2016.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_8',
    topic: 'Corporate Restructuring',
    question:
      'In an Indian Fast-Track Merger under Section 233 of the Companies Act, 2013, which entities are eligible without full regular NCLT process?',
    options: [
      'Two or more small companies, a holding company & its wholly-owned subsidiary, or prescribed start-ups',
      'Any listed Fortune-500 bank with foreign subsidiaries',
      'Unregistered partnership firms merging with trusts',
      'Companies defaulting on statutory dues seeking tax write-off'
    ],
    explanation: 'Section 233 enables streamlined Regional Director approval for small companies, start-ups, and WOS-parent mergers.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_9',
    topic: 'Economic & Commercial Laws (FEMA)',
    question:
      'Under FEMA, 1999, what distinguishes Capital Account transactions from Current Account transactions?',
    options: [
      'Capital Account transactions alter assets/liabilities outside India of residents (or inside India of non-residents); Current Account covers routine trade, remittances, and interest',
      'Current Account is illegal above ₹50,000',
      'Capital Account covers grocery imports only',
      'Current Account is regulated exclusively by SEBI'
    ],
    explanation: 'Capital Account affects cross-border balance-sheet ownership/debt (FDI, ECB), whereas Current Account covers recurring trade/income flows.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_10',
    topic: 'Competition Law',
    question:
      'Under the Competition Act, 2002 enforced by CCI, agreements among horizontal competitors to fix prices, limit production, or rig bids are known as:',
    options: [
      'Cartels / Anti-competitive Horizontal Agreements (presumed to cause Appreciable Adverse Effect on Competition)',
      'Permitted CSR collaborations',
      'Statutory Joint Ventures exempt from notice',
      'Vertical Franchise Resale Margins'
    ],
    explanation: 'Section 3(3) presumes horizontal price-fixing, market-sharing, and bid-rigging cartels cause AAEC.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_11',
    topic: 'Company Law — Special Resolution',
    question:
      'A Special Resolution under Section 114(2) of the Companies Act, 2013 requires votes cast in favor to be at least:',
    options: [
      'Three times (75% or more) the number of votes cast against the resolution',
      'Simple majority (50% + 1)',
      '100% unanimous approval of every registered shareholder',
      'Two-thirds of total issued share capital even if absent'
    ],
    explanation: 'Votes cast in favour must be ≥ 3× votes cast against (i.e. ≥75% of valid votes polled).',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_12',
    topic: 'Financial & Corporate Accounting',
    question:
      'Under Section 123 of the Companies Act, 2013, dividends can legally be declared and paid out of:',
    options: [
      'Current year profits after depreciation, accumulated free reserves/prior undistributed profits, or government guarantee funds',
      'Share Premium Account freely as routine cash dividend',
      'Unrealized Revaluation Reserve gains on land',
      'Borrowing fresh bank term loans explicitly for cash dividend'
    ],
    explanation: 'Capital reserves and unrealized revaluation gains cannot distribute cash dividends; only realized profits/free reserves qualify.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_13',
    topic: 'Corporate Governance & Committees',
    question:
      'Under Section 177 of the Companies Act, 2013 and SEBI LODR, what composition rule applies to the Audit Committee of a listed company?',
    options: [
      'Minimum 3 directors, with Independent Directors forming a majority (2/3rds under SEBI LODR) and financially literate members',
      'Composed solely of the Managing Director and CFO',
      'Minimum 10 employees from Marketing',
      'Chaired mandatorily by the Promoter CEO'
    ],
    explanation: 'SEBI LODR Reg 18 requires ≥3 directors with ≥2/3rds Independent Directors and an Independent Director Chairperson.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_14',
    topic: 'IBC Insolvency Waterfall',
    question:
      'Under Section 53 of IBC 2016 (Liquidation Waterfall), which claim sits HIGHER in priority when distributing liquidation proceeds?',
    options: [
      'Insolvency Resolution Process costs and liquidation costs first, followed equally by workmen’s dues (24 months) and secured creditors relinquishing security',
      'Equity preference shareholders ahead of secured banks',
      'Unsecured operational trade creditors ahead of workmen wages',
      'Central & State Government dues ahead of secured bank lenders'
    ],
    explanation: 'CIRP/liquidation costs rank first, then workmen dues + secured creditors rank pari passu above unsecured/government dues.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_15',
    topic: 'Drafting & Conveyancing',
    question:
      'In corporate drafting, why does a formal Shareholders’ Agreement (SHA) include "Drag-Along" and "Tag-Along" clauses?',
    options: [
      'Drag-along lets majority exit buyers force minority participation on identical terms; Tag-along protects minority to join a majority sale on equal price/terms',
      'To waive board approval for annual financial statements',
      'To calculate employee gratuity payments automatically',
      'To convert preference shares into GST credits'
    ],
    explanation: 'Drag-along facilitates 100% exit transactions while Tag-along shields minority investors from being stranded.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'cs_16',
    topic: 'Direct & Indirect Tax Compliance',
    question:
      'Which statutory form under ROC / MCA records creation or modification of a corporate Charge (mortgage/hypothecation) on company assets within 30 days?',
    options: ['Form CHG-1', 'Form MGT-7', 'Form AOC-4', 'Form DIR-12'],
    explanation: 'Section 77 requires filing particulars of charges (Form CHG-1 / CHG-9 for debentures) with Registrar of Companies within 30 days.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_17',
    topic: 'CSR Compliance',
    question:
      'Under Section 135 of the Companies Act, 2013, qualifying companies must spend in every financial year at least ____ of average net profits of the 3 immediately preceding financial years on CSR:',
    options: ['2%', '5%', '1%', '10%'],
    explanation: 'Section 135(5) mandates spending ≥2% of average net profits (Sec 198 computation) of the preceding three years.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_18',
    topic: 'Securities & Depositories',
    question:
      'Why does dematerialization (Demat) through NSDL/CDSL eliminate "bad delivery" and forged share certificate disputes?',
    options: [
      'Securities are held and transferred electronically as fungible book-entry balances with instant ownership ledger updates',
      'Because paper certificates are stored inside RBI vaults physically per trade',
      'Because dividends are paid in cryptocurrency',
      'Because SEBI bans secondary market trading of demat shares'
    ],
    explanation: 'Demat holding replaces physical scrip risk with secure electronic custody and T+1 settlement.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'cs_19',
    topic: 'Intellectual Property & Compliance',
    question:
      'Under Indian Trademark law, what does a registered Geographical Indication (GI) tag protect (e.g., Darjeeling Tea, Kanchipuram Silk)?',
    options: [
      'Collective community rights identifying goods originating in a specific territory whose quality/reputation links essentially to that geographical origin',
      'Individual software source-code copyright owned by one programmer',
      'Mechanical patent rights for 5 years only',
      'Corporate trade secret nondisclosure agreements'
    ],
    explanation: 'GI tags protect regional collective heritage goods rather than exclusive private monopoly by one firm.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'cs_20',
    topic: 'Economics & Business Environment',
    question:
      'Under the ESG (Environmental, Social, Governance) BRSR framework mandated by SEBI for top 1,000 listed companies, the "G" pillar evaluates:',
    options: [
      'Board independence, ethical whistleblower mechanisms, related-party transparency, and anti-corruption controls',
      'Gross factory electricity wattage alone',
      'Groundwater rainfall levels exclusively',
      'Employee canteen calorie intake'
    ],
    explanation: 'Governance covers board accountability, shareholder rights, internal ethics, and regulatory compliance.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  }
];

/**
 * 4. ACCA — Association of Chartered Certified Accountants — 20 distinct ACCA-level MCQs
 */
export const ACCA_PROFESSIONAL_BANK: RawMCQ[] = [
  {
    id: 'acca_1',
    topic: 'IFRS Financial Reporting',
    question:
      'Under IFRS 15 (Revenue from Contracts with Customers), what is the 5-step sequence before recognizing revenue?',
    options: [
      'Identify contract -> Identify performance obligations -> Determine transaction price -> Allocate price -> Recognize revenue as/when obligations are satisfied',
      'Collect cash -> Issue invoice -> Calculate tax -> Close ledger -> Audit trial balance',
      'Estimate budget -> Recognize 50% upfront -> Revalue PPE -> Allocate goodwill -> Pay dividend',
      'Sign NDA -> Record unearned revenue -> Expense COGS -> Ignore variable consideration -> Publish'
    ],
    explanation: 'IFRS 15 centers revenue recognition strictly around transferring control of distinct performance obligations.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_2',
    topic: 'Consolidated Financial Statements',
    question:
      'Parent P owns 75% of Subsidiary S. During the year, P sold inventory costing $80,000 to S for $100,000. At year-end, 40% of that inventory remains unsold in S’s warehouse. What Unrealized Profit (PURP) adjustment is made on consolidation?',
    options: [
      'Debit Consolidated Retained Earnings $8,000; Credit Consolidated Inventory $8,000',
      'Debit Revenue $20,000; Credit Cash $20,000',
      'Credit Goodwill $12,000; Debit Inventory $12,000',
      'No adjustment since P owns less than 100%'
    ],
    explanation: 'Total intercompany profit = $20,000. Unsold 40% = $8,000 unrealized profit eliminated from Group inventory and seller (P) equity.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_3',
    topic: 'IFRS Accounting Standards',
    question:
      'Under IAS 38 (Intangible Assets), how must internally incurred Research phase expenditure versus qualifying Development phase expenditure be accounted for?',
    options: [
      'Research costs are expensed immediately to P&L; Development costs are capitalized ONLY when all 6 strict PIRATE technical/commercial feasibility criteria are met',
      'Both research and brand-building advertising are capitalized indefinitely',
      'Both are written off straight to Revaluation Surplus',
      'Research is capitalized as Goodwill'
    ],
    explanation: 'IAS 38 forbids capitalizing research and mandates capitalization only once probable future economic benefits and feasibility are proven.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_4',
    topic: 'Performance Management (ACCA PM)',
    question:
      'In Throughput Accounting (Theory of Constraints), how is the Throughput Accounting Ratio (TPAR) defined, and what TPAR indicates a product covers operating expenses?',
    options: [
      'Return per bottleneck hour / Cost per bottleneck hour; TPAR > 1.0',
      'Direct Material / Sales Revenue; TPAR < 0.5',
      'Fixed Cost / Contribution; TPAR = 0',
      'Inventory Days / Payable Days; TPAR > 10'
    ],
    explanation: 'Throughput (Sales − Direct Material) per bottleneck minute divided by factory cost per bottleneck minute must exceed 1.0 to add profit.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_5',
    topic: 'Audit & Assurance (ACCA AA)',
    question:
      'Under ISA 315 / ISA 500, why is "Direct External Bank Confirmation" superior in audit reliability to reviewing an entity’s internally printed bank reconciliation spreadsheet?',
    options: [
      'Audit evidence obtained directly from an independent third party outside the client is more reliable than internally generated client documents',
      'It removes any need to verify year-end cash count or cutoff',
      'Banks always guarantee fraud never occurred anywhere in P&L',
      'External confirmations cost zero time and eliminate materiality judgments'
    ],
    explanation: 'Independent external documentary evidence directly received by the auditor carries highest reliability under ISA 500.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_6',
    topic: 'Financial Management (ACCA FM)',
    question:
      'Under Fisher’s International Effect / Interest Rate Parity (IRP), if UK interest rates are 4% and US interest rates are 6%, and spot rate is $1.2500/£1, what happens to the forward $/£ rate?',
    options: [
      'The £ trades at a forward premium (worth more dollars forward: ~$1.2740/£1) to prevent riskless covered interest arbitrage',
      'The £ trades at a sharp forward discount',
      'Forward rate equals spot rate identically',
      'Both currencies become pegged by IMF automatically'
    ],
    explanation: 'Lower-interest currency (£ at 4%) appreciates in forward terms relative to higher-interest currency ($ at 6%): 1.25 × (1.06/1.04) = $1.2740.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_7',
    topic: 'ACCA Ethics & Governance (SBL/AAA)',
    question:
      'An ACCA accountant is pressured by the CFO to postpone recording a known $2M warranty provision until next quarter so executive bonus targets pass. Which fundamental ethical principles of the IESBA Code are threatened?',
    options: [
      'Integrity, Objectivity, and Professional Behaviour (under Intimidation & Self-Interest threats)',
      'Confidentiality only',
      'Marketing exclusivity only',
      'None, provided the CFO signs a sticky note'
    ],
    explanation: 'Intentionally distorting financial provisions violates Integrity and Objectivity; the accountant must refuse and escalate per governance channels.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_8',
    topic: 'IFRS Financial Instruments (IFRS 9)',
    question:
      'Under IFRS 9, trade receivables impairment uses the "Expected Credit Loss (ECL)" model rather than the legacy incurred-loss model. What does this require at every reporting date?',
    options: [
      'Recognizing forward-looking lifetime expected credit losses using simplified provision matrices even before an actual customer default event occurs',
      'Waiting until a customer goes formally bankrupt years later',
      'Recording 100% write-off on day one of every credit invoice',
      'Ignoring macroeconomic credit trends completely'
    ],
    explanation: 'IFRS 9 shifts impairment to forward-looking credit loss recognition to prevent "too little, too late" loss provisioning.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_9',
    topic: 'Corporate Valuation & Cost of Capital',
    question:
      'A company with equity beta 1.2 considers expanding into a totally different industry with asset beta 0.90, funded 50% Debt / 50% Equity (corporate tax 20%). To find the project’s WACC, what must the analyst do?',
    options: [
      'Re-gear the new industry’s asset beta (0.90) to reflect the firm’s 50:50 capital structure & tax shield before computing project Ke via CAPM',
      'Use the company’s historical equity beta 1.2 unchanged',
      'Ignore debt tax shield in WACC completely',
      'Use the risk-free Treasury yield as project discount rate'
    ],
    explanation: 'When business risk changes, ungear/re-gear the proxy industry asset beta to reflect the project’s systematic operational & financial risk.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_10',
    topic: 'Audit Opinion Types (ISA 705)',
    question:
      'An audit client suffered a fire destroying 60% of warehouse inventory records and alternative procedures cannot verify inventory value, which makes up 55% of total assets (material AND pervasive). Which Audit Opinion applies?',
    options: [
      'Disclaimer of Opinion (inability to obtain sufficient appropriate evidence — material & pervasive)',
      'Unmodified Clean Opinion with Emphasis of Matter',
      'Adverse Opinion (used when financial statements are provably misstated pervasively)',
      'Qualified "Except For" Opinion'
    ],
    explanation: 'Inability to obtain evidence (scope limitation) that is both material and pervasive requires a Disclaimer of Opinion.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_11',
    topic: 'Performance Management (Transfer Pricing)',
    question:
      'In a multinational group with high-tax Country H (35%) and low-tax Country L (12%), tax authorities enforce OECD Arm’s Length transfer pricing rules primarily to prevent:',
    options: [
      'Artificial profit-shifting via underpricing exports from H to L or overcharging royalties from L to H',
      'Currency decimal rounding errors in consolidation',
      'Shipping delays across port customs',
      'Employee pension fund portability'
    ],
    explanation: 'Arm’s length pricing prevents BEPS (Base Erosion and Profit Shifting) into low-tax jurisdictions.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'acca_12',
    topic: 'IFRS Reporting — Provisions (IAS 37)',
    question:
      'Under IAS 37, a legal lawsuit against Company A has a 35% probability of losing $500,000 (possible, not probable). How should Company A account for this at year-end?',
    options: [
      'Disclose as a Contingent Liability in the notes (no balance sheet provision unless outflow becomes probable >50%)',
      'Recognize full $500,000 Provision liability on Balance Sheet',
      'Ignore completely even if material to investors',
      'Recognize $175,000 asset'
    ],
    explanation: 'IAS 37 recognizes a provision only for a present obligation with probable (>50%) outflow; possible obligations are disclosed as contingent liabilities.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'acca_13',
    topic: 'Strategic Business Leader (ACCA SBL)',
    question:
      'In Mendelow’s Stakeholder Mapping Matrix, how should board executives manage an institutional regulator or key lender possessing HIGH Power and HIGH Interest?',
    options: [
      'Key Players — engage closely, consult proactively, and maintain continuous transparent governance dialogue',
      'Minimal Effort — send only annual generic newsletters',
      'Keep Satisfied passively without sharing operational updates',
      'Exclude from strategic risk reports'
    ],
    explanation: 'High-power, high-interest stakeholders are Key Players requiring active collaborative engagement.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'acca_14',
    topic: 'Taxation & Deferred Tax (IAS 12)',
    question:
      'Machinery has Carrying Amount $120,000 and Tax Base $80,000 (due to accelerated tax depreciation). Corporate tax rate is 25%. What Deferred Tax item arises under IAS 12?',
    options: [
      'Deferred Tax Liability of $10,000 (taxable temporary difference of $40,000 × 25%)',
      'Deferred Tax Asset of $10,000',
      'Permanent non-taxable reserve of $40,000',
      'Deferred Tax Liability of $30,000'
    ],
    explanation: 'When Asset Carrying Amount > Tax Base, future taxable profits will exceed accounting depreciation -> DTL = (120k − 80k) × 25% = $10,000.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_15',
    topic: 'Working Capital & Cash Management',
    question:
      'A company sells on terms "2/10 net 40" (2% cash discount if paid within 10 days, otherwise due Day 40). Roughly what is the annualized cost of NOT taking this 2% early discount (365-day year)?',
    options: ['~24.8% (2/98 × 365/30)', '~2.0%', '~12.0%', '~73.0%'],
    explanation: 'Annualized cost = (Discount / (100 − Discount)) × (365 / (Net days − Discount days)) = (2/98) × (365/30) ≈ 24.83%.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_16',
    topic: 'Risk & Internal Audit (COSO / 3 Lines)',
    question:
      'In corporate risk governance’s "Three Lines Model," which line provides independent objective assurance directly to the Audit Committee?',
    options: [
      'Third Line — Internal Audit function',
      'First Line — Frontline sales & operations managers',
      'Second Line — Management risk & compliance oversight',
      'External Marketing Agencies'
    ],
    explanation: 'First line owns daily controls, Second line monitors risk frameworks, and Third line (Internal Audit) reports independently to the Board/Audit Committee.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'acca_17',
    topic: 'Capital Budgeting with Inflation (ACCA FM)',
    question:
      'When evaluating a 5-year investment whose operating cash flows are projected in NOMINAL (money) terms including expected inflation, which discount rate maintains consistency?',
    options: [
      'Nominal (money) WACC via Fisher equation: (1 + r_nom) = (1 + r_real)(1 + h)',
      'Real WACC excluding inflation',
      'Risk-free zero-inflation treasury rate',
      'Historical dividend yield'
    ],
    explanation: 'Nominal cash flows must always be discounted by nominal cost of capital; real cash flows by real cost of capital.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_18',
    topic: 'Performance Management — Variance Decomposition',
    question:
      'Breaking Material Usage Variance into Material Mix Variance and Material Yield Variance is useful when:',
    options: [
      'Interchangeable raw materials can be blended in altered proportions (mix) affecting total output efficiency (yield)',
      'Only a single homogeneous metal bar is cut',
      'Staff salaries are paid annually',
      'Rent expense rises with city inflation'
    ],
    explanation: 'Mix & yield sub-variances reveal whether cost deviation stemmed from cheaper/costlier ingredient blend vs waste yield loss.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'acca_19',
    topic: 'Corporate Sustainability Reporting (ISSB / IFRS S1-S2)',
    question:
      'Under IFRS S1 and S2 sustainability disclosure standards issued by ISSB, materiality focuses primarily on:',
    options: [
      'Sustainability-related risks and opportunities reasonably expected to affect enterprise cash flows, access to finance, or cost of capital',
      'Voluntary charitable donations excluding supply chain emissions',
      'Internal HR picnic budgets',
      'Strictly historical tax depreciation schedules'
    ],
    explanation: 'IFRS S1/S2 embed investor-focused financial materiality linking climate/sustainability exposures to enterprise value.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'acca_20',
    topic: 'Audit Sampling & Substantive Analytics',
    question:
      'When an auditor verifies Payroll Expense using total headcount × average salary grade + verified overtime (rather than vouching 100 individual payslips), which audit procedure is being performed?',
    options: [
      'Substantive Analytical Procedure ("Proof in Total")',
      'Cut-off testing of inventory shipments',
      'Physical asset inspection',
      'Walkthrough inquiry of bank signatories'
    ],
    explanation: 'Using independent non-financial headcount/rate expectations to test plausibility of an income statement total is a substantive analytical procedure.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  }
];

/**
 * 5. Other Relevant Professional Courses (CFA / CPA / CFP / Compliance) — 20 MCQs
 */
export const OTHER_PROFESSIONAL_BANK: RawMCQ[] = [
  ...CA_PROFESSIONAL_BANK.slice(0, 5),
  ...CMA_PROFESSIONAL_BANK.slice(0, 5),
  ...CS_PROFESSIONAL_BANK.slice(0, 5),
  ...ACCA_PROFESSIONAL_BANK.slice(0, 5)
].map((q, idx) => ({ ...q, id: `oth_prof_${idx + 1}` }));

/**
 * 6. Postgraduate LLM (Master of Laws) — 20 PG-level Jurisprudence & Legal MCQs
 */
export const PG_LLM_BANK: RawMCQ[] = [
  {
    id: 'llm_1',
    topic: 'Jurisprudence & Legal Theory',
    question:
      'In H.L.A. Hart’s legal positivism ("The Concept of Law"), what bridges primary rules of obligation and secondary rules to validate what counts as valid law in a legal system?',
    options: [
      'The Rule of Recognition',
      'Grundnorm transcendental presupposition (Hans Kelsen)',
      'Lex Talionis strict retribution',
      'Savigny’s Volksgeist custom alone'
    ],
    explanation: 'Hart’s Rule of Recognition is the ultimate secondary social practice followed by officials to identify authoritative legal rules.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_2',
    topic: 'Constitutional Interpretation',
    question:
      'In Justice K.S. Puttaswamy (Retd.) v. Union of India (2017), the 9-judge Supreme Court bench held that any state restriction on the Fundamental Right to Privacy (Article 21) must satisfy which proportionality test?',
    options: [
      'Legality (existence of law), Legitimate State Aim, Proportionality (rational nexus & least intrusive means), and Procedural Safeguards',
      'Pure executive administrative convenience without legislative backing',
      'Unrestricted parliamentary supremacy overriding Part III',
      'Commercial profitability test under Article 301'
    ],
    explanation: 'Puttaswamy overruled ADM Jabalpur/M.P. Sharma and anchored privacy restrictions in a structured 4-prong proportionality doctrine.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_3',
    topic: 'Constitutional & Federal Law',
    question:
      'Under Article 254(1) of the Indian Constitution, when a State law on a Concurrent List entry conflicts with a valid Parliamentary law, what happens if the State law received Presidential Assent under Article 254(2)?',
    options: [
      'The State law prevails in that State unless Parliament subsequently enacts a law amending, varying, or repealing it',
      'The State law remains permanently void ab initio across India',
      'Both laws are suspended by the High Court',
      'The Governor alone overrides Parliament unilaterally'
    ],
    explanation: 'Article 254(2) saves an assented State law on a Concurrent subject within that State, subject to Parliament’s overriding proviso.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_4',
    topic: 'International Law',
    question:
      'Under Article 38(1) of the ICJ Statute and international law doctrine, what characterizes a "Jus Cogens" norm (e.g., prohibition of genocide or torture)?',
    options: [
      'A peremptory norm accepted by the international community from which NO derogation is permitted by treaty or reservation',
      'An optional bilateral trade MOU terminable on 30 days’ notice',
      'A local municipal zoning bylaw',
      'Non-binding UN General Assembly wish-list resolutions'
    ],
    explanation: 'Under Article 53 of the Vienna Convention on the Law of Treaties, any treaty conflicting with a jus cogens norm is void.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_5',
    topic: 'Arbitration & Commercial Dispute',
    question:
      'Under Section 16 of India’s Arbitration and Conciliation Act, 1996, the doctrine of "Kompetenz-Kompetenz" empowers:',
    options: [
      'The arbitral tribunal to rule on its own jurisdiction, including challenges to the existence or validity of the arbitration agreement (separability)',
      'District magistrates to rewrite commercial contract pricing unilaterally',
      'Witnesses to veto arbitrator awards without appeal',
      'Losing parties to ignore awards unless signed twice'
    ],
    explanation: 'Kompetenz-Kompetenz minimizes premature court interference by letting the tribunal adjudicate jurisdictional objections first.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_6',
    topic: 'Corporate & M&A Law',
    question:
      'Under India’s IBC 2016 and Committee of Creditors (CoC) jurisprudence (Swiss Ribbons / Essar Steel), what principle governs judicial review by NCLT over a CoC-approved resolution plan?',
    options: [
      'Commercial wisdom of the CoC is non-justiciable so long as statutory Section 30(2) compliance and fair equitable distribution safeguards are satisfied',
      'NCLT may substitute its own valuation haircut figures freely',
      'Operational creditors have higher voting weight than financial creditors in CoC',
      'Promoter defaulters retain automatic bidding rights under Section 29A'
    ],
    explanation: 'Courts respect CoC’s collective commercial wisdom while policing compliance with mandatory statutory safeguards.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_7',
    topic: 'Administrative Law',
    question:
      'In Wednesbury Unreasonableness vs Modern Proportionality review of executive discretion, which statement accurately captures the doctrinal distinction?',
    options: [
      'Wednesbury intervenes only if a decision is absurd/irrational; Proportionality rigorously tests legitimate aim, rational nexus, necessity, and balancing against rights',
      'Wednesbury allows courts to substitute political policy freely',
      'Proportionality applies only to private tort defamation suits',
      'Both prohibit judicial review of delegated legislation'
    ],
    explanation: 'Proportionality provides structured, higher-intensity scrutiny where Fundamental Rights are affected.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_8',
    topic: 'Intellectual Property Law',
    question:
      'Under Section 3(d) of the Indian Patents Act, 1970 (interpreted in Novartis AG v. Union of India, 2013), a new crystalline form of a known pharmaceutical substance is unpatentable unless it proves:',
    options: [
      'Significantly enhanced therapeutic efficacy over the known substance',
      'Different tablet packaging color or extended shelf-life marketing claim',
      'Higher manufacturing profit margin abroad',
      'Mere chemical bioavailability without clinical efficacy gain'
    ],
    explanation: 'Section 3(d) combats pharmaceutical "evergreening" by demanding proven enhancement of known therapeutic efficacy.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_9',
    topic: 'Criminal Jurisprudence & BNSS/BNS',
    question:
      'Why does the "Exclusionary Principle / Fruit of the Poisonous Tree" in comparative criminal evidence debate balance truth-finding against constitutional rights?',
    options: [
      'Excluding illegally obtained confessions or warrantless evidence deters custodial abuse and protects due process even if probative',
      'It forces acquittal whenever a police constable misspells a street name',
      'Indian Evidence law automatically excludes every physical exhibit found via illegal search regardless of reliability',
      'It eliminates appellate review in High Courts'
    ],
    explanation: 'While coerced confessions are strictly barred (Sec 25/26 Evidence Act / BSA), Indian courts historically weigh non-confessional physical evidence by relevance & fairness.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_10',
    topic: 'Data Protection & Technology Law',
    question:
      'Under India’s Digital Personal Data Protection (DPDP) Act, 2023 framework, what distinguishes a "Data Fiduciary" from a "Data Principal"?',
    options: [
      'The Data Fiduciary determines the purpose and means of processing personal data; the Data Principal is the individual to whom the data relates',
      'Data Principal is the government regulator; Data Fiduciary is the software developer',
      'Both terms refer interchangeably to cloud server providers',
      'Data Fiduciary owns copyright over public census numbers'
    ],
    explanation: 'DPDP mirrors controller/subject roles: Data Fiduciaries bear lawful consent, security, and purpose-limitation duties toward Data Principals.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  // Re-use 10 advanced Law items cleanly with distinct LLM focus or expand to 20: let's add 10 more concise LLM items so LLM hits 20 unique!
  {
    id: 'llm_11',
    topic: 'Jurisprudence & Legal Theory',
    question:
      'Ronald Dworkin’s critique of legal positivism argues that in "hard cases" lacking a clear statutory rule, judges rely on:',
    options: [
      'Underlying legal Principles and political morality embedded in institutional history rather than unfettered legislative discretion',
      'Arbitrary coin-toss heuristics',
      'Strict mechanical literalism ignoring constitutional purpose',
      'Economic wealth-maximization exclusively'
    ],
    explanation: 'Dworkin’s "Law as Integrity" insists judges interpret principles to provide the best moral and coherent fit with past legal practice.',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'llm_12',
    topic: 'Constitutional Law — Manifest Arbitrariness',
    question:
      'In Shayara Bano (2017) and Navtej Singh Johar (2018), Indian Supreme Court Article 14 review expanded beyond the old reasonable-classification test to strike down plenary legislation for:',
    options: [
      'Manifest Arbitrariness (enactments made capriciously, irrationally, or without an adequate determining principle)',
      'Failure to secure 100% unanimous Lok Sabha votes',
      'Drafting statutes longer than 50 sections',
      'Using English instead of Latin maxims'
    ],
    explanation: 'Manifest arbitrariness doctrine allows invalidating substantive legislation under Article 14 even without proving discriminatory comparison.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_13',
    topic: 'Environmental Law',
    question:
      'How does "Absolute Liability" established in M.C. Mehta v. Union of India (Oleum Gas Leak, 1986) differ from Rylands v. Fletcher’s Strict Liability?',
    options: [
      'Hazardous enterprises face absolute, non-delegable liability with NO Rylands exceptions (such as Act of God or third-party sabotage) and damages scaled to enterprise capacity',
      'It limits compensation strictly to ₹50,000 per victim',
      'It requires proving malicious intent by factory directors',
      'It applies only to non-commercial residential gardens'
    ],
    explanation: 'M.C. Mehta removed all traditional strict-liability defenses for inherently dangerous industrial activities in India.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_14',
    topic: 'Contract & Specific Relief',
    question:
      'Following the Specific Relief (Amendment) Act, 2018, how did Indian law shift the remedy of "Specific Performance" of contracts?',
    options: [
      'Specific performance became a general enforceable rule subject to statutory bars rather than an extraordinary discretionary exception secondary to damages',
      'Courts banned injunctions in infrastructure contracts permanently',
      'Only oral agreements qualify for specific performance',
      'Damages are now barred whenever breach occurs'
    ],
    explanation: 'The 2018 amendment strengthened contract enforceability and introduced substituted performance to curb opportunistic breaches.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_15',
    topic: 'International Trade Law (WTO)',
    question:
      'Under GATT/WTO rules, what does the "Most-Favoured-Nation (MFN)" obligation require of member states?',
    options: [
      'Any tariff advantage or trade concession granted to one WTO member must be accorded immediately and unconditionally to like products from all WTO members',
      'Granting exclusive zero tariffs to one political ally secretly',
      'Banning domestic subsidies for renewable energy',
      'Requiring identical retail prices in every member country'
    ],
    explanation: 'GATT Article I forbids bilateral trade discrimination outside recognized Customs Unions/FTAs (Article XXIV) or S&D preferences.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_16',
    topic: 'Statutory Interpretation',
    question:
      'Under the Mischief Rule (Heydon’s Case) of statutory interpretation, a court interprets ambiguous statutory language by:',
    options: [
      'Examining the prior common law, the defect/mischief legislation sought to cure, and adopting a construction that suppresses the mischief and advances the remedy',
      'Applying rigid dictionary meanings even when absurd results follow',
      'Referring disputes directly to the Prime Minister’s Office',
      'Treating legislative preamble as legally non-existent'
    ],
    explanation: 'Purposive/Mischief construction aligns judicial interpretation with legislative intent to remedy social or legal defects.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'llm_17',
    topic: 'Corporate Governance & Fiduciary Duty',
    question:
      'Under Section 166 of the Companies Act, 2013, a director’s statutory fiduciary duties explicitly require acting in good faith to promote corporate objects for the benefit of:',
    options: [
      'The company, its members as a whole, AND employees, community, and protection of the environment (enlightened shareholder / stakeholder approach)',
      'Controlling majority promoter family exclusively',
      'Short-term intraday algorithmic traders only',
      'Tax evasion intermediaries'
    ],
    explanation: 'Section 166(2) codifies stakeholder-inclusive fiduciary governance alongside duty of care, diligence, and avoiding conflicts of interest.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_18',
    topic: 'Labour & Industrial Jurisprudence',
    question:
      'In Bangalore Water Supply & Sewerage Board v. A. Rajappa (1978), what triple test defined an "Industry" under industrial dispute jurisprudence?',
    options: [
      'Systematic activity organized by cooperation between employer and employees for production/distribution of goods or services calculated to satisfy human wants',
      'Any private entity generating over ₹100 Crore annual export turnover',
      'Exclusively heavy steel and coal manufacturing factories',
      'Only profit-making listed corporations'
    ],
    explanation: 'Systematic employer-employee cooperation delivering goods/services broadly qualified even hospitals and universities absent sovereign immunity.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'llm_19',
    topic: 'Legal Research Methodology',
    question:
      'What distinguishes "Non-Doctrinal (Empirical / Socio-Legal)" legal research from traditional "Doctrinal" legal research?',
    options: [
      'Non-doctrinal research collects real-world field data (interviews, court docket outcomes, compliance surveys) to test how law actually functions in society',
      'Non-doctrinal research studies exclusively Supreme Court citations inside libraries',
      'Doctrinal research forbids reading statutes or case judgments',
      'Non-doctrinal research replaces statutory citations with poetry'
    ],
    explanation: 'Doctrinal analyzes internal legal texts ("law in books"); empirical/socio-legal evaluates social impact and institutional behavior ("law in action").',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'llm_20',
    topic: 'Criminal Justice & Constitutional Remedies',
    question:
      'Under Article 20(3) of the Constitution of India (Protection against Self-Incrimination), forcing an accused person to provide a handwriting specimen or DNA blood sample compared with forcing verbal confession of guilt is held to be:',
    options: [
      'Permissible for physical/forensic specimens (Kathi Kalu Oghad), whereas testimonial compulsion forcing incriminating personal knowledge violates Article 20(3)',
      'Unconstitutional for all fingerprints and forensic swabs',
      'Permissible to extract coerced confessions via police torture',
      'Applicable only in civil tax appeals'
    ],
    explanation: 'State of Bombay v. Kathi Kalu Oghad drew the distinction between unalterable physical identification material and compelled testimonial self-incrimination.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  }
];

/**
 * 7. PG MSW (Master of Social Work) — 20 PG-level Social Work MCQs
 */
export const PG_MSW_BANK: RawMCQ[] = [
  {
    id: 'msw_1',
    topic: 'Social Casework & Methods',
    question:
      'In Mary Richmond’s and Helen Harris Perlman’s problem-solving casework model, the "4 Ps" of Social Casework stand for:',
    options: [
      'Person, Problem, Place, and Process',
      'Policy, Profit, Politics, and Publicity',
      'Prevention, Punishment, Probation, and Parole',
      'Planning, Personnel, Payroll, and Performance'
    ],
    explanation: 'Perlman defined casework as a Person with a Problem coming to a Place (agency) where a professional offers help through a Process.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'msw_2',
    topic: 'Community Organization',
    question:
      'Jack Rothman’s three classical models of Community Organization differentiate Locality Development, Social Planning, and Social Action. Which best characterizes "Social Action"?',
    options: [
      'Mobilizing disadvantaged groups to challenge structural power imbalances and demand policy/institutional equity',
      'Hiring external data consultants to write hospital budgets silently',
      'Providing one-on-one grief counseling inside private clinics',
      'Running routine office clerical payroll'
    ],
    explanation: 'Social action organizes marginalized communities around collective advocacy and power redistribution.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'msw_3',
    topic: 'Social Welfare & Indian Policy',
    question:
      'Under India’s Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA, 2005), how many days of guaranteed wage employment in a financial year are legally provided to rural households volunteering unskilled manual work?',
    options: ['100 days per rural household', '30 days per individual', '365 days mandatory', '50 days'],
    explanation: 'MGNREGA establishes a statutory right-to-work guaranteeing 100 days of unskilled wage employment per rural household annually.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_4',
    topic: 'Social Work Ethics',
    question:
      'A domestic violence survivor asks a medical social worker NOT to share her shelter location with her estranged family who call pretending concern. Which principle governs?',
    options: [
      'Strict Confidentiality and Client Self-Determination / Safety unless imminent legal harm duty applies',
      'Immediate disclosure to all blood relatives',
      'Posting case notes on community noticeboards',
      'Refusing shelter support until family consents'
    ],
    explanation: 'Protecting survivor safety and confidential records is paramount in ethical social work practice.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_5',
    topic: 'Social Group Work',
    question:
      'In Tuckman’s stages of group development for therapeutic or youth self-help groups, conflict over roles and leadership typically emerges during which phase?',
    options: ['Storming', 'Forming', 'Adjourning', 'Pre-affiliation silence'],
    explanation: 'Groups move through Forming -> Storming (interpersonal friction/role negotiation) -> Norming -> Performing -> Adjourning.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'msw_6',
    topic: 'Research & Participatory Evaluation',
    question:
      'Why do community development practitioners use Participatory Rural Appraisal (PRA) tools like social mapping and seasonal calendars rather than top-down questionnaires alone?',
    options: [
      'PRA empowers local residents as co-analysts of their own vulnerabilities, resources, and seasonal livelihood shocks',
      'PRA removes all need for program budgeting',
      'PRA works only in urban stock exchanges',
      'Because villagers cannot answer verbal questions'
    ],
    explanation: 'Chambers’ PRA shifts power from external researchers to local community expertise.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'msw_7',
    topic: 'Child Protection & Juvenile Justice',
    question:
      'Under India’s Juvenile Justice (Care and Protection of Children) Act, 2015, a "Child in Need of Care and Protection" (CNCP) is produced before which statutory authority?',
    options: [
      'Child Welfare Committee (CWC)',
      'Juvenile Justice Board (JJB) — handles Children in Conflict with Law',
      'Industrial Labour Tribunal',
      'Consumer Forum'
    ],
    explanation: 'CWC handles rehabilitation and foster/shelter orders for CNCP; JJB adjudicates Children in Conflict with Law.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_8',
    topic: 'Medical & Psychiatric Social Work',
    question:
      'In Biopsychosocial assessment of a patient newly diagnosed with chronic tuberculosis and stigma-driven job loss, the social worker addresses:',
    options: [
      'Adherence counseling, family psychoeducation, DOTS linkage, and social protection/nutrition entitlements simultaneously',
      'Only prescribing anti-TB antibiotics unilaterally',
      'Ignoring housing and income collapse during hospital discharge',
      'Institutionalizing the patient permanently'
    ],
    explanation: 'Medical social work bridges clinical adherence with family support, stigma reduction, and welfare entitlements.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'msw_9',
    topic: 'NGO Management & CSR',
    question:
      'When evaluating a social enterprise NGO grant using a Logical Framework Analysis (LogFrame / Theory of Change), what distinguishes an "Outcome" from an "Output"?',
    options: [
      'Outputs are immediate deliverables (e.g., 500 adolescent girls trained); Outcomes are sustained behavioral/status changes (e.g., 80% delayed school dropout & improved anemia)',
      'Outputs measure long-term 20-year national GDP; Outcomes count office staplers',
      'Outputs and Inputs mean identical financial receipts',
      'Outcomes only measure grant cash spent'
    ],
    explanation: 'Input -> Activity -> Output (direct count) -> Outcome (measurable change in lives) -> Impact.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'msw_10',
    topic: 'Industrial Relations & Labour Welfare',
    question:
      'Under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal — POSH) Act, 2013, every employer with ____ or more workers must constitute an Internal Complaints Committee (ICC):',
    options: ['10 workers', '100 workers', '250 workers', '2 workers'],
    explanation: 'Section 4 of the POSH Act mandates an ICC at workplaces with 10 or more employees, chaired by a senior woman.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_11',
    topic: 'Human Rights & Social Legislation',
    question:
      'Under India’s Rights of Persons with Disabilities (RPWD) Act, 2016, what does "Reasonable Accommodation" legally obligate employers and institutions to provide?',
    options: [
      'Necessary, appropriate modifications and adjustments (not imposing disproportionate burden) ensuring persons with disabilities enjoy equal rights and access',
      'Separate segregated workplaces outside city limits',
      'Exempting disabled applicants from job skills interviews altogether',
      'Cash charity payouts instead of barrier-free ramps and assistive tech'
    ],
    explanation: 'RPWD 2016 shifts disability policy from charity to rights-based accessibility and workplace accommodation.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_12',
    topic: 'Social Research Statistics',
    question:
      'A welfare study compares average household income across three tribal districts (normal data). Which parametric statistical test checks whether mean incomes differ significantly across the 3 districts?',
    options: ['One-way ANOVA (F-test)', 'Simple Pie Chart inspection', 'Pearson Chi-Square test of counts only', 'Two-group paired t-test'],
    explanation: 'One-way ANOVA compares means across three or more independent groups.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'msw_13',
    topic: 'Counseling & Psychosocial Care',
    question:
      'In Carl Rogers’ Person-Centered counseling framework, which core attitude means accepting the client without judgment or conditional approval?',
    options: [
      'Unconditional Positive Regard',
      'Systematic Desensitization',
      'Operant Punishment',
      'Cognitive Catastrophizing'
    ],
    explanation: 'Empathy, Congruence (genuineness), and Unconditional Positive Regard form Rogers’ therapeutic triad.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'msw_14',
    topic: 'Disaster Social Work',
    question:
      'Immediately following a cyclone flood, what characterizes the transition from the "Relief" phase to the "Rehabilitation & Build Back Better" phase?',
    options: [
      'Moving from emergency food/shelter/triage to restoring resilient livelihoods, trauma care, school continuity, and flood-safe housing',
      'Closing all community kitchens after 24 hours without needs survey',
      'Distributing winter woolens indiscriminately in coastal summer',
      'Waiting for external audits before rescuing stranded elders'
    ],
    explanation: 'Build Back Better links immediate disaster relief to long-term resilient community infrastructure and livelihood recovery.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'msw_15',
    topic: 'Mental Health Act 2017',
    question:
      'Under India’s Mental Healthcare Act, 2017, what rights-based tool allows any adult to state in advance how they wish (or do not wish) to be cared for during future mental health incapacity?',
    options: [
      'Advance Directive (alongside appointing a Nominated Representative)',
      'Indefinite involuntary asylum detention warrant',
      'Criminal Section 309 IPC prosecution waiver',
      'Blanket power of attorney over property sales'
    ],
    explanation: 'Sections 5 and 14 establish Advance Directives and Nominated Representatives protecting patient autonomy.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_16',
    topic: 'Gender & Development',
    question:
      'In Caroline Moser’s gender planning framework, how do "Practical Gender Needs" differ from "Strategic Gender Interests"?',
    options: [
      'Practical needs address immediate daily survival (clean water, clinics); Strategic interests challenge unequal legal, property, and decision-making structures',
      'Strategic interests cover only cooking fuel; Practical needs mean constitutional amendments',
      'Both mean identical micro-loan interest subsidies',
      'Practical needs apply only to urban corporate boards'
    ],
    explanation: 'Lasting empowerment pairs practical relief (time/health burden) with strategic structural shifts (land rights, education, leadership).',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'msw_17',
    topic: 'Social Policy & Health Systems',
    question:
      'In community nutrition interventions under ICDS / POSHAN Abhiyaan, why is the "First 1,000 Days" (conception to age 2) prioritized?',
    options: [
      'Irreversible brain architecture, physical growth, and stunting prevention occur predominantly in this critical window',
      'Children consume adult calorie levels at 3 months old',
      'School textbooks start at age 1',
      'Because maternal nutrition has zero link to birth weight'
    ],
    explanation: 'Preventing maternal anemia and early childhood malnutrition during the first 1,000 days breaks intergenerational stunting.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'msw_18',
    topic: 'Gerontological Social Work',
    question:
      'Under India’s Maintenance and Welfare of Parents and Senior Citizens Act, 2007, senior citizens unable to maintain themselves can seek speedy maintenance orders from:',
    options: [
      'Maintenance Tribunals presided over by Sub-Divisional Officers without expensive protracted civil litigation',
      'High Court Constitutional Benches only',
      'Registrar of Companies (ROC)',
      'Reserve Bank Ombudsman'
    ],
    explanation: 'The 2007 Act establishes accessible quasi-judicial Maintenance Tribunals and old-age care protection.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'msw_19',
    topic: 'Qualitative Research Rigor',
    question:
      'In qualitative field studies with migrant workers, using interviews, focus group discussions, and agency attendance records together to validate findings is called:',
    options: ['Triangulation', 'Multicollinearity', 'Attrition Bias', 'Snowball Contamination'],
    explanation: 'Methodological/data triangulation cross-checks credibility across multiple independent sources and methods.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'msw_20',
    topic: 'Human Resource & Welfare Compliance',
    question:
      'Under the Factories Act / Occupational Safety, Health & Working Conditions Code, a statutory full-time Labour Welfare Officer is mandatory when a factory ordinarily employs:',
    options: ['500 or more workers (or notified state threshold)', '5 workers', '20 workers', '10,000 workers minimum'],
    explanation: 'Section 49 of the Factories Act mandates Welfare Officers in factories employing ≥500 workers.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  }
];

/**
 * 8. PG M.Ed (Master of Education) — 20 PG-level Pedagogy & Research MCQs
 */
export const PG_MED_BANK: RawMCQ[] = [
  {
    id: 'med_ed_1',
    topic: 'Educational Psychology',
    question:
      'In Lev Vygotsky’s sociocultural theory, what defines the "Zone of Proximal Development (ZPD)"?',
    options: [
      'The gap between what a learner can achieve independently and what they can accomplish with structured guidance/scaffolding from a more knowledgeable other',
      'Fixed biological IQ ceiling immutable after age 6',
      'Passive rote memorization of textbook glossaries without feedback',
      'Chronological age minus mental age divided by 100'
    ],
    explanation: 'Vygotsky highlighted instructional scaffolding inside the ZPD as the driver of cognitive growth.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_2',
    topic: 'Curriculum & Bloom’s Taxonomy',
    question:
      'In Anderson & Krathwohl’s Revised Bloom’s Taxonomy, which cognitive order represents the HIGHEST level of learner agency?',
    options: [
      'Creating (designing, synthesizing original frameworks/artifacts)',
      'Understanding (paraphrasing textbook definitions)',
      'Applying (plugging numbers into given formulas)',
      'Remembering (recalling historical dates)'
    ],
    explanation: 'Revised cognitive hierarchy ascends: Remember -> Understand -> Apply -> Analyze -> Evaluate -> Create.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_3',
    topic: 'Educational Assessment & Psychometrics',
    question:
      'A high-stakes university exam gives wildly inconsistent scores when re-graded by two trained examiners, even though test questions align with the syllabus. Which psychometric property is failing?',
    options: [
      'Inter-rater Reliability (consistency of scoring across evaluators)',
      'Content Validity',
      'Predictive Criterion Validity',
      'Sampling Randomization'
    ],
    explanation: 'Low inter-rater agreement undermines reliability; analytic rubrics and blind moderation raise scorer consistency.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_ed_4',
    topic: 'NEP 2020 & Higher Ed Policy',
    question:
      'India’s National Education Policy (NEP 2020) replaces the legacy 10+2 school structure with which curricular & pedagogical progression?',
    options: [
      '5 + 3 + 3 + 4 (Foundational, Preparatory, Middle, Secondary stages starting age 3)',
      '8 + 4 + 3',
      '6 + 6 + 2',
      '4 + 4 + 4 + 4'
    ],
    explanation: 'NEP 2020 integrates Early Childhood Care & Education (ages 3–8) in the 5-year Foundational stage.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'med_ed_5',
    topic: 'Inclusive Education (UDL)',
    question:
      'How does "Universal Design for Learning (UDL)" optimize classrooms for diverse learners including students with dyslexia, ADHD, or sensory impairments?',
    options: [
      'By designing multiple flexible means of Representation, Action/Expression, and Engagement upfront rather than retrofitting single accommodations later',
      'By placing all neurodiverse learners in separate buildings permanently',
      'By lowering passing expectations for everyone',
      'By banning visual diagrams and audio transcripts'
    ],
    explanation: 'UDL removes systemic barriers proactively for all learners simultaneously.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'med_ed_6',
    topic: 'Educational Research Methodology',
    question:
      'A researcher tests a new inquiry-based science method in Two Existing Grade-9 Sections (cannot randomly assign individual students) using Pre-test and Post-test comparison. This design is:',
    options: [
      'Quasi-Experimental Non-Equivalent Control Group Design',
      'True Solomon Four-Group Randomized Design',
      'Pure Historical Archive Analysis',
      'Single-Subject Case Diary'
    ],
    explanation: 'Intact existing classes without individual random assignment represent a quasi-experimental design requiring baseline covariate control.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_ed_7',
    topic: 'Formative vs Summative Assessment',
    question:
      'Which classroom practice exemplifies "Assessment AS Learning" (metacognitive self-regulation) rather than "Assessment OF Learning"?',
    options: [
      'Students using analytic rubrics to self-diagnose draft errors, reflect on gaps, and revise before final submission',
      'Ranking students silently after year-end board exams',
      'Entering final semester GPAs into registrar transcripts',
      'Conducting unannounced pop quizzes solely for punishment'
    ],
    explanation: 'Assessment AS learning develops students’ own metacognitive monitoring and revision habits.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_8',
    topic: 'Philosophy of Education',
    question:
      'John Dewey’s Pragmatism / Progressivism in education emphasizes:',
    options: [
      'Learning through active experiential problem-solving and democratic inquiry connected to real community life',
      'Silent memorization of unexamined dogma as the sole method',
      'Isolating schools completely from civic experience',
      'Eliminating science laboratories in favor of lecture dictation'
    ],
    explanation: 'Dewey viewed schools as miniature democratic laboratories where students construct knowledge via reflective experience.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_9',
    topic: 'Item Analysis & Testing',
    question:
      'In classical test item analysis, an MCQ item has Facility/Difficulty Index p = 0.85 and Discrimination Index D = −0.15 (more low scorers got it right than top scorers). What should the faculty review board do?',
    options: [
      'Reject or revise the item immediately, as negative discrimination signals misleading wording or miskeyed distractor traps',
      'Keep the item as an ideal high-rigor discriminator',
      'Double its weight to 10 marks',
      'Lower passing cutoff to 10%'
    ],
    explanation: 'Healthy items exhibit positive discrimination (D ≥ +0.20); negative D indicates flawed construction confusing knowledgeable students.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_ed_10',
    topic: 'Educational Technology (TPACK)',
    question:
      'In Mishra & Koehler’s TPACK framework, effective EdTech integration occurs at the intersection of:',
    options: [
      'Technological Knowledge, Pedagogical Knowledge, and Content Knowledge',
      'Hardware procurement cost, bandwidth speed, and projector brightness alone',
      'Student attendance apps and biometric gates only',
      'Gamified animations unrelated to learning objectives'
    ],
    explanation: 'TPACK emphasizes aligning specific subject concepts with appropriate teaching methods and digital affordances.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'med_ed_11',
    topic: 'Teacher Education & Action Research',
    question:
      'How does Classroom Action Research conducted by a teacher differ from large-scale formal academic research?',
    options: [
      'Action research follows iterative Plan–Act–Observe–Reflect cycles to solve an immediate local classroom practice problem rather than broad statistical generalization',
      'Action research requires multi-country census data',
      'Action research prohibits collecting student work samples',
      'It takes minimum 10 years before altering teaching practice'
    ],
    explanation: 'Kurt Lewin’s & Kemmis’ action research empowers practitioners as reflective inquirers improving their immediate teaching.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_ed_12',
    topic: 'Cognitive Load Theory',
    question:
      'John Sweller’s Cognitive Load Theory advises instructional designers to minimize "Extraneous Cognitive Load" by:',
    options: [
      'Eliminating cluttered split-attention slides and decorative animations so working memory focuses on essential schema construction',
      'Crowding 12 fonts and unrelated background music onto complex physics slides',
      'Presenting novice learners with unsolved ambiguous problems lacking worked examples',
      'Doubling lecture speed per minute'
    ],
    explanation: 'Reducing extraneous split-attention frees working memory capacity for germane schema learning.',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_13',
    topic: 'Guidance & Counseling in Schools',
    question:
      'A high-achieving Grade 11 student reports severe exam panic despite thorough preparation. Which non-directive counseling strategy fits first?',
    options: [
      'Active empathetic listening, normalizing anxiety, cognitive reframing of catastrophic thoughts, and simulated timed practice',
      'Scolding the student publicly in assembly',
      'Recommending dropping out immediately',
      'Replacing all exams with astrology charts'
    ],
    explanation: 'Supportive cognitive-behavioral study skills and desensitization build self-efficacy and lower test anxiety.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_14',
    topic: 'Norm-Referenced vs Criterion-Referenced Testing',
    question:
      'Which distinction accurately separates Criterion-Referenced Tests from Norm-Referenced Tests?',
    options: [
      'Criterion-referenced measures mastery against fixed competency standards (e.g., driving license / clinical OSPE); Norm-referenced ranks test-takers against peer percentiles',
      'Criterion-referenced tests rank only the top 5% regardless of actual skill',
      'Norm-referenced tests have no comparative percentiles',
      'Both always grade strictly on a bell curve'
    ],
    explanation: 'Competency-based education prioritizes criterion-referenced mastery benchmarks over competitive peer ranking.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_ed_15',
    topic: 'Educational Leadership & NAAC/NIRF Quality',
    question:
      'In Higher Education Outcome-Based Education (OBE), mapping Program Outcomes (POs) against Course Outcomes (COs) ensures:',
    options: [
      'Every syllabus module, pedagogy, and exam question traces constructively to verifiable graduate competencies',
      'Students memorize identical textbooks nationally without labs',
      'Only attendance registers determine final degree classification',
      'Faculty skip curriculum revision for 25 years'
    ],
    explanation: 'Constructive alignment (Biggs) binds COs, learning activities, and assessment rubrics tightly to POs.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'med_ed_16',
    topic: 'Educational Statistics',
    question:
      'A skewed distribution of standardized test scores exhibits a long tail toward high outliers (Positive Skew). Which ordering of central tendency typically holds?',
    options: ['Mode < Median < Mean', 'Mean < Median < Mode', 'Mean = Median = Mode', 'Mode > Mean > Median'],
    explanation: 'High extreme outliers pull the arithmetic Mean upward past Median and Mode.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_ed_17',
    topic: 'Sociology of Education',
    question:
      'Pierre Bourdieu’s concept of "Cultural Capital" explains educational inequality by showing how schools often reward:',
    options: [
      'Middle/upper-class linguistic styles, reading habits, and institutional familiarity mistakenly treated as pure innate merit',
      'Physical factory strength only',
      'Uniform public bus routes',
      'Equal funding per district automatically'
    ],
    explanation: 'Recognizing cultural capital pushes educators to teach implicit academic conventions explicitly to first-generation learners.',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_18',
    topic: 'Right to Education (RTE Act 2009)',
    question:
      'Under India’s RTE Act, 2009 (implementing Article 21A), private unaided non-minority schools must reserve what minimum percentage of entry-level seats for economically weaker & disadvantaged children?',
    options: ['25%', '10%', '50%', '5%'],
    explanation: 'Section 12(1)(c) mandates 25% neighbourhood EWS/disadvantaged inclusion reimbursed per state per-child norms.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'med_ed_19',
    topic: 'Constructivist Pedagogy',
    question:
      'In the BSCS 5E Instructional Model for inquiry classrooms, what is the proper sequence?',
    options: [
      'Engage -> Explore -> Explain -> Elaborate -> Evaluate',
      'Evaluate -> Memorize -> Dictate -> Test -> Forget',
      'Explain -> Lecture -> Grade -> Skip Exploration -> Close',
      'Examine -> Copy -> Repeat -> Recite -> Punish'
    ],
    explanation: '5E sparks curiosity first (Engage), builds hands-on evidence (Explore) before formalizing terminology (Explain/Elaborate/Evaluate).',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'med_ed_20',
    topic: 'Academic Integrity & Ethics',
    question:
      'Why does self-plagiarism (republishing one’s own previously published research chapter verbatim as a brand-new journal study without citation) breach academic ethics?',
    options: [
      'It misleads editors, distorts citation/novelty records, and inflates research output fraudulently',
      'Authors own unlimited perpetual duplicate journal rights',
      'Because software cannot store two PDFs with similar titles',
      'Only if co-authors live in different time zones'
    ],
    explanation: 'Redundant publication corrupts literature meta-analyses and violates editorial originality declarations.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  }
];

/**
 * 9. PG M.Arch (Master of Architecture & Urban Design) — 20 PG-level Architecture MCQs
 */
export const PG_MARCH_BANK: RawMCQ[] = [
  {
    id: 'march_1',
    topic: 'Passive Solar & Climate Design',
    question:
      'In a hot-dry composite Indian climate (e.g., Jaipur / Jodhpur), why do traditional havelis use thick high-thermal-mass stone/brick walls combined with shaded inward courtyards?',
    options: [
      'Thermal flywheel lag absorbs daytime solar heat slowly and flushes cool night air through stack-effect courtyards',
      '100% single-pane west-facing glass facades trap maximum afternoon radiation',
      'Lightweight metal roofs double daytime indoor radiation instantly',
      'High-humidity vapor condensation heats basements'
    ],
    explanation: 'High thermal mass dampens diurnal temperature swings (thermal decrement & time lag), ideal in hot-arid climates.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_2',
    topic: 'Structural Systems & Seismic Design',
    question:
      'Under IS 1893 seismic design principles in India, why are "Soft-Storey" ground floors (open stilt parking without infill shear walls beneath stiff upper residential floors) dangerous during earthquakes?',
    options: [
      'Sudden stiffness discontinuity concentrates inelastic lateral drift and hinge formation onto slender ground columns, triggering pancake collapse',
      'Upper concrete slabs float weightlessly during tremors',
      'Open stilts increase lateral seismic damping tenfold',
      'Rainwater leaks dissolve steel rebars instantly'
    ],
    explanation: 'Shear walls, braced frames, or ductile reinforced columns must prevent soft-storey drift concentration.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_3',
    topic: 'Urban Design & TOD',
    question:
      'What core principle governs Transit-Oriented Development (TOD) in modern Indian metro master plans?',
    options: [
      'High-density, mixed-use, walkable neighborhoods centered within 500–800 m of high-capacity mass transit stations to cut private car dependency',
      'Low-density single-family sprawl 30 km from bus corridors',
      'Surround every metro station with multi-hectare surface car parks',
      'Banning retail ground-floor frontages along pedestrian avenues'
    ],
    explanation: 'TOD pairs compact FSI/FAR zoning and last-mile pedestrian/cycling networks directly with rail/BRT nodes.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'march_4',
    topic: 'Building Energy & ECBC / GRIHA',
    question:
      'What does a lower Solar Heat Gain Coefficient (SHGC = 0.25 vs 0.80) of double-glazed Low-E facade glass achieve in warm tropical office towers?',
    options: [
      'Blocks far more solar infrared heat gain while admitting daylight, sharply cutting HVAC chiller cooling load',
      'Doubles indoor glare and solar heating',
      'Reduces structural wind uplift resistance',
      'Eliminates fire-rated stairwell pressurization'
    ],
    explanation: 'Low SHGC glazing rejects solar thermal radiation while preserving Visible Light Transmittance (VLT).',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_5',
    topic: 'Urban Planning Metrics (FSI / FAR)',
    question:
      'A 2,000 m² urban plot has permissible FSI (Floor Space Index / FAR) of 2.5 and maximum Ground Coverage of 40%. If the architect builds full 40% footprint on every floor, how many uniform floors can be constructed?',
    options: ['6.25 floors (e.g., 6 full floors + partial setback floor)', '2.5 floors', '10 floors', '4 floors'],
    explanation: 'Max built-up area = 2,000 × 2.5 = 5,000 m². Floor plate at 40% coverage = 800 m². Floors = 5,000 / 800 = 6.25.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'march_6',
    topic: 'Acoustic Architecture',
    question:
      'In designing a 600-seat auditorium, overly long Reverberation Time (RT60 > 2.2 seconds) degrades spoken lecture intelligibility. Which intervention lowers RT60 effectively?',
    options: [
      'Adding porous broadband acoustic wall absorbers/baffles and upholstered seating to raise total sound absorption (Sabine formula)',
      'Polishing all walls and ceilings with bare marble slabs',
      'Increasing ceiling dome radius focus directly at center rows',
      'Removing rear wall diffusers completely'
    ],
    explanation: 'By Sabine’s equation RT60 = 0.161 V / A, increasing total surface absorption A lowers reverberation time to ~0.9–1.1s for speech.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_7',
    topic: 'BIM & Computational Design',
    question:
      'Why does Level of Development LOD 350 / Clash Detection in Building Information Modeling (BIM) reduce construction change-orders dramatically compared to 2D CAD?',
    options: [
      'It coordinates structural beams, HVAC ducts, and MEP plumbing geometrically in 3D with interface rules prior to site pouring',
      'It eliminates reinforced concrete curing times',
      'It replaces structural engineers with aesthetic renders only',
      'It prevents municipal fire NOC inspections'
    ],
    explanation: 'Federated BIM models catch spatial MEP-structural collisions digitally before concrete and ductwork reach site.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'march_8',
    topic: 'Architectural Conservation',
    question:
      'Under the Venice Charter (1964) and ICOMOS heritage conservation ethics, when missing stone moldings must be supplemented on a Grade-I monument, what rule applies?',
    options: [
      'Reversibility and subtle visual distinguishability using compatible traditional materials so modern additions do not falsify historical evidence',
      'Covering the entire sandstone temple in waterproof acrylic paint',
      'Rebuilding ruins purely from speculative fantasy',
      'Using incompatible rigid Portland cement mortar over porous lime heritage stone'
    ],
    explanation: 'Minimum intervention, breathable lime compatibility, and honest documentation preserve authenticity.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'march_9',
    topic: 'Fire & Life Safety (NBC India)',
    question:
      'Under India’s National Building Code (NBC Part 4), why must high-rise escape staircases remain smoke-protected via pressurized lobbies or external open-air cut-outs?',
    options: [
      'To keep vertical egress routes breathable and passable during occupant evacuation and firefighter ascent',
      'To accelerate stack-effect chimney spread of flames upward',
      'To save exterior wall paint costs',
      'To combine passenger lifts with garbage chutes'
    ],
    explanation: 'Smoke inhalation is the leading fire fatality cause; positive-pressure fire towers secure safe vertical egress.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'march_10',
    topic: 'Hydrology & Sustainable Landscape',
    question:
      'How do "Bioswales" and "Permeable Pavements" mitigate Urban Heat Island and monsoon flash flooding in dense campuses?',
    options: [
      'They slow stormwater runoff velocity, filter pollutants through vegetated soil, recharge groundwater aquifers, and raise evapotranspiration cooling',
      'They funnel all roof rainwater straight into untreated municipal sewage mains',
      'They seal 100% of soil beneath dark asphalt',
      'They replace structural building foundations'
    ],
    explanation: 'Sponge-city / Low-Impact Development (LID) landscapes absorb storm surges locally while cooling microclimates.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  // Add 10 concise items to bring PG_MARCH_BANK to 20
  {
    id: 'march_11',
    topic: 'Daylighting & Orientation',
    question:
      'In India (Northern Hemisphere), which orientation provides the most uniform glare-free natural daylight for studio classrooms or museum galleries while minimizing direct solar heat?',
    options: ['North-facing glazing / Northlight sawtooth roofs', 'Unshaded West facade glass', 'South-West low-angle glass', 'Horizontal unshaded skylights'],
    explanation: 'North light stays diffuse throughout the day in tropical/subtropical northern latitudes without harsh low-angle sun.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'march_12',
    topic: 'Universal Accessibility (Harmonised Guidelines)',
    question:
      'Under India’s Harmonised Guidelines & Standards for Universal Accessibility (2021), what is the preferred maximum gentle slope gradient for wheelchair ramps with proper landings?',
    options: ['1 : 12 (or gentler 1 : 15 / 1 : 20 where space permits)', '1 : 3', '1 : 5', '45 degrees'],
    explanation: 'A 1:12 gradient with level landings every 9m enables safe independent manual wheelchair navigation.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'march_13',
    topic: 'Long-Span Structural Forms',
    question:
      'Why can thin concrete shells (hyperbolic paraboloids) or geodesic domes span large column-free airport/exhibition halls with minimal material thickness?',
    options: [
      'Double curvature transfers loads primarily through in-plane membrane tension/compression rather than heavy bending moments',
      'They rely on massive 3-meter deep solid timber beams',
      'Concrete becomes lighter than helium in curved forms',
      'They eliminate foundation footings completely'
    ],
    explanation: 'Form-active and surface-active structural geometry utilizes axial membrane efficiency over flexural bulk.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_14',
    topic: 'Embodied Carbon & Materials',
    question:
      'To decarbonize a building’s Life-Cycle Assessment (LCA) upfront "A1–A3 Embodied Carbon," which specification delivers immediate reduction?',
    options: [
      'Substituting clinker-heavy OPC concrete with fly-ash/slag blended Portland Pozzolana Cement (PPC), low-carbon bricks/CSEB, and recycled structural steel',
      'Importing Italian marble cladding by air freight',
      'Doubling basement car-park depth in high-grade concrete',
      'Using triple aluminum curtain walls on solid brick walls'
    ],
    explanation: 'Cement and primary steel dominate embodied CO₂; supplementary cementitious blends and circular materials slash A1–A3 emissions.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_15',
    topic: 'Urban Theory & Public Space',
    question:
      'Jane Jacobs’ critique of modernist single-use superblocks emphasized "Eyes on the Street." What urban design feature fosters this natural safety?',
    options: [
      'Fine-grained mixed uses (shops + housing), active transparent ground facades, short walkable blocks, and steady pedestrian activity day and night',
      'Blank 3-meter concrete compound walls bordering dead expressways',
      'Underground isolated concrete pedestrian tunnels',
      'Single-use gated office parks empty after 6 PM'
    ],
    explanation: 'Active street edges and mixed-use timetables create informal social surveillance and vibrant civic life.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'march_16',
    topic: 'HVAC & Thermal Comfort',
    question:
      'Under the Adaptive Thermal Comfort model (IMAC / ASHRAE 55) used in naturally ventilated / mixed-mode Indian buildings, comfortable indoor operative temperature rises slightly when:',
    options: [
      'Prevailing outdoor running-mean temperature rises and occupants have adaptive controls (ceiling fans, operable windows, lighter attire)',
      'Windows are hermetically bolted shut forever',
      'Relative humidity reaches 100% with zero air movement',
      'Occupants sit in airtight glass atriums without airflow'
    ],
    explanation: 'Elevated air speed via ceiling fans and occupant window control widens comfort bands dramatically with far lower energy use.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'march_17',
    topic: 'Project Contracts & Tender Law',
    question:
      'Under standard Indian architectural practice & COA (Council of Architecture) norms, what differentiates a Design-Build (EPC) lump-sum contract from a Traditional Design-Bid-Build contract?',
    options: [
      'In Design-Build/EPC, a single entity holds unified responsibility for both detailed engineering design and construction delivery at a fixed price/schedule',
      'Design-Build prevents owners from stating functional performance criteria',
      'Traditional Design-Bid-Build uses no architectural drawings before bidding',
      'EPC contractors never require structural safety liability'
    ],
    explanation: 'EPC compresses schedule via single-point accountability, whereas traditional D-B-B retains independent architect advocacy.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'march_18',
    topic: 'Vernacular & Regional Resilience',
    question:
      'Assam-type traditional housing in Northeast India (Zone V seismic belt) survives major earthquakes better than unreinforced rigid brick masonry primarily because:',
    options: [
      'Lightweight timber/bamboo frames with ikra reed panels flex elastically and keep inertial seismic mass very low',
      'Timber frames weigh 5× more than reinforced concrete',
      'Heavy stone domes sit atop unbraced stilts',
      'Steel bolts are strictly omitted'
    ],
    explanation: 'Seismic force F = m·a scales with mass; lightweight ductile timber-ikra walls minimize inertial forces.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'march_19',
    topic: 'GIS & Urban Spatial Analysis',
    question:
      'When mapping urban flood vulnerability across a watershed using GIS multi-criteria overlay, which layer combination most accurately flags high-risk wards?',
    options: [
      'Low-lying DEM topographic depressions + impervious built-up density + proximity to blocked natural drainage nalas + historical rainfall intensity',
      'Number of cinema halls per pin code alone',
      'Streetlamp paint colors',
      'Average rooftop solar panel wattage'
    ],
    explanation: 'Topography (flow accumulation), soil/imperviousness, drainage bottleneck proximity, and rainfall jointly define flood hazard.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'march_20',
    topic: 'Net-Zero Water Campus',
    question:
      'To make an institutional hostel campus Net-Zero Water, which closed-loop cascade fits best?',
    options: [
      'Low-flow fixtures + rooftop rainwater harvesting/recharge + decentralized DEWATS/STP recycling grey/blackwater for flushing and landscaping',
      'Pumping deep borewells indefinitely without recharge',
      'Using potable drinking water to wash roads daily',
      'Discharging untreated greywater directly into rivers'
    ],
    explanation: 'Demand reduction, rainwater capture, and treated wastewater reuse cut freshwater draw by >60–75%.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  }
];
