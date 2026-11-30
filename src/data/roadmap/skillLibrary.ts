import { RoadmapSkillNode, SkillFreeResource, SkillLearningTopic, ToolWithPurpose } from '../../types/careerRoadmapTypes';

export function ytSearchResource(title: string, query: string): SkillFreeResource {
  return {
    title,
    provider: 'YouTube Learning Search',
    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    resourceType: 'Video Search'
  };
}

export interface SkillModuleTemplate {
  aboutSkill: string;
  whatToLearn: string[];
  learningGuidance: SkillLearningTopic[];
  freeResources: SkillFreeResource[];
  practicalActivity: {
    title: string;
    steps: string[];
    outcome: string;
  };
}

export const SKILL_TEMPLATES: Record<string, SkillModuleTemplate> = {
  excel_fundamentals: {
    aboutSkill:
      'Microsoft Excel (and Google Sheets) is a spreadsheet tool used to store, organize, calculate, clean, and visualize tabular data using rows, columns, formulas, and charts.',
    whatToLearn: [
      'What rows, columns, cells, ranges, and structured Excel Tables mean',
      'Sorting and filtering datasets without breaking row alignment',
      'Basic arithmetic formulas (=A1+B1) and relative vs. absolute cell references ($A$1)',
      'Core functions: SUM, AVERAGE, COUNT, COUNTA, MIN, MAX, and IF',
      'Basic data formatting (currency, dates, percentages) and simple column/line charts'
    ],
    learningGuidance: [
      {
        heading: '1. Rows, Columns, Tables & Datasets',
        explanation:
          'A dataset is organized like a grid: each column represents one attribute (such as Date, Student Name, or Sales Amount) and each row represents one complete record. Converting a plain range into an Excel Table (Ctrl+T) keeps headers sticky, auto-expands formulas, and prevents partial-column sorting mistakes.',
        keyConcepts: ['Cell address (B4)', 'Header row', 'Structured Excel Table (Ctrl+T)', 'Data types: Text, Number, Date']
      },
      {
        heading: '2. Sorting & Filtering',
        explanation:
          'Sorting arranges records from highest-to-lowest or A-to-Z (for example, sorting sales by revenue or marks by rank). Filtering temporarily hides rows that do not match your condition—such as viewing only transactions from Hyderabad or only expenses above ₹5,000—without deleting data.',
        keyConcepts: ['Multi-level sort', 'Filter by text/number/date', 'Search filter', 'Clearing filters safely']
      },
      {
        heading: '3. Basic Formulas & Important Functions',
        explanation:
          'Every formula starts with an equals sign (=). Instead of typing numbers manually, reference cells so totals update automatically when inputs change. Essential functions include SUM (totals), AVERAGE (mean), COUNT (numeric cells), COUNTA (non-empty cells), and IF (decision logic like Pass/Fail or On-Budget/Over-Budget).',
        keyConcepts: ['=SUM(B2:B20)', '=AVERAGE(C2:C20)', '=IF(D2>=40, "Pass", "Review")', 'Absolute reference ($B$2)']
      },
      {
        heading: '4. Intro Charts & Visual Checks',
        explanation:
          'Bar/column charts compare categories, line charts show trends over time, and conditional formatting highlights outliers (like low attendance or high expenses) visually in seconds.',
        keyConcepts: ['Column vs Line charts', 'Conditional formatting', 'Clear chart titles & axis labels']
      }
    ],
    freeResources: [
      {
        title: 'Excel Video Training Center',
        provider: 'Microsoft Support',
        url: 'https://support.microsoft.com/en-us/excel',
        resourceType: 'Official Docs'
      },
      {
        title: 'Spreadsheet Fundamentals Guide',
        provider: 'GCFGlobal',
        url: 'https://edu.gcfglobal.org/en/excel/',
        resourceType: 'Free Course'
      },
      ytSearchResource('Excel Basics for Beginners (Formulas, Tables & Sorting)', 'Microsoft Excel basics formulas tables sorting filtering beginners')
    ],
    practicalActivity: {
      title: 'Monthly Personal or Club Expense Sheet',
      steps: [
        'Create a 25-row dataset with columns: Date, Category, Item, Payment Mode, and Amount.',
        'Convert the range into an Excel Table (Ctrl+T) and sort by Amount descending.',
        'Use SUM, AVERAGE, COUNT, and an IF formula tagging items over ₹1,000 as "High Spend".',
        'Insert a column chart comparing total spending by Category.'
      ],
      outcome: 'A clean, formula-driven spreadsheet that updates totals and charts automatically.'
    }
  },

  excel_intermediate: {
    aboutSkill:
      'Intermediate Excel turns messy raw spreadsheets into reliable summary reports using data cleaning functions, lookup formulas, Pivot Tables, and multi-chart dashboards.',
    whatToLearn: [
      'Data cleaning: removing duplicates, TRIM, PROPER, Text-to-Columns, handling blanks & date mismatches',
      'Lookup and conditional functions: XLOOKUP / VLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, IFERROR',
      'Building Pivot Tables to summarize thousands of rows in seconds without writing long formulas',
      'Interactive Slicers and clean executive charts for reporting'
    ],
    learningGuidance: [
      {
        heading: '1. Data Cleaning Before Analysis',
        explanation:
          'Real workplace files contain extra spaces, mixed casing ("mumbai" vs "MUMBAI"), duplicate rows, and dates stored as text. Cleaning first prevents wrong totals: use Remove Duplicates, TRIM() for stray spaces, Text-to-Columns for splitting combined fields, and Find & Replace carefully.',
        keyConcepts: ['TRIM & CLEAN', 'Remove Duplicates', 'Text-to-Columns', 'Handling blank/N/A cells']
      },
      {
        heading: '2. Lookup & Conditional Aggregation Functions',
        explanation:
          'When product prices live in Sheet 1 and orders live in Sheet 2, XLOOKUP (or VLOOKUP / INDEX-MATCH) matches records by Product ID. SUMIFS and COUNTIFS calculate totals under multiple rules—such as total revenue for "North Region" in "March". Wrap lookups in IFERROR() to handle missing IDs cleanly.',
        keyConcepts: ['XLOOKUP / VLOOKUP', 'SUMIFS & COUNTIFS', 'IFERROR handling']
      },
      {
        heading: '3. Pivot Tables & Visual Reporting',
        explanation:
          'Pivot Tables group thousands of rows dynamically by drag-and-drop: put Categories in Rows, Regions in Columns, and Revenue in Values. Add Pivot Charts and Slicers so managers can filter reports with one click.',
        keyConcepts: ['Pivot Table Rows/Columns/Values', 'Grouping dates by Month/Quarter', 'Slicers & Pivot Charts']
      }
    ],
    freeResources: [
      {
        title: 'PivotTables & XLOOKUP Documentation',
        provider: 'Microsoft Learn',
        url: 'https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576',
        resourceType: 'Official Docs'
      },
      ytSearchResource('Excel Data Cleaning, XLOOKUP & Pivot Tables Tutorial', 'Excel data cleaning XLOOKUP SUMIFS Pivot Table tutorial')
    ],
    practicalActivity: {
      title: 'Clean & Summarize a 500-Row Sales Dataset',
      steps: [
        'Download or create a sample orders sheet with intentional duplicates, extra spaces, and missing regions.',
        'Clean text with TRIM/PROPER, remove duplicate order IDs, and enrich product categories via XLOOKUP.',
        'Build a Pivot Table summarizing monthly revenue by category and region, plus a Slicer-linked Pivot Chart.'
      ],
      outcome: 'Ability to clean raw CSV exports and generate reliable Pivot-based summary tables.'
    }
  },

  power_bi: {
    aboutSkill:
      'Microsoft Power BI is a business intelligence platform used to import data from files or databases, clean it via Power Query, model table relationships, calculate KPIs with DAX, and build interactive dashboards.',
    whatToLearn: [
      'What Power BI Desktop is and how organizations use it for recurring reporting',
      'Importing CSV, Excel, and database tables and transforming them in Power Query',
      'Data modelling: Star Schema (Fact vs. Dimension tables) and one-to-many relationships',
      'Writing core DAX measures (SUM, DIVIDE, CALCULATE, YoY % change) for KPI cards',
      'Designing clean interactive dashboards with slicers, drill-downs, and clear visual hierarchy'
    ],
    learningGuidance: [
      {
        heading: '1. Data Import & Power Query Cleaning',
        explanation:
          'Instead of editing raw Excel files manually every week, Power BI connects to source files and records repeatable cleaning steps inside Power Query (promoting headers, fixing data types, splitting columns, removing nulls, unpivoting columns). Clicking "Refresh" re-runs all cleaning automatically.',
        keyConcepts: ['Get Data connectors', 'Power Query Applied Steps', 'Unpivot & Split columns', 'Data types']
      },
      {
        heading: '2. Data Modelling & Table Relationships',
        explanation:
          'Rather than putting everything into one giant flat spreadsheet, professionals keep transaction tables (Fact Sales) separate from lookup tables (Dim Customers, Dim Products, Dim Date) and link them with one-to-many (1:*) relationships in Model View.',
        keyConcepts: ['Fact vs Dimension tables', 'Primary & Foreign keys', '1-to-Many relationships', 'Dedicated Date table']
      },
      {
        heading: '3. KPIs & DAX Fundamentals',
        explanation:
          'DAX (Data Analysis Expressions) creates dynamic calculations called Measures that respond to whatever filter or slicer the user clicks. Start with Total Revenue = SUM(Sales[Amount]), Profit Margin = DIVIDE([Total Profit], [Total Revenue]), and CALCULATE() for filtered KPIs.',
        keyConcepts: ['Measures vs Calculated Columns', 'SUM & DIVIDE', 'CALCULATE', 'KPI cards']
      },
      {
        heading: '4. Visualizations & Executive Dashboard Design',
        explanation:
          'Place 3–4 headline KPI cards at the top, trends and comparisons in the middle, and detailed breakdown tables at the bottom. Choose the right chart (line for time, bar for categories, avoid cluttered 3D pie charts) and add Slicers for Date, Region, or Category.',
        keyConcepts: ['Visual hierarchy', 'Cross-filtering', 'Slicers & Drill-through', 'Color-blind safe palettes']
      }
    ],
    freeResources: [
      {
        title: 'Get Started with Microsoft Power BI',
        provider: 'Microsoft Learn',
        url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi',
        resourceType: 'Free Course'
      },
      ytSearchResource('Power BI Full Beginner Course (Power Query, Modelling & DAX)', 'Power BI full course Power Query data modeling DAX dashboard')
    ],
    practicalActivity: {
      title: '3-Table Interactive Business KPI Dashboard',
      steps: [
        'Import Orders, Products, and Regions tables into Power BI Desktop.',
        'Clean column types and trim whitespace in Power Query.',
        'Connect tables in Model View via Product_ID and Region_ID.',
        'Create 3 DAX measures (Total Sales, Order Count, Average Order Value) and build a 1-page interactive report with slicers.'
      ],
      outcome: 'A refreshable interactive BI report backed by a clean multi-table data model.'
    }
  },

  sql_databases: {
    aboutSkill:
      'SQL (Structured Query Language) is the standard language for querying, filtering, joining, and aggregating structured data stored in relational databases like PostgreSQL and MySQL.',
    whatToLearn: [
      'Relational database concepts: tables, primary keys, foreign keys, and schemas',
      'Core queries: SELECT, WHERE, ORDER BY, LIMIT, DISTINCT',
      'Aggregations: COUNT, SUM, AVG, MIN, MAX with GROUP BY and HAVING',
      'Combining tables accurately using INNER JOIN, LEFT JOIN, and understanding duplicate risks',
      'Intermediate SQL: Subqueries, CTEs (WITH), CASE statements, and Window Functions (RANK, ROW_NUMBER)'
    ],
    learningGuidance: [
      {
        heading: '1. Querying & Filtering Data (SELECT & WHERE)',
        explanation:
          'Databases store millions of rows—too big for Excel. SQL lets you request only the exact columns and filtered rows you need using SELECT, WHERE (=, >, IN, BETWEEN, LIKE), and ORDER BY.',
        keyConcepts: ['SELECT & FROM', 'WHERE filtering', 'AND / OR / IN / LIKE', 'ORDER BY & LIMIT']
      },
      {
        heading: '2. Summarizing with GROUP BY & HAVING',
        explanation:
          'GROUP BY collapses rows into category summaries—such as total revenue per city or average marks per department. WHERE filters individual rows before grouping, while HAVING filters groups after aggregation.',
        keyConcepts: ['COUNT(*), SUM(), AVG()', 'GROUP BY', 'WHERE vs HAVING']
      },
      {
        heading: '3. Combining Tables with JOINs & CTEs',
        explanation:
          'Real company data is split across Orders, Customers, and Products tables. INNER JOIN returns matching rows across tables; LEFT JOIN keeps all rows from the primary table even if a match is missing. CTEs (WITH clauses) break complex multi-step queries into readable blocks.',
        keyConcepts: ['INNER JOIN vs LEFT JOIN', 'Primary & Foreign keys', 'CTEs (WITH)', 'Window functions (RANK / OVER)']
      }
    ],
    freeResources: [
      {
        title: 'SQLBolt Interactive Lessons',
        provider: 'SQLBolt',
        url: 'https://sqlbolt.com/',
        resourceType: 'Free Course'
      },
      {
        title: 'PostgreSQL Tutorial',
        provider: 'PostgreSQL',
        url: 'https://www.postgresql.org/docs/current/tutorial.html',
        resourceType: 'Official Docs'
      },
      ytSearchResource('SQL for Data Analysis & Software Engineers', 'SQL full tutorial SELECT JOIN GROUP BY CTE window functions')
    ],
    practicalActivity: {
      title: '15 Business Questions Answered in SQL',
      steps: [
        'Use a sample e-commerce or student database (Orders, Customers, Products).',
        'Write queries for top 5 revenue products, repeat customer count, and monthly revenue trends.',
        'Practice at least 3 LEFT JOIN queries and 1 CTE with RANK() to find top items per category.'
      ],
      outcome: 'Confidence writing clean, accurate SQL queries for interviews and workplace reporting.'
    }
  },

  python_programming: {
    aboutSkill:
      'Python is a readable, versatile programming language used across software engineering, data analysis, machine learning, automation, and scientific research.',
    whatToLearn: [
      'Variables, data types, conditionals (if/elif/else), and loops (for/while)',
      'Core data structures: lists, dictionaries, tuples, and sets',
      'Writing reusable functions, handling files (CSV/JSON), and error handling (try/except)',
      'Using libraries and virtual environments (pip/venv) for real projects'
    ],
    learningGuidance: [
      {
        heading: '1. Core Syntax, Logic & Data Structures',
        explanation:
          'Python reads almost like plain English. Master variables, loops, and especially Lists (ordered collections) and Dictionaries (key-value lookups like JSON records), because almost every real script processes lists of dictionaries.',
        keyConcepts: ['Variables & Types', 'Loops & Conditionals', 'Lists & Dictionaries', 'List Comprehensions']
      },
      {
        heading: '2. Functions, Files & Modular Code',
        explanation:
          'Functions package repeatable logic with clear inputs and outputs. Learning to read/write CSV and JSON files plus catching errors with try/except prepares you to automate real tasks safely.',
        keyConcepts: ['def functions & return values', 'Reading CSV / JSON files', 'try / except error handling']
      },
      {
        heading: '3. Libraries & Problem Solving',
        explanation:
          'Depending on your career path, Python expands through specialized packages—Pandas/NumPy for data, FastAPI/Django for backend web apps, PyTorch/scikit-learn for ML, or Biopython/SciPy for science.',
        keyConcepts: ['Virtual environments (venv)', 'pip package management', 'Domain libraries']
      }
    ],
    freeResources: [
      {
        title: 'Official Python Tutorial',
        provider: 'Python.org',
        url: 'https://docs.python.org/3/tutorial/',
        resourceType: 'Official Docs'
      },
      {
        title: 'Scientific Computing with Python',
        provider: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/',
        resourceType: 'Free Course'
      },
      ytSearchResource('Python Programming Full Course for Beginners', 'Python programming for beginners functions lists dictionaries projects')
    ],
    practicalActivity: {
      title: 'CSV Summary & Automation Script',
      steps: [
        'Write a Python script that reads a CSV file of expenses or student records.',
        'Compute category totals and averages using dictionaries and functions.',
        'Export a clean summary JSON or CSV report with proper error handling for missing values.'
      ],
      outcome: 'Working Python script automating tabular data processing.'
    }
  },

  python_data_analysis: {
    aboutSkill:
      'Using Python libraries—Pandas, NumPy, Matplotlib, and Seaborn—to inspect, clean, transform, statistically summarize, and visualize datasets far larger than spreadsheets can handle.',
    whatToLearn: [
      'Loading and inspecting DataFrames with Pandas (head, info, describe, shape)',
      'Handling missing values, outliers, data types, and merging datasets',
      'Grouping, filtering, and creating derived features in Pandas',
      'Exploratory Data Analysis (EDA) charts with Matplotlib and Seaborn'
    ],
    learningGuidance: [
      {
        heading: '1. Pandas DataFrames & Inspection',
        explanation:
          'A Pandas DataFrame is like an Excel sheet inside Python memory, capable of processing hundreds of thousands of rows cleanly. Always inspect df.info(), df.isna().sum(), and df.describe() first before drawing conclusions.',
        keyConcepts: ['pd.read_csv()', 'df.info() & df.describe()', 'loc / iloc filtering', 'Boolean indexing']
      },
      {
        heading: '2. Cleaning, Merging & Groupby',
        explanation:
          'Use fillna()/dropna() thoughtfully, convert date strings with pd.to_datetime(), merge lookup tables with pd.merge(), and aggregate metrics with df.groupby().',
        keyConcepts: ['pd.to_datetime()', 'pd.merge()', 'df.groupby().agg()', 'Handling missing values']
      },
      {
        heading: '3. Exploratory Visualization',
        explanation:
          'Plot histograms, boxplots, scatter plots, and correlation heatmaps using Matplotlib/Seaborn to discover distributions, anomalies, and relationships.',
        keyConcepts: ['Histograms & Boxplots', 'Scatter plots', 'Seaborn heatmaps']
      }
    ],
    freeResources: [
      {
        title: 'Pandas Getting Started Tutorials',
        provider: 'Pandas Docs',
        url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/',
        resourceType: 'Official Docs'
      },
      {
        title: 'Data Analysis with Python',
        provider: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/',
        resourceType: 'Free Course'
      },
      ytSearchResource('Python Pandas & Exploratory Data Analysis Tutorial', 'Python Pandas NumPy Matplotlib exploratory data analysis tutorial')
    ],
    practicalActivity: {
      title: 'Exploratory Data Analysis (EDA) Notebook',
      steps: [
        'Load a public CSV dataset (such as retail orders, housing, or health indicators) into Jupyter or Google Colab.',
        'Clean missing entries, parse dates, and compute top 5 insights using groupby().',
        'Create 3 clear charts with written takeaways answering real questions.'
      ],
      outcome: 'Documented EDA notebook demonstrating programmatic data cleaning and insight discovery.'
    }
  },

  statistics_probability: {
    aboutSkill:
      'Applied statistics and probability provide the mathematical guardrails for interpreting data accurately, testing hypotheses, and avoiding misleading conclusions.',
    whatToLearn: [
      'Descriptive statistics: mean vs. median, standard deviation, percentiles, IQR',
      'Probability basics, conditional probability, and distributions (normal, binomial)',
      'Sampling bias, correlation vs. causation, and A/B hypothesis testing (p-values, confidence intervals)'
    ],
    learningGuidance: [
      {
        heading: '1. Descriptive Metrics (Mean vs Median)',
        explanation:
          'When a few extreme salaries or house prices skew a dataset, the mean looks artificially high—always check the median and interquartile range (IQR) alongside averages.',
        keyConcepts: ['Mean vs Median vs Mode', 'Variance & Standard Deviation', 'Percentiles & Outliers']
      },
      {
        heading: '2. Correlation vs Causation & Sampling Bias',
        explanation:
          'Two trends moving together do not prove one causes the other. Learn how biased samples, survivorship bias, and confounding variables mislead real business or research decisions.',
        keyConcepts: ['Correlation coefficient (r)', 'Confounding variables', 'Random sampling']
      },
      {
        heading: '3. Confidence Intervals & Hypothesis Testing',
        explanation:
          'Use confidence intervals and A/B tests (t-tests, chi-square) to decide whether an observed improvement in test scores, conversion rates, or clinical outcomes is real or random noise.',
        keyConcepts: ['Null & Alternative hypotheses', 'p-value & statistical power', 'A/B testing']
      }
    ],
    freeResources: [
      {
        title: 'Statistics and Probability',
        provider: 'Khan Academy',
        url: 'https://www.khanacademy.org/math/statistics-probability',
        resourceType: 'Free Course'
      },
      ytSearchResource('Statistics for Data Science & Research Beginners', 'Statistics and probability for data science beginners hypothesis testing')
    ],
    practicalActivity: {
      title: 'Compare Two Groups Using Mean, Median & Spread',
      steps: [
        'Take two sample cohorts (e.g., before/after study scores or Variant A vs Variant B conversion counts).',
        'Calculate mean, median, standard deviation, and percent difference.',
        'Write a short 5-line note explaining whether outliers exist and what caveats apply.'
      ],
      outcome: 'Ability to interpret metrics critically without falling for misleading averages.'
    }
  },

  git_version_control: {
    aboutSkill:
      'Git and GitHub track every change in code or documentation, allow safe branching and experimentation, and enable teams to collaborate without overwriting each other’s work.',
    whatToLearn: [
      'Initializing repositories, staging (git add), committing (git commit), and viewing history',
      'Branching, switching branches, merging, and resolving merge conflicts',
      'Remote collaboration on GitHub: push, pull, forks, Pull Requests (PRs), and clean READMEs'
    ],
    learningGuidance: [
      {
        heading: '1. Commits, Snapshots & History',
        explanation:
          'Think of Git commits as save points in a project. Writing small, focused commits with clear messages makes it easy to inspect bugs or revert safely.',
        keyConcepts: ['git init / clone', 'git status & git add', 'git commit -m', '.gitignore']
      },
      {
        heading: '2. Branches & Pull Requests',
        explanation:
          'Never experiment directly on the stable main branch. Create a feature branch, test your changes, push to GitHub, and open a Pull Request for review before merging.',
        keyConcepts: ['git branch / switch', 'git merge', 'Pull Requests & Code Review']
      }
    ],
    freeResources: [
      {
        title: 'Git Official Book (Pro Git)',
        provider: 'Git SCM',
        url: 'https://git-scm.com/book/en/v2',
        resourceType: 'Official Docs'
      },
      ytSearchResource('Git and GitHub for Beginners', 'Git and GitHub crash course beginners branching pull requests')
    ],
    practicalActivity: {
      title: 'Branch, Commit & Publish a Repository',
      steps: [
        'Create a new GitHub repository with a clear README.md and .gitignore.',
        'Create a feature branch locally, add a project file, commit cleanly, and merge via Pull Request.'
      ],
      outcome: 'Public GitHub repository demonstrating clean version control hygiene.'
    }
  },

  communication_presentation: {
    aboutSkill:
      'Clear written, verbal, and visual communication helps professionals explain complex findings, collaborate across teams, write concise reports, and persuade decision-makers.',
    whatToLearn: [
      'Structuring ideas with the Pyramid Principle (Conclusion first, supporting evidence below)',
      'Writing crisp emails, executive summaries, and structured documentation',
      'Designing clean presentation slides that highlight decisions rather than walls of text'
    ],
    learningGuidance: [
      {
        heading: '1. Audience-First Structure',
        explanation:
          'Busy managers, doctors, clients, or students want the main takeaway first, followed by 2–3 supporting points and recommended next actions.',
        keyConcepts: ['Executive summary first', 'Active voice', 'Clear call-to-action']
      },
      {
        heading: '2. Visual Storytelling & Slides',
        explanation:
          'One key message per slide, readable typography, and descriptive slide titles ("Mobile checkout drops 18% on step 2" instead of "Checkout Data") make presentations memorable.',
        keyConcepts: ['Action-oriented headings', 'One chart per slide', 'Structured Q&A prep']
      }
    ],
    freeResources: [
      {
        title: 'Business Writing & Presentation Skills',
        provider: 'GCFGlobal',
        url: 'https://edu.gcfglobal.org/en/business-communication/',
        resourceType: 'Free Course'
      },
      ytSearchResource('Structured Communication & Presentation Skills', 'how to structure presentations pyramid principle storytelling for professionals')
    ],
    practicalActivity: {
      title: '5-Slide Decision Brief',
      steps: [
        'Pick any problem or project from your chosen field.',
        'Create a 5-slide deck: (1) Main Recommendation, (2) Context, (3) Evidence/Data, (4) Risks & Trade-offs, (5) Next Steps.'
      ],
      outcome: 'A concise, stakeholder-ready 5-slide brief.'
    }
  },

  ai_workplace_literacy: {
    aboutSkill:
      'Practical AI literacy means knowing how to use modern AI tools productively for brainstorming, drafting, summarizing, and code/analysis assistance while strictly verifying facts, privacy, and ethics.',
    whatToLearn: [
      'Writing clear, structured prompts with role, context, constraints, and examples',
      'Fact-checking AI outputs against primary sources to catch hallucinations',
      'Protecting sensitive personal, medical, financial, or client data (never pasting private PII into public tools)'
    ],
    learningGuidance: [
      {
        heading: '1. Structured Prompting',
        explanation:
          'Give AI clear instructions: who the audience is, what format you want, what constraints apply, and ask it to list assumptions or uncertainties.',
        keyConcepts: ['Context + Task + Constraints', 'Iterative refinement', 'Output verification']
      },
      {
        heading: '2. Data Privacy & Human Judgment',
        explanation:
          'AI is a drafting and research assistant, never an autonomous authority—especially in healthcare, law, finance, teaching, and production software. Always keep confidential data anonymized and verify critical facts.',
        keyConcepts: ['Confidentiality / PII safety', 'Citation verification', 'Human-in-the-loop accountability']
      }
    ],
    freeResources: [
      {
        title: 'Elements of AI Free Course',
        provider: 'University of Helsinki / MinnaLearn',
        url: 'https://www.elementsofai.com/',
        resourceType: 'Free Course'
      },
      ytSearchResource('Practical AI Prompting & Fact-Checking for Students', 'AI literacy prompt engineering responsible use students beginners')
    ],
    practicalActivity: {
      title: 'Prompt + Verification Audit',
      steps: [
        'Ask an AI tool to summarize a public policy, concept, or dataset workflow in your field.',
        'Cross-check 3 factual claims against an official handbook or textbook and note any gaps or improvements.'
      ],
      outcome: 'Repeatable habit of pairing AI speed with rigorous human verification.'
    }
  }
};

export interface NodeSpec {
  id: string;
  stageNumber: number;
  stageTitle: string;
  orderInStage: number;
  title: string;
  level: 'Foundation' | 'Intermediate' | 'Advanced' | 'Specialization';
  estimatedDuration: string;
  templateKey?: keyof typeof SKILL_TEMPLATES;
  aboutSkill?: string;
  whyItMatters: string;
  whereUsedInRealWork: string;
  whatYouShouldKnowFirst?: string[];
  whatToLearn?: string[];
  toolsWithPurpose?: ToolWithPurpose[];
  learningGuidance?: SkillLearningTopic[];
  freeResources?: SkillFreeResource[];
  practicalActivity?: {
    title: string;
    steps: string[];
    outcome: string;
  };
  expectedResultProof?: string;
  checkUnderstandingPrompts?: string[];
  whatToLearnNext?: string;
  handsOnProjectId?: string;
  jobDescriptionRelevance: string;
  prerequisiteIds: string[];
  nextRecommendedIds: string[];
}

export function buildSkillNode(spec: NodeSpec): RoadmapSkillNode {
  const tpl = spec.templateKey ? SKILL_TEMPLATES[spec.templateKey] : undefined;
  return {
    id: spec.id,
    stageNumber: spec.stageNumber,
    stageTitle: spec.stageTitle,
    orderInStage: spec.orderInStage,
    title: spec.title,
    level: spec.level,
    estimatedDuration: spec.estimatedDuration,
    aboutSkill: spec.aboutSkill || tpl?.aboutSkill || `${spec.title} is a core competency for this career path.`,
    whyItMatters: spec.whyItMatters,
    whereUsedInRealWork: spec.whereUsedInRealWork,
    whatYouShouldKnowFirst: spec.whatYouShouldKnowFirst,
    whatToLearn: spec.whatToLearn || tpl?.whatToLearn || [],
    toolsWithPurpose: spec.toolsWithPurpose,
    learningGuidance: spec.learningGuidance || tpl?.learningGuidance || [],
    freeResources: spec.freeResources || tpl?.freeResources || [ytSearchResource(`${spec.title} Guide`, `${spec.title} tutorial beginners`)],
    practicalActivity: spec.practicalActivity || tpl?.practicalActivity || {
      title: `Applied Practice: ${spec.title}`,
      steps: ['Review the core concepts above.', 'Complete a short real-world practice exercise using the recommended tools.'],
      outcome: `Working familiarity with ${spec.title}.`
    },
    expectedResultProof: spec.expectedResultProof,
    checkUnderstandingPrompts: spec.checkUnderstandingPrompts,
    whatToLearnNext: spec.whatToLearnNext,
    handsOnProjectId: spec.handsOnProjectId,
    jobDescriptionRelevance: spec.jobDescriptionRelevance,
    prerequisiteIds: spec.prerequisiteIds,
    nextRecommendedIds: spec.nextRecommendedIds
  };
}
