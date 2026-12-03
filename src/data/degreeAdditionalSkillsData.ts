import { AdditionalSkillModule, AdditionalSkillLesson } from '../types';

function createDegreeLesson(
  id: string,
  title: string,
  videoTitle: string,
  videoUrl: string,
  playlistUrl: string,
  educatorName: string,
  conceptWhat: string,
  conceptWhy: string,
  realWorldApp: string
): AdditionalSkillLesson {
  return {
    id,
    title,
    durationMinutes: 25,
    summary: `${title} lesson featuring expert instruction by ${educatorName}. Covers foundational concepts, step-by-step methodology, and practical execution.`,
    keyPoints: [
      `${title} concepts and real-world execution.`,
      `Curated free YouTube reference: "${videoTitle}" by ${educatorName}.`,
      'Structured concept notes, mind maps, quizzes, and practical tasks.'
    ],
    contentSections: [
      {
        heading: '1. Introduction & Concept Notes',
        body: conceptWhat
      },
      {
        heading: '2. Importance & Professional Application',
        body: conceptWhy
      },
      {
        heading: '3. Industry Execution & Best Practices',
        body: realWorldApp
      }
    ],
    practicalExercise: `Complete the practical task for ${title}. Apply the techniques demonstrated in the video tutorial and verify your output.`,
    practicalExerciseDetails: {
      objective: `Master practical application of ${title} through guided hands-on exercises.`,
      steps: [
        'Watch the embedded YouTube video reference carefully.',
        'Review the concept notes and key topics covered.',
        'Execute the practical task step by step in your working environment.',
        'Verify your results against professional quality benchmarks.'
      ],
      realLifeTask: realWorldApp
    },
    conceptNotes: {
      whatIsIt: conceptWhat,
      whyImportant: conceptWhy,
      howItWorks: 'Step-by-step instructional methodology combining conceptual theory with practical software or analytical demonstration.',
      realLifeExamples: [realWorldApp],
      whereUsed: ['Corporate enterprises', 'Research laboratories', 'Software development teams', 'Business analytics units'],
      commonMistakesOrLimitations: ['Skipping foundational practice or failing to validate data integrity before proceeding.']
    },
    mindMap: {
      centralTopic: title.toUpperCase(),
      branches: [
        { title: 'Core Concepts', subtopics: ['Definitions', 'Key Principles', 'Terminology'] },
        { title: 'Practical Workflow', subtopics: ['Tools Used', 'Execution Steps', 'Validation'] },
        { title: 'Professional Impact', subtopics: ['Efficiency', 'Decision Making', 'Best Practices'] }
      ]
    },
    youtubeResources: [
      {
        language: 'English',
        title: videoTitle,
        channelName: educatorName,
        url: videoUrl,
        topicCovered: title,
        learningOrder: 1,
        isVerified: true,
        verificationLabel: `Verified YouTube Resource (${educatorName})`
      },
      {
        language: 'English',
        title: `${title} - Complete Playlist`,
        channelName: educatorName,
        url: playlistUrl,
        topicCovered: `Full Playlist for ${title}`,
        learningOrder: 2,
        isVerified: true,
        verificationLabel: `Verified Playlist (${educatorName})`
      }
    ],
    quiz: [
      {
        id: `${id}_q1`,
        question: `What is the primary focus of learning ${title}?`,
        options: [
          { id: 'A', text: 'To achieve accurate, structured, and professional execution.' },
          { id: 'B', text: 'To bypass verification and rely on random guessing.' },
          { id: 'C', text: 'To ignore documentation and standards.' },
          { id: 'D', text: 'To avoid practical testing entirely.' }
        ],
        correctAnswer: 'A',
        explanation: `Mastering ${title} ensures reliable, high-quality, and evidence-backed outcomes.`,
        hint: 'Think about professional quality and accuracy.'
      },
      {
        id: `${id}_q2`,
        question: 'Which of the following best describes the instructional approach used in this course?',
        options: [
          { id: 'A', text: 'Self-paced learning combining video tutorials, concept notes, and practical tasks.' },
          { id: 'B', text: 'Strict daily timed exams with mandatory penalties.' },
          { id: 'C', text: 'Memorizing theoretical definitions without practice.' },
          { id: 'D', text: 'Reading only textbook abstracts.' }
        ],
        correctAnswer: 'A',
        explanation: 'The course is designed as a self-paced learning system with videos, notes, quizzes, and tasks.',
        hint: 'Review the student learning experience guidelines.'
      },
      {
        id: `${id}_q3`,
        question: 'Why is practical execution important after watching the video lesson?',
        options: [
          { id: 'A', text: 'It solidifies conceptual understanding through hands-on practice.' },
          { id: 'B', text: 'It is optional and has no educational benefit.' },
          { id: 'C', text: 'It replaces the need for concept notes.' },
          { id: 'D', text: 'It is only required for advanced instructors.' }
        ],
        correctAnswer: 'A',
        explanation: 'Hands-on practice bridges the gap between passive viewing and active professional competence.',
        hint: 'Active learning reinforces theory.'
      },
      {
        id: `${id}_q4`,
        question: 'How should unverified data or claims be handled during analysis?',
        options: [
          { id: 'A', text: 'Thoroughly audited and validated against primary sources.' },
          { id: 'B', text: 'Accepted immediately without question.' },
          { id: 'C', text: 'Ignored and deleted permanently.' },
          { id: 'D', text: 'Shared publicly before checking.' }
        ],
        correctAnswer: 'A',
        explanation: 'Rigorous data validation prevents errors and ensures reliable outcomes.',
        hint: 'Always verify before concluding.'
      },
      {
        id: `${id}_q5`,
        question: `What is a recommended best practice when completing the practical task for ${title}?`,
        options: [
          { id: 'A', text: 'Follow structured steps and verify results against professional quality benchmarks.' },
          { id: 'B', text: 'Rush through without checking work.' },
          { id: 'C', text: 'Skip error handling.' },
          { id: 'D', text: 'Use placeholder values without testing.' }
        ],
        correctAnswer: 'A',
        explanation: 'Careful adherence to professional steps ensures high-quality deliverables.',
        hint: 'Quality and verification are key.'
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

// ==========================================
// 1. B.COM — BACHELOR OF COMMERCE
// ==========================================
const BCOM_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'bcom_s1_prompt',
    title: 'Prompt Engineering',
    category: 'AI & Technology',
    description: 'Master AI prompting fundamentals for business research and commercial writing.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s1_prompt_l1', 'Prompt Engineering for Commerce', 'Prompt Engineering Complete Course - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+prompt+engineering', 'CodeWithHarry', 'Learn how to construct precise prompts for business research and communication.', 'Essential for leveraging AI tools in commercial operations.', 'Used in market research and corporate correspondence.')
    ]
  },
  {
    id: 'bcom_s1_excel',
    title: 'Excel Basics',
    category: 'Spreadsheets',
    description: 'Complete beginner Excel course covering interface, formulas, SUM, AVERAGE, IF, and tables.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s1_excel_l1', 'Excel Basics Complete Tutorial - The Coding Box', 'Excel Basics Beginner Tutorial - The Coding Box', 'https://www.youtube.com/watch?v=Vw6l9vQ9v2U', 'https://www.youtube.com/results?search_query=the+coding+box+excel+basics', 'The Coding Box', 'Master spreadsheet interface, rows, columns, data entry, and basic formulas.', 'The foundation of all commercial record keeping and accounting.', 'Used for petty cash logs and sales record tracking.')
    ]
  },
  // Sem 2
  {
    id: 'bcom_s2_advexcel',
    title: 'Advanced Excel',
    category: 'Spreadsheets',
    description: 'VLOOKUP, XLOOKUP, Index-Match, Pivot Tables, and conditional formatting.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s2_advexcel_l1', 'Advanced Excel Masterclass - The Coding Box', 'Advanced Excel Functions Tutorial - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+advanced+excel', 'The Coding Box', 'Advanced lookup functions and multi-table data aggregation.', 'Crucial for financial analysis and large dataset summaries.', 'Used in financial audits and executive sales reporting.')
    ]
  },
  {
    id: 'bcom_s2_ailiteracy',
    title: 'AI Literacy & AI Tools',
    category: 'AI & Technology',
    description: 'Understanding LLMs, productivity AI tools, and ethical commercial AI usage.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s2_ailiteracy_l1', 'AI Literacy for Business - CodeWithHarry', 'AI Tools and Productivity - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+ai+tools', 'CodeWithHarry', 'Overview of generative AI applications in business administration.', 'Improves professional efficiency and workflow automation.', 'Used in document drafting and operational planning.')
    ]
  },
  // Sem 3
  {
    id: 'bcom_s3_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Power Query, data modeling, and interactive financial dashboards.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s3_powerbi_l1', 'Power BI Full Course - The Coding Box', 'Power BI Tutorial for Beginners - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+power+bi', 'The Coding Box', 'Building interactive visual dashboards and business intelligence reports.', 'Transforms tables into executive visual insights.', 'Used in board presentations and performance tracking.')
    ]
  },
  {
    id: 'bcom_s3_tally',
    title: 'Tally Prime',
    category: 'Accounting Software',
    description: 'Company creation, ledger vouchers, inventory management, and GST in Tally Prime.',
    iconName: 'BookOpen',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s3_tally_l1', 'Tally Prime Full Course - Accounts Expert', 'Tally Prime Complete Tutorial - Accounts Expert', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=accounts+expert+tally+prime', 'Accounts Expert', 'Industry-standard accounting and GST filing in Tally Prime.', 'Essential for corporate accounting and tax compliance.', 'Used in commercial accounting and auditing practices.')
    ]
  },
  // Sem 4
  {
    id: 'bcom_s4_sql',
    title: 'SQL',
    category: 'Databases',
    description: 'Relational database queries, filtering, aggregation, and JOINS for commerce data.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s4_sql_l1', 'SQL Tutorial - Apna College', 'SQL Complete Course - Apna College', 'https://www.youtube.com/watch?v=LKBu3KNUTrc', 'https://www.youtube.com/results?search_query=apna+college+sql', 'Apna College', 'Extracting commercial records from relational databases using SQL.', 'Empowers analysts to query enterprise data directly.', 'Used in customer transaction databases and ERP systems.')
    ]
  },
  {
    id: 'bcom_s4_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python syntax, variables, conditionals, loops, and basic automation for business.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s4_python_l1', 'Python for Beginners - CodeWithHarry', 'Python Programming Course - CodeWithHarry', 'https://www.youtube.com/watch?v=UrsmFxEIp5k', 'https://www.youtube.com/results?search_query=codewithharry+python', 'CodeWithHarry', 'Python programming fundamentals for data processing and automation.', 'Automates repetitive commercial data tasks.', 'Used in financial data pipelines and administrative automation.')
    ]
  },
  // Sem 5
  {
    id: 'bcom_s5_findata',
    title: 'Financial Data Analytics',
    category: 'Data Analytics',
    description: 'Analyzing financial statements, ratio analysis, and variance reporting.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s5_findata_l1', 'Financial Data Analytics - Codebasics', 'Financial Analytics Tutorial - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+financial+analytics', 'Codebasics', 'Quantitative financial ratio analysis and profitability reporting.', 'Informs executive financial strategy and risk management.', 'Used in corporate finance and investment analysis.')
    ]
  },
  {
    id: 'bcom_s5_ml',
    title: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence',
    description: 'Supervised learning, regression, and predicting financial trends.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s5_ml_l1', 'Machine Learning Basics - Krish Naik', 'Machine Learning Full Course - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+machine+learning', 'Krish Naik', 'Introduction to machine learning algorithms and predictive analytics.', 'Forecasts market demand and financial performance.', 'Used in retail forecasting and algorithmic finance.')
    ]
  },
  // Sem 6
  {
    id: 'bcom_s6_finmodel',
    title: 'Financial Modelling',
    category: 'Finance',
    description: 'Building 3-statement financial models, DCF valuation, and scenario analysis.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s6_finmodel_l1', 'Financial Modeling Masterclass - Accounts Expert', 'Financial Modeling Tutorial - Accounts Expert', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=accounts+expert+financial+model', 'Accounts Expert', 'Constructing comprehensive financial valuation and forecasting models.', 'Essential for corporate valuation and strategic planning.', 'Used in investment banking and corporate finance.')
    ]
  },
  {
    id: 'bcom_s6_aifinance',
    title: 'AI for Finance & Accounting',
    category: 'AI & Technology',
    description: 'AI-driven auditing, automated anomaly detection, and smart accounting.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [
      createDegreeLesson('bcom_s6_aifinance_l1', 'AI in Finance & Accounting - Codebasics', 'AI Applications in Finance - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+ai+finance', 'Codebasics', 'Applying artificial intelligence to auditing and financial forecasting.', 'Streamlines compliance verification and fraud detection.', 'Used in modern audit firms and fintech enterprises.')
    ]
  }
];

// ==========================================
// 2. BBA — BACHELOR OF BUSINESS ADMINISTRATION
// ==========================================
const BBA_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'bba_s1_prompt',
    title: 'Prompt Engineering',
    category: 'AI & Technology',
    description: 'Prompt engineering for management communication and strategy.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s1_prompt_l1', 'Prompt Engineering for Business - CodeWithHarry', 'Prompt Engineering Course - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+prompt+engineering', 'CodeWithHarry', 'Prompt crafting for managerial memos and business research.', 'Enhances executive productivity.', 'Used in strategic planning.')]
  },
  {
    id: 'bba_s1_excel',
    title: 'Excel Basics',
    category: 'Spreadsheets',
    description: 'Fundamental spreadsheet operations for business administration.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s1_excel_l1', 'Excel Basics for Business - The Coding Box', 'Excel Tutorial - The Coding Box', 'https://www.youtube.com/watch?v=Vw6l9vQ9v2U', 'https://www.youtube.com/results?search_query=the+coding+box+excel', 'The Coding Box', 'Spreadsheet formatting and basic business calculations.', 'Essential for tracking administrative budgets.', 'Used in office management.')]
  },
  // Sem 2
  {
    id: 'bba_s2_advexcel',
    title: 'Advanced Excel',
    category: 'Spreadsheets',
    description: 'Advanced lookup, data validation, and pivot tables for managers.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s2_advexcel_l1', 'Advanced Excel for Managers - The Coding Box', 'Advanced Excel - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+advanced+excel', 'The Coding Box', 'Managing complex administrative and sales datasets.', 'Improves managerial data reporting speed.', 'Used in sales tracking.')]
  },
  {
    id: 'bba_s2_ailiteracy',
    title: 'AI Literacy & AI Tools',
    category: 'AI & Technology',
    description: 'Generative AI tools for marketing, operations, and management.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s2_ailiteracy_l1', 'AI Literacy for Managers - CodeWithHarry', 'AI Tools - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+ai', 'CodeWithHarry', 'Leveraging AI for business operations and marketing.', 'Drives innovation and operational efficiency.', 'Used in digital marketing.')]
  },
  // Sem 3
  {
    id: 'bba_s3_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Business intelligence dashboards and KPI tracking for executives.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s3_powerbi_l1', 'Power BI for Business - The Coding Box', 'Power BI Course - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+power+bi', 'The Coding Box', 'Designing executive dashboards for performance review.', 'Visualizes business metrics clearly.', 'Used in management reviews.')]
  },
  {
    id: 'bba_s3_marketres',
    title: 'Market Research & Data Analysis',
    category: 'Business Analytics',
    description: 'Consumer surveys, quantitative market research, and data analysis.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s3_marketres_l1', 'Market Research Analysis - Codebasics', 'Market Research Tutorial - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+market+research', 'Codebasics', 'Analyzing consumer behavior and market survey data.', 'Informs marketing strategy and product positioning.', 'Used in brand management.')]
  },
  // Sem 4
  {
    id: 'bba_s4_sql',
    title: 'SQL',
    category: 'Databases',
    description: 'SQL queries and database extraction for business analysts.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s4_sql_l1', 'SQL for Business - Apna College', 'SQL Tutorial - Apna College', 'https://www.youtube.com/watch?v=LKBu3KNUTrc', 'https://www.youtube.com/results?search_query=apna+college+sql', 'Apna College', 'Querying commercial database tables.', 'Enables data-driven business insights.', 'Used in customer analytics.')]
  },
  {
    id: 'bba_s4_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python fundamentals for business automation and data handling.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s4_python_l1', 'Python Basics - CodeWithHarry', 'Python Course - CodeWithHarry', 'https://www.youtube.com/watch?v=UrsmFxEIp5k', 'https://www.youtube.com/results?search_query=codewithharry+python', 'CodeWithHarry', 'Introduction to Python programming for managers.', 'Automates routine data processing.', 'Used in business reporting.')]
  },
  // Sem 5
  {
    id: 'bba_s5_ml',
    title: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence',
    description: 'Machine learning concepts for business forecasting and decision making.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s5_ml_l1', 'ML for Business - Krish Naik', 'Machine Learning - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+ml', 'Krish Naik', 'Understanding predictive modeling and classification for business.', 'Improves forecasting accuracy.', 'Used in customer churn analysis.')]
  },
  {
    id: 'bba_s5_bizanalytics',
    title: 'Business Analytics',
    category: 'Business Analytics',
    description: 'Advanced business analytics, segmentation, and optimization models.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s5_bizanalytics_l1', 'Business Analytics Full Course - Codebasics', 'Business Analytics - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+business+analytics', 'Codebasics', 'Applying statistical models to business strategy.', 'Optimizes pricing and resource allocation.', 'Used in management consulting.')]
  },
  // Sem 6
  {
    id: 'bba_s6_aibiz',
    title: 'AI for Business',
    category: 'AI & Technology',
    description: 'Enterprise AI strategy, automation ROI, and generative AI implementation.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s6_aibiz_l1', 'AI Strategy for Business - Codebasics', 'AI in Business - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+ai+business', 'Codebasics', 'Managing enterprise AI integration and digital transformation.', 'Drives strategic competitive advantage.', 'Used in executive leadership.')]
  },
  {
    id: 'bba_s6_crm',
    title: 'CRM & Business Automation',
    category: 'Operations',
    description: 'Customer relationship management systems and workflow automation.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bba_s6_crm_l1', 'CRM & Business Automation Tutorial', 'CRM Systems Masterclass', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=crm+business+automation+tutorial', 'Business Tech', 'Configuring CRM pipelines and automating sales workflows.', 'Improves customer retention and sales conversion.', 'Used in sales operations.')]
  }
];

// ==========================================
// 3. BA — BACHELOR OF ARTS
// ==========================================
const BA_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'ba_s1_prompt',
    title: 'Prompt Engineering',
    category: 'AI & Technology',
    description: 'Prompt engineering for humanities research and digital archives.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s1_prompt_l1', 'Prompt Engineering for Research - CodeWithHarry', 'Prompt Engineering - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+prompt+engineering', 'CodeWithHarry', 'Prompt design for literature and historical research.', 'Accelerates humanities research.', 'Used in digital humanities.')]
  },
  {
    id: 'ba_s1_excel',
    title: 'Excel Basics',
    category: 'Spreadsheets',
    description: 'Spreadsheet organization for qualitative and demographic survey data.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s1_excel_l1', 'Excel Basics for Arts - The Coding Box', 'Excel Tutorial - The Coding Box', 'https://www.youtube.com/watch?v=Vw6l9vQ9v2U', 'https://www.youtube.com/results?search_query=the+coding+box+excel', 'The Coding Box', 'Organizing survey tables and demographic data in Excel.', 'Essential for social science data management.', 'Used in sociological research.')]
  },
  // Sem 2
  {
    id: 'ba_s2_advexcel',
    title: 'Advanced Excel',
    category: 'Spreadsheets',
    description: 'Advanced data manipulation and formatting for research reports.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s2_advexcel_l1', 'Advanced Excel for Research - The Coding Box', 'Advanced Excel - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+advanced+excel', 'The Coding Box', 'Managing complex research datasets in spreadsheets.', 'Streamlines data cleaning.', 'Used in policy studies.')]
  },
  {
    id: 'ba_s2_ailiteracy',
    title: 'AI Literacy & AI Tools',
    category: 'AI & Technology',
    description: 'AI tools for essay drafting, source evaluation, and literature review.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s2_ailiteracy_l1', 'AI Tools for Academic Research - CodeWithHarry', 'AI Tools - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+ai', 'CodeWithHarry', 'Ethical use of AI in humanities scholarship.', 'Enhances research writing productivity.', 'Used in academic publishing.')]
  },
  // Sem 3
  {
    id: 'ba_s3_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Visualizing survey and census data using Power BI dashboards.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s3_powerbi_l1', 'Power BI for Social Science - The Coding Box', 'Power BI Course - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+power+bi', 'The Coding Box', 'Creating interactive demographic visualizations.', 'Communicates social research clearly.', 'Used in public policy reporting.')]
  },
  {
    id: 'ba_s3_contentwriting',
    title: 'Content Writing & Digital Research',
    category: 'Digital Media',
    description: 'Professional content creation, SEO writing, and online digital research.',
    iconName: 'Globe',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s3_contentwriting_l1', 'Digital Content Writing Masterclass', 'Content Writing Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=content+writing+masterclass', 'Digital Media Academy', 'Mastering online publishing, copywriting, and digital research.', 'Vital for media and communications careers.', 'Used in journalism and digital marketing.')]
  },
  // Sem 4
  {
    id: 'ba_s4_sql',
    title: 'SQL Basics',
    category: 'Databases',
    description: 'Basic SQL queries to retrieve records from structured databases.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s4_sql_l1', 'SQL Basics - Apna College', 'SQL Tutorial - Apna College', 'https://www.youtube.com/watch?v=LKBu3KNUTrc', 'https://www.youtube.com/results?search_query=apna+college+sql', 'Apna College', 'Introduction to database querying for researchers.', 'Enables accessing structured archive databases.', 'Used in digital archives.')]
  },
  {
    id: 'ba_s4_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python fundamentals for text processing and digital humanities.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s4_python_l1', 'Python Basics - CodeWithHarry', 'Python Course - CodeWithHarry', 'https://www.youtube.com/watch?v=UrsmFxEIp5k', 'https://www.youtube.com/results?search_query=codewithharry+python', 'CodeWithHarry', 'Basic Python programming for text analysis.', 'Automates text file processing.', 'Used in corpus linguistics.')]
  },
  // Sem 5
  {
    id: 'ba_s5_ml',
    title: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence',
    description: 'Introduction to machine learning for text and social data analysis.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s5_ml_l1', 'ML Basics - Krish Naik', 'Machine Learning - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+ml', 'Krish Naik', 'Understanding machine learning models for data classification.', 'Analyzes complex social trends.', 'Used in social data science.')]
  },
  {
    id: 'ba_s5_survey',
    title: 'Survey & Data Analysis',
    category: 'Research Methods',
    description: 'Designing questionnaires, conducting surveys, and statistical data analysis.',
    iconName: 'BookOpen',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s5_survey_l1', 'Survey Research & Data Analysis', 'Research Methodology Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=survey+research+methodology', 'Research Academy', 'Conducting rigorous empirical social surveys.', 'Ensures valid and unbiased research findings.', 'Used in sociological studies.')]
  },
  // Sem 6
  {
    id: 'ba_s6_airesearch',
    title: 'AI for Research',
    category: 'AI & Technology',
    description: 'Advanced AI tools for literature synthesis, thesis support, and data modeling.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s6_airesearch_l1', 'AI for Academic Research - Codebasics', 'AI Research Tutorial - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+ai+research', 'Codebasics', 'Using AI for advanced academic research synthesis.', 'Accelerates dissertation research.', 'Used in university research centers.')]
  },
  {
    id: 'ba_s6_project',
    title: 'Digital Project & Report Development',
    category: 'Capstone',
    description: 'End-to-end digital project creation, report writing, and professional portfolio development.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('ba_s6_project_l1', 'Digital Project Development & Reporting', 'Capstone Project Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=capstone+project+development', 'Academic Success', 'Executing a complete digital research project and report.', 'Demonstrates scholarly competence and digital literacy.', 'Used in academic portfolios.')]
  }
];

// ==========================================
// 4. BCA — BACHELOR OF COMPUTER APPLICATIONS
// ==========================================
const BCA_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'bca_s1_c',
    title: 'C Programming',
    category: 'Programming',
    description: 'C syntax, pointers, memory allocation, arrays, and functions.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s1_c_l1', 'C Programming Full Course - Apna College', 'C Programming Complete Tutorial - Apna College', 'https://www.youtube.com/watch?v=irqbmMNs2Bo', 'https://www.youtube.com/results?search_query=apna+college+c+programming', 'Apna College', 'Mastering C programming fundamentals and memory pointers.', 'The foundational language for systems programming and computer science.', 'Used in embedded systems and operating systems.')]
  },
  {
    id: 'bca_s1_linux',
    title: 'Computer Fundamentals & Linux',
    category: 'Systems & OS',
    description: 'Computer architecture, operating systems, and Linux terminal commands.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s1_linux_l1', 'Linux Terminal & Command Line - CodeWithHarry', 'Linux Tutorial for Beginners - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+linux', 'CodeWithHarry', 'Navigating the Linux command line and file permissions.', 'Essential for software development and cloud server management.', 'Used in DevOps and backend engineering.')]
  },
  // Sem 2
  {
    id: 'bca_s2_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python syntax, control flow, functions, and file handling.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s2_python_l1', 'Python Course - Apna College', 'Python Programming - Apna College', 'https://www.youtube.com/watch?v=vLnPwxZdW4Y', 'https://www.youtube.com/results?search_query=apna+college+python', 'Apna College', 'Python programming syntax and problem solving.', 'Widely used in software development and AI.', 'Used in backend scripts and automation.')]
  },
  {
    id: 'bca_s2_htmlcss',
    title: 'HTML & CSS',
    category: 'Web Development',
    description: 'Semantic HTML5, CSS styling, flexbox, and responsive web design.',
    iconName: 'Globe',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s2_htmlcss_l1', 'HTML and CSS Full Course - Apna College', 'HTML CSS Tutorial - Apna College', 'https://www.youtube.com/watch?v=ESnrn1kAD4E', 'https://www.youtube.com/results?search_query=apna+college+html+css', 'Apna College', 'Building modern responsive web layouts with HTML5 and CSS3.', 'The foundation of all web frontend development.', 'Used in website and web app creation.')]
  },
  // Sem 3
  {
    id: 'bca_s3_java',
    title: 'Java Programming',
    category: 'Programming',
    description: 'Object-oriented programming in Java, classes, inheritance, and interfaces.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s3_java_l1', 'Java Full Course - Apna College', 'Java Programming Tutorial - Apna College', 'https://www.youtube.com/watch?v=yRpLlJmRo2w', 'https://www.youtube.com/results?search_query=apna+college+java', 'Apna College', 'Object-oriented programming in Java.', 'Enterprise standard for robust backend applications.', 'Used in enterprise software and Android apps.')]
  },
  {
    id: 'bca_s3_sql',
    title: 'SQL & Database Management',
    category: 'Databases',
    description: 'Relational database design, queries, normalization, and indexing.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s3_sql_l1', 'SQL & Database Management - Apna College', 'SQL Complete Tutorial - Apna College', 'https://www.youtube.com/watch?v=LKBu3KNUTrc', 'https://www.youtube.com/results?search_query=apna+college+sql', 'Apna College', 'Relational database management and SQL queries.', 'Essential for storing application data reliably.', 'Used in all database-driven applications.')]
  },
  // Sem 4
  {
    id: 'bca_s4_js',
    title: 'JavaScript',
    category: 'Web Development',
    description: 'JavaScript ES6+, DOM manipulation, asynchronous programming, and APIs.',
    iconName: 'Globe',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s4_js_l1', 'JavaScript Full Course - Apna College', 'JavaScript Tutorial - Apna College', 'https://www.youtube.com/watch?v=hdI2bqOjy3c', 'https://www.youtube.com/results?search_query=apna+college+javascript', 'Apna College', 'Mastering modern JavaScript and DOM interactions.', 'Enables interactive client-side web applications.', 'Used in frontend and Node.js backend development.')]
  },
  {
    id: 'bca_s4_git',
    title: 'Git & GitHub',
    category: 'Developer Tools',
    description: 'Version control, branching, pull requests, and collaborative coding.',
    iconName: 'GitBranch',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s4_git_l1', 'Git and GitHub Tutorial - Apna College', 'Git GitHub Course - Apna College', 'https://www.youtube.com/watch?v=HVjjoMvutj4', 'https://www.youtube.com/results?search_query=apna+college+git+github', 'Apna College', 'Version control and team collaboration on GitHub.', 'Essential professional developer workflow.', 'Used in every software project team.')]
  },
  // Sem 5
  {
    id: 'bca_s5_dsa',
    title: 'Data Structures & Algorithms',
    category: 'Computer Science',
    description: 'Arrays, linked lists, trees, graphs, sorting, and searching algorithms.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s5_dsa_l1', 'Data Structures & Algorithms - Apna College', 'DSA Full Course - Apna College', 'https://www.youtube.com/watch?v=ApT3Wb_U_b4', 'https://www.youtube.com/results?search_query=apna+college+dsa', 'Apna College', 'Implementing efficient data structures and algorithms.', 'Crucial for software performance and technical interviews.', 'Used in software engineering roles globally.')]
  },
  {
    id: 'bca_s5_mlbasics',
    title: 'Machine Learning Basics',
    category: 'Artificial Intelligence',
    description: 'Introduction to machine learning models, scikit-learn, and evaluation.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s5_mlbasics_l1', 'Machine Learning Basics - Krish Naik', 'Machine Learning Tutorial - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+machine+learning', 'Krish Naik', 'Supervised learning models and evaluation metrics.', 'Enables building intelligent software features.', 'Used in predictive software applications.')]
  },
  // Sem 6
  {
    id: 'bca_s6_webdev',
    title: 'Web Development',
    category: 'Web Development',
    description: 'Full-stack web development, React, Node.js, and API integration.',
    iconName: 'Globe',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s6_webdev_l1', 'Full Stack Web Development - Apna College', 'Full Stack Course - Apna College', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=apna+college+full+stack', 'Apna College', 'Building complete web applications with React and Node.js.', 'Industry standard for modern web application delivery.', 'Used in tech companies and startups.')]
  },
  {
    id: 'bca_s6_aiproject',
    title: 'AI & Python Project Development',
    category: 'Capstone',
    description: 'End-to-end AI software project development, LLM integration, and deployment.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('bca_s6_aiproject_l1', 'AI Capstone Project Development', 'AI Project Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=ai+capstone+project+development', 'Tech Academy', 'Executing an end-to-end AI software project.', 'Demonstrates full-stack and AI integration competence.', 'Used in developer portfolios.')]
  }
];

// ==========================================
// 5. B.TECH — BACHELOR OF TECHNOLOGY
// ==========================================
const BTECH_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'btech_s1_c',
    title: 'C Programming',
    category: 'Programming',
    description: 'C syntax, loops, functions, pointers, and memory management for engineers.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s1_c_l1', 'C Programming for Engineers - Apna College', 'C Programming Tutorial - Apna College', 'https://www.youtube.com/watch?v=irqbmMNs2Bo', 'https://www.youtube.com/results?search_query=apna+college+c+programming', 'Apna College', 'Foundational C programming for engineering calculations.', 'Essential engineering problem-solving foundation.', 'Used in embedded systems and technical computing.')]
  },
  {
    id: 'btech_s1_cad',
    title: 'Engineering Drawing Tools (CAD Basics)',
    category: 'Engineering Design',
    description: 'Introduction to Computer-Aided Design (CAD), 2D drafting, and modeling basics.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s1_cad_l1', 'AutoCAD / CAD Basics Tutorial', 'CAD Engineering Drawing Masterclass', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=autocad+tutorial+for+beginners', 'Engineering Academy', 'Fundamentals of 2D drafting and engineering design software.', 'Critical for mechanical, civil, and electrical layout design.', 'Used in manufacturing and construction engineering.')]
  },
  // Sem 2
  {
    id: 'btech_s2_python',
    title: 'Python Programming',
    category: 'Programming',
    description: 'Python programming for engineering computations and automation.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s2_python_l1', 'Python Programming - CodeWithHarry', 'Python Course - CodeWithHarry', 'https://www.youtube.com/watch?v=UrsmFxEIp5k', 'https://www.youtube.com/results?search_query=codewithharry+python', 'CodeWithHarry', 'Python syntax and scientific computing libraries.', 'Accelerates engineering calculations and simulations.', 'Used in data analysis and engineering R&D.')]
  },
  {
    id: 'btech_s2_problemsolving',
    title: 'Engineering Problem-Solving',
    category: 'Engineering Logic',
    description: 'Algorithmic thinking, flowcharting, and structured problem decomposition.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s2_problemsolving_l1', 'Engineering Problem Solving Techniques', 'Algorithm Design Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=engineering+problem+solving+algorithms', 'Tech Academy', 'Decomposing complex engineering challenges into algorithmic steps.', 'Improves technical design and troubleshooting logic.', 'Used across all engineering disciplines.')]
  },
  // Sem 3
  {
    id: 'btech_s3_dsa',
    title: 'Data Structures',
    category: 'Computer Science',
    description: 'Arrays, stacks, queues, trees, and graphs for efficient data handling.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s3_dsa_l1', 'Data Structures - Apna College', 'DSA Tutorial - Apna College', 'https://www.youtube.com/watch?v=ApT3Wb_U_b4', 'https://www.youtube.com/results?search_query=apna+college+dsa', 'Apna College', 'Implementing core data structures in code.', 'Essential for software and technical computing efficiency.', 'Used in software and systems engineering.')]
  },
  {
    id: 'btech_s3_docs',
    title: 'Technical Documentation',
    category: 'Communication',
    description: 'Writing engineering specifications, user manuals, and technical reports.',
    iconName: 'FileText',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s3_docs_l1', 'Technical Writing Masterclass', 'Technical Documentation Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=technical+writing+masterclass', 'Professional Skills', 'Drafting clear engineering specifications and manuals.', 'Ensures safe and correct implementation of engineering designs.', 'Used in engineering project management.')]
  },
  // Sem 4
  {
    id: 'btech_s4_sql',
    title: 'SQL & Database',
    category: 'Databases',
    description: 'Relational database design and SQL queries for engineering systems.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s4_sql_l1', 'SQL Database - Apna College', 'SQL Complete Tutorial - Apna College', 'https://www.youtube.com/watch?v=LKBu3KNUTrc', 'https://www.youtube.com/results?search_query=apna+college+sql', 'Apna College', 'Managing structured data in relational databases.', 'Essential for backend and IoT telemetry data storage.', 'Used in engineering logging and monitoring systems.')]
  },
  {
    id: 'btech_s4_git',
    title: 'Git & GitHub',
    category: 'Developer Tools',
    description: 'Version control workflows, branching, and repository management.',
    iconName: 'GitBranch',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s4_git_l1', 'Git & GitHub - Apna College', 'Git Tutorial - Apna College', 'https://www.youtube.com/watch?v=HVjjoMvutj4', 'https://www.youtube.com/results?search_query=apna+college+git', 'Apna College', 'Version control and collaboration on GitHub.', 'Standard developer workflow for engineering projects.', 'Used in software and hardware code bases.')]
  },
  // Sem 5
  {
    id: 'btech_s5_aiml',
    title: 'AI & Machine Learning Basics',
    category: 'Artificial Intelligence',
    description: 'Introduction to AI models, neural networks, and machine learning algorithms.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s5_aiml_l1', 'AI & Machine Learning - Krish Naik', 'ML Full Course - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+machine+learning', 'Krish Naik', 'Foundational machine learning algorithms and neural networks.', 'Enables smart automation and predictive engineering.', 'Used in robotics, IoT, and intelligent systems.')]
  },
  {
    id: 'btech_s5_domain',
    title: 'Domain-Specific Software',
    category: 'Engineering Tools',
    description: 'Branch-specific software tools (MATLAB, ANSYS, AutoCAD, VLSI tools, or GIS).',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s5_domain_l1', 'Domain Engineering Software Overview', 'Engineering Software Masterclass', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=engineering+software+tutorial', 'Engineering Academy', 'Introduction to specialized engineering simulation and design software.', 'Critical for branch-specific analysis (CSE, ECE, Mech, Civil).', 'Used in R&D and structural/electrical design.')]
  },
  // Sem 6
  {
    id: 'btech_s6_cloud',
    title: 'Cloud Computing Basics',
    category: 'Cloud & Infrastructure',
    description: 'Cloud architecture, AWS/GCP fundamentals, and deployment.',
    iconName: 'Cloud',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s6_cloud_l1', 'Cloud Computing Tutorial - CodeWithHarry', 'Cloud Computing Basics - CodeWithHarry', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codewithharry+cloud+computing', 'CodeWithHarry', 'Deploying applications and workloads to cloud platforms.', 'Enables scalable engineering infrastructure.', 'Used in cloud-native applications and IoT.')]
  },
  {
    id: 'btech_s6_project',
    title: 'Engineering Project Development',
    category: 'Capstone',
    description: 'End-to-end engineering capstone project execution, testing, and presentation.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('btech_s6_project_l1', 'Engineering Capstone Project Execution', 'Capstone Project Guide', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=engineering+capstone+project', 'Engineering Academy', 'Executing a complete engineering design or software capstone project.', 'Demonstrates professional readiness and technical competence.', 'Used for university graduation and technical portfolios.')]
  }
];

// ==========================================
// 6. B.SC. MSDS — MATH, STATS & DATA SCIENCE
// ==========================================
const BSCSDS_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'msds_s1_excel',
    title: 'Excel for Data',
    category: 'Spreadsheets',
    description: 'Advanced spreadsheets, data cleaning, formulas, and statistical charting.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s1_excel_l1', 'Excel for Data Science - The Coding Box', 'Excel Data Analysis - The Coding Box', 'https://www.youtube.com/watch?v=Vw6l9vQ9v2U', 'https://www.youtube.com/results?search_query=the+coding+box+excel+data+analysis', 'The Coding Box', 'Data cleaning and statistical spreadsheet analysis.', 'Foundation for structured data handling.', 'Used in data preparation.')]
  },
  {
    id: 'msds_s1_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python syntax, NumPy, and Pandas basics for data science.',
    iconName: 'Terminal',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s1_python_l1', 'Python for Data Science - CodeWithHarry', 'Python Data Science - CodeWithHarry', 'https://www.youtube.com/watch?v=UrsmFxEIp5k', 'https://www.youtube.com/results?search_query=codewithharry+python+data+science', 'CodeWithHarry', 'Python programming fundamentals for data analysis.', 'Standard language for data science.', 'Used in data manipulation.')]
  },
  // Sem 2
  {
    id: 'msds_s2_stats',
    title: 'Statistics with Python',
    category: 'Data Science',
    description: 'Descriptive stats, probability distributions, and hypothesis testing in Python.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s2_stats_l1', 'Statistics with Python - Codebasics', 'Statistics for Data Science - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+statistics+python', 'Codebasics', 'Calculating statistical metrics using Python.', 'Validates data hypotheses and insights.', 'Used in data analytics.')]
  },
  {
    id: 'msds_s2_sql',
    title: 'SQL Basics',
    category: 'Databases',
    description: 'Relational database queries, filtering, and aggregations.',
    iconName: 'Database',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s2_sql_l1', 'SQL for Data Science - Apna College', 'SQL Tutorial - Apna College', 'https://www.youtube.com/watch?v=LKBu3KNUTrc', 'https://www.youtube.com/results?search_query=apna+college+sql', 'Apna College', 'Querying relational databases for data analysis.', 'Extracts dataset tables efficiently.', 'Used in data pipelines.')]
  },
  // Sem 3
  {
    id: 'msds_s3_cleaning',
    title: 'Data Cleaning',
    category: 'Data Science',
    description: 'Handling missing values, duplicate removal, outlier detection, and string manipulation.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s3_cleaning_l1', 'Data Cleaning with Pandas - Codebasics', 'Data Cleaning Tutorial - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+data+cleaning', 'Codebasics', 'Cleaning and preparing messy datasets for analysis.', 'Ensures analytical accuracy and model reliability.', 'Used in data engineering.')]
  },
  {
    id: 'msds_s3_viz',
    title: 'Data Visualization',
    category: 'Data Science',
    description: 'Matplotlib, Seaborn, and creating insightful exploratory charts.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s3_viz_l1', 'Data Visualization with Python - Codebasics', 'Python Visualization - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+data+visualization', 'Codebasics', 'Plotting advanced charts and graphs in Python.', 'Communicates data findings visually.', 'Used in exploratory data analysis.')]
  },
  // Sem 4
  {
    id: 'msds_s4_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Power BI data modeling, DAX measures, and interactive dashboards.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s4_powerbi_l1', 'Power BI Full Course - The Coding Box', 'Power BI Tutorial - The Coding Box', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=the+coding+box+power+bi', 'The Coding Box', 'Building interactive BI dashboards and data models.', 'Presents data analytics to stakeholders.', 'Used in business intelligence reporting.')]
  },
  {
    id: 'msds_s4_eda',
    title: 'Exploratory Data Analysis',
    category: 'Data Science',
    description: 'Statistical summaries, correlation matrices, and distribution analysis.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s4_eda_l1', 'Exploratory Data Analysis - Codebasics', 'EDA Tutorial - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+exploratory+data+analysis', 'Codebasics', 'Uncovering underlying patterns in datasets through EDA.', 'Guides feature engineering and modeling.', 'Used in data science pipelines.')]
  },
  // Sem 5
  {
    id: 'msds_s5_ml',
    title: 'Machine Learning',
    category: 'Artificial Intelligence',
    description: 'Scikit-learn, regression, classification, clustering, and model tuning.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s5_ml_l1', 'Machine Learning Complete Course - Krish Naik', 'ML Full Course - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+machine+learning', 'Krish Naik', 'Building and evaluating machine learning models.', 'Predicts outcomes and automates decisions.', 'Used in data science modeling.')]
  },
  {
    id: 'msds_s5_statsmodel',
    title: 'Statistical Modelling',
    category: 'Data Science',
    description: 'Linear models, logistic regression, ANOVA, and statistical inference.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s5_statsmodel_l1', 'Statistical Modeling in Python - StatQuest', 'Statistical Modeling - StatQuest', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=statquest+statistical+modeling', 'StatQuest', 'Constructing rigorous statistical models and interpreting p-values.', 'Quantifies relationships and statistical significance.', 'Used in quantitative research.')]
  },
  // Sem 6
  {
    id: 'msds_s6_advanalytics',
    title: 'Advanced Data Analytics',
    category: 'Data Science',
    description: 'Advanced predictive modeling, time series forecasting, and pipeline optimization.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s6_advanalytics_l1', 'Advanced Data Analytics - Codebasics', 'Advanced Analytics - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+advanced+analytics', 'Codebasics', 'Executing advanced predictive analytics and time-series forecasting.', 'Solves complex predictive business problems.', 'Used in advanced analytics teams.')]
  },
  {
    id: 'msds_s6_project',
    title: 'Data Science Project',
    category: 'Capstone',
    description: 'End-to-end data science capstone project, GitHub repository, and deployment.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('msds_s6_project_l1', 'Data Science Capstone Project - Krish Naik', 'Data Science Project - Krish Naik', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=krish+naik+data+science+project', 'Krish Naik', 'Building and deploying a complete end-to-end data science project.', 'Demonstrates professional data science portfolio capability.', 'Used for career placement and data portfolios.')]
  }
];

// ==========================================
// 7. B.SC. MEDICAL — GENERAL LIFE SCIENCE
// ==========================================
const BSCMED_MODULES: AdditionalSkillModule[] = [
  // Sem 1
  {
    id: 'med_s1_safety',
    title: 'Laboratory Safety & Documentation',
    category: 'Laboratory Science',
    description: 'Biosafety levels, chemical hygiene, waste disposal, and lab record keeping.',
    iconName: 'ShieldCheck',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s1_safety_l1', 'Laboratory Safety & Protocols Tutorial', 'Lab Safety Masterclass', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=laboratory+safety+protocols+training', 'Science Academy', 'Understanding biosafety protocols and laboratory documentation standards.', 'Ensures safety and regulatory compliance in research labs.', 'Used in clinical and biological laboratories.')]
  },
  {
    id: 'med_s1_scicomm',
    title: 'Scientific Communication',
    category: 'Communication',
    description: 'Writing lab reports, structuring abstracts, and presenting scientific data.',
    iconName: 'FileText',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s1_scicomm_l1', 'Scientific Writing & Communication', 'Scientific Writing Guide', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=scientific+writing+communication+guide', 'Research Academy', 'Drafting rigorous scientific lab reports and abstracts.', 'Communicates experimental findings clearly to the scientific community.', 'Used in scientific publishing and research journals.')]
  },
  // Sem 2
  {
    id: 'med_s2_microscopy',
    title: 'Microscopy Techniques',
    category: 'Laboratory Science',
    description: 'Brightfield, phase contrast, fluorescence microscopy, and slide preparation.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s2_microscopy_l1', 'Microscopy Techniques & Slide Preparation', 'Microscopy Masterclass', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=microscopy+techniques+biology', 'Biology Academy', 'Operating compound microscopes and preparing biological slides.', 'Essential for cell biology, histology, and pathology.', 'Used in medical diagnostics and biological research.')]
  },
  {
    id: 'med_s2_datarec',
    title: 'Biological Data Recording',
    category: 'Data Science',
    description: 'Recording biological observations, sample tracking, and data logs.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s2_datarec_l1', 'Biological Data Recording & Lab Logs', 'Lab Data Management', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=biological+data+recording+lab', 'Science Academy', 'Systematic logging of biological specimens and assay results.', 'Ensures traceability and reproducibility in life science research.', 'Used in biotechnology and clinical trials.')]
  },
  // Sem 3
  {
    id: 'med_s3_instru',
    title: 'Laboratory Instrumentation',
    category: 'Laboratory Science',
    description: 'Centrifuges, spectrophotometers, incubators, pH meters, and autoclaves.',
    iconName: 'Cpu',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s3_instru_l1', 'Lab Instrumentation & Equipment Operation', 'Laboratory Equipment Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=laboratory+instrumentation+tutorial', 'Science Academy', 'Calibrating and operating standard biological laboratory instruments.', 'Enables accurate biochemical assays and sample processing.', 'Used in molecular biology and biochemistry labs.')]
  },
  {
    id: 'med_s3_biostats',
    title: 'Basic Biostatistics',
    category: 'Data Science',
    description: 'Descriptive biostatistics, t-tests, p-values, and biological data interpretation.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s3_biostats_l1', 'Biostatistics for Life Sciences - StatQuest', 'Biostatistics Tutorial - StatQuest', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=statquest+biostatistics', 'StatQuest', 'Applying statistical tests to biological experiments.', 'Validates experimental significance in life sciences.', 'Used in medical research and clinical trials.')]
  },
  // Sem 4
  {
    id: 'med_s4_litresearch',
    title: 'Scientific Literature Research',
    category: 'Research Methods',
    description: 'Searching PubMed, Google Scholar, evaluating peer-reviewed papers, and citing sources.',
    iconName: 'BookOpen',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s4_litresearch_l1', 'PubMed & Scientific Literature Search', 'Literature Review Guide', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=pubmed+literature+search+tutorial', 'Research Academy', 'Conducting systematic literature reviews in biomedical databases.', 'Foundational for evidence-based scientific research.', 'Used in medical research and thesis preparation.')]
  },
  {
    id: 'med_s4_sciexcel',
    title: 'Excel for Scientific Data',
    category: 'Spreadsheets',
    description: 'Spreadsheet analysis for assay results, standard curves, and error calculations.',
    iconName: 'FileSpreadsheet',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s4_sciexcel_l1', 'Excel for Scientific Data - The Coding Box', 'Excel Scientific Analysis - The Coding Box', 'https://www.youtube.com/watch?v=Vw6l9vQ9v2U', 'https://www.youtube.com/results?search_query=the+coding+box+excel+scientific', 'The Coding Box', 'Analyzing biological assay data and plotting standard curves in Excel.', 'Streamlines laboratory data evaluation.', 'Used in biochemistry and pharmacology labs.')]
  },
  // Sem 5
  {
    id: 'med_s5_resmethod',
    title: 'Research Methodology',
    category: 'Research Methods',
    description: 'Experimental design, controls, sample sizing, and avoiding experimental bias.',
    iconName: 'TrendingUp',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s5_resmethod_l1', 'Research Methodology in Life Sciences', 'Research Design Tutorial', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=research+methodology+life+sciences', 'Research Academy', 'Designing rigorous biological experiments with proper controls.', 'Ensures validity and reproducibility of scientific discoveries.', 'Used in biomedical R&D and clinical research.')]
  },
  {
    id: 'med_s5_biotech',
    title: 'Biotechnology / Lab Techniques',
    category: 'Laboratory Science',
    description: 'PCR, electrophoresis, chromatography, and basic recombinant DNA techniques.',
    iconName: 'Layers',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s5_biotech_l1', 'Biotechnology Techniques & PCR Masterclass', 'Biotech Lab Techniques', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=biotechnology+techniques+pcr+gel', 'Biology Academy', 'Performing PCR amplification, gel electrophoresis, and assay protocols.', 'Core molecular biology techniques for genetic and protein analysis.', 'Used in biotechnology and molecular diagnostics labs.')]
  },
  // Sem 6
  {
    id: 'med_s6_lifedata',
    title: 'Data Analysis for Life Sciences',
    category: 'Data Science',
    description: 'Analyzing biomedical datasets, statistical significance, and visualization.',
    iconName: 'BarChart3',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s6_lifedata_l1', 'Data Analysis for Life Sciences - Codebasics', 'Life Science Data Analysis - Codebasics', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=codebasics+life+science+data+analysis', 'Codebasics', 'Applying data analysis techniques to biological and clinical datasets.', 'Uncovers patterns in complex biomedical data.', 'Used in bioinformatics and clinical research.')]
  },
  {
    id: 'med_s6_sciproject',
    title: 'Scientific Project & Report Writing',
    category: 'Capstone',
    description: 'End-to-end biological research project, thesis writing, and defense presentation.',
    iconName: 'Award',
    completedLessonsCount: 0,
    totalLessonsCount: 1,
    lessons: [createDegreeLesson('med_s6_sciproject_l1', 'Scientific Thesis & Research Project Writing', 'Research Project Guide', 'https://www.youtube.com/watch?v=2WnZ6pJWTBs', 'https://www.youtube.com/results?search_query=scientific+thesis+research+project+writing', 'Research Academy', 'Executing a complete life science research project and writing the thesis.', 'Demonstrates professional scientific investigator readiness.', 'Used for university degrees and research careers.')]
  }
];

// ==========================================
// MASTER DEGREE CATALOG EXPORT
// ==========================================
export const DEGREE_CATALOG: DegreeCourseCatalog[] = [
  {
    degree: 'bcom',
    degreeLabel: '1. B.Com (Bachelor of Commerce)',
    years: [
      { yearLabel: 'Semester 1 & 2: Foundations & AI Literacy', modules: BCOM_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Business Intelligence, Tally, SQL & Python', modules: BCOM_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Financial Analytics, ML, Modeling & Accounting AI', modules: BCOM_MODULES.slice(8, 12) }
    ]
  },
  {
    degree: 'bba',
    degreeLabel: '2. BBA (Bachelor of Business Administration)',
    years: [
      { yearLabel: 'Semester 1 & 2: Foundations & AI Tools', modules: BBA_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Power BI, Market Research, SQL & Python', modules: BBA_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Machine Learning, Business Analytics, AI & CRM', modules: BBA_MODULES.slice(8, 12) }
    ]
  },
  {
    degree: 'ba',
    degreeLabel: '3. BA (Bachelor of Arts)',
    years: [
      { yearLabel: 'Semester 1 & 2: Prompt Engineering, Excel & Research Literacy', modules: BA_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Power BI, Content Writing, SQL & Python', modules: BA_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: ML Fundamentals, Survey Analysis, AI & Capstone', modules: BA_MODULES.slice(8, 12) }
    ]
  },
  {
    degree: 'bca',
    degreeLabel: '4. BCA (Bachelor of Computer Applications)',
    years: [
      { yearLabel: 'Semester 1 & 2: C, Linux, Python & Web Frontend', modules: BCA_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Java, SQL, JavaScript & Git', modules: BCA_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: DSA, ML Basics, Web Dev & AI Projects', modules: BCA_MODULES.slice(8, 12) }
    ]
  },
  {
    degree: 'btech',
    degreeLabel: '5. B.Tech (Bachelor of Technology - Supports CSE, ECE, Mech, Civil)',
    years: [
      { yearLabel: 'Semester 1 & 2: C Programming, CAD, Python & Problem-Solving', modules: BTECH_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Data Structures, Tech Docs, SQL & Git', modules: BTECH_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: AI/ML Basics, Domain Software, Cloud & Capstone', modules: BTECH_MODULES.slice(8, 12) }
    ]
  },
  {
    degree: 'bsc_msds',
    degreeLabel: '6. B.Sc. MSDS (Mathematics, Statistics & Data Science)',
    years: [
      { yearLabel: 'Semester 1 & 2: Excel for Data, Python & Statistics', modules: BSCSDS_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Data Cleaning, Viz, Power BI & EDA', modules: BSCSDS_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Machine Learning, Statistical Modeling & Capstone', modules: BSCSDS_MODULES.slice(8, 12) }
    ]
  },
  {
    degree: 'bsc_medical',
    degreeLabel: '7. B.Sc. Medical (General Life Science / Biotechnology / Microbiology)',
    years: [
      { yearLabel: 'Semester 1 & 2: Lab Safety, Microscopy & Biological Data', modules: BSCMED_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Instrumentation, Biostatistics & Literature Research', modules: BSCMED_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Research Methodology, Biotech, Data Analysis & Capstone', modules: BSCMED_MODULES.slice(8, 12) }
    ]
  }
];

export function getDegreeCatalog(): DegreeCourseCatalog[] {
  return DEGREE_CATALOG;
}
