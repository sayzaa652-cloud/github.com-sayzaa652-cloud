import { DegreeTopicInput, DegreeTopicRecord, hydrateDegreeTopics } from './degreeTypes';

const COMMERCE_MGMT_INPUTS: DegreeTopicInput[] = [
  {
    id: 'cm_financial_accounting',
    title: 'Financial Accounting, Accounting Equation & Double-Entry System',
    subjectName: 'Financial Accounting',
    semesterHint: 'Semester 1 (Year 1)',
    domain: 'commerce_mgmt',
    tags: ['bcom', 'bba', 'accounting', 'finance', 'honours', 'ca', 'general', 'computer applications'],
    introduction: 'Financial accounting is the universal language of business that records, summarizes, and communicates every financial transaction of an organization.',
    beginnerExplanation: 'Think of a business like a household budget written cleanly in two columns: what the business owns (Assets) must always equal what it owes to outsiders (Liabilities) plus what belongs to the owners (Capital). Every transaction touches at least two accounts so the books always stay balanced.',
    definitions: [
      { term: 'Asset', meaning: 'Anything valuable owned or controlled by the business that brings future benefit, like cash, machinery, or inventory.' },
      { term: 'Liability', meaning: 'Money the business owes to outsiders, such as bank loans, unpaid supplier bills (creditors), or taxes payable.' },
      { term: 'Owner Equity / Capital', meaning: 'The owner’s net claim on business assets after paying all liabilities (Assets minus Liabilities).' },
      { term: 'Debit & Credit', meaning: 'Left side (Debit) and right side (Credit) entries used in T-accounts to track increases or decreases systematically.' }
    ],
    mainConcepts: [
      {
        title: 'Golden Rules of Accounting (Traditional Approach)',
        summary: 'Three simple rules tell us which account to debit and which to credit.',
        keyPoints: [
          'Personal Account (People/Firms): Debit the Receiver, Credit the Giver.',
          'Real Account (Assets/Property): Debit what comes in, Credit what goes out.',
          'Nominal Account (Expenses/Incomes): Debit all Expenses & Losses, Credit all Incomes & Gains.'
        ]
      },
      {
        title: 'The Accounting Cycle',
        summary: 'Step-by-step journey of a bill or voucher into final financial statements.',
        keyPoints: [
          '1. Source Document (Invoice/Receipt) -> 2. Journal Entry -> 3. Ledger Posting.',
          '4. Trial Balance (checks arithmetic equality of Debits and Credits).',
          '5. Trading, Profit & Loss Account and Balance Sheet.'
        ]
      },
      {
        title: 'Key Accounting Principles (GAAP / Ind AS)',
        summary: 'Shared standards that make financial statements trustworthy and comparable.',
        keyPoints: [
          'Business Entity Concept: Owner and business are treated as separate.',
          'Accrual Concept: Record income and expense when earned or incurred, not only when cash moves.',
          'Conservatism (Prudence): Anticipate possible losses, but never book unrealized profits early.'
        ]
      }
    ],
    stepByStep: [
      'Identify the two accounts affected by the transaction (for example, Cash and Sales).',
      'Classify each account as Asset, Liability, Capital, Expense, or Income.',
      'Apply the Debit/Credit rule (Assets & Expenses increase on Debit; Liabilities, Capital & Income increase on Credit).',
      'Record the journal entry with equal Debit and Credit amounts, then post to Ledger and prepare Trial Balance.'
    ],
    formulas: [
      {
        label: 'Fundamental Accounting Equation',
        expression: 'Assets = Liabilities + Capital (Owner Equity)',
        explanation: 'Every business transaction keeps this equation balanced.'
      },
      {
        label: 'Net Profit Formula',
        expression: 'Net Profit = Total Revenue - (Cost of Goods Sold + Operating Expenses)',
        explanation: 'Measures true surplus earned during an accounting period.'
      },
      {
        label: 'Working Capital',
        expression: 'Working Capital = Current Assets - Current Liabilities',
        explanation: 'Shows short-term liquidity available for daily operations.'
      }
    ],
    solvedExamples: [
      {
        title: 'Journalizing Starting Capital & Furniture Purchase',
        problemOrScenario: 'Ananya starts a stationery shop with ₹5,00,000 cash and buys display shelves for ₹80,000 in cash. Show the accounting equation effect.',
        steps: [
          'Capital introduced: Cash (Asset) increases by ₹5,00,000 and Capital increases by ₹5,00,000.',
          'Buying shelves: Cash (Asset) decreases by ₹80,000, Furniture (Asset) increases by ₹80,000.',
          'Journal Entry 1: Cash A/c Dr ₹5,00,000 | To Capital A/c ₹5,00,000.',
          'Journal Entry 2: Furniture A/c Dr ₹80,000 | To Cash A/c ₹80,000.'
        ],
        solution: 'Assets = Cash ₹4,20,000 + Furniture ₹80,000 = ₹5,00,000, which equals Liabilities (₹0) + Capital (₹5,00,000).'
      }
    ],
    realLifeApplications: [
      'Banks inspect a Balance Sheet and Profit & Loss Account before approving MSME business loans.',
      'TallyPrime and Zoho Books automate ledger posting using the exact same Debit-Credit rules.',
      'Investors read quarterly financial statements of listed Indian companies to judge profitability.'
    ],
    keyTakeaways: [
      'Assets always equal Liabilities plus Capital.',
      'Every transaction has at least one Debit and one equal Credit.',
      'Accrual accounting records revenues when earned, giving a realistic view of profit.'
    ],
    quiz: [
      {
        id: 'cm_fa_q1',
        question: 'If a business has Assets of ₹9,50,000 and Liabilities of ₹3,20,000, what is the Owner Capital?',
        options: ['₹12,70,000', '₹6,30,000', '₹3,20,000', '₹5,80,000'],
        correctIndex: 1,
        explanation: 'Using Assets = Liabilities + Capital, Capital = ₹9,50,000 - ₹3,20,000 = ₹6,30,000.'
      },
      {
        id: 'cm_fa_q2',
        question: 'Under the Golden Rules, "Debit all expenses and losses, Credit all incomes and gains" applies to which account type?',
        options: ['Real Account', 'Personal Account', 'Nominal Account', 'Capital Account'],
        correctIndex: 2,
        explanation: 'Nominal accounts represent expenses, losses, incomes, and gains (e.g., Rent, Salary, Commission Received).'
      },
      {
        id: 'cm_fa_q3',
        question: 'Which concept requires keeping the personal expenses of the business owner separate from business records?',
        options: ['Matching Concept', 'Business Entity Concept', 'Going Concern Concept', 'Dual Aspect Concept'],
        correctIndex: 1,
        explanation: 'The Business Entity Concept treats the owner and the enterprise as two distinct accounting units.'
      },
      {
        id: 'cm_fa_q4',
        question: 'A Trial Balance is primarily prepared to:',
        options: [
          'Calculate GST payable to the government',
          'Verify arithmetical accuracy of debit and credit ledger balances',
          'Determine employee annual bonuses',
          'Measure market share against competitors'
        ],
        correctIndex: 1,
        explanation: 'A Trial Balance lists all ledger balances to ensure Total Debits equal Total Credits.'
      },
      {
        id: 'cm_fa_q5',
        question: 'When goods worth ₹25,000 are sold on credit to Rahul, which account is debited?',
        options: ['Sales Account', 'Cash Account', 'Rahul Account (Debtor)', 'Capital Account'],
        correctIndex: 2,
        explanation: 'In a credit sale, the customer (Rahul) is the receiver, so Rahul Account is debited and Sales Account is credited.'
      }
    ]
  },
  {
    id: 'cm_principles_mgmt',
    title: 'Principles of Management: POLC Framework, Fayol & Decision-Making',
    subjectName: 'Principles of Management',
    semesterHint: 'Semester 1 (Year 1)',
    domain: 'commerce_mgmt',
    tags: ['bba', 'bcom', 'management', 'business management', 'general', 'hrm', 'entrepreneurship', 'family business', 'hospitality', 'sports', 'event'],
    introduction: 'Management is the structured art and science of coordinating people, money, time, and technology to achieve organizational goals efficiently and effectively.',
    beginnerExplanation: 'Running a company or a college fest without management is like playing a cricket match without a captain or batting order. Managers follow four repeating steps—Planning, Organizing, Leading, and Controlling (POLC)—so everyone works in harmony instead of duplicating effort.',
    definitions: [
      { term: 'Efficiency vs Effectiveness', meaning: 'Efficiency means doing things right with minimum waste; Effectiveness means doing the right things to hit the goal.' },
      { term: 'Unity of Command', meaning: 'Every employee should receive orders from only one direct boss to avoid confusion.' },
      { term: 'Span of Control', meaning: 'The number of subordinates a manager can effectively supervise directly.' },
      { term: 'Delegation', meaning: 'Assigning authority and responsibility to a subordinate while remaining accountable for results.' }
    ],
    mainConcepts: [
      {
        title: 'The Four Core Functions (POLC)',
        summary: 'How managers convert vision into measurable execution.',
        keyPoints: [
          'Planning: Setting SMART goals and choosing action steps in advance.',
          'Organizing: Grouping tasks into departments and assigning authority.',
          'Leading: Motivating teams, communicating clearly, and resolving conflicts.',
          'Controlling: Comparing actual results against standards and fixing gaps.'
        ]
      },
      {
        title: 'Henri Fayol’s 14 Administrative Principles (Key Highlights)',
        summary: 'Timeless management rules still used in modern Indian companies.',
        keyPoints: [
          'Division of Work: Specialization increases speed and quality.',
          'Authority & Responsibility: Power to decide must match accountability.',
          'Scalar Chain & Gang Plank: Clear chain of command with direct horizontal communication when urgent.',
          'Esprit de Corps: Promoting team spirit and mutual trust.'
        ]
      },
      {
        title: 'Levels of Management',
        summary: 'How strategy flows from boardroom to shop floor.',
        keyPoints: [
          'Top Level (CEO, MD): Long-term strategy, mission, and policy.',
          'Middle Level (Department Heads): Translating plans into departmental targets.',
          'Lower / Supervisory Level (Team Leads): Daily task execution and quality checks.'
        ]
      }
    ],
    stepByStep: [
      'Define the exact goal using SMART criteria (Specific, Measurable, Achievable, Relevant, Time-bound).',
      'Break the objective into work packages and allocate budget/team members.',
      'Establish clear reporting lines and assign one accountable owner per deliverable.',
      'Track weekly KPIs and take corrective action early if progress slips.'
    ],
    solvedExamples: [
      {
        title: 'Applying POLC to a Campus Startup Launch',
        problemOrScenario: 'A BBA student team plans to launch an eco-friendly tiffin delivery service near 3 colleges within 30 days.',
        steps: [
          'Planning: Target 120 daily subscribers in 30 days; calculate kitchen cost per meal.',
          'Organizing: Split roles into Kitchen Ops, Delivery Riders, Marketing, and Finance.',
          'Leading: Hold 15-minute daily morning standups and reward top-rated riders.',
          'Controlling: Check daily delivery time (<35 mins) and customer rating (>4.5/5) every evening.'
        ],
        solution: 'Clear division of roles and daily metric checks reduce delays and keep costs under budget.'
      }
    ],
    realLifeApplications: [
      'Retail chains like DMart use strict operational planning and flat structures to keep prices low.',
      'Hospitality and sports event managers apply Delegation and Unity of Command on match/event days.',
      'Family businesses use formal SOPs and governance boards to transition smoothly across generations.'
    ],
    keyTakeaways: [
      'Effectiveness is hitting the goal; Efficiency is saving time and money along the way.',
      'Fayol’s Unity of Command prevents conflicting instructions.',
      'Planning and Controlling are twin functions—control cannot work without a plan.'
    ],
    quiz: [
      {
        id: 'cm_pm_q1',
        question: 'Which function of management involves comparing actual performance with planned standards and taking corrective action?',
        options: ['Organizing', 'Controlling', 'Staffing', 'Directing'],
        correctIndex: 1,
        explanation: 'Controlling measures actual performance against goals and fixes deviations.'
      },
      {
        id: 'cm_pm_q2',
        question: 'Receiving orders from only ONE superior at a time illustrates Henri Fayol’s principle of:',
        options: ['Unity of Direction', 'Unity of Command', 'Esprit de Corps', 'Equity'],
        correctIndex: 1,
        explanation: 'Unity of Command ensures each employee reports to one direct supervisor, avoiding conflicting instructions.'
      },
      {
        id: 'cm_pm_q3',
        question: 'Completing a project on budget with minimal resource waste, even before checking customer fit, mainly refers to:',
        options: ['Efficiency', 'Decentralization', 'Centralization', 'Span of Control'],
        correctIndex: 0,
        explanation: 'Efficiency focuses on output per unit of input (doing things right with minimum waste).'
      },
      {
        id: 'cm_pm_q4',
        question: 'Which level of management is primarily responsible for long-term corporate strategy and external policy?',
        options: ['Supervisory Level', 'Top-Level Management', 'Clerical Staff', 'Assembly Line Supervisors'],
        correctIndex: 1,
        explanation: 'Top-level executives (Board, CEO, MD) formulate long-term organizational vision and strategy.'
      },
      {
        id: 'cm_pm_q5',
        question: 'What does "Gang Plank" in Fayol’s Scalar Chain permit?',
        options: [
          'Skipping performance reviews',
          'Direct horizontal communication between two employees at the same level in emergencies',
          'Firing workers without notice',
          'Eliminating all managers'
        ],
        correctIndex: 1,
        explanation: 'A Gang Plank allows peer-to-peer communication across departments during urgent situations while keeping superiors informed.'
      }
    ]
  },
  {
    id: 'cm_corporate_finance',
    title: 'Corporate Finance: Time Value of Money, NPV & Capital Budgeting',
    subjectName: 'Financial Management',
    semesterHint: 'Semester 3 (Year 2)',
    domain: 'commerce_mgmt',
    tags: ['finance', 'financial services', 'investment management', 'fintech', 'bba', 'bcom', 'accounting and finance', 'honours'],
    introduction: 'Corporate Finance focuses on how companies raise funds, pick profitable long-term investments, and manage risk to maximize shareholder wealth.',
    beginnerExplanation: 'Would you rather receive ₹10,000 today or ₹10,000 three years from now? You would pick today—because today’s money can earn interest and buys more before inflation reduces its value. That single idea, called Time Value of Money (TVM), drives every investment decision in finance.',
    definitions: [
      { term: 'Time Value of Money (TVM)', meaning: 'A rupee available today is worth more than a rupee promised in the future because of earning potential and inflation.' },
      { term: 'Discount Rate (r)', meaning: 'The minimum expected rate of return (or cost of capital) used to convert future cash into today’s value.' },
      { term: 'Net Present Value (NPV)', meaning: 'Total present value of future cash inflows minus the initial cash investment today.' },
      { term: 'Weighted Average Cost of Capital (WACC)', meaning: 'Blended interest and return percentage a company pays across its debt and equity funding.' }
    ],
    mainConcepts: [
      {
        title: 'Three Core Financial Decisions',
        summary: 'Every CFO balances financing, investing, and dividend choices.',
        keyPoints: [
          'Investment (Capital Budgeting): Which machines, factories, or software projects to fund.',
          'Financing (Capital Structure): How much money to raise via Equity shares vs Debt loans.',
          'Dividend Decision: How much profit to distribute to shareholders vs reinvest for growth.'
        ]
      },
      {
        title: 'Compounding vs Discounting',
        summary: 'Moving money forward in time vs bringing future cash back to today.',
        keyPoints: [
          'Compounding: Finding Future Value (FV) of money invested today.',
          'Discounting: Finding Present Value (PV) of cash expected in future years.',
          'Higher discount rate lowers the Present Value of distant cash flows.'
        ]
      },
      {
        title: 'NPV & IRR Decision Rules',
        summary: 'Objective rules for accepting or rejecting business projects.',
        keyPoints: [
          'If NPV > 0: Project creates value above cost of capital -> Accept.',
          'If NPV < 0: Project destroys value -> Reject.',
          'IRR (Internal Rate of Return): Discount rate where NPV equals zero; accept if IRR > WACC.'
        ]
      }
    ],
    stepByStep: [
      'Estimate initial cash outflow (C0) needed at Year 0.',
      'Forecast net annual cash inflows (CF1, CF2, ... CFn) for each project year.',
      'Discount each future cash inflow to Present Value using 1 / (1 + r)^t.',
      'Sum all Present Values and subtract initial investment C0 to get NPV; accept if positive.'
    ],
    formulas: [
      {
        label: 'Future Value (Compound Interest)',
        expression: 'FV = PV × (1 + r)^n',
        explanation: 'PV is present amount, r is annual rate in decimals, n is number of years.'
      },
      {
        label: 'Present Value',
        expression: 'PV = FV / (1 + r)^n',
        explanation: 'Converts a future cash amount into today’s equivalent rupee value.'
      },
      {
        label: 'Net Present Value (NPV)',
        expression: 'NPV = Σ [ CFt / (1 + r)^t ] - Initial Outlay (C0)',
        explanation: 'Measures net wealth added by a project in today’s rupees.'
      }
    ],
    solvedExamples: [
      {
        title: 'Evaluating a Bakery Oven Upgrade via NPV',
        problemOrScenario: 'A cafe can buy a ₹1,00,000 oven that generates ₹60,000 extra cash in Year 1 and ₹65,000 in Year 2. Cost of capital r = 10% (0.10). Should it buy the oven?',
        steps: [
          'PV of Year 1 inflow = 60,000 / (1.10)^1 = 60,000 / 1.10 = ₹54,545.',
          'PV of Year 2 inflow = 65,000 / (1.10)^2 = 65,000 / 1.21 = ₹53,719.',
          'Total PV of inflows = ₹54,545 + ₹53,719 = ₹1,08,264.',
          'NPV = ₹1,08,264 - ₹1,00,000 = +₹8,264.'
        ],
        solution: 'NPV is positive (+₹8,264), so buying the oven adds value and should be accepted.'
      }
    ],
    realLifeApplications: [
      'Mutual fund SIP calculators and fixed deposit maturity trackers run directly on the FV formula.',
      'Infrastructure companies calculate NPV and IRR before bidding for metro or solar power projects.',
      'FinTech lending startups evaluate loan EMIs and credit risk using discounted cash flows.'
    ],
    keyTakeaways: [
      'Money today is always worth more than the same nominal sum in the future.',
      'NPV > 0 means a project earns more than the required cost of capital.',
      'Shareholder wealth maximization is superior to short-term profit maximization because it accounts for risk and timing.'
    ],
    quiz: [
      {
        id: 'cm_cf_q1',
        question: 'If you invest ₹10,000 at 10% annual compound interest for 2 years, what is the Future Value?',
        options: ['₹12,000', '₹12,100', '₹11,000', '₹12,500'],
        correctIndex: 1,
        explanation: 'FV = 10,000 × (1 + 0.10)^2 = 10,000 × 1.21 = ₹12,100.'
      },
      {
        id: 'cm_cf_q2',
        question: 'According to the NPV rule, a project should be accepted when:',
        options: ['NPV < 0', 'NPV = -100', 'NPV > 0', 'Initial outlay exceeds inflows'],
        correctIndex: 2,
        explanation: 'Positive NPV indicates future cash inflows (in today’s value) exceed the project cost.'
      },
      {
        id: 'cm_cf_q3',
        question: 'What is the Internal Rate of Return (IRR)?',
        options: [
          'The tax rate charged on corporate dividends',
          'The discount rate at which project NPV equals zero',
          'Total revenue divided by employees',
          'The repo rate set by RBI'
        ],
        correctIndex: 1,
        explanation: 'IRR is the break-even discount rate that makes PV of inflows equal to initial outlay (NPV = 0).'
      },
      {
        id: 'cm_cf_q4',
        question: 'Which financial decision determines the mix of Debt and Equity used by a company?',
        options: ['Working Capital Decision', 'Financing (Capital Structure) Decision', 'Dividend Payout Decision', 'Inventory Decision'],
        correctIndex: 1,
        explanation: 'Financing or Capital Structure decisions balance borrowed funds (debt) and owner funds (equity).'
      },
      {
        id: 'cm_cf_q5',
        question: 'As the discount rate increases, the Present Value of a fixed future cash flow:',
        options: ['Increases', 'Decreases', 'Remains unchanged', 'Becomes infinite'],
        correctIndex: 1,
        explanation: 'Since PV = FV / (1 + r)^n, a larger denominator r reduces the Present Value.'
      }
    ]
  },
  {
    id: 'cm_cost_management_accounting',
    title: 'Cost Accounting & Break-Even (CVP) Analysis',
    subjectName: 'Cost & Management Accounting',
    semesterHint: 'Semester 4 (Year 2)',
    domain: 'commerce_mgmt',
    tags: ['bcom', 'bba', 'accounting', 'professional accounting', 'operations', 'retail', 'manufacturing', 'general'],
    introduction: 'Cost accounting measures what it actually costs to produce each product or service so managers can set profitable prices and cut waste.',
    beginnerExplanation: 'Suppose you run a cold-coffee stall. Rent for the stall stays ₹15,000 every month whether you sell 1 cup or 1,000 cups (Fixed Cost). Milk, cups, and coffee beans increase with every cup sold (Variable Cost). Break-Even Analysis tells you the exact number of cups you must sell just to cover all costs without making a loss.',
    definitions: [
      { term: 'Fixed Cost (FC)', meaning: 'Costs that remain constant in total within a normal output range, such as factory rent or manager salaries.' },
      { term: 'Variable Cost (VC)', meaning: 'Costs that vary directly in proportion to output, such as raw materials or packaging per unit.' },
      { term: 'Contribution Margin', meaning: 'Selling Price per unit minus Variable Cost per unit—money left over to pay Fixed Costs and generate profit.' },
      { term: 'Break-Even Point (BEP)', meaning: 'Sales volume where Total Revenue equals Total Cost, resulting in zero profit and zero loss.' }
    ],
    mainConcepts: [
      {
        title: 'Elements of Total Cost',
        summary: 'Breaking product cost into Materials, Labor, and Overheads.',
        keyPoints: [
          'Prime Cost = Direct Material + Direct Labor + Direct Expenses.',
          'Factory Cost = Prime Cost + Factory Overheads.',
          'Total Cost (Cost of Sales) = Cost of Production + Admin & Selling Overheads.'
        ]
      },
      {
        title: 'Cost-Volume-Profit (CVP) & Margin of Safety',
        summary: 'Connecting unit volume to company profit.',
        keyPoints: [
          'Every unit sold above Break-Even adds its full Contribution Margin straight to Net Profit.',
          'P/V Ratio (Profit-Volume Ratio) = (Contribution / Sales) × 100.',
          'Margin of Safety = Actual Sales - Break-Even Sales (higher means safer cushion against sales drops).'
        ]
      }
    ],
    stepByStep: [
      'Separate all monthly business expenses into Fixed Costs and Variable Cost per unit.',
      'Calculate Contribution per unit = Selling Price per unit - Variable Cost per unit.',
      'Divide Total Fixed Costs by Contribution per unit to find Break-Even units.',
      'Multiply Break-Even units by Selling Price (or divide Fixed Cost by P/V Ratio) to get Break-Even Sales in rupees.'
    ],
    formulas: [
      {
        label: 'Contribution per Unit',
        expression: 'Contribution = Selling Price (SP) - Variable Cost (VC)',
        explanation: 'Amount each unit contributes toward Fixed Costs and Profit.'
      },
      {
        label: 'Break-Even Point (Units)',
        expression: 'BEP (Units) = Total Fixed Costs / Contribution per Unit',
        explanation: 'Minimum quantity needed to avoid losses.'
      },
      {
        label: 'P/V Ratio & Break-Even Sales (₹)',
        expression: 'P/V Ratio = (Contribution / Sales) × 100  |  BEP (₹) = Fixed Costs / P/V Ratio',
        explanation: 'Shows profit sensitivity and break-even revenue.'
      }
    ],
    solvedExamples: [
      {
        title: 'Finding Break-Even Units for a T-Shirt Brand',
        problemOrScenario: 'Fixed costs = ₹1,20,000/month. Each T-shirt sells for ₹500 and has a variable cost of ₹300. Find Break-Even units and units needed for ₹60,000 profit.',
        steps: [
          'Contribution per T-shirt = ₹500 - ₹300 = ₹200.',
          'BEP (Units) = ₹1,20,000 / ₹200 = 600 T-shirts.',
          'Target Sales Units = (Fixed Cost + Target Profit) / Contribution = (1,20,000 + 60,000) / 200 = 900 T-shirts.'
        ],
        solution: 'The brand breaks even at 600 T-shirts and earns ₹60,000 profit at 900 T-shirts.'
      }
    ],
    realLifeApplications: [
      'Airlines and hotels compute break-even seat/room occupancy before offering seasonal discounts.',
      'Food delivery kitchens track contribution margin per order after packaging and aggregator commissions.',
      'Manufacturing firms use standard costing to flag raw material wastage early.'
    ],
    keyTakeaways: [
      'Fixed costs stay constant in total; Variable costs stay constant per unit.',
      'Break-Even Point happens when Total Contribution equals Total Fixed Costs.',
      'Margin of Safety shows how far sales can fall before a business enters a loss.'
    ],
    quiz: [
      {
        id: 'cm_cost_q1',
        question: 'If Selling Price is ₹80/unit, Variable Cost is ₹50/unit, and Fixed Costs are ₹90,000, what is the Break-Even Point in units?',
        options: ['1,800 units', '3,000 units', '1,125 units', '2,500 units'],
        correctIndex: 1,
        explanation: 'Contribution = 80 - 50 = ₹30/unit. BEP = 90,000 / 30 = 3,000 units.'
      },
      {
        id: 'cm_cost_q2',
        question: 'Which of the following is an example of a Fixed Cost in the short run?',
        options: ['Raw cotton used per shirt', 'Monthly factory lease rent', 'Delivery fuel per parcel', 'Sales commission per unit sold'],
        correctIndex: 1,
        explanation: 'Monthly factory rent does not change with daily production volume.'
      },
      {
        id: 'cm_cost_q3',
        question: 'Prime Cost equals:',
        options: [
          'Fixed Cost + Variable Cost',
          'Direct Material + Direct Labor + Direct Expenses',
          'Selling Price - Profit',
          'Factory Overheads + Office Rent'
        ],
        correctIndex: 1,
        explanation: 'Prime Cost combines all direct costs traceable directly to the product.'
      },
      {
        id: 'cm_cost_q4',
        question: 'What happens at the Break-Even Point?',
        options: [
          'Net Profit is at maximum',
          'Contribution equals Fixed Costs and Net Profit is zero',
          'Variable Cost becomes zero',
          'Margin of Safety is 100%'
        ],
        correctIndex: 1,
        explanation: 'At BEP, Total Contribution exactly covers Fixed Costs, leaving ₹0 profit and ₹0 loss.'
      },
      {
        id: 'cm_cost_q5',
        question: 'Margin of Safety is calculated as:',
        options: [
          'Actual Sales - Break-Even Sales',
          'Fixed Cost + Variable Cost',
          'Total Assets - Total Liabilities',
          'Selling Price - Marginal Cost'
        ],
        correctIndex: 0,
        explanation: 'Margin of Safety measures how much actual (or budgeted) sales exceed break-even sales.'
      }
    ]
  },
  {
    id: 'cm_marketing_digital',
    title: 'Marketing Management: STP, 4Ps Mix & Digital Funnel Analytics',
    subjectName: 'Marketing & Digital Strategy',
    semesterHint: 'Semester 3–4 (Year 2)',
    domain: 'commerce_mgmt',
    tags: ['marketing', 'digital marketing', 'e-commerce', 'retail', 'bba', 'bcom', 'sports', 'tourism', 'hospitality', 'event'],
    introduction: 'Marketing is the process of creating, communicating, and delivering genuine value to target customers profitably.',
    beginnerExplanation: 'Great marketing does not mean shouting ads at everyone. First you pick WHO you serve (STP: Segmentation, Targeting, Positioning), then you design WHAT to offer them (the 4Ps: Product, Price, Place, Promotion), and online you measure every click from awareness to checkout.',
    definitions: [
      { term: 'Segmentation', meaning: 'Dividing a large diverse market into smaller groups with shared needs, age, income, or habits.' },
      { term: 'Positioning', meaning: 'Creating a clear, memorable image of your brand in the customer’s mind (e.g., Volvo = safety).' },
      { term: 'Customer Acquisition Cost (CAC)', meaning: 'Total marketing and sales spend divided by the number of new paying customers gained.' },
      { term: 'Conversion Rate (CVR)', meaning: 'Percentage of website visitors or leads who complete a desired goal such as buying or signing up.' }
    ],
    mainConcepts: [
      {
        title: 'STP Framework (Strategy First)',
        summary: 'Knowing your buyer before spending a single rupee on ads.',
        keyPoints: [
          'Segmentation: Demographic, Geographic, Psychographic (lifestyle), and Behavioral.',
          'Targeting: Selecting the most profitable segment you can serve best.',
          'Positioning: Crafting a Unique Value Proposition (UVP) that stands out from rivals.'
        ]
      },
      {
        title: 'Marketing Mix (4Ps + 3Ps for Services)',
        summary: 'Tactical levers controlled by marketers.',
        keyPoints: [
          'Product: Features, quality, packaging, branding, and warranty.',
          'Price: Penetration pricing (low entry), Skimming (high launch), or Value-based pricing.',
          'Place & Promotion: Distribution channels, retail, e-commerce, SEO, content, and paid ads.',
          'Extended 3Ps for Hospitality/Services: People, Process, Physical Evidence.'
        ]
      },
      {
        title: 'Digital Marketing Funnel & Metrics',
        summary: 'Measuring digital campaigns objectively.',
        keyPoints: [
          'Top of Funnel (Awareness): Impressions, Reach, Click-Through Rate (CTR).',
          'Middle/Bottom Funnel (Consideration & Action): Leads, Cart Conversion, ROAS (Return on Ad Spend).'
        ]
      }
    ],
    stepByStep: [
      'Define the customer persona and primary pain point using Segmentation.',
      'Set clear brand Positioning compared with top 2 alternatives.',
      'Align Product features, Price point, Distribution (Place), and Promotion channels.',
      'Track CTR, CAC, and ROAS weekly to pause weak ads and scale winning channels.'
    ],
    formulas: [
      {
        label: 'Click-Through Rate (CTR)',
        expression: 'CTR (%) = (Total Clicks / Total Impressions) × 100',
        explanation: 'Measures how compelling an ad or search snippet is.'
      },
      {
        label: 'Customer Acquisition Cost (CAC)',
        expression: 'CAC = Total Marketing Spend / Number of New Customers Acquired',
        explanation: 'Shows how much it costs to win one new buyer.'
      },
      {
        label: 'Return on Ad Spend (ROAS)',
        expression: 'ROAS = Revenue Generated from Ads / Cost of Ads',
        explanation: 'For example, 4x ROAS means ₹4 sales earned per ₹1 spent on ads.'
      }
    ],
    solvedExamples: [
      {
        title: 'Digital Campaign Funnel Calculation',
        problemOrScenario: 'An online sneaker store spends ₹20,000 on Instagram ads. The ad gets 1,00,000 impressions, 2,500 clicks, and 50 orders worth ₹1,00,000 total. Calculate CTR, CVR, CAC, and ROAS.',
        steps: [
          'CTR = (2,500 / 1,00,000) × 100 = 2.5%.',
          'Conversion Rate (CVR) = (50 / 2,500) × 100 = 2.0%.',
          'CAC = ₹20,000 / 50 customers = ₹400 per customer.',
          'ROAS = ₹1,00,000 / ₹20,000 = 5.0x.'
        ],
        solution: 'CTR is 2.5%, CVR is 2.0%, CAC is ₹400, and ROAS is 5x.'
      }
    ],
    realLifeApplications: [
      'D2C brands like Boat and Mamaearth combine creator marketing with Amazon/Flipkart marketplace placement.',
      'Sports leagues and hotels use Extended 7Ps (People, Process, Physical Evidence) to elevate fan/guest experience.',
      'Local businesses use Google Search Ads and WhatsApp Business catalogs to lower CAC.'
    ],
    keyTakeaways: [
      'STP always comes before the 4Ps: pick the audience before building the campaign.',
      'Services (tourism, banking, healthcare) rely on 7Ps including People, Process, and Physical Evidence.',
      'Healthy growth requires Customer Lifetime Value (CLV) to exceed CAC.'
    ],
    quiz: [
      {
        id: 'cm_mkt_q1',
        question: 'In the STP model, what does the "P" stand for?',
        options: ['Pricing', 'Positioning', 'Promotion', 'Procurement'],
        correctIndex: 1,
        explanation: 'STP stands for Segmentation, Targeting, and Positioning.'
      },
      {
        id: 'cm_mkt_q2',
        question: 'If an ad gets 40,000 impressions and 800 clicks, what is the CTR?',
        options: ['0.5%', '2.0%', '5.0%', '20.0%'],
        correctIndex: 1,
        explanation: 'CTR = (800 / 40,000) × 100 = 2.0%.'
      },
      {
        id: 'cm_mkt_q3',
        question: 'Which pricing strategy sets a high initial price for a new innovative gadget before lowering it later?',
        options: ['Penetration Pricing', 'Price Skimming', 'Loss Leader Pricing', 'Cost-Plus Discount'],
        correctIndex: 1,
        explanation: 'Price Skimming captures high willingness-to-pay from early adopters first.'
      },
      {
        id: 'cm_mkt_q4',
        question: 'Which 3 extra Ps are added to the 4Ps specifically for Services Marketing (like hotels or hospitals)?',
        options: [
          'Profit, Plan, Patent',
          'People, Process, Physical Evidence',
          'Packaging, Publicity, Performance',
          'Policy, Payroll, Procurement'
        ],
        correctIndex: 1,
        explanation: 'The 7Ps of Services Marketing add People, Process, and Physical Evidence.'
      },
      {
        id: 'cm_mkt_q5',
        question: 'If you spend ₹15,000 on ads and gain 30 new paying customers, your CAC is:',
        options: ['₹200', '₹450', '₹500', '₹1,500'],
        correctIndex: 2,
        explanation: 'CAC = ₹15,000 / 30 = ₹500 per new customer.'
      }
    ]
  },
  {
    id: 'cm_taxation_gst',
    title: 'Direct Taxation & Goods and Services Tax (GST) Basics',
    subjectName: 'Income Tax & GST Law',
    semesterHint: 'Semester 5 (Year 3)',
    domain: 'commerce_mgmt',
    tags: ['taxation', 'bcom', 'accounting', 'corporate secretaryship', 'professional accounting', 'honours', 'bba'],
    introduction: 'Taxation explains how governments collect direct taxes on income (Income Tax) and indirect taxes on goods and services (GST) to fund public infrastructure.',
    beginnerExplanation: 'Think of Direct Tax like a personal fee paid directly out of your salary or business profit—you cannot pass it onto someone else. Indirect Tax (GST) is added on a restaurant bill or mobile phone invoice: the customer pays it at checkout, and the shopkeeper passes it to the government after subtracting GST already paid on raw supplies (Input Tax Credit).',
    definitions: [
      { term: 'Direct vs Indirect Tax', meaning: 'Direct tax burden stays on the earner (Income Tax); Indirect tax burden passes to the final consumer (GST).' },
      { term: 'Previous Year & Assessment Year', meaning: 'Income is earned in the Previous Year (e.g., 2025–26) and taxed/assessed in the following Assessment Year (2026–27).' },
      { term: 'Input Tax Credit (ITC)', meaning: 'Mechanism allowing businesses to deduct GST paid on business purchases from GST collected on sales, preventing tax-on-tax cascading.' },
      { term: 'CGST, SGST & IGST', meaning: 'Intra-state sales split tax equally into Central + State GST; Inter-state sales charge Integrated GST (IGST).' }
    ],
    mainConcepts: [
      {
        title: 'Five Heads of Income (Income Tax Act)',
        summary: 'All taxable earnings are grouped into five clean categories.',
        keyPoints: [
          '1. Income from Salaries (wages, allowances, perquisites).',
          '2. Income from House Property (rental income).',
          '3. Profits and Gains of Business or Profession (PGBP).',
          '4. Capital Gains (profit from selling land, shares, gold) & 5. Other Sources (bank interest, dividends).'
        ]
      },
      {
        title: 'How GST Removes Cascading Tax',
        summary: 'Each stage only pays net tax on value added.',
        keyPoints: [
          'Intra-State Supply (e.g., Hyderabad to Warangal): 18% GST = 9% CGST + 9% SGST.',
          'Inter-State Supply (e.g., Pune to Bengaluru): 18% IGST.',
          'Net GST Payable = Output GST Collected - Eligible Input Tax Credit (ITC).'
        ]
      }
    ],
    stepByStep: [
      'Classify each income item under the five heads to compute Gross Total Income.',
      'Subtract eligible deductions (like Section 80C/NPS under Old Regime, or Standard Deduction) to get Taxable Income.',
      'For GST: Check whether supply is intra-state (CGST+SGST) or inter-state (IGST).',
      'Compute Output GST on final sales and subtract eligible Input Tax Credit on purchases.'
    ],
    formulas: [
      {
        label: 'Net GST Payable',
        expression: 'Net GST Payable = Output GST on Sales - Input Tax Credit (ITC on Purchases)',
        explanation: 'Prevents charging tax repeatedly on the same value.'
      },
      {
        label: 'Taxable Total Income',
        expression: 'Total Income = Gross Total Income (Sum of 5 Heads) - Eligible Chapter VI-A Deductions',
        explanation: 'Determines the final base on which slab rates apply.'
      }
    ],
    solvedExamples: [
      {
        title: 'Calculating Net GST Payable with Input Tax Credit',
        problemOrScenario: 'A laptop dealer in Mumbai buys accessories from a Pune supplier for ₹50,000 + 18% GST and sells them in Mumbai for ₹70,000 + 18% GST. Find Net GST payable.',
        steps: [
          'Both Mumbai and Pune are in Maharashtra (Intra-state): 18% splits into 9% CGST + 9% SGST.',
          'Input GST paid on purchase = 18% of ₹50,000 = ₹9,000 (₹4,500 CGST + ₹4,500 SGST).',
          'Output GST collected on sale = 18% of ₹70,000 = ₹12,600 (₹6,300 CGST + ₹6,300 SGST).',
          'Net GST payable = ₹12,600 - ₹9,000 = ₹3,600 (₹1,800 CGST + ₹1,800 SGST).'
        ],
        solution: 'The dealer pays only ₹3,600 in cash to the government because ₹9,000 ITC is offset.'
      }
    ],
    realLifeApplications: [
      'Salaried professionals choose between New and Old Tax Regimes using Form 16 before July 31 filing.',
      'Every GST-registered business files monthly/quarterly GSTR-1 and GSTR-3B returns online.',
      'E-way bills track inter-state movement of goods worth above ₹50,000.'
    ],
    keyTakeaways: [
      'GST is a destination-based consumption tax where ITC prevents tax cascading.',
      'Intra-state trades split into CGST + SGST; Inter-state trades attract IGST.',
      'Income Tax classifies all earnings under five distinct heads.'
    ],
    quiz: [
      {
        id: 'cm_tax_q1',
        question: 'When goods are sold from Telangana to Tamil Nadu (inter-state), which GST applies?',
        options: ['CGST + SGST', 'IGST only', 'UTGST only', 'Property Tax'],
        correctIndex: 1,
        explanation: 'Inter-state supply across two different states attracts Integrated GST (IGST).'
      },
      {
        id: 'cm_tax_q2',
        question: 'A trader collects ₹18,000 Output GST on sales and has ₹11,500 Input Tax Credit on purchases. Net GST payable is:',
        options: ['₹29,500', '₹18,000', '₹6,500', '₹11,500'],
        correctIndex: 2,
        explanation: 'Net GST Payable = Output GST (₹18,000) - Input Tax Credit (₹11,500) = ₹6,500.'
      },
      {
        id: 'cm_tax_q3',
        question: 'Profit made by selling shares held for 3 years falls under which head of Income Tax?',
        options: ['Salary', 'House Property', 'Capital Gains', 'Other Sources'],
        correctIndex: 2,
        explanation: 'Gains from selling capital assets such as shares, mutual funds, or real estate are taxed under Capital Gains.'
      },
      {
        id: 'cm_tax_q4',
        question: 'Why is Income Tax called a Direct Tax?',
        options: [
          'It is paid every day in shops',
          'Its incidence and burden fall directly on the person earning the income',
          'It only applies to factories',
          'It is collected by banks only'
        ],
        correctIndex: 1,
        explanation: 'Direct taxes cannot be shifted onto another person; the taxpayer bears the burden directly.'
      },
      {
        id: 'cm_tax_q5',
        question: 'The year in which income is actually earned is called the:',
        options: ['Assessment Year', 'Previous Year', 'Calendar Year', 'Audit Year'],
        correctIndex: 1,
        explanation: 'In Indian Income Tax law, income is earned during the Previous Year and assessed in the immediate next Assessment Year.'
      }
    ]
  },
  {
    id: 'cm_banking_fintech_markets',
    title: 'Banking Operations, RBI Monetary Tools & Digital FinTech Systems',
    subjectName: 'Banking, Financial Markets & FinTech',
    semesterHint: 'Semester 4–5 (Year 2–3)',
    domain: 'commerce_mgmt',
    tags: ['banking', 'banking and insurance', 'financial markets', 'fintech', 'bba', 'bcom', 'investment management', 'financial services'],
    introduction: 'Banking and Financial Markets channel savings from households into productive loans, equity investments, and instant digital payment rails.',
    beginnerExplanation: 'A commercial bank acts like a financial bridge: it pays savers interest on deposits and lends those funds to businesses and homebuyers at a slightly higher rate. Meanwhile, the Reserve Bank of India (RBI) acts as the head referee using Repo Rate and CRR to control inflation, while FinTech apps like UPI let that money move across phones in seconds.',
    definitions: [
      { term: 'Repo Rate', meaning: 'Interest rate at which RBI lends short-term funds to commercial banks against government securities.' },
      { term: 'CRR (Cash Reserve Ratio)', meaning: 'Minimum percentage of customer deposits banks must keep in cash with RBI without earning interest.' },
      { term: 'KYC & AML', meaning: 'Know Your Customer identity verification and Anti-Money Laundering checks to keep banking safe.' },
      { term: 'UPI (Unified Payments Interface)', meaning: 'Real-time instant inter-bank payment system built by NPCI allowing mobile transfers via VPA or QR codes.' }
    ],
    mainConcepts: [
      {
        title: 'Commercial Banking Functions & Credit Creation',
        summary: 'Primary deposit/loan roles plus modern digital services.',
        keyPoints: [
          'Accepting Deposits: Savings, Current (zero interest, unlimited business txns), Recurring & Fixed Deposits.',
          'Advancing Loans: Term loans, Cash Credit, Overdrafts, and Priority Sector Lending.',
          'Negotiable Instruments: Cheques, Promissory Notes, and Bills of Exchange.'
        ]
      },
      {
        title: 'Primary vs Secondary Capital Markets',
        summary: 'How companies raise fresh money vs how investors trade shares.',
        keyPoints: [
          'Primary Market (IPO/FPO): Company sells new shares directly to investors to raise capital.',
          'Secondary Market (NSE/BSE): Investors buy and sell existing shares with each other, providing liquidity.',
          'SEBI regulates Indian capital markets to protect retail investors.'
        ]
      },
      {
        title: 'FinTech & RegTech Architecture',
        summary: 'Technology transforming traditional banking.',
        keyPoints: [
          'Digital Payment Rails: UPI, IMPS, NEFT, RTGS (high-value real-time settlement).',
          'Account Aggregator (AA) framework enables consent-based financial data sharing for faster loans.'
        ]
      }
    ],
    stepByStep: [
      'Identify whether RBI wants to curb inflation (raise Repo/CRR) or boost growth (cut Repo/CRR).',
      'Distinguish money market (short-term <1 year, regulated by RBI) from capital market (>1 year, regulated by SEBI).',
      'When evaluating a bank’s profitability, compute Net Interest Margin (Interest Earned minus Interest Paid).',
      'For FinTech payment routing, match amount and urgency to UPI/IMPS/NEFT/RTGS.'
    ],
    formulas: [
      {
        label: 'Net Interest Income (NII)',
        expression: 'NII = Interest Earned on Loans - Interest Paid on Deposits',
        explanation: 'Core lending profit generated by a bank.'
      },
      {
        label: 'Simple Credit Multiplier',
        expression: 'Money Multiplier = 1 / Reserve Ratio (r)',
        explanation: 'Shows maximum deposit expansion banks can create from initial cash reserves.'
      }
    ],
    solvedExamples: [
      {
        title: 'RBI Repo Rate Hike Effect on Borrowers',
        problemOrScenario: 'Inflation rises above 6%, so RBI hikes Repo Rate by 0.50%. How does this affect home loan EMIs and inflation?',
        steps: [
          'Banks now pay 0.50% more to borrow short-term liquidity from RBI.',
          'External-benchmark home loan rates rise, increasing monthly EMIs slightly.',
          'Higher borrowing costs cool down excess spending and bring inflation down.'
        ],
        solution: 'Raising the Repo Rate tightens liquidity, raises loan interest rates, and helps control inflation.'
      }
    ],
    realLifeApplications: [
      'NPCI’s UPI handles billions of instant merchant and peer-to-peer payments across India every month.',
      'SEBI enforces T+1 settlement on NSE and BSE so share buyers receive stocks in Demat accounts the next day.',
      'Insurance firms underwrite life, health, and motor risks using actuarial probability tables.'
    ],
    keyTakeaways: [
      'RBI regulates banks and money markets; SEBI regulates stock exchanges and mutual funds.',
      'Rising Repo Rate makes loans costlier to fight inflation.',
      'Primary market creates new shares (IPO); Secondary market trades existing shares.'
    ],
    quiz: [
      {
        id: 'cm_bf_q1',
        question: 'Which institution regulates stock markets and mutual funds in India?',
        options: ['RBI', 'SEBI', 'IRDAI', 'NABARD'],
        correctIndex: 1,
        explanation: 'SEBI (Securities and Exchange Board of India) regulates capital markets and protects investors.'
      },
      {
        id: 'cm_bf_q2',
        question: 'The interest rate at which RBI lends short-term funds to commercial banks is called:',
        options: ['Bank CRR', 'Repo Rate', 'Reverse Repo Rate', 'Dividend Yield'],
        correctIndex: 1,
        explanation: 'Repo Rate is the rate at which commercial banks borrow short-term funds from RBI.'
      },
      {
        id: 'cm_bf_q3',
        question: 'When a company sells shares to the public for the very first time (IPO), it happens in the:',
        options: ['Secondary Market', 'Primary Market', 'Forex Spot Desk', 'Commodity Clearing House'],
        correctIndex: 1,
        explanation: 'IPOs take place in the Primary Market because new securities are issued directly by the company.'
      },
      {
        id: 'cm_bf_q4',
        question: 'If Reserve Ratio (r) is 20% (0.20), the theoretical deposit money multiplier is:',
        options: ['2x', '4x', '5x', '10x'],
        correctIndex: 2,
        explanation: 'Money Multiplier = 1 / 0.20 = 5x.'
      },
      {
        id: 'cm_bf_q5',
        question: 'Which organization operates UPI (Unified Payments Interface) in India?',
        options: ['SEBI', 'NPCI', 'SIDBI', 'TRAI'],
        correctIndex: 1,
        explanation: 'National Payments Corporation of India (NPCI) built and operates UPI.'
      }
    ]
  },
  {
    id: 'cm_analytics_operations_hrm',
    title: 'Business Analytics, Operations (EOQ) & Human Resource Systems',
    subjectName: 'Business Analytics, Operations & HRM',
    semesterHint: 'Semester 5–6 (Year 3)',
    domain: 'commerce_mgmt',
    tags: ['business analytics', 'business intelligence', 'hrm', 'operations', 'logistics', 'supply chain', 'it management', 'international business', 'healthcare', 'sports', 'bba', 'bcom'],
    introduction: 'Modern enterprises combine Human Resource leadership, Supply Chain efficiency (EOQ), and Data-Driven Business Intelligence to outpace competitors.',
    beginnerExplanation: 'Imagine managing an e-commerce warehouse: if you order too little stock, customers see "Out of Stock"; if you order huge truckloads, warehouse rent eats your profit. Operations formulas like EOQ calculate the exact sweet-spot order size, while Business Analytics turns sales spreadsheets into clear dashboards and HRM keeps skilled people motivated.',
    definitions: [
      { term: 'Economic Order Quantity (EOQ)', meaning: 'Optimal inventory order size that minimizes total ordering cost plus warehouse holding cost.' },
      { term: 'KPI (Key Performance Indicator)', meaning: 'Quantifiable metric (e.g., Churn Rate, On-Time Delivery %) showing how well a team hits targets.' },
      { term: 'Job Description vs Specification', meaning: 'Description lists duties of the job; Specification lists skills/qualifications needed in the candidate.' },
      { term: 'Balance of Trade vs Exchange Rate', meaning: 'In International Business, Balance of Trade compares exports vs imports, affecting currency demand.' }
    ],
    mainConcepts: [
      {
        title: 'Descriptive, Predictive & Prescriptive Analytics',
        summary: 'Three stages of turning raw data into business action.',
        keyPoints: [
          'Descriptive ("What happened?"): Monthly revenue dashboards, Excel PivotTables, Power BI visuals.',
          'Predictive ("What might happen?"): Forecasting next quarter’s festival demand using regression.',
          'Prescriptive ("What should we do?"): Choosing optimal warehouse routes and dynamic prices.'
        ]
      },
      {
        title: 'Operations & Supply Chain Optimization',
        summary: 'Balancing inventory costs with zero stockouts.',
        keyPoints: [
          'Ordering Cost: Shipping/admin cost each time an order is placed.',
          'Holding (Carrying) Cost: Storage, insurance, and spoilage per unit per year.',
          'Reorder Level = Lead Time × Daily Usage (tells when to place the next purchase order).'
        ]
      },
      {
        title: 'Core HRM Lifecycle',
        summary: 'Attracting, developing, and retaining talent.',
        keyPoints: [
          'Recruitment & Selection -> Onboarding -> Training & Upskilling -> Performance Appraisal (360-degree/KPIs) -> Compensation & Retention.'
        ]
      }
    ],
    stepByStep: [
      'Gather Annual Demand (D), Ordering Cost per order (S), and Holding Cost per unit/year (H).',
      'Compute EOQ = sqrt((2 × D × S) / H) to minimize combined inventory costs.',
      'For Analytics KPIs: Clean missing rows first, group by region/product, and track trend variance.',
      'For HRM planning: Match Job Specification criteria to structured behavioral interview rubrics.'
    ],
    formulas: [
      {
        label: 'Economic Order Quantity (EOQ)',
        expression: 'EOQ = √( (2 × D × S) / H )',
        explanation: 'D = Annual Demand, S = Ordering Cost per order, H = Annual Holding Cost per unit.'
      },
      {
        label: 'Employee Attrition Rate',
        expression: 'Attrition (%) = (Employees Left During Period / Average Headcount) × 100',
        explanation: 'Tracks workforce stability and retention health.'
      }
    ],
    solvedExamples: [
      {
        title: 'Computing EOQ for a Retail Electronics Warehouse',
        problemOrScenario: 'A store sells D = 2,000 routers/year. Ordering cost S = ₹400/order, annual holding cost H = ₹16/router. Find EOQ and number of orders per year.',
        steps: [
          'Numerator: 2 × D × S = 2 × 2,000 × 400 = 16,00,000.',
          'Divide by H: 16,00,000 / 16 = 1,00,000.',
          'Wait—take exact calculation: √(1,00,000) ≈ 316.2 -> ~316 routers per order.',
          'Number of orders per year ≈ 2,000 / 316 ≈ 6.3 orders/year.'
        ],
        solution: 'Ordering ~316 routers per batch (~6 orders/year) minimizes combined ordering and storage costs.'
      }
    ],
    realLifeApplications: [
      'Amazon and Blinkit use predictive analytics and reorder formulas to keep dark stores stocked every hour.',
      'IT Management & BI teams connect SQL databases to Power BI/Tableau for live executive scorecards.',
      'Sports franchises and hospital networks use HR analytics to schedule shifts and reduce burnout.'
    ],
    keyTakeaways: [
      'EOQ balances Ordering Cost against Carrying Cost—at EOQ, annual ordering cost equals annual holding cost.',
      'Descriptive analytics explains the past; Predictive models forecast; Prescriptive recommends action.',
      'Clear KPIs align HR appraisals, IT projects, and global supply chains.'
    ],
    quiz: [
      {
        id: 'cm_an_q1',
        question: 'If Annual Demand D = 1,800 units, Ordering Cost S = ₹100, and Holding Cost H = ₹4/unit/year, what is EOQ?',
        options: ['150 units', '300 units', '450 units', '600 units'],
        correctIndex: 1,
        explanation: 'EOQ = √((2 × 1800 × 100) / 4) = √(360,000 / 4) = √90,000 = 300 units.'
      },
      {
        id: 'cm_an_q2',
        question: 'Which analytics stage answers "What is likely to happen next month based on past sales trends?"',
        options: ['Descriptive Analytics', 'Predictive Analytics', 'Manual Auditing', 'Payroll Posting'],
        correctIndex: 1,
        explanation: 'Predictive analytics uses statistical models and machine learning to forecast future outcomes.'
      },
      {
        id: 'cm_an_q3',
        question: 'In HRM, the document listing minimum education, skills, and experience required from an applicant is called:',
        options: ['Job Specification', 'Job Rotation', 'Balance Sheet', 'Exit Interview'],
        correctIndex: 0,
        explanation: 'Job Description outlines job duties, while Job Specification states candidate qualifications.'
      },
      {
        id: 'cm_an_q4',
        question: 'Which cost rises if a warehouse holds excessive inventory all year?',
        options: ['Holding / Carrying Cost', 'Initial Capital Stock', 'IPO Underwriting Fee', 'Income Tax Rebate'],
        correctIndex: 0,
        explanation: 'Carrying/holding costs include warehouse space rent, insurance, tied-up capital, and spoilage.'
      },
      {
        id: 'cm_an_q5',
        question: 'A 360-degree performance appraisal gathers feedback from:',
        options: [
          'Only the CEO',
          'Supervisors, peers, subordinates, and sometimes clients',
          'Only external tax auditors',
          'Government labor inspectors'
        ],
        correctIndex: 1,
        explanation: '360-degree feedback collects multi-source input around the employee for fairer evaluation.'
      }
    ]
  }
];

export const DEGREE_COMMERCE_MGMT_TOPICS: DegreeTopicRecord[] = hydrateDegreeTopics(COMMERCE_MGMT_INPUTS);
