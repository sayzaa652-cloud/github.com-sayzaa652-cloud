import { AptitudeCategoryId, AptitudePracticeMode } from '../types';

export type AptitudeCompanySector =
  | 'it_tech'
  | 'consulting'
  | 'banking_finance'
  | 'commerce_retail'
  | 'healthcare_pharma'
  | 'telecom_energy'
  | 'startups_other';

export interface AptitudeCompanyOption {
  id: string;
  name: string;
  sector: AptitudeCompanySector;
  sectorLabel: string;
  patternSummary: string;
  isPublicPatternKnown: boolean;
}

export const APTITUDE_COMPANY_SECTORS: Array<{ id: 'all' | AptitudeCompanySector; label: string }> = [
  { id: 'all', label: 'All Sectors' },
  { id: 'it_tech', label: 'IT & Technology' },
  { id: 'consulting', label: 'Consulting' },
  { id: 'banking_finance', label: 'Banking & Finance' },
  { id: 'commerce_retail', label: 'Commerce & Retail' },
  { id: 'healthcare_pharma', label: 'Healthcare & Pharma' },
  { id: 'telecom_energy', label: 'Telecom & Energy' },
  { id: 'startups_other', label: 'Startups & Tech' },
];

export const APTITUDE_COMPANIES: AptitudeCompanyOption[] = [
  // IT & TECHNOLOGY (25)
  { id: 'tcs', name: 'TCS', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'TCS NQT-style numerical ability, reasoning ability, verbal ability, and role-relevant logic.' },
  { id: 'infosys', name: 'Infosys', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Mathematical ability, logical reasoning puzzles, verbal ability, and pseudocode/data interpretation.' },
  { id: 'wipro', name: 'Wipro', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Quantitative aptitude, logical reasoning, verbal grammar/comprehension, and operational scenarios.' },
  { id: 'hcltech', name: 'HCLTech', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Numerical reasoning, critical thinking, English grammar, and domain-based problem solving.' },
  { id: 'tech_mahindra', name: 'Tech Mahindra', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Quantitative aptitude, logical reasoning, verbal comprehension, and situational judgment.' },
  { id: 'cognizant', name: 'Cognizant', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'GenC-style quantitative math, analytical puzzles, verbal English, and domain/process reasoning.' },
  { id: 'accenture', name: 'Accenture', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Cognitive assessment covering critical reasoning, abstract/logical patterns, English ability, and business scenarios.' },
  { id: 'capgemini', name: 'Capgemini', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Quantitative reasoning, English communication/grammar, logical games/puzzles, and domain logic.' },
  { id: 'ibm', name: 'IBM', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Cognitive ability assessments: number series, matrices, numerical reasoning, and workplace problem solving.' },
  { id: 'deloitte', name: 'Deloitte', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Versant-style verbal fluency, numerical data interpretation, logical reasoning, and business case aptitude.' },
  { id: 'oracle', name: 'Oracle', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Analytical aptitude, quantitative reasoning, verbal logic, and database/business problem solving.' },
  { id: 'microsoft', name: 'Microsoft', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: false, patternSummary: 'Structured analytical reasoning, quantitative estimation, verbal clarity, and role-specific scenarios.' },
  { id: 'google', name: 'Google', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: false, patternSummary: 'Open-ended analytical reasoning, data interpretation, structured estimation, and logical deduction.' },
  { id: 'amazon', name: 'Amazon', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Numerical & operational data interpretation, logical reasoning, verbal comprehension, and work-style scenarios.' },
  { id: 'apple', name: 'Apple', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: false, patternSummary: 'Precision-oriented analytical reasoning, attention-to-detail puzzles, and operations/product aptitude.' },
  { id: 'meta', name: 'Meta', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: false, patternSummary: 'Quantitative product metrics, data interpretation caselets, and analytical reasoning.' },
  { id: 'adobe', name: 'Adobe', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Quantitative math, logical puzzles, verbal ability, and analytical problem solving.' },
  { id: 'salesforce', name: 'Salesforce', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: false, patternSummary: 'Business logic, customer-scenario reasoning, data interpretation, and verbal fluency.' },
  { id: 'cisco', name: 'Cisco', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Quantitative aptitude, analytical reasoning, verbal logic, and technical/network fundamentals.' },
  { id: 'ltimindtree', name: 'LTIMindtree', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Numerical ability, logical puzzles, English grammar, and domain-specific basics.' },
  { id: 'persistent', name: 'Persistent Systems', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Logical reasoning, quantitative math, verbal precision, and role-specific aptitude.' },
  { id: 'genpact', name: 'Genpact', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Commerce/finance accounting aptitude, Excel/MIS data interpretation, English comprehension, and numerical accuracy.' },
  { id: 'dxc', name: 'DXC Technology', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Quantitative aptitude, logical reasoning, verbal English, and IT/operations scenarios.' },
  { id: 'ntt_data', name: 'NTT DATA', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Numerical ability, logical sequence reasoning, English grammar, and role aptitude.' },
  { id: 'sap', name: 'SAP', sector: 'it_tech', sectorLabel: 'IT & Technology', isPublicPatternKnown: true, patternSummary: 'Analytical problem solving, ERP/business process logic, data interpretation, and verbal skills.' },

  // CONSULTING & PROFESSIONAL SERVICES (8)
  { id: 'ey', name: 'EY', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'Numerical reasoning, business data interpretation, verbal critical reasoning, and tax/audit/consulting scenarios.' },
  { id: 'kpmg', name: 'KPMG', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'Numerical & tabular data interpretation, logical deduction, verbal precision, and risk/audit scenarios.' },
  { id: 'pwc', name: 'PwC', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'SHL-style numerical/inductive reasoning, business judgment scenarios, and financial/analytical caselets.' },
  { id: 'mckinsey', name: 'McKinsey & Company', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'PSG-style data-heavy business caselets, structured problem solving, and quantitative estimation.' },
  { id: 'bcg', name: 'Boston Consulting Group (BCG)', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'Casey-style business math, graph/table interpretation, market sizing, and structured logic.' },
  { id: 'bain', name: 'Bain & Company', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'Commercial data interpretation, percentage/margin math, logical deduction, and strategic scenarios.' },
  { id: 'mercer', name: 'Mercer', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: false, patternSummary: 'HR analytics, numerical comparison tables, compensation math, and verbal reasoning.' },
  { id: 'grant_thornton', name: 'Grant Thornton', sector: 'consulting', sectorLabel: 'Consulting & Professional Services', isPublicPatternKnown: true, patternSummary: 'Accounting & taxation aptitude, numerical reasoning, audit attention-to-detail, and English comprehension.' },

  // BANKING & FINANCE (18)
  { id: 'sbi', name: 'State Bank of India (SBI)', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'SBI PO/Clerk-style quantitative aptitude, DI tables, puzzles/syllogisms, and banking English.' },
  { id: 'hdfc', name: 'HDFC Bank', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Banking numerical math, simple/compound interest, sales/customer judgment, and English proficiency.' },
  { id: 'icici', name: 'ICICI Bank', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'PO-style numerical aptitude, logical reasoning, verbal ability, and retail banking scenarios.' },
  { id: 'axis', name: 'Axis Bank', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Quantitative speed math, data interpretation, logical series, and customer relationship scenarios.' },
  { id: 'kotak', name: 'Kotak Mahindra Bank', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Banking & finance calculations, percentages/ratios, logical reasoning, and verbal clarity.' },
  { id: 'idfc', name: 'IDFC FIRST Bank', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: false, patternSummary: 'Quantitative banking math, digital banking reasoning, data interpretation, and situational judgment.' },
  { id: 'indusind', name: 'IndusInd Bank', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: false, patternSummary: 'Financial calculations, interest/ratio problems, verbal comprehension, and banking operations logic.' },
  { id: 'bob', name: 'Bank of Baroda', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'IBPS-aligned quantitative aptitude, seating/puzzle reasoning, English grammar, and banking awareness.' },
  { id: 'hsbc', name: 'HSBC', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Online immersive numerical/verbal reasoning, KYC/risk attention-to-detail, and business DI.' },
  { id: 'jpmorgan', name: 'JPMorgan Chase', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Pymetrics/HireVue-aligned quantitative finance, financial data tables, probability, and analytical reasoning.' },
  { id: 'goldman', name: 'Goldman Sachs', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Quantitative math, probability, financial ratio interpretation, and structured analytical puzzles.' },
  { id: 'citi', name: 'Citi', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'SHL-style numerical calculations, banking charts/tables, logical patterns, and verbal precision.' },
  { id: 'morgan_stanley', name: 'Morgan Stanley', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Financial numerical reasoning, logical deduction, probability, and corporate operations scenarios.' },
  { id: 'barclays', name: 'Barclays', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Numerical & business judgment assessments, data interpretation, and risk/compliance logic.' },
  { id: 'standard_chartered', name: 'Standard Chartered', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Valued-behaviour situational judgment, numerical reasoning, and abstract/logical pattern analysis.' },
  { id: 'amex', name: 'American Express', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: true, patternSummary: 'Credit/risk data interpretation, quantitative caselets, customer delight scenarios, and logical aptitude.' },
  { id: 'paytm', name: 'Paytm', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: false, patternSummary: 'Fintech metrics, transaction reconciliation math, analytical reasoning, and operations scenarios.' },
  { id: 'phonepe', name: 'PhonePe', sector: 'banking_finance', sectorLabel: 'Banking & Finance', isPublicPatternKnown: false, patternSummary: 'Payments analytics, percentage/funnel math, logical reasoning, and customer/merchant scenarios.' },

  // COMMERCE, RETAIL & E-COMMERCE (14)
  { id: 'tata_group', name: 'Tata Group', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Management & business aptitude, numerical DI, verbal reasoning, and ethical/leadership judgment.' },
  { id: 'reliance', name: 'Reliance Industries', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Quantitative aptitude, retail/supply-chain operations math, verbal reasoning, and business scenarios.' },
  { id: 'hul', name: 'Hindustan Unilever (HUL)', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'FMCG numerical caselets, margin/distribution math, brand/marketing aptitude, and leadership scenarios.' },
  { id: 'itc', name: 'ITC', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Quantitative problem solving, commercial data interpretation, verbal ability, and business logic.' },
  { id: 'flipkart', name: 'Flipkart', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: false, patternSummary: 'E-commerce supply chain & funnel metrics, numerical DI, logical puzzles, and business caselets.' },
  { id: 'walmart', name: 'Walmart', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Retail analytics, inventory/margin math, logical deduction, and scenario-based decision making.' },
  { id: 'amazon_retail', name: 'Amazon (Retail & Ops)', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Fulfillment/operations efficiency math, data interpretation, and customer-obsessed judgment.' },
  { id: 'meesho', name: 'Meesho', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: false, patternSummary: 'Social-commerce growth metrics, business caselets, quantitative reasoning, and analytical thinking.' },
  { id: 'nykaa', name: 'Nykaa', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: false, patternSummary: 'D2C retail percentages/discounts, marketing analytics, verbal fluency, and merchandising scenarios.' },
  { id: 'zomato', name: 'Zomato', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: false, patternSummary: 'Unit-economics calculations, hyperlocal delivery operations puzzles, and structured caselets.' },
  { id: 'swiggy', name: 'Swiggy', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: false, patternSummary: 'Logistics & marketplace metrics, data interpretation tables, and fast operational judgment.' },
  { id: 'asian_paints', name: 'Asian Paints', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Quantitative & commercial math, sales/distribution reasoning, verbal logic, and data interpretation.' },
  { id: 'maruti_suzuki', name: 'Maruti Suzuki', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Numerical ability, logical reasoning, operations/supply math, and verbal comprehension.' },
  { id: 'mahindra_group', name: 'Mahindra Group', sector: 'commerce_retail', sectorLabel: 'Commerce, Retail & E-Commerce', isPublicPatternKnown: true, patternSummary: 'Management aptitude, business math, analytical reasoning, and workplace leadership scenarios.' },

  // HEALTHCARE & PHARMA (9)
  { id: 'apollo', name: 'Apollo Hospitals', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: false, patternSummary: 'Hospital operations & billing accuracy, numerical reasoning, verbal empathy, and service scenarios.' },
  { id: 'fortis', name: 'Fortis Healthcare', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: false, patternSummary: 'Healthcare administration math, SOP adherence, English communication, and patient-care judgment.' },
  { id: 'max_healthcare', name: 'Max Healthcare', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: false, patternSummary: 'Operational scheduling math, data accuracy checks, verbal comprehension, and service aptitude.' },
  { id: 'dr_reddys', name: "Dr. Reddy's Laboratories", sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: true, patternSummary: 'Quantitative/ratio calculations, quality & compliance reasoning, data interpretation, and verbal ability.' },
  { id: 'cipla', name: 'Cipla', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: true, patternSummary: 'Pharma commercial/supply math, analytical reasoning, verbal precision, and quality scenarios.' },
  { id: 'sun_pharma', name: 'Sun Pharma', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: false, patternSummary: 'Quantitative ratios & percentages, analytical logic, regulatory/documentation attention, and verbal clarity.' },
  { id: 'lupin', name: 'Lupin', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: false, patternSummary: 'Numerical aptitude, logical deduction, sales/operations scenarios, and business English.' },
  { id: 'pfizer', name: 'Pfizer', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: true, patternSummary: 'Clinical/commercial data interpretation, logical reasoning, compliance ethics, and verbal ability.' },
  { id: 'jnj', name: 'Johnson & Johnson', sector: 'healthcare_pharma', sectorLabel: 'Healthcare & Pharma', isPublicPatternKnown: true, patternSummary: 'Numerical reasoning, healthcare/consumer business scenarios, logical analysis, and Credo-based judgment.' },

  // TELECOM & ENERGY (6)
  { id: 'airtel', name: 'Airtel', sector: 'telecom_energy', sectorLabel: 'Telecom & Energy', isPublicPatternKnown: true, patternSummary: 'Telecom ARPU/churn math, data interpretation, logical reasoning, and customer/sales scenarios.' },
  { id: 'jio', name: 'Jio', sector: 'telecom_energy', sectorLabel: 'Telecom & Energy', isPublicPatternKnown: true, patternSummary: 'Quantitative ability, digital operations/retail math, logical puzzles, and verbal ability.' },
  { id: 'vodafone_idea', name: 'Vodafone Idea', sector: 'telecom_energy', sectorLabel: 'Telecom & Energy', isPublicPatternKnown: false, patternSummary: 'Telecom billing & customer retention math, verbal clarity, and logical problem solving.' },
  { id: 'tata_power', name: 'Tata Power', sector: 'telecom_energy', sectorLabel: 'Telecom & Energy', isPublicPatternKnown: true, patternSummary: 'Quantitative math, energy/operations data interpretation, logical reasoning, and workplace safety/ethics.' },
  { id: 'ntpc', name: 'NTPC', sector: 'telecom_energy', sectorLabel: 'Telecom & Energy', isPublicPatternKnown: true, patternSummary: 'Executive aptitude: numerical ability, logical puzzles, verbal English, and data interpretation.' },
  { id: 'adani_group', name: 'Adani Group', sector: 'telecom_energy', sectorLabel: 'Telecom & Energy', isPublicPatternKnown: false, patternSummary: 'Infrastructure/finance numerical reasoning, logical deduction, project DI, and business aptitude.' },

  // STARTUPS & OTHER COMPANIES (7)
  { id: 'razorpay', name: 'Razorpay', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: false, patternSummary: 'Fintech payment gateway math, merchant reconciliation caselets, analytical reasoning, and verbal logic.' },
  { id: 'zerodha', name: 'Zerodha', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: false, patternSummary: 'Brokerage & financial market numeracy, customer support clarity, and logical problem solving.' },
  { id: 'groww', name: 'Groww', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: false, patternSummary: 'Investment & mutual fund percentages, product/data caselets, and analytical reasoning.' },
  { id: 'freshworks', name: 'Freshworks', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: true, patternSummary: 'SaaS metrics (churn, ARR), logical puzzles, clear English communication, and customer scenarios.' },
  { id: 'zoho', name: 'Zoho', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: true, patternSummary: 'Logical puzzles, quantitative problem solving, verbal precision, and role-specific reasoning.' },
  { id: 'ola', name: 'Ola', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: false, patternSummary: 'Mobility operations math, supply-demand data interpretation, and fast analytical reasoning.' },
  { id: 'urban_company', name: 'Urban Company', sector: 'startups_other', sectorLabel: 'Startups & Other Companies', isPublicPatternKnown: false, patternSummary: 'Marketplace ops metrics, customer service scenarios, numerical caselets, and structured thinking.' },
];

export interface AptitudeCategoryConfig {
  id: AptitudeCategoryId;
  name: string;
  description: string;
  topics: string[];
}

export const APTITUDE_CATEGORIES: AptitudeCategoryConfig[] = [
  {
    id: 'quantitative',
    name: 'Quantitative Aptitude',
    description: 'Core numerical problem solving, commercial math, probability, and speed arithmetic.',
    topics: [
      'Percentages',
      'Ratio and proportion',
      'Profit and loss',
      'Simple and compound interest',
      'Average',
      'Time and work',
      'Time, speed and distance',
      'Number systems',
      'Algebra',
      'Probability',
      'Permutations and combinations',
      'Data interpretation',
      'Simplification',
    ],
  },
  {
    id: 'logical',
    name: 'Logical Reasoning',
    description: 'Puzzles, series, deductive reasoning, arrangements, and analytical pattern recognition.',
    topics: [
      'Number series',
      'Pattern recognition',
      'Coding and decoding',
      'Puzzles',
      'Seating arrangements',
      'Blood relations',
      'Directions',
      'Syllogisms',
      'Logical deductions',
      'Analytical reasoning',
    ],
  },
  {
    id: 'verbal',
    name: 'Verbal Ability',
    description: 'English grammar, vocabulary, sentence improvement, and workplace reading comprehension.',
    topics: [
      'Grammar',
      'Vocabulary',
      'Sentence correction',
      'Reading comprehension',
      'Synonyms and antonyms',
      'Sentence arrangement',
      'Verbal reasoning',
    ],
  },
  {
    id: 'data_interpretation',
    name: 'Data Interpretation',
    description: 'Extracting insights and accurate calculations from business tables, charts, and caselets.',
    topics: [
      'Tables',
      'Charts',
      'Graphs',
      'Caselets',
      'Percentages and comparisons',
      'Business data interpretation',
    ],
  },
  {
    id: 'role_specific',
    name: 'Role-Specific Aptitude',
    description: 'Applied finance, accounting, analytics, IT, HR, marketing, and MBA management aptitude.',
    topics: [
      'Finance and banking aptitude',
      'Business aptitude',
      'Data analytics aptitude',
      'IT aptitude',
      'HR aptitude',
      'Marketing aptitude',
      'Management aptitude',
      'MBA entrance and placement aptitude',
    ],
  },
];

export const APTITUDE_PRACTICE_MODES: Array<{
  id: AptitudePracticeMode;
  title: string;
  subtitle: string;
}> = [
  { id: 'company_based', title: 'Company-Based Aptitude Practice', subtitle: 'Tailored to selected company assessment pattern & role' },
  { id: 'daily', title: 'Daily Aptitude Practice', subtitle: 'Balanced daily workout across Quant, Logic, Verbal & DI' },
  { id: 'topic_wise', title: 'Topic-Wise Practice', subtitle: 'Drill specific topics such as Percentages, Syllogisms, or DI' },
  { id: 'job_role_based', title: 'Job-Role-Based Practice', subtitle: 'Customized to your job role, JD, or CV skills' },
  { id: 'fresher_placement', title: 'Fresher Placement Aptitude', subtitle: 'Campus placement style fundamentals & entry-level reasoning' },
  { id: 'experienced_aptitude', title: 'Experienced Candidate Aptitude', subtitle: 'Scenario-driven analytical & workplace decision problems' },
  { id: 'mba_placement', title: 'MBA Placement Aptitude', subtitle: 'Management caselets, business DI & analytical decision math' },
];

export const APTITUDE_EDUCATION_LEVELS: string[] = [
  'Intermediate',
  'Diploma',
  "Bachelor's Degree",
  "Master's Degree",
  'MBA',
  'Other',
];

export const APTITUDE_DEGREES: string[] = [
  'B.Com',
  'BBA',
  'B.Sc',
  'B.Tech',
  'BCA',
  'MCA',
  'MBA',
  'M.Com',
  'Other',
];

export const APTITUDE_SPECIALIZATIONS: string[] = [
  'Finance',
  'HR',
  'Marketing',
  'Analytics',
  'IT',
  'Operations',
  'Accounting & Taxation',
  'Banking & Insurance',
  'Other',
];
