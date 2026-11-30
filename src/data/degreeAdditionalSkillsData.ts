import { AdditionalSkillModule, AdditionalSkillLesson } from '../types';

function createDegreeLesson(
  id: string,
  title: string,
  summary: string,
  conceptWhat: string,
  conceptWhy: string,
  realWorldApp: string
): AdditionalSkillLesson {
  return {
    id,
    title,
    durationMinutes: 20,
    summary,
    keyPoints: [
      summary,
      'Designed for higher education professional mastery and practical workplace readiness.',
      'Includes structured concept notes, real-world applications, and guided exercises.'
    ],
    contentSections: [
      {
        heading: '1. Introduction & Overview',
        body: conceptWhat
      },
      {
        heading: '2. Core Principles & Methodology',
        body: conceptWhy
      },
      {
        heading: '3. Professional Execution & Best Practices',
        body: realWorldApp
      }
    ],
    practicalExercise: `Complete the guided practical task for ${title} and verify results against professional standards.`,
    practicalExerciseDetails: {
      objective: `Master practical application of ${title} in a professional or academic environment.`,
      steps: [
        'Review the concept notes and core learning objectives.',
        'Set up your working environment (Spreadsheet, Python notebook, SQL console, or research notes).',
        'Execute the required analysis or document drafting step by step.',
        'Verify your output against professional quality criteria.'
      ],
      realLifeTask: realWorldApp
    },
    conceptNotes: {
      whatIsIt: conceptWhat,
      whyImportant: conceptWhy,
      howItWorks: 'Step-by-step methodology integrating foundational theory with software or analytical tooling.',
      realLifeExamples: [realWorldApp],
      whereUsed: ['Corporate offices', 'Research labs', 'Business enterprises', 'Public institutions'],
      commonMistakesOrLimitations: ['Skipping data validation or verification steps before drawing conclusions.']
    },
    mindMap: {
      centralTopic: title.toUpperCase(),
      branches: [
        { title: 'Core Concepts', subtopics: ['Foundations', 'Terminology', 'Frameworks'] },
        { title: 'Practical Application', subtopics: ['Tools Used', 'Execution Steps', 'Quality Checks'] },
        { title: 'Professional Impact', subtopics: ['Efficiency', 'Decision Making', 'Best Practices'] }
      ]
    },
    youtubeResources: [
      {
        language: 'English',
        title: `${title} Complete Tutorial for Students`,
        channelName: 'Professional Learning Channel',
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(title + ' tutorial'),
        topicCovered: `Comprehensive overview of ${title}`,
        learningOrder: 1,
        isVerified: true,
        verificationLabel: 'Verified Academic Search Link'
      }
    ],
    quiz: [
      {
        id: `${id}_q1`,
        question: `What is the primary objective when applying ${title} in a professional setting?`,
        options: [
          { id: 'A', text: 'To achieve accurate, efficient, and evidence-backed results.' },
          { id: 'B', text: 'To bypass verification and rely on guesswork.' },
          { id: 'C', text: 'To avoid documentation entirely.' },
          { id: 'D', text: 'To use unverified data without cleaning.' }
        ],
        correctAnswer: 'A',
        explanation: 'Professional execution demands accuracy, structured methodology, and thorough validation.',
        hint: 'Think about professional quality and accuracy.'
      }
    ],
    isCompleted: false
  };
}

export interface DegreeCourseCatalog {
  degree: string;
  degreeLabel: string;
  years: {
    yearLabel: string;
    specializations?: string[];
    modules: AdditionalSkillModule[];
  }[];
}

const BBA_BCOM_YEAR_1: AdditionalSkillModule[] = [
  {
    id: 'deg_bbacom_y1_excel',
    title: 'Excel Basics & Intermediate Excel',
    category: 'Spreadsheets & Data',
    description: 'Master essential spreadsheet operations, formatting, conditional formatting, VLOOKUP, XLOOKUP, pivot tables, and basic financial modeling.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bbacom_y1_ex1', 'Spreadsheet Fundamentals & Formulas', 'Learn cell referencing, basic arithmetic operators, SUM, AVERAGE, COUNT, and IF statements.', 'Spreadsheets are digital ledgers organizing rows and columns of data for calculation and reporting.', 'Essential for everyday business record keeping, budgeting, and numerical tracking.', 'Used in corporate accounting, retail inventory logs, and administrative record management.'),
      createDegreeLesson('deg_bbacom_y1_ex2', 'VLOOKUP, XLOOKUP & Pivot Tables', 'Connect separate data tables and summarize large business datasets instantly.', 'Lookup functions retrieve matching information across sheets while pivot tables aggregate multi-column records.', 'Saves hours of manual data matching and generates executive sales summaries.', 'Used in sales performance reporting, employee payroll audits, and supply chain tracking.')
    ]
  },
  {
    id: 'deg_bbacom_y1_ai',
    title: 'AI Fundamentals & AI Tools',
    category: 'AI Literacy',
    description: 'Understand generative AI, prompting frameworks, LLM limitations, and ethical business applications.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bbacom_y1_ai1', 'Generative AI & LLM Mechanics', 'Understand how AI models predict text tokens and how to leverage them for business research.', 'Generative AI uses probability models trained on text corpora to generate coherent responses.', 'Accelerates brainstorming, market research, and report outlining.', 'Used in marketing copywriting, customer service drafting, and executive summarization.'),
      createDegreeLesson('deg_bbacom_y1_ai2', 'Effective Prompting & Hallucination Audits', 'Learn structured prompting templates and how to verify AI-generated claims against primary facts.', 'Prompting is the practice of giving explicit context, constraints, and format instructions to AI models.', 'Prevents unverified errors and ensures professional work quality.', 'Used in corporate compliance checking, document review, and policy analysis.')
    ]
  },
  {
    id: 'deg_bbacom_y1_acct',
    title: 'Accounting Fundamentals',
    category: 'Finance & Accounting',
    description: 'Understand double-entry bookkeeping, journals, ledgers, trial balance, and financial statement basics.',
    iconName: 'BookOpen',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bbacom_y1_acc1', 'Double-Entry Bookkeeping & Ledgers', 'Master debits, credits, journal entries, and general ledger postings.', 'Double-entry bookkeeping ensures every financial transaction has equal and opposite effects.', 'The bedrock of all financial reporting, tax filing, and corporate audit compliance.', 'Used in corporate accounting departments, auditing firms, and small business bookkeeping.')
    ]
  },
  {
    id: 'deg_bbacom_y1_comm',
    title: 'Business Communication',
    category: 'Communication',
    description: 'Write professional emails, executive summaries, meeting agendas, and formal business letters.',
    iconName: 'FileText',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y1_com1', 'Professional Correspondence & Proposals', 'Master formal business writing, tone, clarity, and persuasive structuring.', 'Clear professional communication avoids ambiguity and drives swift decision making.', 'Vital for client relations, stakeholder alignment, and career advancement.', 'Used across corporate management, client onboarding, and vendor negotiations.')
    ]
  },
  {
    id: 'deg_bbacom_y1_data',
    title: 'Business Data Basics',
    category: 'Data Analytics',
    description: 'Understand qualitative vs quantitative data, descriptive statistics, and data cleaning principles.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y1_dat1', 'Data Hygiene & Descriptive Statistics', 'Learn mean, median, mode, standard deviation, and detecting outliers in business data.', 'Data hygiene involves cleaning raw records to remove duplicates, typos, and missing values.', 'Guarantees that business decisions are based on accurate numerical evidence.', 'Used in market research analysis, sales forecasting, and quality assurance.')
    ]
  },
  {
    id: 'deg_bbacom_y1_py',
    title: 'Python Fundamentals for Business',
    category: 'Programming',
    description: 'Introduction to Python syntax, variables, conditionals, loops, and basic data automation.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y1_py1', 'Python Basics & Automation Scripts', 'Write beginner Python scripts to automate repetitive spreadsheet and file tasks.', 'Python is a readable programming language widely used for business automation and data analysis.', 'Eliminates repetitive manual tasks and scales data processing capability.', 'Used in financial data processing, marketing data pipelines, and administrative automation.')
    ]
  }
];

const BBA_BCOM_YEAR_2: AdditionalSkillModule[] = [
  {
    id: 'deg_bbacom_y2_adv',
    title: 'Advanced Excel',
    category: 'Spreadsheets & Data',
    description: 'Index-Match, dynamic named ranges, array formulas, data validation, and macro automation basics.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bbacom_y2_adv1', 'INDEX-MATCH & Advanced Dynamic Formulas', 'Combine INDEX and MATCH functions for robust multi-directional data lookups.', 'Advanced lookup functions overcome the column-limitation of traditional VLOOKUP.', 'Essential for complex financial models and large multi-table databases.', 'Used in corporate financial modeling, investment banking, and enterprise reporting.')
    ]
  },
  {
    id: 'deg_bbacom_y2_pbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Connect data sources, transform tables in Power Query, build data models, and publish interactive executive dashboards.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bbacom_y2_pbi1', 'Power Query & Executive Dashboards', 'Import data, clean columns, establish relationships, and design KPI-driven visual dashboards.', 'Power BI is Microsoft’s premier business intelligence and data visualization platform.', 'Turns static tables into dynamic visual storytelling tools for leadership.', 'Used in executive boardroom reviews, supply chain tracking, and sales analytics.')
    ]
  },
  {
    id: 'deg_bbacom_y2_sql',
    title: 'SQL Fundamentals',
    category: 'Databases',
    description: 'Relational databases, SELECT queries, WHERE filters, GROUP BY aggregations, and INNER/LEFT JOINS.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y2_sql1', 'Queries & Table Joins', 'Extract specific business insights from enterprise databases using structured query language.', 'SQL allows analysts to query millions of rows stored in relational database management systems.', 'Empowers business professionals to pull custom reports without waiting on IT teams.', 'Used in e-commerce customer analytics, banking transaction logs, and CRM databases.')
    ]
  },
  {
    id: 'deg_bbacom_y2_tally',
    title: 'Tally Prime',
    category: 'Finance & Accounting',
    description: 'Company creation, ledger vouchers, inventory management, GST computation, and financial statement generation.',
    iconName: 'BookOpen',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y2_tal1', 'Vouchers & Statutory Compliance', 'Record financial vouchers, manage stock items, and generate balance sheets in Tally Prime.', 'Tally Prime is industry-standard accounting and ERP software for businesses.', 'Streamlines statutory compliance, invoicing, and auditing workflows.', 'Used by chartered accountants, corporate finance teams, and business enterprises.')
    ]
  },
  {
    id: 'deg_bbacom_y2_gst',
    title: 'GST Fundamentals',
    category: 'Taxation & Compliance',
    description: 'Goods and Services Tax principles, CGST/SGST/IGST, input tax credit (ITC), and return filing workflows.',
    iconName: 'FileText',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y2_gst1', 'GST Taxation & Input Tax Credit', 'Understand tax slabs, place of supply rules, GST invoices, and ITC reconciliation.', 'GST is a unified indirect tax levied on the supply of goods and services.', 'Ensures legal compliance and optimizes business tax liabilities.', 'Used in tax consulting, corporate finance, and business operations.')
    ]
  },
  {
    id: 'deg_bbacom_y2_ai_bus',
    title: 'AI for Business & Machine Learning Basics',
    category: 'AI Literacy',
    description: 'Predictive analytics, customer churn models, recommendation systems, and AI-driven business strategy.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y2_aibus1', 'Predictive Modeling & Business AI', 'Explore how regression and classification algorithms forecast sales and customer behavior.', 'Machine learning algorithms detect hidden patterns in historical business data to predict future trends.', 'Informs proactive business strategy, pricing, and inventory stocking.', 'Used in retail forecasting, churn reduction, and targeted digital marketing.')
    ]
  }
];

const BBA_BCOM_YEAR_3: AdditionalSkillModule[] = [
  {
    id: 'deg_bbacom_y3_analytics',
    title: 'Data Analytics & Financial Data Analysis',
    category: 'Data Analytics',
    description: 'Financial ratio analysis, DCF valuation models, trend analysis, variance investigation, and profitability reporting.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bbacom_y3_an1', 'Financial Modeling & Valuation', 'Build discounted cash flow (DCF) models and evaluate corporate financial health.', 'Financial modeling translates business assumptions into mathematical forecasts of profitability.', 'Critical for investment decisions, corporate budgeting, and startup fundraising.', 'Used in equity research, corporate finance, and venture capital evaluation.')
    ]
  },
  {
    id: 'deg_bbacom_y3_tableau',
    title: 'Tableau',
    category: 'Business Intelligence',
    description: 'Connect datasets, build calculated fields, design interactive geographic maps, and publish executive Tableau stories.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y3_tab1', 'Tableau Visualization & Stories', 'Design visual data stories and interactive dashboards for executive presentations.', 'Tableau is a leading visual analytics platform transforming data into actionable insights.', 'Engages stakeholders with intuitive visual evidence during strategic reviews.', 'Used in marketing agencies, corporate analytics teams, and business intelligence consulting.')
    ]
  },
  {
    id: 'deg_bbacom_y3_mis',
    title: 'MIS and Reporting & Business Intelligence',
    category: 'Management Information',
    description: 'Management Information Systems (MIS) architecture, automated reporting pipelines, and BI strategy.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y3_mis1', 'MIS Frameworks & Automated Reports', 'Design robust Management Information Systems delivering timely operational metrics to managers.', 'MIS aggregates data from multiple operational systems into consolidated executive reports.', 'Enables proactive management oversight and operational efficiency.', 'Used in enterprise resource planning, corporate management, and operations control.')
    ]
  },
  {
    id: 'deg_bbacom_y3_aibus',
    title: 'AI-Assisted Business Analysis',
    category: 'AI Literacy',
    description: 'Use AI copilots for exploratory data analysis, automated charting suggestions, and strategic synthesis.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y3_aib1', 'AI-Driven Strategic Synthesis', 'Leverage AI assistants to cross-examine financial datasets and generate strategic alternatives.', 'AI-assisted analysis accelerates exploratory data review and hypothesis generation.', 'Expands analytical bandwidth for strategic planners and business analysts.', 'Used in management consulting, corporate strategy, and market research.')
    ]
  },
  {
    id: 'deg_bbacom_y3_ops',
    title: 'Data Entry, Operations & Portfolio Prep',
    category: 'Career & Operations',
    description: 'Operational accuracy, workflow optimization, resume crafting, portfolio projects, and interview preparation.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bbacom_y3_op1', 'Operations Excellence & Portfolio Prep', 'Master operational data workflows, build a professional analytics portfolio, and ace interviews.', 'Operational excellence combines precision, speed, and continuous process improvement.', 'Ensures successful transition from academic study to corporate professional roles.', 'Used across all professional employment onboarding and career development.')
    ]
  }
];

const BCA_YEAR_1: AdditionalSkillModule[] = [
  {
    id: 'deg_bca_y1_py',
    title: 'Python Programming',
    category: 'Programming',
    description: 'Python syntax, control flow, functions, error handling, lists, dictionaries, and file handling.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y1_py1', 'Python Fundamentals & Control Flow', 'Master Python syntax, variables, conditional branches, and looping constructs.', 'Python is an interpreted, high-level programming language renowned for its clean syntax and versatility.', 'The standard introductory language for software development, AI, and scripting.', 'Used in backend web development, automation scripts, and machine learning pipelines.')
    ]
  },
  {
    id: 'deg_bca_y1_comp',
    title: 'Computer Fundamentals',
    category: 'Computer Science',
    description: 'Computer architecture, binary arithmetic, operating systems, memory management, and networks.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bca_y1_cmp1', 'Architecture & Operating Systems', 'Understand CPU execution cycles, memory hierarchies, and OS process management.', 'Core computer science fundamentals explaining how hardware and operating systems interact.', 'Crucial for writing efficient, resource-aware software applications.', 'Used in systems administration, software engineering, and DevOps.')
    ]
  },
  {
    id: 'deg_bca_y1_web',
    title: 'HTML, CSS and JavaScript',
    category: 'Web Development',
    description: 'Semantic HTML5, CSS flexbox/grid styling, and JavaScript DOM manipulation and event handling.',
    iconName: 'Globe',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y1_web1', 'Modern Web Frontend Basics', 'Build responsive web pages using HTML5, CSS3 styling, and interactive JavaScript.', 'The foundational triad of technologies powering the World Wide Web client-side experience.', 'Enables building interactive user interfaces and accessible web applications.', 'Used in frontend web development, mobile app interfaces, and SaaS portals.')
    ]
  },
  {
    id: 'deg_bca_y1_git',
    title: 'Git and GitHub',
    category: 'Developer Tools',
    description: 'Version control workflows, commits, branches, merging, pull requests, and remote repository hosting on GitHub.',
    iconName: 'GitBranch',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bca_y1_git1', 'Version Control & Collaboration', 'Master Git commits, branching strategies, conflict resolution, and GitHub collaboration.', 'Git is a distributed version control system tracking code changes across development teams.', 'Essential professional skill for collaborative software engineering.', 'Used in every software development team worldwide.')
    ]
  }
];

const BCA_YEAR_2: AdditionalSkillModule[] = [
  {
    id: 'deg_bca_y2_advpy',
    title: 'Advanced Python',
    category: 'Programming',
    description: 'Object-oriented programming (OOP), decorators, generators, modules, and API integration.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y2_advpy1', 'Object-Oriented Programming in Python', 'Master classes, inheritance, polymorphism, encapsulation, and exception handling.', 'Object-oriented programming structures software around reusable classes and objects.', 'Enables building modular, maintainable, and scalable enterprise applications.', 'Used in backend software architecture, game development, and data engineering.')
    ]
  },
  {
    id: 'deg_bca_y2_sql',
    title: 'SQL and Databases',
    category: 'Databases',
    description: 'Database normalization, indexing, complex JOINs, subqueries, stored procedures, and SQLite/PostgreSQL.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y2_sql1', 'Relational Database Design & Indexing', 'Design normalized database tables, write optimized queries, and manage relational integrity.', 'Relational databases store structured data securely with ACID compliance guarantees.', 'Vital for robust backend web applications and enterprise data storage.', 'Used in SaaS backends, financial databases, and user management systems.')
    ]
  },
  {
    id: 'deg_bca_y2_dsa',
    title: 'Data Structures and Algorithms',
    category: 'Computer Science',
    description: 'Arrays, linked lists, stacks, queues, hash tables, sorting algorithms, and Big-O complexity analysis.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y2_dsa1', 'Algorithms & Big-O Complexity', 'Analyze algorithmic efficiency and implement fundamental data structures in code.', 'Data structures and algorithms provide optimized ways of organizing and processing data.', 'Crucial for writing high-performance software and passing technical interviews.', 'Used across software engineering roles in tech companies globally.')
    ]
  },
  {
    id: 'deg_bca_y2_ml',
    title: 'Machine Learning Fundamentals & AI Tools for Developers',
    category: 'Artificial Intelligence',
    description: 'Scikit-learn basics, regression, classification, model evaluation, and leveraging AI coding assistants.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y2_ml1', 'Supervised Learning & Scikit-Learn', 'Train machine learning models, evaluate accuracy metrics, and deploy AI developer assistants.', 'Machine learning enables software systems to learn from data without explicit hardcoded rules.', 'Empowers developers to build intelligent, predictive software features.', 'Used in recommendation engines, fraud detection, and smart automation.')
    ]
  }
];

const BCA_YEAR_3: AdditionalSkillModule[] = [
  {
    id: 'deg_bca_y3_projects',
    title: 'Machine Learning Projects & Generative AI',
    category: 'Artificial Intelligence',
    description: 'Build end-to-end ML models, integrate LLM APIs, prompt tuning, and generative application development.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y3_proj1', 'Generative AI App Development & LLM APIs', 'Integrate OpenAI / Google Gemini APIs into web applications and build RAG prototypes.', 'Generative AI APIs allow developers to embed advanced reasoning and text generation into software.', 'Defines modern software engineering product capabilities.', 'Used in AI-powered SaaS startups, enterprise chatbots, and intelligent search tools.')
    ]
  },
  {
    id: 'deg_bca_y3_sec',
    title: 'Cybersecurity Fundamentals & Ethical Hacking',
    category: 'Cybersecurity',
    description: 'OWASP Top 10 vulnerabilities, secure coding practices, cryptography basics, and legal authorized penetration testing.',
    iconName: 'ShieldCheck',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y3_sec1', 'Secure Coding & OWASP Top 10', 'Identify and prevent injection flaws, XSS, CSRF, and authentication vulnerabilities in code.', 'Cybersecurity safeguards digital systems, networks, and data from unauthorized cyber threats.', 'Mandatory responsibility for every professional software engineer.', 'Used in enterprise security audits, banking software, and cloud infrastructure.')
    ]
  },
  {
    id: 'deg_bca_y3_cloud',
    title: 'Networking, Linux, Cloud Computing & Testing',
    category: 'Cloud & Infrastructure',
    description: 'TCP/IP, DNS, Linux shell scripting, AWS/GCP cloud deployment basics, and software unit testing.',
    iconName: 'Cloud',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bca_y3_cld1', 'Linux Shell & Cloud Deployment', 'Navigate Linux terminals, write bash scripts, and deploy containerized apps to cloud servers.', 'Cloud computing delivers scalable computing power and storage over the internet.', 'Replaces physical server management with elastic, on-demand infrastructure.', 'Used across modern web deployment, DevOps, and enterprise IT.')
    ]
  }
];

const BA_YEAR_1: AdditionalSkillModule[] = [
  {
    id: 'deg_ba_y1_excel',
    title: 'Excel & Digital Literacy',
    category: 'Digital Literacy',
    description: 'Spreadsheet tables, sorting, filtering, basic charts, and digital information literacy.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_ba_y1_ex1', 'Digital Literacy & Data Tables', 'Organize qualitative survey responses and research tables cleanly in spreadsheets.', 'Digital literacy empowers humanities scholars to manage digital records and data effectively.', 'Crucial for modern social science and humanities research.', 'Used in academic research, policy documentation, and administrative reporting.')
    ]
  },
  {
    id: 'deg_ba_y1_ai',
    title: 'AI Fundamentals & Research Skills',
    category: 'AI Literacy',
    description: 'Generative AI for academic research, digital archives searching, and citation management.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_ba_y1_ai1', 'AI for Humanities Research', 'Use AI research assistants to summarize historical essays and locate digital academic sources.', 'AI tools accelerate literature reviews and help synthesize complex historical perspectives.', 'Enhances research productivity while maintaining source verification standards.', 'Used in historical research, political science analysis, and academic writing.')
    ]
  },
  {
    id: 'deg_ba_y1_comm',
    title: 'English Communication & Professional Writing',
    category: 'Communication',
    description: 'Academic essay structuring, argumentative writing, grammar clarity, and formal presentation skills.',
    iconName: 'FileText',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_ba_y1_com1', 'Academic Argumentation & Writing', 'Craft persuasive academic essays with clear thesis statements and supportive evidence.', 'Articulate writing communicates complex social and philosophical concepts clearly.', 'Essential for academic dissertations, public policy briefs, and journalism.', 'Used in publishing, public relations, think-tanks, and education.')
    ]
  }
];

const BA_YEAR_2: AdditionalSkillModule[] = [
  {
    id: 'deg_ba_y2_stats',
    title: 'Statistics Fundamentals & Data Interpretation',
    category: 'Research Methods',
    description: 'Descriptive statistics, probability distributions, hypothesis testing, and interpreting social survey data.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_ba_y2_st1', 'Quantitative Data Interpretation', 'Analyze survey frequencies, percentages, and demographic distributions accurately.', 'Statistical analysis brings objective empirical rigor to social science research.', 'Allows researchers to substantiate qualitative observations with quantitative evidence.', 'Used in sociology research, polling organizations, and public policy evaluation.')
    ]
  },
  {
    id: 'deg_ba_y2_survey',
    title: 'Survey Design & Research Methodology',
    category: 'Research Methods',
    description: 'Questionnaire design, sampling techniques, qualitative interviews, and ethical human research protocols.',
    iconName: 'BookOpen',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_ba_y2_sur1', 'Questionnaire Design & Sampling', 'Design unbiased survey questionnaires and select representative study samples.', 'Rigorous methodology ensures survey findings are valid and free from leading bias.', 'The foundation of empirical social science and market research.', 'Used in sociological studies, government censuses, and public opinion polling.')
    ]
  },
  {
    id: 'deg_ba_y2_spss',
    title: 'SPSS Fundamentals',
    category: 'Research Software',
    description: 'Data entry, variable coding, cross-tabulations, chi-square tests, and ANOVA in SPSS.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_ba_y2_spss1', 'SPSS Statistical Software Basics', 'Enter survey data, run statistical tests, and interpret output tables in SPSS.', 'SPSS is standard statistical software used across social sciences for quantitative data analysis.', 'Automates complex statistical calculations for research papers.', 'Used in university research labs, psychological studies, and sociological institutes.')
    ]
  }
];

const BA_YEAR_3: AdditionalSkillModule[] = [
  {
    id: 'deg_ba_y3_analysis',
    title: 'Social Science Data Analysis & Qualitative Research',
    category: 'Research Methods',
    description: 'Thematic analysis, coding qualitative interview transcripts, mixed-methods research, and research reporting.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_ba_y3_an1', 'Qualitative Coding & Thematic Analysis', 'Extract recurring themes and insights from transcribed interviews and focus groups.', 'Qualitative analysis uncovers human experiences, motivations, and cultural narratives.', 'Complements statistical data with deep contextual understanding.', 'Used in anthropological research, UX user research, and policy consulting.')
    ]
  },
  {
    id: 'deg_ba_y3_digital',
    title: 'Digital Marketing & Professional Communication',
    category: 'Digital Media',
    description: 'Content strategy, social media analytics, SEO writing, professional portfolios, and career communication.',
    iconName: 'Globe',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_ba_y3_dig1', 'Digital Content Strategy & SEO', 'Optimize digital writing for web search visibility and manage professional online presence.', 'Digital communication bridges humanities insights with digital audience engagement.', 'Vital for careers in media, public relations, and digital content creation.', 'Used in digital media agencies, corporate communications, and publishing.')
    ]
  }
];

const BSC_YEAR_1: AdditionalSkillModule[] = [
  {
    id: 'deg_bsc_y1_excel',
    title: 'Excel & Scientific Data Logging',
    category: 'Spreadsheets',
    description: 'Spreadsheet tables for lab data, significant figures, calibration curves, and basic charting.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bsc_y1_ex1', 'Lab Data Logging & Calibration Curves', 'Record experimental measurements in spreadsheets and plot linear calibration curves.', 'Accurate data logging ensures scientific reproducibility and error tracking.', 'Essential for physics, chemistry, and biology laboratory reports.', 'Used in scientific research labs, quality control, and academic research.')
    ]
  },
  {
    id: 'deg_bsc_y1_ai',
    title: 'AI Fundamentals & Scientific Research Skills',
    category: 'AI Literacy',
    description: 'Using AI to search scientific databases (PubMed, Google Scholar), summarize abstracts, and structure papers.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bsc_y1_ai1', 'AI for Scientific Literature Search', 'Leverage AI tools to search biomedical and physical science literature efficiently.', 'Accelerates literature reviews while maintaining strict requirement for primary source verification.', 'Helps student researchers stay abreast of cutting-edge scientific breakthroughs.', 'Used in university research groups and R&D laboratories.')
    ]
  },
  {
    id: 'deg_bsc_y1_py',
    title: 'Python Basics & Statistics',
    category: 'Programming & Stats',
    description: 'Python syntax for scientific calculations, mean, standard deviation, and basic probability.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bsc_y1_py1', 'Python for Scientific Calculations', 'Write Python scripts to automate arithmetic calculations and statistical summaries of lab data.', 'Python automates repetitive computations and numerical modeling in science.', 'Empowers scientists to process large experimental datasets swiftly.', 'Used in bioinformatics, computational physics, and chemical data processing.')
    ]
  }
];

const BSC_YEAR_2: AdditionalSkillModule[] = [
  {
    id: 'deg_bsc_y2_pydata',
    title: 'Python for Data Analysis (Pandas & NumPy)',
    category: 'Data Science',
    description: 'NumPy arrays, Pandas DataFrames, data cleaning, filtering, and merging scientific datasets.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bsc_y2_pyd1', 'Pandas & NumPy for Science', 'Manipulate multi-dimensional scientific data tables using Pandas and NumPy libraries.', 'Pandas and NumPy are Python’s foundational libraries for high-performance data manipulation.', 'Transforms raw experiment logs into clean, analyzable datasets.', 'Used in computational biology, meteorological analysis, and chemical data analytics.')
    ]
  },
  {
    id: 'deg_bsc_y2_sql',
    title: 'SQL & Data Visualization (Matplotlib / Seaborn)',
    category: 'Databases & Viz',
    description: 'SQL queries for scientific databases and creating publication-quality charts with Matplotlib and Seaborn.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bsc_y2_sql1', 'Scientific Data Visualization', 'Create publication-ready scatter plots, histograms, and regression trendlines in Python.', 'Clear visualization communicates complex scientific trends and experimental outcomes.', 'Essential for scientific publishing and laboratory presentation.', 'Used in research journals, scientific conferences, and R&D presentations.')
    ]
  }
];

const BSC_YEAR_3: AdditionalSkillModule[] = [
  {
    id: 'deg_bsc_y3_ml',
    title: 'Machine Learning Fundamentals & Scientific Data Analysis',
    category: 'Artificial Intelligence',
    description: 'Regression models, clustering, classification, and applying machine learning to scientific research data.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_bsc_y3_ml1', 'Machine Learning for Science', 'Apply supervised and unsupervised machine learning algorithms to complex scientific datasets.', 'Machine learning identifies non-linear relationships and classifications in large scientific data.', 'Revolutionizes modern scientific discovery and predictive modeling.', 'Used in genomics, drug discovery, materials science, and environmental modeling.')
    ]
  },
  {
    id: 'deg_bsc_y3_proj',
    title: 'AI Applications in Science & Capstone Projects',
    category: 'Capstone',
    description: 'End-to-end scientific data project, documentation, reproducible Jupyter notebook, and scientific poster preparation.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('deg_bsc_y3_prj1', 'Scientific AI Capstone Project', 'Execute an end-to-end scientific data analysis project and prepare a professional research poster.', 'Capstone projects synthesize technical data skills with rigorous scientific inquiry.', 'Demonstrates professional competence to graduate admissions and employers.', 'Used in university science portfolios and R&D career applications.')
    ]
  }
];

const MBA_MODULES: AdditionalSkillModule[] = [
  {
    id: 'deg_mba_finmodel',
    title: 'Advanced Excel & Financial Modelling',
    category: 'Finance',
    description: 'Advanced financial statements, DCF models, sensitivity analysis, scenario planning, and corporate valuation.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_mba_fin1', 'Corporate Financial Modeling & Valuation', 'Build dynamic 3-statement financial models and evaluate capital investment decisions.', 'Financial modeling links income statements, balance sheets, and cash flows into an interactive forecast model.', 'The definitive tool for corporate financial strategy, M&A, and executive budgeting.', 'Used in investment banking, corporate strategy, and CFO offices.')
    ]
  },
  {
    id: 'deg_mba_bi',
    title: 'Power BI & Tableau for Management',
    category: 'Business Intelligence',
    description: 'Executive dashboards, KPI scorecards, data modeling, and visual analytics for business leaders.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_mba_bi1', 'Executive Dashboard Architecture', 'Design high-level executive KPI scorecards for C-suite decision making.', 'Management dashboards provide real-time visibility into enterprise financial and operational health.', 'Enables rapid, data-driven leadership decisions.', 'Used in corporate boardrooms, executive retreats, and operations centers.')
    ]
  },
  {
    id: 'deg_mba_analytics',
    title: 'Marketing, HR, Financial & Operations Analytics',
    category: 'Business Analytics',
    description: 'Customer lifetime value (LTV), churn models, employee attrition analytics, supply chain optimization, and SQL for business.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_mba_an1', 'Cross-Functional Business Analytics', 'Apply quantitative analytics to marketing acquisition, HR retention, and supply chain logistics.', 'Business analytics leverages statistical models to optimize departmental performance and ROI.', 'Transforms intuition-based management into evidence-based enterprise strategy.', 'Used in corporate analytics teams, management consulting, and operational leadership.')
    ]
  },
  {
    id: 'deg_mba_mgmt_ai',
    title: 'AI for Management & Business Strategy',
    category: 'AI & Strategy',
    description: 'AI adoption strategies, process automation ROI, organizational change management, and generative AI governance.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 2,
    lessons: [
      createDegreeLesson('deg_mba_ai1', 'AI Strategy & Enterprise Governance', 'Formulate AI adoption roadmaps and manage organizational transformation responsibly.', 'Strategic AI management aligns emerging technological capabilities with enterprise business goals.', 'Ensures competitive advantage while mitigating ethical, legal, and operational risks.', 'Used in executive leadership, management consulting, and digital transformation teams.')
    ]
  }
];

export const DEGREE_CATALOG: DegreeCourseCatalog[] = [
  {
    degree: 'bba',
    degreeLabel: 'BBA (Bachelor of Business Administration)',
    years: [
      { yearLabel: 'Year 1: Foundations', modules: BBA_BCOM_YEAR_1 },
      { yearLabel: 'Year 2: Core Tools & Analysis', modules: BBA_BCOM_YEAR_2 },
      { yearLabel: 'Year 3: Strategy & Analytics', modules: BBA_BCOM_YEAR_3 }
    ]
  },
  {
    degree: 'bcom',
    degreeLabel: 'B.Com (Bachelor of Commerce)',
    years: [
      { yearLabel: 'Year 1: Foundations', modules: BBA_BCOM_YEAR_1 },
      { yearLabel: 'Year 2: Core Tools & Analysis', modules: BBA_BCOM_YEAR_2 },
      { yearLabel: 'Year 3: Strategy & Analytics', modules: BBA_BCOM_YEAR_3 }
    ]
  },
  {
    degree: 'bca',
    degreeLabel: 'BCA (Bachelor of Computer Applications)',
    years: [
      { yearLabel: 'Year 1: Programming & Web', modules: BCA_YEAR_1 },
      { yearLabel: 'Year 2: Algorithms & Databases', modules: BCA_YEAR_2 },
      { yearLabel: 'Year 3: ML, Cloud & Security', modules: BCA_YEAR_3 }
    ]
  },
  {
    degree: 'ba',
    degreeLabel: 'BA (Bachelor of Arts)',
    years: [
      { yearLabel: 'Year 1: Communication & Research', modules: BA_YEAR_1 },
      { yearLabel: 'Year 2: Statistics & Methodology', modules: BA_YEAR_2 },
      { yearLabel: 'Year 3: Advanced Analysis & Reporting', modules: BA_YEAR_3 }
    ]
  },
  {
    degree: 'bsc',
    degreeLabel: 'B.Sc (Bachelor of Science)',
    years: [
      { yearLabel: 'Year 1: Scientific Computing & Stats', modules: BSC_YEAR_1 },
      { yearLabel: 'Year 2: Python Data & Visualization', modules: BSC_YEAR_2 },
      { yearLabel: 'Year 3: Machine Learning & Science Projects', modules: BSC_YEAR_3 }
    ]
  },
  {
    degree: 'mba',
    degreeLabel: 'MBA (Master of Business Administration - Postgraduate)',
    years: [
      {
        yearLabel: 'Postgraduate Professional Path',
        specializations: ['Finance', 'Marketing', 'HR', 'Operations', 'Business Analytics'],
        modules: MBA_MODULES
      }
    ]
  }
];

export function getDegreeCatalog(): DegreeCourseCatalog[] {
  return DEGREE_CATALOG;
}
