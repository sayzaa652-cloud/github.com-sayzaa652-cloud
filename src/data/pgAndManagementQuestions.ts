import { RawMCQ } from './degreeDiplomaQuestionsPart1';

/**
 * MBA / Postgraduate Management Question Bank (24 applied, numerical & case-scenario MCQs)
 * Covers: Finance, Accounting, Marketing, HRM, Business Management, Entrepreneurship,
 * Business Economics, Business Analytics, Business Strategy, Operations Management.
 */
export const MBA_MANAGEMENT_BANK: RawMCQ[] = [
  {
    id: 'mba_fin_1',
    topic: 'Corporate Finance',
    question:
      'A firm has Equity = ₹60 Cr (cost of equity 14%) and Debt = ₹40 Cr (pre-tax cost 10%, corporate tax rate 25%). What is its Weighted Average Cost of Capital (WACC)?',
    options: ['11.40%', '12.40%', '10.60%', '12.00%'],
    explanation:
      'After-tax cost of debt = 10% × (1 − 0.25) = 7.5%. WACC = (0.6 × 14%) + (0.4 × 7.5%) = 8.4% + 3.0% = 11.40%.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_fin_2',
    topic: 'Corporate Finance',
    question:
      'Two mutually exclusive projects A and B have equal lives. Project A has IRR = 22% and NPV = ₹18 Lakhs; Project B has IRR = 17% and NPV = ₹26 Lakhs at the firm’s WACC. Which should management select?',
    options: [
      'Project B, because NPV directly measures absolute shareholder wealth created above WACC',
      'Project A, because higher percentage IRR always maximizes total rupee wealth',
      'Neither project, because NPV and IRR conflict indicates negative cash flows',
      'Average the two IRRs before discounting by payback period'
    ],
    explanation:
      'When evaluating mutually exclusive projects with scale differences, NPV is superior because it measures net rupee value added above the cost of capital.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_acc_1',
    topic: 'Managerial Accounting',
    question:
      'A company sells a software license for ₹2,40,000 covering 24 months starting January 1, collecting the full cash upfront. Under accrual accounting (Ind AS 115 / IFRS 15), how much revenue is recognized in Year 1?',
    options: [
      '₹1,20,000 (and ₹1,20,000 recorded as Unearned / Deferred Revenue liability)',
      '₹2,40,000 immediately on cash receipt',
      '₹0 until Month 24 ends',
      '₹2,40,000 under Non-Operating Gains'
    ],
    explanation:
      'Revenue is recognized over the performance obligation period: 12/24 × ₹2,40,000 = ₹1,20,000 earned in Year 1; the rest stays deferred liability.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_acc_2',
    topic: 'Managerial Accounting',
    question:
      'From a Statement of Cash Flows, Net Profit = ₹50L, Depreciation = ₹12L, Trade Receivables increased by ₹8L, and Trade Payables increased by ₹5L. What is Cash Flow from Operating Activities (CFO)?',
    options: ['₹59 Lakhs', '₹65 Lakhs', '₹49 Lakhs', '₹35 Lakhs'],
    explanation:
      'CFO = Net Profit (50) + Non-cash Depreciation (12) − Increase in Receivables (8) + Increase in Payables (5) = ₹59 Lakhs.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_mkt_1',
    topic: 'Marketing Strategy',
    question:
      'A D2C subscription brand spends ₹4,50,000 on paid ads to acquire 300 new subscribers. Average monthly contribution margin per subscriber is ₹500 and average retention is 8 months. What is the LTV : CAC ratio?',
    options: ['2.67 : 1', '1.50 : 1', '4.00 : 1', '0.38 : 1'],
    explanation:
      'CAC = 4,50,000 / 300 = ₹1,500. LTV = 500 × 8 = ₹4,000. LTV : CAC = 4,000 / 1,500 = 2.67 : 1.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_mkt_2',
    topic: 'Marketing Strategy',
    question:
      'Why does launching a low-priced variant under the same premium luxury master brand risk "brand dilution" rather than pure market expansion?',
    options: [
      'It erodes perceived exclusivity and prestige equity among core high-margin luxury buyers',
      'It eliminates variable manufacturing costs completely',
      'It prevents competitors from entering mid-tier segments legally',
      'It turns fixed marketing budgets into working capital liabilities'
    ],
    explanation:
      'Downward line extensions under an identical luxury brand name often weaken status signaling and induce existing customers to switch.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_hr_1',
    topic: 'Human Resource Management',
    question:
      'In a sales organization, top performers leave within 10 months despite competitive base salaries. Exit interviews cite unclear targets and biased manager ratings. Which HR intervention addresses the root cause?',
    options: [
      'Redesigning performance management with objective KPIs, calibrated appraisals, and structured manager coaching',
      'Increasing notice period to 180 days without changing appraisals',
      'Eliminating all quarterly performance reviews permanently',
      'Replacing fixed pay with random spot bonuses only'
    ],
    explanation: 'Procedural and distributive justice in appraisals plus role clarity directly reduce regrettable attrition.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_hr_2',
    topic: 'Human Resource Management',
    question:
      'Which compensation structure best aligns a regional business head’s incentives with long-term sustainable firm value rather than short-term quarterly discounting?',
    options: [
      'Balanced scorecard tying variable bonus to multi-year profit margins, customer retention, and deferred equity/ESOPs',
      '100% commission strictly on gross top-line revenue booked on quarter-end days',
      'Pure seniority-based fixed increments independent of unit performance',
      'Unannounced discretionary cash payouts without documented criteria'
    ],
    explanation:
      'Deferring equity and rewarding margin + retention mitigates agency risk and channel-stuffing short-termism.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_mgmt_1',
    topic: 'Business Management',
    question:
      'In Mintzberg’s Organizational Configurations, a global audit & law partnership whose core output relies on standardized certified expertise held by autonomous practitioners represents:',
    options: [
      'Professional Bureaucracy',
      'Simple Entrepreneurial Structure',
      'Machine Bureaucracy',
      'Divisionalized Conglomerate'
    ],
    explanation:
      'Professional bureaucracies rely on standardization of skills held by highly trained professionals (hospitals, universities, audit/law firms).',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mba_mgmt_2',
    topic: 'Business Management',
    question:
      'A matrix organizational structure (reporting to both a Functional VP and a Product Lead) provides cross-functional agility but most frequently introduces which management challenge?',
    options: [
      'Role ambiguity, dual-boss priority conflicts, and slower consensus decision-making',
      'Total elimination of specialist functional departments',
      'Inability to staff project teams across departments',
      'Mandatory duplication of factory machinery'
    ],
    explanation:
      'Violating unity of command creates competing demands unless escalation paths and RACI ownership are clearly defined.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_ent_1',
    topic: 'Entrepreneurship',
    question:
      'A SaaS startup raises ₹5 Crore at a ₹20 Crore pre-money valuation. What equity percentage does the new investor hold immediately post-money (ignoring option pool expansion)?',
    options: ['20.0%', '25.0%', '16.7%', '33.3%'],
    explanation: 'Post-money valuation = 20 + 5 = ₹25 Cr. Investor ownership = 5 / 25 = 20.0%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_ent_2',
    topic: 'Entrepreneurship',
    question:
      'In lean venture building, when should an entrepreneur execute a "customer-segment pivot" rather than minor UI tweaks?',
    options: [
      'When validated learning shows the built value proposition solves an urgent pain for a different buyer group than originally targeted',
      'Every Friday regardless of customer retention data',
      'Whenever investor pitch deck colors fail to match trends',
      'Before interviewing a single prospective user'
    ],
    explanation:
      'A pivot alters one foundational Business Model Canvas hypothesis based on empirical market evidence.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_eco_1',
    topic: 'Business Economics',
    question:
      'A monopoly software vendor faces inverse demand P = 120 − 2Q and constant marginal cost MC = 20. At what output Q does it maximize profit?',
    options: ['25 units', '50 units', '40 units', '20 units'],
    explanation:
      'TR = 120Q − 2Q², so MR = 120 − 4Q. Setting MR = MC gives 120 − 4Q = 20 => 4Q = 100 => Q = 25 units.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_eco_2',
    topic: 'Business Economics',
    question:
      'If price elasticity of demand for an airline’s business-class route is −0.6 (inelastic), what happens to total ticket revenue if the airline increases fares by 10%?',
    options: [
      'Total revenue rises because the percentage drop in tickets sold (6%) is smaller than the 10% price increase',
      'Total revenue drops by 60%',
      'Total revenue remains unchanged because elasticity is negative',
      'Demand immediately falls to zero'
    ],
    explanation:
      'With |Ed| = 0.6 < 1, a 10% price hike causes only a ~6% volume decline, raising net total revenue.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_ana_1',
    topic: 'Business Analytics',
    question:
      'A churn prediction model has 94% overall accuracy on a dataset where only 3% of customers actually churn. Why might deploying this model blindly fail the retention team?',
    options: [
      'Accuracy paradox: predicting "no churn" for everyone achieves 97% accuracy while catching zero actual churners (0% recall)',
      'Because 94% accuracy always implies overfitting on continuous variables',
      'Because SQL joins double the row count during inference',
      'Because logistic regression cannot output probabilities between 0 and 1'
    ],
    explanation:
      'On imbalanced datasets, precision, recall, F1-score, and PR-AUC matter far more than raw accuracy.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_ana_2',
    topic: 'Business Analytics',
    question:
      'An e-commerce A/B test runs for 3 days on checkout button color and shows Variant B winning at p = 0.04. Why might a senior analytics lead refuse to ship immediately?',
    options: [
      'Peeking early and failing to cover a full weekly purchase cycle risks novelty effects and inflated Type I false positives',
      'Because p = 0.04 means Variant B is worse 96% of the time',
      'Because A/B tests require minimum 50 variants simultaneously',
      'Because sample size never affects statistical power'
    ],
    explanation:
      'Stopping experiments early ("peeking") before predetermined sample size and full week seasonality invalidates p-value guarantees.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_str_1',
    topic: 'Business Strategy',
    question:
      'Using Porter’s Five Forces, why do commodity airline carriers historically earn lower average ROIC than specialized enterprise software providers?',
    options: [
      'High buyer price sensitivity, low switching costs, high fixed capacity rivalry, and concentrated aircraft/fuel supplier power',
      'Absence of government aviation safety regulations',
      'Zero capital expenditure requirements in aviation',
      'Software firms never face threat of new entrants'
    ],
    explanation:
      'All five structural forces compress airline industry profitability, whereas high switching costs and zero marginal replication protect software economics.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_str_2',
    topic: 'Business Strategy',
    question:
      'In Ansoff’s Growth Matrix, an Indian FMCG tea brand acquiring a plant-based snack company to sell new food categories to health-conscious urban millennials pursues:',
    options: [
      'Diversification (new product in a new market segment)',
      'Market Penetration (existing product in existing market)',
      'Cost Leadership divestiture',
      'Backward Vertical Integration'
    ],
    explanation: 'Entering both a new product category and a new customer segment represents Diversification.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_ops_1',
    topic: 'Operations Management',
    question:
      'In Little’s Law (L = λ × W), a SaaS onboarding pipeline receives 150 enterprise leads per month (λ) and averages 40 active deals in progress (L). What is average cycle time (W)?',
    options: ['0.27 months (~8 days)', '3.75 months', '6.00 months', '0.15 months'],
    explanation: 'W = L / λ = 40 / 150 = 0.267 months ≈ 8 days.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_ops_2',
    topic: 'Operations Management',
    question:
      'Annual demand D = 10,000 units, ordering cost S = ₹500 per order, and annual holding cost H = ₹10 per unit/year. What is the Economic Order Quantity (EOQ)?',
    options: ['1,000 units', '500 units', '2,000 units', '100 units'],
    explanation: 'EOQ = √(2DS / H) = √((2 × 10,000 × 500) / 10) = √(1,000,000) = 1,000 units.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_ops_3',
    topic: 'Operations Management',
    question:
      'What causes the "Bullwhip Effect" across multi-tier FMCG supply chains when retail demand changes by only 5%?',
    options: [
      'Order batching, forward-buying discounts, price promotions, and demand forecast updating amplify order variance upstream',
      'Real-time POS data sharing directly with raw material suppliers',
      'Switching from truck freight to rail freight',
      'Reducing supplier lead times to 24 hours'
    ],
    explanation:
      'Without shared POS visibility, each upstream tier buffers forecasts and batches orders, magnifying demand swings.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_fin_3',
    topic: 'Corporate Finance',
    question:
      'If a firm’s Debt-to-Equity ratio doubles while Operating Profit (EBIT) stays volatile, what happens to Earnings Per Share (EPS) volatility?',
    options: [
      'EPS volatility rises due to higher financial leverage from fixed interest commitments',
      'EPS volatility drops to zero because interest is tax-deductible',
      'Degree of Operating Leverage becomes negative',
      'Return on Assets automatically doubles'
    ],
    explanation:
      'Fixed interest obligations magnify both upside gains and downside losses in net income per share (Degree of Financial Leverage).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mba_str_3',
    topic: 'Business Strategy',
    question:
      'Under the VRIO framework, a firm possesses a capability that is Valuable, Rare, and Inimitable, yet lacks internal Organization processes to exploit it. What competitive position results?',
    options: [
      'Unused / unrealized competitive advantage until organizational structure aligns',
      'Sustained long-term competitive advantage automatically',
      'Competitive disadvantage',
      'Competitive parity at zero cost'
    ],
    explanation:
      'All four criteria—Valuable, Rare, Inimitable, and Organized to capture value—are required for sustained competitive advantage.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mba_mkt_3',
    topic: 'Marketing Strategy',
    question:
      'When two flagship products inside the same FMCG firm fight for the exact same retail shelf space and consumer occasion, managers must evaluate:',
    options: [
      'Cannibalization rate versus net incremental category margin',
      'Break-even depreciation tax shield only',
      'FIFO inventory obsolescence on raw steel',
      'Arbitrage parity across stock exchanges'
    ],
    explanation:
      'Product portfolio decisions must assess whether a new SKU steals margin from an existing SKU or expands overall category profit.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  }
];

/**
 * Degree-level Commerce, Accounting & Finance Question Bank (22 questions)
 * Used for B.Com specializations (up-leveled from school-level), M.Com base, and Commerce-Finance tracks.
 */
export const DEGREE_COMMERCE_FINANCE_BANK: RawMCQ[] = [
  {
    id: 'deg_com_1',
    topic: 'Accounting Principles',
    question:
      'A trading firm switches inventory valuation from Weighted Average to FIFO during rising prices without disclosure. Which accounting principle is violated?',
    options: [
      'Consistency and Full Disclosure principles',
      'Money Measurement concept',
      'Business Entity assumption',
      'Dual Aspect rule'
    ],
    explanation:
      'Consistency requires uniform methods across periods unless justified and disclosed transparently in notes to accounts.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'deg_com_2',
    topic: 'Financial Statements',
    question:
      'Under Schedule III of the Companies Act, 2013, where is "Bank Overdraft" repayable on demand presented on a corporate Balance Sheet?',
    options: [
      'Current Liabilities — Short-term Borrowings',
      'Non-Current Assets — Cash Equivalents',
      'Shareholders’ Funds — Reserves & Surplus',
      'Revenue from Operations'
    ],
    explanation:
      'Bank overdrafts repayable within the operating cycle or on demand are classified under Current Liabilities (Short-term Borrowings).',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'deg_com_3',
    topic: 'Financial Ratios',
    question:
      'A firm has Current Assets = ₹9,00,000 (including Inventory ₹3,00,000 and Prepaid Expenses ₹60,000) and Current Liabilities = ₹4,50,000. What is its Quick (Acid-Test) Ratio?',
    options: ['1.20 : 1', '2.00 : 1', '1.33 : 1', '0.80 : 1'],
    explanation:
      'Quick Assets = 9,00,000 − 3,00,000 − 60,000 = ₹5,40,000. Quick Ratio = 5,40,000 / 4,50,000 = 1.20 : 1.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_4',
    topic: 'Financial Ratios',
    question:
      'If Net Sales = ₹40 Lakhs, COGS = ₹28 Lakhs, and Average Inventory = ₹3.5 Lakhs, what is the Inventory Turnover Ratio?',
    options: ['8.0 times', '11.4 times', '3.4 times', '4.0 times'],
    explanation: 'Inventory Turnover = Cost of Goods Sold / Average Inventory = 28 / 3.5 = 8.0 times.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_5',
    topic: 'Banking & Monetary Systems',
    question:
      'When the Reserve Bank of India raises the Cash Reserve Ratio (CRR), what is the immediate impact on commercial banks?',
    options: [
      'Banks must hold a higher fraction of NDTL interest-free with RBI, tightening lendable liquidity',
      'Banks double housing loan sanctions automatically',
      'Government fiscal deficit immediately disappears',
      'UPI daily transaction fees become mandatory'
    ],
    explanation:
      'Higher CRR locks more deposits in non-earning cash reserves at RBI, reducing money multiplier expansion.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'deg_com_6',
    topic: 'Banking & Monetary Systems',
    question:
      'Under Basel III / RBI norms, what is a bank’s Capital Adequacy Ratio (CRAR) designed to safeguard?',
    options: [
      'Adequate Tier 1 & Tier 2 capital cushion against Risk-Weighted Assets to absorb credit/market losses',
      'Total branch ATM uptime percentage',
      'Annual employee bonus pool ratio',
      'Cash-to-cheque clearing speed'
    ],
    explanation:
      'CRAR = (Tier 1 + Tier 2 Capital) / Risk-Weighted Assets ensures solvency during loan defaults.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'deg_com_7',
    topic: 'Economics',
    question:
      'A firm operates in perfect competition where market price is ₹50 and Marginal Cost MC = 20 + 3Q. At what output Q should it produce to maximize profit (assuming P ≥ AVC)?',
    options: ['10 units', '25 units', '15 units', '30 units'],
    explanation: 'In perfect competition, P = MR = MC => 50 = 20 + 3Q => 3Q = 30 => Q = 10 units.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_8',
    topic: 'Economics',
    question:
      'In macroeconomics, "Crowding Out" refers to a situation where higher government deficit borrowing:',
    options: [
      'Pushes up real interest rates and reduces private sector capital investment',
      'Forces commercial banks to lower savings interest to zero',
      'Eliminates all import tariffs simultaneously',
      'Doubles household savings propensity'
    ],
    explanation:
      'Increased sovereign demand for loanable funds raises interest rates, dampening interest-sensitive private capex.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'deg_com_9',
    topic: 'Finance & Capital Markets',
    question:
      'A bond with face value ₹1,000 pays an 8% annual coupon. If prevailing market yields rise to 10%, how will the bond trade in the secondary market?',
    options: [
      'At a discount below ₹1,000 so its yield to maturity aligns with 10%',
      'At a premium above ₹1,000',
      'Locked strictly at ₹1,000 par value',
      'Converted automatically into preference shares'
    ],
    explanation: 'Bond prices move inversely to interest rates; fixed 8% coupons become less attractive when market yields are 10%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_10',
    topic: 'Finance & Capital Markets',
    question:
      'Which capital structure metric isolates whether a company’s operating earnings comfortably cover its fixed interest obligations?',
    options: [
      'Interest Coverage Ratio (EBIT / Interest Expense)',
      'Dividend Payout Ratio',
      'Price-to-Book Ratio',
      'Gross Profit Margin'
    ],
    explanation: 'ICR measures how many times operating profit (EBIT) can service annual interest expense.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_11',
    topic: 'Business Law',
    question:
      'Under Section 10 of the Indian Contract Act, 1872, a contract signed by a party under "Coercion" is:',
    options: [
      'Voidable at the option of the party whose consent was coerced',
      'Valid and strictly enforceable against the victim',
      'Void ab initio in all cases regardless of victim choice',
      'Converted into a quasi-partnership automatically'
    ],
    explanation: 'Section 19 renders agreements induced by coercion, fraud, or misrepresentation voidable at the aggrieved party’s option.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'deg_com_12',
    topic: 'Business Law',
    question:
      'Under the Negotiable Instruments Act, 1881, dishonour of a cheque for insufficiency of funds can trigger criminal liability under which section?',
    options: ['Section 138', 'Section 10', 'Section 420 IPC only', 'Section 25 Contract Act'],
    explanation: 'Section 138 criminalizes cheque bounce due to insufficient funds if statutory demand notice and timelines are unmet.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'deg_com_13',
    topic: 'Taxation',
    question:
      'Under India’s GST regime, when can a registered business claim Input Tax Credit (ITC) on business purchases?',
    options: [
      'When goods/services are used in furtherance of business, tax invoice is held, supplier filed returns/GSTR-2B matches, and tax is paid to government',
      'On personal family vacations paid from corporate cards',
      'Even if the supplier never paid GST or raised an invoice',
      'Only once every five years after corporate audit'
    ],
    explanation: 'Section 16 CGST Act mandates possession of valid tax invoice, receipt of supply, supplier tax remittance, and GSTR-3B filing.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'deg_com_14',
    topic: 'Taxation',
    question:
      'Under the Indian Income Tax Act, what distinguishes "Tax Planning" from "Tax Evasion"?',
    options: [
      'Tax planning uses statutory deductions/exemptions legally, whereas tax evasion suppresses income or fabricates expenses illegally',
      'Both attract identical criminal prosecution',
      'Tax evasion is legal for partnerships while tax planning is only for NRIs',
      'Tax planning avoids filing ITR altogether'
    ],
    explanation: 'Tax planning arranges affairs legitimately within statutory provisions; tax evasion relies on concealment or falsification.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'deg_com_15',
    topic: 'Entrepreneurship',
    question:
      'A micro-manufacturing venture incurs ₹2,40,000 monthly fixed overheads. Product price is ₹800 and variable cost is ₹500. How many units yield a ₹60,000 target monthly profit?',
    options: ['1,000 units', '800 units', '480 units', '600 units'],
    explanation:
      'Contribution per unit = 800 − 500 = ₹300. Required units = (Fixed Cost + Target Profit) / Contribution = (2,40,000 + 60,000) / 300 = 1,000 units.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_16',
    topic: 'Entrepreneurship',
    question:
      'Why do early-stage founders track "Working Capital Runway" alongside revenue growth?',
    options: [
      'Rapid sales growth often consumes cash upfront in inventory and credit receivables before cash is collected',
      'Higher revenue reduces gross profit mathematically',
      'Inventory never affects operating cash flows',
      'Investors prohibit profitable startups from holding cash'
    ],
    explanation: 'Scaling businesses can "grow broke" if working capital outflow outpaces cash collection.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'deg_com_17',
    topic: 'Business Analytics',
    question:
      'In retail cohort analytics, if Month-1 retention drops from 45% to 22% after removing free shipping on orders under ₹499, what should an analyst check before reversing the policy?',
    options: [
      'Net contribution margin per cohort (shipping subsidy saved vs lost repeat gross profit) across order-value segments',
      'Whether website font size uses serif typography',
      'Only total site pageviews ignoring order profitability',
      'Whether all customers share the same pin code'
    ],
    explanation:
      'Retention rate alone ignores unit margin; comparing net cohort LTV before and after subsidy reveals true commercial impact.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_18',
    topic: 'Business Analytics',
    question:
      'Which variance metric measures how tightly daily branch sales cluster around the mean revenue figure?',
    options: [
      'Standard Deviation (and Coefficient of Variation)',
      'Arithmetic Mode',
      'Cumulative Sum',
      'Median Percentile Rank'
    ],
    explanation: 'Standard deviation quantifies dispersion around the mean; CV normalizes risk relative to mean scale.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_19',
    topic: 'Accounting Principles',
    question:
      'Equipment purchased for ₹10,00,000 has residual value ₹1,00,000 and 5-year useful life. Under Straight-Line Depreciation, what is its carrying book value at the end of Year 3?',
    options: ['₹4,60,000', '₹5,40,000', '₹4,00,000', '₹6,40,000'],
    explanation:
      'Annual depreciation = (10,00,000 − 1,00,000) / 5 = ₹1,80,000/yr. After 3 years: 10,00,000 − (3 × 1,80,000) = ₹4,60,000.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_20',
    topic: 'Financial Statements',
    question:
      'In common-size Income Statement analysis, every line item (COGS, SG&A, Operating Profit) is expressed as a percentage of:',
    options: [
      'Net Revenue from Operations (Net Sales)',
      'Total Shareholder Equity',
      'Closing Cash Balance',
      'Total Authorized Share Capital'
    ],
    explanation: 'Common-size vertical P&L normalizes all expenses and margins against Net Sales for cross-company comparison.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_21',
    topic: 'Finance & Capital Markets',
    question:
      'What does a higher Operating Leverage indicate for a manufacturing business during a demand downturn?',
    options: [
      'Because fixed operating costs are high relative to variable costs, small revenue drops trigger sharp EBIT declines',
      'Variable costs disappear completely during recessions',
      'Debt interest rates automatically fall to zero',
      'Gross margin turns equal to net cash balance'
    ],
    explanation: 'High fixed-cost structures amplify percentage swings in operating profit (EBIT) whenever sales fluctuate.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'deg_com_22',
    topic: 'Business Law',
    question:
      'In a Limited Liability Partnership (LLP) in India, who bears liability for a partner’s personal wrongful act or fraud?',
    options: [
      'The LLP entity and the erring partner personally, without making innocent co-partners personally liable for that partner’s fraud',
      'Only passive minor beneficiaries',
      'All employees working on payroll',
      'No one, because LLP enjoys sovereign immunity'
    ],
    explanation: 'Unlike traditional partnerships, LLP insulates non-defaulting partners from personal liability for another partner’s misconduct.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  }
];

/**
 * Postgraduate M.Com Advanced Commerce, Corporate Accounting & Econometrics Bank (20 MCQs)
 */
export const MCOM_ADVANCED_BANK: RawMCQ[] = [
  {
    id: 'mcom_1',
    topic: 'Ind AS & Corporate Reporting',
    question:
      'Under Ind AS 116 (Leases), how must a corporate lessee account for most long-term operating office leases on its Balance Sheet?',
    options: [
      'Recognize a Right-of-Use (ROU) Asset and a corresponding Lease Liability at present value of future lease payments',
      'Record zero balance sheet items and expense rent purely off-balance-sheet',
      'Classify future lease commitments under Share Premium Reserve',
      'Revalue leased buildings to fair market equity weekly'
    ],
    explanation: 'Ind AS 116 brings nearly all material leases onto the lessee’s balance sheet as ROU asset and lease liability.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'mcom_2',
    topic: 'Ind AS & Corporate Reporting',
    question:
      'Parent Ltd. acquires 80% equity in Sub Ltd. for ₹100 Cr when Sub Ltd.’s identifiable net assets have fair value ₹110 Cr (NCI measured at proportionate share). What is Goodwill?',
    options: ['₹12 Crore', '₹20 Crore', '₹10 Crore', '₹0 (Capital Reserve)'],
    explanation:
      '80% of ₹110 Cr = ₹88 Cr net assets acquired. Goodwill = Consideration (100) − Share of Net Assets (88) = ₹12 Cr.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mcom_3',
    topic: 'Financial Management & Derivatives',
    question:
      'An Indian importer owes USD 1,00,000 payable in 90 days. Spot USD/INR is 84.00 and 90-day forward rate is 84.60. Locking the forward contract:',
    options: [
      'Fixes the payable at ₹84,60,000, eliminating upside and downside exchange-rate uncertainty',
      'Guarantees the importer pays ₹84,00,000 regardless of forward quotes',
      'Acts like an option letting the importer walk away if INR strengthens to 82',
      'Converts USD debt into zero-coupon equity'
    ],
    explanation: 'A forward contract is a binding obligation locking in the agreed ₹84.60 rate at settlement.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mcom_4',
    topic: 'Cost & Management Accounting',
    question:
      'Standard direct labor cost is 2 hours/unit at ₹150/hr. Actual production of 500 units used 1,100 hours at ₹140/hr. What is the Labor Efficiency Variance?',
    options: [
      '₹15,000 Adverse (Unfavorable)',
      '₹11,000 Favorable',
      '₹4,000 Adverse',
      '₹14,000 Favorable'
    ],
    explanation:
      'Standard hours allowed = 500 × 2 = 1,000 hrs. Efficiency variance = (SH − AH) × SR = (1,000 − 1,100) × 150 = ₹15,000 Adverse.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mcom_5',
    topic: 'Business Research & Econometrics',
    question:
      'In a multiple regression estimating firm profitability, Variance Inflation Factor (VIF) values above 10 for two independent variables signal:',
    options: [
      'Severe multicollinearity inflating standard errors of individual coefficient estimates',
      'Autocorrelation across yearly time-series residuals exclusively',
      'Perfect zero bias in OLS estimators with R² = 0',
      'Missing dependent variable scaling'
    ],
    explanation: 'High VIF (>10) indicates strong correlation among predictors, making individual beta coefficients unstable.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mcom_6',
    topic: 'Corporate Taxation',
    question:
      'Under Transfer Pricing provisions in India, international transactions between Associated Enterprises must be benchmarked using:',
    options: [
      'Arm’s Length Price (ALP) via prescribed methods like CUP, TNMM, or Resale Price Method',
      'Arbitrary parent-company historical book cost',
      'Zero valuation for intangible royalties',
      'Domestic GST invoice slab alone'
    ],
    explanation: 'Section 92 of the Income Tax Act requires cross-border related-party pricing to reflect independent Arm’s Length benchmarks.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'mcom_7',
    topic: 'Corporate Governance',
    question:
      'Under SEBI (LODR) Regulations for a listed company whose Chairperson is an executive director, what minimum fraction of the Board must comprise Independent Directors?',
    options: ['At least one-half (50%)', 'One-tenth (10%)', 'Zero if audit committee exists', 'At least 100%'],
    explanation: 'SEBI LODR Regulation 17 requires at least 50% Independent Directors when the chairperson is executive/promoter-related.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'mcom_8',
    topic: 'Financial Analysis & Valuation',
    question:
      'A company generates Free Cash Flow to Firm (FCFF) = ₹30 Cr, expected perpetual growth g = 5%, and WACC = 11%. Using the constant-growth model, what is Enterprise Value?',
    options: ['₹525 Crore', '₹500 Crore', '₹272.7 Crore', '₹600 Crore'],
    explanation: 'EV = FCFF₁ / (WACC − g) = (30 × 1.05) / (0.11 − 0.05) = 31.5 / 0.06 = ₹525 Cr.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mcom_9',
    topic: 'Banking & Financial Services',
    question:
      'Under RBI’s Expected Credit Loss / NPA prudential norms, an asset remains classified as a Non-Performing Asset (NPA) in most term loans when interest or principal stays overdue for more than:',
    options: ['90 days', '7 days', '365 days', '15 days'],
    explanation: 'Standard RBI income-recognition norms define NPA generally at >90 days overdue.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'mcom_10',
    topic: 'Business Analytics & Quantitative Methods',
    question:
      'When two portfolios have identical expected returns of 12% and standard deviations of 8% and 14%, which measure ranks risk-adjusted performance using excess return over risk-free rate?',
    options: ['Sharpe Ratio', 'Current Ratio', 'Altman Z-Score', 'Treynor Cost Ratio'],
    explanation: 'Sharpe Ratio = (Rp − Rf) / σp measures excess return earned per unit of total portfolio volatility.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  }
];
