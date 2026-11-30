export interface VoiceTopicCategory {
  id: string;
  name: string;
  iconName: string;
  badge: string;
  description: string;
  disclaimer?: string;
  topics: Array<{
    title: string;
    description: string;
    keywords: string[];
    starterPrompt: string;
  }>;
}

export interface CompanyInfo {
  id: string;
  name: string;
  industry: 'it_tech' | 'banking_finance' | 'consulting' | 'commerce_retail' | 'healthcare_pharma' | 'other';
  industryLabel: string;
  headquarters: string;
  description: string;
  popularRoles: string[];
  focusAreas: string[];
}

export type JobRoleCategory =
  | 'commerce_finance'
  | 'business_operations'
  | 'analytics'
  | 'hr_admin'
  | 'sales_marketing'
  | 'customer_support'
  | 'it'
  | 'general';

export interface JobRoleOption {
  id: string;
  title: string;
  category: JobRoleCategory;
  categoryLabel: string;
  commonInterviewTopics: string[];
  suggestedSkills: string[];
}

export const DEGREE_OPTIONS: string[] = [
  'B.Com',
  'BBA',
  'B.Sc',
  'BCA',
  'B.Tech / B.E.',
  'M.Com',
  'MBA / PGDM',
  'BA',
  'MCA',
  'Other',
];

export const VOICE_TOPIC_CATEGORIES: VoiceTopicCategory[] = [
  {
    id: 'finance',
    name: 'Finance & Banking',
    iconName: 'Coins',
    badge: 'Financial Literacy',
    description: 'Learn foundational finance concepts, banking services, budgeting, and market basics through spoken English.',
    topics: [
      {
        title: 'Basic financial concepts',
        description: 'Assets, liabilities, compounding interest, inflation, and cash flow.',
        keywords: ['Assets', 'Liabilities', 'Compound Interest', 'Cash Flow', 'Inflation'],
        starterPrompt: 'Let us practise English by discussing basic financial concepts like assets, liabilities, and how compounding works.',
      },
      {
        title: 'Banking and financial services',
        description: 'Savings accounts, loans, credit ratings, central banks, and digital payment systems.',
        keywords: ['Savings', 'Fixed Deposits', 'Loans', 'Credit Score', 'UPI & Digital Banking'],
        starterPrompt: 'I would like to practise discussing banking and financial services in English.',
      },
      {
        title: 'Accounting basics',
        description: 'Debits, credits, balance sheets, profit & loss statements, and financial auditing.',
        keywords: ['Balance Sheet', 'Profit & Loss', 'Ledger', 'Debit & Credit', 'Auditing'],
        starterPrompt: 'Let us discuss accounting basics and how financial statements work in simple English.',
      },
      {
        title: 'Budgeting and financial literacy',
        description: 'Personal budgeting, the 50-30-20 rule, emergency funds, and smart spending habits.',
        keywords: ['Personal Budget', '50-30-20 Rule', 'Emergency Fund', 'Savings Goals'],
        starterPrompt: 'Can we practise an English conversation about personal budgeting and smart money management?',
      },
      {
        title: 'Business finance',
        description: 'Working capital, revenue models, profit margins, cost structure, and EBITDA.',
        keywords: ['Working Capital', 'Profit Margin', 'Revenue Streams', 'CapEx & OpEx'],
        starterPrompt: 'Let us talk about business finance and how companies manage their capital and revenue.',
      },
      {
        title: 'Financial markets basics',
        description: 'Stocks, equities, bonds, mutual funds, stock exchanges, and market risks.',
        keywords: ['Stock Market', 'Mutual Funds', 'Bonds', 'Equities', 'Risk Management'],
        starterPrompt: 'I would like to explore financial markets and investment basics in English.',
      },
    ],
  },
  {
    id: 'commerce',
    name: 'Commerce & Business',
    iconName: 'TrendingUp',
    badge: 'Business & Management',
    description: 'Discuss marketing, economic principles, startup management, and professional business communication.',
    topics: [
      {
        title: 'Economics basics',
        description: 'Supply and demand, opportunity cost, GDP, inflation, and fiscal policies.',
        keywords: ['Supply & Demand', 'Opportunity Cost', 'GDP', 'Market Equilibrium'],
        starterPrompt: 'Let us practise discussing fundamental economic concepts like supply, demand, and GDP in clear English.',
      },
      {
        title: 'Marketing',
        description: 'Brand positioning, the 4 Ps of marketing, digital ads, and customer acquisition.',
        keywords: ['Brand Identity', 'Target Audience', '4 Ps of Marketing', 'Digital Campaigns'],
        starterPrompt: 'I would like to practise English by talking about modern marketing strategies and branding.',
      },
      {
        title: 'Management',
        description: 'Leadership principles, team motivation, project execution, and conflict resolution.',
        keywords: ['Leadership', 'Delegation', 'Team Collaboration', 'Conflict Resolution'],
        starterPrompt: 'Let us have an English conversation about management styles and leading teams effectively.',
      },
      {
        title: 'Business communication',
        description: 'Professional email etiquette, client presentations, negotiations, and workplace diplomacy.',
        keywords: ['Email Etiquette', 'Presentations', 'Negotiation', 'Workplace Diplomacy'],
        starterPrompt: 'Please coach me on professional business communication and effective workplace English.',
      },
      {
        title: 'Entrepreneurship',
        description: 'Startup ideation, business plans, pitching to investors, and finding product-market fit.',
        keywords: ['Startup Pitch', 'Product-Market Fit', 'Value Proposition', 'Fundraising'],
        starterPrompt: 'Let us discuss entrepreneurship and how founders pitch their startups to investors.',
      },
      {
        title: 'Business case discussions',
        description: 'Analysing real-world success and failure stories of retail, tech, and service companies.',
        keywords: ['Case Study', 'Competitive Advantage', 'Market Disruption', 'SWOT Analysis'],
        starterPrompt: 'Can we discuss an interesting business case study and analyse why the company succeeded?',
      },
      {
        title: 'Business terminology',
        description: 'Everyday corporate acronyms and terms: B2B, B2C, KPIs, ROI, churn rate, and scalability.',
        keywords: ['B2B & B2C', 'KPIs', 'ROI', 'Churn Rate', 'Scalability'],
        starterPrompt: 'Please teach me common business terminology and idioms, and show me how to use them naturally.',
      },
    ],
  },
  {
    id: 'medical',
    name: 'Medical & Health Science',
    iconName: 'HeartPulse',
    badge: 'Health Sciences',
    description: 'Practise health science terminology, basic human anatomy, biology concepts, and healthcare careers in English.',
    disclaimer: 'Educational conversation practice only — not medical diagnosis, clinical consultation, or health advice.',
    topics: [
      {
        title: 'Basic human biology',
        description: 'Cell biology, DNA, circulatory and respiratory systems explained in clear English.',
        keywords: ['Cell Structure', 'DNA & Genetics', 'Circulatory System', 'Respiratory System'],
        starterPrompt: 'Let us practise English while discussing basic human biology and how the human body works.',
      },
      {
        title: 'Anatomy basics',
        description: 'Major organs, skeletal structure, muscular functions, and sensory systems.',
        keywords: ['Skeletal System', 'Major Organs', 'Nervous System', 'Muscles & Movement'],
        starterPrompt: 'I want to practise talking about human anatomy and major body organs in simple English.',
      },
      {
        title: 'Health science vocabulary',
        description: 'Everyday medical terminology: symptoms, diagnosis, therapy, preventative wellness, and chronic conditions.',
        keywords: ['Symptoms', 'Diagnosis', 'Therapy', 'Preventative Care', 'Chronic Conditions'],
        starterPrompt: 'Please help me learn and pronounce useful health science and clinical vocabulary.',
      },
      {
        title: 'Medical terminology for beginners',
        description: 'Understanding medical prefixes (cardio-, neuro-, hemo-) and suffixes (-itis, -ectomy, -ology).',
        keywords: ['Prefixes & Suffixes', 'Medical Roots', 'Specialties', 'Terminology Demystified'],
        starterPrompt: 'Teach me common medical prefixes, suffixes, and root words to build my health science vocabulary.',
      },
      {
        title: 'Healthcare careers',
        description: 'Roles in medicine, nursing, pharmacology, biotechnology, physical therapy, and biomedical engineering.',
        keywords: ['Physicians', 'Nursing', 'Biomedical Engineering', 'Pharmacy', 'Public Health'],
        starterPrompt: 'Let us have a conversation about various healthcare careers and educational pathways.',
      },
      {
        title: 'Basic science discussions',
        description: 'How vaccines work, pathogen transmission, immune system responses, and biomedical technology.',
        keywords: ['Immune System', 'Vaccines & Antibodies', 'Microbiology', 'Medical Innovation'],
        starterPrompt: 'Let us discuss how the human immune system fights infections and how vaccines protect us.',
      },
    ],
  },
  {
    id: 'general_knowledge',
    name: 'General Knowledge',
    iconName: 'Globe',
    badge: 'World & Science',
    description: 'Expand spoken fluency discussing world history, geography, environmental science, and society.',
    topics: [
      {
        title: 'History',
        description: 'Ancient civilizations, the Indian independence movement, and landmark world events.',
        keywords: ['Ancient Civilizations', 'Freedom Movement', 'Renaissance', 'Historical Milestones'],
        starterPrompt: 'Let us have an English conversation discussing an inspiring moment or era in world or Indian history.',
      },
      {
        title: 'Geography',
        description: 'Continents, oceans, world capitals, mountain ranges, and climate zones.',
        keywords: ['Continents & Oceans', 'Capitals', 'Climate Zones', 'Natural Wonders'],
        starterPrompt: 'I would like to practise English by talking about world geography, countries, and landscapes.',
      },
      {
        title: 'Science',
        description: 'Laws of motion, fundamental forces, the periodic table, and space discovery.',
        keywords: ['Laws of Physics', 'Chemical Elements', 'Solar System', 'Scientific Discoveries'],
        starterPrompt: 'Let us discuss fascinating everyday science principles and how they affect the world.',
      },
      {
        title: 'Technology',
        description: 'How computers work, internet infrastructure, semiconductor chips, and cybersecurity basics.',
        keywords: ['Internet Architecture', 'Microchips', 'Cybersecurity', 'Cloud Computing'],
        starterPrompt: 'Can we talk about technological innovations like microchips and internet infrastructure in English?',
      },
      {
        title: 'Environment',
        description: 'Climate change, biodiversity, renewable solar & wind energy, and sustainability.',
        keywords: ['Renewable Energy', 'Climate Change', 'Biodiversity', 'Zero Waste & Conservation'],
        starterPrompt: 'Let us practise an English discussion on environmental protection and clean renewable energy.',
      },
      {
        title: 'Indian economy',
        description: 'Agriculture, manufacturing, IT service exports, digital public infrastructure, and growth drivers.',
        keywords: ['Digital India & UPI', 'Service Sector', 'Make in India', 'Economic Growth'],
        starterPrompt: 'I want to talk about the Indian economy, digital public infrastructure, and emerging growth sectors in English.',
      },
      {
        title: 'Business and society',
        description: 'Corporate social responsibility (CSR), fair trade, consumer ethics, and sustainable development.',
        keywords: ['CSR', 'Business Ethics', 'Sustainable Development', 'Consumer Impact'],
        starterPrompt: 'Let us discuss how modern businesses can create positive social and environmental impact.',
      },
    ],
  },
  {
    id: 'current_affairs',
    name: 'Current Affairs',
    iconName: 'Newspaper',
    badge: 'News & Developments',
    description: 'Practise conversing about national, global, economic, and scientific developments with factual clarity.',
    disclaimer: 'Uses reliable sources. If live, breaking information is unavailable, the coach clearly states details may not be current.',
    topics: [
      {
        title: 'India news and developments',
        description: 'Key national initiatives, infrastructure projects, space missions, and policy highlights.',
        keywords: ['National Initiatives', 'Space Missions', 'Infrastructure', 'Public Policy'],
        starterPrompt: 'Let us discuss major recent developments, space milestones, or infrastructure projects in India.',
      },
      {
        title: 'World news',
        description: 'Global geopolitical summits, international trade agreements, and cross-border partnerships.',
        keywords: ['Global Summits', 'International Trade', 'Global Cooperation', 'World Highlights'],
        starterPrompt: 'I would like to practise an English conversation discussing important world news and international events.',
      },
      {
        title: 'Business and economy news',
        description: 'Inflation trends, startup funding rounds, global trade shifts, and corporate mergers.',
        keywords: ['Market Trends', 'Startup Ecosystem', 'Interest Rates', 'Global Trade'],
        starterPrompt: 'Let us talk about recent business and economy news, market trends, and startup highlights.',
      },
      {
        title: 'Science and technology news',
        description: 'Space telescopes, robotics breakthroughs, clean energy advancements, and biomedical discoveries.',
        keywords: ['Space Exploration', 'Clean Tech Breakthroughs', 'Robotics', 'Biotech Discoveries'],
        starterPrompt: 'Can we discuss recent breakthroughs in science and technology in simple, clear English?',
      },
      {
        title: 'AI developments',
        description: 'New frontier AI models, generative tools, multimodal AI, and global safety standards.',
        keywords: ['Frontier Models', 'Multimodal AI', 'Tech Regulations', 'AI Productivity Tools'],
        starterPrompt: 'Let us explore recent developments in artificial intelligence and how they impact everyday work.',
      },
      {
        title: 'Important government and public developments',
        description: 'Public welfare initiatives, educational reforms (NEP), and governance innovations.',
        keywords: ['Educational Reforms', 'Governance Schemes', 'Digital Services', 'Public Welfare'],
        starterPrompt: 'I want to practise talking about important public governance and educational developments in English.',
      },
    ],
  },
  {
    id: 'ai_ml',
    name: 'AI & Machine Learning',
    iconName: 'BrainCircuit',
    badge: 'Artificial Intelligence',
    description: 'Discuss generative AI, machine learning basics, data analysis, and career pathways in beginner-friendly English.',
    topics: [
      {
        title: 'AI basics',
        description: 'Understanding what artificial intelligence is, human vs machine intelligence, and basic algorithms.',
        keywords: ['Definition of AI', 'Algorithms', 'Automation vs Intelligence', 'Everyday AI'],
        starterPrompt: 'Let us have an introductory English conversation about AI basics and how computers learn patterns.',
      },
      {
        title: 'Generative AI',
        description: 'Large language models (LLMs), neural transformers, prompt engineering, and image generation.',
        keywords: ['LLMs', 'Prompt Engineering', 'Diffusion Models', 'Transformers'],
        starterPrompt: 'I would like to practise discussing generative AI, prompt engineering, and language models in English.',
      },
      {
        title: 'Machine learning basics',
        description: 'Supervised vs unsupervised learning, reinforcement learning, training datasets, and model accuracy.',
        keywords: ['Supervised Learning', 'Training Data', 'Overfitting', 'Model Evaluation'],
        starterPrompt: 'Can you explain the difference between supervised and unsupervised machine learning in simple English?',
      },
      {
        title: 'Data basics',
        description: 'Data collection, data cleaning, structured vs unstructured data, and exploratory analysis.',
        keywords: ['Data Cleaning', 'Structured vs Unstructured', 'Data Visualisation', 'Data Pipelines'],
        starterPrompt: 'Let us talk about data basics and why data preparation is crucial for AI in simple English.',
      },
      {
        title: 'AI applications in business',
        description: 'Customer support chatbots, fraud prevention, recommendation systems, and predictive maintenance.',
        keywords: ['Recommendation Systems', 'Fraud Detection', 'Automated Workflows', 'Business ROI'],
        starterPrompt: 'Let us discuss how modern companies use AI to improve customer service and business efficiency.',
      },
      {
        title: 'Responsible AI',
        description: 'Algorithmic bias, data privacy, copyright, AI safety guardrails, and ethical guidelines.',
        keywords: ['Algorithmic Bias', 'Data Privacy', 'AI Ethics', 'Safety & Transparency'],
        starterPrompt: 'Let us practise an English discussion on responsible AI, ethics, and mitigating algorithmic bias.',
      },
      {
        title: 'AI careers',
        description: 'Roles such as prompt engineer, data scientist, ML engineer, AI product manager, and data analyst.',
        keywords: ['Data Scientist', 'ML Engineer', 'Prompt Engineer', 'AI Product Manager'],
        starterPrompt: 'I would like to explore various career paths in artificial intelligence and required skills.',
      },
      {
        title: 'Beginner-friendly AI discussions',
        description: 'Demystifying AI jargon, everyday smart assistant interactions, and future possibilities.',
        keywords: ['Everyday AI Tools', 'Smart Assistants', 'Future of Work', 'Demystified Jargon'],
        starterPrompt: 'Please explain artificial intelligence concepts to me like I am a beginner, in clear English.',
      },
    ],
  },
];

export const COMPANIES_LIST: CompanyInfo[] = [
  // IT & TECHNOLOGY
  { id: 'google', name: 'Google', industry: 'it_tech', industryLabel: 'IT & Technology', headquarters: 'Mountain View, USA & India (Bengaluru/Hyderabad)', description: 'Global tech leader in search, cloud computing, software, and AI.', popularRoles: ['Software Engineer', 'Data Analyst', 'Product Manager', 'Cloud Engineer'], focusAreas: ['Coding & Problem Solving', 'System Design', 'Googleyness & Culture', 'Open-ended Reasoning'] },
  { id: 'microsoft', name: 'Microsoft', industry: 'it_tech', industryLabel: 'IT & Technology', headquarters: 'Redmond, USA & India (Hyderabad/Bengaluru)', description: 'Leader in operating systems, enterprise cloud, AI, productivity software, and gaming.', popularRoles: ['Software Engineer', 'Technical Support Engineer', 'Data Scientist', 'Business Associate'], focusAreas: ['Data Structures', 'Growth Mindset', 'Customer Empathy', 'Collaboration'] },
  { id: 'amazon', name: 'Amazon', industry: 'it_tech', industryLabel: 'IT & Technology', headquarters: 'Seattle, USA & India (Hyderabad/Bengaluru/Chennai)', description: 'Pioneer in e-commerce, cloud infrastructure (AWS), logistics, and AI.', popularRoles: ['Software Development Engineer (SDE)', 'Operations Specialist', 'Business Analyst', 'Financial Analyst'], focusAreas: ['16 Leadership Principles', 'Customer Obsession', 'STAR Method', 'Deliver Results'] },
  { id: 'ibm', name: 'IBM', industry: 'it_tech', industryLabel: 'IT & Technology', headquarters: 'Armonk, USA & India (Bengaluru/Kochi/Gurugram)', description: 'Enterprise hardware, hybrid cloud, quantum computing, and consulting.', popularRoles: ['Associate System Engineer', 'Data Analyst', 'Cloud Consultant', 'Technical Trainee'], focusAreas: ['Enterprise Architecture', 'Problem Solving', 'Adaptability', 'Professional Communication'] },
  { id: 'accenture', name: 'Accenture', industry: 'it_tech', industryLabel: 'IT, Consulting & Operations', headquarters: 'Dublin, Ireland & Pan-India', description: 'Global professional services firm hiring across technology, finance & accounting operations, HR, consulting, and business process services.', popularRoles: ['Associate Software Engineer', 'Process Associate', 'Accounts Payable', 'Business Operations Associate'], focusAreas: ['Communication Skills', 'Domain Fundamentals', 'Client Scenarios', 'Teamwork'] },
  { id: 'tcs', name: 'TCS (Tata Consultancy Services)', industry: 'it_tech', industryLabel: 'IT & Business Services', headquarters: 'Mumbai, India', description: 'India’s largest IT and business solutions organisation, recruiting both tech graduates and B.Com/BBA graduates for BPS, finance, accounting, and operations.', popularRoles: ['Assistant System Engineer', 'Finance Associate', 'Process Associate', 'Customer Support Associate'], focusAreas: ['Role & Domain Basics', 'Communication Clarity', 'Logical Reasoning', 'Adaptability'] },
  { id: 'infosys', name: 'Infosys', industry: 'it_tech', industryLabel: 'IT & Business Process Services', headquarters: 'Bengaluru, India', description: 'Global leader in digital services, consulting, and Infosys BPM hiring across tech, finance, taxation, HR, and operations.', popularRoles: ['Systems Engineer', 'Process Executive', 'Accounts Executive', 'Tax Associate'], focusAreas: ['Behavioral Questions', 'Domain Basics', 'Attention to Detail', 'Continuous Learning'] },
  { id: 'wipro', name: 'Wipro', industry: 'it_tech', industryLabel: 'IT & Business Operations', headquarters: 'Bengaluru, India', description: 'Multinational IT, consulting, and business process services company hiring across engineering, finance, MIS, and support roles.', popularRoles: ['Project Engineer', 'MIS Executive', 'Billing Executive', 'Customer Service Executive'], focusAreas: ['Role Fundamentals', 'Situation-Reaction Questions', 'Clear English', 'Accuracy'] },
  { id: 'hcltech', name: 'HCLTech', industry: 'it_tech', industryLabel: 'IT & Business Services', headquarters: 'Noida, India', description: 'Global technology and business operations firm hiring across engineering, technical support, finance operations, and back office services.', popularRoles: ['Graduate Engineer Trainee', 'Back Office Executive', 'Data Entry Operator', 'Technical Support Analyst'], focusAreas: ['Core Concepts', 'Problem-Solving Aptitude', 'Communication', 'Teamwork'] },
  { id: 'tech_mahindra', name: 'Tech Mahindra', industry: 'it_tech', industryLabel: 'IT Services & BPM', headquarters: 'Pune, India', description: 'Provider of digital transformation, telecom, and business process management services.', popularRoles: ['Associate Software Engineer', 'International Process Associate', 'Customer Support Associate', 'QA Engineer'], focusAreas: ['Customer Orientation', 'Communication Fluency', 'Process Handling', 'Adaptability'] },
  { id: 'cognizant', name: 'Cognizant', industry: 'it_tech', industryLabel: 'IT & Operations Services', headquarters: 'Teaneck, USA & Pan-India (Chennai/Hyderabad)', description: 'Professional services company hiring across technology, healthcare operations, finance & accounting, and business support.', popularRoles: ['GenC Trainee', 'Process Executive', 'Data Processing Associate', 'Accounts Assistant'], focusAreas: ['Domain & Logic', 'Academic Background', 'Behavioral Scenarios', 'Adaptability'] },
  { id: 'capgemini', name: 'Capgemini', industry: 'it_tech', industryLabel: 'IT & Consulting', headquarters: 'Paris, France & Pan-India', description: 'Global leader in partnering with companies to transform and manage their business through technology.', popularRoles: ['Software Analyst', 'Technology Trainee', 'Data Engineer', 'Associate Consultant'], focusAreas: ['Technical & Pseudocode', 'English Communication', 'Analytical Thinking', 'HR Fitment'] },
  { id: 'deloitte', name: 'Deloitte', industry: 'it_tech', industryLabel: 'Consulting & Technology', headquarters: 'London, UK & Pan-India (Hyderabad/Bengaluru)', description: 'Leading audit, consulting, financial advisory, risk, and technology firm.', popularRoles: ['Technology Analyst', 'Audit Assistant', 'Consultant Trainee', 'Tax & Legal Trainee'], focusAreas: ['Case Studies', 'Professional Demeanour', 'Analytical Reasoning', 'Cultural Fit'] },
  { id: 'oracle', name: 'Oracle', industry: 'it_tech', industryLabel: 'IT & Cloud Database', headquarters: 'Austin, USA & Pan-India', description: 'Cloud infrastructure, database systems, and enterprise software corporation.', popularRoles: ['Associate Applications Engineer', 'Cloud Technical Associate', 'Database Support Engineer', 'Sales Associate'], focusAreas: ['Database & SQL Basics', 'OOP Concepts', 'Technical Problem Solving', 'Clarity of Thought'] },
  { id: 'salesforce', name: 'Salesforce', industry: 'it_tech', industryLabel: 'Cloud & CRM Tech', headquarters: 'San Francisco, USA & India (Hyderabad/Bengaluru)', description: 'World leader in Customer Relationship Management (CRM) and enterprise cloud apps.', popularRoles: ['Associate Software Engineer', 'Solution Engineer Trainee', 'Customer Success Associate', 'Business Development Rep'], focusAreas: ['Ohana Culture & Values', 'Customer-Centric Scenarios', 'API & Cloud Basics', 'Communication'] },
  { id: 'adobe', name: 'Adobe', industry: 'it_tech', industryLabel: 'Digital Media & Tech', headquarters: 'San Jose, USA & India (Noida/Bengaluru)', description: 'Creator of Photoshop, PDF, digital experience, and marketing cloud platforms.', popularRoles: ['Software Quality Engineer', 'Associate Software Engineer', 'Product Specialist', 'Technical Consultant'], focusAreas: ['Data Structures & Algorithms', 'Creativity & Curiosity', 'UI/UX Sensitivity', 'Problem Solving'] },
  { id: 'apple', name: 'Apple', industry: 'it_tech', industryLabel: 'Consumer Tech & Hardware', headquarters: 'Cupertino, USA & India (Hyderabad/Bengaluru)', description: 'Designer and manufacturer of consumer hardware, operating systems, and services.', popularRoles: ['Hardware/Software Test Engineer', 'Technical Support Specialist', 'Operations Specialist', 'Associate Developer'], focusAreas: ['Attention to Detail', 'User Experience Passion', 'Technical Rigour', 'Collaboration'] },
  { id: 'meta', name: 'Meta', industry: 'it_tech', industryLabel: 'Social Media & AI', headquarters: 'Menlo Park, USA & Pan-India', description: 'Connecting people through Facebook, Instagram, WhatsApp, VR, and open-source AI.', popularRoles: ['Software Engineer', 'Data Analyst', 'Client Solutions Manager', 'Policy Associate'], focusAreas: ['Algorithmic Rigour', 'Scale & Architecture', 'Behavioral Scenarios', 'Product Sense'] },

  // BANKING & FINANCE
  { id: 'hdfc_bank', name: 'HDFC Bank', industry: 'banking_finance', industryLabel: 'Banking & Financial Services', headquarters: 'Mumbai, India', description: 'India’s largest private sector bank by assets and market capitalisation.', popularRoles: ['Management Trainee', 'Personal Banker', 'Credit Analyst', 'Branch Operations Executive'], focusAreas: ['KYC & Banking Products', 'Customer Relationship Skills', 'Integrity & Ethics', 'Financial Aptitude'] },
  { id: 'icici_bank', name: 'ICICI Bank', industry: 'banking_finance', industryLabel: 'Banking & Financial Services', headquarters: 'Mumbai, India', description: 'Premier private sector bank offering diverse financial products and services.', popularRoles: ['Probationary Officer (PO)', 'Relationship Manager', 'Credit Risk Associate', 'Digital Banking Analyst'], focusAreas: ['Sales & Customer Empathy', 'Banking Fundamentals', 'Analytical Reasoning', 'Situational Judgement'] },
  { id: 'sbi', name: 'State Bank of India (SBI)', industry: 'banking_finance', industryLabel: 'Public Sector Banking', headquarters: 'Mumbai, India', description: 'India’s largest public sector bank with massive nationwide and global footprint.', popularRoles: ['Probationary Officer (PO)', 'Junior Associate (Clerk)', 'Specialist Cadre Officer', 'Credit Analyst'], focusAreas: ['Indian Economy & Banking Regulations', 'Banking Awareness', 'Personal Motivation', 'Public Service Values'] },
  { id: 'axis_bank', name: 'Axis Bank', industry: 'banking_finance', industryLabel: 'Banking & Financial Services', headquarters: 'Mumbai, India', description: 'Major private sector bank offering financial services to retail and corporate clients.', popularRoles: ['Young Bankers Program Trainee', 'Business Development Executive', 'Credit Underwriter', 'Operations Officer'], focusAreas: ['Financial Products Knowledge', 'Customer Service Mindset', 'Communication Fluency', 'Integrity'] },
  { id: 'kotak_bank', name: 'Kotak Mahindra Bank', industry: 'banking_finance', industryLabel: 'Banking & Financial Services', headquarters: 'Mumbai, India', description: 'Diversified financial services group spanning banking, mutual funds, and wealth management.', popularRoles: ['Management Trainee', 'Relationship Manager', 'Wealth Management Associate', 'Branch Sales Executive'], focusAreas: ['Commercial Sense', 'Client Relationship Building', 'Financial Markets Basics', 'Ethical Standards'] },
  { id: 'hsbc', name: 'HSBC', industry: 'banking_finance', industryLabel: 'Global Banking', headquarters: 'London, UK & Pan-India', description: 'One of the world’s largest banking and financial services organisations.', popularRoles: ['Analyst - Global Finance', 'KYC/AML Compliance Officer', 'Software Engineer', 'Customer Service Executive'], focusAreas: ['Global Economic Awareness', 'Regulatory Compliance & AML', 'Analytical Rigour', 'English Fluency'] },
  { id: 'jpmorgan', name: 'JPMorgan Chase', industry: 'banking_finance', industryLabel: 'Investment Banking & Finance', headquarters: 'New York, USA & India (Mumbai/Bengaluru/Hyderabad)', description: 'Global financial services leader in investment banking, asset management, and commercial banking.', popularRoles: ['Corporate Analyst Trainee', 'Software Engineer', 'Financial Risk Analyst', 'Operations Analyst'], focusAreas: ['Quantitative & Analytical Skills', 'Market Awareness', 'High Ethical Standards', 'Communication Precision'] },
  { id: 'goldman_sachs', name: 'Goldman Sachs', industry: 'banking_finance', industryLabel: 'Investment Banking & Asset Mgmt', headquarters: 'New York, USA & India (Bengaluru/Hyderabad)', description: 'Leading global financial institution delivering services in investment banking, securities, and wealth management.', popularRoles: ['Operations Analyst', 'Software Engineer', 'Risk Analyst', 'Compliance Associate'], focusAreas: ['Analytical Rigour', 'Fast-Paced Problem Solving', 'Attention to Detail', 'Leadership Drive'] },
  { id: 'citi', name: 'Citi (Citigroup)', industry: 'banking_finance', industryLabel: 'Global Banking & Markets', headquarters: 'New York, USA & India (Mumbai/Pune/Chennai)', description: 'Global bank connecting millions of consumers, businesses, and institutions across 160 countries.', popularRoles: ['Analyst - Treasury & Trade', 'Operations Specialist', 'Technology Analyst', 'Compliance Analyst'], focusAreas: ['Cross-Border Finance', 'Clear Business English', 'Problem Solving', 'Integrity'] },
  { id: 'amex', name: 'American Express', industry: 'banking_finance', industryLabel: 'Credit & Payment Services', headquarters: 'New York, USA & India (Gurugram/Bengaluru)', description: 'Globally integrated payments company providing credit cards and payment solutions.', popularRoles: ['Risk & Information Management Analyst', 'Customer Care Professional', 'Software Engineer', 'Credit Analyst'], focusAreas: ['Customer Delight', 'Credit Risk Principles', 'Communication Excellence', 'Data Driven Mindset'] },

  // CONSULTING & PROFESSIONAL SERVICES
  { id: 'ey', name: 'EY (Ernst & Young)', industry: 'consulting', industryLabel: 'Audit & Consulting', headquarters: 'London, UK & Pan-India', description: 'Global leader in assurance, tax, transaction, and advisory services.', popularRoles: ['Associate Consultant', 'Assurance Trainee', 'Tax Analyst', 'Tech Consultant'], focusAreas: ['Case Studies', 'Financial Analysis', 'Clarity of Thought', 'Professional Presentation'] },
  { id: 'kpmg', name: 'KPMG', industry: 'consulting', industryLabel: 'Audit & Consulting', headquarters: 'Amstelveen, Netherlands & Pan-India', description: 'Multinational professional services network providing audit, tax, and advisory services.', popularRoles: ['Audit Associate', 'Risk Consultant Trainee', 'Advisory Analyst', 'Data Consultant'], focusAreas: ['Critical Thinking', 'Business Awareness', 'Interpersonal Skills', 'Problem Breakdown'] },
  { id: 'pwc', name: 'PwC (PricewaterhouseCoopers)', industry: 'consulting', industryLabel: 'Audit & Consulting', headquarters: 'London, UK & Pan-India', description: 'Leading professional services firm helping organizations and individuals create value.', popularRoles: ['Associate Consultant', 'Audit Trainee', 'Deals Analyst', 'Cybersecurity Associate'], focusAreas: ['Structured Problem Solving', 'Business Ethics', 'Client Empathy', 'Executive Presence'] },
  { id: 'mckinsey', name: 'McKinsey & Company', industry: 'consulting', industryLabel: 'Management Consulting', headquarters: 'New York, USA & India (Gurugram/Mumbai/Bengaluru)', description: 'Global management consulting firm trusted by top leaders and organizations worldwide.', popularRoles: ['Business Analyst', 'Junior Associate', 'Data Scientist', 'Knowledge Specialist'], focusAreas: ['Case Interview Frameworks', 'Structured Hypothesis-Driven Thinking', 'Quantitative Problem Solving', 'Executive Communication'] },
  { id: 'bcg', name: 'BCG (Boston Consulting Group)', industry: 'consulting', industryLabel: 'Management Consulting', headquarters: 'Boston, USA & India (Mumbai/New Delhi/Bengaluru)', description: 'Leading global consulting firm partnering with business and societal leaders to tackle their most important challenges.', popularRoles: ['Associate', 'Junior Consultant', 'Strategic Analyst', 'Data Analytics Associate'], focusAreas: ['Market Sizing & Brainteasers', 'Strategic Thinking', 'Structured Synthesis', 'Curiosity'] },
  { id: 'bain', name: 'Bain & Company', industry: 'consulting', industryLabel: 'Management Consulting', headquarters: 'Boston, USA & India (Gurugram/Bengaluru/Mumbai)', description: 'Global consultancy that helps the world’s most ambitious change-makers define the future.', popularRoles: ['Associate Consultant', 'Analyst', 'Bain Capability Network Specialist', 'Research Associate'], focusAreas: ['Answer-First Communication', 'Commercial Case Studies', 'Collaborative Demeanour', 'Quantitative Aptitude'] },

  // COMMERCE, RETAIL & BUSINESS
  { id: 'reliance', name: 'Reliance Industries / Jio / Retail', industry: 'commerce_retail', industryLabel: 'Conglomerate & Telecom/Retail', headquarters: 'Mumbai, India', description: 'India’s largest private conglomerate spanning energy, retail, digital telecom (Jio), and chemicals.', popularRoles: ['Graduate Engineer Trainee', 'Management Trainee', 'Store Operations Manager', 'Business Associate'], focusAreas: ['Scale & Execution', 'Business Savvy', 'Adaptability', 'Customer Experience'] },
  { id: 'tata_group', name: 'Tata Group', industry: 'commerce_retail', industryLabel: 'Conglomerate', headquarters: 'Mumbai, India', description: 'Historic Indian multinational conglomerate committed to community leadership and business excellence.', popularRoles: ['Tata Administrative Services (TAS) Trainee', 'Management Associate', 'Operations Executive', 'Software Engineer'], focusAreas: ['Tata Values & Ethics', 'General Management Aptitude', 'Leadership Potential', 'Communication Humility'] },
  { id: 'hul', name: 'Hindustan Unilever (HUL)', industry: 'commerce_retail', industryLabel: 'FMCG & Consumer Goods', headquarters: 'Mumbai, India', description: 'India’s largest FMCG company touching millions of lives daily with top consumer brands.', popularRoles: ['Management Trainee (UFLP)', 'Supply Chain Trainee', 'Sales & Marketing Associate', 'Brand Executive'], focusAreas: ['Consumer Psychology', 'On-Ground Sales Scenarios', 'Leadership & Drive', 'Analytical Problem Solving'] },
  { id: 'flipkart', name: 'Flipkart', industry: 'commerce_retail', industryLabel: 'E-Commerce & Logistics', headquarters: 'Bengaluru, India', description: 'India’s leading homegrown e-commerce marketplace powered by innovative tech and supply chain.', popularRoles: ['Software Development Engineer', 'Category Operations Trainee', 'Business Analyst', 'Logistics Associate'], focusAreas: ['Customer Centricity', 'Fast Problem Solving', 'Data-Driven Decision Making', 'Collaboration'] },
  { id: 'walmart', name: 'Walmart Global Tech', industry: 'commerce_retail', industryLabel: 'Retail & Technology', headquarters: 'Bentonville, USA & India (Bengaluru/Chennai)', description: 'World’s largest retail company transforming global omni-channel shopping and supply chains.', popularRoles: ['Software Engineer', 'Data Analyst', 'Supply Chain Analyst', 'Product Associate'], focusAreas: ['High-Scale Systems', 'Operational Efficiency', 'Teamwork & Inclusivity', 'Problem Solving'] },
  { id: 'zomato', name: 'Zomato', industry: 'commerce_retail', industryLabel: 'Food Tech & Quick Commerce', headquarters: 'Gurugram, India', description: 'Restaurant discovery, food delivery, and quick-commerce (Blinkit) platform.', popularRoles: ['Business Development Associate', 'Operations Executive', 'Data Analyst', 'Software Engineer'], focusAreas: ['Speed & Hustle', 'Clear & Direct Communication', 'Customer Empathy', 'Real-World Thinking'] },
  { id: 'swiggy', name: 'Swiggy', industry: 'commerce_retail', industryLabel: 'On-Demand Delivery & Tech', headquarters: 'Bengaluru, India', description: 'Pioneering on-demand convenience platform for food, groceries, and dining out.', popularRoles: ['Software Engineer', 'City Operations Trainee', 'Category Analyst', 'Customer Support Trainee'], focusAreas: ['Customer Experience Focus', 'Logistics Scenarios', 'Problem Solving', 'Data Analytics'] },
  { id: 'meesho', name: 'Meesho', industry: 'commerce_retail', industryLabel: 'Social Commerce & Retail', headquarters: 'Bengaluru, India', description: 'Democratic e-commerce platform empowering small businesses and regional shoppers across India.', popularRoles: ['Software Engineer', 'Business Operations Trainee', 'Product Analyst', 'Growth Associate'], focusAreas: ['First-Principles Thinking', 'User Empathy for Bharat', 'Execution Speed', 'Analytical Clarity'] },
  { id: 'nykaa', name: 'Nykaa', industry: 'commerce_retail', industryLabel: 'Beauty, Wellness & Fashion', headquarters: 'Mumbai, India', description: 'India’s premier omni-channel beauty, fashion, and lifestyle retail platform.', popularRoles: ['Category Management Associate', 'Marketing Trainee', 'Retail Operations Executive', 'Software Developer'], focusAreas: ['Brand Appreciation', 'Customer Taste & Trends', 'Communication Confidence', 'Collaborative Spirit'] },

  // HEALTHCARE & PHARMA
  { id: 'apollo_hospitals', name: 'Apollo Hospitals', industry: 'healthcare_pharma', industryLabel: 'Healthcare & Hospitals', headquarters: 'Chennai, India & Pan-India', description: 'Asia’s foremost integrated healthcare services provider spanning hospitals, pharmacies, and digital clinics.', popularRoles: ['Hospital Administration Trainee', 'Patient Care Executive', 'Operations Associate', 'Clinical Coordinator'], focusAreas: ['Patient Empathy', 'Hospital Operations', 'Ethical Standards', 'Calm Communication'] },
  { id: 'fortis', name: 'Fortis Healthcare', industry: 'healthcare_pharma', industryLabel: 'Healthcare Services', headquarters: 'Gurugram, India', description: 'Leading integrated healthcare delivery service provider in India.', popularRoles: ['Operations Executive', 'Medical Services Coordinator', 'Quality Analyst', 'Patient Experience Associate'], focusAreas: ['Compassion & Professionalism', 'Clear English Explanations', 'Protocol Adherence', 'Team Coordination'] },
  { id: 'dr_reddys', name: 'Dr. Reddy’s Laboratories', industry: 'healthcare_pharma', industryLabel: 'Pharmaceuticals & Biotech', headquarters: 'Hyderabad, India', description: 'Global pharmaceutical company dedicated to providing affordable and innovative medicines.', popularRoles: ['Quality Control Trainee', 'Research Associate', 'Regulatory Affairs Executive', 'Supply Chain Analyst'], focusAreas: ['Pharma Fundamentals', 'Attention to Quality', 'Scientific Integrity', 'Continuous Learning'] },
  { id: 'cipla', name: 'Cipla', industry: 'healthcare_pharma', industryLabel: 'Pharmaceuticals', headquarters: 'Mumbai, India', description: 'Global pharma leader committed to making healthcare accessible and caring for life.', popularRoles: ['Graduate Trainee', 'Quality Assurance Associate', 'Formulation Research Trainee', 'Medical Representative'], focusAreas: ['Core Pharma Knowledge', 'Communication & Persuasion', 'Integrity', 'Scientific Curiosity'] },
  { id: 'sun_pharma', name: 'Sun Pharma', industry: 'healthcare_pharma', industryLabel: 'Pharmaceuticals', headquarters: 'Mumbai, India', description: 'India’s largest and world’s 4th largest specialty generic pharmaceutical company.', popularRoles: ['Production Trainee', 'Analytical Research Associate', 'Clinical Data Coordinator', 'Operations Executive'], focusAreas: ['Process Rigour', 'Regulatory Mindset', 'Analytical Problem Solving', 'Clarity of Speech'] },
  { id: 'pfizer', name: 'Pfizer', industry: 'healthcare_pharma', industryLabel: 'Global Biopharmaceuticals', headquarters: 'New York, USA & India (Mumbai/Chennai)', description: 'World-renowned biopharmaceutical company discovering and delivering breakthrough medicines and vaccines.', popularRoles: ['Clinical Data Associate', 'Regulatory Affairs Trainee', 'Commercial Operations Analyst', 'Pharmacovigilance Executive'], focusAreas: ['Global Standards & Compliance', 'Scientific Rigour', 'Clear Professional English', 'Collaborative Mindset'] },
];

export const JOB_ROLE_CATEGORIES: Array<{ id: 'all' | JobRoleCategory; label: string }> = [
  { id: 'all', label: 'All Roles' },
  { id: 'commerce_finance', label: 'Commerce & Finance' },
  { id: 'business_operations', label: 'Business & Ops' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'hr_admin', label: 'HR & Admin' },
  { id: 'sales_marketing', label: 'Sales & Marketing' },
  { id: 'customer_support', label: 'Customer Support' },
  { id: 'it', label: 'IT & Tech' },
];

export const JOB_ROLE_OPTIONS: JobRoleOption[] = [
  // COMMERCE AND FINANCE
  { id: 'tax_associate', title: 'Tax Associate', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Income tax & GST fundamentals', 'TDS & tax compliance', 'Financial statements', 'Excel data handling'], suggestedSkills: ['Taxation', 'GST', 'Accounting', 'Microsoft Excel', 'Communication Skills'] },
  { id: 'taxation_executive', title: 'Taxation Executive', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Direct & indirect taxation', 'Input Tax Credit & filings', 'Reconciliations in Excel', 'Client communication'], suggestedSkills: ['Taxation', 'GST', 'Accounting', 'Microsoft Excel', 'Tally / ERP'] },
  { id: 'gst_associate', title: 'GST Associate', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['CGST, SGST & IGST basics', 'Input Tax Credit (ITC)', 'GSTR reconciliations', 'Invoice accuracy'], suggestedSkills: ['GST', 'Taxation', 'Accounting', 'Microsoft Excel', 'Data Entry & Accuracy'] },
  { id: 'accounts_assistant', title: 'Accounts Assistant', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Golden rules of accounting', 'Journal entries & ledgers', 'Bank reconciliation (BRS)', 'Vouchers & Excel'], suggestedSkills: ['Accounting', 'Tally / ERP', 'Microsoft Excel', 'Communication Skills'] },
  { id: 'accounts_executive', title: 'Accounts Executive', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Profit & Loss and Balance Sheet', 'Trial balance & adjustments', 'GST & TDS entries', 'Monthly closing'], suggestedSkills: ['Accounting', 'Financial Analysis', 'Taxation', 'Microsoft Excel', 'Tally / ERP'] },
  { id: 'finance_associate', title: 'Finance Associate', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Working capital & cash flow', 'Financial ratios', 'Budgeting & variance', 'Excel reporting'], suggestedSkills: ['Financial Analysis', 'Accounting', 'Microsoft Excel', 'Business Analytics', 'Communication Skills'] },
  { id: 'audit_assistant', title: 'Audit Assistant', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Vouching & verification', 'Internal controls', 'Audit evidence & sampling', 'Financial accuracy'], suggestedSkills: ['Auditing', 'Accounting', 'Microsoft Excel', 'Financial Analysis', 'Communication Skills'] },
  { id: 'banking_operations', title: 'Banking Operations', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['KYC & AML compliance', 'NEFT, RTGS & clearing cycles', 'Reconciliation & risk', 'Customer confidentiality'], suggestedSkills: ['Banking', 'Data Entry & Accuracy', 'Microsoft Excel', 'Communication Skills'] },
  { id: 'payroll_associate', title: 'Payroll Associate', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Salary structure & CTC', 'PF, ESI & TDS deductions', 'Attendance reconciliation', 'Payroll confidentiality'], suggestedSkills: ['Payroll & Billing', 'Microsoft Excel', 'Accounting', 'Taxation', 'Communication Skills'] },
  { id: 'billing_executive', title: 'Billing Executive', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Invoice generation & verification', 'GST on invoices', 'Credit/debit notes', 'Tracking pending bills'], suggestedSkills: ['Payroll & Billing', 'GST', 'Microsoft Excel', 'Data Entry & Accuracy'] },
  { id: 'accounts_payable', title: 'Accounts Payable', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Procure-to-Pay (P2P) cycle', 'Three-way matching (PO, GRN, Invoice)', 'Vendor reconciliation', 'Payment runs'], suggestedSkills: ['Accounts Payable / Receivable', 'Accounting', 'Microsoft Excel', 'Tally / ERP'] },
  { id: 'accounts_receivable', title: 'Accounts Receivable', category: 'commerce_finance', categoryLabel: 'Commerce & Finance', commonInterviewTopics: ['Order-to-Cash (O2C) cycle', 'Ageing reports & collections', 'Cash application & reconciliation', 'Client follow-ups'], suggestedSkills: ['Accounts Payable / Receivable', 'Accounting', 'Microsoft Excel', 'Communication Skills'] },

  // BUSINESS AND OPERATIONS
  { id: 'process_associate', title: 'Process Associate', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Following SOPs accurately', 'Meeting daily SLAs & TAT', 'Quality & error minimization', 'Team coordination'], suggestedSkills: ['Process Handling', 'Data Entry & Accuracy', 'Microsoft Excel', 'Communication Skills'] },
  { id: 'process_executive', title: 'Process Executive', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Process workflow optimization', 'Escalation handling', 'Daily productivity tracking', 'Client communication'], suggestedSkills: ['Process Handling', 'Microsoft Excel', 'Communication Skills', 'Business English'] },
  { id: 'business_operations_associate', title: 'Business Operations Associate', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Cross-team coordination', 'Operational bottlenecks', 'Tracker & KPI reporting', 'Stakeholder updates'], suggestedSkills: ['Management', 'Microsoft Excel', 'Business Analytics', 'Communication Skills'] },
  { id: 'operations_executive', title: 'Operations Executive', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Day-to-day operational execution', 'Vendor & timeline management', 'Problem solving under pressure', 'Reporting'], suggestedSkills: ['Management', 'Process Handling', 'Microsoft Excel', 'Communication Skills'] },
  { id: 'back_office_executive', title: 'Back Office Executive', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Document verification & filing', 'Data accuracy & speed', 'Excel & CRM updates', 'Handling repetitive tasks carefully'], suggestedSkills: ['Data Entry & Accuracy', 'Microsoft Excel', 'MS Office', 'Communication Skills'] },
  { id: 'data_entry_operator', title: 'Data Entry Operator', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Typing accuracy & verification', 'Spotting duplicate/wrong entries', 'Excel formatting & shortcuts', 'Confidentiality'], suggestedSkills: ['Data Entry & Accuracy', 'Microsoft Excel', 'Google Sheets', 'MS Office'] },
  { id: 'mis_executive', title: 'MIS Executive', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Daily/weekly MIS reports', 'VLOOKUP, XLOOKUP & PivotTables', 'Data cleaning & dashboards', 'Sharing insights cleanly'], suggestedSkills: ['MIS Reporting', 'Microsoft Excel', 'Advanced Excel', 'Google Sheets', 'Data Visualization'] },
  { id: 'business_support_associate', title: 'Business Support Associate', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Client & internal support', 'Scheduling & documentation', 'Tracker maintenance', 'Professional email/spoken English'], suggestedSkills: ['Business English', 'Communication Skills', 'MS Office', 'Microsoft Excel'] },
  { id: 'order_management_associate', title: 'Order Management Associate', category: 'business_operations', categoryLabel: 'Business & Operations', commonInterviewTopics: ['Order lifecycle tracking', 'Handling delays & cancellations', 'Inventory & billing coordination', 'Customer updates'], suggestedSkills: ['Process Handling', 'Microsoft Excel', 'Communication Skills', 'Data Entry & Accuracy'] },

  // ANALYTICS
  { id: 'data_analyst', title: 'Data Analyst', category: 'analytics', categoryLabel: 'Analytics', commonInterviewTopics: ['SQL queries & joins', 'Excel & Power BI dashboards', 'Data cleaning & KPIs', 'Explaining insights clearly'], suggestedSkills: ['Microsoft Excel', 'SQL', 'Power BI', 'Data Analytics', 'Python'] },
  { id: 'mis_analyst', title: 'MIS Analyst', category: 'analytics', categoryLabel: 'Analytics', commonInterviewTopics: ['Automated reporting & macros', 'Advanced Excel formulas', 'KPI variance analysis', 'Management dashboards'], suggestedSkills: ['MIS Reporting', 'Advanced Excel', 'Power BI', 'SQL', 'Data Visualization'] },
  { id: 'reporting_analyst', title: 'Reporting Analyst', category: 'analytics', categoryLabel: 'Analytics', commonInterviewTopics: ['Designing readable dashboards', 'Data validation & accuracy', 'SQL / Excel reporting pipelines', 'Stakeholder requirements'], suggestedSkills: ['Data Visualization', 'Power BI', 'Tableau', 'Microsoft Excel', 'SQL'] },
  { id: 'business_analyst', title: 'Business Analyst (entry-level)', category: 'analytics', categoryLabel: 'Analytics', commonInterviewTopics: ['Gathering business requirements', 'Process mapping & documentation', 'Analyzing business metrics', 'Stakeholder communication'], suggestedSkills: ['Business Analytics', 'Microsoft Excel', 'SQL', 'Communication Skills', 'Power BI'] },
  { id: 'data_processing_associate', title: 'Data Processing Associate', category: 'analytics', categoryLabel: 'Analytics', commonInterviewTopics: ['Cleaning & validating raw datasets', 'Handling missing/duplicate records', 'Excel & database imports', 'Accuracy metrics'], suggestedSkills: ['Data Entry & Accuracy', 'Microsoft Excel', 'SQL', 'Google Sheets'] },

  // HR AND ADMINISTRATION
  { id: 'hr_associate', title: 'HR Associate', category: 'hr_admin', categoryLabel: 'HR & Administration', commonInterviewTopics: ['Employee onboarding & induction', 'HR policies & compliance', 'Handling employee queries', 'Workplace conflict scenarios'], suggestedSkills: ['HR Operations', 'Communication Skills', 'Business English', 'Microsoft Excel'] },
  { id: 'hr_operations', title: 'HR Operations', category: 'hr_admin', categoryLabel: 'HR & Administration', commonInterviewTopics: ['Employee records & HRIS', 'Leave, attendance & exit formalities', 'Payroll coordination', 'Confidentiality & accuracy'], suggestedSkills: ['HR Operations', 'Payroll & Billing', 'Microsoft Excel', 'Communication Skills'] },
  { id: 'recruitment_coordinator', title: 'Recruitment Coordinator', category: 'hr_admin', categoryLabel: 'HR & Administration', commonInterviewTopics: ['Resume screening & scheduling interviews', 'Candidate experience & follow-ups', 'Job descriptions & sourcing', 'Coordinating with hiring managers'], suggestedSkills: ['Recruitment', 'Communication Skills', 'Business English', 'MS Office'] },
  { id: 'admin_executive', title: 'Admin Executive', category: 'hr_admin', categoryLabel: 'HR & Administration', commonInterviewTopics: ['Office facilities & vendor coordination', 'Travel, inventory & expense tracking', 'Multitasking under deadlines', 'Professional communication'], suggestedSkills: ['Management', 'MS Office', 'Microsoft Excel', 'Communication Skills'] },

  // SALES AND MARKETING
  { id: 'marketing_associate', title: 'Marketing Associate', category: 'sales_marketing', categoryLabel: 'Sales & Marketing', commonInterviewTopics: ['4 Ps of marketing & brand positioning', 'Target audience research', 'Campaign tracking & ROI', 'Creative pitching'], suggestedSkills: ['Marketing', 'Communication Skills', 'Business English', 'Data Analytics'] },
  { id: 'digital_marketing_executive', title: 'Digital Marketing Executive', category: 'sales_marketing', categoryLabel: 'Sales & Marketing', commonInterviewTopics: ['SEO, SEM & social media campaigns', 'CTR, conversion rate & lead gen', 'Content strategy', 'Analytics tools'], suggestedSkills: ['Marketing', 'Data Analytics', 'Communication Skills', 'Google Sheets'] },
  { id: 'sales_executive', title: 'Sales Executive', category: 'sales_marketing', categoryLabel: 'Sales & Marketing', commonInterviewTopics: ['Understanding customer needs', 'Handling objections politely', 'Meeting monthly targets', 'Closing & follow-ups'], suggestedSkills: ['Communication Skills', 'Marketing', 'Business English', 'Customer Handling'] },
  { id: 'business_development_associate', title: 'Business Development Associate', category: 'sales_marketing', categoryLabel: 'Sales & Marketing', commonInterviewTopics: ['Lead generation & cold outreach', 'Pitching value propositions', 'Building client relationships', 'Resilience with targets'], suggestedSkills: ['Communication Skills', 'Marketing', 'Management', 'Business English'] },

  // CUSTOMER SUPPORT
  { id: 'customer_support_associate', title: 'Customer Support Associate', category: 'customer_support', categoryLabel: 'Customer Support', commonInterviewTopics: ['Active listening & empathy', 'De-escalating angry customers', 'First-call resolution & SLA', 'Clear polite English'], suggestedSkills: ['Customer Handling', 'Communication Skills', 'Business English', 'Process Handling'] },
  { id: 'customer_service_executive', title: 'Customer Service Executive', category: 'customer_support', categoryLabel: 'Customer Support', commonInterviewTopics: ['Handling complaints professionally', 'Product explanation clarity', 'CRM ticket logging accuracy', 'Multi-tasking'], suggestedSkills: ['Customer Handling', 'Communication Skills', 'Business English', 'Data Entry & Accuracy'] },
  { id: 'banking_customer_support', title: 'Banking Customer Support', category: 'customer_support', categoryLabel: 'Customer Support', commonInterviewTopics: ['KYC & account security verification', 'Handling card/transaction disputes calmly', 'Banking product clarity', 'Compliance & empathy'], suggestedSkills: ['Customer Handling', 'Banking', 'Communication Skills', 'Business English'] },
  { id: 'international_process_associate', title: 'International Process Associate', category: 'customer_support', categoryLabel: 'Customer Support', commonInterviewTopics: ['Clear neutral English & pronunciation', 'Cross-cultural communication', 'Handling US/UK/global customer scenarios', 'Shift adaptability'], suggestedSkills: ['Business English', 'Communication Skills', 'Customer Handling', 'Process Handling'] },

  // IT & TECHNOLOGY (preserved)
  { id: 'software_engineer', title: 'Software Engineer / SDE', category: 'it', categoryLabel: 'IT & Tech', commonInterviewTopics: ['Data structures & logic', 'Academic software project', 'Bug fixing & debugging', 'Why coding interests you'], suggestedSkills: ['Java', 'Python', 'JavaScript', 'SQL', 'Git and GitHub'] },
  { id: 'research_associate', title: 'Research & Science Associate', category: 'general', categoryLabel: 'IT & Tech', commonInterviewTopics: ['Scientific methodology', 'Lab documentation accuracy', 'Literature review', 'Analytical interpretation'], suggestedSkills: ['Statistics', 'Data Analytics', 'Microsoft Excel', 'Communication Skills'] },
];

export interface InterviewPresetQuestion {
  question: string;
  category: 'hr' | 'company' | 'role' | 'behavioral' | 'fresher';
  hint: string;
}

export interface TechnicalSkillCategory {
  id: string;
  name: string;
  iconName: string;
  skills: string[];
}

export const TECHNICAL_SKILL_CATEGORIES: TechnicalSkillCategory[] = [
  {
    id: 'data_analytics',
    name: 'Data & Analytics',
    iconName: 'Database',
    skills: [
      'Microsoft Excel',
      'Advanced Excel',
      'Power BI',
      'SQL',
      'Python',
      'Tableau',
      'Data Analytics',
      'Data Visualization',
      'Statistics',
      'Google Sheets',
    ],
  },
  {
    id: 'it_programming',
    name: 'IT & Programming',
    iconName: 'Code',
    skills: [
      'C',
      'C++',
      'Java',
      'JavaScript',
      'HTML',
      'CSS',
      'React',
      'Node.js',
      'Git and GitHub',
      'Computer Fundamentals',
      'Networking Basics',
      'Linux',
      'Cybersecurity Fundamentals',
    ],
  },
  {
    id: 'ai_tech',
    name: 'AI & Technology',
    iconName: 'BrainCircuit',
    skills: [
      'AI Fundamentals',
      'Generative AI',
      'Machine Learning Basics',
      'Prompt Engineering',
      'AI Tools',
      'Responsible AI',
    ],
  },
  {
    id: 'finance_commerce',
    name: 'Finance, Taxation & Commerce',
    iconName: 'Coins',
    skills: [
      'Accounting',
      'Taxation',
      'GST',
      'Financial Analysis',
      'Accounts Payable / Receivable',
      'Payroll & Billing',
      'Auditing',
      'Tally / ERP',
      'Financial Modeling Basics',
      'Banking',
      'Economics',
      'Business Analytics',
      'Management',
      'Marketing',
    ],
  },
  {
    id: 'other',
    name: 'Operations, HR, Support & Office Skills',
    iconName: 'Briefcase',
    skills: [
      'Communication Skills',
      'Business English',
      'Data Entry & Accuracy',
      'MIS Reporting',
      'Process Handling',
      'Customer Handling',
      'HR Operations',
      'Recruitment',
      'MS Office',
      'Project Management',
    ],
  },
];

export const ALL_PRESET_SKILLS: string[] = TECHNICAL_SKILL_CATEGORIES.flatMap((c) => c.skills);

export function generateSampleMockQuestions(
  company: string,
  role: string,
  isExperienced: boolean,
  degree?: string,
  skills?: string[]
): InterviewPresetQuestion[] {
  const comp = company || 'this organization';
  const r = role || 'this position';
  const rl = r.toLowerCase();
  const deg = degree || 'your degree';
  const skillHighlight = skills && skills.length > 0 ? skills[0] : '';

  const questions: InterviewPresetQuestion[] = [
    {
      question: `Please tell me a little about yourself, your ${deg} background, and why you are interested in the ${r} role at ${comp}?`,
      category: 'hr',
      hint: `Connect your ${deg} studies or past work, key strengths, and why you want to build your career in ${r}.`,
    },
  ];

  // Role-domain specific sample question
  if (
    rl.includes('tax') ||
    rl.includes('gst') ||
    rl.includes('account') ||
    rl.includes('finance') ||
    rl.includes('audit') ||
    rl.includes('payroll') ||
    rl.includes('billing') ||
    rl.includes('bank')
  ) {
    questions.push({
      question:
        rl.includes('tax') || rl.includes('gst')
          ? `What is the basic difference between direct and indirect tax, and how does Input Tax Credit work in GST?`
          : rl.includes('payable') || rl.includes('receivable')
          ? `Can you walk me through the Accounts Payable or Accounts Receivable cycle and why invoice reconciliation matters?`
          : `Can you explain the difference between a Profit & Loss statement and a Balance Sheet, and how you use Excel for financial checks?`,
      category: 'role',
      hint: 'Keep your explanation structured and clear. Mention accuracy, verification, and practical business impact.',
    });
  } else if (
    rl.includes('data entry') ||
    rl.includes('back office') ||
    rl.includes('process') ||
    rl.includes('operations') ||
    rl.includes('order management') ||
    rl.includes('mis executive')
  ) {
    questions.push({
      question: `In a fast-paced ${r} role, how do you maintain 100% data accuracy while meeting strict daily deadlines and SLAs?`,
      category: 'role',
      hint: 'Talk about double-checking entries, using Excel validation/filters, following SOPs, and flagging mismatches early.',
    });
  } else if (rl.includes('hr') || rl.includes('recruit') || rl.includes('admin')) {
    questions.push({
      question: `If an employee or candidate comes to you upset about a delayed onboarding or payroll query, how would you handle the situation calmly?`,
      category: 'role',
      hint: 'Show empathy, active listening, confidentiality, verifying facts, and giving a clear timeline.',
    });
  } else if (rl.includes('support') || rl.includes('service') || rl.includes('international')) {
    questions.push({
      question: `Imagine an unhappy customer calls regarding a repeated billing or service delay. How would you de-escalate the call and resolve their issue?`,
      category: 'role',
      hint: 'Acknowledge their frustration politely, apologize for the inconvenience, verify details, and explain the solution clearly.',
    });
  } else if (rl.includes('analyst') || rl.includes('data processing')) {
    questions.push({
      question: skillHighlight
        ? `Using ${skillHighlight}, how would you clean a messy monthly dataset and summarize key trends for a manager?`
        : `How do you validate raw business data for duplicates or missing values before building a report?`,
      category: 'role',
      hint: 'Describe concrete steps: checking blanks/duplicates, standardizing formats, summarizing with pivots/queries, and checking totals.',
    });
  } else if (rl.includes('sales') || rl.includes('marketing') || rl.includes('business development')) {
    questions.push({
      question: `How would you pitch a product or service to a hesitant customer and handle common objections like price?`,
      category: 'role',
      hint: 'Focus on listening to the customer’s real need first, then explaining clear value rather than pushing.',
    });
  } else {
    questions.push({
      question: isExperienced
        ? `In your past work as a ${r}, tell me about a challenging operational or work problem you solved.`
        : `Applying as a ${deg} fresher for ${r}, tell me about an academic project, internship, or college responsibility where you solved a practical problem?`,
      category: 'role',
      hint: 'Use the STAR method: Situation, Task, Action, and Result.',
    });
  }

  questions.push({
    question: skillHighlight
      ? `You listed ${skillHighlight} in your skills. Can you give a practical example of how you have used ${skillHighlight} or would use it in the ${r} role?`
      : `Which office or job-related skill do you feel most confident in for this ${r} role, and how do you apply it?`,
    category: 'company',
    hint: 'Give a real example (e.g., formula used, report made, customer handled, or reconciliation completed).',
  });

  questions.push({
    question: `Describe a situation where you had a disagreement with a teammate or faced an urgent deadline. How did you communicate and manage it?`,
    category: 'behavioral',
    hint: 'Demonstrate calm communication, accountability, and teamwork.',
  });

  questions.push({
    question: `Why should ${comp} hire you for this ${r} position, and what skills are you most eager to learn in your first 6 months?`,
    category: 'fresher',
    hint: 'Highlight reliability, willingness to learn SOPs/tools quickly, and clear communication.',
  });

  return questions;
}

export function generateSkillMockQuestions(
  skills: string[],
  level: 'beginner' | 'intermediate' | 'advanced'
): InterviewPresetQuestion[] {
  const questions: InterviewPresetQuestion[] = [];
  const selected = skills.length > 0 ? skills : ['General Problem Solving'];

  for (const skill of selected.slice(0, 5)) {
    const s = skill.toLowerCase();
    if (s.includes('excel')) {
      if (level === 'beginner') {
        questions.push({
          question: `In Excel, how do you sort and filter a large table, and what is the difference between a relative and an absolute cell reference ($A$1)?`,
          category: 'role',
          hint: 'Explain freezing rows/columns with $ and how filter dropdowns let you isolate specific records.',
        });
      } else if (level === 'intermediate') {
        questions.push({
          question: `How does XLOOKUP or VLOOKUP work in Excel, and how would you build a summary PivotTable from raw sales data?`,
          category: 'role',
          hint: 'Explain lookup value, table array, return column, and how PivotTables aggregate data into rows, columns, and values.',
        });
      } else {
        questions.push({
          question: `How do dynamic array formulas (such as FILTER or UNIQUE) work in modern Excel, and how do you troubleshoot formula errors like #N/A or #VALUE!?`,
          category: 'role',
          hint: 'Discuss spill ranges, nested formulas (INDEX/MATCH, SUMIFS), and performance optimization.',
        });
      }
    } else if (s.includes('power bi')) {
      if (level === 'beginner') {
        questions.push({
          question: `What is the primary role of Power Query in Power BI, and how do you clean or rename raw columns before building visuals?`,
          category: 'role',
          hint: 'Explain ETL (Extract, Transform, Load) and the step-by-step transformation applied in Power Query.',
        });
      } else if (level === 'intermediate') {
        questions.push({
          question: `What is the fundamental difference between a calculated column and a DAX measure in Power BI?`,
          category: 'role',
          hint: 'Calculated columns consume RAM and compute row-by-row during refresh; measures compute dynamically on the fly based on report filters.',
        });
      } else {
        questions.push({
          question: `Can you explain how the CALCULATE function alters filter context in DAX, and how you manage active vs inactive relationships using USERELATIONSHIP?`,
          category: 'role',
          hint: 'CALCULATE transitions row context to filter context and applies new filters. Explain star schemas and role-playing dimensions.',
        });
      }
    } else if (s.includes('sql')) {
      if (level === 'beginner') {
        questions.push({
          question: `In SQL, what is the difference between the WHERE clause and the ORDER BY clause, and how do you fetch unique records using DISTINCT?`,
          category: 'role',
          hint: 'WHERE filters rows before processing; ORDER BY sorts output ascending or descending.',
        });
      } else if (level === 'intermediate') {
        questions.push({
          question: `Can you explain the difference between an INNER JOIN and a LEFT OUTER JOIN, and when you should use GROUP BY with HAVING?`,
          category: 'role',
          hint: 'INNER JOIN returns matching keys only; LEFT JOIN preserves all left-table rows. HAVING filters aggregated results.',
        });
      } else {
        questions.push({
          question: `How do SQL Window Functions like ROW_NUMBER() and RANK() differ from standard GROUP BY aggregations, and what is the benefit of a Common Table Expression (CTE)?`,
          category: 'role',
          hint: 'Window functions calculate values across a partition of rows without collapsing individual rows. CTEs improve readability and recursion.',
        });
      }
    } else if (s.includes('python')) {
      if (level === 'beginner') {
        questions.push({
          question: `In Python, what is the difference between a list and a tuple, and how do you loop through elements using a for-loop?`,
          category: 'role',
          hint: 'Lists are mutable (can append/modify); tuples are immutable (fixed). Use for item in my_list:.',
        });
      } else if (level === 'intermediate') {
        questions.push({
          question: `How do dictionaries store key-value pairs in Python, and how would you use a list comprehension or handle an unexpected error with try-except?`,
          category: 'role',
          hint: 'Dictionaries use hash tables for O(1) lookups. List comprehensions offer concise syntax [x for x in data if condition].',
        });
      } else {
        questions.push({
          question: `How do Python generators and the yield keyword optimize memory usage when processing large datasets, and how does mutable default argument behavior work?`,
          category: 'role',
          hint: 'Generators yield items lazily one at a time instead of holding the full list in memory. Mutable defaults persist across function calls.',
        });
      }
    } else {
      questions.push({
        question: `For ${skill}, what core principle or real-world practical challenge have you worked with, and how do you approach troubleshooting issues in it?`,
        category: 'role',
        hint: `Demonstrate your practical understanding of ${skill} with a concrete example or project.`,
      });
    }
  }

  return questions;
}

