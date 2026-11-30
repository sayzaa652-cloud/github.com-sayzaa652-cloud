import { DomainQuestionBankKey } from './degreeDiplomaCatalog';

export interface RawMCQ {
  id: string;
  topic: string;
  question: string;
  options: [string, string, string, string]; // Index 0 is ALWAYS the canonical correct answer before unbiased shuffling
  explanation: string;
  difficulty: 'Foundation' | 'Introductory' | 'Applied' | 'Degree' | 'Advanced';
  skillDimension?: 'Analytical' | 'Technical' | 'Clinical' | 'Strategic' | 'Regulatory' | 'Core';
}

export const DOMAIN_BANKS_PART1: Partial<Record<DomainQuestionBankKey, RawMCQ[]>> = {
  // ---------------------------------------------------------------------------
  // A. COMMERCE
  // ---------------------------------------------------------------------------
  commerce_core: [
    {
      id: 'com_c1',
      topic: 'Business Arithmetic',
      question: 'A shopkeeper buys a notebook pack for Rs. 200 and sells it for Rs. 250. What is the profit percentage?',
      options: ['25%', '20%', '50%', '15%'],
      explanation: 'Profit = Rs. 250 - Rs. 200 = Rs. 50. Profit % = (50 / 200) x 100 = 25%.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_c2',
      topic: 'Accounting Fundamentals',
      question: 'In basic accounting, which equation always remains true for a business?',
      options: [
        'Assets = Liabilities + Owner Equity',
        'Assets = Revenue - Expenses',
        'Liabilities = Assets + Profit',
        'Profit = Assets + Cash'
      ],
      explanation: 'Everything a business owns (Assets) is funded either by money owed (Liabilities) or the owner’s stake (Owner Equity).',
      difficulty: 'Introductory'
    },
    {
      id: 'com_c3',
      topic: 'Microeconomics',
      question: 'When the price of a normal good rises while everything else stays equal, what usually happens to quantity demanded?',
      options: [
        'Quantity demanded decreases',
        'Quantity demanded increases infinitely',
        'Production cost drops to zero',
        'Supply becomes negative'
      ],
      explanation: 'According to the Law of Demand, buyers generally purchase less of a good when its price increases, holding other factors constant.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_c4',
      topic: 'Cost & Revenue',
      question: 'Which of the following is an example of a fixed cost for a small bakery?',
      options: [
        'Monthly rent of the bakery shop',
        'Flour bought per cake order',
        'Sugar used in pastries',
        'Cardboard cake boxes per sale'
      ],
      explanation: 'Monthly shop rent stays the same whether 10 or 500 cakes are baked, whereas ingredients and packaging vary with output.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_c5',
      topic: 'Commercial Math',
      question: 'An item marked at Rs. 1,000 is offered at a 10% discount. What is the discounted price before tax?',
      options: ['Rs. 900', 'Rs. 990', 'Rs. 850', 'Rs. 910'],
      explanation: '10% of Rs. 1,000 is Rs. 100. Discounted price = Rs. 1,000 - Rs. 100 = Rs. 900.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_c6',
      topic: 'Accounting Fundamentals',
      question: 'If a stationery business owns computers and delivery vans for long-term use, how are they classified?',
      options: [
        'Fixed / Non-current Assets',
        'Short-term Liabilities',
        'Operating Expenses',
        'Owner Withdrawals'
      ],
      explanation: 'Long-term items used repeatedly to run the business for more than one year are Non-current (Fixed) Assets.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_c7',
      topic: 'Break-Even Intuition',
      question: 'A student stall has fixed table rent of Rs. 600 and earns Rs. 30 contribution profit per juice cup sold. How many cups must be sold to break even?',
      options: ['20 cups', '15 cups', '30 cups', '60 cups'],
      explanation: 'Break-even units = Fixed Cost / Contribution per unit = 600 / 30 = 20 cups.',
      difficulty: 'Applied'
    },
    {
      id: 'com_c8',
      topic: 'Business Organization',
      question: 'Which business form gives its owners "limited liability," protecting their personal savings from business debts?',
      options: [
        'Private Limited Company',
        'Sole Proprietorship',
        'Unregistered Informal Partnership',
        'Individual Freelance Trade'
      ],
      explanation: 'In a Private Limited Company, the company is a separate legal entity, so shareholders risk only the capital they invested.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_c9',
      topic: 'Inventory & Valuation',
      question: 'Why does a retail store track inventory turnover carefully?',
      options: [
        'To prevent stockouts and avoid tying up cash in slow-moving goods',
        'To reduce the shop’s electricity voltage',
        'To remove GST numbers from invoices',
        'To increase employee commute distance'
      ],
      explanation: 'Healthy inventory turnover ensures popular goods stay in stock without locking money inside unsold items.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_c10',
      topic: 'Audit & Controls',
      question: 'Why do well-run companies separate the person who approves payments from the person who signs checks?',
      options: [
        'To prevent errors and reduce the risk of fraud',
        'To double the office printing cost',
        'To slow down customer deliveries',
        'To avoid recording bank statements'
      ],
      explanation: 'Segregation of duties ensures no single employee controls both authorization and cash movement.',
      difficulty: 'Applied'
    }
  ],

  commerce_banking_tax: [
    {
      id: 'com_bt1',
      topic: 'Banking Basics',
      question: 'Which institution serves as India’s central bank and regulates monetary policy and currency issue?',
      options: [
        'Reserve Bank of India (RBI)',
        'Securities and Exchange Board of India (SEBI)',
        'NITI Aayog',
        'State Bank of India (SBI)'
      ],
      explanation: 'The Reserve Bank of India (RBI) is India’s central bank responsible for currency issuance, banking regulation, and monetary policy.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_bt2',
      topic: 'Interest Calculations',
      question: 'What is the simple interest earned on Rs. 5,000 invested at 8% per annum for 2 years?',
      options: ['Rs. 800', 'Rs. 400', 'Rs. 1,600', 'Rs. 832'],
      explanation: 'Simple Interest = (P x R x T) / 100 = (5000 x 8 x 2) / 100 = Rs. 800.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_bt3',
      topic: 'Taxation Basics',
      question: 'Under India’s GST system, which tax is classified as an indirect tax paid at the time of buying goods or services?',
      options: [
        'Goods and Services Tax (GST)',
        'Personal Income Tax on salary',
        'Corporate Profit Tax',
        'Capital Gains Tax on shares'
      ],
      explanation: 'GST is collected by sellers from consumers on goods and services, making it an indirect tax.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_bt4',
      topic: 'Taxation Basics',
      question: 'When a trader in Hyderabad sells goods to a buyer in Warangal (both inside Telangana), which GST split applies?',
      options: [
        'CGST + SGST',
        'IGST only',
        'Export Customs Duty',
        'Zero Tax by default on all items'
      ],
      explanation: 'Intra-state supply within the same state is split equally into Central GST (CGST) and State GST (SGST).',
      difficulty: 'Introductory'
    },
    {
      id: 'com_bt5',
      topic: 'Financial Markets',
      question: 'What is the main difference between the primary market and the secondary stock market?',
      options: [
        'Companies issue new shares for the first time in the primary market, while investors trade existing shares in the secondary market',
        'Only government bonds trade in the secondary market',
        'Primary markets operate without SEBI rules',
        'Secondary markets pay interest instead of share prices'
      ],
      explanation: 'An IPO takes place in the primary market to raise fresh capital; daily share trading among investors occurs in the secondary market (NSE/BSE).',
      difficulty: 'Introductory'
    },
    {
      id: 'com_bt6',
      topic: 'Compound Interest',
      question: 'Rs. 10,000 earns 10% interest compounded annually. What is the amount after 2 years?',
      options: ['Rs. 12,100', 'Rs. 12,000', 'Rs. 11,000', 'Rs. 12,200'],
      explanation: 'Year 1: 10,000 + 1,000 = 11,000. Year 2: 11,000 + 10% (1,100) = Rs. 12,100.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_bt7',
      topic: 'Digital Banking',
      question: 'Why do banks require KYC (Know Your Customer) verification when opening an account?',
      options: [
        'To verify identity and prevent money laundering or fraud',
        'To guarantee higher stock market returns',
        'To eliminate ATM PIN requirements',
        'To replace all UPI apps'
      ],
      explanation: 'KYC confirms a customer’s legal identity and address to keep the financial system safe from fraud and illicit transactions.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_bt8',
      topic: 'Inflation & Money',
      question: 'If inflation averages 6% in a year while a savings account pays 3% interest, what happens to the saver’s purchasing power?',
      options: [
        'Purchasing power decreases because prices rose faster than interest earned',
        'Purchasing power doubles automatically',
        'Inflation does not affect goods prices',
        'The bank account balance becomes negative'
      ],
      explanation: 'When inflation exceeds the nominal interest rate, the real return is negative and the money buys fewer goods than before.',
      difficulty: 'Applied'
    },
    {
      id: 'com_bt9',
      topic: 'Investments',
      question: 'Why do financial advisors encourage spreading money across different assets (diversification)?',
      options: [
        'To reduce the risk of losing everything if one single investment performs poorly',
        'To avoid paying any bank charges forever',
        'To guarantee every stock rises every day',
        'To remove the need for keeping financial records'
      ],
      explanation: 'Diversification lowers portfolio volatility because gains in one area can cushion losses in another.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_bt10',
      topic: 'Taxation Concepts',
      question: 'What does TDS (Tax Deducted at Source) accomplish in a salaried job?',
      options: [
        'Tax is deducted directly at the time salary is paid and deposited with the government',
        'The employee receives an extra 10% cash bonus',
        'GST is charged on monthly attendance',
        'Bank loans are automatically forgiven'
      ],
      explanation: 'Under TDS, the payer deducts applicable tax before paying salary/fees and remits it to the tax department on the recipient’s PAN.',
      difficulty: 'Introductory'
    }
  ],

  commerce_comp_analytics: [
    {
      id: 'com_ca1',
      topic: 'Spreadsheets & KPIs',
      question: 'In a spreadsheet table of 100 monthly orders, which function adds sales only for the "Electronics" category?',
      options: ['SUMIF', 'AVERAGE', 'MIN', 'LEN'],
      explanation: 'SUMIF sums numeric cells that match a single specified condition such as Category = "Electronics".',
      difficulty: 'Introductory'
    },
    {
      id: 'com_ca2',
      topic: 'Business Metrics',
      question: 'A store’s monthly revenue grew from Rs. 80,000 to Rs. 1,00,000. What is the percentage growth?',
      options: ['25%', '20%', '15%', '80%'],
      explanation: 'Growth = (100,000 - 80,000) / 80,000 x 100 = 20,000 / 80,000 x 100 = 25%.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_ca3',
      topic: 'Database Tables',
      question: 'In a Customer Orders table, which field makes the best Primary Key to uniquely identify every order?',
      options: [
        'Order_ID (unique code per order)',
        'Customer_City',
        'Order_Date',
        'Payment_Method'
      ],
      explanation: 'Multiple orders can share the same city, date, or payment method, whereas Order_ID is unique for each row.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_ca4',
      topic: 'Data Interpretation',
      question: 'If one boutique customer spends Rs. 50,000 while nine regular customers spend Rs. 500 each, which average best reflects a typical customer?',
      options: [
        'Median (Rs. 500)',
        'Mean (Rs. 5,450)',
        'Maximum (Rs. 50,000)',
        'Range (Rs. 49,500)'
      ],
      explanation: 'Extreme outliers heavily pull up the mean, while the median stays robust and shows what a typical customer spends.',
      difficulty: 'Applied'
    },
    {
      id: 'com_ca5',
      topic: 'Computing Basics',
      question: 'What is the decimal value of the binary number 1010?',
      options: ['10', '8', '12', '5'],
      explanation: '1010 in binary = (1 x 8) + (0 x 4) + (1 x 2) + (0 x 1) = 8 + 2 = 10.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_ca6',
      topic: 'E-Commerce Analytics',
      question: 'If 4,000 visitors view a product page and 120 complete a purchase, what is the conversion rate?',
      options: ['3%', '30%', '0.3%', '12%'],
      explanation: 'Conversion rate = (120 / 4,000) x 100 = 3%.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_ca7',
      topic: 'Data Visualization',
      question: 'Which chart type is best for showing how total monthly revenue changed continuously over 12 months?',
      options: [
        'Line chart',
        '3D Pie chart',
        'Radar chart',
        'Single donut slice'
      ],
      explanation: 'Line charts clearly depict trends and upward/downward changes across ordered time intervals.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_ca8',
      topic: 'Data Quality',
      question: 'In a sales spreadsheet, dates appear mixed as "12/05/2025" and "May 12 2025". What step is needed before monthly grouping?',
      options: [
        'Data cleaning and standardizing date formats',
        'Deleting all customer names',
        'Changing currency symbols to percentages',
        'Doubling every sales amount'
      ],
      explanation: 'Standardizing inconsistent formats during data cleaning prevents broken sorting and wrong monthly totals.',
      difficulty: 'Introductory'
    },
    {
      id: 'com_ca9',
      topic: 'SQL Filtering Logic',
      question: 'You want only rows from an Orders table where City is "Pune" AND Amount > 500. Which logical operator is required?',
      options: ['AND', 'OR', 'NOT', 'DIVIDE'],
      explanation: 'AND requires both conditions (City = "Pune" and Amount > 500) to be true simultaneously.',
      difficulty: 'Foundation'
    },
    {
      id: 'com_ca10',
      topic: 'Automation Ethics',
      question: 'Why should an organization keep regular off-site or cloud backups of accounting records?',
      options: [
        'To recover data safely if a computer crashes, gets stolen, or suffers ransomware',
        'To slow down spreadsheet opening speed',
        'To avoid charging customers for items',
        'To disable internet connections permanently'
      ],
      explanation: 'Backups protect business continuity against hardware failure, accidental deletion, or cyber incidents.',
      difficulty: 'Introductory'
    }
  ],

  // ---------------------------------------------------------------------------
  // B. MANAGEMENT (BBA)
  // ---------------------------------------------------------------------------
  management_core: [
    {
      id: 'mgt_c1',
      topic: 'Management Functions',
      question: 'Which sequence best represents the core cycle of business management?',
      options: [
        'Planning -> Organizing -> Leading -> Controlling',
        'Controlling -> Guessing -> Spending -> Closing',
        'Advertising -> Hiring -> Ignoring -> Deleting',
        'Borrowing -> Printing -> Distributing -> Stopping'
      ],
      explanation: 'Modern management rests on four core functions: setting goals (Planning), arranging resources (Organizing), guiding people (Leading), and tracking results (Controlling).',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_c2',
      topic: 'Strategic Analysis',
      question: 'In a SWOT analysis, what do "S" and "T" stand for?',
      options: [
        'Strengths (internal) and Threats (external)',
        'Sales and Taxes',
        'Supplies and Transport',
        'Salaries and Targets'
      ],
      explanation: 'SWOT examines internal Strengths & Weaknesses alongside external Opportunities & Threats.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_c3',
      topic: 'Business Economics',
      question: 'A student chooses to work part-time instead of attending an optional paid workshop. What is the "opportunity cost" of working?',
      options: [
        'The value of skills and benefits missed by skipping the workshop',
        'The bus ticket paid to reach work',
        'Zero, because working earns money',
        'The total salary earned during the shift'
      ],
      explanation: 'Opportunity cost is the value of the next-best alternative foregone when making a decision.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_c4',
      topic: 'Entrepreneurship & MVP',
      question: 'Why do startup founders build a Minimum Viable Product (MVP) before investing heavily?',
      options: [
        'To test whether real customers actually want the solution using minimal time and money',
        'To avoid talking to any customers before launch',
        'To hire 100 executives on day one',
        'To make the product impossible to update'
      ],
      explanation: 'An MVP validates core customer value quickly and reveals feedback before large capital is spent.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_c5',
      topic: 'Unit Economics',
      question: 'A T-shirt brand sells a shirt for Rs. 600. Fabric and printing cost Rs. 350 per shirt, and delivery costs Rs. 50. What is the contribution margin per shirt?',
      options: ['Rs. 200', 'Rs. 250', 'Rs. 350', 'Rs. 600'],
      explanation: 'Variable cost = 350 + 50 = Rs. 400. Contribution margin = 600 - 400 = Rs. 200 per shirt.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_c6',
      topic: 'Global Trade',
      question: 'If 1 US Dollar strengthens from Rs. 80 to Rs. 85, how does it affect an Indian IT firm earning revenue in USD?',
      options: [
        'It receives more rupees per dollar earned, increasing rupee revenue',
        'Its dollar contracts become invalid immediately',
        'Indian exports become more expensive in dollars',
        'It pays zero salaries in India'
      ],
      explanation: 'When the rupee depreciates against the dollar, each USD earned converts into more Indian rupees for exporters.',
      difficulty: 'Applied'
    },
    {
      id: 'mgt_c7',
      topic: 'Organizational Structure',
      question: 'What does "Span of Control" mean in management?',
      options: [
        'The number of subordinates who report directly to one manager',
        'The physical square footage of an office floor',
        'The total annual tax rate of a company',
        'The maximum height of factory shelves'
      ],
      explanation: 'Span of control describes how many direct reports a manager effectively supervises.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_c8',
      topic: 'Project Planning',
      question: 'Why is setting SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound) useful for a team?',
      options: [
        'It clarifies exact deliverables and deadlines so progress can be measured fairly',
        'It removes the need for communication between team members',
        'It allows deadlines to stay undefined forever',
        'It doubles project expenses intentionally'
      ],
      explanation: 'SMART criteria turn vague wishes into clear targets with measurable outcomes and timelines.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_c9',
      topic: 'Working Capital',
      question: 'Why can a profitable business still face a cash-flow crisis?',
      options: [
        'Customers have not paid their credit bills yet while supplier and salary bills are due immediately',
        'Profit and cash always equal zero in accounting',
        'Having high cash automatically creates losses',
        'Suppliers never charge for raw materials'
      ],
      explanation: 'Profit is recorded on accrual sales, whereas day-to-day survival depends on actual cash coming in on time.',
      difficulty: 'Applied'
    },
    {
      id: 'mgt_c10',
      topic: 'Corporate Ethics',
      question: 'What is Corporate Social Responsibility (CSR)?',
      options: [
        'A company’s voluntary and statutory commitment to operate ethically and contribute positively to society and the environment',
        'Increasing product prices during festivals',
        'Replacing customer support with silence',
        'Avoiding employee safety equipment'
      ],
      explanation: 'CSR balances business profitability with community welfare, environmental stewardship, and ethical practices.',
      difficulty: 'Introductory'
    }
  ],

  management_marketing_hr: [
    {
      id: 'mgt_mh1',
      topic: 'Marketing Mix',
      question: 'In marketing’s traditional 4Ps framework, what do the four Ps represent?',
      options: [
        'Product, Price, Place, Promotion',
        'People, Paper, Profit, Patent',
        'Planning, Production, Payroll, Policy',
        'Purchase, Parcel, Post, Payment'
      ],
      explanation: 'The classic 4Ps marketing mix balances what you sell (Product), cost (Price), distribution (Place), and communication (Promotion).',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_mh2',
      topic: 'STP Strategy',
      question: 'A headphone company designs sweat-proof earbuds specifically for daily joggers. Which marketing concept is this?',
      options: [
        'Segmentation and Targeting',
        'Monopoly Pricing',
        'Inventory Dumping',
        'Vertical Integration'
      ],
      explanation: 'Dividing the broad market into a distinct group (joggers) and tailoring a product for them is Segmentation & Targeting.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_mh3',
      topic: 'Digital Marketing Metrics',
      question: 'An online ad gets 2,000 views (impressions) and 60 clicks. What is the Click-Through Rate (CTR)?',
      options: ['3%', '30%', '0.3%', '6%'],
      explanation: 'CTR = (Clicks / Impressions) x 100 = (60 / 2,000) x 100 = 3%.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_mh4',
      topic: 'Consumer Research',
      question: 'Which survey question avoids leading the respondent into a biased answer?',
      options: [
        '"How satisfied or dissatisfied were you with the app speed?"',
        '"Don’t you agree our app is faster than every rival?"',
        '"Why is our competitor’s app so terrible?"',
        '"Isn’t our new logo obviously amazing?"'
      ],
      explanation: 'Neutral wording invites honest feedback instead of nudging the customer toward a flattering answer.',
      difficulty: 'Applied'
    },
    {
      id: 'mgt_mh5',
      topic: 'Human Resources',
      question: 'What is the primary goal of a structured employee onboarding program?',
      options: [
        'To help new hires understand their role, tools, culture, and expectations smoothly',
        'To test how long a new employee can work without training',
        'To reduce the company’s product variety',
        'To replace salary contracts'
      ],
      explanation: 'Effective onboarding accelerates confidence, productivity, and early retention for new team members.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_mh6',
      topic: 'People & Motivation',
      question: 'In a team workplace, which is an example of intrinsic motivation rather than extrinsic reward?',
      options: [
        'Feeling proud of solving a meaningful problem and learning a new skill',
        'Receiving an annual cash bonus',
        'Winning a gift voucher',
        'Getting overtime pay'
      ],
      explanation: 'Intrinsic motivation comes from internal satisfaction, mastery, and purpose rather than external prizes or money.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_mh7',
      topic: 'Customer Retention',
      question: 'Why do businesses focus heavily on retaining existing customers rather than only finding new ones?',
      options: [
        'Retaining happy customers costs much less than acquiring brand-new buyers and encourages repeat orders',
        'Existing customers never ask for support',
        'New customers are legally barred from buying twice',
        'Repeat customers pay zero tax'
      ],
      explanation: 'Acquisition requires heavy ad and outreach spend, whereas loyal customers generate repeat revenue and referrals.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_mh8',
      topic: 'HR Metrics',
      question: 'A company starts the year with 200 employees and 20 leave during the year (average headcount 200). What is the annual attrition rate?',
      options: ['10%', '20%', '5%', '12%'],
      explanation: 'Attrition rate = (20 / 200) x 100 = 10%.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_mh9',
      topic: 'SEO & Search Intent',
      question: 'In digital marketing, why is Search Engine Optimization (SEO) considered an organic channel?',
      options: [
        'It earns unpaid search visibility by matching helpful content to what users search for',
        'It requires paying Google for every individual click',
        'It works only via printed newspapers',
        'It blocks mobile phone traffic'
      ],
      explanation: 'SEO improves unpaid rankings through relevant content, technical clarity, and user trust rather than per-click ad bids.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_mh10',
      topic: 'Conflict Resolution',
      question: 'Two team members disagree strongly on how to design a campaign. What should a good HR/team lead do first?',
      options: [
        'Listen to both sides calmly and refocus the discussion on shared customer goals and evidence',
        'Cancel the entire project without asking why',
        'Ignore the conflict until the deadline passes',
        'Immediately penalize both without hearing them'
      ],
      explanation: 'Constructive listening and tying options back to data and shared objectives resolves conflict professionally.',
      difficulty: 'Applied'
    }
  ],

  management_analytics_ops: [
    {
      id: 'mgt_ao1',
      topic: 'Operations Flow',
      question: 'In a café, taking orders takes 1 minute, brewing coffee takes 4 minutes, and handing it over takes 30 seconds. Which step is the bottleneck?',
      options: [
        'Brewing coffee (4 minutes)',
        'Taking orders (1 minute)',
        'Handing over coffee (30 seconds)',
        'Walking to the counter'
      ],
      explanation: 'The bottleneck is the slowest stage (4 minutes) that limits the maximum throughput of the entire process.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_ao2',
      topic: 'Inventory Management',
      question: 'A campus store sells 20 notebooks per day and takes 4 days to receive a new supplier delivery. At minimum, at what stock level should it reorder (excluding extra safety buffer)?',
      options: ['80 notebooks', '24 notebooks', '5 notebooks', '100 notebooks'],
      explanation: 'Basic Reorder Point = Daily Demand x Lead Time = 20 x 4 = 80 notebooks.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_ao3',
      topic: 'Lean Thinking',
      question: 'Why do manufacturers keep "safety stock" in addition to average lead-time stock?',
      options: [
        'To protect against sudden spikes in customer demand or late supplier deliveries',
        'To increase warehouse dust intentionally',
        'To make products expire faster',
        'To avoid counting inventory'
      ],
      explanation: 'Safety stock acts as a buffer against unexpected delays or demand surges.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_ao4',
      topic: 'Quality & Root Cause',
      question: 'What is the purpose of the "5 Whys" technique in operations management?',
      options: [
        'To dig past surface symptoms and find the underlying root cause of a recurring problem',
        'To ask customers five unrelated personal questions',
        'To increase packaging layers fivefold',
        'To delay equipment repair by five days'
      ],
      explanation: 'Repeatedly asking "why" uncovers systemic causes (like missing checklists or training) rather than blaming individuals.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_ao5',
      topic: 'Analytics & Causation',
      question: 'Ice cream sales and sunscreen sales both rise sharply in May. Which conclusion is logically accurate?',
      options: [
        'Both correlate because a third factor (hot summer weather) drives both',
        'Eating ice cream directly causes sunburn',
        'Buying sunscreen forces people to buy ice cream',
        'The data must be completely fabricated'
      ],
      explanation: 'Correlation does not prove causation; seasonal summer heat is the confounding variable influencing both.',
      difficulty: 'Applied'
    },
    {
      id: 'mgt_ao6',
      topic: 'Cycle Time & Capacity',
      question: 'If a packing station completes 1 parcel every 2 minutes, how many parcels can it pack in an uninterrupted 3-hour shift?',
      options: ['90 parcels', '60 parcels', '180 parcels', '45 parcels'],
      explanation: '3 hours = 180 minutes. At 2 minutes per parcel, capacity = 180 / 2 = 90 parcels.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_ao7',
      topic: 'Supply Chain',
      question: 'Which sequence correctly traces a typical physical product supply chain?',
      options: [
        'Raw Material Supplier -> Manufacturer -> Distributor/Warehouse -> Retailer -> Customer',
        'Customer -> Retailer -> Raw Material Supplier -> Factory',
        'Warehouse -> Raw Material -> Customer -> Supplier',
        'Retailer -> Factory -> Customer -> Customs'
      ],
      explanation: 'Materials move upstream from raw suppliers through manufacturing and distribution down to end consumers.',
      difficulty: 'Introductory'
    },
    {
      id: 'mgt_ao8',
      topic: 'Funnel Analytics',
      question: 'Out of 1,000 app signups, 600 verify email and 150 complete their first order. Where is the larger percentage drop-off?',
      options: [
        'Between email verification and first order (75% drop of remaining users)',
        'Between signup and email verification (40% drop)',
        'Zero users dropped off',
        'More users ordered than signed up'
      ],
      explanation: 'From 1,000 to 600 is a 40% drop; from 600 to 150 drops 450 users (75% of verified users).',
      difficulty: 'Applied'
    },
    {
      id: 'mgt_ao9',
      topic: 'Decision Analysis',
      question: 'Option A has a 50% chance of Rs. 1,000 gain and 50% chance of Rs. 200 gain. What is its expected value?',
      options: ['Rs. 600', 'Rs. 1,200', 'Rs. 500', 'Rs. 400'],
      explanation: 'Expected value = (0.5 x 1,000) + (0.5 x 200) = 500 + 100 = Rs. 600.',
      difficulty: 'Foundation'
    },
    {
      id: 'mgt_ao10',
      topic: 'KPI Design',
      question: 'A delivery company wants faster parcel arrivals without damaging items. Which pair of KPIs prevents gaming the system?',
      options: [
        'On-time delivery percentage paired with damaged-parcel rate',
        'Speed of driving only',
        'Number of horn honks per trip',
        'Fuel tank cap color'
      ],
      explanation: 'Balancing speed metrics with quality/damage metrics ensures riders do not rush recklessly.',
      difficulty: 'Applied'
    }
  ],

  // ---------------------------------------------------------------------------
  // C. ARTS & HUMANITIES (BA) — 15+ each for standalone bank coverage
  // ---------------------------------------------------------------------------
  arts_economics_polity: [
    {
      id: 'art_ep1',
      topic: 'Microeconomics',
      question: 'What is the fundamental economic problem faced by every society?',
      options: [
        'Unlimited human wants versus scarce (limited) resources',
        'Too many factories and zero consumers',
        'Money growing faster than trees',
        'Absence of international borders'
      ],
      explanation: 'Economics studies how individuals and societies allocate scarce land, labor, and capital among competing wants.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep2',
      topic: 'Macroeconomics',
      question: 'What does Gross Domestic Product (GDP) measure?',
      options: [
        'The total market value of all final goods and services produced within a country in a given period',
        'Only the cash stored inside private household safes',
        'Total population divided by land area',
        'Government tax penalties collected from traffic fines'
      ],
      explanation: 'GDP tracks final domestic production (counting final goods only, avoiding double-counting raw materials).',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep3',
      topic: 'Inflation & Policy',
      question: 'If tea and coffee are substitutes, what usually happens to coffee demand when tea prices double?',
      options: [
        'Demand for coffee increases as buyers switch away from expensive tea',
        'Demand for coffee drops to zero',
        'Coffee trees stop growing immediately',
        'Tea and coffee prices must become identical'
      ],
      explanation: 'When the price of a substitute rises, many consumers switch to the relatively cheaper alternative.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep4',
      topic: 'Public Finance',
      question: 'What is the difference between a progressive income tax and a regressive tax?',
      options: [
        'A progressive tax charges higher tax rates as income rises, whereas a regressive tax takes a larger share from lower-income earners',
        'A progressive tax applies only to agricultural exports',
        'A regressive tax means taxes are collected backwards in December',
        'Both mean every citizen pays the exact same rupee amount'
      ],
      explanation: 'Income tax slabs in India are progressive because higher income brackets attract higher tax percentages.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ep5',
      topic: 'Indian Constitution',
      question: 'Which part of the Indian Constitution guarantees Fundamental Rights such as Right to Equality and Freedom of Speech?',
      options: ['Part III (Articles 12–35)', 'Part IX (Panchayats)', 'Part XX (Amendments)', 'First Schedule'],
      explanation: 'Part III enshrines enforceable Fundamental Rights protecting citizens against arbitrary state action.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep6',
      topic: 'Federalism',
      question: 'In India’s Seventh Schedule, subjects like Defense and Foreign Affairs belong to which list?',
      options: ['Union List', 'State List', 'Concurrent List', 'Municipal Register'],
      explanation: 'National matters requiring uniform policy (Defense, Currency, Foreign Affairs) sit under the Union List (Parliament).',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep7',
      topic: 'Democratic Institutions',
      question: 'Why does a democratic constitution divide government into Legislature, Executive, and Judiciary?',
      options: [
        'To ensure separation of powers and checks and balances so no single branch holds unchecked authority',
        'To make elections happen every week',
        'To stop laws from ever being updated',
        'To give courts control over private grocery prices'
      ],
      explanation: 'Separation of powers prevents concentration of authority: Legislature makes laws, Executive implements them, and Judiciary reviews fairness.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep8',
      topic: 'Local Governance',
      question: 'Which Constitutional Amendments gave constitutional status to Panchayati Raj institutions and Urban Municipalities?',
      options: [
        '73rd and 74th Amendments',
        '1st and 2nd Amendments',
        '42nd and 44th Amendments',
        '101st Amendment'
      ],
      explanation: 'The 73rd Amendment strengthened rural Panchayats and the 74th Amendment empowered urban local bodies in 1992.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ep9',
      topic: 'Right to Information',
      question: 'How does India’s Right to Information (RTI) Act strengthen public administration?',
      options: [
        'It empowers citizens to request official public records, increasing transparency and accountability',
        'It grants free internet routers to all offices',
        'It cancels annual government budgets',
        'It allows private firms to skip safety inspections'
      ],
      explanation: 'RTI lets citizens inspect public spending, decisions, and service delays, curbing opacity in governance.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ep10',
      topic: 'Political Concepts',
      question: 'In political theory, what does "Secularism" in the Indian constitutional context primarily mean?',
      options: [
        'The state has no official religion and treats all religions with equal respect and neutrality',
        'Citizens are prohibited from celebrating festivals',
        'Only one majority religion receives legal protection',
        'Parliament cannot pass social welfare laws'
      ],
      explanation: 'Indian secularism guarantees freedom of conscience and equal protection for all faiths while allowing principled state reform.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep11',
      topic: 'Monetary Policy',
      question: 'When inflation is rising too fast, what does a central bank like RBI typically do to interest rates (repo rate)?',
      options: [
        'Raise interest rates to cool excessive borrowing and spending',
        'Print unlimited currency notes immediately',
        'Lower interest rates to zero overnight',
        'Ban digital banking transactions'
      ],
      explanation: 'Higher repo rates make borrowing costlier, slowing demand and helping bring inflation back toward target.',
      difficulty: 'Applied'
    },
    {
      id: 'art_ep12',
      topic: 'International Relations',
      question: 'What is the main purpose of multilateral organizations like the United Nations (UN)?',
      options: [
        'To promote international peace, diplomacy, human rights, and cooperative problem-solving among sovereign nations',
        'To act as a single world tax collector',
        'To abolish every member country’s parliament',
        'To regulate local municipal bus fares'
      ],
      explanation: 'The UN provides a diplomatic forum for conflict prevention, humanitarian relief, and global development goals.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ep13',
      topic: 'Public Administration',
      question: 'What is a "Citizen’s Charter" published by a government department?',
      options: [
        'A public commitment stating service standards, timelines, and grievance redressal channels for citizens',
        'A passport issued only to elected ministers',
        'A private company’s stock prospectus',
        'A confidential military manual'
      ],
      explanation: 'Citizen’s Charters inform citizens how long a service (like issuing a certificate) should take and whom to contact if delayed.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ep14',
      topic: 'Economic Indicators',
      question: 'Between Nominal GDP and Real GDP, which one gives a truer picture of actual growth in goods produced over time?',
      options: [
        'Real GDP, because it adjusts for price inflation',
        'Nominal GDP, because it ignores output changes',
        'Both are always identical every year',
        'Neither includes manufacturing or agriculture'
      ],
      explanation: 'Real GDP uses constant base-year prices, stripping out inflation so output volume growth is clear.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ep15',
      topic: 'Electoral Democracy',
      question: 'Why is an independent Election Commission crucial in a parliamentary democracy?',
      options: [
        'To conduct free, fair, and impartial elections without pressure from the ruling party',
        'To appoint judges to district courts',
        'To draft the annual railway timetable',
        'To decide university exam syllabi'
      ],
      explanation: 'An autonomous Election Commission ensures level-playing-field rules, fair voter rolls, and credible election outcomes.',
      difficulty: 'Foundation'
    }
  ],

  arts_psychology_sociology: [
    {
      id: 'art_ps1',
      topic: 'Cognitive Psychology',
      question: 'Why does spaced repetition (reviewing material across 4 separate days) beat one 4-hour cramming session before an exam?',
      options: [
        'Each spaced recall strengthens neural memory consolidation over time',
        'Cramming erases the alphabet from long-term memory',
        'Books weigh less when read slowly',
        'Spaced repetition removes the need for sleep'
      ],
      explanation: 'The spacing effect strengthens long-term memory retrieval pathways far more effectively than massed cramming.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ps2',
      topic: 'Research Methods',
      question: 'In an experiment testing whether background music affects math test scores, what is the "independent variable"?',
      options: [
        'Presence or absence of background music (manipulated by researcher)',
        'The student’s resulting math score',
        'The classroom wall color',
        'The date the school opened'
      ],
      explanation: 'The independent variable is the factor intentionally varied (music condition), while the dependent variable is the measured score.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps3',
      topic: 'Learning Theories',
      question: 'A student studies regularly because they feel proud when solving difficult problems, and receives verbal praise from a mentor. In operant conditioning, praise acts as:',
      options: [
        'Positive reinforcement',
        'Classical extinction',
        'Sensory adaptation',
        'Punishment'
      ],
      explanation: 'Positive reinforcement adds a pleasant stimulus (praise) after a behavior, increasing the likelihood the behavior repeats.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps4',
      topic: 'Human Memory',
      question: 'Approximately how long does information remain in unaided Working (Short-Term) Memory if not rehearsed?',
      options: [
        'About 15 to 30 seconds',
        'About 10 years automatically',
        'At least 6 months',
        'Less than 1 millisecond'
      ],
      explanation: 'Short-term/working memory holds ~5–9 chunks for roughly 15–30 seconds unless actively rehearsed or encoded.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps5',
      topic: 'Research Ethics',
      question: 'Before starting a psychology study with college volunteers, what is mandatory ethically?',
      options: [
        'Obtaining informed consent and protecting participant confidentiality',
        'Publishing participants’ private phone numbers online',
        'Forcing participants to continue even if distressed',
        'Hiding the fact that any data is being recorded permanently'
      ],
      explanation: 'Informed consent, voluntary participation, and privacy protection are cornerstones of ethical human research.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ps6',
      topic: 'Stress & Coping',
      question: 'Which coping strategy is "problem-focused coping" before a tough exam?',
      options: [
        'Creating a structured study schedule and practicing weak topics',
        'Pretending the exam date does not exist',
        'Sleeping all day to avoid looking at textbooks',
        'Blaming friends for noisy weather'
      ],
      explanation: 'Problem-focused coping directly addresses the source of stress through action and planning.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ps7',
      topic: 'Cognitive Biases',
      question: 'When someone notices only news articles that agree with their existing opinion and ignores contradictory evidence, this is called:',
      options: [
        'Confirmation bias',
        'Procedural memory',
        'Classical conditioning',
        'Social mobility'
      ],
      explanation: 'Confirmation bias is the tendency to search for or interpret information in ways that confirm preexisting beliefs.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps8',
      topic: 'Sociological Imagination',
      question: 'What did sociologist C. Wright Mills mean by the "Sociological Imagination"?',
      options: [
        'Connecting personal troubles (like individual unemployment) to broader social and economic structures',
        'Writing fictional fantasy novels',
        'Ignoring historical context completely',
        'Studying only brain neurons under a microscope'
      ],
      explanation: 'Sociological imagination helps us see how individual experiences intersect with larger social forces and history.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps9',
      topic: 'Socialization',
      question: 'Which institution is typically the primary agent of socialization in early childhood?',
      options: ['The family', 'Stock exchange', 'University alumni clubs', 'Municipal tax office'],
      explanation: 'Families introduce language, norms, emotional habits, and cultural values during earliest childhood.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ps10',
      topic: 'Social Norms',
      question: 'In sociology, what distinguishes "mores" from everyday "folkways"?',
      options: [
        'Mores carry strong moral significance for society, whereas folkways are polite everyday customs',
        'Folkways are punishable by Supreme Court imprisonment',
        'Mores apply only to restaurant seating',
        'There is zero difference between customs and laws'
      ],
      explanation: 'Violating folkways (like dress etiquette) feels rude, while violating mores (like honesty or non-violence) breaches deep moral norms.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps11',
      topic: 'Social Stratification',
      question: 'When a daughter of a daily-wage worker earns a university scholarship and becomes an engineer, sociologists describe this as:',
      options: [
        'Upward intergenerational social mobility',
        'Cultural stagnation',
        'Primary socialization failure',
        'Urban sprawl'
      ],
      explanation: 'Intergenerational mobility compares a child’s socioeconomic position relative to their parents.',
      difficulty: 'Applied'
    },
    {
      id: 'art_ps12',
      topic: 'Urbanization',
      question: 'Which trend commonly accompanies rapid rural-to-urban migration in India?',
      options: [
        'Growth of nuclear households, service-sector jobs, and pressure on housing and transit',
        'Complete disappearance of cities',
        'End of all digital communication',
        'Decrease in urban population density to zero'
      ],
      explanation: 'Urbanization shifts employment toward industry/services while creating housing, transport, and infrastructure challenges.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ps13',
      topic: 'Qualitative Research',
      question: 'Why do sociologists use open-ended interviews alongside numeric surveys?',
      options: [
        'To understand deeper lived experiences, meanings, and "why" behind numbers',
        'Because numbers cannot be added together',
        'To avoid recording any observations',
        'To replace scientific ethics'
      ],
      explanation: 'Quantitative surveys reveal patterns ("how many"), while qualitative interviews uncover motivations and context ("why").',
      difficulty: 'Introductory'
    },
    {
      id: 'art_ps14',
      topic: 'Attention & Perception',
      question: 'Why is texting while walking or driving dangerous even for experienced people?',
      options: [
        'Human attention has limited capacity, so switching between tasks slows reaction time dramatically',
        'Phone screens emit gravity waves',
        'Eyes physically disconnect from the optic nerve',
        'Walking requires zero brain processing'
      ],
      explanation: 'Divided attention creates cognitive bottlenecks ("inattentional blindness"), missing sudden hazards.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_ps15',
      topic: 'Social Institutions',
      question: 'In sociology, what makes education a core "social institution"?',
      options: [
        'It transmits knowledge, skills, civic values, and social integration systematically across generations',
        'It exists purely inside shopping malls',
        'It replaces all family relationships permanently',
        'It avoids structured roles and norms'
      ],
      explanation: 'Social institutions are enduring patterns of beliefs and practices organized to meet essential societal needs.',
      difficulty: 'Foundation'
    }
  ],

  arts_history_geography: [
    {
      id: 'art_hg1',
      topic: 'Historical Methods',
      question: 'Which of the following is a PRIMARY historical source for studying India’s 1947 independence?',
      options: [
        'A speech transcript or newspaper published in August 1947',
        'A 2022 college textbook chapter summarizing 1947',
        'A modern historical drama film made in 2015',
        'An encyclopedia article written in 2010'
      ],
      explanation: 'Primary sources are firsthand artifacts, letters, speeches, or records created during the actual period under study.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg2',
      topic: 'Ancient Indian History',
      question: 'Which urban planning feature is the Harappan (Indus Valley) Civilization especially famous for?',
      options: [
        'Grid-pattern streets, baked-brick houses, and covered drainage systems',
        'Steel skyscrapers and railways',
        'Paper currency notes printed in factories',
        'Gunpowder cannons'
      ],
      explanation: 'Cities like Mohenjo-daro and Harappa showcased advanced civic sanitation, standardized bricks, and grid layouts.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg3',
      topic: 'Mauryan History',
      question: 'Why are Emperor Ashoka’s rock and pillar edicts valuable to historians?',
      options: [
        'They provide direct contemporary evidence of Mauryan governance, Dhamma, and welfare policies',
        'They contain recipes for modern vaccines',
        'They were carved during the 19th century',
        'They record cricket match scores'
      ],
      explanation: 'Ashoka’s inscriptions across the subcontinent offer direct epigraphic testimony about his state policy and ethics.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg4',
      topic: 'Modern Indian History',
      question: 'What was the main objective of the 1930 Dandi Salt March led by Mahatma Gandhi?',
      options: [
        'To peacefully defy the British salt monopoly and spark mass civil disobedience',
        'To open a railway line between Delhi and Kolkata',
        'To export Indian coal to Europe',
        'To establish a new tax on farmers'
      ],
      explanation: 'Salt affected every household; breaking the salt tax peacefully united Indians nationwide in the Civil Disobedience Movement.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg5',
      topic: 'World History',
      question: 'Which transformation defined the 18th–19th century Industrial Revolution in Europe?',
      options: [
        'Transition from hand-crafted artisan production to steam-powered factory manufacturing',
        'Abandonment of all cities in favor of hunting',
        'Invention of smartphones and fiber internet',
        'Disappearance of iron and coal mining'
      ],
      explanation: 'Mechanization, steam engines, railways, and factory systems reshaped economies, labor, and global trade.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg6',
      topic: 'Historical Bias',
      question: 'Why should a historian compare multiple sources from different viewpoints before drawing conclusions?',
      options: [
        'Because individual authors may carry political biases, omissions, or incomplete perspectives',
        'Because primary sources are always false',
        'To make timelines intentionally confusing',
        'Because dates are impossible to verify'
      ],
      explanation: 'Corroborating cross-evidence exposes propaganda or blind spots and yields a balanced historical interpretation.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_hg7',
      topic: 'Map Scales',
      question: 'On a map with a scale of 1 cm = 5 km, what ground distance does a 6 cm road represent?',
      options: ['30 km', '11 km', '1.2 km', '60 km'],
      explanation: 'Ground distance = 6 cm x 5 km/cm = 30 km.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg8',
      topic: 'Coordinates & Earth',
      question: 'Which imaginary line divides Earth into Northern and Southern Hemispheres (0° latitude)?',
      options: ['Equator', 'Prime Meridian', 'Tropic of Cancer', 'International Date Line'],
      explanation: 'The Equator marks 0° latitude separating north and south, while the Prime Meridian marks 0° longitude.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg9',
      topic: 'Indian Monsoon',
      question: 'Why does India’s southwest monsoon bring heavy rainfall along the Western Ghats from June to September?',
      options: [
        'Moisture-laden winds from the Arabian Sea rise over the Western Ghats, cool, and condense (orographic rain)',
        'Melting Arctic ice flows directly across Gujarat',
        'Ocean water evaporates only inside deserts',
        'Winter snowstorms blow southward from Sri Lanka'
      ],
      explanation: 'As warm humid winds hit the Western Ghats barrier, adiabatic cooling triggers heavy orographic rainfall on the windward slope.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg10',
      topic: 'Plate Tectonics',
      question: 'How were the Himalayan mountain ranges formed geologically?',
      options: [
        'Collision of the Indian tectonic plate with the Eurasian plate, crumpling crust upward',
        'Cooling of a single volcano in central Maharashtra',
        'Erosion caused by the Kaveri river',
        'Meteorite impacts 500 years ago'
      ],
      explanation: 'Continental-continental convergence folded marine sediments and crust into the young fold Himalayas.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg11',
      topic: 'Indian Soil & Agriculture',
      question: 'Which fertile soil found in the Deccan Trap (Maharashtra/Telangana/MP) is ideal for cotton because of its moisture retention?',
      options: [
        'Black (Regur) soil',
        'Desert sandy soil',
        'Mountain peat soil',
        'Coastal saline mud'
      ],
      explanation: 'Volcanic basaltic Black (Regur) clay soil swells when wet, retains moisture, and supports cotton cultivation.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg12',
      topic: 'Human Geography',
      question: 'Why are river valleys like the Ganga-Brahmaputra plains among the most densely populated regions in the world?',
      options: [
        'Flat terrain, fertile alluvial soil, and reliable freshwater support intensive agriculture and transport',
        'Extreme freezing temperatures prevent farming',
        'Absence of any rainfall year-round',
        'Dense rocky cliffs restrict settlement'
      ],
      explanation: 'Alluvial plains supply fertile soil, flat building land, and water access for crops, cities, and trade.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_hg13',
      topic: 'GIS & Contours',
      question: 'On a topographic map, what do closely spaced contour lines indicate?',
      options: [
        'A steep mountain slope or cliff',
        'A completely flat desert plain',
        'Deep ocean currents',
        'Annual rainfall in millimeters'
      ],
      explanation: 'Contour lines join equal elevations; tightly packed lines mean elevation changes rapidly over a short distance (steep slope).',
      difficulty: 'Introductory'
    },
    {
      id: 'art_hg14',
      topic: 'Colonial Economy',
      question: 'How did British colonial economic policy alter India’s textile craft sector in the 19th century?',
      options: [
        'India shifted from exporting fine handloom textiles to exporting raw cotton and importing British factory cloth',
        'India became the sole supplier of steam engines to London',
        'Handloom weavers received duty-free access across all Europe',
        'Cotton farming was banned completely across India'
      ],
      explanation: 'Industrial tariff policies undercut Indian weavers, turning India primarily into a raw-material supplier and captive market.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_hg15',
      topic: 'Climate & Latitudes',
      question: 'Why are hill stations like Ooty or Shimla cooler than nearby plains at the same latitude?',
      options: [
        'Higher altitude reduces air temperature at roughly 6.5°C per 1,000 meters (normal lapse rate)',
        'They sit directly on the Equator',
        'Clouds block all oxygen molecules',
        'Rivers freeze solid in summer'
      ],
      explanation: 'Air is heated mainly from Earth’s surface below and expands as it rises, making higher altitudes noticeably cooler.',
      difficulty: 'Foundation'
    }
  ],

  arts_english_media: [
    {
      id: 'art_em1',
      topic: 'Literary Devices',
      question: 'Identify the figure of speech in: "Time is a thief that steals our hurried days."',
      options: ['Metaphor', 'Simile', 'Onomatopoeia', 'Alliteration'],
      explanation: 'A metaphor directly equates two unlike things ("Time is a thief") without using "like" or "as".',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em2',
      topic: 'Grammar & Precision',
      question: 'Choose the grammatically correct sentence:',
      options: [
        'Neither the teacher nor the students were late for the seminar.',
        'Neither the teacher nor the students was late for the seminar.',
        'Neither the teacher or the students were late for the seminar.',
        'Neither the teacher nor the students is being late yesterday.'
      ],
      explanation: 'With "neither...nor", the verb agrees with the nearer subject ("students", plural -> "were").',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em3',
      topic: 'Journalism Basics',
      question: 'In news writing, what is the "Inverted Pyramid" structure?',
      options: [
        'Presenting the most important facts (Who, What, Where, When, Why) in the opening lead before background details',
        'Hiding the main event until the final paragraph',
        'Writing every headline backward',
        'Replacing facts with unverified rumors'
      ],
      explanation: 'Readers and editors immediately grasp the core news in the first paragraph even if they stop reading halfway.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_em4',
      topic: 'Media Literacy',
      question: 'Before sharing a dramatic breaking news post on social media, what is the most responsible verification step?',
      options: [
        'Cross-check the claim against credible primary sources or multiple established news outlets',
        'Share immediately if the headline uses all-capital letters',
        'Trust it purely because it has 10,000 likes',
        'Ignore the publication date and author'
      ],
      explanation: 'Lateral reading and checking original sources prevent spreading misinformation and out-of-context claims.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em5',
      topic: 'Academic Writing',
      question: 'What is the role of a thesis statement in an analytical essay?',
      options: [
        'It states the central argument clearly and previews how the essay will support it',
        'It lists the author’s home address',
        'It summarizes the page numbers of the bibliography',
        'It apologizes for writing the essay'
      ],
      explanation: 'A crisp thesis anchors every paragraph around one coherent argument supported by textual or factual evidence.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em6',
      topic: 'Literary Tone & Irony',
      question: 'A character steps out into a torrential storm and sighs, "What a lovely afternoon for a picnic." This is an example of:',
      options: ['Verbal irony', 'Hyperbole', 'Personification', 'Allusion'],
      explanation: 'Verbal irony occurs when a speaker intentionally states the opposite of the literal situation for emphasis or humor.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em7',
      topic: 'Point of View',
      question: 'Which narrative point of view lets the reader see the private thoughts of multiple characters simultaneously?',
      options: [
        'Third-person omniscient',
        'First-person ("I")',
        'Second-person ("You")',
        'Stage lighting cue'
      ],
      explanation: 'An omniscient narrator ("he/she/they") is all-knowing across different characters’ minds.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_em8',
      topic: 'Vocabulary & Context',
      question: 'In "The committee offered a PRAGMATIC solution rather than an idealistic dream," what does "pragmatic" mean?',
      options: [
        'Practical and realistic',
        'Impossible and imaginary',
        'Expensive and decorative',
        'Angry and loud'
      ],
      explanation: 'Pragmatic refers to dealing sensibly and realistically with practical constraints.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em9',
      topic: 'Media Ethics',
      question: 'In journalism, why must sponsored content (advertorials) be clearly labeled as "Paid/Sponsored"?',
      options: [
        'So audiences can distinguish paid promotional messaging from independent editorial reporting',
        'To increase printing ink usage',
        'So readers cannot read headlines',
        'Because newsrooms never accept feedback'
      ],
      explanation: 'Transparent labeling preserves editorial integrity and audience trust.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_em10',
      topic: 'Concise Editing',
      question: 'Which revision eliminates wordiness cleanly without changing meaning: "Due to the fact that it rained, the match was cancelled"?',
      options: [
        'Because it rained, the match was cancelled.',
        'At this point in time due to rain factors, cancellation occurred.',
        'Rain having been present in the fact, cancellation happened.',
        'It rained and cancellation was the fact of the match.'
      ],
      explanation: 'Replacing "Due to the fact that" with "Because" makes prose crisp, direct, and readable.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em11',
      topic: 'Indian Writing in English',
      question: 'Which celebrated Indian author created the fictional South Indian town of Malgudi?',
      options: ['R.K. Narayan', 'Rabindranath Tagore', 'Vikram Seth', 'Amitav Ghosh'],
      explanation: 'R.K. Narayan’s Malgudi stories (like Swami and Friends and The Guide) are classics of Indian English fiction.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em12',
      topic: 'Communication Models',
      question: 'In communication theory, what is "noise" when a student misses a teacher’s point?',
      options: [
        'Any physical sound, unclear jargon, or distraction that distorts the intended message',
        'Only thunder outside the building',
        'The dictionary definition of every noun',
        'A microphone warranty card'
      ],
      explanation: 'Communication noise includes external distractions, semantic ambiguity, or emotional barriers blocking clarity.',
      difficulty: 'Introductory'
    },
    {
      id: 'art_em13',
      topic: 'Fact vs Opinion',
      question: 'Which statement is a verifiable FACT rather than an opinion?',
      options: [
        'India conducted its first national census in the 19th century and conducts censuses every decade.',
        'Historical novels are much more enjoyable than science textbooks.',
        'Blue is the most calming color for every bedroom.',
        'Morning classes are always better than afternoon classes.'
      ],
      explanation: 'A fact can be verified objectively through records, whereas opinions reflect personal value judgments.',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em14',
      topic: 'Active vs Passive Voice',
      question: 'Which sentence is written in clear ACTIVE voice?',
      options: [
        'The editorial team published the quarterly campus magazine on Friday.',
        'The quarterly campus magazine was published by the editorial team on Friday.',
        'The quarterly magazine has been being published.',
        'On Friday, a publication was made of the magazine.'
      ],
      explanation: 'In active voice, the subject ("The editorial team") directly performs the action ("published").',
      difficulty: 'Foundation'
    },
    {
      id: 'art_em15',
      topic: 'Citation & Plagiarism',
      question: 'Why must academic essays cite ideas or quotes borrowed from another writer?',
      options: [
        'To give proper credit, avoid plagiarism, and let readers verify the original evidence',
        'To make every paragraph three times longer',
        'Because students are barred from having original ideas',
        'To hide which books were read'
      ],
      explanation: 'Accurate citation upholds intellectual honesty and strengthens the credibility of academic writing.',
      difficulty: 'Foundation'
    }
  ],

  // ---------------------------------------------------------------------------
  // D. SCIENCE (B.SC.) — 15+ each for standalone bank coverage
  // ---------------------------------------------------------------------------
  science_maths_stats: [
    {
      id: 'sci_m1',
      topic: 'Functions & Domain',
      question: 'What is the real-number domain of the function f(x) = 1 / (x - 4)?',
      options: [
        'All real numbers except x = 4',
        'All real numbers including 4',
        'Only x > 4',
        'Only negative numbers'
      ],
      explanation: 'Division by zero is undefined, so x - 4 cannot equal 0, meaning x ≠ 4.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m2',
      topic: 'Trigonometry',
      question: 'If sin(θ) = 3/5 and θ is an acute angle, what is cos(θ)?',
      options: ['4/5', '2/5', '5/3', '3/4'],
      explanation: 'Using sin²θ + cos²θ = 1: cos(θ) = √(1 - 9/25) = √(16/25) = 4/5.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m3',
      topic: 'Calculus Intuition',
      question: 'Geometrically, what does the derivative dy/dx of a curve at a point x = a represent?',
      options: [
        'The slope of the tangent line to the curve at x = a',
        'The total area under the curve from 0 to a',
        'The y-intercept of the curve',
        'The square root of x'
      ],
      explanation: 'The derivative measures instantaneous rate of change, equal to the tangent slope at that point.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_m4',
      topic: 'Calculus Basics',
      question: 'If y = 3x² + 5x - 2, what is dy/dx?',
      options: ['6x + 5', '3x + 5', '6x - 2', 'x³ + 5'],
      explanation: 'Applying the power rule d/dx(xⁿ) = nxⁿ⁻¹ gives 3(2x) + 5(1) - 0 = 6x + 5.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m5',
      topic: 'Matrices',
      question: 'If matrix A has order 2×3 and matrix B has order 3×4, what is the order of product AB?',
      options: ['2×4', '3×3', '4×2', 'Product does not exist'],
      explanation: 'Inner dimensions match (3 = 3), and the resulting product matrix takes the outer dimensions 2×4.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m6',
      topic: 'Combinatorics',
      question: 'In how many distinct ways can 4 different books be arranged in a row on a shelf?',
      options: ['24', '16', '12', '8'],
      explanation: 'Permutations of 4 distinct items = 4! = 4 × 3 × 2 × 1 = 24.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m7',
      topic: 'Probability',
      question: 'A fair six-sided die is rolled once. What is the probability of getting an even number OR a number greater than 4?',
      options: ['2/3', '1/2', '5/6', '1/3'],
      explanation: 'Even = {2,4,6}; >4 = {5,6}. Union = {2,4,5,6} -> 4/6 = 2/3.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m8',
      topic: 'Descriptive Statistics',
      question: 'Find the median of the data set: {14, 6, 22, 9, 11}.',
      options: ['11', '22', '12.4', '9'],
      explanation: 'Sorted order: 6, 9, 11, 14, 22. The middle value is 11.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m9',
      topic: 'Sequences & Series',
      question: 'What is the 6th term of the geometric sequence: 2, 6, 18, 54, ...?',
      options: ['486', '162', '324', '216'],
      explanation: 'Each term multiplies by 3. 5th term = 54 × 3 = 162; 6th term = 162 × 3 = 486.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m10',
      topic: 'Vectors',
      question: 'What is the magnitude of vector v = 6i + 8j?',
      options: ['10', '14', '48', '2'],
      explanation: '|v| = √(6² + 8²) = √(36 + 64) = √100 = 10.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m11',
      topic: 'Probability',
      question: 'Two fair coins are tossed together. What is the probability of obtaining at least one Head?',
      options: ['3/4', '1/2', '1/4', '2/3'],
      explanation: 'Outcomes = {HH, HT, TH, TT}. Only TT has no head, so 3 out of 4 outcomes have at least one Head.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m12',
      topic: 'Algebra & Roots',
      question: 'For the quadratic equation x² - 7x + 12 = 0, what are the roots?',
      options: ['3 and 4', '-3 and -4', '2 and 6', '1 and 12'],
      explanation: 'Factoring gives (x - 3)(x - 4) = 0, so x = 3 or x = 4.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m13',
      topic: 'Statistical Spread',
      question: 'If every score in a class test is increased by 5 bonus marks, what happens to the standard deviation?',
      options: [
        'It remains unchanged',
        'It increases by 5',
        'It multiplies by 5',
        'It becomes zero'
      ],
      explanation: 'Adding a constant shifts all values equally without changing how spread out they are around the mean.',
      difficulty: 'Applied'
    },
    {
      id: 'sci_m14',
      topic: 'Logarithms',
      question: 'What is the value of log₁₀(1000)?',
      options: ['3', '10', '100', '0.3'],
      explanation: 'Since 10³ = 1000, log₁₀(1000) = 3.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_m15',
      topic: 'Sampling Bias',
      question: 'To estimate average study hours across a whole university, surveying only students sitting in the library at 10 PM produces bias because:',
      options: [
        'It over-represents heavy studiers and excludes students who study at home or daytime',
        'Library clocks run slower than phone clocks',
        'Sample averages only work for biology students',
        'Late-night surveys cannot record integers'
      ],
      explanation: 'Convenience sampling at one place/time misses large groups, skewing the estimate upward.',
      difficulty: 'Applied'
    }
  ],

  science_physics: [
    {
      id: 'sci_p1',
      topic: 'Units & Dimensions',
      question: 'Which pair of physical quantities shares the exact same SI unit and dimensions?',
      options: [
        'Work and Kinetic Energy (Joules)',
        'Force and Power',
        'Velocity and Acceleration',
        'Momentum and Pressure'
      ],
      explanation: 'Both Work and Energy represent capacity to do work and are measured in Joules (kg·m²/s²).',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p2',
      topic: 'Kinematics',
      question: 'A car starting from rest accelerates uniformly at 4 m/s² for 5 seconds. What speed does it reach?',
      options: ['20 m/s', '9 m/s', '1.25 m/s', '50 m/s'],
      explanation: 'Using v = u + at = 0 + (4 × 5) = 20 m/s.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p3',
      topic: 'Newton’s Laws',
      question: 'Why do passengers lurch forward when a fast-moving bus suddenly applies brakes?',
      options: [
        'Inertia of motion keeps their upper bodies moving forward briefly',
        'Gravity reverses direction during braking',
        'Air pressure pushes passengers from behind',
        'Seat friction doubles suddenly'
      ],
      explanation: 'By Newton’s First Law, objects in motion tend to stay in motion until acted on by an external force.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p4',
      topic: 'Energy Conservation',
      question: 'A 2 kg ball is dropped from 5 m height (take g = 10 m/s²). Ignoring air resistance, what is its kinetic energy right before hitting the ground?',
      options: ['100 J', '50 J', '20 J', '10 J'],
      explanation: 'Initial potential energy mgh = 2 × 10 × 5 = 100 J converts completely to kinetic energy.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p5',
      topic: 'Waves & Sound',
      question: 'A wave travels at 340 m/s with frequency 170 Hz. What is its wavelength?',
      options: ['2 m', '0.5 m', '510 m', '170 m'],
      explanation: 'Wave speed v = f × λ, so λ = 340 / 170 = 2 m.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p6',
      topic: 'Optics',
      question: 'When a light ray passes from air into glass (denser optical medium) at an angle, how does it bend?',
      options: [
        'It bends toward the normal as its speed decreases',
        'It bends away from the normal and speeds up',
        'It stops permanently at the surface',
        'It turns into a sound wave'
      ],
      explanation: 'Entering a higher refractive-index medium slows light down, bending the ray toward the normal.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p7',
      topic: 'Electricity',
      question: 'A 12 V battery is connected across a 4 Ω resistor. What current flows through the resistor?',
      options: ['3 A', '48 A', '0.33 A', '8 A'],
      explanation: 'By Ohm’s law, I = V / R = 12 / 4 = 3 A.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p8',
      topic: 'Circuits',
      question: 'Why are household lights and wall sockets wired in parallel rather than in series?',
      options: [
        'Each appliance gets full supply voltage and works independently if another is switched off',
        'Parallel wiring eliminates electric shock risk without fuses',
        'Series wiring uses negative voltage',
        'Parallel bulbs glow half as brightly'
      ],
      explanation: 'In parallel circuits, every branch shares the same supply voltage and operates independently.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_p9',
      topic: 'Magnetism & Induction',
      question: 'Moving a magnet rapidly back and forth inside a wire coil produces an electric current. What principle is this?',
      options: [
        'Faraday’s Law of Electromagnetic Induction',
        'Archimedes’ Principle of Buoyancy',
        'Boyle’s Gas Law',
        'Pascal’s Hydraulic Law'
      ],
      explanation: 'A changing magnetic flux through a coil induces an electromotive force (EMF) and current.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p10',
      topic: 'Gravitation',
      question: 'If an astronaut travels from Earth to the Moon, which quantity stays the same while weight drops to ~1/6th?',
      options: ['Mass', 'Weight', 'Gravitational acceleration', 'Apparent downward force'],
      explanation: 'Mass measures amount of matter (constant anywhere), whereas Weight = m·g depends on local gravity.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p11',
      topic: 'Thermodynamics',
      question: 'Why does metal feel colder to touch than wood at the same room temperature?',
      options: [
        'Metal has higher thermal conductivity and draws heat away from your hand much faster',
        'Metal always stays below 0°C indoors',
        'Wood generates nuclear heat',
        'Human skin cannot sense metal temperature'
      ],
      explanation: 'Both share the same room temperature, but metal conducts warmth from skin rapidly.',
      difficulty: 'Applied'
    },
    {
      id: 'sci_p12',
      topic: 'Oscillations',
      question: 'How does doubling the mass of a simple pendulum bob (keeping string length fixed) affect its time period?',
      options: [
        'The time period stays unchanged',
        'The time period doubles',
        'The time period becomes half',
        'The pendulum stops swinging'
      ],
      explanation: 'T = 2π√(L/g) depends on string length L and gravity g, independent of the bob’s mass.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p13',
      topic: 'Fluids',
      question: 'Why does an iron needle sink in water while a massive steel ship floats?',
      options: [
        'A hollow ship displaces a large volume of water whose buoyant upthrust balances its total weight',
        'Ships are coated with anti-gravity paint',
        'Ocean water has zero density',
        'Steel loses mass when welded into plates'
      ],
      explanation: 'By Archimedes’ principle, shaping steel into a hollow hull increases displaced water volume so average density is less than water.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_p14',
      topic: 'Modern Physics Intro',
      question: 'In the photoelectric effect, what increases the maximum kinetic energy of emitted electrons?',
      options: [
        'Increasing the frequency of incident light (above threshold frequency)',
        'Painting the metal plate darker',
        'Making the light source farther away at low frequency',
        'Cooling the room with a fan'
      ],
      explanation: 'Photon energy E = hν depends on frequency ν; higher frequency gives emitted electrons more kinetic energy.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_p15',
      topic: 'Measurement Precision',
      question: 'If you measure the diameter of a coin 5 times and get 2.41, 2.40, 2.41, 2.42, 2.41 cm, what does reporting the average improve?',
      options: [
        'It reduces the effect of small random measurement errors',
        'It changes the coin into copper',
        'It eliminates the need for SI units',
        'It turns centimeters into kilograms'
      ],
      explanation: 'Repeating trials and averaging minimizes random reading fluctuations.',
      difficulty: 'Introductory'
    }
  ],

  science_chemistry: [
    {
      id: 'sci_ch1',
      topic: 'Atomic Structure',
      question: 'An atom has 11 protons, 12 neutrons, and 11 electrons. What is its mass number?',
      options: ['23', '11', '22', '34'],
      explanation: 'Mass number equals protons + neutrons = 11 + 12 = 23 (Sodium-23).',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch2',
      topic: 'Periodic Table',
      question: 'Elements placed in the same vertical group of the periodic table have similar chemical properties because they share:',
      options: [
        'The same number of valence (outermost) electrons',
        'Identical atomic masses',
        'Exact same melting points',
        'Identical total neutrons'
      ],
      explanation: 'Chemical reactivity depends mainly on outer valence electrons, which repeat down each group.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch3',
      topic: 'Chemical Bonding',
      question: 'What kind of chemical bond forms when sodium transfers an electron to chlorine to form NaCl?',
      options: ['Ionic bond', 'Pure covalent bond', 'Metallic bond', 'Hydrogen bond'],
      explanation: 'Electrostatic attraction between oppositely charged Na⁺ and Cl⁻ ions forms an ionic bond.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch4',
      topic: 'Mole Concept',
      question: 'What is the molar mass of CO₂? (Atomic masses: C = 12 g/mol, O = 16 g/mol)',
      options: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'],
      explanation: 'CO₂ = 12 + (2 × 16) = 12 + 32 = 44 g/mol.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch5',
      topic: 'Acids, Bases & pH',
      question: 'A solution has pH 3 compared to another solution with pH 6. Which statement is true?',
      options: [
        'The pH 3 solution is more acidic (higher H⁺ concentration)',
        'The pH 6 solution is strongly basic like NaOH',
        'Both solutions are strictly neutral',
        'pH 3 has 100 times fewer H⁺ ions than pH 6'
      ],
      explanation: 'Lower pH means higher acidity; each pH step of 1 represents a 10× change in H⁺ concentration.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch6',
      topic: 'Stoichiometry',
      question: 'In 2H₂ + O₂ -> 2H₂O, how many moles of H₂O form when 4 moles of H₂ react with excess O₂?',
      options: ['4 moles', '2 moles', '8 moles', '1 mole'],
      explanation: 'The stoichiometric ratio between H₂ and H₂O is 2:2 (1:1), so 4 moles H₂ yield 4 moles H₂O.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch7',
      topic: 'Solutions & Concentration',
      question: 'If you dissolve 1 mole of NaCl in water to make 2 liters of solution, what is the molarity?',
      options: ['0.5 M', '2.0 M', '1.0 M', '4.0 M'],
      explanation: 'Molarity = moles of solute / liters of solution = 1 / 2 = 0.5 M.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch8',
      topic: 'Organic Chemistry',
      question: 'Which functional group is present in ethanol (CH₃CH₂OH)?',
      options: ['Alcohol (-OH)', 'Carboxylic acid (-COOH)', 'Ketone (>C=O)', 'Alkyne (-C≡C-)'],
      explanation: 'The -OH hydroxyl group bonded to a saturated carbon defines alcohols like ethanol.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch9',
      topic: 'Redox Reactions',
      question: 'In chemistry, what does "oxidation" involve during a reaction?',
      options: [
        'Loss of electrons (or gain of oxygen)',
        'Gain of protons inside the nucleus',
        'Freezing water into ice',
        'Dissolving sugar without reaction'
      ],
      explanation: 'OIL RIG: Oxidation Is Loss (of electrons); Reduction Is Gain (of electrons).',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch10',
      topic: 'Reaction Rates',
      question: 'How does adding a catalyst speed up a chemical reaction?',
      options: [
        'It provides an alternate pathway with a lower activation energy without being consumed',
        'It turns reactants into heavier elements',
        'It removes all temperature from the beaker',
        'It prevents products from forming'
      ],
      explanation: 'Catalysts lower the energy barrier (activation energy), allowing more collisions to succeed faster.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_ch11',
      topic: 'Gas Laws',
      question: 'According to Boyle’s Law at constant temperature, if pressure on a sealed gas sample doubles, its volume:',
      options: ['Becomes half', 'Doubles', 'Stays identical', 'Quadruples'],
      explanation: 'P₁V₁ = P₂V₂ at constant T and n; pressure and volume vary inversely.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_ch12',
      topic: 'Lab Safety',
      question: 'When diluting concentrated sulfuric acid in the laboratory, what is the correct safety rule?',
      options: [
        'Slowly add acid into cold water while stirring—never pour water into concentrated acid',
        'Pour water quickly into concentrated acid',
        'Boil the acid first without eye protection',
        'Mix directly in a sealed glass bottle'
      ],
      explanation: 'Diluting strong acid releases large heat; adding acid slowly to excess water lets water absorb the heat safely without splashing.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_ch13',
      topic: 'Intermolecular Forces',
      question: 'Why does water (H₂O, molar mass 18) boil at 100°C while methane (CH₄, molar mass 16) boils at -161°C?',
      options: [
        'Strong hydrogen bonding between polar water molecules requires extra heat to separate',
        'Water contains heavier iron atoms',
        'Methane is an ionic crystal',
        'Oxygen atoms freeze at 100°C'
      ],
      explanation: 'Extensive intermolecular hydrogen bonding gives water an unusually high boiling point for its small size.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_ch14',
      topic: 'Buffers',
      question: 'What is the role of a chemical buffer solution (such as blood bicarbonate buffer)?',
      options: [
        'It resists large swings in pH when small amounts of acid or base are added',
        'It raises temperature by 50°C automatically',
        'It turns every acid into pure gold',
        'It removes water from solutions'
      ],
      explanation: 'Buffers contain a weak acid/conjugate base pair that neutralizes added H⁺ or OH⁻ ions to stabilize pH.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_ch15',
      topic: 'Polymers & Everyday Chem',
      question: 'What are polymers such as cellulose, proteins, and polyethylene built from?',
      options: [
        'Long chains of repeating small molecular units called monomers',
        'Single isolated noble gas atoms',
        'Pure liquid mercury droplets',
        'Unbonded protons'
      ],
      explanation: 'Polymerization links thousands of repeating monomers into macromolecules with useful structural properties.',
      difficulty: 'Foundation'
    }
  ],

  science_cs_data: [
    {
      id: 'sci_csd1',
      topic: 'Binary & Representation',
      question: 'How many distinct values can be represented using 4 bits (e.g., 0000 to 1111)?',
      options: ['16', '8', '4', '32'],
      explanation: 'n bits represent 2ⁿ distinct combinations; 2⁴ = 16.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_csd2',
      topic: 'Algorithm Logic',
      question: 'Trace the loop: `total = 0; for i in [2, 4, 6]: total = total + i`. What is `total`?',
      options: ['12', '6', '24', '2'],
      explanation: '0 + 2 = 2 -> 2 + 4 = 6 -> 6 + 6 = 12.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_csd3',
      topic: 'Searching Efficiency',
      question: 'Which requirement MUST a list satisfy before Binary Search can work properly on it?',
      options: [
        'The list must be sorted in order',
        'Every element must be negative',
        'The list length must be exactly 10',
        'All items must be strings'
      ],
      explanation: 'Binary search cuts the search space in half each step by assuming elements are sorted.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_csd4',
      topic: 'Data Cleaning',
      question: 'A dataset has student ages including an impossible entry of "250". Which step catches and handles this?',
      options: [
        'Data validation / outlier inspection during preprocessing',
        'Multiplying all ages by 250',
        'Increasing monitor brightness',
        'Sorting names alphabetically'
      ],
      explanation: 'Range validation checks detect typos and impossible outliers before computing averages or training models.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_csd5',
      topic: 'Logic Gates',
      question: 'For a two-input AND gate, when is the output equal to 1 (TRUE)?',
      options: [
        'Only when BOTH inputs are 1',
        'Whenever at least one input is 1',
        'Only when both inputs are 0',
        'Whenever the inputs differ'
      ],
      explanation: 'AND outputs 1 solely when input A is 1 and input B is 1.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_csd6',
      topic: 'Data Types',
      question: 'In a customer survey table, which column is "categorical" rather than numerical?',
      options: [
        'Preferred Payment Mode (UPI / Card / Cash)',
        'Customer Age in Years',
        'Order Weight in Grams',
        'Delivery Time in Minutes'
      ],
      explanation: 'Payment mode represents named groups/categories rather than measurable quantities.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_csd7',
      topic: 'Probability & Data',
      question: 'If a fair dataset of 200 students has 80 from Commerce, 70 from Science, and 50 from Arts, what fraction is from Science?',
      options: ['35%', '70%', '25%', '40%'],
      explanation: '70 / 200 = 0.35 = 35%.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_csd8',
      topic: 'Machine Learning Intuition',
      question: 'Why is a dataset split into separate Training and Testing sets?',
      options: [
        'To check how well the model performs on unseen data instead of memorizing training answers',
        'To delete half of the data permanently',
        'To guarantee 100% accuracy on every future input',
        'Because computers cannot read even numbers of rows'
      ],
      explanation: 'Testing on held-out examples detects overfitting (memorization without generalization).',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_csd9',
      topic: 'Database Basics',
      question: 'In a relational table, what does each horizontal ROW typically represent?',
      options: [
        'One individual record/entity (such as one student or one order)',
        'The title of the spreadsheet file',
        'A single column data type',
        'The printer margin'
      ],
      explanation: 'Columns represent attributes (fields), while each row holds one complete record.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_csd10',
      topic: 'Algorithmic Complexity',
      question: 'Scanning every name one-by-one in an unsorted list of N names takes up to how many comparisons in the worst case?',
      options: ['N comparisons (Linear time)', '1 comparison', '2 comparisons', 'N² comparisons'],
      explanation: 'Linear search checks at most every element once, taking up to N steps.',
      difficulty: 'Introductory'
    }
  ],

  science_biology_life: [
    {
      id: 'sci_b1',
      topic: 'Cell Biology',
      question: 'Which cell organelle generates most of the cell’s ATP energy through aerobic respiration?',
      options: ['Mitochondrion', 'Golgi apparatus', 'Lysosome', 'Centriole'],
      explanation: 'Mitochondria carry out oxidative phosphorylation to produce ATP energy.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b2',
      topic: 'Cell Transport',
      question: 'If red blood cells are placed in pure distilled water (hypotonic), what happens to them?',
      options: [
        'Water enters by osmosis, causing the cells to swell and potentially burst',
        'Water leaves rapidly until cells shrivel',
        'Cells convert into bone tissue',
        'Nothing changes because membranes block water'
      ],
      explanation: 'By osmosis, water moves from higher water potential (pure water) into the saltier cell interior.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b3',
      topic: 'Genetics & DNA',
      question: 'In DNA double-helix base pairing, Adenine (A) always pairs with ____ and Guanine (G) with ____:',
      options: [
        'Thymine (T) and Cytosine (C)',
        'Uracil (U) and Thymine (T)',
        'Cytosine (C) and Adenine (A)',
        'Glycine and Alanine'
      ],
      explanation: 'Chargaff/Watson-Crick pairing in DNA matches A=T and G≡C (in RNA, Uracil replaces Thymine).',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b4',
      topic: 'Mendelian Genetics',
      question: 'Crossing two heterozygous tall pea plants (Tt × Tt, where T is dominant tall) produces what fraction of dwarf (tt) offspring?',
      options: ['25% (1/4)', '50% (1/2)', '75% (3/4)', '0%'],
      explanation: 'Punnett square of Tt × Tt gives genotypes 1 TT : 2 Tt : 1 tt -> 1/4 (25%) dwarf.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b5',
      topic: 'Enzymes & Biochemistry',
      question: 'Why does boiling an enzyme solution usually stop its catalytic activity permanently?',
      options: [
        'High heat disrupts weak bonds, denaturing the 3D active site shape',
        'Heat converts proteins into DNA',
        'Enzymes evaporate into oxygen gas',
        'Boiling lowers water pH to zero'
      ],
      explanation: 'Enzyme specificity relies on precise 3D folding; thermal denaturation unfolds and inactivates the active site.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b6',
      topic: 'Microbiology',
      question: 'Why are antibiotics ineffective against common cold or influenza viral infections?',
      options: [
        'Antibiotics target bacterial structures (like cell walls or bacterial ribosomes), which viruses lack',
        'Viruses live inside rocks instead of cells',
        'Antibiotics only dissolve plant chlorophyll',
        'Viruses are larger than elephants'
      ],
      explanation: 'Viruses lack bacterial cell walls and replicate using host machinery, so antibacterial drugs do not stop them.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_b7',
      topic: 'Photosynthesis',
      question: 'During photosynthesis in green plants, oxygen gas released into the air comes directly from:',
      options: [
        'Splitting of water (H₂O) molecules during light reactions',
        'Atmospheric nitrogen',
        'Soil potassium',
        'Breakdown of starch in roots'
      ],
      explanation: 'Photolysis of water (2H₂O -> 4H⁺ + 4e⁻ + O₂) liberates molecular oxygen.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b8',
      topic: 'Cell Division',
      question: 'Which process produces four genetically varied haploid gametes (sperm/egg) from one diploid cell?',
      options: ['Meiosis', 'Mitosis', 'Binary fission', 'Budding'],
      explanation: 'Meiosis halves chromosome number (2n -> n) and shuffles alleles via crossing over.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b9',
      topic: 'Immunology',
      question: 'How does vaccination protect a person before encountering a dangerous pathogen?',
      options: [
        'It trains the adaptive immune system using a harmless antigen so memory cells respond rapidly later',
        'It replaces all red blood cells with synthetic plastic',
        'It keeps a lifetime dose of painkillers in blood',
        'It stops white blood cells from dividing'
      ],
      explanation: 'Vaccines create B-cell and T-cell immunological memory without causing the severe natural disease.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b10',
      topic: 'Ecology & Food Webs',
      question: 'Roughly what percentage of energy transfers from one trophic level (e.g., plants) to the next (herbivores)?',
      options: ['About 10%', '100%', '90%', '0.01%'],
      explanation: 'Lindeman’s 10% law notes most energy is lost as metabolic heat and movement at each trophic step.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b11',
      topic: 'Human Physiology',
      question: 'Which blood cells contain hemoglobin to transport oxygen from lungs to body tissues?',
      options: ['Red blood cells (Erythrocytes)', 'Platelets', 'Neutrophils', 'B-lymphocytes'],
      explanation: 'Erythrocytes carry iron-rich hemoglobin molecules that bind O₂ reversibly.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b12',
      topic: 'Central Dogma',
      question: 'What is the correct flow of genetic information described by the Central Dogma of molecular biology?',
      options: [
        'DNA -> mRNA -> Protein',
        'Protein -> DNA -> Lipid',
        'mRNA -> Glucose -> DNA',
        'Carbohydrate -> Protein -> DNA'
      ],
      explanation: 'DNA is transcribed into messenger RNA, which ribosomes translate into amino-acid polypeptide chains.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b13',
      topic: 'Plant vs Animal Cells',
      question: 'Which pair of structures is found in typical plant cells but NOT in animal cells?',
      options: [
        'Cellulose cell wall and chloroplasts',
        'Mitochondria and ribosomes',
        'Plasma membrane and cytoplasm',
        'Nucleus and endoplasmic reticulum'
      ],
      explanation: 'Plant cells possess rigid cellulose walls and photosynthetic chloroplasts lacking in animal cells.',
      difficulty: 'Foundation'
    },
    {
      id: 'sci_b14',
      topic: 'Evolution',
      question: 'In natural selection, why do bacterial populations become antibiotic-resistant over repeated misuse?',
      options: [
        'Pre-existing resistant variants survive antibiotic exposure and pass resistance genes to offspring',
        'Each bacterium learns English medical names',
        'Antibiotics turn directly into bacteria',
        'Bacteria lose all DNA permanently'
      ],
      explanation: 'Selective pressure eliminates sensitive microbes while favoring resistant mutants.',
      difficulty: 'Introductory'
    },
    {
      id: 'sci_b15',
      topic: 'Biomolecules',
      question: 'What are the building-block monomers that join by peptide bonds to form proteins?',
      options: ['Amino acids', 'Monosaccharides', 'Fatty acids', 'Nucleotides'],
      explanation: '20 standard amino acids link into polypeptide chains that fold into functional proteins.',
      difficulty: 'Foundation'
    }
  ],

  // ---------------------------------------------------------------------------
  // E. BCA & F. B.TECH COMPUTING / ENGINEERING
  // ---------------------------------------------------------------------------
  bca_computing: [
    {
      id: 'bca_c1',
      topic: 'Number Systems',
      question: 'Convert the decimal number 25 into binary.',
      options: ['11001', '10101', '11100', '10011'],
      explanation: '25 = 16 + 8 + 1 = 1×2⁴ + 1×2³ + 0×2² + 0×2¹ + 1×2⁰ = 11001.',
      difficulty: 'Foundation'
    },
    {
      id: 'bca_c2',
      topic: 'Programming Logic',
      question: 'What will this pseudocode print? `x = 5; if x > 3 and x < 10: print("Valid") else: print("Invalid")`',
      options: ['Valid', 'Invalid', '5', 'Nothing'],
      explanation: 'Since 5 > 3 is true AND 5 < 10 is true, the combined condition is true and prints "Valid".',
      difficulty: 'Foundation'
    },
    {
      id: 'bca_c3',
      topic: 'Web Basics',
      question: 'In web development, what are the distinct roles of HTML, CSS, and JavaScript?',
      options: [
        'HTML structures content, CSS styles appearance, and JavaScript adds interactive behavior',
        'CSS stores database passwords while HTML compiles C++',
        'JavaScript prints paper invoices only',
        'HTML styles colors while CSS runs network routers'
      ],
      explanation: 'The three core browser layers separate structure (HTML), visual layout (CSS), and logic/interactivity (JS).',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_c4',
      topic: 'Computer Architecture',
      question: 'Why is RAM faster than an SSD/Hard Disk, yet data in RAM disappears when power shuts off?',
      options: [
        'RAM is volatile electronic memory meant for active running programs, while SSD is non-volatile long-term storage',
        'RAM spins magnetically at lower speed',
        'SSDs only store image files',
        'RAM loses data only on Tuesdays'
      ],
      explanation: 'RAM gives the CPU nanosecond access to active data but requires power; SSDs persist files across restarts.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_c5',
      topic: 'Loops & Tracing',
      question: 'How many times does the loop body execute: `for k = 1 to 4: print(k)`?',
      options: ['4 times', '3 times', '5 times', '1 time'],
      explanation: 'k takes values 1, 2, 3, and 4 -> 4 iterations.',
      difficulty: 'Foundation'
    },
    {
      id: 'bca_c6',
      topic: 'Operating Systems',
      question: 'What is the primary role of an Operating System (like Linux, Windows, or Android)?',
      options: [
        'Managing hardware resources (CPU, memory, files, devices) and running user applications',
        'Replacing the computer monitor glass',
        'Writing student homework automatically',
        'Increasing internet router voltage'
      ],
      explanation: 'The OS schedules tasks, allocates RAM/storage safely, and provides an interface between apps and hardware.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_c7',
      topic: 'Database Basics',
      question: 'Why do developers store student marks in a relational database rather than 500 separate text files?',
      options: [
        'Databases allow fast searching, consistent structure, validation, and safe multi-user updates',
        'Text files cannot store numbers',
        'Databases use zero electricity',
        'Text files vanish after 24 hours'
      ],
      explanation: 'DBMS engines enforce structure, prevent duplicate/corrupt entries, and enable instant queries.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_c8',
      topic: 'Debugging Mindset',
      question: 'A program runs without syntax errors, yet prints Rs. 120 instead of Rs. 200 for a sum. What type of bug is this?',
      options: ['Logical error', 'Syntax error', 'Power outage', 'Monitor cable fault'],
      explanation: 'Syntax errors break grammar rules; logical errors run cleanly yet compute the wrong result due to flawed logic.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_c9',
      topic: 'Data Formats',
      question: 'What does a 0-indexed array `nums = [10, 20, 30, 40]` return for `nums[2]`?',
      options: ['30', '20', '40', '10'],
      explanation: 'Index 0 -> 10, index 1 -> 20, index 2 -> 30.',
      difficulty: 'Foundation'
    },
    {
      id: 'bca_c10',
      topic: 'Internet Protocols',
      question: 'What does DNS (Domain Name System) do when you type `example.org` in a browser?',
      options: [
        'Translates the human-friendly domain name into the server’s numerical IP address',
        'Encrypts your keyboard hardware',
        'Increases Wi-Fi antenna length',
        'Deletes browser cookies automatically'
      ],
      explanation: 'DNS acts like the internet’s phonebook mapping readable domain names to IP addresses.',
      difficulty: 'Introductory'
    }
  ],

  bca_ai_cyber_cloud: [
    {
      id: 'bca_acc1',
      topic: 'Cybersecurity CIA',
      question: 'In cybersecurity, what does the "CIA" triad stand for?',
      options: [
        'Confidentiality, Integrity, Availability',
        'Coding, Internet, Algorithms',
        'Cookies, IP, Antivirus',
        'Cloud, Input, Access'
      ],
      explanation: 'Security protects secrets from unauthorized eyes (Confidentiality), tampering (Integrity), and downtime (Availability).',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_acc2',
      topic: 'Cyber Hygiene',
      question: 'How does Hashing (used to store passwords) differ from Encryption?',
      options: [
        'Hashing is a one-way mathematical fingerprint, while Encryption can be reversed with a decryption key',
        'Hashing makes passwords visible in plain text',
        'Encryption destroys data permanently with no key',
        'Both are identical terms'
      ],
      explanation: 'Servers store salted password hashes so even if a database leaks, original passwords cannot simply be decrypted.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_acc3',
      topic: 'Phishing Defense',
      question: 'You get an urgent SMS: "Your bank account blocked! Click `http://sbi-verify-alert.xyz` now." What is the safest clue this is phishing?',
      options: [
        'Urgency combined with a non-official lookalike domain name and insecure HTTP link',
        'It arrived during daytime',
        'The bank name was spelled in capital letters',
        'It used numbers'
      ],
      explanation: 'Attackers exploit urgency and spoofed domains; always navigate directly via official bank apps or verified URLs.',
      difficulty: 'Foundation'
    },
    {
      id: 'bca_acc4',
      topic: 'Cloud Service Models',
      question: 'Using Google Docs or Gmail directly in a web browser without managing servers or code installation is an example of:',
      options: [
        'SaaS (Software as a Service)',
        'IaaS (Infrastructure as a Service)',
        'Local BIOS firmware',
        'USB hardware driver'
      ],
      explanation: 'SaaS delivers complete ready-to-use software over the internet.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_acc5',
      topic: 'Cloud Scaling',
      question: 'During an exam-result morning, traffic spikes 20×. Adding more server instances automatically to share the load is called:',
      options: [
        'Horizontal scaling (elasticity)',
        'Hard-disk formatting',
        'Phishing protection',
        'Manual soldering'
      ],
      explanation: 'Horizontal scaling adds parallel server instances behind a load balancer to handle sudden demand.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_acc6',
      topic: 'AI Foundations',
      question: 'Which task is an example of Supervised Machine Learning?',
      options: [
        'Training a model on 10,000 emails already labeled "Spam" or "Not Spam" to classify future emails',
        'Sorting files alphabetically using standard dictionary rules',
        'Adding two columns in a calculator',
        'Backing up photos onto an external drive'
      ],
      explanation: 'Supervised learning learns input-to-output mappings from labeled historical examples.',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_acc7',
      topic: 'AI Limitations',
      question: 'If an AI hiring tool is trained mostly on past resumes from one demographic group, what major risk arises?',
      options: [
        'Algorithmic bias that unfairly downgrades qualified applicants from underrepresented groups',
        'The server runs twice as cool',
        'It refuses to read PDF files',
        'It doubles applicant salaries automatically'
      ],
      explanation: 'Models inherit and amplify historical biases present in their training data unless audited carefully.',
      difficulty: 'Applied'
    },
    {
      id: 'bca_acc8',
      topic: 'Data Analytics',
      question: 'Which SQL clause groups rows by "Department" so you can count employees per department?',
      options: ['GROUP BY', 'ORDER BY', 'DELETE FROM', 'INSERT INTO'],
      explanation: 'GROUP BY aggregates rows sharing the same column value alongside functions like COUNT() or AVG().',
      difficulty: 'Introductory'
    },
    {
      id: 'bca_acc9',
      topic: 'Authentication Security',
      question: 'Why does enabling Multi-Factor Authentication (MFA / 2FA) dramatically improve account safety?',
      options: [
        'Even if a thief steals your password, they still lack the second factor (OTP/authenticator key)',
        'It disables the password requirement completely',
        'It shares your password with friends',
        'It speeds up screen refresh rate'
      ],
      explanation: 'Combining "something you know" (password) with "something you have" (OTP/token) blocks most credential thefts.',
      difficulty: 'Foundation'
    },
    {
      id: 'bca_acc10',
      topic: 'Virtualization',
      question: 'Why do cloud providers use Virtual Machines (VMs) or Containers on physical servers?',
      options: [
        'To run multiple isolated customer environments safely on one physical machine, boosting utilization',
        'To avoid using RAM',
        'To prevent internet access permanently',
        'To double hardware weight'
      ],
      explanation: 'Virtualization partitions physical CPU, RAM, and disk cleanly so workloads stay isolated and portable.',
      difficulty: 'Introductory'
    }
  ],

  btech_cse_it: [
    {
      id: 'bt_cs1',
      topic: 'Algorithms & Complexity',
      question: 'Approximately how many comparisons does Binary Search need at most to find an item in a sorted array of 1,024 elements?',
      options: ['10 comparisons (log₂ 1024)', '512 comparisons', '1,024 comparisons', '2 comparisons'],
      explanation: 'Binary search halves the range every step: 2¹⁰ = 1,024, so at most ~10–11 steps.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs2',
      topic: 'Data Structures',
      question: 'Which data structure follows LIFO (Last-In, First-Out), like a stack of plates or browser Back button history?',
      options: ['Stack', 'Queue', 'Hash Table', 'Binary Tree'],
      explanation: 'A Stack pushes and pops items from the same top end (Last-In, First-Out).',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs3',
      topic: 'Data Structures',
      question: 'A printer spooler prints documents in the exact order they were submitted (FIFO). Which structure models this?',
      options: ['Queue', 'Stack', 'Undirected Graph', 'Heap'],
      explanation: 'Queues process requests First-In, First-Out (FIFO).',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs4',
      topic: 'Discrete Math & Sets',
      question: 'In a class of 50 students, 30 like Python, 25 like C++, and 10 like both. How many like at least one of the two?',
      options: ['45', '55', '35', '40'],
      explanation: 'Inclusion-Exclusion: |A ∪ B| = 30 + 25 - 10 = 45.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_cs5',
      topic: 'Boolean Logic',
      question: 'By De Morgan’s Law, what is `NOT (A AND B)` logically equivalent to?',
      options: [
        '(NOT A) OR (NOT B)',
        '(NOT A) AND (NOT B)',
        'A OR B',
        'A AND B'
      ],
      explanation: 'Negating an AND flips it to an OR of the negated terms: ¬(A ∧ B) ≡ ¬A ∨ ¬B.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_cs6',
      topic: 'Recursion',
      question: 'What happens if a recursive function does NOT have a reachable base case?',
      options: [
        'It calls itself endlessly until a stack overflow error occurs',
        'It automatically returns 0 after 3 calls',
        'It skips compilation warnings',
        'It deletes the array'
      ],
      explanation: 'Every recursive function needs a stopping base condition to unwind the call stack safely.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs7',
      topic: 'Web & APIs',
      question: 'When a browser requests a missing page on a web server, which HTTP status code indicates "Not Found"?',
      options: ['404', '200', '301', '201'],
      explanation: '200 signals OK, 201 Created, and 404 signals the requested resource was Not Found.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs8',
      topic: 'Databases',
      question: 'What is a "Foreign Key" in relational database design?',
      options: [
        'A column in one table that references the Primary Key of another table to link related records',
        'A password stored outside the country',
        'An unused spare keyboard',
        'A random duplicate row'
      ],
      explanation: 'Foreign keys preserve referential integrity between linked tables (like linking Orders to Customers).',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs9',
      topic: 'Software Engineering',
      question: 'Why do engineering teams use Version Control Systems like Git?',
      options: [
        'To track code history, collaborate safely on branches, and roll back mistakes cleanly',
        'To increase CPU clock speed',
        'To compile Python into hardware chips',
        'To eliminate writing tests forever'
      ],
      explanation: 'Git maintains full commit history, prevents overwriting teammates’ changes, and enables safe experimentation.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cs10',
      topic: 'Hexadecimal & Bits',
      question: 'In memory addressing and CSS colors, why is Hexadecimal (Base-16) so popular among programmers?',
      options: [
        'Each single hex digit represents exactly 4 bits cleanly, making long binary numbers compact',
        'Computers use 16 fingers internally',
        'Hexadecimal numbers cannot represent zero',
        'It runs 16 times faster than binary'
      ],
      explanation: 'One byte (8 bits) equals exactly two hex digits (00 to FF), making binary inspection far easier for humans.',
      difficulty: 'Introductory'
    }
  ],

  btech_ai_ds_cyber: [
    {
      id: 'bt_aid1',
      topic: 'Vectors & Linear Algebra',
      question: 'Compute the dot product of vectors u = (2, 3) and v = (4, -1).',
      options: ['5', '11', '8', '14'],
      explanation: 'u · v = (2 × 4) + (3 × -1) = 8 - 3 = 5.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_aid2',
      topic: 'Probability & Bayes',
      question: 'A bag has 3 red and 7 blue marbles. One marble is drawn and NOT replaced, then a second is drawn. What is the probability both are red?',
      options: ['1/15', '9/100', '3/10', '6/100'],
      explanation: 'P(both red) = (3/10) × (2/9) = 6/90 = 1/15.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_aid3',
      topic: 'Model Generalization',
      question: 'A model gets 99% accuracy on training data but only 55% accuracy on unseen test data. What happened?',
      options: [
        'Overfitting — it memorized noise in the training set rather than learning general patterns',
        'Underfitting — the model is too simple',
        'Perfect generalization',
        'Test data was encrypted'
      ],
      explanation: 'Large gap between training accuracy and test accuracy is the classic signature of overfitting.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_aid4',
      topic: 'Classification Metrics',
      question: 'For a medical cancer-screening test, why is Recall (catching true positives) heavily prioritized alongside Accuracy?',
      options: [
        'Missing a sick patient (False Negative) is far costlier than double-checking a False Positive',
        'Because Recall ignores sick patients',
        'Accuracy is always 100% on imbalanced datasets',
        'Doctors never look at test reports'
      ],
      explanation: 'When positive cases are rare or life-critical, high Recall ensures real cases are not missed.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_aid5',
      topic: 'Modular Cryptography',
      question: 'What is `27 mod 5` (the remainder when 27 is divided by 5)?',
      options: ['2', '5', '1', '3'],
      explanation: '27 = (5 × 5) + 2, so the remainder modulo 5 is 2.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_aid6',
      topic: 'Encryption Concepts',
      question: 'What distinguishes Asymmetric (Public-Key) Encryption from Symmetric Encryption?',
      options: [
        'Asymmetric uses a mathematically linked Public + Private key pair, solving the shared-secret exchange problem',
        'Symmetric cannot encrypt numbers',
        'Asymmetric uses no keys at all',
        'Public keys must always be kept secret from everyone'
      ],
      explanation: 'Anyone can encrypt with a recipient’s Public Key, while only the recipient’s Private Key can decrypt.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_aid7',
      topic: 'Web Security',
      question: 'How do parameterized SQL queries prevent SQL Injection attacks?',
      options: [
        'They treat user input strictly as data values rather than executable SQL commands',
        'They delete the database before login',
        'They convert SQL into images',
        'They disable HTTPS connections'
      ],
      explanation: 'Prepared statements separate query structure from user parameters so malicious quotes cannot alter SQL logic.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_aid8',
      topic: 'Optimization Intuition',
      question: 'In machine learning, what does Gradient Descent do step-by-step during training?',
      options: [
        'Adjusts parameters downhill along the negative slope to minimize prediction error (loss)',
        'Increases model error intentionally to maximum',
        'Randomly deletes half the features each round',
        'Sorts text alphabetically'
      ],
      explanation: 'By stepping opposite the loss gradient, the optimizer moves weights toward a lower error minimum.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_aid9',
      topic: 'Feature Scaling',
      question: 'Why might Age (20–60) and Annual Salary (300,000–2,000,000) need scaling before distance-based ML?',
      options: [
        'Without scaling, large salary numbers dominate distance calculations and hide age differences',
        'Computers cannot add numbers above 100',
        'Scaling turns categorical words into audio',
        'Salary cannot be measured in rupees'
      ],
      explanation: 'Normalization/standardization places features on comparable scales so no single unit overwhelms distance metrics.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_aid10',
      topic: 'Network Ports & HTTPS',
      question: 'Why does HTTPS protect online banking logins far better than plain HTTP on public café Wi-Fi?',
      options: [
        'TLS/HTTPS encrypts data in transit so eavesdroppers on the same Wi-Fi cannot read passwords',
        'HTTPS turns off Wi-Fi waves physically',
        'HTTP cannot send text messages',
        'HTTPS guarantees the website sells cheap goods'
      ],
      explanation: 'TLS encryption protects confidentiality and integrity between browser and server over untrusted networks.',
      difficulty: 'Foundation'
    }
  ],

  btech_ece_electronics: [
    {
      id: 'bt_ece1',
      topic: 'DC Circuits',
      question: 'Two 6 Ω resistors are connected in parallel across a 6 V battery. What is the total current drawn from the battery?',
      options: ['2 A', '0.5 A', '1 A', '12 A'],
      explanation: 'Parallel equivalent R = (6×6)/(6+6) = 3 Ω. Total current I = 6 V / 3 Ω = 2 A.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece2',
      topic: 'Kirchhoff’s Laws',
      question: 'Kirchhoff’s Current Law (KCL) at any circuit junction is a direct consequence of conservation of:',
      options: ['Electric charge', 'Magnetic flux', 'Angular momentum', 'Mass density'],
      explanation: 'Charge cannot accumulate at a junction node, so total current entering equals total current leaving.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece3',
      topic: 'Semiconductors',
      question: 'In a pure silicon crystal, adding a small Group-15 element like Phosphorus creates which semiconductor type?',
      options: [
        'n-type semiconductor (extra free electrons)',
        'p-type semiconductor (excess holes)',
        'Pure insulator',
        'Superconductor at room temperature'
      ],
      explanation: 'Pentavalent donor impurities contribute a fifth loosely bound electron, forming n-type silicon.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece4',
      topic: 'Diodes & LEDs',
      question: 'How does an ideal P-N junction diode behave under forward bias vs reverse bias?',
      options: [
        'Conducts easily in forward bias and blocks current in reverse bias (within breakdown limit)',
        'Blocks current equally in both directions',
        'Generates AC power from thin air',
        'Turns copper into silicon'
      ],
      explanation: 'Forward bias narrows the depletion barrier allowing conduction; reverse bias widens it to block flow.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece5',
      topic: 'LED Circuit Math',
      question: 'An LED drops 2 V and safely handles 20 mA (0.02 A). What series resistor is needed with a 5 V supply?',
      options: ['150 Ω', '250 Ω', '100 Ω', '1,000 Ω'],
      explanation: 'Resistor drops 5 V - 2 V = 3 V. R = V / I = 3 / 0.02 = 150 Ω.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ece6',
      topic: 'Digital Logic Gates',
      question: 'Which logic gate outputs 1 ONLY when its two inputs are different (one 0 and one 1)?',
      options: ['XOR gate', 'AND gate', 'NOR gate', 'XNOR gate'],
      explanation: 'Exclusive-OR (XOR) outputs 1 when inputs differ and 0 when inputs match.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece7',
      topic: 'Capacitors & RC',
      question: 'Two identical 10 µF capacitors are connected in parallel. What is their total equivalent capacitance?',
      options: ['20 µF', '5 µF', '10 µF', '100 µF'],
      explanation: 'Capacitors in parallel add directly (C_eq = C₁ + C₂ = 20 µF), unlike resistors in parallel.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece8',
      topic: 'Signals & Waves',
      question: 'A 100 MHz FM radio signal travels at 3 × 10⁸ m/s. What is its wavelength?',
      options: ['3 meters', '30 meters', '0.3 meters', '300 meters'],
      explanation: 'λ = c / f = (3 × 10⁸) / (100 × 10⁶) = 3 m.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece9',
      topic: 'Analog vs Digital',
      question: 'What does an Analog-to-Digital Converter (ADC) do inside a microcontroller or mobile phone?',
      options: [
        'Converts continuous real-world voltages (like mic audio or temp sensor) into discrete binary numbers',
        'Steps up 5 V DC into 230 V AC mains',
        'Cools the processor using fan blades',
        'Stores Wi-Fi passwords mechanically'
      ],
      explanation: 'Microcontrollers process binary values, so ADCs sample and quantize analog sensor signals into digital codes.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ece10',
      topic: 'Transistors',
      question: 'What are the two fundamental roles a transistor (BJT or MOSFET) performs across modern electronics?',
      options: [
        'Electronic switch (digital 0/1) and signal amplifier',
        'Battery charger and mechanical spring',
        'Inductor coil and optical mirror',
        'Thermal insulator and solar reflector'
      ],
      explanation: 'Billions of tiny MOSFET switches build CPUs, while analog transistors amplify weak radio/audio signals.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ece11',
      topic: 'Sensors & Voltage Divider',
      question: 'In a voltage divider with two equal 10 kΩ resistors connected across 10 V, what is the midpoint output voltage?',
      options: ['5 V', '10 V', '2.5 V', '0 V'],
      explanation: 'V_out = V_in × R₂ / (R₁ + R₂) = 10 × 10 / 20 = 5 V.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ece12',
      topic: 'Rectification',
      question: 'What happens when a single diode is placed in series with an AC sine wave and a load resistor?',
      options: [
        'Only one half-cycle passes through, producing pulsating DC (half-wave rectification)',
        'The frequency doubles to 1,000 Hz',
        'Voltage drops to pure negative DC',
        'The resistor turns into a capacitor'
      ],
      explanation: 'The diode conducts during the positive half-cycle and blocks the negative half-cycle.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ece13',
      topic: 'Instrumentation Bridge',
      question: 'When a Wheatstone bridge (four resistors in diamond form) is balanced, what is the voltage across the center detector?',
      options: ['Zero volts', 'Double the battery voltage', 'Infinite volts', 'Half the battery voltage'],
      explanation: 'At balance (R₁/R₂ = R₃/R₄), both midpoint nodes sit at the same potential, giving 0 V difference.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ece14',
      topic: 'Calibration Concepts',
      question: 'Four darts hit tightly together in the top-right corner, far away from the center bullseye. How is this described?',
      options: [
        'High precision, low accuracy',
        'High accuracy, low precision',
        'Both high accuracy and high precision',
        'Zero precision and high accuracy'
      ],
      explanation: 'Tight grouping means repeatability (precision), while distance from true target means poor accuracy (bias).',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ece15',
      topic: 'Communication Bandwidth',
      question: 'Why does fiber-optic cable carry far more internet data over long distances than copper telephone wire?',
      options: [
        'High-frequency laser pulses carry huge bandwidth with very low signal loss and electromagnetic interference',
        'Glass fibers weigh more than copper',
        'Light slows down to 1 m/s in glass',
        'Optical fibers run at 50 Hz AC mains'
      ],
      explanation: 'Optical carriers support massive bandwidth and resist electrical noise along long trunks.',
      difficulty: 'Introductory'
    }
  ],

  btech_ee_eee: [
    {
      id: 'bt_ee1',
      topic: 'Electrical Power',
      question: 'An electric kettle draws 5 A from a 220 V supply. What power does it consume?',
      options: ['1,100 W (1.1 kW)', '44 W', '225 W', '550 W'],
      explanation: 'Power P = V × I = 220 × 5 = 1,100 W = 1.1 kW.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ee2',
      topic: 'Energy Consumption',
      question: 'If a 2,000 W (2 kW) water heater runs for 3 hours daily, how many electricity units (kWh) does it use per day?',
      options: ['6 units (kWh)', '0.67 units', '2 units', '12 units'],
      explanation: 'Energy = Power (kW) × Time (h) = 2 × 3 = 6 kWh.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ee3',
      topic: 'Transformers',
      question: 'An ideal transformer has 100 primary turns at 200 V and 500 secondary turns. What is the secondary voltage?',
      options: ['1,000 V', '40 V', '200 V', '500 V'],
      explanation: 'V₂ / V₁ = N₂ / N₁ -> V₂ = 200 × (500 / 100) = 1,000 V.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ee4',
      topic: 'Grid Transmission',
      question: 'Why does the national power grid step UP voltage to hundreds of kilovolts for long-distance transmission?',
      options: [
        'Higher voltage lowers line current for the same power, drastically cutting I²R heat losses',
        'High voltage makes cables lighter in color',
        'Transformers work only with DC batteries',
        'High voltage increases wire resistance'
      ],
      explanation: 'Since P = VI and loss = I²R, raising V lowers I and slashes resistive heating in overhead lines.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ee5',
      topic: 'Lenz’s Law',
      question: 'Lenz’s Law in electromagnetic induction states that the induced current always opposes the change causing it. This reflects conservation of:',
      options: ['Energy', 'Mass', 'Volume', 'Temperature'],
      explanation: 'Opposing the motion requires mechanical work input, converting work into electrical energy rather than creating free energy.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ee6',
      topic: 'Electrical Safety',
      question: 'What is the purpose of connecting the metallic body of a washing machine or iron to the Earth (green) wire?',
      options: [
        'If a live wire touches the metal body, fault current flows safely to ground and trips the MCB instead of shocking the user',
        'To boost motor RPM by 50%',
        'To reduce electricity meter readings',
        'To convert AC into DC inside the motor'
      ],
      explanation: 'Earthing provides a low-resistance path for fault currents so protective breakers trip immediately.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ee7',
      topic: 'AC vs DC',
      question: 'What is the standard frequency of household AC mains supply in India?',
      options: ['50 Hz', '60 Hz', '100 Hz', '12 Hz'],
      explanation: 'India’s AC power grid operates at a standard frequency of 50 Hz (50 cycles per second).',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ee8',
      topic: 'Electric Motors',
      question: 'An electric motor converts electrical energy into mechanical rotation using the force on a:',
      options: [
        'Current-carrying conductor placed in a magnetic field',
        'Static plastic rod in vacuum',
        'Heated thermometer',
        'Pure water pipe'
      ],
      explanation: 'Lorentz magnetic force F = BIL produces torque on rotor windings carrying current inside a magnetic field.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ee9',
      topic: 'Battery & EV Basics',
      question: 'A 48 V, 20 Ah electric scooter battery stores roughly how much energy?',
      options: ['960 Wh (0.96 kWh)', '68 Wh', '2.4 Wh', '480 Wh'],
      explanation: 'Energy = Voltage × Amp-hours = 48 × 20 = 960 Wh.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ee10',
      topic: 'Protection Devices',
      question: 'How does an MCB (Miniature Circuit Breaker) protect home circuits better than an old wire fuse?',
      options: [
        'It trips automatically on overload/short circuit and can be safely reset with a switch without replacing wire',
        'It turns AC mains into solar energy',
        'It permanently welds sockets shut',
        'It doubles voltage during storms'
      ],
      explanation: 'MCBs respond accurately to overcurrents and reset cleanly with a toggle without wire-gauge guesswork.',
      difficulty: 'Introductory'
    }
  ],

  btech_mechanical_auto: [
    {
      id: 'bt_me1',
      topic: 'Torque & Levers',
      question: 'A mechanic applies a perpendicular force of 40 N at the end of a 0.5 m wrench. What torque is produced?',
      options: ['20 N·m', '80 N·m', '40.5 N·m', '10 N·m'],
      explanation: 'Torque τ = F × r = 40 × 0.5 = 20 N·m.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_me2',
      topic: 'Gears & Speed Ratio',
      question: 'A small 12-tooth gear drives a larger 36-tooth gear. If the small gear spins at 600 RPM, how fast does the large gear spin?',
      options: ['200 RPM (with 3× higher torque)', '1,800 RPM', '600 RPM', '100 RPM'],
      explanation: 'Speed scales inversely with teeth: 600 × (12 / 36) = 200 RPM, multiplying torque by 3×.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_me3',
      topic: 'Strength of Materials',
      question: 'In mechanics of materials, "Stress" on a rod under tension equals:',
      options: [
        'Applied Force divided by Cross-sectional Area (F / A)',
        'Change in length divided by original length',
        'Mass multiplied by acceleration',
        'Volume multiplied by density'
      ],
      explanation: 'Stress (Pa or N/m²) measures internal force intensity over area; Strain (ΔL/L) measures fractional deformation.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_me4',
      topic: 'Material Properties',
      question: 'Why are car bumpers and aircraft skins designed with ductile/tough materials rather than brittle ceramic?',
      options: [
        'Ductile materials bend and absorb impact energy before fracturing, rather than shattering suddenly',
        'Brittle materials weigh 100 times more',
        'Ductile metals melt at 25°C',
        'Ceramics conduct electricity too well'
      ],
      explanation: 'Tough, ductile alloys deform plastically and absorb collision energy safely without sudden catastrophic cracks.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_me5',
      topic: 'Thermodynamics',
      question: 'The First Law of Thermodynamics for a system states:',
      options: [
        'Energy cannot be created or destroyed; heat added equals internal energy increase plus work done (ΔQ = ΔU + ΔW)',
        'Heat always flows spontaneously from a cold cup to a hot stove',
        'Every heat engine reaches 100% thermal efficiency',
        'Entropy always drops to zero'
      ],
      explanation: 'The First Law expresses energy conservation across heat transfer, work, and internal energy.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_me6',
      topic: 'Heat Engines',
      question: 'According to the Second Law of Thermodynamics, can any cyclic heat engine convert 100% of absorbed heat into mechanical work?',
      options: [
        'No — some waste heat must always be rejected to a colder sink',
        'Yes, if painted black',
        'Yes, whenever friction is zero',
        'Only if powered by diesel fuel'
      ],
      explanation: 'Carnot efficiency η_max = 1 - (T_cold / T_hot) is strictly below 100% for finite temperatures.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_me7',
      topic: 'Hydraulics',
      question: 'A hydraulic car lift applies 100 N on a small 2 cm² piston. What upward force acts on a large 40 cm² piston (Pascal’s Law)?',
      options: ['2,000 N', '200 N', '5 N', '4,000 N'],
      explanation: 'Equal fluid pressure P = F₁/A₁ = F₂/A₂ gives F₂ = 100 × (40 / 2) = 2,000 N.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_me8',
      topic: 'Vehicle Dynamics',
      question: 'Roughly how does aerodynamic air drag force on a car change if highway speed doubles from 40 km/h to 80 km/h?',
      options: [
        'It becomes 4 times larger (proportional to v²)',
        'It stays unchanged',
        'It becomes half',
        'It doubles linearly'
      ],
      explanation: 'Aerodynamic drag F_d = ½ρC_dAv² scales with speed squared, which is why driving faster slashes fuel/EV range.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_me9',
      topic: 'Automotive Systems',
      question: 'In a 4-stroke petrol/diesel engine, what is the exact sequence of strokes?',
      options: [
        'Intake -> Compression -> Power -> Exhaust',
        'Exhaust -> Power -> Intake -> Compression',
        'Compression -> Exhaust -> Intake -> Power',
        'Power -> Intake -> Exhaust -> Compression'
      ],
      explanation: 'Air-fuel enters (Intake), compresses (Compression), ignites to push piston (Power), and exits (Exhaust).',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_me10',
      topic: 'Braking & Friction',
      question: 'Why does Anti-lock Braking System (ABS) pulse brakes rapidly during panic stops instead of locking the wheels?',
      options: [
        'Rolling static friction is stronger than skidding kinetic friction and keeps the driver able to steer',
        'Locked tires cool down faster',
        'ABS disconnects the rear wheels',
        'Skidding stops the car in half the distance on ice'
      ],
      explanation: 'Preventing wheel lock preserves steering control and maximizes tire-road traction near peak static friction.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_me11',
      topic: 'Manufacturing Processes',
      question: 'Which manufacturing process pours molten metal into a shaped mold cavity and lets it solidify?',
      options: ['Casting', 'Turning on a lathe', 'Spot welding', 'Sheet bending'],
      explanation: 'Casting fills a hollow mold with liquid metal to produce complex shapes like engine blocks.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_me12',
      topic: 'Precision Metrology',
      question: 'Why does an engineer use a Micrometer or Vernier Caliper instead of an ordinary wooden school ruler for shaft pins?',
      options: [
        'To measure small fractions of a millimeter (0.01–0.02 mm) accurately so parts fit properly',
        'Rulers cannot measure straight lines',
        'Calipers measure weight in kilograms',
        'Micrometers melt aluminum'
      ],
      explanation: 'Machined shafts and bearings require tight tolerances down to hundredths of a millimeter.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_me13',
      topic: 'Rotational Mechanics',
      question: 'Why is a heavy flywheel attached to many engines and presses?',
      options: [
        'Its high moment of inertia stores rotational kinetic energy and smooths out speed fluctuations',
        'To stop the crankshaft from turning',
        'To increase exhaust smoke',
        'To replace lubricating oil'
      ],
      explanation: 'A flywheel absorbs energy during power bursts and releases it smoothly across non-power strokes.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_me14',
      topic: 'EV Powertrains',
      question: 'Compared to a petrol engine, why do electric vehicle (EV) motors accelerate briskly from standstill?',
      options: [
        'Electric motors deliver near-maximum torque immediately from 0 RPM without needing multi-gear shifting',
        'EVs burn oxygen from tires',
        'EV batteries weigh 5 grams',
        'Electric motors have 400 pistons'
      ],
      explanation: 'Electromagnetic torque is available immediately at zero speed, simplifying transmissions to a single reduction gear.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_me15',
      topic: 'Lubrication & Wear',
      question: 'What is the primary purpose of engine oil inside moving metallic cylinders and bearings?',
      options: [
        'To form a thin film reducing friction, wear, and heat between sliding metal surfaces',
        'To increase combustion cylinder friction',
        'To replace brake fluid',
        'To rust-weld pistons together'
      ],
      explanation: 'Lubrication separates microscopic metal peaks, minimizing wear and carrying away friction heat.',
      difficulty: 'Foundation'
    }
  ],

  btech_aerospace_aero: [
    {
      id: 'bt_ae1',
      topic: 'Flight Forces',
      question: 'In steady, level flight at constant speed, which pairs of aerodynamic forces balance each other?',
      options: [
        'Lift equals Weight, and Thrust equals Drag',
        'Thrust equals Weight, and Lift equals Drag',
        'Drag equals zero while Lift equals zero',
        'Weight equals Thrust squared'
      ],
      explanation: 'Vertical equilibrium requires Lift = Weight; horizontal constant speed requires Thrust = Drag.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ae2',
      topic: 'Aerodynamics',
      question: 'According to Bernoulli’s principle on an aircraft wing, faster airflow over the top surface creates:',
      options: [
        'Lower air pressure above the wing compared to higher pressure underneath, helping generate Lift',
        'Higher pressure above the wing pushing it down',
        'Zero pressure anywhere near the aircraft',
        'Backward propulsion thrust'
      ],
      explanation: 'Together with Newton’s 3rd law downward air deflection, faster upper flow lowers top pressure to produce upward lift.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ae3',
      topic: 'Rocket Propulsion',
      question: 'How does a rocket accelerate in the near-vacuum of outer space where there is no air to push against?',
      options: [
        'By expelling high-speed exhaust gas backward, creating equal and opposite forward thrust (Newton’s 3rd Law)',
        'By spinning propellers in vacuum',
        'By pushing directly against Earth’s clouds',
        'By magnetic repulsion from the Moon'
      ],
      explanation: 'Conservation of momentum / Newton’s 3rd Law pushes the rocket forward as hot propellant shoots backward.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ae4',
      topic: 'Flight Control Surfaces',
      question: 'Which primary aircraft control surface tilts the nose UP or DOWN (pitch)?',
      options: ['Elevator (on the horizontal tail)', 'Rudder', 'Ailerons', 'Landing gear'],
      explanation: 'Elevators control Pitch, Ailerons control Roll, and the Rudder controls Yaw.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ae5',
      topic: 'Atmospheric Flight',
      question: 'Why do commercial passenger jets cruise around 10–11 km altitude instead of 1 km altitude?',
      options: [
        'Thinner air at high altitude drastically lowers aerodynamic drag and improves jet engine fuel efficiency',
        'Gravity disappears completely at 10 km',
        'There is more oxygen per cubic meter at 10 km',
        'Air drag increases tenfold at high altitude'
      ],
      explanation: 'Lower air density reduces parasitic drag while turbine compressors still supply sufficient air for fuel burn.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ae6',
      topic: 'Orbital Mechanics',
      question: 'Why don’t satellites in Low Earth Orbit fall straight down to Earth despite strong gravity there?',
      options: [
        'They move sideways so fast (~7.8 km/s) that as gravity pulls them downward, Earth curves away beneath them continuously',
        'Earth’s gravity stops 100 km above ground',
        'Solar wind holds every satellite still',
        'Satellites have zero mass in orbit'
      ],
      explanation: 'Orbiting is continuous free-fall combined with high tangential velocity matching Earth’s curvature.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ae7',
      topic: 'Spacecraft Staging',
      question: 'Why do space launch rockets like PSLV or LVM3 drop empty lower fuel stages during ascent?',
      options: [
        'Shedding dead tank weight lets upper stages accelerate much more efficiently with remaining propellant',
        'Empty tanks turn into satellites automatically',
        'Rockets cannot steer with fuel tanks attached',
        'To reduce sound waves at launch'
      ],
      explanation: 'By Tsiolkovsky’s rocket equation, discarding empty structural mass boosts final delta-v dramatically.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ae8',
      topic: 'Aircraft Materials',
      question: 'Why are carbon-fiber composites and aluminum alloys favored over plain steel for airplane fuselages?',
      options: [
        'High strength-to-weight ratio keeps the airframe strong yet light enough to maximize payload and range',
        'Aluminum melts slower than steel',
        'Carbon fiber conducts electricity poorly for lighting',
        'Steel floats in air too easily'
      ],
      explanation: 'Every kilogram saved on empty airframe structure increases fuel efficiency or usable payload.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ae9',
      topic: 'High-Speed Flight',
      question: 'What does a speed of Mach 1.0 mean for an aircraft?',
      options: [
        'Flying equal to the local speed of sound',
        'Flying at 1,000 meters altitude',
        'Flying at 1 km per hour',
        'Carrying 1 tonne of cargo'
      ],
      explanation: 'Mach number = aircraft speed divided by local speed of sound in the surrounding air.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ae10',
      topic: 'Aerodynamic Stall',
      question: 'What causes an airplane wing to "stall" in aerodynamics?',
      options: [
        'Pitching to too steep an angle of attack so airflow separates from the upper wing surface and lift drops',
        'Running out of cabin Wi-Fi',
        'Engine fuel freezing at sea level',
        'Turning cabin lights off'
      ],
      explanation: 'Above the critical angle of attack, smooth airflow breaks away cleanly, causing sudden loss of lift.',
      difficulty: 'Introductory'
    }
  ],

  btech_civil_env_mining: [
    {
      id: 'bt_ce1',
      topic: 'Structures & Beams',
      question: 'A uniform 10 m horizontal bridge beam supported at both ends carries a single 400 N load at its exact center. What upward reaction force acts at each support?',
      options: ['200 N each', '400 N each', '100 N each', '800 N each'],
      explanation: 'By symmetry and vertical equilibrium (R₁ + R₂ = 400 N), each end support carries half = 200 N.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ce2',
      topic: 'Reinforced Concrete',
      question: 'Concrete is very strong in compression (squashing) but weak in tension (stretching). How do engineers fix this in building beams?',
      options: [
        'By embedding steel reinforcing bars (rebar) in the tension zone of concrete',
        'By removing water during mixing',
        'By painting the outside with lime',
        'By making roofs out of glass only'
      ],
      explanation: 'Steel carries tensile pulling forces cleanly while concrete resists compression, creating composite RCC.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ce3',
      topic: 'Surveying Trigonometry',
      question: 'A surveyor stands 30 m away from a vertical tower on flat ground and measures an elevation angle of 45° to the top (ignoring eye height). How tall is the tower?',
      options: ['30 m', '15 m', '60 m', '42.4 m'],
      explanation: 'Height = Distance × tan(45°) = 30 × 1 = 30 m.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ce4',
      topic: 'Fluid Statics',
      question: 'Why are concrete dams built much thicker at the bottom than at the top?',
      options: [
        'Water pressure P = ρgh increases linearly with depth, pushing far harder near the base',
        'Fish push exclusively at the bottom',
        'Top concrete evaporates in sunlight',
        'Water temperature is hotter at the bottom'
      ],
      explanation: 'Hydrostatic water pressure rises proportionally with depth h, requiring greater base thickness against overturning.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ce5',
      topic: 'Concrete Curing',
      question: 'Why do construction workers keep freshly poured concrete slabs wet ("curing") for 7–14 days?',
      options: [
        'Cement needs water for continuous chemical hydration to reach full strength without shrinking and cracking',
        'To wash away all cement powder',
        'To soften concrete permanently',
        'To make steel rebar float upward'
      ],
      explanation: 'Curing prevents premature moisture loss so hydration crystals bond tightly for maximum strength.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ce6',
      topic: 'Soil & Foundations',
      question: 'Why do tall buildings require wide footings or deep piles resting on firm strata?',
      options: [
        'To spread the building’s heavy load safely so soil does not sink unevenly or fail under bearing pressure',
        'To store rainwater inside basement walls',
        'To attract lightning strikes safely',
        'To make rooms warmer in winter'
      ],
      explanation: 'Distributing Force over larger Area lowers soil bearing pressure below safe limits and prevents tilting.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ce7',
      topic: 'Water Treatment',
      question: 'In municipal drinking-water treatment, what does adding tiny amounts of chlorine accomplish as a final stage?',
      options: [
        'Disinfection — killing remaining harmful bacteria and pathogens in pipes',
        'Increasing water hardness intentionally',
        'Adding mud particles',
        'Lowering pH to strong acid'
      ],
      explanation: 'Chlorination provides residual disinfection protecting drinking water all the way through distribution pipes.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ce8',
      topic: 'Environmental Metrics',
      question: 'Why is high Biochemical Oxygen Demand (BOD) in a river a sign of organic pollution?',
      options: [
        'Microbes consume dissolved oxygen rapidly while decomposing sewage/organic waste, suffocating fish',
        'High BOD means fish produce extra oxygen',
        'River water has zero microbes',
        'Pure glacial water always has maximum BOD'
      ],
      explanation: 'Heavy organic waste feeds bacteria that deplete dissolved oxygen needed by aquatic life.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ce9',
      topic: 'Rainwater Harvesting',
      question: 'A flat 100 m² roof receives 0.05 m (50 mm) of rainfall. Assuming 80% collection efficiency, how many liters can be harvested? (1 m³ = 1,000 L)',
      options: ['4,000 liters', '5,000 liters', '500 liters', '400 liters'],
      explanation: 'Volume = 100 × 0.05 × 0.8 = 4 m³ = 4,000 liters.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ce10',
      topic: 'Mining Ore Math',
      question: 'An iron ore deposit contains 60% iron by mass. How much pure iron can be theoretically extracted from 500 tonnes of ore?',
      options: ['300 tonnes', '200 tonnes', '500 tonnes', '60 tonnes'],
      explanation: '60% of 500 tonnes = 0.60 × 500 = 300 tonnes.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ce11',
      topic: 'Mine Ventilation & Safety',
      question: 'Why is continuous mechanical ventilation critical in underground coal mines?',
      options: [
        'To supply fresh oxygen and dilute explosive methane (CH₄) and toxic carbon monoxide gases',
        'To freeze groundwater into ice',
        'To speed up rock erosion',
        'To power diesel locomotives without fuel'
      ],
      explanation: 'Accumulated methane or coal dust creates severe explosion risks without steady airflow dilution.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ce12',
      topic: 'Geotechnical Slope Safety',
      question: 'Why does heavy monsoon water soaking into a steep hillside soil increase landslide risk?',
      options: [
        'Water adds weight and pore pressure that reduces friction holding soil grains together',
        'Water turns sand into solid granite',
        'Rain eliminates Earth’s gravity temporarily',
        'Plant roots grow thicker in one hour'
      ],
      explanation: 'Increased pore-water pressure lowers effective shear strength along slip planes.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_ce13',
      topic: 'Trusses & Triangles',
      question: 'Why are steel bridges built largely out of triangular truss frames rather than unbraced squares?',
      options: [
        'A triangle is inherently rigid and resists changing shape without bending its sides',
        'Triangles use zero steel bolts',
        'Squares cannot hold paint',
        'Triangles double bridge length'
      ],
      explanation: 'Pin-jointed triangles distribute loads through pure axial tension and compression stably.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_ce14',
      topic: 'Air Quality',
      question: 'Why are PM2.5 particles (diameter <= 2.5 micrometers) considered more hazardous to lungs than coarse dust?',
      options: [
        'Their microscopic size bypasses nose filters and penetrates deep into alveoli and bloodstream',
        'They are larger than gravel stones',
        'They contain pure oxygen gas',
        'They evaporate above 5°C'
      ],
      explanation: 'Fine particulates evade upper airway defenses and cause deep respiratory and cardiovascular inflammation.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_ce15',
      topic: 'Area & Estimation',
      question: 'A rectangular classroom floor measures 8 m by 6 m. How many square floor tiles of side 0.5 m (area 0.25 m²) are needed to cover it exactly?',
      options: ['192 tiles', '96 tiles', '48 tiles', '120 tiles'],
      explanation: 'Floor area = 48 m². Tile area = 0.25 m². Tiles = 48 / 0.25 = 192 tiles.',
      difficulty: 'Foundation'
    }
  ],

  btech_robotics_mechatronics: [
    {
      id: 'bt_rm1',
      topic: 'Sensors vs Actuators',
      question: 'In a robotic arm system, which device is an ACTUATOR rather than a sensor?',
      options: [
        'A brushless servo motor rotating a wrist joint',
        'An ultrasonic distance detector',
        'An infrared line sensor',
        'A temperature thermistor'
      ],
      explanation: 'Sensors measure physical quantities (light, distance, heat); actuators convert signals into physical motion or force.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_rm2',
      topic: 'Feedback Control',
      question: 'How does a closed-loop control system (like an AC thermostat or drone stabilizer) differ from open-loop?',
      options: [
        'It continuously measures actual output via sensors and adjusts commands to minimize error',
        'It runs blind on a fixed timer regardless of room temperature or wind',
        'It has no power supply',
        'It ignores sensor readings permanently'
      ],
      explanation: 'Closed-loop feedback compares measured state against target setpoint to self-correct disturbances.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_rm3',
      topic: 'Kinematics Trigonometry',
      question: 'A 1-meter robotic arm link rotates 30° above the horizontal ground. How high is its tip? (sin 30° = 0.5)',
      options: ['0.5 meters', '0.866 meters', '1.0 meter', '0.25 meters'],
      explanation: 'Vertical height y = L × sin(θ) = 1 × 0.5 = 0.5 m.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_rm4',
      topic: 'Ultrasonic Sensing',
      question: 'An ultrasonic sensor emits a sound pulse (speed ~340 m/s) and hears the echo back in 0.01 seconds. How far is the wall?',
      options: ['1.7 meters', '3.4 meters', '34 meters', '0.85 meters'],
      explanation: 'Sound travels to the wall and back: Distance = (340 × 0.01) / 2 = 1.7 m.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_rm5',
      topic: 'PWM Motor Control',
      question: 'How does Pulse Width Modulation (PWM) control the speed of a DC motor using a digital pin?',
      options: [
        'By switching voltage ON and OFF rapidly and varying the duty cycle (% ON time)',
        'By physically changing gear teeth mid-spin',
        'By heating the battery with a candle',
        'By altering copper wire density'
      ],
      explanation: 'Higher PWM duty cycle delivers higher average voltage/power to the motor smoothly.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_rm6',
      topic: 'Motor Driver Isolation',
      question: 'Why must a 5 V microcontroller (like Arduino) drive a 12 V DC motor through an H-bridge/MOSFET driver instead of directly?',
      options: [
        'Microcontroller pins supply tiny current (~20 mA) and would burn out from heavy motor current and voltage spikes',
        'Microcontrollers only spin counter-clockwise',
        'Drivers decrease battery life intentionally',
        '12 V motors require no electricity'
      ],
      explanation: 'Motor drivers handle high currents safely and isolate sensitive digital logic from inductive voltage spikes.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_rm7',
      topic: 'Degrees of Freedom',
      question: 'A simple wheeled robot moves forward/backward along a straight rail only. How many Degrees of Freedom (DOF) does it have?',
      options: ['1 DOF', '3 DOF', '6 DOF', '0 DOF'],
      explanation: 'One independent translation axis equals 1 Degree of Freedom.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_rm8',
      topic: 'Stepper vs DC Motor',
      question: 'Why do 3D printers and CNC plotters prefer Stepper Motors over ordinary continuous DC motors?',
      options: [
        'Steppers move in precise discrete angular steps, enabling accurate positioning',
        'Steppers spin at 100,000 RPM silently',
        'Steppers work without wires or magnets',
        'DC motors cannot spin forward'
      ],
      explanation: 'Stepper coils step by exact fractions of a revolution (e.g., 1.8° per step) for repeatable positioning.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_rm9',
      topic: 'Automation Safety',
      question: 'In industrial robotics, what does a bright red E-Stop (Emergency Stop) button do immediately when pressed?',
      options: [
        'Cuts power to hazardous actuators immediately to protect human operators',
        'Doubles robot arm speed',
        'Saves spreadsheets to PDF',
        'Starts the cooling fan only'
      ],
      explanation: 'Hardwired E-Stop circuits override software to halt motion instantly during emergencies.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_rm10',
      topic: 'State Machines',
      question: 'An automatic elevator stays IDLE until a floor button is pressed, moves UP/DOWN, opens DOORS, then returns IDLE. This design pattern is a:',
      options: [
        'Finite State Machine (FSM)',
        'Random number generator',
        'Chemical distillation column',
        'Static HTML table'
      ],
      explanation: 'Modeling distinct states and valid transitions prevents unsafe actions like opening doors while moving.',
      difficulty: 'Introductory'
    }
  ],

  btech_chemical_petro_metal_textile: [
    {
      id: 'bt_cp1',
      topic: 'Mass Balance',
      question: '100 kg of a 10% salt solution is mixed with 100 kg of a 30% salt solution. What is the salt percentage of the final 200 kg mixture?',
      options: ['20%', '40%', '15%', '25%'],
      explanation: 'Total salt = 10 kg + 30 kg = 40 kg in 200 kg total -> (40 / 200) × 100 = 20%.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_cp2',
      topic: 'Separation Processes',
      question: 'Which physical property allows fractional distillation to separate crude oil into petrol, kerosene, and diesel?',
      options: [
        'Differences in boiling points of the hydrocarbon components',
        'Differences in magnetic attraction',
        'Differences in crystal color',
        'Electrical conductivity of water'
      ],
      explanation: 'Components vaporize and condense at different tower heights based on their boiling ranges.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_cp3',
      topic: 'Chemical Equilibrium',
      question: 'In an exothermic reaction releasing heat (A + B ⇌ C + Heat), raising the reactor temperature generally shifts equilibrium:',
      options: [
        'Toward the reactants (left), reducing yield of C',
        'Completely toward C until temperature hits zero',
        'Has zero effect on any reversible reaction',
        'Turns all products into noble gases'
      ],
      explanation: 'By Le Chatelier’s Principle, adding heat shifts an exothermic equilibrium backward to absorb excess heat.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_cp4',
      topic: 'Petroleum Reservoir Physics',
      question: 'In petroleum engineering, what is the difference between rock Porosity and Permeability?',
      options: [
        'Porosity measures empty pore space storing fluid; Permeability measures how easily fluids flow through connected pores',
        'Porosity measures oil color; Permeability measures well depth',
        'Both mean rock hardness',
        'Impermeable rock always flows fastest'
      ],
      explanation: 'A rock can hold oil in isolated pores (high porosity) yet block production if pores are unconnected (low permeability).',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cp5',
      topic: 'Hydrostatic Pressure',
      question: 'Drilling mud of density 1,200 kg/m³ fills a 1,000 m vertical borehole (g = 10 m/s²). What hydrostatic pressure acts at the bottom?',
      options: ['12 MPa (1.2 × 10⁷ Pa)', '1.2 kPa', '120 Pa', '120 MPa'],
      explanation: 'P = ρgh = 1,200 × 10 × 1,000 = 1.2 × 10⁷ Pa = 12 MPa.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_cp6',
      topic: 'Metallurgy & Alloys',
      question: 'Why is steel (iron + small carbon %) much stronger and harder than pure soft iron?',
      options: [
        'Small carbon atoms wedge into the iron crystal lattice, blocking atomic planes from slipping easily',
        'Carbon turns iron into a liquid at 20°C',
        'Pure iron contains zero metallic bonds',
        'Carbon makes steel lighter than hydrogen'
      ],
      explanation: 'Interstitial carbon distorts the iron lattice and pins dislocations, dramatically boosting yield strength.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cp7',
      topic: 'Corrosion Protection',
      question: 'How does coating steel sheets with zinc (galvanizing) protect steel even if a tiny scratch exposes the iron?',
      options: [
        'Zinc is more reactive and acts as a sacrificial anode, corroding preferentially to spare the steel',
        'Zinc absorbs all atmospheric oxygen forever',
        'Zinc turns iron into pure gold',
        'Scratched zinc emits ultraviolet light'
      ],
      explanation: 'Galvanic coupling makes zinc oxidize instead of iron, giving cathodic protection.',
      difficulty: 'Applied'
    },
    {
      id: 'bt_cp8',
      topic: 'Textile Fibers',
      question: 'Cotton is made primarily of which natural polymer, whereas wool and silk are built from?',
      options: [
        'Cotton = Cellulose; Wool/Silk = Proteins',
        'Cotton = Polyester; Wool/Silk = Glass',
        'Cotton = Metals; Wool/Silk = Starch',
        'Cotton = Nylon; Wool/Silk = Plastics'
      ],
      explanation: 'Plant fibers (cotton, linen) are cellulosic, while animal fibers (wool, silk) are proteinaceous.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_cp9',
      topic: 'Fabric Structure',
      question: 'Why do knitted T-shirt fabrics stretch far more comfortably than tightly woven denim jeans?',
      options: [
        'Knits interloop a continuous yarn so loops flex easily, whereas weaves interlace taut warp and weft threads at 90°',
        'Knits are glued with rubber',
        'Denim contains steel cables',
        'Woven threads cannot bend'
      ],
      explanation: 'Loop geometry in knitting gives natural elasticity compared to orthogonal interlacing in woven fabrics.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_cp10',
      topic: 'Heat Exchangers',
      question: 'In a chemical plant heat exchanger, why is counter-current flow (hot and cold fluids entering opposite ends) preferred over parallel flow?',
      options: [
        'It maintains a steadier temperature difference along the entire pipe length, transferring heat more efficiently',
        'It freezes the hot stream below 0°C',
        'It allows fluids to mix directly into one tank',
        'It requires zero metal piping'
      ],
      explanation: 'Counter-current flow avoids thermal pinch bottlenecks and allows the cold outlet to exceed the hot outlet temperature.',
      difficulty: 'Applied'
    }
  ],

  btech_biotech_biomed_food_agri: [
    {
      id: 'bt_bm1',
      topic: 'Bioprocess Math',
      question: 'A bacterial culture doubles every 30 minutes. Starting from 1,000 cells, how many cells exist after 2 hours?',
      options: ['16,000 cells', '4,000 cells', '8,000 cells', '2,000 cells'],
      explanation: '2 hours = four 30-minute generations: 1,000 × 2⁴ = 16,000 cells.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_bm2',
      topic: 'Bioreactor Engineering',
      question: 'Why do industrial fermenters (bioreactors) have impellers, spargers (air bubbles), and cooling jackets?',
      options: [
        'To keep microbes evenly suspended, supply oxygen, and remove metabolic heat so temperature stays optimal',
        'To boil microbes at 200°C',
        'To freeze culture broth solid',
        'To turn bacteria into plastic'
      ],
      explanation: 'Aerobic cells need dissolved oxygen, uniform nutrients, and strict temperature control to produce biologics.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_bm3',
      topic: 'Biomechanics',
      question: 'When your bicep lifts a dumbbell held in your hand with the elbow as fulcrum, which class of lever is the forearm?',
      options: [
        'Class 3 lever (effort applied between fulcrum and load)',
        'Class 1 lever (fulcrum in center like a seesaw)',
        'Wheel and axle',
        'Fixed pulley'
      ],
      explanation: 'Elbow = fulcrum, bicep insertion = middle effort, hand = load -> Class 3 lever favoring speed and range of motion.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_bm4',
      topic: 'Biomaterials & Safety',
      question: 'Why must medical implants like hip joints or dental screws be "biocompatible" (e.g., titanium alloys)?',
      options: [
        'So they do not corrode, release toxic ions, or trigger severe immune rejection inside body fluids',
        'So they dissolve completely in 10 minutes',
        'So magnets pull them out of the body',
        'So X-rays cannot see them'
      ],
      explanation: 'Titanium forms a stable inert oxide layer, integrating safely with bone without toxic corrosion.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_bm5',
      topic: 'Food Preservation',
      question: 'Why does dry biscuit or honey resist bacterial spoilage at room temperature far longer than fresh milk?',
      options: [
        'Very low available water activity (a_w) starves microbes of free water needed to grow',
        'Milk contains zero nutrients',
        'Honey boils naturally at 25°C',
        'Biscuits contain antibiotics'
      ],
      explanation: 'Microorganisms require free unbound water (high water activity); drying and concentrated sugar bind water.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_bm6',
      topic: 'Thermal Food Processing',
      question: 'What is the purpose of milk Pasteurization (heating briefly to ~72°C for 15 seconds then rapid cooling)?',
      options: [
        'Destroys disease-causing pathogens while preserving milk flavor and most nutrients',
        'Turns milk into solid cheese instantly',
        'Removes all calcium from milk',
        'Increases bacterial count tenfold'
      ],
      explanation: 'HTST pasteurization achieves safe pathogen reduction without scorching taste like prolonged boiling.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_bm7',
      topic: 'Irrigation Engineering',
      question: 'Why does drip irrigation conserve 30–60% more water than open flood irrigation in farms?',
      options: [
        'It delivers water slowly right to the plant root zone, cutting evaporation and deep runoff losses',
        'It sprays water high into dry afternoon winds',
        'It prevents photosynthesis completely',
        'It turns salt water into pure nitrogen'
      ],
      explanation: 'Targeted root-zone delivery minimizes surface evaporation and weed growth between crop rows.',
      difficulty: 'Foundation'
    },
    {
      id: 'bt_bm8',
      topic: 'Post-Harvest Tech',
      question: 'Why must harvested wheat or paddy grains be dried to ~12–14% moisture before airtight storage?',
      options: [
        'Excess moisture triggers mold growth, mycotoxins, and heat spoilage inside storage silos',
        'Dry grain weighs more per bag',
        'Wet grain attracts lightning',
        'Dry grain cannot be milled into flour'
      ],
      explanation: 'Lowering moisture below safe thresholds suppresses fungal respiration and insect infestation.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_bm9',
      topic: 'Diagnostic Biotechnology',
      question: 'What is the main purpose of PCR (Polymerase Chain Reaction) in molecular biology and diagnostics?',
      options: [
        'To amplify tiny traces of a target DNA sequence into millions of detectable copies',
        'To measure blood pressure on the upper arm',
        'To separate cream from milk',
        'To weld stainless steel pipes'
      ],
      explanation: 'Thermal cycling with heat-stable DNA polymerase copies specific DNA fragments exponentially for testing.',
      difficulty: 'Introductory'
    },
    {
      id: 'bt_bm10',
      topic: 'Biosignals & Devices',
      question: 'What does an Electrocardiogram (ECG / EKG) record from skin electrodes on the chest and limbs?',
      options: [
        'Tiny electrical signals generated as heart muscle chambers depolarize and contract',
        'Bone density of the ribs',
        'Lung air volume directly in liters',
        'Stomach acid pH'
      ],
      explanation: 'ECG traces cardiac electrical activity (P-QRS-T waves) to assess heart rhythm and conduction.',
      difficulty: 'Introductory'
    }
  ]
};
