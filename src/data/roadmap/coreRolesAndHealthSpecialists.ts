import {
  CareerPathwayDefinition,
  CareerSpecializationOption
} from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

export const CORE_AND_HEALTH_CAREERS: CareerPathwayDefinition[] = [
  {
    id: 'front-end-developer',
    categoryId: 'it_tech',
    categoryLabel: 'Technology & Software',
    title: 'Front-End Developer',
    tagline: 'Design and build accessible, responsive, interactive web interfaces using HTML, CSS, JavaScript/TypeScript, and React.',
    about: {
      whatIsIt: 'Front-End Development focuses on the visual layout, accessibility, interactivity, state handling, and browser performance of websites and web applications.',
      whatProfessionalsDo: 'Front-end developers convert UI designs into clean HTML/CSS/React components, connect REST APIs safely, test mobile responsiveness, and debug browser issues.',
      dailyResponsibilities: [
        'Build accessible, responsive UI components with semantic HTML and CSS/Tailwind',
        'Manage client state, forms, loading/error states, and API data fetching cleanly',
        'Audit page speed, keyboard navigation, and cross-device layout stability'
      ],
      whereTheyWork: ['Product Startups & SaaS Companies', 'IT Services & Digital Agencies', 'E-Commerce & FinTech Teams', 'Remote Freelance Practice'],
      relevantIndustries: ['Software & SaaS', 'E-Commerce', 'EdTech & FinTech', 'Media & Publishing'],
      careerOpportunities: ['Junior Front-End Developer', 'React / TypeScript UI Engineer', 'Design Systems Engineer', 'Full-Stack Web Developer'],
      educationalQualifications: [
        'B.Tech / B.E. / BCA / B.Sc. (CS/IT) or structured self-taught portfolio',
        'Verified deployed projects on GitHub + live preview links matter strongly'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Strong HTML, CSS layout, and vanilla JavaScript matter far more than chasing every new framework.',
        'Handling edge cases—slow networks, keyboard focus, and mobile screens—separates reliable engineers from beginners.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'No mandatory statutory license; employers evaluate coding skill, deployed projects, and fundamentals.',
        'Common degrees: B.Tech/B.E. (CSE/IT), BCA, B.Sc. CS, or MCA alongside a live GitHub portfolio.'
      ],
      recommendedStudy: [
        'Semantic HTML5, WCAG accessibility basics, CSS Flexbox & Grid, Responsive Design',
        'Modern JavaScript (ES6+, async/await, DOM) -> TypeScript -> React hooks & component architecture'
      ],
      optionalCertificatesAndSpecializations: [
        'freeCodeCamp Responsive Web Design & JavaScript Algorithms (free verified practice)',
        'Web Accessibility (WAI-ARIA) & Front-End Testing (Vitest / Playwright) specializations'
      ],
      practicalExperienceAndTraining: [
        'Deploy 3–4 interactive web apps (e.g., searchable catalog, dashboard, accessible form) on Vercel/Netlify',
        'Contribute clean Pull Requests on GitHub with screenshots and Lighthouse audit checks'
      ],
      countryAndLevelNotes: {
        intermediate: 'Start with HTML semantics, CSS Flexbox/Grid, and building static multi-page layouts in VS Code.',
        undergraduate: 'Pair CS fundamentals with JavaScript DOM apps, React + TypeScript projects, and internship applications.',
        graduate: 'Focus on production testing, Web Vitals optimization, accessibility audits, and clean PR workflows.'
      },
      regulatoryVerificationNote: 'Software roles do not require government licensing; focus on verifiable GitHub code and live demos.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Semantic HTML, CSS Layout & Accessibility',
        subtitle: 'Structure accessible content and responsive multi-screen layouts',
        summary: 'Master semantic tags, Flexbox, CSS Grid, and mobile-first styling before touching frameworks.',
        educationAdaptation: {
          intermediate: 'Build clean personal portfolio and article pages using pure HTML & CSS.',
          undergraduate: 'Inspect real sites in Chrome DevTools and fix layout overflow or contrast gaps.',
          graduate: 'Audit semantic landmarks and keyboard navigation on every UI screen.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: JavaScript, TypeScript & Component Architecture',
        subtitle: 'Add typed logic, API data fetching, and React state management',
        summary: 'Learn asynchronous JS, TypeScript interfaces, and predictable React state/effect patterns.',
        educationAdaptation: {
          intermediate: 'Practice DOM events, fetch() calls, and interactive calculators in vanilla JS first.',
          undergraduate: 'Build typed React + Tailwind apps with proper loading, empty, and error states.',
          graduate: 'Structure reusable hooks, clean folder boundaries, and form validation.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Performance, Testing & Production Deployment',
        subtitle: 'Ship reliable, fast, tested interfaces via Git',
        summary: 'Audit bundle size, write component tests, and maintain professional Git commits.',
        educationAdaptation: {
          intermediate: 'Host projects on GitHub Pages with clear README screenshots.',
          undergraduate: 'Run Lighthouse audits and write unit tests for critical state transitions.',
          graduate: 'Demonstrate CI build checks, accessible modals/tables, and crisp code reviews.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'fe-n1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Semantic HTML, CSS Layout & Accessibility',
        orderInStage: 1,
        title: 'Semantic HTML5, Flexbox, CSS Grid & Responsive Design',
        level: 'Foundation',
        estimatedDuration: '3–4 Weeks',
        templateKey: 'web_html_css',
        whyItMatters: 'Clean HTML structure gives screen readers, search engines, and browsers reliable meaning; Flexbox and Grid prevent fragile layouts.',
        whereUsedInRealWork: 'Every product landing page, dashboard shell, navigation drawer, and responsive form.',
        jobDescriptionRelevance: 'Listed on virtually 100% of Junior Front-End Developer job postings.',
        handsOnProjectId: 'fe-p1',
        prerequisiteIds: [],
        nextRecommendedIds: ['fe-n2']
      }),
      buildSkillNode({
        id: 'fe-n2',
        stageNumber: 2,
        stageTitle: 'Stage 2: JavaScript, TypeScript & Component Architecture',
        orderInStage: 1,
        title: 'Modern JavaScript (ES6+), Async APIs & TypeScript Basics',
        level: 'Intermediate',
        estimatedDuration: '4–5 Weeks',
        aboutSkill: 'JavaScript powers browser interactivity and API requests, while TypeScript catches data-shape bugs before users ever see them.',
        whyItMatters: 'Understanding closures, array transforms, promises, and types lets you debug real applications confidently instead of guessing.',
        whereUsedInRealWork: 'Search filters, form validation, shopping carts, and REST API integration.',
        whatToLearn: [
          'Variables (const/let), array methods (.map, .filter, .reduce), and destructuring',
          'DOM manipulation, event delegation, and accessible form handling',
          'Asynchronous fetch() with async/await and graceful try/catch error states',
          'TypeScript interfaces, union types, and typed API responses'
        ],
        learningGuidance: [
          {
            heading: 'Async State & Error Handling',
            explanation: 'Every network call has three UI states: loading, success data, and error fallback. Never assume an API always succeeds.',
            keyConcepts: ['async/await', 'HTTP status checks (res.ok)', 'TypeScript interfaces']
          }
        ],
        freeResources: [
          { title: 'JavaScript.info Modern Tutorial', provider: 'JavaScript.info', url: 'https://javascript.info/', resourceType: 'Official Docs' },
          ytSearchResource('JavaScript Async Await & Fetch API Tutorial', 'javascript async await fetch api tutorial')
        ],
        practicalActivity: {
          title: 'Live Public API Search Directory',
          steps: ['Fetch country or book data with async/await.', 'Add debounced search filtering, loading spinner, and error retry button.'],
          outcome: 'Working typed search page handling real network edge cases.'
        },
        handsOnProjectId: 'fe-p1',
        jobDescriptionRelevance: 'Core technical interview foundation for all front-end roles.',
        prerequisiteIds: ['fe-n1'],
        nextRecommendedIds: ['fe-n3']
      }),
      buildSkillNode({
        id: 'fe-n3',
        stageNumber: 2,
        stageTitle: 'Stage 2: JavaScript, TypeScript & Component Architecture',
        orderInStage: 2,
        title: 'React Components, State, Hooks & Tailwind Styling',
        level: 'Intermediate',
        estimatedDuration: '4–5 Weeks',
        aboutSkill: 'React lets you break complex interfaces into composable, state-driven components styled cleanly with utility classes.',
        whyItMatters: 'Most Indian startups and global SaaS teams build web apps in React + TypeScript + Tailwind CSS.',
        whereUsedInRealWork: 'Multi-tab dashboards, interactive trackers, SaaS onboarding flows, and modals.',
        whatToLearn: [
          'JSX, props, unidirectional data flow, and lifting state up',
          'useState, useEffect cleanup, and useMemo for derived views',
          'Controlled inputs, keyboard Esc/Tab accessibility, and localStorage persistence'
        ],
        learningGuidance: [
          {
            heading: 'Thinking in React State',
            explanation: 'Store minimal source-of-truth state and compute filtered lists or totals during render instead of duplicating state.',
            keyConcepts: ['Minimal state', 'Derived values', 'Clean effect cleanup']
          }
        ],
        freeResources: [
          { title: 'React Official Interactive Docs', provider: 'react.dev', url: 'https://react.dev/learn', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'Interactive Task & Habit Dashboard in React',
          steps: ['Build add, filter, edit, and delete state with localStorage persistence.', 'Test mobile width (375px) and desktop width cleanly.'],
          outcome: 'Clean multi-component React interface with zero console warnings.'
        },
        handsOnProjectId: 'fe-p2',
        jobDescriptionRelevance: 'Primary framework skill across React Front-End Engineer roles.',
        prerequisiteIds: ['fe-n2'],
        nextRecommendedIds: ['fe-n4']
      }),
      buildSkillNode({
        id: 'fe-n4',
        stageNumber: 3,
        stageTitle: 'Stage 3: Performance, Testing & Production Deployment',
        orderInStage: 1,
        title: 'Git Workflows, Lighthouse Audits & Component Testing',
        level: 'Advanced',
        estimatedDuration: '2–3 Weeks',
        templateKey: 'git_github',
        whyItMatters: 'Production engineers verify accessibility, page speed, and regression safety before merging code.',
        whereUsedInRealWork: 'Team Pull Requests, CI pipelines, and production release checklists.',
        handsOnProjectId: 'fe-p2',
        jobDescriptionRelevance: 'Distinguishes job-ready junior developers from tutorial learners.',
        prerequisiteIds: ['fe-n3'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Semantic HTML5 & CSS Grid/Flexbox', 'JavaScript ES6+ & TypeScript', 'React Hooks & State Management', 'REST API Integration & Error Handling'],
      technicalSkills: ['Responsive CSS / Tailwind', 'TypeScript', 'React', 'Git / GitHub', 'Chrome DevTools & Lighthouse'],
      softSkills: ['Attention to visual & accessibility detail', 'Clear PR communication with designers & backend devs'],
      softwareAndTools: ['VS Code', 'Chrome DevTools & Lighthouse', 'Git & GitHub', 'React & TypeScript'],
      commonResponsibilities: ['Implement responsive UI screens', 'Connect APIs with loading/error handling', 'Fix cross-browser layout bugs'],
      typicalWorkTasks: ['Convert a Figma layout into responsive React components', 'Debug a mobile overflow or state bug'],
      qualificationsNeeded: ['Strong live portfolio + GitHub repositories; CS/IT degree helpful for campus placements'],
      waysToDemonstrateCompetency: ['Deploy 3+ responsive React/TS apps with clean READMEs and Lighthouse scores'],
      honestyNote: 'Deployed, readable code you can explain line by line matters far more than certificates.'
    },
    practicalProjects: [
      {
        id: 'fe-p1',
        title: 'Responsive Job & Course Explorer UI',
        level: 'Beginner',
        purpose: 'Prove HTML, CSS Grid, keyboard accessibility, and live JS search filtering.',
        skillsRequired: ['HTML5', 'CSS Grid / Tailwind', 'JavaScript Fetch'],
        instructions: 'Build a filterable catalog with mobile drawer, clear empty states, and 95+ Lighthouse Accessibility score.',
        stepsToComplete: ['Structure semantic landmarks', 'Implement instant search + category tabs', 'Verify 375px mobile view & deploy live'],
        toolsRequired: ['VS Code', 'Chrome DevTools', 'GitHub'],
        whatYouWillLearn: ['Accessible markup', 'Responsive breakpoints', 'DOM/state filtering'],
        whatYouCanDemonstrate: 'Live deployed web app URL with clean keyboard navigation.'
      },
      {
        id: 'fe-p2',
        title: 'React + TypeScript Study & Expense Tracker',
        level: 'Intermediate',
        purpose: 'Demonstrate typed React state, persistence, and clean UX feedback.',
        skillsRequired: ['React', 'TypeScript', 'Tailwind CSS'],
        instructions: 'Create a multi-filter tracker with form validation, summary metrics, and persistent state.',
        stepsToComplete: ['Define TypeScript interfaces', 'Build CRUD state hooks', 'Run production Vite build and document in README'],
        toolsRequired: ['React', 'TypeScript', 'Git & GitHub'],
        whatYouWillLearn: ['Typed component props', 'Safe local persistence', 'Modular folder structure'],
        whatYouCanDemonstrate: 'Production-grade React codebase ready for technical review.'
      }
    ]
  },

  {
    id: 'python-developer',
    categoryId: 'it_tech',
    categoryLabel: 'Technology & Software',
    title: 'Python Developer',
    tagline: 'Write clean modular Python, build REST APIs with FastAPI/Django, automate workflows, and verify code with automated tests.',
    about: {
      whatIsIt: 'Python Development encompasses backend web services, automation scripting, data pipelines, and CLI utilities built using Python’s clear syntax and rich ecosystem.',
      whatProfessionalsDo: 'Python developers design modular functions and classes, build database-backed APIs, write pytest suites, automate repetitive data tasks, and deploy reliable services.',
      dailyResponsibilities: [
        'Write readable, PEP-8 compliant Python modules with type hints',
        'Build and test REST API endpoints (FastAPI / Django) connected to SQL databases',
        'Write automated unit/integration tests in pytest and debug edge cases'
      ],
      whereTheyWork: ['SaaS & Backend Engineering Teams', 'Data & Automation Engineering', 'FinTech & Enterprise IT', 'AI/ML Infrastructure Teams'],
      relevantIndustries: ['Software & Cloud', 'FinTech', 'Data Engineering', 'E-Commerce'],
      careerOpportunities: ['Junior Python Backend Developer', 'Automation & Scripting Engineer', 'FastAPI / Django Engineer', 'Data Pipeline Developer'],
      educationalQualifications: ['B.Tech / B.E. / BCA / B.Sc. (CS/IT/Math) / MCA or strong Python backend GitHub portfolio'],
      thingsToUnderstandBeforeChoosing: [
        'Real Python jobs test problem-solving, virtual environments, APIs, SQL, and testing—not just printing loops.',
        'Reading tracebacks calmly and writing small tests saves hours of debugging.'
      ]
    },
    whatToStudy: {
      requiredQualifications: ['No statutory license required; employers evaluate Python fluency, SQL, APIs, and clean project code.'],
      recommendedStudy: [
        'Python Core (data structures, comprehensions, exceptions, file I/O, OOP)',
        'Virtual environments (venv/uv), pytest unit testing, SQL integration, and FastAPI or Django'
      ],
      optionalCertificatesAndSpecializations: [
        'CS50P (Harvard Intro to Programming with Python — free online)',
        'FastAPI / PostgreSQL backend deployment & Docker containerization'
      ],
      practicalExperienceAndTraining: [
        'Build a CLI automation tool + a database-backed REST API with automated pytest tests',
        'Document setup instructions, environment variables, and API examples clearly in GitHub README'
      ],
      countryAndLevelNotes: {
        intermediate: 'Master Python basics, loops, functions, dictionaries, and small CLI utilities.',
        undergraduate: 'Pair CS data structures and SQL with FastAPI/Django backend projects and Git.',
        graduate: 'Focus on testing coverage, database migrations, authentication safety, and clean deployment.'
      },
      regulatoryVerificationNote: 'Verify degree eligibility for campus drives; practical code quality and APIs drive hiring.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Python Core, Data Structures & File Automation',
        subtitle: 'Master syntax, dictionaries, functions, exceptions, and CSV/JSON handling',
        summary: 'Write clean modular scripts before jumping into web frameworks.',
        educationAdaptation: {
          intermediate: 'Solve beginner logic problems and parse CSV/JSON files cleanly.',
          undergraduate: 'Use type hints, list/dict comprehensions, and clean virtual environments.',
          graduate: 'Write PEP-8 compliant modules with proper exception handling.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: OOP, Virtual Environments & Automated Testing (Pytest)',
        subtitle: 'Structure maintainable packages and verify logic automatically',
        summary: 'Prevent regressions using pytest assertions, fixtures, and modular classes.',
        educationAdaptation: {
          intermediate: 'Organize multi-file scripts and run basic assert checks.',
          undergraduate: 'Write pytest suites testing valid inputs and error paths.',
          graduate: 'Isolate dependencies with venv/requirements.txt and test edge cases.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Backend APIs (FastAPI / Django) & SQL Persistence',
        subtitle: 'Build real database-backed web APIs with validation',
        summary: 'Connect Python services safely to SQLite/PostgreSQL using Pydantic/ORM validation.',
        educationAdaptation: {
          intermediate: 'Explore simple local Flask/FastAPI endpoints returning JSON.',
          undergraduate: 'Build a full CRUD API with SQL storage and OpenAPI docs.',
          graduate: 'Add parameterized queries, environment config, and clean test coverage.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'py-n1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Python Core, Data Structures & File Automation',
        orderInStage: 1,
        title: 'Python Fundamentals, Data Structures & File Handling',
        level: 'Foundation',
        estimatedDuration: '3–4 Weeks',
        templateKey: 'python_basics',
        whyItMatters: 'Every backend service, script, and data pipeline relies on clean dictionaries, functions, and safe file handling.',
        whereUsedInRealWork: 'Log parsing, CSV cleanup scripts, and backend request processing.',
        handsOnProjectId: 'py-p1',
        jobDescriptionRelevance: 'Tested in almost all Python technical interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['py-n2']
      }),
      buildSkillNode({
        id: 'py-n2',
        stageNumber: 2,
        stageTitle: 'Stage 2: OOP, Virtual Environments & Automated Testing (Pytest)',
        orderInStage: 1,
        title: 'Modular OOP, Virtual Environments (venv) & Pytest',
        level: 'Intermediate',
        estimatedDuration: '3 Weeks',
        aboutSkill: 'Virtual environments isolate project libraries cleanly while pytest verifies that code keeps working as features grow.',
        whyItMatters: 'Professional teams reject untested scripts that break other projects on global Python installs.',
        whereUsedInRealWork: 'Every production Python repo with CI checks and dependency management.',
        whatToLearn: ['Creating venv & pinning requirements.txt', 'Classes, dataclasses, and Python type hints', 'Writing unit tests and edge-case assertions in pytest'],
        learningGuidance: [
          {
            heading: 'Why Virtual Environments & Tests Matter',
            explanation: 'Isolating packages per project prevents version conflicts, and pytest catches silent bugs before deployment.',
            keyConcepts: ['python -m venv', 'dataclasses & typing', 'pytest fixtures']
          }
        ],
        freeResources: [
          { title: 'Official Python Packaging & venv Guide', provider: 'Python.org', url: 'https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/', resourceType: 'Official Docs' },
          { title: 'Pytest Documentation', provider: 'pytest.org', url: 'https://docs.pytest.org/en/stable/getting-started.html', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'Tested Expense CLI Package',
          steps: ['Build a typed Python module summarizing expense CSV rows.', 'Write 6 pytest tests covering empty files, malformed rows, and totals.'],
          outcome: 'Clean project passing 100% of pytest checks inside an isolated venv.'
        },
        handsOnProjectId: 'py-p1',
        jobDescriptionRelevance: 'Expected baseline in backend & automation engineering roles.',
        prerequisiteIds: ['py-n1'],
        nextRecommendedIds: ['py-n3']
      }),
      buildSkillNode({
        id: 'py-n3',
        stageNumber: 3,
        stageTitle: 'Stage 3: Backend APIs (FastAPI / Django) & SQL Persistence',
        orderInStage: 1,
        title: 'REST APIs with FastAPI, Pydantic Validation & SQL',
        level: 'Advanced',
        estimatedDuration: '4 Weeks',
        aboutSkill: 'FastAPI lets Python developers build fast, type-validated REST APIs connected to SQLite or PostgreSQL.',
        whyItMatters: 'Backend Python roles center on designing clean endpoints, validating inputs, and persisting records safely.',
        whereUsedInRealWork: 'Web/mobile backends, internal business microservices, and AI model-serving APIs.',
        whatToLearn: ['HTTP methods (GET/POST/PUT/DELETE) and status codes', 'Pydantic schema validation', 'Connecting SQLite/PostgreSQL with parameterized queries'],
        learningGuidance: [
          {
            heading: 'Input Validation & Parameterized SQL',
            explanation: 'Never interpolate user text directly into SQL strings; validate request payloads with Pydantic and bind parameters safely.',
            keyConcepts: ['Pydantic models', 'HTTP 200/201/400/404', 'Parameterized queries']
          }
        ],
        freeResources: [
          { title: 'FastAPI Official Tutorial', provider: 'FastAPI Docs', url: 'https://fastapi.tiangolo.com/tutorial/', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'Student Task Tracker REST API',
          steps: ['Create CRUD endpoints in FastAPI with SQLite storage.', 'Test endpoints via `/docs` Swagger UI and pytest TestClient.'],
          outcome: 'Working typed API with auto-generated OpenAPI docs and passing tests.'
        },
        handsOnProjectId: 'py-p2',
        jobDescriptionRelevance: 'Core hiring skill for Python Backend Developer listings.',
        prerequisiteIds: ['py-n2'],
        nextRecommendedIds: ['py-n4']
      }),
      buildSkillNode({
        id: 'py-n4',
        stageNumber: 3,
        stageTitle: 'Stage 3: Backend APIs (FastAPI / Django) & SQL Persistence',
        orderInStage: 2,
        title: 'Git Collaboration & Clean Project Packaging',
        level: 'Advanced',
        estimatedDuration: '2 Weeks',
        templateKey: 'git_github',
        whyItMatters: 'Shared repositories rely on clear commit histories, `.env.example` configs, and reproducible setup guides.',
        whereUsedInRealWork: 'All team Python codebases.',
        handsOnProjectId: 'py-p2',
        jobDescriptionRelevance: 'Essential workflow discipline across software engineering teams.',
        prerequisiteIds: ['py-n3'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Modular Python & Type Hints', 'REST APIs (FastAPI / Django)', 'SQL & Database Modeling', 'Automated Testing (pytest)'],
      technicalSkills: ['Python 3', 'FastAPI / Django', 'SQL (PostgreSQL/SQLite)', 'pytest', 'Git & GitHub'],
      softSkills: ['Systematic debugging', 'Clear API & README documentation'],
      softwareAndTools: ['VS Code', 'Python & pytest', 'FastAPI', 'PostgreSQL / SQLite', 'Git & GitHub'],
      commonResponsibilities: ['Build backend endpoints', 'Automate data workflows', 'Write and maintain automated tests'],
      typicalWorkTasks: ['Implement a validated POST endpoint with DB persistence', 'Write a Python script cleaning 10,000 CSV records'],
      qualificationsNeeded: ['B.Tech/BCA/B.Sc./MCA or demonstrable backend Python repositories'],
      waysToDemonstrateCompetency: ['Publish 2+ tested Python/FastAPI repos on GitHub with clear setup docs'],
      honestyNote: 'Clean error handling, tests, and SQL knowledge carry much more weight than memorizing syntax tricks.'
    },
    practicalProjects: [
      {
        id: 'py-p1',
        title: 'Automated CSV Cleaner & Report CLI',
        level: 'Beginner',
        purpose: 'Prove Python data structures, file I/O, and pytest reliability.',
        skillsRequired: ['Python 3', 'csv/json modules', 'pytest'],
        instructions: 'Write a script that normalizes messy attendance/expense CSV files and exports summary JSON + anomaly logs.',
        stepsToComplete: ['Handle missing values safely', 'Export clean summary metrics', 'Verify with 6 pytest unit tests'],
        toolsRequired: ['Python 3', 'VS Code', 'pytest'],
        whatYouWillLearn: ['Defensive parsing', 'Clean modular functions', 'Unit testing'],
        whatYouCanDemonstrate: 'GitHub repo with passing pytest badge/logs.'
      },
      {
        id: 'py-p2',
        title: 'FastAPI Bookmarks & Study API',
        level: 'Intermediate',
        purpose: 'Showcase production-style backend API design and SQL persistence.',
        skillsRequired: ['FastAPI', 'Pydantic', 'SQLite/PostgreSQL', 'Git'],
        instructions: 'Build a typed CRUD API with filtering, validation errors, and automated API tests.',
        stepsToComplete: ['Model schema & Pydantic validators', 'Implement SQLite persistence', 'Add TestClient tests and `.env.example`'],
        toolsRequired: ['FastAPI', 'SQLite', 'pytest', 'GitHub'],
        whatYouWillLearn: ['API contracts', 'Data validation', 'Automated endpoint testing'],
        whatYouCanDemonstrate: 'Working REST API documented with Swagger `/docs`.'
      }
    ]
  },

  {
    id: 'pharmacist',
    categoryId: 'medical',
    categoryLabel: 'Healthcare & Medicine',
    title: 'Pharmacist',
    tagline: 'Ensure safe medication dispensing, drug-interaction verification, pharmacology counseling, and regulatory compliance.',
    educationSystemNote: 'In India, practicing as a Registered Pharmacist requires D.Pharm / B.Pharm / Pharm.D from a PCI-approved institution and State Pharmacy Council registration.',
    about: {
      whatIsIt: 'Pharmacy is the healthcare profession connecting pharmaceutical science, safe drug dispensing, pharmacovigilance, and patient medication counseling.',
      whatProfessionalsDo: 'Pharmacists verify prescription accuracy, check drug-drug interactions and dosages, counsel patients on adherence and side effects, manage cold-chain inventory, or work in pharma QA/regulatory affairs.',
      dailyResponsibilities: [
        'Verify prescriptions for dose accuracy, age/weight appropriateness, and drug interactions',
        'Counsel patients clearly on timing, food interactions, storage, and warning signs',
        'Maintain Schedule H/H1/X narcotic & controlled drug registers under regulatory standards'
      ],
      whereTheyWork: ['Hospital & Clinical Pharmacies', 'Community & Retail Pharmacies', 'Pharmaceutical QA/QC & Formulation R&D', 'Pharmacovigilance & Regulatory Affairs'],
      relevantIndustries: ['Healthcare & Hospitals', 'Pharmaceutical Manufacturing', 'Clinical Research & Pharmacovigilance'],
      careerOpportunities: ['Registered Hospital / Clinical Pharmacist', 'Community Pharmacist', 'Pharmaceutical QA/QC Officer', 'Pharmacovigilance Associate', 'Regulatory Affairs Specialist'],
      educationalQualifications: ['D.Pharm (2 yrs), B.Pharm (4 yrs), or Pharm.D (6 yrs) from a PCI-approved college', 'Mandatory registration with State Pharmacy Council to dispense medicines legally'],
      thingsToUnderstandBeforeChoosing: [
        'Precision and patient safety are non-negotiable; one dosage or look-alike drug error can harm a patient.',
        'Career paths split cleanly between patient-facing hospital/clinical care and industrial QA/R&D/regulatory roles.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'India Statutory Requirement: D.Pharm / B.Pharm / Pharm.D from a Pharmacy Council of India (PCI) approved institution + State Pharmacy Council Registration.',
        'Entry after Class 12 (PCB / PCM depending on state/university rules; check PCI & state counselling portals).'
      ],
      recommendedStudy: [
        'Pharmacology, Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, and Clinical Pharmacy',
        'Drugs & Cosmetics Act rules, Pharmacovigilance (PvPI), and Hospital Formulary management'
      ],
      optionalCertificatesAndSpecializations: [
        'M.Pharm (Pharmacology, Pharmaceutics, Quality Assurance, Regulatory Affairs)',
        'Pharmacovigilance / Good Manufacturing Practice (GMP) / Clinical Research short certifications'
      ],
      practicalExperienceAndTraining: [
        'Mandatory 500-hour practical hospital/community pharmacy training (D.Pharm/B.Pharm/Pharm.D internships)',
        'Industrial training in tablet/sterile manufacturing QA/QC labs or clinical ward rounds'
      ],
      countryAndLevelNotes: {
        intermediate: 'Focus on Class 12 Chemistry & Biology fundamentals and compare D.Pharm vs B.Pharm vs Pharm.D curricula.',
        undergraduate: 'Use pharmacology mechanism maps, mock prescription audits, and hospital internships seriously.',
        graduate: 'Target State Pharmacy Council registration, GPAT/M.Pharm specialization, or PvPI/QA readiness.'
      },
      regulatoryVerificationNote: 'Pharmacy registration and scope of practice are governed by the Pharmacy Council of India (PCI) and State Pharmacy Councils (or equivalent national boards outside India). Always verify recognized colleges.',
      nonQualificationWarning: 'Educational roadmaps on PathFinder AI build conceptual awareness only and do NOT authorize dispensing medications without an accredited Pharmacy degree and official Council registration.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Pharmacology & Drug Classification Foundations',
        subtitle: 'Understand drug mechanisms, dosage forms, and pharmacokinetic basics',
        summary: 'Connect drug classes to how the body absorbs, distributes, metabolizes, and eliminates medicines.',
        educationAdaptation: {
          intermediate: 'Learn basic Chemistry functional groups and human organ systems.',
          undergraduate: 'Map drug classes by mechanism of action, therapeutic uses, and key side effects.',
          graduate: 'Synthesize clinical dosage adjustments in renal or hepatic impairment.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Prescription Safety, Interactions & Counseling',
        subtitle: 'Screen prescriptions for interactions and communicate clearly with patients',
        summary: 'Prevent medication errors through systematic checks and clear patient counseling.',
        educationAdaptation: {
          intermediate: 'Understand why generic names, expiry dates, and dosage units matter.',
          undergraduate: 'Practice reading mock prescriptions and flagging look-alike/sound-alike risks.',
          graduate: 'Conduct structured patient counseling and ADR reporting exercises.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Regulatory Compliance, GMP & Pharmacovigilance',
        subtitle: 'Apply Drug Schedules, cold-chain storage, and ADR safety standards',
        summary: 'Bridge clinical safety with industrial QA/GMP and national pharmacovigilance reporting.',
        educationAdaptation: {
          intermediate: 'Learn what CDSCO, PCI, and prescription drug schedules exist for.',
          undergraduate: 'Study Schedule H/H1/X documentation and Good Manufacturing Practices.',
          graduate: 'Practice completing mock PvPI Suspected Adverse Drug Reaction forms.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'ph-n1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Pharmacology & Drug Classification Foundations',
        orderInStage: 1,
        title: 'Pharmacokinetics (ADME) & Major Drug Class Mapping',
        level: 'Foundation',
        estimatedDuration: '3–4 Weeks',
        aboutSkill: 'ADME (Absorption, Distribution, Metabolism, Excretion) explains how medicines travel through the body and reach safe therapeutic levels.',
        whyItMatters: 'Without ADME reasoning, pharmacists cannot understand timing instructions, food interactions, or organ-dose cautions.',
        whereUsedInRealWork: 'Hospital ward rounds, formulation design, and prescription review.',
        whatToLearn: ['Bioavailability, half-life, and first-pass metabolism', 'Autonomic, cardiovascular, and antimicrobial drug class basics', 'Generic vs brand naming accuracy'],
        learningGuidance: [
          {
            heading: 'Mechanism-First Studying',
            explanation: 'Group drugs by mechanism rather than memorizing random brand names—side effects and interactions follow logically from mechanisms.',
            keyConcepts: ['ADME', 'Half-life', 'Therapeutic window']
          }
        ],
        freeResources: [
          { title: 'OpenStax Anatomy & Physiology (Reference)', provider: 'OpenStax', url: 'https://openstax.org/subjects/science', resourceType: 'Official Docs' },
          ytSearchResource('Pharmacokinetics ADME Explained Clearly', 'pharmacokinetics ADME pharmacology basics')
        ],
        practicalActivity: {
          title: 'Drug Class Study Matrix (10 Essential Medicines)',
          steps: ['Select 10 WHO Essential Medicines across antibiotic, antihypertensive, and analgesic classes.', 'Document generic name, mechanism, food timing, and 2 key cautions.'],
          outcome: 'Verified personal pharmacology reference sheet.'
        },
        handsOnProjectId: 'ph-p1',
        jobDescriptionRelevance: 'Core competency for all clinical, hospital, and medical-affairs pharmacy roles.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ph-n2']
      }),
      buildSkillNode({
        id: 'ph-n2',
        stageNumber: 2,
        stageTitle: 'Stage 2: Prescription Safety, Interactions & Counseling',
        orderInStage: 1,
        title: 'Prescription Audit, Drug Interactions & Patient Counseling',
        level: 'Intermediate',
        estimatedDuration: '3 Weeks',
        aboutSkill: 'Systematic prescription screening catches wrong frequencies, duplicate therapy, and risky drug-drug or food interactions before dispensing.',
        whyItMatters: 'Pharmacists act as the crucial final safety check between prescriber and patient.',
        whereUsedInRealWork: 'Outpatient dispensaries, inpatient wards, and tele-pharmacy reviews.',
        whatToLearn: ['5-Right verification mindset and LASA (Look-Alike Sound-Alike) safeguards', 'Common drug-drug and drug-food interactions', 'Teach-back method for clear patient counseling'],
        learningGuidance: [
          {
            heading: 'Patient Teach-Back Technique',
            explanation: 'Ask patients to briefly repeat how and when they will take their medicine so misunderstandings are caught gently.',
            keyConcepts: ['LASA risk', 'Duplication check', 'Teach-back counseling']
          }
        ],
        freeResources: [
          { title: 'WHO Guide to Good Prescribing & Dispensing', provider: 'WHO', url: 'https://www.who.int/publications', resourceType: 'Guide' }
        ],
        practicalActivity: {
          title: 'Mock Prescription Safety Checklist',
          steps: ['Review 3 sample mock prescriptions with intentional dosage/timing/duplication errors.', 'Write clear counseling notes in plain language a patient understands.'],
          outcome: 'Completed prescription audit report identifying risks clearly.'
        },
        handsOnProjectId: 'ph-p1',
        jobDescriptionRelevance: 'Directly tested in hospital pharmacy interviews.',
        prerequisiteIds: ['ph-n1'],
        nextRecommendedIds: ['ph-n3']
      }),
      buildSkillNode({
        id: 'ph-n3',
        stageNumber: 3,
        stageTitle: 'Stage 3: Regulatory Compliance, GMP & Pharmacovigilance',
        orderInStage: 1,
        title: 'Drug Schedules, Cold-Chain Storage & Pharmacovigilance (ADR)',
        level: 'Advanced',
        estimatedDuration: '2–3 Weeks',
        aboutSkill: 'Regulatory pharmacy ensures vaccines stay cold, controlled schedules are logged accurately, and adverse drug reactions (ADRs) are reported.',
        whyItMatters: 'Non-compliance risks patient harm, spoiled medicines, and license suspension.',
        whereUsedInRealWork: 'Hospital dispensaries, PvPI ADR centers, and pharmaceutical QA departments.',
        whatToLearn: ['Drugs & Cosmetics Act Schedules (H, H1, X) essentials', 'Cold-chain monitoring (2°C–8°C) and FIFO/FEFO inventory', 'Pharmacovigilance ADR causality documentation'],
        learningGuidance: [
          {
            heading: 'FEFO & Cold-Chain Discipline',
            explanation: 'First-Expired-First-Out (FEFO) prevents stock expiry, while calibrated temperature logs protect biologicals like insulin and vaccines.',
            keyConcepts: ['FEFO inventory', 'Schedule H1 logs', 'ADR reporting']
          }
        ],
        freeResources: [
          { title: 'IPC Pharmacovigilance Programme of India (PvPI)', provider: 'IPC India', url: 'https://www.ipc.gov.in/', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'SOP & ADR Case Documentation Exercise',
          steps: ['Draft a 1-page cold-chain daily log SOP.', 'Map what details are required to document a suspected adverse drug event.'],
          outcome: 'Clear regulatory & safety SOP brief.'
        },
        handsOnProjectId: 'ph-p2',
        jobDescriptionRelevance: 'Required in Hospital Pharmacy, Pharmacovigilance, and Pharma QA roles.',
        prerequisiteIds: ['ph-n2'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Pharmacology & Dosage Verification', 'Drug Interaction Screening', 'Patient Medication Counseling', 'Schedule Compliance & Pharmacovigilance'],
      technicalSkills: ['Clinical Pharmacology', 'Indian Pharmacopoeia / Formulary lookup', 'Cold-chain & FEFO inventory', 'ADR documentation'],
      softSkills: ['Calm precision under busy dispensary hours', 'Empathetic, jargon-free patient communication'],
      softwareAndTools: ['Indian Pharmacopoeia / Drug Formulary & CDSCO Docs', 'Hospital Dispensary Inventory & FEFO Logs', 'PvPI ADR Reporting Forms'],
      commonResponsibilities: ['Verify & dispense prescriptions safely', 'Monitor stock expiry & cold-chain logs', 'Counsel patients & report ADRs'],
      typicalWorkTasks: ['Catch a duplicate NSAID prescription before dispensing', 'Document daily vaccine refrigerator temperature log'],
      qualificationsNeeded: ['PCI-approved D.Pharm / B.Pharm / Pharm.D + State Pharmacy Council Registration'],
      waysToDemonstrateCompetency: ['Maintain structured hospital internship logs, ADR case study analyses, and drug-interaction guides'],
      honestyNote: 'Only accredited Pharmacy degrees plus statutory registration permit dispensing practice.'
    },
    practicalProjects: [
      {
        id: 'ph-p1',
        title: 'Essential Medicines Counseling & Interaction Guide',
        level: 'Beginner',
        purpose: 'Build precision in mechanism mapping and patient-friendly communication.',
        skillsRequired: ['Pharmacology', 'Patient Counseling', 'Formulary Verification'],
        instructions: 'Compile plain-language counseling cards for 10 chronic/acute medicines.',
        stepsToComplete: ['Verify dosage & food timing from official formulary', 'Highlight 2 key interaction alerts per medicine', 'Write 3-sentence patient teach-back scripts'],
        toolsRequired: ['Indian Pharmacopoeia / Formulary Docs'],
        whatYouWillLearn: ['Safe communication', 'Interaction vigilance'],
        whatYouCanDemonstrate: 'Structured pharmacy student study portfolio.'
      },
      {
        id: 'ph-p2',
        title: 'Dispensary Cold-Chain & PvPI ADR Audit Brief',
        level: 'Intermediate',
        purpose: 'Demonstrate regulatory compliance and pharmacovigilance readiness.',
        skillsRequired: ['Schedule Rules', 'FEFO', 'ADR Documentation'],
        instructions: 'Design a cold-chain escalation checklist and walk through a sample ADR case report.',
        stepsToComplete: ['Define 2°C–8°C excursion steps', 'Complete sample ADR narrative fields', 'Document Schedule H1 audit fields'],
        toolsRequired: ['IPC / CDSCO Documentation'],
        whatYouWillLearn: ['Quality assurance discipline', 'Regulatory accuracy'],
        whatYouCanDemonstrate: 'Industrial QA or hospital pharmacy readiness.'
      }
    ]
  },

  {
    id: 'registered-nurse',
    categoryId: 'medical',
    categoryLabel: 'Healthcare & Medicine',
    title: 'Registered Nurse',
    tagline: 'Deliver compassionate bedside care, monitor vitals, administer treatments safely, and coordinate clinical teams.',
    educationSystemNote: 'In India, nursing practice requires GNM or B.Sc. Nursing from an INC-recognized institution and State Nursing Council registration.',
    about: {
      whatIsIt: 'Nursing combines clinical patient monitoring, infection control, medication administration, emergency triage, and compassionate family support across hospitals and communities.',
      whatProfessionalsDo: 'Registered Nurses assess patient vitals and early deterioration signs, administer prescribed therapies under safety protocols, maintain aseptic wound care, and coordinate across doctors and families via SBAR handovers.',
      dailyResponsibilities: [
        'Monitor vital signs, fluid balance, pain scores, and neurological checks accurately',
        'Follow 5-Rights medication safety and strict aseptic/hand-hygiene protocols',
        'Communicate concise SBAR shift handovers and document nursing care charts'
      ],
      whereTheyWork: ['Multi-Specialty & Government Hospitals', 'ICU / NICU / Emergency Units', 'Primary Health & Community Clinics', 'Nursing Education & Public Health'],
      relevantIndustries: ['Clinical Healthcare', 'Critical Care', 'Community & Maternal Health'],
      careerOpportunities: ['Staff Nurse (Ward / ICU / OT)', 'Critical Care Nurse Specialist', 'Infection Control Nurse', 'Community Health Officer (CHO)', 'Nursing Educator / Superintendent'],
      educationalQualifications: ['B.Sc. Nursing (4 yrs) or GNM (3 yrs) from INC-approved college + State Nursing Council RNRM Registration'],
      thingsToUnderstandBeforeChoosing: [
        'Nursing involves demanding shift work, emotional resilience, and standing on your feet while staying deeply attentive.',
        'Early recognition of subtle vital-sign changes saves lives every single day.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'India Statutory Requirement: INC-recognized B.Sc. Nursing or GNM + State Nursing Council Registered Nurse & Registered Midwife (RNRM) registration.'
      ],
      recommendedStudy: [
        'Anatomy & Physiology, Nursing Foundations, Medical-Surgical Nursing, Maternal & Child Health, Community Health',
        'Infection Prevention (WHO Hand Hygiene), SBAR clinical handover, and BLS/emergency triage protocols'
      ],
      optionalCertificatesAndSpecializations: [
        'Post-Basic Diploma / M.Sc. Nursing (Critical Care, Pediatrics, Psychiatry, OBG)',
        'Accredited BLS / ACLS skills workshops (hospital-recognized)'
      ],
      practicalExperienceAndTraining: [
        'Supervised hospital ward, OT, maternity, ICU, and community health clinical postings throughout the degree',
        'Structured clinical logbooks signed by nursing tutors and ward supervisors'
      ],
      countryAndLevelNotes: {
        intermediate: 'Focus on Class 12 Biology (PCB) and explore INC-approved B.Sc. Nursing entrance pathways.',
        undergraduate: 'Master vital trends, aseptic technique, SBAR handovers, and nursing care plans during ward postings.',
        graduate: 'Target RNRM registration, ICU/ward induction, or M.Sc. Nursing / NORCET preparation.'
      },
      regulatoryVerificationNote: 'Verify college recognition with the Indian Nursing Council (INC) and State Nursing Councils (or local nursing regulator outside India).',
      nonQualificationWarning: 'Educational roadmaps on PathFinder AI build foundational conceptual understanding only and do NOT authorize clinical nursing care without an accredited Nursing qualification and RNRM registration.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Clinical Assessment, Vitals & Aseptic Foundations',
        subtitle: 'Read vital signs accurately and protect patients from hospital infections',
        summary: 'Build calm observational accuracy and strict hand-hygiene/aseptic habits.',
        educationAdaptation: {
          intermediate: 'Learn normal adult vital ranges and basic human physiology.',
          undergraduate: 'Connect vital trends (fever + tachycardia) to early deterioration alerts.',
          graduate: 'Audit aseptic compliance and rapid head-to-toe assessment timing.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Nursing Care Plans, Medication Safety & SBAR Handover',
        subtitle: 'Deliver safe therapies and structured team communication',
        summary: 'Apply the nursing process (ADPIE) and concise SBAR communication.',
        educationAdaptation: {
          intermediate: 'Understand why shift handovers require clarity, not memory.',
          undergraduate: 'Write concise ADPIE nursing care plans and practice SBAR drills.',
          graduate: 'Lead error-free medication verification and family discharge teaching.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'rn-n1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Clinical Assessment, Vitals & Aseptic Foundations',
        orderInStage: 1,
        title: 'Vital Sign Trends, Early Warning & Infection Control',
        level: 'Foundation',
        estimatedDuration: '3 Weeks',
        aboutSkill: 'Recognizing shifts in pulse, blood pressure, SpO2, respiratory rate, and temperature—combined with WHO 5 Moments of Hand Hygiene—prevents clinical emergencies and infections.',
        whyItMatters: 'Nurses spend the most continuous time with patients and spot early warning signs first.',
        whereUsedInRealWork: 'General wards, ICU, emergency triage, and post-op recovery.',
        whatToLearn: ['Normal vs warning ranges across vital signs', 'WHO 5 Moments of Hand Hygiene & sterile vs clean technique', 'Accurate intake/output and pain-scale charting'],
        learningGuidance: [
          {
            heading: 'Look at Trends, Not Single Numbers',
            explanation: 'A blood pressure dropping gradually over 3 hours while pulse rises is an early alert even before crossing a fixed alarm line.',
            keyConcepts: ['Vital trends', 'SpO2 & respiratory rate', 'WHO Hand Hygiene']
          }
        ],
        freeResources: [
          { title: 'WHO Hand Hygiene & Infection Prevention Guides', provider: 'WHO', url: 'https://www.who.int/teams/integrated-health-services/infection-prevention-control', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'Early Warning Case Chart Exercise',
          steps: ['Plot 4 time-stamped vital sign readings from a mock post-op case.', 'Identify the earliest warning trend and draft when to escalate to the duty doctor.'],
          outcome: 'Annotated vital chart showing clinical escalation reasoning.'
        },
        handsOnProjectId: 'rn-p1',
        jobDescriptionRelevance: 'Core expectation in all hospital Staff Nurse evaluations.',
        prerequisiteIds: [],
        nextRecommendedIds: ['rn-n2']
      }),
      buildSkillNode({
        id: 'rn-n2',
        stageNumber: 2,
        stageTitle: 'Stage 2: Nursing Care Plans, Medication Safety & SBAR Handover',
        orderInStage: 1,
        title: 'ADPIE Nursing Care Plans, 5-Rights Safety & SBAR Handovers',
        level: 'Intermediate',
        estimatedDuration: '3 Weeks',
        aboutSkill: 'Structured nursing workflows—ADPIE care planning, 5-Rights therapy verification, and SBAR handovers—keep busy shifts safe and coordinated.',
        whyItMatters: 'Most clinical communication breakdowns happen during shift changes or rushed verbal updates.',
        whereUsedInRealWork: 'Every hospital shift handover and multidisciplinary ward round.',
        whatToLearn: ['ADPIE framework (Assess, Diagnose, Plan, Implement, Evaluate)', 'SBAR (Situation, Background, Assessment, Recommendation)', '5-Rights medication safety & documentation integrity'],
        learningGuidance: [
          {
            heading: 'Concise SBAR Escalation',
            explanation: 'State who the patient is, what changed right now, vital context, and what specific review you need in under 45 seconds.',
            keyConcepts: ['ADPIE', 'SBAR handover', 'Documentation clarity']
          }
        ],
        freeResources: [
          { title: 'OpenStax Nursing & Clinical Foundations', provider: 'OpenStax', url: 'https://openstax.org/subjects/nursing', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'Write 2 Structured SBAR Shift Handovers',
          steps: ['Convert a cluttered paragraph of ward notes into crisp S, B, A, R bullet lines.', 'Draft 3 plain-language discharge care reminders for a family caregiver.'],
          outcome: 'Clear, audit-ready SBAR handover and patient discharge sheet.'
        },
        handsOnProjectId: 'rn-p1',
        jobDescriptionRelevance: 'Directly evaluated in clinical OSCEs and hospital interviews.',
        prerequisiteIds: ['rn-n1'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Vital Monitoring & Triage', 'Infection Control & Asepsis', 'Medication Safety Protocols', 'SBAR Clinical Handover'],
      technicalSkills: ['Nursing Care Plans (ADPIE)', 'Vital & Fluid Charting', 'Aseptic Wound Care', 'Emergency Escalation'],
      softSkills: ['Calm empathy under pressure', 'Crisp team communication with physicians & families'],
      softwareAndTools: ['Structured Clinical Charting (SOAP / SBAR Templates)', 'WHO Infection Control Protocols', 'Ward Electronic Medical Records'],
      commonResponsibilities: ['Monitor ward/ICU patients continuously', 'Execute prescribed care safely', 'Educate patients & families before discharge'],
      typicalWorkTasks: ['Spot early post-op vital drift and give a 45-second SBAR brief', 'Complete sterile dressing change and document healing progress'],
      qualificationsNeeded: ['INC-approved B.Sc. Nursing / GNM + State Nursing Council RNRM Registration'],
      waysToDemonstrateCompetency: ['Signed clinical rotation logbooks, SBAR case reflections, and OSCE practice checklists'],
      honestyNote: 'Nursing practice requires formal accredited clinical education and RNRM licensing.'
    },
    practicalProjects: [
      {
        id: 'rn-p1',
        title: 'Post-Op Ward Care & SBAR Handover Portfolio',
        level: 'Beginner',
        purpose: 'Demonstrate structured vital-trend analysis, infection prevention, and SBAR clarity.',
        skillsRequired: ['Vital Trends', 'ADPIE Care Plan', 'SBAR'],
        instructions: 'Prepare a complete mock nursing care plan and shift handover brief for a recovering surgical patient.',
        stepsToComplete: ['Plot 6-hour vital trends', 'Write ADPIE interventions & infection precautions', 'Summarize shift status in SBAR format'],
        toolsRequired: ['SOAP / SBAR Templates', 'WHO Hand Hygiene Guide'],
        whatYouWillLearn: ['Clinical prioritization', 'Clear handover structure'],
        whatYouCanDemonstrate: 'Structured nursing case reasoning.'
      }
    ]
  },

  {
    id: 'physiotherapist',
    categoryId: 'medical',
    categoryLabel: 'Healthcare & Medicine',
    title: 'Physiotherapist',
    tagline: 'Restore patient mobility, reduce pain, and guide evidence-based physical rehabilitation through movement science.',
    educationSystemNote: 'Requires a recognized Bachelor of Physiotherapy (BPT, 4.5 years incl. internship) and applicable national/state allied-health council registration.',
    about: {
      whatIsIt: 'Physiotherapy applies biomechanics, musculoskeletal/neurological assessment, manual techniques, and progressive therapeutic exercise to help patients recover movement and independence.',
      whatProfessionalsDo: 'Physiotherapists evaluate joint range of motion, muscle strength, gait, and pain triggers, design staged rehabilitation programs, coach patients safely, and measure functional recovery.',
      dailyResponsibilities: [
        'Conduct musculoskeletal or neuro-rehab assessments (ROM, strength grading, posture/gait)',
        'Design progressive, pain-calibrated exercise protocols and teach correct form',
        'Track objective functional milestones across post-surgical, sports, or stroke recovery'
      ],
      whereTheyWork: ['Hospital Rehab & Orthopedic Departments', 'Sports Medicine & Athletic Clinics', 'Neuro-Rehab & Pediatric Centers', 'Independent Physiotherapy Clinics'],
      relevantIndustries: ['Rehabilitation & Orthopedics', 'Sports Healthcare', 'Geriatric & Neuro Care'],
      careerOpportunities: ['Clinical Physiotherapist', 'Sports Physiotherapist', 'Neuro-Rehabilitation Specialist', 'Cardiopulmonary Rehab Therapist'],
      educationalQualifications: ['BPT (Bachelor of Physiotherapy, 4.5 yrs with 6-month clinical internship); MPT optional for specialization'],
      thingsToUnderstandBeforeChoosing: [
        'Hands-on anatomical clarity and patient coaching matter more than passive machines.',
        'Patients recover only when exercises are progressed gradually and explained clearly enough to follow at home.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'Accredited BPT (4.5 years including 6-month supervised internship) after Class 12 (PCB), registered under applicable State/National Allied Health & Physiotherapy Council rules (NCAHP in India).'
      ],
      recommendedStudy: [
        'Human Anatomy & Kinesiology, Exercise Therapy, Electrotherapy, Orthopedic/Neurological/Cardiopulmonary Rehabilitation'
      ],
      optionalCertificatesAndSpecializations: [
        'MPT (Orthopedics, Sports, Neurology, Cardiopulmonary)',
        'Evidence-based manual therapy and return-to-sport screening workshops'
      ],
      practicalExperienceAndTraining: [
        '6-month supervised hospital rotational internship across ortho, neuro, ICU chest physio, and outpatient clinics'
      ],
      countryAndLevelNotes: {
        intermediate: 'Focus on Class 12 Biology & Physics mechanics (levers, torque, joint motion).',
        undergraduate: 'Practice goniometry, manual muscle testing (MMT), and progressive home-exercise coaching.',
        graduate: 'Register under statutory allied-health guidelines and build outcome-tracked rehab case logs.'
      },
      regulatoryVerificationNote: 'Verify BPT institution approval and registration guidelines under India’s National Commission for Allied and Healthcare Professions (NCAHP) or your country’s physiotherapy board.',
      nonQualificationWarning: 'PathFinder AI study maps do NOT qualify anyone to assess or treat patients clinically without an accredited BPT degree and official registration.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Functional Anatomy, Biomechanics & Movement Assessment',
        subtitle: 'Measure joint range, muscle strength, and movement compensation clearly',
        summary: 'Connect joint mechanics to everyday patient movements like walking, reaching, and climbing stairs.',
        educationAdaptation: {
          intermediate: 'Learn major joints, muscle groups, and lever mechanics.',
          undergraduate: 'Practice goniometry and Manual Muscle Testing (0–5 Oxford scale).',
          graduate: 'Identify subtle gait compensations and red-flag referral signs.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Progressive Therapeutic Exercise & Patient Adherence',
        subtitle: 'Design staged rehab plans from acute protection to functional return',
        summary: 'Balance load progression, pain limits, and clear home-program coaching.',
        educationAdaptation: {
          intermediate: 'Understand why gradual loading heals tissues better than permanent rest.',
          undergraduate: 'Build 4-week staged exercise progressions for common ortho cases.',
          graduate: 'Track measurable functional scores (e.g., pain VAS, ROM degrees, walk distance).'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'pt-n1',
        stageNumber: 1,
        stageTitle: 'Stage 1: Functional Anatomy, Biomechanics & Movement Assessment',
        orderInStage: 1,
        title: 'Joint Kinesiology, Goniometry & Strength Testing (MMT)',
        level: 'Foundation',
        estimatedDuration: '3 Weeks',
        aboutSkill: 'Objective measurement using goniometry (joint angle) and Manual Muscle Testing establishes exact baselines before starting rehab.',
        whyItMatters: 'Without baseline numbers, neither therapist nor patient can tell whether treatment is genuinely working.',
        whereUsedInRealWork: 'Orthopedic clinics, post-ACL/knee replacement rehab, and shoulder injury assessments.',
        whatToLearn: ['Planes of motion and normal joint ROM norms', '0–5 Oxford Manual Muscle Testing scale', 'Screening red-flag symptoms requiring physician review'],
        learningGuidance: [
          {
            heading: 'Measure Function, Not Just Pain',
            explanation: 'Pair pain scores with objective metrics—such as knee flexion degrees or pain-free sit-to-stand repetitions.',
            keyConcepts: ['Goniometry', 'Oxford MMT 0–5', 'Red-flag screening']
          }
        ],
        freeResources: [
          { title: 'Physiopedia Open Evidence Library', provider: 'Physiopedia', url: 'https://www.physio-pedia.com/home/', resourceType: 'Official Docs' }
        ],
        practicalActivity: {
          title: 'Functional Knee Assessment Chart',
          steps: ['Document normal flexion/extension ROM and key stabilizing muscles of the knee.', 'List 3 red-flag signs that require immediate medical referral.'],
          outcome: 'Structured orthopedic baseline assessment template.'
        },
        handsOnProjectId: 'pt-p1',
        jobDescriptionRelevance: 'Core daily clinical skill in outpatient and hospital physiotherapy.',
        prerequisiteIds: [],
        nextRecommendedIds: ['pt-n2']
      }),
      buildSkillNode({
        id: 'pt-n2',
        stageNumber: 2,
        stageTitle: 'Stage 2: Progressive Therapeutic Exercise & Patient Adherence',
        orderInStage: 1,
        title: 'Staged Exercise Progression & Patient Home Program Design',
        level: 'Intermediate',
        estimatedDuration: '3 Weeks',
        aboutSkill: 'Effective rehabilitation progresses thoughtfully from pain-free mobility and isometric control to functional strength and return-to-activity.',
        whyItMatters: 'Clear home exercises tailored to a patient’s daily routine drive 80% of long-term recovery.',
        whereUsedInRealWork: 'Every outpatient rehab clinic and post-op physiotherapy follow-up.',
        whatToLearn: ['Isometric -> isotonic -> functional loading stages', 'Adapting exercise volume based on 24-hour pain response', 'Visual + plain-language home exercise sheets'],
        learningGuidance: [
          {
            heading: 'Dosage Matters in Exercise Too',
            explanation: 'Write sets, reps, tempo, and pain-stop rules just as precisely as a medication prescription.',
            keyConcepts: ['Progressive overload', '24-hr flare check', 'Home adherence']
          }
        ],
        freeResources: [
          { title: 'Physiopedia Therapeutic Exercise Principles', provider: 'Physiopedia', url: 'https://www.physio-pedia.com/Therapeutic_Exercise', resourceType: 'Guide' }
        ],
        practicalActivity: {
          title: '3-Phase Ankle Sprain Rehab Study Plan',
          steps: ['Outline Phase 1 (protection/mobility), Phase 2 (strength/balance), and Phase 3 (return to stairs/jog).', 'Include clear exit criteria between phases.'],
          outcome: 'Evidence-aligned 3-phase progressive rehab plan.'
        },
        handsOnProjectId: 'pt-p1',
        jobDescriptionRelevance: 'Tested in clinical case discussions and sports/ortho interviews.',
        prerequisiteIds: ['pt-n1'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Musculoskeletal & Neuro Assessment', 'Goniometry & MMT', 'Progressive Exercise Prescription', 'Patient Education'],
      technicalSkills: ['Kinesiology', 'Functional Outcome Tracking', 'Post-op Rehab Protocols'],
      softSkills: ['Clear physical cueing & motivational coaching', 'Patience during gradual recovery'],
      softwareAndTools: ['Goniometer & Functional Mobility Assessment Sheets', 'Physiopedia Evidence Guides'],
      commonResponsibilities: ['Assess movement impairments', 'Deliver progressive rehab sessions', 'Track functional outcomes'],
      typicalWorkTasks: ['Measure post-op shoulder ROM and update home exercises', 'Guide post-stroke balance training safely'],
      qualificationsNeeded: ['Recognized BPT degree + internship & statutory council registration'],
      waysToDemonstrateCompetency: ['Documented clinical case-study logs tracking ROM/function improvements'],
      honestyNote: 'Clinical physiotherapy requires formal accredited BPT education and registration.'
    },
    practicalProjects: [
      {
        id: 'pt-p1',
        title: 'Staged Orthopedic Rehabilitation Case Study',
        level: 'Beginner',
        purpose: 'Connect anatomical biomechanics with measurable recovery milestones.',
        skillsRequired: ['Biomechanics', 'Goniometry norms', 'Exercise Progression'],
        instructions: 'Design an educational 3-phase rehabilitation map for a common joint recovery case.',
        stepsToComplete: ['Define baseline ROM & MMT checks', 'Map progressive exercises across 3 phases', 'Add clear patient-friendly home cues'],
        toolsRequired: ['Goniometer & Functional Mobility Assessment Sheets'],
        whatYouWillLearn: ['Structured clinical reasoning', 'Safe progression criteria'],
        whatYouCanDemonstrate: 'Evidence-based physiotherapy study portfolio.'
      }
    ]
  }
];

export function buildUnifiedDoctorPathway(medicalCareers: CareerPathwayDefinition[]): CareerPathwayDefinition {
  const baseGeneral = medicalCareers.find((c) => c.id === 'general-medicine') || medicalCareers[0];

  const specializations: CareerSpecializationOption[] = medicalCareers.map((specCareer) => {
    const clinicalNode = specCareer.nodes.find((n) => n.id.endsWith('-n3'));
    const specialtyNode = specCareer.nodes.find((n) => n.id.endsWith('-n4'));

    return {
      id: specCareer.id,
      title: specCareer.title,
      summary: specCareer.tagline,
      focusAreas: specCareer.about.dailyResponsibilities.slice(0, 3),
      additionalResponsibilities: specCareer.about.dailyResponsibilities,
      studyFocus: {
        requiredQualifications: specCareer.jobRequirements.qualificationsNeeded,
        recommendedStudy: specCareer.about.educationalQualifications,
        practicalExperienceAndTraining: [
          'Mandatory 1-year CRMI internship after MBBS',
          `Postgraduate residency training aligned to ${specCareer.title}`
        ],
        regulatoryNote: specCareer.educationSystemNote
      },
      nodeOverrides: [
        ...(clinicalNode
          ? [
              {
                nodeId: baseGeneral.nodes[2]?.id || 'general-medicine-n3',
                title: clinicalNode.title,
                aboutSkill: clinicalNode.aboutSkill,
                whyItMatters: clinicalNode.whyItMatters,
                whatToLearn: clinicalNode.whatToLearn,
                practicalActivity: clinicalNode.practicalActivity,
                expectedResultProof: clinicalNode.practicalActivity.outcome
              }
            ]
          : []),
        ...(specialtyNode
          ? [
              {
                nodeId: baseGeneral.nodes[3]?.id || 'general-medicine-n4',
                title: specialtyNode.title,
                aboutSkill: specialtyNode.aboutSkill,
                whyItMatters: specialtyNode.whyItMatters,
                whatToLearn: specialtyNode.whatToLearn,
                practicalActivity: specialtyNode.practicalActivity,
                expectedResultProof: specialtyNode.practicalActivity.outcome
              }
            ]
          : [])
      ]
    };
  });

  return {
    ...baseGeneral,
    id: 'doctor',
    categoryId: 'medical',
    categoryLabel: 'Healthcare & Medicine',
    title: 'Doctor (MBBS & Medical Specialties)',
    tagline:
      'Explore the authentic pathway from 10+2 (PCB) & NEET-UG through MBBS, CRMI internship, and 21 MD/MS/DM/MCh medical specialties.',
    specializations,
    about: {
      ...baseGeneral.about,
      whatIsIt:
        'Becoming a licensed Physician or Surgeon requires accredited medical university education (MBBS), supervised hospital internship (CRMI), statutory registration, and optional postgraduate residency (MD/MS/DM/MCh) in specialties such as General Medicine, Pediatrics, Cardiology, Surgery, Dermatology, Neurology, or Psychiatry.',
      thingsToUnderstandBeforeChoosing: [
        'Medical training is long and demanding: 5.5 years for MBBS (with 1-year CRMI), plus 3 years for MD/MS residency, plus 3 years for DM/MCh super-specialization where required.',
        'Important: No online roadmap or skills checklist grants clinical authority—only accredited medical degrees and official medical council registration qualify someone to practice.'
      ]
    }
  };
}
