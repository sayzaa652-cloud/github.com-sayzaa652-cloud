import { RawMCQ } from './degreeDiplomaQuestionsPart1';

// ============================================================================
// PART 3 QUESTION BANKS: LAW, SPECIALIZED BBA/BCOM, BCA POOLS, MEDICAL POOLS,
// FOUNDATION POOLS, AND EXPANDED APTITUDE ITEMS
// ============================================================================

export const LAW_CONSTITUTIONAL_BANK: RawMCQ[] = [
  {
    id: 'law_const_1',
    topic: 'Constitutional Law',
    question: 'Under the Indian Constitution, which Fundamental Right is guaranteed under Article 21?',
    options: [
      'Protection of life and personal liberty',
      'Right to equality before the law',
      'Freedom of speech and expression',
      'Right to constitutional remedies'
    ],
    explanation: 'Article 21 guarantees that no person shall be deprived of life or personal liberty except according to procedure established by law.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_const_2',
    topic: 'Constitutional Law',
    question: 'Which constitutional writ literally translates to "We Command" and directs a public authority to perform an obligatory duty?',
    options: [
      'Mandamus',
      'Habeas Corpus',
      'Quo Warranto',
      'Certiorari'
    ],
    explanation: 'Mandamus is issued by higher courts to compel a public official or statutory authority to perform a mandatory legal duty.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_const_3',
    topic: 'Constitutional Law',
    question: 'The historic doctrine of "Basic Structure" of the Indian Constitution was established by the Supreme Court in which landmark case?',
    options: [
      'Kesavananda Bharati v. State of Kerala (1973)',
      'Golaknath v. State of Punjab (1967)',
      'Maneka Gandhi v. Union of India (1978)',
      'Minerva Mills v. Union of India (1980)'
    ],
    explanation: 'Kesavananda Bharati (1973) held that Parliament cannot amend the essential features or basic structure of the Constitution.',
    difficulty: 'Applied'
  },
  {
    id: 'law_const_4',
    topic: 'Constitutional Law',
    question: 'Which schedule of the Indian Constitution deals with the allocation of legislative powers into Union, State, and Concurrent lists?',
    options: [
      'Seventh Schedule',
      'Fifth Schedule',
      'Eighth Schedule',
      'Tenth Schedule'
    ],
    explanation: 'The Seventh Schedule (Article 246) delineates powers between Union, State, and Concurrent Lists.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_const_5',
    topic: 'Constitutional Law',
    question: 'What is the standard constitutional remedy when a Fundamental Right is violated, accessible directly under Article 32?',
    options: [
      'Approaching the Supreme Court directly for enforcement of Fundamental Rights',
      'Filing a civil suit in the subordinate district court',
      'Lodging a complaint with the local municipal council',
      'Applying for arbitration under commercial law'
    ],
    explanation: 'Article 32 guarantees the right to move the Supreme Court directly for the enforcement of Fundamental Rights.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_const_6',
    topic: 'Constitutional Law',
    question: 'The Directive Principles of State Policy (Part IV of the Indian Constitution) are borrowed primarily from which country\'s constitution?',
    options: [
      'Ireland',
      'United States',
      'United Kingdom',
      'Australia'
    ],
    explanation: 'The makers of the Indian Constitution adapted the Directive Principles of State Policy from the Irish Constitution of 1937.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_const_7',
    topic: 'Constitutional Law',
    question: 'Who administers the oath of office to the President of India?',
    options: [
      'The Chief Justice of India',
      'The Prime Minister of India',
      'The Speaker of the Lok Sabha',
      'The Vice President of India'
    ],
    explanation: 'Under Article 60, the Chief Justice of India (or senior-most Supreme Court judge available) administers the oath to the President.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_const_8',
    topic: 'Constitutional Law',
    question: 'What is the minimum voting age for Indian citizens as established by the 61st Constitutional Amendment Act, 1988?',
    options: [
      '18 years',
      '21 years',
      '25 years',
      '16 years'
    ],
    explanation: 'The 61st Amendment lowered the voting age for Lok Sabha and Legislative Assembly elections from 21 to 18 years.',
    difficulty: 'Foundation'
  }
];

export const LAW_CONTRACTS_COMMERCIAL_BANK: RawMCQ[] = [
  {
    id: 'law_cont_1',
    topic: 'Law of Contracts & Corporate Law',
    question: 'Under the Indian Contract Act, 1872, an agreement without which essential element is considered void ab initio?',
    options: [
      'Lawful consideration',
      'Witness attestation by a notary public',
      'Registration on stamp paper',
      'Presence of three legal advocates'
    ],
    explanation: 'Under Section 25, an agreement made without consideration is void, subject to few statutory exceptions.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_cont_2',
    topic: 'Law of Contracts & Corporate Law',
    question: 'What is the legal status of an agreement entered into by a minor under Indian contract law (Mohori Bibee v. Dharmodas Ghose)?',
    options: [
      'Void ab initio (void from the very beginning)',
      'Voidable at the option of the minor',
      'Valid if signed by a guardian',
      'Enforceable once the minor turns 18'
    ],
    explanation: 'The Privy Council held that a minor’s agreement is absolutely void ab initio and cannot be enforced or ratified.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_cont_3',
    topic: 'Law of Contracts & Corporate Law',
    question: 'In company law, what does the doctrine of "lifting the corporate veil" refer to?',
    options: [
      'Disregarding separate legal entity status to penalize actual individuals behind fraud',
      'Publishing annual company accounts to public stock exchanges',
      'Allowing foreign direct investment without government approval',
      'Dissolving the board of directors upon insolvency'
    ],
    explanation: 'Courts lift the corporate veil when the corporate personality is used for fraudulent, unlawful, or tax evasion purposes.',
    difficulty: 'Applied'
  },
  {
    id: 'law_cont_4',
    topic: 'Law of Contracts & Corporate Law',
    question: 'Which legal remedy allows an injured party in a breach of contract to receive compensation for the loss suffered?',
    options: [
      'Damages (liquidated or unliquidated)',
      'Habeas corpus',
      'Insolvency petition',
      'Summary execution'
    ],
    explanation: 'Damages are monetary compensation awarded under Section 73 of the Contract Act for direct loss naturally arising from a breach.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_cont_5',
    topic: 'Law of Contracts & Corporate Law',
    question: 'Under the Companies Act, 2013, what is the maximum number of members a Private Limited Company can have (excluding employee shareholders)?',
    options: [
      '200 members',
      '50 members',
      '100 members',
      'No upper limit'
    ],
    explanation: 'Section 2(68) of the Companies Act, 2013 caps the membership of a private company at 200.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_cont_6',
    topic: 'Law of Contracts & Corporate Law',
    question: 'What is a "contingent contract" as defined under Section 31 of the Indian Contract Act?',
    options: [
      'A contract to do or not do something if some collateral event happens or does not happen',
      'An agreement signed between two government bodies only',
      'A contract that cannot be altered under any circumstances',
      'A contract enforceable only outside Indian jurisdiction'
    ],
    explanation: 'A contingent contract is conditioned on the happening or non-happening of an uncertain future collateral event (e.g., insurance).',
    difficulty: 'Introductory'
  }
];

export const LAW_CRIMINAL_TORTS_BANK: RawMCQ[] = [
  {
    id: 'law_crim_1',
    topic: 'Criminal Law & Torts',
    question: 'What fundamental Latin maxim in criminal jurisprudence states that an act does not make a person guilty unless the mind is also guilty?',
    options: [
      'Actus non facit reum nisi mens sit rea',
      'Ignorantia juris non excusat',
      'Res ipsa loquitur',
      'Ubi jus ibi remedium'
    ],
    explanation: 'This fundamental principle establishes that both physical act (actus reus) and guilty intent (mens rea) are necessary for criminal liability.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_crim_2',
    topic: 'Criminal Law & Torts',
    question: 'In the Law of Torts, what does "Damnum sine injuria" mean?',
    options: [
      'Damage or loss suffered without violation of a legal right (not actionable)',
      'Violation of a legal right without actual financial damage (actionable)',
      'Criminal offense committed without physical evidence',
      'Breach of contract without formal consideration'
    ],
    explanation: 'Damnum sine injuria means damage without legal injury; since no legal right was infringed, no lawsuit can succeed (e.g. Gloucester Grammar School case).',
    difficulty: 'Applied'
  },
  {
    id: 'law_crim_3',
    topic: 'Criminal Law & Torts',
    question: 'Under the rule of "Strict Liability" established in Rylands v. Fletcher, a defendant is held liable if which condition occurs?',
    options: [
      'A non-natural use of land causes an escape of a dangerous thing that harms neighbors',
      'The defendant intended malicious injury to the plaintiff',
      'The plaintiff failed to install warning boards on public property',
      'An act of god causes simultaneous regional damage'
    ],
    explanation: 'Rylands v. Fletcher established strict liability for non-natural land use where a brought-in substance escapes and causes mischief.',
    difficulty: 'Applied'
  },
  {
    id: 'law_crim_4',
    topic: 'Criminal Law & Torts',
    question: 'Which legal doctrine makes an employer or master liable for the tortious acts of an employee committed in the ordinary course of employment?',
    options: [
      'Vicarious Liability',
      'Absolute Immunity',
      'Contributory Negligence',
      'Novus Actus Interveniens'
    ],
    explanation: 'Vicarious liability holds a principal/master responsible for wrongful acts committed by an agent/servant during the course of employment.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_crim_5',
    topic: 'Criminal Law & Torts',
    question: 'What is the burden of proof required for conviction in criminal trials under Indian jurisprudence?',
    options: [
      'Proof beyond reasonable doubt',
      'Preponderance of probabilities',
      'Subjective satisfaction of the investigating officer',
      'Clear and convincing commercial presumption'
    ],
    explanation: 'In criminal law, the prosecution must prove guilt beyond reasonable doubt; civil cases rely on preponderance of probabilities.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_crim_6',
    topic: 'Criminal Law & Torts',
    question: 'In forensic investigation, what does the "Chain of Custody" of physical evidence verify?',
    options: [
      'Unbroken chronological documentation showing the seizure, custody, transfer, and analysis of evidence',
      'The purchase receipts of forensic lab machinery',
      'The police rank hierarchy of the officers present at the police station',
      'The financial net worth of the suspected accused'
    ],
    explanation: 'Chain of custody demonstrates that evidence has not been contaminated, substituted, or tampered with prior to court presentation.',
    difficulty: 'Introductory'
  }
];

export const LAW_CYBER_IPR_BANK: RawMCQ[] = [
  {
    id: 'law_ipr_1',
    topic: 'Cyber Law & Intellectual Property Rights',
    question: 'In Indian Intellectual Property Law, what is the statutory duration of patent protection granted for an invention from the filing date?',
    options: [
      '20 years',
      '10 years',
      '60 years',
      'Lifetime of the inventor plus 50 years'
    ],
    explanation: 'Under the Indian Patents Act, 1970, patents are granted for a non-renewable period of 20 years from the date of application.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_ipr_2',
    topic: 'Cyber Law & Intellectual Property Rights',
    question: 'Under the Information Technology Act, 2000, which section was famously struck down by the Supreme Court in Shreya Singhal v. Union of India for violating free speech?',
    options: [
      'Section 66A',
      'Section 43A',
      'Section 65',
      'Section 69'
    ],
    explanation: 'Section 66A, which criminalized sending offensive messages through communication services, was invalidated for violating Article 19(1)(a).',
    difficulty: 'Introductory'
  },
  {
    id: 'law_ipr_3',
    topic: 'Cyber Law & Intellectual Property Rights',
    question: 'What type of intellectual property protects logos, brand names, slogans, and distinctive business identifiers?',
    options: [
      'Trademark',
      'Patent',
      'Industrial Design',
      'Trade Secret'
    ],
    explanation: 'Trademarks protect words, symbols, and designs that distinguish goods or services of one enterprise from those of competitors.',
    difficulty: 'Foundation'
  },
  {
    id: 'law_ipr_4',
    topic: 'Cyber Law & Intellectual Property Rights',
    question: 'What is the term of copyright protection for literary, musical, and artistic works in India?',
    options: [
      'Lifetime of the author plus 60 years',
      '20 years from the date of creation',
      '10 years with periodic renewals',
      '50 years from commercial publication only'
    ],
    explanation: 'Under the Indian Copyright Act, 1957, copyright in original literary/artistic works subsists for the author’s life plus 60 years.',
    difficulty: 'Introductory'
  },
  {
    id: 'law_ipr_5',
    topic: 'Cyber Law & Intellectual Property Rights',
    question: 'Which legal mechanism under the Information Technology Act grants legal recognition to electronic records and digital signatures?',
    options: [
      'Asymmetric cryptosystem with hash functions and public-private key pairs',
      'Physical handwriting scanned via a flatbed scanner',
      'Verbal consent recorded over a cellular telephone call',
      'An unencrypted text email containing user credentials'
    ],
    explanation: 'Digital signatures rely on public key cryptography (asymmetric key pairs) and hash algorithms to ensure authentication and integrity.',
    difficulty: 'Introductory'
  }
];

// ============================================================================
// EXPANDED BBA / B.COM SPECIALIZED POOLS
// ============================================================================

export const BBA_FINANCE_SPECIALIZED_BANK: RawMCQ[] = [
  {
    id: 'bba_fin_1',
    topic: 'Corporate Finance & Valuation',
    question: 'When evaluating mutually exclusive capital investment projects, which capital budgeting metric is universally preferred because it measures direct shareholder wealth addition?',
    options: [
      'Net Present Value (NPV)',
      'Payback Period (PBP)',
      'Accounting Rate of Return (ARR)',
      'Gross Profit Margin'
    ],
    explanation: 'NPV directly measures the dollar/rupee increase in firm equity value and properly handles non-normal cash flows and reinvestment rates.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_fin_2',
    topic: 'Corporate Finance & Valuation',
    question: 'In the Capital Asset Pricing Model (CAPM), what does the Beta coefficient (β) measure?',
    options: [
      'Systematic (market) risk of a stock relative to the overall market portfolio',
      'Unsystematic diversifiable company-specific operational risk',
      'The total debt-to-equity ratio of a corporate entity',
      'Historical compound annual growth rate of dividends'
    ],
    explanation: 'Beta measures a stock’s sensitivity and systematic risk exposure to broad market fluctuations that cannot be eliminated by diversification.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_fin_3',
    topic: 'Working Capital & Ratio Analysis',
    question: 'How is a company\'s "Current Ratio" calculated, and what does it assess?',
    options: [
      'Current Assets divided by Current Liabilities; tests short-term liquidity solvency',
      'Total Debt divided by Shareholder Equity; tests long-term capital gearing',
      'Net Profit divided by Sales Revenue; tests operating efficiency',
      'Current Liabilities divided by Operating Cash Flow; tests default risk'
    ],
    explanation: 'Current Ratio = Current Assets / Current Liabilities. A ratio above 1.5–2.0 generally indicates adequate cushion to settle obligations due within 1 year.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_fin_4',
    topic: 'Corporate Finance & Valuation',
    question: 'What is the weighted average cost of capital (WACC) used for in corporate financial decision making?',
    options: [
      'The minimum hurdle rate of return that new investment projects must exceed to create value',
      'The statutory corporate tax rate levied by the central revenue department',
      'The historical interest rate paid to short-term trade suppliers',
      'The gross dividend yield declared at the annual general meeting'
    ],
    explanation: 'WACC reflects the blended average cost of equity and debt financing, serving as the required discount rate for capital investment decisions.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_fin_5',
    topic: 'Financial Markets & Institutions',
    question: 'What distinguishes an Initial Public Offering (IPO) in the primary market from transactions in the secondary market?',
    options: [
      'In an IPO, newly issued securities are sold directly by the issuing company to raise capital',
      'In an IPO, existing retail investors trade registered shares among themselves',
      'In an IPO, all transactions are settled exclusively in cash at bank counters',
      'In an IPO, only institutional banks are legally permitted to bid'
    ],
    explanation: 'Primary market transactions (like an IPO) channel new funds directly to the issuing company, whereas secondary markets facilitate liquidity among investors.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_fin_6',
    topic: 'Corporate Finance & Valuation',
    question: 'In the DuPont analysis framework, Return on Equity (ROE) is decomposed into which three multiplicative financial drivers?',
    options: [
      'Net Profit Margin × Asset Turnover × Financial Leverage (Equity Multiplier)',
      'Gross Margin × Operating Margin × Net Margin',
      'Current Ratio × Quick Ratio × Cash Ratio',
      'EBITDA × Debt Ratio × Dividend Payout'
    ],
    explanation: 'DuPont analysis: ROE = (Net Income / Sales) × (Sales / Total Assets) × (Total Assets / Equity), isolating profitability, efficiency, and leverage.',
    difficulty: 'Applied'
  },
  {
    id: 'bba_fin_7',
    topic: 'Working Capital & Ratio Analysis',
    question: 'What does a negative "Cash Conversion Cycle" (CCC) imply for a retail company like a supermarket chain or e-commerce giant?',
    options: [
      'The company collects cash from customers before paying its trade suppliers, generating free short-term financing',
      'The company is on the verge of bankruptcy due to unpaid debt',
      'The company has excessive unsold inventory sitting in warehouses',
      'The company refuses to offer electronic digital payments'
    ],
    explanation: 'A negative CCC means operating cash flows arrive from customers faster than payables are settled, providing suppliers’ working capital financing.',
    difficulty: 'Applied'
  },
  {
    id: 'bba_fin_8',
    topic: 'Corporate Finance & Valuation',
    question: 'Under Modigliani-Miller Theorem with corporate taxes, why does debt financing provide a financial advantage to corporations?',
    options: [
      'Interest payments on debt are tax-deductible, creating a valuable interest tax shield',
      'Debt holders never demand repayment of principal if earnings fall',
      'Equity shares become risk-free once corporate bonds are issued',
      'Interest rates are legally capped by central banks for private firms'
    ],
    explanation: 'Interest is an allowable business expense deducted before calculating taxable profit, creating an interest tax shield that increases firm value.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_fin_9',
    topic: 'Financial Markets & Institutions',
    question: 'What is the primary role of the Securities and Exchange Board of India (SEBI)?',
    options: [
      'Protecting the interests of investors in securities and promoting market development and regulation',
      'Minting physical currency notes and setting national repo rates',
      'Collecting direct personal and corporate income taxes across states',
      'Formulating export-import customs duties and trade tariffs'
    ],
    explanation: 'SEBI is India’s statutory capital markets regulator responsible for investor protection, listing norms, and fair trading on stock exchanges.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_fin_10',
    topic: 'Corporate Finance & Valuation',
    question: 'What does the "Time Value of Money" principle establish about a rupee received today versus a rupee received five years from now?',
    options: [
      'A rupee today is worth more due to its earning capacity, inflation, and uncertainty of future cash flows',
      'A rupee five years later is always worth more due to expected compounding',
      'Both have identical economic worth because face currency value is sovereign',
      'Future rupees carry no reinvestment risk or inflation discount'
    ],
    explanation: 'Because money can earn interest and purchasing power decreases with inflation, a present sum is economically superior to the same nominal future sum.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_fin_11',
    topic: 'Working Capital & Ratio Analysis',
    question: 'If a firm has an Inventory Turnover Ratio of 12 times a year, approximately how many days on average does inventory stay in stock before being sold?',
    options: [
      'Approximately 30.4 days (365 / 12)',
      'Approximately 120 days',
      'Approximately 12 days',
      'Approximately 60 days'
    ],
    explanation: 'Days Sales of Inventory (DSI) = 365 / Inventory Turnover = 365 / 12 ≈ 30.4 days.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_fin_12',
    topic: 'Corporate Finance & Valuation',
    question: 'Which financial instrument represents an ownership stake in a corporation with residual claims on earnings and assets?',
    options: [
      'Equity shares (Common stock)',
      'Debentures',
      'Commercial paper',
      'Treasury bills'
    ],
    explanation: 'Equity shareholders are residual owners who enjoy voting rights and dividends from remaining earnings after debt service.',
    difficulty: 'Foundation'
  }
];

export const BBA_MARKETING_MANAGEMENT_BANK: RawMCQ[] = [
  {
    id: 'bba_mkt_1',
    topic: 'Marketing & Consumer Strategy',
    question: 'In marketing strategy, what does the "STP" framework stand for?',
    options: [
      'Segmentation, Targeting, and Positioning',
      'Sales, Turnover, and Profitability',
      'Strategy, Tactics, and Performance',
      'Supply, Transportation, and Packaging'
    ],
    explanation: 'STP consists of segmenting the market into distinct groups, targeting high-potential customer groups, and positioning the product distinctly.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_mkt_2',
    topic: 'Marketing & Consumer Strategy',
    question: 'Which of the 4Ps of marketing is the only element that generates direct commercial revenue, while the other three generate costs?',
    options: [
      'Price',
      'Product',
      'Promotion',
      'Place'
    ],
    explanation: 'Price captures financial value and delivers revenue; Product, Place (distribution), and Promotion are investment and cost elements.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_mkt_3',
    topic: 'Human Resources & Organizational Behavior',
    question: 'According to Herzberg\'s Two-Factor Theory of motivation, which of the following is considered a "Motivator" rather than a "Hygiene factor"?',
    options: [
      'Challenging work and personal achievement',
      'Salary and compensation benefits',
      'Safe physical working conditions',
      'Company administrative policies'
    ],
    explanation: 'Herzberg identified achievement, recognition, and growth as true motivators; salary and working conditions are hygiene factors that prevent dissatisfaction.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_mkt_4',
    topic: 'Operations & Supply Chain',
    question: 'What is the "Economic Order Quantity" (EOQ) formula designed to minimize in inventory management?',
    options: [
      'Total holding costs plus total ordering costs',
      'Total purchase cost of raw materials',
      'Factory floor square footage rent',
      'Employee monthly payroll overtime'
    ],
    explanation: 'EOQ balances ordering costs against inventory carrying/holding costs to identify the optimal purchase batch size that minimizes combined costs.',
    difficulty: 'Introductory'
  },
  {
    id: 'bba_mkt_5',
    topic: 'Digital Business & E-Commerce',
    question: 'What metric represents the total cost invested in acquiring a single paying new customer across marketing campaigns?',
    options: [
      'Customer Acquisition Cost (CAC)',
      'Customer Lifetime Value (CLV)',
      'Return on Ad Spend (ROAS)',
      'Click-Through Rate (CTR)'
    ],
    explanation: 'CAC = Total marketing and sales spend / Total new customers acquired during that specific marketing period.',
    difficulty: 'Foundation'
  },
  {
    id: 'bba_mkt_6',
    topic: 'Strategic Management',
    question: 'In a SWOT analysis, which two components evaluate internal company attributes rather than external environmental factors?',
    options: [
      'Strengths and Weaknesses',
      'Opportunities and Threats',
      'Strengths and Opportunities',
      'Weaknesses and Threats'
    ],
    explanation: 'Strengths and Weaknesses reside internally within the organization, while Opportunities and Threats exist in the external competitive environment.',
    difficulty: 'Foundation'
  }
];

// ============================================================================
// FOUNDATION POOLS FOR INTERMEDIATE ACADEMIC CONCEPTS
// ============================================================================

export const FOUNDATION_ACCOUNTANCY_BANK: RawMCQ[] = [
  {
    id: 'fnd_acc_1',
    topic: 'Basic Accountancy',
    question: 'What is the fundamental Accounting Equation that must balance on every corporate balance sheet?',
    options: [
      'Assets = Liabilities + Owner\'s Equity',
      'Assets = Revenue - Operating Expenses',
      'Gross Profit = Sales - Cost of Goods Sold',
      'Liabilities = Assets + Retained Earnings'
    ],
    explanation: 'The fundamental balance sheet equation is Assets = Liabilities + Equity (or Capital). Every transaction affects both sides equally.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_acc_2',
    topic: 'Basic Accountancy',
    question: 'Under the "Golden Rules of Accounting", what is the rule for Real Accounts (such as Machinery, Cash, or Land)?',
    options: [
      'Debit what comes in, Credit what goes out',
      'Debit the receiver, Credit the giver',
      'Debit all expenses and losses, Credit all incomes and gains',
      'Debit capital accounts, Credit reserve accounts'
    ],
    explanation: 'Real accounts follow the rule: Debit what comes in (asset acquisition), Credit what goes out (asset disposal).',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_acc_3',
    topic: 'Basic Accountancy',
    question: 'What accounting convention mandates that potential future losses should be anticipated and provided for, but unrealized future gains should not be recorded until realized?',
    options: [
      'Conservatism (Prudence) Convention',
      'Materiality Convention',
      'Consistency Convention',
      'Full Disclosure Convention'
    ],
    explanation: 'The conservatism or prudence convention dictates providing for all anticipated losses while ignoring anticipated or unrealized gains.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_acc_4',
    topic: 'Basic Accountancy',
    question: 'Which financial statement summarizes an enterprise\'s revenues, costs, and expenses incurred during a specific accounting period?',
    options: [
      'Profit & Loss Statement (Income Statement)',
      'Balance Sheet',
      'Trial Balance',
      'Statement of Affairs'
    ],
    explanation: 'The Profit & Loss statement records operating revenues and expenditures over a period to compute net operational profit or loss.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_acc_5',
    topic: 'Basic Accountancy',
    question: 'In depreciation accounting, how does the Straight-Line Method (SLM) allocate asset depreciation across years?',
    options: [
      'An equal, constant amount of depreciation is charged every year throughout useful life',
      'Depreciation decreases each year as the book value decreases',
      'Depreciation is charged only when physical equipment requires repair',
      'Depreciation is doubled in alternate accounting cycles'
    ],
    explanation: 'SLM spreads asset cost evenly: Annual Depreciation = (Cost - Salvage Value) / Useful Life.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_acc_6',
    topic: 'Basic Accountancy',
    question: 'What is the purpose of preparing a Bank Reconciliation Statement (BRS)?',
    options: [
      'To reconcile discrepancies between the cash book bank balance and the bank passbook balance',
      'To verify physical cash available inside the business office locker',
      'To calculate total income tax payable to the revenue authority',
      'To sanction new bank overdraft loans for commercial clients'
    ],
    explanation: 'A BRS identifies timing differences (e.g. unpresented cheques, direct bank credits) between the business cash book and the bank passbook.',
    difficulty: 'Introductory'
  }
];

export const FOUNDATION_COMMERCE_BUSINESS_BANK: RawMCQ[] = [
  {
    id: 'fnd_com_1',
    topic: 'Commerce & Business Fundamentals',
    question: 'Which form of business organization provides owners with limited financial liability up to their share capital investment?',
    options: [
      'Joint Stock Company (Private or Public Limited)',
      'Sole Proprietorship',
      'Traditional Joint Hindu Family business for Karta',
      'General Unregistered Partnership'
    ],
    explanation: 'Company shareholders have limited liability, meaning personal private assets cannot be seized to settle corporate insolvency debts.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_com_2',
    topic: 'Commerce & Business Fundamentals',
    question: 'What are the five classical management functions famously outlined by Henri Fayol?',
    options: [
      'Planning, Organizing, Commanding/Directing, Coordinating, and Controlling',
      'Advertising, Manufacturing, Shipping, Invoicing, and Auditing',
      'Hiring, Compensating, Promoting, Transferring, and Retiring',
      'Borrowing, Investing, Budgeting, Taxing, and Liquidating'
    ],
    explanation: 'Fayol categorized managerial activity into planning, organizing, directing/commanding, coordinating, and controlling (PODC).',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_com_3',
    topic: 'Commerce & Business Fundamentals',
    question: 'In microeconomics, what does "Price Elasticity of Demand" measure?',
    options: [
      'The percentage change in quantity demanded resulting from a percentage change in price',
      'The speed at which manufacturers ship inventory to urban markets',
      'The total manufacturing cost increase per additional unit produced',
      'The difference between consumer wholesale price and retail price'
    ],
    explanation: 'Price elasticity of demand (Ed) measures responsiveness: % change in quantity demanded divided by % change in price.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_com_4',
    topic: 'Commerce & Business Fundamentals',
    question: 'What is Goods and Services Tax (GST) classified as under the Indian taxation framework?',
    options: [
      'A multi-stage destination-based comprehensive indirect tax',
      'A direct progressive income tax levied on net personal earnings',
      'A municipal property tax paid annually on commercial real estate',
      'A capital gains tax on long-term equity transactions'
    ],
    explanation: 'GST is a comprehensive multi-stage indirect tax levied on value addition at each step and collected at the point of final consumption (destination-based).',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_com_5',
    topic: 'Commerce & Business Fundamentals',
    question: 'Which document represents the fundamental constitution of a company defining its objects, name, and registered office state?',
    options: [
      'Memorandum of Association (MoA)',
      'Articles of Association (AoA)',
      'Company Prospectus',
      'Annual Statutory Audit Report'
    ],
    explanation: 'The Memorandum of Association (MoA) defines the external boundaries, fundamental purpose, and powers of a corporate entity.',
    difficulty: 'Foundation'
  }
];

export const FOUNDATION_MATH_BANK: RawMCQ[] = [
  {
    id: 'fnd_math_1',
    topic: 'Mathematics Foundation',
    question: 'What is the derivative of f(x) = x³ - 5x² + 7x - 9 with respect to x?',
    options: [
      '3x² - 10x + 7',
      '3x² - 5x + 7',
      'x² - 10x + 7',
      '3x³ - 10x² + 7'
    ],
    explanation: 'Using power rule d/dx(x^n) = n*x^(n-1): d/dx(x³) = 3x², d/dx(-5x²) = -10x, d/dx(7x) = 7, d/dx(-9) = 0.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_math_2',
    topic: 'Mathematics Foundation',
    question: 'For a 2×2 matrix A = [[3, 2], [1, 4]], what is the determinant |A|?',
    options: [
      '10',
      '14',
      '12',
      '8'
    ],
    explanation: 'Determinant |A| = (3 × 4) - (2 × 1) = 12 - 2 = 10.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_math_3',
    topic: 'Mathematics Foundation',
    question: 'If two fair 6-sided dice are rolled simultaneously, what is the probability that the sum of the numbers shown is equal to 7?',
    options: [
      '1/6 (6 outcomes out of 36)',
      '1/12',
      '7/36',
      '1/4'
    ],
    explanation: 'Pairs giving 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 combinations. Total outcomes = 36. Probability = 6/36 = 1/6.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_math_4',
    topic: 'Mathematics Foundation',
    question: 'What is the value of the limit: lim (x → 0) [sin(x) / x]?',
    options: [
      '1',
      '0',
      'Undefined / Infinity',
      'π'
    ],
    explanation: 'Standard trigonometric limit theorem confirms that lim (x → 0) [sin(x) / x] = 1.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_math_5',
    topic: 'Mathematics Foundation',
    question: 'What is the integral of f(x) = e^(2x) dx?',
    options: [
      '(1/2) e^(2x) + C',
      '2 e^(2x) + C',
      'e^(2x) + C',
      '(1/4) e^(2x) + C'
    ],
    explanation: 'Integral of e^(kx) dx = (1/k) e^(kx) + C. For k=2, this is (1/2) e^(2x) + C.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_math_6',
    topic: 'Mathematics Foundation',
    question: 'If vector A = 3i + 4j, what is the magnitude (Euclidean norm) of vector A?',
    options: [
      '5',
      '7',
      '25',
      '12'
    ],
    explanation: '|A| = √(3² + 4²) = √(9 + 16) = √25 = 5.',
    difficulty: 'Foundation'
  }
];

export const FOUNDATION_PHYSICS_BANK: RawMCQ[] = [
  {
    id: 'fnd_phy_1',
    topic: 'Physics Foundation',
    question: 'According to Ohm\'s Law, what happens to the electric current flowing through a fixed ohmic resistor if the applied voltage is tripled?',
    options: [
      'The current is tripled',
      'The current remains unchanged',
      'The current is reduced to one-third',
      'The current increases nine-fold'
    ],
    explanation: 'V = I × R. When resistance R is constant, current I is directly proportional to voltage V, so tripling V triples I.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_phy_2',
    topic: 'Physics Foundation',
    question: 'What type of lens is prescribed to correct myopia (nearsightedness) by diverging incoming light rays before they reach the eye lens?',
    options: [
      'Concave lens (diverging lens)',
      'Convex lens (converging lens)',
      'Cylindrical bifocal lens only',
      'Plano-convex mirror'
    ],
    explanation: 'In myopia, images focus in front of the retina; a concave (diverging) lens spreads rays so the focus lands properly on the retina.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_phy_3',
    topic: 'Physics Foundation',
    question: 'Which conservation law forms the fundamental physical basis of Bernoulli\'s Principle in fluid dynamics?',
    options: [
      'Conservation of mechanical energy',
      'Conservation of linear momentum',
      'Conservation of electric charge',
      'Conservation of angular momentum'
    ],
    explanation: 'Bernoulli’s equation relates pressure, kinetic energy, and potential energy per unit volume, derived from conservation of energy.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_phy_4',
    topic: 'Physics Foundation',
    question: 'What is the kinetic energy of an object of mass 4 kg moving at a uniform speed of 5 m/s?',
    options: [
      '50 Joules',
      '20 Joules',
      '100 Joules',
      '10 Joules'
    ],
    explanation: 'Kinetic Energy = 1/2 × m × v² = 0.5 × 4 × (5)² = 2 × 25 = 50 Joules.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_phy_5',
    topic: 'Physics Foundation',
    question: 'In thermodynamics, the First Law is an expression of which universal physical principle?',
    options: [
      'Law of Conservation of Energy (ΔU = Q - W)',
      'Entropy of an isolated system always increases',
      'Absolute zero temperature cannot be attained',
      'Thermal equilibrium defines equality of temperature'
    ],
    explanation: 'The First Law states that energy cannot be created or destroyed, only transformed: change in internal energy = heat added - work done.',
    difficulty: 'Foundation'
  }
];

export const FOUNDATION_CHEMISTRY_BANK: RawMCQ[] = [
  {
    id: 'fnd_chem_1',
    topic: 'Chemistry Foundation',
    question: 'What is the pH of a neutral aqueous solution at standard room temperature (25°C)?',
    options: [
      '7.0',
      '0.0',
      '14.0',
      '1.0'
    ],
    explanation: 'At 25°C, [H+] = [OH-] = 10^-7 M, making pH = -log(10^-7) = 7.0 for neutral water.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_chem_2',
    topic: 'Chemistry Foundation',
    question: 'Which chemical bonding involves the mutual sharing of valence electron pairs between atoms?',
    options: [
      'Covalent bond',
      'Ionic (electrovalent) bond',
      'Metallic bond',
      'Hydrogen dipole attraction'
    ],
    explanation: 'Covalent bonds form when non-metal atoms share pairs of valence electrons to achieve stable noble-gas electron configurations.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_chem_3',
    topic: 'Chemistry Foundation',
    question: 'What is Avogadro\'s number, representing the count of constituent particles in one mole of any chemical substance?',
    options: [
      '6.022 × 10²³ particles/mol',
      '3.00 × 10⁸ particles/mol',
      '9.81 × 10¹⁴ particles/mol',
      '1.602 × 10⁻¹⁹ particles/mol'
    ],
    explanation: 'Avogadro’s constant is approximately 6.02214 × 10²³ elementary entities per mole of substance.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_chem_4',
    topic: 'Chemistry Foundation',
    question: 'In an oxidation-reduction (redox) reaction, what happens to a chemical species that undergoes "Oxidation"?',
    options: [
      'It loses electrons (oxidation state increases)',
      'It gains electrons (oxidation state decreases)',
      'It loses protons from the nucleus',
      'It forms an insoluble precipitate'
    ],
    explanation: 'OIL RIG mnemonic: Oxidation Is Loss of electrons; Reduction Is Gain of electrons.',
    difficulty: 'Foundation'
  }
];

export const FOUNDATION_BIOLOGY_HEALTH_BANK: RawMCQ[] = [
  {
    id: 'fnd_bio_1',
    topic: 'Biology & Life Science',
    question: 'Which cellular organelle is universally known as the "powerhouse of the cell" due to ATP generation through aerobic respiration?',
    options: [
      'Mitochondria',
      'Ribosome',
      'Golgi apparatus',
      'Endoplasmic reticulum'
    ],
    explanation: 'Mitochondria generate cellular chemical energy (adenosine triphosphate or ATP) through oxidative phosphorylation and the Krebs cycle.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_bio_2',
    topic: 'Biology & Life Science',
    question: 'In human circulatory physiology, which blood vessels carry oxygenated blood from the lungs back to the left atrium of the heart?',
    options: [
      'Pulmonary veins',
      'Pulmonary arteries',
      'Superior vena cava',
      'Coronary sinuses'
    ],
    explanation: 'Unlike systemic veins that carry deoxygenated blood, pulmonary veins transport fresh oxygen-rich blood from alveolar capillaries to the left atrium.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_bio_3',
    topic: 'Biology & Life Science',
    question: 'In molecular genetics, which nitrogenous base pairs with Adenine (A) in double-stranded DNA via two hydrogen bonds?',
    options: [
      'Thymine (T)',
      'Cytosine (C)',
      'Guanine (G)',
      'Uracil (U)'
    ],
    explanation: 'According to Watson-Crick base-pairing rules, Adenine pairs with Thymine (A=T with 2 H-bonds); Guanine pairs with Cytosine (G≡C with 3 H-bonds).',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_bio_4',
    topic: 'Biology & Life Science',
    question: 'Which endocrine organ secretes Insulin into the bloodstream to regulate blood glucose homeostasis?',
    options: [
      'Pancreas (Beta cells of Islets of Langerhans)',
      'Thyroid gland',
      'Adrenal cortex',
      'Pituitary gland'
    ],
    explanation: 'Pancreatic beta cells synthesize and secrete insulin to facilitate cellular glucose uptake and glycogen storage.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_bio_5',
    topic: 'Biology & Life Science',
    question: 'What is the universal blood donor group in the ABO and Rh blood grouping systems?',
    options: [
      'O Negative (O Rh-ve)',
      'AB Positive (AB Rh+ve)',
      'A Positive (A Rh+ve)',
      'O Positive (O Rh+ve)'
    ],
    explanation: 'O negative RBCs lack A, B, and Rh antigens on their surface, preventing antibody-mediated agglutination in recipients.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_bio_6',
    topic: 'Biology & Life Science',
    question: 'In human physiology, normal adult resting blood pressure is standardly benchmarked at approximately what level?',
    options: [
      '120 / 80 mmHg (Systolic / Diastolic)',
      '80 / 120 mmHg',
      '150 / 95 mmHg',
      '100 / 50 mmHg'
    ],
    explanation: 'Standard clinical guideline for normal adult blood pressure is systolic under 120 mmHg and diastolic under 80 mmHg.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_bio_7',
    topic: 'Biology & Life Science',
    question: 'Which specialized immune cells are primarily responsible for producing humoral antibodies against invading pathogens?',
    options: [
      'B-lymphocytes (Plasma cells)',
      'Cytotoxic T-cells',
      'Erythrocytes',
      'Thrombocytes'
    ],
    explanation: 'B-cells differentiate into plasma cells that secrete immunoglobulins (antibodies) to neutralize antigens.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_bio_8',
    topic: 'Biology & Life Science',
    question: 'What is the primary function of Hemoglobin protein contained inside human red blood cells?',
    options: [
      'Reversibly binding and transporting Oxygen from lungs to peripheral tissues',
      'Filtering metabolic nitrogenous urea in renal glomeruli',
      'Synthesizing steroid hormones from cholesterol',
      'Digesting dietary starch in gastric acid'
    ],
    explanation: 'Hemoglobin’s iron-heme complexes bind oxygen in pulmonary capillaries and release it to oxygen-demanding tissues.',
    difficulty: 'Foundation'
  }
];

export const FOUNDATION_HEALTHCARE_PHYSICS_BANK: RawMCQ[] = [
  {
    id: 'fnd_hphy_1',
    topic: 'Healthcare & Diagnostic Physics',
    question: 'In medical diagnostic ultrasound imaging, high-frequency sound waves reflect at anatomical boundaries based on differences in what physical property?',
    options: [
      'Acoustic impedance of adjacent tissues',
      'Dielectric permittivity of bone marrow',
      'Gravitational potential energy of fluids',
      'Optical refractive index of plasma'
    ],
    explanation: 'Ultrasound echoes occur at tissue interfaces where there is an acoustic impedance mismatch (Z = density × speed of sound).',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_hphy_2',
    topic: 'Healthcare & Diagnostic Physics',
    question: 'Which non-invasive clinical instrument uses the oscillometric or auscultatory principle with a pneumatic cuff and manometer to measure arterial blood pressure?',
    options: [
      'Sphygmomanometer',
      'Spirometer',
      'Pulse oximeter',
      'Glucometer'
    ],
    explanation: 'A sphygmomanometer measures blood pressure by listening for Korotkoff sounds as a deflating cuff unblocks the brachial artery.',
    difficulty: 'Foundation'
  },
  {
    id: 'fnd_hphy_3',
    topic: 'Healthcare & Diagnostic Physics',
    question: 'In diagnostic radiography (X-rays), what type of electromagnetic radiation is utilized, and what radiation safety principle minimizes exposure to patients and medical staff?',
    options: [
      'Ionizing radiation; managed via the ALARA principle (As Low As Reasonably Achievable)',
      'Radiofrequency radiation; managed via soundproofing shields',
      'Microwave radiation; managed via optical sunglasses',
      'Infrared heat radiation; managed via water cooling coils'
    ],
    explanation: 'X-rays are ionizing radiation; the ALARA safety standard minimizes dosage through time, distance, and lead shielding.',
    difficulty: 'Introductory'
  },
  {
    id: 'fnd_hphy_4',
    topic: 'Healthcare & Diagnostic Physics',
    question: 'In electrocardiography (ECG), what physiological event in the heart generates the "P wave" on the electrical tracing?',
    options: [
      'Atrial depolarization (contraction of atria)',
      'Ventricular depolarization (contraction of ventricles)',
      'Ventricular repolarization (relaxation of ventricles)',
      'Closure of the aortic valve'
    ],
    explanation: 'The P wave represents electrical depolarization spreading from the SA node across the atrial myocardium.',
    difficulty: 'Introductory'
  }
];

export const BCA_AI_COMPUTING_EXTRA_BANK: RawMCQ[] = [
  {
    id: 'bca_ai_1',
    topic: 'Artificial Intelligence & Machine Learning',
    question: 'In machine learning, what type of learning task involves training a model using input data that is paired with known correct ground-truth labels?',
    options: [
      'Supervised Learning',
      'Unsupervised Clustering',
      'Reinforcement Exploration',
      'Heuristic Search'
    ],
    explanation: 'Supervised learning uses labeled training pairs (x, y) so the algorithm learns a mapping function to predict labels on unseen data.',
    difficulty: 'Foundation'
  },
  {
    id: 'bca_ai_2',
    topic: 'Artificial Intelligence & Machine Learning',
    question: 'What common problem occurs when a machine learning model learns the training data and noise too closely, performing exceptionally on training data but failing on new test data?',
    options: [
      'Overfitting',
      'Underfitting',
      'Data imputation',
      'Feature scaling'
    ],
    explanation: 'Overfitting happens when model complexity is too high relative to data size, capturing noise rather than generalized patterns.',
    difficulty: 'Foundation'
  },
  {
    id: 'bca_comp_extra_1',
    topic: 'Data Structures & Algorithms',
    question: 'What is the average time complexity of searching for an element in a balanced Binary Search Tree (BST) containing n elements?',
    options: [
      'O(log n)',
      'O(n)',
      'O(1)',
      'O(n²)'
    ],
    explanation: 'Each comparison eliminates half of the remaining subtrees in a balanced BST, yielding logarithmic time complexity O(log n).',
    difficulty: 'Introductory'
  },
  {
    id: 'bca_comp_extra_2',
    topic: 'Database Management Systems',
    question: 'In relational database design, what is the primary purpose of "Normalization" (e.g. 1NF, 2NF, 3NF)?',
    options: [
      'To minimize data redundancy and eliminate update/insertion anomalies',
      'To encrypt private customer records with AES keys',
      'To merge all enterprise tables into one flat file',
      'To speed up CPU clock speed during queries'
    ],
    explanation: 'Normalization organizes schemas into structured tables to reduce duplicate data and prevent insert, update, and delete anomalies.',
    difficulty: 'Introductory'
  }
];

export const SECTION_B_APTITUDE_EXTRA_BANK: RawMCQ[] = [
  {
    id: 'apt_eng_extra_1',
    topic: 'English Comprehension & Grammar',
    question: 'Identify the grammatically correct sentence from the choices below:',
    options: [
      'Neither the manager nor the employees were informed about the schedule change.',
      'Neither the manager nor the employees was informed about the schedule change.',
      'Neither the manager or the employees were informed about the schedule change.',
      'Neither of the employees have arrived to the meeting on time.'
    ],
    explanation: 'With "neither... nor", the verb agrees with the subject closest to it. "Employees" is plural, so "were informed" is correct.',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_eng_extra_2',
    topic: 'English Comprehension & Grammar',
    question: 'Choose the word that is most nearly OPPOSITE in meaning (antonym) to the word: "AMBIGUOUS".',
    options: [
      'Lucid / Clear',
      'Vague',
      'Obscure',
      'Equivocal'
    ],
    explanation: 'Ambiguous means open to more than one interpretation or unclear; its direct antonym is lucid, clear, or explicit.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_log_extra_1',
    topic: 'Logical Reasoning & Deduction',
    question: 'Find the missing number in the sequence: 4, 9, 19, 39, 79, ?',
    options: [
      '159',
      '149',
      '169',
      '139'
    ],
    explanation: 'The pattern is (previous number × 2) + 1: 4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79, 79×2+1 = 159.',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_log_extra_2',
    topic: 'Logical Reasoning & Deduction',
    question: 'If "A is the father of B", but "B is not the son of A", what is the relationship of B to A?',
    options: [
      'B is the daughter of A',
      'B is the brother of A',
      'B is the nephew of A',
      'B is the cousin of A'
    ],
    explanation: 'Since A is the father and B is his child but not his son, B must be A’s daughter.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_quant_extra_1',
    topic: 'Quantitative Aptitude',
    question: 'A shopkeeper marks an item at ₹1,200 and offers a discount of 15%. If the cost price was ₹800, what is the profit earned in rupees?',
    options: [
      '₹220 profit',
      '₹400 profit',
      '₹180 profit',
      '₹250 profit'
    ],
    explanation: 'Discount = 15% of 1,200 = ₹180. Selling price = 1,200 - 180 = ₹1,020. Profit = Selling Price - Cost Price = 1,020 - 800 = ₹220.',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_quant_extra_2',
    topic: 'Quantitative Aptitude',
    question: 'Pipe A fills a water tank in 4 hours, and Pipe B fills the same tank in 6 hours. How many hours will it take to fill the tank if both pipes are opened simultaneously?',
    options: [
      '2.4 hours (2 hours 24 minutes)',
      '5.0 hours',
      '3.0 hours',
      '1.8 hours'
    ],
    explanation: 'Combined rate = (1/4) + (1/6) = (3 + 2)/12 = 5/12 tank per hour. Total time = 12 / 5 = 2.4 hours (2 hours and 24 minutes).',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_prob_extra_1',
    topic: 'Problem Solving & Data Interpretation',
    question: 'A data table indicates that Company X grew from 500 active users in 2022 to 800 active users in 2023. What was the percentage increase in active users?',
    options: [
      '60% increase',
      '37.5% increase',
      '300% increase',
      '40% increase'
    ],
    explanation: 'Percentage increase = ((800 - 500) / 500) × 100% = (300 / 500) × 100% = 60%.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_emp_extra_1',
    topic: 'Workplace Employability & Ethics',
    question: 'During a team project review, you notice a material calculation error in a report submitted to senior management by your colleague. What is the most constructive professional action?',
    options: [
      'Discuss the discrepancy privately with your colleague and help them correct the figures before the final presentation',
      'Immediately announce the error in front of the entire client executive board',
      'Ignore the calculation completely because your name was not listed as lead author',
      'Delete the document from the shared company folder without notifying anyone'
    ],
    explanation: 'Professional collaboration and integrity require addressing errors constructively and privately with colleagues to maintain team trust and quality.',
    difficulty: 'Foundation'
  }
];
