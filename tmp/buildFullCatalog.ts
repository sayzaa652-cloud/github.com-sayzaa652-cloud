import * as fs from 'fs';

// This script builds the complete degreeDiplomaCatalogData.ts
// Ensuring every course and specialization has full guidance, bankKeys, and metadata.

const code = `import { DegreeOrDiplomaTrack } from '../types';
import { DomainQuestionBankKey, GuidanceMetadata, CourseOption, SpecializationOption } from './degreeDiplomaCatalog';

const makeGuidance = (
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

export const ALL_COURSES_CATALOG: CourseOption[] = [
  // =========================================================================
  // A. COMMERCE (B.COM - ALL 16 SPECIALIZATIONS)
  // =========================================================================
  {
    id: 'bcom',
    track: 'Degree',
    categoryTitle: 'A. Commerce',
    title: 'B.Com (Bachelor of Commerce)',
    shortTag: 'Commerce, Accounting & Finance',
    description: 'Foundational commercial arithmetic, basic accounting logic, economics, banking awareness, and modern commerce tools.',
    specializations: [
      {
        id: 'bcom_general',
        title: '1. B.Com General',
        foundationLabel: 'Commerce, Economics & Business Arithmetic Foundation',
        bankKeys: ['commerce_core', 'commerce_banking_tax'],
        focusSummary: 'Everyday business math, fundamental accounting principles, microeconomics, and commercial banking.',
        guidance: makeGuidance(
          ['Spreadsheet calculation & profit-loss analysis', 'Basic financial statement literacy', 'Business communication', 'GST & tax awareness'],
          ['Percentages, ratios & interest calculations', 'Assets, liabilities & basic accounting equations', 'Demand, supply & market prices', 'Types of banks & digital payment systems'],
          ['Prepare a monthly household/student budget in a spreadsheet', 'Compare simple vs compound interest savings examples', 'Read a simple retail invoice and identify GST components'],
          ['Personal Expense & Savings Tracker Sheet', 'Small Retail Store Profit Margin Study'],
          'Builds strong readiness for corporate accounting, banking exams, MBA/CA/CMA foundations, and business operations roles.',
          ['Week 1–2: Strengthen percentages, ratios, and basic profit/loss math', 'Week 3–4: Practice core accounting terms (assets, revenue, expenses)', 'Week 5–6: Build an Excel/Sheets monthly ledger mini-project']
        )
      },
      {
        id: 'bcom_comp_app',
        title: '2. B.Com Computer Applications',
        foundationLabel: 'Commerce Foundation + Computing Logic Intro',
        bankKeys: ['commerce_comp_analytics', 'commerce_core'],
        focusSummary: 'Combines business & accounting foundations with spreadsheets, databases, and introductory computing logic.',
        guidance: makeGuidance(
          ['Spreadsheet formulas (SUMIF, VLOOKUP/XLOOKUP)', 'Basic database & SQL table logic', 'Digital billing & ERP awareness', 'Logical problem solving'],
          ['Basic accounting & inventory logic', 'Number systems & binary basics', 'Tables, primary keys & structured business data', 'Spreadsheet automation & chart visualization'],
          ['Design an inventory table with SKU, stock, and reorder alerts', 'Create a sales summary dashboard using pivot tables', 'Write 5 simple filtering queries on a sample sales table'],
          ['Automated Student Bookstore Billing Sheet', 'Small Business Sales & Inventory Database Design'],
          'Prepares students for MIS executive, ERP analyst, e-commerce operations, and fintech support roles.',
          ['Week 1–2: Practice core commerce math and spreadsheet formulas', 'Week 3–4: Learn relational table concepts & data cleaning', 'Week 5–6: Combine billing records with automated charts']
        )
      },
      {
        id: 'bcom_finance',
        title: '3. B.Com Finance',
        foundationLabel: 'Corporate Finance & Valuation Foundations',
        bankKeys: ['bba_finance_pool', 'commerce_core'],
        focusSummary: 'Working capital, time value of money, capital budgeting, and commercial investment decision making.',
        guidance: makeGuidance(
          ['Discounted cash flow modeling', 'Ratio interpretation (ROE, ROIC)', 'Capital structure evaluation', 'Financial statement analysis'],
          ['Net present value and IRR', 'Cost of capital and debt-equity mix', 'Operating vs financial leverage', 'Working capital management'],
          ['Calculate payback period and NPV for two small project alternatives', 'Compare annual financial reports of two public FMCG companies', 'Compute working capital cycle for a retail business'],
          ['Capital Budgeting Project Evaluator', 'Corporate Financial Health Dashboard'],
          'Prepares students for corporate treasury, financial planning and analysis (FP&A), and investment support careers.',
          ['Week 1–2: Master time value of money & discounting formulas', 'Week 3–4: Study financial ratios and leverage', 'Week 5–6: Construct an investment valuation model']
        )
      },
      {
        id: 'bcom_acc_finance',
        title: '4. B.Com Accounting and Finance',
        foundationLabel: 'Financial Logic, Ratios & Economics Foundation',
        bankKeys: ['commerce_core', 'commerce_banking_tax'],
        focusSummary: 'Financial statements, time value of money, banking, cost concepts, and investment fundamentals.',
        guidance: makeGuidance(
          ['Balance sheet & cash-flow comprehension', 'Financial ratio interpretation', 'Spreadsheet modeling basics', 'Risk vs return reasoning'],
          ['Accounting equation & double-entry logic', 'Simple/compound interest & discounting basics', 'Capital vs revenue expenditure', 'Basics of equity, bonds, and mutual funds'],
          ['Analyze 3 simple company revenue & expense summaries', 'Calculate break-even units for a small campus stall', 'Compare fixed deposit returns across 3 time periods'],
          ['Campus Canteen Break-Even Financial Model', 'Mutual Fund vs Fixed Deposit Risk Comparison Brief'],
          'Directly supports careers in corporate finance, audit support, CA/CFA/ACCA preparation, and financial analyst roles.',
          ['Week 1–2: Master ratios, compound interest, and percentage changes', 'Week 3–4: Learn income statement vs balance sheet differences', 'Week 5–6: Build a 12-month cash flow sheet']
        )
      },
      {
        id: 'bcom_banking_finance',
        title: '5. B.Com Banking and Insurance',
        foundationLabel: 'Banking Systems, Money & Quantitative Foundation',
        bankKeys: ['commerce_banking_tax', 'commerce_core'],
        focusSummary: 'Focuses on central & commercial banking, credit concepts, interest calculations, and financial awareness.',
        guidance: makeGuidance(
          ['Interest & EMI calculation accuracy', 'Understanding RBI & banking functions', 'Credit risk & KYC compliance basics', 'Clear customer financial advisory communication'],
          ['Functions of RBI & commercial banks', 'Repo rate, inflation & savings basics', 'UPI, NEFT, RTGS & digital banking security', 'Loan principal, tenure & EMI basics'],
          ['Compare NEFT, RTGS, IMPS, and UPI limits and use cases', 'Calculate total interest paid on a mock education loan', 'List documents needed for bank KYC verification'],
          ['Education Loan Repayment Comparison Calculator', 'Digital Banking Safety Awareness Guide'],
          'Ideal stepping stone for retail banking, NBFCs, insurance, IBPS/SBI preparation, and wealth operations.',
          ['Week 1–2: Solidify interest, percentage, and inflation concepts', 'Week 3–4: Study Indian banking & payment instruments', 'Week 5–6: Build an EMI comparison sheet']
        )
      },
      {
        id: 'bcom_bus_analytics',
        title: '6. B.Com Business Analytics',
        foundationLabel: 'Commerce + Statistics & Data Interpretation Foundation',
        bankKeys: ['commerce_comp_analytics', 'commerce_core'],
        focusSummary: 'Combines business metrics with averages, percentages, charts, and introductory data-driven decision making.',
        guidance: makeGuidance(
          ['Data cleaning & summary statistics', 'Chart selection & KPI interpretation', 'Spreadsheet pivot tables', 'Structured business storytelling'],
          ['Mean, median, mode & basic dispersion', 'Conversion rate, churn & revenue growth metrics', 'Reading bar, line, and scatter charts accurately', 'Basic SQL/filter concepts for business tables'],
          ['Summarize a 50-row sales CSV using averages and top categories', 'Spot seasonal trends from a 12-month revenue chart', 'Write 3 actionable recommendations from a store data table'],
          ['E-Commerce Order Trends Dashboard (Spreadsheet)', 'Customer Retention & Discount Impact Study'],
          'Bridges commerce degrees with high-demand business analyst, pricing analyst, and operations analytics careers.',
          ['Week 1–2: Strengthen mean, median, percentage change, and chart reading', 'Week 3–4: Practice pivot tables & KPI formulas', 'Week 5–6: Present a 1-page data story on retail sales']
        )
      },
      {
        id: 'bcom_intl_bus',
        title: '7. B.Com International Business',
        foundationLabel: 'Global Trade, Forex & Supply Chain Fundamentals',
        bankKeys: ['management_core', 'commerce_core'],
        focusSummary: 'Export-import procedures, foreign exchange, tariffs, WTO trade agreements, and cross-border logistics.',
        guidance: makeGuidance(
          ['Incoterms understanding (FOB, CIF)', 'Foreign exchange rate calculations', 'Trade documentation literacy', 'Cross-cultural market analysis'],
          ['Balance of Payments and Trade deficits', 'Role of WTO, IMF, and regional trade blocs', 'Hedging currency risk basics', 'Customs duties and bonded warehousing'],
          ['Compare FOB vs CIF pricing for an overseas handicraft shipment', 'Calculate currency conversion gain/loss on an export bill', 'Map the shipping route and documents for a tea export consignment'],
          ['Export-Import Documentation Checklist Guide', 'Global Commodity Forex Risk Analysis'],
          'Prepares students for export-import management, customs clearance, shipping logistics, and multinational trading houses.',
          ['Week 1–2: Master currency exchange arithmetic and Incoterms', 'Week 3–4: Study Letters of Credit and export documentation', 'Week 5–6: Design a mock export consignment plan']
        )
      },
      {
        id: 'bcom_taxation',
        title: '8. B.Com Taxation',
        foundationLabel: 'Commercial Arithmetic, Tax Concepts & Accounting Foundation',
        bankKeys: ['commerce_banking_tax', 'commerce_core'],
        focusSummary: 'Direct vs indirect tax intuition, GST slabs, income slabs, deductions logic, and compliance basics.',
        guidance: makeGuidance(
          ['Tax slab calculation accuracy', 'Invoice & GST compliance awareness', 'Record-keeping & documentation discipline', 'Ethical financial reporting'],
          ['Direct tax (Income Tax) vs Indirect tax (GST)', 'Gross income vs taxable income basics', 'CGST, SGST, IGST concepts for intra vs inter-state sales', 'TDS purpose in simple payroll scenarios'],
          ['Identify CGST+SGST vs IGST on sample purchase bills', 'Compute tax on a sample annual income slab worksheet', 'Organize sample receipts by deductible categories'],
          ['Small Business GST Invoice Simulator', 'Salaried Employee Tax Regime Comparison Sheet'],
          'Supports careers in tax consultancy, GST compliance, accounting firms, and corporate finance teams.',
          ['Week 1–2: Practice percentage & slab-wise calculations', 'Week 3–4: Learn GST & Income Tax core terminology', 'Week 5–6: Build a GST invoice & tax calculator template']
        )
      },
      {
        id: 'bcom_fin_markets',
        title: '9. B.Com Financial Markets',
        foundationLabel: 'Capital Markets, Statistics & Economics Foundation',
        bankKeys: ['commerce_banking_tax', 'commerce_comp_analytics'],
        focusSummary: 'Stock exchanges, SEBI basics, index calculation logic, risk diversification, and market data interpretation.',
        guidance: makeGuidance(
          ['Market chart & percentage-return reading', 'Diversification & risk assessment', 'Macroeconomic news literacy', 'Data table interpretation'],
          ['Primary vs secondary markets (IPO vs Stock Exchange)', 'Role of SEBI & stock indices (Nifty/Sensex)', 'Dividends, P/E intuition & market capitalization', 'Bonds vs equities risk-return tradeoff'],
          ['Track 5 public stocks on paper for 2 weeks and compute % return', 'Compare a diversified basket vs single-stock volatility', 'Read one RBI monetary policy summary in plain language'],
          ['Paper Portfolio Tracker with Diversification Breakdown', 'IPO Process Visual Flowchart'],
          'Builds readiness for equity research support, brokerage operations, fintech, and NISM certifications.',
          ['Week 1–2: Practice percentage gains, averages, and chart reading', 'Week 3–4: Understand equity, debt, and index fundamentals', 'Week 5–6: Build a paper investment return log']
        )
      },
      {
        id: 'bcom_corp_sec',
        title: '10. B.Com Corporate Secretaryship',
        foundationLabel: 'Company Law, Secretarial Practice & Corporate Governance',
        bankKeys: ['law_contracts_commercial', 'commerce_core'],
        focusSummary: 'Companies Act provisions, board meetings, minutes drafting, compliance filings, and secretarial audit.',
        guidance: makeGuidance(
          ['Statutory compliance tracking', 'Minutes of meeting drafting', 'RoC (Registrar of Companies) e-filing awareness', 'Corporate ethical governance'],
          ['Types of resolutions (ordinary vs special)', 'Board composition and independent director rules', 'Annual General Meeting (AGM) timelines', 'Corporate social responsibility (CSR) mandates'],
          ['Draft notice and agenda for an imaginary company AGM', 'List essential compliance steps for registering a private limited company', 'Verify a sample board resolution for bank borrowing'],
          ['Mock Corporate AGM Agenda & Minutes Dossier', 'Private Company Incorporation Step-by-Step Guide'],
          'Prepares students for Company Secretary (CS) professional track, corporate compliance, and legal secretarial roles.',
          ['Week 1–2: Study company formation and Memorandum/Articles', 'Week 3–4: Practice meeting notices and resolution drafting', 'Week 5–6: Complete a secretarial compliance checklist']
        )
      },
      {
        id: 'bcom_ecommerce',
        title: '11. B.Com E-Commerce',
        foundationLabel: 'Digital Commerce, Payment Gateways & Logistics',
        bankKeys: ['commerce_comp_analytics', 'management_analytics_ops'],
        focusSummary: 'Online marketplace operations, shopping carts, payment gateways, returns management, and digital retail analytics.',
        guidance: makeGuidance(
          ['E-commerce unit economics calculation', 'Payment gateway fee reconciliation', 'Order fulfillment workflow mapping', 'Conversion rate optimization'],
          ['B2B, B2C, D2C retail models', 'Payment aggregators vs gateways', 'Dropshipping vs inventory-led logistics', 'Consumer protection in digital transactions'],
          ['Compare commission fees across 3 major online seller platforms', 'Map order lifecycle from checkout to last-mile doorstep delivery', 'Calculate return-to-origin (RTO) financial loss on sample apparel orders'],
          ['D2C Brand Unit Economics Model', 'E-Commerce Marketplace Vendor Onboarding Guide'],
          'Equips graduates for roles in e-commerce marketplace operations, digital cataloging, order fulfillment, and online sales management.',
          ['Week 1–2: Master e-commerce commission & shipping fee calculations', 'Week 3–4: Study payment gateway flows and chargebacks', 'Week 5–6: Build an online product catalog margin sheet']
        )
      },
      {
        id: 'bcom_prof_acc',
        title: '12. B.Com Professional Accounting',
        foundationLabel: 'Advanced Financial Accounting, Costing & Ind AS / IFRS',
        bankKeys: ['commerce_core', 'foundation_accountancy'],
        focusSummary: 'Accounting standards, Ind AS principles, marginal costing, cash flows, and consolidation of accounts.',
        guidance: makeGuidance(
          ['Double-entry ledger precision', 'Preparation of manufacturing and P&L accounts', 'Cost-volume-profit analysis', 'Journal entry mastery for adjustments'],
          ['Revenue recognition principles (Ind AS 115)', 'Inventory valuation methods (FIFO, Weighted Average)', 'Provisions vs reserves accounting', 'Operating vs financing cash flow categorization'],
          ['Prepare a complete 10-entry trial balance with closing adjustments', 'Calculate contribution margin and break-even point for a dual-product firm', 'Reconcile cost accounts with financial accounts'],
          ['Comprehensive Financial Statement Closing Model', 'Dual-Product Break-Even & Margin Simulator'],
          'Directly aligns with CA Foundation/Inter, CMA Intermediate, and ACCA professional accounting qualification tracks.',
          ['Week 1–2: Perfect trial balance adjustments and accrued items', 'Week 3–4: Learn standard costing and variance analysis', 'Week 5–6: Prepare a full corporate financial statement suite']
        )
      },
      {
        id: 'bcom_bus_mgmt',
        title: '13. B.Com Business Management',
        foundationLabel: 'Organizational Strategy, Commercial Management & Leadership',
        bankKeys: ['management_core', 'commerce_core'],
        focusSummary: 'Business enterprise management, organizational structure, commercial contracts, and enterprise operations.',
        guidance: makeGuidance(
          ['Organizational chart structuring', 'Delegation and departmental coordination', 'Cost control and productivity monitoring', 'Commercial negotiation skills'],
          ['Mintzberg managerial roles', 'Centralized vs decentralized organizational designs', 'MBO (Management by Objectives) frameworks', 'Conflict resolution and negotiation dynamics'],
          ['Design a departmental structure for a 50-person distribution company', 'Formulate SMART goals for a sales team quarter', 'Analyze a case study on organizational change'],
          ['Mid-Size Wholesale Enterprise Management Blueprint', 'Managerial Decision-Making Framework Report'],
          'Prepares students for general management, business operations, branch management, and MBA pathway.',
          ['Week 1–2: Study management principles and organizational structures', 'Week 3–4: Practice managerial decision trees and goal setting', 'Week 5–6: Build a departmental operational plan']
        )
      },
      {
        id: 'bcom_invest_mgmt',
        title: '14. B.Com Investment Management',
        foundationLabel: 'Portfolio Theory, Asset Classes & Wealth Management',
        bankKeys: ['bba_finance_pool', 'commerce_banking_tax'],
        focusSummary: 'Mutual funds, portfolio diversification, fixed income instruments, equity valuation, and risk profiling.',
        guidance: makeGuidance(
          ['Risk-return profile matching', 'Mutual fund factsheet reading (TER, NAV, Alpha, Beta)', 'Asset allocation modeling', 'Bond yield to maturity (YTM) calculation'],
          ['Modern Portfolio Theory and efficient frontiers', 'Active vs passive index investing (ETFs)', 'Credit rating scales (AAA to D)', 'Systematic Investment Plans (SIP) compounding power'],
          ['Compare Sharpe ratios of 3 large-cap equity mutual funds', 'Construct a balanced 60/40 equity-debt mock portfolio', 'Calculate the real inflation-adjusted return on a fixed deposit'],
          ['Balanced Wealth Advisory Portfolio Plan', 'Mutual Fund Performance Comparison Engine'],
          'Prepares students for wealth advisory, retail brokerage, mutual fund distribution, and NISM/CFP certifications.',
          ['Week 1–2: Master compounding, inflation adjustment, and NAV math', 'Week 3–4: Learn asset classes, risk ratings, and fund factsheets', 'Week 5–6: Build a personalized investment allocation model']
        )
      },
      {
        id: 'bcom_fintech',
        title: '15. B.Com FinTech',
        foundationLabel: 'Digital Payments, Open Banking & Financial Technology',
        bankKeys: ['commerce_comp_analytics', 'bba_finance_pool'],
        focusSummary: 'UPI architecture, digital lending algorithms, neo-banking, blockchain ledgers, and financial data APIs.',
        guidance: makeGuidance(
          ['Digital payment flow analysis (NPCI, UPI, BBPS)', 'Fintech business model unit economics', 'API integration literacy', 'Cyber fraud prevention in finance'],
          ['How UPI 2-factor authentication and tokenization work', 'Alternative credit scoring in digital micro-lending', 'Smart contracts and decentralized ledger basics', 'Account Aggregator framework in Indian banking'],
          ['Trace step-by-step transaction route for an offline QR payment', 'Analyze how a Buy Now Pay Later (BNPL) firm earns revenue', 'Evaluate KYC security risks in mobile wallet onboarding'],
          ['Digital Payments Flow Architectural Guide', 'BNPL vs Credit Card Unit Economics Study'],
          'Bridges commerce graduates with high-growth fintech startups, digital payment aggregators, and tech banking units.',
          ['Week 1–2: Learn payment rails and transaction fee models', 'Week 3–4: Study digital lending, credit scoring, and open banking', 'Week 5–6: Design a fintech digital wallet workflow project']
        )
      },
      {
        id: 'bcom_auditing',
        title: '16. B.Com Other / Auditing Specialization',
        foundationLabel: 'Accounting Logic, Internal Controls & Ethics Foundation',
        bankKeys: ['commerce_core', 'commerce_banking_tax'],
        focusSummary: 'Verification principles, internal checks, vouching intuition, corporate ethics, and transparency basics.',
        guidance: makeGuidance(
          ['Attention to numerical discrepancy', 'Verification & documentation trails', 'Understanding corporate ethics & governance', 'Structured report writing'],
          ['Purpose of internal vs external audit', 'Vouching & physical verification basics', 'Segregation of duties to prevent errors/fraud', 'Board accountability & shareholder protection'],
          ['Cross-check 10 mock receipts against a ledger list to spot 2 mismatches', 'Design a 5-step approval checklist for club purchases', 'Compare roles of an accountant vs an auditor'],
          ['College Club Expense Audit & Control Checklist', 'Mock Voucher Verification Case Log'],
          'Prepares graduates for audit associate roles, internal control teams, and CA/CS/CIA pathways.',
          ['Week 1–2: Reinforce accounting equation & reconciliation logic', 'Week 3–4: Learn audit trail & internal check principles', 'Week 5–6: Complete a sample reconciliation exercise']
        )
      }
    ]
  },

  // =========================================================================
  // B. MANAGEMENT (BBA - ALL 22 SPECIALIZATIONS)
  // =========================================================================
  {
    id: 'bba',
    track: 'Degree',
    categoryTitle: 'B. Management',
    title: 'BBA (Bachelor of Business Administration)',
    shortTag: 'Management, Leadership & Strategy',
    description: 'Foundational business economics, management thinking, marketing intuition, HR concepts, and quantitative decision making.',
    specializations: [
      {
        id: 'bba_general',
        title: '1. BBA General',
        foundationLabel: 'Management, Economics & Communication Foundation',
        bankKeys: ['management_core', 'management_marketing_hr'],
        focusSummary: 'Planning, organizing, basic business economics, interpersonal communication, and organizational foundations.',
        guidance: makeGuidance(
          ['Managerial presentation & structured writing', 'Basic cost-benefit analysis', 'Team leadership & delegation principles', 'Market demand reading'],
          ['Functions of management (PODC)', 'SWOT analysis & competitive forces', 'Fixed vs variable cost trade-offs', 'Professional email and meeting etiquette'],
          ['Draft a 1-page business proposal for a student food festival stall', 'Perform a SWOT analysis of a local popular bookstore', 'Prepare an agenda and minutes for a 20-minute mock committee meeting'],
          ['College Event Budget & Operations Manual', 'Local Small Business SWOT Analysis Dossier'],
          'Builds leadership groundwork for general management trainee roles, operations, family enterprise, and MBA entrance preparation.',
          ['Week 1–2: Master basic profit/cost calculations and management principles', 'Week 3–4: Practice structured business writing and SWOT exercises', 'Week 5–6: Deliver a 5-slide team proposal deck']
        )
      },
      {
        id: 'bba_finance',
        title: '2. BBA Finance',
        foundationLabel: 'Financial Mathematics, Statements & Capital Logic',
        bankKeys: ['bba_finance_pool', 'commerce_core'],
        focusSummary: 'Time value of money, working capital intuition, profitability ratios, and basic investment evaluation.',
        guidance: makeGuidance(
          ['Time value of money (PV, FV, EMI)', 'Working capital cycle calculation', 'Financial ratio analysis (P/E, ROE, Current Ratio)', 'Cash flow projection basics'],
          ['Simple vs compound compounding intervals', 'Working capital components (receivables, inventory, payables)', 'Debt vs equity financing trade-offs', 'Reading quarterly profit & loss summaries'],
          ['Calculate payback period and NPV for two small project alternatives', 'Compare annual financial reports of two public FMCG companies', 'Compute working capital cycle for a retail business'],
          ['Small Business Capital Budgeting Model', 'Comparative Financial Ratio Study'],
          'Leads to corporate finance, equity research associate, financial advisory, and CFA/MBA finance foundations.',
          ['Week 1–2: Solidify interest math, ratios, and percentages', 'Week 3–4: Study balance sheet components and cash flow basics', 'Week 5–6: Build a small project payback & NPV model']
        )
      },
      {
        id: 'bba_marketing',
        title: '3. BBA Marketing',
        foundationLabel: 'Consumer Behavior, Positioning & Communication',
        bankKeys: ['management_marketing_hr', 'management_core'],
        focusSummary: '4Ps marketing mix, STP (Segmentation, Targeting, Positioning), market surveys, and creative campaigns.',
        guidance: makeGuidance(
          ['Target audience persona creation', 'Basic survey design & feedback analysis', 'Campaign budget & ROI thinking', 'Compelling value proposition pitching'],
          ['4Ps (Product, Price, Place, Promotion)', 'Market segmentation by demographics & behavior', 'Customer acquisition cost (CAC) vs Lifetime value (LTV)', 'Brand identity vs reputation'],
          ['Conduct a 10-person campus survey on beverage preferences', 'Draft a 30-second video script for an eco-friendly notebook', 'Analyze the pricing strategy of 2 competing smartphone brands'],
          ['Campus Product Launch Marketing Plan', 'Competitor Brand Positioning Matrix'],
          'Direct pathway to brand management, sales strategy, advertising agency roles, and marketing leadership.',
          ['Week 1–2: Understand 4Ps, STP, and consumer segmentation', 'Week 3–4: Practice survey design and customer persona drafting', 'Week 5–6: Assemble a full marketing pitch deck']
        )
      },
      {
        id: 'bba_hr',
        title: '4. BBA Human Resource Management (HRM)',
        foundationLabel: 'People Management, Organization & Workplace Ethics',
        bankKeys: ['management_marketing_hr', 'management_core'],
        focusSummary: 'Recruitment cycles, employee motivation theories, workplace communication, performance appraisal, and ethics.',
        guidance: makeGuidance(
          ['Job description & specification drafting', 'Interview question design & structured evaluation', 'Basic grievance & conflict mediation', 'Understanding workplace diversity & labor norms'],
          ['Maslow & Herzberg motivation models', 'Recruitment funnel stages', 'Key performance indicators (KPIs) and appraisal basics', 'Workplace culture & professional ethics'],
          ['Draft a job description for a student community manager', 'Design a 5-question behavioral interview scorecard', 'Role-play a constructive feedback session with a peer'],
          ['Campus Club Onboarding & HR Handbook', 'Employee Retention & Motivation Survey Report'],
          'Prepares students for talent acquisition, HR generalist, corporate learning & development, and organizational consulting.',
          ['Week 1–2: Learn recruitment funnels and motivation theories', 'Week 3–4: Practice drafting job descriptions and scorecards', 'Week 5–6: Create an employee onboarding kit']
        )
      },
      {
        id: 'bba_retail',
        title: '5. BBA Retail Management',
        foundationLabel: 'Store Operations, Visual Merchandising & Inventory',
        bankKeys: ['management_analytics_ops', 'management_core'],
        focusSummary: 'Store layout, footfall analytics, inventory replenishment, point-of-sale customer service, and omni-channel retail.',
        guidance: makeGuidance(
          ['Footfall and conversion rate calculation', 'Visual merchandising planogram basics', 'Stock turnover and shrinkage control', 'Customer relationship management (CRM)'],
          ['Retail store formats (supermarkets, hypermarkets, specialty stores)', 'Category management and shelf space allocation', 'Point-of-Sale (POS) systems and barcode tracking', 'Customer loyalty program mechanics'],
          ['Map customer traffic flow inside a local grocery supermarket', 'Calculate average transaction value for a fashion outlet', 'Design a promotional end-cap display for a new snack item'],
          ['Retail Store Layout & Planogram Optimization Report', 'Store Footfall & Basket Size Analysis Study'],
          'Directly prepares graduates for store manager, visual merchandiser, retail buyer, and mall operations executive roles.',
          ['Week 1–2: Learn retail metrics (sales per sq ft, conversion %)', 'Week 3–4: Study inventory control and store layout principles', 'Week 5–6: Design a visual merchandising planogram']
        )
      },
      {
        id: 'bba_intl_bus',
        title: '6. BBA International Business',
        foundationLabel: 'Global Economics, Trade Policy & Cross-Cultural Strategy',
        bankKeys: ['management_core', 'arts_economics_polity'],
        focusSummary: 'Global trade barriers, exchange rate risks, international market entry strategies, and cross-border logistics.',
        guidance: makeGuidance(
          ['Market entry evaluation (Exporting, Licensing, Joint Venture)', 'Foreign exchange sensitivity intuition', 'International trade documentation awareness', 'Cross-cultural negotiation diplomacy'],
          ['Tariffs, quotas & trade agreements', 'Balance of payments intuition', 'PESTLE framework for country analysis', 'Global supply chain dependencies'],
          ['Conduct a PESTLE analysis for an Indian firm expanding to Southeast Asia', 'Compare cultural negotiation styles between 2 distinct markets', 'Map out shipping and customs checkpoints for an apparel export'],
          ['Cross-Border Market Entry Assessment Dossier', 'Global Currency Fluctuation Impact Case Brief'],
          'Supports multinational corporate careers, export-import management, global business development, and diplomatic trade support.',
          ['Week 1–2: Master basic forex arithmetic and PESTLE analysis', 'Week 3–4: Explore international market entry modes', 'Week 5–6: Prepare a country risk & opportunity brief']
        )
      },
      {
        id: 'bba_bus_analytics',
        title: '7. BBA Business Analytics',
        foundationLabel: 'Quantitative Methods, Business Data & Decision Intelligence',
        bankKeys: ['management_analytics_ops', 'commerce_comp_analytics'],
        focusSummary: 'Descriptive statistics, spreadsheet dashboarding, KPI tracking, and evidence-based management decisions.',
        guidance: makeGuidance(
          ['Spreadsheet data cleansing and filtering', 'Dashboard creation using Pivot Tables & Charts', 'Business KPI formulation', 'Translating statistical insights into plain management actions'],
          ['Mean, median, standard deviation in business contexts', 'Correlation vs causation in marketing data', 'Customer churn and cohort retention basics', 'Basic predictive forecasting concepts'],
          ['Clean a messy 100-row customer feedback sheet and categorize sentiments', 'Build an interactive dashboard tracking 4 business metrics', 'Present 3 data-driven recommendations from a store sales dataset'],
          ['Executive Business KPI Dashboard (Spreadsheet)', 'Customer Churn Analysis & Action Plan'],
          'High-demand pathway to business intelligence analyst, operations analyst, strategy consultant, and analytics MBA.',
          ['Week 1–2: Master statistics fundamentals and data visualization rules', 'Week 3–4: Learn advanced Pivot Tables and lookup formulas', 'Week 5–6: Present an end-to-end business insights dashboard']
        )
      },
      {
        id: 'bba_entrepreneurship',
        title: '8. BBA Entrepreneurship',
        foundationLabel: 'Startup Fundamentals, Lean Validation & Venture Economics',
        bankKeys: ['management_core', 'management_analytics_ops'],
        focusSummary: 'Problem-solution fit, Business Model Canvas, unit economics, bootstrapping, and investor pitch deck preparation.',
        guidance: makeGuidance(
          ['Business Model Canvas (BMC) design', 'Unit economics calculation (Contribution margin, Burn rate)', 'Customer discovery interview methodology', 'High-impact investor pitch structuring'],
          ['Lean Startup methodology (Build-Measure-Learn)', 'Minimum Viable Product (MVP) concepts', 'Funding stages (Bootstrapping, Angel, VC)', 'Intellectual property and legal founder agreements'],
          ['Fill a complete Business Model Canvas for a hyper-local delivery idea', 'Conduct 5 user discovery interviews to test a campus problem hypothesis', 'Draft a 7-slide elevator pitch deck for a startup concept'],
          ['Startup Business Model Canvas & Pitch Deck', 'Customer Problem Validation Field Report'],
          'Empowers founders, family business successors, startup growth leads, and venture incubator professionals.',
          ['Week 1–2: Study Lean Startup and Business Model Canvas structure', 'Week 3–4: Conduct problem validation and calculate basic unit economics', 'Week 5–6: Build and rehearse a 7-slide investor pitch']
        )
      },
      {
        id: 'bba_digital_marketing',
        title: '9. BBA Digital Marketing',
        foundationLabel: 'Digital Channels, Performance Marketing & SEO/SEM',
        bankKeys: ['management_marketing_hr', 'commerce_comp_analytics'],
        focusSummary: 'Search Engine Optimization (SEO), pay-per-click advertising, social media metrics, conversion funnels, and email marketing.',
        guidance: makeGuidance(
          ['Keyword research and basic on-page SEO audit', 'Ad copy drafting with distinct CTAs', 'Funnel conversion analysis (Impressions → Clicks → Conversions)', 'Social media analytics interpretation'],
          ['Search Engine Optimization (SEO) fundamentals', 'Google Ads and Meta Ads bidding basics', 'Email marketing open & click-through rates', 'A/B testing principles for landing pages'],
          ['Conduct an SEO keyword audit for a student tutoring service', 'Design two variations of an Instagram ad and evaluate copy effectiveness', 'Map a 4-stage digital conversion funnel for an online course'],
          ['Digital Marketing Campaign Plan & Budget Sheet', 'Website On-Page SEO Audit & Keyword Strategy'],
          'Prepares students for performance marketer, SEO specialist, social media manager, and digital agency lead roles.',
          ['Week 1–2: Master digital funnel metrics (CTR, CPC, CPA)', 'Week 3–4: Learn SEO on-page checklist and keyword research', 'Week 5–6: Create a comprehensive digital ad campaign plan']
        )
      },
      {
        id: 'bba_banking_ins',
        title: '10. BBA Banking and Insurance',
        foundationLabel: 'Financial Services, Risk Underwriting & Banking Regulations',
        bankKeys: ['commerce_banking_tax', 'bba_finance_pool'],
        focusSummary: 'Credit appraisal, retail loans, insurance underwriting, actuarial principles, and banking compliance.',
        guidance: makeGuidance(
          ['Loan eligibility and CIBIL score evaluation', 'Insurance policy premium vs coverage comparison', 'Banking operational risk compliance', 'Customer financial advisory communication'],
          ['Functions of commercial banks and NBFCs', 'Principles of insurance (Utmost good faith, Insurable interest)', 'Asset-Liability Management (ALM) in banks', 'Digital banking security and cyber risk controls'],
          ['Evaluate loan eligibility for a sample salaried customer profile', 'Compare term insurance vs endowment policy coverage and premium', 'List statutory KYC and AML compliance steps for new account opening'],
          ['Retail Loan Underwriting Risk Assessment Sheet', 'Life vs General Insurance Policy Comparison Matrix'],
          'Prepares students for bank probationary officer (PO), credit analyst, insurance underwriter, and bancassurance executive roles.',
          ['Week 1–2: Study credit assessment criteria and interest calculations', 'Week 3–4: Learn insurance principles and policy structures', 'Week 5–6: Build a loan eligibility and EMI amortization tool']
        )
      },
      {
        id: 'bba_logistics_scm',
        title: '11. BBA Logistics and Supply Chain Management',
        foundationLabel: 'Procurement, Warehousing, Freight & Distribution Logistics',
        bankKeys: ['management_analytics_ops', 'management_core'],
        focusSummary: 'Supply chain network design, inventory velocity, freight forwarding, cold chains, and reverse logistics.',
        guidance: makeGuidance(
          ['Lead time and safety stock calculation', 'Warehouse storage optimization', 'Freight cost comparison across transport modes', 'Vendor evaluation scoring'],
          ['Supply chain bullwhip effect causes and mitigation', 'Incoterms and shipping documentation', 'Hub-and-spoke distribution networks', 'Green supply chain and sustainability practices'],
          ['Calculate optimal reorder point and safety stock for a distributor', 'Compare air, rail, and road freight costs for a 5-ton shipment', 'Map warehouse receiving, picking, packing, and dispatch steps'],
          ['Distribution Network Lead-Time Optimization Model', 'Warehouse Layout & Inventory Control Blueprint'],
          'Prepares students for logistics coordinator, supply chain analyst, warehouse manager, and freight forwarding careers.',
          ['Week 1–2: Master inventory formulas (EOQ, safety stock, lead time)', 'Week 3–4: Study freight modes, containerization, and Incoterms', 'Week 5–6: Design an end-to-end supply chain distribution route']
        )
      },
      {
        id: 'bba_operations',
        title: '12. BBA Operations Management',
        foundationLabel: 'Process Optimization, Quality Standards & Productivity',
        bankKeys: ['management_analytics_ops', 'management_core'],
        focusSummary: 'Bottleneck elimination, Lean manufacturing, Six Sigma basics, capacity planning, and project scheduling.',
        guidance: makeGuidance(
          ['Process flowcharting & bottleneck identification', 'Capacity utilization calculation', 'Basic project scheduling (Gantt charts & Critical Path)', 'Quality control check-sheeting'],
          ['Lean management and 5S workplace organization', 'Theory of Constraints (TOC)', 'Total Quality Management (TQM) principles', 'Service operations vs manufacturing workflows'],
          ['Map the end-to-end service process of a hospital clinic registration', 'Calculate capacity and identify the bottleneck workstation in a 3-step bakery', 'Draw a Gantt chart for a 6-week office renovation project'],
          ['Service Bottleneck & Process Improvement Map', 'Office Renovation Project Schedule & Gantt Chart'],
          'Direct route to operations manager, production planner, continuous improvement specialist, and consulting tracks.',
          ['Week 1–2: Learn process mapping symbols and bottleneck math', 'Week 3–4: Study Lean tools (5S, waste elimination) and quality basics', 'Week 5–6: Construct a process optimization proposal']
        )
      },
      {
        id: 'bba_tourism_hosp',
        title: '13. BBA Tourism and Hospitality Management',
        foundationLabel: 'Hospitality Operations, Guest Experience & Travel Economics',
        bankKeys: ['management_core', 'management_marketing_hr'],
        focusSummary: 'Hotel front office operations, food and beverage management, itinerary planning, destination marketing, and tourism economics.',
        guidance: makeGuidance(
          ['Hospitality revenue management (RevPAR, ADR)', 'Custom travel itinerary curation', 'Customer satisfaction survey analysis', 'Service recovery and hospitality etiquette'],
          ['Hotel organization departments (Front office, Housekeeping, F&B)', 'Global distribution systems (GDS) and travel portals', 'Sustainable ecotourism principles', 'Event and banquet coordination basics'],
          ['Calculate Occupancy Rate and RevPAR for a 50-room boutique hotel', 'Design a 4-day heritage tourism itinerary with budget and logistics', 'Draft a service recovery response to a dissatisfied hotel guest review'],
          ['Boutique Hotel Revenue & Occupancy Model', 'Regional Cultural Tourism Itinerary & Marketing Guide'],
          'Opens doors to hotel management, resort operations, luxury travel consultancy, airline passenger services, and event tourism.',
          ['Week 1–2: Master hotel KPI math (ADR, RevPAR, Occupancy %)', 'Week 3–4: Study travel logistics, destination branding, and guest service', 'Week 5–6: Build a comprehensive tour package itinerary']
        )
      },
      {
        id: 'bba_healthcare',
        title: '14. BBA Healthcare Management',
        foundationLabel: 'Hospital Operations, Patient Care Logistics & Health Administration',
        bankKeys: ['management_core', 'management_analytics_ops'],
        focusSummary: 'Hospital administration, patient triage flow, healthcare accreditation (NABH), medical records, and health insurance.',
        guidance: makeGuidance(
          ['Hospital bed turnover and patient wait time analysis', 'Healthcare compliance and accreditation awareness', 'Medical billing and TPA claims processing', 'Empathetic patient communication'],
          ['Hospital departmental workflows (OPD, IPD, Emergency, Diagnostics)', 'NABH and JCI healthcare quality standards', 'Ayushman Bharat and health insurance schemes', 'Biomedical waste management protocols'],
          ['Map OPD patient journey from token generation to pharmacy exit', 'Calculate average length of stay (ALOS) from sample hospital admissions', 'Review an insurance claim checklist for surgical pre-authorization'],
          ['Outpatient Department (OPD) Flow Optimization Study', 'Hospital Quality & Patient Safety Audit Checklist'],
          'Prepares students for hospital administrator, healthcare operations executive, health insurance coordinator, and clinic manager roles.',
          ['Week 1–2: Study hospital departmental structure and patient flow', 'Week 3–4: Learn healthcare quality standards and insurance claim cycles', 'Week 5–6: Design a clinic wait-time reduction project']
        )
      },
      {
        id: 'bba_event_mgmt',
        title: '15. BBA Event Management',
        foundationLabel: 'Event Production, Vendor Logistics & Experiential Marketing',
        bankKeys: ['management_marketing_hr', 'management_core'],
        focusSummary: 'Event budgeting, venue selection, stage and AV production, crisis contingency, vendor contracting, and sponsorship marketing.',
        guidance: makeGuidance(
          ['Event budget and cash flow tracking', 'Vendor contract negotiation and SLA tracking', 'Crisis risk mitigation and crowd safety planning', 'Sponsorship proposal pitching'],
          ['Types of events (MICE: Meetings, Incentives, Conferences, Exhibitions)', 'Event production timelines and run-of-show cue sheets', 'Permissions, licenses, and public safety regulations', 'Post-event evaluation and ROI metrics'],
          ['Draft an itemized ₹5,00,000 budget for a corporate tech conference', 'Create a detailed minute-by-minute run-of-show for an award night', 'Design a corporate sponsorship deck with tier benefits (Gold, Silver)'],
          ['Corporate MICE Conference Production Blueprint', 'Comprehensive Event Risk & Safety Contingency Plan'],
          'Prepares students for event planner, conference producer, wedding planner, experiential marketer, and production coordinator roles.',
          ['Week 1–2: Learn event budgeting and vendor contracting basics', 'Week 3–4: Master production timelines, venue layouts, and crowd safety', 'Week 5–6: Create a complete event pitch and run-of-show dossier']
        )
      },
      {
        id: 'bba_ecommerce',
        title: '16. BBA E-Commerce',
        foundationLabel: 'Digital Marketplaces, D2C Growth & Online Operations',
        bankKeys: ['commerce_comp_analytics', 'management_marketing_hr'],
        focusSummary: 'Marketplace seller management, product listing optimization, shopping cart conversion, and logistics fulfillment.',
        guidance: makeGuidance(
          ['E-commerce unit economics modeling', 'Digital merchandising and A/B test setup', 'Customer support SLA tracking', 'Omnichannel inventory integration'],
          ['D2C vs marketplace platforms (Amazon, Flipkart, Shopify)', 'Payment gateway fees and settlement cycles', 'Logistics aggregators and delivery NDR (Non-Delivery Report) management', 'Consumer protection rules in e-commerce'],
          ['Calculate gross margin after commission and logistics on an e-commerce sale', 'Audit an Amazon product page for image, title, and bullet optimization', 'Draft a customer resolution workflow for an unfulfilled shipment'],
          ['D2C E-Commerce Brand Launch Blueprint', 'Marketplace Seller Fee & Profitability Calculator'],
          'Prepares students for e-commerce growth manager, marketplace specialist, category executive, and D2C brand operations roles.',
          ['Week 1–2: Master e-commerce margin and fee calculations', 'Week 3–4: Learn catalog optimization and listing algorithms', 'Week 5–6: Build an end-to-end online store operational plan']
        )
      },
      {
        id: 'bba_family_biz',
        title: '17. BBA Family Business Management',
        foundationLabel: 'Family Governance, Generational Succession & Modernization',
        bankKeys: ['management_core', 'bba_finance_pool'],
        focusSummary: 'Family business constitution, succession planning, conflict resolution, digital modernization, and capital diversification.',
        guidance: makeGuidance(
          ['Family governance structuring', 'Professionalizing family enterprise operations', 'Financial separation of family and business assets', 'Change management and generational dialogue'],
          ['Three-Circle Model of family business (Family, Business, Ownership)', 'Succession planning frameworks and mentorship', 'Modernizing traditional distribution channels with technology', 'Wealth preservation and family office basics'],
          ['Draft a 10-clause family business constitution on roles and dividend policies', 'Identify 3 modernization opportunities for a traditional trading firm', 'Develop a 2-year succession transition plan for a leadership handover'],
          ['Family Enterprise Modernization & Governance Charter', 'Next-Gen Leadership Transition Strategy Report'],
          'Equips next-generation successors, family business consultants, and SME leaders to scale and sustain family enterprises.',
          ['Week 1–2: Study the Three-Circle Model and family governance', 'Week 3–4: Learn succession planning and professionalization techniques', 'Week 5–6: Draft a comprehensive family business modernization plan']
        )
      },
      {
        id: 'bba_fin_services',
        title: '18. BBA Financial Services',
        foundationLabel: 'Wealth Advisory, Non-Banking Finance & Credit Operations',
        bankKeys: ['bba_finance_pool', 'commerce_banking_tax'],
        focusSummary: 'NBFC credit models, microfinance, retail asset financing, insurance distribution, and financial planning.',
        guidance: makeGuidance(
          ['Financial goal planning and asset allocation', 'Credit risk assessment for micro-enterprises', 'Regulatory compliance for NBFCs and brokers', 'Financial product suitability analysis'],
          ['Role of NBFCs and Microfinance Institutions (MFIs) in credit delivery', 'Retail lending products (housing, vehicle, gold, personal loans)', 'SEBI, IRDAI, and RBI regulatory oversight', 'Customer risk profiling and ethical wealth advisory'],
          ['Construct a comprehensive financial plan for a 30-year-old client', 'Analyze non-performing asset (NPA) management strategies for an NBFC', 'Compare credit assessment criteria for salaried vs self-employed borrowers'],
          ['Comprehensive Personal Financial Planning Dossier', 'NBFC Credit Underwriting & Risk Assessment Guide'],
          'Prepares students for financial planner, relationship manager, credit officer in NBFCs, and retail wealth advisor roles.',
          ['Week 1–2: Master financial goal compounding and inflation calculations', 'Week 3–4: Learn credit appraisal and regulatory guidelines', 'Week 5–6: Build a client financial advisory portfolio project']
        )
      },
      {
        id: 'bba_invest_mgmt',
        title: '19. BBA Investment Management',
        foundationLabel: 'Securities Analysis, Asset Allocation & Portfolio Strategy',
        bankKeys: ['bba_finance_pool', 'commerce_banking_tax'],
        focusSummary: 'Equity valuation models, fixed income securities, alternative investments, hedge fund basics, and portfolio rebalancing.',
        guidance: makeGuidance(
          ['Fundamental equity analysis (DCF, Multiples)', 'Bond yield and duration calculation', 'Portfolio performance evaluation (Sharpe, Treynor ratios)', 'Macroeconomic trend analysis for investment'],
          ['Efficient Market Hypothesis (EMH) and behavioral finance', 'Capital Asset Pricing Model (CAPM) and Beta risk', 'Alternative asset classes (Real Estate, Commodities, Private Equity)', 'Active vs passive indexing and ETF strategies'],
          ['Value a listed equity stock using P/E and EV/EBITDA multiples', 'Calculate the Macaulay duration and price volatility of a 5-year bond', 'Backtest a 50/30/20 equity-debt-gold portfolio over 3 historical years'],
          ['Public Company Fundamental Equity Valuation Report', 'Multi-Asset Class Portfolio Rebalancing Simulator'],
          'Prepares students for equity research associate, junior portfolio manager, investment analyst, and family office investment specialist roles.',
          ['Week 1–2: Master equity valuation multiples and discounted cash flow', 'Week 3–4: Study fixed income mathematics and portfolio risk metrics', 'Week 5–6: Create a comprehensive investment portfolio recommendation']
        )
      },
      {
        id: 'bba_fintech',
        title: '20. BBA FinTech',
        foundationLabel: 'Digital Payments, RegTech & Technology-Driven Finance',
        bankKeys: ['commerce_comp_analytics', 'bba_finance_pool'],
        focusSummary: 'Payment gateways, digital neo-banking, algorithmic credit scoring, blockchain smart contracts, and financial APIs.',
        guidance: makeGuidance(
          ['Fintech product journey mapping', 'API transaction flow understanding', 'Digital lending risk metrics (Delinquency, DPD)', 'Regulatory sandbox compliance awareness'],
          ['India Stack architecture (Aadhaar, UPI, DigiLocker, Account Aggregator)', 'Blockchain distributed ledgers and tokenization', 'Robo-advisory and algorithmic trading basics', 'Cybersecurity and financial data privacy norms'],
          ['Map the end-to-end API communication for an online UPI payment', 'Analyze the business model of an Indian neo-bank', 'Evaluate credit scoring algorithms using non-traditional smartphone data'],
          ['FinTech Product Architecture & Flow Blueprint', 'Digital Micro-Lending Risk & Unit Economics Study'],
          'Direct pathway to fintech product associate, growth manager in payments, digital lending operations, and regtech consulting.',
          ['Week 1–2: Study payment gateway flows and India Stack infrastructure', 'Week 3–4: Learn digital lending mechanics and neo-banking models', 'Week 5–6: Design a fintech digital product specification deck']
        )
      },
      {
        id: 'bba_bus_intel',
        title: '21. BBA Business Intelligence',
        foundationLabel: 'Enterprise Data Strategy, Dashboards & Decision Analytics',
        bankKeys: ['management_analytics_ops', 'commerce_comp_analytics'],
        focusSummary: 'Data warehousing concepts, business intelligence tools (Power BI, Tableau concepts), executive dashboarding, and KPI architecture.',
        guidance: makeGuidance(
          ['Data modeling and relational table logic', 'Executive dashboard wireframing', 'Formulating actionable business metrics and alert triggers', 'Storytelling with enterprise data'],
          ['OLAP cubes and business intelligence architecture', 'Data visualization best practices and color psychology', 'KPI cascading across executive, managerial, and operational tiers', 'Data governance, security, and ethical reporting'],
          ['Design a mock executive dashboard wireframe for a retail chain CEO', 'Transform raw customer transaction logs into a monthly sales summary table', 'Identify 3 operational anomalies from a multi-store revenue dataset'],
          ['Enterprise Executive Dashboard Wireframe & KPI Dictionary', 'Retail Store Performance Anomaly Detection Report'],
          'Prepares students for BI analyst, business intelligence consultant, reporting manager, and corporate strategy analyst roles.',
          ['Week 1–2: Master data visualization principles and KPI definitions', 'Week 3–4: Learn relational table logic and dashboard layout design', 'Week 5–6: Build an executive BI presentation and metric dictionary']
        )
      },
      {
        id: 'bba_corporate_other',
        title: '22. BBA Corporate Management / Other',
        foundationLabel: 'Strategic Leadership, Corporate Policy & Enterprise Management',
        bankKeys: ['management_core', 'management_marketing_hr'],
        focusSummary: 'Corporate restructuring, strategic planning, cross-functional leadership, enterprise risk, and corporate sustainability (ESG).',
        guidance: makeGuidance(
          ['Strategic roadmap formulation', 'Cross-functional project leadership', 'Corporate stakeholder management', 'Environmental, Social & Governance (ESG) compliance'],
          ['Porter Five Forces competitive analysis', 'Corporate governance codes and board accountability', 'Mergers and acquisitions (M&A) strategic rationale', 'Change management frameworks (Kotter 8-step model)'],
          ['Conduct an industry competitive analysis using Porter Five Forces', 'Evaluate the strategic synergy of a high-profile corporate merger', 'Draft an ESG sustainability initiative for a manufacturing enterprise'],
          ['Corporate Competitive Strategy & Industry Structure Report', 'Enterprise Change Management & ESG Roadmap'],
          'Broad foundation for corporate strategy, executive trainee programs, management consulting, and MBA preparation.',
          ['Week 1–2: Study competitive strategy and industry structure models', 'Week 3–4: Learn corporate governance, M&A basics, and ESG principles', 'Week 5–6: Present an enterprise strategic growth roadmap']
        )
      }
    ]
  }
];
`;

fs.writeFileSync('/tmp/cat_p2.ts', code, 'utf8');
console.log('cat_p2 written successfully');
