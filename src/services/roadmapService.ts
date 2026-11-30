import { PersonalizedRoadmap, RoadmapPhase, RoadmapMilestone, StudentProfile, AssessmentResult } from '../types';

export interface CareerJobPathwayConfig {
  category: string;
  jobRole: string;
  description: string;
  stages: Array<{
    stageNumber: number;
    title: string;
    summary: string;
    whyRecommended: string;
    milestones: Array<{
      title: string;
      level: 'Beginner' | 'Intermediate' | 'Advanced';
      duration: string;
      description: string;
      whyRecommended: string;
      skillsAcquired: string[];
      tools: string[];
      practicalExercise: string;
      miniProject: string;
      expectedOutcome: string;
      nextConnectedSkill: string;
      reflectionPrompt: string;
    }>;
  }>;
}

const CAREER_PATHWAYS: Record<string, CareerJobPathwayConfig> = {
  'front-end developer': {
    category: 'IT & Software',
    jobRole: 'Front-End Developer',
    description: 'Build responsive, accessible, high-performance web user interfaces using modern JavaScript frameworks and UI tools.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Intermediate Foundations',
        summary: 'Digital literacy, computer systems, basic logic, and programming fundamentals.',
        whyRecommended: 'Building strong foundational logic and computer literacy ensures smooth transition into professional web engineering.',
        milestones: [
          {
            title: 'Computer Fundamentals & Web Basics',
            level: 'Beginner',
            duration: 'Week 1 - 2',
            description: 'Understand how the internet works, HTTP protocols, browsers, DOM structure, and development environment setup (VS Code, Git).',
            whyRecommended: 'Essential baseline knowledge for every web developer before writing code.',
            skillsAcquired: ['Computer Literacy', 'VS Code Setup', 'Browser DevTools'],
            tools: ['VS Code', 'Git', 'Chrome DevTools'],
            practicalExercise: 'Inspect 3 major websites using DevTools and examine their HTML structure.',
            miniProject: 'Setup local developer workspace and publish a personal portfolio landing page outline.',
            expectedOutcome: 'Proficiency in configuring development environments and debugging HTML.',
            nextConnectedSkill: 'HTML5 & CSS3 Styling',
            reflectionPrompt: 'How does inspecting element structure help you understand how web pages are built?'
          },
          {
            title: 'HTML5, CSS3 & Responsive Design',
            level: 'Beginner',
            duration: 'Week 3 - 4',
            description: 'Semantic markup, CSS Flexbox, Grid, media queries, and mobile-first responsive design principles.',
            whyRecommended: 'Enables creation of visually stunning, accessible layouts across mobile, tablet, and desktop screens.',
            skillsAcquired: ['Semantic HTML', 'CSS Flexbox & Grid', 'Responsive Layouts'],
            tools: ['HTML5', 'CSS3', 'Tailwind CSS'],
            practicalExercise: 'Build a responsive multi-column landing page using Flexbox and CSS Grid.',
            miniProject: 'Fully responsive product landing page with mobile hamburger menu.',
            expectedOutcome: 'Ability to translate UI designs into clean, responsive HTML/CSS code.',
            nextConnectedSkill: 'JavaScript ES6 Programming',
            reflectionPrompt: 'Why is mobile-first design crucial in modern web development?'
          }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Degree Year 1',
        summary: 'Core programming, JavaScript fundamentals, and DOM manipulation.',
        whyRecommended: 'JavaScript powers all interactive browser behavior and modern web applications.',
        milestones: [
          {
            title: 'JavaScript ES6+ & DOM Manipulation',
            level: 'Beginner',
            duration: 'Semester 1 - 2',
            description: 'Variables, arrow functions, array methods, asynchronous JavaScript (Promises/Async-Await), and DOM event handling.',
            whyRecommended: 'Core programming logic required for building dynamic user interfaces.',
            skillsAcquired: ['JavaScript ES6+', 'Event Handling', 'Async / Await'],
            tools: ['JavaScript', 'Node.js', 'Browser Console'],
            practicalExercise: 'Build an interactive calculator and a dynamic todo list app.',
            miniProject: 'Interactive Task Manager app with local storage persistence.',
            expectedOutcome: 'Mastery of core JavaScript programming concepts and DOM interaction.',
            nextConnectedSkill: 'Git & Version Control Workflows',
            reflectionPrompt: 'How do asynchronous operations improve user experience on web applications?'
          },
          {
            title: 'Git, GitHub & Version Control',
            level: 'Intermediate',
            duration: 'Semester 2',
            description: 'Branching, committing, pull requests, resolving merge conflicts, and open-source collaboration.',
            whyRecommended: 'Industry standard for code collaboration, tracking changes, and deployment.',
            skillsAcquired: ['Git CLI', 'GitHub Workflows', 'Branching & Merging'],
            tools: ['Git', 'GitHub', 'GitHub Pages'],
            practicalExercise: 'Collaborate on a mock repository with branching and pull request reviews.',
            miniProject: 'Deploy 2 static web apps to GitHub Pages with clean README documentation.',
            expectedOutcome: 'Professional version control workflow competency.',
            nextConnectedSkill: 'React.js Component Architecture',
            reflectionPrompt: 'Why is clear commit messaging important when working in engineering teams?'
          }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Degree Year 2',
        summary: 'Advanced front-end frameworks, state management, and API integration.',
        whyRecommended: 'React is the most demanded front-end framework across global technology companies.',
        milestones: [
          {
            title: 'React.js Fundamentals & Hooks',
            level: 'Intermediate',
            duration: 'Semester 3 - 4',
            description: 'JSX, components, props, useState, useEffect, custom hooks, and component composition.',
            whyRecommended: 'Modern component-based architecture for scalable web applications.',
            skillsAcquired: ['React.js', 'Hooks (useState/useEffect)', 'Component Architecture'],
            tools: ['React', 'Vite', 'NPM'],
            practicalExercise: 'Build a weather dashboard fetching live weather data from a public REST API.',
            miniProject: 'Movie Search & Bookmark web app using React and external API endpoints.',
            expectedOutcome: 'Ability to architect single-page applications in React.',
            nextConnectedSkill: 'REST APIs & State Management',
            reflectionPrompt: 'How do React hooks simplify state management compared to vanilla JavaScript?'
          },
          {
            title: 'API Integration & Tailwind CSS Styling',
            level: 'Intermediate',
            duration: 'Semester 4',
            description: 'Fetching REST APIs, error handling, loading states, and utility-first CSS styling.',
            whyRecommended: 'Connecting front-end applications to back-end services and building polished UIs rapidly.',
            skillsAcquired: ['REST API Consumption', 'Tailwind CSS', 'Error Boundaries'],
            tools: ['Tailwind CSS', 'Axios', 'Postman'],
            practicalExercise: 'Style a dashboard with Tailwind CSS and handle API error states gracefully.',
            miniProject: 'E-commerce product catalog with category filters, sorting, and cart state.',
            expectedOutcome: 'Production-ready UI design and backend communication skills.',
            nextConnectedSkill: 'TypeScript & Testing',
            reflectionPrompt: 'What strategies ensure a web app remains responsive and fast during slow network requests?'
          }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Degree Year 3',
        summary: 'TypeScript, performance optimization, automated testing, and AI-assisted coding tools.',
        whyRecommended: 'Type safety and AI coding literacy elevate code maintainability and developer productivity.',
        milestones: [
          {
            title: 'TypeScript & Frontend Testing',
            level: 'Advanced',
            duration: 'Semester 5 - 6',
            description: 'Static typing, interfaces, generics, component testing with Jest/React Testing Library.',
            whyRecommended: 'Prevents runtime bugs and ensures robust enterprise-grade codebases.',
            skillsAcquired: ['TypeScript', 'Static Typing', 'Component Unit Testing'],
            tools: ['TypeScript', 'Jest', 'React Testing Library'],
            practicalExercise: 'Migrate a JavaScript React app to strict TypeScript with zero compilation errors.',
            miniProject: 'Type-safe dashboard with unit tests covering core utility functions and components.',
            expectedOutcome: 'Confidence in writing bug-free, type-safe frontend code.',
            nextConnectedSkill: 'Portfolio & Interview Readiness',
            reflectionPrompt: 'How does static typing save debugging time in large software teams?'
          },
          {
            title: 'AI Productivity & Prompt Engineering for Devs',
            level: 'Advanced',
            duration: 'Semester 6',
            description: 'Using AI coding assistants responsibly for boilerplate generation, code refactoring, and debugging.',
            whyRecommended: 'Boosts development velocity while maintaining strict code quality standards.',
            skillsAcquired: ['AI Code Assistants', 'Prompt Engineering', 'Code Review & Refactoring'],
            tools: ['Gemini API', 'GitHub Copilot', 'AI Code Reviewers'],
            practicalExercise: 'Refactor legacy callback spaghetti code into clean async/await code using AI assistance.',
            miniProject: 'AI-powered code helper widget integrated into a React web application.',
            expectedOutcome: 'Mastery of AI-augmented software engineering workflows.',
            nextConnectedSkill: 'Career Portfolio & Deployment',
            reflectionPrompt: 'Why must human developers carefully review all AI-generated code before production deployment?'
          }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 5: Career Readiness & Placement',
        summary: 'Portfolio creation, resume tailoring, technical interview practice, and GitHub profiling.',
        whyRecommended: 'Landing your first engineering role requires a verified portfolio and strong interview communication.',
        milestones: [
          {
            title: 'GitHub Portfolio & Resume Optimization',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'Building a standout developer portfolio site, cleaning up GitHub README files, and highlighting projects.',
            whyRecommended: 'Recruiters evaluate your practical coding capability primarily through your GitHub profile.',
            skillsAcquired: ['Portfolio Deployment', 'Technical Resume Writing', 'Open Source Contribution'],
            tools: ['GitHub', 'Vercel', 'LinkedIn'],
            practicalExercise: 'Deploy your best 3 React projects to Vercel with custom README case studies.',
            miniProject: 'Professional Dev Portfolio website with live project previews and contact form.',
            expectedOutcome: 'Job-ready portfolio and recruiter-optimized resume.',
            nextConnectedSkill: 'Technical Interviews & System Design',
            reflectionPrompt: 'What makes a project README immediately compelling to a technical recruiter?'
          },
          {
            title: 'Frontend Technical Interview & Mock Practice',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'JavaScript core questions, React lifecycle/hooks interview drills, and live coding practice.',
            whyRecommended: 'Preparation for front-end technical screening rounds and live coding tests.',
            skillsAcquired: ['Live Coding', 'JavaScript/React Interview Prep', 'Behavioral STAR Method'],
            tools: ['LeetCode', 'Frontend Mentor', 'Mock Interviews'],
            practicalExercise: 'Complete 20 frontend interview coding challenges and participate in a mock tech interview.',
            miniProject: 'Comprehensive interview preparation cheat sheet and mock interview scorecard.',
            expectedOutcome: 'High confidence and structured problem-solving skills for technical interviews.',
            nextConnectedSkill: 'Job Placement',
            reflectionPrompt: 'How do you communicate your thought process clearly when stuck on a coding problem during an interview?'
          }
        ]
      }
    ]
  },
  'data analyst': {
    category: 'Data & Analytics',
    jobRole: 'Data Analyst',
    description: 'Collect, clean, model, and visualize business data to drive informed strategic decision-making.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Intermediate Foundations',
        summary: 'Digital literacy, spreadsheet fundamentals, math logic, and data awareness.',
        whyRecommended: 'Excel and foundational data literacy are the universal bedrock of all analytics careers.',
        milestones: [
          {
            title: 'Advanced Excel & Data Cleaning',
            level: 'Beginner',
            duration: 'Week 1 - 4',
            description: 'VLOOKUP, XLOOKUP, INDEX/MATCH, PivotTables, conditional formatting, text-to-columns, and data cleaning.',
            whyRecommended: 'Excel is used across every company worldwide for quick business analysis and data validation.',
            skillsAcquired: ['Advanced Excel Formulas', 'PivotTables', 'Data Cleaning'],
            tools: ['Microsoft Excel', 'Google Sheets'],
            practicalExercise: 'Clean a messy dataset of 5,000 customer orders and build a summary PivotTable.',
            miniProject: 'Automated monthly sales performance tracker with dynamic charts.',
            expectedOutcome: 'Professional spreadsheet proficiency for business data wrangling.',
            nextConnectedSkill: 'SQL Database Fundamentals',
            reflectionPrompt: 'Why is cleaning raw data often considered 80% of an analyst work?'
          }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Degree Year 1',
        summary: 'SQL database querying, relational schemas, and data extraction.',
        whyRecommended: 'SQL allows analysts to query massive enterprise databases directly.',
        milestones: [
          {
            title: 'SQL for Data Analysis',
            level: 'Beginner',
            duration: 'Semester 1 - 2',
            description: 'SELECT statements, WHERE filters, GROUP BY, HAVING, JOINs (INNER, LEFT, RIGHT), and subqueries.',
            whyRecommended: 'Core requirement for pulling data from relational databases in any job interview.',
            skillsAcquired: ['SQL Queries', 'Table Joins', 'Aggregations'],
            tools: ['PostgreSQL', 'MySQL', 'DBeaver'],
            practicalExercise: 'Write 25 SQL queries answering complex business questions from an e-commerce database.',
            miniProject: 'E-commerce sales database analysis reporting top-selling products and customer retention.',
            expectedOutcome: 'Ability to extract and aggregate data efficiently using SQL.',
            nextConnectedSkill: 'Power BI / Tableau Visualization',
            reflectionPrompt: 'How do table joins differ when handling missing records?'
          }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Degree Year 2',
        summary: 'Data visualization, dashboarding, and business storytelling with Power BI or Tableau.',
        whyRecommended: 'Dashboards turn raw numbers into actionable visual insights for executive leadership.',
        milestones: [
          {
            title: 'Power BI & Executive Dashboarding',
            level: 'Intermediate',
            duration: 'Semester 3 - 4',
            description: 'Power Query data transformation, data modeling relationships, DAX measures, and interactive dashboards.',
            whyRecommended: 'Industry standard for enterprise reporting and business intelligence.',
            skillsAcquired: ['Power BI', 'DAX Measures', 'Data Visualization'],
            tools: ['Power BI Desktop', 'Power Query'],
            practicalExercise: 'Import CSV data, establish relationships, create 3 DAX measures, and design a KPI dashboard.',
            miniProject: 'Executive Finance & Sales Performance Dashboard with slicers and drill-throughs.',
            expectedOutcome: 'Ability to design production-grade interactive business dashboards.',
            nextConnectedSkill: 'Python for Data Analysis',
            reflectionPrompt: 'What makes a dashboard intuitive and useful for non-technical stakeholders?'
          }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Degree Year 3',
        summary: 'Python programming for data analytics, Pandas, statistics, and AI-assisted analysis.',
        whyRecommended: 'Python automates complex data pipelines and statistical modeling.',
        milestones: [
          {
            title: 'Python, Pandas & Statistics for Analytics',
            level: 'Advanced',
            duration: 'Semester 5 - 6',
            description: 'Python fundamentals, Pandas dataframe manipulation, NumPy, Seaborn visualization, and hypothesis testing.',
            whyRecommended: 'Enables advanced data analysis, statistical validation, and automation.',
            skillsAcquired: ['Python', 'Pandas & NumPy', 'Data Visualization (Seaborn)', 'Statistics'],
            tools: ['Python', 'Jupyter Notebook', 'Pandas'],
            practicalExercise: 'Perform exploratory data analysis (EDA) on a customer churn dataset using Pandas.',
            miniProject: 'Customer Churn Prediction & Factor Analysis report using Python Jupyter notebooks.',
            expectedOutcome: 'Proficiency in programmatic data analysis and statistical reasoning.',
            nextConnectedSkill: 'Portfolio & Case Studies',
            reflectionPrompt: 'How does programmatic analysis in Python compare to spreadsheet calculations?'
          }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 5: Career Readiness & Placement',
        summary: 'Portfolio case studies, business case interview preparation, and resume optimization.',
        whyRecommended: 'Data analyst interviews test both SQL/Python technical skills and business problem-solving.',
        milestones: [
          {
            title: 'Analytics Portfolio & Case Study Presentation',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'Documenting data projects on GitHub/Medium, framing business problem statements, and presenting insights.',
            whyRecommended: 'Proves your ability to translate data into business value.',
            skillsAcquired: ['Data Storytelling', 'Case Study Writing', 'Portfolio Presentation'],
            tools: ['GitHub', 'Medium', 'PowerPoint'],
            practicalExercise: 'Create a 5-slide executive presentation explaining a data analysis project and its ROI.',
            miniProject: 'End-to-end data portfolio featuring 3 distinct business analysis projects.',
            expectedOutcome: 'Compelling data portfolio ready for recruiter review.',
            nextConnectedSkill: 'Job Placement',
            reflectionPrompt: 'How do you structure a data presentation for a non-technical CEO?'
          }
        ]
      }
    ]
  },
  'accountant': {
    category: 'Accounting & Finance',
    jobRole: 'Accountant',
    description: 'Manage financial records, ledger reconciliation, accounts payable/receivable, payroll, and GST/tax compliance.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Intermediate Foundations',
        summary: 'Bookkeeping fundamentals, golden rules of accounting, and spreadsheet essentials.',
        whyRecommended: 'Understanding double-entry bookkeeping is mandatory for all accounting and finance roles.',
        milestones: [
          {
            title: 'Double-Entry Bookkeeping & Ledger Maintenance',
            level: 'Beginner',
            duration: 'Week 1 - 4',
            description: 'Golden rules of accounting, journal entries, ledger postings, trial balance, and financial statement structure.',
            whyRecommended: 'Foundation of recording and verifying business financial transactions accurately.',
            skillsAcquired: ['Double-Entry Accounting', 'Journal & Ledger', 'Trial Balance'],
            tools: ['Microsoft Excel', 'Ledger Books'],
            practicalExercise: 'Record 50 complex business transactions into journal entries and post to ledger accounts.',
            miniProject: 'Manual accounting cycle for a retail shop leading to trial balance.',
            expectedOutcome: 'Flawless execution of bookkeeping and ledger reconciliation.',
            nextConnectedSkill: 'Computerized Accounting & TallyPrime',
            reflectionPrompt: 'Why must total debits always equal total credits in a trial balance?'
          }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Degree Year 1',
        summary: 'Computerized accounting software, TallyPrime, and inventory management.',
        whyRecommended: 'Modern businesses manage accounts digitally using software like TallyPrime and Zoho Books.',
        milestones: [
          {
            title: 'TallyPrime & Computerized Accounting',
            level: 'Beginner',
            duration: 'Semester 1 - 2',
            description: 'Company creation, voucher entry (payment, receipt, contra, journal), inventory masters, and financial reports.',
            whyRecommended: 'Most Indian and global SMBs require proficiency in Tally or Zoho Books.',
            skillsAcquired: ['TallyPrime', 'Voucher Entry', 'Inventory Valuation'],
            tools: ['TallyPrime', 'Zoho Books'],
            practicalExercise: 'Setup company accounts in TallyPrime and process 100 sample business vouchers.',
            miniProject: 'Complete computerized accounting system for a trading enterprise with stock summaries.',
            expectedOutcome: 'Job-ready proficiency in computerized accounting software.',
            nextConnectedSkill: 'GST, TDS & Taxation Compliance',
            reflectionPrompt: 'How does computerized accounting reduce calculation errors compared to manual ledgers?'
          }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Degree Year 2',
        summary: 'Taxation, GST compliance, TDS deductions, and bank reconciliation.',
        whyRecommended: 'Ensuring tax compliance protects businesses from legal penalties and audits.',
        milestones: [
          {
            title: 'GST, TDS & Bank Reconciliation',
            level: 'Intermediate',
            duration: 'Semester 3 - 4',
            description: 'CGST, SGST, IGST calculations, Input Tax Credit (ITC), TDS filing basics, and bank reconciliation statements (BRS).',
            whyRecommended: 'Tax compliance is a core daily responsibility for corporate accountants.',
            skillsAcquired: ['GST Filing & ITC', 'TDS Calculations', 'Bank Reconciliation'],
            tools: ['GST Portal Simulator', 'Excel BRS Sheets'],
            practicalExercise: 'Prepare a Bank Reconciliation Statement matching cash book and pass book balances.',
            miniProject: 'Simulated GST calculation and tax invoice reconciliation workbook.',
            expectedOutcome: 'Ability to manage tax calculations and bank reconciliations independently.',
            nextConnectedSkill: 'Financial Statements & Auditing Support',
            reflectionPrompt: 'Why is regular bank reconciliation essential for spotting discrepancies or fraud?'
          }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Degree Year 3',
        summary: 'Financial statements finalization, auditing support, and AI-assisted accounting workflows.',
        whyRecommended: 'Preparing Balance Sheets and P&L statements requires understanding corporate accounting standards.',
        milestones: [
          {
            title: 'Financial Statements Finalization & Audit Prep',
            level: 'Advanced',
            duration: 'Semester 5 - 6',
            description: 'Preparing Profit & Loss accounts, Balance Sheets, depreciation schedules, and supporting audit documentation.',
            whyRecommended: 'Required for annual financial closing and interacting with statutory auditors.',
            skillsAcquired: ['Balance Sheet Finalization', 'Depreciation Accounting', 'Audit Working Papers'],
            tools: ['Excel Financial Models', 'Tally Reports'],
            practicalExercise: 'Prepare final accounts from an unadjusted trial balance with 10 adjustment entries.',
            miniProject: 'End-of-year corporate financial closing package for a manufacturing firm.',
            expectedOutcome: 'Advanced competence in financial statement preparation and audit readiness.',
            nextConnectedSkill: 'Resume & Accounting Interview Prep',
            reflectionPrompt: 'How do accrual adjustments affect reported profit in the P&L statement?'
          }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 5: Career Readiness & Placement',
        summary: 'Accounting resume optimization, practical interview drills, and bookkeeping test preparation.',
        whyRecommended: 'Accounting interviews test practical ledger entries, GST knowledge, and Excel skills.',
        milestones: [
          {
            title: 'Accounting Resume & Practical Interview Drill',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'Tailoring resume for accountant/accounts executive roles, mastering interview questions on GST and Tally.',
            whyRecommended: 'Secures junior accountant and accounts executive positions.',
            skillsAcquired: ['Accounting Interview Prep', 'Resume Writing', 'Professional Etiquette'],
            tools: ['LinkedIn', 'Resume Builder'],
            practicalExercise: 'Solve 15 practical accounting scenario interview questions.',
            miniProject: 'Professional accounting resume and technical competency portfolio.',
            expectedOutcome: 'Job placement readiness in corporate accounting teams.',
            nextConnectedSkill: 'Job Placement',
            reflectionPrompt: 'How would you explain a complex journal adjustment to a non-finance manager?'
          }
        ]
      }
    ]
  },
  'business analyst': {
    category: 'Business & Management',
    jobRole: 'Business Analyst',
    description: 'Bridge business problems and technology solutions by gathering requirements, analyzing processes, and defining KPIs.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Intermediate Foundations',
        summary: 'Business communication, process documentation, spreadsheets, and foundational logic.',
        whyRecommended: 'Clear written and verbal communication is essential for requirements gathering.',
        milestones: [
          {
            title: 'Business Communication & Process Mapping',
            level: 'Beginner',
            duration: 'Week 1 - 4',
            description: 'Flowcharting workflows, writing clear business requirement documents (BRD), and stakeholder communication.',
            whyRecommended: 'Enables structured understanding of how business operations function.',
            skillsAcquired: ['Process Flowcharts', 'BRD Writing', 'Stakeholder Communication'],
            tools: ['Lucidchart', 'Visio', 'Google Docs'],
            practicalExercise: 'Map out the customer onboarding workflow for an online education platform using a flowchart.',
            miniProject: 'Comprehensive Process Improvement Proposal for a retail store checkout workflow.',
            expectedOutcome: 'Proficiency in mapping business processes and documenting requirements.',
            nextConnectedSkill: 'SQL & Data-Driven Decision Making',
            reflectionPrompt: 'Why is visual process mapping often clearer than long textual descriptions?'
          }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Degree Year 1',
        summary: 'SQL querying, data analysis, and business metric tracking.',
        whyRecommended: 'Business decisions must be backed by quantitative data analysis.',
        milestones: [
          {
            title: 'SQL & Business Metric Analysis',
            level: 'Beginner',
            duration: 'Semester 1 - 2',
            description: 'Querying customer databases, tracking conversion rates, retention curves, and churn metrics.',
            whyRecommended: 'Allows business analysts to query operational databases without waiting for IT teams.',
            skillsAcquired: ['SQL Analytics', 'KPI Tracking', 'Conversion Funnels'],
            tools: ['PostgreSQL', 'Excel'],
            practicalExercise: 'Calculate user drop-off rates across a SaaS signup funnel using SQL.',
            miniProject: 'Subscription SaaS Business Health Analysis report with actionable recommendations.',
            expectedOutcome: 'Ability to answer ad-hoc business questions using SQL queries.',
            nextConnectedSkill: 'Power BI Dashboarding & Requirements',
            reflectionPrompt: 'What is the difference between a vanity metric and an actionable business KPI?'
          }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Degree Year 2',
        summary: 'Agile methodologies, user stories, backlog grooming, and Power BI visualization.',
        whyRecommended: 'Business analysts work closely with product and engineering teams in Agile sprints.',
        milestones: [
          {
            title: 'Agile, Scrum & User Story Writing',
            level: 'Intermediate',
            duration: 'Semester 3 - 4',
            description: 'Writing user stories (As a... I want to... So that...), acceptance criteria, sprint planning, and Jira usage.',
            whyRecommended: 'Standard project management framework used across modern tech and corporate teams.',
            skillsAcquired: ['Agile / Scrum', 'User Stories', 'Acceptance Criteria', 'Jira'],
            tools: ['Jira', 'Confluence', 'Trello'],
            practicalExercise: 'Write 10 detailed user stories with acceptance criteria for a mobile banking app feature.',
            miniProject: 'Product Backlog and Sprint Planning artifact for a new e-commerce checkout feature.',
            expectedOutcome: 'Seamless collaboration with engineering and product teams.',
            nextConnectedSkill: 'Cost-Benefit Analysis & Business Modeling',
            reflectionPrompt: 'Why are clear acceptance criteria critical before developers begin coding?'
          }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Degree Year 3',
        summary: 'Financial modeling, ROI analysis, risk assessment, and AI business tool integration.',
        whyRecommended: 'Evaluating project feasibility requires financial and strategic evaluation.',
        milestones: [
          {
            title: 'ROI, Financial Modeling & AI Workflows',
            level: 'Advanced',
            duration: 'Semester 5 - 6',
            description: 'Cost-benefit analysis, Net Present Value (NPV), ROI calculations, and AI-assisted market research.',
            whyRecommended: 'Justifies technology and operational investments to executive leadership.',
            skillsAcquired: ['Financial Modeling', 'ROI / NPV', 'AI Research Tools'],
            tools: ['Excel Financial Models', 'Gemini AI'],
            practicalExercise: 'Build a 3-year financial projection model for launching a new product line.',
            miniProject: 'Strategic Business Case and Feasibility Study for an enterprise software upgrade.',
            expectedOutcome: 'Ability to present financially sound business cases to stakeholders.',
            nextConnectedSkill: 'Portfolio & Interview Preparation',
            reflectionPrompt: 'How do you account for market risk and uncertainty in financial projections?'
          }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 5: Career Readiness & Placement',
        summary: 'Business analyst case interview prep, portfolio case studies, and resume polish.',
        whyRecommended: 'BA interviews feature situational case studies and estimation questions.',
        milestones: [
          {
            title: 'BA Case Interviews & Portfolio Presentation',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'Mastering case interview frameworks, requirement elicitation roleplay, and portfolio case studies.',
            whyRecommended: 'Secures business analyst and management trainee positions.',
            skillsAcquired: ['Case Interviews', 'Requirements Roleplay', 'Portfolio Storytelling'],
            tools: ['LinkedIn', 'PowerPoint'],
            practicalExercise: 'Solve 5 business case interview problems (e.g., "Why did ride-sharing revenue drop 15%?").',
            miniProject: 'Professional BA Portfolio featuring requirement documents and process models.',
            expectedOutcome: 'Interview readiness for corporate BA roles.',
            nextConnectedSkill: 'Job Placement',
            reflectionPrompt: 'What is your structured approach when given an ambiguous business problem in an interview?'
          }
        ]
      }
    ]
  },
  'content writer': {
    category: 'Content & Creative',
    jobRole: 'Content Writer',
    description: 'Craft engaging blog posts, website copy, articles, and educational content optimized for readers and search engines (SEO).',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Intermediate Foundations',
        summary: 'Grammar, digital literacy, basic copywriting principles, and audience understanding.',
        whyRecommended: 'Clear, engaging writing starts with flawless grammar and audience empathy.',
        milestones: [
          {
            title: 'Foundational Copywriting & Grammar',
            level: 'Beginner',
            duration: 'Week 1 - 4',
            description: 'Active vs passive voice, headline formulas, readability principles, and reader engagement hooks.',
            whyRecommended: 'Fundamental skills for capturing reader attention on digital platforms.',
            skillsAcquired: ['Copywriting Hooks', 'Grammar & Tone', 'Readability'],
            tools: ['Grammarly', 'Google Docs', 'Hemingway Editor'],
            practicalExercise: 'Rewrite 5 boring paragraphs into engaging, punchy social media hooks and intros.',
            miniProject: 'Compelling 800-word blog post on a student productivity topic.',
            expectedOutcome: 'Ability to write clear, engaging, and grammatically pristine prose.',
            nextConnectedSkill: 'SEO & Keyword Research',
            reflectionPrompt: 'Why is the headline of an article responsible for 80% of its readership success?'
          }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Degree Year 1',
        summary: 'SEO keyword research, search intent, on-page optimization, and content structuring.',
        whyRecommended: 'SEO ensures written content ranks on Google search engine result pages.',
        milestones: [
          {
            title: 'SEO Writing & Keyword Research',
            level: 'Beginner',
            duration: 'Semester 1 - 2',
            description: 'Finding primary and secondary keywords, search intent (informational, transactional), meta tags, and headings.',
            whyRecommended: 'Drives organic website traffic without paid advertising.',
            skillsAcquired: ['SEO Best Practices', 'Keyword Placement', 'Meta Tags & Headings'],
            tools: ['Google Keyword Planner', 'Ubersuggest', 'WordPress'],
            practicalExercise: 'Perform keyword research for a target topic and outline an SEO-optimized article.',
            miniProject: 'Fully optimized 1,200-word SEO blog post ranking for target educational keywords.',
            expectedOutcome: 'Proficiency in writing content that ranks on search engines.',
            nextConnectedSkill: 'AI-Assisted Research & Content Editing',
            reflectionPrompt: 'How does matching search intent improve reader satisfaction and bounce rates?'
          }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Degree Year 2',
        summary: 'AI writing tools, prompt engineering for content creators, and content calendars.',
        whyRecommended: 'Modern content writers leverage AI tools to brainstorm outlines and accelerate research.',
        milestones: [
          {
            title: 'AI Prompt Engineering & Content Workflows',
            level: 'Intermediate',
            duration: 'Semester 3 - 4',
            description: 'Using AI for research summaries, outlining, voice matching, fact-checking, and editorial planning.',
            whyRecommended: 'Multiplies content output while maintaining human editorial quality.',
            skillsAcquired: ['AI Content Research', 'Editorial Calendars', 'Brand Voice Prompting'],
            tools: ['Gemini AI', 'Notion', 'Trello'],
            practicalExercise: 'Build a 30-day content calendar and outline 8 articles using AI research prompts.',
            miniProject: 'Comprehensive Content Strategy and Editorial Calendar for an online brand.',
            expectedOutcome: 'Mastery of AI-augmented content creation and editorial planning.',
            nextConnectedSkill: 'Email Marketing & Conversion Copy',
            reflectionPrompt: 'Why is human editing and fact-checking mandatory even when using advanced AI writing tools?'
          }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Degree Year 3',
        summary: 'Content marketing strategy, B2B writing, case studies, and conversion copywriting.',
        whyRecommended: 'B2B and conversion copywriting command much higher freelance and employment rates.',
        milestones: [
          {
            title: 'Conversion Copywriting & B2B Content',
            level: 'Advanced',
            duration: 'Semester 5 - 6',
            description: 'Writing high-converting landing page copy, email newsletter sequences, and customer success case studies.',
            whyRecommended: 'Drives direct business revenue and lead generation.',
            skillsAcquired: ['Conversion Copy', 'Email Sequences', 'Case Study Writing'],
            tools: ['Mailchimp', 'Landing Page Builders'],
            practicalExercise: 'Write a 3-part email welcome sequence for a digital product.',
            miniProject: 'High-converting product landing page copy and customer success case study.',
            expectedOutcome: 'Ability to write commercial copy that drives customer action.',
            nextConnectedSkill: 'Writing Portfolio & Freelance Readiness',
            reflectionPrompt: 'How does selling benefits differ from listing product features in copywriting?'
          }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 5: Career Readiness & Placement',
        summary: 'Writer portfolio website, client pitching, and content test preparation.',
        whyRecommended: 'Writing portfolios showcasing published articles secure content roles and freelance clients.',
        milestones: [
          {
            title: 'Writing Portfolio & Pitching Strategy',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'Creating an online writing portfolio site, cold pitching editors, and handling content writing tests.',
            whyRecommended: 'Proves writing ability and professionalism to employers.',
            skillsAcquired: ['Portfolio Building', 'Client Pitching', 'Test Article Writing'],
            tools: ['Substack', 'Medium', 'Notion Portfolio'],
            practicalExercise: 'Publish 3 sample articles on Medium/Substack and write a cold pitch email to an editor.',
            miniProject: 'Professional Writer Portfolio with diverse writing samples (SEO, B2B, Social).',
            expectedOutcome: 'Job-ready writing portfolio and client acquisition capability.',
            nextConnectedSkill: 'Job Placement',
            reflectionPrompt: 'What makes a cold pitch email stand out to a busy managing editor?'
          }
        ]
      }
    ]
  }
};

// Generic fallback pathway generator for any other career role
function generateGenericCareerPathway(specialization: string, careerGoal: string): CareerJobPathwayConfig {
  return {
    category: 'General Professional',
    jobRole: careerGoal || specialization || 'Professional Specialist',
    description: `Practical, skill-only career roadmap tailored for ${specialization} targeting ${careerGoal}.`,
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Intermediate Foundations',
        summary: 'Digital literacy, professional tools, communication, and foundational problem-solving.',
        whyRecommended: 'Building strong digital and professional fundamentals ensures readiness for college and career.',
        milestones: [
          {
            title: 'Digital Literacy & Professional Tools',
            level: 'Beginner',
            duration: 'Week 1 - 4',
            description: 'Mastering spreadsheets, document editors, cloud collaboration tools, and professional communication.',
            whyRecommended: 'Essential baseline for all modern workplaces.',
            skillsAcquired: ['Spreadsheets', 'Cloud Docs', 'Professional Communication'],
            tools: ['Google Workspace', 'Microsoft Office'],
            practicalExercise: 'Create a professional presentation and budget spreadsheet.',
            miniProject: 'Digital portfolio setup and workflow organization.',
            expectedOutcome: 'Strong digital workplace competence.',
            nextConnectedSkill: 'Core Practical Tools',
            reflectionPrompt: 'How do cloud collaboration tools improve teamwork?'
          }
        ]
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Degree Year 1',
        summary: 'Core domain tools, foundational skills, and initial problem-solving exercises.',
        whyRecommended: 'Establishes hands-on practical skills in your chosen field.',
        milestones: [
          {
            title: 'Core Domain Fundamentals',
            level: 'Beginner',
            duration: 'Semester 1 - 2',
            description: 'Learning industry-specific tools, terminology, and standard operating procedures.',
            whyRecommended: 'Builds working familiarity with professional standards.',
            skillsAcquired: ['Domain Fundamentals', 'Tool Proficiency', 'Standard Procedures'],
            tools: ['Industry Standard Software'],
            practicalExercise: 'Complete 10 hands-on workflow exercises.',
            miniProject: 'Foundational domain analysis report.',
            expectedOutcome: 'Solid understanding of core domain workflows.',
            nextConnectedSkill: 'Intermediate Specialization',
            reflectionPrompt: 'Why is mastering foundational tools more important than memorizing theory?'
          }
        ]
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Degree Year 2',
        summary: 'Intermediate workplace skills, project execution, and AI productivity tools.',
        whyRecommended: 'Enhances productivity and execution speed using modern software and AI.',
        milestones: [
          {
            title: 'Intermediate Workplace Execution & AI Tools',
            level: 'Intermediate',
            duration: 'Semester 3 - 4',
            description: 'Executing complex tasks, utilizing AI assistants for workflow optimization, and peer collaboration.',
            whyRecommended: 'Accelerates professional output and problem-solving capability.',
            skillsAcquired: ['Workflow Optimization', 'AI Assistance', 'Project Execution'],
            tools: ['AI Assistants', 'Collaboration Platforms'],
            practicalExercise: 'Automate a repetitive task using templates or AI prompts.',
            miniProject: 'Mid-level project solving a real operational challenge.',
            expectedOutcome: 'Ability to deliver mid-level projects independently.',
            nextConnectedSkill: 'Advanced Domain Expertise',
            reflectionPrompt: 'How can AI tools augment human creativity and productivity?'
          }
        ]
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Degree Year 3',
        summary: 'Advanced specialization, capstone projects, and professional portfolios.',
        whyRecommended: 'Demonstrates mastery and readiness for senior internships or entry-level roles.',
        milestones: [
          {
            title: 'Capstone Project & Advanced Specialization',
            level: 'Advanced',
            duration: 'Semester 5 - 6',
            description: 'Building a comprehensive capstone project showcasing end-to-end professional execution.',
            whyRecommended: 'Serves as proof of work for recruiters and employers.',
            skillsAcquired: ['Capstone Execution', 'Portfolio Building', 'Advanced Problem Solving'],
            tools: ['Professional Software Stack'],
            practicalExercise: 'Execute an end-to-end capstone project with documentation.',
            miniProject: 'Production-ready capstone project portfolio piece.',
            expectedOutcome: 'Demonstrable portfolio of professional work.',
            nextConnectedSkill: 'Career Readiness & Interview Prep',
            reflectionPrompt: 'What makes a capstone project stand out to hiring managers?'
          }
        ]
      },
      {
        stageNumber: 5,
        title: 'Stage 5: Career Readiness & Placement',
        summary: 'Resume optimization, mock interviews, portfolio polish, and job search strategy.',
        whyRecommended: 'Ensures you land your target role with high confidence.',
        milestones: [
          {
            title: 'Resume, Portfolio & Interview Mastery',
            level: 'Advanced',
            duration: 'Final Semester',
            description: 'Tailoring resume, perfecting interview storytelling, and executing a targeted job search.',
            whyRecommended: 'Maximizes your interview success rate and job placement offers.',
            skillsAcquired: ['Resume Writing', 'Interview Storytelling', 'Job Search Strategy'],
            tools: ['LinkedIn', 'Resume Builder'],
            practicalExercise: 'Complete 3 mock interviews and polish your LinkedIn profile.',
            miniProject: 'Job-ready portfolio and tailored resume package.',
            expectedOutcome: 'Full career placement readiness.',
            nextConnectedSkill: 'Job Placement',
            reflectionPrompt: 'How do you effectively communicate your unique value proposition to employers?'
          }
        ]
      }
    ]
  }
};

export function generatePersonalizedRoadmap(
  profile: StudentProfile | null,
  assessmentResults: AssessmentResult[] = []
): PersonalizedRoadmap {
  const spec = profile?.specialization || profile?.course || profile?.streamOrGroup || 'General Sciences & Technology';
  const goal = profile?.careerGoals || profile?.specialization || 'Professional Specialist';
  const goalLower = goal.toLowerCase();
  const specLower = spec.toLowerCase();

  let matchedKey = 'front-end developer';
  if (goalLower.includes('data') || goalLower.includes('analyst') || goalLower.includes('analytics') || specLower.includes('data')) {
    matchedKey = 'data analyst';
  } else if (goalLower.includes('account') || goalLower.includes('tax') || goalLower.includes('audit') || goalLower.includes('finance') || specLower.includes('commerce') || specLower.includes('b.com')) {
    matchedKey = 'accountant';
  } else if (goalLower.includes('business') || goalLower.includes('management') || goalLower.includes('bba') || goalLower.includes('operations')) {
    matchedKey = 'business analyst';
  } else if (goalLower.includes('content') || goalLower.includes('writer') || goalLower.includes('copy') || specLower.includes('arts') || specLower.includes('ba')) {
    matchedKey = 'content writer';
  } else if (goalLower.includes('python') || goalLower.includes('software') || goalLower.includes('developer') || goalLower.includes('engineer') || goalLower.includes('mpc')) {
    matchedKey = 'front-end developer';
  }

  const pathwayConfig = CAREER_PATHWAYS[matchedKey] || generateGenericCareerPathway(spec, goal);

  const phases: RoadmapPhase[] = pathwayConfig.stages.map((stage, sIdx) => ({
    id: `phase_${stage.stageNumber}`,
    phaseNumber: stage.stageNumber,
    title: stage.title,
    estimatedWeeks: stage.stageNumber === 1 ? 4 : stage.stageNumber === 2 ? 12 : stage.stageNumber === 3 ? 12 : stage.stageNumber === 4 ? 12 : 6,
    summary: stage.summary,
    whyRecommended: stage.whyRecommended,
    milestones: stage.milestones.map((m, mIdx) => ({
      id: `m_${stage.stageNumber}_${mIdx + 1}`,
      title: m.title,
      level: m.level,
      duration: m.duration,
      description: m.description,
      whyRecommended: m.whyRecommended,
      completed: false,
      skillsAcquired: m.skillsAcquired,
      tools: m.tools,
      practicalExercise: m.practicalExercise,
      miniProject: m.miniProject,
      expectedOutcome: m.expectedOutcome,
      nextConnectedSkill: m.nextConnectedSkill,
      recommendedResources: [
        {
          title: `${m.title} Practical Guide`,
          type: 'Practice Lab',
          provider: 'PathFinder Professional Academy',
          description: `Hands-on training guide and exercises for mastering ${m.title}.`,
          linkText: 'Start Practical Lab',
          focusArea: m.title
        }
      ],
      reflectionPrompt: m.reflectionPrompt,
      x: 120 + sIdx * 240,
      y: 100 + (mIdx % 2) * 160 + (sIdx % 2) * 60
    }))
  }));

  return {
    id: `roadmap-${Date.now()}`,
    studentId: profile?.id || 'default_student',
    specialization: spec,
    targetCareer: pathwayConfig.jobRole,
    generatedAt: new Date().toISOString(),
    aiRationaleSummary: `A job-role-based, skill-only career roadmap tailored for ${spec} targeting "${pathwayConfig.jobRole}". Focused entirely on practical tools, competencies, portfolio projects, and career readiness without textbook theory.`,
    phases,
    overallProgress: 0
  };
}
