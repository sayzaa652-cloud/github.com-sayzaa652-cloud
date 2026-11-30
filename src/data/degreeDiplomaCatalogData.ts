import { DegreeOrDiplomaTrack } from '../types';
import { CourseOption, DomainQuestionBankKey, GuidanceMetadata, SpecializationOption } from './degreeDiplomaCatalog';

export const ALL_COURSES_CATALOG: CourseOption[] = [
  {
    "id": "bcom",
    "track": "Degree",
    "categoryTitle": "A. Commerce",
    "title": "B.Com (Bachelor of Commerce)",
    "shortTag": "Commerce, Accounting & Finance",
    "description": "Foundational commercial arithmetic, basic accounting logic, economics, banking awareness, and modern commerce tools.",
    "specializations": [
      {
        "id": "bcom_general",
        "title": "B.Com General",
        "foundationLabel": "Commerce, Economics & Business Arithmetic Foundation",
        "bankKeys": [
          "commerce_core",
          "commerce_banking_tax"
        ],
        "focusSummary": "Everyday business math, fundamental accounting principles, microeconomics, and commercial banking.",
        "guidance": {
          "skillsToDevelop": [
            "Spreadsheet calculation & profit-loss analysis",
            "Basic financial statement literacy",
            "Business communication",
            "GST & tax awareness"
          ],
          "suggestedTopics": [
            "Percentages, ratios & interest calculations",
            "Assets, liabilities & basic accounting equations",
            "Demand, supply & market prices",
            "Types of banks & digital payment systems"
          ],
          "practicalActivities": [
            "Prepare a monthly household/student budget in a spreadsheet",
            "Compare simple vs compound interest savings examples",
            "Read a simple retail invoice and identify GST components"
          ],
          "projectSuggestions": [
            "Personal Expense & Savings Tracker Sheet",
            "Small Retail Store Profit Margin Study"
          ],
          "careerRelevance": "Builds strong readiness for corporate accounting, banking exams, MBA/CA/CMA foundations, and business operations roles.",
          "roadmapSteps": [
            "Week 1–2: Strengthen percentages, ratios, and basic profit/loss math",
            "Week 3–4: Practice core accounting terms (assets, revenue, expenses)",
            "Week 5–6: Build an Excel/Sheets monthly ledger mini-project"
          ]
        }
      },
      {
        "id": "bcom_acc_finance",
        "title": "Accounting & Finance",
        "foundationLabel": "Financial Logic, Ratios & Economics Foundation",
        "bankKeys": [
          "commerce_core",
          "commerce_banking_tax"
        ],
        "focusSummary": "Financial statements, time value of money, banking, cost concepts, and investment fundamentals.",
        "guidance": {
          "skillsToDevelop": [
            "Balance sheet & cash-flow comprehension",
            "Financial ratio interpretation",
            "Spreadsheet modeling basics",
            "Risk vs return reasoning"
          ],
          "suggestedTopics": [
            "Accounting equation & double-entry logic",
            "Simple/compound interest & discounting basics",
            "Capital vs revenue expenditure",
            "Basics of equity, bonds, and mutual funds"
          ],
          "practicalActivities": [
            "Analyze 3 simple company revenue & expense summaries",
            "Calculate break-even units for a small campus stall",
            "Compare fixed deposit returns across 3 time periods"
          ],
          "projectSuggestions": [
            "Campus Canteen Break-Even Financial Model",
            "Mutual Fund vs Fixed Deposit Risk Comparison Brief"
          ],
          "careerRelevance": "Directly supports careers in corporate finance, audit support, CA/CFA/ACCA preparation, and financial analyst roles.",
          "roadmapSteps": [
            "Week 1–2: Master ratios, compound interest, and percentage changes",
            "Week 3–4: Learn income statement vs balance sheet differences",
            "Week 5–6: Build a 12-month cash flow sheet"
          ]
        }
      },
      {
        "id": "bcom_comp_app",
        "title": "Computer Applications (B.Com CA)",
        "foundationLabel": "Commerce Foundation + Computing Logic Intro",
        "bankKeys": [
          "commerce_comp_analytics",
          "commerce_core"
        ],
        "focusSummary": "Combines business & accounting foundations with spreadsheets, databases, and introductory computing logic.",
        "guidance": {
          "skillsToDevelop": [
            "Spreadsheet formulas (SUMIF, VLOOKUP/XLOOKUP)",
            "Basic database & SQL table logic",
            "Digital billing & ERP awareness",
            "Logical problem solving"
          ],
          "suggestedTopics": [
            "Basic accounting & inventory logic",
            "Number systems & binary basics",
            "Tables, primary keys & structured business data",
            "Spreadsheet automation & chart visualization"
          ],
          "practicalActivities": [
            "Design an inventory table with SKU, stock, and reorder alerts",
            "Create a sales summary dashboard using pivot tables",
            "Write 5 simple filtering queries on a sample sales table"
          ],
          "projectSuggestions": [
            "Automated Student Bookstore Billing Sheet",
            "Small Business Sales & Inventory Database Design"
          ],
          "careerRelevance": "Prepares students for MIS executive, ERP analyst, e-commerce operations, and fintech support roles.",
          "roadmapSteps": [
            "Week 1–2: Practice core commerce math and spreadsheet formulas",
            "Week 3–4: Learn relational table concepts & data cleaning",
            "Week 5–6: Combine billing records with automated charts"
          ]
        }
      },
      {
        "id": "bcom_banking_finance",
        "title": "Banking & Finance",
        "foundationLabel": "Banking Systems, Money & Quantitative Foundation",
        "bankKeys": [
          "commerce_banking_tax",
          "commerce_core"
        ],
        "focusSummary": "Focuses on central & commercial banking, credit concepts, interest calculations, and financial awareness.",
        "guidance": {
          "skillsToDevelop": [
            "Interest & EMI calculation accuracy",
            "Understanding RBI & banking functions",
            "Credit risk & KYC compliance basics",
            "Clear customer financial advisory communication"
          ],
          "suggestedTopics": [
            "Functions of RBI & commercial banks",
            "Repo rate, inflation & savings basics",
            "UPI, NEFT, RTGS & digital banking security",
            "Loan principal, tenure & EMI basics"
          ],
          "practicalActivities": [
            "Compare NEFT, RTGS, IMPS, and UPI limits and use cases",
            "Calculate total interest paid on a mock education loan",
            "List documents needed for bank KYC verification"
          ],
          "projectSuggestions": [
            "Education Loan Repayment Comparison Calculator",
            "Digital Banking Safety Awareness Guide"
          ],
          "careerRelevance": "Ideal stepping stone for retail banking, NBFCs, insurance, IBPS/SBI preparation, and wealth operations.",
          "roadmapSteps": [
            "Week 1–2: Solidify interest, percentage, and inflation concepts",
            "Week 3–4: Study Indian banking & payment instruments",
            "Week 5–6: Build an EMI comparison sheet"
          ]
        }
      },
      {
        "id": "bcom_fin_markets",
        "title": "Financial Markets",
        "foundationLabel": "Capital Markets, Statistics & Economics Foundation",
        "bankKeys": [
          "commerce_banking_tax",
          "commerce_comp_analytics"
        ],
        "focusSummary": "Stock exchanges, SEBI basics, index calculation logic, risk diversification, and market data interpretation.",
        "guidance": {
          "skillsToDevelop": [
            "Market chart & percentage-return reading",
            "Diversification & risk assessment",
            "Macroeconomic news literacy",
            "Data table interpretation"
          ],
          "suggestedTopics": [
            "Primary vs secondary markets (IPO vs Stock Exchange)",
            "Role of SEBI & stock indices (Nifty/Sensex)",
            "Dividends, P/E intuition & market capitalization",
            "Bonds vs equities risk-return tradeoff"
          ],
          "practicalActivities": [
            "Track 5 public stocks on paper for 2 weeks and compute % return",
            "Compare a diversified basket vs single-stock volatility",
            "Read one RBI monetary policy summary in plain language"
          ],
          "projectSuggestions": [
            "Paper Portfolio Tracker with Diversification Breakdown",
            "IPO Process Visual Flowchart"
          ],
          "careerRelevance": "Builds readiness for equity research support, brokerage operations, fintech, and NISM certifications.",
          "roadmapSteps": [
            "Week 1–2: Practice percentage gains, averages, and chart reading",
            "Week 3–4: Understand equity, debt, and index fundamentals",
            "Week 5–6: Build a paper investment return log"
          ]
        }
      },
      {
        "id": "bcom_taxation",
        "title": "Taxation",
        "foundationLabel": "Commercial Arithmetic, Tax Concepts & Accounting Foundation",
        "bankKeys": [
          "commerce_banking_tax",
          "commerce_core"
        ],
        "focusSummary": "Direct vs indirect tax intuition, GST slabs, income slabs, deductions logic, and compliance basics.",
        "guidance": {
          "skillsToDevelop": [
            "Tax slab calculation accuracy",
            "Invoice & GST compliance awareness",
            "Record-keeping & documentation discipline",
            "Ethical financial reporting"
          ],
          "suggestedTopics": [
            "Direct tax (Income Tax) vs Indirect tax (GST)",
            "Gross income vs taxable income basics",
            "CGST, SGST, IGST concepts for intra vs inter-state sales",
            "TDS purpose in simple payroll scenarios"
          ],
          "practicalActivities": [
            "Identify CGST+SGST vs IGST on sample purchase bills",
            "Compute tax on a sample annual income slab worksheet",
            "Organize sample receipts by deductible categories"
          ],
          "projectSuggestions": [
            "Small Business GST Invoice Simulator",
            "Salaried Employee Tax Regime Comparison Sheet"
          ],
          "careerRelevance": "Supports careers in tax consultancy, GST compliance, accounting firms, and corporate finance teams.",
          "roadmapSteps": [
            "Week 1–2: Practice percentage & slab-wise calculations",
            "Week 3–4: Learn GST & Income Tax core terminology",
            "Week 5–6: Build a GST invoice & tax calculator template"
          ]
        }
      },
      {
        "id": "bcom_bus_analytics",
        "title": "Business Analytics",
        "foundationLabel": "Commerce + Statistics & Data Interpretation Foundation",
        "bankKeys": [
          "commerce_comp_analytics",
          "commerce_core"
        ],
        "focusSummary": "Combines business metrics with averages, percentages, charts, and introductory data-driven decision making.",
        "guidance": {
          "skillsToDevelop": [
            "Data cleaning & summary statistics",
            "Chart selection & KPI interpretation",
            "Spreadsheet pivot tables",
            "Structured business storytelling"
          ],
          "suggestedTopics": [
            "Mean, median, mode & basic dispersion",
            "Conversion rate, churn & revenue growth metrics",
            "Reading bar, line, and scatter charts accurately",
            "Basic SQL/filter concepts for business tables"
          ],
          "practicalActivities": [
            "Summarize a 50-row sales CSV using averages and top categories",
            "Spot seasonal trends from a 12-month revenue chart",
            "Write 3 actionable recommendations from a store data table"
          ],
          "projectSuggestions": [
            "E-Commerce Order Trends Dashboard (Spreadsheet)",
            "Customer Retention & Discount Impact Study"
          ],
          "careerRelevance": "Bridges commerce degrees with high-demand business analyst, pricing analyst, and operations analytics careers.",
          "roadmapSteps": [
            "Week 1–2: Strengthen mean, median, percentage change, and chart reading",
            "Week 3–4: Practice pivot tables & KPI formulas",
            "Week 5–6: Present a 1-page data story on retail sales"
          ]
        }
      },
      {
        "id": "bcom_auditing",
        "title": "Auditing & Corporate Governance",
        "foundationLabel": "Accounting Logic, Internal Controls & Ethics Foundation",
        "bankKeys": [
          "commerce_core",
          "commerce_banking_tax"
        ],
        "focusSummary": "Verification principles, internal checks, vouching intuition, corporate ethics, and transparency basics.",
        "guidance": {
          "skillsToDevelop": [
            "Attention to numerical discrepancy",
            "Verification & documentation trails",
            "Understanding corporate ethics & governance",
            "Structured report writing"
          ],
          "suggestedTopics": [
            "Purpose of internal vs external audit",
            "Vouching & physical verification basics",
            "Segregation of duties to prevent errors/fraud",
            "Board accountability & shareholder protection"
          ],
          "practicalActivities": [
            "Cross-check 10 mock receipts against a ledger list to spot 2 mismatches",
            "Design a 5-step approval checklist for club purchases",
            "Compare roles of an accountant vs an auditor"
          ],
          "projectSuggestions": [
            "College Club Expense Audit & Control Checklist",
            "Mock Voucher Verification Case Log"
          ],
          "careerRelevance": "Prepares graduates for audit associate roles, internal control teams, and CA/CS/CIA pathways.",
          "roadmapSteps": [
            "Week 1–2: Reinforce accounting equation & reconciliation logic",
            "Week 3–4: Learn audit trail & internal check principles",
            "Week 5–6: Complete a sample reconciliation exercise"
          ]
        }
      },
      {
        "id": "bcom_finance",
        "title": "9. B.Com Finance",
        "foundationLabel": "Corporate Finance & Valuation Foundations",
        "bankKeys": [
          "bba_finance_pool",
          "commerce_core"
        ],
        "focusSummary": "Working capital, time value of money, capital budgeting, and commercial investment decision making.",
        "guidance": {
          "skillsToDevelop": [
            "Discounted cash flow modeling",
            "Ratio interpretation (ROE, ROIC)",
            "Capital structure evaluation",
            "Financial statement analysis"
          ],
          "suggestedTopics": [
            "Net present value and IRR",
            "Cost of capital and debt-equity mix",
            "Operating vs financial leverage",
            "Working capital management"
          ],
          "practicalActivities": [
            "Calculate payback period and NPV for two small project alternatives",
            "Compare annual financial reports of two public FMCG companies",
            "Compute working capital cycle for a retail business"
          ],
          "projectSuggestions": [
            "Capital Budgeting Project Evaluator",
            "Corporate Financial Health Dashboard"
          ],
          "careerRelevance": "Prepares students for corporate treasury, financial planning and analysis (FP&A), and investment support careers.",
          "roadmapSteps": [
            "Week 1–2: Master time value of money & discounting formulas",
            "Week 3–4: Study financial ratios and leverage",
            "Week 5–6: Construct an investment valuation model"
          ]
        }
      },
      {
        "id": "bcom_intl_bus",
        "title": "10. B.Com International Business",
        "foundationLabel": "Global Trade, Forex & Supply Chain Fundamentals",
        "bankKeys": [
          "management_core",
          "commerce_core"
        ],
        "focusSummary": "Export-import procedures, foreign exchange, tariffs, WTO trade agreements, and cross-border logistics.",
        "guidance": {
          "skillsToDevelop": [
            "Incoterms understanding (FOB, CIF)",
            "Foreign exchange rate calculations",
            "Trade documentation literacy",
            "Cross-cultural market analysis"
          ],
          "suggestedTopics": [
            "Balance of Payments and Trade deficits",
            "Role of WTO, IMF, and regional trade blocs",
            "Hedging currency risk basics",
            "Customs duties and bonded warehousing"
          ],
          "practicalActivities": [
            "Compare FOB vs CIF pricing for an overseas handicraft shipment",
            "Calculate currency conversion gain/loss on an export bill",
            "Map the shipping route and documents for a tea export consignment"
          ],
          "projectSuggestions": [
            "Export-Import Documentation Checklist Guide",
            "Global Commodity Forex Risk Analysis"
          ],
          "careerRelevance": "Prepares students for export-import management, customs clearance, shipping logistics, and multinational trading houses.",
          "roadmapSteps": [
            "Week 1–2: Master currency exchange arithmetic and Incoterms",
            "Week 3–4: Study Letters of Credit and export documentation",
            "Week 5–6: Design a mock export consignment plan"
          ]
        }
      },
      {
        "id": "bcom_corp_sec",
        "title": "11. B.Com Corporate Secretaryship",
        "foundationLabel": "Company Law, Secretarial Practice & Corporate Governance",
        "bankKeys": [
          "law_contracts_commercial",
          "commerce_core"
        ],
        "focusSummary": "Companies Act provisions, board meetings, minutes drafting, compliance filings, and secretarial audit.",
        "guidance": {
          "skillsToDevelop": [
            "Statutory compliance tracking",
            "Minutes of meeting drafting",
            "RoC (Registrar of Companies) e-filing awareness",
            "Corporate ethical governance"
          ],
          "suggestedTopics": [
            "Types of resolutions (ordinary vs special)",
            "Board composition and independent director rules",
            "Annual General Meeting (AGM) timelines",
            "Corporate social responsibility (CSR) mandates"
          ],
          "practicalActivities": [
            "Draft notice and agenda for an imaginary company AGM",
            "List essential compliance steps for registering a private limited company",
            "Verify a sample board resolution for bank borrowing"
          ],
          "projectSuggestions": [
            "Mock Corporate AGM Agenda & Minutes Dossier",
            "Private Company Incorporation Step-by-Step Guide"
          ],
          "careerRelevance": "Prepares students for Company Secretary (CS) professional track, corporate compliance, and legal secretarial roles.",
          "roadmapSteps": [
            "Week 1–2: Study company formation and Memorandum/Articles",
            "Week 3–4: Practice meeting notices and resolution drafting",
            "Week 5–6: Complete a secretarial compliance checklist"
          ]
        }
      },
      {
        "id": "bcom_ecommerce",
        "title": "12. B.Com E-Commerce",
        "foundationLabel": "Digital Commerce, Payment Gateways & Logistics",
        "bankKeys": [
          "commerce_comp_analytics",
          "management_analytics_ops"
        ],
        "focusSummary": "Online marketplace operations, shopping carts, payment gateways, returns management, and digital retail analytics.",
        "guidance": {
          "skillsToDevelop": [
            "E-commerce unit economics calculation",
            "Payment gateway fee reconciliation",
            "Order fulfillment workflow mapping",
            "Conversion rate optimization"
          ],
          "suggestedTopics": [
            "B2B, B2C, D2C retail models",
            "Payment aggregators vs gateways",
            "Dropshipping vs inventory-led logistics",
            "Consumer protection in digital transactions"
          ],
          "practicalActivities": [
            "Compare commission fees across 3 major online seller platforms",
            "Map order lifecycle from checkout to last-mile doorstep delivery",
            "Calculate return-to-origin (RTO) financial loss on sample apparel orders"
          ],
          "projectSuggestions": [
            "D2C Brand Unit Economics Model",
            "E-Commerce Marketplace Vendor Onboarding Guide"
          ],
          "careerRelevance": "Equips graduates for roles in e-commerce marketplace operations, digital cataloging, order fulfillment, and online sales management.",
          "roadmapSteps": [
            "Week 1–2: Master e-commerce commission & shipping fee calculations",
            "Week 3–4: Study payment gateway flows and chargebacks",
            "Week 5–6: Build an online product catalog margin sheet"
          ]
        }
      },
      {
        "id": "bcom_prof_acc",
        "title": "13. B.Com Professional Accounting",
        "foundationLabel": "Advanced Financial Accounting, Costing & Ind AS / IFRS",
        "bankKeys": [
          "commerce_core",
          "foundation_accountancy"
        ],
        "focusSummary": "Accounting standards, Ind AS principles, marginal costing, cash flows, and consolidation of accounts.",
        "guidance": {
          "skillsToDevelop": [
            "Double-entry ledger precision",
            "Preparation of manufacturing and P&L accounts",
            "Cost-volume-profit analysis",
            "Journal entry mastery for adjustments"
          ],
          "suggestedTopics": [
            "Revenue recognition principles (Ind AS 115)",
            "Inventory valuation methods (FIFO, Weighted Average)",
            "Provisions vs reserves accounting",
            "Operating vs financing cash flow categorization"
          ],
          "practicalActivities": [
            "Prepare a complete 10-entry trial balance with closing adjustments",
            "Calculate contribution margin and break-even point for a dual-product firm",
            "Reconcile cost accounts with financial accounts"
          ],
          "projectSuggestions": [
            "Comprehensive Financial Statement Closing Model",
            "Dual-Product Break-Even & Margin Simulator"
          ],
          "careerRelevance": "Directly aligns with CA Foundation/Inter, CMA Intermediate, and ACCA professional accounting qualification tracks.",
          "roadmapSteps": [
            "Week 1–2: Perfect trial balance adjustments and accrued items",
            "Week 3–4: Learn standard costing and variance analysis",
            "Week 5–6: Prepare a full corporate financial statement suite"
          ]
        }
      },
      {
        "id": "bcom_bus_mgmt",
        "title": "14. B.Com Business Management",
        "foundationLabel": "Organizational Strategy, Commercial Management & Leadership",
        "bankKeys": [
          "management_core",
          "commerce_core"
        ],
        "focusSummary": "Business enterprise management, organizational structure, commercial contracts, and enterprise operations.",
        "guidance": {
          "skillsToDevelop": [
            "Organizational chart structuring",
            "Delegation and departmental coordination",
            "Cost control and productivity monitoring",
            "Commercial negotiation skills"
          ],
          "suggestedTopics": [
            "Mintzberg managerial roles",
            "Centralized vs decentralized organizational designs",
            "MBO (Management by Objectives) frameworks",
            "Conflict resolution and negotiation dynamics"
          ],
          "practicalActivities": [
            "Design a departmental structure for a 50-person distribution company",
            "Formulate SMART goals for a sales team quarter",
            "Analyze a case study on organizational change"
          ],
          "projectSuggestions": [
            "Mid-Size Wholesale Enterprise Management Blueprint",
            "Managerial Decision-Making Framework Report"
          ],
          "careerRelevance": "Prepares students for general management, business operations, branch management, and MBA pathway.",
          "roadmapSteps": [
            "Week 1–2: Study management principles and organizational structures",
            "Week 3–4: Practice managerial decision trees and goal setting",
            "Week 5–6: Build a departmental operational plan"
          ]
        }
      },
      {
        "id": "bcom_invest_mgmt",
        "title": "15. B.Com Investment Management",
        "foundationLabel": "Portfolio Theory, Asset Classes & Wealth Management",
        "bankKeys": [
          "bba_finance_pool",
          "commerce_banking_tax"
        ],
        "focusSummary": "Mutual funds, portfolio diversification, fixed income instruments, equity valuation, and risk profiling.",
        "guidance": {
          "skillsToDevelop": [
            "Risk-return profile matching",
            "Mutual fund factsheet reading (TER, NAV, Alpha, Beta)",
            "Asset allocation modeling",
            "Bond yield to maturity (YTM) calculation"
          ],
          "suggestedTopics": [
            "Modern Portfolio Theory and efficient frontiers",
            "Active vs passive index investing (ETFs)",
            "Credit rating scales (AAA to D)",
            "Systematic Investment Plans (SIP) compounding power"
          ],
          "practicalActivities": [
            "Compare Sharpe ratios of 3 large-cap equity mutual funds",
            "Construct a balanced 60/40 equity-debt mock portfolio",
            "Calculate the real inflation-adjusted return on a fixed deposit"
          ],
          "projectSuggestions": [
            "Balanced Wealth Advisory Portfolio Plan",
            "Mutual Fund Performance Comparison Engine"
          ],
          "careerRelevance": "Prepares students for wealth advisory, retail brokerage, mutual fund distribution, and NISM/CFP certifications.",
          "roadmapSteps": [
            "Week 1–2: Master compounding, inflation adjustment, and NAV math",
            "Week 3–4: Learn asset classes, risk ratings, and fund factsheets",
            "Week 5–6: Build a personalized investment allocation model"
          ]
        }
      },
      {
        "id": "bcom_fintech",
        "title": "16. B.Com FinTech",
        "foundationLabel": "Digital Payments, Open Banking & Financial Technology",
        "bankKeys": [
          "commerce_comp_analytics",
          "bba_finance_pool"
        ],
        "focusSummary": "UPI architecture, digital lending algorithms, neo-banking, blockchain ledgers, and financial data APIs.",
        "guidance": {
          "skillsToDevelop": [
            "Digital payment flow analysis (NPCI, UPI, BBPS)",
            "Fintech business model unit economics",
            "API integration literacy",
            "Cyber fraud prevention in finance"
          ],
          "suggestedTopics": [
            "How UPI 2-factor authentication and tokenization work",
            "Alternative credit scoring in digital micro-lending",
            "Smart contracts and decentralized ledger basics",
            "Account Aggregator framework in Indian banking"
          ],
          "practicalActivities": [
            "Trace step-by-step transaction route for an offline QR payment",
            "Analyze how a Buy Now Pay Later (BNPL) firm earns revenue",
            "Evaluate KYC security risks in mobile wallet onboarding"
          ],
          "projectSuggestions": [
            "Digital Payments Flow Architectural Guide",
            "BNPL vs Credit Card Unit Economics Study"
          ],
          "careerRelevance": "Bridges commerce graduates with high-growth fintech startups, digital payment aggregators, and tech banking units.",
          "roadmapSteps": [
            "Week 1–2: Learn payment rails and transaction fee models",
            "Week 3–4: Study digital lending, credit scoring, and open banking",
            "Week 5–6: Design a fintech digital wallet workflow project"
          ]
        }
      }
    ]
  },
  {
    "id": "bba",
    "track": "Degree",
    "categoryTitle": "B. Management",
    "title": "BBA (Bachelor of Business Administration)",
    "shortTag": "Management, Leadership & Strategy",
    "description": "Foundational business economics, management thinking, marketing intuition, HR concepts, and quantitative decision making.",
    "specializations": [
      {
        "id": "bba_general",
        "title": "BBA General",
        "foundationLabel": "Business Management, Economics & Quantitative Foundation",
        "bankKeys": [
          "management_core",
          "management_marketing_hr"
        ],
        "focusSummary": "Core management functions (planning, organizing, leading, controlling), business economics, and team leadership.",
        "guidance": {
          "skillsToDevelop": [
            "Structured problem framing",
            "Team coordination & communication",
            "Basic financial & market reasoning",
            "Presentation skills"
          ],
          "suggestedTopics": [
            "POSDCORB / 4 functions of management",
            "SWOT analysis & competitor awareness",
            "Customer value & basic pricing logic",
            "Organizational structure & leadership styles"
          ],
          "practicalActivities": [
            "Write a 1-page SWOT analysis for a local coffee shop or startup",
            "Plan a simple budget and task schedule for a college event",
            "Interview a small local business owner about daily challenges"
          ],
          "projectSuggestions": [
            "Local Business SWOT & Growth Plan",
            "College Event Operations & Budget Blueprint"
          ],
          "careerRelevance": "Equips students for management trainee roles, MBA preparation, consulting support, and entrepreneurship.",
          "roadmapSteps": [
            "Week 1–2: Understand core business & economic terms",
            "Week 3–4: Practice SWOT and case-study breakdown",
            "Week 5–6: Lead or design an event/business mini-plan"
          ]
        }
      },
      {
        "id": "bba_finance",
        "title": "Finance",
        "foundationLabel": "Corporate Finance Basics, Ratios & Economics Foundation",
        "bankKeys": [
          "management_core",
          "commerce_banking_tax"
        ],
        "focusSummary": "Business budgeting, working capital intuition, investment evaluation basics, and financial markets.",
        "guidance": {
          "skillsToDevelop": [
            "Budget planning & variance tracking",
            "Time value of money calculations",
            "Spreadsheet financial modeling",
            "Strategic capital allocation thinking"
          ],
          "suggestedTopics": [
            "Revenue, profit margin & working capital",
            "Debt vs equity financing basics",
            "Payback period & simple ROI intuition",
            "Financial risk & diversification"
          ],
          "practicalActivities": [
            "Calculate ROI and payback period for buying a Rs. 50,000 printer for a shop",
            "Compare bootstrapping vs bank loan for a micro-venture",
            "Track monthly fixed vs variable costs in a worksheet"
          ],
          "projectSuggestions": [
            "Startup 6-Month Cash Burn & Break-Even Sheet",
            "Loan vs Equity Funding Case Comparison"
          ],
          "careerRelevance": "Prepares graduates for corporate finance analyst, wealth advisory, treasury, and MBA Finance tracks.",
          "roadmapSteps": [
            "Week 1–2: Master ROI, margin, and interest calculations",
            "Week 3–4: Learn working capital & funding options",
            "Week 5–6: Build a 6-month business budget"
          ]
        }
      },
      {
        "id": "bba_marketing",
        "title": "Marketing",
        "foundationLabel": "Consumer Behavior, 4Ps & Market Research Foundation",
        "bankKeys": [
          "management_marketing_hr",
          "management_core"
        ],
        "focusSummary": "Marketing mix (4Ps), segmentation/targeting/positioning, customer psychology, and campaign metrics.",
        "guidance": {
          "skillsToDevelop": [
            "Customer empathy & survey design",
            "Clear value-proposition writing",
            "Campaign metric analysis (CTR, conversion)",
            "Brand positioning thinking"
          ],
          "suggestedTopics": [
            "Product, Price, Place, Promotion (4Ps)",
            "STP: Segmentation, Targeting, Positioning",
            "Customer journey & retention vs acquisition",
            "Qualitative vs quantitative market research"
          ],
          "practicalActivities": [
            "Design a 5-question survey to test demand for a student service",
            "Compare pricing & positioning of 2 rival smartphone brands",
            "Draft 3 customer personas for an eco-friendly notebook brand"
          ],
          "projectSuggestions": [
            "New Campus Product Launch 4Ps Strategy Deck",
            "Consumer Survey & Positioning Report"
          ],
          "careerRelevance": "Opens paths in brand management, product marketing, sales strategy, market research, and advertising.",
          "roadmapSteps": [
            "Week 1–2: Learn 4Ps, STP, and customer journey concepts",
            "Week 3–4: Practice calculating conversion rates & CAC basics",
            "Week 5–6: Run a mini-survey and summarize insights"
          ]
        }
      },
      {
        "id": "bba_hr",
        "title": "Human Resources (HR)",
        "foundationLabel": "People Management, Organizational Behavior & Communication Foundation",
        "bankKeys": [
          "management_marketing_hr",
          "management_core"
        ],
        "focusSummary": "Recruitment basics, motivation theories, training & onboarding, workplace communication, and team culture.",
        "guidance": {
          "skillsToDevelop": [
            "Active listening & structured interviewing",
            "Conflict resolution & empathy",
            "Clear policy & role-description writing",
            "Basic HR metrics (attrition, attendance)"
          ],
          "suggestedTopics": [
            "Recruitment & selection workflow",
            "Intrinsic vs extrinsic motivation basics",
            "Performance feedback vs appraisal concepts",
            "Workplace ethics & diversity"
          ],
          "practicalActivities": [
            "Draft a clear job description for a campus volunteer coordinator",
            "Create a 5-question structured interview scorecard",
            "Outline a 1-week onboarding checklist for a new intern"
          ],
          "projectSuggestions": [
            "Student Team Recruitment & Onboarding Kit",
            "Employee Engagement Survey Design"
          ],
          "careerRelevance": "Foundation for HR generalist, talent acquisition, learning & development, and organizational consulting roles.",
          "roadmapSteps": [
            "Week 1–2: Learn core HR functions and motivation concepts",
            "Week 3–4: Practice writing job roles & interview rubrics",
            "Week 5–6: Design an onboarding & feedback plan"
          ]
        }
      },
      {
        "id": "bba_intl_bus",
        "title": "International Business",
        "foundationLabel": "Global Trade, Currency & Cross-Cultural Economics Foundation",
        "bankKeys": [
          "management_core",
          "commerce_banking_tax"
        ],
        "focusSummary": "Imports/exports, exchange rate effects, trade balances, globalization, and cross-border operations.",
        "guidance": {
          "skillsToDevelop": [
            "Currency conversion & export pricing math",
            "Macroeconomic & trade awareness",
            "Cross-cultural communication sensitivity",
            "Global supply chain understanding"
          ],
          "suggestedTopics": [
            "Exports, imports & balance of trade",
            "Exchange rate appreciation/depreciation impact",
            "Tariffs, customs & trade agreements",
            "Cultural adaptation in global marketing"
          ],
          "practicalActivities": [
            "Compute profit impact when USD/INR moves from 82 to 85 for an exporter",
            "Research 3 major Indian export sectors and target countries",
            "Adapt a domestic product slogan for an international market"
          ],
          "projectSuggestions": [
            "Indian Handicraft Export Feasibility Brief",
            "Exchange Rate Impact Case Study"
          ],
          "careerRelevance": "Supports roles in export-import management, global logistics, MNC operations, and international trade firms.",
          "roadmapSteps": [
            "Week 1–2: Master exchange-rate math and trade terms",
            "Week 3–4: Study India export ecosystems & tariffs",
            "Week 5–6: Prepare a country market-entry brief"
          ]
        }
      },
      {
        "id": "bba_entrepreneurship",
        "title": "Entrepreneurship",
        "foundationLabel": "Venture Ideation, Unit Economics & Lean Validation Foundation",
        "bankKeys": [
          "management_core",
          "management_marketing_hr"
        ],
        "focusSummary": "Problem discovery, MVP testing, unit economics, customer feedback loops, and startup planning.",
        "guidance": {
          "skillsToDevelop": [
            "Customer problem validation",
            "Unit economics (cost per unit, margin)",
            "Pitch clarity & storytelling",
            "Resilience & iterative learning"
          ],
          "suggestedTopics": [
            "Problem-solution fit & MVP concept",
            "Fixed vs variable costs & break-even",
            "Lean Canvas 9 building blocks",
            "Bootstrapping vs angel/VC funding basics"
          ],
          "practicalActivities": [
            "Fill out a 1-page Lean Canvas for a problem on your campus",
            "Talk to 5 potential users before building any solution",
            "Calculate how many units/month cover fixed costs"
          ],
          "projectSuggestions": [
            "1-Page Lean Startup Canvas & Validation Log",
            "Micro-Venture Unit Economics Sheet"
          ],
          "careerRelevance": "Trains founders, product managers, startup operators, and innovation managers.",
          "roadmapSteps": [
            "Week 1–2: Learn Lean Canvas and break-even math",
            "Week 3–4: Practice user discovery interviews",
            "Week 5–6: Test a low-cost MVP concept with peers"
          ]
        }
      },
      {
        "id": "bba_bus_analytics",
        "title": "Business Analytics",
        "foundationLabel": "Management Decision Making + Quantitative & Data Logic Foundation",
        "bankKeys": [
          "management_analytics_ops",
          "commerce_comp_analytics"
        ],
        "focusSummary": "KPI dashboards, descriptive statistics, Excel/SQL logic, operational bottlenecks, and A/B thinking.",
        "guidance": {
          "skillsToDevelop": [
            "KPI definition & dashboard design",
            "Spreadsheet analysis & data literacy",
            "Quantitative reasoning",
            "Translating data into management actions"
          ],
          "suggestedTopics": [
            "Descriptive statistics (average, median, variance)",
            "Funnel metrics & operational KPIs",
            "Correlation vs causation in business data",
            "Decision trees & simple forecasting intuition"
          ],
          "practicalActivities": [
            "Build a funnel conversion table from visits -> cart -> checkout",
            "Find the bottleneck step in a sample order-fulfillment log",
            "Visualize weekly sales trends with clean labels"
          ],
          "projectSuggestions": [
            "Retail Funnel Drop-Off Analysis Workbook",
            "Monthly Operations KPI Tracker"
          ],
          "careerRelevance": "High-growth path into business analyst, growth analyst, product operations, and consulting careers.",
          "roadmapSteps": [
            "Week 1–2: Brush up descriptive stats and ratios",
            "Week 3–4: Learn funnel & cohort metrics",
            "Week 5–6: Build a 1-page KPI workbook"
          ]
        }
      },
      {
        "id": "bba_digital_marketing",
        "title": "Digital Marketing",
        "foundationLabel": "Marketing Basics, Funnel Metrics & Content Strategy Foundation",
        "bankKeys": [
          "management_marketing_hr",
          "management_analytics_ops"
        ],
        "focusSummary": "SEO/SEM basics, social content strategy, CTR/CPC/ROI metrics, email funnels, and digital ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Audience-focused copywriting",
            "Campaign ROI, CTR & CPC calculations",
            "SEO keyword & search intent logic",
            "Visual & content calendar planning"
          ],
          "suggestedTopics": [
            "Organic (SEO/content) vs Paid (PPC/ads) channels",
            "CTR, CPC, conversion rate & ROAS formulas",
            "Landing page clarity & call-to-action design",
            "Digital privacy & honest claims"
          ],
          "practicalActivities": [
            "Calculate CTR and cost-per-conversion from a mock ad table",
            "Audit 3 search snippets to see why users click",
            "Plan a 2-week content calendar for a student club"
          ],
          "projectSuggestions": [
            "Mock Digital Campaign Metrics & Optimization Report",
            "SEO Keyword & Content Calendar Blueprint"
          ],
          "careerRelevance": "Directly leads to performance marketing, SEO specialist, social media strategist, and growth roles.",
          "roadmapSteps": [
            "Week 1–2: Master marketing funnel & CTR/ROAS math",
            "Week 3–4: Learn search intent and content mapping",
            "Week 5–6: Build a sample campaign plan"
          ]
        }
      },
      {
        "id": "bba_operations",
        "title": "Operations Management",
        "foundationLabel": "Process Flow, Inventory & Quality Foundation",
        "bankKeys": [
          "management_analytics_ops",
          "management_core"
        ],
        "focusSummary": "Supply chain flow, lead time, inventory control intuition, quality assurance, and bottleneck removal.",
        "guidance": {
          "skillsToDevelop": [
            "Process mapping & bottleneck analysis",
            "Inventory & lead-time calculation",
            "Quality checklists & root-cause thinking",
            "Scheduling & resource planning"
          ],
          "suggestedTopics": [
            "Input-Process-Output & cycle time",
            "Reorder point & safety stock intuition",
            "Lean waste types (waiting, defects, overproduction)",
            "Supply chain stages (supplier to customer)"
          ],
          "practicalActivities": [
            "Map every step of ordering food at a busy canteen to spot waiting waste",
            "Compute reorder point given daily demand and delivery days",
            "Create a 5-point quality check for incoming parcels"
          ],
          "projectSuggestions": [
            "Campus Cafeteria Queue & Bottleneck Improvement Plan",
            "Inventory Reorder Calculator Sheet"
          ],
          "careerRelevance": "Prepares students for supply chain, logistics, e-commerce fulfillment, manufacturing ops, and procurement roles.",
          "roadmapSteps": [
            "Week 1–2: Learn cycle time, throughput, and inventory basics",
            "Week 3–4: Practice process flowcharting & root-cause 5-Whys",
            "Week 5–6: Analyze a local service workflow"
          ]
        }
      },
      {
        "id": "bba_retail",
        "title": "10. BBA Retail Management",
        "foundationLabel": "Store Operations, Visual Merchandising & Inventory",
        "bankKeys": [
          "management_analytics_ops",
          "management_core"
        ],
        "focusSummary": "Store layout, footfall analytics, inventory replenishment, point-of-sale customer service, and omni-channel retail.",
        "guidance": {
          "skillsToDevelop": [
            "Footfall and conversion rate calculation",
            "Visual merchandising planogram basics",
            "Stock turnover and shrinkage control",
            "Customer relationship management (CRM)"
          ],
          "suggestedTopics": [
            "Retail store formats (supermarkets, hypermarkets, specialty stores)",
            "Category management and shelf space allocation",
            "Point-of-Sale (POS) systems and barcode tracking",
            "Customer loyalty program mechanics"
          ],
          "practicalActivities": [
            "Map customer traffic flow inside a local grocery supermarket",
            "Calculate average transaction value for a fashion outlet",
            "Design a promotional end-cap display for a new snack item"
          ],
          "projectSuggestions": [
            "Retail Store Layout & Planogram Optimization Report",
            "Store Footfall & Basket Size Analysis Study"
          ],
          "careerRelevance": "Directly prepares graduates for store manager, visual merchandiser, retail buyer, and mall operations executive roles.",
          "roadmapSteps": [
            "Week 1–2: Learn retail metrics (sales per sq ft, conversion %)",
            "Week 3–4: Study inventory control and store layout principles",
            "Week 5–6: Design a visual merchandising planogram"
          ]
        }
      },
      {
        "id": "bba_banking_ins",
        "title": "11. BBA Banking and Insurance",
        "foundationLabel": "Financial Services, Risk Underwriting & Banking Regulations",
        "bankKeys": [
          "commerce_banking_tax",
          "bba_finance_pool"
        ],
        "focusSummary": "Credit appraisal, retail loans, insurance underwriting, actuarial principles, and banking compliance.",
        "guidance": {
          "skillsToDevelop": [
            "Loan eligibility and CIBIL score evaluation",
            "Insurance policy premium vs coverage comparison",
            "Banking operational risk compliance",
            "Customer financial advisory communication"
          ],
          "suggestedTopics": [
            "Functions of commercial banks and NBFCs",
            "Principles of insurance (Utmost good faith, Insurable interest)",
            "Asset-Liability Management (ALM) in banks",
            "Digital banking security and cyber risk controls"
          ],
          "practicalActivities": [
            "Evaluate loan eligibility for a sample salaried customer profile",
            "Compare term insurance vs endowment policy coverage and premium",
            "List statutory KYC and AML compliance steps for new account opening"
          ],
          "projectSuggestions": [
            "Retail Loan Underwriting Risk Assessment Sheet",
            "Life vs General Insurance Policy Comparison Matrix"
          ],
          "careerRelevance": "Prepares students for bank probationary officer (PO), credit analyst, insurance underwriter, and bancassurance executive roles.",
          "roadmapSteps": [
            "Week 1–2: Study credit assessment criteria and interest calculations",
            "Week 3–4: Learn insurance principles and policy structures",
            "Week 5–6: Build a loan eligibility and EMI amortization tool"
          ]
        }
      },
      {
        "id": "bba_logistics_scm",
        "title": "12. BBA Logistics and Supply Chain Management",
        "foundationLabel": "Procurement, Warehousing, Freight & Distribution Logistics",
        "bankKeys": [
          "management_analytics_ops",
          "management_core"
        ],
        "focusSummary": "Supply chain network design, inventory velocity, freight forwarding, cold chains, and reverse logistics.",
        "guidance": {
          "skillsToDevelop": [
            "Lead time and safety stock calculation",
            "Warehouse storage optimization",
            "Freight cost comparison across transport modes",
            "Vendor evaluation scoring"
          ],
          "suggestedTopics": [
            "Supply chain bullwhip effect causes and mitigation",
            "Incoterms and shipping documentation",
            "Hub-and-spoke distribution networks",
            "Green supply chain and sustainability practices"
          ],
          "practicalActivities": [
            "Calculate optimal reorder point and safety stock for a distributor",
            "Compare air, rail, and road freight costs for a 5-ton shipment",
            "Map warehouse receiving, picking, packing, and dispatch steps"
          ],
          "projectSuggestions": [
            "Distribution Network Lead-Time Optimization Model",
            "Warehouse Layout & Inventory Control Blueprint"
          ],
          "careerRelevance": "Prepares students for logistics coordinator, supply chain analyst, warehouse manager, and freight forwarding careers.",
          "roadmapSteps": [
            "Week 1–2: Master inventory formulas (EOQ, safety stock, lead time)",
            "Week 3–4: Study freight modes, containerization, and Incoterms",
            "Week 5–6: Design an end-to-end supply chain distribution route"
          ]
        }
      },
      {
        "id": "bba_tourism_hosp",
        "title": "13. BBA Tourism and Hospitality Management",
        "foundationLabel": "Hospitality Operations, Guest Experience & Travel Economics",
        "bankKeys": [
          "management_core",
          "management_marketing_hr"
        ],
        "focusSummary": "Hotel front office operations, food and beverage management, itinerary planning, destination marketing, and tourism economics.",
        "guidance": {
          "skillsToDevelop": [
            "Hospitality revenue management (RevPAR, ADR)",
            "Custom travel itinerary curation",
            "Customer satisfaction survey analysis",
            "Service recovery and hospitality etiquette"
          ],
          "suggestedTopics": [
            "Hotel organization departments (Front office, Housekeeping, F&B)",
            "Global distribution systems (GDS) and travel portals",
            "Sustainable ecotourism principles",
            "Event and banquet coordination basics"
          ],
          "practicalActivities": [
            "Calculate Occupancy Rate and RevPAR for a 50-room boutique hotel",
            "Design a 4-day heritage tourism itinerary with budget and logistics",
            "Draft a service recovery response to a dissatisfied hotel guest review"
          ],
          "projectSuggestions": [
            "Boutique Hotel Revenue & Occupancy Model",
            "Regional Cultural Tourism Itinerary & Marketing Guide"
          ],
          "careerRelevance": "Opens doors to hotel management, resort operations, luxury travel consultancy, airline passenger services, and event tourism.",
          "roadmapSteps": [
            "Week 1–2: Master hotel KPI math (ADR, RevPAR, Occupancy %)",
            "Week 3–4: Study travel logistics, destination branding, and guest service",
            "Week 5–6: Build a comprehensive tour package itinerary"
          ]
        }
      },
      {
        "id": "bba_healthcare",
        "title": "14. BBA Healthcare Management",
        "foundationLabel": "Hospital Operations, Patient Care Logistics & Health Administration",
        "bankKeys": [
          "management_core",
          "management_analytics_ops"
        ],
        "focusSummary": "Hospital administration, patient triage flow, healthcare accreditation (NABH), medical records, and health insurance.",
        "guidance": {
          "skillsToDevelop": [
            "Hospital bed turnover and patient wait time analysis",
            "Healthcare compliance and accreditation awareness",
            "Medical billing and TPA claims processing",
            "Empathetic patient communication"
          ],
          "suggestedTopics": [
            "Hospital departmental workflows (OPD, IPD, Emergency, Diagnostics)",
            "NABH and JCI healthcare quality standards",
            "Ayushman Bharat and health insurance schemes",
            "Biomedical waste management protocols"
          ],
          "practicalActivities": [
            "Map OPD patient journey from token generation to pharmacy exit",
            "Calculate average length of stay (ALOS) from sample hospital admissions",
            "Review an insurance claim checklist for surgical pre-authorization"
          ],
          "projectSuggestions": [
            "Outpatient Department (OPD) Flow Optimization Study",
            "Hospital Quality & Patient Safety Audit Checklist"
          ],
          "careerRelevance": "Prepares students for hospital administrator, healthcare operations executive, health insurance coordinator, and clinic manager roles.",
          "roadmapSteps": [
            "Week 1–2: Study hospital departmental structure and patient flow",
            "Week 3–4: Learn healthcare quality standards and insurance claim cycles",
            "Week 5–6: Design a clinic wait-time reduction project"
          ]
        }
      },
      {
        "id": "bba_event_mgmt",
        "title": "15. BBA Event Management",
        "foundationLabel": "Event Production, Vendor Logistics & Experiential Marketing",
        "bankKeys": [
          "management_marketing_hr",
          "management_core"
        ],
        "focusSummary": "Event budgeting, venue selection, stage and AV production, crisis contingency, vendor contracting, and sponsorship marketing.",
        "guidance": {
          "skillsToDevelop": [
            "Event budget and cash flow tracking",
            "Vendor contract negotiation and SLA tracking",
            "Crisis risk mitigation and crowd safety planning",
            "Sponsorship proposal pitching"
          ],
          "suggestedTopics": [
            "Types of events (MICE: Meetings, Incentives, Conferences, Exhibitions)",
            "Event production timelines and run-of-show cue sheets",
            "Permissions, licenses, and public safety regulations",
            "Post-event evaluation and ROI metrics"
          ],
          "practicalActivities": [
            "Draft an itemized ₹5,00,000 budget for a corporate tech conference",
            "Create a detailed minute-by-minute run-of-show for an award night",
            "Design a corporate sponsorship deck with tier benefits (Gold, Silver)"
          ],
          "projectSuggestions": [
            "Corporate MICE Conference Production Blueprint",
            "Comprehensive Event Risk & Safety Contingency Plan"
          ],
          "careerRelevance": "Prepares students for event planner, conference producer, wedding planner, experiential marketer, and production coordinator roles.",
          "roadmapSteps": [
            "Week 1–2: Learn event budgeting and vendor contracting basics",
            "Week 3–4: Master production timelines, venue layouts, and crowd safety",
            "Week 5–6: Create a complete event pitch and run-of-show dossier"
          ]
        }
      },
      {
        "id": "bba_ecommerce",
        "title": "16. BBA E-Commerce",
        "foundationLabel": "Digital Marketplaces, D2C Growth & Online Operations",
        "bankKeys": [
          "commerce_comp_analytics",
          "management_marketing_hr"
        ],
        "focusSummary": "Marketplace seller management, product listing optimization, shopping cart conversion, and logistics fulfillment.",
        "guidance": {
          "skillsToDevelop": [
            "E-commerce unit economics modeling",
            "Digital merchandising and A/B test setup",
            "Customer support SLA tracking",
            "Omnichannel inventory integration"
          ],
          "suggestedTopics": [
            "D2C vs marketplace platforms (Amazon, Flipkart, Shopify)",
            "Payment gateway fees and settlement cycles",
            "Logistics aggregators and delivery NDR management",
            "Consumer protection rules in e-commerce"
          ],
          "practicalActivities": [
            "Calculate gross margin after commission and logistics on an e-commerce sale",
            "Audit an Amazon product page for image, title, and bullet optimization",
            "Draft a customer resolution workflow for an unfulfilled shipment"
          ],
          "projectSuggestions": [
            "D2C E-Commerce Brand Launch Blueprint",
            "Marketplace Seller Fee & Profitability Calculator"
          ],
          "careerRelevance": "Prepares students for e-commerce growth manager, marketplace specialist, category executive, and D2C brand operations roles.",
          "roadmapSteps": [
            "Week 1–2: Master e-commerce margin and fee calculations",
            "Week 3–4: Learn catalog optimization and listing algorithms",
            "Week 5–6: Build an end-to-end online store operational plan"
          ]
        }
      },
      {
        "id": "bba_family_biz",
        "title": "17. BBA Family Business Management",
        "foundationLabel": "Family Governance, Generational Succession & Modernization",
        "bankKeys": [
          "management_core",
          "bba_finance_pool"
        ],
        "focusSummary": "Family business constitution, succession planning, conflict resolution, digital modernization, and capital diversification.",
        "guidance": {
          "skillsToDevelop": [
            "Family governance structuring",
            "Professionalizing family enterprise operations",
            "Financial separation of family and business assets",
            "Change management and generational dialogue"
          ],
          "suggestedTopics": [
            "Three-Circle Model of family business (Family, Business, Ownership)",
            "Succession planning frameworks and mentorship",
            "Modernizing traditional distribution channels with technology",
            "Wealth preservation and family office basics"
          ],
          "practicalActivities": [
            "Draft a 10-clause family business constitution on roles and dividend policies",
            "Identify 3 modernization opportunities for a traditional trading firm",
            "Develop a 2-year succession transition plan for a leadership handover"
          ],
          "projectSuggestions": [
            "Family Enterprise Modernization & Governance Charter",
            "Next-Gen Leadership Transition Strategy Report"
          ],
          "careerRelevance": "Equips next-generation successors, family business consultants, and SME leaders to scale and sustain family enterprises.",
          "roadmapSteps": [
            "Week 1–2: Study the Three-Circle Model and family governance",
            "Week 3–4: Learn succession planning and professionalization techniques",
            "Week 5–6: Draft a comprehensive family business modernization plan"
          ]
        }
      },
      {
        "id": "bba_fin_services",
        "title": "18. BBA Financial Services",
        "foundationLabel": "Wealth Advisory, Non-Banking Finance & Credit Operations",
        "bankKeys": [
          "bba_finance_pool",
          "commerce_banking_tax"
        ],
        "focusSummary": "NBFC credit models, microfinance, retail asset financing, insurance distribution, and financial planning.",
        "guidance": {
          "skillsToDevelop": [
            "Financial goal planning and asset allocation",
            "Credit risk assessment for micro-enterprises",
            "Regulatory compliance for NBFCs and brokers",
            "Financial product suitability analysis"
          ],
          "suggestedTopics": [
            "Role of NBFCs and Microfinance Institutions (MFIs) in credit delivery",
            "Retail lending products (housing, vehicle, gold, personal loans)",
            "SEBI, IRDAI, and RBI regulatory oversight",
            "Customer risk profiling and ethical wealth advisory"
          ],
          "practicalActivities": [
            "Construct a comprehensive financial plan for a 30-year-old client",
            "Analyze non-performing asset (NPA) management strategies for an NBFC",
            "Compare credit assessment criteria for salaried vs self-employed borrowers"
          ],
          "projectSuggestions": [
            "Comprehensive Personal Financial Planning Dossier",
            "NBFC Credit Underwriting & Risk Assessment Guide"
          ],
          "careerRelevance": "Prepares students for financial planner, relationship manager, credit officer in NBFCs, and retail wealth advisor roles.",
          "roadmapSteps": [
            "Week 1–2: Master financial goal compounding and inflation calculations",
            "Week 3–4: Learn credit appraisal and regulatory guidelines",
            "Week 5–6: Build a client financial advisory portfolio project"
          ]
        }
      },
      {
        "id": "bba_invest_mgmt",
        "title": "19. BBA Investment Management",
        "foundationLabel": "Securities Analysis, Asset Allocation & Portfolio Strategy",
        "bankKeys": [
          "bba_finance_pool",
          "commerce_banking_tax"
        ],
        "focusSummary": "Equity valuation models, fixed income securities, alternative investments, hedge fund basics, and portfolio rebalancing.",
        "guidance": {
          "skillsToDevelop": [
            "Fundamental equity analysis (DCF, Multiples)",
            "Bond yield and duration calculation",
            "Portfolio performance evaluation (Sharpe, Treynor ratios)",
            "Macroeconomic trend analysis for investment"
          ],
          "suggestedTopics": [
            "Efficient Market Hypothesis (EMH) and behavioral finance",
            "Capital Asset Pricing Model (CAPM) and Beta risk",
            "Alternative asset classes (Real Estate, Commodities, Private Equity)",
            "Active vs passive indexing and ETF strategies"
          ],
          "practicalActivities": [
            "Value a listed equity stock using P/E and EV/EBITDA multiples",
            "Calculate the Macaulay duration and price volatility of a 5-year bond",
            "Backtest a 50/30/20 equity-debt-gold portfolio over 3 historical years"
          ],
          "projectSuggestions": [
            "Public Company Fundamental Equity Valuation Report",
            "Multi-Asset Class Portfolio Rebalancing Simulator"
          ],
          "careerRelevance": "Prepares students for equity research associate, junior portfolio manager, investment analyst, and family office investment specialist roles.",
          "roadmapSteps": [
            "Week 1–2: Master equity valuation multiples and discounted cash flow",
            "Week 3–4: Study fixed income mathematics and portfolio risk metrics",
            "Week 5–6: Create a comprehensive investment portfolio recommendation"
          ]
        }
      },
      {
        "id": "bba_fintech",
        "title": "20. BBA FinTech",
        "foundationLabel": "Digital Payments, RegTech & Technology-Driven Finance",
        "bankKeys": [
          "commerce_comp_analytics",
          "bba_finance_pool"
        ],
        "focusSummary": "Payment gateways, digital neo-banking, algorithmic credit scoring, blockchain smart contracts, and financial APIs.",
        "guidance": {
          "skillsToDevelop": [
            "Fintech product journey mapping",
            "API transaction flow understanding",
            "Digital lending risk metrics (Delinquency, DPD)",
            "Regulatory sandbox compliance awareness"
          ],
          "suggestedTopics": [
            "India Stack architecture (Aadhaar, UPI, DigiLocker, Account Aggregator)",
            "Blockchain distributed ledgers and tokenization",
            "Robo-advisory and algorithmic trading basics",
            "Cybersecurity and financial data privacy norms"
          ],
          "practicalActivities": [
            "Map the end-to-end API communication for an online UPI payment",
            "Analyze the business model of an Indian neo-bank",
            "Evaluate credit scoring algorithms using non-traditional smartphone data"
          ],
          "projectSuggestions": [
            "FinTech Product Architecture & Flow Blueprint",
            "Digital Micro-Lending Risk & Unit Economics Study"
          ],
          "careerRelevance": "Direct pathway to fintech product associate, growth manager in payments, digital lending operations, and regtech consulting.",
          "roadmapSteps": [
            "Week 1–2: Study payment gateway flows and India Stack infrastructure",
            "Week 3–4: Learn digital lending mechanics and neo-banking models",
            "Week 5–6: Design a fintech digital product specification deck"
          ]
        }
      },
      {
        "id": "bba_bus_intel",
        "title": "21. BBA Business Intelligence",
        "foundationLabel": "Enterprise Data Strategy, Dashboards & Decision Analytics",
        "bankKeys": [
          "management_analytics_ops",
          "commerce_comp_analytics"
        ],
        "focusSummary": "Data warehousing concepts, business intelligence tools (Power BI, Tableau concepts), executive dashboarding, and KPI architecture.",
        "guidance": {
          "skillsToDevelop": [
            "Data modeling and relational table logic",
            "Executive dashboard wireframing",
            "Formulating actionable business metrics and alert triggers",
            "Storytelling with enterprise data"
          ],
          "suggestedTopics": [
            "OLAP cubes and business intelligence architecture",
            "Data visualization best practices and color psychology",
            "KPI cascading across executive, managerial, and operational tiers",
            "Data governance, security, and ethical reporting"
          ],
          "practicalActivities": [
            "Design a mock executive dashboard wireframe for a retail chain CEO",
            "Transform raw customer transaction logs into a monthly sales summary table",
            "Identify 3 operational anomalies from a multi-store revenue dataset"
          ],
          "projectSuggestions": [
            "Enterprise Executive Dashboard Wireframe & KPI Dictionary",
            "Retail Store Performance Anomaly Detection Report"
          ],
          "careerRelevance": "Prepares students for BI analyst, business intelligence consultant, reporting manager, and corporate strategy analyst roles.",
          "roadmapSteps": [
            "Week 1–2: Master data visualization principles and KPI definitions",
            "Week 3–4: Learn relational table logic and dashboard layout design",
            "Week 5–6: Build an executive BI presentation and metric dictionary"
          ]
        }
      },
      {
        "id": "bba_corporate_other",
        "title": "22. BBA Corporate Management / Other",
        "foundationLabel": "Strategic Leadership, Corporate Policy & Enterprise Management",
        "bankKeys": [
          "management_core",
          "management_marketing_hr"
        ],
        "focusSummary": "Corporate restructuring, strategic planning, cross-functional leadership, enterprise risk, and corporate sustainability (ESG).",
        "guidance": {
          "skillsToDevelop": [
            "Strategic roadmap formulation",
            "Cross-functional project leadership",
            "Corporate stakeholder management",
            "Environmental, Social & Governance (ESG) compliance"
          ],
          "suggestedTopics": [
            "Porter Five Forces competitive analysis",
            "Corporate governance codes and board accountability",
            "Mergers and acquisitions (M&A) strategic rationale",
            "Change management frameworks (Kotter 8-step model)"
          ],
          "practicalActivities": [
            "Conduct an industry competitive analysis using Porter Five Forces",
            "Evaluate the strategic synergy of a high-profile corporate merger",
            "Draft an ESG sustainability initiative for a manufacturing enterprise"
          ],
          "projectSuggestions": [
            "Corporate Competitive Strategy & Industry Structure Report",
            "Enterprise Change Management & ESG Roadmap"
          ],
          "careerRelevance": "Broad foundation for corporate strategy, executive trainee programs, management consulting, and MBA preparation.",
          "roadmapSteps": [
            "Week 1–2: Study competitive strategy and industry structure models",
            "Week 3–4: Learn corporate governance, M&A basics, and ESG principles",
            "Week 5–6: Present an enterprise strategic growth roadmap"
          ]
        }
      }
    ]
  },
  {
    "id": "bca",
    "track": "Degree",
    "categoryTitle": "C. Computing",
    "title": "BCA (Bachelor of Computer Applications)",
    "shortTag": "Software, Web, Cloud & AI Systems",
    "description": "Foundational programming logic, algorithmic thinking, database design, discrete mathematics, and web technologies.",
    "specializations": [
      {
        "id": "bca_comp_app",
        "title": "Computer Applications",
        "foundationLabel": "Programming Logic, Binary & Software Basics Foundation",
        "bankKeys": [
          "bca_computing",
          "science_cs_data"
        ],
        "focusSummary": "Algorithms, variables & loops, number systems, DBMS intro, web basics, and operating systems.",
        "guidance": {
          "skillsToDevelop": [
            "Writing clean conditional & loop logic",
            "Understanding client-server & web flow",
            "Basic SQL table thinking",
            "Systematic debugging"
          ],
          "suggestedTopics": [
            "Number systems (Binary, Decimal, Hex)",
            "Variables, loops, functions & arrays",
            "What a database table and primary key do",
            "HTTP, HTML/CSS/JS role in web apps"
          ],
          "practicalActivities": [
            "Dry-run 5 simple loop programs on paper before typing code",
            "Sketch tables for a Library Book Borrowing app",
            "Build a static 2-page HTML/CSS profile page"
          ],
          "projectSuggestions": [
            "Interactive Grade Calculator Web Page",
            "Library Book Record Table & Flowchart"
          ],
          "careerRelevance": "Direct launchpad for software developer, QA engineer, web developer, and MCA/tech support roles.",
          "roadmapSteps": [
            "Week 1–2: Practice flowcharts, binary math, and loop tracing",
            "Week 3–4: Learn core HTML/CSS + Python or JS basics",
            "Week 5–6: Build one small interactive web utility"
          ]
        }
      },
      {
        "id": "bca_software_dev",
        "title": "Software Development",
        "foundationLabel": "Algorithms, Modular Code & Application Logic Foundation",
        "bankKeys": [
          "bca_computing",
          "btech_cse_it"
        ],
        "focusSummary": "Problem decomposition, arrays/strings, OOP intuition, version control basics, and clean code habits.",
        "guidance": {
          "skillsToDevelop": [
            "Modular function design",
            "Tracing edge cases & bug hunting",
            "Basic data structures (arrays, stacks)",
            "Git workflow awareness"
          ],
          "suggestedTopics": [
            "Functions, scope & clean naming",
            "Arrays, strings & searching algorithms",
            "Classes vs objects basic intuition",
            "Software testing & debugging mindset"
          ],
          "practicalActivities": [
            "Write pseudocode + tests for palindrome & prime-check logic",
            "Trace binary search vs linear search step counts",
            "Organize a tiny project using Git commits"
          ],
          "projectSuggestions": [
            "Student Study Timer & Task Tracker App",
            "String & Array Problem Practice Log"
          ],
          "careerRelevance": "Prepares graduates for full-stack, backend, mobile app, and software QA engineering positions.",
          "roadmapSteps": [
            "Week 1–2: Master control flow, functions, and array logic",
            "Week 3–4: Learn basic OOP and debugging habits",
            "Week 5–6: Ship a working CRUD mini-app"
          ]
        }
      },
      {
        "id": "bca_data_analytics",
        "title": "Data Analytics",
        "foundationLabel": "Statistics, SQL/Table Logic & Python Basics Foundation",
        "bankKeys": [
          "bca_ai_cyber_cloud",
          "science_cs_data"
        ],
        "focusSummary": "Data cleaning, summary statistics, relational queries, spreadsheet aggregation, and visual reporting.",
        "guidance": {
          "skillsToDevelop": [
            "Table joins & filtering logic",
            "Descriptive statistics & percentages",
            "Spotting data quality errors",
            "Clear chart communication"
          ],
          "suggestedTopics": [
            "Mean, median, mode & outliers",
            "Filtering, grouping (GROUP BY) & sorting logic",
            "CSV/JSON structured formats",
            "Choosing the right chart for trends vs proportions"
          ],
          "practicalActivities": [
            "Clean a 100-row dataset by fixing date & spelling inconsistencies",
            "Write pseudocode equivalent to SQL SELECT + WHERE + COUNT",
            "Create a 3-chart summary of public exam/sports stats"
          ],
          "projectSuggestions": [
            "Retail Sales Exploratory Dashboard",
            "Clean-Data Checklist & SQL Query Workbook"
          ],
          "careerRelevance": "Bridges BCA into data analyst, BI analyst, MIS, and product analytics careers.",
          "roadmapSteps": [
            "Week 1–2: Strengthen statistics, percentages, and filtering logic",
            "Week 3–4: Learn SQL SELECT/GROUP BY & spreadsheet pivots",
            "Week 5–6: Build a portfolio analytics brief"
          ]
        }
      },
      {
        "id": "bca_ai",
        "title": "Artificial Intelligence",
        "foundationLabel": "Programming Logic, Probability & AI Concepts Foundation",
        "bankKeys": [
          "bca_ai_cyber_cloud",
          "btech_ai_ds_cyber"
        ],
        "focusSummary": "Rule-based vs ML systems, training/test data split, probability intuition, and responsible AI fundamentals.",
        "guidance": {
          "skillsToDevelop": [
            "Probability & linear algebra basics",
            "Algorithmic logic in Python",
            "Evaluating accuracy vs bias",
            "Prompt & model limitation awareness"
          ],
          "suggestedTopics": [
            "Supervised vs unsupervised vs reinforcement learning",
            "Features, labels & train-test split",
            "Precision, recall & overfitting intuition",
            "Ethics, bias & data privacy in AI"
          ],
          "practicalActivities": [
            "Separate 10 examples into supervised vs unsupervised tasks",
            "Check how biased training samples skew simple predictions",
            "Build a rule-based study quiz recommender in Python/JS"
          ],
          "projectSuggestions": [
            "Rule-Based Course Helper Mini-App",
            "Train-Test Split & Overfitting Visual Demo Note"
          ],
          "careerRelevance": "Prepares for AI application developer, ML ops support, automation engineer, and M.Sc./MCA AI pathways.",
          "roadmapSteps": [
            "Week 1–2: Reinforce Python logic & basic probability",
            "Week 3–4: Understand core ML workflow & evaluation terms",
            "Week 5–6: Build a small rules/data classification project"
          ]
        }
      },
      {
        "id": "bca_cybersecurity",
        "title": "Cybersecurity",
        "foundationLabel": "Networking Basics, OS & Digital Security Foundation",
        "bankKeys": [
          "bca_ai_cyber_cloud",
          "bca_computing"
        ],
        "focusSummary": "Authentication, encryption vs hashing, phishing defense, IP/ports/HTTPS basics, and cyber hygiene.",
        "guidance": {
          "skillsToDevelop": [
            "Recognizing phishing & social engineering",
            "Understanding HTTP vs HTTPS & encryption",
            "Password & MFA security design",
            "Basic Linux/network troubleshooting"
          ],
          "suggestedTopics": [
            "CIA Triad: Confidentiality, Integrity, Availability",
            "Encryption vs Hashing (reversible vs one-way)",
            "IP addresses, DNS, ports & firewalls",
            "Common threats: phishing, SQLi, malware"
          ],
          "practicalActivities": [
            "Inspect URLs in sample emails to spot homograph phishing clues",
            "Compare password entropy of 6-char vs 14-char passphrases",
            "Explain how HTTPS certificates protect browser logins"
          ],
          "projectSuggestions": [
            "Student Phishing & Password Hygiene Audit Guide",
            "CIA Triad & Network Port Reference Sheet"
          ],
          "careerRelevance": "Foundation for SOC analyst, security operations, network admin, and ethical hacking certifications.",
          "roadmapSteps": [
            "Week 1–2: Master CIA triad, networking basics, and DNS/HTTPS",
            "Week 3–4: Study authentication, hashing, and common attacks",
            "Week 5–6: Document a personal/campus cyber checklist"
          ]
        }
      },
      {
        "id": "bca_cloud",
        "title": "Cloud Computing",
        "foundationLabel": "Operating Systems, Networking & Virtualization Foundation",
        "bankKeys": [
          "bca_ai_cyber_cloud",
          "bca_computing"
        ],
        "focusSummary": "IaaS/PaaS/SaaS models, virtualization, client-server hosting, storage vs compute, and scaling concepts.",
        "guidance": {
          "skillsToDevelop": [
            "Client-server & DNS flow understanding",
            "Distinguishing IaaS, PaaS, SaaS",
            "Basic Linux command familiarity",
            "Cost & uptime reliability thinking"
          ],
          "suggestedTopics": [
            "On-premise vs Cloud hosting tradeoffs",
            "Virtual machines vs lightweight containers intuition",
            "IaaS, PaaS & SaaS real-world examples",
            "Backup, latency & horizontal scaling basics"
          ],
          "practicalActivities": [
            "Classify 6 everyday apps (Gmail, AWS EC2, Heroku, etc.) into IaaS/PaaS/SaaS",
            "Trace what happens when you type a URL until a page loads",
            "Compare vertical vs horizontal scaling using a restaurant analogy"
          ],
          "projectSuggestions": [
            "Static Website Cloud Hosting Architecture Diagram",
            "Cloud Service Models & Cost Comparison Table"
          ],
          "careerRelevance": "Prepares for cloud support engineer, DevOps junior, system administrator, and cloud architect tracks.",
          "roadmapSteps": [
            "Week 1–2: Learn client-server, DNS, and Linux basics",
            "Week 3–4: Master cloud models (IaaS/PaaS/SaaS) & virtualization",
            "Week 5–6: Deploy a static site cleanly"
          ]
        }
      },
      {
        "id": "bca_comp_sci",
        "title": "7. BCA Computer Science",
        "foundationLabel": "Computer Theory, Operating Systems & Data Structures",
        "bankKeys": [
          "bca_computing",
          "btech_cse_it"
        ],
        "focusSummary": "Computational complexity, computer architecture, memory management, process scheduling, and discrete structures.",
        "guidance": {
          "skillsToDevelop": [
            "Data structure implementation in C/C++",
            "Process synchronization & thread logic",
            "Boolean algebra & logic circuit design",
            "Memory pointer management"
          ],
          "suggestedTopics": [
            "Asymptotic notation and recurrence relations",
            "CPU scheduling algorithms (FCFS, Round Robin)",
            "Virtual memory and paging mechanics",
            "Graph traversals (BFS, DFS)"
          ],
          "practicalActivities": [
            "Implement a linked list and stack with dynamic memory allocation",
            "Simulate CPU process turnaround times for 3 scheduling algorithms",
            "Design a truth table and logic circuit for a 3-bit binary adder"
          ],
          "projectSuggestions": [
            "Custom Data Structures Library in C",
            "CPU Scheduling Simulator Dashboard"
          ],
          "careerRelevance": "Prepares graduates for core systems programming, software development, and technical problem-solving roles.",
          "roadmapSteps": [
            "Week 1–2: Master pointers, memory allocation, and arrays",
            "Week 3–4: Study trees, graphs, and Big-O complexity",
            "Week 5–6: Build a custom algorithm benchmarking tool"
          ]
        }
      },
      {
        "id": "bca_it",
        "title": "8. BCA Information Technology",
        "foundationLabel": "IT Infrastructure, Systems Administration & Networks",
        "bankKeys": [
          "bca_computing",
          "btech_cse_it"
        ],
        "focusSummary": "Enterprise IT infrastructure, operating systems administration (Linux/Windows), network protocols, and IT service management.",
        "guidance": {
          "skillsToDevelop": [
            "Linux shell scripting (bash)",
            "Network configuration and subnetting",
            "Server deployment and user permission controls",
            "IT service ticketing workflows"
          ],
          "suggestedTopics": [
            "OSI and TCP/IP 7-layer networking models",
            "DNS, DHCP, HTTP, and SSH network protocols",
            "File systems, permissions, and cron job scheduling",
            "Hardware components and virtualization basics"
          ],
          "practicalActivities": [
            "Set up a local Linux virtual machine and configure user access groups",
            "Calculate network subnet ranges and assign IP addresses for 50 hosts",
            "Write a shell script to automate daily directory backups"
          ],
          "projectSuggestions": [
            "Automated Linux System Backup & Health Monitor",
            "Small Office Virtual Network Topology Design"
          ],
          "careerRelevance": "Prepares graduates for IT systems administrator, network support specialist, and enterprise IT consultant roles.",
          "roadmapSteps": [
            "Week 1–2: Learn Linux terminal commands and file permissions",
            "Week 3–4: Study IP addressing, subnet masks, and network protocols",
            "Week 5–6: Deploy a basic web server on a Linux VM"
          ]
        }
      },
      {
        "id": "bca_aiml",
        "title": "9. BCA Artificial Intelligence and Machine Learning",
        "foundationLabel": "Machine Learning Pipelines, Neural Networks & Python",
        "bankKeys": [
          "bca_ai_cyber_cloud",
          "btech_ai_ds_cyber"
        ],
        "focusSummary": "Supervised vs unsupervised learning, regression, classification, neural network layers, and model evaluation metrics.",
        "guidance": {
          "skillsToDevelop": [
            "Data preprocessing with Pandas & NumPy",
            "Model training using scikit-learn",
            "Performance evaluation (Confusion matrix, ROC-AUC)",
            "Basic neural network architecture with PyTorch/TensorFlow"
          ],
          "suggestedTopics": [
            "Feature scaling, one-hot encoding, and train-test splits",
            "Linear regression, decision trees, and random forests",
            "Gradient descent optimization and loss functions",
            "Overfitting prevention using regularization"
          ],
          "practicalActivities": [
            "Train a decision tree classifier to predict student exam performance",
            "Evaluate a spam email filter using precision and recall metrics",
            "Tune hyperparameters to prevent overfitting on sample housing data"
          ],
          "projectSuggestions": [
            "Student Academic Performance Predictor Model",
            "End-to-End Spam Classification Web App"
          ],
          "careerRelevance": "Direct pathway to junior machine learning engineer, data scientist, and AI software specialist roles.",
          "roadmapSteps": [
            "Week 1–2: Master NumPy arrays and Pandas dataframes",
            "Week 3–4: Train and evaluate supervised learning algorithms",
            "Week 5–6: Deploy a machine learning model with a simple UI"
          ]
        }
      },
      {
        "id": "bca_web_dev",
        "title": "10. BCA Web Development",
        "foundationLabel": "Full-Stack Web Technologies, REST APIs & Responsive UI",
        "bankKeys": [
          "bca_computing",
          "commerce_comp_analytics"
        ],
        "focusSummary": "HTML5 semantic markup, CSS/Tailwind responsiveness, JavaScript/TypeScript DOM manipulation, REST APIs, and backend server logic.",
        "guidance": {
          "skillsToDevelop": [
            "Responsive web layout design with CSS Flexbox & Grid",
            "Asynchronous JavaScript (fetch, Promises, async/await)",
            "REST API creation with Express/Node.js",
            "State management in modern frontend component frameworks"
          ],
          "suggestedTopics": [
            "DOM tree manipulation and event bubbling",
            "Client-side vs server-side rendering",
            "HTTP request methods (GET, POST, PUT, DELETE) and status codes",
            "Authentication using JWT and secure cookies"
          ],
          "practicalActivities": [
            "Build a responsive mobile-friendly portfolio website",
            "Create a RESTful CRUD API connected to a MongoDB/PostgreSQL database",
            "Implement user registration with JWT authentication and form validation"
          ],
          "projectSuggestions": [
            "Full-Stack CRUD Web Application with Auth",
            "Responsive Product Showcase Portal"
          ],
          "careerRelevance": "Prepares graduates for frontend developer, backend developer, full-stack web engineer, and UI engineer roles.",
          "roadmapSteps": [
            "Week 1–2: Master HTML5, CSS Flexbox/Grid, and responsive design",
            "Week 3–4: Learn JavaScript async/await, DOM events, and fetch calls",
            "Week 5–6: Build a complete full-stack web application with API"
          ]
        }
      },
      {
        "id": "bca_iot",
        "title": "11. BCA Internet of Things",
        "foundationLabel": "Embedded Systems, Sensors & IoT Telemetry Protocols",
        "bankKeys": [
          "bca_computing",
          "btech_ece_electronics"
        ],
        "focusSummary": "Microcontrollers (Arduino/Raspberry Pi/ESP32), sensor interfacing, IoT telemetry protocols (MQTT, HTTP), and edge computing.",
        "guidance": {
          "skillsToDevelop": [
            "Microcontroller C/C++ firmware coding",
            "Analog & digital sensor interfacing",
            "MQTT publish/subscribe messaging setup",
            "IoT data dashboarding"
          ],
          "suggestedTopics": [
            "GPIO pinout, analog-to-digital conversion (ADC), and PWM",
            "Wireless protocols (Wi-Fi, Bluetooth BLE, Zigbee, LoRaWAN)",
            "Edge device data filtering before cloud transmission",
            "IoT security and firmware update vulnerabilities"
          ],
          "practicalActivities": [
            "Interface temperature and humidity sensors (DHT11) with an ESP32",
            "Publish real-time telemetry sensor data over MQTT to a local broker",
            "Create a web dashboard alerting when sensor readings exceed a safety threshold"
          ],
          "projectSuggestions": [
            "Smart Environmental Monitoring IoT Node",
            "Home Automation MQTT Telemetry Gateway"
          ],
          "careerRelevance": "Prepares students for IoT developer, smart hardware engineer, embedded software associate, and automation roles.",
          "roadmapSteps": [
            "Week 1–2: Learn microcontroller architecture and GPIO interfacing",
            "Week 3–4: Study MQTT protocol, Wi-Fi connectivity, and sensor calibration",
            "Week 5–6: Assemble a cloud-connected smart environmental sensor node"
          ]
        }
      },
      {
        "id": "bca_blockchain",
        "title": "12. BCA Blockchain Technology",
        "foundationLabel": "Decentralized Ledgers, Smart Contracts & Cryptography",
        "bankKeys": [
          "bca_computing",
          "commerce_comp_analytics"
        ],
        "focusSummary": "Cryptographic hashing, distributed consensus mechanisms (PoW, PoS), smart contract development (Solidity), and decentralized apps.",
        "guidance": {
          "skillsToDevelop": [
            "Smart contract authoring with Solidity",
            "Blockchain interaction using Web3 libraries",
            "Cryptographic key pair generation and digital signing",
            "Decentralized storage fundamentals (IPFS)"
          ],
          "suggestedTopics": [
            "Blocks, nonce, Merkle trees, and ledger immutability",
            "Proof of Work vs Proof of Stake consensus",
            "Gas optimization in smart contract execution",
            "Smart contract security pitfalls (Reentrancy, integer overflow)"
          ],
          "practicalActivities": [
            "Code and deploy a simple ERC-20 token contract on a local testnet",
            "Build a decentralized voting smart contract with voter verification",
            "Verify cryptographic signatures using public-private key pairs"
          ],
          "projectSuggestions": [
            "Decentralized Voting Smart Contract Application",
            "Cryptographic Proof of Work Blockchain Simulator"
          ],
          "careerRelevance": "Prepares students for blockchain developer, Web3 engineer, smart contract auditor, and decentralized protocol analyst roles.",
          "roadmapSteps": [
            "Week 1–2: Study cryptographic hashing, Merkle trees, and consensus",
            "Week 3–4: Learn Solidity syntax, state variables, and modifiers",
            "Week 5–6: Deploy an interactive decentralized application on a testnet"
          ]
        }
      },
      {
        "id": "bca_mobile_dev",
        "title": "13. BCA Mobile Application Development",
        "foundationLabel": "Mobile UI Lifecycle, Android/Cross-Platform & Offline Cache",
        "bankKeys": [
          "bca_computing",
          "btech_cse_it"
        ],
        "focusSummary": "Android activity lifecycle, cross-platform app frameworks (Flutter/React Native), local SQLite caching, and mobile push notifications.",
        "guidance": {
          "skillsToDevelop": [
            "Mobile UI widget composition and navigation",
            "REST API consumption and JSON parsing on mobile",
            "Local offline storage (SQLite, Room, SharedPreferences)",
            "Mobile app permission handling (Camera, Location)"
          ],
          "suggestedTopics": [
            "Activity and fragment lifecycle in Android",
            "Mobile state management (Riverpod/Provider/Redux)",
            "Background tasks and push notification architecture",
            "Mobile app signing and store deployment preparation"
          ],
          "practicalActivities": [
            "Build an offline-capable student notes app with SQLite storage",
            "Integrate a weather API to display 5-day forecasts with custom icons",
            "Implement a multi-screen checkout flow with input validation"
          ],
          "projectSuggestions": [
            "Offline-Capable Note-Taking Mobile App",
            "Real-Time Weather Forecast Mobile Application"
          ],
          "careerRelevance": "Direct route to Android developer, iOS developer, mobile app engineer, and cross-platform mobile specialist.",
          "roadmapSteps": [
            "Week 1–2: Learn mobile layout widgets, views, and navigation stacks",
            "Week 3–4: Study API consumption, JSON parsing, and local database caching",
            "Week 5–6: Build and test a multi-screen mobile app with offline storage"
          ]
        }
      },
      {
        "id": "bca_networks",
        "title": "14. BCA Computer Networks",
        "foundationLabel": "Network Routing, Switching & Infrastructure Protocol",
        "bankKeys": [
          "bca_computing",
          "btech_cse_it"
        ],
        "focusSummary": "Routing algorithms (Dijkstra, Distance Vector), VLAN switching, TCP windowing, congestion control, and network architecture.",
        "guidance": {
          "skillsToDevelop": [
            "Network packet capture and flow inspection",
            "Router and switch CLI configuration (Cisco Packet Tracer)",
            "IP addressing, VLSM, and subnet design",
            "Troubleshooting network connectivity using ping, traceroute, and netstat"
          ],
          "suggestedTopics": [
            "OSI model vs TCP/IP protocol suite comparison",
            "TCP three-way handshake and connection termination",
            "Routing protocols (RIP, OSPF, BGP) fundamentals",
            "Network security measures (ACLs, NAT, firewall rules)"
          ],
          "practicalActivities": [
            "Configure a 3-router network topology with OSPF routing in Packet Tracer",
            "Analyze TCP segment retransmissions under simulated packet loss",
            "Design a Variable Length Subnet Mask (VLSM) plan for 4 office branches"
          ],
          "projectSuggestions": [
            "Enterprise Multi-Branch VLSM Subnet Architecture",
            "Network Protocol Performance Analysis Dossier"
          ],
          "careerRelevance": "Prepares students for network administrator, NOC engineer, network security specialist, and CCNA certifications.",
          "roadmapSteps": [
            "Week 1–2: Master subnetting (CIDR, VLSM) and OSI layer functions",
            "Week 3–4: Study routing algorithms, OSPF, and packet switching",
            "Week 5–6: Build a simulated enterprise network in Packet Tracer"
          ]
        }
      },
      {
        "id": "bca_dbms",
        "title": "15. BCA Database Management",
        "foundationLabel": "SQL Architecture, Relational Normalization & ACID Properties",
        "bankKeys": [
          "bca_computing",
          "commerce_comp_analytics"
        ],
        "focusSummary": "Relational algebra, advanced SQL queries, normal forms (1NF to BCNF), indexing, transactions (ACID), and concurrency control.",
        "guidance": {
          "skillsToDevelop": [
            "Complex SQL query writing (Subqueries, Window functions, CTEs)",
            "Entity-Relationship (ER) diagram modeling",
            "Database normalization up to BCNF",
            "Transaction management and isolation levels"
          ],
          "suggestedTopics": [
            "ACID properties (Atomicity, Consistency, Isolation, Durability)",
            "B-Tree and Hash index internals",
            "Deadlock detection and two-phase locking (2PL)",
            "NoSQL document stores vs relational DBMS comparison"
          ],
          "practicalActivities": [
            "Design an ER diagram and normalized SQL schema for a hospital system",
            "Write SQL queries using window functions to rank monthly department sales",
            "Demonstrate a transaction rollback simulating an account transfer failure"
          ],
          "projectSuggestions": [
            "Hospital Management Normalized Relational Schema",
            "Advanced SQL Window Function Analytics Portfolio"
          ],
          "careerRelevance": "Prepares graduates for database administrator (DBA), SQL developer, backend data engineer, and data architect roles.",
          "roadmapSteps": [
            "Week 1–2: Master ER modeling, table schemas, and relational constraints",
            "Week 3–4: Learn advanced joins, subqueries, and normalization rules",
            "Week 5–6: Build a normalized multi-table database with automated queries"
          ]
        }
      },
      {
        "id": "bca_gaming_anim",
        "title": "16. BCA Gaming and Animation",
        "foundationLabel": "Game Engine Logic, 2D/3D Math & Interactive Graphics",
        "bankKeys": [
          "bca_computing",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Game physics (collision detection, vectors), game loop architecture, 2D/3D graphics rendering, and interactive scripting.",
        "guidance": {
          "skillsToDevelop": [
            "Game loop and delta time programming",
            "2D collision detection (AABB, circular bounding)",
            "Vector mathematics for game motion and velocity",
            "Interactive character state machines"
          ],
          "suggestedTopics": [
            "Game development engines (Unity/Unreal/Godot concepts)",
            "Sprite animation, tilemaps, and asset pipelines",
            "Sound integration and audio triggers in gaming",
            "User interface (HUD, health bars, inventory) for games"
          ],
          "practicalActivities": [
            "Build a 2D arcade platformer with jumping physics in JavaScript/C#",
            "Implement an Axis-Aligned Bounding Box (AABB) collision system",
            "Create a game state machine managing Menu, Playing, and Game Over states"
          ],
          "projectSuggestions": [
            "2D Arcade Platformer Game Engine",
            "Interactive Physics Simulation & Collision Sandbox"
          ],
          "careerRelevance": "Prepares students for game programmer, technical artist, simulation developer, and interactive media creator roles.",
          "roadmapSteps": [
            "Week 1–2: Master 2D vector math, coordinates, and velocity physics",
            "Week 3–4: Learn game loop mechanics, sprite animation, and input events",
            "Week 5–6: Build a complete playable 2D game with score tracking"
          ]
        }
      },
      {
        "id": "bca_general_spec",
        "title": "17. BCA General / Standard Pathway",
        "foundationLabel": "Core Computing, Database & Web Systems",
        "bankKeys": [
          "bca_computing",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Comprehensive general computing curriculum balancing programming, databases, web technologies, and software engineering.",
        "guidance": {
          "skillsToDevelop": [
            "Multi-language programming fluency",
            "Database architecture and optimization",
            "Web application deployment",
            "System troubleshooting"
          ],
          "suggestedTopics": [
            "Algorithm design paradigms",
            "Software design life cycles",
            "Network protocol basics",
            "Cyber hygiene and safe software practices"
          ],
          "practicalActivities": [
            "Develop a multi-tier student information management portal",
            "Implement an automated database backup and recovery routine",
            "Test web application interfaces for responsiveness and accessibility"
          ],
          "projectSuggestions": [
            "Student Information Management Portal",
            "Database Automation & Integrity Suite"
          ],
          "careerRelevance": "Equips students for versatile software development, enterprise IT support, and MCA admissions.",
          "roadmapSteps": [
            "Week 1–2: Master core programming and data structures",
            "Week 3–4: Study database modeling and web frameworks",
            "Week 5–6: Build an integrated multi-tier enterprise web application"
          ]
        }
      },
      {
        "id": "bca_other",
        "title": "18. BCA Other Specialization",
        "foundationLabel": "Emerging Technologies, Computing Research & Cross-Discipline",
        "bankKeys": [
          "bca_computing",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Emerging computing technologies, quantum computing basics, cross-disciplinary programming, and technical problem solving.",
        "guidance": {
          "skillsToDevelop": [
            "Independent technical research and documentation",
            "Algorithm prototyping across diverse languages",
            "Evaluation of emerging open-source tech stacks",
            "Technical presentation and demonstration"
          ],
          "suggestedTopics": [
            "Trends in modern software architecture",
            "Open-source licensing and repository contribution",
            "Cross-platform interoperability standards",
            "Ethical and societal impacts of emerging tech"
          ],
          "practicalActivities": [
            "Write a technical whitepaper comparing two modern backend frameworks",
            "Prototype a cross-platform command-line tool for developers",
            "Contribute a bug fix or feature to an open-source GitHub project"
          ],
          "projectSuggestions": [
            "Emerging Computing Technologies Whitepaper",
            "Open-Source Developer Utility Application"
          ],
          "careerRelevance": "Versatile preparation for emerging technology consulting, specialized computing certifications, and advanced studies.",
          "roadmapSteps": [
            "Week 1–2: Explore emerging technology trends and developer tools",
            "Week 3–4: Learn open-source contribution workflows and benchmarking",
            "Week 5–6: Publish a technical research paper or prototype tool"
          ]
        }
      }
    ]
  },
  {
    "id": "ba",
    "track": "Degree",
    "categoryTitle": "F. Arts & Humanities",
    "title": "BA (Bachelor of Arts)",
    "shortTag": "Humanities, Social Sciences & Policy",
    "description": "Critical inquiry, textual analysis, historical consciousness, political philosophy, and human behavior.",
    "specializations": [
      {
        "id": "ba_economics",
        "title": "Economics",
        "foundationLabel": "Microeconomics, Macroeconomics & Statistical Thinking Foundation",
        "bankKeys": [
          "arts_economics_polity",
          "commerce_core"
        ],
        "focusSummary": "Scarcity, opportunity cost, demand & supply elasticity, GDP/inflation, and policy interpretation.",
        "guidance": {
          "skillsToDevelop": [
            "Supply-demand & graph interpretation",
            "Quantitative & percentage reasoning",
            "Policy cause-and-effect thinking",
            "Economic writing clarity"
          ],
          "suggestedTopics": [
            "Scarcity, opportunity cost & marginal utility",
            "Law of demand/supply & market equilibrium",
            "GDP, CPI inflation & unemployment basics",
            "Fiscal vs monetary policy basics"
          ],
          "practicalActivities": [
            "Graph how fuel price changes affect transport costs and vegetable prices",
            "Compare nominal vs real income growth using inflation rates",
            "Summarize an RBI policy highlight in 5 bullet points"
          ],
          "projectSuggestions": [
            "Local Market Price Fluctuation Field Study",
            "Inflation & Household Purchasing Power Brief"
          ],
          "careerRelevance": "Strong foundation for economic research, public policy, data analytics, banking, and UPSC/civil services.",
          "roadmapSteps": [
            "Week 1–2: Master elasticity, opportunity cost, and equilibrium graphs",
            "Week 3–4: Study GDP, inflation, and RBI/budget basics",
            "Week 5–6: Write a short local price-trend study"
          ]
        }
      },
      {
        "id": "ba_pol_sci",
        "title": "Political Science",
        "foundationLabel": "Indian Constitution, Governance & Political Theory Foundation",
        "bankKeys": [
          "arts_economics_polity"
        ],
        "focusSummary": "Constitutional principles, fundamental rights, federalism, legislature/executive/judiciary, and global relations.",
        "guidance": {
          "skillsToDevelop": [
            "Constitutional & civic literacy",
            "Balanced multi-perspective argumentation",
            "Policy & news critical reading",
            "Structured essay writing"
          ],
          "suggestedTopics": [
            "Preamble, Fundamental Rights & Directive Principles",
            "Parliamentary system & federal division of powers",
            "Local self-government (Panchayati Raj & Municipalities)",
            "Basic concepts: liberty, equality, justice & sovereignty"
          ],
          "practicalActivities": [
            "Compare Union, State, and Concurrent list examples in daily life",
            "Trace how a bill becomes law in India",
            "Read two differing editorials on a public policy and summarize both sides"
          ],
          "projectSuggestions": [
            "Local Municipal Ward Governance Field Report",
            "Evolution of a Landmark Constitutional Right Timeline"
          ],
          "careerRelevance": "Ideal for civil services (UPSC/State PSC), law (LLB), public policy, journalism, and governance research.",
          "roadmapSteps": [
            "Week 1–2: Review Indian Constitutional framework & rights",
            "Week 3–4: Study federalism, elections, and local governance",
            "Week 5–6: Write a balanced 500-word policy analysis"
          ]
        }
      },
      {
        "id": "ba_psychology",
        "title": "Psychology",
        "foundationLabel": "Human Behavior, Cognition & Scientific Method Foundation",
        "bankKeys": [
          "arts_psychology_sociology"
        ],
        "focusSummary": "Memory, attention, learning, emotions, research methods, and scientific vs everyday views of behavior.",
        "guidance": {
          "skillsToDevelop": [
            "Empirical observation & ethics",
            "Empathetic & objective listening",
            "Basic experiment vs correlation reasoning",
            "Behavioral pattern documentation"
          ],
          "suggestedTopics": [
            "Attention, perception & working vs long-term memory",
            "Classical & operant conditioning basics",
            "Stress, coping & emotional regulation basics",
            "Ethics in human studies (consent & confidentiality)"
          ],
          "practicalActivities": [
            "Test how spaced repetition beats cramming across 10 vocabulary words",
            "Distinguish correlation from causation in 5 media headlines",
            "Keep a 7-day study-habit & focus log to observe triggers"
          ],
          "projectSuggestions": [
            "Spaced Repetition Memory Mini-Experiment",
            "Student Exam Stress & Coping Survey Summary"
          ],
          "careerRelevance": "Leads into clinical/counseling psychology (with PG), HR/organizational psychology, UX research, and education.",
          "roadmapSteps": [
            "Week 1–2: Learn core memory, learning, and perception terms",
            "Week 3–4: Practice identifying independent/dependent variables",
            "Week 5–6: Conduct a small ethical study-habit observation"
          ]
        }
      },
      {
        "id": "ba_sociology",
        "title": "Sociology",
        "foundationLabel": "Social Institutions, Culture & Inequality Foundation",
        "bankKeys": [
          "arts_psychology_sociology"
        ],
        "focusSummary": "Socialization, family/education/community institutions, urbanization, social stratification, and research ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Qualitative observation & interviewing",
            "Understanding social diversity objectively",
            "Survey data interpretation",
            "Clear analytical writing"
          ],
          "suggestedTopics": [
            "Primary vs secondary socialization",
            "Social norms, roles & institutions",
            "Rural-urban transition & digital society",
            "Gender, class & social mobility concepts"
          ],
          "practicalActivities": [
            "Observe how digital payments changed a local neighborhood market",
            "Design 5 non-leading survey questions on student study spaces",
            "Compare joint vs nuclear family support patterns"
          ],
          "projectSuggestions": [
            "Neighborhood Digital Transformation Micro-Ethnography",
            "Youth Study Habits & Community Spaces Study"
          ],
          "careerRelevance": "Prepares students for social research, NGOs, public policy, UX/market research, HR, and civil services.",
          "roadmapSteps": [
            "Week 1–2: Understand sociological imagination & institutions",
            "Week 3–4: Practice unbiased survey & interview design",
            "Week 5–6: Document a local community observation"
          ]
        }
      },
      {
        "id": "ba_history",
        "title": "History",
        "foundationLabel": "Historical Sources, Chronology & Indian/World History Foundation",
        "bankKeys": [
          "arts_history_geography"
        ],
        "focusSummary": "Primary vs secondary sources, cause-and-effect in history, ancient/medieval/modern Indian milestones, and historiography.",
        "guidance": {
          "skillsToDevelop": [
            "Primary vs secondary source evaluation",
            "Chronological cause-effect synthesis",
            "Archival curiosity & evidence citation",
            "Clear narrative structuring"
          ],
          "suggestedTopics": [
            "Archaeological vs literary historical sources",
            "Indus Valley, Mauryan & medieval socio-economic shifts",
            "Indian National Movement milestones",
            "Industrial Revolution & modern world shifts"
          ],
          "practicalActivities": [
            "Compare a newspaper clipping from 1947 with a textbook summary",
            "Build a visual timeline linking economic shifts to social reform",
            "Visit a local heritage site or museum archive virtually and document 3 artifacts"
          ],
          "projectSuggestions": [
            "Local Town Heritage & Oral History Archive",
            "Comparative Timeline of Constitutional & Social Reforms"
          ],
          "careerRelevance": "Supports careers in teaching, archaeology, archives/museums, civil services, journalism, and policy research.",
          "roadmapSteps": [
            "Week 1–2: Practice source verification and chronology mapping",
            "Week 3–4: Review key themes of modern Indian & world history",
            "Week 5–6: Compile a sourced local history dossier"
          ]
        }
      },
      {
        "id": "ba_english",
        "title": "English Literature",
        "foundationLabel": "Reading Comprehension, Literary Devices & Academic Writing Foundation",
        "bankKeys": [
          "arts_english_media"
        ],
        "focusSummary": "Close reading, metaphor/irony/narrative voice, literary movements, grammar precision, and critical essays.",
        "guidance": {
          "skillsToDevelop": [
            "Close reading & textual evidence",
            "Clear, persuasive essay structure",
            "Editing & vocabulary precision",
            "Critical analysis of tone and audience"
          ],
          "suggestedTopics": [
            "Figures of speech (metaphor, irony, allegory, tone)",
            "Narrative point of view & character arc",
            "Thesis statement & evidence-backed paragraphs",
            "Major literary periods & Indian Writing in English"
          ],
          "practicalActivities": [
            "Annotate a short story by R.K. Narayan for setting and irony",
            "Rewrite a 200-word dense paragraph into crisp, vivid prose",
            "Compare two poems on the same theme with textual quotes"
          ],
          "projectSuggestions": [
            "Annotated Short-Story Reader & Theme Essay",
            "Editorial Style & Grammar Revision Portfolio"
          ],
          "careerRelevance": "Leads to publishing, technical/content writing, journalism, teaching, communications, corporate PR, and law.",
          "roadmapSteps": [
            "Week 1–2: Strengthen grammar, clarity, and literary device recognition",
            "Week 3–4: Practice close reading on short prose & poetry",
            "Week 5–6: Write and revise a 750-word critical essay"
          ]
        }
      },
      {
        "id": "ba_geography",
        "title": "Geography",
        "foundationLabel": "Physical Geography, Maps, Climate & Human Geography Foundation",
        "bankKeys": [
          "arts_history_geography"
        ],
        "focusSummary": "Monsoons, landforms, map scales & coordinates, population distribution, and GIS/environmental awareness.",
        "guidance": {
          "skillsToDevelop": [
            "Map scale, latitude/longitude & spatial reading",
            "Climate & terrain pattern analysis",
            "Data-to-map interpretation",
            "Environmental sustainability thinking"
          ],
          "suggestedTopics": [
            "Plate tectonics, rivers & soil types in India",
            "Indian monsoon mechanism & climate zones",
            "Map projections, scale & contour basics",
            "Urbanization, agriculture & resource distribution"
          ],
          "practicalActivities": [
            "Calculate ground distance from a 1:50,000 map scale",
            "Track local rainfall and temperature patterns over a month",
            "Explore open satellite maps to compare river meanders or urban sprawl"
          ],
          "projectSuggestions": [
            "District Water Resource & Land-Use Map Brief",
            "Monsoon Pattern Comparison Chart Across 3 Indian Cities"
          ],
          "careerRelevance": "Strong pathway into GIS & remote sensing, urban planning, environmental consultancy, meteorology, and UPSC.",
          "roadmapSteps": [
            "Week 1–2: Master map scales, coordinates, and monsoon basics",
            "Week 3–4: Study Indian physiography & human geography",
            "Week 5–6: Build a district land-use visual report"
          ]
        }
      },
      {
        "id": "ba_pub_admin",
        "title": "Public Administration",
        "foundationLabel": "Governance Systems, Bureaucracy & Policy Implementation Foundation",
        "bankKeys": [
          "arts_economics_polity"
        ],
        "focusSummary": "How public policies move from law to citizen delivery, district administration, budgeting, and accountability.",
        "guidance": {
          "skillsToDevelop": [
            "Policy-to-implementation flow thinking",
            "Public budget & scheme comprehension",
            "Administrative writing & memos",
            "Ethical governance reasoning"
          ],
          "suggestedTopics": [
            "Role of District Collector, Panchayats & Municipalities",
            "Accountability tools: RTI, CAG & Citizen Charters",
            "Public vs private administration differences",
            "E-governance & digital public service delivery"
          ],
          "practicalActivities": [
            "Trace how a state scholarship or ration card application gets processed",
            "Draft a concise 1-page civic improvement memo for local waste collection",
            "Compare two citizen-service portals for usability"
          ],
          "projectSuggestions": [
            "Local Civic Service Delivery Flowchart & Audit",
            "Citizen Charter Awareness Brief"
          ],
          "careerRelevance": "Directly supports UPSC/State PSC preparation, NGO leadership, public policy fellowships, and municipal consulting.",
          "roadmapSteps": [
            "Week 1–2: Learn administrative structure & accountability tools",
            "Week 3–4: Study public budgeting & e-governance cases",
            "Week 5–6: Map one local public service process"
          ]
        }
      },
      {
        "id": "ba_journalism",
        "title": "Journalism & Mass Communication",
        "foundationLabel": "Media Literacy, Fact-Checking, Writing & Storytelling Foundation",
        "bankKeys": [
          "arts_english_media"
        ],
        "focusSummary": "News values (5Ws & 1H), inverted pyramid writing, fact-checking, media ethics, and multimedia communication.",
        "guidance": {
          "skillsToDevelop": [
            "Inverted-pyramid news writing",
            "Source verification & fact-checking",
            "Clear audio/visual storytelling",
            "Media law & ethical balance"
          ],
          "suggestedTopics": [
            "5Ws and 1H in journalism",
            "Fact vs opinion vs sponsored content",
            "Source verification & fighting misinformation",
            "Print, broadcast & digital communication formats"
          ],
          "practicalActivities": [
            "Write a 150-word news report on a college event using 5Ws & 1H",
            "Verify 3 viral claims using primary official sources",
            "Conduct and summarize a 5-minute interview cleanly"
          ],
          "projectSuggestions": [
            "Campus Fact-Check & Mini-Newsletter Issue",
            "5-Minute Audio/Written Community Feature Story"
          ],
          "careerRelevance": "Prepares students for newsrooms, digital media, corporate PR, content strategy, documentary work, and communications.",
          "roadmapSteps": [
            "Week 1–2: Practice inverted pyramid leads & headline writing",
            "Week 3–4: Learn source verification & media ethics",
            "Week 5–6: Produce a verified campus feature piece"
          ]
        }
      },
      {
        "id": "ba_intl_relations",
        "title": "10. International Relations",
        "foundationLabel": "Global Diplomacy, Geopolitics & Foreign Policy",
        "bankKeys": [
          "arts_economics_polity",
          "arts_history_geography"
        ],
        "focusSummary": "Sovereignty, diplomacy, international organizations (UN, WTO), foreign policy analysis, and global strategic conflict.",
        "guidance": {
          "skillsToDevelop": [
            "Diplomatic policy brief drafting",
            "Geopolitical conflict mapping",
            "International treaty comprehension",
            "Multilateral debate resolution"
          ],
          "suggestedTopics": [
            "Realism, Liberalism, and Constructivism paradigms",
            "Nuclear non-proliferation and deterrence theory",
            "Regional security architectures (Quad, BRICS, ASEAN)",
            "International human rights norms"
          ],
          "practicalActivities": [
            "Draft a 2-page foreign policy position brief on Indo-Pacific maritime security",
            "Simulate a UN Security Council resolution debate on climate refugees",
            "Analyze the economic sanction impact on bilateral trade flows"
          ],
          "projectSuggestions": [
            "Indo-Pacific Strategic Foreign Policy Brief",
            "United Nations Model Resolution Simulation Dossier"
          ],
          "careerRelevance": "Prepares students for foreign service (IFS), international NGOs, geopolitical risk consultancy, and think tank research.",
          "roadmapSteps": [
            "Week 1–2: Study core international relations theories and post-war history",
            "Week 3–4: Learn foreign policy analysis and diplomatic drafting",
            "Week 5–6: Write a policy paper on a contemporary global crisis"
          ]
        }
      },
      {
        "id": "ba_social_work",
        "title": "11. Social Work (BSW)",
        "foundationLabel": "Community Development, Social Policy & Field Intervention",
        "bankKeys": [
          "arts_psychology_sociology",
          "arts_economics_polity"
        ],
        "focusSummary": "Social welfare administration, community organization, rural & urban development, casework, and child welfare.",
        "guidance": {
          "skillsToDevelop": [
            "Community needs assessment methodology",
            "Case study interviewing and documentation",
            "NGO program proposal writing",
            "Crisis intervention and empathy building"
          ],
          "suggestedTopics": [
            "Social justice and human rights frameworks",
            "Vulnerable population advocacy (Children, Women, Elderly, Disabled)",
            "Self-Help Groups (SHGs) and micro-lending dynamics",
            "Social legislation in India"
          ],
          "practicalActivities": [
            "Conduct a rapid needs assessment survey in a local residential cluster",
            "Draft a grant proposal for a community vocational training workshop",
            "Map government welfare scheme access barriers for informal workers"
          ],
          "projectSuggestions": [
            "Community Participatory Needs Assessment Report",
            "NGO Social Intervention Project Grant Proposal"
          ],
          "careerRelevance": "Leads to professional careers in NGOs, CSR divisions, social welfare administration, medical social work, and MSW tracks.",
          "roadmapSteps": [
            "Week 1–2: Study social welfare history and casework methodologies",
            "Week 3–4: Learn community organizing and participatory rural appraisal",
            "Week 5–6: Design a community social intervention project"
          ]
        }
      },
      {
        "id": "ba_anthropology",
        "title": "12. Anthropology",
        "foundationLabel": "Human Evolution, Cultural Diversity & Ethnography",
        "bankKeys": [
          "arts_psychology_sociology",
          "arts_history_geography"
        ],
        "focusSummary": "Physical anthropology, cultural ethnography, human evolution, archaeological excavations, and tribal societies in India.",
        "guidance": {
          "skillsToDevelop": [
            "Ethnographic fieldwork methodology",
            "Participant observation recording",
            "Comparative cultural analysis",
            "Fossil and skeletal landmark identification"
          ],
          "suggestedTopics": [
            "Hominid evolutionary fossil lineage",
            "Kinship, lineage, and marriage systems across cultures",
            "Tribal customary laws and Scheduled Tribes safeguards",
            "Language, culture, and cognitive evolution"
          ],
          "practicalActivities": [
            "Write a 3-page participant observation log of a local weekly village market",
            "Chart a kinship pedigree tree showing cross-cousin marriage rules",
            "Compare archaeological evidence from Indus Valley vs Egyptian burial sites"
          ],
          "projectSuggestions": [
            "Local Cultural Market Ethnographic Study",
            "Tribal Social Organization & Cultural Ecology Dossier"
          ],
          "careerRelevance": "Prepares graduates for anthropological survey, tribal development consulting, heritage preservation, and UPSC civil services.",
          "roadmapSteps": [
            "Week 1–2: Study human evolutionary stages and fossil evidence",
            "Week 3–4: Learn ethnographic fieldwork methods and kinship structures",
            "Week 5–6: Complete a micro-ethnographic observation project"
          ]
        }
      },
      {
        "id": "ba_linguistics",
        "title": "13. Linguistics",
        "foundationLabel": "Phonetics, Syntax, Semantics & Language Typology",
        "bankKeys": [
          "arts_english_media",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Speech sound articulation, grammatical syntax trees, semantic meaning, language acquisition, and historical linguistics.",
        "guidance": {
          "skillsToDevelop": [
            "International Phonetic Alphabet (IPA) transcription",
            "Sentence syntactic tree diagramming",
            "Phonological pattern identification",
            "Dialectological field recording"
          ],
          "suggestedTopics": [
            "Places and manners of vocal articulation",
            "Chomskyan universal grammar and generative syntax",
            "Morphemes, allomorphs, and word formation rules",
            "Language families of India (Indo-Aryan, Dravidian, Tibeto-Burman)"
          ],
          "practicalActivities": [
            "Transcribe 10 colloquial words into IPA phonetic symbols",
            "Draw a constituent syntax tree for a complex compound sentence",
            "Compare lexical cognates across Hindi, Telugu, and Sanskrit"
          ],
          "projectSuggestions": [
            "Comparative Indian Language Phonetic Study",
            "Generative Syntax Tree Analysis Portfolio"
          ],
          "careerRelevance": "Direct pathway to computational linguistics, natural language processing (NLP) annotation, speech therapy, and language education.",
          "roadmapSteps": [
            "Week 1–2: Master IPA phonetic symbols and vocal tract mechanics",
            "Week 3–4: Learn morphological analysis and sentence syntax trees",
            "Week 5–6: Conduct a comparative dialect linguistic study"
          ]
        }
      },
      {
        "id": "ba_education",
        "title": "14. Education",
        "foundationLabel": "Pedagogy, Educational Psychology & Curriculum Design",
        "bankKeys": [
          "arts_psychology_sociology",
          "arts_english_media"
        ],
        "focusSummary": "Child developmental stages, teaching methodologies, curriculum design, learning assessment (Bloom taxonomy), and NEP 2020.",
        "guidance": {
          "skillsToDevelop": [
            "Lesson plan design with measurable objectives",
            "Formative and summative assessment crafting",
            "Classroom management and inclusive education strategies",
            "Educational technology integration"
          ],
          "suggestedTopics": [
            "Piaget and Vygotsky cognitive development theories",
            "Bloom’s Taxonomy of educational objectives",
            "National Education Policy (NEP 2020) vision",
            "Special education needs (SEN) and mainstreaming"
          ],
          "practicalActivities": [
            "Design a 45-minute lesson plan for Class 8 using Bloom’s taxonomy",
            "Craft a rubric for evaluating student creative writing",
            "Review accessibility adaptations needed for a visually impaired student"
          ],
          "projectSuggestions": [
            "Class 8 Inclusive Pedagogy Lesson Plan Dossier",
            "Formative Assessment Rubric & Evaluation Toolkit"
          ],
          "careerRelevance": "Prepares students for teaching careers, curriculum developers, instructional designers, and educational policy analysts.",
          "roadmapSteps": [
            "Week 1–2: Study cognitive development and learning theories",
            "Week 3–4: Learn lesson planning and assessment rubrics",
            "Week 5–6: Design a complete classroom teaching module"
          ]
        }
      },
      {
        "id": "ba_performing_arts",
        "title": "15. Performing Arts",
        "foundationLabel": "Music, Theatre, Dance & Aesthetic Performance Theory",
        "bankKeys": [
          "arts_english_media",
          "arts_history_geography"
        ],
        "focusSummary": "Indian classical and contemporary dance/music, dramaturgy, stage performance, voice modulation, and aesthetic philosophy (Natyashastra).",
        "guidance": {
          "skillsToDevelop": [
            "Stage voice modulation and expressive projection",
            "Rhythm and tempo (Tala/Raga) awareness",
            "Dramatic scene analysis and script interpretation",
            "Stage production lighting and blocking coordination"
          ],
          "suggestedTopics": [
            "Rasa theory and Bhava aesthetics in Natyashastra",
            "Major Indian classical dance traditions (Bharatanatyam, Kathak, etc.)",
            "Stanislavski vs Brechtian theatrical traditions",
            "History of folk performing arts traditions in India"
          ],
          "practicalActivities": [
            "Analyze the emotional arc of a classic dramatic monologue",
            "Identify the Nine Rasas in a selected classical performance video",
            "Design a basic stage lighting and blocking script for a 1-act play"
          ],
          "projectSuggestions": [
            "Natyashastra Rasa Aesthetic Analysis Dossier",
            "One-Act Theatrical Stage Production Blueprint"
          ],
          "careerRelevance": "Prepares students for professional stage acting, dance performance, theatre direction, arts management, and cultural heritage roles.",
          "roadmapSteps": [
            "Week 1–2: Study classical aesthetics (Natyashastra, Rasa theory)",
            "Week 3–4: Practice dramatic text analysis and vocal performance",
            "Week 5–6: Produce a staged monologue performance and script"
          ]
        }
      },
      {
        "id": "ba_fine_arts",
        "title": "16. Fine Arts",
        "foundationLabel": "Visual Arts, Drawing, Art History & Composition",
        "bankKeys": [
          "arts_history_geography",
          "arts_english_media"
        ],
        "focusSummary": "Drawing fundamentals, color theory, art history movements (Renaissance to Modernism), printmaking, and visual aesthetics.",
        "guidance": {
          "skillsToDevelop": [
            "Perspective drawing (1-point and 2-point)",
            "Color wheel harmony and pigment mixing",
            "Visual composition and balance (Rule of thirds)",
            "Art historical analysis and visual critiques"
          ],
          "suggestedTopics": [
            "Renaissance, Impressionism, and Modernist art movements",
            "Traditional Indian painting traditions (Mughal, Tanjore, Madhubani)",
            "Medium properties (Oil, Acrylic, Watercolor, Charcoal)",
            "Gallery curation and exhibition design"
          ],
          "practicalActivities": [
            "Create a 2-point perspective architectural drawing on paper",
            "Compose a visual critique of a famous modern painting",
            "Design an exhibition catalog layout for a regional artist group"
          ],
          "projectSuggestions": [
            "Visual Arts Portfolio & Composition Studies",
            "Indian Traditional Painting History & Analysis Essay"
          ],
          "careerRelevance": "Prepares graduates for visual artist, illustrator, art curator, graphic designer, and creative studio director roles.",
          "roadmapSteps": [
            "Week 1–2: Master perspective drawing, proportion, and tonal shading",
            "Week 3–4: Study color harmonies, art history, and visual composition",
            "Week 5–6: Curate a unified visual arts portfolio series"
          ]
        }
      },
      {
        "id": "ba_philosophy",
        "title": "17. Philosophy",
        "foundationLabel": "Epistemology, Ethics, Metaphysics & Logic",
        "bankKeys": [
          "arts_economics_polity",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Classical Indian schools (Nyaya, Vedanta, Buddhism), Western philosophy (Plato, Kant, Utilitarianism), formal logic, and ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Syllogistic logic and truth-table evaluation",
            "Ethical dilemma deconstruction (Deontology vs Consequentialism)",
            "Textual close reading of philosophical treatises",
            "Formulating counter-arguments in rigorous philosophical prose"
          ],
          "suggestedTopics": [
            "Pramana theory (means of valid knowledge) in Indian philosophy",
            "Cartesian skepticism and the Mind-Body problem",
            "Categorical Imperative vs Greatest Happiness Principle",
            "Existentialism and the problem of human freedom"
          ],
          "practicalActivities": [
            "Evaluate an ethical dilemma in medicine using Kantian and Utilitarian lenses",
            "Construct a formal syllogism and test it for logical validity",
            "Compare Advaita Vedanta non-dualism with Buddhist Anatta"
          ],
          "projectSuggestions": [
            "Applied Ethics Dilemma Philosophical Inquiry",
            "Comparative Indian & Western Epistemology Essay"
          ],
          "careerRelevance": "Builds unmatched critical reasoning for civil services, law school entrance, public policy research, and academic philosophy.",
          "roadmapSteps": [
            "Week 1–2: Master deductive logic, validity, and truth tables",
            "Week 3–4: Study Western ethics and Indian Pramana theories",
            "Week 5–6: Write a structured philosophical paper on a moral question"
          ]
        }
      },
      {
        "id": "ba_other",
        "title": "18. BA Other Specialization",
        "foundationLabel": "Interdisciplinary Humanities, Liberal Arts & Society",
        "bankKeys": [
          "arts_economics_polity",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Interdisciplinary humanities studies combining cultural history, political economy, social philosophy, and creative expression.",
        "guidance": {
          "skillsToDevelop": [
            "Cross-disciplinary research and synthesis",
            "Critical textual discourse analysis",
            "Humanities project documentation and defense",
            "Oral presentation and persuasive argument"
          ],
          "suggestedTopics": [
            "Interdisciplinary methodologies in social sciences",
            "Historiography and archival research techniques",
            "Media literacy and digital humanities tools",
            "Public intellectual engagement and ethics"
          ],
          "practicalActivities": [
            "Synthesize insights from history, economics, and literature on an urban issue",
            "Conduct an archival document analysis of a historical newspaper clipping",
            "Deliver an oral presentation on a contemporary cultural debate"
          ],
          "projectSuggestions": [
            "Interdisciplinary Humanities Capstone Paper",
            "Cultural Discourse & Media Analysis Report"
          ],
          "careerRelevance": "Versatile preparation for journalism, publishing, civil services, policy research, and creative industries.",
          "roadmapSteps": [
            "Week 1–2: Learn interdisciplinary inquiry and archival research methods",
            "Week 3–4: Practice critical discourse analysis and synthesis",
            "Week 5–6: Complete a comprehensive interdisciplinary essay"
          ]
        }
      }
    ]
  },
  {
    "id": "bsc",
    "track": "Degree",
    "categoryTitle": "D. Sciences",
    "title": "B.Sc (Bachelor of Science)",
    "shortTag": "Pure & Applied Physical & Life Sciences",
    "description": "Rigorous empirical observation, mathematical derivation, laboratory experimentation, and computational modeling.",
    "specializations": [
      {
        "id": "bsc_maths",
        "title": "Mathematics",
        "foundationLabel": "Intermediate Calculus, Algebra & Proof Thinking Foundation",
        "bankKeys": [
          "science_maths_stats"
        ],
        "focusSummary": "Functions, trigonometry, limits/derivatives intuition, matrices, vectors, and logical proof patterns.",
        "guidance": {
          "skillsToDevelop": [
            "Symbolic algebra & logical proofs",
            "Visualizing functions & rates of change",
            "Structured problem decomposition",
            "Quantitative accuracy"
          ],
          "suggestedTopics": [
            "Sets, functions, domain & range",
            "Limits, derivatives & area-under-curve intuition",
            "Matrices, determinants & linear systems",
            "Permutations, combinations & probability"
          ],
          "practicalActivities": [
            "Sketch y = x², sin(x), and 1/x by hand to spot asymptotes and slopes",
            "Solve a 2-variable linear system algebraically and geometrically",
            "Write out step-by-step justification for a geometric theorem"
          ],
          "projectSuggestions": [
            "Visual Function Transformation Workbook",
            "Probability Puzzle & Simulation Notebook"
          ],
          "careerRelevance": "Foundation for M.Sc. Maths, actuarial science, quantitative finance, cryptography, data science, and teaching.",
          "roadmapSteps": [
            "Week 1–2: Reinforce trigonometry, functions, and algebra",
            "Week 3–4: Practice limits, basic derivatives, and probability",
            "Week 5–6: Explore mathematical problem sets & visual graphing"
          ]
        }
      },
      {
        "id": "bsc_physics",
        "title": "Physics",
        "foundationLabel": "Intermediate Mechanics, Waves, Electricity & Optics Foundation",
        "bankKeys": [
          "science_physics"
        ],
        "focusSummary": "Units & dimensions, kinematics, Newton’s laws, work-energy, waves/optics, and basic DC circuits.",
        "guidance": {
          "skillsToDevelop": [
            "Dimensional checking & unit conversion",
            "Free-body diagrams & conservation thinking",
            "Experimental error estimation",
            "Graphing physical relationships"
          ],
          "suggestedTopics": [
            "Scalars, vectors, kinematics & Newton’s laws",
            "Work, kinetic/potential energy & momentum",
            "Refraction, lenses & wave properties",
            "Ohm’s law, series/parallel resistors & magnetism"
          ],
          "practicalActivities": [
            "Draw free-body diagrams for 5 everyday objects on slopes/pulleys",
            "Measure pendulum period vs length at home to observe √L behavior",
            "Check equations using dimensional analysis"
          ],
          "projectSuggestions": [
            "Simple Pendulum & Gravity Estimation Lab Note",
            "Series vs Parallel Household Circuit Diagram Study"
          ],
          "careerRelevance": "Leads to research, instrumentation, semiconductor/optics industries, meteorology, defense R&D, and aerospace.",
          "roadmapSteps": [
            "Week 1–2: Master vectors, units, and Newton’s laws",
            "Week 3–4: Practice energy conservation and Ohm’s law",
            "Week 5–6: Conduct one simple home measurement & error check"
          ]
        }
      },
      {
        "id": "bsc_chemistry",
        "title": "Chemistry",
        "foundationLabel": "Intermediate Atomic Structure, Bonding, Stoichiometry & Acids Foundation",
        "bankKeys": [
          "science_chemistry"
        ],
        "focusSummary": "Mole concept, periodic trends, chemical bonding, pH & neutralization, and organic functional groups.",
        "guidance": {
          "skillsToDevelop": [
            "Stoichiometric & molarity calculations",
            "Periodic trend prediction",
            "Lab safety & titration precision",
            "Recognizing organic functional groups"
          ],
          "suggestedTopics": [
            "Mole concept & balanced chemical equations",
            "Ionic, covalent & hydrogen bonding",
            "pH scale, acids, bases & neutralization",
            "Hydrocarbons & common organic functional groups"
          ],
          "practicalActivities": [
            "Balance 10 chemical equations and compute limiting reactants",
            "Test natural pH indicators (turmeric/red cabbage) on household liquids",
            "Build 3D ball-and-stick sketches for CH4, H2O, CO2, NH3"
          ],
          "projectSuggestions": [
            "Natural pH Indicator Comparison Lab Log",
            "Periodic Trend & Bonding Flash Reference Guide"
          ],
          "careerRelevance": "Opens careers in pharmaceuticals, materials, analytical labs, polymers, petrochemicals, and quality assurance.",
          "roadmapSteps": [
            "Week 1–2: Solidify mole concept, valency, and balancing",
            "Week 3–4: Review periodic trends, pH, and functional groups",
            "Week 5–6: Practice concentration/molarity calculations"
          ]
        }
      },
      {
        "id": "bsc_statistics",
        "title": "Statistics",
        "foundationLabel": "Probability, Descriptive Stats & Combinatorics Foundation",
        "bankKeys": [
          "science_maths_stats"
        ],
        "focusSummary": "Permutations, probability axioms, mean/variance, sampling bias, and reading statistical distributions.",
        "guidance": {
          "skillsToDevelop": [
            "Probability & expectation calculation",
            "Detecting sampling bias & misleading charts",
            "Spreadsheet statistical formulas",
            "Hypothesis-driven curiosity"
          ],
          "suggestedTopics": [
            "Mean, median, mode, range & standard deviation intuition",
            "Conditional probability & independent events",
            "Permutations & combinations",
            "Random sampling vs biased convenience sampling"
          ],
          "practicalActivities": [
            "Roll two dice 60 times and compare observed sums to theoretical probabilities",
            "Spot misleading truncated y-axes in sample news charts",
            "Compute mean & variance for student quiz scores in a sheet"
          ],
          "projectSuggestions": [
            "Two-Dice Empirical vs Theoretical Distribution Report",
            "Survey Sampling Bias Audit"
          ],
          "careerRelevance": "Vital for data science, biostatistics, clinical trials, actuarial exams (IAI), and market analytics.",
          "roadmapSteps": [
            "Week 1–2: Master combinations and basic probability rules",
            "Week 3–4: Practice averages, variance, and sampling concepts",
            "Week 5–6: Analyze a small real dataset cleanly"
          ]
        }
      },
      {
        "id": "bsc_cs",
        "title": "Computer Science",
        "foundationLabel": "Programming Logic, Number Systems & Discrete Thinking Foundation",
        "bankKeys": [
          "science_cs_data",
          "bca_computing"
        ],
        "focusSummary": "Binary/hex systems, algorithm flowcharts, loops/conditionals logic, basic data structures, and OS/networking intro.",
        "guidance": {
          "skillsToDevelop": [
            "Step-by-step algorithmic thinking",
            "Tracing loops & conditional branches",
            "Understanding memory & binary logic",
            "Structured debugging"
          ],
          "suggestedTopics": [
            "Binary/decimal conversion & logic gates (AND, OR, NOT)",
            "Variables, loops, arrays & functions",
            "Time complexity intuition (linear vs binary search)",
            "Basic hardware, OS & internet request flow"
          ],
          "practicalActivities": [
            "Trace 5 short pseudocode loops by hand on paper",
            "Convert IP-style byte values between decimal and binary",
            "Write step-by-step pseudocode for finding the 2nd largest number"
          ],
          "projectSuggestions": [
            "Algorithm Flowchart & Pseudocode Workbook",
            "Simple To-Do or Number Guessing CLI Program"
          ],
          "careerRelevance": "Prepares students for software development, M.Sc. CS/MCA, systems engineering, and tech consulting.",
          "roadmapSteps": [
            "Week 1–2: Master binary logic & flowchart/pseudocode tracing",
            "Week 3–4: Practice arrays, loops, and basic Python/C syntax",
            "Week 5–6: Build a small console tool"
          ]
        }
      },
      {
        "id": "bsc_data_science",
        "title": "Data Science",
        "foundationLabel": "Mathematics, Statistics & Computing Logic Foundation",
        "bankKeys": [
          "science_cs_data",
          "science_maths_stats"
        ],
        "focusSummary": "Probability, descriptive statistics, structured tables, Python/logic basics, and reading data visualizations.",
        "guidance": {
          "skillsToDevelop": [
            "Cleaning messy data tables",
            "Statistical & probabilistic reasoning",
            "Writing simple data filtering logic",
            "Visualizing trends honestly"
          ],
          "suggestedTopics": [
            "Data types (numerical vs categorical)",
            "Mean, median, outliers & correlation",
            "Boolean filtering & aggregation logic",
            "Overfitting vs generalization intuition"
          ],
          "practicalActivities": [
            "Clean a small CSV with missing values and duplicates",
            "Compare mean vs median when one outlier is added",
            "Plot scatter plots to distinguish strong vs zero correlation"
          ],
          "projectSuggestions": [
            "Public Weather or Cricket Stats Exploratory Notebook",
            "Outlier & Correlation Visual Guide"
          ],
          "careerRelevance": "Direct foundation for data analyst, ML junior engineer, BI developer, and quantitative research roles.",
          "roadmapSteps": [
            "Week 1–2: Reinforce probability, averages, and ratios",
            "Week 3–4: Practice CSV exploration & filtering logic",
            "Week 5–6: Complete a visual exploratory report"
          ]
        }
      },
      {
        "id": "bsc_biology",
        "title": "Biology",
        "foundationLabel": "Intermediate Cell Biology, Genetics & Physiology Foundation",
        "bankKeys": [
          "science_biology_life"
        ],
        "focusSummary": "Cell organelles, mitosis/meiosis, photosynthesis & respiration, Mendelian genetics, and ecology.",
        "guidance": {
          "skillsToDevelop": [
            "Biological diagram & process labeling",
            "Scientific observation & hypothesis testing",
            "Connecting cellular mechanisms to organisms",
            "Careful lab record keeping"
          ],
          "suggestedTopics": [
            "Prokaryotic vs eukaryotic cells & organelles",
            "Photosynthesis vs cellular respiration",
            "Mendelian inheritance & DNA basics",
            "Human organ systems & ecological food webs"
          ],
          "practicalActivities": [
            "Compare plant vs animal cell structures in a labelled sketch",
            "Solve 5 monohybrid & dihybrid Punnett square crosses",
            "Document 10 local plant species and their adaptations"
          ],
          "projectSuggestions": [
            "Local Campus Biodiversity & Adaptation Field Log",
            "Mendelian Genetics Punnett Square Problem Set"
          ],
          "careerRelevance": "Prepares for research, biotechnology, teaching, environmental science, and M.Sc. life science tracks.",
          "roadmapSteps": [
            "Week 1–2: Review cell biology, osmosis, and respiration",
            "Week 3–4: Practice genetics crosses and ecology cycles",
            "Week 5–6: Document a local biodiversity observation"
          ]
        }
      },
      {
        "id": "bsc_biotech",
        "title": "Biotechnology",
        "foundationLabel": "Biology + Chemistry & Molecular Basics Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "DNA/RNA structure, enzymes, fermentation, sterile lab basics, and biotech applications in medicine & agriculture.",
        "guidance": {
          "skillsToDevelop": [
            "Molecular biology visualization",
            "Buffer, pH & dilution math",
            "Sterile technique awareness",
            "Bioethics awareness"
          ],
          "suggestedTopics": [
            "DNA replication, transcription & translation basics",
            "Enzymes & restriction cutting intuition",
            "Fermentation & bioprocessing basics",
            "PCR & recombinant DNA introductory concepts"
          ],
          "practicalActivities": [
            "Calculate 10x and 100x serial dilutions accurately",
            "Map the Central Dogma (DNA -> RNA -> Protein) with an example codon",
            "List 4 everyday products made via microbial fermentation"
          ],
          "projectSuggestions": [
            "Central Dogma & Genetic Engineering Poster Guide",
            "Serial Dilution & Buffer Calculation Practice Set"
          ],
          "careerRelevance": "Leads to biopharma, vaccine/biologics R&D, agri-biotech, bioinformatics, and quality control labs.",
          "roadmapSteps": [
            "Week 1–2: Strengthen DNA/protein concepts and molarity math",
            "Week 3–4: Learn enzyme action & sterile lab principles",
            "Week 5–6: Research one real Indian biopharma process"
          ]
        }
      },
      {
        "id": "bsc_microbiology",
        "title": "Microbiology",
        "foundationLabel": "Microbial Cell Biology, Chemistry & Hygiene Foundation",
        "bankKeys": [
          "science_biology_life"
        ],
        "focusSummary": "Bacteria, viruses & fungi differences, staining/microscopy basics, immunity, and food/medical microbes.",
        "guidance": {
          "skillsToDevelop": [
            "Aseptic & biosafety habits",
            "Distinguishing bacterial vs viral vs fungal traits",
            "Microscopy magnification math",
            "Accurate colony/lab observation"
          ],
          "suggestedTopics": [
            "Prokaryote structure & Gram staining concept",
            "Beneficial vs pathogenic microbes",
            "Antibiotics vs vaccines (why antibiotics skip viruses)",
            "Sterilization, pasteurization & aseptic basics"
          ],
          "practicalActivities": [
            "Calculate total magnification across 10x eyepiece & objective lenses",
            "Categorize 6 common microbes into helpful vs harmful roles",
            "Contrast vaccination prevention vs antibiotic treatment"
          ],
          "projectSuggestions": [
            "Beneficial Microbes in Food & Health Illustrated Brief",
            "Biosafety & Sterilization Methods Comparison Chart"
          ],
          "careerRelevance": "Supports careers in clinical microbiology labs, food safety (FSSAI), pharma QC, and infectious disease research.",
          "roadmapSteps": [
            "Week 1–2: Master microbial groups and cell wall basics",
            "Week 3–4: Learn sterilization, immunity, and microscopy",
            "Week 5–6: Study food or clinical microbiology workflows"
          ]
        }
      },
      {
        "id": "bsc_biochemistry",
        "title": "Biochemistry",
        "foundationLabel": "Organic Chemistry + Cell Biology & Biomolecules Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "Carbohydrates, proteins, lipids, nucleic acids, enzyme kinetics intuition, and pH/buffers in living cells.",
        "guidance": {
          "skillsToDevelop": [
            "Connecting chemical groups to biological function",
            "Molarity, pH & buffer calculations",
            "Metabolic pathway thinking",
            "Quantitative lab precision"
          ],
          "suggestedTopics": [
            "Monomers & polymers of 4 major biomolecules",
            "Enzyme lock-and-key / active-site basics",
            "ATP as cellular energy currency",
            "Buffer role in maintaining blood pH ~7.4"
          ],
          "practicalActivities": [
            "Match each biomolecule class to its monomer and dietary example",
            "Explain how extreme heat or pH denatures an enzyme like amylase",
            "Solve basic dilution & molarity concentration problems"
          ],
          "projectSuggestions": [
            "4 Biomolecules Structure & Function Comparison Atlas",
            "Factors Affecting Enzyme Activity Concept Brief"
          ],
          "careerRelevance": "Strong route into clinical diagnostics, pharma research, nutrition science, and molecular medicine.",
          "roadmapSteps": [
            "Week 1–2: Review chemical bonding, pH, and organic groups",
            "Week 3–4: Study biomolecules and enzyme behavior",
            "Week 5–6: Practice biochemical concentration math"
          ]
        }
      },
      {
        "id": "bsc_genetics",
        "title": "Genetics",
        "foundationLabel": "Biology, Inheritance, Probability & DNA Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_maths_stats"
        ],
        "focusSummary": "Chromosomes, Mendel’s laws, pedigree patterns, mutations, and genetic probability ratios.",
        "guidance": {
          "skillsToDevelop": [
            "Pedigree & Punnett probability calculation",
            "Distinguishing dominant, recessive & sex-linked traits",
            "Molecular accuracy",
            "Ethical reasoning in genetics"
          ],
          "suggestedTopics": [
            "Mitosis vs meiosis & chromosome behavior",
            "Mendelian ratios & incomplete dominance",
            "DNA structure, base pairing & mutations",
            "Pedigree analysis basics"
          ],
          "practicalActivities": [
            "Solve 5 pedigree charts to identify autosomal vs X-linked traits",
            "Apply A-T and G-C pairing rules to find complementary DNA strands",
            "Calculate probability of specific offspring genotypes"
          ],
          "projectSuggestions": [
            "Pedigree & Trait Inheritance Solved Workbook",
            "DNA Mutation Types & Effects Visual Guide"
          ],
          "careerRelevance": "Prepares for genomics, genetic counseling, bioinformatics, plant/animal breeding, and biomedical research.",
          "roadmapSteps": [
            "Week 1–2: Review meiosis and Mendelian inheritance math",
            "Week 3–4: Practice DNA base-pairing & pedigree logic",
            "Week 5–6: Explore introductory genomic concepts"
          ]
        }
      },
      {
        "id": "bsc_zoology",
        "title": "Zoology",
        "foundationLabel": "Animal Diversity, Physiology & Ecology Foundation",
        "bankKeys": [
          "science_biology_life"
        ],
        "focusSummary": "Classification, vertebrate/invertebrate traits, human & animal physiology, evolution, and conservation.",
        "guidance": {
          "skillsToDevelop": [
            "Taxonomic observation & classification",
            "Comparative anatomy understanding",
            "Field ecology documentation",
            "Scientific sketching"
          ],
          "suggestedTopics": [
            "Major animal phyla & defining traits",
            "Circulatory, respiratory & nervous system basics",
            "Natural selection & adaptation",
            "Wildlife conservation & biodiversity hotspots"
          ],
          "practicalActivities": [
            "Classify 10 local insects/birds/reptiles by key physical traits",
            "Compare 2-chambered, 3-chambered, and 4-chambered hearts",
            "Document local pollinator-plant interactions"
          ],
          "projectSuggestions": [
            "Campus/Neighborhood Bird & Pollinator Observation Log",
            "Comparative Vertebrate Heart & Respiration Chart"
          ],
          "careerRelevance": "Supports careers in wildlife biology, veterinary/allied sciences, aquaculture, research, and environmental agencies.",
          "roadmapSteps": [
            "Week 1–2: Review animal phyla and vertebrate physiology",
            "Week 3–4: Study evolution and ecosystem food webs",
            "Week 5–6: Complete a local fauna field diary"
          ]
        }
      },
      {
        "id": "bsc_env_science",
        "title": "Environmental Science",
        "foundationLabel": "Ecology, Environmental Chemistry & Geography Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry",
          "arts_history_geography"
        ],
        "focusSummary": "Biogeochemical cycles, air/water quality parameters, climate science, waste management, and sustainability.",
        "guidance": {
          "skillsToDevelop": [
            "Water/air parameter interpretation (BOD, pH, AQI)",
            "Systems thinking across ecosystems",
            "Environmental data analysis",
            "Sustainability auditing"
          ],
          "suggestedTopics": [
            "Carbon, nitrogen & water cycles",
            "Greenhouse effect & climate indicators",
            "BOD, COD, TDS & water pollution basics",
            "Renewable energy & circular waste management"
          ],
          "practicalActivities": [
            "Audit plastic & paper waste generated by a household over 7 days",
            "Track your city AQI for a week and link it to weather/traffic",
            "Compare energy payback of rooftop solar vs grid power"
          ],
          "projectSuggestions": [
            "Campus Water & Waste Sustainability Mini-Audit",
            "7-Day City AQI & Weather Correlation Chart"
          ],
          "careerRelevance": "Leads to ESG consulting, environmental impact assessment (EIA), pollution control boards, and climate tech.",
          "roadmapSteps": [
            "Week 1–2: Study ecological cycles and pollution indicators",
            "Week 3–4: Learn water quality & climate chemistry basics",
            "Week 5–6: Run a small sustainability audit"
          ]
        }
      },
      {
        "id": "bsc_biomedical",
        "title": "Biomedical Science",
        "foundationLabel": "Human Biology, Chemistry & Diagnostic Foundations",
        "bankKeys": [
          "science_biology_life",
          "medical_clinical_core"
        ],
        "focusSummary": "Human physiology, pathology intro, immune response, biomolecules, and how lab tests diagnose disease.",
        "guidance": {
          "skillsToDevelop": [
            "Connecting lab biomarkers to body systems",
            "Experimental & diagnostic reasoning",
            "Clear biomedical terminology",
            "Precision & biosafety"
          ],
          "suggestedTopics": [
            "Homeostasis & major organ systems",
            "Innate vs adaptive immune response",
            "Blood components & basic diagnostic markers",
            "Enzyme & cell dysfunction basics"
          ],
          "practicalActivities": [
            "Interpret a sample Complete Blood Count (RBC, WBC, Platelets) normal ranges",
            "Trace how antibodies neutralize antigens",
            "Study how insulin regulates blood glucose levels"
          ],
          "projectSuggestions": [
            "Common Blood Biomarkers & Organ System Guide",
            "Homeostasis Feedback Loop Illustrated Diagram"
          ],
          "careerRelevance": "Prepares for medical research, clinical diagnostics, pharma R&D, public health, and postgraduate health sciences.",
          "roadmapSteps": [
            "Week 1–2: Review human physiology and blood components",
            "Week 3–4: Study immunity, biomolecules, and homeostasis",
            "Week 5–6: Explore diagnostic biomarker case studies"
          ]
        }
      },
      {
        "id": "bsc_it",
        "title": "15. B.Sc. Information Technology",
        "foundationLabel": "IT Infrastructure, Operating Systems & Networks",
        "bankKeys": [
          "science_cs_data",
          "science_maths_stats"
        ],
        "focusSummary": "Network architecture, systems administration, cloud fundamentals, web computing, and database management.",
        "guidance": {
          "skillsToDevelop": [
            "Linux system administration",
            "Network routing and IP configuration",
            "SQL query optimization",
            "Scripting with Python and Bash"
          ],
          "suggestedTopics": [
            "Client-server network protocols",
            "Operating system memory and process management",
            "Enterprise storage and backup architectures",
            "IT security and firewall configuration"
          ],
          "practicalActivities": [
            "Configure a multi-user Linux server environment with SSH access",
            "Set up a local network subnet and test routing with traceroute",
            "Write a script to automate log analysis and error alerting"
          ],
          "projectSuggestions": [
            "Linux Enterprise Server Infrastructure Blueprint",
            "Network Subnetting & Protocol Analysis Project"
          ],
          "careerRelevance": "Prepares graduates for systems engineer, network administrator, IT consultant, and cloud support roles.",
          "roadmapSteps": [
            "Week 1–2: Master Linux commands and shell scripting",
            "Week 3–4: Study network protocols and IP subnetting",
            "Week 5–6: Build a configured virtual network with automated backups"
          ]
        }
      },
      {
        "id": "bsc_ai",
        "title": "16. B.Sc. Artificial Intelligence",
        "foundationLabel": "Machine Learning, Neural Networks & Heuristic Logic",
        "bankKeys": [
          "science_cs_data",
          "science_maths_stats"
        ],
        "focusSummary": "Heuristic search, supervised machine learning, deep learning architectures, computer vision, and NLP basics.",
        "guidance": {
          "skillsToDevelop": [
            "Python programming with NumPy and scikit-learn",
            "Model training, validation, and hyperparameter tuning",
            "Neural network implementation with PyTorch",
            "Data preprocessing and feature scaling"
          ],
          "suggestedTopics": [
            "Linear algebra and calculus foundations of machine learning",
            "Gradient descent optimization algorithms",
            "Convolutional and recurrent neural network concepts",
            "AI ethics and model fairness"
          ],
          "practicalActivities": [
            "Build an image classification model using a convolutional neural network",
            "Implement linear and logistic regression from scratch using NumPy",
            "Evaluate model performance using confusion matrices and cross-validation"
          ],
          "projectSuggestions": [
            "Deep Learning Image Classification Portfolio",
            "Machine Learning From Scratch Algorithm Suite"
          ],
          "careerRelevance": "Prepares graduates for junior AI engineer, machine learning analyst, and computational data scientist roles.",
          "roadmapSteps": [
            "Week 1–2: Master linear algebra and vector operations in NumPy",
            "Week 3–4: Train and tune classical machine learning classifiers",
            "Week 5–6: Build and deploy a deep neural network image classifier"
          ]
        }
      },
      {
        "id": "bsc_electronics",
        "title": "17. B.Sc. Electronics",
        "foundationLabel": "Semiconductor Physics, Analog/Digital Circuits & Microprocessors",
        "bankKeys": [
          "btech_ece_electronics",
          "science_physics"
        ],
        "focusSummary": "Semiconductor diode and transistor circuits, operational amplifiers, digital logic design, and 8085/8051 microcontrollers.",
        "guidance": {
          "skillsToDevelop": [
            "Oscilloscope and multimeter measurement accuracy",
            "Circuit simulation using SPICE software",
            "Digital logic circuit design (K-Maps, multiplexers)",
            "Microcontroller assembly/C programming"
          ],
          "suggestedTopics": [
            "PN junction physics and BJT/FET characteristics",
            "Op-amp circuits (Inverting, non-inverting, filters)",
            "Boolean simplification and flip-flop state diagrams",
            "ADC/DAC conversion principles"
          ],
          "practicalActivities": [
            "Simulate a regulated DC power supply with bridge rectifier and capacitor filter",
            "Design a 4-bit binary up-counter using D flip-flops",
            "Program an 8051 microcontroller to generate a square wave on an output pin"
          ],
          "projectSuggestions": [
            "Regulated DC Power Supply Design & Simulation",
            "Digital Sequential Counter Circuit Dossier"
          ],
          "careerRelevance": "Direct pathway to electronics technician, hardware test engineer, embedded systems developer, and M.Sc. Electronics.",
          "roadmapSteps": [
            "Week 1–2: Master semiconductor diodes, transistors, and biasing",
            "Week 3–4: Study digital gates, K-maps, and flip-flops",
            "Week 5–6: Simulate and test an operational amplifier audio filter"
          ]
        }
      },
      {
        "id": "bsc_bioinformatics",
        "title": "18. B.Sc. Bioinformatics",
        "foundationLabel": "Computational Genomics, Sequence Alignment & Molecular Modeling",
        "bankKeys": [
          "science_cs_data",
          "science_biology_life"
        ],
        "focusSummary": "Biological databases (NCBI, PDB), sequence alignment algorithms (BLAST, Smith-Waterman), phylogenetic trees, and Python for biology.",
        "guidance": {
          "skillsToDevelop": [
            "Querying NCBI and UniProt databases",
            "Pairwise and multiple sequence alignment",
            "Python scripting with BioPython",
            "3D protein structure visualization using PyMOL"
          ],
          "suggestedTopics": [
            "BLAST algorithm heuristics and E-value interpretation",
            "Substitution matrices (PAM, BLOSUM62)",
            "Phylogenetic tree reconstruction methods",
            "Genomic DNA sequencing technology principles"
          ],
          "practicalActivities": [
            "Run BLAST search to identify homologous sequences for a disease protein",
            "Visualize active binding site pockets of an enzyme in PyMOL",
            "Write a BioPython script to parse FASTA files and compute GC content"
          ],
          "projectSuggestions": [
            "Disease Protein Sequence Alignment & BLAST Report",
            "Enzyme Molecular Structure Visualization Portfolio"
          ],
          "careerRelevance": "Prepares graduates for bioinformatician, computational biology analyst, pharmaceutical research assistant, and genomics careers.",
          "roadmapSteps": [
            "Week 1–2: Learn biological database navigation and FASTA formats",
            "Week 3–4: Master sequence alignment algorithms and BLOSUM matrices",
            "Week 5–6: Perform a computational molecular modeling case study"
          ]
        }
      },
      {
        "id": "bsc_forensic",
        "title": "19. B.Sc. Forensic Science",
        "foundationLabel": "Crime Scene Analysis, Forensic Chemistry, DNA & Toxicology",
        "bankKeys": [
          "science_chemistry",
          "science_biology_life"
        ],
        "focusSummary": "Fingerprint pattern analysis, forensic toxicology, bloodstain pattern analysis, ballistics, and forensic DNA profiling.",
        "guidance": {
          "skillsToDevelop": [
            "Crime scene evidence preservation protocols",
            "Fingerprint lifting and classification (Henry system)",
            "Presumptive and confirmatory chemical spot tests",
            "Chain of custody documentation"
          ],
          "suggestedTopics": [
            "Locard’s Exchange Principle in criminalistics",
            "Forensic toxicology and poison detection methods",
            "Short Tandem Repeat (STR) DNA profiling basics",
            "Forensic ballistics and firearm barrel striations"
          ],
          "practicalActivities": [
            "Perform latent fingerprint lifting using dusting powder on glass surfaces",
            "Conduct presumptive Kastle-Meyer test for bloodstain identification",
            "Draft a chain of custody evidence log for mock physical exhibits"
          ],
          "projectSuggestions": [
            "Forensic Crime Scene Evidence Processing Manual",
            "Toxicology Spot Testing & Fingerprint Classification Dossier"
          ],
          "careerRelevance": "Prepares students for forensic laboratory assistant, crime scene investigator, handwriting expert, and scientific officer roles.",
          "roadmapSteps": [
            "Week 1–2: Study Locard principle and crime scene preservation protocols",
            "Week 3–4: Learn fingerprint classification and chemical spot tests",
            "Week 5–6: Complete a simulated crime scene evidence report"
          ]
        }
      },
      {
        "id": "bsc_food_tech",
        "title": "20. B.Sc. Food Science and Technology",
        "foundationLabel": "Food Microbiology, Preservation Processing & Quality Standards",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "Thermal food preservation (pasteurization, canning), food spoilage microbiology, food chemistry, packaging, and FSSAI standards.",
        "guidance": {
          "skillsToDevelop": [
            "Food quality testing (Moisture, Ash, Acidity)",
            "Microbial plating for bacterial contamination",
            "Nutritional labeling calculation",
            "HACCP food safety plan drafting"
          ],
          "suggestedTopics": [
            "Thermal death kinetics (D-value, z-value) in sterilization",
            "Food preservation mechanisms (Refrigeration, dehydration, fermentation)",
            "Food additives and preservative regulations",
            "FSSAI hygiene and packaging standards"
          ],
          "practicalActivities": [
            "Measure titratable acidity in fruit juice samples",
            "Plate serial dilutions of milk to count total bacterial colony forming units (CFU)",
            "Design a complete HACCP food safety plan for a commercial bakery"
          ],
          "projectSuggestions": [
            "Commercial Bakery HACCP Food Safety Plan",
            "Food Spoilage Microbial Evaluation Study"
          ],
          "careerRelevance": "Direct route to food quality analyst, food safety officer, product development associate, and brewery/dairy technologist.",
          "roadmapSteps": [
            "Week 1–2: Master food chemistry and nutrient testing techniques",
            "Week 3–4: Study food preservation kinetics and microbial spoilage",
            "Week 5–6: Construct a comprehensive HACCP food safety audit blueprint"
          ]
        }
      },
      {
        "id": "bsc_nutrition",
        "title": "21. B.Sc. Nutrition & Dietetics",
        "foundationLabel": "Human Metabolism, Clinical Dietetics & Meal Planning",
        "bankKeys": [
          "science_biology_life",
          "allied_critical_nutrition_informatics"
        ],
        "focusSummary": "Macro/micronutrient biochemistry, therapeutic diet planning for diabetes/hypertension, lifecycle nutrition, and community health.",
        "guidance": {
          "skillsToDevelop": [
            "Nutritional assessment (Anthropometry, Dietary recall)",
            "Therapeutic diet chart design using food exchange lists",
            "Caloric energy expenditure calculation (BMR, TEE)",
            "Nutritional counseling communication"
          ],
          "suggestedTopics": [
            "Digestion, absorption, and metabolic pathways of carbohydrates, lipids, proteins",
            "Vitamin and mineral deficiency syndromes",
            "Therapeutic nutrition for cardiovascular disease and diabetes",
            "Public health nutrition programs in India"
          ],
          "practicalActivities": [
            "Calculate BMI, BMR, and Daily Calorie needs for a sample sedentary adult",
            "Design a 7-day therapeutic meal plan for a diabetic patient",
            "Perform dietary 24-hour recall analysis for a student athlete"
          ],
          "projectSuggestions": [
            "Therapeutic Diabetic Meal Plan & Exchange List Guide",
            "Community Nutritional Assessment Field Report"
          ],
          "careerRelevance": "Direct pathway to clinical dietitian, sports nutritionist, wellness counselor, and public health nutrition consultant.",
          "roadmapSteps": [
            "Week 1–2: Master macro and micronutrient metabolism and energy math",
            "Week 3–4: Learn clinical diet planning using food exchange lists",
            "Week 5–6: Design a therapeutic meal plan for a specific clinical case"
          ]
        }
      },
      {
        "id": "bsc_agriculture",
        "title": "22. B.Sc. Agriculture",
        "foundationLabel": "Agronomy, Soil Science, Crop Physiology & Plant Breeding",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "Crop cultivation practices, soil nutrient management, irrigation methods, plant pathology, agricultural economics, and genetics.",
        "guidance": {
          "skillsToDevelop": [
            "Soil pH and NPK nutrient testing",
            "Crop yield estimation and planting geometry calculation",
            "Plant disease and pest identification",
            "Integrated Pest Management (IPM) planning"
          ],
          "suggestedTopics": [
            "Cereal, pulse, and cash crop agronomy in India",
            "Soil fertility, organic matter, and fertilizer application math",
            "Drip and sprinkler irrigation hydraulics",
            "Mendelian plant breeding and hybrid seed production"
          ],
          "practicalActivities": [
            "Test soil sample for pH and available nitrogen/phosphorus levels",
            "Calculate fertilizer requirement (Urea, DAP, Potash) for 1 hectare of wheat",
            "Identify fungal rust and blight symptoms on cereal leaf specimens"
          ],
          "projectSuggestions": [
            "Hectare-Scale Fertilizer & Agronomic Crop Plan",
            "Integrated Pest Management (IPM) Field Protocol"
          ],
          "careerRelevance": "Prepares graduates for agricultural development officer (ADO), seed technologist, farm manager, and agri-business executive roles.",
          "roadmapSteps": [
            "Week 1–2: Master soil types, NPK chemistry, and seed germination tests",
            "Week 3–4: Learn crop agronomy, pest life cycles, and irrigation math",
            "Week 5–6: Design an integrated farm crop and nutrient plan"
          ]
        }
      },
      {
        "id": "bsc_mpc",
        "title": "23. MPC — Mathematics, Physics and Chemistry",
        "foundationLabel": "Classical Triple-Discipline Physical Science Foundation",
        "bankKeys": [
          "science_maths_stats",
          "science_physics"
        ],
        "focusSummary": "Integrated foundations in differential calculus, classical mechanics, chemical bonding, thermodynamics, and laboratory sciences.",
        "guidance": {
          "skillsToDevelop": [
            "Mathematical derivation and problem solving",
            "Physics laboratory measurement and error analysis",
            "Chemical titration and quantitative stoichiometry",
            "Scientific graphing and data logging"
          ],
          "suggestedTopics": [
            "Calculus applications in kinematics and dynamics",
            "Wave optics, thermodynamics, and electromagnetism",
            "Inorganic periodic trends and organic reaction mechanisms",
            "Matrix algebra and linear systems of equations"
          ],
          "practicalActivities": [
            "Solve differential equations describing harmonic oscillation",
            "Perform volumetric acid-base titration with phenolphthalein indicator",
            "Verify the focal length of a concave mirror using optical bench experiments"
          ],
          "projectSuggestions": [
            "Integrated Mathematical Physics Harmonic Motion Study",
            "Volumetric Chemical Analysis Laboratory Portfolio"
          ],
          "careerRelevance": "Comprehensive physical science foundation preparing students for advanced research, B.Tech lateral entry, and science teaching.",
          "roadmapSteps": [
            "Week 1–2: Master calculus derivatives and Newton mechanics laws",
            "Week 3–4: Study thermodynamic laws and chemical stoichiometry",
            "Week 5–6: Complete an integrated math-physics laboratory modeling project"
          ]
        }
      },
      {
        "id": "bsc_bzc",
        "title": "24. BZC — Botany, Zoology and Chemistry",
        "foundationLabel": "Classical Triple-Discipline Natural & Life Science Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "Integrated natural sciences spanning plant physiology, animal anatomy, cell biology, organic chemistry, and ecology.",
        "guidance": {
          "skillsToDevelop": [
            "Plant and animal specimen dissection and microscopy",
            "Chemical reaction observation and reagent preparation",
            "Biological classification and taxonomic keys",
            "Scientific biological drawing and labeling"
          ],
          "suggestedTopics": [
            "Angiosperm plant anatomy and photosynthesis pathways",
            "Vertebrate organ systems and evolutionary diversity",
            "Organic stereochemistry and functional group reactions",
            "Ecological pyramids and nutrient cycling"
          ],
          "practicalActivities": [
            "Prepare a stained microscopic slide of plant root tissue showing vascular bundles",
            "Dissect a representative invertebrate specimen to observe nervous anatomy",
            "Perform qualitative chemical tests for aldehydes and ketones"
          ],
          "projectSuggestions": [
            "Taxonomic Botany & Invertebrate Anatomy Manual",
            "Organic Functional Group Qualitative Analysis Portfolio"
          ],
          "careerRelevance": "Direct foundation for pharmaceutical research, environmental science, biotechnology, and botanical/zoological research.",
          "roadmapSteps": [
            "Week 1–2: Master microscopic slide preparation and cellular structures",
            "Week 3–4: Study plant physiology, vertebrate systems, and organic functional groups",
            "Week 5–6: Complete a comprehensive biological specimen study"
          ]
        }
      },
      {
        "id": "bsc_mscs",
        "title": "25. MSCS — Mathematics, Statistics and Computer Science",
        "foundationLabel": "Quantitative Computing, Probability & Algorithmic Modeling",
        "bankKeys": [
          "science_maths_stats",
          "science_cs_data"
        ],
        "focusSummary": "High-demand quantitative computing foundation combining linear algebra, probability theory, statistics, and programming algorithms.",
        "guidance": {
          "skillsToDevelop": [
            "Statistical computing with Python/R",
            "Algorithm design and dynamic programming",
            "Matrix computation and numerical methods",
            "Data visualization and statistical distribution fitting"
          ],
          "suggestedTopics": [
            "Linear algebra (Eigenvalues, matrix decompositions)",
            "Probability distributions (Normal, Poisson, Exponential)",
            "Time complexity analysis of algorithms",
            "Statistical hypothesis testing and regression modeling"
          ],
          "practicalActivities": [
            "Implement matrix multiplication and eigenvalue calculation in Python",
            "Fit a normal distribution to a sample dataset and test goodness of fit",
            "Solve dynamic programming shortest path algorithms in C++"
          ],
          "projectSuggestions": [
            "Statistical Probability Distribution Fitting Engine",
            "Quantitative Linear Algebra & Algorithm Benchmarking Suite"
          ],
          "careerRelevance": "Direct pipeline to data science, financial engineering, quantitative software development, and actuarial analytics careers.",
          "roadmapSteps": [
            "Week 1–2: Master linear algebra matrices, determinants, and vector spaces",
            "Week 3–4: Study probability distributions, variance, and hypothesis tests",
            "Week 5–6: Build a computational data analysis algorithm in Python"
          ]
        }
      },
      {
        "id": "bsc_botany",
        "title": "26. B.Sc. Botany",
        "foundationLabel": "Plant Anatomy, Taxonomy, Physiology & Economic Botany",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "Morphology of cryptogams and phanerogams, plant tissue systems, photosynthesis biochemistry, plant pathology, and ethnobotany.",
        "guidance": {
          "skillsToDevelop": [
            "Plant tissue sectioning, staining, and microscopic observation",
            "Herbarium specimen collection and preservation",
            "Taxonomic floral formula and diagram construction",
            "Plant physiological experiment setup"
          ],
          "suggestedTopics": [
            "Light and dark reactions of photosynthesis (C3, C4, CAM cycles)",
            "Plant water relations (Transpiration, water potential)",
            "Plant hormones (Auxins, Gibberellins, Cytokinins) and growth responses",
            "Economically important medicinal and timber plants"
          ],
          "practicalActivities": [
            "Construct a calibrated herbarium sheet of a local flowering plant",
            "Demonstrate transpiration rate using Ganong photometer",
            "Draw floral diagrams and write floral formulas for three angiosperm families"
          ],
          "projectSuggestions": [
            "Regional Angiosperm Flora Herbarium Collection",
            "Photosynthetic Pigment Paper Chromatography Study"
          ],
          "careerRelevance": "Prepares graduates for botanist, plant taxonomist, forestry officer, horticultural assistant, and botanical research careers.",
          "roadmapSteps": [
            "Week 1–2: Master plant anatomy, cell types, and microscopic staining",
            "Week 3–4: Study photosynthesis pathways, plant hormones, and transpiration",
            "Week 5–6: Build an herbarium collection and family classification guide"
          ]
        }
      }
    ]
  },
  {
    "id": "btech",
    "track": "Degree",
    "categoryTitle": "F. B.Tech (Engineering)",
    "title": "B.Tech / B.E. (Bachelor of Technology)",
    "shortTag": "30 Engineering Branches",
    "description": "Intermediate MPC/science foundations combined with branch-specific introductory engineering principles.",
    "specializations": [
      {
        "id": "btech_cse",
        "title": "Computer Science & Engineering (CSE)",
        "foundationLabel": "Intermediate Maths/Logic + Computing Foundations",
        "bankKeys": [
          "btech_cse_it",
          "bca_computing"
        ],
        "focusSummary": "Discrete math, binary logic, algorithms, time complexity intuition, OS/DBMS concepts, and problem solving.",
        "guidance": {
          "skillsToDevelop": [
            "Algorithmic decomposition & pseudocode",
            "Discrete math & binary logic",
            "Debugging & edge-case testing",
            "Clean modular programming"
          ],
          "suggestedTopics": [
            "Binary arithmetic, logic gates & boolean algebra",
            "Arrays, stacks, queues & search/sort logic",
            "Databases, OS processes & internet protocols",
            "Time complexity intuition (O(1), O(n), O(log n))"
          ],
          "practicalActivities": [
            "Compare linear vs binary search steps on 1,000 sorted items",
            "Convert truth tables into boolean expressions",
            "Trace recursion on factorial/Fibonacci step-by-step"
          ],
          "projectSuggestions": [
            "Sorting Visualizer Concept & Step Counter",
            "Student Timetable Clash-Checker Algorithm"
          ],
          "careerRelevance": "Core pathway to software engineering, systems architecture, cloud/backend engineering, and tech R&D.",
          "roadmapSteps": [
            "Week 1–2: Strengthen discrete math, binary, and loop logic",
            "Week 3–4: Practice arrays, recursion, and searching/sorting",
            "Week 5–6: Build a small logic-heavy utility"
          ]
        }
      },
      {
        "id": "btech_it",
        "title": "Information Technology (IT)",
        "foundationLabel": "Intermediate Maths + Networking, Web & Software Foundations",
        "bankKeys": [
          "btech_cse_it",
          "bca_computing"
        ],
        "focusSummary": "Web & network architecture, databases, programming logic, system integration, and information security.",
        "guidance": {
          "skillsToDevelop": [
            "Full-stack web fundamentals",
            "Relational database structuring",
            "Networking & API request-response flow",
            "Troubleshooting software systems"
          ],
          "suggestedTopics": [
            "Client-server architecture & HTTP status codes",
            "SQL tables, keys & normalization intuition",
            "Loops, functions & modular scripting",
            "Network layers, DNS & basic security"
          ],
          "practicalActivities": [
            "Design normalized tables for Courses, Students, and Enrollments",
            "Inspect network requests in browser DevTools on a static page",
            "Write pseudocode for input validation on a registration form"
          ],
          "projectSuggestions": [
            "Campus Event Registration Data Model",
            "URL Shortener Logic Prototype"
          ],
          "careerRelevance": "Directly prepares for software engineer, web/API developer, database admin, and enterprise IT roles.",
          "roadmapSteps": [
            "Week 1–2: Review binary/networks and core programming flow",
            "Week 3–4: Learn SQL table design & HTTP basics",
            "Week 5–6: Build a small multi-screen web prototype"
          ]
        }
      },
      {
        "id": "btech_aiml",
        "title": "Artificial Intelligence & Machine Learning (AI & ML)",
        "foundationLabel": "Intermediate Calculus/Probability/Vectors + ML Foundations",
        "bankKeys": [
          "btech_ai_ds_cyber",
          "science_maths_stats"
        ],
        "focusSummary": "Vectors & matrices, probability & Bayes intuition, gradient descent concept, data splits, and AI ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Linear algebra & vector operations",
            "Probability & statistical inference",
            "Python data manipulation intuition",
            "Evaluating model bias & accuracy"
          ],
          "suggestedTopics": [
            "Vectors, dot products & simple matrices",
            "Conditional probability & expected value",
            "Supervised vs unsupervised learning basics",
            "Overfitting, underfitting & validation sets"
          ],
          "practicalActivities": [
            "Compute dot products and cosine intuition for 2D preference vectors",
            "Explain why testing on training data inflates accuracy",
            "Trace a simple linear line fit on 5 plotted data points"
          ],
          "projectSuggestions": [
            "Movie/Book Similarity Calculator Using Vectors",
            "Bias & Overfitting Visual Case Notebook"
          ],
          "careerRelevance": "Launchpad for ML engineer, AI research engineer, computer vision, NLP, and intelligent systems careers.",
          "roadmapSteps": [
            "Week 1–2: Reinforce vectors, matrices, and probability",
            "Week 3–4: Learn supervised learning workflow & evaluation",
            "Week 5–6: Build a clean vector-similarity or rule classifier"
          ]
        }
      },
      {
        "id": "btech_ds",
        "title": "Data Science",
        "foundationLabel": "Intermediate Statistics/Calculus + Data Computing Foundation",
        "bankKeys": [
          "btech_ai_ds_cyber",
          "science_maths_stats"
        ],
        "focusSummary": "Probability distributions, summary statistics, correlation vs causation, data wrangling, and predictive intuition.",
        "guidance": {
          "skillsToDevelop": [
            "Statistical distribution reasoning",
            "Data cleaning & schema validation",
            "Querying & aggregating datasets",
            "Clear insight visualization"
          ],
          "suggestedTopics": [
            "Mean, median, variance & normal distribution intuition",
            "Correlation coefficient vs causation",
            "Data types, missing values & feature scaling",
            "Training vs testing accuracy basics"
          ],
          "practicalActivities": [
            "Identify 3 spurious correlations vs causal claims",
            "Compare z-scores of marks across two different exams",
            "Aggregate a sample CSV by category using averages"
          ],
          "projectSuggestions": [
            "Exam Score Normalization & Z-Score Report",
            "Public Transit Delay Exploratory Analysis"
          ],
          "careerRelevance": "Prepares for data scientist, analytics engineer, quantitative analyst, and ML platform roles.",
          "roadmapSteps": [
            "Week 1–2: Master variance, probability, and z-score logic",
            "Week 3–4: Practice table aggregation and chart selection",
            "Week 5–6: Publish a clean exploratory data study"
          ]
        }
      },
      {
        "id": "btech_cyber",
        "title": "Cybersecurity",
        "foundationLabel": "Discrete Math + Networking, OS & Security Foundations",
        "bankKeys": [
          "btech_ai_ds_cyber",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Cryptography math basics (modular arithmetic), CIA triad, network protocols, and vulnerability prevention.",
        "guidance": {
          "skillsToDevelop": [
            "Threat modeling & attack-surface thinking",
            "Networking & TCP/IP protocol knowledge",
            "Basic modular arithmetic & hashing",
            "Secure coding habits"
          ],
          "suggestedTopics": [
            "CIA Triad & defense-in-depth",
            "Symmetric vs asymmetric encryption intuition",
            "TCP/UDP, ports, DNS & firewall rules",
            "Input sanitization & XSS/SQLi prevention"
          ],
          "practicalActivities": [
            "Encrypt and decrypt a message with modular Caesar/affine shifts",
            "Map how TLS/HTTPS uses asymmetric + symmetric keys together",
            "Spot unsanitized input vulnerabilities in a sample form flow"
          ],
          "projectSuggestions": [
            "Caesar/Vigenere Cipher & Frequency Analysis Tool",
            "Home Wi-Fi & Browser Hardening Checklist"
          ],
          "careerRelevance": "Leads to security engineering, penetration testing, cloud security, and cyber defense careers.",
          "roadmapSteps": [
            "Week 1–2: Learn modular math, networking, and CIA principles",
            "Week 3–4: Study encryption vs hashing and web threats",
            "Week 5–6: Build a simple cipher or password strength analyzer"
          ]
        }
      },
      {
        "id": "btech_comp_engg",
        "title": "Computer Engineering",
        "foundationLabel": "Digital Logic, Electronics & Computing Systems Foundation",
        "bankKeys": [
          "btech_cse_it",
          "btech_ece_electronics"
        ],
        "focusSummary": "Bridges hardware and software: logic gates, flip-flops intuition, CPU fetch-decode-execute, and C/assembly basics.",
        "guidance": {
          "skillsToDevelop": [
            "Digital logic & truth-table design",
            "Hardware-software interface understanding",
            "Low-level memory & binary intuition",
            "Systematic debugging"
          ],
          "suggestedTopics": [
            "Logic gates (NAND, NOR, XOR) & half-adder basics",
            "CPU components: ALU, registers, control unit & RAM",
            "Binary, two’s complement & pointers intuition",
            "Embedded vs general-purpose computing"
          ],
          "practicalActivities": [
            "Build a truth table for a 1-bit half-adder using XOR and AND",
            "Trace the CPU fetch-decode-execute cycle for ADD R1, R2",
            "Convert negative decimals using 8-bit two’s complement"
          ],
          "projectSuggestions": [
            "Half-Adder & Logic Gate Truth-Table Simulator",
            "Microprocessor Fetch-Execute Visual Walkthrough"
          ],
          "careerRelevance": "Ideal for embedded systems, computer architecture, firmware engineering, VLSI, and systems software.",
          "roadmapSteps": [
            "Week 1–2: Master binary, two’s complement, and logic gates",
            "Week 3–4: Learn basic CPU & memory architecture",
            "Week 5–6: Design a combinational logic circuit problem set"
          ]
        }
      },
      {
        "id": "btech_ece",
        "title": "Electronics & Communication Engineering (ECE)",
        "foundationLabel": "Intermediate Physics (Electricity/Semiconductors) & Maths Foundation",
        "bankKeys": [
          "btech_ece_electronics",
          "btech_ee_eee"
        ],
        "focusSummary": "Ohm’s & Kirchhoff’s laws, diodes/transistors intro, analog vs digital signals, modulation, and wave basics.",
        "guidance": {
          "skillsToDevelop": [
            "Circuit analysis (KVL/KCL)",
            "Semiconductor & diode behavior intuition",
            "Signal & frequency concepts",
            "Breadboard & multimeter safety"
          ],
          "suggestedTopics": [
            "Series/parallel networks, KVL & KCL",
            "P-N junction diode & forward/reverse bias",
            "Analog vs digital signals & ADC intuition",
            "Electromagnetic spectrum, wavelength & bandwidth"
          ],
          "practicalActivities": [
            "Solve 5 two-loop resistor circuits using Ohm’s law & Kirchhoff rules",
            "Trace how a diode rectifies AC into pulsating DC",
            "Calculate wavelength f·λ = c for FM radio vs Wi-Fi frequencies"
          ],
          "projectSuggestions": [
            "Half-Wave Rectifier Circuit Analysis Note",
            "FM vs Wi-Fi Frequency & Wavelength Comparison Study"
          ],
          "careerRelevance": "Opens careers in VLSI/chip design, telecom/5G, embedded IoT systems, signal processing, and hardware R&D.",
          "roadmapSteps": [
            "Week 1–2: Master Ohm’s law, KVL/KCL, and wave equations",
            "Week 3–4: Understand P-N junctions, transistors, and digital gates",
            "Week 5–6: Analyze a basic rectifier or sensor divider circuit"
          ]
        }
      },
      {
        "id": "btech_ee",
        "title": "Electrical Engineering (EE)",
        "foundationLabel": "Intermediate Electromagnetism, AC/DC Circuits & Maths Foundation",
        "bankKeys": [
          "btech_ee_eee",
          "btech_ece_electronics"
        ],
        "focusSummary": "DC circuits, electromagnetic induction, Faraday’s laws, transformers, power/energy math, and grid basics.",
        "guidance": {
          "skillsToDevelop": [
            "AC/DC power & efficiency calculation",
            "Electromagnetic induction visualization",
            "Electrical safety & earthing awareness",
            "Vector/phasor math readiness"
          ],
          "suggestedTopics": [
            "Power P = VI, energy (kWh) & circuit losses I²R",
            "Faraday’s law, Lenz’s law & transformer turns ratio",
            "Single-phase vs three-phase intuition",
            "Motors vs generators energy conversion"
          ],
          "practicalActivities": [
            "Calculate monthly electricity bill from wattage and hours used",
            "Use transformer ratio Vp/Vs = Np/Ns to explain high-voltage transmission",
            "Compare earthing vs fuse/MCB protection roles"
          ],
          "projectSuggestions": [
            "Home Electrical Load & Energy Audit Calculator",
            "Why Grid Transmission Uses High Voltage Brief"
          ],
          "careerRelevance": "Prepares for power systems, renewable grids, EV powertrains, industrial automation, and PSU/GATE careers.",
          "roadmapSteps": [
            "Week 1–2: Reinforce DC circuits, power, and Faraday’s laws",
            "Week 3–4: Learn transformer ratios and AC fundamentals",
            "Week 5–6: Audit household appliance power & energy loss"
          ]
        }
      },
      {
        "id": "btech_eee",
        "title": "Electrical & Electronics Engineering (EEE)",
        "foundationLabel": "Intermediate Physics (Circuits/Magnetism/Semiconductors) & Maths Foundation",
        "bankKeys": [
          "btech_ee_eee",
          "btech_ece_electronics"
        ],
        "focusSummary": "Combines power/machines fundamentals (circuits, transformers, motors) with diodes, logic gates, and control.",
        "guidance": {
          "skillsToDevelop": [
            "Dual fluency in power circuits & digital logic",
            "Motor & power-electronics intuition",
            "Control feedback thinking",
            "Circuit troubleshooting"
          ],
          "suggestedTopics": [
            "KVL/KCL, power & magnetic induction",
            "Transformers & DC/AC motor principles",
            "Diodes, rectifiers & logic gates",
            "Closed-loop feedback control basics"
          ],
          "practicalActivities": [
            "Trace how a solar inverter converts DC panel output to AC home supply",
            "Draw a closed-loop temperature controller block diagram",
            "Compute current through parallel loads safely"
          ],
          "projectSuggestions": [
            "Solar DC-to-AC Home System Block Design",
            "Automatic Fan Speed Feedback Control Concept"
          ],
          "careerRelevance": "Versatile degree for EV systems, renewable microgrids, industrial automation, robotics power, and IT/core tech.",
          "roadmapSteps": [
            "Week 1–2: Solidify KVL/KCL, magnetism, and logic gates",
            "Week 3–4: Connect transformers with rectifier circuits",
            "Week 5–6: Sketch a solar or EV charging block diagram"
          ]
        }
      },
      {
        "id": "btech_electronics",
        "title": "Electronics Engineering",
        "foundationLabel": "Semiconductors, Analog/Digital Circuits & Maths Foundation",
        "bankKeys": [
          "btech_ece_electronics"
        ],
        "focusSummary": "Diodes, BJT/MOSFET switching intuition, capacitors/inductors, op-amp/sensor concepts, and digital logic.",
        "guidance": {
          "skillsToDevelop": [
            "Component-level circuit reasoning",
            "Reading datasheets & voltage ratings",
            "Mixed-signal (analog + digital) intuition",
            "Soldering & prototyping discipline"
          ],
          "suggestedTopics": [
            "Resistors, capacitors (RC time constant) & inductors",
            "Diodes, LEDs & current-limiting resistors",
            "Transistor as a switch & amplifier",
            "Sensors & analog-to-digital conversion"
          ],
          "practicalActivities": [
            "Calculate the required current-limiting resistor for a 2V, 20mA LED on 5V",
            "Predict how changing R or C changes RC charging speed",
            "Trace a thermistor voltage divider into a microcontroller pin"
          ],
          "projectSuggestions": [
            "LED Current-Limiter & Voltage Divider Design Sheet",
            "RC Timer & Light-Sensor Circuit Concept"
          ],
          "careerRelevance": "Direct fit for consumer electronics, semiconductor hardware, PCB design, IoT devices, and defense electronics.",
          "roadmapSteps": [
            "Week 1–2: Master RC circuits, Ohm’s law, and diode drops",
            "Week 3–4: Learn transistor switching and logic gates",
            "Week 5–6: Design a sensor voltage-divider calculation"
          ]
        }
      },
      {
        "id": "btech_mechanical",
        "title": "Mechanical Engineering",
        "foundationLabel": "Intermediate Mechanics, Thermodynamics & Materials Foundation",
        "bankKeys": [
          "btech_mechanical_auto",
          "science_physics"
        ],
        "focusSummary": "Statics, Newton’s laws, torque & rotational motion, heat/thermodynamics, fluid pressure, and engineering materials.",
        "guidance": {
          "skillsToDevelop": [
            "Free-body force & torque analysis",
            "Thermodynamic energy conservation",
            "CAD spatial visualization",
            "Material selection & unit accuracy"
          ],
          "suggestedTopics": [
            "Equilibrium, friction, torque & moment of inertia",
            "First & Second laws of thermodynamics & heat engines",
            "Stress, strain, Young’s modulus & ductility",
            "Pascal’s law, buoyancy & Bernoulli intuition"
          ],
          "practicalActivities": [
            "Calculate mechanical advantage of a simple gear train or lever",
            "Compare Carnot efficiency limits across hot/cold temperatures",
            "Explain why ductile steel is chosen over brittle cast iron for shafts"
          ],
          "projectSuggestions": [
            "Bicycle Gear Ratio & Torque Analysis Report",
            "Stress-Strain Curve Comparison of Everyday Materials"
          ],
          "careerRelevance": "Foundation for automotive, manufacturing, aerospace, energy turbines, robotics, and design/CAE engineering.",
          "roadmapSteps": [
            "Week 1–2: Master free-body diagrams, torque, and energy conservation",
            "Week 3–4: Study thermodynamics basics & stress-strain properties",
            "Week 5–6: Analyze a mechanical linkage or gear system"
          ]
        }
      },
      {
        "id": "btech_civil",
        "title": "Civil Engineering",
        "foundationLabel": "Intermediate Mechanics, Materials, Surveying Math & Fluids Foundation",
        "bankKeys": [
          "btech_civil_env_mining",
          "science_physics"
        ],
        "focusSummary": "Statics & beam loads, concrete/steel behavior, trigonometry for surveying, soil/water pressure, and structures.",
        "guidance": {
          "skillsToDevelop": [
            "Structural force & equilibrium analysis",
            "Trigonometric height/slope calculation",
            "Construction material & mix intuition",
            "Safety factor & sustainability mindset"
          ],
          "suggestedTopics": [
            "Compression, tension & bending in beams/trusses",
            "Trigonometry for distance & elevation surveying",
            "Fluid pressure with depth & pipe flow basics",
            "Cement hydration, concrete vs steel & soil bearing"
          ],
          "practicalActivities": [
            "Find support reactions on a simply supported beam carrying a center load",
            "Use tan(θ) to estimate building height from distance and angle",
            "Explain why steel rebar is placed on the tension side of concrete beams"
          ],
          "projectSuggestions": [
            "Truss Bridge Tension vs Compression Diagram Study",
            "Campus Slope & Elevation Trigonometry Survey Log"
          ],
          "careerRelevance": "Leads to structural engineering, urban infrastructure, metro/highway projects, water resources, and IES/PSU.",
          "roadmapSteps": [
            "Week 1–2: Reinforce equilibrium, vectors, and trigonometry",
            "Week 3–4: Study tension/compression & fluid pressure basics",
            "Week 5–6: Sketch load paths on a simple footbridge"
          ]
        }
      },
      {
        "id": "btech_chemical",
        "title": "Chemical Engineering",
        "foundationLabel": "Intermediate Chemistry (Thermo/Kinetics) + Maths & Fluid Foundations",
        "bankKeys": [
          "btech_chemical_petro_metal_textile",
          "science_chemistry"
        ],
        "focusSummary": "Mass/energy balances, chemical reaction rates, ideal gas law, separation processes (distillation), and heat transfer.",
        "guidance": {
          "skillsToDevelop": [
            "Mass & energy balance accounting",
            "Reaction rate & equilibrium intuition",
            "Process flow visualization",
            "Plant safety & hazard discipline"
          ],
          "suggestedTopics": [
            "Conservation of mass in mixing/separation streams",
            "Ideal gas law (PV = nRT) & partial pressures",
            "Exothermic vs endothermic reactions & activation energy",
            "Distillation, filtration & heat exchanger basics"
          ],
          "practicalActivities": [
            "Solve a mixing problem: combining 20% and 50% salt solutions",
            "Trace how crude oil separates by boiling points in distillation",
            "Predict equilibrium shift using Le Chatelier’s principle"
          ],
          "projectSuggestions": [
            "Salt-Water Mixing Mass Balance Worksheet",
            "Fractional Distillation Process Flow Diagram"
          ],
          "careerRelevance": "Careers in petrochemicals, pharmaceuticals, clean energy/batteries, polymers, specialty chemicals, and process safety.",
          "roadmapSteps": [
            "Week 1–2: Master stoichiometry, gas laws, and conservation of mass",
            "Week 3–4: Review chemical equilibrium, kinetics, and heat transfer",
            "Week 5–6: Draw a labeled process flow diagram"
          ]
        }
      },
      {
        "id": "btech_biotech",
        "title": "Biotechnology (B.Tech)",
        "foundationLabel": "Biology/Biochemistry + Maths & Bioprocess Engineering Foundation",
        "bankKeys": [
          "btech_biotech_biomed_food_agri",
          "science_biology_life"
        ],
        "focusSummary": "Molecular biology, enzyme catalysis, bioreactor scale-up math, sterile processing, and genetic engineering intro.",
        "guidance": {
          "skillsToDevelop": [
            "Bioprocess mass/dilution calculations",
            "Molecular & microbial mechanism clarity",
            "Engineering scale-up thinking",
            "Regulatory & ethical discipline"
          ],
          "suggestedTopics": [
            "DNA/RNA/Protein synthesis & recombinant concepts",
            "Microbial growth phases (lag, log, stationary)",
            "Enzyme kinetics & pH/temperature sensitivity",
            "Bioreactor aeration, mixing & sterility basics"
          ],
          "practicalActivities": [
            "Plot bacterial doubling growth over 5 generations",
            "Compute serial dilution factor for fermenter inoculation",
            "Compare upstream fermentation vs downstream purification steps"
          ],
          "projectSuggestions": [
            "Bioreactor Upstream-to-Downstream Process Flow",
            "Microbial Exponential Growth Math Worksheet"
          ],
          "careerRelevance": "Bridges biology and engineering for biopharma manufacturing, synthetic biology, biofuels, and bioinformatics.",
          "roadmapSteps": [
            "Week 1–2: Reinforce DNA/proteins, enzymes, and exponential math",
            "Week 3–4: Learn fermentation & bioreactor scale-up basics",
            "Week 5–6: Map a vaccine/insulin production pipeline"
          ]
        }
      },
      {
        "id": "btech_biomed",
        "title": "Biomedical Engineering",
        "foundationLabel": "Physics/Electronics + Human Physiology & Biomaterials Foundation",
        "bankKeys": [
          "btech_biotech_biomed_food_agri",
          "btech_ece_electronics"
        ],
        "focusSummary": "Medical sensors, ECG/EEG biosignal intuition, biomechanics (levers/forces), imaging physics, and biocompatibility.",
        "guidance": {
          "skillsToDevelop": [
            "Translating clinical needs into device specs",
            "Sensor & biosignal comprehension",
            "Biomechanics force modeling",
            "Patient safety & medical ethics"
          ],
          "suggestedTopics": [
            "Biomechanics: joints as mechanical levers",
            "Bio-potentials (ECG heart electrical waveform basics)",
            "X-ray, ultrasound & MRI physical principles",
            "Biocompatible materials for implants"
          ],
          "practicalActivities": [
            "Model the human forearm + bicep as a Class 3 lever with torque math",
            "Contrast sound waves (ultrasound) vs ionizing X-rays in imaging",
            "List safety isolation rules for skin-contact sensors"
          ],
          "projectSuggestions": [
            "Forearm Biomechanical Lever Force Model",
            "Non-Invasive vs Ionizing Medical Imaging Comparison"
          ],
          "careerRelevance": "Prepares for medical device R&D, clinical engineering, prosthetics, diagnostics tech, and health-tech startups.",
          "roadmapSteps": [
            "Week 1–2: Connect torque/circuits to human anatomy",
            "Week 3–4: Study medical imaging & ECG biosignal basics",
            "Week 5–6: Design a concept brief for a wearable health sensor"
          ]
        }
      },
      {
        "id": "btech_aerospace",
        "title": "Aerospace Engineering",
        "foundationLabel": "Intermediate Mechanics, Fluids, Thermodynamics & Vectors Foundation",
        "bankKeys": [
          "btech_aerospace_aero",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Lift, drag, thrust & weight, Bernoulli/pressure aerodynamics, orbital mechanics/gravity, and propulsion.",
        "guidance": {
          "skillsToDevelop": [
            "3D vector & flight-dynamics thinking",
            "Fluid dynamics & propulsion intuition",
            "Lightweight structural awareness",
            "High-precision unit & math discipline"
          ],
          "suggestedTopics": [
            "4 forces of flight (Lift, Weight, Thrust, Drag)",
            "Newton’s 3rd law & momentum in rocket/jet propulsion",
            "Air density change with altitude & Mach number",
            "Orbital velocity & Kepler/gravitation basics"
          ],
          "practicalActivities": [
            "Compute escape/orbital speed scaling with radius using GM/R",
            "Explain why lift decreases at high altitude unless speed increases",
            "Sketch airflow pressure differences above and below a cambered airfoil"
          ],
          "projectSuggestions": [
            "Airfoil Angle-of-Attack & Lift/Drag Study",
            "Multi-Stage Rocket Mass-Ratio Efficiency Brief"
          ],
          "careerRelevance": "Leads to space launch vehicles, satellites, UAV/drones, defense aviation, propulsion, and ISRO/DRDO careers.",
          "roadmapSteps": [
            "Week 1–2: Master gravitation, vectors, and momentum",
            "Week 3–4: Study lift/drag aerodynamics & jet/rocket thrust",
            "Week 5–6: Analyze a UAV or satellite orbit problem set"
          ]
        }
      },
      {
        "id": "btech_aeronautical",
        "title": "Aeronautical Engineering",
        "foundationLabel": "Aerodynamics, Aircraft Structures & Propulsion Foundation",
        "bankKeys": [
          "btech_aerospace_aero",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Atmospheric flight, wing aerodynamics, control surfaces (aileron/elevator/rudder), jet engines, and airframes.",
        "guidance": {
          "skillsToDevelop": [
            "Aerodynamic stability & control comprehension",
            "Thin-walled structural load reasoning",
            "Propulsion cycle intuition",
            "Aviation safety precision"
          ],
          "suggestedTopics": [
            "Roll, pitch & yaw + primary aircraft control surfaces",
            "Subsonic vs supersonic drag & shock concepts",
            "Brayton/jet engine intake-compress-burn-exhaust",
            "Aluminum/composite airframe strength-to-weight"
          ],
          "practicalActivities": [
            "Map which control surface causes pitch, roll, or yaw",
            "Trace air pressure & temperature across a turbojet engine",
            "Calculate wing loading (Weight / Wing Area) for two aircraft"
          ],
          "projectSuggestions": [
            "Aircraft Pitch-Roll-Yaw & Control Surface Guide",
            "Turbojet vs Turbofan Efficiency Comparison"
          ],
          "careerRelevance": "Prepares for aircraft design, MRO (maintenance/repair), UAV engineering, flight testing, and aviation manufacturing.",
          "roadmapSteps": [
            "Week 1–2: Reinforce fluid pressure, torque, and Newton’s laws",
            "Week 3–4: Learn flight axes, airfoils, and turbine cycles",
            "Week 5–6: Design a paper/balsa glider wing-loading test"
          ]
        }
      },
      {
        "id": "btech_automobile",
        "title": "Automobile Engineering",
        "foundationLabel": "Mechanics, Thermodynamics, Powertrain & EV Foundations",
        "bankKeys": [
          "btech_mechanical_auto"
        ],
        "focusSummary": "Torque/gear ratios, friction & braking, IC engine vs electric motor powertrains, suspension, and aerodynamics.",
        "guidance": {
          "skillsToDevelop": [
            "Power, torque & drivetrain math",
            "Braking friction & vehicle dynamics",
            "EV battery & motor basics",
            "Practical mechanical troubleshooting"
          ],
          "suggestedTopics": [
            "Torque vs Power (P = τω) & gearbox multiplication",
            "Static vs kinetic friction in tires & ABS braking",
            "4-stroke engine cycle vs EV electric traction",
            "Aerodynamic drag F ~ v² at highway speeds"
          ],
          "practicalActivities": [
            "Calculate why aerodynamic drag quadruples when speed doubles from 40 to 80 km/h",
            "Compare torque curve of an EV motor vs a petrol engine",
            "Compute gear ratio needed for climbing a steep ramp"
          ],
          "projectSuggestions": [
            "EV vs Petrol Vehicle Energy Cost & Torque Comparison",
            "Braking Distance vs Speed Physics Calculator"
          ],
          "careerRelevance": "Direct pathway into automotive OEMs, EV startups, powertrain R&D, autonomous mobility, and motorsport engineering.",
          "roadmapSteps": [
            "Week 1–2: Master torque, friction, and energy-speed equations",
            "Week 3–4: Study gearboxes, braking, and EV battery basics",
            "Week 5–6: Compare real-world EV vs ICE efficiency data"
          ]
        }
      },
      {
        "id": "btech_robotics",
        "title": "Robotics & Automation",
        "foundationLabel": "Mechanics + Electronics/Sensors + Control & Coding Foundation",
        "bankKeys": [
          "btech_robotics_mechatronics",
          "btech_ece_electronics"
        ],
        "focusSummary": "Sensors & actuators, degrees of freedom, PID feedback intuition, kinematics math, and industrial automation.",
        "guidance": {
          "skillsToDevelop": [
            "Integrating mechanics, circuits & software",
            "Coordinate geometry & joint kinematics",
            "Feedback-loop tuning intuition",
            "Sensor noise awareness"
          ],
          "suggestedTopics": [
            "Sensors (ultrasonic, encoder, IMU) vs Actuators (servo, stepper)",
            "Degrees of freedom (DOF) & robotic arm workspace",
            "Open-loop vs closed-loop PID control intuition",
            "Pulse Width Modulation (PWM) for motor speed"
          ],
          "practicalActivities": [
            "Compute (x, y) end-effector reach for a 2-link planar arm using cos/sin",
            "Draw a closed-loop line-follower robot logic flowchart",
            "Contrast stepper motor precision vs DC motor continuous speed"
          ],
          "projectSuggestions": [
            "2-Link Robotic Arm Reach Calculator",
            "Line-Follower Sensor & Feedback Flowchart"
          ],
          "careerRelevance": "Prepares for industrial robotics, warehouse automation, autonomous drones/AGVs, and intelligent manufacturing.",
          "roadmapSteps": [
            "Week 1–2: Reinforce trigonometry, torque, and DC circuits",
            "Week 3–4: Learn sensors, PWM, and feedback loops",
            "Week 5–6: Simulate a 2D robot arm or line-follower logic"
          ]
        }
      },
      {
        "id": "btech_mechatronics",
        "title": "Mechatronics",
        "foundationLabel": "Mechanical + Electrical/Electronics + Embedded Control Foundation",
        "bankKeys": [
          "btech_robotics_mechatronics",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Electro-mechanical systems, gears & linkages, microcontrollers, relays/drivers, and PLC/automation concepts.",
        "guidance": {
          "skillsToDevelop": [
            "Cross-disciplinary system debugging",
            "Motor driver & power isolation awareness",
            "Mechanical coupling & gear matching",
            "Structured ladder/state-machine logic"
          ],
          "suggestedTopics": [
            "Mechanical gears/belts paired with electric motors",
            "Relays, MOSFET drivers & flyback diode protection",
            "ADC/DAC interfacing between sensors & microcontrollers",
            "State machines (IDLE -> RUN -> FAULT) in automation"
          ],
          "practicalActivities": [
            "Explain why a 5V microcontroller needs a driver circuit to run a 12V motor",
            "Draw a finite-state machine for an automatic sliding door",
            "Match motor RPM down to conveyor speed using pulley ratios"
          ],
          "projectSuggestions": [
            "Automatic Door State-Machine & Safety Sensor Design",
            "Motor Driver Isolation & Pulley Sizing Sheet"
          ],
          "careerRelevance": "Strong fit for smart factories (Industry 4.0), medical devices, automotive electronics, and consumer robotics.",
          "roadmapSteps": [
            "Week 1–2: Connect mechanical gear math with basic Ohm’s law",
            "Week 3–4: Study motor drivers, sensors, and state logic",
            "Week 5–6: Map a complete automated sorting machine concept"
          ]
        }
      },
      {
        "id": "btech_industrial",
        "title": "Industrial Engineering",
        "foundationLabel": "Operations Math, Probability, Quality & Ergonomics Foundation",
        "bankKeys": [
          "btech_mechanical_auto",
          "management_analytics_ops"
        ],
        "focusSummary": "Production optimization, time-motion study, quality control statistics, supply chain, and linear optimization.",
        "guidance": {
          "skillsToDevelop": [
            "Quantitative bottleneck optimization",
            "Statistical quality monitoring",
            "Workstation ergonomics & safety",
            "Cost-throughput balancing"
          ],
          "suggestedTopics": [
            "Cycle time, takt time & line balancing",
            "Quality control charts & defect-rate reasoning",
            "Linear optimization intuition (maximizing profit under limits)",
            "Ergonomics & human-factors engineering"
          ],
          "practicalActivities": [
            "Balance 5 assembly tasks across 2 workers to cut idle wait time",
            "Solve a 2-product resource allocation problem graphically",
            "Observe a campus print shop workflow to propose 2 efficiency fixes"
          ],
          "projectSuggestions": [
            "Print-Shop Queue & Line-Balancing Optimization Study",
            "2-Variable Resource Allocation Problem Set"
          ],
          "careerRelevance": "Careers in manufacturing excellence, supply chain analytics, consulting, operations research, and quality engineering.",
          "roadmapSteps": [
            "Week 1–2: Master ratios, averages, and linear inequalities",
            "Week 3–4: Learn takt time, bottlenecks, and quality basics",
            "Week 5–6: Model a simple workflow optimization"
          ]
        }
      },
      {
        "id": "btech_environmental",
        "title": "Environmental Engineering",
        "foundationLabel": "Civil/Fluid Mechanics + Environmental Chemistry & Ecology Foundation",
        "bankKeys": [
          "btech_civil_env_mining",
          "science_chemistry"
        ],
        "focusSummary": "Water/wastewater treatment, air pollution control, hydrology basics, pH/BOD chemistry, and sustainable infra.",
        "guidance": {
          "skillsToDevelop": [
            "Water quality parameter calculation",
            "Treatment process staging",
            "Hydrology & drainage reasoning",
            "Environmental compliance awareness"
          ],
          "suggestedTopics": [
            "BOD, DO (dissolved oxygen) & pH in water systems",
            "Sedimentation, filtration & disinfection stages",
            "Particulate matter (PM2.5/PM10) & scrubber basics",
            "Rainwater harvesting & runoff calculation"
          ],
          "practicalActivities": [
            "Calculate rainwater harvestable volume from a 100 m² roof in 50 mm rain",
            "Sequence physical, biological, and chemical steps in sewage treatment",
            "Compare DO levels in clean vs organically polluted streams"
          ],
          "projectSuggestions": [
            "Hostel Rooftop Rainwater Harvesting Sizing Plan",
            "Municipal Water Treatment Stage Diagram"
          ],
          "careerRelevance": "Prepares for environmental engineering consultancies, water boards, ESG infra, and sustainable urban design.",
          "roadmapSteps": [
            "Week 1–2: Review pH, stoichiometry, and fluid volume math",
            "Week 3–4: Study water treatment stages and air pollutants",
            "Week 5–6: Calculate a campus rainwater capture system"
          ]
        }
      },
      {
        "id": "btech_mining",
        "title": "Mining Engineering",
        "foundationLabel": "Physics/Mechanics, Geology Basics & Surveying Math Foundation",
        "bankKeys": [
          "btech_civil_env_mining"
        ],
        "focusSummary": "Rock mechanics, open-cast vs underground basics, ventilation, surveying trigonometry, and mine safety.",
        "guidance": {
          "skillsToDevelop": [
            "Slope & structural rock stability thinking",
            "Surveying & 3D spatial calculation",
            "Ventilation airflow & gas safety discipline",
            "Environmental land reclamation mindset"
          ],
          "suggestedTopics": [
            "Rock stress, shear strength & slope stability",
            "Mine ventilation & hazardous gas detection (CH4, CO)",
            "Surveying bearings, angles & ore-grade percentages",
            "Surface vs underground mining tradeoffs"
          ],
          "practicalActivities": [
            "Compute total metal extracted from 1,000 tonnes of 2.5% copper ore",
            "Calculate ventilation air velocity given duct area and flow rate",
            "Identify slope angle risks in loose vs hard rock formations"
          ],
          "projectSuggestions": [
            "Ore Grade & Recovery Mass Calculation Sheet",
            "Underground Gas Monitoring & Ventilation Safety Guide"
          ],
          "careerRelevance": "Supports careers in Coal India, NMDC, Vedanta, mineral exploration, tunneling, and geotechnical engineering.",
          "roadmapSteps": [
            "Week 1–2: Reinforce vectors, friction, and trigonometry",
            "Week 3–4: Learn ore concentration math & gas safety basics",
            "Week 5–6: Study open-pit slope stability cases"
          ]
        }
      },
      {
        "id": "btech_petroleum",
        "title": "Petroleum Engineering",
        "foundationLabel": "Chemistry (Hydrocarbons/Gas Laws) + Fluid Mechanics & Geology Foundation",
        "bankKeys": [
          "btech_chemical_petro_metal_textile",
          "btech_civil_env_mining"
        ],
        "focusSummary": "Hydrocarbon properties, reservoir porosity/permeability, hydrostatic pressure, gas laws, and refining safety.",
        "guidance": {
          "skillsToDevelop": [
            "Hydrostatic pressure & gas-law math",
            "Porosity vs permeability distinction",
            "Hydrocarbon chemistry literacy",
            "High-stakes process safety culture"
          ],
          "suggestedTopics": [
            "Alkanes, viscosity & API gravity intuition",
            "Porosity (storage space) vs Permeability (flow ease)",
            "Hydrostatic pressure P = ρgh in deep wells",
            "Primary vs enhanced oil recovery & refining basics"
          ],
          "practicalActivities": [
            "Compare water vs dense drilling mud hydrostatic pressure at 2,000 m depth",
            "Explain why porous pumice or chalk may still have low permeability",
            "Distinguish upstream exploration from downstream refining"
          ],
          "projectSuggestions": [
            "Porosity vs Permeability Analog Experiment Note",
            "Wellbore Hydrostatic Pressure Calculation Brief"
          ],
          "careerRelevance": "Leads to upstream exploration, energy companies (ONGC, IOCL, SLB), subsurface storage, and energy transition roles.",
          "roadmapSteps": [
            "Week 1–2: Master gas laws, hydrostatic pressure, and alkanes",
            "Week 3–4: Study porosity/permeability and drilling safety",
            "Week 5–6: Analyze upstream-to-refining value chain"
          ]
        }
      },
      {
        "id": "btech_agricultural",
        "title": "Agricultural Engineering",
        "foundationLabel": "Physics/Mechanics, Soil-Water Hydrology & Biology Foundation",
        "bankKeys": [
          "btech_biotech_biomed_food_agri",
          "btech_civil_env_mining"
        ],
        "focusSummary": "Irrigation hydraulics, tractor/farm machinery mechanics, soil moisture, post-harvest storage, and agri-tech sensors.",
        "guidance": {
          "skillsToDevelop": [
            "Irrigation flow & pump sizing math",
            "Farm machinery power & traction intuition",
            "Soil moisture & crop-storage awareness",
            "Practical rural tech problem solving"
          ],
          "suggestedTopics": [
            "Drip & sprinkler efficiency vs flood irrigation",
            "Pump head, flow rate & hydraulic power",
            "Tractor drawbar pull, torque & implements",
            "Grain moisture control & cold-chain storage"
          ],
          "practicalActivities": [
            "Estimate water saved by switching 1 hectare from flood to drip irrigation",
            "Calculate required water tank volume for daily crop requirement",
            "Compare solar cold-storage benefits for perishable produce"
          ],
          "projectSuggestions": [
            "Drip Irrigation Water-Saving Design Worksheet",
            "Post-Harvest Grain Moisture & Spoilage Prevention Guide"
          ],
          "careerRelevance": "Prepares for agri-machinery firms, precision agriculture, irrigation engineering, food supply chains, and NABARD/agri-tech.",
          "roadmapSteps": [
            "Week 1–2: Reinforce fluid flow, torque, and plant-water basics",
            "Week 3–4: Study irrigation efficiency & post-harvest tech",
            "Week 5–6: Design a small farm drip/sensor layout"
          ]
        }
      },
      {
        "id": "btech_food_tech",
        "title": "Food Technology",
        "foundationLabel": "Chemistry, Microbiology, Heat Transfer & Nutrition Foundation",
        "bankKeys": [
          "btech_biotech_biomed_food_agri",
          "science_chemistry"
        ],
        "focusSummary": "Pasteurization & thermal processing, food preservation, moisture activity, nutrition chemistry, and FSSAI safety.",
        "guidance": {
          "skillsToDevelop": [
            "Thermal & hygiene process control",
            "Food chemistry (carbs/fats/proteins) literacy",
            "Shelf-life & packaging reasoning",
            "Quality & FSSAI label compliance"
          ],
          "suggestedTopics": [
            "Water activity (aw) vs moisture content in spoilage",
            "Pasteurization vs sterilization temperatures",
            "Emulsions, browning (Maillard) & vitamin stability",
            "HACCP critical control points in food lines"
          ],
          "practicalActivities": [
            "Inspect 5 packaged food labels for preservatives, allergens, and macros",
            "Explain why honey lasts years despite high sugar concentration",
            "Compare HTST milk pasteurization vs UHT shelf-life"
          ],
          "projectSuggestions": [
            "Packaged Food Label & Allergen Compliance Audit",
            "Food Preservation Methods Comparison Matrix"
          ],
          "careerRelevance": "Leads to FMCG R&D, food quality assurance, dairy/beverage plants, packaging tech, and FSSAI compliance.",
          "roadmapSteps": [
            "Week 1–2: Review biomolecules, pH, and microbiology safety",
            "Week 3–4: Learn thermal preservation, water activity & HACCP",
            "Week 5–6: Conduct a nutrition/label audit project"
          ]
        }
      },
      {
        "id": "btech_textile",
        "title": "Textile Engineering",
        "foundationLabel": "Polymer Chemistry, Mechanics of Yarns & Process Engineering Foundation",
        "bankKeys": [
          "btech_chemical_petro_metal_textile",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Natural vs synthetic polymers, yarn tension/strength, weaving/knitting mechanics, dyeing chemistry, and technical textiles.",
        "guidance": {
          "skillsToDevelop": [
            "Fiber strength & elongation testing intuition",
            "Polymer & dye chemistry basics",
            "Loom mechanics & quality defect checks",
            "Sustainable textile water-saving awareness"
          ],
          "suggestedTopics": [
            "Cellulose (cotton) vs protein (wool/silk) vs synthetic (polyester/nylon)",
            "Yarn count, twist & tensile strength concepts",
            "Weaving (warp/weft) vs knitting loop structures",
            "Dye fastness & technical/medical textiles"
          ],
          "practicalActivities": [
            "Examine cotton T-shirt knit vs denim twill weave under magnification",
            "Compare moisture absorption of cotton vs polyester sportswear",
            "Research why waterless dyeing lowers textile effluent"
          ],
          "projectSuggestions": [
            "Woven vs Knitted Fabric Structure Micro-Comparison",
            "Technical Textiles in Healthcare & Automotive Brief"
          ],
          "careerRelevance": "Careers in apparel manufacturing, technical textiles (medical/aerospace fabrics), polymer labs, and sustainable fashion tech.",
          "roadmapSteps": [
            "Week 1–2: Review polymer chemistry and tensile force basics",
            "Week 3–4: Study natural/synthetic fibers and fabric structures",
            "Week 5–6: Document 5 fabric properties cleanly"
          ]
        }
      },
      {
        "id": "btech_metallurgical",
        "title": "Metallurgical & Materials Engineering",
        "foundationLabel": "Chemistry (Metals/Thermodynamics) + Physics (Crystal/Mechanics) Foundation",
        "bankKeys": [
          "btech_chemical_petro_metal_textile",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Crystal lattices, alloys & phase diagrams intro, heat treatment, corrosion prevention, and advanced composites.",
        "guidance": {
          "skillsToDevelop": [
            "Linking microstructure to strength/hardness",
            "Redox & corrosion chemistry mastery",
            "Thermal processing & alloy reasoning",
            "Material failure investigation"
          ],
          "suggestedTopics": [
            "Metallic bonding, BCC/FCC crystal intuition & grain boundaries",
            "Iron-carbon alloy basics (steel vs cast iron)",
            "Heat treatment (annealing vs quenching) effects",
            "Galvanic corrosion & sacrificial anode protection"
          ],
          "practicalActivities": [
            "Compare why pure copper bends easily while brass alloy is harder",
            "Explain how zinc galvanizing protects steel pipes from rusting",
            "Sketch stress-strain difference between brittle ceramic and ductile steel"
          ],
          "projectSuggestions": [
            "Everyday Corrosion & Galvanic Protection Case Log",
            "Alloy Composition & Property Comparison Table"
          ],
          "careerRelevance": "Prepares for steel/aluminum industries, EV battery materials, semiconductors, aerospace alloys, and materials R&D.",
          "roadmapSteps": [
            "Week 1–2: Reinforce redox chemistry, bonding, and stress-strain",
            "Week 3–4: Learn alloys, heat treatment, and corrosion",
            "Week 5–6: Analyze one real material failure/rust case"
          ]
        }
      },
      {
        "id": "btech_production",
        "title": "Production & Manufacturing Engineering",
        "foundationLabel": "Mechanics, Materials, Machining & Industrial Quality Foundation",
        "bankKeys": [
          "btech_mechanical_auto"
        ],
        "focusSummary": "Casting, forming, machining tolerances, CNC/CAM basics, metrology measurement, and lean quality control.",
        "guidance": {
          "skillsToDevelop": [
            "Precision measurement & tolerance reading",
            "Manufacturing process selection",
            "Lean waste elimination",
            "Shop-floor safety & tooling logic"
          ],
          "suggestedTopics": [
            "Casting, forging, welding & machining differences",
            "Precision measurement: Vernier caliper & micrometer least count",
            "Cutting speed, feed & tool wear tradeoffs",
            "Quality tolerances & Six Sigma zero-defect intuition"
          ],
          "practicalActivities": [
            "Calculate Vernier caliper reading from main + Vernier scale divisions",
            "Identify whether plastic bottle caps use injection molding or casting",
            "Map steps to turn a raw steel rod into a threaded bolt"
          ],
          "projectSuggestions": [
            "Everyday Objects Manufacturing Process Atlas",
            "Vernier & Micrometer Measurement Accuracy Workbook"
          ],
          "careerRelevance": "Strong fit for automotive plants, precision machining, aerospace manufacturing, robotics assembly, and quality leadership.",
          "roadmapSteps": [
            "Week 1–2: Master mechanics, materials, and measurement precision",
            "Week 3–4: Learn forming/machining & CNC basics",
            "Week 5–6: Map manufacturing steps for 3 common items"
          ]
        }
      },
      {
        "id": "btech_instrumentation",
        "title": "Instrumentation & Control Engineering",
        "foundationLabel": "Circuits, Sensors, Physics & Control Feedback Foundation",
        "bankKeys": [
          "btech_ece_electronics",
          "btech_robotics_mechatronics"
        ],
        "focusSummary": "Transducers (temperature/pressure/flow), calibration, op-amp signal conditioning, Wheatstone bridge, and PID control.",
        "guidance": {
          "skillsToDevelop": [
            "Sensor calibration & error analysis",
            "Signal conditioning & bridge circuits",
            "Control-loop stability thinking",
            "Industrial plant instrumentation literacy"
          ],
          "suggestedTopics": [
            "Transducers: thermocouple, RTD, strain gauge & piezo basics",
            "Wheatstone bridge balanced condition calculation",
            "Calibration: accuracy vs precision vs sensitivity",
            "Open-loop vs closed-loop PID process control"
          ],
          "practicalActivities": [
            "Distinguish high-accuracy/low-precision vs low-accuracy/high-precision targets",
            "Solve a balanced Wheatstone bridge resistor ratio problem",
            "Draw a feedback loop for maintaining boiler water temperature"
          ],
          "projectSuggestions": [
            "Accuracy vs Precision & Sensor Calibration Guide",
            "Boiler Temperature PID Control Loop Schematic"
          ],
          "careerRelevance": "Prepares for oil & gas automation, pharma plant control, aerospace avionics testing, and industrial IoT.",
          "roadmapSteps": [
            "Week 1–2: Master Ohm’s law, bridges, and measurement error",
            "Week 3–4: Learn industrial sensors & feedback loops",
            "Week 5–6: Design a sensor calibration comparison chart"
          ]
        }
      }
    ]
  },
  {
    "id": "ug_medical_healthcare",
    "track": "Degree",
    "categoryTitle": "G. Medical & Healthcare",
    "title": "Medical & Healthcare (MBBS, BDS, AYUSH, Nursing & Allied Sciences)",
    "shortTag": "Clinical Medicine, Nursing & Diagnostic Technologies",
    "description": "Human anatomy, clinical physiology, pathology, pharmacological mechanisms, and medical diagnostics across 31 specialized healthcare pathways.",
    "specializations": [
      {
        "id": "mbbs",
        "title": "MBBS (Bachelor of Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Human Physiology & Clinical Ethics Intro",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Human organ physiology, blood & immunity, cellular metabolism, physics of optics/pressure, and medical ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Systems-level physiological integration",
            "Biochemical & acid-base reasoning",
            "Patient-first clinical communication",
            "Evidence-based scientific discipline"
          ],
          "suggestedTopics": [
            "Cardiovascular, respiratory & renal physiology basics",
            "Cell respiration, enzymes & blood buffering",
            "Nervous system & reflex arc concepts",
            "Medical ethics: consent, empathy & hygiene"
          ],
          "practicalActivities": [
            "Trace blood oxygenation from alveoli through left ventricle to tissues",
            "Link kidney nephron filtration to blood pressure & water balance",
            "Practice explaining a lab test simply without jargon"
          ],
          "projectSuggestions": [
            "Cardiopulmonary Oxygen Transport Flow Poster",
            "Human Homeostasis & Organ Feedback Case Notes"
          ],
          "careerRelevance": "Core clinical pathway into general medicine, surgery, medical research, and postgraduate clinical specialties.",
          "roadmapSteps": [
            "Week 1–2: Master human physiology, blood & cell biology",
            "Week 3–4: Reinforce biochemistry, pH, and optics/pressure",
            "Week 5–6: Solve clinical physiology integration vignettes"
          ]
        }
      },
      {
        "id": "bds",
        "title": "BDS (Bachelor of Dental Surgery)",
        "foundationLabel": "Intermediate BiPC + Oral Biology, Enamel Chemistry & Biomechanics",
        "bankKeys": [
          "medical_clinical_core",
          "science_chemistry"
        ],
        "focusSummary": "Craniofacial anatomy, enamel hydroxyapatite pH chemistry, oral microbes, sterilization, and dental biomaterials.",
        "guidance": {
          "skillsToDevelop": [
            "Fine-motor spatial visualization",
            "pH & demineralization chemistry clarity",
            "Strict infection-control & sterilization habits",
            "Calm patient communication"
          ],
          "suggestedTopics": [
            "Tooth layers (enamel, dentin, pulp) & salivary enzymes",
            "Acidic pH (< 5.5) enamel demineralization & fluoride role",
            "Oral microbiome & biofilm hygiene",
            "Autoclave sterilization & local nerve block intuition"
          ],
          "practicalActivities": [
            "Explain chemically why sugary snacks followed by low pH erode enamel",
            "Identify roles of incisors, canines, premolars, and molars",
            "Compare sterilization vs disinfection standards in clinics"
          ],
          "projectSuggestions": [
            "Enamel pH & Fluoride Chemistry Visual Brief",
            "Clinic Sterilization & Aseptic Workflow Chart"
          ],
          "careerRelevance": "Prepares for dental clinical practice, MDS surgical/orthodontic specialties, and oral public health.",
          "roadmapSteps": [
            "Week 1–2: Review human anatomy, microbes & pH chemistry",
            "Week 3–4: Learn oral biology & sterilization principles",
            "Week 5–6: Study dental biomaterials & hygiene cases"
          ]
        }
      },
      {
        "id": "bams",
        "title": "BAMS (Ayurvedic Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Integrative Physiology & Botanical Science",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Human physiology, digestive/metabolic concepts, medicinal plant biology, and evidence-based integrative care.",
        "guidance": {
          "skillsToDevelop": [
            "Human anatomy & physiology grounding",
            "Medicinal botany & phytochemistry curiosity",
            "Preventive lifestyle & diet counseling",
            "Integrative evidence literacy"
          ],
          "suggestedTopics": [
            "Digestive organs, enzymes & nutrient absorption",
            "Medicinal plant parts, alkaloids & extraction basics",
            "Holistic homeostasis & preventive health",
            "Safety, drug-herb interaction & clinical hygiene"
          ],
          "practicalActivities": [
            "Catalog 5 Indian medicinal plants with active parts and evidence notes",
            "Trace human digestion from salivary amylase to intestinal villi",
            "Compare preventive lifestyle habits for metabolic health"
          ],
          "projectSuggestions": [
            "Evidence-Based Indian Medicinal Plants Herbarium Log",
            "Human Digestive Enzyme & Absorption Map"
          ],
          "careerRelevance": "Supports Ayurvedic clinical practice, integrative wellness, botanical pharmacology research, and public health.",
          "roadmapSteps": [
            "Week 1–2: Strengthen human physiology & plant biology",
            "Week 3–4: Study medicinal phytochemistry & safety principles",
            "Week 5–6: Document a lifestyle & botanical case study"
          ]
        }
      },
      {
        "id": "bhms",
        "title": "BHMS (Homeopathic Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Organ Physiology & Pharmacy Dilution Math",
        "bankKeys": [
          "medical_clinical_core",
          "science_chemistry"
        ],
        "focusSummary": "Anatomy & physiology, serial dilution/solution math, immune basics, case-taking empathy, and clinical safety.",
        "guidance": {
          "skillsToDevelop": [
            "Detailed patient history & observation",
            "Serial dilution & concentration math",
            "Recognizing red-flag clinical emergencies",
            "Ethical patient communication"
          ],
          "suggestedTopics": [
            "Organ systems & immune response basics",
            "Serial dilution math & solution stoichiometry",
            "Holistic symptom observation & record keeping",
            "Evidence literacy & emergency referral awareness"
          ],
          "practicalActivities": [
            "Calculate concentrations after 3 consecutive 1:10 dilutions",
            "List red-flag symptoms that always require urgent emergency care",
            "Practice structured patient history questions"
          ],
          "projectSuggestions": [
            "Structured Clinical Case-Taking Checklist",
            "Red-Flag Triage & Referral Awareness Guide"
          ],
          "careerRelevance": "Prepares for homeopathic clinical practice, integrative community clinics, and healthcare administration.",
          "roadmapSteps": [
            "Week 1–2: Review physiology, immunity, and solution dilutions",
            "Week 3–4: Practice structured symptom-taking & ethics",
            "Week 5–6: Study clinical triage boundaries"
          ]
        }
      },
      {
        "id": "bums",
        "title": "BUMS (Unani Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Physiology & Natural Pharmacology Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Human anatomy & physiology, humoral homeostasis concepts, botanical pharmacy, and clinical hygiene.",
        "guidance": {
          "skillsToDevelop": [
            "Anatomy & physiology clarity",
            "Botanical compound & formulation hygiene",
            "Preventive regimen counseling",
            "Clinical documentation discipline"
          ],
          "suggestedTopics": [
            "Cardiorespiratory & digestive physiology",
            "Natural plant-based pharmacology basics",
            "Regimental therapy & preventive wellness concepts",
            "Clinical asepsis and safety boundaries"
          ],
          "practicalActivities": [
            "Trace how diet & hydration support kidney & liver function",
            "Document safe preparation & storage of botanical extracts",
            "Compare modern vital-sign checks (BP, pulse, temp)"
          ],
          "projectSuggestions": [
            "Vital Signs & Preventive Wellness Reference Guide",
            "Botanical Safety & Quality Control Brief"
          ],
          "careerRelevance": "Leads to Unani clinical practice, AYUSH wellness centers, herbal pharmacopeia quality control, and research.",
          "roadmapSteps": [
            "Week 1–2: Strengthen physiology & vital signs",
            "Week 3–4: Learn natural pharmacology & safety",
            "Week 5–6: Build a preventive health case note"
          ]
        }
      },
      {
        "id": "bsms",
        "title": "BSMS (Siddha Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Physiology, Botany & Mineral Safety Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "science_chemistry"
        ],
        "focusSummary": "Human body systems, pulse/clinical observation concepts, medicinal botany, and purification safety chemistry.",
        "guidance": {
          "skillsToDevelop": [
            "Physiology & anatomical precision",
            "Botanical & mineral safety chemistry",
            "Preventive nutrition & lifestyle habits",
            "Clinical research literacy"
          ],
          "suggestedTopics": [
            "Human circulatory, nervous & digestive systems",
            "Medicinal flora & safe purification chemistry",
            "Toxicity prevention & heavy-metal safety standards",
            "Preventive community healthcare concepts"
          ],
          "practicalActivities": [
            "Review why heavy-metal impurities must be strictly tested in traditional preparations",
            "Map human pulse & blood-pressure physiology",
            "Catalog 5 culinary spices with studied antioxidant roles"
          ],
          "projectSuggestions": [
            "Herbal Formulation Quality & Toxicity Safety Brief",
            "Human Pulse & Cardiovascular Physiology Guide"
          ],
          "careerRelevance": "Prepares for Siddha clinical practice, AYUSH public hospitals, herbal R&D, and preventive healthcare.",
          "roadmapSteps": [
            "Week 1–2: Master physiology & chemical safety basics",
            "Week 3–4: Study medicinal botany & vital signs",
            "Week 5–6: Create a preventive health education sheet"
          ]
        }
      },
      {
        "id": "bvsc",
        "title": "BVSc & AH (Veterinary Science & Animal Husbandry)",
        "foundationLabel": "Intermediate BiPC + Comparative Animal Physiology & Zoonoses Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Mammalian & avian biology, ruminant vs monogastric digestion, animal vaccines, zoonotic disease safety, and nutrition.",
        "guidance": {
          "skillsToDevelop": [
            "Comparative animal anatomy intuition",
            "Biosecurity & zoonotic disease prevention",
            "Animal nutrition & dosage-by-weight math",
            "Calm animal handling awareness"
          ],
          "suggestedTopics": [
            "Ruminant (4-chambered stomach) vs human digestion",
            "Zoonotic diseases (rabies, brucellosis) & One Health",
            "Animal vaccination & herd immunity concepts",
            "Body-weight mg/kg medication calculation"
          ],
          "practicalActivities": [
            "Compute a 10 mg/kg dose for a 25 kg dog vs a 350 kg cow",
            "Explain why rabies post-exposure vaccination is critical",
            "Compare ruminant cellulose digestion with human digestion"
          ],
          "projectSuggestions": [
            "One Health: Human-Animal-Environment Disease Poster",
            "Veterinary Weight-Based Dosage Workbook"
          ],
          "careerRelevance": "Opens careers in veterinary practice, wildlife conservation, dairy/livestock development, pharma, and government vet services.",
          "roadmapSteps": [
            "Week 1–2: Review animal physiology, microbiology, and mg/kg math",
            "Week 3–4: Learn zoonoses, vaccines, and One Health",
            "Week 5–6: Analyze a livestock nutrition & hygiene case"
          ]
        }
      },
      {
        "id": "bsc_nursing",
        "title": "B.Sc. Nursing",
        "foundationLabel": "Intermediate BiPC + Vital Signs, Asepsis & Dosage Math Intro",
        "bankKeys": [
          "nursing_care",
          "medical_clinical_core"
        ],
        "focusSummary": "Anatomy, vital sign ranges, hand hygiene & infection control, safe dosage math, and patient communication.",
        "guidance": {
          "skillsToDevelop": [
            "Accurate vital signs & early warning awareness",
            "Error-free dosage & drip-rate math",
            "Strict aseptic & hand-hygiene habits",
            "Empathetic family & patient communication"
          ],
          "suggestedTopics": [
            "Normal adult vitals (BP, HR, RR, Temp, SpO2)",
            "5 Moments of Hand Hygiene & PPE sequence",
            "Oral/IV dosage ratio & unit conversion (mg to mL)",
            "Basic anatomy, blood groups & fluid balance"
          ],
          "practicalActivities": [
            "Memorize normal vital-sign thresholds and spot abnormal mock charts",
            "Solve 10 unit conversion and tablet/liquid dosage math problems",
            "Practice the exact 6-step WHO handwashing sequence"
          ],
          "projectSuggestions": [
            "Bedside Vital Signs & Early Warning Cheat-Sheet",
            "Zero-Error Nursing Dosage Math Practice Set"
          ],
          "careerRelevance": "High-demand global healthcare degree leading to registered nurse, ICU/OT specialist, nurse educator, and hospital leadership.",
          "roadmapSteps": [
            "Week 1–2: Reinforce human anatomy, blood, and unit conversions",
            "Week 3–4: Master normal vitals, asepsis, and dosage ratios",
            "Week 5–6: Practice patient-communication & triage scenarios"
          ]
        }
      },
      {
        "id": "post_basic_nursing",
        "title": "Post-Basic B.Sc. Nursing",
        "foundationLabel": "Clinical Nursing Practice + Ward Leadership & Evidence-Based Care",
        "bankKeys": [
          "nursing_care",
          "allied_critical_nutrition_informatics"
        ],
        "focusSummary": "Clinical prioritization, medication safety, patient education, infection surveillance, and ward coordination.",
        "guidance": {
          "skillsToDevelop": [
            "Clinical triage & prioritization",
            "Medication error prevention (5 Rights)",
            "Evidence-based ward quality audits",
            "Mentoring junior nursing staff"
          ],
          "suggestedTopics": [
            "5 Rights of Medication Administration & high-alert drugs",
            "Sepsis early warning & infection audit metrics",
            "Chronic disease (diabetes/hypertension) patient education",
            "Clinical documentation & shift handover (SBAR)"
          ],
          "practicalActivities": [
            "Write a concise SBAR handover note for a post-op fever case",
            "Audit a mock medication chart against the 5 Rights checklist",
            "Design a simple visual diet/foot-care handout for diabetic patients"
          ],
          "projectSuggestions": [
            "SBAR Shift-Handover Standard Card",
            "Ward Infection & Medication Safety Audit Log"
          ],
          "careerRelevance": "Advances diploma GNM nurses into senior ward supervisors, nursing officers, ICU coordinators, and M.Sc. Nursing.",
          "roadmapSteps": [
            "Week 1–2: Review SBAR handovers and 5 Rights safety checks",
            "Week 3–4: Practice sepsis/vital escalation & chronic care guides",
            "Week 5–6: Draft a ward quality-improvement checklist"
          ]
        }
      },
      {
        "id": "bpharm",
        "title": "B.Pharm (Bachelor of Pharmacy)",
        "foundationLabel": "Intermediate Chemistry + Physiology & Pharmaceutical Math Intro",
        "bankKeys": [
          "pharmacy_core",
          "science_chemistry"
        ],
        "focusSummary": "Organic functional groups, % w/v & molarity calculations, dosage forms, absorption/metabolism, and drug quality.",
        "guidance": {
          "skillsToDevelop": [
            "Pharmaceutical concentration & dilution math",
            "Organic functional group recognition",
            "Dosage-form understanding (tablet, emulsion, IV)",
            "Quality & regulatory precision"
          ],
          "suggestedTopics": [
            "% w/v, ppm & dilution calculations",
            "Functional groups (-OH, -COOH, -NH2) & drug solubility",
            "ADME basics (Absorption, Distribution, Metabolism, Excretion)",
            "Routes of drug administration & bioavailability intuition"
          ],
          "practicalActivities": [
            "Compute grams of NaCl needed for 500 mL of 0.9% w/v normal saline",
            "Compare onset speed of IV vs oral tablet routes",
            "Sort 6 common OTC dosage forms by release mechanism"
          ],
          "projectSuggestions": [
            "0.9% Saline & Dilution Calculation Workbook",
            "Routes of Administration & ADME Visual Guide"
          ],
          "careerRelevance": "Careers in pharmaceutical manufacturing, R&D formulation, regulatory affairs, quality control, and pharmacovigilance.",
          "roadmapSteps": [
            "Week 1–2: Master % w/v solutions, pH, and organic groups",
            "Week 3–4: Learn ADME, drug routes, and bioavailability basics",
            "Week 5–6: Study OTC label reading & dosage stability"
          ]
        }
      },
      {
        "id": "pharmd",
        "title": "Pharm.D (Doctor of Pharmacy)",
        "foundationLabel": "Chemistry/BiPC + Clinical Pharmacology & Patient Safety Intro",
        "bankKeys": [
          "pharmacy_core",
          "medical_clinical_core"
        ],
        "focusSummary": "Clinical drug interactions, renal/hepatic dose awareness, antibiotic stewardship, ADME, and patient counseling.",
        "guidance": {
          "skillsToDevelop": [
            "Preventing drug-drug & drug-food interactions",
            "Weight/renal-aware dosage precision",
            "Clear patient medicine counseling",
            "Clinical trial & literature appraisal"
          ],
          "suggestedTopics": [
            "Agonists vs antagonists & receptor concept",
            "First-pass liver metabolism & oral vs sublingual routes",
            "Antibiotic stewardship & completing prescribed courses",
            "Common adverse drug reactions & allergy screening"
          ],
          "practicalActivities": [
            "Explain why grapefruit or antacids can alter absorption of certain drugs",
            "List 4 key points every patient should know before taking an antibiotic",
            "Compare sublingual nitroglycerin vs swallowed tablets"
          ],
          "projectSuggestions": [
            "Drug-Food Interaction & Counseling Pocket Guide",
            "Antibiotic Resistance & Stewardship Awareness Brief"
          ],
          "careerRelevance": "Directly trains clinical pharmacists in hospitals, pharmacovigilance specialists, medical writers, and clinical trial teams.",
          "roadmapSteps": [
            "Week 1–2: Reinforce physiology, pH, and ADME concepts",
            "Week 3–4: Study receptor action, interactions & stewardship",
            "Week 5–6: Draft a patient counseling script"
          ]
        }
      },
      {
        "id": "ahs_mls",
        "title": "Medical Laboratory Sciences (MLS)",
        "foundationLabel": "Biology, Biochemistry, Lab Safety & Microscopy Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_biology_life"
        ],
        "focusSummary": "Sample collection integrity, hematology/biochemistry basics, spectrophotometry, and diagnostic quality control.",
        "guidance": {
          "skillsToDevelop": [
            "Specimen integrity & pre-analytical accuracy",
            "Microscopy & staining discipline",
            "Solution dilution & calibration precision",
            "Biosafety & biomedical waste segregation"
          ],
          "suggestedTopics": [
            "Blood components, anticoagulants (EDTA/heparin) & centrifugation",
            "Beer-Lambert colorimetry intuition",
            "Sterile sample collection & hemolysis prevention",
            "Red/Yellow/Blue/Black biomedical waste bins"
          ],
          "practicalActivities": [
            "Match hospital biomedical waste bin colors to lab items",
            "Calculate serum dilution factors accurately",
            "Explain why shaking a blood tube causes hemolysis errors"
          ],
          "projectSuggestions": [
            "Biomedical Waste Color-Code & Biosafety Poster",
            "Pre-Analytical Lab Error Prevention Checklist"
          ],
          "careerRelevance": "Vital diagnostic backbone across hospital labs, pathology networks, blood banks, and diagnostic R&D.",
          "roadmapSteps": [
            "Week 1–2: Review blood biology, microscopy, and dilutions",
            "Week 3–4: Learn specimen handling, centrifugation & waste rules",
            "Week 5–6: Practice diagnostic reference-range interpretation"
          ]
        }
      },
      {
        "id": "ahs_mlt",
        "title": "Medical Laboratory Technology (B.Sc. MLT)",
        "foundationLabel": "Blood Biology, Microbiology & Analytical Chemistry Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_biology_life"
        ],
        "focusSummary": "CBC parameters, blood grouping (ABO/Rh), Gram stain basics, glucose/lipid tests, and lab safety.",
        "guidance": {
          "skillsToDevelop": [
            "Hematology & blood-grouping accuracy",
            "Pipetting & reagent preparation math",
            "Microbial culture safety",
            "Quality control logging"
          ],
          "suggestedTopics": [
            "ABO & Rh blood group compatibility rules",
            "RBC, WBC, Hemoglobin & Platelet roles",
            "Gram-positive vs Gram-negative cell wall staining",
            "Fasting blood glucose & centrifuge balancing"
          ],
          "practicalActivities": [
            "Determine safe donor/recipient ABO-Rh matches for 6 test cases",
            "Trace why centrifuge tubes must always be balanced oppositely",
            "Compare fasting vs post-prandial blood glucose sampling"
          ],
          "projectSuggestions": [
            "ABO/Rh Compatibility Matrix & Blood Bank Guide",
            "Hematology Normal Ranges Reference Card"
          ],
          "careerRelevance": "High-employability diagnostic career in multi-specialty hospitals, reference pathology labs, and blood centers.",
          "roadmapSteps": [
            "Week 1–2: Master blood groups, blood cells, and molarity",
            "Week 3–4: Study staining, centrifuging, and bio-waste safety",
            "Week 5–6: Practice sample QC & compatibility tables"
          ]
        }
      },
      {
        "id": "ahs_imaging",
        "title": "Medical Imaging Technology",
        "foundationLabel": "Physics (Waves/Radiation/Magnetism) + Human Anatomy Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_physics"
        ],
        "focusSummary": "X-ray/CT/MRI/Ultrasound physical principles, ALARA radiation safety, contrast basics, and anatomical planes.",
        "guidance": {
          "skillsToDevelop": [
            "Understanding radiation vs non-ionizing modalities",
            "Anatomical planes (sagittal, coronal, axial)",
            "ALARA radiation safety discipline",
            "Patient positioning & reassurance"
          ],
          "suggestedTopics": [
            "X-ray absorption by bone vs soft tissue",
            "Ultrasound acoustic waves vs MRI magnetic fields",
            "ALARA: Time, Distance & Shielding safety rules",
            "Sagittal, coronal & transverse body planes"
          ],
          "practicalActivities": [
            "Match bone fracture, pregnancy scan, and brain soft-tissue to X-ray/US/MRI",
            "Apply Inverse-Square Law: doubling distance cuts radiation to 1/4",
            "Label anatomical planes on a simple body diagram"
          ],
          "projectSuggestions": [
            "Imaging Modality Physics & Safety Comparison Chart",
            "Anatomical Planes & Orientation Sketch Guide"
          ],
          "careerRelevance": "Prepares for radiology technologist roles in diagnostic centers, trauma hospitals, and imaging equipment firms.",
          "roadmapSteps": [
            "Week 1–2: Reinforce wave physics, EM spectrum, and anatomy",
            "Week 3–4: Learn X-ray/CT/MRI/Ultrasound differences & ALARA",
            "Week 5–6: Study patient safety screening (metal/MRI, pregnancy/X-ray)"
          ]
        }
      },
      {
        "id": "ahs_radiology",
        "title": "Radiology & Imaging",
        "foundationLabel": "Radiation Physics, Anatomy & Contrast Safety Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_physics"
        ],
        "focusSummary": "Ionizing radiation physics, CT/X-ray imaging clarity, lead shielding, contrast allergy awareness, and anatomy.",
        "guidance": {
          "skillsToDevelop": [
            "Dosimetry & lead-shielding precision",
            "Image artifact & motion recognition",
            "Contrast safety & kidney screening awareness",
            "Calm clinical communication"
          ],
          "suggestedTopics": [
            "X-ray photon energy & tissue attenuation",
            "Lead aprons, dosimeter badges & inverse-square law",
            "MRI ferromagnetic metal projectile hazard",
            "Iodinated contrast hydration & allergy checks"
          ],
          "practicalActivities": [
            "Explain why MRI rooms restrict oxygen tanks & watches strictly",
            "Calculate intensity drop when stepping from 1 m to 3 m distance",
            "Compare plain X-ray vs 3D CT cross-sectional slices"
          ],
          "projectSuggestions": [
            "MRI & X-Ray Room Safety Protocol Checklist",
            "Radiation Inverse-Square Law Visual Sheet"
          ],
          "careerRelevance": "Strong career track in hospital radiology departments, interventional imaging suites, and diagnostic centers.",
          "roadmapSteps": [
            "Week 1–2: Master EM radiation, inverse-square law, and bone/tissue physics",
            "Week 3–4: Learn MRI safety, CT slices & contrast checks",
            "Week 5–6: Review skeletal anatomy landmarks"
          ]
        }
      },
      {
        "id": "ahs_bpt",
        "title": "Physiotherapy (BPT)",
        "foundationLabel": "Human Musculoskeletal Anatomy, Biomechanics & Physics Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Muscles/joints/nerves, lever biomechanics, range of motion, heat/cold/electrotherapy physics, and rehab care.",
        "guidance": {
          "skillsToDevelop": [
            "Joint movement & muscle-group literacy",
            "Biomechanical lever & posture reasoning",
            "Safe mobility & exercise progression",
            "Motivational patient coaching"
          ],
          "suggestedTopics": [
            "Flexion, extension, abduction & joint types (hinge/ball-socket)",
            "Tendons (muscle-bone) vs ligaments (bone-bone)",
            "Acute cold therapy vs chronic heat therapy principles",
            "Torque & posture load on the lumbar spine"
          ],
          "practicalActivities": [
            "Compare spinal load when lifting with bent knees vs bent waist",
            "Classify 6 daily gym/walk movements into flexion/extension/abduction",
            "Explain RICE/PEACE & LOVE early sprain management"
          ],
          "projectSuggestions": [
            "Ergonomic Lifting & Posture Biomechanics Guide",
            "Joint Types & Muscle Pairs Illustrated Sheet"
          ],
          "careerRelevance": "Respected clinical career in orthopedics, sports rehab, neuro-rehabilitation, fitness clinics, and independent practice.",
          "roadmapSteps": [
            "Week 1–2: Review bones, muscles, joints, and levers/torque",
            "Week 3–4: Learn heat/cold/ultrasound modalities & movement planes",
            "Week 5–6: Analyze desk posture & injury-prevention habits"
          ]
        }
      },
      {
        "id": "ahs_bot",
        "title": "Occupational Therapy (BOT)",
        "foundationLabel": "Anatomy, Neurobiology, Ergonomics & Functional Rehab Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Activities of daily living (ADLs), fine-motor & sensory recovery, adaptive ergonomics, and neuro-rehab basics.",
        "guidance": {
          "skillsToDevelop": [
            "Functional task analysis (breaking down ADLs)",
            "Adaptive tool & home-safety design",
            "Neuro-motor & sensory empathy",
            "Creative patient-centered planning"
          ],
          "suggestedTopics": [
            "ADLs (dressing, eating, writing) vs IADLs",
            "Fine motor grip patterns & wrist biomechanics",
            "Sensory integration & stroke neuroplasticity intuition",
            "Home fall-prevention modifications for elders"
          ],
          "practicalActivities": [
            "Audit a standard bathroom or kitchen for 4 elderly fall-prevention upgrades",
            "Break down buttoning a shirt into joint & pinch steps",
            "Design a simple grip aid concept for weak hand muscles"
          ],
          "projectSuggestions": [
            "Elderly Home Accessibility & Fall-Prevention Audit",
            "Fine-Motor ADL Breakdown & Adaptive Aid Concept"
          ],
          "careerRelevance": "Growing clinical need in neuro-rehab, pediatric developmental centers, hand therapy, and assistive tech.",
          "roadmapSteps": [
            "Week 1–2: Learn nerve/muscle basics and brain plasticity concepts",
            "Week 3–4: Practice ADL task analysis & ergonomic redesign",
            "Week 5–6: Create a home accessibility checklist"
          ]
        }
      },
      {
        "id": "ahs_optometry",
        "title": "Optometry",
        "foundationLabel": "Intermediate Optics (Lenses/Refraction) + Eye Anatomy Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "science_physics"
        ],
        "focusSummary": "Eye structure (cornea/lens/retina), myopia/hyperopia/astigmatism, diopter lens power, and visual acuity.",
        "guidance": {
          "skillsToDevelop": [
            "Refractive lens power math (P = 1/f)",
            "Eye anatomy & visual pathway clarity",
            "Careful screening precision",
            "Digital eye-strain preventive advice"
          ],
          "suggestedTopics": [
            "Cornea, iris, crystalline lens, retina & optic nerve",
            "Myopia (concave/diverging) vs Hyperopia (convex/converging)",
            "Diopter formula P = 1 / f(meters) & Snellen 6/6 vision",
            "Rods (low light) vs Cones (color) & glaucoma pressure basics"
          ],
          "practicalActivities": [
            "Calculate lens power in diopters for focal lengths of +0.5 m and -0.25 m",
            "Trace why myopia focuses distant light in front of the retina",
            "Explain the 20-20-20 screen rule biologically"
          ],
          "projectSuggestions": [
            "Refractive Errors & Lens Correction Optics Guide",
            "Diopter Power Calculation Practice Set"
          ],
          "careerRelevance": "Leads to clinical optometry, eye hospitals, contact-lens/low-vision specialty clinics, and optical technology.",
          "roadmapSteps": [
            "Week 1–2: Master thin-lens optics, refraction, and eye anatomy",
            "Week 3–4: Learn myopia, hyperopia, astigmatism & diopters",
            "Week 5–6: Study Snellen acuity & vision screening"
          ]
        }
      },
      {
        "id": "ahs_ot_tech",
        "title": "Operation Theatre Technology",
        "foundationLabel": "Human Anatomy, Sterilization, Asepsis & Surgical Prep Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "nursing_care"
        ],
        "focusSummary": "Sterile surgical zones, autoclaving & instrument sterilization, surgical hand scrub, airway/monitor prep, and checklists.",
        "guidance": {
          "skillsToDevelop": [
            "Zero-compromise sterile technique",
            "WHO Surgical Safety Checklist discipline",
            "OT equipment & suction/monitor readiness",
            "Calm teamwork under pressure"
          ],
          "suggestedTopics": [
            "Sterilization (autoclave steam under pressure) vs disinfection",
            "Sterile field boundaries & surgical scrub protocol",
            "Basic surgical instruments & biomedical waste sorting",
            "WHO Sign-In / Time-Out / Sign-Out safety steps"
          ],
          "practicalActivities": [
            "Sequence the 3 phases of the WHO Surgical Safety Checklist",
            "Compare 121°C autoclave steam sterilization vs chemical wiping",
            "Map sterile vs non-sterile zones in an operating room"
          ],
          "projectSuggestions": [
            "WHO Surgical Safety Checklist Walkthrough Card",
            "Autoclave & Sterile Zone Protocol Brief"
          ],
          "careerRelevance": "Essential hospital role inside surgical suites across orthopedics, cardiac, trauma, and laparoscopic centers.",
          "roadmapSteps": [
            "Week 1–2: Review anatomy, microbes, and sterilization science",
            "Week 3–4: Learn OT sterile zones, checklist & waste handling",
            "Week 5–6: Study basic surgical monitoring parameters"
          ]
        }
      },
      {
        "id": "ahs_anaesthesia",
        "title": "Anaesthesia Technology",
        "foundationLabel": "Respiratory/Cardiovascular Physiology, Gas Laws & Monitoring Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "nursing_care"
        ],
        "focusSummary": "Gas cylinders (O2/N2O color codes), pulse oximetry & capnography, airway anatomy, and vital monitoring basics.",
        "guidance": {
          "skillsToDevelop": [
            "Airway & oxygenation vigilance",
            "Gas pressure & Boyle’s/Dalton’s law intuition",
            "Monitor reading (SpO2, ETCO2, ECG, BP)",
            "Pre-op equipment check discipline"
          ],
          "suggestedTopics": [
            "Oxygen vs Nitrous Oxide cylinder safety & pin-index concept",
            "SpO2 pulse oximetry & normal 95–100% range",
            "Local vs regional vs general anaesthesia differences",
            "Larynx, trachea & airway patency basics"
          ],
          "practicalActivities": [
            "Explain how pulse oximeters distinguish oxygenated vs deoxygenated Hb",
            "Contrast spinal/regional anaesthesia with general anaesthesia",
            "Perform a pre-use gas-pressure & suction check sequence"
          ],
          "projectSuggestions": [
            "Anaesthesia Monitor Parameters (SpO2, BP, ETCO2) Guide",
            "Medical Gas Safety & Airway Anatomy Sheet"
          ],
          "careerRelevance": "High-demand critical role supporting anaesthesiologists in operating theatres, trauma units, and ICUs.",
          "roadmapSteps": [
            "Week 1–2: Reinforce respiratory physiology, gas laws, and vitals",
            "Week 3–4: Learn monitor metrics & anaesthesia types",
            "Week 5–6: Review airway anatomy & safety checks"
          ]
        }
      },
      {
        "id": "ahs_dialysis",
        "title": "Dialysis Technology",
        "foundationLabel": "Renal Physiology, Diffusion/Osmosis & Solution Chemistry Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "science_biology_life"
        ],
        "focusSummary": "Nephron filtration vs artificial dialyzer, diffusion/ultrafiltration, water purity (RO), electrolytes, and vascular access care.",
        "guidance": {
          "skillsToDevelop": [
            "Understanding diffusion & osmotic gradients",
            "Fluid removal & blood-pressure monitoring",
            "Sterile RO water & infection control",
            "Empathetic chronic-care support"
          ],
          "suggestedTopics": [
            "Kidney glomerulus & nephron waste clearance (urea/creatinine)",
            "Hemodialysis semipermeable membrane diffusion",
            "Ultrafiltration pressure & fluid overload prevention",
            "Potassium/sodium electrolyte balance & fistula care"
          ],
          "practicalActivities": [
            "Trace how urea diffuses from blood across a semipermeable membrane into dialysate",
            "Explain why dialysate potassium & sodium must match target ranges",
            "List hygiene & BP-protection rules for an AV fistula arm"
          ],
          "projectSuggestions": [
            "Kidney Nephron vs Hemodialysis Membrane Diagram",
            "Dialysis Fluid Balance & Electrolyte Safety Sheet"
          ],
          "careerRelevance": "Crucial clinical technology specialization in nephrology centers, hospital dialysis units, and home-dialysis services.",
          "roadmapSteps": [
            "Week 1–2: Review osmosis, diffusion, and kidney physiology",
            "Week 3–4: Study dialyzer mechanics, RO water & electrolytes",
            "Week 5–6: Practice fluid-weight & vitals monitoring cases"
          ]
        }
      },
      {
        "id": "ahs_respiratory",
        "title": "Respiratory Therapy",
        "foundationLabel": "Lung Mechanics, Gas Exchange, Acid-Base & Physics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "medical_clinical_core"
        ],
        "focusSummary": "Alveolar gas exchange, lung volumes, Boyle’s law in breathing, oxygen delivery devices, and blood pH/CO2 balance.",
        "guidance": {
          "skillsToDevelop": [
            "Connecting CO2 levels to blood pH",
            "Oxygen flow & inhalation device mastery",
            "Airway clearance & breathing physics",
            "Calm ICU emergency readiness"
          ],
          "suggestedTopics": [
            "Diaphragm contraction & Boyle’s law (P1V1 = P2V2)",
            "Alveolar O2/CO2 diffusion & hemoglobin saturation",
            "Hypercapnia (high CO2) lowering blood pH (acidosis)",
            "Nasal cannula vs non-rebreather mask vs nebulizer"
          ],
          "practicalActivities": [
            "Explain using Boyle’s law how diaphragm descent draws air into lungs",
            "Trace how slow breathing raises CO2 and lowers blood pH",
            "Compare FiO2 delivery across nasal cannula and face masks"
          ],
          "projectSuggestions": [
            "Mechanics of Breathing & Boyle’s Law Diagram",
            "CO2-Bicarbonate Blood pH Buffer Flow Note"
          ],
          "careerRelevance": "Vital ICU, emergency, pulmonary rehab, and sleep-lab allied health specialty.",
          "roadmapSteps": [
            "Week 1–2: Master respiratory anatomy, gas laws, and pH",
            "Week 3–4: Learn lung volumes, SpO2 & oxygen therapy basics",
            "Week 5–6: Analyze acid-base & ventilation scenarios"
          ]
        }
      },
      {
        "id": "ahs_cardiac",
        "title": "Cardiac Care Technology",
        "foundationLabel": "Heart Anatomy, Electrophysiology & Hemodynamics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "medical_clinical_core"
        ],
        "focusSummary": "4 heart chambers & valves, SA/AV node conduction, 12-lead ECG basics (P-QRS-T), blood pressure, and cath-lab prep.",
        "guidance": {
          "skillsToDevelop": [
            "Cardiac electrical & mechanical sequence mastery",
            "ECG waveform recognition (P, QRS, T)",
            "Sterile cath-lab & emergency readiness",
            "Precision hemodynamic logging"
          ],
          "suggestedTopics": [
            "Blood flow path through valves (tricuspid, mitral, aortic, pulmonary)",
            "SA node pacemaker -> AV node -> Purkinje conduction",
            "ECG P-wave (atrial), QRS (ventricular), T-wave (recovery)",
            "Systolic vs diastolic blood pressure & cardiac output (HR × SV)"
          ],
          "practicalActivities": [
            "Calculate cardiac output if HR = 75 bpm and stroke volume = 70 mL",
            "Label P, QRS, and T waves on a clean normal sinus ECG strip",
            "Trace deoxygenated vs oxygenated blood through all 4 chambers"
          ],
          "projectSuggestions": [
            "Heart Conduction & ECG Wave Correlation Guide",
            "Cardiac Output & Blood Pressure Practice Sheet"
          ],
          "careerRelevance": "High-demand hospital role in ECG/echo labs, CCUs, cardiac catheterization suites, and pacemaker clinics.",
          "roadmapSteps": [
            "Week 1–2: Master heart chambers, valves, and blood flow",
            "Week 3–4: Learn SA/AV conduction, ECG waves, and BP math",
            "Week 5–6: Practice basic echo/ECG readiness scenarios"
          ]
        }
      },
      {
        "id": "ahs_emergency",
        "title": "Emergency & Trauma Care",
        "foundationLabel": "Human Physiology, First Aid, ABCDE Triage & Shock Basics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "nursing_care"
        ],
        "focusSummary": "ABCDE primary survey (Airway-Breathing-Circulation-Disability-Exposure), triage priority, bleeding control, and CPR.",
        "guidance": {
          "skillsToDevelop": [
            "Rapid ABCDE triage prioritization",
            "Bleeding control & spine immobilization safety",
            "Early shock recognition (HR up, BP down)",
            "Decisive, calm team communication"
          ],
          "suggestedTopics": [
            "ABCDE primary trauma assessment order",
            "Triage color priorities (Red/Yellow/Green/Black)",
            "CPR compression depth/rate & AED awareness",
            "Hypovolemic shock signs & direct-pressure bleeding control"
          ],
          "practicalActivities": [
            "Order the ABCDE steps for an unconscious road-accident casualty",
            "Compare Red vs Yellow triage categories for 4 mock patients",
            "Recall adult CPR chest compression rate (100–120/min)"
          ],
          "projectSuggestions": [
            "ABCDE Emergency Triage Quick-Reference Card",
            "First-Aid Bleeding Control & CPR Sequence Poster"
          ],
          "careerRelevance": "Prepares for emergency departments, ambulance/EMS paramedic teams, disaster response, and trauma centers.",
          "roadmapSteps": [
            "Week 1–2: Reinforce cardiopulmonary physiology & vital signs",
            "Week 3–4: Master ABCDE sequence, triage colors & shock signs",
            "Week 5–6: Walk through 5 simulated trauma scenarios"
          ]
        }
      },
      {
        "id": "ahs_nutrition",
        "title": "Nutrition & Dietetics",
        "foundationLabel": "Biochemistry (Macros/Micros), Digestion & Metabolism Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "science_biology_life"
        ],
        "focusSummary": "Carbs/proteins/fats kcal math, vitamins & deficiency disorders, BMI vs body composition, and therapeutic diets.",
        "guidance": {
          "skillsToDevelop": [
            "Macronutrient & caloric calculation accuracy",
            "Evidence-based myth busting",
            "Cultural & affordable meal planning",
            "Empathetic diet counseling"
          ],
          "suggestedTopics": [
            "4-4-9 kcal/g rule for carbs, protein & fat",
            "Fat-soluble (A,D,E,K) vs water-soluble (B,C) vitamins",
            "Glycemic index intuition & dietary fiber",
            "Iron/calcium/protein needs across age groups"
          ],
          "practicalActivities": [
            "Calculate total kcal & % protein from a meal nutrition label",
            "Match Vitamins A, C, D, B12 & Iron to deficiency signs & Indian food sources",
            "Build a balanced Rs. 80/day hostel meal plan"
          ],
          "projectSuggestions": [
            "Budget-Friendly Balanced Indian Hostel Meal Plan",
            "Vitamin Deficiency & Food Source Reference Matrix"
          ],
          "careerRelevance": "Careers as hospital clinical dietitian, sports nutritionist, public health nutritionist, and wellness consultant.",
          "roadmapSteps": [
            "Week 1–2: Master digestive physiology and macro/micro biochemistry",
            "Week 3–4: Practice kcal math, GI concepts & deficiency mapping",
            "Week 5–6: Design a clinical or sports sample meal plan"
          ]
        }
      },
      {
        "id": "ahs_audiology",
        "title": "Audiology & Speech-Language Pathology",
        "foundationLabel": "Physics of Sound (dB/Hz) + Ear/Vocal Anatomy & Neuro Basics Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "science_physics"
        ],
        "focusSummary": "Sound frequency (Hz) & decibel loudness, outer/middle/inner ear mechanics, speech articulation, and hearing protection.",
        "guidance": {
          "skillsToDevelop": [
            "Acoustic physics (Hz & dB) clarity",
            "Ear & vocal-tract anatomical precision",
            "Patient-friendly speech/hearing screening",
            "Patience & developmental empathy"
          ],
          "suggestedTopics": [
            "Outer ear, tympanic membrane, ossicles & cochlea hair cells",
            "Frequency (pitch in Hz) vs Amplitude (loudness in dB)",
            "Conductive vs sensorineural hearing loss basics",
            "Larynx, tongue & palate roles in speech articulation"
          ],
          "practicalActivities": [
            "Trace sound conversion: air wave -> mechanical ossicles -> fluid -> nerve signal",
            "Compare safe 60 dB conversation vs damaging >85 dB headphone exposure",
            "Distinguish conductive (earwax/middle ear) vs sensorineural issues"
          ],
          "projectSuggestions": [
            "Ear Sound-Transduction Pathway Illustrated Guide",
            "Safe Decibel & Headphone Hearing Protection Brief"
          ],
          "careerRelevance": "High-demand clinical field in ENT clinics, pediatric speech centers, cochlear-implant programs, and hearing-aid tech.",
          "roadmapSteps": [
            "Week 1–2: Review wave frequency/decibels and ear anatomy",
            "Week 3–4: Learn conductive vs sensorineural hearing & speech organs",
            "Week 5–6: Create a campus hearing-conservation guide"
          ]
        }
      },
      {
        "id": "ug_med_other",
        "title": "31. Other Medical / Healthcare Degree",
        "foundationLabel": "Clinical Health, Anatomy & Patient Care",
        "bankKeys": [
          "medical_clinical_core",
          "allied_critical_nutrition_informatics"
        ],
        "focusSummary": "Comprehensive healthcare foundations, patient diagnostics, clinical ethics, and interdisciplinary health systems.",
        "guidance": {
          "skillsToDevelop": [
            "Clinical record comprehension",
            "Basic life support knowledge",
            "Medical ethics awareness",
            "Patient communication"
          ],
          "suggestedTopics": [
            "Human organ systems overview",
            "Infection control and hygiene standards",
            "Vital signs normal ranges",
            "Healthcare legal frameworks in India"
          ],
          "practicalActivities": [
            "Review normal laboratory reference ranges for complete blood count",
            "Simulate a clinical hand hygiene and sterile field protocol",
            "List patient privacy rights under healthcare standards"
          ],
          "projectSuggestions": [
            "Clinical Health Systems Overview Dossier",
            "Infection Prevention & Patient Safety Protocol"
          ],
          "careerRelevance": "Versatile preparation for healthcare administration, allied health specializations, and medical research.",
          "roadmapSteps": [
            "Week 1–2: Study human anatomical systems and physiology basics",
            "Week 3–4: Learn clinical vital signs and diagnostic reference ranges",
            "Week 5–6: Complete a healthcare safety and patient care module"
          ]
        }
      }
    ]
  },
  {
    "id": "ug_llb",
    "track": "Degree",
    "categoryTitle": "H. Law & Legal Studies",
    "title": "LLB — Bachelor of Laws (3-Year Degree)",
    "shortTag": "Civil Advocacy, Constitutional & Corporate Law",
    "description": "Civil procedure, constitutional governance, criminal jurisprudence, corporate contracts, and courtroom advocacy.",
    "specializations": [
      {
        "id": "llb_spec_1",
        "title": "1. General LLB & Civil Advocacy",
        "foundationLabel": "Civil Procedure, Contracts & Courtroom Advocacy",
        "bankKeys": [
          "law_core_constitutional",
          "law_contracts_commercial"
        ],
        "focusSummary": "Civil procedure, law of contracts, torts, property law, and courtroom trial advocacy.",
        "guidance": {
          "skillsToDevelop": [
            "Legal case brief writing",
            "Statutory interpretation",
            "Courtroom moot argument presentation",
            "Client consultation skills"
          ],
          "suggestedTopics": [
            "Stages of a civil suit (Plaint, Written statement, Issues, Evidence, Judgment)",
            "Essential elements of valid contracts",
            "Law of torts and general defenses",
            "Evidence admissibility principles"
          ],
          "practicalActivities": [
            "Draft a basic legal notice for recovery of unpaid commercial dues",
            "Analyze a Supreme Court landmark judgment on contract breach",
            "Participate in a moot court oral argument simulation"
          ],
          "projectSuggestions": [
            "Civil Suit Legal Notice & Plaint Drafting Dossier",
            "Landmark Contract Law Precedent Analysis Brief"
          ],
          "careerRelevance": "Prepares graduates for civil advocate, litigation counsel, legal consultant, and judicial service examinations.",
          "roadmapSteps": [
            "Week 1–2: Master case reading methods and legal terminology",
            "Week 3–4: Study contract formation, breach remedies, and civil procedure",
            "Week 5–6: Draft a formal legal notice and present a moot argument"
          ]
        }
      },
      {
        "id": "llb_spec_2",
        "title": "2. Constitutional & Administrative Law",
        "foundationLabel": "Fundamental Rights, Judicial Review & Administrative Law",
        "bankKeys": [
          "law_core_constitutional",
          "arts_economics_polity"
        ],
        "focusSummary": "Fundamental rights, judicial review, constitutional remedies, and public administrative law.",
        "guidance": {
          "skillsToDevelop": [
            "Constitutional writ petition drafting",
            "Evaluating administrative action for natural justice violation",
            "Analyzing legislative competence across union/state lists",
            "Constitutional interpretation"
          ],
          "suggestedTopics": [
            "Articles 14, 19, and 21 jurisprudence",
            "Writ remedies (Habeas Corpus, Mandamus, Certiorari)",
            "Delegated legislation and checks on executive power",
            "Separation of powers and judicial independence"
          ],
          "practicalActivities": [
            "Draft an Article 226 writ petition for violation of procedural fairness",
            "Analyze the evolution of Article 21 rights through landmark cases",
            "Examine the grounds of judicial review in public tender awards"
          ],
          "projectSuggestions": [
            "Constitutional Writ Petition Drafting Portfolio",
            "Evolution of Right to Life Jurisprudence Research Paper"
          ],
          "careerRelevance": "Prepares graduates for high court advocacy, constitutional litigation, administrative law consulting, and judicial clerkships.",
          "roadmapSteps": [
            "Week 1–2: Master Fundamental Rights and Directive Principles",
            "Week 3–4: Learn writ jurisdiction and administrative law principles",
            "Week 5–6: Draft a comprehensive constitutional writ petition"
          ]
        }
      },
      {
        "id": "llb_spec_3",
        "title": "3. Criminal Law & Criminology",
        "foundationLabel": "Penal Codes, Criminal Procedure & Forensic Evidence",
        "bankKeys": [
          "law_criminal_torts",
          "law_core_constitutional"
        ],
        "focusSummary": "Indian Penal Code (BNS), criminal procedure, forensic evidence, and trial practice.",
        "guidance": {
          "skillsToDevelop": [
            "Bail application drafting",
            "Criminal charge framing analysis",
            "Cross-examination question preparation",
            "Forensic evidence appraisal"
          ],
          "suggestedTopics": [
            "Actus reus and mens rea legal requirements",
            "Stages of criminal trial (FIR, Investigation, Charge, Trial, Judgment)",
            "General exceptions in penal law (Self-defense, insanity)",
            "Burden of proof and standard of reasonable doubt"
          ],
          "practicalActivities": [
            "Draft a regular bail application under Section 437/439 CrPC",
            "Prepare a 10-question cross-examination plan for a prosecution witness",
            "Review a mock forensic ballistic report for chain of custody integrity"
          ],
          "projectSuggestions": [
            "Criminal Trial Bail Application Dossier",
            "Witness Cross-Examination Strategy Blueprint"
          ],
          "careerRelevance": "Direct pathway to criminal defense advocate, public prosecutor, legal defense officer, and judicial services.",
          "roadmapSteps": [
            "Week 1–2: Study criminal liability elements (mens rea, actus reus)",
            "Week 3–4: Learn criminal trial procedures, bail norms, and evidence rules",
            "Week 5–6: Draft a bail application and witness examination plan"
          ]
        }
      },
      {
        "id": "llb_spec_4",
        "title": "4. Corporate, Commercial & Banking Law",
        "foundationLabel": "Company Law, Commercial Contracts & Banking Regulations",
        "bankKeys": [
          "law_contracts_commercial",
          "bba_finance_pool"
        ],
        "focusSummary": "Company law, mergers & acquisitions, banking regulations, and commercial contracts.",
        "guidance": {
          "skillsToDevelop": [
            "Commercial contract drafting and redlining",
            "Corporate due diligence auditing",
            "Negotiating indemnity and limitation of liability clauses",
            "Regulatory compliance review"
          ],
          "suggestedTopics": [
            "Companies Act 2013 corporate governance structures",
            "Insolvency and Bankruptcy Code (IBC) processes",
            "RBI lending regulations and SARFAESI Act enforcement",
            "Shareholders agreements and share purchase agreements"
          ],
          "practicalActivities": [
            "Redline a standard Non-Disclosure Agreement (NDA) to protect a client",
            "Prepare a corporate due diligence checklist for a company acquisition",
            "Map the corporate insolvency resolution process (CIRP) timeline"
          ],
          "projectSuggestions": [
            "Commercial Contract Redlining & Drafting Portfolio",
            "Corporate Due Diligence Audit Checklist Dossier"
          ],
          "careerRelevance": "Prepares graduates for corporate law firms, in-house legal counsel, M&A transactional lawyer, and banking legal officer roles.",
          "roadmapSteps": [
            "Week 1–2: Study company formation, board powers, and contract clauses",
            "Week 3–4: Learn M&A due diligence, IBC restructuring, and banking laws",
            "Week 5–6: Draft and redline a commercial master services agreement"
          ]
        }
      },
      {
        "id": "llb_spec_5",
        "title": "5. Cyber Law & Information Technology",
        "foundationLabel": "Data Privacy, IT Act & Digital Forensics Admissibility",
        "bankKeys": [
          "law_cyber_ipr",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Data privacy, IT Act regulations, digital evidence, and electronic contract enforcement.",
        "guidance": {
          "skillsToDevelop": [
            "Digital Evidence Certificate drafting (Section 65B Indian Evidence Act)",
            "Privacy policy and Terms of Service drafting",
            "Data breach regulatory compliance notification",
            "Intermediary liability analysis"
          ],
          "suggestedTopics": [
            "Information Technology Act 2000 offences and penalties",
            "Digital Personal Data Protection Act (DPDPA) obligations",
            "Admissibility of electronic records and digital signatures",
            "Intermediary safe harbor rules under Rule 3 of IT Rules"
          ],
          "practicalActivities": [
            "Draft a Section 65B evidence certificate for email printouts in a court case",
            "Audit an e-commerce website privacy policy against DPDPA compliance",
            "Analyze a case study on online defamation and platform liability"
          ],
          "projectSuggestions": [
            "Digital Evidence Admissibility & Section 65B Manual",
            "DPDPA Privacy Policy Compliance Audit Report"
          ],
          "careerRelevance": "High-demand pathway to technology law associate, data protection officer (DPO), cyber crime prosecutor, and regtech specialist.",
          "roadmapSteps": [
            "Week 1–2: Master IT Act provisions and electronic evidence rules",
            "Week 3–4: Study data privacy statutes and intermediary liability",
            "Week 5–6: Draft a comprehensive website data privacy compliance plan"
          ]
        }
      },
      {
        "id": "llb_spec_6",
        "title": "6. Intellectual Property Rights (IPR)",
        "foundationLabel": "Patents, Trademarks, Copyrights & Licensing Law",
        "bankKeys": [
          "law_cyber_ipr",
          "law_contracts_commercial"
        ],
        "focusSummary": "Patents, trademarks, copyright law, design registration, and IP litigation.",
        "guidance": {
          "skillsToDevelop": [
            "Trademark search and classification review",
            "Patent claim analysis and prior art searching",
            "Copyright infringement cease-and-desist letter drafting",
            "IP licensing agreement negotiation"
          ],
          "suggestedTopics": [
            "Patentability criteria (Novelty, Inventive step, Industrial application)",
            "Distinctiveness and deceptively similar trademarks",
            "Fair dealing defenses in copyright law",
            "Remedies for IP infringement (Injunctions, damages, account of profits)"
          ],
          "practicalActivities": [
            "Conduct a trademark similarity search on the Indian IP registry portal",
            "Draft a formal cease-and-desist letter for copyright infringement",
            "Analyze a pharmaceutical patent dispute involving Section 3(d)"
          ],
          "projectSuggestions": [
            "Trademark Search & Clearance Opinion Dossier",
            "Copyright Infringement Cease-and-Desist Package"
          ],
          "careerRelevance": "Prepares graduates for IP attorney, trademark agent, patent prosecution associate, and entertainment legal counsel roles.",
          "roadmapSteps": [
            "Week 1–2: Study patent, trademark, and copyright statutory frameworks",
            "Week 3–4: Learn trademark searches, registration procedures, and defenses",
            "Week 5–6: Draft an IP licensing agreement and cease-and-desist notice"
          ]
        }
      },
      {
        "id": "llb_spec_7",
        "title": "7. Labor & Industrial Relations Law",
        "foundationLabel": "Industrial Disputes, Labor Codes & Workplace Health",
        "bankKeys": [
          "law_contracts_commercial",
          "management_marketing_hr"
        ],
        "focusSummary": "Industrial dispute codes, labor welfare regulations, and collective bargaining law.",
        "guidance": {
          "skillsToDevelop": [
            "Industrial dispute notice drafting",
            "Labor compliance audit for manufacturing factories",
            "Domestic inquiry and disciplinary proceeding handling",
            "Collective bargaining agreement drafting"
          ],
          "suggestedTopics": [
            "Indian Labor Codes (Wages, Industrial Relations, Social Security, OSH)",
            "Definition of \"Workman\" and retrenchment compensation",
            "Trade union registration and strike legality",
            "Prevention of Sexual Harassment (PoSH) compliance in workplaces"
          ],
          "practicalActivities": [
            "Conduct a statutory labor compliance audit on sample factory records",
            "Draft a charge-sheet for employee misconduct in a domestic inquiry",
            "Review a workplace PoSH policy against statutory guidelines"
          ],
          "projectSuggestions": [
            "Industrial Labor Statutory Compliance Audit Dossier",
            "Workplace PoSH Policy & Internal Committee Blueprint"
          ],
          "careerRelevance": "Direct pathway to labor law advocate, industrial relations manager, corporate labor compliance consultant, and HR legal counsel.",
          "roadmapSteps": [
            "Week 1–2: Master the four new Labor Codes and core definitions",
            "Week 3–4: Study industrial disputes, domestic inquiries, and retrenchment",
            "Week 5–6: Construct a factory statutory labor compliance manual"
          ]
        }
      },
      {
        "id": "llb_spec_8",
        "title": "8. Taxation & Direct Tax Law",
        "foundationLabel": "Income Tax Appeals, GST Tribunals & Fiscal Jurisprudence",
        "bankKeys": [
          "commerce_banking_tax",
          "law_contracts_commercial"
        ],
        "focusSummary": "Income tax provisions, corporate taxation, GST jurisprudence, and revenue appeals.",
        "guidance": {
          "skillsToDevelop": [
            "Tax appeal petition drafting (ITAT, High Court)",
            "Tax statute interpretation and literal construction rules",
            "GST dispute response drafting",
            "Corporate tax restructuring analysis"
          ],
          "suggestedTopics": [
            "Heads of Income under Income Tax Act 1961",
            "Assessment procedures, reassessments, and search/seizure powers",
            "Input Tax Credit (ITC) litigation under GST",
            "General Anti-Avoidance Rules (GAAR) and international tax treaties"
          ],
          "practicalActivities": [
            "Draft an appeal memorandum to the Income Tax Appellate Tribunal (ITAT)",
            "Analyze a Supreme Court ruling on capital vs revenue expenditure",
            "Draft a reply to a GST show cause notice on ITC mismatch"
          ],
          "projectSuggestions": [
            "Income Tax Appellate Tribunal (ITAT) Appeal Dossier",
            "GST Show Cause Notice Reply & Legal Grounds Brief"
          ],
          "careerRelevance": "Prepares graduates for tax litigation advocate, direct/indirect tax consultant, revenue appellate counsel, and Big-4 tax advisory.",
          "roadmapSteps": [
            "Week 1–2: Master Income Tax heads of income and assessment procedures",
            "Week 3–4: Learn GST litigation mechanisms, ITC rules, and tax tribunals",
            "Week 5–6: Draft an appellate memorandum for tax dispute resolution"
          ]
        }
      },
      {
        "id": "llb_spec_9",
        "title": "9. Alternative Dispute Resolution (ADR)",
        "foundationLabel": "Arbitration Clauses, Mediation Practice & Settlement Agreements",
        "bankKeys": [
          "law_contracts_commercial",
          "law_core_constitutional"
        ],
        "focusSummary": "Commercial arbitration, mediation, conciliation, and negotiated settlements.",
        "guidance": {
          "skillsToDevelop": [
            "Arbitration agreement drafting",
            "Statement of Claim and Statement of Defense drafting in arbitration",
            "Mediation opening statement and interest-based bargaining",
            "Section 34 challenge petition analysis"
          ],
          "suggestedTopics": [
            "Arbitration and Conciliation Act 1996 statutory framework",
            "Domestic vs international commercial arbitration",
            "Enforceability of foreign arbitral awards (New York Convention)",
            "Mediation Act 2023 principles and confidentiality"
          ],
          "practicalActivities": [
            "Draft a model multi-tiered dispute resolution arbitration clause",
            "Prepare a Statement of Claim for an infrastructure contract dispute",
            "Simulate a commercial mediation session negotiating a settlement agreement"
          ],
          "projectSuggestions": [
            "Model Commercial Arbitration Agreement & Claim Dossier",
            "Commercial Mediation Negotiated Settlement Agreement"
          ],
          "careerRelevance": "High-growth pathway to arbitration counsel, commercial mediator, institutional arbitration associate, and corporate dispute counsel.",
          "roadmapSteps": [
            "Week 1–2: Master the Arbitration Act, arbitral tribunal powers, and interim relief",
            "Week 3–4: Learn Statement of Claim drafting and Section 34 grounds of challenge",
            "Week 5–6: Participate in a mock arbitration hearing and draft an award brief"
          ]
        }
      },
      {
        "id": "llb_spec_10",
        "title": "10. Other / General Legal Studies",
        "foundationLabel": "Jurisprudence, Legal Systems & Professional Ethics",
        "bankKeys": [
          "law_core_constitutional",
          "law_criminal_torts"
        ],
        "focusSummary": "Custom legal research, litigation apprenticeship, professional ethics, and specialized law tracks.",
        "guidance": {
          "skillsToDevelop": [
            "Exhaustive legal research using Indian legal databases",
            "Advocate professional ethics compliance (Bar Council rules)",
            "Legal drafting across diverse procedural forms",
            "Oral case presentation before presiding judges"
          ],
          "suggestedTopics": [
            "Schools of Jurisprudence (Natural, Positivist, Historical, Realist)",
            "Hierarchy of courts and stare decisis doctrine in India",
            "Contempt of court and judicial accountability",
            "Legal aid mechanisms and Access to Justice"
          ],
          "practicalActivities": [
            "Prepare a comprehensive legal research memorandum on an unsettled legal point",
            "Analyze Bar Council of India rules on professional misconduct",
            "Draft a power of attorney and general affidavit following legal formats"
          ],
          "projectSuggestions": [
            "Comprehensive Legal Research Memorandum Dossier",
            "Advocate Professional Ethics & Practice Handbook"
          ],
          "careerRelevance": "Comprehensive foundation for all litigation, judicial clerkships, corporate legal advisory, and legal academia.",
          "roadmapSteps": [
            "Week 1–2: Study jurisprudence, stare decisis, and judicial precedents",
            "Week 3–4: Learn Bar Council ethics rules and legal research databases",
            "Week 5–6: Write and defend an in-depth legal research memorandum"
          ]
        }
      }
    ]
  },
  {
    "id": "ug_ba_llb",
    "track": "Degree",
    "categoryTitle": "H. Law & Legal Studies",
    "title": "BA LLB — Bachelor of Arts + Bachelor of Laws (5-Year Integrated)",
    "shortTag": "Integrated Humanities, Constitutional Governance & Public Law",
    "description": "Interdisciplinary integration of political theory, sociology, international relations, constitutional law, and criminal justice.",
    "specializations": [
      {
        "id": "ba_llb_1",
        "title": "1. Political Science & Constitutional Governance",
        "foundationLabel": "Political Theory, Parliamentary Systems & Public Policy",
        "bankKeys": [
          "law_core_constitutional",
          "arts_economics_polity"
        ],
        "focusSummary": "Political theory, constitutional institutions, parliamentary procedures, and public policy.",
        "guidance": {
          "skillsToDevelop": [
            "Constitutional policy analysis",
            "Parliamentary debate bill analysis",
            "Public policy brief writing",
            "Constitutional interpretation"
          ],
          "suggestedTopics": [
            "Theories of the State and sovereignty",
            "Bicameral parliament and legislative process in India",
            "Judicial review vs parliamentary sovereignty",
            "Electoral systems and electoral law in India"
          ],
          "practicalActivities": [
            "Draft a public policy evaluation of a pending parliamentary bill",
            "Analyze the constitutional validity of a state legislative enactment",
            "Compare Indian federalism with Canadian and American models"
          ],
          "projectSuggestions": [
            "Parliamentary Legislative Bill Analysis Dossier",
            "Indian Asymmetrical Federalism Research Paper"
          ],
          "careerRelevance": "Prepares students for constitutional litigation, public policy consulting, think tank research, and civil services.",
          "roadmapSteps": [
            "Week 1–2: Study political philosophy, theories of sovereignty, and rights",
            "Week 3–4: Learn parliamentary legislative procedures and constitutional limits",
            "Week 5–6: Draft an in-depth public policy and constitutional evaluation brief"
          ]
        }
      },
      {
        "id": "ba_llb_2",
        "title": "2. Sociology, Criminal Justice & Human Rights",
        "foundationLabel": "Sociology of Law, Criminology & Human Rights Advocacy",
        "bankKeys": [
          "law_criminal_torts",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Sociology of law, penology, human rights advocacy, and juvenile justice.",
        "guidance": {
          "skillsToDevelop": [
            "Human rights documentation",
            "Juvenile justice case handling",
            "Prison reform advocacy",
            "Victimology analysis"
          ],
          "suggestedTopics": [
            "Sociological theories of deviance and crime",
            "International human rights treaties (UDHR, ICCPR)",
            "Prison administration and restorative justice",
            "Protection of vulnerable groups under criminal law"
          ],
          "practicalActivities": [
            "Draft a human rights fact-finding report on custodial detention",
            "Analyze sentencing guidelines and restorative justice in juvenile cases",
            "Review National Human Rights Commission (NHRC) complaint procedures"
          ],
          "projectSuggestions": [
            "Custodial Human Rights Fact-Finding Report",
            "Restorative Criminal Justice & Prison Reform Brief"
          ],
          "careerRelevance": "Prepares graduates for human rights advocate, criminal trial defense, legal aid counsel, and international NGO roles.",
          "roadmapSteps": [
            "Week 1–2: Study sociological schools of crime, deviance, and punishment",
            "Week 3–4: Learn international human rights treaties and domestic implementation",
            "Week 5–6: Conduct a comprehensive human rights case evaluation study"
          ]
        }
      },
      {
        "id": "ba_llb_3",
        "title": "3. History of Legal Systems & Jurisprudence",
        "foundationLabel": "Legal Traditions, Customary Law & Philosophical Jurisprudence",
        "bankKeys": [
          "law_core_constitutional",
          "arts_history_geography"
        ],
        "focusSummary": "Comparative legal traditions, legal philosophy, constitutional history, and customary law.",
        "guidance": {
          "skillsToDevelop": [
            "Archival legal research",
            "Comparative legal system analysis",
            "Customary law documentation",
            "Historiographical writing"
          ],
          "suggestedTopics": [
            "Evolution of the common law tradition in colonial India",
            "Ancient Indian legal codes (Dharmashastras) and customary practices",
            "Major philosophical debates in jurisprudence",
            "Constituent Assembly Debates analysis"
          ],
          "practicalActivities": [
            "Analyze a specific Constituent Assembly Debate on Fundamental Rights",
            "Compare common law adversarial procedure with civil law inquisitorial systems",
            "Trace the historical development of the writ of Habeas Corpus in India"
          ],
          "projectSuggestions": [
            "Constituent Assembly Debates Historical Analysis Dossier",
            "Comparative Legal Systems Evolution Research Essay"
          ],
          "careerRelevance": "Prepares graduates for legal history academia, comparative law consulting, judicial clerkship, and constitutional litigation.",
          "roadmapSteps": [
            "Week 1–2: Study the historical origins of the Indian legal and judicial system",
            "Week 3–4: Learn schools of jurisprudence and comparative common vs civil law",
            "Week 5–6: Write a research treatise on constitutional legal evolution"
          ]
        }
      },
      {
        "id": "ba_llb_4",
        "title": "4. Corporate & Commercial Law Practice",
        "foundationLabel": "Corporate Entities, Business Transactions & Securities",
        "bankKeys": [
          "law_contracts_commercial",
          "management_core"
        ],
        "focusSummary": "Corporate entity structuring, business transactions, securities, and competition law.",
        "guidance": {
          "skillsToDevelop": [
            "Corporate contract drafting",
            "Competition law compliance review",
            "Securities listing regulation checks",
            "Merger control filing preparation"
          ],
          "suggestedTopics": [
            "Company formation and corporate legal identity",
            "Anti-competitive agreements and abuse of dominance (Competition Act)",
            "SEBI insider trading regulations",
            "Foreign direct investment (FDI) guidelines"
          ],
          "practicalActivities": [
            "Draft a joint venture corporate contract agreement",
            "Evaluate a merger case study for potential anti-competitive effects",
            "Analyze a SEBI adjudication order on disclosure non-compliance"
          ],
          "projectSuggestions": [
            "Corporate Joint Venture Agreement Portfolio",
            "Competition Law Merger Assessment Report"
          ],
          "careerRelevance": "Direct route to transactional lawyer in corporate law firms, in-house counsel, and competition law practice.",
          "roadmapSteps": [
            "Week 1–2: Study company law fundamentals, corporate governance, and contracts",
            "Week 3–4: Learn competition law, anti-trust regulations, and SEBI norms",
            "Week 5–6: Draft a corporate transactional contract and regulatory filing"
          ]
        }
      },
      {
        "id": "ba_llb_5",
        "title": "5. Cyber Law, Digital Rights & Media Law",
        "foundationLabel": "Free Speech, Media Regulations, Digital Privacy & IT Law",
        "bankKeys": [
          "law_cyber_ipr",
          "arts_english_media"
        ],
        "focusSummary": "Freedom of speech, cyber security regulations, telecom law, and media ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Media legal notice drafting for defamation",
            "Digital content regulation advisory",
            "Journalistic privilege and contempt assessment",
            "Intermediary content takedown compliance"
          ],
          "suggestedTopics": [
            "Article 19(1)(a) free speech and reasonable restrictions under Article 19(2)",
            "Defamation under civil and criminal law",
            "Cable TV Networks Act and digital OTT broadcasting guidelines",
            "IT Act Section 69 surveillance and Section 79 intermediary liability"
          ],
          "practicalActivities": [
            "Draft a legal notice demanding retraction and damages for defamatory broadcast",
            "Review a digital media news article for libel risk and journalistic privilege",
            "Analyze the Supreme Court Shreya Singhal judgment on internet speech"
          ],
          "projectSuggestions": [
            "Media Defamation Legal Notice & Retraction Dossier",
            "Digital Free Speech & Intermediary Takedown Guidelines Brief"
          ],
          "careerRelevance": "Prepares graduates for media law attorney, digital rights advocate, publishing legal counsel, and technology policy advisor.",
          "roadmapSteps": [
            "Week 1–2: Study constitutional freedom of speech, defamation, and media laws",
            "Week 3–4: Learn digital broadcasting regulations, privacy, and IT Act norms",
            "Week 5–6: Draft an advisory memo on digital media content compliance"
          ]
        }
      },
      {
        "id": "ba_llb_6",
        "title": "6. International Law & Global Diplomacy",
        "foundationLabel": "Public International Law, Treaties & Diplomatic Immunity",
        "bankKeys": [
          "law_core_constitutional",
          "arts_economics_polity"
        ],
        "focusSummary": "Public international law, international treaties, WTO frameworks, and consular law.",
        "guidance": {
          "skillsToDevelop": [
            "International treaty interpretation (Vienna Convention)",
            "Drafting memorial for International Court of Justice (ICJ)",
            "Assessing diplomatic immunity in consular disputes",
            "WTO dispute settlement analysis"
          ],
          "suggestedTopics": [
            "Sources of international law (Treaties, custom, general principles)",
            "State responsibility for internationally wrongful acts",
            "Law of the Sea (UNCLOS) maritime zones",
            "International humanitarian law (Geneva Conventions)"
          ],
          "practicalActivities": [
            "Draft an ICJ compromis memorial on transboundary environmental damage",
            "Analyze the maritime boundary delimitation dispute between two coastal states",
            "Evaluate a WTO dispute settlement panel report on import tariffs"
          ],
          "projectSuggestions": [
            "International Court of Justice (ICJ) Memorial Portfolio",
            "UNCLOS Maritime Boundary Delimitation Analysis Brief"
          ],
          "careerRelevance": "Direct route to international law practice, foreign ministry legal officer, UN legal advisor, and transnational dispute counsel.",
          "roadmapSteps": [
            "Week 1–2: Master sources of international law and treaty interpretation rules",
            "Week 3–4: Study state responsibility, UNCLOS, and diplomatic immunities",
            "Week 5–6: Write a comprehensive memorial on an international law dispute"
          ]
        }
      },
      {
        "id": "ba_llb_7",
        "title": "7. Public Interest Litigation & Legal Aid",
        "foundationLabel": "Constitutional Writ Jurisdiction, Legal Clinics & Social Advocacy",
        "bankKeys": [
          "law_core_constitutional",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Constitutional writ jurisdiction, legal clinic advocacy, and social justice lawyering.",
        "guidance": {
          "skillsToDevelop": [
            "Public Interest Litigation (PIL) petition drafting",
            "Legal aid client interviewing and documentation",
            "Environmental and civil rights advocacy",
            "Fact-finding report compilation"
          ],
          "suggestedTopics": [
            "Evolution of PIL and relaxation of locus standi in India",
            "Article 39A constitutional legal aid mandate",
            "National Legal Services Authority (NALSA) schemes",
            "Epistolary jurisdiction of higher judiciary"
          ],
          "practicalActivities": [
            "Draft a comprehensive PIL petition highlighting drinking water contamination in rural schools",
            "Design an outreach legal literacy camp module for informal laborers",
            "Analyze a landmark Supreme Court PIL judgment on undertrial prisoners"
          ],
          "projectSuggestions": [
            "Constitutional Public Interest Litigation (PIL) Petition Dossier",
            "Community Legal Aid & Literacy Camp Action Blueprint"
          ],
          "careerRelevance": "Prepares graduates for human rights litigator, public interest lawyer, legal aid counsel, and NGO legal director roles.",
          "roadmapSteps": [
            "Week 1–2: Study the origin of PIL and locus standi relaxation in the Supreme Court",
            "Week 3–4: Learn PIL drafting standards, legal aid rules, and evidentiary affidavits",
            "Week 5–6: Draft a complete Public Interest Litigation petition"
          ]
        }
      },
      {
        "id": "ba_llb_8",
        "title": "8. Other / Integrated Arts & Law Specialization",
        "foundationLabel": "Interdisciplinary Legal Scholarship & Policy Analysis",
        "bankKeys": [
          "law_core_constitutional",
          "arts_economics_polity"
        ],
        "focusSummary": "Custom 5-year integrated arts and legal education curriculum spanning social policy and law.",
        "guidance": {
          "skillsToDevelop": [
            "Interdisciplinary legal research",
            "Socio-legal policy analysis",
            "Comparative legal argument structuring",
            "Oral advocacy and defense"
          ],
          "suggestedTopics": [
            "Law and society analytical frameworks",
            "Legal pluralism and community customary norms",
            "Judicial behavior and public opinion",
            "Legislative drafting principles"
          ],
          "practicalActivities": [
            "Conduct a socio-legal research study on the implementation of a social welfare law",
            "Draft a legislative amendment proposal with statement of objects and reasons",
            "Deliver an oral presentation comparing legal reform alternatives"
          ],
          "projectSuggestions": [
            "Socio-Legal Policy Research Treatise",
            "Legislative Amendment Proposal & Statement of Objects"
          ],
          "careerRelevance": "Versatile preparation for legal practice, public advocacy, policy research, and judicial clerkships.",
          "roadmapSteps": [
            "Week 1–2: Learn socio-legal research methodologies and statutory drafting",
            "Week 3–4: Study legislative processes and policy impact evaluation",
            "Week 5–6: Complete a comprehensive interdisciplinary law and society paper"
          ]
        }
      }
    ]
  },
  {
    "id": "ug_bba_llb",
    "track": "Degree",
    "categoryTitle": "H. Law & Legal Studies",
    "title": "BBA LLB — Bachelor of Business Administration + Bachelor of Laws (5-Year Integrated)",
    "shortTag": "Corporate Law, M&A, FinTech Regulation & Business Strategy",
    "description": "Integrated business administration, management strategy, corporate compliance, financial regulation, and commercial law.",
    "specializations": [
      {
        "id": "bba_llb_1",
        "title": "1. Corporate Governance & M&A Law",
        "foundationLabel": "Mergers, Acquisitions, Cross-Border Investments & Due Diligence",
        "bankKeys": [
          "law_contracts_commercial",
          "bba_finance_pool"
        ],
        "focusSummary": "Mergers, acquisitions, cross-border investments, corporate due diligence, and compliance.",
        "guidance": {
          "skillsToDevelop": [
            "Merger scheme drafting and NCLT petition preparation",
            "Legal due diligence report preparation",
            "Drafting Share Purchase Agreements (SPA)",
            "Antitrust merger threshold evaluation"
          ],
          "suggestedTopics": [
            "Companies Act Section 230-232 merger procedures",
            "FDI policy and foreign exchange regulations in M&A",
            "Takeover code regulations (SEBI SAST)",
            "Corporate governance and independent director liability"
          ],
          "practicalActivities": [
            "Draft key conditions precedent (CP) and indemnity clauses for a share acquisition",
            "Analyze an NCLT sanction order for a corporate amalgamation scheme",
            "Review a company secretarial register for due diligence compliance"
          ],
          "projectSuggestions": [
            "Share Purchase Agreement & Disclosure Schedule Portfolio",
            "M&A Legal Due Diligence Audit Report"
          ],
          "careerRelevance": "Prepares students for corporate M&A lawyer, private equity legal associate, transactional counsel, and corporate strategy roles.",
          "roadmapSteps": [
            "Week 1–2: Master M&A deal structures, term sheets, and due diligence checks",
            "Week 3–4: Learn NCLT merger petition procedures and SEBI Takeover code",
            "Week 5–6: Draft an end-to-end Share Purchase Agreement with warranties"
          ]
        }
      },
      {
        "id": "bba_llb_2",
        "title": "2. Banking, FinTech & Securities Regulations",
        "foundationLabel": "RBI Regulations, Digital Lending Laws & SEBI Capital Markets",
        "bankKeys": [
          "bba_finance_pool",
          "law_contracts_commercial"
        ],
        "focusSummary": "RBI guidelines, SEBI capital market compliance, FinTech lending laws, and digital banking.",
        "guidance": {
          "skillsToDevelop": [
            "Loan agreement drafting and covenant structuring",
            "Digital lending guideline compliance auditing",
            "IPO prospectus legal due diligence",
            "Payment aggregator regulatory compliance review"
          ],
          "suggestedTopics": [
            "Banking Regulation Act and RBI master directions",
            "SEBI (ICDR) Regulations for public listing",
            "Digital lending master directions (LSP, RE guidelines)",
            "PMLA (Prevention of Money Laundering Act) and KYC norms"
          ],
          "practicalActivities": [
            "Draft a commercial loan agreement with negative covenants and financial ratios",
            "Audit a fintech digital lending journey against RBI digital lending guidelines",
            "Review an IPO Draft Red Herring Prospectus (DRHP) risk factors section"
          ],
          "projectSuggestions": [
            "Commercial Bank Loan Agreement & Covenant Dossier",
            "FinTech Digital Lending Regulatory Compliance Audit"
          ],
          "careerRelevance": "Direct route to banking legal counsel, capital markets associate, fintech regulatory counsel, and NBFC legal head.",
          "roadmapSteps": [
            "Week 1–2: Study banking regulations, loan syndication, and security creation",
            "Week 3–4: Learn SEBI IPO listing norms and RBI digital lending rules",
            "Week 5–6: Draft a commercial loan and security hypothecation package"
          ]
        }
      },
      {
        "id": "bba_llb_3",
        "title": "3. International Trade, WTO & Investment Law",
        "foundationLabel": "Cross-Border Commerce, Bilateral Treaties & Trade Disputes",
        "bankKeys": [
          "law_contracts_commercial",
          "management_core"
        ],
        "focusSummary": "Cross-border commerce, international commercial dispute resolution, and export regulations.",
        "guidance": {
          "skillsToDevelop": [
            "International sales contract drafting (CISG)",
            "Bilateral Investment Treaty (BIT) arbitration analysis",
            "Customs valuation and anti-dumping petition review",
            "Cross-border sanctions compliance"
          ],
          "suggestedTopics": [
            "GATT/WTO principles (Most Favoured Nation, National Treatment)",
            "Investor-State Dispute Settlement (ISDS) under ICSID/UNCITRAL",
            "Incoterms 2020 legal risk allocation",
            "Export-Import policy and foreign trade regulations"
          ],
          "practicalActivities": [
            "Draft an international cross-border sales contract incorporating Incoterms and CISG",
            "Analyze an ISDS arbitral award involving bilateral investment treaty expropriation",
            "Evaluate an anti-dumping duty petition filed by domestic manufacturers"
          ],
          "projectSuggestions": [
            "Cross-Border Commercial Sales Contract & CISG Package",
            "Bilateral Investment Treaty (BIT) Arbitration Case Brief"
          ],
          "careerRelevance": "Prepares graduates for international trade attorney, WTO dispute counsel, export-import legal advisor, and transnational trade consultant.",
          "roadmapSteps": [
            "Week 1–2: Master GATT/WTO trade rules and international sales law (CISG)",
            "Week 3–4: Learn Bilateral Investment Treaties and ISDS arbitration",
            "Week 5–6: Draft an international trade contract with dispute resolution clauses"
          ]
        }
      },
      {
        "id": "bba_llb_4",
        "title": "4. Competition & Antitrust Law",
        "foundationLabel": "Cartel Regulation, Abuse of Dominance & Combination Review",
        "bankKeys": [
          "law_contracts_commercial",
          "arts_economics_polity"
        ],
        "focusSummary": "Cartel enforcement, dominant position abuse regulation, and combination reviews.",
        "guidance": {
          "skillsToDevelop": [
            "Information filing drafting before Competition Commission of India (CCI)",
            "Relevant market definition economic analysis",
            "Leniency application drafting in cartel cases",
            "Drafting merger notice filings (Form I/Form II)"
          ],
          "suggestedTopics": [
            "Competition Act 2002 framework (Sections 3, 4, 5, 6)",
            "Horizontal vs vertical agreements and per se illegality",
            "Abuse of dominant position (Predatory pricing, refusal to deal)",
            "Merger control thresholds and remedies (Commitments)"
          ],
          "practicalActivities": [
            "Draft a Section 19(1) information complaint alleging cartelization in a public tender",
            "Analyze an abuse of dominance order in digital platform markets",
            "Calculate assets and turnover thresholds for merger filing notification"
          ],
          "projectSuggestions": [
            "Competition Commission of India (CCI) Information Dossier",
            "Digital Platform Abuse of Dominance Antitrust Brief"
          ],
          "careerRelevance": "Direct pathway to competition law associate, antitrust litigation counsel, merger clearance lawyer, and regulatory consultant.",
          "roadmapSteps": [
            "Week 1–2: Master anti-competitive agreements and cartel detection methods",
            "Week 3–4: Learn abuse of dominance analysis and merger control thresholds",
            "Week 5–6: Draft a formal competition complaint and merger clearance filing"
          ]
        }
      },
      {
        "id": "bba_llb_5",
        "title": "5. Intellectual Property in Business & Patents",
        "foundationLabel": "IP Asset Valuation, Brand Licensing & Tech Commercialization",
        "bankKeys": [
          "law_cyber_ipr",
          "bba_finance_pool"
        ],
        "focusSummary": "Commercializing IP assets, brand licensing, patent valuation, and trade secret protection.",
        "guidance": {
          "skillsToDevelop": [
            "IP license and assignment agreement drafting",
            "Brand franchise agreement legal review",
            "Trade secret non-disclosure policy design",
            "IP portfolio valuation assessment"
          ],
          "suggestedTopics": [
            "Monetizing IP through licensing, franchising, and joint ventures",
            "Patent landscape and freedom-to-operate (FTO) opinions",
            "Standard Essential Patents (SEP) and FRAND licensing terms",
            "Trade secret protection and non-compete clauses under Indian law"
          ],
          "practicalActivities": [
            "Draft a software trademark and copyright commercial licensing agreement",
            "Prepare a non-disclosure and invention assignment agreement for startup employees",
            "Evaluate FRAND licensing terms in a telecommunications patent dispute"
          ],
          "projectSuggestions": [
            "Commercial IP Licensing & Franchise Agreement Package",
            "Startup Trade Secret Protection & NDA Blueprint"
          ],
          "careerRelevance": "Prepares graduates for IP transactional counsel, brand licensing attorney, tech commercialization associate, and startup IP counsel.",
          "roadmapSteps": [
            "Week 1–2: Study IP commercialization models, licensing, and royalties",
            "Week 3–4: Learn trade secret protections, employment covenants, and FRAND terms",
            "Week 5–6: Draft an end-to-end IP licensing and assignment contract"
          ]
        }
      },
      {
        "id": "bba_llb_6",
        "title": "6. Corporate Taxation & Insolvency (IBC)",
        "foundationLabel": "Corporate Restructuring, IBC Liquidation & Tax Planning",
        "bankKeys": [
          "bba_finance_pool",
          "commerce_banking_tax"
        ],
        "focusSummary": "Corporate restructuring under the Insolvency and Bankruptcy Code, direct tax, and GST.",
        "guidance": {
          "skillsToDevelop": [
            "Insolvency petition drafting (Section 7/9 IBC)",
            "Resolution plan legal vetting and compliance checks",
            "Tax implications analysis in corporate restructuring",
            "Committee of Creditors (CoC) voting advisory"
          ],
          "suggestedTopics": [
            "Corporate Insolvency Resolution Process (CIRP) stages and timelines",
            "Moratorium under Section 14 IBC and asset protection",
            "Waterfall mechanism under Section 53 IBC for liquidation payouts",
            "Tax relief and carry forward of losses under Section 79 Income Tax Act"
          ],
          "practicalActivities": [
            "Draft a Section 7 financial creditor insolvency application before NCLT",
            "Vet a corporate resolution plan for compliance with Section 30(2) IBC",
            "Analyze the tax withholding implications of a distressed asset transfer"
          ],
          "projectSuggestions": [
            "NCLT Insolvency Application (Section 7 IBC) Dossier",
            "Corporate Resolution Plan Legal Compliance Vetting Report"
          ],
          "careerRelevance": "High-demand pathway to insolvency professional (IP) associate, distressed asset lawyer, debt restructuring counsel, and tax lawyer.",
          "roadmapSteps": [
            "Week 1–2: Master IBC triggers, admission procedure, and moratorium",
            "Week 3–4: Learn resolution plan submission, voting rules, and waterfall payouts",
            "Week 5–6: Draft a formal NCLT insolvency petition and resolution plan memo"
          ]
        }
      },
      {
        "id": "bba_llb_7",
        "title": "7. Other / Integrated Business & Law Specialization",
        "foundationLabel": "Strategic Management, Corporate Policy & Legal Strategy",
        "bankKeys": [
          "management_core",
          "law_contracts_commercial"
        ],
        "focusSummary": "Custom 5-year integrated business management and corporate legal practice.",
        "guidance": {
          "skillsToDevelop": [
            "Corporate legal risk management",
            "Strategic corporate decision analysis",
            "Cross-border business compliance",
            "Executive legal presentation"
          ],
          "suggestedTopics": [
            "Strategic enterprise risk frameworks",
            "Corporate ESG compliance and sustainability",
            "Directors and Officers (D&O) liability",
            "Crisis management in corporate scandals"
          ],
          "practicalActivities": [
            "Draft an enterprise legal risk matrix for an e-commerce startup",
            "Design an internal corporate compliance training manual on anti-bribery",
            "Present a legal strategy proposal for mitigating supply chain disruption"
          ],
          "projectSuggestions": [
            "Enterprise Legal Risk Management Matrix",
            "Corporate Compliance & Anti-Bribery Manual"
          ],
          "careerRelevance": "Comprehensive preparation for corporate general counsel, strategic advisory, corporate governance specialist, and management consulting.",
          "roadmapSteps": [
            "Week 1–2: Study enterprise risk management and corporate policy",
            "Week 3–4: Learn D&O liability, anti-corruption laws, and ESG guidelines",
            "Week 5–6: Build a corporate compliance and legal risk management manual"
          ]
        }
      }
    ]
  },
  {
    "id": "ug_bcom_llb",
    "track": "Degree",
    "categoryTitle": "H. Law & Legal Studies",
    "title": "BCom LLB — Bachelor of Commerce + Bachelor of Laws (5-Year Integrated)",
    "shortTag": "Commercial Accounting, Insolvency, Corporate Tax & Securities Law",
    "description": "Integrated commerce, accounting principles, financial auditing, corporate law, insolvency, taxation, and capital markets.",
    "specializations": [
      {
        "id": "bcom_llb_1",
        "title": "1. Commercial Accounting & Insolvency Law",
        "foundationLabel": "Financial Reporting, Auditing Standards & Insolvency Proceedings",
        "bankKeys": [
          "commerce_core",
          "law_contracts_commercial"
        ],
        "focusSummary": "Financial reporting, audit standards, liquidation proceedings, and debt recovery.",
        "guidance": {
          "skillsToDevelop": [
            "Financial statement forensic analysis",
            "Debt recovery tribunal (DRT) application drafting",
            "Claims verification in corporate insolvency",
            "Auditor legal liability appraisal"
          ],
          "suggestedTopics": [
            "Balance sheet analysis and solvency ratios in insolvency triggers",
            "SARFAESI Act enforcement and asset reconstruction",
            "Duties and liabilities of statutory company auditors",
            "Liquidation estate creation and priority of claims"
          ],
          "practicalActivities": [
            "Analyze balance sheet impairment indicators triggering Section 7 IBC",
            "Draft an application under Section 19 of the Recovery of Debts Act (DRT)",
            "Verify claims filed by operational creditors against ledger accounts"
          ],
          "projectSuggestions": [
            "Debt Recovery Tribunal (DRT) Claim Application Package",
            "Insolvency Financial Ledger Audit & Claim Verification Dossier"
          ],
          "careerRelevance": "Direct route to insolvency litigation counsel, banking debt recovery associate, and forensic accounting legal advisor.",
          "roadmapSteps": [
            "Week 1–2: Master financial statement analysis and insolvency indicators",
            "Week 3–4: Study SARFAESI enforcement and DRT recovery proceedings",
            "Week 5–6: Draft a formal debt recovery and insolvency claim dossier"
          ]
        }
      },
      {
        "id": "bcom_llb_2",
        "title": "2. Corporate & Indirect Taxation (GST)",
        "foundationLabel": "GST Tribunals, Customs Jurisprudence & Corporate Tax Litigation",
        "bankKeys": [
          "commerce_banking_tax",
          "law_contracts_commercial"
        ],
        "focusSummary": "Goods and Services Tax tribunals, customs law, excise disputes, and revenue assessment.",
        "guidance": {
          "skillsToDevelop": [
            "GST show cause notice drafting and rebuttal",
            "Customs tariff classification appeals",
            "Input Tax Credit (ITC) reversal dispute handling",
            "Advance ruling application drafting"
          ],
          "suggestedTopics": [
            "CGST, SGST, IGST statutory mechanics and cross-utilization",
            "Section 16 conditions for availing Input Tax Credit",
            "Customs valuation rules and anti-smuggling provisions",
            "Authority for Advance Rulings (AAR) procedure"
          ],
          "practicalActivities": [
            "Draft a legal reply to an audit memo regarding blocked ITC under Section 17(5)",
            "Analyze a High Court ruling on GST search and seizure procedures",
            "Prepare an advance ruling application for tax classification of software goods"
          ],
          "projectSuggestions": [
            "GST Show Cause Notice Reply & Defense Dossier",
            "Authority for Advance Rulings (AAR) Classification Application"
          ],
          "careerRelevance": "High-demand pathway to indirect tax advocate, GST tribunal litigation associate, and corporate customs consultant.",
          "roadmapSteps": [
            "Week 1–2: Master GST statutory architecture and taxable event definitions",
            "Week 3–4: Learn ITC restrictions, audit objections, and customs valuation",
            "Week 5–6: Draft a comprehensive GST tribunal reply and defense brief"
          ]
        }
      },
      {
        "id": "bcom_llb_3",
        "title": "3. Capital Markets & SEBI Regulations",
        "foundationLabel": "IPO Underwriting, Insider Trading Laws & SEBI Disclosures",
        "bankKeys": [
          "bba_finance_pool",
          "law_contracts_commercial"
        ],
        "focusSummary": "IPO underwriting compliance, insider trading laws, and securities market disclosures.",
        "guidance": {
          "skillsToDevelop": [
            "SEBI show cause notice reply drafting",
            "Insider trading prevention code drafting for listed firms",
            "Continuous listing disclosure compliance (LODR)",
            "Substantial acquisition compliance checking"
          ],
          "suggestedTopics": [
            "SEBI (Prohibition of Insider Trading) Regulations 2015",
            "Unpublished Price Sensitive Information (UPSI) handling and trading windows",
            "SEBI (LODR) material event disclosures under Regulation 30",
            "Securities Appellate Tribunal (SAT) appeal procedures"
          ],
          "practicalActivities": [
            "Draft a Code of Conduct to Regulate, Monitor and Report Trading by Insiders",
            "Draft an appeal before the Securities Appellate Tribunal (SAT) against a penalty order",
            "Review a sample corporate announcement for Regulation 30 materiality compliance"
          ],
          "projectSuggestions": [
            "Securities Appellate Tribunal (SAT) Appeal Dossier",
            "Listed Company Insider Trading Code of Conduct Blueprint"
          ],
          "careerRelevance": "Direct pathway to capital markets legal counsel, SEBI regulatory lawyer, stock exchange compliance officer, and broker counsel.",
          "roadmapSteps": [
            "Week 1–2: Study insider trading rules and UPSI definition boundaries",
            "Week 3–4: Learn SEBI listing obligations (LODR) and SAT appeal mechanisms",
            "Week 5–6: Draft an appellate memorandum for Securities Appellate Tribunal"
          ]
        }
      },
      {
        "id": "bcom_llb_4",
        "title": "4. Commercial Arbitration & Contract Enforcement",
        "foundationLabel": "Contract Breach Remedies, Commercial Arbitral Awards & Execution",
        "bankKeys": [
          "law_contracts_commercial",
          "commerce_core"
        ],
        "focusSummary": "Drafting commercial contracts, breach remedies, and domestic arbitration procedures.",
        "guidance": {
          "skillsToDevelop": [
            "Commercial contract drafting with robust dispute clauses",
            "Section 9 interim relief application drafting before commercial courts",
            "Section 11 arbitrator appointment petition drafting",
            "Enforcement of domestic arbitral awards"
          ],
          "suggestedTopics": [
            "Section 73-74 Contract Act liquidated damages vs penalties",
            "Commercial Courts Act 2015 fast-track procedures",
            "Emergency arbitrator powers and institutional arbitration rules",
            "Execution of arbitral awards as civil court decrees under Section 36"
          ],
          "practicalActivities": [
            "Draft a Section 9 application seeking freezing of bank accounts pending arbitration",
            "Draft a notice invoking arbitration under Section 21 of the Arbitration Act",
            "Calculate liquidated damages entitlement for delayed commercial delivery"
          ],
          "projectSuggestions": [
            "Commercial Court Interim Relief (Section 9) Dossier",
            "Commercial Arbitration Notice & Statement of Claim Package"
          ],
          "careerRelevance": "Prepares graduates for commercial dispute litigator, arbitration advocate, corporate contract specialist, and civil trial counsel.",
          "roadmapSteps": [
            "Week 1–2: Master commercial contract enforcement and damages quantification",
            "Week 3–4: Study Section 9 interim relief and Section 11 arbitrator appointment",
            "Week 5–6: Draft an arbitration notice and Section 9 interim protection petition"
          ]
        }
      },
      {
        "id": "bcom_llb_5",
        "title": "5. Forensic Accounting & Corporate Fraud Law",
        "foundationLabel": "White-Collar Crime, SFIO Investigations & Financial Fraud",
        "bankKeys": [
          "commerce_core",
          "law_criminal_torts"
        ],
        "focusSummary": "Financial fraud detection, white-collar crime investigation, and regulatory compliance.",
        "guidance": {
          "skillsToDevelop": [
            "Forensic transaction trail auditing",
            "SFIO (Serious Fraud Investigation Office) response drafting",
            "Corporate whistle-blower complaint investigation",
            "PMLA (Prevention of Money Laundering) defense analysis"
          ],
          "suggestedTopics": [
            "Section 447 Companies Act definitions of corporate fraud",
            "Shell company mechanics and benami transaction laws",
            "Forensic accounting investigation tools and digital evidence gathering",
            "Enforcement Directorate (ED) summons and attachment powers"
          ],
          "practicalActivities": [
            "Audit bank statements of a suspect shell company for round-tripping of funds",
            "Draft a response to an investigation notice issued by the SFIO",
            "Examine the legal grounds for challenging a provisional attachment order under PMLA"
          ],
          "projectSuggestions": [
            "Corporate Fraud & Shell Company Investigation Dossier",
            "PMLA Provisional Attachment Legal Defense Brief"
          ],
          "careerRelevance": "High-demand pathway to white-collar defense attorney, forensic investigation consultant, regulatory enforcement counsel, and Big-4 forensic lead.",
          "roadmapSteps": [
            "Week 1–2: Study Section 447 Companies Act fraud and forensic auditing techniques",
            "Week 3–4: Learn SFIO procedures, PMLA attachment rules, and benami laws",
            "Week 5–6: Construct a forensic fraud audit dossier and regulatory reply"
          ]
        }
      },
      {
        "id": "bcom_llb_6",
        "title": "6. Other / Integrated Commerce & Law Specialization",
        "foundationLabel": "Commercial Jurisprudence, Auditing Ethics & Enterprise Law",
        "bankKeys": [
          "commerce_core",
          "law_contracts_commercial"
        ],
        "focusSummary": "Custom 5-year integrated commerce, auditing, and corporate commercial law.",
        "guidance": {
          "skillsToDevelop": [
            "Interdisciplinary commercial-legal analysis",
            "Statutory compliance auditing",
            "Financial contract risk assessment",
            "Executive report drafting"
          ],
          "suggestedTopics": [
            "Principles of commercial jurisprudence and contract enforcement",
            "Ethical standards in financial reporting and advocacy",
            "Corporate restructuring and stakeholder equity",
            "Cross-border commercial dispute mechanisms"
          ],
          "practicalActivities": [
            "Prepare a commercial risk audit report for a medium-scale manufacturing firm",
            "Draft a comprehensive compliance checklist for statutory corporate requirements",
            "Analyze a case study involving simultaneous civil and criminal corporate liability"
          ],
          "projectSuggestions": [
            "Commercial Enterprise Risk & Compliance Audit Manual",
            "Corporate Liability & Commercial Dispute Analysis Dossier"
          ],
          "careerRelevance": "Versatile preparation for commercial litigation, in-house corporate counsel, tax advisory, and management consulting.",
          "roadmapSteps": [
            "Week 1–2: Study commercial law principles and financial compliance rules",
            "Week 3–4: Learn corporate auditing ethics, risk evaluation, and dispute paths",
            "Week 5–6: Build a complete commercial enterprise risk and compliance blueprint"
          ]
        }
      }
    ]
  },
  {
    "id": "ug_bsc_llb",
    "track": "Degree",
    "categoryTitle": "H. Law & Legal Studies",
    "title": "BSc LLB — Bachelor of Science + Bachelor of Laws (5-Year Integrated)",
    "shortTag": "Science & Law, Cyber Forensics, Pharma Patents & Environmental Law",
    "description": "Interdisciplinary scientific principles, laboratory evidence, technological innovation, intellectual property, environmental statutes, and criminalistics.",
    "specializations": [
      {
        "id": "bsc_llb_1",
        "title": "1. Forensic Science & Criminalistics Law",
        "foundationLabel": "Forensic Toxicology, DNA Evidence & Courtroom Admissibility",
        "bankKeys": [
          "law_criminal_torts",
          "science_biology_life"
        ],
        "focusSummary": "Forensic toxicology, DNA profiling evidence, ballistics, and criminal trial admissibility.",
        "guidance": {
          "skillsToDevelop": [
            "Expert witness testimony cross-examination planning",
            "Forensic DNA report admissibility challenge",
            "Chain of custody verification for toxicological exhibits",
            "Appraising ballistics comparison microscope findings"
          ],
          "suggestedTopics": [
            "Section 45 Indian Evidence Act expert opinion admissibility",
            "DNA profiling standards and the DNA Technology Regulation framework",
            "Forensic toxicology detection limits and post-mortem artifact interpretation",
            "Polygraph, Narco-analysis, and constitutional rights (Selvi v. State of Karnataka)"
          ],
          "practicalActivities": [
            "Prepare cross-examination questions for a prosecution forensic toxicologist",
            "Audit a mock crime scene chain of custody log for contamination grounds",
            "Analyze the landmark Selvi ruling on involuntary scientific tests and Article 20(3)"
          ],
          "projectSuggestions": [
            "Forensic Expert Witness Cross-Examination Blueprint",
            "DNA Evidence Admissibility & Chain of Custody Audit Dossier"
          ],
          "careerRelevance": "Prepares graduates for criminal defense counsel, forensic legal consultant, prosecution scientific advisor, and judicial service.",
          "roadmapSteps": [
            "Week 1–2: Study Section 45 expert testimony and forensic evidence standards",
            "Week 3–4: Learn DNA profiling, toxicology reports, and chain of custody rules",
            "Week 5–6: Draft an in-depth cross-examination plan for a forensic expert"
          ]
        }
      },
      {
        "id": "bsc_llb_2",
        "title": "2. Cyber Forensics, Data Privacy & AI Ethics",
        "foundationLabel": "Digital Evidence Seizure, Hash Integrity & AI Algorithmic Law",
        "bankKeys": [
          "law_cyber_ipr",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Digital crime investigations, cloud data security laws, AI regulation, and cyber forensic evidence.",
        "guidance": {
          "skillsToDevelop": [
            "Digital evidence acquisition and hash calculation verification (MD5/SHA)",
            "AI liability assessment in autonomous decision systems",
            "Drafting cyber crime police complaints and legal notices",
            "Cloud data cross-border jurisdiction advisory"
          ],
          "suggestedTopics": [
            "Section 65B electronic evidence certification mechanics",
            "Budapest Convention on Cybercrime and IT Act criminal provisions",
            "EU AI Act and emerging Indian AI regulatory policy",
            "Deepfakes, synthetic media, and digital impersonation law"
          ],
          "practicalActivities": [
            "Verify digital evidence bit-stream image integrity using SHA-256 hash logs",
            "Draft a criminal complaint for financial phishing and identity theft under IT Act",
            "Evaluate legal liability allocation for an autonomous vehicle accident"
          ],
          "projectSuggestions": [
            "Digital Forensics Acquisition & Electronic Evidence Manual",
            "AI Algorithmic Liability & Autonomous Systems Legal Brief"
          ],
          "careerRelevance": "High-demand pathway to cyber forensic legal counsel, tech policy advisor, digital forensics consultant, and tech firm legal counsel.",
          "roadmapSteps": [
            "Week 1–2: Master electronic evidence seizure, hashing, and Section 65B rules",
            "Week 3–4: Learn AI ethics regulations, data privacy laws, and cyber crimes",
            "Week 5–6: Build a complete cyber incident legal response and evidence portfolio"
          ]
        }
      },
      {
        "id": "bsc_llb_3",
        "title": "3. Biotechnology, Pharma Patents & Life Sciences Law",
        "foundationLabel": "Patentability, Section 3(d), Biosafety & Clinical Trial Law",
        "bankKeys": [
          "law_cyber_ipr",
          "science_biology_life"
        ],
        "focusSummary": "Pharmaceutical patent litigation, biosafety regulations, drug approvals, and genetic research laws.",
        "guidance": {
          "skillsToDevelop": [
            "Pharmaceutical patent claim drafting and infringement analysis",
            "Clinical trial GCP compliance and ethics review",
            "Compulsory licensing petition preparation",
            "Plant variety protection application drafting"
          ],
          "suggestedTopics": [
            "Section 3(d) of Indian Patents Act and anti-evergreening jurisprudence (Novartis case)",
            "Bolar exemption for generic drug manufacturers",
            "Biological Diversity Act 2002 and access-and-benefit sharing (ABS)",
            "Drugs and Cosmetics Act clinical trial approval rules"
          ],
          "practicalActivities": [
            "Analyze the landmark Novartis v. Union of India Section 3(d) patent ruling",
            "Draft a patent infringement notice for a generic pharmaceutical formulation",
            "Review an Institutional Ethics Committee (IEC) clinical trial consent protocol"
          ],
          "projectSuggestions": [
            "Pharmaceutical Patent Litigation & Section 3(d) Dossier",
            "Biotechnology Access and Benefit Sharing (ABS) Compliance Guide"
          ],
          "careerRelevance": "Direct route to pharmaceutical patent attorney, biotech corporate counsel, life sciences regulatory consultant, and patent agent.",
          "roadmapSteps": [
            "Week 1–2: Study Section 3(d) evergreening prohibitions and Novartis precedent",
            "Week 3–4: Learn clinical trial protocols, bio-safety rules, and Bolar exemptions",
            "Week 5–6: Draft a patent infringement analysis for a life sciences innovation"
          ]
        }
      },
      {
        "id": "bsc_llb_4",
        "title": "4. Environmental Science & Climate Regulation Law",
        "foundationLabel": "National Green Tribunal (NGT), Pollution Codes & Climate Statutes",
        "bankKeys": [
          "law_core_constitutional",
          "science_chemistry"
        ],
        "focusSummary": "National Green Tribunal litigation, pollution control codes, and wildlife conservation statutes.",
        "guidance": {
          "skillsToDevelop": [
            "NGT original application drafting (Section 14 NGT Act)",
            "Environmental Impact Assessment (EIA) public hearing review",
            "Environmental compensation and damages calculation",
            "Pollution Control Board Consent to Establish (CTE) compliance"
          ],
          "suggestedTopics": [
            "Precautionary Principle and Polluter Pays Principle jurisprudence",
            "Water Act, Air Act, and Environment Protection Act statutory architecture",
            "Forest Conservation Act and Scheduled Tribes forest rights (FRA)",
            "Carbon credits and international climate accords (Paris Agreement)"
          ],
          "practicalActivities": [
            "Draft an original application before the NGT against unauthorized industrial effluent discharge",
            "Audit an Environmental Impact Assessment (EIA) report for procedural irregularities",
            "Calculate environmental restitution compensation based on CPCB formulas"
          ],
          "projectSuggestions": [
            "National Green Tribunal (NGT) Original Application Package",
            "Industrial Environmental Impact Assessment & Compliance Audit"
          ],
          "careerRelevance": "Prepares graduates for environmental litigation counsel, NGT advocate, corporate sustainability counsel, and environmental NGO lead.",
          "roadmapSteps": [
            "Week 1–2: Master environmental statutory framework and NGT procedures",
            "Week 3–4: Learn EIA review techniques, pollution board consent, and precedents",
            "Week 5–6: Draft an original application and compensation claim for NGT"
          ]
        }
      },
      {
        "id": "bsc_llb_5",
        "title": "5. Technology Transfer & Intellectual Property",
        "foundationLabel": "Tech Licensing Agreements, University Spin-Offs & Patent Filings",
        "bankKeys": [
          "law_cyber_ipr",
          "btech_cse_it"
        ],
        "focusSummary": "Scientific patents, technology licensing agreements, and university research commercialization.",
        "guidance": {
          "skillsToDevelop": [
            "Technology transfer agreement drafting",
            "Patent specification provisional and complete drafting",
            "Freedom to Operate (FTO) patent landscape reporting",
            "University spin-off intellectual property structuring"
          ],
          "suggestedTopics": [
            "Patent drafting anatomy (Abstract, specification, claims, drawings)",
            "Exclusive vs non-exclusive technology licensing terms",
            "University research commercialization frameworks (Bayh-Dole model)",
            "Antitrust limits on patent pool licensing"
          ],
          "practicalActivities": [
            "Draft the claims section for a mechanical or electrical sensor patent application",
            "Prepare a technology transfer licensing contract for a university-developed algorithm",
            "Conduct an FTO patent search on public databases for a new drone technology"
          ],
          "projectSuggestions": [
            "Patent Application Complete Specification & Claims Dossier",
            "University Technology Transfer & Licensing Agreement Package"
          ],
          "careerRelevance": "Prepares graduates for patent agent, technology transfer officer, university IP director, and corporate patent counsel.",
          "roadmapSteps": [
            "Week 1–2: Master patent claim writing and specification structures",
            "Week 3–4: Learn technology licensing agreements, royalties, and FTO searches",
            "Week 5–6: Draft a complete patent specification and technology transfer contract"
          ]
        }
      },
      {
        "id": "bsc_llb_6",
        "title": "6. Other / Integrated Science & Law Specialization",
        "foundationLabel": "Scientific Evidence, Tech Innovation & Jurisprudence",
        "bankKeys": [
          "law_core_constitutional",
          "science_physics"
        ],
        "focusSummary": "Custom 5-year integrated physical/biological sciences and legal studies track.",
        "guidance": {
          "skillsToDevelop": [
            "Interdisciplinary science-law synthesis",
            "Technical expert testimony preparation",
            "Scientific regulation risk auditing",
            "Scientific policy drafting"
          ],
          "suggestedTopics": [
            "Epistemology of scientific evidence in judicial reasoning",
            "Precautionary principle under scientific uncertainty",
            "Ethical standards in scientific research and advocacy",
            "Emerging technological regulatory frameworks"
          ],
          "practicalActivities": [
            "Write a policy brief evaluating regulatory standards for commercial drone operations",
            "Analyze how courts resolve conflicting scientific expert testimonies in toxic torts",
            "Prepare a comprehensive compliance guide for a scientific research laboratory"
          ],
          "projectSuggestions": [
            "Scientific Evidence & Judicial Reasoning Treatise",
            "Emerging Technologies Regulatory Compliance Manual"
          ],
          "careerRelevance": "Versatile preparation for technology law practice, patent prosecution, scientific regulatory consulting, and judicial clerkships.",
          "roadmapSteps": [
            "Week 1–2: Study the role of scientific evidence and expert testimony in courts",
            "Week 3–4: Learn technology regulation, risk assessment, and patent strategy",
            "Week 5–6: Complete an interdisciplinary science and law treatise"
          ]
        }
      }
    ]
  },
  {
    "id": "medical_degrees",
    "track": "Degree",
    "categoryTitle": "G. Medical & Health Sciences",
    "title": "Medical & Clinical Degrees (MBBS, BDS, AYUSH, BVSc)",
    "shortTag": "Medicine, Dental, AYUSH & Veterinary",
    "description": "Intermediate BiPC foundations (Human Physiology, Cell Biology, Organic/Biochemistry & Medical Physics) plus clinical entry reasoning.",
    "specializations": [
      {
        "id": "mbbs",
        "title": "MBBS (Bachelor of Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Human Physiology & Clinical Ethics Intro",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Human organ physiology, blood & immunity, cellular metabolism, physics of optics/pressure, and medical ethics.",
        "guidance": {
          "skillsToDevelop": [
            "Systems-level physiological integration",
            "Biochemical & acid-base reasoning",
            "Patient-first clinical communication",
            "Evidence-based scientific discipline"
          ],
          "suggestedTopics": [
            "Cardiovascular, respiratory & renal physiology basics",
            "Cell respiration, enzymes & blood buffering",
            "Nervous system & reflex arc concepts",
            "Medical ethics: consent, empathy & hygiene"
          ],
          "practicalActivities": [
            "Trace blood oxygenation from alveoli through left ventricle to tissues",
            "Link kidney nephron filtration to blood pressure & water balance",
            "Practice explaining a lab test simply without jargon"
          ],
          "projectSuggestions": [
            "Cardiopulmonary Oxygen Transport Flow Poster",
            "Human Homeostasis & Organ Feedback Case Notes"
          ],
          "careerRelevance": "Core clinical pathway into general medicine, surgery, medical research, and postgraduate clinical specialties.",
          "roadmapSteps": [
            "Week 1–2: Master human physiology, blood & cell biology",
            "Week 3–4: Reinforce biochemistry, pH, and optics/pressure",
            "Week 5–6: Solve clinical physiology integration vignettes"
          ]
        }
      },
      {
        "id": "bds",
        "title": "BDS (Bachelor of Dental Surgery)",
        "foundationLabel": "Intermediate BiPC + Oral Biology, Enamel Chemistry & Biomechanics",
        "bankKeys": [
          "medical_clinical_core",
          "science_chemistry"
        ],
        "focusSummary": "Craniofacial anatomy, enamel hydroxyapatite pH chemistry, oral microbes, sterilization, and dental biomaterials.",
        "guidance": {
          "skillsToDevelop": [
            "Fine-motor spatial visualization",
            "pH & demineralization chemistry clarity",
            "Strict infection-control & sterilization habits",
            "Calm patient communication"
          ],
          "suggestedTopics": [
            "Tooth layers (enamel, dentin, pulp) & salivary enzymes",
            "Acidic pH (< 5.5) enamel demineralization & fluoride role",
            "Oral microbiome & biofilm hygiene",
            "Autoclave sterilization & local nerve block intuition"
          ],
          "practicalActivities": [
            "Explain chemically why sugary snacks followed by low pH erode enamel",
            "Identify roles of incisors, canines, premolars, and molars",
            "Compare sterilization vs disinfection standards in clinics"
          ],
          "projectSuggestions": [
            "Enamel pH & Fluoride Chemistry Visual Brief",
            "Clinic Sterilization & Aseptic Workflow Chart"
          ],
          "careerRelevance": "Prepares for dental clinical practice, MDS surgical/orthodontic specialties, and oral public health.",
          "roadmapSteps": [
            "Week 1–2: Review human anatomy, microbes & pH chemistry",
            "Week 3–4: Learn oral biology & sterilization principles",
            "Week 5–6: Study dental biomaterials & hygiene cases"
          ]
        }
      },
      {
        "id": "bams",
        "title": "BAMS (Ayurvedic Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Integrative Physiology & Botanical Science",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Human physiology, digestive/metabolic concepts, medicinal plant biology, and evidence-based integrative care.",
        "guidance": {
          "skillsToDevelop": [
            "Human anatomy & physiology grounding",
            "Medicinal botany & phytochemistry curiosity",
            "Preventive lifestyle & diet counseling",
            "Integrative evidence literacy"
          ],
          "suggestedTopics": [
            "Digestive organs, enzymes & nutrient absorption",
            "Medicinal plant parts, alkaloids & extraction basics",
            "Holistic homeostasis & preventive health",
            "Safety, drug-herb interaction & clinical hygiene"
          ],
          "practicalActivities": [
            "Catalog 5 Indian medicinal plants with active parts and evidence notes",
            "Trace human digestion from salivary amylase to intestinal villi",
            "Compare preventive lifestyle habits for metabolic health"
          ],
          "projectSuggestions": [
            "Evidence-Based Indian Medicinal Plants Herbarium Log",
            "Human Digestive Enzyme & Absorption Map"
          ],
          "careerRelevance": "Supports Ayurvedic clinical practice, integrative wellness, botanical pharmacology research, and public health.",
          "roadmapSteps": [
            "Week 1–2: Strengthen human physiology & plant biology",
            "Week 3–4: Study medicinal phytochemistry & safety principles",
            "Week 5–6: Document a lifestyle & botanical case study"
          ]
        }
      },
      {
        "id": "bhms",
        "title": "BHMS (Homeopathic Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Organ Physiology & Pharmacy Dilution Math",
        "bankKeys": [
          "medical_clinical_core",
          "science_chemistry"
        ],
        "focusSummary": "Anatomy & physiology, serial dilution/solution math, immune basics, case-taking empathy, and clinical safety.",
        "guidance": {
          "skillsToDevelop": [
            "Detailed patient history & observation",
            "Serial dilution & concentration math",
            "Recognizing red-flag clinical emergencies",
            "Ethical patient communication"
          ],
          "suggestedTopics": [
            "Organ systems & immune response basics",
            "Serial dilution math & solution stoichiometry",
            "Holistic symptom observation & record keeping",
            "Evidence literacy & emergency referral awareness"
          ],
          "practicalActivities": [
            "Calculate concentrations after 3 consecutive 1:10 dilutions",
            "List red-flag symptoms that always require urgent emergency care",
            "Practice structured patient history questions"
          ],
          "projectSuggestions": [
            "Structured Clinical Case-Taking Checklist",
            "Red-Flag Triage & Referral Awareness Guide"
          ],
          "careerRelevance": "Prepares for homeopathic clinical practice, integrative community clinics, and healthcare administration.",
          "roadmapSteps": [
            "Week 1–2: Review physiology, immunity, and solution dilutions",
            "Week 3–4: Practice structured symptom-taking & ethics",
            "Week 5–6: Study clinical triage boundaries"
          ]
        }
      },
      {
        "id": "bums",
        "title": "BUMS (Unani Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Physiology & Natural Pharmacology Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Human anatomy & physiology, humoral homeostasis concepts, botanical pharmacy, and clinical hygiene.",
        "guidance": {
          "skillsToDevelop": [
            "Anatomy & physiology clarity",
            "Botanical compound & formulation hygiene",
            "Preventive regimen counseling",
            "Clinical documentation discipline"
          ],
          "suggestedTopics": [
            "Cardiorespiratory & digestive physiology",
            "Natural plant-based pharmacology basics",
            "Regimental therapy & preventive wellness concepts",
            "Clinical asepsis and safety boundaries"
          ],
          "practicalActivities": [
            "Trace how diet & hydration support kidney & liver function",
            "Document safe preparation & storage of botanical extracts",
            "Compare modern vital-sign checks (BP, pulse, temp)"
          ],
          "projectSuggestions": [
            "Vital Signs & Preventive Wellness Reference Guide",
            "Botanical Safety & Quality Control Brief"
          ],
          "careerRelevance": "Leads to Unani clinical practice, AYUSH wellness centers, herbal pharmacopeia quality control, and research.",
          "roadmapSteps": [
            "Week 1–2: Strengthen physiology & vital signs",
            "Week 3–4: Learn natural pharmacology & safety",
            "Week 5–6: Build a preventive health case note"
          ]
        }
      },
      {
        "id": "bsms",
        "title": "BSMS (Siddha Medicine & Surgery)",
        "foundationLabel": "Intermediate BiPC + Physiology, Botany & Mineral Safety Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "science_chemistry"
        ],
        "focusSummary": "Human body systems, pulse/clinical observation concepts, medicinal botany, and purification safety chemistry.",
        "guidance": {
          "skillsToDevelop": [
            "Physiology & anatomical precision",
            "Botanical & mineral safety chemistry",
            "Preventive nutrition & lifestyle habits",
            "Clinical research literacy"
          ],
          "suggestedTopics": [
            "Human circulatory, nervous & digestive systems",
            "Medicinal flora & safe purification chemistry",
            "Toxicity prevention & heavy-metal safety standards",
            "Preventive community healthcare concepts"
          ],
          "practicalActivities": [
            "Review why heavy-metal impurities must be strictly tested in traditional preparations",
            "Map human pulse & blood-pressure physiology",
            "Catalog 5 culinary spices with studied antioxidant roles"
          ],
          "projectSuggestions": [
            "Herbal Formulation Quality & Toxicity Safety Brief",
            "Human Pulse & Cardiovascular Physiology Guide"
          ],
          "careerRelevance": "Prepares for Siddha clinical practice, AYUSH public hospitals, herbal R&D, and preventive healthcare.",
          "roadmapSteps": [
            "Week 1–2: Master physiology & chemical safety basics",
            "Week 3–4: Study medicinal botany & vital signs",
            "Week 5–6: Create a preventive health education sheet"
          ]
        }
      },
      {
        "id": "bvsc",
        "title": "BVSc & AH (Veterinary Science & Animal Husbandry)",
        "foundationLabel": "Intermediate BiPC + Comparative Animal Physiology & Zoonoses Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "science_biology_life"
        ],
        "focusSummary": "Mammalian & avian biology, ruminant vs monogastric digestion, animal vaccines, zoonotic disease safety, and nutrition.",
        "guidance": {
          "skillsToDevelop": [
            "Comparative animal anatomy intuition",
            "Biosecurity & zoonotic disease prevention",
            "Animal nutrition & dosage-by-weight math",
            "Calm animal handling awareness"
          ],
          "suggestedTopics": [
            "Ruminant (4-chambered stomach) vs human digestion",
            "Zoonotic diseases (rabies, brucellosis) & One Health",
            "Animal vaccination & herd immunity concepts",
            "Body-weight mg/kg medication calculation"
          ],
          "practicalActivities": [
            "Compute a 10 mg/kg dose for a 25 kg dog vs a 350 kg cow",
            "Explain why rabies post-exposure vaccination is critical",
            "Compare ruminant cellulose digestion with human digestion"
          ],
          "projectSuggestions": [
            "One Health: Human-Animal-Environment Disease Poster",
            "Veterinary Weight-Based Dosage Workbook"
          ],
          "careerRelevance": "Opens careers in veterinary practice, wildlife conservation, dairy/livestock development, pharma, and government vet services.",
          "roadmapSteps": [
            "Week 1–2: Review animal physiology, microbiology, and mg/kg math",
            "Week 3–4: Learn zoonoses, vaccines, and One Health",
            "Week 5–6: Analyze a livestock nutrition & hygiene case"
          ]
        }
      }
    ]
  },
  {
    "id": "nursing",
    "track": "Degree",
    "categoryTitle": "G. Medical & Health Sciences",
    "title": "Nursing (B.Sc. Nursing / Post-Basic B.Sc. Nursing)",
    "shortTag": "Patient Care & Clinical Nursing",
    "description": "Foundational biology, anatomy/physiology, vital signs, dosage calculations, infection prevention, and compassionate bedside judgment.",
    "specializations": [
      {
        "id": "bsc_nursing",
        "title": "B.Sc. Nursing",
        "foundationLabel": "Intermediate BiPC + Vital Signs, Asepsis & Dosage Math Intro",
        "bankKeys": [
          "nursing_care",
          "medical_clinical_core"
        ],
        "focusSummary": "Anatomy, vital sign ranges, hand hygiene & infection control, safe dosage math, and patient communication.",
        "guidance": {
          "skillsToDevelop": [
            "Accurate vital signs & early warning awareness",
            "Error-free dosage & drip-rate math",
            "Strict aseptic & hand-hygiene habits",
            "Empathetic family & patient communication"
          ],
          "suggestedTopics": [
            "Normal adult vitals (BP, HR, RR, Temp, SpO2)",
            "5 Moments of Hand Hygiene & PPE sequence",
            "Oral/IV dosage ratio & unit conversion (mg to mL)",
            "Basic anatomy, blood groups & fluid balance"
          ],
          "practicalActivities": [
            "Memorize normal vital-sign thresholds and spot abnormal mock charts",
            "Solve 10 unit conversion and tablet/liquid dosage math problems",
            "Practice the exact 6-step WHO handwashing sequence"
          ],
          "projectSuggestions": [
            "Bedside Vital Signs & Early Warning Cheat-Sheet",
            "Zero-Error Nursing Dosage Math Practice Set"
          ],
          "careerRelevance": "High-demand global healthcare degree leading to registered nurse, ICU/OT specialist, nurse educator, and hospital leadership.",
          "roadmapSteps": [
            "Week 1–2: Reinforce human anatomy, blood, and unit conversions",
            "Week 3–4: Master normal vitals, asepsis, and dosage ratios",
            "Week 5–6: Practice patient-communication & triage scenarios"
          ]
        }
      },
      {
        "id": "post_basic_nursing",
        "title": "Post-Basic B.Sc. Nursing",
        "foundationLabel": "Clinical Nursing Practice + Ward Leadership & Evidence-Based Care",
        "bankKeys": [
          "nursing_care",
          "allied_critical_nutrition_informatics"
        ],
        "focusSummary": "Clinical prioritization, medication safety, patient education, infection surveillance, and ward coordination.",
        "guidance": {
          "skillsToDevelop": [
            "Clinical triage & prioritization",
            "Medication error prevention (5 Rights)",
            "Evidence-based ward quality audits",
            "Mentoring junior nursing staff"
          ],
          "suggestedTopics": [
            "5 Rights of Medication Administration & high-alert drugs",
            "Sepsis early warning & infection audit metrics",
            "Chronic disease (diabetes/hypertension) patient education",
            "Clinical documentation & shift handover (SBAR)"
          ],
          "practicalActivities": [
            "Write a concise SBAR handover note for a post-op fever case",
            "Audit a mock medication chart against the 5 Rights checklist",
            "Design a simple visual diet/foot-care handout for diabetic patients"
          ],
          "projectSuggestions": [
            "SBAR Shift-Handover Standard Card",
            "Ward Infection & Medication Safety Audit Log"
          ],
          "careerRelevance": "Advances diploma GNM nurses into senior ward supervisors, nursing officers, ICU coordinators, and M.Sc. Nursing.",
          "roadmapSteps": [
            "Week 1–2: Review SBAR handovers and 5 Rights safety checks",
            "Week 3–4: Practice sepsis/vital escalation & chronic care guides",
            "Week 5–6: Draft a ward quality-improvement checklist"
          ]
        }
      }
    ]
  },
  {
    "id": "pharmacy",
    "track": "Degree",
    "categoryTitle": "G. Medical & Health Sciences",
    "title": "Pharmacy (B.Pharm / Pharm.D)",
    "shortTag": "Medicines, Drug Chemistry & Pharmacology",
    "description": "Chemistry (organic, solutions, pH) + Biology (physiology & enzymes) connected to introductory drug action and dosage science.",
    "specializations": [
      {
        "id": "bpharm",
        "title": "B.Pharm (Bachelor of Pharmacy)",
        "foundationLabel": "Intermediate Chemistry + Physiology & Pharmaceutical Math Intro",
        "bankKeys": [
          "pharmacy_core",
          "science_chemistry"
        ],
        "focusSummary": "Organic functional groups, % w/v & molarity calculations, dosage forms, absorption/metabolism, and drug quality.",
        "guidance": {
          "skillsToDevelop": [
            "Pharmaceutical concentration & dilution math",
            "Organic functional group recognition",
            "Dosage-form understanding (tablet, emulsion, IV)",
            "Quality & regulatory precision"
          ],
          "suggestedTopics": [
            "% w/v, ppm & dilution calculations",
            "Functional groups (-OH, -COOH, -NH2) & drug solubility",
            "ADME basics (Absorption, Distribution, Metabolism, Excretion)",
            "Routes of drug administration & bioavailability intuition"
          ],
          "practicalActivities": [
            "Compute grams of NaCl needed for 500 mL of 0.9% w/v normal saline",
            "Compare onset speed of IV vs oral tablet routes",
            "Sort 6 common OTC dosage forms by release mechanism"
          ],
          "projectSuggestions": [
            "0.9% Saline & Dilution Calculation Workbook",
            "Routes of Administration & ADME Visual Guide"
          ],
          "careerRelevance": "Careers in pharmaceutical manufacturing, R&D formulation, regulatory affairs, quality control, and pharmacovigilance.",
          "roadmapSteps": [
            "Week 1–2: Master % w/v solutions, pH, and organic groups",
            "Week 3–4: Learn ADME, drug routes, and bioavailability basics",
            "Week 5–6: Study OTC label reading & dosage stability"
          ]
        }
      },
      {
        "id": "pharmd",
        "title": "Pharm.D (Doctor of Pharmacy)",
        "foundationLabel": "Chemistry/BiPC + Clinical Pharmacology & Patient Safety Intro",
        "bankKeys": [
          "pharmacy_core",
          "medical_clinical_core"
        ],
        "focusSummary": "Clinical drug interactions, renal/hepatic dose awareness, antibiotic stewardship, ADME, and patient counseling.",
        "guidance": {
          "skillsToDevelop": [
            "Preventing drug-drug & drug-food interactions",
            "Weight/renal-aware dosage precision",
            "Clear patient medicine counseling",
            "Clinical trial & literature appraisal"
          ],
          "suggestedTopics": [
            "Agonists vs antagonists & receptor concept",
            "First-pass liver metabolism & oral vs sublingual routes",
            "Antibiotic stewardship & completing prescribed courses",
            "Common adverse drug reactions & allergy screening"
          ],
          "practicalActivities": [
            "Explain why grapefruit or antacids can alter absorption of certain drugs",
            "List 4 key points every patient should know before taking an antibiotic",
            "Compare sublingual nitroglycerin vs swallowed tablets"
          ],
          "projectSuggestions": [
            "Drug-Food Interaction & Counseling Pocket Guide",
            "Antibiotic Resistance & Stewardship Awareness Brief"
          ],
          "careerRelevance": "Directly trains clinical pharmacists in hospitals, pharmacovigilance specialists, medical writers, and clinical trial teams.",
          "roadmapSteps": [
            "Week 1–2: Reinforce physiology, pH, and ADME concepts",
            "Week 3–4: Study receptor action, interactions & stewardship",
            "Week 5–6: Draft a patient counseling script"
          ]
        }
      }
    ]
  },
  {
    "id": "allied_health",
    "track": "Degree",
    "categoryTitle": "G. Medical & Health Sciences",
    "title": "Allied Health Sciences (16 Specializations)",
    "shortTag": "Diagnostics, Rehab & Clinical Technologies",
    "description": "Intermediate science/BiPC foundations paired directly with clinical diagnostics, imaging, rehabilitation, or critical care concepts.",
    "specializations": [
      {
        "id": "ahs_mls",
        "title": "Medical Laboratory Sciences (MLS)",
        "foundationLabel": "Biology, Biochemistry, Lab Safety & Microscopy Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_biology_life"
        ],
        "focusSummary": "Sample collection integrity, hematology/biochemistry basics, spectrophotometry, and diagnostic quality control.",
        "guidance": {
          "skillsToDevelop": [
            "Specimen integrity & pre-analytical accuracy",
            "Microscopy & staining discipline",
            "Solution dilution & calibration precision",
            "Biosafety & biomedical waste segregation"
          ],
          "suggestedTopics": [
            "Blood components, anticoagulants (EDTA/heparin) & centrifugation",
            "Beer-Lambert colorimetry intuition",
            "Sterile sample collection & hemolysis prevention",
            "Red/Yellow/Blue/Black biomedical waste bins"
          ],
          "practicalActivities": [
            "Match hospital biomedical waste bin colors to lab items",
            "Calculate serum dilution factors accurately",
            "Explain why shaking a blood tube causes hemolysis errors"
          ],
          "projectSuggestions": [
            "Biomedical Waste Color-Code & Biosafety Poster",
            "Pre-Analytical Lab Error Prevention Checklist"
          ],
          "careerRelevance": "Vital diagnostic backbone across hospital labs, pathology networks, blood banks, and diagnostic R&D.",
          "roadmapSteps": [
            "Week 1–2: Review blood biology, microscopy, and dilutions",
            "Week 3–4: Learn specimen handling, centrifugation & waste rules",
            "Week 5–6: Practice diagnostic reference-range interpretation"
          ]
        }
      },
      {
        "id": "ahs_mlt",
        "title": "Medical Laboratory Technology (B.Sc. MLT)",
        "foundationLabel": "Blood Biology, Microbiology & Analytical Chemistry Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_biology_life"
        ],
        "focusSummary": "CBC parameters, blood grouping (ABO/Rh), Gram stain basics, glucose/lipid tests, and lab safety.",
        "guidance": {
          "skillsToDevelop": [
            "Hematology & blood-grouping accuracy",
            "Pipetting & reagent preparation math",
            "Microbial culture safety",
            "Quality control logging"
          ],
          "suggestedTopics": [
            "ABO & Rh blood group compatibility rules",
            "RBC, WBC, Hemoglobin & Platelet roles",
            "Gram-positive vs Gram-negative cell wall staining",
            "Fasting blood glucose & centrifuge balancing"
          ],
          "practicalActivities": [
            "Determine safe donor/recipient ABO-Rh matches for 6 test cases",
            "Trace why centrifuge tubes must always be balanced oppositely",
            "Compare fasting vs post-prandial blood glucose sampling"
          ],
          "projectSuggestions": [
            "ABO/Rh Compatibility Matrix & Blood Bank Guide",
            "Hematology Normal Ranges Reference Card"
          ],
          "careerRelevance": "High-employability diagnostic career in multi-specialty hospitals, reference pathology labs, and blood centers.",
          "roadmapSteps": [
            "Week 1–2: Master blood groups, blood cells, and molarity",
            "Week 3–4: Study staining, centrifuging, and bio-waste safety",
            "Week 5–6: Practice sample QC & compatibility tables"
          ]
        }
      },
      {
        "id": "ahs_imaging",
        "title": "Medical Imaging Technology",
        "foundationLabel": "Physics (Waves/Radiation/Magnetism) + Human Anatomy Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_physics"
        ],
        "focusSummary": "X-ray/CT/MRI/Ultrasound physical principles, ALARA radiation safety, contrast basics, and anatomical planes.",
        "guidance": {
          "skillsToDevelop": [
            "Understanding radiation vs non-ionizing modalities",
            "Anatomical planes (sagittal, coronal, axial)",
            "ALARA radiation safety discipline",
            "Patient positioning & reassurance"
          ],
          "suggestedTopics": [
            "X-ray absorption by bone vs soft tissue",
            "Ultrasound acoustic waves vs MRI magnetic fields",
            "ALARA: Time, Distance & Shielding safety rules",
            "Sagittal, coronal & transverse body planes"
          ],
          "practicalActivities": [
            "Match bone fracture, pregnancy scan, and brain soft-tissue to X-ray/US/MRI",
            "Apply Inverse-Square Law: doubling distance cuts radiation to 1/4",
            "Label anatomical planes on a simple body diagram"
          ],
          "projectSuggestions": [
            "Imaging Modality Physics & Safety Comparison Chart",
            "Anatomical Planes & Orientation Sketch Guide"
          ],
          "careerRelevance": "Prepares for radiology technologist roles in diagnostic centers, trauma hospitals, and imaging equipment firms.",
          "roadmapSteps": [
            "Week 1–2: Reinforce wave physics, EM spectrum, and anatomy",
            "Week 3–4: Learn X-ray/CT/MRI/Ultrasound differences & ALARA",
            "Week 5–6: Study patient safety screening (metal/MRI, pregnancy/X-ray)"
          ]
        }
      },
      {
        "id": "ahs_radiology",
        "title": "Radiology & Imaging",
        "foundationLabel": "Radiation Physics, Anatomy & Contrast Safety Foundation",
        "bankKeys": [
          "allied_lab_imaging",
          "science_physics"
        ],
        "focusSummary": "Ionizing radiation physics, CT/X-ray imaging clarity, lead shielding, contrast allergy awareness, and anatomy.",
        "guidance": {
          "skillsToDevelop": [
            "Dosimetry & lead-shielding precision",
            "Image artifact & motion recognition",
            "Contrast safety & kidney screening awareness",
            "Calm clinical communication"
          ],
          "suggestedTopics": [
            "X-ray photon energy & tissue attenuation",
            "Lead aprons, dosimeter badges & inverse-square law",
            "MRI ferromagnetic metal projectile hazard",
            "Iodinated contrast hydration & allergy checks"
          ],
          "practicalActivities": [
            "Explain why MRI rooms restrict oxygen tanks & watches strictly",
            "Calculate intensity drop when stepping from 1 m to 3 m distance",
            "Compare plain X-ray vs 3D CT cross-sectional slices"
          ],
          "projectSuggestions": [
            "MRI & X-Ray Room Safety Protocol Checklist",
            "Radiation Inverse-Square Law Visual Sheet"
          ],
          "careerRelevance": "Strong career track in hospital radiology departments, interventional imaging suites, and diagnostic centers.",
          "roadmapSteps": [
            "Week 1–2: Master EM radiation, inverse-square law, and bone/tissue physics",
            "Week 3–4: Learn MRI safety, CT slices & contrast checks",
            "Week 5–6: Review skeletal anatomy landmarks"
          ]
        }
      },
      {
        "id": "ahs_bpt",
        "title": "Physiotherapy (BPT)",
        "foundationLabel": "Human Musculoskeletal Anatomy, Biomechanics & Physics Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Muscles/joints/nerves, lever biomechanics, range of motion, heat/cold/electrotherapy physics, and rehab care.",
        "guidance": {
          "skillsToDevelop": [
            "Joint movement & muscle-group literacy",
            "Biomechanical lever & posture reasoning",
            "Safe mobility & exercise progression",
            "Motivational patient coaching"
          ],
          "suggestedTopics": [
            "Flexion, extension, abduction & joint types (hinge/ball-socket)",
            "Tendons (muscle-bone) vs ligaments (bone-bone)",
            "Acute cold therapy vs chronic heat therapy principles",
            "Torque & posture load on the lumbar spine"
          ],
          "practicalActivities": [
            "Compare spinal load when lifting with bent knees vs bent waist",
            "Classify 6 daily gym/walk movements into flexion/extension/abduction",
            "Explain RICE/PEACE & LOVE early sprain management"
          ],
          "projectSuggestions": [
            "Ergonomic Lifting & Posture Biomechanics Guide",
            "Joint Types & Muscle Pairs Illustrated Sheet"
          ],
          "careerRelevance": "Respected clinical career in orthopedics, sports rehab, neuro-rehabilitation, fitness clinics, and independent practice.",
          "roadmapSteps": [
            "Week 1–2: Review bones, muscles, joints, and levers/torque",
            "Week 3–4: Learn heat/cold/ultrasound modalities & movement planes",
            "Week 5–6: Analyze desk posture & injury-prevention habits"
          ]
        }
      },
      {
        "id": "ahs_bot",
        "title": "Occupational Therapy (BOT)",
        "foundationLabel": "Anatomy, Neurobiology, Ergonomics & Functional Rehab Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "arts_psychology_sociology"
        ],
        "focusSummary": "Activities of daily living (ADLs), fine-motor & sensory recovery, adaptive ergonomics, and neuro-rehab basics.",
        "guidance": {
          "skillsToDevelop": [
            "Functional task analysis (breaking down ADLs)",
            "Adaptive tool & home-safety design",
            "Neuro-motor & sensory empathy",
            "Creative patient-centered planning"
          ],
          "suggestedTopics": [
            "ADLs (dressing, eating, writing) vs IADLs",
            "Fine motor grip patterns & wrist biomechanics",
            "Sensory integration & stroke neuroplasticity intuition",
            "Home fall-prevention modifications for elders"
          ],
          "practicalActivities": [
            "Audit a standard bathroom or kitchen for 4 elderly fall-prevention upgrades",
            "Break down buttoning a shirt into joint & pinch steps",
            "Design a simple grip aid concept for weak hand muscles"
          ],
          "projectSuggestions": [
            "Elderly Home Accessibility & Fall-Prevention Audit",
            "Fine-Motor ADL Breakdown & Adaptive Aid Concept"
          ],
          "careerRelevance": "Growing clinical need in neuro-rehab, pediatric developmental centers, hand therapy, and assistive tech.",
          "roadmapSteps": [
            "Week 1–2: Learn nerve/muscle basics and brain plasticity concepts",
            "Week 3–4: Practice ADL task analysis & ergonomic redesign",
            "Week 5–6: Create a home accessibility checklist"
          ]
        }
      },
      {
        "id": "ahs_optometry",
        "title": "Optometry",
        "foundationLabel": "Intermediate Optics (Lenses/Refraction) + Eye Anatomy Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "science_physics"
        ],
        "focusSummary": "Eye structure (cornea/lens/retina), myopia/hyperopia/astigmatism, diopter lens power, and visual acuity.",
        "guidance": {
          "skillsToDevelop": [
            "Refractive lens power math (P = 1/f)",
            "Eye anatomy & visual pathway clarity",
            "Careful screening precision",
            "Digital eye-strain preventive advice"
          ],
          "suggestedTopics": [
            "Cornea, iris, crystalline lens, retina & optic nerve",
            "Myopia (concave/diverging) vs Hyperopia (convex/converging)",
            "Diopter formula P = 1 / f(meters) & Snellen 6/6 vision",
            "Rods (low light) vs Cones (color) & glaucoma pressure basics"
          ],
          "practicalActivities": [
            "Calculate lens power in diopters for focal lengths of +0.5 m and -0.25 m",
            "Trace why myopia focuses distant light in front of the retina",
            "Explain the 20-20-20 screen rule biologically"
          ],
          "projectSuggestions": [
            "Refractive Errors & Lens Correction Optics Guide",
            "Diopter Power Calculation Practice Set"
          ],
          "careerRelevance": "Leads to clinical optometry, eye hospitals, contact-lens/low-vision specialty clinics, and optical technology.",
          "roadmapSteps": [
            "Week 1–2: Master thin-lens optics, refraction, and eye anatomy",
            "Week 3–4: Learn myopia, hyperopia, astigmatism & diopters",
            "Week 5–6: Study Snellen acuity & vision screening"
          ]
        }
      },
      {
        "id": "ahs_ot_tech",
        "title": "Operation Theatre Technology",
        "foundationLabel": "Human Anatomy, Sterilization, Asepsis & Surgical Prep Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "nursing_care"
        ],
        "focusSummary": "Sterile surgical zones, autoclaving & instrument sterilization, surgical hand scrub, airway/monitor prep, and checklists.",
        "guidance": {
          "skillsToDevelop": [
            "Zero-compromise sterile technique",
            "WHO Surgical Safety Checklist discipline",
            "OT equipment & suction/monitor readiness",
            "Calm teamwork under pressure"
          ],
          "suggestedTopics": [
            "Sterilization (autoclave steam under pressure) vs disinfection",
            "Sterile field boundaries & surgical scrub protocol",
            "Basic surgical instruments & biomedical waste sorting",
            "WHO Sign-In / Time-Out / Sign-Out safety steps"
          ],
          "practicalActivities": [
            "Sequence the 3 phases of the WHO Surgical Safety Checklist",
            "Compare 121°C autoclave steam sterilization vs chemical wiping",
            "Map sterile vs non-sterile zones in an operating room"
          ],
          "projectSuggestions": [
            "WHO Surgical Safety Checklist Walkthrough Card",
            "Autoclave & Sterile Zone Protocol Brief"
          ],
          "careerRelevance": "Essential hospital role inside surgical suites across orthopedics, cardiac, trauma, and laparoscopic centers.",
          "roadmapSteps": [
            "Week 1–2: Review anatomy, microbes, and sterilization science",
            "Week 3–4: Learn OT sterile zones, checklist & waste handling",
            "Week 5–6: Study basic surgical monitoring parameters"
          ]
        }
      },
      {
        "id": "ahs_anaesthesia",
        "title": "Anaesthesia Technology",
        "foundationLabel": "Respiratory/Cardiovascular Physiology, Gas Laws & Monitoring Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "nursing_care"
        ],
        "focusSummary": "Gas cylinders (O2/N2O color codes), pulse oximetry & capnography, airway anatomy, and vital monitoring basics.",
        "guidance": {
          "skillsToDevelop": [
            "Airway & oxygenation vigilance",
            "Gas pressure & Boyle’s/Dalton’s law intuition",
            "Monitor reading (SpO2, ETCO2, ECG, BP)",
            "Pre-op equipment check discipline"
          ],
          "suggestedTopics": [
            "Oxygen vs Nitrous Oxide cylinder safety & pin-index concept",
            "SpO2 pulse oximetry & normal 95–100% range",
            "Local vs regional vs general anaesthesia differences",
            "Larynx, trachea & airway patency basics"
          ],
          "practicalActivities": [
            "Explain how pulse oximeters distinguish oxygenated vs deoxygenated Hb",
            "Contrast spinal/regional anaesthesia with general anaesthesia",
            "Perform a pre-use gas-pressure & suction check sequence"
          ],
          "projectSuggestions": [
            "Anaesthesia Monitor Parameters (SpO2, BP, ETCO2) Guide",
            "Medical Gas Safety & Airway Anatomy Sheet"
          ],
          "careerRelevance": "High-demand critical role supporting anaesthesiologists in operating theatres, trauma units, and ICUs.",
          "roadmapSteps": [
            "Week 1–2: Reinforce respiratory physiology, gas laws, and vitals",
            "Week 3–4: Learn monitor metrics & anaesthesia types",
            "Week 5–6: Review airway anatomy & safety checks"
          ]
        }
      },
      {
        "id": "ahs_dialysis",
        "title": "Dialysis Technology",
        "foundationLabel": "Renal Physiology, Diffusion/Osmosis & Solution Chemistry Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "science_biology_life"
        ],
        "focusSummary": "Nephron filtration vs artificial dialyzer, diffusion/ultrafiltration, water purity (RO), electrolytes, and vascular access care.",
        "guidance": {
          "skillsToDevelop": [
            "Understanding diffusion & osmotic gradients",
            "Fluid removal & blood-pressure monitoring",
            "Sterile RO water & infection control",
            "Empathetic chronic-care support"
          ],
          "suggestedTopics": [
            "Kidney glomerulus & nephron waste clearance (urea/creatinine)",
            "Hemodialysis semipermeable membrane diffusion",
            "Ultrafiltration pressure & fluid overload prevention",
            "Potassium/sodium electrolyte balance & fistula care"
          ],
          "practicalActivities": [
            "Trace how urea diffuses from blood across a semipermeable membrane into dialysate",
            "Explain why dialysate potassium & sodium must match target ranges",
            "List hygiene & BP-protection rules for an AV fistula arm"
          ],
          "projectSuggestions": [
            "Kidney Nephron vs Hemodialysis Membrane Diagram",
            "Dialysis Fluid Balance & Electrolyte Safety Sheet"
          ],
          "careerRelevance": "Crucial clinical technology specialization in nephrology centers, hospital dialysis units, and home-dialysis services.",
          "roadmapSteps": [
            "Week 1–2: Review osmosis, diffusion, and kidney physiology",
            "Week 3–4: Study dialyzer mechanics, RO water & electrolytes",
            "Week 5–6: Practice fluid-weight & vitals monitoring cases"
          ]
        }
      },
      {
        "id": "ahs_respiratory",
        "title": "Respiratory Therapy",
        "foundationLabel": "Lung Mechanics, Gas Exchange, Acid-Base & Physics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "medical_clinical_core"
        ],
        "focusSummary": "Alveolar gas exchange, lung volumes, Boyle’s law in breathing, oxygen delivery devices, and blood pH/CO2 balance.",
        "guidance": {
          "skillsToDevelop": [
            "Connecting CO2 levels to blood pH",
            "Oxygen flow & inhalation device mastery",
            "Airway clearance & breathing physics",
            "Calm ICU emergency readiness"
          ],
          "suggestedTopics": [
            "Diaphragm contraction & Boyle’s law (P1V1 = P2V2)",
            "Alveolar O2/CO2 diffusion & hemoglobin saturation",
            "Hypercapnia (high CO2) lowering blood pH (acidosis)",
            "Nasal cannula vs non-rebreather mask vs nebulizer"
          ],
          "practicalActivities": [
            "Explain using Boyle’s law how diaphragm descent draws air into lungs",
            "Trace how slow breathing raises CO2 and lowers blood pH",
            "Compare FiO2 delivery across nasal cannula and face masks"
          ],
          "projectSuggestions": [
            "Mechanics of Breathing & Boyle’s Law Diagram",
            "CO2-Bicarbonate Blood pH Buffer Flow Note"
          ],
          "careerRelevance": "Vital ICU, emergency, pulmonary rehab, and sleep-lab allied health specialty.",
          "roadmapSteps": [
            "Week 1–2: Master respiratory anatomy, gas laws, and pH",
            "Week 3–4: Learn lung volumes, SpO2 & oxygen therapy basics",
            "Week 5–6: Analyze acid-base & ventilation scenarios"
          ]
        }
      },
      {
        "id": "ahs_cardiac",
        "title": "Cardiac Care Technology",
        "foundationLabel": "Heart Anatomy, Electrophysiology & Hemodynamics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "medical_clinical_core"
        ],
        "focusSummary": "4 heart chambers & valves, SA/AV node conduction, 12-lead ECG basics (P-QRS-T), blood pressure, and cath-lab prep.",
        "guidance": {
          "skillsToDevelop": [
            "Cardiac electrical & mechanical sequence mastery",
            "ECG waveform recognition (P, QRS, T)",
            "Sterile cath-lab & emergency readiness",
            "Precision hemodynamic logging"
          ],
          "suggestedTopics": [
            "Blood flow path through valves (tricuspid, mitral, aortic, pulmonary)",
            "SA node pacemaker -> AV node -> Purkinje conduction",
            "ECG P-wave (atrial), QRS (ventricular), T-wave (recovery)",
            "Systolic vs diastolic blood pressure & cardiac output (HR × SV)"
          ],
          "practicalActivities": [
            "Calculate cardiac output if HR = 75 bpm and stroke volume = 70 mL",
            "Label P, QRS, and T waves on a clean normal sinus ECG strip",
            "Trace deoxygenated vs oxygenated blood through all 4 chambers"
          ],
          "projectSuggestions": [
            "Heart Conduction & ECG Wave Correlation Guide",
            "Cardiac Output & Blood Pressure Practice Sheet"
          ],
          "careerRelevance": "High-demand hospital role in ECG/echo labs, CCUs, cardiac catheterization suites, and pacemaker clinics.",
          "roadmapSteps": [
            "Week 1–2: Master heart chambers, valves, and blood flow",
            "Week 3–4: Learn SA/AV conduction, ECG waves, and BP math",
            "Week 5–6: Practice basic echo/ECG readiness scenarios"
          ]
        }
      },
      {
        "id": "ahs_emergency",
        "title": "Emergency & Trauma Care",
        "foundationLabel": "Human Physiology, First Aid, ABCDE Triage & Shock Basics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "nursing_care"
        ],
        "focusSummary": "ABCDE primary survey (Airway-Breathing-Circulation-Disability-Exposure), triage priority, bleeding control, and CPR.",
        "guidance": {
          "skillsToDevelop": [
            "Rapid ABCDE triage prioritization",
            "Bleeding control & spine immobilization safety",
            "Early shock recognition (HR up, BP down)",
            "Decisive, calm team communication"
          ],
          "suggestedTopics": [
            "ABCDE primary trauma assessment order",
            "Triage color priorities (Red/Yellow/Green/Black)",
            "CPR compression depth/rate & AED awareness",
            "Hypovolemic shock signs & direct-pressure bleeding control"
          ],
          "practicalActivities": [
            "Order the ABCDE steps for an unconscious road-accident casualty",
            "Compare Red vs Yellow triage categories for 4 mock patients",
            "Recall adult CPR chest compression rate (100–120/min)"
          ],
          "projectSuggestions": [
            "ABCDE Emergency Triage Quick-Reference Card",
            "First-Aid Bleeding Control & CPR Sequence Poster"
          ],
          "careerRelevance": "Prepares for emergency departments, ambulance/EMS paramedic teams, disaster response, and trauma centers.",
          "roadmapSteps": [
            "Week 1–2: Reinforce cardiopulmonary physiology & vital signs",
            "Week 3–4: Master ABCDE sequence, triage colors & shock signs",
            "Week 5–6: Walk through 5 simulated trauma scenarios"
          ]
        }
      },
      {
        "id": "ahs_nutrition",
        "title": "Nutrition & Dietetics",
        "foundationLabel": "Biochemistry (Macros/Micros), Digestion & Metabolism Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "science_biology_life"
        ],
        "focusSummary": "Carbs/proteins/fats kcal math, vitamins & deficiency disorders, BMI vs body composition, and therapeutic diets.",
        "guidance": {
          "skillsToDevelop": [
            "Macronutrient & caloric calculation accuracy",
            "Evidence-based myth busting",
            "Cultural & affordable meal planning",
            "Empathetic diet counseling"
          ],
          "suggestedTopics": [
            "4-4-9 kcal/g rule for carbs, protein & fat",
            "Fat-soluble (A,D,E,K) vs water-soluble (B,C) vitamins",
            "Glycemic index intuition & dietary fiber",
            "Iron/calcium/protein needs across age groups"
          ],
          "practicalActivities": [
            "Calculate total kcal & % protein from a meal nutrition label",
            "Match Vitamins A, C, D, B12 & Iron to deficiency signs & Indian food sources",
            "Build a balanced Rs. 80/day hostel meal plan"
          ],
          "projectSuggestions": [
            "Budget-Friendly Balanced Indian Hostel Meal Plan",
            "Vitamin Deficiency & Food Source Reference Matrix"
          ],
          "careerRelevance": "Careers as hospital clinical dietitian, sports nutritionist, public health nutritionist, and wellness consultant.",
          "roadmapSteps": [
            "Week 1–2: Master digestive physiology and macro/micro biochemistry",
            "Week 3–4: Practice kcal math, GI concepts & deficiency mapping",
            "Week 5–6: Design a clinical or sports sample meal plan"
          ]
        }
      },
      {
        "id": "ahs_audiology",
        "title": "Audiology & Speech-Language Pathology",
        "foundationLabel": "Physics of Sound (dB/Hz) + Ear/Vocal Anatomy & Neuro Basics Foundation",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "science_physics"
        ],
        "focusSummary": "Sound frequency (Hz) & decibel loudness, outer/middle/inner ear mechanics, speech articulation, and hearing protection.",
        "guidance": {
          "skillsToDevelop": [
            "Acoustic physics (Hz & dB) clarity",
            "Ear & vocal-tract anatomical precision",
            "Patient-friendly speech/hearing screening",
            "Patience & developmental empathy"
          ],
          "suggestedTopics": [
            "Outer ear, tympanic membrane, ossicles & cochlea hair cells",
            "Frequency (pitch in Hz) vs Amplitude (loudness in dB)",
            "Conductive vs sensorineural hearing loss basics",
            "Larynx, tongue & palate roles in speech articulation"
          ],
          "practicalActivities": [
            "Trace sound conversion: air wave -> mechanical ossicles -> fluid -> nerve signal",
            "Compare safe 60 dB conversation vs damaging >85 dB headphone exposure",
            "Distinguish conductive (earwax/middle ear) vs sensorineural issues"
          ],
          "projectSuggestions": [
            "Ear Sound-Transduction Pathway Illustrated Guide",
            "Safe Decibel & Headphone Hearing Protection Brief"
          ],
          "careerRelevance": "High-demand clinical field in ENT clinics, pediatric speech centers, cochlear-implant programs, and hearing-aid tech.",
          "roadmapSteps": [
            "Week 1–2: Review wave frequency/decibels and ear anatomy",
            "Week 3–4: Learn conductive vs sensorineural hearing & speech organs",
            "Week 5–6: Create a campus hearing-conservation guide"
          ]
        }
      },
      {
        "id": "ahs_informatics",
        "title": "Health Informatics",
        "foundationLabel": "Healthcare Basics + Computing, Data Security & Analytics Foundation",
        "bankKeys": [
          "allied_critical_nutrition_informatics",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "Electronic Health Records (EHR), clinical coding intuition, patient data privacy, telehealth, and hospital analytics.",
        "guidance": {
          "skillsToDevelop": [
            "Structuring messy clinical data cleanly",
            "Healthcare data privacy & ethics",
            "Bridge communication between doctors & IT teams",
            "Hospital KPI analysis"
          ],
          "suggestedTopics": [
            "EHR vs paper medical charts & interoperability",
            "Patient privacy, consent & anonymized analytics",
            "Basic SQL/table thinking for lab & pharmacy records",
            "Telemedicine & ABDM digital health ecosystem basics"
          ],
          "practicalActivities": [
            "Design a structured table for a patient visit (ID, vitals, diagnosis, Rx)",
            "List 5 privacy risks when sharing unmasked patient spreadsheets",
            "Compute average outpatient wait time from a sample clinic log"
          ],
          "projectSuggestions": [
            "Clean Clinic Visit EHR Table Schema & Privacy Rules",
            "Hospital Wait-Time Analytics Mini-Workbook"
          ],
          "careerRelevance": "Emerging career intersection across digital health startups, hospital IT, ABDM health systems, and clinical data analytics.",
          "roadmapSteps": [
            "Week 1–2: Reinforce database table logic & basic clinical terms",
            "Week 3–4: Study EHR workflows, privacy & telehealth basics",
            "Week 5–6: Analyze a de-identified sample clinic dataset"
          ]
        }
      }
    ]
  },
  {
    "id": "life_sciences",
    "track": "Degree",
    "categoryTitle": "G. Medical & Health Sciences",
    "title": "Life Sciences (Applied Health & Bio Tracks)",
    "shortTag": "Molecular & Cellular Health Sciences",
    "description": "Strong BiPC/biology & chemistry foundation connected to laboratory biotechnology, genomics, and biomedical research.",
    "specializations": [
      {
        "id": "ls_biotech",
        "title": "Biotechnology (Life Sciences)",
        "foundationLabel": "Biology, DNA/Protein Basics & Lab Calculations Foundation",
        "bankKeys": [
          "science_biology_life",
          "btech_biotech_biomed_food_agri"
        ],
        "focusSummary": "DNA cloning logic, enzymes, microbial culture, diagnostics (PCR/ELISA intuition), and biopharma basics.",
        "guidance": {
          "skillsToDevelop": [
            "Molecular pathway comprehension",
            "Micropipette & dilution math accuracy",
            "Sterile culture habits",
            "Scientific literature curiosity"
          ],
          "suggestedTopics": [
            "DNA replication & PCR amplification intuition",
            "Enzymes & protein folding sensitivity",
            "Antibody-antigen binding in ELISA tests",
            "Fermentation & vaccine production basics"
          ],
          "practicalActivities": [
            "Explain why Taq polymerase survives 95°C PCR heating steps",
            "Trace how an ELISA color change detects an antigen",
            "Solve serial dilution problems cleanly"
          ],
          "projectSuggestions": [
            "How PCR & ELISA Diagnostics Work Visual Guide",
            "Lab Dilution & Buffer Calculation Sheet"
          ],
          "careerRelevance": "Prepares for diagnostics R&D, biopharma manufacturing, genomics labs, and M.Sc./Ph.D. research.",
          "roadmapSteps": [
            "Week 1–2: Review DNA/RNA, enzymes, and molarity dilutions",
            "Week 3–4: Study PCR, ELISA, and microbial growth",
            "Week 5–6: Summarize one modern biotech diagnostic tool"
          ]
        }
      },
      {
        "id": "ls_microbiology",
        "title": "Microbiology (Life Sciences)",
        "foundationLabel": "Cell Biology, Pathogens & Immunity Foundation",
        "bankKeys": [
          "science_biology_life",
          "allied_lab_imaging"
        ],
        "focusSummary": "Microbial taxonomy, culture media, antimicrobial resistance, immunology, and clinical/food microbiology.",
        "guidance": {
          "skillsToDevelop": [
            "Aseptic culture handling",
            "Distinguishing bacterial/viral/fungal infections",
            "Antibiotic susceptibility reasoning",
            "Biosafety discipline"
          ],
          "suggestedTopics": [
            "Gram stain & bacterial morphology",
            "Innate vs adaptive immune cells",
            "Why misuse drives antibiotic resistance",
            "Sterilization & selective culture media"
          ],
          "practicalActivities": [
            "Compare selective vs differential media using everyday examples",
            "Trace how antibiotic-resistant strains outcompete sensitive bacteria",
            "Review biosafety levels 1 to 3"
          ],
          "projectSuggestions": [
            "Antimicrobial Resistance Evolutionary Comic/Flow",
            "Biosafety & Sterilization Reference Matrix"
          ],
          "careerRelevance": "Supports infectious disease labs, clinical pathology, food/water testing, and pharma microbiology QC.",
          "roadmapSteps": [
            "Week 1–2: Reinforce microbial structure & immune cells",
            "Week 3–4: Learn culture media, staining, and resistance",
            "Week 5–6: Document a clinical microbiology case"
          ]
        }
      },
      {
        "id": "ls_biochemistry",
        "title": "Biochemistry (Life Sciences)",
        "foundationLabel": "Organic Chemistry, Buffers & Metabolism Foundation",
        "bankKeys": [
          "science_chemistry",
          "science_biology_life"
        ],
        "focusSummary": "Amino acids/proteins, enzyme kinetics, glycolysis/ATP metabolism, acid-base buffers, and clinical enzymes.",
        "guidance": {
          "skillsToDevelop": [
            "Biochemical pathway logic",
            "Buffer & pH calculation fluency",
            "Enzyme activity analysis",
            "Analytical spectroscopy intuition"
          ],
          "suggestedTopics": [
            "Proteins, enzymes, carbs & lipids",
            "Glycolysis, Krebs cycle & ATP yield intuition",
            "Henderson-Hasselbalch / buffer stability intuition",
            "Spectrophotometry absorbance & concentration"
          ],
          "practicalActivities": [
            "Trace carbon flow from glucose to pyruvate and ATP",
            "Predict what happens to enzyme rate as substrate increases to saturation",
            "Solve pH and buffer ratio concept questions"
          ],
          "projectSuggestions": [
            "Cellular Respiration ATP Energy Map",
            "Enzyme Saturation & Inhibitor Types Visual Brief"
          ],
          "careerRelevance": "Prepares for clinical biochemistry, pharma drug discovery, metabolic research, and toxicology labs.",
          "roadmapSteps": [
            "Week 1–2: Review pH, buffers, and biomolecule bonds",
            "Week 3–4: Study enzyme kinetics & metabolic pathways",
            "Week 5–6: Practice absorbance/concentration problems"
          ]
        }
      },
      {
        "id": "ls_genetics",
        "title": "Genetics (Life Sciences)",
        "foundationLabel": "Inheritance, Chromosomes, Probability & Molecular DNA Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_maths_stats"
        ],
        "focusSummary": "Mendelian & non-Mendelian inheritance, pedigree probability, chromosomal disorders, and gene regulation.",
        "guidance": {
          "skillsToDevelop": [
            "Genetic probability & Chi-square intuition",
            "Pedigree analysis precision",
            "Sequence reading (DNA -> mRNA -> codon)",
            "Bioethics sensitivity"
          ],
          "suggestedTopics": [
            "Mitosis, meiosis & crossing over",
            "Autosomal vs X-linked pedigree clues",
            "Point mutations (missense, nonsense, frameshift)",
            "Epigenetics & gene expression intuition"
          ],
          "practicalActivities": [
            "Transcribe and translate a 15-base DNA sequence step-by-step",
            "Contrast deletion frameshift vs silent point mutation",
            "Compute carrier probabilities from a 3-generation pedigree"
          ],
          "projectSuggestions": [
            "DNA-to-Protein Translation & Mutation Solved Set",
            "3-Generation Pedigree Deduction Workbook"
          ],
          "careerRelevance": "Leads to clinical cytogenetics, genomics counseling, agricultural breeding, and bioinformatics.",
          "roadmapSteps": [
            "Week 1–2: Master meiosis, Punnett probability, and DNA base rules",
            "Week 3–4: Practice pedigrees and mutation effects",
            "Week 5–6: Analyze a genetic counseling scenario"
          ]
        }
      },
      {
        "id": "ls_biomedical",
        "title": "Biomedical Science (Life Sciences)",
        "foundationLabel": "Pathophysiology, Diagnostics & Immunology Foundation",
        "bankKeys": [
          "medical_clinical_core",
          "allied_lab_imaging"
        ],
        "focusSummary": "Organ pathophysiology, immune disorders, blood diagnostics, infectious mechanisms, and translational research.",
        "guidance": {
          "skillsToDevelop": [
            "Linking cellular pathology to clinical symptoms",
            "Diagnostic assay reasoning",
            "Scientific critique of health claims",
            "Biosafety accuracy"
          ],
          "suggestedTopics": [
            "Inflammation, fever & immune response",
            "Autoimmune vs immunodeficiency concepts",
            "Biomarkers (troponin, HbA1c, CRP) intuition",
            "Clinical trial phases I–III basics"
          ],
          "practicalActivities": [
            "Contrast blood glucose (today) vs HbA1c (3-month average) monitoring",
            "Trace why troponin rises in blood after heart muscle injury",
            "Outline difference between Phase I safety and Phase III efficacy trials"
          ],
          "projectSuggestions": [
            "Clinical Biomarkers & Tissue Injury Matrix",
            "How Clinical Trials Validate a New Drug Flow"
          ],
          "careerRelevance": "Prepares for biomedical R&D, clinical research coordinator roles, pathology labs, and postgraduate medicine/M.Sc.",
          "roadmapSteps": [
            "Week 1–2: Review cell injury, immunity, and blood markers",
            "Week 3–4: Study diagnostic biomarkers & clinical trial phases",
            "Week 5–6: Summarize one disease-biomarker link"
          ]
        }
      },
      {
        "id": "ls_zoology",
        "title": "Zoology (Life Sciences)",
        "foundationLabel": "Comparative Physiology, Parasitology & Ecology Foundation",
        "bankKeys": [
          "science_biology_life"
        ],
        "focusSummary": "Animal physiology, vector-borne disease biology, evolution, developmental biology, and ecosystem conservation.",
        "guidance": {
          "skillsToDevelop": [
            "Comparative physiological reasoning",
            "Vector & parasite life-cycle mapping",
            "Field biodiversity logging",
            "Microscopy & specimen care"
          ],
          "suggestedTopics": [
            "Vertebrate vs invertebrate organ adaptations",
            "Vector-borne life cycles (mosquito/Plasmodium/dengue)",
            "Endocrine hormones & metamorphosis",
            "Biodiversity conservation strategies"
          ],
          "practicalActivities": [
            "Map the Anopheles vs Aedes mosquito traits and disease prevention",
            "Compare endocrine metamorphosis regulation in amphibians/insects",
            "Conduct a neighborhood habitat micro-survey"
          ],
          "projectSuggestions": [
            "Vector-Borne Disease Prevention & Biology Poster",
            "Comparative Animal Adaptation Field Notebook"
          ],
          "careerRelevance": "Careers in wildlife & conservation, vector-control public health, entomology, aquaculture, and academia.",
          "roadmapSteps": [
            "Week 1–2: Review animal phyla, physiology, and evolution",
            "Week 3–4: Study vector life cycles & endocrine regulation",
            "Week 5–6: Complete a local ecosystem report"
          ]
        }
      },
      {
        "id": "ls_env_science",
        "title": "Environmental Science (Life Sciences)",
        "foundationLabel": "Ecology, Environmental Health & Toxicology Foundation",
        "bankKeys": [
          "science_biology_life",
          "science_chemistry"
        ],
        "focusSummary": "Environmental toxicology, bioaccumulation, vector/waterborne health links, climate impacts, and remediation.",
        "guidance": {
          "skillsToDevelop": [
            "Environmental risk & exposure thinking",
            "Water/soil pollutant testing intuition",
            "Ecosystem interdependence analysis",
            "Community health advocacy"
          ],
          "suggestedTopics": [
            "Bioaccumulation & biomagnification in food chains",
            "Waterborne pathogens vs chemical heavy-metal toxins",
            "Bioremediation using microbes/plants",
            "Urban heat island & biodiversity loss"
          ],
          "practicalActivities": [
            "Trace how mercury or microplastics magnify across 4 trophic levels",
            "Compare biological sewage treatment vs chemical chlorination",
            "Audit local drinking-water storage hygiene"
          ],
          "projectSuggestions": [
            "Trophic Biomagnification Visual Case Study",
            "Microbial Bioremediation Solutions Brief"
          ],
          "careerRelevance": "Bridges life sciences with environmental health, toxicology, ESG compliance, and public health.",
          "roadmapSteps": [
            "Week 1–2: Review food webs, water chemistry, and microbes",
            "Week 3–4: Study biomagnification & bioremediation",
            "Week 5–6: Draft a local water/environment health brief"
          ]
        }
      }
    ]
  },
  {
    "id": "diploma_eng_tech",
    "track": "Diploma",
    "categoryTitle": "H. Diploma Courses",
    "title": "Polytechnic & Technical Diplomas",
    "shortTag": "Practical Engineering & Tech Foundations",
    "description": "Accessible Class 10 / school-level science & math combined with practical, hands-on technical concepts (does not assume specialized Intermediate streams).",
    "specializations": [
      {
        "id": "dip_comp_engg",
        "title": "Diploma in Computer Engineering",
        "foundationLabel": "School Maths + Practical Hardware, Binary & Coding Logic",
        "bankKeys": [
          "diploma_computing_ai"
        ],
        "focusSummary": "PC hardware components, binary basics, simple flowcharts, logic gates, and practical troubleshooting.",
        "guidance": {
          "skillsToDevelop": [
            "PC hardware & OS troubleshooting",
            "Logical step-by-step flowcharts",
            "Basic networking cable/IP literacy",
            "Hands-on lab discipline"
          ],
          "suggestedTopics": [
            "RAM vs SSD/HDD storage roles",
            "Binary basics & everyday logic gates",
            "If-else & loop flowchart tracing",
            "IP address, router & LAN basics"
          ],
          "practicalActivities": [
            "Trace a computer boot failure checklist (power -> display -> OS)",
            "Draw a flowchart to check pass/fail grades for 5 subjects",
            "Identify input, output, and processing devices around you"
          ],
          "projectSuggestions": [
            "PC Hardware Components & Boot Checklist Guide",
            "Simple Grade & Attendance Flowchart Workbook"
          ],
          "careerRelevance": "Prepares for junior IT technician, network support, software assistant, and lateral-entry B.Tech CSE.",
          "roadmapSteps": [
            "Week 1–2: Learn hardware components, binary, and flowcharts",
            "Week 3–4: Practice basic scripting logic & LAN setup concepts",
            "Week 5–6: Document a PC troubleshooting guide"
          ]
        }
      },
      {
        "id": "dip_cs",
        "title": "Diploma in Computer Science",
        "foundationLabel": "School Logic + Programming Basics & Web/Database Intro",
        "bankKeys": [
          "diploma_computing_ai",
          "bca_computing"
        ],
        "focusSummary": "Variables, loops, simple HTML pages, spreadsheet/table data, and structured problem solving.",
        "guidance": {
          "skillsToDevelop": [
            "Writing simple programs without syntax fear",
            "Building clean HTML/CSS layouts",
            "Table data organization",
            "Testing inputs for mistakes"
          ],
          "suggestedTopics": [
            "Variables, conditions & loops in simple steps",
            "HTML tags & CSS styling basics",
            "File formats (.txt, .csv, .json, .html)",
            "Safe passwords & basic cyber hygiene"
          ],
          "practicalActivities": [
            "Build a 1-page personal resume in HTML & CSS",
            "Trace 5 short loop outputs by hand",
            "Organize 10 student records in a clean table"
          ],
          "projectSuggestions": [
            "Clean HTML/CSS Personal Bio Page",
            "Number-Guessing Flowchart & Pseudocode"
          ],
          "careerRelevance": "Leads to junior web/software developer roles, IT support, and B.Tech/BCA lateral entry.",
          "roadmapSteps": [
            "Week 1–2: Practice flowcharts, variables, and conditions",
            "Week 3–4: Learn HTML/CSS + beginner Python/C",
            "Week 5–6: Create a simple portfolio webpage"
          ]
        }
      },
      {
        "id": "dip_it",
        "title": "Diploma in Information Technology (IT)",
        "foundationLabel": "School Maths + Web, Networking & Database Support Intro",
        "bankKeys": [
          "diploma_computing_ai",
          "bca_computing"
        ],
        "focusSummary": "Internet & Wi-Fi fundamentals, web basics, spreadsheet/DB records, and everyday IT user support.",
        "guidance": {
          "skillsToDevelop": [
            "Diagnosing Wi-Fi/browser connection issues",
            "Managing spreadsheets & structured records",
            "Basic web page editing",
            "Clear user support communication"
          ],
          "suggestedTopics": [
            "Client, server, Wi-Fi router & DNS in simple terms",
            "HTTPS padlock & phishing safety",
            "Rows, columns & unique IDs in data tables",
            "Cloud backup vs local storage"
          ],
          "practicalActivities": [
            "Test and document how to verify whether an issue is Wi-Fi or DNS",
            "Create a clean 3-column contact directory table",
            "Spot 3 signs of a fake login webpage"
          ],
          "projectSuggestions": [
            "Home/Office Wi-Fi Troubleshooting Flowchart",
            "Small Shop Digital Record & Backup Guide"
          ],
          "careerRelevance": "Supports IT helpdesk, junior sysadmin, web maintenance, and lateral-entry B.Tech IT.",
          "roadmapSteps": [
            "Week 1–2: Master networking terms & cyber hygiene",
            "Week 3–4: Practice data tables & HTML basics",
            "Week 5–6: Build a small support checklist"
          ]
        }
      },
      {
        "id": "dip_ai",
        "title": "Diploma in Artificial Intelligence",
        "foundationLabel": "School Maths/Percentages + Practical AI & Data Literacy",
        "bankKeys": [
          "diploma_computing_ai",
          "bca_ai_cyber_cloud"
        ],
        "focusSummary": "How AI learns from labeled examples, data quality importance, basic Python/logic, and everyday AI tool safety.",
        "guidance": {
          "skillsToDevelop": [
            "Checking data quality before training",
            "Step-by-step Python/logic fluency",
            "Testing AI outputs critically",
            "Data privacy awareness"
          ],
          "suggestedTopics": [
            "Rule-based software vs Machine Learning from examples",
            "Labeled images/text & why messy data fails",
            "Accuracy percentages & false alarms",
            "AI bias, hallucinations & human verification"
          ],
          "practicalActivities": [
            "Label 20 sample items cleanly into 3 categories without ambiguity",
            "Test how missing or wrong labels hurt simple rules",
            "Keep a log checking 5 AI-generated facts against reliable sources"
          ],
          "projectSuggestions": [
            "Clean Image/Text Labeling Rulebook Mini-Project",
            "AI Fact-Check & Error Log"
          ],
          "careerRelevance": "Prepares for data-operations, AI-assisted QA, junior automation support, and B.Tech AI lateral entry.",
          "roadmapSteps": [
            "Week 1–2: Reinforce percentages, averages, and Python basics",
            "Week 3–4: Learn data labeling, ML workflow, and verification",
            "Week 5–6: Build a small labeled dataset & accuracy check"
          ]
        }
      },
      {
        "id": "dip_electronics",
        "title": "Diploma in Electronics Engineering",
        "foundationLabel": "School Electricity + Resistors, LEDs, Multimeter & Digital Gates",
        "bankKeys": [
          "diploma_ece_eee",
          "btech_ece_electronics"
        ],
        "focusSummary": "Series/parallel resistors, Ohm’s law, multimeter measurement, LED/diode polarity, and basic logic gates.",
        "guidance": {
          "skillsToDevelop": [
            "Multimeter voltage/continuity testing",
            "Resistor color-code & Ohm’s law math",
            "Safe low-voltage breadboard wiring",
            "Reading simple circuit schematics"
          ],
          "suggestedTopics": [
            "Voltage (V), Current (A) & Resistance (Ω) intuition",
            "Series vs parallel bulb/resistor behavior",
            "Diode/LED anode-cathode polarity",
            "AND, OR & NOT gate truth tables"
          ],
          "practicalActivities": [
            "Calculate current in a 9V circuit with a 450 Ω resistor",
            "Compare what happens when one bulb fuses in series vs parallel",
            "Memorize basic LED polarity cues (long leg vs flat edge)"
          ],
          "projectSuggestions": [
            "Series vs Parallel Wiring & Safety Chart",
            "Ohm’s Law & LED Resistor Practice Sheet"
          ],
          "careerRelevance": "Leads to electronics service technician, PCB assembly/testing, IoT hardware support, and B.Tech ECE lateral entry.",
          "roadmapSteps": [
            "Week 1–2: Master Ohm’s law, series/parallel, and unit prefixes (mA, kΩ)",
            "Week 3–4: Learn diodes, LEDs, and logic gate tables",
            "Week 5–6: Draw and label a basic power-supply schematic"
          ]
        }
      },
      {
        "id": "dip_electrical",
        "title": "Diploma in Electrical Engineering",
        "foundationLabel": "School Physics + House Wiring, Safety, Transformers & Power Math",
        "bankKeys": [
          "diploma_ece_eee",
          "btech_ee_eee"
        ],
        "focusSummary": "Ohms/Watts/kWh units, earthing & MCB/fuse protection, AC/DC difference, and step-up/step-down transformers.",
        "guidance": {
          "skillsToDevelop": [
            "Electrical safety, earthing & lockout habits",
            "Power, current & energy bill calculation",
            "Reading single-line home wiring diagrams",
            "Practical motor/transformer basics"
          ],
          "suggestedTopics": [
            "Watts (P = V×I), Amps & Kilowatt-hours (units)",
            "Earthing, fuse vs MCB & shock prevention",
            "AC mains (50 Hz in India) vs DC battery power",
            "Step-up & step-down transformer purpose"
          ],
          "practicalActivities": [
            "Compute daily electricity units consumed by a 1000W iron run for 2 hours",
            "Identify why switches are connected on the live/phase wire, not neutral",
            "Compare MCB trip speed vs rewirable fuse wire"
          ],
          "projectSuggestions": [
            "Safe Home Distribution Board & MCB Diagram",
            "Appliance Wattage & Monthly Unit Estimator"
          ],
          "careerRelevance": "Direct entry into electrical maintenance, substation operation, solar installation, industrial wiring, and B.Tech EEE.",
          "roadmapSteps": [
            "Week 1–2: Master P=VI, kWh units, and phase/neutral/earth roles",
            "Week 3–4: Study MCB/earthing safety and transformers",
            "Week 5–6: Audit wattage & fuse ratings for a home room"
          ]
        }
      },
      {
        "id": "dip_mechanical",
        "title": "Diploma in Mechanical Engineering",
        "foundationLabel": "School Science/Mensuration + Tools, Gears, Friction & Materials",
        "bankKeys": [
          "diploma_mech_auto_robotics",
          "btech_mechanical_auto"
        ],
        "focusSummary": "Measurement (Vernier/area/volume), levers & gears, friction & lubrication, heat transfer, and metal properties.",
        "guidance": {
          "skillsToDevelop": [
            "Precision measurement & engineering drawing reading",
            "Gear/pulley speed & torque intuition",
            "Workshop safety (PPE, guards, posture)",
            "Maintenance & lubrication mindset"
          ],
          "suggestedTopics": [
            "Simple machines: levers, pulleys & gear ratios",
            "Why lubrication reduces friction & wear",
            "Ductility, hardness & corrosion of metals",
            "Conduction, convection & radiation heat transfer"
          ],
          "practicalActivities": [
            "Calculate gear speed ratio when a 10-tooth gear drives a 30-tooth gear",
            "Find volume & weight of a cylindrical steel shaft using πr²h",
            "List 5 workshop PPE rules around rotating machines"
          ],
          "projectSuggestions": [
            "Workshop Precision Tools & PPE Safety Manual",
            "Gear Ratio & Pulley Speed Calculation Sheet"
          ],
          "careerRelevance": "Strong employability in CNC/manufacturing, plant maintenance, CAD drafting, automotive assembly, and B.Tech Mech.",
          "roadmapSteps": [
            "Week 1–2: Strengthen area/volume math, units, and simple machines",
            "Week 3–4: Learn gears, friction, materials & workshop safety",
            "Week 5–6: Sketch orthographic views of a simple bracket"
          ]
        }
      },
      {
        "id": "dip_civil",
        "title": "Diploma in Civil Engineering",
        "foundationLabel": "School Geometry/Mensuration + Concrete, Bricks, Levels & Surveying",
        "bankKeys": [
          "diploma_civil_chem",
          "btech_civil_env_mining"
        ],
        "focusSummary": "Area/volume estimation, cement-sand-aggregate ratios, water curing, spirit-level/plumb lines, and foundation loads.",
        "guidance": {
          "skillsToDevelop": [
            "Accurate area, volume & material estimation",
            "Site quality checks (curing, plumb, level)",
            "Reading floor plans & scale conversions",
            "Site safety helmet/scaffolding discipline"
          ],
          "suggestedTopics": [
            "Room area, brick wall volume & unit conversion (m to ft)",
            "Why water curing strengthens cement concrete",
            "Compressive strength vs tension steel bars",
            "Spirit level (horizontal) vs plumb bob (vertical)"
          ],
          "practicalActivities": [
            "Estimate how many 1 m² floor tiles cover a 4 m × 3.5 m room plus 10% extra",
            "Explain why concrete cracks if it dries too quickly without curing",
            "Check verticality ideas using a simple string plumb bob"
          ],
          "projectSuggestions": [
            "Room Flooring & Plaster Material Estimator Sheet",
            "Site Quality & Concrete Curing Checklist"
          ],
          "careerRelevance": "Prepares for site supervisor, quantity estimator, CAD drafter, public-works technician, and B.Tech Civil.",
          "roadmapSteps": [
            "Week 1–2: Master area/volume/scale conversions",
            "Week 3–4: Learn concrete curing, steel rebar & levelling tools",
            "Week 5–6: Estimate materials for a small room layout"
          ]
        }
      },
      {
        "id": "dip_chemical",
        "title": "Diploma in Chemical Engineering",
        "foundationLabel": "School Chemistry + Solutions, pH, Distillation & Plant Safety",
        "bankKeys": [
          "diploma_civil_chem",
          "btech_chemical_petro_metal_textile"
        ],
        "focusSummary": "Acids/bases/pH, density & concentration, boiling-point separation, pressure gauges, and chemical PPE safety.",
        "guidance": {
          "skillsToDevelop": [
            "Safe chemical handling & MSDS reading",
            "Solution percentage & density calculations",
            "Understanding pumps, valves & heat exchangers",
            "Zero-spill discipline"
          ],
          "suggestedTopics": [
            "Density = mass/volume & solution % calculation",
            "pH scale safety (neutralizing spills safely)",
            "Evaporation, filtration & distillation separation",
            "Pressure/temperature gauge monitoring & PPE"
          ],
          "practicalActivities": [
            "Calculate total mass of 2 liters of liquid with density 1.2 g/cm³",
            "Explain why acid is added slowly to water (never water to concentrated acid)",
            "Sequence filtration -> evaporation to separate sand, salt & water"
          ],
          "projectSuggestions": [
            "Chemical Lab PPE & Spill Safety Quick-Card",
            "Sand-Salt-Water Separation Flow Worksheet"
          ],
          "careerRelevance": "Careers as chemical plant operator, pharma/polymer process technician, water-plant operator, and B.Tech Chemical.",
          "roadmapSteps": [
            "Week 1–2: Reinforce density, pH, and solution percentage math",
            "Week 3–4: Learn separation steps and plant safety rules",
            "Week 5–6: Document a water-purification or separation flow"
          ]
        }
      },
      {
        "id": "dip_automobile",
        "title": "Diploma in Automobile Engineering",
        "foundationLabel": "School Science + Engine/EV Basics, Brakes, Tires & Servicing",
        "bankKeys": [
          "diploma_mech_auto_robotics",
          "btech_mechanical_auto"
        ],
        "focusSummary": "4-stroke engine vs EV motor, battery/coolant checks, brake friction, gear ratios, and roadworthy maintenance.",
        "guidance": {
          "skillsToDevelop": [
            "Systematic vehicle fault diagnosis",
            "Brake, tire & battery safety checks",
            "Drivetrain & lubrication literacy",
            "Clear service-advisor communication"
          ],
          "suggestedTopics": [
            "Intake-Compression-Power-Exhaust 4-stroke cycle",
            "Why coolant, engine oil & brake fluid each matter",
            "Tire tread depth, pressure & stopping friction",
            "Basic 12V lead-acid vs EV lithium battery safety"
          ],
          "practicalActivities": [
            "Identify symptoms of low tire pressure vs worn brake pads",
            "Compare why EVs have fewer moving drivetrain parts than petrol cars",
            "Create a 10-point pre-monsoon two-wheeler/car check"
          ],
          "projectSuggestions": [
            "10-Point Vehicle Pre-Trip Safety Checklist",
            "4-Stroke Cycle vs EV Motor Parts Comparison"
          ],
          "careerRelevance": "Prepares for automotive service technician, EV workshop specialist, assembly line QC, and B.Tech Auto.",
          "roadmapSteps": [
            "Week 1–2: Review friction, pressure, and energy transfer basics",
            "Week 3–4: Learn 4-stroke, brakes, fluids & EV basics",
            "Week 5–6: Build a vehicle maintenance inspection card"
          ]
        }
      },
      {
        "id": "dip_mechatronics",
        "title": "Diploma in Mechatronics",
        "foundationLabel": "School Science + Sensors, Relays, Gears & Simple Automation",
        "bankKeys": [
          "diploma_mech_auto_robotics",
          "diploma_ece_eee"
        ],
        "focusSummary": "Switches, relays, proximity sensors, DC motors/gears, pneumatic air pressure, and simple automation logic.",
        "guidance": {
          "skillsToDevelop": [
            "Wiring simple sensor-to-relay-to-motor paths",
            "Matching gear speed to mechanical load",
            "Pneumatic pressure safety",
            "Step-by-step fault isolation"
          ],
          "suggestedTopics": [
            "Limit switches, IR sensors & proximity detection",
            "How a small-voltage relay safely switches a big motor",
            "Pneumatic cylinders (air pressure force = P × A)",
            "Start-stop push-button interlocking logic"
          ],
          "practicalActivities": [
            "Draw how an automatic water-tank float switch stops a pump safely",
            "Calculate piston force at 5 bar pressure over a 10 cm² area",
            "Test whether a stopped conveyor fault is power, sensor, or jam"
          ],
          "projectSuggestions": [
            "Automatic Tank Level Switch & Relay Schematic",
            "Conveyor Fault-Isolation Decision Tree"
          ],
          "careerRelevance": "High-demand technician role in packaging lines, CNC plants, automated warehouses, and B.Tech Mechatronics.",
          "roadmapSteps": [
            "Week 1–2: Review Ohm’s law, pressure (P=F/A), and gears",
            "Week 3–4: Study sensors, relays, and start/stop safety logic",
            "Week 5–6: Map a bottle-filling or sorting station concept"
          ]
        }
      },
      {
        "id": "dip_robotics",
        "title": "Diploma in Robotics",
        "foundationLabel": "School Maths/Science + Motors, Sensors, Logic & Kinematics Intro",
        "bankKeys": [
          "diploma_mech_auto_robotics",
          "btech_robotics_mechatronics"
        ],
        "focusSummary": "Servo/stepper motors, ultrasonic/IR sensors, gear torque, coordinate movement, and safe robot operation.",
        "guidance": {
          "skillsToDevelop": [
            "Assembling wheeled/arm mechanisms cleanly",
            "Reading ultrasonic & line sensors",
            "Basic microcontroller logic",
            "Emergency-stop (E-stop) safety habit"
          ],
          "suggestedTopics": [
            "Servo (angle control) vs DC (speed) vs Stepper motors",
            "Ultrasonic distance timing (d = speed × time / 2)",
            "Torque vs speed gear tradeoffs for climbing slopes",
            "Robot workspace & E-stop safety"
          ],
          "practicalActivities": [
            "Calculate obstacle distance if an ultrasonic echo returns in 0.002 s",
            "Explain why larger gears increase wheel torque while lowering RPM",
            "Write simple if-then obstacle-avoidance rules"
          ],
          "projectSuggestions": [
            "Obstacle-Avoidance Logic & Sensor Range Sheet",
            "Wheel Torque vs Gear Ratio Comparison Note"
          ],
          "careerRelevance": "Prepares for robotics technician, drone assembly/testing, industrial automation support, and B.Tech Robotics.",
          "roadmapSteps": [
            "Week 1–2: Practice distance=speed×time, gears, and circuits",
            "Week 3–4: Learn motors, sensors, and simple control rules",
            "Week 5–6: Draft a wheeled robot wiring & logic diagram"
          ]
        }
      }
    ]
  },
  {
    "id": "diploma_health_applied",
    "track": "Diploma",
    "categoryTitle": "H. Diploma Courses",
    "title": "Paramedical, Pharmacy, Biotech & Applied Diplomas",
    "shortTag": "Healthcare, Lab, Agri & Vocational Diplomas",
    "description": "Accessible school-level science and practical workplace readiness for healthcare, pharmacy, lab, agriculture, and hospitality diplomas.",
    "specializations": [
      {
        "id": "dip_dpharm",
        "title": "Diploma in Pharmacy (D.Pharm)",
        "foundationLabel": "School Chemistry/Biology + Dispensing Safety & Dosage Math",
        "bankKeys": [
          "diploma_health_pharma_mlt",
          "pharmacy_core"
        ],
        "focusSummary": "Prescription reading accuracy, % solutions & tablet math, proper medicine storage, and patient counseling.",
        "guidance": {
          "skillsToDevelop": [
            "Zero-error prescription & dosage math",
            "Cold-chain & moisture storage compliance",
            "Clear medicine instruction communication",
            "Ethical dispensing discipline"
          ],
          "suggestedTopics": [
            "Milligram/gram/milliliter conversions (1 g = 1000 mg)",
            "Why enteric-coated or sustained-release tablets are not crushed",
            "Light-sensitive & refrigerated (2–8°C) medicine storage",
            "OTC vs prescription-only medicine safety"
          ],
          "practicalActivities": [
            "Verify total tablets needed for 1 tablet twice daily for 7 days",
            "Explain why antibiotics require completing the prescribed duration",
            "Identify proper storage conditions from 5 sample syrup/tablet packs"
          ],
          "projectSuggestions": [
            "Zero-Error Prescription Dispensing Checklist",
            "Medicine Storage & Expiry Audit Guide"
          ],
          "careerRelevance": "Licensed pathway to community/hospital pharmacist roles and B.Pharm lateral entry.",
          "roadmapSteps": [
            "Week 1–2: Master mg/g/mL conversions and basic human biology",
            "Week 3–4: Learn dosage forms, storage rules, and Rx ethics",
            "Week 5–6: Practice patient counseling scripts"
          ]
        }
      },
      {
        "id": "dip_dmlt",
        "title": "Diploma in Medical Laboratory Technology (DMLT)",
        "foundationLabel": "School Biology/Chemistry + Blood Sampling, Microscopy & Hygiene",
        "bankKeys": [
          "diploma_health_pharma_mlt",
          "allied_lab_imaging"
        ],
        "focusSummary": "Safe sample labeling, blood cells, microscope care, centrifugation balance, and biomedical waste safety.",
        "guidance": {
          "skillsToDevelop": [
            "Strict patient-ID & tube-labeling discipline",
            "Microscope focusing & lens care",
            "Infection control & glove/sharps safety",
            "Accurate record transcription"
          ],
          "suggestedTopics": [
            "RBC, WBC & Platelets basic functions",
            "Why sharps go into puncture-proof white containers",
            "ABO blood group matching & Rh factor",
            "Sample labeling before collection (never after)"
          ],
          "practicalActivities": [
            "Practice ordering the steps of safe sample collection & labeling",
            "Match 4 biomedical waste bin colors to lab materials",
            "Explain why microscope oil-immersion lenses require gentle cleaning"
          ],
          "projectSuggestions": [
            "Error-Free Sample Labeling & Waste Safety Poster",
            "Microscope Care & Blood Cell Visual Guide"
          ],
          "careerRelevance": "Fast-track clinical technician pathway into diagnostic labs, hospital pathology units, and blood banks.",
          "roadmapSteps": [
            "Week 1–2: Review blood cells, dilutions, and basic microbiology",
            "Week 3–4: Master labeling, sharps safety & ABO basics",
            "Week 5–6: Study routine CBC/urine test workflows"
          ]
        }
      },
      {
        "id": "dip_imaging",
        "title": "Diploma in Medical Imaging / Radiology",
        "foundationLabel": "School Physics/Biology + Radiation Safety & Patient Positioning",
        "bankKeys": [
          "diploma_health_pharma_mlt",
          "allied_lab_imaging"
        ],
        "focusSummary": "X-ray vs ultrasound basics, radiation shielding, pregnancy screening, and patient comfort during scans.",
        "guidance": {
          "skillsToDevelop": [
            "Radiation badge & lead-apron compliance",
            "Correct anatomical left/right labeling",
            "Calm patient positioning",
            "MRI metal-free screening rigor"
          ],
          "suggestedTopics": [
            "Why lead blocks X-rays effectively",
            "Mandatory pregnancy check before abdominal X-rays",
            "Ultrasound gel removes air gap for sound waves",
            "Metal screening before entering an MRI magnet room"
          ],
          "practicalActivities": [
            "Explain why ultrasound uses gel while X-rays do not",
            "List 5 metallic items unsafe inside an MRI room",
            "Practice clear breathing instructions (\"take a deep breath and hold\")"
          ],
          "projectSuggestions": [
            "Diagnostic Room Safety & Screening Checklist",
            "X-Ray vs Ultrasound vs MRI Patient Guide"
          ],
          "careerRelevance": "Prepares for X-ray/CT technician roles in clinics, trauma hospitals, and diagnostic imaging centers.",
          "roadmapSteps": [
            "Week 1–2: Review sound/light waves and basic skeleton anatomy",
            "Week 3–4: Learn shielding, pregnancy checks & MRI rules",
            "Week 5–6: Practice patient positioning workflows"
          ]
        }
      },
      {
        "id": "dip_ot_anaesthesia",
        "title": "Diploma in Operation Theatre & Anaesthesia Tech",
        "foundationLabel": "School Biology + Sterilization, Vital Signs & OT Safety",
        "bankKeys": [
          "diploma_health_pharma_mlt",
          "allied_critical_nutrition_informatics"
        ],
        "focusSummary": "Hand hygiene, autoclave sterilization, SpO2/BP vitals, suction/oxygen prep, and surgical checklist support.",
        "guidance": {
          "skillsToDevelop": [
            "Sterile vs non-sterile discipline",
            "Equipment & oxygen readiness checks",
            "Vital-sign awareness",
            "Rapid responsiveness in surgical teams"
          ],
          "suggestedTopics": [
            "Steam autoclave sterilization principles",
            "Normal adult SpO2 (95–100%) and pulse ranges",
            "Difference between clean disinfection and true sterilization",
            "Pre-surgery equipment & suction readiness"
          ],
          "practicalActivities": [
            "Compare disinfection (surfaces) vs sterilization (surgical instruments)",
            "Check normal vs abnormal pulse oximeter readings",
            "Review the 3 WHO checklist pauses"
          ],
          "projectSuggestions": [
            "Pre-Op OT Equipment & Sterility Readiness Card",
            "Vital Signs Alert Range Reference"
          ],
          "careerRelevance": "Direct clinical support career in surgical hospitals, trauma centers, and day-care procedure clinics.",
          "roadmapSteps": [
            "Week 1–2: Review microbes, human anatomy, and sterilization",
            "Week 3–4: Learn vital signs, oxygen prep, and OT checklists",
            "Week 5–6: Study sterile zone protocols"
          ]
        }
      },
      {
        "id": "dip_optometry",
        "title": "Diploma in Optometry",
        "foundationLabel": "School Optics/Biology + Vision Screening & Eyewear Fitting",
        "bankKeys": [
          "allied_rehab_physio_optom",
          "diploma_health_pharma_mlt"
        ],
        "focusSummary": "Eye parts, near/far vision tests, concave vs convex lenses, frame centering, and eye-hygiene guidance.",
        "guidance": {
          "skillsToDevelop": [
            "Vision chart screening accuracy",
            "Lens power & pupillary distance precision",
            "Gentle customer/patient communication",
            "Spotting red-flag eye pain referrals"
          ],
          "suggestedTopics": [
            "Myopia (concave) vs Hyperopia (convex) lens correction",
            "Roles of cornea, pupil, lens & retina",
            "Snellen chart distance & lighting consistency",
            "When to refer urgently to an ophthalmologist"
          ],
          "practicalActivities": [
            "Explain why squinting temporarily sharpens blurry vision (pinhole effect)",
            "Practice measuring pupillary distance cleanly in mm",
            "Summarize digital eye-strain rest habits"
          ],
          "projectSuggestions": [
            "Eyecare Screening & Pinhole Concept Guide",
            "Optical Lens Types & Frame Fitting Sheet"
          ],
          "careerRelevance": "Immediate career opportunities in eye hospitals, optical retail chains, and community vision camps.",
          "roadmapSteps": [
            "Week 1–2: Reinforce light reflection/refraction and eye parts",
            "Week 3–4: Master myopia/hyperopia & vision chart basics",
            "Week 5–6: Study optical fitting & eye hygiene counseling"
          ]
        }
      },
      {
        "id": "dip_biotech",
        "title": "Diploma in Biotechnology",
        "foundationLabel": "School Biology/Chemistry + Fermentation, Culture & Hygiene",
        "bankKeys": [
          "diploma_agri_biotech",
          "science_biology_life"
        ],
        "focusSummary": "Cells & microbes, enzymes, fermentation in food/medicine, lab safety, and basic measurement math.",
        "guidance": {
          "skillsToDevelop": [
            "Clean sterile handling",
            "Measuring small volumes accurately",
            "Connecting microbes to useful products",
            "Careful observation logging"
          ],
          "suggestedTopics": [
            "Useful bacteria & yeast (curd, bread, insulin)",
            "DNA as the cell instruction code",
            "How temperature & pH affect fermentation",
            "Safe disposal & PPE in bio-labs"
          ],
          "practicalActivities": [
            "Track curd fermentation speed at room temp vs refrigerator",
            "Convert between mL and microliters (µL) cleanly",
            "List 4 everyday items produced using biotechnology"
          ],
          "projectSuggestions": [
            "Household Fermentation Temperature Comparison Log",
            "Micro-Volume & Dilution Practice Sheet"
          ],
          "careerRelevance": "Prepares for lab assistant roles in bio-factories, agri-tissue culture labs, dairies, and B.Sc./B.Tech Biotech.",
          "roadmapSteps": [
            "Week 1–2: Review cell parts, microbes, and metric conversions",
            "Week 3–4: Learn fermentation, enzymes, and bio-lab safety",
            "Week 5–6: Study plant tissue-culture basics"
          ]
        }
      },
      {
        "id": "dip_agriculture",
        "title": "Diploma in Agriculture & Agri-Tech",
        "foundationLabel": "School Science + Soil Health, Seeds, Irrigation & Crop Care",
        "bankKeys": [
          "diploma_agri_biotech"
        ],
        "focusSummary": "Soil pH & NPK nutrients, drip irrigation, composting, integrated pest management, and seed germination.",
        "guidance": {
          "skillsToDevelop": [
            "Soil testing & fertilizer math",
            "Water-saving irrigation scheduling",
            "Safe pesticide & IPM literacy",
            "Farm record keeping"
          ],
          "suggestedTopics": [
            "Primary nutrients: Nitrogen (N), Phosphorus (P), Potassium (K)",
            "Soil pH suitability & organic compost benefits",
            "Drip vs flood irrigation water efficiency",
            "Integrated Pest Management (beneficial insects vs chemicals)"
          ],
          "practicalActivities": [
            "Run a 20-seed germination % test on damp paper over 5 days",
            "Calculate seed/fertilizer quantity for a 0.5-acre plot",
            "Compare chemical-only spraying vs integrated pest management"
          ],
          "projectSuggestions": [
            "20-Seed Germination Percentage Lab Diary",
            "NPK & Drip Water-Saving Farmer Guide"
          ],
          "careerRelevance": "Strong regional roles in state agriculture departments, seed/fertilizer firms, polyhouses, and agri-advisory.",
          "roadmapSteps": [
            "Week 1–2: Review plant biology, photosynthesis, and area/ratio math",
            "Week 3–4: Learn soil NPK, pH, drip irrigation & IPM",
            "Week 5–6: Design a small kitchen-garden or polyhouse plan"
          ]
        }
      },
      {
        "id": "dip_hotel_mgmt",
        "title": "Diploma in Hotel Management & Catering",
        "foundationLabel": "Practical Hygiene, Math/Billing, Communication & Hospitality",
        "bankKeys": [
          "diploma_hospitality_business_design",
          "management_core"
        ],
        "focusSummary": "Food safety temperatures, guest etiquette, inventory/portion math, housekeeping hygiene, and service operations.",
        "guidance": {
          "skillsToDevelop": [
            "Warm, solution-oriented guest communication",
            "Food safety temperature-zone mastery",
            "Portion & menu costing math",
            "Cleanliness & presentation speed"
          ],
          "suggestedTopics": [
            "Food danger zone (5°C–60°C) & cross-contamination prevention",
            "Front office check-in/out & complaint resolution (LAST method)",
            "Recipe scaling & food-cost percentage math",
            "Housekeeping chemical safety & room standards"
          ],
          "practicalActivities": [
            "Scale a 4-serving recipe cleanly to 25 servings",
            "Identify cross-contamination errors in a mock kitchen setup",
            "Role-play resolving a delayed room-service order politely"
          ],
          "projectSuggestions": [
            "Kitchen Food-Safety Danger Zone Poster",
            "25-Serving Recipe Costing & Scaling Sheet"
          ],
          "careerRelevance": "Fast entry into hotels, resorts, cruise/aviation hospitality, catering management, and restaurant entrepreneurship.",
          "roadmapSteps": [
            "Week 1–2: Practice recipe scaling, billing %, and etiquette",
            "Week 3–4: Master food hygiene temperatures & guest recovery",
            "Week 5–6: Plan a small mock banquet menu & cost sheet"
          ]
        }
      },
      {
        "id": "dip_fashion_design",
        "title": "Diploma in Fashion & Textile Design",
        "foundationLabel": "Color/Proportion Sense, Fabric Knowledge & Measurement Math",
        "bankKeys": [
          "diploma_hospitality_business_design"
        ],
        "focusSummary": "Body measurements, natural vs synthetic fabrics, color wheel harmony, pattern scaling, and garment quality.",
        "guidance": {
          "skillsToDevelop": [
            "Precise tape measurement & allowance math",
            "Matching fabric drape to garment use",
            "Color & proportion visual judgment",
            "Sustainable upcycling creativity"
          ],
          "suggestedTopics": [
            "Cotton, linen, silk & polyester properties",
            "Seam allowance & pattern scaling math",
            "Color harmony (complementary, analogous, monochrome)",
            "Basic stitch & garment finishing quality checks"
          ],
          "practicalActivities": [
            "Calculate total fabric meters needed including seam allowances",
            "Test breathability and crease behavior of 3 fabric scraps",
            "Create a 3-swatch seasonal color & texture mood board"
          ],
          "projectSuggestions": [
            "Sustainable Fabric Swatch & Care Guide",
            "Custom Garment Measurement & Yardage Sheet"
          ],
          "careerRelevance": "Prepares for apparel design studios, boutique entrepreneurship, merchandiser roles, and textile sourcing.",
          "roadmapSteps": [
            "Week 1–2: Master measurement conversions & color harmony",
            "Week 3–4: Learn natural/synthetic fabric care & drape",
            "Week 5–6: Assemble a mini fabric-swatch portfolio"
          ]
        }
      },
      {
        "id": "dip_business_acc",
        "title": "Diploma in Business & Accounting Practice",
        "foundationLabel": "Practical Arithmetic, Spreadsheets, Billing & Office Readiness",
        "bankKeys": [
          "diploma_hospitality_business_design",
          "commerce_core"
        ],
        "focusSummary": "Invoice checking, GST/discount math, cashbook reconciliation, spreadsheet formulas, and professional office etiquette.",
        "guidance": {
          "skillsToDevelop": [
            "Accurate invoice & discount calculation",
            "Daily cashbook reconciliation",
            "Spreadsheet SUM/IF/percentage formulas",
            "Clear email & client communication"
          ],
          "suggestedTopics": [
            "Trade discount vs GST sequential calculation",
            "Cash inflows, outflows & bank reconciliation intuition",
            "Basic profit, markup & expense tracking",
            "Organized digital folder & receipt archiving"
          ],
          "practicalActivities": [
            "Verify a 5-item vendor invoice for subtotal, 10% discount, and 18% GST",
            "Reconcile 8 cash receipts against a closing till balance",
            "Write a polite 4-line email following up on a pending bill"
          ],
          "projectSuggestions": [
            "Small-Shop Daily Cashbook & GST Sheet",
            "Error-Spotting Invoice Verification Exercise"
          ],
          "careerRelevance": "Immediate employability as accounts assistant, billing executive, office coordinator, and B.Com/BBA pathway.",
          "roadmapSteps": [
            "Week 1–2: Master discounts, GST %, and cashbook math",
            "Week 3–4: Practice spreadsheet billing & reconciliation",
            "Week 5–6: Build a clean monthly expense template"
          ]
        }
      }
    ]
  }
];
