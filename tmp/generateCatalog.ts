import * as fs from 'fs';
import * as path from 'path';

// Script to generate the comprehensive, fully-typed degreeDiplomaCatalogData.ts
// containing B.Com (16), BBA (22), BCA (18), B.Tech (30), B.Sc (26), BA (18),
// Medical & Healthcare (31), Law (5 courses: LLB, BA LLB, BBA LLB, B.Com LLB, B.Sc LLB),
// and Diploma courses.

const content = `import { DegreeOrDiplomaTrack } from '../types';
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

export const DEGREE_DIPLOMA_CATALOG_EXPANDED: CourseOption[] = [
  // =========================================================================
  // A. COMMERCE (B.COM - ALL 16 SPECIALIZATIONS)
  // =========================================================================
  {
    id: 'bcom',
    track: 'Degree',
    categoryTitle: 'A. Commerce',
    title: 'B.Com (Bachelor of Commerce)',
    shortTag: 'Commerce, Accounting & Finance',
    description:
      'Foundational commercial arithmetic, basic accounting logic, economics, banking awareness, and modern commerce tools.',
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
          ['Incoterms understanding (FOB, CIF)', 'Foreign exchange rate calculations', 'Trade documentation literacy (Bill of Lading, LC)', 'Cross-cultural market analysis'],
          ['Balance of Payments and Trade deficits', 'Role of WTO, IMF, and regional trade blocs', 'Hedging currency risk basics', 'Customs duties and bonded warehousing'],
          ['Compare FOB vs CIF pricing for an overseas handicraft shipment', 'Calculate currency conversion gain/loss on a delayed export bill', 'Map the shipping route and documents for a tea export consignment'],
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
        title: '16. B.Com Auditing & Other Specialization',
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
  }
];
`;

fs.writeFileSync('/tmp/cat_p1.ts', content, 'utf8');
console.log('cat_p1 written successfully');
