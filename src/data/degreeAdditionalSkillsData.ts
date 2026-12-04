import { AdditionalSkillModule } from '../types';
import { VERIFIED_YOUTUBE_PLAYLISTS } from './verifiedYouTubePlaylists';
import {
  buildCourseModuleFromPlaylist,
  SkillModuleSeedMeta,
} from '../utils/youtubeCourseBuilder';

export interface DegreeCourseCatalog {
  degree: string;
  degreeLabel: string;
  years: {
    yearLabel: string;
    specializations?: string[];
    modules: AdditionalSkillModule[];
  }[];
}

function createModuleFromVerifiedPlaylist(seed: SkillModuleSeedMeta): AdditionalSkillModule {
  const key = seed.playlistKey || '';
  const playlist = VERIFIED_YOUTUBE_PLAYLISTS[key];
  if (!playlist) {
    return buildCourseModuleFromPlaylist(
      seed,
      null,
      `Playlist data for "${seed.title}" could not be loaded. Click Sync Playlist to retry.`
    );
  }
  return buildCourseModuleFromPlaylist(
    {
      ...seed,
      playlistId: playlist.playlistId,
      playlistUrl: playlist.playlistUrl,
    },
    playlist
  );
}

// ==========================================
// 1. B.COM — BACHELOR OF COMMERCE
// ==========================================
const BCOM_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s1_prompt',
    title: 'Prompt Engineering',
    category: 'AI & Technology',
    description: 'Master AI prompting fundamentals for business research and commercial writing.',
    iconName: 'Cpu',
    playlistKey: 'prompt_engineering',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s1_excel',
    title: 'Excel Basics',
    category: 'Spreadsheets',
    description: 'Complete beginner Excel course covering interface, formulas, SUM, AVERAGE, IF, and tables.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'excel_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s2_advexcel',
    title: 'Advanced Excel',
    category: 'Spreadsheets',
    description: 'Pivot tables, multi-table aggregation, lookup workflows, and financial reporting.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'advanced_excel',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s2_ailiteracy',
    title: 'AI Literacy & AI Tools',
    category: 'AI & Technology',
    description: 'Understanding LLMs, productivity AI tools, and ethical commercial AI usage.',
    iconName: 'Cpu',
    playlistKey: 'ai_literacy',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s3_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Power Query, DAX, data modeling, and interactive financial dashboards.',
    iconName: 'BarChart3',
    playlistKey: 'power_bi',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s3_tally',
    title: 'Tally Prime',
    category: 'Accounting Software',
    description: 'Company creation, ledger vouchers, inventory management, and GST in Tally Prime.',
    iconName: 'BookOpen',
    playlistKey: 'tally_prime',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s4_sql',
    title: 'SQL',
    category: 'Databases',
    description: 'Relational database queries, filtering, aggregation, and JOINS for commerce data.',
    iconName: 'Database',
    playlistKey: 'sql',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s4_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python syntax, variables, conditionals, loops, functions, and OOP for business automation.',
    iconName: 'Terminal',
    playlistKey: 'python_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s5_findata',
    title: 'Financial Data Analytics',
    category: 'Data Analytics',
    description: 'Quantitative financial analysis, returns, risk metrics, and Excel/Python modeling.',
    iconName: 'TrendingUp',
    playlistKey: 'financial_analytics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s5_ml',
    title: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence',
    description: 'Supervised learning, regression, and predicting financial trends.',
    iconName: 'Cpu',
    playlistKey: 'ml_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s6_finmodel',
    title: 'Financial Modelling',
    category: 'Finance',
    description: 'Building 3-statement financial models, DCF valuation, and scenario analysis.',
    iconName: 'Award',
    playlistKey: 'financial_modelling',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bcom_s6_aifinance',
    title: 'AI for Finance & Accounting',
    category: 'AI & Technology',
    description: 'AI-driven auditing, automated financial analysis, and smart accounting workflows.',
    iconName: 'Cpu',
    playlistKey: 'ai_finance',
  }),
];

// ==========================================
// 2. BBA — BACHELOR OF BUSINESS ADMINISTRATION
// ==========================================
const BBA_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'bba_s1_prompt',
    title: 'Prompt Engineering',
    category: 'AI & Technology',
    description: 'Prompt engineering for management communication and strategy.',
    iconName: 'Cpu',
    playlistKey: 'prompt_engineering',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s1_excel',
    title: 'Excel Basics',
    category: 'Spreadsheets',
    description: 'Fundamental spreadsheet operations for business administration.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'excel_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s2_advexcel',
    title: 'Advanced Excel',
    category: 'Spreadsheets',
    description: 'Advanced pivot tables, lookup analysis, and managerial reporting.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'advanced_excel',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s2_ailiteracy',
    title: 'AI Literacy & AI Tools',
    category: 'AI & Technology',
    description: 'Generative AI tools for marketing, operations, and management.',
    iconName: 'Cpu',
    playlistKey: 'ai_literacy',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s3_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Business intelligence dashboards and KPI tracking for executives.',
    iconName: 'BarChart3',
    playlistKey: 'power_bi',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s3_marketres',
    title: 'Market Research & Data Analysis',
    category: 'Business Analytics',
    description: 'Marketing analytics, customer insights, and quantitative market data analysis.',
    iconName: 'TrendingUp',
    playlistKey: 'market_research',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s4_sql',
    title: 'SQL',
    category: 'Databases',
    description: 'SQL queries and database extraction for business analysts.',
    iconName: 'Database',
    playlistKey: 'sql',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s4_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python fundamentals for business automation and data handling.',
    iconName: 'Terminal',
    playlistKey: 'python_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s5_ml',
    title: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence',
    description: 'Machine learning concepts for business forecasting and decision making.',
    iconName: 'Cpu',
    playlistKey: 'ml_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s5_bizanalytics',
    title: 'Business Analytics',
    category: 'Business Analytics',
    description: 'Applied business analytics, segmentation, and managerial optimization.',
    iconName: 'BarChart3',
    playlistKey: 'business_analytics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s6_aibiz',
    title: 'AI for Business',
    category: 'AI & Technology',
    description: 'Enterprise AI strategy, automation ROI, and generative AI adoption.',
    iconName: 'Cpu',
    playlistKey: 'ai_business',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bba_s6_crm',
    title: 'CRM & Business Automation',
    category: 'Operations',
    description: 'Customer relationship management systems and sales workflow automation.',
    iconName: 'Layers',
    playlistKey: 'crm_automation',
  }),
];

// ==========================================
// 3. BA — BACHELOR OF ARTS
// ==========================================
const BA_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'ba_s1_prompt',
    title: 'Prompt Engineering',
    category: 'AI & Technology',
    description: 'Prompt engineering for humanities research and digital archives.',
    iconName: 'Cpu',
    playlistKey: 'prompt_engineering',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s1_excel',
    title: 'Excel Basics',
    category: 'Spreadsheets',
    description: 'Spreadsheet organization for qualitative and demographic survey data.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'excel_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s2_advexcel',
    title: 'Advanced Excel',
    category: 'Spreadsheets',
    description: 'Advanced data manipulation and pivot summaries for research reports.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'advanced_excel',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s2_ailiteracy',
    title: 'AI Literacy & AI Tools',
    category: 'AI & Technology',
    description: 'AI tools for writing support, source evaluation, and literature review.',
    iconName: 'Cpu',
    playlistKey: 'ai_literacy',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s3_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Visualizing survey and census data using Power BI dashboards.',
    iconName: 'BarChart3',
    playlistKey: 'power_bi',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s3_contentwriting',
    title: 'Content Writing & Digital Research',
    category: 'Digital Media',
    description: 'Professional content creation, SEO writing, and online digital research.',
    iconName: 'Globe',
    playlistKey: 'content_writing',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s4_sql',
    title: 'SQL Basics',
    category: 'Databases',
    description: 'SQL queries to retrieve records from structured archive and survey databases.',
    iconName: 'Database',
    playlistKey: 'sql',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s4_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python fundamentals for text processing and digital humanities.',
    iconName: 'Terminal',
    playlistKey: 'python_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s5_ml',
    title: 'Machine Learning Fundamentals',
    category: 'Artificial Intelligence',
    description: 'Introduction to machine learning for text and social data analysis.',
    iconName: 'Cpu',
    playlistKey: 'ml_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s5_survey',
    title: 'Survey & Data Analysis',
    category: 'Research Methods',
    description: 'Designing questionnaires, conducting surveys, and statistical analysis in SPSS.',
    iconName: 'BookOpen',
    playlistKey: 'survey_analysis',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s6_airesearch',
    title: 'AI for Research',
    category: 'AI & Technology',
    description: 'AI tools for academic synthesis, citations, and structured research workflows.',
    iconName: 'Cpu',
    playlistKey: 'ai_research',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'ba_s6_project',
    title: 'Digital Project & Report Development',
    category: 'Capstone',
    description: 'End-to-end digital project creation, slide storytelling, and report presentation.',
    iconName: 'Award',
    playlistKey: 'digital_project',
  }),
];

// ==========================================
// 4. BCA — BACHELOR OF COMPUTER APPLICATIONS
// ==========================================
const BCA_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'bca_s1_c',
    title: 'C Programming',
    category: 'Programming',
    description: 'C syntax, pointers, memory allocation, arrays, and functions.',
    iconName: 'Terminal',
    playlistKey: 'c_programming',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s1_linux',
    title: 'Computer Fundamentals & Linux',
    category: 'Systems & OS',
    description: 'Operating systems, shell navigation, and Linux terminal commands.',
    iconName: 'Cpu',
    playlistKey: 'linux_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s2_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python syntax, control flow, functions, file handling, and OOP.',
    iconName: 'Terminal',
    playlistKey: 'python_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s2_htmlcss',
    title: 'HTML & CSS',
    category: 'Web Development',
    description: 'Semantic HTML5, CSS styling, layout design, and responsive web pages.',
    iconName: 'Globe',
    playlistKey: 'html_css',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s3_java',
    title: 'Java Programming',
    category: 'Programming',
    description: 'Object-oriented programming in Java, classes, inheritance, and data structures.',
    iconName: 'Terminal',
    playlistKey: 'java_programming',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s3_sql',
    title: 'SQL & Database Management',
    category: 'Databases',
    description: 'Relational database design, SQL queries, joins, window functions, and optimization.',
    iconName: 'Database',
    playlistKey: 'sql',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s4_js',
    title: 'JavaScript',
    category: 'Web Development',
    description: 'JavaScript ES6+, DOM manipulation, asynchronous programming, and APIs.',
    iconName: 'Globe',
    playlistKey: 'javascript',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s4_git',
    title: 'Git & GitHub',
    category: 'Developer Tools',
    description: 'Version control, branching, pull requests, and collaborative coding.',
    iconName: 'GitBranch',
    playlistKey: 'git_github',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s5_dsa',
    title: 'Data Structures & Algorithms',
    category: 'Computer Science',
    description: 'Arrays, linked lists, trees, graphs, hash tables, and algorithmic complexity.',
    iconName: 'Layers',
    playlistKey: 'dsa',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s5_mlbasics',
    title: 'Machine Learning Basics',
    category: 'Artificial Intelligence',
    description: 'Supervised and unsupervised learning algorithms and model evaluation.',
    iconName: 'Cpu',
    playlistKey: 'ml_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s6_webdev',
    title: 'Web Development',
    category: 'Web Development',
    description: 'Full-stack web development with frontend, backend, and REST APIs.',
    iconName: 'Globe',
    playlistKey: 'web_dev',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'bca_s6_aiproject',
    title: 'AI & Python Project Development',
    category: 'Capstone',
    description: 'End-to-end Python & AI software projects ready for developer portfolios.',
    iconName: 'Award',
    playlistKey: 'ai_python_project',
  }),
];

// ==========================================
// 5. B.TECH — BACHELOR OF TECHNOLOGY
// ==========================================
const BTECH_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'btech_s1_c',
    title: 'C Programming',
    category: 'Programming',
    description: 'C syntax, loops, functions, pointers, and memory management for engineers.',
    iconName: 'Terminal',
    playlistKey: 'c_programming',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s1_cad',
    title: 'Engineering Drawing Tools (CAD Basics)',
    category: 'Engineering Design',
    description: 'Introduction to Computer-Aided Design (CAD), 2D drafting, and engineering drawings.',
    iconName: 'Layers',
    playlistKey: 'cad_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s2_python',
    title: 'Python Programming',
    category: 'Programming',
    description: 'Python programming for engineering computations and automation.',
    iconName: 'Terminal',
    playlistKey: 'python_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s2_problemsolving',
    title: 'Engineering Problem-Solving',
    category: 'Engineering Logic',
    description: 'Algorithmic thinking, flowcharts, pseudocode, and structured decomposition.',
    iconName: 'Cpu',
    playlistKey: 'eng_problemsolving',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s3_dsa',
    title: 'Data Structures',
    category: 'Computer Science',
    description: 'Arrays, stacks, queues, trees, and graphs for efficient data handling.',
    iconName: 'Layers',
    playlistKey: 'dsa',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s3_docs',
    title: 'Technical Documentation',
    category: 'Communication',
    description: 'Writing engineering specifications, user manuals, and technical reports.',
    iconName: 'FileText',
    playlistKey: 'tech_docs',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s4_sql',
    title: 'SQL & Database',
    category: 'Databases',
    description: 'Relational database design and SQL queries for engineering systems.',
    iconName: 'Database',
    playlistKey: 'sql',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s4_git',
    title: 'Git & GitHub',
    category: 'Developer Tools',
    description: 'Version control workflows, branching, and repository management.',
    iconName: 'GitBranch',
    playlistKey: 'git_github',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s5_aiml',
    title: 'AI & Machine Learning Basics',
    category: 'Artificial Intelligence',
    description: 'Introduction to AI models, machine learning algorithms, and engineering use cases.',
    iconName: 'Cpu',
    playlistKey: 'ml_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s5_domain',
    title: 'Domain-Specific Software',
    category: 'Engineering Tools',
    description: 'Engineering computation, numerical simulation, and MATLAB modeling.',
    iconName: 'Layers',
    playlistKey: 'domain_matlab',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s6_cloud',
    title: 'Cloud Computing Basics',
    category: 'Cloud & Infrastructure',
    description: 'Cloud architecture, AWS fundamentals, networking, and scalable deployment.',
    iconName: 'Cloud',
    playlistKey: 'cloud_computing',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'btech_s6_project',
    title: 'Engineering Project Development',
    category: 'Capstone',
    description: 'End-to-end engineering project planning, scheduling, execution, and delivery.',
    iconName: 'Award',
    playlistKey: 'eng_project',
  }),
];

// ==========================================
// 6. B.SC. MSDS — MATH, STATS & DATA SCIENCE
// ==========================================
const BSCSDS_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'msds_s1_excel',
    title: 'Excel for Data',
    category: 'Spreadsheets',
    description: 'Spreadsheet mastery, data cleaning, lookup formulas, and analytical tables.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'excel_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s1_python',
    title: 'Python Basics',
    category: 'Programming',
    description: 'Python syntax, data structures, functions, and OOP for data science.',
    iconName: 'Terminal',
    playlistKey: 'python_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s2_stats',
    title: 'Statistics with Python',
    category: 'Data Science',
    description: 'Data frames, quantitative aggregations, and statistical exploration in Python.',
    iconName: 'BarChart3',
    playlistKey: 'stats_python',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s2_sql',
    title: 'SQL Basics',
    category: 'Databases',
    description: 'Relational database queries, filtering, joins, and analytical aggregations.',
    iconName: 'Database',
    playlistKey: 'sql',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s3_cleaning',
    title: 'Data Cleaning',
    category: 'Data Science',
    description: 'Handling missing values, duplicate removal, sorting, and Pandas manipulation.',
    iconName: 'Layers',
    playlistKey: 'data_cleaning',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s3_viz',
    title: 'Data Visualization',
    category: 'Data Science',
    description: 'Matplotlib, Seaborn, NumPy, and creating insightful exploratory charts.',
    iconName: 'BarChart3',
    playlistKey: 'data_viz',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s4_powerbi',
    title: 'Power BI',
    category: 'Business Intelligence',
    description: 'Power BI data modeling, DAX measures, and interactive dashboards.',
    iconName: 'BarChart3',
    playlistKey: 'power_bi',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s4_eda',
    title: 'Exploratory Data Analysis',
    category: 'Data Science',
    description: 'Statistical summaries, distributions, and exploratory pattern discovery.',
    iconName: 'TrendingUp',
    playlistKey: 'eda',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s5_ml',
    title: 'Machine Learning',
    category: 'Artificial Intelligence',
    description: 'Regression, classification, clustering, feature engineering, and model tuning.',
    iconName: 'Cpu',
    playlistKey: 'ml_fundamentals',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s5_statsmodel',
    title: 'Statistical Modelling',
    category: 'Data Science',
    description: 'Linear regression, multiple regression, R-squared, and statistical inference.',
    iconName: 'BarChart3',
    playlistKey: 'stats_model',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s6_advanalytics',
    title: 'Advanced Data Analytics',
    category: 'Data Science',
    description: 'Time series forecasting, seasonality decomposition, and predictive analytics.',
    iconName: 'TrendingUp',
    playlistKey: 'adv_analytics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'msds_s6_project',
    title: 'Data Science Project',
    category: 'Capstone',
    description: 'End-to-end data science capstone projects from ingestion to deployment.',
    iconName: 'Award',
    playlistKey: 'ds_project',
  }),
];

// ==========================================
// 7. B.SC. MEDICAL — GENERAL LIFE SCIENCE
// ==========================================
const BSCMED_MODULES: AdditionalSkillModule[] = [
  createModuleFromVerifiedPlaylist({
    id: 'med_s1_safety',
    title: 'Laboratory Safety & Documentation',
    category: 'Laboratory Science',
    description: 'Biosafety levels, chemical hygiene, PPE, waste disposal, and lab record keeping.',
    iconName: 'ShieldCheck',
    playlistKey: 'lab_safety',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s1_scicomm',
    title: 'Scientific Communication',
    category: 'Communication',
    description: 'Writing scientific papers, structuring abstracts, and presenting biomedical data.',
    iconName: 'FileText',
    playlistKey: 'sci_comm',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s2_microscopy',
    title: 'Microscopy Techniques',
    category: 'Laboratory Science',
    description: 'Brightfield, phase contrast, fluorescence, and electron microscopy principles.',
    iconName: 'Layers',
    playlistKey: 'microscopy',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s2_datarec',
    title: 'Biological Data Recording',
    category: 'Data Science',
    description: 'Recording biological observations, biostatistics workflows, and experimental logs.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'bio_data',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s3_instru',
    title: 'Laboratory Instrumentation',
    category: 'Laboratory Science',
    description: 'Spectrophotometers, chromatography, pH measurement, and analytical lab tools.',
    iconName: 'Cpu',
    playlistKey: 'lab_instru',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s3_biostats',
    title: 'Basic Biostatistics',
    category: 'Data Science',
    description: 'Distributions, p-values, t-tests, ANOVA, and biological data interpretation.',
    iconName: 'BarChart3',
    playlistKey: 'biostats',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s4_litresearch',
    title: 'Scientific Literature Research',
    category: 'Research Methods',
    description: 'Searching PubMed, MeSH terms, evaluating peer-reviewed papers, and citations.',
    iconName: 'BookOpen',
    playlistKey: 'lit_research',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s4_sciexcel',
    title: 'Excel for Scientific Data',
    category: 'Spreadsheets',
    description: 'Spreadsheet analysis for assay tables, formulas, charts, and calculations.',
    iconName: 'FileSpreadsheet',
    playlistKey: 'excel_basics',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s5_resmethod',
    title: 'Research Methodology',
    category: 'Research Methods',
    description: 'Experimental design, controls, sampling, and structured research execution.',
    iconName: 'TrendingUp',
    playlistKey: 'res_method',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s5_biotech',
    title: 'Biotechnology / Lab Techniques',
    category: 'Laboratory Science',
    description: 'PCR, gel electrophoresis, blotting, and molecular biology laboratory methods.',
    iconName: 'Layers',
    playlistKey: 'biotech_lab',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s6_lifedata',
    title: 'Data Analysis for Life Sciences',
    category: 'Data Science',
    description: 'Bioinformatics scripting and analyzing biological datasets in Python.',
    iconName: 'BarChart3',
    playlistKey: 'life_data',
  }),
  createModuleFromVerifiedPlaylist({
    id: 'med_s6_sciproject',
    title: 'Scientific Project & Report Writing',
    category: 'Capstone',
    description: 'End-to-end biological research paper writing, structuring, and presentation.',
    iconName: 'Award',
    playlistKey: 'sci_project',
  }),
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
      { yearLabel: 'Semester 5 & 6: Financial Analytics, ML, Modeling & Accounting AI', modules: BCOM_MODULES.slice(8, 12) },
    ],
  },
  {
    degree: 'bba',
    degreeLabel: '2. BBA (Bachelor of Business Administration)',
    years: [
      { yearLabel: 'Semester 1 & 2: Foundations & AI Tools', modules: BBA_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Power BI, Market Research, SQL & Python', modules: BBA_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Machine Learning, Business Analytics, AI & CRM', modules: BBA_MODULES.slice(8, 12) },
    ],
  },
  {
    degree: 'ba',
    degreeLabel: '3. BA (Bachelor of Arts)',
    years: [
      { yearLabel: 'Semester 1 & 2: Prompt Engineering, Excel & Research Literacy', modules: BA_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Power BI, Content Writing, SQL & Python', modules: BA_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: ML Fundamentals, Survey Analysis, AI & Capstone', modules: BA_MODULES.slice(8, 12) },
    ],
  },
  {
    degree: 'bca',
    degreeLabel: '4. BCA (Bachelor of Computer Applications)',
    years: [
      { yearLabel: 'Semester 1 & 2: C, Linux, Python & Web Frontend', modules: BCA_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Java, SQL, JavaScript & Git', modules: BCA_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: DSA, ML Basics, Web Dev & AI Projects', modules: BCA_MODULES.slice(8, 12) },
    ],
  },
  {
    degree: 'btech',
    degreeLabel: '5. B.Tech (Bachelor of Technology - Supports CSE, ECE, Mech, Civil)',
    years: [
      { yearLabel: 'Semester 1 & 2: C Programming, CAD, Python & Problem-Solving', modules: BTECH_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Data Structures, Tech Docs, SQL & Git', modules: BTECH_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: AI/ML Basics, Domain Software, Cloud & Capstone', modules: BTECH_MODULES.slice(8, 12) },
    ],
  },
  {
    degree: 'bsc_msds',
    degreeLabel: '6. B.Sc. MSDS (Mathematics, Statistics & Data Science)',
    years: [
      { yearLabel: 'Semester 1 & 2: Excel for Data, Python & Statistics', modules: BSCSDS_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Data Cleaning, Viz, Power BI & EDA', modules: BSCSDS_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Machine Learning, Statistical Modeling & Capstone', modules: BSCSDS_MODULES.slice(8, 12) },
    ],
  },
  {
    degree: 'bsc_medical',
    degreeLabel: '7. B.Sc. Medical (General Life Science / Biotechnology / Microbiology)',
    years: [
      { yearLabel: 'Semester 1 & 2: Lab Safety, Microscopy & Biological Data', modules: BSCMED_MODULES.slice(0, 4) },
      { yearLabel: 'Semester 3 & 4: Instrumentation, Biostatistics & Literature Research', modules: BSCMED_MODULES.slice(4, 8) },
      { yearLabel: 'Semester 5 & 6: Research Methodology, Biotech, Data Analysis & Capstone', modules: BSCMED_MODULES.slice(8, 12) },
    ],
  },
];

export function getDegreeCatalog(): DegreeCourseCatalog[] {
  return DEGREE_CATALOG;
}

export function resolveDegreeSkillsEntry(
  catalog: DegreeCourseCatalog[],
  degreeKey?: string,
  contextText?: string
): DegreeCourseCatalog {
  const key = (degreeKey || '').toLowerCase();
  if (key === 'bsc') {
    const lowerCtx = (contextText || '').toLowerCase();
    const isMedical =
      /\b(medical|biotech|microbio|life science|biology|botany|zoology|nursing|pharm|bipc)\b/.test(
        lowerCtx
      );
    const target = isMedical ? 'bsc_medical' : 'bsc_msds';
    return catalog.find((d) => d.degree === target) || catalog[5] || catalog[0];
  }
  if (key === 'mba') {
    return catalog.find((d) => d.degree === 'bba') || catalog[1] || catalog[0];
  }
  return catalog.find((d) => d.degree === key) || catalog[0];
}

