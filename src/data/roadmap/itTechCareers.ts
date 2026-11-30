import { CareerPathwayDefinition, CareerStage, RoadmapSkillNode } from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

interface ItBlueprint {
  id: string;
  title: string;
  tagline: string;
  educationSystemNote?: string;
  about: CareerPathwayDefinition['about'];
  stages: CareerStage[];
  nodes: RoadmapSkillNode[];
  jobRequirements: CareerPathwayDefinition['jobRequirements'];
  practicalProjects: CareerPathwayDefinition['practicalProjects'];
}

function makeTechStages(role: string, focusNote: string): CareerStage[] {
  return [
    {
      stageNumber: 1,
      title: 'Stage 1: Digital & Computational Foundations',
      subtitle: `Build rock-solid core concepts before rushing into complex frameworks for ${role}`,
      summary: `Develop clear mental models, tool fluency, and disciplined problem-solving habits in ${role}.`,
      educationAdaptation: {
        intermediate: `Use free beginner interactive tutorials alongside Class 11–12 studies; focus on understanding how things work rather than memorizing syntax.`,
        undergraduate: `Connect B.Tech / BCA / B.Sc CS concepts to weekly hands-on mini builds published on GitHub or personal portfolios.`,
        graduate: `Audit foundational gaps (${focusNote}), organize crisp GitHub/portfolio artifacts, and practice timed technical reasoning.`
      }
    },
    {
      stageNumber: 2,
      title: 'Stage 2: Core Craft & Primary Toolstack',
      subtitle: `Master the daily technical workflows and tools expected in ${role} job descriptions`,
      summary: `Move from isolated exercises to building clean, reliable, well-tested artifacts using industry workflows.`,
      educationAdaptation: {
        intermediate: `Build 1–2 small guided projects step-by-step without copy-pasting blindly.`,
        undergraduate: `Collaborate on team college projects, learn Git branching cleanly, and practice debugging systematically.`,
        graduate: `Mirror real production standards: clean documentation, automated checks, error handling, and realistic test cases.`
      }
    },
    {
      stageNumber: 3,
      title: 'Stage 3: Applied Systems, Scale & Quality',
      subtitle: 'Integrate data, security, performance, or architecture thinking across end-to-end workflows',
      summary: 'Connect components reliably, catch edge cases early, and measure real outcomes rather than demo happy-paths.',
      educationAdaptation: {
        intermediate: 'Learn how individual pieces connect (e.g., frontend <-> backend <-> database, or raw data -> model -> insight).',
        undergraduate: 'Build end-to-end semester capstones and review real-world engineering/analytics case studies.',
        graduate: 'Optimize for maintainability, security/privacy hygiene, and clear trade-off articulation in technical interviews.'
      }
    },
    {
      stageNumber: 4,
      title: 'Stage 4: Portfolio Proof & Technical Communication',
      subtitle: 'Demonstrate verifiable competence through live projects, clean READMEs, and structured explanations',
      summary: 'Turn finished projects into crisp case studies, prepare honest system walk-throughs, and target realistic roles.',
      educationAdaptation: {
        intermediate: 'Save screenshots, live links, and short reflections explaining what you built and learned.',
        undergraduate: 'Host 2–3 strong projects with clear architecture notes and seek internships or open-source/lab contributions.',
        graduate: 'Tailor portfolio highlights directly to job requirements and practice walking interviewers through design decisions.'
      }
    }
  ];
}

const IT_BLUEPRINTS: ItBlueprint[] = [
  {
    id: 'software-development',
    title: 'Software Development',
    tagline: 'Design, build, test, and maintain reliable software applications and backend systems that solve real human and business problems.',
    about: {
      whatIsIt: 'Software Development is the engineering craft of writing clean, modular, tested code to create desktop, mobile, cloud, and enterprise software systems.',
      whatProfessionalsDo: 'Software Developers break product requirements into modular architectures, write maintainable code, debug edge cases, review peers’ Pull Requests, and ship reliable releases.',
      dailyResponsibilities: [
        'Write clean, readable, well-structured code in languages like Python, Java, TypeScript, or C#',
        'Design APIs, data schemas, and error-handling logic with unit/integration tests',
        'Use Git branching, Pull Requests, and code reviews collaboratively',
        'Debug production logs, optimize slow queries, and refactor legacy modules safely'
      ],
      whereTheyWork: ['Software product & SaaS companies', 'IT services & engineering consultancies', 'Fintech, e-commerce, and healthcare tech teams', 'Startups & enterprise IT'],
      relevantIndustries: ['SaaS & Cloud Software', 'Fintech & Banking Tech', 'E-Commerce', 'Enterprise IT Services', 'Healthcare & EdTech'],
      careerOpportunities: ['Junior Software Engineer', 'Backend / Full-Stack Developer', 'Systems Engineer', 'Senior Software Engineer', 'Tech Lead / Software Architect'],
      educationalQualifications: ['B.Tech / B.E. / BCA / MCA / B.Sc CS—or self-taught portfolio with strong CS fundamentals', 'Clean GitHub repositories, DSA problem-solving fluency, and live software projects weigh heavily in hiring'],
      thingsToUnderstandBeforeChoosing: [
        'Reading existing code, debugging tricky issues, and writing tests take more time than writing brand-new code from scratch.',
        'Languages change, but clean logic, data structures, debugging discipline, and system thinking stay valuable everywhere.'
      ]
    },
    stages: makeTechStages('Software Development', 'DSA + Git + API & DB design'),
    nodes: [
      buildSkillNode({
        id: 'sd-programming',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Programming Fundamentals & Problem Solving (Python / Java)',
        level: 'Foundation',
        estimatedDuration: '4 weeks',
        templateKey: 'python_programming',
        whyItMatters: 'Clean control flow, functions, modular thinking, and debugging habits underpin every software language.',
        whereUsedInRealWork: 'Writing backend scripts, business logic, and automation utilities.',
        handsOnProjectId: 'sd-proj-1',
        jobDescriptionRelevance: 'Core coding baseline tested in all Software Engineer assessments.',
        prerequisiteIds: [],
        nextRecommendedIds: ['sd-git', 'sd-dsa']
      }),
      buildSkillNode({
        id: 'sd-git',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Git Version Control & Collaborative Code Reviews',
        level: 'Foundation',
        estimatedDuration: '1–2 weeks',
        templateKey: 'git_version_control',
        whyItMatters: 'Every software team coordinates daily via branches, commits, and Pull Requests.',
        whereUsedInRealWork: 'Daily team collaboration, code review, and safe release management.',
        handsOnProjectId: 'sd-proj-1',
        jobDescriptionRelevance: 'Non-negotiable day-one engineering workflow.',
        prerequisiteIds: ['sd-programming'],
        nextRecommendedIds: ['sd-sql-api']
      }),
      buildSkillNode({
        id: 'sd-dsa',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Data Structures, Algorithms & Complexity Thinking',
        level: 'Intermediate',
        estimatedDuration: '5–6 weeks',
        aboutSkill: 'Choosing the right data structure (Arrays, Hash Maps, Stacks, Queues, Trees, Graphs) and analyzing time/space efficiency (Big-O) cleanly.',
        whyItMatters: 'Choosing an O(1) hash lookup instead of an O(n²) nested loop keeps software responsive as users scale.',
        whereUsedInRealWork: 'Search indexing, caching, rate limiting, and technical coding interviews.',
        whatToLearn: ['Arrays, Strings, Hash Maps & Sets', 'Stacks, Queues, Recursion, Trees & BFS/DFS', 'Time/Space complexity (Big-O) trade-offs'],
        learningGuidance: [
          {
            heading: '1. Pattern Recognition Over Memorization',
            explanation: 'Learn core problem patterns—Two Pointers, Sliding Window, Hash Map counting, Binary Search, and BFS/DFS—and explain brute-force vs optimal solutions aloud.',
            keyConcepts: ['Big-O notation', 'Hash Maps', 'Trees & Graphs', 'Clean edge-case tests']
          }
        ],
        freeResources: [
          { title: 'NeetCode Roadmap & Practice Guide', provider: 'NeetCode', url: 'https://neetcode.io/', resourceType: 'Free Course' },
          ytSearchResource('Data Structures and Algorithms Full Course', 'data structures and algorithms full course beginners hash map trees')
        ],
        practicalActivity: {
          title: 'Solve 15 Core Pattern Problems With Written Complexity Notes',
          steps: ['Implement 5 Hash Map/Array, 5 Two-Pointer/Stack, and 5 Tree/Graph exercises cleanly.', 'Document time/space complexity and edge cases for each.'],
          outcome: 'Clean problem-solving repository.'
        },
        handsOnProjectId: 'sd-proj-1',
        jobDescriptionRelevance: 'Heavily screened in product company and graduate SDE interviews.',
        prerequisiteIds: ['sd-programming'],
        nextRecommendedIds: ['sd-sql-api']
      }),
      buildSkillNode({
        id: 'sd-sql-api',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Databases (SQL) & REST API Engineering',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'sql_databases',
        whyItMatters: 'Nearly every production application persists state in relational databases and exposes structured APIs safely.',
        whereUsedInRealWork: 'Backend microservices, CRUD endpoints, auth validation, and schema design.',
        handsOnProjectId: 'sd-proj-2',
        jobDescriptionRelevance: 'Core backend and full-stack software engineering requirement.',
        prerequisiteIds: ['sd-git', 'sd-dsa'],
        nextRecommendedIds: ['sd-testing-deploy']
      }),
      buildSkillNode({
        id: 'sd-testing-deploy',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Automated Testing, Debugging & Clean System Design',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Writing unit/integration tests, validating inputs securely, logging errors cleanly, and documenting software architecture.',
        whyItMatters: 'Reliable software handles bad inputs, network failures, and concurrent users gracefully without silent data corruption.',
        whereUsedInRealWork: 'CI pipelines, production monitoring, and design reviews.',
        whatToLearn: ['Unit & integration testing (pytest / Jest / JUnit)', 'Input validation & parameterized SQL security', 'Writing clear Architecture READMEs'],
        learningGuidance: [
          {
            heading: '1. Test Edge Cases, Not Only Happy Paths',
            explanation: 'Test empty inputs, unauthorized tokens, duplicate submissions, and missing records explicitly.',
            keyConcepts: ['Unit testing', 'CI basics', 'Defensive engineering']
          }
        ],
        freeResources: [
          { title: 'Mozilla Developer HTTP & API Guide', provider: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', resourceType: 'Official Docs' },
          ytSearchResource('Software Testing Unit Tests & API Security Basics', 'unit testing integration testing REST API best practices beginners')
        ],
        practicalActivity: {
          title: 'Add 10 Unit & Integration Tests to Your API Project',
          steps: ['Cover valid creation, validation failure (400), missing record (404), and auth boundary checks.'],
          outcome: 'Tested production-style codebase.'
        },
        handsOnProjectId: 'sd-proj-2',
        jobDescriptionRelevance: 'Testing discipline signals true engineering maturity in interviews.',
        prerequisiteIds: ['sd-sql-api'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Modular code development', 'API & database design', 'Git collaboration', 'Automated testing & debugging'],
      technicalSkills: ['Fluency in 1–2 primary languages (Python/Java/TypeScript/Go)', 'Data Structures & Algorithms', 'SQL & relational schema design', 'Git & automated unit testing'],
      softSkills: ['Structured debugging patience', 'Clear technical documentation', 'Constructive code review'],
      softwareAndTools: ['VS Code / IntelliJ', 'Git & GitHub', 'PostgreSQL / SQLite', 'Postman / pytest / Jest'],
      commonResponsibilities: ['Implementing features & APIs', 'Fixing bugs & writing tests', 'Reviewing teammates’ PRs'],
      typicalWorkTasks: ['Building an authenticated REST endpoint with input validation', 'Debugging why a database query slows down under load'],
      qualificationsNeeded: ['B.Tech/BCA/MCA/B.Sc CS or strong demonstrable GitHub engineering portfolio'],
      waysToDemonstrateCompetency: ['Deployed full-stack or CLI/API project with tests & clean README', 'Clear explanations of data structure and schema choices'],
      honestyNote: 'Copy-pasted tutorials are spotted quickly in interviews—build smaller original projects where you understand every line.'
    },
    practicalProjects: [
      {
        id: 'sd-proj-1',
        title: 'Task & Habit Tracker CLI/API with Automated Unit Tests',
        level: 'Beginner',
        purpose: 'Practice clean modular functions, persistent storage, and edge-case unit testing without bloated frameworks.',
        skillsRequired: ['Python / TypeScript', 'Git', 'Unit tests'],
        instructions: 'Build an application supporting create, filter, priority sorting, JSON/SQLite persistence, and 10+ automated tests.',
        stepsToComplete: ['Design clean data models.', 'Implement CRUD logic with input validation.', 'Write unit tests and push to GitHub with setup docs.'],
        toolsRequired: ['Python / Node.js', 'GitHub'],
        whatYouWillLearn: ['Separation of concerns', 'Automated verification'],
        whatYouCanDemonstrate: 'Clean coding fundamentals.'
      },
      {
        id: 'sd-proj-2',
        title: 'Authenticated Issue & Study-Resource REST Backend',
        level: 'Intermediate',
        purpose: 'Demonstrate relational modeling, parameterized SQL queries, role checks, and clean API documentation.',
        skillsRequired: ['REST APIs', 'PostgreSQL/SQLite', 'Auth & validation', 'Integration tests'],
        instructions: 'Build a multi-user REST API with relational tables (Users, Items, Tags), input validation, and clear error responses.',
        stepsToComplete: ['Design normalized database tables.', 'Implement endpoints with proper HTTP status codes.', 'Document endpoints and deploy live or via Docker.'],
        toolsRequired: ['FastAPI / Express', 'PostgreSQL', 'Postman'],
        whatYouWillLearn: ['Real backend engineering constraints', 'Secure query parameterization'],
        whatYouCanDemonstrate: 'Production-minded Software Developer capability.'
      }
    ]
  },

  {
    id: 'web-development',
    title: 'Web Development',
    tagline: 'Create accessible, fast, responsive web interfaces and full-stack web applications using modern HTML, CSS, JavaScript/TypeScript, React, and APIs.',
    about: {
      whatIsIt: 'Web Development encompasses building browser-based user interfaces (Frontend), server/API logic (Backend), or complete end-to-end web products (Full-Stack).',
      whatProfessionalsDo: 'Web Developers convert visual designs into responsive, accessible semantic HTML/CSS/React components, wire up APIs cleanly, optimize Core Web Vitals, and deploy scalable web apps.',
      dailyResponsibilities: [
        'Build responsive, accessible UI components across mobile, tablet, and desktop screens',
        'Manage client state, form validation, routing, and asynchronous API fetching safely',
        'Collaborate with designers and backend engineers via Git Pull Requests',
        'Audit page load speed, keyboard accessibility, and cross-browser edge cases'
      ],
      whereTheyWork: ['SaaS & consumer product startups', 'Digital agencies & consulting studios', 'E-commerce & media platforms', 'Freelance / independent web studios'],
      relevantIndustries: ['SaaS & Consumer Tech', 'E-Commerce', 'EdTech & FinTech', 'Media & Publishing', 'IT Consulting'],
      careerOpportunities: ['Frontend Developer', 'React / TypeScript Developer', 'Full-Stack Web Developer', 'UI Engineer', 'Web Engineering Lead'],
      educationalQualifications: ['Degree in CS/IT or any background backed by live deployed web applications and clean GitHub source code'],
      thingsToUnderstandBeforeChoosing: [
        'Mastering vanilla HTML, CSS layout (Flexbox/Grid), accessibility, and core JavaScript matters far more than chasing every new framework trend.',
        'Broken mobile layouts and unaccessible buttons cost real users—responsive testing is essential.'
      ]
    },
    stages: makeTechStages('Web Development', 'HTML/CSS + JS/TS + React + APIs'),
    nodes: [
      buildSkillNode({
        id: 'web-html-css',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Semantic HTML5, Accessibility & Modern CSS (Flexbox/Grid)',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Writing meaningful semantic HTML tags, accessible forms/labels, and responsive Flexbox + CSS Grid layouts cleanly across phone and desktop viewports.',
        whyItMatters: 'Screen readers, search engines, and mobile browsers rely directly on clean HTML/CSS fundamentals.',
        whereUsedInRealWork: 'Every production website, landing page, and design system component.',
        whatToLearn: ['Semantic landmarks (header, nav, main, article, button vs div)', 'Flexbox alignment & CSS Grid responsive layouts', 'WCAG contrast, focus states, and keyboard accessibility'],
        learningGuidance: [
          {
            heading: '1. Mobile-First Layout Discipline',
            explanation: 'Design single-column clarity at 375px mobile width first, then expand cleanly to multi-column Grid layouts on desktop.',
            keyConcepts: ['Semantic HTML', 'Flexbox & CSS Grid', 'ARIA & Contrast', 'Responsive breakpoints']
          }
        ],
        freeResources: [
          { title: 'MDN Learn Web Development', provider: 'Mozilla MDN', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development', resourceType: 'Official Docs' },
          { title: 'Responsive Web Design Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', resourceType: 'Free Course' },
          ytSearchResource('HTML CSS Flexbox & Grid Full Crash Course', 'HTML CSS Flexbox CSS Grid responsive web design beginners')
        ],
        practicalActivity: {
          title: 'Responsive Multi-Section Portfolio Page (Zero Frameworks)',
          steps: ['Build a clean portfolio or local bookstore page using semantic HTML and CSS Grid/Flexbox.', 'Test keyboard Tab navigation and 375px mobile viewport.'],
          outcome: 'Responsive, accessible static web page.'
        },
        handsOnProjectId: 'web-proj-1',
        jobDescriptionRelevance: 'Frontend interviews frequently fail candidates who skip CSS layout & semantic HTML fundamentals.',
        prerequisiteIds: [],
        nextRecommendedIds: ['web-js-ts', 'web-git']
      }),
      buildSkillNode({
        id: 'web-git',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Git & GitHub Deployment Workflow',
        level: 'Foundation',
        estimatedDuration: '1–2 weeks',
        templateKey: 'git_version_control',
        whyItMatters: 'Clean branches and live deployment previews power modern frontend teams.',
        whereUsedInRealWork: 'PR reviews and automated Vercel/Netlify/Cloud deployments.',
        handsOnProjectId: 'web-proj-1',
        jobDescriptionRelevance: 'Standard expectation on every web team.',
        prerequisiteIds: ['web-html-css'],
        nextRecommendedIds: ['web-react']
      }),
      buildSkillNode({
        id: 'web-js-ts',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Modern JavaScript (ES6+), DOM & TypeScript Basics',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Mastering asynchronous Fetch/Promises, array methods (map/filter/reduce), DOM events, browser storage, and static TypeScript safety.',
        whyItMatters: 'Frameworks wrap JavaScript—solid JS & async fluency prevents mysterious bugs.',
        whereUsedInRealWork: 'Interactive UI behavior, API error/loading states, and type-safe component props.',
        whatToLearn: ['Closures, scope, map/filter/reduce, destructuring', 'async/await, fetch(), handling loading/error states cleanly', 'TypeScript interfaces and strict prop typing'],
        learningGuidance: [
          {
            heading: '1. Handle Network Failures Gracefully',
            explanation: 'Real users face slow networks and 500 errors; every async call needs explicit loading, empty, and recoverable error states.',
            keyConcepts: ['async / await & fetch', 'Array transformations', 'TypeScript interfaces']
          }
        ],
        freeResources: [
          { title: 'JavaScript.info Modern Tutorial', provider: 'JavaScript.info', url: 'https://javascript.info/', resourceType: 'Free Course' },
          ytSearchResource('Modern JavaScript ES6 Async Fetch & TypeScript Basics', 'modern javascript ES6 async await fetch typescript basics')
        ],
        practicalActivity: {
          title: 'Interactive Public API Explorer with Search & Error State',
          steps: ['Fetch data from a free public API (e.g., Open Library or Rest Countries) using async/await.', 'Add debounced search filtering, loading skeleton, and retry error state.'],
          outcome: 'Resilient interactive web widget.'
        },
        handsOnProjectId: 'web-proj-1',
        jobDescriptionRelevance: 'Core technical filter in Frontend and Full-Stack interviews.',
        prerequisiteIds: ['web-html-css'],
        nextRecommendedIds: ['web-react']
      }),
      buildSkillNode({
        id: 'web-react',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'React Components, State Management & Tailwind CSS',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Building modular React components, managing state cleanly with hooks (useState, useEffect, useMemo), routing, forms, and utility-first Tailwind styling.',
        whyItMatters: 'React + TypeScript + Tailwind is one of the most widely adopted stacks across startups and enterprises.',
        whereUsedInRealWork: 'Dashboards, SaaS portals, e-commerce storefronts, and internal tools.',
        whatToLearn: ['Component composition & lifting state cleanly', 'Avoiding unnecessary useEffect loops & stale closures', 'Client-side routing, accessible modals, and form validation'],
        learningGuidance: [
          {
            heading: '1. Keep State Minimal & Single-Source-of-Truth',
            explanation: 'Derive filtered totals or badges dynamically during render rather than duplicating synced state variables.',
            keyConcepts: ['Props vs State', 'Derived state', 'Controlled forms', 'React hooks']
          }
        ],
        freeResources: [
          { title: 'Official React Documentation (react.dev)', provider: 'React Team', url: 'https://react.dev/learn', resourceType: 'Official Docs' },
          ytSearchResource('React TypeScript Tailwind Full Practical Course', 'React TypeScript Tailwind CSS full course build real app')
        ],
        practicalActivity: {
          title: 'Multi-Filter Interactive Expense or Course Tracker in React',
          steps: ['Build a React + TypeScript app with create/edit/delete, search filtering, and localStorage persistence.'],
          outcome: 'Modular React SPA.'
        },
        handsOnProjectId: 'web-proj-2',
        jobDescriptionRelevance: 'Explicitly listed on the majority of Frontend / Full-Stack web postings.',
        prerequisiteIds: ['web-js-ts', 'web-git'],
        nextRecommendedIds: ['web-fullstack']
      }),
      buildSkillNode({
        id: 'web-fullstack',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Full-Stack API Integration, Auth & Web Performance',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Connecting React frontends to persistent backend APIs/databases safely, protecting routes, optimizing bundle speed, and deploying live.',
        whyItMatters: 'Static mock apps hit limits; full-stack persistence and deployment prove real product engineering capability.',
        whereUsedInRealWork: 'End-to-end web products, SaaS dashboards, and client portals.',
        whatToLearn: ['REST API integration + Express/Next.js/FastAPI backend basics', 'Web security hygiene (XSS prevention, CORS, env secrets)', 'Lighthouse performance & accessibility audits'],
        learningGuidance: [
          {
            heading: '1. Never Expose Secrets in Client Code',
            explanation: 'Keep database URLs and private API keys strictly on backend routes; validate every incoming request server-side.',
            keyConcepts: ['Backend proxy routes', 'XSS safety', 'Lighthouse Core Web Vitals']
          }
        ],
        freeResources: [
          { title: 'web.dev Learn Performance & Accessibility', provider: 'Google web.dev', url: 'https://web.dev/learn', resourceType: 'Official Docs' },
          ytSearchResource('Full Stack Web App Deployment & Security Checklist', 'full stack react express postgresql deployment security basics')
        ],
        practicalActivity: {
          title: 'Run a Lighthouse Audit & Fix 3 Issues on Your Live App',
          steps: ['Audit Performance, Accessibility, and Best Practices in Chrome DevTools.', 'Fix image sizing, contrast, or heading order issues.'],
          outcome: 'High-scoring, live deployed web app.'
        },
        handsOnProjectId: 'web-proj-2',
        jobDescriptionRelevance: 'Deployed live portfolio links dramatically boost callback rates.',
        prerequisiteIds: ['web-react'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Responsive HTML/CSS/Tailwind UI', 'JavaScript/TypeScript logic', 'React component architecture', 'API integration & performance'],
      technicalSkills: ['Semantic HTML5 & WCAG accessibility', 'CSS Flexbox/Grid & Tailwind', 'TypeScript & modern JS', 'React + Git + REST APIs'],
      softSkills: ['Attention to visual polish & UX empathy', 'Cross-functional designer/backend collaboration', 'Clear PR descriptions'],
      softwareAndTools: ['VS Code', 'Chrome DevTools', 'Git & GitHub', 'Vite / React / Next.js / Tailwind CSS'],
      commonResponsibilities: ['Implementing responsive UI designs', 'Integrating backend APIs cleanly', 'Fixing browser & mobile UX bugs'],
      typicalWorkTasks: ['Building an accessible filterable table component in React + TypeScript', 'Diagnosing a layout overflow on 375px mobile'],
      qualificationsNeeded: ['Any degree or portfolio backed by 2–3 live deployed web apps and clean readable source code'],
      waysToDemonstrateCompetency: ['Live deployed React + TypeScript application (not just localhost screenshots)', 'Clean responsive CSS Grid/Flexbox showcase'],
      honestyNote: 'Avoid flooding portfolios with identical clone tutorials; build 2 original, polished, accessible tools that work reliably on phones.'
    },
    practicalProjects: [
      {
        id: 'web-proj-1',
        title: 'Responsive Accessible Public API Directory App',
        level: 'Beginner',
        purpose: 'Master semantic HTML, CSS Grid/Flexbox, async fetch, loading/error states, and keyboard accessibility.',
        skillsRequired: ['HTML/CSS', 'Async JavaScript', 'Accessibility'],
        instructions: 'Build a responsive searchable directory powered by a public API (books, countries, or recipes) with dark/light toggle and keyboard focus.',
        stepsToComplete: ['Create mobile-first Grid layout.', 'Fetch live data with error & retry states.', 'Verify keyboard-only usability and deploy live.'],
        toolsRequired: ['HTML/CSS/JS', 'GitHub Pages / Vercel'],
        whatYouWillLearn: ['Resilient UI state handling', 'Responsive layout craft'],
        whatYouCanDemonstrate: 'Solid core web fundamentals.'
      },
      {
        id: 'web-proj-2',
        title: 'Full-Stack React + TypeScript Workspace Tracker',
        level: 'Intermediate',
        purpose: 'Ship an end-to-end interactive SaaS-style productivity or inventory dashboard backed by an API or database.',
        skillsRequired: ['React + TypeScript', 'Tailwind CSS', 'REST API / DB persistence'],
        instructions: 'Create a clean dashboard supporting create/edit/delete, multi-filter search, CSV export, and persistent storage.',
        stepsToComplete: ['Design component hierarchy and TypeScript types.', 'Wire frontend forms to backend/DB routes.', 'Run Lighthouse accessibility check and publish live URL + README.'],
        toolsRequired: ['React', 'TypeScript', 'Tailwind CSS', 'Express/SQLite or Supabase'],
        whatYouWillLearn: ['End-to-end web architecture', 'Type-safe UI engineering'],
        whatYouCanDemonstrate: 'Job-ready Frontend / Full-Stack engineering.'
      }
    ]
  },

  {
    id: 'data-analytics',
    title: 'Data Analytics',
    tagline: 'Clean, query, model, and visualize operational data using Excel, SQL, Power BI, and Python so teams make accurate decisions.',
    about: {
      whatIsIt: 'Data Analytics transforms raw business, operational, financial, or customer logs into trustworthy metrics, interactive dashboards, and clear diagnostic insights.',
      whatProfessionalsDo: 'Data Analysts extract data from SQL databases, clean messy spreadsheets and CSVs, design Power BI / Tableau dashboards, perform exploratory analysis in Python, and explain trends honestly.',
      dailyResponsibilities: [
        'Clean messy exports—removing duplicates, standardizing dates/text, and auditing nulls',
        'Write SQL queries joining multiple tables to measure retention, revenue, and bottlenecks',
        'Design automated Power BI dashboards backed by clean star-schema models and DAX measures',
        'Present clear insights showing what moved, why, and what data limitations exist'
      ],
      whereTheyWork: ['E-commerce, fintech & consumer apps', 'Healthcare, logistics & retail chains', 'Consulting & IT analytics practices', 'Media, banking & SaaS firms'],
      relevantIndustries: ['E-Commerce & Retail', 'Banking & FinTech', 'Healthcare Analytics', 'SaaS & Telecom', 'Consulting'],
      careerOpportunities: ['Junior Data Analyst', 'BI / Power BI Developer', 'Product / Marketing Data Analyst', 'Operations Data Analyst', 'Senior / Lead Data Analyst'],
      educationalQualifications: ['Any quantitative, commerce, science, or engineering degree backed by verifiable Excel + SQL + Power BI + Python projects'],
      thingsToUnderstandBeforeChoosing: [
        'Real workplace data is rarely clean—expect 60–70% of project time to go into cleaning, validating definitions, and verifying edge cases.',
        'A simple accurate metric beats a flashy inaccurate dashboard every time.'
      ]
    },
    stages: makeTechStages('Data Analytics', 'Excel -> SQL -> Power BI -> Python EDA'),
    nodes: [
      buildSkillNode({
        id: 'da-excel-1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Excel Fundamentals (Tables, Sorting, Filtering & Core Formulas)',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        templateKey: 'excel_fundamentals',
        whyItMatters: 'Spreadsheets are the first tool analysts open to inspect datasets, validate totals, and build quick reports.',
        whereUsedInRealWork: 'Ad-hoc data audits, tracker cleanup, and quick KPI summaries.',
        handsOnProjectId: 'da-proj-1',
        jobDescriptionRelevance: 'Mandatory baseline across almost 100% of entry-level Data Analyst postings.',
        prerequisiteIds: [],
        nextRecommendedIds: ['da-excel-2']
      }),
      buildSkillNode({
        id: 'da-excel-2',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Intermediate Excel (Cleaning, XLOOKUP, SUMIFS & Pivot Dashboards)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'excel_intermediate',
        whyItMatters: 'Before moving to BI tools or Python, mastering XLOOKUP, SUMIFS, data cleaning, and Pivot Tables makes you fast and reliable on medium datasets.',
        whereUsedInRealWork: 'Blending multi-sheet CSV exports and creating self-service Pivot dashboards.',
        handsOnProjectId: 'da-proj-1',
        jobDescriptionRelevance: 'Heavily tested in Data Analyst screening exercises.',
        prerequisiteIds: ['da-excel-1'],
        nextRecommendedIds: ['da-sql', 'da-stats']
      }),
      buildSkillNode({
        id: 'da-sql',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'SQL Databases (SELECT, JOINs, GROUP BY, CTEs & Window Functions)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'sql_databases',
        whyItMatters: 'Databases store millions of records; SQL is the #1 non-negotiable technical filter in Data Analyst interviews.',
        whereUsedInRealWork: 'Pulling cohort retention, funnel metrics, and multi-table operational extracts.',
        handsOnProjectId: 'da-proj-2',
        jobDescriptionRelevance: 'Tested via live coding or take-home queries in practically every Data Analyst interview.',
        prerequisiteIds: ['da-excel-2'],
        nextRecommendedIds: ['da-powerbi', 'da-python']
      }),
      buildSkillNode({
        id: 'da-stats',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 2,
        title: 'Applied Statistics (Mean vs Median, Bias & Hypothesis Checks)',
        level: 'Intermediate',
        estimatedDuration: '2–3 weeks',
        templateKey: 'statistics_probability',
        whyItMatters: 'Prevents analysts from drawing false conclusions from skewed averages, tiny samples, or spurious correlations.',
        whereUsedInRealWork: 'Interpreting A/B tests, customer spend distributions, and survey findings.',
        handsOnProjectId: 'da-proj-2',
        jobDescriptionRelevance: 'Tested in analytical case studies and product analytics rounds.',
        prerequisiteIds: ['da-excel-2'],
        nextRecommendedIds: ['da-python']
      }),
      buildSkillNode({
        id: 'da-powerbi',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Power BI (Power Query, Data Modelling, DAX KPIs & Dashboards)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'power_bi',
        whyItMatters: 'Automates messy data transformation via Power Query and delivers interactive star-schema executive dashboards.',
        whereUsedInRealWork: 'Company-wide sales, operations, finance, and customer KPI portals.',
        handsOnProjectId: 'da-proj-2',
        jobDescriptionRelevance: 'Power BI (or Tableau) appears on the vast majority of Data Analyst job descriptions in India and globally.',
        prerequisiteIds: ['da-sql'],
        nextRecommendedIds: ['da-comm']
      }),
      buildSkillNode({
        id: 'da-python',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 2,
        title: 'Python Data Analysis (Pandas, NumPy & EDA Visualization)',
        level: 'Advanced',
        estimatedDuration: '4 weeks',
        templateKey: 'python_data_analysis',
        whyItMatters: 'Handles large messy datasets, automated repeatable cleaning scripts, and deep Exploratory Data Analysis cleanly.',
        whereUsedInRealWork: 'Cleaning large CSV/JSON feeds, cohort automation, and exploratory trend discovery.',
        handsOnProjectId: 'da-proj-2',
        jobDescriptionRelevance: 'Differentiates candidates targeting higher-tier tech & product analytics teams.',
        prerequisiteIds: ['da-sql', 'da-stats'],
        nextRecommendedIds: ['da-comm']
      }),
      buildSkillNode({
        id: 'da-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Insight Storytelling & Executive Dashboards',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Stakeholders care about clear decisions ("Focus retention outreach on Month-2 users in Tier-2 cities"), not raw code dumps.',
        whereUsedInRealWork: 'Stakeholder review decks, Loom/live portfolio walk-throughs, and executive summaries.',
        handsOnProjectId: 'da-proj-2',
        jobDescriptionRelevance: 'Strong storytelling converts technical skills into job offers.',
        prerequisiteIds: ['da-powerbi', 'da-python'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Data cleaning & validation', 'SQL querying & multi-table joins', 'Power BI / Excel dashboarding', 'Insight communication'],
      technicalSkills: ['Excel (XLOOKUP, SUMIFS, Pivot Tables)', 'SQL (JOIN, GROUP BY, CTE, Window Functions)', 'Power BI (Power Query, Star Schema, DAX)', 'Python (Pandas / EDA) + Applied Stats'],
      softSkills: ['Skeptical data verification', 'Structured business curiosity', 'Clear non-technical storytelling'],
      softwareAndTools: ['Microsoft Excel', 'PostgreSQL / MySQL', 'Microsoft Power BI', 'Python (Jupyter / Google Colab)'],
      commonResponsibilities: ['Maintaining automated KPI dashboards', 'Answering ad-hoc business questions via SQL', 'Auditing data anomalies before reporting'],
      typicalWorkTasks: ['Writing a SQL CTE to calculate 90-day customer churn', 'Refreshing a Power BI star-schema report via Power Query'],
      qualificationsNeeded: ['Bachelor’s degree in any quantitative, commerce, science, or tech stream + clean end-to-end analytics portfolio'],
      waysToDemonstrateCompetency: ['Clean Excel + SQL + Power BI project solving a realistic business problem', 'Documented GitHub Python EDA notebook with clear takeaways'],
      honestyNote: 'Avoid overloading portfolios with overused Iris/Titanic datasets; analyze realistic retail, healthcare, education, or logistics questions instead.'
    },
    practicalProjects: [
      {
        id: 'da-proj-1',
        title: 'Excel Superstore Cleaning, XLOOKUP & Pivot Executive Report',
        level: 'Beginner',
        purpose: 'Master raw spreadsheet cleanup, lookup enrichment, and interactive Pivot slicing.',
        skillsRequired: ['TRIM/Clean', 'Remove Duplicates', 'XLOOKUP', 'Pivot Tables & Slicers'],
        instructions: 'Clean a messy multi-tab retail dataset (orders + returns + products), compute net margin after returns, and build a 1-screen Slicer dashboard.',
        stepsToComplete: ['Standardize text casing, dates, and duplicates.', 'Merge return flags via XLOOKUP.', 'Build 3 Pivot Charts controlled by Region & Category slicers.'],
        toolsRequired: ['Microsoft Excel'],
        whatYouWillLearn: ['Preventing double-counting in merges', 'Executive layout clarity'],
        whatYouCanDemonstrate: 'Zero-error Excel analyst foundations.'
      },
      {
        id: 'da-proj-2',
        title: 'End-to-End SQL + Power BI + Python Business Intelligence Suite',
        level: 'Intermediate',
        purpose: 'Combine SQL verification, Python EDA, and a Star-Schema Power BI dashboard in one cohesive portfolio case study.',
        skillsRequired: ['SQL CTEs & Window Functions', 'Power Query & DAX', 'Pandas EDA', 'Executive Storytelling'],
        instructions: 'Analyze a multi-table e-commerce or hospital operations dataset using SQL + Python, then model Fact/Dimension tables in Power BI.',
        stepsToComplete: ['Answer 12 business questions in documented SQL scripts.', 'Explore distributions & anomalies in Pandas.', 'Build a clean 2-page Power BI report with DAX KPIs and a 5-slide executive takeaway deck.'],
        toolsRequired: ['PostgreSQL', 'Power BI Desktop', 'Python (Pandas)', 'GitHub'],
        whatYouWillLearn: ['Cross-tool metric reconciliation', 'Production BI modeling'],
        whatYouCanDemonstrate: 'Complete industry-aligned Data Analyst readiness.'
      }
    ]
  },

  {
    id: 'data-science',
    title: 'Data Science',
    tagline: 'Combine programming, statistics, experimentation, and predictive modeling to uncover patterns and build measurable data-driven solutions.',
    about: {
      whatIsIt: 'Data Science blends statistical inference, programmatic data engineering, exploratory analysis, and machine learning to forecast outcomes, test hypotheses, and solve complex analytical problems.',
      whatProfessionalsDo: 'Data Scientists clean large multi-source datasets, design A/B experiments, train and validate interpretable predictive models, evaluate error costs honestly, and present business impact.',
      dailyResponsibilities: [
        'Formulate measurable problem statements and baseline heuristics before modeling',
        'Perform deep Exploratory Data Analysis (EDA) and feature engineering in Python/SQL',
        'Design and analyze controlled A/B tests and statistical confidence intervals',
        'Train, cross-validate, and monitor supervised/unsupervised scikit-learn models'
      ],
      whereTheyWork: ['Product tech companies (e-commerce, fintech, mobility)', 'Consulting & enterprise AI/analytics teams', 'Healthcare, telecom, and banking risk teams'],
      relevantIndustries: ['E-Commerce & Marketplaces', 'FinTech & Credit Risk', 'Healthcare & Life Sciences', 'SaaS & Streaming', 'Supply Chain'],
      careerOpportunities: ['Junior Data Scientist', 'Decision Scientist / Product Data Scientist', 'Applied ML / Risk Modeler', 'Senior Data Scientist'],
      educationalQualifications: ['B.Tech / B.Sc / M.Sc in CS, Statistics, Math, Economics, or Engineering—plus strong applied modeling & stats portfolio'],
      thingsToUnderstandBeforeChoosing: [
        'Data Science is NOT only calling .fit() on deep learning models; feature engineering, leak-free validation, SQL, and statistics dominate real work.',
        'Fresher roles in pure Data Science are competitive—building strong SQL + Python + Stats foundations often overlaps cleanly with Data Analytics.'
      ]
    },
    stages: makeTechStages('Data Science', 'Python + SQL + Applied Stats + Scikit-Learn'),
    nodes: [
      buildSkillNode({
        id: 'ds-python',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Python Programming & Reproducible Notebooks',
        level: 'Foundation',
        estimatedDuration: '3–4 weeks',
        templateKey: 'python_programming',
        whyItMatters: 'Python is the primary analytical and modeling language across modern Data Science teams.',
        whereUsedInRealWork: 'Data pipelines, experimental notebooks, and reproducible scripts.',
        handsOnProjectId: 'ds-proj-1',
        jobDescriptionRelevance: 'Required foundational language on virtually all Data Science job postings.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ds-stats', 'ds-sql']
      }),
      buildSkillNode({
        id: 'ds-stats',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Probability, Statistics & Hypothesis Testing (A/B Tests)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'statistics_probability',
        whyItMatters: 'Without statistical rigor, models overfit noise and A/B experiments ship broken features.',
        whereUsedInRealWork: 'Product experimentation, confidence intervals, and uncertainty estimation.',
        handsOnProjectId: 'ds-proj-1',
        jobDescriptionRelevance: 'Heavily tested in Data Science & Decision Science interviews.',
        prerequisiteIds: ['ds-python'],
        nextRecommendedIds: ['ds-eda']
      }),
      buildSkillNode({
        id: 'ds-sql',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'SQL Data Extraction & Analytical Joins',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        templateKey: 'sql_databases',
        whyItMatters: 'Training data lives in relational/warehouse tables; Data Scientists pull and join features via SQL daily.',
        whereUsedInRealWork: 'Feature extraction queries and cohort labeling.',
        handsOnProjectId: 'ds-proj-1',
        jobDescriptionRelevance: 'SQL is routinely tested alongside Python in Data Science screens.',
        prerequisiteIds: ['ds-python'],
        nextRecommendedIds: ['ds-eda']
      }),
      buildSkillNode({
        id: 'ds-eda',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 2,
        title: 'Exploratory Data Analysis & Feature Engineering (Pandas/NumPy)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        templateKey: 'python_data_analysis',
        whyItMatters: 'Good features and clean leak-free splits matter more than complex algorithms.',
        whereUsedInRealWork: 'Discovering data leakage, handling class imbalance, and engineering predictive signals.',
        handsOnProjectId: 'ds-proj-1',
        jobDescriptionRelevance: 'Take-home DS cases evaluate EDA clarity and feature reasoning first.',
        prerequisiteIds: ['ds-stats', 'ds-sql'],
        nextRecommendedIds: ['ds-ml']
      }),
      buildSkillNode({
        id: 'ds-ml',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Supervised & Unsupervised Modeling (Scikit-Learn & Validation)',
        level: 'Advanced',
        estimatedDuration: '5 weeks',
        aboutSkill: 'Training linear/logistic regression, tree ensembles (Random Forest, Gradient Boosting), clustering, and evaluating Precision/Recall/ROC-AUC/RMSE without target leakage.',
        whyItMatters: 'Understanding bias-variance trade-offs and cost of false positives vs false negatives creates real business value.',
        whereUsedInRealWork: 'Churn prediction, demand forecasting, credit scoring, and customer segmentation.',
        whatToLearn: ['Train/validation/test splits & k-fold cross-validation', 'Regression (MAE, RMSE) vs Classification (Precision, Recall, F1, ROC-AUC)', 'Feature importance & avoiding target leakage'],
        learningGuidance: [
          {
            heading: '1. Always Beat a Simple Baseline First',
            explanation: 'Compare your gradient-boosted model against a simple median or logistic baseline; if gain is tiny, inspect features before adding complexity.',
            keyConcepts: ['Cross-validation', 'Data leakage traps', 'Precision vs Recall trade-off']
          }
        ],
        freeResources: [
          { title: 'Scikit-Learn Official User Guide', provider: 'Scikit-Learn', url: 'https://scikit-learn.org/stable/user_guide.html', resourceType: 'Official Docs' },
          { title: 'Kaggle Intro & Intermediate ML Courses', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn', resourceType: 'Free Course' },
          ytSearchResource('Scikit Learn Machine Learning Pipeline Validation Course', 'scikit learn machine learning cross validation classification regression tutorial')
        ],
        practicalActivity: {
          title: 'Leak-Free Churn Prediction Pipeline',
          steps: ['Split customer dataset cleanly before preprocessing using sklearn Pipeline.', 'Compare Logistic Regression vs Random Forest using ROC-AUC and Precision@Top20%.'],
          outcome: 'Reproducible ML validation notebook.'
        },
        handsOnProjectId: 'ds-proj-2',
        jobDescriptionRelevance: 'Core technical pillar of Data Science portfolios.',
        prerequisiteIds: ['ds-eda'],
        nextRecommendedIds: ['ds-comm']
      }),
      buildSkillNode({
        id: 'ds-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Model Explainability, Ethics & Business Translation',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Executives adopt models only when they trust feature drivers, error bounds, and fairness safeguards.',
        whereUsedInRealWork: 'Stakeholder readouts, model cards, and decision threshold reviews.',
        handsOnProjectId: 'ds-proj-2',
        jobDescriptionRelevance: 'Bridging math into clear product/revenue trade-offs wins senior evaluation.',
        prerequisiteIds: ['ds-ml'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Exploratory Data Analysis & cleaning', 'Statistical & A/B experiment analysis', 'Predictive modeling & validation', 'Translating model outputs into decisions'],
      technicalSkills: ['Python (Pandas, NumPy, Scikit-Learn)', 'SQL querying', 'Probability, Statistics & Hypothesis testing', 'Model evaluation & leak prevention'],
      softSkills: ['Scientific skepticism', 'Clear business translation', 'Ethical awareness around data bias'],
      softwareAndTools: ['Python / Jupyter', 'PostgreSQL / SQL', 'Scikit-Learn / Statsmodels', 'Git & GitHub'],
      commonResponsibilities: ['Analyzing product experiments', 'Building forecasting & propensity models', 'Quantifying business ROI of interventions'],
      typicalWorkTasks: ['Debugging why model accuracy dropped in production (data drift)', 'Designing sample size & evaluation metrics for an A/B pricing test'],
      qualificationsNeeded: ['Bachelor’s/Master’s in Quantitative field or strong reproducible modeling + stats portfolio'],
      waysToDemonstrateCompetency: ['Leak-free ML pipeline repo comparing baseline vs tuned model + business threshold analysis', 'Well-documented A/B test or statistical case study'],
      honestyNote: 'Real Data Science rewards clear problem framing and clean validation far more than complex black-box buzzwords.'
    },
    practicalProjects: [
      {
        id: 'ds-proj-1',
        title: 'Statistical A/B Experiment & Exploratory Insights Report',
        level: 'Beginner',
        purpose: 'Apply SQL extraction, Pandas EDA, and hypothesis testing to decide whether a product change truly worked.',
        skillsRequired: ['SQL', 'Pandas', 'Confidence intervals & p-values'],
        instructions: 'Evaluate a simulated checkout or study-reminder A/B test across segments, checking sample ratio mismatch and novelty bias.',
        stepsToComplete: ['Aggregate variant metrics cleanly.', 'Run statistical significance & confidence interval checks.', 'Write a clear ship/do-not-ship memo with caveats.'],
        toolsRequired: ['Python (SciPy/Pandas)', 'SQL'],
        whatYouWillLearn: ['Practical experimentation traps', 'Communicating uncertainty cleanly'],
        whatYouCanDemonstrate: 'Product Data Science & Decision Science readiness.'
      },
      {
        id: 'ds-proj-2',
        title: 'End-to-End Customer Churn / Credit Risk Prediction Pipeline',
        level: 'Intermediate',
        purpose: 'Build a leak-free scikit-learn Pipeline with business cost-aware decision thresholds.',
        skillsRequired: ['Scikit-Learn Pipelines', 'Cross-validation', 'Precision-Recall trade-off'],
        instructions: 'Preprocess numeric/categorical features inside ColumnTransformer, benchmark baseline vs gradient-boosted trees, and quantify expected retention savings.',
        stepsToComplete: ['Prevent preprocessing leakage with sklearn Pipeline.', 'Evaluate ROC-AUC, Precision, Recall, and calibration.', 'Publish clean GitHub repo with reproducible README & model card.'],
        toolsRequired: ['Python', 'Scikit-Learn', 'GitHub'],
        whatYouWillLearn: ['Production-clean modeling habits', 'Cost-sensitive threshold selection'],
        whatYouCanDemonstrate: 'Applied Data Science rigor.'
      }
    ]
  },

  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    tagline: 'Build intelligent software systems leveraging LLMs, retrieval pipelines, vision/language models, evaluation harnesses, and responsible AI guardrails.',
    about: {
      whatIsIt: 'Artificial Intelligence engineering focuses on building, integrating, evaluating, and safely deploying intelligent applications—spanning LLM workflows, RAG systems, multimodal reasoning, and classic AI search/agents.',
      whatProfessionalsDo: 'AI Engineers connect foundation models and vector retrieval to real software backends, build rigorous evaluation datasets to measure accuracy/hallucinations, optimize latency/cost, and enforce safety/privacy guardrails.',
      dailyResponsibilities: [
        'Design structured prompt templates, tool-calling workflows, and Retrieval-Augmented Generation (RAG) pipelines',
        'Build automated evaluation suites measuring answer faithfulness, latency, and edge-case failures',
        'Integrate AI APIs cleanly into Python/TypeScript backends with caching and fallbacks',
        'Implement privacy filtering, citation grounding, and human-in-the-loop safety checks'
      ],
      whereTheyWork: ['AI-native product startups', 'Enterprise software & SaaS platforms', 'Cloud & developer-tool teams', 'Applied AI research labs'],
      relevantIndustries: ['SaaS & Enterprise Software', 'EdTech & Healthcare Tech', 'FinTech', 'Developer Platforms', 'Customer Automation'],
      careerOpportunities: ['AI Application Engineer', 'LLM / GenAI Engineer', 'Applied AI Developer', 'AI Evaluation & Safety Engineer', 'AI Solutions Architect'],
      educationalQualifications: ['CS / Engineering / Software Developer foundation + strong Python/TypeScript API engineering and verifiable deployed AI projects'],
      thingsToUnderstandBeforeChoosing: [
        'Production AI engineering is 80% software engineering, data retrieval quality, and systematic evaluation—not merely chatting with prompts.',
        'Hallucination control, latency, cost budgets, and user privacy determine whether an AI feature survives production.'
      ]
    },
    stages: makeTechStages('Artificial Intelligence', 'Python/APIs + ML concepts + RAG & Evals'),
    nodes: [
      buildSkillNode({
        id: 'ai-python-api',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Python Engineering & JSON/REST API Fundamentals',
        level: 'Foundation',
        estimatedDuration: '3–4 weeks',
        templateKey: 'python_programming',
        whyItMatters: 'Every modern AI system orchestrates APIs, structured JSON schemas, async requests, and clean backend code.',
        whereUsedInRealWork: 'AI SDK integrations, structured output parsing, and backend pipelines.',
        handsOnProjectId: 'ai-proj-1',
        jobDescriptionRelevance: 'Strong Python/TypeScript software engineering is required for AI Engineer roles.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ai-math-ml', 'ai-git']
      }),
      buildSkillNode({
        id: 'ai-git',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Git Version Control & Experiment Tracking',
        level: 'Foundation',
        estimatedDuration: '1–2 weeks',
        templateKey: 'git_version_control',
        whyItMatters: 'Tracking prompt versions, eval datasets, and code cleanly prevents silent regressions.',
        whereUsedInRealWork: 'Team AI engineering repositories.',
        handsOnProjectId: 'ai-proj-1',
        jobDescriptionRelevance: 'Standard team engineering practice.',
        prerequisiteIds: ['ai-python-api'],
        nextRecommendedIds: ['ai-llm-rag']
      }),
      buildSkillNode({
        id: 'ai-math-ml',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Core AI & Machine Learning Concepts (Vectors, Embeddings & Transformers)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Understanding supervised learning foundations, neural networks conceptually, vector embeddings, cosine similarity, attention/transformers intuition, and model failure modes.',
        whyItMatters: 'Knowing how embeddings, context windows, and probability sampling actually work lets you debug why semantic search fails.',
        whereUsedInRealWork: 'Choosing embedding models, tuning chunking sizes, and troubleshooting retrieval quality.',
        whatToLearn: ['Classification vs regression vs embeddings', 'How LLMs tokenize text and predict next tokens (temperature, context limits)', 'Vector similarity search (cosine vs dot product)'],
        learningGuidance: [
          {
            heading: '1. Embeddings Are Meaning Coordinates',
            explanation: 'Embedding models map sentences into numeric vectors so semantically related ideas ("fee refund" and "tuition return") sit close together even without exact keyword matches.',
            keyConcepts: ['Tokenization', 'Vector Embeddings', 'Transformers intuition', 'Temperature & Determinism']
          }
        ],
        freeResources: [
          { title: 'Google Machine Learning Crash Course', provider: 'Google Developers', url: 'https://developers.google.com/machine-learning/crash-course', resourceType: 'Free Course' },
          ytSearchResource('How LLMs Embeddings & Transformers Work Visually', 'how LLMs embeddings transformers work visually 3Blue1Brown Andrej Karpathy')
        ],
        practicalActivity: {
          title: 'Build a Minimal Semantic Search Script with Embeddings',
          steps: ['Embed 20 short study FAQs and rank top 3 matches for 5 user questions using cosine similarity.'],
          outcome: 'Working semantic retrieval prototype.'
        },
        handsOnProjectId: 'ai-proj-1',
        jobDescriptionRelevance: 'AI Engineer interviews test conceptual depth beneath API wrappers.',
        prerequisiteIds: ['ai-python-api'],
        nextRecommendedIds: ['ai-llm-rag']
      }),
      buildSkillNode({
        id: 'ai-llm-rag',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Structured Outputs, Tool Calling & Retrieval-Augmented Generation (RAG)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Designing reliable RAG architectures (document parsing, smart chunking, hybrid keyword+vector retrieval, citations) and deterministic JSON tool-calling pipelines.',
        whyItMatters: 'Grounding responses in verified documents cuts hallucinations dramatically without costly model retraining.',
        whereUsedInRealWork: 'Enterprise knowledge assistants, document Q&A, and workflow automation.',
        whatToLearn: ['Document chunking strategies & metadata filtering', 'Hybrid search (BM25 + vector) and re-ranking', 'Strict JSON schema validation & function/tool calling'],
        learningGuidance: [
          {
            heading: '1. Retrieval Quality Drives Answer Quality',
            explanation: 'If your retriever pulls the wrong paragraph, even the smartest LLM will give a polished wrong answer. Inspect retrieved chunks first!',
            keyConcepts: ['Chunk overlap & metadata', 'Citation grounding', 'JSON schema validation']
          }
        ],
        freeResources: [
          { title: 'Anthropic & OpenAI / Google Prompt & Structured Output Guides', provider: 'Google AI for Developers', url: 'https://ai.google.dev/gemini-api/docs', resourceType: 'Official Docs' },
          ytSearchResource('RAG Architecture Chunking Hybrid Search & Tool Calling', 'RAG architecture retrieval augmented generation chunking hybrid search tutorial')
        ],
        practicalActivity: {
          title: 'Cited Document Q&A Prototype',
          steps: ['Index 5 public PDF/Markdown guides into chunks with page/section metadata.', 'Return answers strictly citing exact source sections—and returning "Not found in documents" when absent.'],
          outcome: 'Citation-grounded RAG prototype.'
        },
        handsOnProjectId: 'ai-proj-2',
        jobDescriptionRelevance: 'The single most requested applied AI engineering architecture.',
        prerequisiteIds: ['ai-math-ml', 'ai-git'],
        nextRecommendedIds: ['ai-evals-safety']
      }),
      buildSkillNode({
        id: 'ai-evals-safety',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'AI Evaluations (Evals), Guardrails & Responsible AI',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Creating automated golden evaluation datasets to test prompt/model changes quantitatively, preventing prompt injection, and protecting user privacy.',
        whyItMatters: 'You cannot ship reliable AI products based on "it looked good twice when I tested it".',
        whereUsedInRealWork: 'Regression testing before releasing new prompts, safety filters, and cost/latency tracking.',
        whatToLearn: ['Building a 30–50 question Golden Eval dataset', 'Measuring retrieval recall, answer accuracy, and refusal behavior', 'Prompt injection defense & PII redaction'],
        learningGuidance: [
          {
            heading: '1. Evals Are Unit Tests for AI',
            explanation: 'Whenever you change a prompt or chunk size, run your 40-case eval script automatically to confirm accuracy improved without breaking old cases.',
            keyConcepts: ['Golden test sets', 'Faithfulness & Relevance metrics', 'Guardrails & PII safety']
          }
        ],
        freeResources: [
          { title: 'NIST AI Risk Management Overview', provider: 'NIST', url: 'https://www.nist.gov/itl/ai-risk-management-framework', resourceType: 'Official Docs' },
          ytSearchResource('LLM Evaluation Evals & Prompt Security Explained', 'LLM evaluation evals RAGAS prompt injection guardrails tutorial')
        ],
        practicalActivity: {
          title: 'Build a 25-Case Automated Eval Script',
          steps: ['Write 25 test queries (including 5 unanswerable trap questions) and score your RAG prototype automatically.'],
          outcome: 'Quantitative accuracy & hallucination scorecard.'
        },
        handsOnProjectId: 'ai-proj-2',
        jobDescriptionRelevance: 'Eval discipline immediately separates serious AI Engineers from demo builders.',
        prerequisiteIds: ['ai-llm-rag'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Python/TypeScript AI orchestration', 'RAG & vector search architecture', 'Structured tool-calling & API integration', 'Automated AI evaluation & safety'],
      technicalSkills: ['Python & REST APIs', 'Embeddings, vector databases & hybrid retrieval', 'Prompt engineering & JSON validation', 'Eval harnesses & latency optimization'],
      softSkills: ['Empirical measurement mindset', 'Skepticism toward unverified outputs', 'Clear product & safety judgment'],
      softwareAndTools: ['Python / TypeScript', 'Model APIs (Gemini / OpenAI / Anthropic)', 'PostgreSQL pgvector / FAISS / Chroma', 'Git'],
      commonResponsibilities: ['Building reliable AI workflows', 'Measuring hallucination & retrieval error rates', 'Integrating AI safely into production web apps'],
      typicalWorkTasks: ['Debugging why a RAG pipeline missed a policy clause', 'Cutting API latency and token cost by 40% with caching & evals'],
      qualificationsNeeded: ['Strong Software/CS engineering skills + deployed AI systems featuring documented evaluations and failure-handling'],
      waysToDemonstrateCompetency: ['Live or GitHub RAG app with citation grounding + automated 30-case Eval report', 'Clear write-up of accuracy vs cost trade-offs'],
      honestyNote: 'Thin chat-UI wrappers no longer stand out; show real retrieval architecture, error handling, and evaluation metrics.'
    },
    practicalProjects: [
      {
        id: 'ai-proj-1',
        title: 'Structured Study/Document Extractor with Schema Validation',
        level: 'Beginner',
        purpose: 'Practice deterministic JSON extraction, error retries, and verification checks instead of fragile free-text prompts.',
        skillsRequired: ['Python / TypeScript', 'Schema validation (Pydantic/Zod)', 'Error handling'],
        instructions: 'Extract structured records (topics, deadlines, key terms) from messy syllabus PDFs/text into validated JSON with automatic fallback handling.',
        stepsToComplete: ['Define strict schema with Zod or Pydantic.', 'Implement retry logic for malformed responses.', 'Log token cost & latency cleanly.'],
        toolsRequired: ['Python / TypeScript', 'Pydantic / Zod'],
        whatYouWillLearn: ['Reliable structured AI integration'],
        whatYouCanDemonstrate: 'Production software discipline around AI outputs.'
      },
      {
        id: 'ai-proj-2',
        title: 'Citation-Grounded Knowledge Assistant with Automated Eval Suite',
        level: 'Intermediate',
        purpose: 'Build a complete RAG pipeline over verified handbooks paired with an automated accuracy & hallucination test harness.',
        skillsRequired: ['Embeddings & hybrid retrieval', 'Citation enforcement', 'Eval datasets'],
        instructions: 'Ingest multi-section public handbooks, retrieve top passages with metadata citations, refuse out-of-scope queries honestly, and score 30 test cases.',
        stepsToComplete: ['Chunk documents with section headers.', 'Implement retrieval + citation prompt.', 'Run 30-case eval script reporting accuracy and refusal precision in README.'],
        toolsRequired: ['Python', 'FAISS / pgvector / SQLite', 'GitHub'],
        whatYouWillLearn: ['End-to-end RAG debugging and measurement'],
        whatYouCanDemonstrate: 'Serious Applied AI Engineer capability.'
      }
    ]
  },

  {
    id: 'machine-learning',
    title: 'Machine Learning',
    tagline: 'Design, train, optimize, and deploy predictive and deep learning models from mathematical foundations through production MLOps.',
    about: {
      whatIsIt: 'Machine Learning Engineering bridges statistics, linear algebra, optimization algorithms, and scalable software engineering to turn raw data into reliable production ML models.',
      whatProfessionalsDo: 'ML Engineers build reproducible feature/training pipelines (scikit-learn, PyTorch), run rigorous cross-validation, optimize inference speed, and monitor model drift in production.',
      dailyResponsibilities: [
        'Build clean, reproducible data preprocessing and feature-generation pipelines',
        'Train and tune tabular (XGBoost/LightGBM) or neural (PyTorch) models systematically',
        'Track experiments, hyperparameter sweeps, and error slices across subgroups',
        'Package models behind fast APIs and monitor latency, memory, and prediction drift'
      ],
      whereTheyWork: ['Tech product & recommendation/search teams', 'Autonomous systems, vision, and speech startups', 'Banking fraud & quantitative risk teams', 'Cloud ML infrastructure firms'],
      relevantIndustries: ['E-Commerce Recommendations & Ads', 'FinTech Fraud & Risk', 'Computer Vision & Robotics', 'Healthcare Diagnostics', 'Cloud Platforms'],
      careerOpportunities: ['Junior ML Engineer', 'Applied Scientist / ML Developer', 'Computer Vision / NLP Engineer', 'MLOps Engineer', 'Senior ML Architect'],
      educationalQualifications: ['B.Tech / M.Tech / B.Sc / M.Sc in CS, AI/ML, Math, or ECE', 'Strong software engineering + math intuition + PyTorch/scikit-learn/deployment portfolio'],
      thingsToUnderstandBeforeChoosing: [
        'Pure modeling is a small slice—data pipelines, debugging tensor shapes, leakage audits, and serving infrastructure take huge engineering skill.',
        'Strong linear algebra, calculus gradients, and probability make troubleshooting neural nets dramatically easier.'
      ]
    },
    stages: makeTechStages('Machine Learning', 'Math + Python/NumPy + Scikit-Learn + PyTorch + MLOps'),
    nodes: [
      buildSkillNode({
        id: 'ml-math-numpy',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Python, Vectorized NumPy & Essential ML Math',
        level: 'Foundation',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Connecting vectors, matrices, dot products, partial derivatives (gradient descent), and probability distributions directly to vectorized NumPy code.',
        whyItMatters: 'Understanding shapes, gradients, and loss curves helps you debug exploding losses or silent broadcasting bugs fast.',
        whereUsedInRealWork: 'Custom loss functions, feature scaling, and neural layer math.',
        whatToLearn: ['Vectors, matrices, eigenvalues intuition & NumPy broadcasting', 'Derivatives, chain rule, and Gradient Descent step intuition', 'Probability distributions, Bayes theorem, and variance'],
        learningGuidance: [
          {
            heading: '1. Implement Gradient Descent Once From Scratch',
            explanation: 'Coding linear regression in 25 lines of NumPy makes learning rates, convergence, and overfitting click permanently.',
            keyConcepts: ['Matrix multiplication', 'Gradient Descent', 'Loss landscapes']
          }
        ],
        freeResources: [
          { title: '3Blue1Brown Essence of Linear Algebra & Calculus', provider: '3Blue1Brown', url: 'https://www.3blue1brown.com/', resourceType: 'Free Course' },
          ytSearchResource('Linear Algebra Calculus & NumPy for Machine Learning', 'mathematics for machine learning linear algebra gradient descent numpy')
        ],
        practicalActivity: {
          title: 'Linear Regression via NumPy Gradient Descent',
          steps: ['Implement MSE loss and gradient updates using pure NumPy arrays (no sklearn).', 'Plot loss decreasing across iterations.'],
          outcome: 'First-principles ML understanding.'
        },
        handsOnProjectId: 'ml-proj-1',
        jobDescriptionRelevance: 'Frequently probed in ML Engineer conceptual interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ml-classical', 'ml-git']
      }),
      buildSkillNode({
        id: 'ml-git',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Git Version Control & Reproducible Environments',
        level: 'Foundation',
        estimatedDuration: '1–2 weeks',
        templateKey: 'git_version_control',
        whyItMatters: 'ML codebases fail when environment packages, seeds, and model configs go untracked.',
        whereUsedInRealWork: 'Versioned training pipelines and team collaboration.',
        handsOnProjectId: 'ml-proj-1',
        jobDescriptionRelevance: 'Baseline engineering expectation.',
        prerequisiteIds: ['ml-math-numpy'],
        nextRecommendedIds: ['ml-deep-learning']
      }),
      buildSkillNode({
        id: 'ml-classical',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Classical ML & Ensembles (Scikit-Learn, XGBoost & Error Analysis)',
        level: 'Intermediate',
        estimatedDuration: '4–5 weeks',
        aboutSkill: 'Mastering Linear/Logistic Regression, Regularization (L1/L2), Decision Trees, Random Forests, Gradient Boosting (XGBoost/LightGBM), and disciplined error analysis.',
        whyItMatters: 'In tabular industry problems (fraud, pricing, churn), gradient-boosted trees consistently outperform deep neural networks.',
        whereUsedInRealWork: 'Credit risk scoring, demand forecasting, ranking, and anomaly detection.',
        whatToLearn: ['Bias-variance trade-off & regularization', 'Cross-validation, stratified splits & hyperparameter tuning', 'Gradient Boosted Trees (XGBoost / LightGBM)'],
        learningGuidance: [
          {
            heading: '1. Inspect Errors Slice-by-Slice',
            explanation: 'Overall 92% accuracy can hide 40% failure on a key user segment; always slice confusion matrices by subgroup.',
            keyConcepts: ['Bias vs Variance', 'XGBoost / LightGBM', 'Error slicing']
          }
        ],
        freeResources: [
          { title: 'Google ML Crash Course', provider: 'Google Developers', url: 'https://developers.google.com/machine-learning/crash-course', resourceType: 'Free Course' },
          ytSearchResource('Machine Learning Scikit-Learn XGBoost Full Course', 'machine learning scikit learn xgboost pipeline cross validation tutorial')
        ],
        practicalActivity: {
          title: 'Benchmark Logistic Regression vs LightGBM/XGBoost',
          steps: ['Compare baseline vs boosted ensemble on a public tabular dataset with 5-fold CV.', 'Inspect top error cases manually.'],
          outcome: 'Benchmarked tabular ML repository.'
        },
        handsOnProjectId: 'ml-proj-1',
        jobDescriptionRelevance: 'Core practical test for ML Engineer and Applied Scientist roles.',
        prerequisiteIds: ['ml-math-numpy'],
        nextRecommendedIds: ['ml-deep-learning']
      }),
      buildSkillNode({
        id: 'ml-deep-learning',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Deep Learning & PyTorch (CNNs, Embeddings & Fine-Tuning)',
        level: 'Advanced',
        estimatedDuration: '5 weeks',
        aboutSkill: 'Building Dataset/DataLoader pipelines, neural architectures, backpropagation debugging, transfer learning, and fine-tuning pretrained models in PyTorch.',
        whyItMatters: 'PyTorch dominates modern vision, speech, NLP, and multimodal model development.',
        whereUsedInRealWork: 'Document OCR, image classification, semantic embeddings, and domain fine-tuning.',
        whatToLearn: ['PyTorch Tensors, Autograd, nn.Module & training loops', 'Overfitting a single batch first as a sanity check', 'Transfer learning & fine-tuning pretrained backbones'],
        learningGuidance: [
          {
            heading: '1. Sanity Check on 1 Batch First',
            explanation: 'Before training for hours on GPUs, verify your PyTorch loop can drive loss near zero on a single 16-item batch.',
            keyConcepts: ['nn.Module & DataLoader', 'Transfer learning', 'Learning rate schedules']
          }
        ],
        freeResources: [
          { title: 'PyTorch Official Tutorials', provider: 'PyTorch', url: 'https://pytorch.org/tutorials/', resourceType: 'Official Docs' },
          ytSearchResource('PyTorch Deep Learning Full Practical Course', 'PyTorch deep learning complete tutorial training loop transfer learning')
        ],
        practicalActivity: {
          title: 'Fine-Tune a Pretrained Image or Text Classifier in PyTorch',
          steps: ['Build a clean PyTorch Dataset + training/validation loop in Google Colab.', 'Log validation metrics per epoch and save best checkpoint.'],
          outcome: 'Clean PyTorch training script.'
        },
        handsOnProjectId: 'ml-proj-2',
        jobDescriptionRelevance: 'Directly expected in Deep Learning, Vision, and NLP Engineer job postings.',
        prerequisiteIds: ['ml-classical', 'ml-git'],
        nextRecommendedIds: ['ml-mlops']
      }),
      buildSkillNode({
        id: 'ml-mlops',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Model Serving (FastAPI), Packaging & Drift Monitoring (MLOps)',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Turning trained model weights into fast, containerized inference APIs with input validation, latency checks, and data drift alerts.',
        whyItMatters: 'A Jupyter notebook on your laptop generates zero user value until deployed reliably behind an API.',
        whereUsedInRealWork: 'Production ML microservices and batch scoring pipelines.',
        whatToLearn: ['Saving/loading artifacts cleanly (ONNX / TorchScript / joblib)', 'FastAPI prediction endpoints with schema checks', 'Monitoring prediction latency & input distribution drift'],
        learningGuidance: [
          {
            heading: '1. Pin Versions & Preprocess Deterministically',
            explanation: 'Serving bugs happen mostly when training preprocessing (scalers, tokenizers, column orders) differs slightly from API inference code.',
            keyConcepts: ['Training-serving skew', 'FastAPI inference', 'Containerization basics']
          }
        ],
        freeResources: [
          { title: 'Made With ML (MLOps Production Guide)', provider: 'Made With ML', url: 'https://madewithml.com/', resourceType: 'Free Course' },
          ytSearchResource('MLOps Deploy ML Model with FastAPI and Docker', 'deploy machine learning model FastAPI Docker MLOps tutorial')
        ],
        practicalActivity: {
          title: 'Serve Your Trained Model Behind a Validated FastAPI Endpoint',
          steps: ['Wrap your preprocessing + model artifact inside a FastAPI `/predict` endpoint with automated tests.'],
          outcome: 'Deployable ML microservice.'
        },
        handsOnProjectId: 'ml-proj-2',
        jobDescriptionRelevance: 'Production serving skills strongly differentiate ML Engineer candidates from pure notebook learners.',
        prerequisiteIds: ['ml-deep-learning'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Data & feature pipelines', 'Classical ML & Deep Learning', 'Hyperparameter tuning & error slicing', 'Production model serving (MLOps)'],
      technicalSkills: ['Python, NumPy, Scikit-Learn, PyTorch', 'ML Math (Linear Algebra, Gradients, Probability)', 'FastAPI / Git / Docker basics'],
      softSkills: ['Systematic debugging patience', 'Honest experiment reporting', 'Engineering collaboration'],
      softwareAndTools: ['Python / PyTorch / Scikit-Learn', 'FastAPI / Docker', 'SQL', 'Git & GitHub'],
      commonResponsibilities: ['Training & evaluating ML models', 'Writing clean reproducible training pipelines', 'Deploying and monitoring inference services'],
      typicalWorkTasks: ['Debugging training-serving feature mismatch', 'Improving recall on rare fraud cases without exploding false alarms'],
      qualificationsNeeded: ['B.Tech/M.Tech/M.Sc in CS/AI/Math or verifiable engineering + deployed ML portfolio'],
      waysToDemonstrateCompetency: ['Modular Python training repo (not only messy notebooks) + FastAPI serving demo', 'Clear error-analysis breakdown in README'],
      honestyNote: 'Strong ML Engineers master tabular baselines and clean software engineering before chasing massive deep architectures.'
    },
    practicalProjects: [
      {
        id: 'ml-proj-1',
        title: 'Modular Tabular Prediction Engine (Baseline vs XGBoost + Error Audit)',
        level: 'Intermediate',
        purpose: 'Practice clean modular Python ML pipelines with cross-validation and subgroup error analysis.',
        skillsRequired: ['Scikit-Learn', 'XGBoost/LightGBM', 'Modular Python'],
        instructions: 'Organize training, validation, and evaluation into clean `.py` modules comparing simple vs boosted models on real tabular data.',
        stepsToComplete: ['Implement reproducible CV split.', 'Track metrics cleanly across runs.', 'Document failure modes and feature leakage checks in README.'],
        toolsRequired: ['Python', 'Scikit-Learn', 'Git'],
        whatYouWillLearn: ['Engineering discipline beyond Jupyter cells'],
        whatYouCanDemonstrate: 'Solid ML Engineer coding standards.'
      },
      {
        id: 'ml-proj-2',
        title: 'Fine-Tuned PyTorch Classifier Deployed via FastAPI',
        level: 'Advanced',
        purpose: 'Connect PyTorch transfer learning directly to a validated API service ready for real users.',
        skillsRequired: ['PyTorch', 'Transfer learning', 'FastAPI', 'Automated tests'],
        instructions: 'Fine-tune a compact pretrained vision or text model cleanly, export weights, and serve predictions via FastAPI with test coverage.',
        stepsToComplete: ['Train & validate in PyTorch with early stopping.', 'Build `/predict` endpoint with Pydantic input validation.', 'Benchmark response latency and document limits honestly.'],
        toolsRequired: ['PyTorch', 'FastAPI', 'GitHub'],
        whatYouWillLearn: ['Preventing training-serving skew', 'End-to-end model deployment'],
        whatYouCanDemonstrate: 'Production ML lifecycle ownership.'
      }
    ]
  },

  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    tagline: 'Protect networks, applications, cloud infrastructure, and sensitive data by preventing, detecting, and responding to security threats ethically.',
    educationSystemNote: 'Cybersecurity emphasizes hands-on Linux/networking defense, defensive SOC/blue-team skills, ethical application testing (strictly within authorized labs), and respected certifications (CompTIA Security+, eJPT, BTL1).',
    about: {
      whatIsIt: 'Cybersecurity protects digital systems, identities, and data from unauthorized access, disruptions, and breaches across corporate IT, cloud, and software apps.',
      whatProfessionalsDo: 'Security Analysts and Engineers monitor SIEM security alerts, patch vulnerabilities, audit web apps for flaws like SQLi/XSS, configure IAM least-privilege policies, and lead incident response.',
      dailyResponsibilities: [
        'Triage security alerts in SIEM dashboards to distinguish false positives from real attacks',
        'Review network logs, firewall rules, and IAM permissions for misconfigurations',
        'Assess web applications and APIs against OWASP Top 10 vulnerabilities',
        'Coordinate patching, threat hunting, and clear incident remediation reports'
      ],
      whereTheyWork: ['Security Operations Centers (SOC)', 'MSSPs & Cybersecurity Consultancies', 'Fintech, Banking & Enterprise IT Security teams', 'Product Application Security teams'],
      relevantIndustries: ['Banking & FinTech', 'IT & Cloud Providers', 'Government & Defense', 'Healthcare & E-Commerce'],
      careerOpportunities: ['SOC Analyst (Tier 1/2)', 'Information Security Analyst', 'Vulnerability Management Analyst', 'Application Security (AppSec) Engineer', 'Cloud Security / Penetration Tester'],
      educationalQualifications: ['B.Tech/BCA/B.Sc IT + strong hands-on lab portfolios (TryHackMe / Hack The Box Defensive & AppSec labs)', 'CompTIA Security+, Blue Team Level 1 (BTL1), or OSCP/PNPT depending on Blue vs Red track'],
      thingsToUnderstandBeforeChoosing: [
        'Most entry-level jobs are DEFENSIVE (SOC Analyst, IAM, Governance/Risk, Vulnerability Management)—not Hollywood hacking.',
        'Never test systems without explicit written authorization; practice strictly on legal intentionally vulnerable labs.'
      ]
    },
    stages: makeTechStages('Cybersecurity', 'Networking + Linux + OWASP + SIEM SOC labs'),
    nodes: [
      buildSkillNode({
        id: 'sec-net-linux',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Networking Protocols (TCP/IP, DNS, HTTP) & Linux CLI',
        level: 'Foundation',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Understanding how packets travel (OSI/TCP-IP, ports, DNS, TLS/HTTPS) and navigating Linux permissions, processes, and logs from the command line.',
        whyItMatters: 'You cannot defend or audit a server or network when you do not understand normal traffic and Linux logs.',
        whereUsedInRealWork: 'Packet inspection (Wireshark), SSH server checks, and Linux log analysis.',
        whatToLearn: ['TCP/UDP ports, DNS resolution, HTTP vs HTTPS/TLS handshake', 'Linux file permissions (chmod/chown), grep/awk log searching, systemd processes', 'Basic Wireshark packet filtering'],
        learningGuidance: [
          {
            heading: '1. Know Normal Traffic First',
            explanation: 'Spotting malicious beaconing or privilege escalation depends entirely on recognizing what normal DNS, HTTP, and Linux auth logs look like.',
            keyConcepts: ['TCP/IP & Ports', 'DNS & TLS', 'Linux permissions & /var/log']
          }
        ],
        freeResources: [
          { title: 'Professor Messer Network+ / Security+ Free Videos', provider: 'Professor Messer', url: 'https://www.professormesser.com/', resourceType: 'Free Course' },
          ytSearchResource('Networking & Linux Fundamentals for Cybersecurity Beginners', 'networking TCP IP DNS Linux command line cybersecurity beginners')
        ],
        practicalActivity: {
          title: 'Linux Log Search & Wireshark Traffic Inspection',
          steps: ['Practice searching failed SSH login patterns using grep/awk on sample auth logs.', 'Capture normal DNS + HTTPS lookups in Wireshark and inspect headers.'],
          outcome: 'Command-line & packet analysis familiarity.'
        },
        handsOnProjectId: 'sec-proj-1',
        jobDescriptionRelevance: 'Screened heavily in SOC Analyst & Junior Security interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['sec-threats-iam', 'sec-owasp']
      }),
      buildSkillNode({
        id: 'sec-threats-iam',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Security Principles (CIA Triad, IAM, Encryption & Phishing Defense)',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Applying Confidentiality, Integrity, and Availability (CIA), Least Privilege Identity & Access Management (MFA, RBAC), symmetric/asymmetric cryptography concepts, and phishing triage.',
        whyItMatters: 'Stolen credentials and over-privileged accounts cause more breaches than exotic zero-days.',
        whereUsedInRealWork: 'Access audits, email phishing analysis, and security awareness controls.',
        whatToLearn: ['CIA Triad & Defense-in-Depth', 'Least Privilege, RBAC, MFA & Password Hashing concepts', 'Analyzing suspicious email headers (SPF, DKIM, DMARC)'],
        learningGuidance: [
          {
            heading: '1. Least Privilege & MFA First',
            explanation: 'Every user and service account should hold only the minimum permissions needed—making compromised tokens far less destructive.',
            keyConcepts: ['CIA Triad', 'Least Privilege & MFA', 'SPF / DKIM / DMARC']
          }
        ],
        freeResources: [
          { title: 'NIST Cybersecurity Framework Resources', provider: 'NIST', url: 'https://www.nist.gov/cyberframework', resourceType: 'Official Docs' },
          ytSearchResource('CompTIA Security+ Core Concepts IAM Cryptography Phishing', 'security fundamentals CIA triad IAM cryptography SPF DKIM DMARC')
        ],
        practicalActivity: {
          title: 'Audit a Sample Email Header & IAM Policy',
          steps: ['Inspect raw email header fields for SPF/DKIM pass/fail mismatches.', 'Rewrite an overly permissive admin role policy into least-privilege roles.'],
          outcome: 'Defensive identity & phishing triage checklist.'
        },
        handsOnProjectId: 'sec-proj-1',
        jobDescriptionRelevance: 'Core Security Analyst & IAM interview foundation.',
        prerequisiteIds: ['sec-net-linux'],
        nextRecommendedIds: ['sec-soc']
      }),
      buildSkillNode({
        id: 'sec-owasp',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 2,
        title: 'Web Application Security & OWASP Top 10',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Understanding why Broken Access Control, SQL Injection, XSS, CSRF, and SSRF happen in code—and how developers fix them permanently.',
        whyItMatters: 'Web apps and APIs are the public front door of nearly every modern organization.',
        whereUsedInRealWork: 'AppSec reviews, authorized vulnerability testing, and secure code remediation.',
        whatToLearn: ['Broken Access Control (IDOR) & Authentication flaws', 'SQL Injection -> parameterized queries; XSS -> output encoding', 'Practicing legally in PortSwigger Web Security Academy'],
        learningGuidance: [
          {
            heading: '1. Fix Root Causes in Code',
            explanation: 'Understanding how parameterized queries stop SQLi and server-side ownership checks stop IDOR makes you valuable to both security and engineering teams.',
            keyConcepts: ['OWASP Top 10', 'IDOR / Access Control', 'SQLi & XSS remediation']
          }
        ],
        freeResources: [
          { title: 'OWASP Top 10 Official Documentation', provider: 'OWASP', url: 'https://owasp.org/www-project-top-ten/', resourceType: 'Official Docs' },
          { title: 'PortSwigger Web Security Academy (Free Labs)', provider: 'PortSwigger', url: 'https://portswigger.net/web-security', resourceType: 'Free Course' },
          ytSearchResource('OWASP Top 10 Vulnerabilities & Fixes Explained', 'OWASP top 10 vulnerabilities SQL injection XSS IDOR defense explained')
        ],
        practicalActivity: {
          title: 'Complete 5 Free PortSwigger Labs & Document Code Fixes',
          steps: ['Solve 3 SQLi/Access Control/XSS apprentice labs legally on PortSwigger Academy.', 'Write the exact secure code fix for each flaw.'],
          outcome: 'Ethical AppSec lab report.'
        },
        handsOnProjectId: 'sec-proj-2',
        jobDescriptionRelevance: 'Explicitly tested in AppSec, Vulnerability Analyst, and Pentest interviews.',
        prerequisiteIds: ['sec-net-linux'],
        nextRecommendedIds: ['sec-soc']
      }),
      buildSkillNode({
        id: 'sec-soc',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'SOC Monitoring, SIEM Log Investigation & Incident Response',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Correlating Windows/Linux/Firewall/Proxy logs inside a SIEM, mapping attacker behavior via MITRE ATT&CK, and running structured Containment -> Eradication -> Recovery.',
        whyItMatters: 'Defensive SOC Analyst roles represent the largest entry-level hiring pipeline in cybersecurity.',
        whereUsedInRealWork: '24/7 SOC alert triage, threat hunting, and breach containment.',
        whatToLearn: ['Alert triage workflow & documenting True vs False Positives', 'MITRE ATT&CK tactic basics (Initial Access -> Persistence -> Exfiltration)', 'NIST Incident Response lifecycle'],
        learningGuidance: [
          {
            heading: '1. Tell the Timeline Story Clearly',
            explanation: 'When escalating an incident, state precisely: What happened first, which host/user was affected, what evidence proves it, and what immediate containment step stops spread.',
            keyConcepts: ['SIEM log correlation', 'MITRE ATT&CK', 'Incident Response lifecycle']
          }
        ],
        freeResources: [
          { title: 'MITRE ATT&CK Knowledge Base', provider: 'MITRE', url: 'https://attack.mitre.org/', resourceType: 'Official Docs' },
          ytSearchResource('SOC Analyst SIEM Log Investigation & Incident Response', 'SOC analyst tutorial SIEM log analysis MITRE ATT&CK incident response')
        ],
        practicalActivity: {
          title: 'Write a Complete SOC Incident Investigation Report',
          steps: ['Trace a simulated brute-force -> suspicious PowerShell -> outbound beacon log timeline.', 'Document indicators of compromise (IOCs) and containment steps.'],
          outcome: 'SOC-ready incident report.'
        },
        handsOnProjectId: 'sec-proj-1',
        jobDescriptionRelevance: 'Directly prepares candidates for SOC Analyst Tier 1 interviews.',
        prerequisiteIds: ['sec-threats-iam', 'sec-owasp'],
        nextRecommendedIds: ['sec-reporting']
      }),
      buildSkillNode({
        id: 'sec-reporting',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Vulnerability Prioritization & Clear Remediation Reporting',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'A vulnerability scanner outputs 500 alerts; security pros prioritize the 5 exploitable risks and explain fixes clearly to busy engineers.',
        whereUsedInRealWork: 'Vulnerability reports, executive risk briefs, and audit write-ups.',
        handsOnProjectId: 'sec-proj-2',
        jobDescriptionRelevance: 'Clear remediation writing sets top junior analysts apart immediately.',
        prerequisiteIds: ['sec-soc'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['SOC alert triage & log investigation', 'Network & Linux security', 'OWASP Web vulnerability assessment', 'Incident response documentation'],
      technicalSkills: ['TCP/IP, DNS, HTTP/TLS & Wireshark', 'Linux CLI & Windows Event Log basics', 'OWASP Top 10 & remediation logic', 'SIEM & MITRE ATT&CK basics'],
      softSkills: ['Strict ethics & authorization discipline', 'Calm structured triage', 'Clear executive & developer reporting'],
      softwareAndTools: ['Wireshark', 'Linux CLI', 'SIEM tools (Splunk/ELK/Wazuh)', 'PortSwigger Burp Community (authorized labs only)'],
      commonResponsibilities: ['Monitoring security telemetry', 'Validating & prioritizing vulnerabilities', 'Supporting incident containment and audits'],
      typicalWorkTasks: ['Correlating suspicious login IPs across firewall and auth logs', 'Explaining an IDOR access-control fix to a backend developer'],
      qualificationsNeeded: ['CS/IT degree or equivalent hands-on blue/appsec portfolio', 'Security+ or practical defensive lab portfolios (BTL1/TryHackMe)'],
      waysToDemonstrateCompetency: ['Home SIEM (Wazuh/Splunk) detection lab write-up on GitHub/blog', 'Sanitized OWASP remediation walkthroughs from legal labs'],
      honestyNote: 'Pure "ethical hacker" entry jobs are rare; combining Linux, networking, Python/scripting, and defensive SOC skills opens far more doors.'
    },
    practicalProjects: [
      {
        id: 'sec-proj-1',
        title: 'Home SOC Detection Lab & Incident Triage Playbook',
        level: 'Intermediate',
        purpose: 'Demonstrate practical defensive log analysis and clear SOC escalation writing.',
        skillsRequired: ['Linux logs', 'Wireshark / SIEM queries', 'Incident reporting'],
        instructions: 'Set up a local Linux VM or sample log archive, simulate failed SSH logons / port scans legally on localhost, and write a full incident triage playbook.',
        stepsToComplete: ['Capture & parse auth/network events.', 'Map observed tactics to MITRE ATT&CK IDs.', 'Publish detection query + response steps cleanly.'],
        toolsRequired: ['Linux VM / Wazuh / Wireshark'],
        whatYouWillLearn: ['Distinguishing signal from log noise', 'Structured SOC documentation'],
        whatYouCanDemonstrate: 'SOC Tier-1 operational readiness.'
      },
      {
        id: 'sec-proj-2',
        title: 'OWASP Vulnerable-to-Secure Code Remediation Casebook',
        level: 'Beginner',
        purpose: 'Show employers you understand not just how bugs break, but how to fix software securely.',
        skillsRequired: ['OWASP Top 10', 'SQLi / XSS / IDOR mitigation', 'Technical writing'],
        instructions: 'Document 5 common flaws (from legal PortSwigger/OWASP examples) showing Vulnerable Pattern -> Attack Impact -> Verified Secure Code Fix.',
        stepsToComplete: ['Complete legal PortSwigger apprentice exercises.', 'Write side-by-side vulnerable vs secure snippets.', 'Summarize verification tests for each fix.'],
        toolsRequired: ['PortSwigger Academy', 'Markdown / GitHub'],
        whatYouWillLearn: ['Secure coding practices', 'Developer-friendly security communication'],
        whatYouCanDemonstrate: 'AppSec & Vulnerability Management mindset.'
      }
    ]
  },

  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    tagline: 'Architect, automate, secure, and monitor scalable cloud infrastructure using Linux, networking, containers, CI/CD, and AWS/Azure/GCP.',
    about: {
      whatIsIt: 'Cloud Computing replaces manual physical servers with on-demand compute, storage, databases, networking, and automated Infrastructure-as-Code across AWS, Azure, or Google Cloud.',
      whatProfessionalsDo: 'Cloud & DevOps Engineers provision VPC networks and least-privilege IAM roles, containerize apps with Docker, automate deployments via CI/CD, manage Terraform configs, and control cloud costs and uptime.',
      dailyResponsibilities: [
        'Configure cloud compute, managed databases, object storage, and VPC subnets securely',
        'Containerize applications with Docker and automate tests/deployments with GitHub Actions',
        'Write Infrastructure-as-Code (Terraform) so environments are repeatable and versioned',
        'Monitor uptime alerts, logs, backups, and monthly cloud billing optimizations'
      ],
      whereTheyWork: ['SaaS & enterprise technology companies', 'Cloud consulting partners (AWS/Azure/GCP)', 'Fintech, e-commerce & media engineering teams'],
      relevantIndustries: ['Cloud & SaaS Platforms', 'Enterprise IT Modernization', 'Banking & FinTech Infrastructure', 'E-Commerce'],
      careerOpportunities: ['Junior Cloud Engineer', 'Cloud Support Associate', 'DevOps / Platform Engineer', 'Site Reliability Engineer (SRE)', 'Cloud Solutions Architect'],
      educationalQualifications: ['CS/IT/ECE degree or strong Linux/Networking/Systems background', 'AWS Solutions Architect Associate / Azure Administrator + hands-on Terraform/Docker GitHub repos'],
      thingsToUnderstandBeforeChoosing: [
        'Avoid leaving paid cloud instances running accidentally—always set billing alarms and learn free-tier limits first!',
        'Cloud computing sits on Linux, TCP/IP networking, and scripting; skipping OS fundamentals causes constant troubleshooting walls.'
      ]
    },
    stages: makeTechStages('Cloud Computing', 'Linux + Networking + Cloud Core + Docker/Terraform/CI-CD'),
    nodes: [
      buildSkillNode({
        id: 'cld-linux-net',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Linux Administration, Bash & Cloud Networking (VPC, CIDR, DNS)',
        level: 'Foundation',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Managing Linux processes, SSH keys, systemd services, Bash automation, IP CIDR subnets, NAT gateways, load balancers, and DNS routing.',
        whyItMatters: 'Cloud servers run mostly on Linux inside virtual private networks (VPCs); CIDR/DNS confusion causes half of all cloud outage bugs.',
        whereUsedInRealWork: 'Provisioning VMs, troubleshooting blocked security-group ports, and automating server scripts.',
        whatToLearn: ['Linux file system, SSH key auth, logs, and Bash loops', 'IPv4 CIDR subnetting (public vs private subnets) & routing tables', 'DNS (A, CNAME, TXT) & TLS/HTTPS load balancers'],
        learningGuidance: [
          {
            heading: '1. Public vs Private Subnets',
            explanation: 'Put web/load balancers in public subnets and databases strictly inside private subnets with zero direct internet IP.',
            keyConcepts: ['SSH & Linux CLI', 'CIDR & Security Groups', 'Public vs Private Subnets']
          }
        ],
        freeResources: [
          { title: 'Linux Journey Free Interactive Guide', provider: 'Linux Journey', url: 'https://linuxjourney.com/', resourceType: 'Free Course' },
          ytSearchResource('Linux Networking VPC CIDR & DNS for Cloud Beginners', 'Linux CLI networking VPC CIDR subnets DNS cloud computing beginners')
        ],
        practicalActivity: {
          title: 'Design a 2-Tier Secure VPC Subnet Diagram',
          steps: ['Divide a 10.0.0.0/16 network into public and private subnets across 2 availability zones.', 'Specify exact firewall rules allowing HTTPS (443) only to the load balancer.'],
          outcome: 'Clean cloud network architecture blueprint.'
        },
        handsOnProjectId: 'cld-proj-1',
        jobDescriptionRelevance: 'Tested in virtually every Cloud Support and Junior Cloud/DevOps round.',
        prerequisiteIds: [],
        nextRecommendedIds: ['cld-core-aws', 'cld-git']
      }),
      buildSkillNode({
        id: 'cld-git',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Git Version Control for Infrastructure & Automation',
        level: 'Foundation',
        estimatedDuration: '1–2 weeks',
        templateKey: 'git_version_control',
        whyItMatters: 'Modern cloud changes happen via Pull Requests in Git, never undocumented console clicks.',
        whereUsedInRealWork: 'CI/CD pipelines and Terraform code reviews.',
        handsOnProjectId: 'cld-proj-2',
        jobDescriptionRelevance: 'Standard requirement across DevOps & Cloud roles.',
        prerequisiteIds: ['cld-linux-net'],
        nextRecommendedIds: ['cld-docker-cicd']
      }),
      buildSkillNode({
        id: 'cld-core-aws',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Core Cloud Services (IAM, Compute, Storage, Managed DB & Budgets)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Mastering IAM roles/policies (least privilege), Compute (EC2/Cloud Run/App Service), Object Storage (S3/GCS/Blob), Managed SQL, and Billing Alarms.',
        whyItMatters: 'Understanding how compute, storage, IAM, and managed databases work together lets you pick simple, cost-safe architectures.',
        whereUsedInRealWork: 'Deploying web backends, static frontends + CDN, and automated backups.',
        whatToLearn: ['IAM Users vs Roles vs Least-Privilege Policies', 'Compute (VMs vs Serverless/Containers) & Object Storage policies', 'Setting strict cloud Billing Alarms & lifecycle rules'],
        learningGuidance: [
          {
            heading: '1. Never Commit Cloud Access Keys',
            explanation: 'Use temporary IAM Roles for services instead of embedding long-lived secret keys in code or Git repositories.',
            keyConcepts: ['IAM Roles', 'S3 / Object Storage', 'Managed RDS/Cloud SQL', 'Cost Governance']
          }
        ],
        freeResources: [
          { title: 'AWS Skill Builder Cloud Essentials', provider: 'Amazon Web Services', url: 'https://explore.skillbuilder.aws/', resourceType: 'Free Course' },
          { title: 'Google Cloud Architecture Center', provider: 'Google Cloud', url: 'https://cloud.google.com/architecture', resourceType: 'Official Docs' },
          ytSearchResource('AWS / Cloud Core Services IAM EC2 S3 VPC Explained', 'cloud computing core services IAM EC2 S3 RDS VPC beginners')
        ],
        practicalActivity: {
          title: 'Deploy a Static Site + API Architecture Diagram & Cost Estimate',
          steps: ['Map static hosting, CDN, backend container, managed database, and S3 backups with monthly free/low-tier cost estimates.'],
          outcome: 'Cost-aware cloud design note.'
        },
        handsOnProjectId: 'cld-proj-1',
        jobDescriptionRelevance: 'Core syllabus of Cloud Associate certifications and interviews.',
        prerequisiteIds: ['cld-linux-net'],
        nextRecommendedIds: ['cld-docker-cicd']
      }),
      buildSkillNode({
        id: 'cld-docker-cicd',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Docker Containers & CI/CD Pipelines (GitHub Actions)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Packaging apps cleanly with multi-stage Dockerfiles, local Docker Compose, and automating lint/test/build/deploy pipelines via GitHub Actions.',
        whyItMatters: '"It worked on my laptop" disappears when software ships inside consistent containers tested on every push.',
        whereUsedInRealWork: 'Automated testing, container registries, and zero-downtime releases.',
        whatToLearn: ['Writing clean minimal Dockerfiles (.dockerignore, non-root user)', 'Multi-container local stacks with Docker Compose', 'CI/CD YAML workflows (build -> test -> scan -> deploy)'],
        learningGuidance: [
          {
            heading: '1. Keep Containers Small & Non-Root',
            explanation: 'Use multi-stage builds and `.dockerignore` so secrets and `node_modules` bloat never leak into production images.',
            keyConcepts: ['Multi-stage Dockerfile', 'Docker Compose', 'CI/CD YAML pipelines']
          }
        ],
        freeResources: [
          { title: 'Docker Official Getting Started Guide', provider: 'Docker', url: 'https://docs.docker.com/get-started/', resourceType: 'Official Docs' },
          ytSearchResource('Docker and GitHub Actions CI/CD Full Course', 'Docker containers Dockerfile GitHub Actions CI CD pipeline tutorial')
        ],
        practicalActivity: {
          title: 'Containerize an App & Add GitHub Actions CI Checks',
          steps: ['Write a multi-stage Dockerfile and `.dockerignore` for a small API.', 'Add a GitHub Actions workflow running automated tests on every Push.'],
          outcome: 'Containerized, CI-verified repo.'
        },
        handsOnProjectId: 'cld-proj-2',
        jobDescriptionRelevance: 'Required across nearly all Cloud, DevOps, and Platform Engineer postings.',
        prerequisiteIds: ['cld-core-aws', 'cld-git'],
        nextRecommendedIds: ['cld-iac-obs']
      }),
      buildSkillNode({
        id: 'cld-iac-obs',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Infrastructure as Code (Terraform) & Observability',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Defining repeatable cloud resources declaratively with Terraform (`plan`/`apply`/`destroy`), structured logs, health checks, and latency/error dashboards.',
        whyItMatters: 'Clicking 40 cloud menus manually cannot scale or recover reliably; IaC + monitoring turns infrastructure into auditable code.',
        whereUsedInRealWork: 'Disaster recovery, staging-to-prod parity, and SRE uptime alerting.',
        whatToLearn: ['Terraform HCL syntax, state files, variables & `terraform plan`', 'Structured logging & uptime health endpoints', 'Graceful cleanup (`terraform destroy`) to prevent surprise bills'],
        learningGuidance: [
          {
            heading: '1. Always Review `terraform plan` Before Applying',
            explanation: 'Checking the plan diff prevents accidentally destroying a live database or overwriting VPC routes.',
            keyConcepts: ['Declarative IaC', 'Terraform state', 'Metrics, Logs & Alerts']
          }
        ],
        freeResources: [
          { title: 'HashiCorp Terraform Tutorials', provider: 'HashiCorp', url: 'https://developer.hashicorp.com/terraform/tutorials', resourceType: 'Official Docs' },
          ytSearchResource('Terraform Infrastructure as Code Full Beginner Tutorial', 'Terraform AWS tutorial infrastructure as code state modules beginners')
        ],
        practicalActivity: {
          title: 'Write a Modular Terraform Config for a 2-Subnet Web Stack',
          steps: ['Define VPC, public/private subnets, security group, and compute/storage variables cleanly in `.tf` files.', 'Validate syntax with `terraform fmt` & `terraform validate`.'],
          outcome: 'Clean IaC repository ready for review.'
        },
        handsOnProjectId: 'cld-proj-2',
        jobDescriptionRelevance: 'Terraform + CI/CD projects distinguish serious Cloud/DevOps candidates immediately.',
        prerequisiteIds: ['cld-docker-cicd'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Cloud networking & IAM security', 'Docker containerization', 'CI/CD automation', 'Infrastructure as Code & monitoring'],
      technicalSkills: ['Linux CLI & Bash', 'TCP/IP, VPC, DNS & TLS', 'AWS / Azure / GCP core services', 'Docker + GitHub Actions + Terraform'],
      softSkills: ['Calm incident troubleshooting', 'Security & cost awareness', 'Clear runbook documentation'],
      softwareAndTools: ['Linux / Bash', 'Docker & GitHub Actions', 'Terraform', 'AWS / GCP / Azure CLI'],
      commonResponsibilities: ['Automating cloud deployments', 'Hardening IAM & network policies', 'Monitoring availability and optimizing spend'],
      typicalWorkTasks: ['Debugging why a container fails health checks in CI/CD', 'Writing Terraform modules for staging and production parity'],
      qualificationsNeeded: ['CS/IT/Systems degree or strong Linux/Networking + automated IaC/Docker GitHub portfolio; Associate Cloud certs help pass HR filters'],
      waysToDemonstrateCompetency: ['Dockerized app + GitHub Actions CI + Terraform infrastructure repo with architecture diagram', 'Clear runbook documenting how you debugged a failure'],
      honestyNote: 'Certificates alone without hands-on Linux, networking, and Terraform/Docker troubleshooting rarely pass technical Cloud/DevOps rounds.'
    },
    practicalProjects: [
      {
        id: 'cld-proj-1',
        title: 'Secure 2-Tier Cloud Network & Cost-Controlled Architecture Blueprint',
        level: 'Beginner',
        purpose: 'Master VPC subnet isolation, least-privilege IAM, and cloud cost estimation before provisioning paid servers.',
        skillsRequired: ['VPC CIDR design', 'IAM least privilege', 'Cost planning'],
        instructions: 'Design a complete architecture diagram + IAM policy JSON + monthly cost sheet for hosting a dynamic student web app securely.',
        stepsToComplete: ['Map public load-balancer vs private DB subnets.', 'Write minimal least-privilege IAM policy document.', 'Document backup, HTTPS, and billing alarm setup.'],
        toolsRequired: ['Draw.io / Excalidraw', 'JSON / Markdown'],
        whatYouWillLearn: ['Preventing exposed databases and runaway bills'],
        whatYouCanDemonstrate: 'Sound Cloud Solutions fundamentals.'
      },
      {
        id: 'cld-proj-2',
        title: 'Containerized App with Automated CI/CD & Terraform Config',
        level: 'Intermediate',
        purpose: 'Showcase modern Cloud/DevOps workflow: build -> test -> containerize -> infrastructure-as-code.',
        skillsRequired: ['Docker', 'GitHub Actions', 'Terraform'],
        instructions: 'Package a lightweight REST API inside a non-root Docker container, run automated CI checks on GitHub, and write clean Terraform `.tf` configs.',
        stepsToComplete: ['Create multi-stage Dockerfile & Compose file.', 'Configure GitHub Actions test + build workflow.', 'Add modular Terraform files + clean architecture README.'],
        toolsRequired: ['Docker', 'GitHub Actions', 'Terraform'],
        whatYouWillLearn: ['End-to-end automated delivery discipline'],
        whatYouCanDemonstrate: 'Job-ready Junior Cloud / DevOps competence.'
      }
    ]
  },

  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    tagline: 'Research real user behaviors, structure intuitive flows, craft accessible interfaces, and validate interactive prototypes in Figma.',
    about: {
      whatIsIt: 'UI/UX Design pairs User Experience (understanding human workflows, pain points, and information hierarchy) with User Interface (clean typography, spacing, components, and accessibility).',
      whatProfessionalsDo: 'UI/UX Designers interview users, map task flows, sketch wireframes, build reusable component design systems in Figma, test interactive prototypes with real people, and collaborate with engineers.',
      dailyResponsibilities: [
        'Conduct user interviews and usability tests to spot where people hesitate or misclick',
        'Map user journeys, information architecture, and edge cases (empty/error/loading states)',
        'Design responsive frames and reusable Auto-Layout component libraries in Figma',
        'Verify WCAG color contrast, touch-target sizes, and clean developer handoff specs'
      ],
      whereTheyWork: ['Software product & SaaS startups', 'Digital product & design agencies', 'E-commerce, fintech & consumer mobile apps'],
      relevantIndustries: ['SaaS & Developer Tools', 'FinTech & E-Commerce', 'EdTech & Healthcare Apps', 'Design Consultancies'],
      careerOpportunities: ['Junior UI/UX Designer', 'Product Designer', 'UX Researcher', 'Design Systems Designer', 'Lead Product Designer'],
      educationalQualifications: ['Any degree (Design, HCI, CS, Arts, Commerce)—a curated portfolio of 2–3 deeply reasoned UX case studies is the #1 hiring requirement'],
      thingsToUnderstandBeforeChoosing: [
        'Pretty Dribbble shots fail real design interviews; teams hire designers who explain WHY a layout solves a user problem and test it with real users.',
        'Designing ugly-but-important states (validation errors, slow networks, long user names, mobile screens) separates pros from hobbyists.'
      ]
    },
    stages: makeTechStages('UI/UX Design', 'User Research + Flows + Figma Auto-Layout + Usability Testing'),
    nodes: [
      buildSkillNode({
        id: 'ux-research-ia',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'UX Principles, User Research & Information Architecture',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Interviewing users neutrally, mapping step-by-step task flows, organizing clear navigation hierarchies, and prioritizing low-friction usability.',
        whyItMatters: 'Polished visual colors cannot save confusing navigation or features users never asked for.',
        whereUsedInRealWork: 'Discovery workshops, user journey maps, and onboarding redesigns.',
        whatToLearn: ['Conducting unbiased 1-on-1 usability interviews', 'Task flows, edge cases, and Information Architecture', 'Usability heuristics (visibility of status, error prevention, consistency)'],
        learningGuidance: [
          {
            heading: '1. Observe Behavior, Not Opinions',
            explanation: 'Ask users to complete a realistic task ("Find tomorrow’s bus from Vijayawada and check cancellation fees") and watch quietly where they pause.',
            keyConcepts: ['Jakob Nielsen Heuristics', 'Task Flows', 'Information Architecture']
          }
        ],
        freeResources: [
          { title: 'Nielsen Norman Group UX Articles', provider: 'NN/g', url: 'https://www.nngroup.com/articles/', resourceType: 'Official Docs' },
          ytSearchResource('UX Design Process User Research & Information Architecture', 'UX design user research usability testing information architecture beginners')
        ],
        practicalActivity: {
          title: '5-User Usability Audit of an Everyday App',
          steps: ['Ask 3–5 friends to complete 2 tasks on a campus portal or booking app while thinking aloud.', 'List top 4 friction points with evidence.'],
          outcome: 'Evidence-backed UX friction audit.'
        },
        handsOnProjectId: 'ux-proj-1',
        jobDescriptionRelevance: 'Evaluated first in Product Designer portfolio reviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ux-visual-a11y', 'ux-figma']
      }),
      buildSkillNode({
        id: 'ux-visual-a11y',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Typography, Layout Grids, Hierarchy & Accessibility (WCAG)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Using intentional type scales, 4px/8px spacing rhythms, restrained color contrast (>=4.5:1), and clear visual hierarchy across mobile and desktop.',
        whyItMatters: 'Clean typography and accessible contrast make interfaces effortless to scan and inclusive for every user.',
        whereUsedInRealWork: 'Every product screen, form, dashboard, and mobile UI.',
        whatToLearn: ['Typographic hierarchy (size, weight, line-height, measure)', '8px spacing grid & mobile touch targets (>=44px)', 'WCAG AA contrast & never relying on color alone'],
        learningGuidance: [
          {
            heading: '1. Whitespace Creates Clarity',
            explanation: 'Group related elements tightly and separate unrelated sections generously—cards and heavy borders are rarely needed when spacing is disciplined.',
            keyConcepts: ['8px Spacing Grid', 'Type Scale', 'WCAG AA Contrast', '44px Touch Targets']
          }
        ],
        freeResources: [
          { title: 'Material Design Guidelines (Accessibility & Layout)', provider: 'Google Design', url: 'https://m3.material.io/', resourceType: 'Official Docs' },
          ytSearchResource('UI Design Typography Spacing Grids & Contrast Explained', 'UI design typography hierarchy spacing grid accessibility beginners')
        ],
        practicalActivity: {
          title: 'Redesign a Cluttered Form or Dashboard Card cleanly',
          steps: ['Fix misaligned padding, tiny labels, and low-contrast buttons on an existing bad form screenshot.', 'Verify AA contrast ratios on all text.'],
          outcome: 'Clean before/after UI refinement.'
        },
        handsOnProjectId: 'ux-proj-1',
        jobDescriptionRelevance: 'Visual craft & accessibility checks happen in every UI design screen.',
        prerequisiteIds: ['ux-research-ia'],
        nextRecommendedIds: ['ux-design-systems']
      }),
      buildSkillNode({
        id: 'ux-figma',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 2,
        title: 'Figma Mastery: Components, Auto-Layout & Interactive Prototyping',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Building responsive Auto-Layout frames, reusable Component variants, Design Variables/Tokens, and clickable Figma prototypes ready for usability tests.',
        whyItMatters: 'Figma is the universal industry design environment linking designers and developers.',
        whereUsedInRealWork: 'Wireframing, clickable stakeholder demos, and component libraries.',
        whatToLearn: ['Auto-Layout constraints & responsive resizing', 'Component Variants (Default/Hover/Disabled/Error)', 'Interactive Smart-Animate & flow prototyping'],
        learningGuidance: [
          {
            heading: '1. Design With Real Content Lengths',
            explanation: 'Test long Indian/global names, 2-line error messages, and zero-state empty tables inside Auto-Layout so real data never breaks UI.',
            keyConcepts: ['Auto-Layout', 'Component Variants', 'Interactive Prototypes']
          }
        ],
        freeResources: [
          { title: 'Figma Official Learn Design Courses', provider: 'Figma', url: 'https://help.figma.com/hc/en-us/categories/360002051613', resourceType: 'Official Docs' },
          ytSearchResource('Figma Auto Layout Components & Prototyping Full Course', 'Figma tutorial auto layout components variants prototyping beginners')
        ],
        practicalActivity: {
          title: 'Build a Clickable 5-Screen Mobile Checkout/Booking Prototype',
          steps: ['Use Auto-Layout and Component Variants for buttons, inputs, and cards.', 'Link screens into a testable Figma flow including an error state.'],
          outcome: 'Interactive prototype ready for user testing.'
        },
        handsOnProjectId: 'ux-proj-2',
        jobDescriptionRelevance: 'Figma fluency is mandatory on virtually every UI/UX role.',
        prerequisiteIds: ['ux-research-ia'],
        nextRecommendedIds: ['ux-design-systems']
      }),
      buildSkillNode({
        id: 'ux-design-systems',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Design Systems, Edge States & Developer Handoff',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Standardizing color/type tokens, documenting component anatomy, designing loading/empty/error states, and communicating specs cleanly to engineers.',
        whyItMatters: 'Consistent design systems cut engineering rework in half and keep multi-screen products cohesive.',
        whereUsedInRealWork: 'Product teams shipping fast alongside React/mobile developers.',
        whatToLearn: ['Semantic color & spacing tokens', 'Documenting Empty, Loading, Partial & Error UI states', 'Understanding HTML/CSS Flexbox constraints for smooth handoff'],
        learningGuidance: [
          {
            heading: '1. Empathy for Developers Too',
            explanation: 'Name Figma layers cleanly, define consistent spacing tokens, and avoid arbitrary 13px/17px margins so code matches design accurately.',
            keyConcepts: ['Design Tokens', 'Edge-case States', 'Dev Handoff Specs']
          }
        ],
        freeResources: [
          { title: 'Design Systems Handbook / Guides', provider: 'Figma Resources', url: 'https://www.figma.com/resource-library/design-systems/', resourceType: 'Guide' },
          ytSearchResource('Design Systems Tokens & Developer Handoff in Figma', 'Figma design systems tokens developer handoff tutorial')
        ],
        practicalActivity: {
          title: 'Create a Mini Design System Sheet in Figma',
          steps: ['Define 6 semantic colors, 4 type styles, Button variants, Input states (Default/Focus/Error), and an Empty State card.'],
          outcome: 'Clean component library ready for dev handoff.'
        },
        handsOnProjectId: 'ux-proj-2',
        jobDescriptionRelevance: 'Design system maturity boosts mid/junior product designer offers significantly.',
        prerequisiteIds: ['ux-visual-a11y', 'ux-figma'],
        nextRecommendedIds: ['ux-portfolio']
      }),
      buildSkillNode({
        id: 'ux-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Case Study Storytelling & Usability Validation',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Strong case studies walk recruiters through Problem -> User Findings -> Rejected Iterations -> Final Tested Solution in 3 minutes cleanly.',
        whereUsedInRealWork: 'Portfolio interviews, design critiques, and PM alignment.',
        handsOnProjectId: 'ux-proj-2',
        jobDescriptionRelevance: 'Portfolio presentation determines 80% of UX hiring outcomes.',
        prerequisiteIds: ['ux-design-systems'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['User research & usability testing', 'Wireframing & user flows', 'Figma UI & design systems', 'Accessibility & developer handoff'],
      technicalSkills: ['Figma (Auto-Layout, Variants, Prototyping)', 'Typography, grid & color contrast (WCAG)', 'Information Architecture & edge-state design'],
      softSkills: ['User empathy without ego', 'Defending trade-offs calmly in critiques', 'Cross-functional PM/Engineer partnership'],
      softwareAndTools: ['Figma', 'FigJam / Miro', 'Maze / Google Forms (testing)', 'Basic HTML/CSS literacy'],
      commonResponsibilities: ['Designing end-to-end feature flows', 'Running usability tests on prototypes', 'Maintaining Figma component libraries'],
      typicalWorkTasks: ['Testing a redesigned onboarding flow with 5 users', 'Designing error & empty states for a mobile dashboard'],
      qualificationsNeeded: ['Any degree + strong curated portfolio of 2–3 deeply documented real-world UX/UI case studies'],
      waysToDemonstrateCompetency: ['End-to-end Case Study showing research findings, failed early sketches, usability test changes, and final Figma prototype'],
      honestyNote: 'Avoid unprompted generic app redesigns ("I redesigned Instagram") unless grounded in actual user testing and clear problem discovery.'
    },
    practicalProjects: [
      {
        id: 'ux-proj-1',
        title: 'Local Service Usability Audit & Friction Redesign',
        level: 'Beginner',
        purpose: 'Ground UI changes in real observed user struggles rather than personal aesthetics.',
        skillsRequired: ['Usability testing', 'Information architecture', 'Contrast & hierarchy'],
        instructions: 'Test an existing university, transit, or utility site with 4 real people, isolate top 3 failures, and redesign the core flow cleanly.',
        stepsToComplete: ['Record 4 short task tests.', 'Map pain points & redesigned flow.', 'Deliver Before/After comparison with AA contrast verification.'],
        toolsRequired: ['Figma', 'FigJam'],
        whatYouWillLearn: ['Research-driven UX prioritization'],
        whatYouCanDemonstrate: 'Authentic UX problem-solving.'
      },
      {
        id: 'ux-proj-2',
        title: 'End-to-End Product Flow + Mini Design System Case Study',
        level: 'Intermediate',
        purpose: 'Ship a complete mobile or web workflow (including empty/error states) built cleanly with Figma tokens & Auto-Layout.',
        skillsRequired: ['Figma Auto-Layout & Variants', 'Design Systems', 'Usability validation'],
        instructions: 'Design a focused product feature (e.g., clinic appointment rebooking or study-group planner) from user research through tested interactive prototype.',
        stepsToComplete: ['Synthesize 5 user interviews.', 'Build reusable Auto-Layout component kit.', 'Test clickable prototype with 3 users and document what changed in Case Study format.'],
        toolsRequired: ['Figma', 'Notion / Portfolio site'],
        whatYouWillLearn: ['Iterative prototyping & developer-ready design specs'],
        whatYouCanDemonstrate: 'Product Designer hiring readiness.'
      }
    ]
  },

  {
    id: 'qa-software-testing',
    title: 'QA and Software Testing',
    tagline: 'Safeguard software quality through structured test design, API validation, bug reporting, and automated end-to-end testing.',
    about: {
      whatIsIt: 'Quality Assurance (QA) & Software Testing ensures software behaves reliably, securely, and accurately under real user conditions before reaching customers.',
      whatProfessionalsDo: 'QA Engineers analyze requirements for hidden edge cases, write clean manual and automated test suites (Playwright/Selenium/Cypress), validate REST APIs and SQL data integrity, and file crisp reproducible bug reports.',
      dailyResponsibilities: [
        'Review product specs early to spot ambiguous requirements and missing edge cases',
        'Execute exploratory and regression tests across browsers, mobile viewports, and roles',
        'Validate backend REST API responses (Postman) and database state via SQL queries',
        'Write and maintain reliable automated UI/API test scripts integrated into CI pipelines'
      ],
      whereTheyWork: ['SaaS & enterprise product engineering teams', 'Banking, fintech & healthcare QA teams', 'IT services & dedicated testing studios'],
      relevantIndustries: ['SaaS & Enterprise Software', 'FinTech & Banking', 'E-Commerce', 'Healthcare Tech', 'Gaming & Mobile Apps'],
      careerOpportunities: ['QA Analyst / Manual Tester', 'Automation QA Engineer', 'SDET (Software Development Engineer in Test)', 'Performance / API QA Specialist', 'QA Lead'],
      educationalQualifications: ['B.Tech / BCA / B.Sc / Any graduate with strong analytical precision + automated testing (Playwright/Selenium/Postman) + Git/SQL proof'],
      thingsToUnderstandBeforeChoosing: [
        'Modern QA is rapidly shifting from pure manual clicking toward API testing, SQL verification, and automated test engineering (SDET).',
        'Great testers advocate calmly for users—not by fighting developers, but by writing crystal-clear reproducible bug reports.'
      ]
    },
    stages: makeTechStages('QA and Software Testing', 'Test Design + API/SQL + Playwright/Selenium Automation'),
    nodes: [
      buildSkillNode({
        id: 'qa-foundations',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'Test Design Techniques, SDLC & Reproducible Bug Reporting',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Applying Boundary Value Analysis, Equivalence Partitioning, State Transition testing, and filing bug reports with exact reproduction steps, environment, expected vs actual results, and logs.',
        whyItMatters: 'Testing systematically catches edge-case bugs without wasting days clicking randomly.',
        whereUsedInRealWork: 'Feature sign-offs, Jira defect tracking, and regression checklists.',
        whatToLearn: ['Boundary Value Analysis & Equivalence Partitioning', 'Functional vs Regression vs Smoke vs Exploratory testing', 'Severity vs Priority & crisp Jira bug templates'],
        learningGuidance: [
          {
            heading: '1. Boundary Bugs Live at Edges',
            explanation: 'If an input accepts ages 18–60, bugs almost always hide at 17, 18, 60, 61, empty, and non-numeric strings—test boundaries systematically.',
            keyConcepts: ['Boundary Value Analysis', 'Severity vs Priority', 'Clean Bug Reports']
          }
        ],
        freeResources: [
          { title: 'ISTQB Foundation Syllabus (Free PDF Reference)', provider: 'ISTQB', url: 'https://www.istqb.org/', resourceType: 'Official Docs' },
          ytSearchResource('Software Testing Fundamentals Test Design & Bug Reporting', 'software testing fundamentals boundary value equivalence partitioning bug report')
        ],
        practicalActivity: {
          title: 'Write 15 Boundary Test Cases & 3 Structured Bug Reports',
          steps: ['Design test cases for a signup/checkout form.', 'Exploratory-test a public demo site and document 3 crisp bugs with expected vs actual screenshots.'],
          outcome: 'Clean test plan & bug report portfolio.'
        },
        handsOnProjectId: 'qa-proj-1',
        jobDescriptionRelevance: 'Screened in every Manual QA & QA Analyst interview.',
        prerequisiteIds: [],
        nextRecommendedIds: ['qa-api-sql', 'qa-git']
      }),
      buildSkillNode({
        id: 'qa-git',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 2,
        title: 'Git Version Control for Test Suites',
        level: 'Foundation',
        estimatedDuration: '1–2 weeks',
        templateKey: 'git_version_control',
        whyItMatters: 'Automated tests live inside engineering repositories alongside application code.',
        whereUsedInRealWork: 'Maintaining test branches and CI workflows.',
        handsOnProjectId: 'qa-proj-2',
        jobDescriptionRelevance: 'Required for Automation QA & SDET tracks.',
        prerequisiteIds: ['qa-foundations'],
        nextRecommendedIds: ['qa-automation']
      }),
      buildSkillNode({
        id: 'qa-api-sql',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'REST API Testing (Postman) & SQL Data Verification',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        templateKey: 'sql_databases',
        whyItMatters: 'UI screens can hide silent backend corruption; verifying HTTP status codes, JSON schemas, and database records catches deep bugs cleanly.',
        whereUsedInRealWork: 'Testing payment APIs, auth boundaries, and database state after form submissions.',
        handsOnProjectId: 'qa-proj-1',
        jobDescriptionRelevance: 'Postman + SQL verification is required in nearly every mid/junior QA job today.',
        prerequisiteIds: ['qa-foundations'],
        nextRecommendedIds: ['qa-automation']
      }),
      buildSkillNode({
        id: 'qa-automation',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'End-to-End UI & API Automation (Playwright / Selenium)',
        level: 'Intermediate',
        estimatedDuration: '4–5 weeks',
        aboutSkill: 'Writing non-flaky automated browser & API tests in Playwright (TypeScript/Python) or Selenium using resilient role-based locators and Page Object patterns.',
        whyItMatters: 'Automated smoke & regression suites run in minutes on every code change, freeing humans for deeper exploratory testing.',
        whereUsedInRealWork: 'CI/CD release gates covering login, checkout, and critical user paths.',
        whatToLearn: ['Resilient locators (getByRole / data-testid instead of brittle XPaths)', 'Auto-waiting vs anti-pattern `sleep(5000)`', 'Page Object Model & API setup hooks'],
        learningGuidance: [
          {
            heading: '1. Eliminate Flaky Tests Early',
            explanation: 'Never use fixed `sleep()` pauses—rely on explicit DOM/network assertions and isolate test data per test run.',
            keyConcepts: ['Role-based locators', 'Test isolation', 'Playwright / Selenium']
          }
        ],
        freeResources: [
          { title: 'Playwright Official Documentation', provider: 'Microsoft Playwright', url: 'https://playwright.dev/docs/intro', resourceType: 'Official Docs' },
          ytSearchResource('Playwright End to End Test Automation Full Course', 'Playwright test automation full course locators assertions page object')
        ],
        practicalActivity: {
          title: 'Automate 6 Critical User Flows in Playwright',
          steps: ['Write reliable automated tests covering search, filter, cart/form validation, and negative error messages on a demo site.'],
          outcome: 'Zero-sleep automated test suite.'
        },
        handsOnProjectId: 'qa-proj-2',
        jobDescriptionRelevance: 'Top technical filter moving testers from Manual QA to Automation QA / SDET pay bands.',
        prerequisiteIds: ['qa-api-sql', 'qa-git'],
        nextRecommendedIds: ['qa-ci-quality']
      }),
      buildSkillNode({
        id: 'qa-ci-quality',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'CI Test Pipelines, Accessibility Checks & Release Sign-Offs',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Running automated tests automatically in GitHub Actions and summarizing release risk clearly builds massive engineering trust.',
        whereUsedInRealWork: 'Release readiness reviews and CI reporting.',
        handsOnProjectId: 'qa-proj-2',
        jobDescriptionRelevance: 'Demonstrates full SDET ownership beyond isolated test scripts.',
        prerequisiteIds: ['qa-automation'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Systematic test case & edge-case design', 'REST API & SQL verification', 'Automated E2E testing (Playwright/Selenium)', 'Clear defect triage & CI runs'],
      technicalSkills: ['Test design (Boundary/Equivalence)', 'Postman API testing & HTTP codes', 'SQL queries', 'Playwright / Selenium + Git + CI'],
      softSkills: ['Detail curiosity & user empathy', 'Constructive cross-team diplomacy', 'Structured written precision'],
      softwareAndTools: ['Playwright / Selenium / Cypress', 'Postman', 'SQL (PostgreSQL/SQLite)', 'Jira / GitHub Actions'],
      commonResponsibilities: ['Executing release QA cycles', 'Maintaining automated regression suites', 'Partnering with devs to reproduce tricky bugs'],
      typicalWorkTasks: ['Testing API error handling for invalid tokens in Postman', 'Fixing a flaky Playwright checkout assertion in CI'],
      qualificationsNeeded: ['B.Tech/BCA/B.Sc or any degree paired with solid API/SQL + automated test repository proof'],
      waysToDemonstrateCompetency: ['Public GitHub Playwright/API automation repository running green in GitHub Actions', 'Clean structured Test Plan + Bug Report dossier'],
      honestyNote: 'Learning basic scripting + API/SQL testing dramatically expands long-term growth compared to manual-only testing.'
    },
    practicalProjects: [
      {
        id: 'qa-proj-1',
        title: 'Full Test Plan, API Collection & Defect Report Pack',
        level: 'Beginner',
        purpose: 'Showcase systematic manual + API + SQL quality verification across functional and security boundaries.',
        skillsRequired: ['Boundary testing', 'Postman assertions', 'Bug reporting'],
        instructions: 'Design a structured test plan for a sample REST API + UI flow, export Postman status/schema tests, and write 5 professional bug reports.',
        stepsToComplete: ['Write positive, negative, and boundary test matrix.', 'Automate Postman status & JSON field assertions.', 'Document reproducible defects clearly.'],
        toolsRequired: ['Postman', 'Excel/Notion'],
        whatYouWillLearn: ['Catching backend errors invisible in UI'],
        whatYouCanDemonstrate: 'Thorough QA Analyst readiness.'
      },
      {
        id: 'qa-proj-2',
        title: 'CI-Integrated Playwright E2E + API Automation Framework',
        level: 'Intermediate',
        purpose: 'Prove modern Automation QA / SDET skills with clean Page Objects and automated GitHub Actions execution.',
        skillsRequired: ['Playwright (TS/Python)', 'Page Object Model', 'GitHub Actions CI'],
        instructions: 'Build an automated suite testing critical flows + API setup on a public practice web app, publishing HTML test reports automatically in CI.',
        stepsToComplete: ['Structure clean Page Objects and fixtures.', 'Add positive, validation-error, and mobile viewport tests.', 'Configure GitHub Actions YAML to run on push and store report artifacts.'],
        toolsRequired: ['Playwright', 'TypeScript/Python', 'GitHub Actions'],
        whatYouWillLearn: ['Reliable CI test engineering'],
        whatYouCanDemonstrate: 'Job-ready Automation QA / SDET competence.'
      }
    ]
  },

  {
    id: 'it-support',
    title: 'IT Support',
    tagline: 'Keep employees, classrooms, and organizations running smoothly by troubleshooting hardware, OS, networks, accounts, and SaaS tools empathetically.',
    about: {
      whatIsIt: 'IT Support (Helpdesk & Systems Administration) is the practical backbone of organizational technology—diagnosing device issues, managing user identities, securing endpoints, and documenting clear fixes.',
      whatProfessionalsDo: 'IT Support Specialists triage support tickets, provision laptops and software access, troubleshoot Wi-Fi/VPN/DNS glitches, manage Active Directory / Google Workspace accounts, and escalate complex infrastructure issues cleanly.',
      dailyResponsibilities: [
        'Triage Tier 1–2 support tickets calmly with clear communication and SLA tracking',
        'Onboard new employees: set up laptops, OS updates, MFA, email, and role permissions',
        'Diagnose Wi-Fi, DNS, VPN, printer, browser, and hardware failures methodically',
        'Write concise internal Knowledge Base (KB) guides so recurring issues drop'
      ],
      whereTheyWork: ['Corporate internal IT teams across every industry', 'Managed Service Providers (MSPs)', 'Universities, hospitals & government offices', 'SaaS Technical Support desks'],
      relevantIndustries: ['Corporate Enterprises', 'Managed IT Services (MSPs)', 'Healthcare & Universities', 'SaaS Customer Support'],
      careerOpportunities: ['IT Helpdesk Technician (Tier 1/2)', 'Desktop / Technical Support Engineer', 'Systems Administrator', 'IT Asset & Identity Admin', 'Cloud / Network Admin progression'],
      educationalQualifications: ['Any Diploma/Degree (BCA/B.Sc/B.Tech/Any stream) + strong hands-on Windows/Linux/Networking troubleshooting + CompTIA A+/Network+ concepts'],
      thingsToUnderstandBeforeChoosing: [
        'Communication patience matters as much as technical skill—users are often stressed when their laptop stops working before a deadline.',
        'IT Support is one of the strongest, fastest real-world entry ramps into Systems Administration, Cloud, and Cybersecurity!'
      ]
    },
    stages: makeTechStages('IT Support', 'OS Troubleshooting + Networking + Active Directory/IAM + Ticketing'),
    nodes: [
      buildSkillNode({
        id: 'its-os-hw',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'OS Troubleshooting (Windows, macOS & Linux) + Hardware Basics',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Understanding CPU/RAM/SSD bottlenecks, BIOS/UEFI basics, Windows Event Viewer, Task Manager/Resource Monitor, Linux permissions, and methodical isolation.',
        whyItMatters: 'Isolating whether a freeze comes from disk space, rogue startup apps, drivers, or failing RAM saves hours.',
        whereUsedInRealWork: 'Laptop onboarding, slow-PC triage, and software crash recovery.',
        whatToLearn: ['Hardware components & diagnostic symptoms', 'Windows CLI (`sfc`, `ipconfig`, Event Viewer) & Linux basics', 'Step-by-step troubleshooting methodology (Identify -> Theory -> Test -> Document)'],
        learningGuidance: [
          {
            heading: '1. Change One Variable at a Time',
            explanation: 'Avoid wiping laptops blindly—check disk space, network reachability, recent updates, and Event Logs systematically first.',
            keyConcepts: ['Troubleshooting methodology', 'Event Viewer & Logs', 'Hardware vs OS diagnosis']
          }
        ],
        freeResources: [
          { title: 'Professor Messer CompTIA A+ Free Course', provider: 'Professor Messer', url: 'https://www.professormesser.com/free-a-plus-training/220-1101/220-1101-video/220-1101-training-course/', resourceType: 'Free Course' },
          ytSearchResource('IT Support Troubleshooting Windows Hardware Basics', 'IT support helpdesk troubleshooting Windows hardware CompTIA A+ tutorial')
        ],
        practicalActivity: {
          title: 'Build a 1-Page Slow-Laptop Diagnostic Checklist',
          steps: ['Document exact OS commands & checks for RAM pressure, disk full, startup bloat, and thermal throttling.'],
          outcome: 'Repeatable helpdesk triage checklist.'
        },
        handsOnProjectId: 'its-proj-1',
        jobDescriptionRelevance: 'Tested via scenario questions in every IT Helpdesk interview.',
        prerequisiteIds: [],
        nextRecommendedIds: ['its-net', 'its-iam']
      }),
      buildSkillNode({
        id: 'its-net',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Network Troubleshooting (DHCP, DNS, Wi-Fi, VPN & CLI Tools)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Using `ipconfig`/`ip addr`, `ping`, `tracert`, `nslookup`/`dig`, and `netstat` to pinpoint whether a user lost local Wi-Fi, DHCP lease, DNS resolution, or VPN tunnel.',
        whyItMatters: '"The internet is down" accounts for nearly half of daily helpdesk tickets.',
        whereUsedInRealWork: 'Office Wi-Fi drops, remote employee VPN debugging, and printer IP conflicts.',
        whatToLearn: ['DHCP lease failures (169.254.x.x APIPA) vs gateway vs DNS failure', 'Diagnostic ladder: Loopback -> Local IP -> Gateway -> Public IP -> Domain Name', 'VPN & Wi-Fi security basics'],
        learningGuidance: [
          {
            heading: '1. Follow the Ping Ladder',
            explanation: 'If pinging 8.8.8.8 works but google.com fails, your network is fine—it is specifically a DNS problem!',
            keyConcepts: ['APIPA / DHCP', 'Ping & Traceroute', 'nslookup / DNS isolation']
          }
        ],
        freeResources: [
          { title: 'Cloudflare Learning: What is DNS?', provider: 'Cloudflare', url: 'https://www.cloudflare.com/learning/dns/what-is-dns/', resourceType: 'Official Docs' },
          ytSearchResource('Network Troubleshooting ping tracert nslookup IT Support', 'network troubleshooting ping traceroute nslookup DHCP DNS helpdesk')
        ],
        practicalActivity: {
          title: 'Run & Document the 5-Step CLI Network Diagnostic Ladder',
          steps: ['Run `ipconfig`/`ifconfig`, `ping` gateway, `ping 1.1.1.1`, and `nslookup` locally; annotate what each failure indicates.'],
          outcome: 'Field-ready network diagnostic guide.'
        },
        handsOnProjectId: 'its-proj-1',
        jobDescriptionRelevance: 'Classic practical scenario asked in almost all IT Support interviews.',
        prerequisiteIds: ['its-os-hw'],
        nextRecommendedIds: ['its-ticketing']
      }),
      buildSkillNode({
        id: 'its-iam',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 2,
        title: 'Identity Administration (Active Directory, Google Workspace & MFA)',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Managing user provisioning/offboarding checklists, security groups, password resets safely, MFA recovery, and role-based folder permissions.',
        whyItMatters: 'Smooth onboarding delights new hires, while instant secure offboarding protects company data when someone leaves.',
        whereUsedInRealWork: 'Active Directory / Entra ID / Google Workspace / Okta administration.',
        whatToLearn: ['Users, Organizational Units (OUs), Security Groups & NTFS/Drive permissions', 'Identity verification before password/MFA resets (preventing social engineering)', 'Clean joiner-mover-leaver automation'],
        learningGuidance: [
          {
            heading: '1. Always Verify Identity Before Resetting MFA',
            explanation: 'Social engineering callers pose as locked-out executives; follow strict callback or HR verification rules every single time.',
            keyConcepts: ['Active Directory / SSO', 'Joiner-Mover-Leaver', 'MFA Verification Ethics']
          }
        ],
        freeResources: [
          { title: 'Microsoft Learn Windows Server & Identity Intro', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/training/', resourceType: 'Free Course' },
          ytSearchResource('Active Directory Users Groups & IT Helpdesk Admin', 'Active Directory tutorial users groups permissions IT support helpdesk')
        ],
        practicalActivity: {
          title: 'Design an Employee Joiner & Leaver IT Checklist',
          steps: ['Create a step-by-step IT provisioning and secure de-provisioning checklist covering laptop, MFA, shared drives, and license reclamation.'],
          outcome: 'Audit-ready IT onboarding/offboarding SOP.'
        },
        handsOnProjectId: 'its-proj-2',
        jobDescriptionRelevance: 'Active Directory + M365/Google Workspace admin appears in nearly every Desktop/IT Support listing.',
        prerequisiteIds: ['its-os-hw'],
        nextRecommendedIds: ['its-ticketing']
      }),
      buildSkillNode({
        id: 'its-ticketing',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Ticketing Workflows (ITSM), Scripting Basics & Knowledge Bases',
        level: 'Intermediate',
        estimatedDuration: '2–3 weeks',
        aboutSkill: 'Prioritizing incidents cleanly (Urgency × Impact), escalating with complete diagnostic logs, writing PowerShell/Bash batch fixes, and publishing self-help KB articles.',
        whyItMatters: 'Great documentation scales one technician’s fix across the whole organization.',
        whereUsedInRealWork: 'Jira Service Management, ServiceNow, Freshservice, and PowerShell admin scripts.',
        whatToLearn: ['Incident vs Service Request vs Problem (ITIL basics)', 'Writing clear escalation notes (what was already checked!)', 'Intro PowerShell/Bash scripting for repetitive tasks'],
        learningGuidance: [
          {
            heading: '1. Escalate With Context, Not Empty Tickets',
            explanation: 'Never forward "Email broken" to Tier 2—include error screenshots, affected users, timestamp, and CLI checks already run.',
            keyConcepts: ['SLAs & Priority Matrix', 'Clean Escalations', 'Knowledge Base Writing']
          }
        ],
        freeResources: [
          { title: 'Atlassian ITSM & Incident Management Guide', provider: 'Atlassian', url: 'https://www.atlassian.com/itsm', resourceType: 'Guide' },
          ytSearchResource('IT Helpdesk Ticketing PowerShell Basics & SLA Management', 'IT helpdesk ticketing system PowerShell basics SLA ITSM tutorial')
        ],
        practicalActivity: {
          title: 'Triage & Resolve 8 Simulated Helpdesk Tickets',
          steps: ['Assign Priority/SLA, write empathetic user replies, and draft 2 reusable Knowledge Base articles.'],
          outcome: 'Structured helpdesk resolution portfolio.'
        },
        handsOnProjectId: 'its-proj-2',
        jobDescriptionRelevance: 'Shows readiness for real multi-user support desks.',
        prerequisiteIds: ['its-net', 'its-iam'],
        nextRecommendedIds: ['its-comm']
      }),
      buildSkillNode({
        id: 'its-comm',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Empathetic User Support & Career Advancement Scripting',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Calmly translating technical steps into plain non-jargon language turns frustrated colleagues into strong advocates.',
        whereUsedInRealWork: 'Live screen-share support, outage updates, and user guides.',
        handsOnProjectId: 'its-proj-2',
        jobDescriptionRelevance: 'Customer empathy is a top differentiator in IT Support hiring.',
        prerequisiteIds: ['its-ticketing'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Hardware/OS & network troubleshooting', 'Active Directory / M365 / Google Workspace admin', 'Ticketing & SLA management', 'Knowledge base writing'],
      technicalSkills: ['Windows/Linux/macOS diagnostics', 'TCP/IP, DHCP, DNS, VPN CLI tools', 'Identity & MFA onboarding/offboarding', 'Basic PowerShell/Bash'],
      softSkills: ['Calm empathy with non-technical users', 'Methodical diagnostic patience', 'Clear ticket documentation'],
      softwareAndTools: ['Active Directory / Entra ID / Google Admin', 'ServiceNow / Jira Service Management', 'Remote support tools', 'CLI diagnostic tools'],
      commonResponsibilities: ['Resolving employee tech tickets', 'Provisioning laptops and permissions', 'Keeping endpoints patched & secure'],
      typicalWorkTasks: ['Diagnosing why one remote user’s VPN connects without internet access', 'Onboarding 5 new interns with laptop, email, and MFA'],
      qualificationsNeeded: ['Diploma/Degree + practical home-lab troubleshooting proof; CompTIA A+ / Google IT Support helpful'],
      waysToDemonstrateCompetency: ['Documented VirtualBox Active Directory / Linux support home lab', 'Written IT Troubleshooting Playbook + Knowledge Base samples'],
      honestyNote: 'IT Support is hands-on and fast-paced, offering one of the clearest springboards into Cloud, Networking, or Cybersecurity.'
    },
    practicalProjects: [
      {
        id: 'its-proj-1',
        title: 'Interactive IT Troubleshooting Playbook & CLI Diagnostic Guide',
        level: 'Beginner',
        purpose: 'Codify structured diagnostic trees for the 6 most common workplace tech failures.',
        skillsRequired: ['Networking CLI', 'OS diagnostics', 'Plain-English writing'],
        instructions: 'Write clean diagnostic decision trees covering No Internet (Wi-Fi vs DNS), Slow Laptop, Locked Account, VPN Failure, Printer Down, and App Crash.',
        stepsToComplete: ['Define verification questions and exact CLI commands.', 'Include escalation criteria.', 'Format cleanly as an internal IT Knowledge Base pack.'],
        toolsRequired: ['Markdown / Notion / Docs'],
        whatYouWillLearn: ['Repeatable root-cause isolation'],
        whatYouCanDemonstrate: 'Professional Tier 1–2 Helpdesk discipline.'
      },
      {
        id: 'its-proj-2',
        title: 'Virtual Home Lab: Active Directory / Identity & Ticket Simulation',
        level: 'Intermediate',
        purpose: 'Prove hands-on familiarity with user accounts, group permissions, and IT onboarding workflows.',
        skillsRequired: ['Identity admin', 'Permissions/OUs', 'Joiner-Mover-Leaver SOP'],
        instructions: 'Document a local VM lab (or M365/Workspace sandbox) demonstrating OU/group creation, least-privilege folder shares, password policy, and 5 mock ticket logs.',
        stepsToComplete: ['Set up test department groups cleanly.', 'Verify access boundaries across two test user roles.', 'Write a clean lab walkthrough with screenshots and lessons learned.'],
        toolsRequired: ['VirtualBox/VMware or Cloud Trial', 'Docs'],
        whatYouWillLearn: ['Managing real identity & access structures safely'],
        whatYouCanDemonstrate: 'Immediate Systems & Support Associate readiness.'
      }
    ]
  },

  {
    id: 'networking',
    title: 'Networking',
    tagline: 'Design, configure, secure, and troubleshoot wired, wireless, and cloud networks that keep modern communication and cloud traffic flowing reliably.',
    about: {
      whatIsIt: 'Computer Networking engineers the invisible highways of the digital world—switching, routing, IP addressing, VLANs, firewalls, wireless, and cloud connectivity.',
      whatProfessionalsDo: 'Network Engineers configure routers, switches, and firewalls, design IPv4/IPv6 subnet plans, isolate traffic with VLANs, monitor latency/packet loss, and maintain high-availability links.',
      dailyResponsibilities: [
        'Plan IP subnets, VLAN segmentation, and redundant routing paths cleanly',
        'Configure switches, routers, firewalls, and enterprise wireless access points',
        'Diagnose packet loss, routing loops, BGP/OSPF flaps, and MTU/firewall drops',
        'Maintain accurate network topology diagrams and change-control logs'
      ],
      whereTheyWork: ['Telecom & ISP carriers', 'Enterprise IT & Campus Infrastructure teams', 'Data centers & Cloud Connectivity providers', 'Network Equipment & Managed Security firms'],
      relevantIndustries: ['Telecommunications & ISPs', 'Cloud & Data Centers', 'Banking & Enterprise Networks', 'Manufacturing & Hospitals'],
      careerOpportunities: ['Junior Network Engineer / NOC Engineer', 'Network Administrator', 'Network Security Engineer', 'Cloud Network Architect', 'Senior Network Engineer'],
      educationalQualifications: ['B.Tech/ECE/CSE/IT or Diploma + hands-on Cisco Packet Tracer / GNS3 lab fluency', 'CCNA (Cisco Certified Network Associate) remains a widely respected industry benchmark'],
      thingsToUnderstandBeforeChoosing: [
        'Network outages affect thousands of users instantly; disciplined change plans and rollback checks before typing live config commands are mandatory.',
        'Modern networking blends classic CLI routing/switching with Python automation and Cloud VPC/SD-WAN concepts.'
      ]
    },
    stages: makeTechStages('Networking', 'OSI/TCP-IP + Subnetting + Switching/VLANs + Routing/Firewalls'),
    nodes: [
      buildSkillNode({
        id: 'net-osi-subnet',
        stageNumber: 1,
        stageTitle: 'Stage 1: Digital & Computational Foundations',
        orderInStage: 1,
        title: 'OSI / TCP-IP Models, Encapsulation & IPv4/IPv6 Subnetting',
        level: 'Foundation',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Tracing how frames (Layer 2 MAC) and packets (Layer 3 IP) travel across hops, plus calculating binary/CIDR subnets, broadcast addresses, and VLSM fluently.',
        whyItMatters: 'Every switch, router, and firewall rule depends on exact CIDR subnet math and Layer 2 vs Layer 3 behavior.',
        whereUsedInRealWork: 'Campus/cloud IP planning and diagnosing misconfigured subnet masks.',
        whatToLearn: ['OSI 7 layers & TCP/IP encapsulation (ARP, MAC, IP, TCP/UDP)', 'Binary-to-CIDR subnetting (/24 to /30) & VLSM cleanly in your head', 'TCP 3-way handshake, ports, and NAT'],
        learningGuidance: [
          {
            heading: '1. Master Layer 2 vs Layer 3 Forwarding',
            explanation: 'MAC addresses change hop-by-hop inside local networks, while source/destination IP addresses stay constant end-to-end (unless NAT rewrites them).',
            keyConcepts: ['ARP & MAC tables', 'CIDR & VLSM Subnetting', 'TCP Handshake & NAT']
          }
        ],
        freeResources: [
          { title: 'Jeremy’s IT Lab Free CCNA Complete Course', provider: 'Jeremy’s IT Lab', url: 'https://www.youtube.com/@JeremysITLab', resourceType: 'Free Course' },
          ytSearchResource('OSI Model & IPv4 Subnetting Made Easy', 'IPv4 subnetting CIDR VLSM OSI model explained clearly')
        ],
        practicalActivity: {
          title: 'Complete a 4-Department VLSM Subnetting Plan',
          steps: ['Divide 192.168.10.0/24 efficiently across Engineering (100 hosts), Sales (50 hosts), Admin (20 hosts), and 2 Router Links (/30).'],
          outcome: 'Zero-overlap IP addressing table.'
        },
        handsOnProjectId: 'net-proj-1',
        jobDescriptionRelevance: 'Virtually 100% of Network & NOC Engineer interviews ask live subnetting and ARP/packet-walk questions.',
        prerequisiteIds: [],
        nextRecommendedIds: ['net-switching', 'net-routing']
      }),
      buildSkillNode({
        id: 'net-switching',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 1,
        title: 'Layer 2 Switching, VLANs, Trunks (802.1Q) & Spanning Tree',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Segmenting broadcast domains cleanly with VLANs, configuring 802.1Q trunk links, preventing broadcast storms via Spanning Tree (RSTP), and inter-VLAN routing.',
        whyItMatters: 'Putting guest Wi-Fi, CCTV cameras, and finance servers on one flat LAN is both slow and insecure.',
        whereUsedInRealWork: 'Office switch configuration, IoT/guest segmentation, and loop prevention.',
        whatToLearn: ['Access vs 802.1Q Trunk ports', 'Spanning Tree Protocol (STP/RSTP) loop protection', 'Router-on-a-Stick / Layer 3 SVI inter-VLAN routing'],
        learningGuidance: [
          {
            heading: '1. VLANs Separate Traffic Safely',
            explanation: 'Group devices logically (Staff, Guest, Servers, Voice) across physical floors without buying separate physical switches for each department.',
            keyConcepts: ['VLAN tagging (802.1Q)', 'Spanning Tree', 'Layer 3 SVIs']
          }
        ],
        freeResources: [
          { title: 'Cisco Packet Tracer Free Learning Hub', provider: 'Cisco Networking Academy', url: 'https://www.netacad.com/', resourceType: 'Free Course' },
          ytSearchResource('VLANs 802.1Q Trunking & Spanning Tree Tutorial', 'VLANs trunking 802.1Q spanning tree CCNA packet tracer tutorial')
        ],
        practicalActivity: {
          title: 'Build a 3-VLAN Segmented Office Lab in Packet Tracer',
          steps: ['Configure 2 switches + 1 router with Staff, Guest, and Server VLANs, trunk links, and DHCP helper.', 'Verify inter-VLAN reachability cleanly.'],
          outcome: 'Working multi-VLAN lab topology.'
        },
        handsOnProjectId: 'net-proj-1',
        jobDescriptionRelevance: 'Core switching syllabus for NOC & Network Engineer hiring.',
        prerequisiteIds: ['net-osi-subnet'],
        nextRecommendedIds: ['net-routing']
      }),
      buildSkillNode({
        id: 'net-routing',
        stageNumber: 2,
        stageTitle: 'Stage 2: Core Craft & Primary Toolstack',
        orderInStage: 2,
        title: 'IP Routing (Static, OSPF, Default Gateways) & Core Services',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Understanding longest-prefix routing table selection, static routes, dynamic OSPF areas/adjacencies, DHCP relay, NTP, and DNS.',
        whyItMatters: 'Routing controls how branch offices, data centers, and cloud VPCs exchange traffic reliably—and fail over automatically when a fiber link cuts.',
        whereUsedInRealWork: 'Multi-branch enterprise routing and ISP peering awareness.',
        whatToLearn: ['Longest-prefix match & Administrative Distance', 'Static default routes vs Dynamic OSPF', 'DNS, DHCP Relay & NTP time synchronization'],
        learningGuidance: [
          {
            heading: '1. Most Specific Route Wins',
            explanation: 'A router always prefers `/28` over `/24` over `0.0.0.0/0` regardless of protocol metrics—inspect routing tables systematically.',
            keyConcepts: ['Longest Prefix Match', 'OSPF Neighbors & Areas', 'DHCP & NTP']
          }
        ],
        freeResources: [
          { title: 'Cloudflare Network & Routing Learning Center', provider: 'Cloudflare', url: 'https://www.cloudflare.com/learning/network-layer/what-is-routing/', resourceType: 'Guide' },
          ytSearchResource('IP Routing Static Routes & OSPF Explained', 'static routing OSPF dynamic routing longest prefix match CCNA')
        ],
        practicalActivity: {
          title: 'Multi-Router OSPF Failover Simulation',
          steps: ['Connect 3 routers in a triangle topology running OSPF.', 'Simulate cutting one link and verify traffic reroutes smoothly over the backup path.'],
          outcome: 'Resilient dynamic routing lab.'
        },
        handsOnProjectId: 'net-proj-2',
        jobDescriptionRelevance: 'Essential technical round requirement for Network & Telecom roles.',
        prerequisiteIds: ['net-osi-subnet', 'net-switching'],
        nextRecommendedIds: ['net-security-auto']
      }),
      buildSkillNode({
        id: 'net-security-auto',
        stageNumber: 3,
        stageTitle: 'Stage 3: Applied Systems, Scale & Quality',
        orderInStage: 1,
        title: 'Firewalls, ACLs, Wireshark Diagnostics & Intro Automation',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Writing explicit ACL/firewall policies, inspecting TCP retransmissions or handshake drops in Wireshark, and automating repetitive device checks with Python/SSH.',
        whyItMatters: 'Manual one-by-one CLI typing scales poorly and causes human outages; packet captures prove where traffic truly breaks.',
        whereUsedInRealWork: 'Firewall policy reviews, latency investigations, and config backups.',
        whatToLearn: ['Stateful firewalls vs stateless ACL order rules', 'Reading Wireshark TCP retransmits, resets, and DNS timeouts', 'Python Netmiko / REST API basic network automation'],
        learningGuidance: [
          {
            heading: '1. Implicit Deny at the End of ACLs',
            explanation: 'Always check rule ordering from top to bottom—a broad deny rule above a permit rule blocks everything quietly.',
            keyConcepts: ['Stateful Inspection', 'Wireshark TCP analysis', 'Network Automation basics']
          }
        ],
        freeResources: [
          { title: 'Wireshark Official User Guide', provider: 'Wireshark', url: 'https://www.wireshark.org/docs/wsug_html_chunked/', resourceType: 'Official Docs' },
          ytSearchResource('Wireshark Packet Analysis & Firewall ACLs Tutorial', 'Wireshark packet capture TCP analysis firewall ACL tutorial')
        ],
        practicalActivity: {
          title: 'Enforce Inter-VLAN Firewall Rules & Capture Traffic',
          steps: ['Block Guest VLAN from reaching Server VLAN while allowing internet access.', 'Verify blocked and permitted packets clearly.'],
          outcome: 'Segmented & verified security boundary.'
        },
        handsOnProjectId: 'net-proj-2',
        jobDescriptionRelevance: 'Bridges traditional routing/switching into high-value Network Security & Cloud roles.',
        prerequisiteIds: ['net-routing'],
        nextRecommendedIds: ['net-ops-docs']
      }),
      buildSkillNode({
        id: 'net-ops-docs',
        stageNumber: 4,
        stageTitle: 'Stage 4: Portfolio Proof & Technical Communication',
        orderInStage: 1,
        title: 'Topology Documentation, Change Control & Cloud Hybrids',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        templateKey: 'communication_presentation',
        whyItMatters: 'Clean topology diagrams, IP spreadsheets, and rollback change plans keep multi-engineer NOC teams safe during maintenance windows.',
        whereUsedInRealWork: 'NOC runbooks, maintenance windows, and AWS/Azure Site-to-Site VPN architecture.',
        handsOnProjectId: 'net-proj-2',
        jobDescriptionRelevance: 'Differentiates organized engineers ready for production responsibility.',
        prerequisiteIds: ['net-security-auto'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['IPv4/IPv6 subnetting & IP planning', 'Switching, VLANs & OSPF routing', 'Firewall/ACL configuration & troubleshooting', 'Wireshark packet & NOC monitoring'],
      technicalSkills: ['OSI / TCP-IP packet flow', 'VLANs, 802.1Q, STP, Static & OSPF routing', 'NAT, DHCP, DNS, ACLs & Wireshark', 'Cloud VPC / VPN basics'],
      softSkills: ['Calm structured incident triage', 'Strict change-control discipline', 'Clear topology & runbook documentation'],
      softwareAndTools: ['Cisco Packet Tracer / GNS3', 'Wireshark', 'Switch/Router CLI (Cisco/Aruba/Juniper basics)', 'Python / SNMP monitoring'],
      commonResponsibilities: ['Monitoring link uptime & latency', 'Provisioning branch VLANs & firewall rules', 'Troubleshooting packet drops and routing flaps'],
      typicalWorkTasks: ['Finding why Branch B cannot reach HQ server over OSPF/VPN', 'Designing a clean VLAN + VLSM scheme for a 4-floor office'],
      qualificationsNeeded: ['ECE/CSE/IT Degree or Diploma + strong lab topologies; CCNA strongly respected for NOC/Network Associate hiring'],
      waysToDemonstrateCompetency: ['Documented Packet Tracer / GNS3 multi-branch enterprise topology on GitHub with IP sheet & test outputs', 'Wireshark diagnostic walkthrough'],
      honestyNote: 'Virtual labs (Packet Tracer / GNS3 / EVE-NG) give realistic CLI fluency completely free before touching live enterprise gear.'
    },
    practicalProjects: [
      {
        id: 'net-proj-1',
        title: 'Multi-Department VLAN & VLSM Campus Network Blueprint',
        level: 'Beginner',
        purpose: 'Design and simulate a realistic segmented office/campus LAN from IP math through working VLAN routing.',
        skillsRequired: ['VLSM subnetting', 'VLANs & 802.1Q trunks', 'DHCP Relay'],
        instructions: 'Design an IP plan and build a multi-switch Packet Tracer lab isolating Admin, Student/Guest, and Server VLANs with centralized DHCP.',
        stepsToComplete: ['Calculate exact VLSM subnets in Excel.', 'Configure VLANs, trunks, and Router/L3 SVI.', 'Verify end-to-end ping & isolation tests.'],
        toolsRequired: ['Cisco Packet Tracer', 'Excel'],
        whatYouWillLearn: ['Preventing flat-network broadcast & security issues'],
        whatYouCanDemonstrate: 'Solid Network Associate fundamentals.'
      },
      {
        id: 'net-proj-2',
        title: 'Redundant Multi-Branch OSPF Enterprise + ACL Security Lab',
        level: 'Intermediate',
        purpose: 'Simulate branch-to-HQ dynamic failover, NAT internet access, and firewall ACL segmentation.',
        skillsRequired: ['OSPF routing', 'Redundant failover', 'ACL security', 'Documentation'],
        instructions: 'Build a 3-site topology with dual WAN links running OSPF, edge NAT, and ACL policies restricting guest access—documenting failover behavior.',
        stepsToComplete: ['Configure OSPF across dual paths.', 'Add ACL rules protecting internal servers.', 'Test link cutover & publish complete topology diagram + config notes on GitHub.'],
        toolsRequired: ['Packet Tracer / GNS3', 'GitHub'],
        whatYouWillLearn: ['Resilient enterprise routing & policy enforcement'],
        whatYouCanDemonstrate: 'NOC & Junior Network Engineer readiness.'
      }
    ]
  }
];

export const IT_TECH_CAREERS: CareerPathwayDefinition[] = IT_BLUEPRINTS.map((bp) => ({
  id: bp.id,
  categoryId: 'it_tech',
  categoryLabel: 'IT & Technology',
  title: bp.title,
  tagline: bp.tagline,
  educationSystemNote: bp.educationSystemNote,
  about: bp.about,
  stages: bp.stages,
  nodes: bp.nodes,
  jobRequirements: bp.jobRequirements,
  practicalProjects: bp.practicalProjects
}));
