import { IndustryProject } from '../../types';
import { createProject, VERIFIED_TOOLS } from './projectTypesAndMeta';
import {
  FIRST_APP_BEGINNER_WORKFLOW,
  PYTHON_BEGINNER_WORKFLOW,
  VIBE_CODING_WORKFLOW
} from './specializationWorkflows';

export const IT_AND_ENGINEERING_PROJECTS: IndustryProject[] = [
  // ===========================================================================
  // STREAM 1: IT & COMPUTER SCIENCE — Software & Web Development (7 projects)
  // ===========================================================================
  createProject({
    id: 'it_sw_1',
    title: 'Accessible Campus Club & Event Directory Web App',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Working Software Application',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Students often miss campus workshops and club meetings because announcements are scattered across chat groups. Build a fast, keyboard-accessible single-page directory that filters events by category, date, and location.',
    fieldRelevance:
      'Teaches clean HTML semantics, responsive CSS layout, client-side filtering, and WCAG keyboard accessibility—core skills expected in entry-level frontend and BCA/B.Sc CS portfolios.',
    learningOutcomes: [
      'Structure semantic HTML landmarks and accessible form controls.',
      'Implement multi-criteria search and category filtering in JavaScript/TypeScript.',
      'Persist student bookmarks locally without requiring a paid backend server.'
    ],
    prerequisites: ['Basic HTML & CSS layout', 'Introductory JavaScript arrays and DOM events'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Create a local JSON file (`events.json`) containing 12–15 fictional campus workshops, sports meets, and coding clubs with title, date, category, venue, and short summary. Do not include real student emails or phone numbers.',
    safetyAndEthicsNote:
      'Keep sample event data fictional and avoid scraping private student portals or storing personal contact details. Write and test every UI component yourself rather than pasting unreviewed code.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Wireframe Mobile & Desktop Layout',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Sketch the search bar, category filter chips, event card grid, and bookmark drawer for 375px mobile and 1280px desktop screens.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Prepare Fictional JSON Dataset',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Author an `events.json` file with 15 diverse sample events and validate JSON syntax cleanly.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Filterable UI & Bookmarks',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Implement search input, category filter, empty-state message, and `localStorage` saved-events toggle using semantic buttons.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Run Keyboard & Contrast Audit',
        toolUsed: 'Browser DevTools + Architecture Flowchart (Diagrams.net)',
        instruction: 'Verify full Tab-key navigation, focus outlines, mobile responsiveness, and document the component flow in Diagrams.net.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Wireframe & Sample Dataset', tasksSummary: 'Finalize mobile-first wireframe and 15-item fictional JSON catalog.' },
      { timeframe: 'Week 2', milestoneTitle: 'Interactive Filtering & Storage', tasksSummary: 'Implement search, category filters, and bookmark persistence.' },
      { timeframe: 'Week 3', milestoneTitle: 'Accessibility & README Polish', tasksSummary: 'Test keyboard navigation, fix responsive edge cases, and write README.' }
    ],
    deliverables: [
      'Source code repository with clean component structure and `events.json`',
      'Architecture/component diagram PNG exported from Diagrams.net',
      'Technical README with screenshots and keyboard accessibility checklist'
    ],
    evaluationChecklist: [
      { id: 'it_sw_1_c1', criterion: 'Multi-Filter Accuracy', weightLabel: '30%', checkDetail: 'Search text and category filters combine accurately without stale UI counts.' },
      { id: 'it_sw_1_c2', criterion: 'Mobile & Desktop Responsiveness', weightLabel: '25%', checkDetail: 'Zero horizontal overflow at 375px width and clean multi-column grid on desktop.' },
      { id: 'it_sw_1_c3', criterion: 'Accessibility Basics', weightLabel: '25%', checkDetail: 'All filters and bookmarks work via Tab/Enter keys with visible focus rings.' },
      { id: 'it_sw_1_c4', criterion: 'Code Clarity & Documentation', weightLabel: '20%', checkDetail: 'Clear README explaining setup, data format, and verification steps.' }
    ],
    presentationAndPortfolioGuidance: [
      'Record a 60-second screen demo showing filtering by category and saving a bookmark across page reload.',
      'Highlight accessibility testing (keyboard navigation + contrast check) in your resume bullet points.'
    ],
    advancedExtension:
      'Add an `.ics` calendar-file export generator in pure JavaScript so students can download any event into their calendar app offline.',
    reportApplicable: false,
    reportNonApplicableReason:
      'As an applied web software build, technical README documentation, UI wireframes, and a browser verification checklist are more useful than a formal academic thesis report.',
    skillsPracticed: ['Semantic HTML/CSS', 'Client-Side State Filtering', 'WCAG Keyboard Navigation', 'LocalStorage Persistence'],
    techStack: ['HTML / CSS / JavaScript or React', 'VS Code', 'Figma', 'Local JSON'],
    expectedOutput: 'A responsive, keyboard-accessible Campus Event Directory web app with persistent saved bookmarks.',
    aiIntegrationNote: 'Use AI to explain ARIA attributes or debug CSS flex/grid alignment—verify every line manually in the browser.'
  }),

  createProject({
    id: 'it_sw_2',
    title: 'RESTful Task & Bug Tracker API with Automated Test Suite',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Working Software Application & Test Suite',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Small student project teams lose track of assigned bugs and status changes. Design and build a REST API with validation, SQLite persistence, role checks, and automated integration tests.',
    fieldRelevance:
      'Demonstrates backend engineering fundamentals—HTTP status codes, input validation, relational persistence, and automated testing—essential for SDE internships.',
    learningOutcomes: [
      'Design clean REST endpoints (`GET`, `POST`, `PATCH`, `DELETE`) with consistent error payloads.',
      'Validate user input and prevent SQL injection with parameterized queries.',
      'Write automated unit and endpoint integration tests covering edge cases.'
    ],
    prerequisites: ['Programming fundamentals (Python or JavaScript/Node.js)', 'Basic SQL table concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.sqlite,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Seed the SQLite database with 10 fictional bug tickets across statuses (`open`, `in_progress`, `resolved`) and simulated developer IDs. Never use real passwords or production credentials.',
    safetyAndEthicsNote:
      'Store only hashed sample tokens/passwords if simulating login, validate every request body, and keep all test data synthetic.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design API Contract & Schema',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Diagram the `users` and `tickets` tables and write an endpoint table listing request/response JSON shapes and status codes.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Parameterized Storage Layer',
        toolUsed: 'SQLite / DB Browser for SQLite',
        instruction: 'Create migration SQL for `tickets` with constraints (`status`, `priority`) and test CRUD operations using parameterized queries.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build API Endpoints & Validation',
        toolUsed: 'Visual Studio Code (VS Code) + Python 3',
        instruction: 'Implement FastAPI/Flask (or Express) routes with strict payload validation and clear 400/404/201 responses.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write & Run Automated Tests',
        toolUsed: 'Python 3 (`pytest`) / VS Code Terminal',
        instruction: 'Write at least 8 automated tests covering ticket creation, invalid priority rejection, status filtering, and missing ID handling.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'API Spec & DB Schema', tasksSummary: 'Finalize ERD, route contract, and SQLite schema.' },
      { timeframe: 'Week 2', milestoneTitle: 'Core CRUD & Validation', tasksSummary: 'Implement endpoints, status filters, and input validation.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Automated Tests & Docs', tasksSummary: 'Add `pytest`/integration tests and complete API setup README.' }
    ],
    deliverables: [
      'Backend codebase with modular routes and database layer',
      'Passing automated test suite output (`pytest` or `vitest` log)',
      'API endpoint documentation with sample `curl` requests'
    ],
    evaluationChecklist: [
      { id: 'it_sw_2_c1', criterion: 'REST & HTTP Semantics', weightLabel: '25%', checkDetail: 'Correct HTTP methods and status codes (201, 400, 404) across all routes.' },
      { id: 'it_sw_2_c2', criterion: 'Query Safety & Validation', weightLabel: '25%', checkDetail: 'All SQL queries are parameterized and invalid payloads return clear error messages.' },
      { id: 'it_sw_2_c3', criterion: 'Automated Test Coverage', weightLabel: '30%', checkDetail: 'Tests verify both happy paths and failure cases deterministically.' },
      { id: 'it_sw_2_c4', criterion: 'Reproducible Setup', weightLabel: '20%', checkDetail: 'Another student can clone, install dependencies, seed DB, and run tests in 3 commands.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your automated test suite running live and explain one bug caught by writing edge-case tests.',
      'Include the ERD diagram and example `curl` request/response snippets in your repository README.'
    ],
    advancedExtension:
      'Add optimistic concurrency checking (`version` column) or cursor-based pagination for ticket history.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Software backend projects are evaluated through API contracts, automated test logs, and clean repository documentation rather than a prose academic report.',
    skillsPracticed: ['REST API Design', 'Parameterized SQL', 'Automated Testing', 'Input Validation'],
    techStack: ['Python (FastAPI/Flask) or Node/Express', 'SQLite', 'VS Code', 'pytest'],
    expectedOutput: 'A tested RESTful issue-tracker API backed by SQLite with complete endpoint documentation.',
    aiIntegrationNote: 'Use AI to review edge-case test ideas, then write and verify each test assertion independently.'
  }),

  createProject({
    id: 'it_sw_3',
    title: 'Offline-First Markdown Study Notes & Flashcard PWA',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Working Software Application',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Students commuting with unstable internet cannot review digital flashcards reliably. Build an offline-capable Progressive Web App (PWA) for organizing study decks and practicing spaced recall.',
    fieldRelevance:
      'Combines frontend state architecture, browser storage (IndexedDB/Cache), and offline UX—valuable for product-focused software development portfolios.',
    learningOutcomes: [
      'Build an installable web manifest and service worker caching shell.',
      'Implement a simple spaced-repetition interval counter (`Again`, `Good`, `Easy`).',
      'Import and export study decks safely as JSON files.'
    ],
    prerequisites: ['JavaScript/TypeScript fundamentals', 'Basic browser DOM & async storage concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Create 2 sample study decks (e.g., 10 Computer Networks flashcards and 10 SQL basics flashcards) stored in JSON. All student notes remain strictly local in the browser.',
    safetyAndEthicsNote:
      'Sanitize or escape rendered note text via safe framework bindings instead of raw HTML injection (`dangerouslySetInnerHTML`) to prevent XSS.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design Card Review Flow',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Design the Deck List, Card Flip Review screen, and JSON Export modal.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Deck CRUD & Recall Queue',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Build card creation, edit, delete, and confidence rating logic that schedules next review timestamps.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Add Offline Caching & Manifest',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Configure `manifest.json` and a static-asset service worker, then test offline mode in Browser DevTools Network tab.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Architecture & Backup Flow',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Draw the offline state-sync and JSON export/import sequence diagram.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'UI & Data Model', tasksSummary: 'Design screens and deck/card TypeScript model.' },
      { timeframe: 'Week 2', milestoneTitle: 'Flashcard Engine', tasksSummary: 'Implement review session, rating intervals, and JSON export.' },
      { timeframe: 'Week 3', milestoneTitle: 'Offline Testing & Polish', tasksSummary: 'Verify offline DevTools mode and finalize documentation.' }
    ],
    deliverables: [
      'Installable PWA web app source code',
      'Sample 20-card JSON study deck',
      'Offline verification screenshot (DevTools Offline mode active)'
    ],
    evaluationChecklist: [
      { id: 'it_sw_3_c1', criterion: 'Offline Reliability', weightLabel: '30%', checkDetail: 'App loads and reviews saved cards with browser network set to Offline.' },
      { id: 'it_sw_3_c2', criterion: 'Safe Rendering', weightLabel: '25%', checkDetail: 'User text is safely escaped—no raw HTML injection vulnerabilities.' },
      { id: 'it_sw_3_c3', criterion: 'JSON Import/Export', weightLabel: '25%', checkDetail: 'Exported decks re-import cleanly with malformed-file error handling.' },
      { id: 'it_sw_3_c4', criterion: 'Mobile Usability', weightLabel: '20%', checkDetail: 'Large touch targets for card flip and rating buttons on phone viewports.' }
    ],
    presentationAndPortfolioGuidance: [
      'Demonstrate switching DevTools to Offline and completing a 5-card review session smoothly.',
      'Explain why safe text escaping matters even in offline-first apps.'
    ],
    advancedExtension:
      'Replace `localStorage` with `IndexedDB` so large decks and study streak history handle thousands of cards cleanly.',
    reportApplicable: false,
    reportNonApplicableReason:
      'This frontend software project uses technical documentation, offline test screenshots, and UI flow diagrams instead of a traditional academic report.',
    skillsPracticed: ['PWA & Service Workers', 'Safe DOM Rendering', 'Spaced Recall Logic', 'JSON Data Portability'],
    techStack: ['React / TypeScript', 'Service Worker API', 'VS Code', 'Figma'],
    expectedOutput: 'An offline-capable flashcard web app with spaced review scheduling and JSON backup.',
    aiIntegrationNote: 'Use AI to understand service-worker cache strategies, then test cache invalidation yourself in DevTools.'
  }),

  createProject({
    id: 'it_sw_4',
    title: 'Multi-Tenant Academic Portal Architecture & Load-Tested Service Design',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'System Design & Working Prototype',
    estimatedDuration: '4–6 Weeks',
    problemStatement:
      'When multiple colleges share one SaaS portal, peak exam-result traffic causes slow queries and risks cross-tenant data leaks. Architect and prototype a tenant-isolated API service with automated load benchmarking.',
    fieldRelevance:
      'Prepares MCA, M.Tech, and senior CS graduates for system design interviews and backend architecture roles.',
    learningOutcomes: [
      'Compare tenant-isolation strategies (shared table with `tenant_id` vs. schema-per-tenant).',
      'Enforce strict server-side tenant authorization middleware.',
      'Benchmark p95 latency under simulated concurrent reads and writes.'
    ],
    prerequisites: ['REST API experience', 'Relational database indexing knowledge', 'Git & terminal usage'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.postgresql,
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Generate a synthetic dataset of 5 fictional colleges and 5,000 fictional course enrollment rows using a Python seed script. Never use real student IDs or institutional records.',
    safetyAndEthicsNote:
      'Include automated tests specifically verifying that Tenant A tokens cannot read or mutate Tenant B records.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draft Architecture Decision Record (ADR)',
        toolUsed: 'Diagrams.net (draw.io) + VS Code',
        instruction: 'Document the trade-offs between shared-schema isolation and separate databases, then draw the request lifecycle diagram.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Tenant-Scoped Schema & Indexes',
        toolUsed: 'PostgreSQL',
        instruction: 'Create composite indexes `(tenant_id, created_at)` and inspect `EXPLAIN ANALYZE` plans on realistic filter queries.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Prototype API & Cross-Tenant Security Tests',
        toolUsed: 'Visual Studio Code (VS Code) + Python 3',
        instruction: 'Implement middleware extracting tenant context and write automated negative security tests confirming cross-tenant isolation.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Run Local Concurrent Load Script',
        toolUsed: 'Python 3 (`asyncio` / `urllib`)',
        instruction: 'Measure throughput and p50/p95 latency before and after adding composite indexes, recording results in a benchmark table.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'ADR & System Diagram', tasksSummary: 'Complete architecture trade-off memo and ERD.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Prototype & Isolation Tests', tasksSummary: 'Implement tenant middleware, seed script, and isolation tests.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Benchmark & Report', tasksSummary: 'Run before/after index benchmarks and document bottlenecks.' }
    ],
    deliverables: [
      'Architecture Decision Record (ADR) & C4-style system diagram',
      'Tenant-isolated backend prototype + security test suite',
      'Latency benchmark comparison report (before vs. after indexing)'
    ],
    evaluationChecklist: [
      { id: 'it_sw_4_c1', criterion: 'Tenant Data Isolation', weightLabel: '35%', checkDetail: 'Automated tests prove zero cross-tenant leakage across read and write paths.' },
      { id: 'it_sw_4_c2', criterion: 'Indexing Evidence', weightLabel: '25%', checkDetail: 'Includes `EXPLAIN ANALYZE` comparison showing measurable query speedup.' },
      { id: 'it_sw_4_c3', criterion: 'Load Benchmark Rigor', weightLabel: '20%', checkDetail: 'Reports p50/p95 latency and failure rate honestly on simulated workload.' },
      { id: 'it_sw_4_c4', criterion: 'Architectural Trade-Offs', weightLabel: '20%', checkDetail: 'ADR explains scalability limits and next scaling bottlenecks clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk interviewers through your `EXPLAIN ANALYZE` before/after comparison—concrete numbers stand out immediately.',
      'Emphasize how negative security tests protect multi-tenant data.'
    ],
    advancedExtension:
      'Introduce PostgreSQL Row-Level Security (RLS) policies as a defense-in-depth database layer.',
    reportApplicable: true,
    skillsPracticed: ['Multi-Tenant System Design', 'PostgreSQL Indexing', 'Security Testing', 'Latency Benchmarking'],
    techStack: ['PostgreSQL', 'Python / Node.js', 'Diagrams.net', 'VS Code'],
    expectedOutput: 'A documented multi-tenant backend prototype with proven cross-tenant tests and latency benchmarks.',
    aiIntegrationNote: 'Use AI to brainstorm failure modes, then verify every SQL plan and security assertion locally.'
  }),

  createProject({
    id: 'it_sw_5',
    title: 'First Application Build: Personal Study Planner & Task Tracker (No-Coding Beginner Path)',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Guided First Application (No Prior Coding)',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'A structured first-ever software build designed for BCA, B.Sc. CS/IT, B.Tech Year 1, or non-CS degree students who have never built an application before. You move methodically from understanding the user problem to planning screens, picking a simple stack, building a tiny MVP, reading how the code works, testing edge cases, and demonstrating live.',
    problemStatement:
      'First-year college students juggle assignment deadlines, lab submissions, and exam prep across scattered sticky notes and chat messages, causing missed deadlines. Build a clean, distraction-free Personal Study Planner web app where a student can add tasks with due dates, filter by subject, mark items complete, and keep tasks saved across browser reloads.',
    fieldRelevance:
      'Employers and professors value graduates who can take an ambiguous user need from a 1-page specification through working MVP, systematic testing, and honest documentation—skills often skipped when beginners copy tutorials blindly.',
    targetUsers: [
      'First-year Degree or Diploma students managing weekly coursework and lab deadlines',
      'Non-CS degree learners building their first portfolio software artifact'
    ],
    objectives: [
      'Author a complete 1-page Project Brief defining features, boundaries, and user flow before writing code',
      'Design and validate a simple 3-screen wireframe (Today View, Add Task Form, Completed Archive)',
      'Build a working MVP with add, toggle-complete, subject filter, delete, and local browser persistence',
      'Explain every function and state transition in plain English and verify all 8 manual test cases'
    ],
    requirements: [
      'A free browser + VS Code (or Google AI Studio / local HTML-CSS-JS file)',
      'Paper or Figma Starter account for sketching 3 core screens',
      'No backend database or login needed—Version 1 uses safe browser localStorage'
    ],
    scopeBoundary: {
      inScope: [
        'Add task (Title, Subject tag, Due Date, Priority) with blank-title validation',
        'Filter by All / Pending / Completed and by Subject',
        'Mark complete, delete with confirmation, and persist via browser localStorage'
      ],
      outOfScope: [
        'User login/passwords, multi-device cloud sync, push notifications, or calendar API integrations',
        'Sharing tasks across other students or team collaboration boards'
      ]
    },
    learningOutcomes: [
      'Follow the 10-Phase First Application Development workflow from problem statement to live demo.',
      'Separate Version 1 MVP features from out-of-scope distractions.',
      'Read and trace DOM/state functions (`addTask`, `toggleTask`, `saveTasks`) without blind copy-pasting.',
      'Execute structured manual tests for empty inputs, long titles, and page reloads.'
    ],
    prerequisites: ['No prior coding experience required', 'Comfort using a browser and basic folders on a laptop'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Start with 5–6 realistic sample study tasks (e.g., "Complete SQL Lab Sheet", "Revise Microeconomics Ch. 3") stored locally in memory/localStorage. Do not collect personal student emails or grades.',
    safetyAndEthicsNote:
      'Keep all task text local in the browser, safely escaped via text rendering (`textContent` / React JSX) so special characters never break the page.',
    workflowGuide: FIRST_APP_BEGINNER_WORKFLOW,
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Phases 1–2: Define the Problem & 1-Page Project Brief',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Write the target user, 3 core MVP features, out-of-scope list, and acceptance criteria before opening any editor.',
        whyItMatters: 'Prevents scope creep and clarifies exactly what "finished" looks like before writing a single line of code.',
        howToComplete: 'Open a blank doc, list 4 user pain points, pick 3 must-have features for Version 1, and explicitly cross out login/notifications as Out of Scope.',
        expectedOutput: '1-page signed-off Project Brief PDF/document.',
        howToVerify: 'Ask a peer: "From reading just this page, can you tell what the app does and does NOT do?"'
      },
      {
        stepNumber: 2,
        stageTitle: 'Phases 3–4: Sketch User Flow & Choose Simple Tech Approach',
        toolUsed: 'Figma (Starter Plan) + Diagrams.net',
        instruction: 'Draw the main list screen, add-task inputs, and button flow, then select plain HTML/CSS/JS or React + localStorage.',
        whyItMatters: 'Designing screens and button destinations upfront stops half-finished UI dead ends.',
        howToComplete: 'Sketch 3 boxes on paper or Figma showing every input field, validation rule ("Title required"), and save/cancel buttons.',
        expectedOutput: 'Labeled 3-screen wireframe + 2-sentence justification for choosing local HTML/JS.',
        howToVerify: 'Trace clicking "Add Task" -> typing -> clicking "Save" -> seeing the card appear with zero missing screens.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Phases 5–6: Build MVP Incrementally & Trace Every Function',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Build one slice at a time (static card -> add task -> mark complete -> save to localStorage) and write plain-English comments explaining how each function works.',
        whyItMatters: 'Incremental builds catch mistakes immediately, and tracing your own code turns you into an independent builder rather than a passive copier.',
        howToComplete: 'Create `index.html`, `style.css`, and `app.js`. After each slice works in the browser, add a 1-line comment above every function stating its input and output.',
        expectedOutput: 'Working local Study Planner app with explained `addTask`, `renderTasks`, and `saveToStorage` functions.',
        howToVerify: 'Point at any function in `app.js` and explain aloud what triggers it, what array changes, and what re-renders.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Phases 7–8: Systematic Testing & Mobile Refinement',
        toolUsed: 'Browser DevTools + VS Code',
        instruction: 'Test blank submissions, 120-character titles, toggle complete, delete, page reload, and 375px phone width; fix every bug found.',
        whyItMatters: 'Real users test invalid inputs and refresh pages—untested apps fail immediately in live demos.',
        howToComplete: 'Run an 8-row test checklist table in your docs, open DevTools -> Toggle Device Toolbar (375px), fix overflowing buttons, and re-run all 8 checks.',
        expectedOutput: 'Completed 8/8 Test Verification Table + responsive mobile layout screenshot.',
        howToVerify: 'Submit an empty task form and verify an inline warning appears without adding a blank card.'
      },
      {
        stepNumber: 5,
        stageTitle: 'Phases 9–10: Write Clean README & Practice 2-Minute Demo',
        toolUsed: 'Google Docs / VS Code README.md',
        instruction: 'Document features, screenshots, limitations (single-browser storage), and rehearse a concise 2-minute live walkthrough.',
        whyItMatters: 'Clear documentation and a calm demo prove engineering ownership in college reviews and interviews.',
        howToComplete: 'Capture 2 screenshots (active list + empty/validation state), write README sections, and record or time a 2-minute walkthrough.',
        expectedOutput: 'Complete `README.md`, 2 screenshots, and 2-minute demo script.',
        howToVerify: 'Can a classmate unzip your folder and open `index.html` cleanly without errors or missing setup steps?'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Project Brief, Wireframe & Stack Choice',
        tasksSummary: 'Complete Phases 1–4: problem statement, MVP scope, and 3-screen wireframe.',
        expectedOutput: 'Signed-off Project Brief + Figma/paper wireframe.',
        verificationCheck: 'All inputs, buttons, and out-of-scope rules are explicitly documented.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Working MVP & Code Understanding',
        tasksSummary: 'Complete Phases 5–6: add, filter, complete, delete, localStorage persistence, and function walkthrough notes.',
        expectedOutput: 'Working local Study Planner app + annotated function notes.',
        verificationCheck: 'Tasks survive browser refresh cleanly and every function has a plain-language explanation.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Testing, Documentation & Live Demo',
        tasksSummary: 'Complete Phases 7–10: 8-case test log, mobile polish, README, and 2-minute demo.',
        expectedOutput: 'Verified test table, README with screenshots, and rehearsed walkthrough.',
        verificationCheck: 'Zero uncaught console errors across empty input, long text, and mobile widths.'
      }
    ],
    testingAndVerification: [
      'Normal flow: Add task with subject + date -> verify card renders and survives browser reload.',
      'Empty/invalid input: Click Save with blank title -> verify clear inline validation warning and zero empty card added.',
      'Edge cases: Test 120-character title, deleting the last remaining task (empty state appears cleanly), and toggling filters.',
      'Responsive UI: Inspect at 375px mobile width in DevTools with zero horizontal scrollbar.'
    ],
    commonMistakes: [
      'Trying to add user login, email reminders, and cloud sync in Version 1 before basic task creation works.',
      'Copying multi-file code snippets without being able to explain what `JSON.parse` or `addEventListener` does.',
      'Skipping empty-input and reload tests before demonstrating the app.'
    ],
    limitations: [
      'Single-device storage only: clearing browser cache deletes tasks because Version 1 intentionally omits a backend server.',
      'No real-time push reminders or multi-user sharing.'
    ],
    deliverables: [
      '1-Page Project Brief & 3-Screen Wireframe',
      'Working Study Planner Application (`index.html`, `style.css`, `app.js` or React files)',
      '8-Case Manual Test Log & Mobile Screenshot',
      'Clean README with Limitations & Future Scope'
    ],
    evaluationChecklist: [
      { id: 'it_sw_5_c1', criterion: 'Brief & Scope Discipline', weightLabel: '20%', checkDetail: 'Clearly defines MVP features and excludes premature complexity.' },
      { id: 'it_sw_5_c2', criterion: 'Working CRUD + Persistence', weightLabel: '30%', checkDetail: 'Add, complete, filter, delete, and page-reload persistence all work cleanly.' },
      { id: 'it_sw_5_c3', criterion: 'Code Comprehension', weightLabel: '25%', checkDetail: 'Student can trace and explain every function and storage step in plain English.' },
      { id: 'it_sw_5_c4', criterion: 'Testing & Documentation', weightLabel: '25%', checkDetail: 'Includes passing test table, responsive check, and honest limitations in README.' }
    ],
    presentationAndPortfolioGuidance: [
      'Start your 2-minute demo by showing the 1-page Project Brief and wireframe for 15 seconds, then demonstrate live task creation, validation, and reload.',
      'Explicitly explain one bug you caught during mobile or blank-input testing.'
    ],
    advancedExtension:
      'Add a one-click JSON Backup Export/Import button so students can move their study list between laptops without a database.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Beginner first-application builds are documented with a 1-page Project Brief, wireframes, test log, and technical README rather than a formal thesis.',
    skillsPracticed: ['MVP Scoping', 'Wireframing', 'HTML/CSS/JS Fundamentals', 'LocalStorage & Testing'],
    techStack: ['HTML / CSS / JavaScript', 'VS Code', 'Figma', 'Browser DevTools'],
    expectedOutput: 'A tested, responsive Personal Study Planner web app built end-to-end through the 10-phase beginner workflow.',
    aiIntegrationNote: 'Use AI only as a tutor to clarify concepts like `localStorage` or CSS flexbox—write/trace every MVP function yourself so you can explain it line by line.'
  }),

  createProject({
    id: 'it_sw_6',
    title: 'Python Expense & Category Summary Program (14-Step Beginner Python Workflow)',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Guided Python CLI Application',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'A practical first Python engineering project built around the 14-Step Structured Python Workflow. Instead of memorizing isolated syntax first or copying an entire solution script, you build a real Student Expense & Category Summary CLI program piece by piece—learning variables, conditions, loops, lists/dictionaries, functions, and CSV file handling right at the exact step each concept is needed.',
    problemStatement:
      'Students often spend money across small daily categories (food, campus transport, stationery, subscriptions) and wonder where their monthly allowance went. Build a reliable Python command-line utility that validates expense entries, saves them to CSV, and prints clean category subtotals and budget alerts.',
    fieldRelevance:
      'Builds real Python problem-solving muscle—data structures, modular functions, file persistence, and defensive `try/except` input validation—valued across B.Sc. CS, BCA, B.Tech, and Data Analytics interviews.',
    targetUsers: [
      'College students learning practical Python for the first time via a real personal utility',
      'Lab instructors evaluating modular function design and error handling'
    ],
    objectives: [
      'Specify exact input formats, validation rules, and summary outputs before coding',
      'Structure the menu loop using modular functions (`add_expense`, `summarize_categories`, `load_csv`, `save_csv`)',
      'Apply each Python building block just in time (types, `if/elif`, `while/for`, lists of dicts, `try/except`, `csv`)',
      'Verify behavior across 6 deterministic manual/edge-case test runs without crashing'
    ],
    requirements: [
      'Python 3 installed locally (or Google Colab / VS Code terminal)',
      'Standard library only (`csv`, `datetime`, `os`)—zero external packages needed',
      'No pre-written giant template: build each function cleanly yourself'
    ],
    scopeBoundary: {
      inScope: [
        'Interactive CLI menu: Add expense, View all entries, Category summary table, Exit & Save',
        'Input validation for non-numeric amounts, negative/zero values, blank category names, and date format',
        'CSV file persistence (`expenses.csv`) created automatically if missing on first run'
      ],
      outOfScope: [
        'Bank SMS scraping, real UPI integration, GUI desktop frameworks, or cloud databases',
        'Multi-currency exchange rates or complex tax accounting'
      ]
    },
    learningOutcomes: [
      'Design program control flow (`while` menu + function dispatch) before writing Python syntax.',
      'Represent structured records using Python lists and dictionaries cleanly.',
      'Handle invalid user input and missing files gracefully with `try/except`.',
      'Persist and reload structured records using Python’s built-in `csv` module.'
    ],
    prerequisites: ['Basic arithmetic and folder navigation', 'Zero prior Python experience required'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Test using 10–15 synthetic student entries (e.g., `2026-03-02, Food, 85.0, Canteen lunch`). Never store real bank card numbers or personal IDs.',
    safetyAndEthicsNote:
      'Keep sample logs synthetic and local. Do not copy-paste full solution code from the internet—write each function incrementally and verify its inputs/outputs.',
    workflowGuide: PYTHON_BEGINNER_WORKFLOW,
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Steps 1–4: Problem, Objectives & Inputs/Outputs Spec',
        toolUsed: 'Google Docs / VS Code Markdown',
        instruction: 'Write down 3 measurable objectives and a table specifying each input field (Date, Category, Amount, Note), valid rules, and expected summary outputs.',
        whyItMatters: 'Clarifying exact input constraints early prevents messy rewrites when validation logic is added later.',
        howToComplete: 'List allowed categories (`Food`, `Transport`, `Books`, `Other`), specify `amount > 0`, and sketch what the printed Category Summary table should look like.',
        expectedOutput: '1-page Input/Output & Menu Specification.',
        howToVerify: 'Check whether every output column (`Category`, `Total Spent`, `% Share`) can actually be computed from your defined inputs.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Steps 5–6: Plan Menu Flow & Just-in-Time Python Concepts',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Outline the main menu loop and learn only the concepts required right now: variables/types, `if/elif/else`, `while`/`for` loops, and lists of dictionaries.',
        whyItMatters: 'Prevents syntax overload by tying every Python concept directly to a concrete piece of the expense tracker.',
        howToComplete: 'Create `main.py` with numbered comment stubs for each menu choice (`1. Add`, `2. Summary`, `3. View`, `4. Exit`) and test an empty menu skeleton first.',
        expectedOutput: 'Running menu skeleton that accepts choices 1–4 and exits cleanly on 4.',
        howToVerify: 'Enter option `9` or `abc` into your skeleton menu and verify it prints a friendly retry prompt instead of crashing.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Steps 7–8: Build Modular Core Functions Step by Step',
        toolUsed: 'Python 3 + VS Code',
        instruction: 'Implement `add_expense(records)`, `view_expenses(records)`, and `summarize_by_category(records)` one at a time in memory before adding file saving.',
        whyItMatters: 'Separating each action into a small focused function makes logic easy to read, debug, and test.',
        howToComplete: 'Write `add_expense` storing a dict `{"date": ..., "category": ..., "amount": ...}` in a list; test printing it; then write the loop in `summarize_by_category` accumulating totals in a summary dict.',
        expectedOutput: 'Working in-memory add, list, and category subtotal printout.',
        howToVerify: 'Add 3 sample items (`Food 100`, `Food 50`, `Books 200`) and verify the summary displays `Food: 150.00` and `Books: 200.00`.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Steps 9–10: Add CSV Persistence & Defensive Validation',
        toolUsed: 'Python 3 (`csv`, `os`, `try/except`)',
        instruction: 'Add `load_expenses(filepath)` and `save_expenses(filepath, records)`, plus `try/except ValueError` validation for amounts and dates.',
        whyItMatters: 'A CLI tracker is useless if records vanish on exit or crash when a user accidentally types `"fifty"` instead of `50`.',
        howToComplete: 'Use `with open(..., newline="", encoding="utf-8")` with `csv.DictReader`/`csv.DictWriter`, handle missing file on first launch, and reject `amount <= 0` or empty category strings.',
        expectedOutput: 'Crash-proof CLI tool persisting all records cleanly to `expenses.csv`.',
        howToVerify: 'Delete `expenses.csv`, launch the script, enter `"abc"` then `-20` then `75`, exit, relaunch, and verify `75.0` loads back cleanly.'
      },
      {
        stepNumber: 5,
        stageTitle: 'Steps 11–14: 6-Case Test Matrix, Documentation & Walkthrough',
        toolUsed: 'VS Code Terminal + README.md',
        instruction: 'Execute a 6-case test table (valid, non-numeric, negative, blank category, empty CSV startup, restart reload), polish table alignment, and write your README.',
        whyItMatters: 'Proves software reliability with verifiable evidence and builds confidence explaining your functions in a viva.',
        howToComplete: 'Record actual terminal screenshots/logs for all 6 tests in `README.md`, list limitations (CLI single-user local CSV), and practice walking through `summarize_by_category`.',
        expectedOutput: 'Tested `main.py`, sample `expenses.csv`, 6-case test log, and `README.md`.',
        howToVerify: 'Verify `sum(category totals)` equals `sum(all individual expenses)` to the exact decimal.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'I/O Spec, Menu Loop & In-Memory Functions',
        tasksSummary: 'Complete Steps 1–8: input/output spec, menu loop, and `add` + `summarize` functions.',
        expectedOutput: 'Interactive in-memory CLI handling choices 1–4 cleanly.',
        verificationCheck: 'Category totals match hand calculations across 3 sample entries.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Validation, CSV Persistence & 6-Case Testing',
        tasksSummary: 'Complete Steps 9–14: `try/except` guards, `csv` file handling, 6-case test log, and README.',
        expectedOutput: 'Crash-resistant Python CLI with `expenses.csv` persistence and README.',
        verificationCheck: 'All 6 normal and invalid input test cases pass without traceback errors.'
      }
    ],
    testingAndVerification: [
      'Startup with no existing `expenses.csv` -> creates empty list gracefully without `FileNotFoundError`.',
      'Invalid inputs: `"abc"` amount, `-50` amount, `0` amount, blank category -> clear error message and retry prompt.',
      'Persistence check: Add 3 items, exit program, re-run script, and verify all 3 items reload identically.',
      'Math reconciliation: Total sum across category breakdown strictly equals total across all saved rows.'
    ],
    commonMistakes: [
      'Writing the entire program inside one huge `while True` loop without modular functions (`def`).',
      'Forgetting to convert `input()` strings with `float()` (or crashing when `float("abc")` raises `ValueError`).',
      'Opening CSV files without `newline=""` on Windows or failing to handle a missing CSV on first run.'
    ],
    limitations: [
      'Terminal-only single-user interface storing data in a plain local CSV file.',
      'Does not support concurrent editing or encrypted financial storage.'
    ],
    deliverables: [
      'Modular Python script (`main.py`) with inline function docstrings',
      'Sample synthetic `expenses.csv` generated by running your tool',
      '6-Case Test Verification Table & sample terminal output in `README.md`'
    ],
    evaluationChecklist: [
      { id: 'it_sw_6_c1', criterion: 'Modular Functions', weightLabel: '25%', checkDetail: 'Logic cleanly split into focused functions rather than one giant script.' },
      { id: 'it_sw_6_c2', criterion: 'Defensive Input Validation', weightLabel: '30%', checkDetail: 'Handles non-numeric text, `<=0` amounts, and blank categories without crashing.' },
      { id: 'it_sw_6_c3', criterion: 'CSV Persistence Accuracy', weightLabel: '25%', checkDetail: 'Survives restart cleanly and handles missing initial file safely.' },
      { id: 'it_sw_6_c4', criterion: 'Test Log & Understanding', weightLabel: '20%', checkDetail: 'Student documents all 6 test runs and can explain every dict/loop step.' }
    ],
    presentationAndPortfolioGuidance: [
      'Demonstrate typing invalid text (`"hello"`) and `-100` live during your walkthrough to show defensive validation working.',
      'Explain why choosing a list of dictionaries made CSV export and category totals clean.'
    ],
    advancedExtension:
      'Add a monthly budget threshold per category that flags `[OVER BUDGET]` in the printed summary table, plus optional `unittest` automated tests.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Beginner Python CLI utilities are best verified via clean modular source code, sample terminal output, a 6-case test table, and a README.',
    skillsPracticed: ['Python Functions', 'Lists & Dictionaries', 'CSV File Handling', 'Try/Except Validation'],
    techStack: ['Python 3 (Standard Library)', 'VS Code', 'CSV Persistence'],
    expectedOutput: 'A crash-resistant modular Python expense & category summary CLI program with CSV persistence and verified test logs.',
    aiIntegrationNote: 'Do NOT ask AI to dump the whole Python program at once. Use AI only to clarify one concept at a time (e.g., `try/except ValueError`), write each function yourself, and verify every edge case.'
  }),

  createProject({
    id: 'it_sw_7',
    title: 'Vibe-Coded Club Attendance & Session Check-In Prototype (12-Step AI-Assisted Workflow)',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Software & Web Development',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'AI-Assisted Working Prototype + Code Audit',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Teaches disciplined AI-assisted application building ("Vibe Coding") using tools like Google AI Studio and VS Code through a structured 12-Step Workflow. Instead of typing vague mega-prompts and blindly accepting black-box code, you write a strict Project Brief, design screens first, build one feature at a time, inspect/explain the generated logic, test failure cases, debug systematically, and verify privacy.',
    problemStatement:
      'Campus coding clubs and seminar organizers waste 10 minutes passing paper attendance sheets—leading to illegible handwriting, duplicate entries, and manual spreadsheet typing afterward. Build a disciplined AI-assisted Club Session Check-In web prototype that records session topics, marks Present/Absent cleanly, prevents duplicate roll-number check-ins, and exports a clean CSV attendance sheet.',
    fieldRelevance:
      'Modern developers and product builders increasingly use AI coding assistants, yet organizations reject candidates who accept buggy or insecure AI code without understanding it. This project builds real engineering review, debugging, and verification judgment.',
    targetUsers: [
      'Student club coordinators running weekly workshops or study circles',
      'Degree learners (CS or non-CS) practicing disciplined AI-assisted prototyping'
    ],
    objectives: [
      'Write a focused Project Brief and UI/Screen plan BEFORE prompting any AI code generator',
      'Generate and verify one isolated feature at a time (Layout Shell -> Session Create -> Roster Check-In -> CSV Export)',
      'Inspect and document the generated state, duplicate-check logic, and storage flow in plain language',
      'Reproduce and debug at least 2 realistic bugs (e.g., duplicate roll IDs, CSV comma escaping) with verified fixes'
    ],
    requirements: [
      'Google AI Studio (or similar AI assistant) + Browser DevTools + VS Code',
      'Strict synthetic roster only (`STU-001`, fictional student names)—zero real phone numbers or personal IDs',
      'Written Code Inspection Log & Bug-Fix Log proving you verified what AI generated'
    ],
    scopeBoundary: {
      inScope: [
        'Create workshop session (Title, Date, Club Name)',
        'Load sample synthetic roster & toggle Present / Late / Absent with live count summary',
        'Prevent duplicate roll-number entries, persist locally in browser, and export session CSV'
      ],
      outOfScope: [
        'Real college ERP integration, biometric/QR camera scanning, or storing sensitive student PII',
        'Public authentication servers or multi-admin cloud permissions in Version 1'
      ]
    },
    learningOutcomes: [
      'Translate vague ideas into tight, feature-scoped AI prompts that avoid bloated code.',
      'Inspect AI-generated components, state hooks, and array updates rather than treating them as magic.',
      'Reproduce bugs with exact steps and verify root causes before re-prompting or editing.',
      'Apply privacy boundaries (synthetic IDs, no embedded API keys in client files).'
    ],
    prerequisites: ['Basic familiarity with using web apps', 'Willingness to read code explanations carefully'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_ai_studio,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Create a fictional 12-student club roster (`STU-101` to `STU-112` with dummy names like "Student A / Demo Member"). Never paste real classmates’ mobile numbers, emails, or roll registers into external AI prompts.',
    safetyAndEthicsNote:
      'PRIVACY & SECURITY CHECK: Never accept hardcoded API keys in client code, never paste real student PII into AI prompts, and never claim AI-generated code works without running manual edge-case tests yourself.',
    workflowGuide: VIBE_CODING_WORKFLOW,
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Steps 1–4: Problem, MVP Scope, Structured Brief & Screen Plan',
        toolUsed: 'Figma (Starter Plan) + Google Docs',
        instruction: 'Define the target user, 3 core MVP screens (Session Header, Check-In List, Summary + CSV Export), and explicit Out-of-Scope boundaries before opening any AI tool.',
        whyItMatters: 'Vague prompts produce bloated, fragile prototypes; a tight brief keeps AI output clean and inspectable.',
        howToComplete: 'Write a 1-page brief specifying exact data fields (`rollId`, `name`, `status`) and sketch the mobile/desktop check-in layout.',
        expectedOutput: 'Structured Project Brief + 3-box Screen & Flow Sketch.',
        howToVerify: 'Confirm every field needed in the final exported CSV is present in your screen sketch.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Steps 5–6: Prompt UI Shell First, Then One Feature at a Time',
        toolUsed: 'Google AI Studio + VS Code',
        instruction: 'Generate the visual layout shell with dummy rows first; verify mobile responsiveness; then add Session Creation, Check-In Toggles, and Duplicate Guard as separate focused steps.',
        whyItMatters: 'Adding all features in one mega-prompt makes it impossible to pinpoint which piece broke.',
        howToComplete: 'Save each working prompt step cleanly. Test creating a session before asking for attendance toggles, and test toggles before adding CSV export.',
        expectedOutput: 'Working Club Attendance web prototype built across 3 clean checkpoints.',
        howToVerify: 'Confirm each feature works live in the browser before prompting for the next feature.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Step 7: Inspect & Explain Generated Code Line by Line',
        toolUsed: 'VS Code + Google AI Studio',
        instruction: 'Read the generated state variables, duplicate-roll check, and CSV builder; write a short Code Inspection Note explaining how data flows from click to storage.',
        whyItMatters: 'Real ownership means you can spot subtle AI bugs (like case-sensitive duplicate IDs `stu-101` vs `STU-101`) and fix them.',
        howToComplete: 'Ask the AI to walk through the check-in handler, verify the actual code matches the explanation, and inspect for any unused imports or unsafe HTML bindings.',
        expectedOutput: '1-page Code Inspection Summary mapping UI buttons -> state functions -> localStorage key.',
        howToVerify: 'Explain how `STU-101` vs `stu-101` normalization works in your own words.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Steps 8–9: Systematic Feature Testing & Bug-Fix Debugging',
        toolUsed: 'Browser DevTools + LibreOffice Calc',
        instruction: 'Test blank session titles, duplicate roll IDs, commas inside session names during CSV export, page reloads, and 375px phone layout; log and fix every defect found.',
        whyItMatters: 'AI prototypes commonly break on edge cases like commas in CSV fields or duplicate IDs—systematic debugging catches them before demo day.',
        howToComplete: 'Create a 7-row Test & Debug Log; reproduce at least 2 defects (e.g., session title containing a comma splitting CSV columns) and verify the patched code fixes them.',
        expectedOutput: '7-case Test & Bug-Fix Log + verified CSV opened cleanly in LibreOffice Calc.',
        howToVerify: 'Export a session titled `"AI, Cloud & Career Workshop"`, open in LibreOffice Calc, and confirm it stays in one column.'
      },
      {
        stepNumber: 5,
        stageTitle: 'Steps 10–12: Privacy Check, Final End-to-End Test & Honest Documentation',
        toolUsed: 'VS Code README.md',
        instruction: 'Verify zero secrets/real PII exist anywhere in the project, run a complete end-to-end check, and write a transparent README documenting both AI usage and manual fixes.',
        whyItMatters: 'Demonstrates professional engineering honesty, security awareness, and reproducible documentation.',
        howToComplete: 'Search files for any personal info, run a fresh incognito browser check end to end, and finalize `README.md`.',
        expectedOutput: 'Clean prototype codebase + transparent AI-Assisted Build README + test log.',
        howToVerify: 'Fresh browser session can create a session, check in 5 synthetic students, reload without data loss, and export a valid CSV.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Brief, UI Shell & Incremental Features',
        tasksSummary: 'Complete Steps 1–6: Project Brief, wireframe, layout shell, and core check-in flow.',
        expectedOutput: 'Working local prototype with session creation & status toggles.',
        verificationCheck: 'Mobile layout renders cleanly with zero overflow before adding CSV export.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Code Inspection, Debugging & Edge Cases',
        tasksSummary: 'Complete Steps 7–9: code walkthrough note, duplicate-ID guard, CSV comma-escaping fix, and 7-case test log.',
        expectedOutput: 'Code Inspection Summary + resolved Bug-Fix Log.',
        verificationCheck: 'CSV with commas opens cleanly in Calc/Sheets; duplicate roll IDs are blocked.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Privacy Audit, End-to-End QA & Demo',
        tasksSummary: 'Complete Steps 10–12: secret/PII audit, fresh-session QA, and README.',
        expectedOutput: 'Complete documented prototype ready for 2-minute live demonstration.',
        verificationCheck: 'Zero real PII or API keys; fresh incognito walkthrough passes 100%.'
      }
    ],
    testingAndVerification: [
      'Duplicate check-in guard: Attempt adding `stu-101` when `STU-101` already exists -> blocked with clear warning.',
      'CSV integrity: Session name containing comma (`"Web, SQL & Git"`) opens in a single column in LibreOffice Calc.',
      'Reload persistence: Refresh browser after marking 6 attendees -> exact Present/Absent counts remain intact.',
      'Privacy & security scan: Zero hardcoded API keys, zero `dangerouslySetInnerHTML`, zero real student data.'
    ],
    commonMistakes: [
      'Writing one giant prompt asking AI to "build a full attendance SaaS with login and email" all at once.',
      'Assuming AI-generated CSV export handles quotes/commas safely without opening the exported file in a spreadsheet.',
      'Pasting real classmate phone numbers or emails into prompts or sample seed arrays.'
    ],
    limitations: [
      'Local browser storage only: attendance records stay on the coordinator’s device unless exported via CSV.',
      'Not intended for official university grading compliance without institutional authentication.'
    ],
    deliverables: [
      'Disciplined Project Brief & Prompt Checkpoint Log',
      'Working Club Attendance Web Prototype + Synthetic Roster',
      'Code Inspection Summary & 7-Case Bug-Fix Log',
      'Verified CSV export screenshot + Transparent README'
    ],
    evaluationChecklist: [
      { id: 'it_sw_7_c1', criterion: 'Incremental Prompt Discipline', weightLabel: '20%', checkDetail: 'Shows Brief + UI Shell + single-feature build checkpoints rather than one mega-prompt.' },
      { id: 'it_sw_7_c2', criterion: 'Verified Code Understanding', weightLabel: '30%', checkDetail: 'Code Inspection Note accurately explains state flow and duplicate-ID normalization.' },
      { id: 'it_sw_7_c3', criterion: 'Systematic Bug Catching', weightLabel: '30%', checkDetail: 'Documents concrete defects caught and verified (duplicate IDs, CSV escaping, empty inputs).' },
      { id: 'it_sw_7_c4', criterion: 'Privacy & Documentation', weightLabel: '20%', checkDetail: 'Strictly synthetic roster, zero secrets, honest README on AI vs. manual work.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present a "Bug Caught & Fixed" slide showing one AI mistake you discovered by testing (e.g., CSV comma splitting or case-sensitive duplicate IDs).',
      'Interviewers love seeing disciplined engineering judgment over passive AI prompting.'
    ],
    advancedExtension:
      'Add multi-session attendance percentage rollup across 4 past club meetings for the synthetic roster.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Vibe Coding projects are best evaluated via the working prototype, Code Inspection Summary, Bug-Fix Log, and transparent README.',
    skillsPracticed: ['Disciplined AI Prototyping', 'Code Inspection & Debugging', 'Edge-Case Testing', 'CSV & LocalStorage'],
    techStack: ['Google AI Studio', 'HTML / React / JS', 'VS Code', 'LibreOffice Calc'],
    expectedOutput: 'A verified, locally persistent Club Attendance Prototype accompanied by a Code Inspection & Bug-Fix audit.',
    aiIntegrationNote: 'AI generates the initial scaffold step by step, but YOU own inspection, testing, bug reproduction, and final verification—never accept unverified code.'
  }),

  // ===========================================================================
  // STREAM 1: IT & COMPUTER SCIENCE — Data Science & AI/ML (4 projects)
  // ===========================================================================
  createProject({
    id: 'it_ds_1',
    title: 'Exploratory Study-Habit & Score Pattern Notebook (Synthetic Data)',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Data Science & AI/ML',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Data Analysis Notebook',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Students often guess whether total study hours or consistent daily revision matters more for exam scores. Build a clean exploratory data analysis (EDA) notebook on a synthetic student dataset to separate correlation from causation.',
    fieldRelevance:
      'Introduces data cleaning, summary statistics, visualization, and honest interpretation—the foundation of B.Sc Data Science, BCA, and AI/ML pathways.',
    learningOutcomes: [
      'Generate and clean a synthetic CSV dataset (handling missing values and outliers).',
      'Compute group means, medians, interquartile ranges, and correlation coefficients.',
      'Plot clear scatter and box plots with accurate axis labels and takeaways.'
    ],
    prerequisites: ['High-school algebra & averages', 'Basic Python syntax or willingness to follow Colab cells'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Generate 200 synthetic student records in Python or LibreOffice Calc (columns: `weekly_study_hours`, `revision_days_per_week`, `sleep_hours`, `practice_tests_taken`, `mock_score`). Do not collect real classmates’ private grades.',
    safetyAndEthicsNote:
      'Use purely synthetic numbers and explicitly note in your conclusion that correlation does not prove causation.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Generate Synthetic CSV Dataset',
        toolUsed: 'LibreOffice Calc or Python / Google Colab',
        instruction: 'Create 200 simulated rows with realistic ranges, intentionally injecting 5 missing values and 2 impossible outliers (e.g., 30 study hours/day) for cleaning practice.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Clean & Audit Data Quality',
        toolUsed: 'Python / Google Colab (`pandas`)',
        instruction: 'Detect missing rows, document how you handle outliers, and verify summary `.describe()` metrics.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Visualize Relationships',
        toolUsed: 'Python / Google Colab (`matplotlib`)',
        instruction: 'Create 3 clear charts: score distribution histogram, revision-days boxplot, and study-hours vs. score scatter plot.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Plain-Language Findings',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Summarize 3 data-backed observations and list 2 confounding variables not present in the synthetic table.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Dataset & Cleaning', tasksSummary: 'Build 200-row synthetic CSV and complete cleaning script.' },
      { timeframe: 'Week 2', milestoneTitle: 'Charts & Findings Brief', tasksSummary: 'Generate 3 annotated plots and write 2-page interpretation brief.' }
    ],
    deliverables: [
      'Reproducible `.ipynb` notebook + synthetic CSV file',
      '3 labeled charts with titles, units, and captions',
      'Short exploratory findings brief noting correlation vs. causation'
    ],
    evaluationChecklist: [
      { id: 'it_ds_1_c1', criterion: 'Data Cleaning Transparency', weightLabel: '25%', checkDetail: 'Clearly documents every missing value or outlier removed/imputed.' },
      { id: 'it_ds_1_c2', criterion: 'Chart Readability', weightLabel: '30%', checkDetail: 'Every plot includes units, readable labels, and a one-sentence insight.' },
      { id: 'it_ds_1_c3', criterion: 'Statistical Accuracy', weightLabel: '25%', checkDetail: 'Mean, median, and correlation numbers match notebook outputs.' },
      { id: 'it_ds_1_c4', criterion: 'Critical Thinking', weightLabel: '20%', checkDetail: 'Correctly avoids claiming causal proof from observational patterns.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with your clearest chart first—avoid dumping raw code cells in a presentation.',
      'Explain why handling impossible outliers changed the average.'
    ],
    advancedExtension:
      'Fit a simple multiple linear regression model and inspect residuals to check whether non-linear diminishing returns appear.',
    reportApplicable: true,
    skillsPracticed: ['Data Cleaning with Pandas', 'Descriptive Statistics', 'Data Visualization', 'Critical Interpretation'],
    techStack: ['Python', 'Google Colab', 'Pandas & Matplotlib', 'CSV'],
    expectedOutput: 'A clean, reproducible exploratory data analysis notebook with 3 annotated charts and a findings brief.',
    aiIntegrationNote: 'Use AI to clarify `pandas` syntax errors, then inspect `.head()` and `.describe()` outputs yourself.'
  }),

  createProject({
    id: 'it_ds_2',
    title: 'Simulated Retail Demand Forecasting & Error Benchmarking Pipeline',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Data Science & AI/ML',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Working ML Prototype',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Overestimating demand wastes inventory cash, while underestimating causes stockouts. Compare a naive baseline against time-series regression models on simulated weekly retail sales data.',
    fieldRelevance:
      'Teaches temporal train/test splitting (avoiding data leakage) and error metric selection (MAE vs. RMSE)—key skills for Data Science and ML engineering roles.',
    learningOutcomes: [
      'Engineer calendar features (week of year, festival flags, lag features) without future leakage.',
      'Compare a naive moving-average baseline against Ridge/Random Forest regressors.',
      'Evaluate forecast errors using MAE, RMSE, and percentage bias.'
    ],
    prerequisites: ['Python & Pandas basics', 'Introductory regression concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Either download a public retail forecasting sample from Open Government / educational repositories or write a Python generator creating 156 weeks (3 years) of simulated sales with trend, seasonal peaks, and random noise.',
    safetyAndEthicsNote:
      'Verify strictly chronological train/test splits (never random shuffle across time) and avoid presenting simulated store numbers as real company data.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create Chronological Sales Dataset',
        toolUsed: 'Python / Google Colab',
        instruction: 'Generate or load 156 weeks of SKU sales, reserving the final 26 weeks strictly as a holdout test set.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Baseline & Lag Features',
        toolUsed: 'Python / Google Colab (`pandas`)',
        instruction: 'Compute a 4-week rolling mean baseline and construct lagged sales (`t-1`, `t-4`) strictly from past observations.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Train & Benchmark Models',
        toolUsed: 'Python / Google Colab (`scikit-learn`)',
        instruction: 'Train Linear/Ridge Regression and Random Forest models, comparing test MAE and RMSE against the naive baseline.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Visualize Forecast vs. Actuals',
        toolUsed: 'Python / Google Colab + Diagrams.net',
        instruction: 'Plot predicted vs. actual weekly demand for the 26-week test window and document pipeline flow.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Data & Leakage-Free Split', tasksSummary: 'Prepare 156-week series and baseline model.' },
      { timeframe: 'Week 2', milestoneTitle: 'Feature Engineering & ML', tasksSummary: 'Train regression and tree models with lag features.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Error Analysis & Report', tasksSummary: 'Compare MAE/RMSE and analyze worst-miss weeks.' }
    ],
    deliverables: [
      'Reproducible forecasting pipeline script / notebook',
      'Model benchmark table (Naive vs. Ridge vs. Random Forest)',
      'Error analysis summary explaining peak-season misses'
    ],
    evaluationChecklist: [
      { id: 'it_ds_2_c1', criterion: 'Zero Future Data Leakage', weightLabel: '30%', checkDetail: 'Test split is strictly chronological and rolling stats use `.shift(1)`.' },
      { id: 'it_ds_2_c2', criterion: 'Baseline Comparison', weightLabel: '25%', checkDetail: 'ML models are explicitly benchmarked against a simple moving-average baseline.' },
      { id: 'it_ds_2_c3', criterion: 'Metric Choice Justification', weightLabel: '25%', checkDetail: 'Explains why MAE and RMSE reveal different forecast error behaviors.' },
      { id: 'it_ds_2_c4', criterion: 'Clean Reproducibility', weightLabel: '20%', checkDetail: 'Fixed random seeds and clear environment/library instructions.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the actual-vs-predicted line chart over the 26-week test period and explain which festival spikes caused errors.',
      'Call out preventing time-series data leakage—hiring managers test this frequently.'
    ],
    advancedExtension:
      'Add quantile prediction intervals (10th/50th/90th percentile) to express forecast uncertainty for safety-stock planning.',
    reportApplicable: true,
    skillsPracticed: ['Time-Series Feature Engineering', 'Leakage Prevention', 'Scikit-Learn Regression', 'Error Benchmarking'],
    techStack: ['Python', 'Pandas', 'Scikit-Learn', 'Google Colab'],
    expectedOutput: 'A benchmarked demand-forecasting notebook comparing baseline vs. ML models with MAE/RMSE plots.',
    aiIntegrationNote: 'Use AI to clarify feature lag indexing, then manually verify that test timestamps never appear in training scalers.'
  }),

  createProject({
    id: 'it_ds_3',
    title: 'Explainable Student Helpdesk Ticket Classifier (Synthetic Text)',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Data Science & AI/ML',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Working ML Application',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Campus helpdesks receive hundreds of tickets covering Wi-Fi, Library, Exam Portal, and Hostel Maintenance. Build a lightweight NLP classifier that routes tickets by category and highlights the top words driving each prediction.',
    fieldRelevance:
      'Demonstrates classic NLP feature extraction (TF-IDF), multi-class evaluation (confusion matrix, macro-F1), and model interpretability without requiring expensive GPU servers.',
    learningOutcomes: [
      'Build a balanced synthetic labeled text dataset across 4–5 categories.',
      'Train a TF-IDF + Logistic Regression baseline and inspect class-level precision/recall.',
      'Surface top contributing n-grams so staff can verify why a ticket was routed.'
    ],
    prerequisites: ['Python basics', 'Familiarity with classification accuracy vs. F1-score'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Author or programmatically template 250–300 fictional support messages across 4 departments (`IT/Wi-Fi`, `Library`, `Examinations`, `Facilities`), including tricky ambiguous cases. Never use real user complaints.',
    safetyAndEthicsNote:
      'Never deploy automated routing without a human override or confidence threshold—flag low-confidence tickets (`< 0.55`) for manual review.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create Balanced Synthetic Corpus',
        toolUsed: 'Python / Google Colab',
        instruction: 'Build a CSV of 280 fictional tickets with balanced labels and inspect sample wording overlap.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Train TF-IDF + Linear Classifier',
        toolUsed: 'Python / Google Colab (`scikit-learn`)',
        instruction: 'Split train/validation/test sets stratified by label, fit `TfidfVectorizer` inside a `Pipeline`, and record macro-F1.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Confusion Matrix & Keyword Explainer',
        toolUsed: 'Visual Studio Code (VS Code) + Python',
        instruction: 'Print the confusion matrix, extract top positive weights per class, and add a low-confidence `"Needs Manual Triage"` fallback.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Package Simple Interactive CLI / UI',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Create a lightweight CLI or local web demo accepting a sample sentence and displaying predicted category, confidence, and reason keywords.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Corpus & Baseline', tasksSummary: 'Create 280-ticket synthetic CSV and majority-class baseline.' },
      { timeframe: 'Week 2', milestoneTitle: 'Pipeline & Confusion Matrix', tasksSummary: 'Train TF-IDF pipeline and diagnose misclassified tickets.' },
      { timeframe: 'Week 3', milestoneTitle: 'Confidence Threshold & Demo', tasksSummary: 'Add keyword explanations and manual-review threshold.' }
    ],
    deliverables: [
      'Synthetic ticket dataset + training notebook',
      'Confusion matrix and per-class F1 table',
      'Working local script/demo with confidence threshold & keyword highlights'
    ],
    evaluationChecklist: [
      { id: 'it_ds_3_c1', criterion: 'Pipeline Hygiene', weightLabel: '25%', checkDetail: 'TF-IDF is fit strictly inside training folds (no test vocabulary leakage).' },
      { id: 'it_ds_3_c2', criterion: 'Error Analysis', weightLabel: '30%', checkDetail: 'Confusion matrix identifies which categories overlap and why.' },
      { id: 'it_ds_3_c3', criterion: 'Explainability & Fallback', weightLabel: '25%', checkDetail: 'Shows top n-gram drivers and flags uncertain inputs for human review.' },
      { id: 'it_ds_3_c4', criterion: 'Reproducible Execution', weightLabel: '20%', checkDetail: 'Runs cleanly on CPU in seconds without paid APIs.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk through 2 misclassified tickets and explain how n-gram features caused the confusion.',
      'Highlight the human-in-the-loop confidence threshold as responsible ML engineering.'
    ],
    advancedExtension:
      'Compare TF-IDF + Logistic Regression against a small open-source sentence-embedding linear probe on CPU.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Use an ML Model Card (dataset notes, metrics table, confusion matrix, and failure limitations) rather than a full traditional prose thesis.',
    skillsPracticed: ['TF-IDF NLP', 'Scikit-Learn Pipelines', 'Confusion Matrix Analysis', 'Human-in-the-Loop Design'],
    techStack: ['Python', 'Scikit-Learn', 'VS Code', 'Google Colab'],
    expectedOutput: 'An explainable text classifier with confusion matrix analysis and low-confidence manual triage.',
    aiIntegrationNote: 'Use AI to brainstorm realistic fictional ticket phrasing, then verify label balance and train the classifier yourself.'
  }),

  createProject({
    id: 'it_ds_4',
    title: 'Citation-Grounded Local Document Search & Retrieval Evaluation System',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Data Science & AI/ML',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'System Design & Evaluation Prototype',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Keyword search misses synonyms in long technical handbooks, while ungrounded text generators invent facts. Build a local retrieval engine (BM25 + vector similarity) evaluated on a golden Q&A benchmark that returns exact paragraph citations.',
    fieldRelevance:
      'Focuses on the hardest, most valuable part of modern applied AI systems: retrieval quality, chunking strategy, and quantitative evaluation (`Recall@k`, `MRR`).',
    learningOutcomes: [
      'Compare fixed-size vs. heading-aware document chunking strategies.',
      'Implement hybrid lexical (BM25) + dense retrieval without relying on paid APIs.',
      'Measure `Recall@3`, `Recall@5`, and Mean Reciprocal Rank (MRR) on a 30-question benchmark.'
    ],
    prerequisites: ['Python proficiency', 'Basic cosine similarity & information retrieval concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Assemble a small corpus of 5–10 open-license documentation pages (e.g., Python official library docs or public Wikipedia science articles) and manually author 30 test questions paired with the exact expected paragraph ID.',
    safetyAndEthicsNote:
      'Verify every returned snippet shows the exact source filename and heading. Never fabricate citations or rely on paid external API keys.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Curate Open Corpus & Golden Benchmark',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Save 8 open-license markdown/text guides and build a `benchmark.json` of 30 queries mapped to ground-truth chunk IDs.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Chunking & Lexical Retrieval',
        toolUsed: 'Python 3 / Google Colab',
        instruction: 'Write a heading-aware chunker preserving source metadata and build a BM25 baseline scorer.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Add Dense/Hybrid Scoring & Measure MRR',
        toolUsed: 'Python / Google Colab',
        instruction: 'Run TF-IDF / lightweight open embeddings, test hybrid rank fusion, and compute `Recall@3`, `Recall@5`, and `MRR` across all 30 queries.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Ablation Results',
        toolUsed: 'Diagrams.net + VS Code README',
        instruction: 'Compare chunk size 250 vs. 500 tokens and lexical vs. hybrid retrieval in a concise evaluation report.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Corpus & 30-Query Benchmark', tasksSummary: 'Prepare open docs and ground-truth Q&A pairs.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Chunker & Hybrid Retriever', tasksSummary: 'Implement BM25 + semantic scoring with metadata citations.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Ablation Study & Docs', tasksSummary: 'Run `Recall@k` and `MRR` experiments and document error cases.' }
    ],
    deliverables: [
      'Modular retrieval & evaluation Python codebase',
      '30-query golden evaluation dataset (`benchmark.json`)',
      'Ablation table comparing chunk sizes and BM25 vs. hybrid scoring'
    ],
    evaluationChecklist: [
      { id: 'it_ds_4_c1', criterion: 'Quantitative Evaluation', weightLabel: '35%', checkDetail: 'Reports `Recall@3`, `Recall@5`, and `MRR` across all 30 benchmark queries.' },
      { id: 'it_ds_4_c2', criterion: 'Exact Source Attribution', weightLabel: '25%', checkDetail: 'Every retrieved passage outputs source file, section heading, and offset.' },
      { id: 'it_ds_4_c3', criterion: 'Ablation Rigor', weightLabel: '20%', checkDetail: 'Tests at least two chunking or weighting configurations systematically.' },
      { id: 'it_ds_4_c4', criterion: 'Zero Paid Dependencies', weightLabel: '20%', checkDetail: 'Runs reproducibly offline or in free Colab without API keys.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present your ablation table showing how heading-aware chunking improved `Recall@3` over naive fixed-character splitting.',
      'Show 2 failure queries and explain why lexical vs. semantic retrieval missed them.'
    ],
    advancedExtension:
      'Add a lightweight cross-encoder reranker step on the top-10 candidates and measure latency vs. accuracy trade-offs.',
    reportApplicable: true,
    skillsPracticed: ['Information Retrieval', 'Chunking Design', 'Recall@k & MRR Evaluation', 'Hybrid Search'],
    techStack: ['Python', 'Google Colab', 'BM25 / Embeddings', 'VS Code'],
    expectedOutput: 'A citation-grounded document search engine with a quantitative 30-query ablation benchmark.',
    aiIntegrationNote: 'Use AI to discuss evaluation metric math, then author the golden test set and interpret failures yourself.'
  }),

  // ===========================================================================
  // STREAM 1: IT & COMPUTER SCIENCE — Cybersecurity & Cloud/Networks (4 projects)
  // ===========================================================================
  createProject({
    id: 'it_sec_1',
    title: 'Web Security Headers & Password Hygiene Self-Check Utility',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Cybersecurity & Cloud/Networks',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Defensive Security Education Tool',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Beginner web developers often deploy student projects without basic HTTP security headers or safe password rules. Build a defensive local checker that inspects sample HTTP header files and educates users on OWASP hygiene.',
    fieldRelevance:
      'Builds defensive security awareness around HTTPS, CSP, HSTS, X-Frame-Options, and password entropy—strictly without scanning external unauthorized targets.',
    learningOutcomes: [
      'Explain the purpose of 5 core HTTP response security headers.',
      'Compute password entropy estimates and detect common dictionary patterns locally.',
      'Generate actionable remediation snippets for static/server configs.'
    ],
    prerequisites: ['Basic HTTP request/response concepts', 'Introductory Python or JavaScript'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Test exclusively against your own local test server (`localhost`) or sample saved HTTP header text files. Never scan third-party websites or live networks without explicit written permission.',
    safetyAndEthicsNote:
      'Strictly defensive and local-only: do not build port scanners against external IPs or test real user passwords.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define Defensive Checklist Rules',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'List 6 key headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, etc.) and write plain-language explanations of what attack each mitigates.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Local Header File Parser',
        toolUsed: 'Visual Studio Code (VS Code) + Python 3',
        instruction: 'Write a script that reads a local `.txt` header dump or `http://localhost` response and grades missing/weak headers.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Add Offline Password Policy Checker',
        toolUsed: 'Python 3',
        instruction: 'Implement an offline length/character-set/common-pattern check using dummy example strings (`"Summer2024!"`, `"123456"`).'
      },
      {
        stepNumber: 4,
        stageTitle: 'Output Remediation Guide',
        toolUsed: 'VS Code',
        instruction: 'Format results as a clean checklist report showing both pass/fail status and exact fix examples.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Header Rules & Parser', tasksSummary: 'Research 6 defensive headers and build local header checker.' },
      { timeframe: 'Week 2', milestoneTitle: 'Entropy Check & Docs', tasksSummary: 'Add offline password hygiene module and test fixtures.' }
    ],
    deliverables: [
      'Python/JS defensive checker script with sample header fixtures',
      'Unit tests verifying header detection and remediation output',
      'Defensive security summary sheet'
    ],
    evaluationChecklist: [
      { id: 'it_sec_1_c1', criterion: 'Safe Local Scope', weightLabel: '25%', checkDetail: 'Operates strictly on local fixtures or `localhost`—no unauthorized external scanning.' },
      { id: 'it_sec_1_c2', criterion: 'Header Accuracy', weightLabel: '30%', checkDetail: 'Accurately detects present, missing, and misconfigured headers.' },
      { id: 'it_sec_1_c3', criterion: 'Actionable Guidance', weightLabel: '25%', checkDetail: 'Explains why each header matters and provides a concrete fix.' },
      { id: 'it_sec_1_c4', criterion: 'Test Fixtures', weightLabel: '20%', checkDetail: 'Includes at least 3 sample header profiles (weak, partial, hardened).' }
    ],
    presentationAndPortfolioGuidance: [
      'Demonstrate running the checker on a weak local config vs. a hardened config.',
      'Emphasize defensive engineering ethics and authorized-scope boundaries.'
    ],
    advancedExtension:
      'Add a strict Content-Security-Policy (CSP) directive linter that warns against `unsafe-inline` and wildcard `*` sources.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Best presented as a working defensive utility with sample test fixtures, automated checks, and a concise remediation guide.',
    skillsPracticed: ['HTTP Security Headers', 'Defensive Coding', 'Password Entropy Concepts', 'CLI Tooling'],
    techStack: ['Python 3', 'VS Code', 'Local HTTP Fixtures'],
    expectedOutput: 'A defensive local HTTP header & password-policy checker with automated remediation tips.',
    aiIntegrationNote: 'Use AI to review CSP directive meanings, then test every rule against local sample headers yourself.'
  }),

  createProject({
    id: 'it_sec_2',
    title: 'Containerized Web Service with Automated CI Checks & Health Monitoring',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Cybersecurity & Cloud/Networks',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Cloud & DevOps Prototype',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Applications that work on one laptop often break on another due to mismatched runtimes and missing health checks. Package a simple two-service app in containers with automated build, lint, test, and health-probe verification.',
    fieldRelevance:
      'Teaches reproducible environments, non-root container hardening, CI automation, and service health endpoints—core Cloud & DevOps fundamentals.',
    learningOutcomes: [
      'Write a multi-stage Dockerfile running as a non-root user.',
      'Expose a `/healthz` endpoint checking application and SQLite readiness.',
      'Configure an automated CI workflow running linting and tests on every commit.'
    ],
    prerequisites: ['Basic Linux command line', 'Familiarity with Git and simple web APIs'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Use a minimal sample web service (e.g., an echo/note API with SQLite) and synthetic health test fixtures. Do not hardcode secrets or cloud billing keys in Dockerfiles or Compose YAML.',
    safetyAndEthicsNote:
      'Never commit `.env` secrets, API tokens, or root SSH keys. Use environment variable templates (`.env.example`) and non-root container users.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create Minimal Service & Health Endpoint',
        toolUsed: 'Visual Studio Code (VS Code) + Python 3',
        instruction: 'Implement a lightweight web API with `/healthz` returning `200 OK` only when database read check succeeds.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Author Hardened Multi-Stage Dockerfile',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Use slim base image, drop root privileges (`USER appuser`), add `.dockerignore`, and configure `HEALTHCHECK`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Set Up Automated CI Check Script',
        toolUsed: 'VS Code / Local Git Workflow',
        instruction: 'Write a CI pipeline (`.github/workflows/ci.yml` or local verification script) running tests, syntax checks, and container build.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Architecture & Runbook',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Draw the container + volume + CI flow diagram and document troubleshooting steps for common build failures.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'API & `/healthz`', tasksSummary: 'Build minimal service, tests, and `.env.example`.' },
      { timeframe: 'Week 2', milestoneTitle: 'Container Hardening', tasksSummary: 'Write multi-stage non-root Dockerfile and verify local run.' },
      { timeframe: 'Week 3', milestoneTitle: 'CI Workflow & Runbook', tasksSummary: 'Add CI YAML checks, architecture diagram, and runbook.' }
    ],
    deliverables: [
      'Hardened `Dockerfile`, `.dockerignore`, and `.env.example`',
      'CI workflow file + passing test output',
      'Deployment & troubleshooting runbook with architecture diagram'
    ],
    evaluationChecklist: [
      { id: 'it_sec_2_c1', criterion: 'Non-Root Container User', weightLabel: '25%', checkDetail: 'Container process runs under a dedicated unprivileged user.' },
      { id: 'it_sec_2_c2', criterion: 'Secret Hygiene', weightLabel: '25%', checkDetail: 'Zero secrets in Git history, Dockerfile, or Compose files.' },
      { id: 'it_sec_2_c3', criterion: 'Automated Checks', weightLabel: '30%', checkDetail: 'CI / check script runs tests and build cleanly without manual steps.' },
      { id: 'it_sec_2_c4', criterion: 'Runbook Clarity', weightLabel: '20%', checkDetail: 'Diagram and README explain startup, health check, and rollback.' }
    ],
    presentationAndPortfolioGuidance: [
      'Explain how multi-stage builds shrink image size and reduce attack surface.',
      'Show `/healthz` failing cleanly when the DB file is unavailable.'
    ],
    advancedExtension:
      'Add Docker Compose with a reverse proxy config and structured JSON request logging.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Cloud/DevOps builds are best documented with an operational Runbook, Dockerfile annotations, and CI diagram rather than a traditional academic paper.',
    skillsPracticed: ['Containerization', 'Non-Root Hardening', 'CI Automation', 'Health Probes'],
    techStack: ['Docker / Containers', 'Python or Node.js', 'VS Code', 'Diagrams.net'],
    expectedOutput: 'A non-root containerized service with `/healthz`, automated CI checks, and an operations runbook.',
    aiIntegrationNote: 'Use AI to explain Dockerfile layer caching, then inspect image size and running UID (`id`) yourself.'
  }),

  createProject({
    id: 'it_sec_3',
    title: 'Simulated Network Log & Anomaly Detection Analyzer',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Cybersecurity & Cloud/Networks',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Security Analysis Tool',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Blue-team analysts must spot brute-force bursts, unusual port sweeps, and off-hours spikes inside noisy server logs. Build a parser that ingests simulated firewall/auth logs and outputs prioritized triage alerts.',
    fieldRelevance:
      'Simulates Security Operations Center (SOC) log triage, threshold rule design, and false-positive filtering.',
    learningOutcomes: [
      'Parse structured firewall and SSH authentication logs into normalized event records.',
      'Write rule-based detections (failed-login bursts, rare destination ports, traffic spikes).',
      'Reduce alert fatigue by grouping events into incident summaries with severity scores.'
    ],
    prerequisites: ['Python string/regex parsing', 'Basic TCP/IP ports & authentication concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Write a Python log generator creating 3,000 lines of fictional RFC-5737 documentation IP traffic (`192.0.2.x`, `198.51.100.x`, `203.0.113.x`) embedding 3 known attack patterns amidst normal noise. Never ingest real corporate logs.',
    safetyAndEthicsNote:
      'Use reserved documentation IPs (`192.0.2.0/24`, etc.) and fictional hostnames so no real individuals or infrastructure appear.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Generate Synthetic Log Stream',
        toolUsed: 'Python 3 + VS Code',
        instruction: 'Generate 3,000 timestamped auth/firewall lines containing benign traffic plus 3 planted anomalies (e.g., 25 failed logins in 60s).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Normalize & Parse Log Fields',
        toolUsed: 'Python 3 (`re`, `datetime`)',
        instruction: 'Extract timestamp, source IP, target port, action (`ALLOW`/`DENY`), and handle malformed lines safely.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Implement Sliding-Window Detections',
        toolUsed: 'Python 3',
        instruction: 'Write 3 detection rules (sliding time-window brute force, multi-port sweep, off-hours admin access) and verify precision on your planted cases.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Export Incident Triage CSV & Summary',
        toolUsed: 'LibreOffice Calc / VS Code',
        instruction: 'Output a clean triage table ranked by severity and review false positives.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Synthetic Logs & Parser', tasksSummary: 'Build 3,000-line log generator and regex parser.' },
      { timeframe: 'Week 2', milestoneTitle: 'Detection Rules', tasksSummary: 'Implement sliding-window rules and measure detection accuracy.' },
      { timeframe: 'Week 3', milestoneTitle: 'Triage Report & Tuning', tasksSummary: 'Reduce false positives and document SOC triage workflow.' }
    ],
    deliverables: [
      'Synthetic log generator & SOC log analyzer script',
      'Sample incident triage CSV + summary report',
      'Rule tuning log showing false-positive reduction'
    ],
    evaluationChecklist: [
      { id: 'it_sec_3_c1', criterion: 'Detection Accuracy', weightLabel: '30%', checkDetail: 'Catches all 3 planted anomaly scenarios reliably.' },
      { id: 'it_sec_3_c2', criterion: 'False-Positive Control', weightLabel: '25%', checkDetail: 'Documents threshold tuning to avoid alerting on normal traffic.' },
      { id: 'it_sec_3_c3', criterion: 'Safe Synthetic IPs', weightLabel: '25%', checkDetail: 'Uses RFC-5737 documentation IP blocks—no real user data.' },
      { id: 'it_sec_3_c4', criterion: 'Robust Parsing', weightLabel: '20%', checkDetail: 'Gracefully logs and skips malformed log lines without crashing.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show how changing the sliding-window threshold changed alert volume vs. missed detections.',
      'Frame the output as an L1 SOC analyst triage brief.'
    ],
    advancedExtension:
      'Add a Sigma-style YAML rule loader so analysts can define new thresholds without editing Python code.',
    reportApplicable: true,
    skillsPracticed: ['Log Parsing & Regex', 'Sliding-Window Detection', 'SOC Triage', 'False-Positive Tuning'],
    techStack: ['Python 3', 'VS Code', 'LibreOffice Calc'],
    expectedOutput: 'A log analyzer that detects planted network/auth anomalies and outputs a prioritized SOC triage report.',
    aiIntegrationNote: 'Use AI to explain syslog timestamp formats, then test every detection rule against known planted logs yourself.'
  }),

  createProject({
    id: 'it_sec_4',
    title: 'Zero-Trust API Gateway Threat Model & Automated Security Test Suite',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Cybersecurity & Cloud/Networks',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'System Design & Security Report',
    estimatedDuration: '4–6 Weeks',
    problemStatement:
      'Implicit trust inside internal microservices allows lateral movement after a single token compromise. Design a STRIDE threat model and prototype an API gateway enforcing short-lived scoped tokens, rate limits, and automated authorization tests.',
    fieldRelevance:
      'Prepares MCA, M.Tech Cybersecurity, and senior engineers for AppSec and Cloud Security Architecture roles.',
    learningOutcomes: [
      'Conduct a structured STRIDE threat model across gateway, auth, and backend boundaries.',
      'Enforce scope-based access control and sliding-window rate limiting in a local prototype.',
      'Write automated OWASP API Top 10 regression tests (BOLA, rate-limit bypass, malformed JWT).'
    ],
    prerequisites: ['Backend API experience', 'Understanding of HTTP auth tokens & networking'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Run everything against two local mock services (`gateway` on localhost:8000, `service` on localhost:8001) using test-only HMAC keys generated at runtime.',
    safetyAndEthicsNote:
      'Strictly test on local mock containers/processes—never probe external APIs. Never embed hard-coded signing secrets in committed source files.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Create Data-Flow Diagram & STRIDE Matrix',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Map trust boundaries between Client, Gateway, Auth Issuer, and Downstream API, listing at least 8 STRIDE threats and mitigations.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Prototype Gateway Controls',
        toolUsed: 'Visual Studio Code (VS Code) + Python 3',
        instruction: 'Implement signature/expiry verification, scope checks, strict request size caps, and per-client rate limiting.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Automated Security Regression Suite',
        toolUsed: 'Python 3 (`pytest`)',
        instruction: 'Write automated tests for expired tokens, algorithm-none downgrade attempts, Broken Object Level Authorization (BOLA), and burst rate limits.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Threat Model & Residual Risk Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Document implemented controls, test evidence, and remaining residual risks (e.g., key rotation operations).'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Trust Boundaries & STRIDE', tasksSummary: 'Complete DFD and threat register.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Gateway Prototype', tasksSummary: 'Implement token validation, scopes, and rate limiter.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Security Tests & Report', tasksSummary: 'Run automated OWASP API checks and finalize report.' }
    ],
    deliverables: [
      'STRIDE Threat Model & Data-Flow Diagram',
      'Local API Gateway prototype + automated security test suite',
      'Security verification & residual-risk report'
    ],
    evaluationChecklist: [
      { id: 'it_sec_4_c1', criterion: 'Threat Model Depth', weightLabel: '30%', checkDetail: 'Maps concrete trust boundaries with specific mitigations per threat.' },
      { id: 'it_sec_4_c2', criterion: 'Automated Negative Tests', weightLabel: '35%', checkDetail: 'All BOLA, expired-token, and rate-limit tests fail closed (`401`/`403`/`429`).' },
      { id: 'it_sec_4_c3', criterion: 'Runtime Secret Handling', weightLabel: '15%', checkDetail: 'Uses ephemeral/env secrets—zero hardcoded keys in repo.' },
      { id: 'it_sec_4_c4', criterion: 'Residual Risk Honesty', weightLabel: '20%', checkDetail: 'Clearly states operational gaps not solved in the local prototype.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present the Data-Flow Diagram first so reviewers see where each control sits.',
      'Highlight automated BOLA tests—one of the top real-world API vulnerabilities.'
    ],
    advancedExtension:
      'Add mutual TLS (mTLS) certificate verification between the local gateway and downstream mock service.',
    reportApplicable: true,
    skillsPracticed: ['STRIDE Threat Modeling', 'Zero-Trust AuthZ', 'OWASP API Testing', 'Rate Limiting'],
    techStack: ['Python 3', 'VS Code', 'Diagrams.net', 'pytest'],
    expectedOutput: 'A STRIDE threat model paired with a local zero-trust gateway prototype and automated security test suite.',
    aiIntegrationNote: 'Use AI to check OWASP API Top 10 definitions, then implement and verify every exploit-prevention test locally.'
  }),

  // ===========================================================================
  // STREAM 1: IT & COMPUTER SCIENCE — Databases & Mobile Applications (4 projects)
  // ===========================================================================
  createProject({
    id: 'it_db_1',
    title: 'Normalized 3NF Relational Database & Query Suite for a College Library',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Databases & Mobile Applications',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Database Design & SQL Suite',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Flat spreadsheets for library books and borrowers cause duplicate author names, lost overdue logs, and broken counts. Design a Third Normal Form (3NF) SQLite database with constraints and 12 practical SQL reports.',
    fieldRelevance:
      'Builds rock-solid relational modeling, foreign-key integrity, and SQL aggregation skills required in virtually every CS, BCA, and analytics curriculum.',
    learningOutcomes: [
      'Normalize repeating book/borrower attributes into clean 3NF tables.',
      'Enforce `PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, and `UNIQUE` constraints in SQLite.',
      'Write multi-table `JOIN`, `GROUP BY`, and overdue-fine queries.'
    ],
    prerequisites: ['Basic spreadsheet tables', 'Introductory SQL `SELECT` syntax'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.sqlite,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.vscode
    ],
    dataAndSourcesGuidance:
      'Author SQL `INSERT` scripts for 15 fictional books, 8 fictional members (`Member-001` etc.), and 20 borrow/return transactions. Never store real student phone numbers or addresses.',
    safetyAndEthicsNote:
      'Use synthetic member codes and fictional book records only.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draw Entity-Relationship Diagram (ERD)',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Model `Authors`, `Books`, `BookCopies`, `Members`, and `Loans` with 1-to-many and many-to-many bridge relationships.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Write Schema DDL & Seed Data',
        toolUsed: 'SQLite / DB Browser for SQLite',
        instruction: 'Enable `PRAGMA foreign_keys = ON;`, create tables with `CHECK (return_date >= borrow_date)` constraints, and insert fictional rows.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Author 12 Analytical SQL Queries',
        toolUsed: 'Visual Studio Code (VS Code) + SQLite',
        instruction: 'Write queries for top-borrowed genres, currently overdue copies, member borrowing history, and unborrowed inventory.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Test Constraint Violations',
        toolUsed: 'SQLite / DB Browser for SQLite',
        instruction: 'Verify the database rejects negative copy counts or orphan loan references cleanly.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'ERD & 3NF Schema', tasksSummary: 'Finalize ERD, DDL script, and synthetic seed rows.' },
      { timeframe: 'Week 2', milestoneTitle: 'SQL Queries & Verification', tasksSummary: 'Write 12 queries, test constraints, and document outputs.' }
    ],
    deliverables: [
      'ERD diagram image + `schema.sql` + `seed.sql`',
      '`queries.sql` with 12 documented SQL reports and sample output',
      'Short normalization walkthrough explaining 1NF -> 2NF -> 3NF steps'
    ],
    evaluationChecklist: [
      { id: 'it_db_1_c1', criterion: '3NF Integrity', weightLabel: '30%', checkDetail: 'No transitive dependencies or comma-separated multi-value columns.' },
      { id: 'it_db_1_c2', criterion: 'Active Constraints', weightLabel: '25%', checkDetail: 'Foreign keys and `CHECK` rules actively reject invalid inserts.' },
      { id: 'it_db_1_c3', criterion: 'Query Correctness', weightLabel: '25%', checkDetail: 'All 12 `JOIN`/`GROUP BY` queries return exact expected counts.' },
      { id: 'it_db_1_c4', criterion: 'ERD Clarity', weightLabel: '20%', checkDetail: 'Diagram clearly shows cardinality (`1:N`, `M:N`) and key columns.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show one bad flat spreadsheet row side-by-side with your 3NF tables to demonstrate why normalization prevents update anomalies.',
      'Include expected row outputs directly in your README.'
    ],
    advancedExtension:
      'Add SQL triggers or views to automatically compute available copies per book title.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Database design projects are best presented with an ERD, SQL scripts, constraint test logs, and query output tables.',
    skillsPracticed: ['Database Normalization (3NF)', 'ERD Modeling', 'SQL Joins & Aggregations', 'Data Integrity Constraints'],
    techStack: ['SQLite', 'SQL', 'Diagrams.net', 'VS Code'],
    expectedOutput: 'A 3NF SQLite library schema with ERD, synthetic seed data, and 12 verified SQL queries.',
    aiIntegrationNote: 'Use AI to check normalization theory questions, then write and execute every SQL query in SQLite yourself.'
  }),

  createProject({
    id: 'it_db_2',
    title: 'Mobile-First Personal Expense & Budget Tracker PWA',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Databases & Mobile Applications',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Mobile-Ready Web App',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Students want a fast, private expense tracker that works smoothly on phones without uploading bank details to unknown servers. Build a mobile-first web app storing categorized expenses locally with monthly summary charts.',
    fieldRelevance:
      'Combines mobile touch UI design, local structured storage, form validation, and CSV export—core skills for mobile/PWA developers.',
    learningOutcomes: [
      'Design thumb-friendly mobile forms, quick-add chips, and responsive tables.',
      'Model categorized transactions (`Food`, `Travel`, `Books`, `Utilities`) in structured local storage.',
      'Implement CSV export and monthly category budget progress bars.'
    ],
    prerequisites: ['React or JavaScript fundamentals', 'Responsive CSS'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.figma,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Create a sample 30-row simulated monthly expense JSON file for testing charts and CSV export. Never connect real bank APIs or store account numbers.',
    safetyAndEthicsNote:
      'Keep all transaction entries purely fictional and local to the browser; do not ask for real UPI IDs, card numbers, or bank logins.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Prototype Mobile Screens',
        toolUsed: 'Figma (Starter Plan)',
        instruction: 'Design 375px phone screens for Quick Add Expense, Monthly Category Bars, and Transaction List.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Local Storage & CRUD',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Build add, edit, delete, month filter, and category budget limit persistence with numeric input validation.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Add Category Chart & CSV Export',
        toolUsed: 'VS Code + LibreOffice Calc',
        instruction: 'Compute category totals, display warning bars at >=85% budget, and verify exported CSV opens cleanly in LibreOffice Calc.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Mobile Wireframe & Schema', tasksSummary: 'Design phone UI and transaction validation rules.' },
      { timeframe: 'Week 2', milestoneTitle: 'CRUD & Budget Bars', tasksSummary: 'Implement persistent local storage and monthly filter.' },
      { timeframe: 'Week 3', milestoneTitle: 'CSV Export & Mobile QA', tasksSummary: 'Test exported CSV in LibreOffice Calc and verify touch usability.' }
    ],
    deliverables: [
      'Mobile-responsive web/PWA source code',
      'Sample simulated 30-row import/export CSV',
      'Mobile viewport screenshots and setup README'
    ],
    evaluationChecklist: [
      { id: 'it_db_2_c1', criterion: 'Mobile Ergonomics', weightLabel: '30%', checkDetail: 'Clean 375px layout, >=44px tap targets, no horizontal scroll.' },
      { id: 'it_db_2_c2', criterion: 'Numeric Validation', weightLabel: '25%', checkDetail: 'Rejects negative/NaN amounts and empty categories with clear inline errors.' },
      { id: 'it_db_2_c3', criterion: 'Accurate Aggregations', weightLabel: '25%', checkDetail: 'Category totals and remaining budget math update immediately on edit/delete.' },
      { id: 'it_db_2_c4', criterion: 'CSV Portability', weightLabel: '20%', checkDetail: 'Exported CSV escapes commas/quotes cleanly and opens in Calc/Sheets.' }
    ],
    presentationAndPortfolioGuidance: [
      'Demo the app in mobile DevTools view (375×812) and show CSV export opening in a spreadsheet.',
      'Highlight privacy-first local storage design.'
    ],
    advancedExtension:
      'Support recurring monthly templates (e.g., hostel rent or transit pass) and dark-mode contrast tuning.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Best documented via mobile UI wireframes, feature demo screenshots, and a technical README.',
    skillsPracticed: ['Mobile-First UI', 'Local Structured Storage', 'CSV Serialization', 'Input Validation'],
    techStack: ['React / TypeScript', 'Tailwind CSS', 'VS Code', 'Figma'],
    expectedOutput: 'A mobile-first local expense & budget tracker with category progress bars and CSV export.',
    aiIntegrationNote: 'Use AI to review CSV RFC-4180 escaping rules, then verify exported files in LibreOffice Calc yourself.'
  }),

  createProject({
    id: 'it_db_3',
    title: 'SQL Query Performance, Indexing & Execution-Plan Benchmark Study',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Databases & Mobile Applications',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Database Performance Study',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Applications slow down drastically as tables grow from 100 rows to 500,000 rows due to full table scans. Benchmark real query execution plans (`EXPLAIN ANALYZE`) across B-Tree, composite, and partial indexes.',
    fieldRelevance:
      'Bridges classroom database theory with production performance tuning for backend, data engineering, and DBA roles.',
    learningOutcomes: [
      'Generate 250,000–500,000 realistic synthetic order rows efficiently.',
      'Read `Seq Scan` vs. `Index Scan` vs. `Bitmap Index Scan` in PostgreSQL `EXPLAIN ANALYZE`.',
      'Measure both read speedup and write/storage overhead of extra indexes.'
    ],
    prerequisites: ['SQL joins & filtering', 'Basic PostgreSQL or SQLite installation'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.postgresql,
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Use a Python script or PostgreSQL `generate_series()` to populate 300,000 fictional e-commerce orders (`customer_id`, `status`, `region`, `created_at`, `total_amount`).',
    safetyAndEthicsNote:
      'Run benchmarks strictly on your local PostgreSQL/SQLite instance with synthetic rows.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Seed 300,000 Synthetic Order Rows',
        toolUsed: 'PostgreSQL / Python 3',
        instruction: 'Create `orders` table with zero secondary indexes and seed 300,000 synthetic rows.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Capture Baseline Execution Plans',
        toolUsed: 'PostgreSQL (`EXPLAIN ANALYZE`)',
        instruction: 'Run 5 representative queries (date range, status+region filter, customer history, `LIKE` wildcard) and record baseline execution time and buffer reads.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Test Single, Composite & Partial Indexes',
        toolUsed: 'PostgreSQL',
        instruction: 'Add targeted indexes one at a time, testing column-order selectivity (`(region, status)` vs. `(status, region)`) and measuring `INSERT` overhead.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Chart Speedup vs. Index Size',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compile before/after latency and `pg_relation_size` tables into an engineering benchmark brief.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Schema & 300k Seed', tasksSummary: 'Seed synthetic rows and capture baseline `EXPLAIN ANALYZE`.' },
      { timeframe: 'Week 2', milestoneTitle: 'Index Experiments', tasksSummary: 'Test composite column order, partial indexes, and `LIKE` traps.' },
      { timeframe: 'Week 3', milestoneTitle: 'Write-Overhead & Brief', tasksSummary: 'Measure insert trade-offs and write benchmark report.' }
    ],
    deliverables: [
      'Reproducible SQL setup & benchmark scripts',
      'Before/after `EXPLAIN ANALYZE` logs for 5 queries',
      'Benchmark comparison report with index-size vs. latency chart'
    ],
    evaluationChecklist: [
      { id: 'it_db_3_c1', criterion: 'Realistic Scale', weightLabel: '20%', checkDetail: 'Tested on >=100,000 synthetic rows so planner choices are meaningful.' },
      { id: 'it_db_3_c2', criterion: 'Plan Interpretation', weightLabel: '35%', checkDetail: 'Correctly explains why one index was chosen and another ignored (`Seq Scan`).' },
      { id: 'it_db_3_c3', criterion: 'Trade-Off Analysis', weightLabel: '25%', checkDetail: 'Reports index disk size and bulk insert slowdown alongside read gains.' },
      { id: 'it_db_3_c4', criterion: 'Reproducibility', weightLabel: '20%', checkDetail: 'Anyone can re-run the SQL scripts locally.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the non-indexed `LIKE "%term%"` trap and how composite index column order works.',
      'Present exact milliseconds (`412 ms -> 1.8 ms`) from your local test logs.'
    ],
    advancedExtension:
      'Benchmark a GIN trigram index (`pg_trgm`) for substring text search vs. standard B-Tree.',
    reportApplicable: true,
    skillsPracticed: ['PostgreSQL EXPLAIN ANALYZE', 'B-Tree & Composite Indexing', 'Query Tuning', 'Benchmarking'],
    techStack: ['PostgreSQL', 'Python 3', 'LibreOffice Calc'],
    expectedOutput: 'A quantitative SQL indexing benchmark report backed by 300,000-row `EXPLAIN ANALYZE` measurements.',
    aiIntegrationNote: 'Use AI to understand query-planner node names, then run and read every `EXPLAIN ANALYZE` output on your own machine.'
  }),

  createProject({
    id: 'it_db_4',
    title: 'Analytical Star-Schema Data Warehouse & Idempotent ETL Prototype',
    streamId: 'it_cs',
    streamLabel: 'IT & Computer Science',
    specialization: 'Databases & Mobile Applications',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'System Architecture Prototype',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Operational databases mix transactional updates with heavy reporting queries, and naive daily ETL jobs duplicate rows when re-run after failures. Build an idempotent Python ETL pipeline loading a Star Schema warehouse (`fact_sales`, `dim_product`, `dim_date`, `dim_store`).',
    fieldRelevance:
      'Teaches dimensional modeling (Kimball Star Schema), data quality gates, and idempotency—foundational Data Engineering & MCA/M.Tech skills.',
    learningOutcomes: [
      'Model fact and dimension tables separating transactional normalization from OLAP analytics.',
      'Build idempotent `UPSERT` / partition-replace ingestion that survives re-runs with zero duplicates.',
      'Implement automated row-count and null-check data quality assertions.'
    ],
    prerequisites: ['Intermediate SQL', 'Python data processing basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_local,
      VERIFIED_TOOLS.postgresql,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.vscode
    ],
    dataAndSourcesGuidance:
      'Generate 30 daily fictional batch CSV drops (`day_01.csv` to `day_30.csv`) containing intentional dirty rows (duplicate transaction IDs, negative prices, unknown store codes) to test quarantine handling.',
    safetyAndEthicsNote:
      'All store names, product SKUs, and customer IDs must be synthetic; verify quarantine tables capture bad rows rather than silently dropping revenue.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design Star Schema & Lineage Diagram',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Draw `fact_sales` grain, surrogate keys, `dim_date`, `dim_product`, `dim_store`, and the staging -> quarantine -> warehouse flow.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Synthetic Batch Generator',
        toolUsed: 'Python 3 + VS Code',
        instruction: 'Emit 30 daily CSVs containing clean sales plus 5% malformed records for automated rejection testing.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Implement Idempotent ETL & Quality Gates',
        toolUsed: 'Python 3 + PostgreSQL (or SQLite)',
        instruction: 'Load staging, route invalid rows to `etl_quarantine`, and upsert clean facts into `fact_sales`.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Verify Re-Run Idempotency & OLAP Queries',
        toolUsed: 'PostgreSQL / SQLite',
        instruction: 'Run Day 15 twice back-to-back and assert identical row counts and revenue sums, then run 5 analytical rollups.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Star Schema & Dirty Data Generator', tasksSummary: 'Design schema diagram and 30-day batch generator.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'ETL + Quarantine Layer', tasksSummary: 'Implement validation gates and idempotent upsert pipeline.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Idempotency Tests & Docs', tasksSummary: 'Verify duplicate re-runs and document analytical views.' }
    ],
    deliverables: [
      'Star Schema ERD & ETL lineage diagram',
      'Idempotent Python ETL codebase + data quality test suite',
      'Analytical SQL query pack + sample quarantine audit log'
    ],
    evaluationChecklist: [
      { id: 'it_db_4_c1', criterion: 'True Idempotency', weightLabel: '35%', checkDetail: 'Automated test re-runs the same batch twice without duplicating fact rows.' },
      { id: 'it_db_4_c2', criterion: 'Quarantine & Data Quality', weightLabel: '25%', checkDetail: 'Invalid rows are logged with error reasons instead of crashing or corrupting sums.' },
      { id: 'it_db_4_c3', criterion: 'Star Schema Clarity', weightLabel: '20%', checkDetail: 'Clear grain definition and clean separation of facts vs. dimensions.' },
      { id: 'it_db_4_c4', criterion: 'Analytical Queries', weightLabel: '20%', checkDetail: 'Month-over-month and store-category rollups run cleanly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk interviewers through what happens if the ETL crashes mid-batch and restarts—this proves production thinking.',
      'Show your quarantine log catching bad synthetic records.'
    ],
    advancedExtension:
      'Add Slowly Changing Dimension Type 2 (SCD2) history tracking on `dim_product` price tiers.',
    reportApplicable: true,
    skillsPracticed: ['Star Schema Modeling', 'Idempotent ETL', 'Data Quality Gates', 'Analytical SQL'],
    techStack: ['Python 3', 'PostgreSQL / SQLite', 'Diagrams.net', 'VS Code'],
    expectedOutput: 'An idempotent Star Schema warehouse prototype with automated duplicate-run tests and quarantine logging.',
    aiIntegrationNote: 'Use AI to review SCD2 vs. SCD1 concepts, then write and verify your idempotency test assertions directly.'
  }),

  // ===========================================================================
  // STREAM 2: CORE ENGINEERING & ELECTRONICS — Electronics, Embedded & IoT (4 projects)
  // ===========================================================================
  createProject({
    id: 'eng_ece_1',
    title: 'Digital Logic Traffic Signal & 7-Segment Counter Simulation',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Electronics, Embedded & IoT (ECE/EEE)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Virtual Circuit Prototype',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Students learning Digital Electronics often struggle to connect truth tables and Karnaugh maps with real timing behavior. Simulate a safe 2-way pedestrian-aware traffic state machine with a countdown 7-segment display in the browser.',
    fieldRelevance:
      'Connects ECE, EEE, and Polytechnic digital logic theory (flip-flops, state tables, BCD counters) to an interactive visual prototype with zero hardware cost.',
    learningOutcomes: [
      'Derive state transition tables and Karnaugh-map minimized logic expressions.',
      'Simulate sequential clock pulses, BCD counting, and LED signal timing safely.',
      'Verify zero unsafe conflicting green states via state-table testing.'
    ],
    prerequisites: ['Basic binary numbers & AND/OR/NOT gates', 'High-school physics circuit basics'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.wokwi,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use browser-based simulation components (virtual clock, logic gates/flip-flops or simulated microcontroller timer, 7-segment display, virtual LEDs). No physical mains wiring required.',
    safetyAndEthicsNote:
      'Simulation-only project—never experiment with AC mains voltage or unisolated household power lines.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draft State Diagram & Truth Table',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Define 4 states (`NS_GREEN`, `NS_YELLOW`, `EW_GREEN`, `EW_YELLOW`), binary encodings, and safety invariants.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Minimize Logic / Timer Rules',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Simplify output boolean functions via K-maps or state-transition pseudocode.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build & Test Browser Simulation',
        toolUsed: 'Wokwi / Tinkercad Circuits',
        instruction: 'Wire virtual Red/Yellow/Green LEDs, current-limiting resistors, and a 7-segment countdown display; verify every transition step.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Record State Verification Table',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Test pedestrian button override and confirm both directions never show Green simultaneously.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'State Table & K-Maps', tasksSummary: 'Complete state diagram and minimized logic equations.' },
      { timeframe: 'Week 2', milestoneTitle: 'Virtual Build & Verification', tasksSummary: 'Simulate circuit in browser and document safety tests.' }
    ],
    deliverables: [
      'State transition diagram & truth table sheet',
      'Shareable/exported virtual circuit schematic & code/netlist',
      'Verification log proving mutually exclusive Green states'
    ],
    evaluationChecklist: [
      { id: 'eng_ece_1_c1', criterion: 'State Safety Invariant', weightLabel: '35%', checkDetail: 'Both roads never turn green at the same clock tick.' },
      { id: 'eng_ece_1_c2', criterion: 'Logic Accuracy', weightLabel: '25%', checkDetail: 'Truth table and K-map expressions match simulated LED behavior.' },
      { id: 'eng_ece_1_c3', criterion: 'Countdown Sync', weightLabel: '20%', checkDetail: '7-segment counter resets cleanly at phase boundaries.' },
      { id: 'eng_ece_1_c4', criterion: 'Documentation', weightLabel: '20%', checkDetail: 'Schematic labels resistor values and pin mappings clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk reviewers from the truth table straight into the live browser simulation.',
      'Mention current-limiting resistor math (`(5V - 2V) / 15mA ≈ 220Ω`)—interviewers love fundamentals.'
    ],
    advancedExtension:
      'Add an emergency-vehicle priority interrupt input that smoothly transitions active green via yellow before clearing.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Digital hardware simulations are best documented with state diagrams, truth tables, schematic screenshots, and a verification table.',
    skillsPracticed: ['Finite State Machines', 'Boolean Logic & K-Maps', 'Circuit Simulation', 'Safety Invariants'],
    techStack: ['Wokwi / Tinkercad Circuits', 'Diagrams.net', 'Digital Logic'],
    expectedOutput: 'A verified browser-simulated 2-way traffic controller with 7-segment countdown and safety state proofs.',
    aiIntegrationNote: 'Use AI to double-check K-map groupings, then verify every row in the live simulator.'
  }),

  createProject({
    id: 'eng_ece_2',
    title: 'Simulated Smart Classroom Temperature & Lighting Controller (Embedded)',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Electronics, Embedded & IoT (ECE/EEE)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Embedded Simulation Prototype',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Empty classrooms frequently waste electricity on fans and lights. Build a browser-simulated microcontroller controller using LDR light, PIR motion, and DHT22 temperature sensors with hysteresis to prevent relay chatter.',
    fieldRelevance:
      'Demonstrates analog-to-digital sensing, PWM/relay control, hysteresis filtering, and power-saving embedded state machines.',
    learningOutcomes: [
      'Interface virtual digital/analog sensors (LDR, PIR, DHT22) in C/C++.',
      'Implement temperature hysteresis (`on > 28°C`, `off < 26°C`) to prevent rapid oscillation.',
      'Simulate occupancy timeout logic and log energy-saving duty cycles.'
    ],
    prerequisites: ['Basic C/C++ programming', 'Ohm’s law and microcontroller GPIO concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.wokwi,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Use virtual sensor sliders inside Wokwi/Tinkercad to test bright/dark daylight, occupied/empty room, and hot/cool temperature combinations across 8 test cases.',
    safetyAndEthicsNote:
      'Keep relay control strictly simulated in software; real 230V AC appliance switching requires certified opto-isolated modules and licensed supervision.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design Pin Map & Control State Machine',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Draw pin connections (ESP32/Arduino Uno, DHT22, LDR divider, PIR, 16x2 LCD/OLED, indicator LEDs) and hysteresis thresholds.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Write Non-Blocking Sensor Loop',
        toolUsed: 'Wokwi / VS Code (C++)',
        instruction: 'Use `millis()` non-blocking timers instead of `delay()` so motion interrupts and manual override buttons respond immediately.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Test Hysteresis & Edge Cases',
        toolUsed: 'Wokwi / Tinkercad Circuits',
        instruction: 'Sweep virtual temperature up and down across 26–28°C and log serial telemetry confirming zero relay chatter.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Wiring & Pinout', tasksSummary: 'Finalize virtual schematic and sensor calibration math.' },
      { timeframe: 'Week 2', milestoneTitle: 'Non-Blocking Firmware', tasksSummary: 'Implement `millis()` loop, hysteresis, and LCD status output.' },
      { timeframe: 'Week 3', milestoneTitle: '8-Case QA & Docs', tasksSummary: 'Record serial logs across 8 simulated environmental scenarios.' }
    ],
    deliverables: [
      'Simulated microcontroller schematic + C/C++ firmware',
      'Serial telemetry test log covering 8 scenarios',
      'Pinout & state-transition documentation'
    ],
    evaluationChecklist: [
      { id: 'eng_ece_2_c1', criterion: 'Non-Blocking Timing', weightLabel: '25%', checkDetail: 'Uses `millis()` rather than blocking multi-second `delay()` calls.' },
      { id: 'eng_ece_2_c2', criterion: 'Hysteresis Behavior', weightLabel: '30%', checkDetail: 'Demonstrates clean dead-band between turn-on and turn-off thresholds.' },
      { id: 'eng_ece_2_c3', criterion: 'Manual Override', weightLabel: '25%', checkDetail: 'Physical/virtual override switch works cleanly regardless of sensor state.' },
      { id: 'eng_ece_2_c4', criterion: 'Safety Framing', weightLabel: '20%', checkDetail: 'Documents opto-isolation and low-voltage safety notes clearly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Demonstrate the hysteresis dead-band live using the Wokwi temperature slider.',
      'Explain why replacing `delay()` with `millis()` prevents missed button presses.'
    ],
    advancedExtension:
      'Compute a simulated kWh daily energy-saved estimate logged over Serial JSON.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Embedded prototypes are best presented via schematic, firmware source, serial test logs, and pinout tables.',
    skillsPracticed: ['Embedded C/C++', 'Non-Blocking Firmware', 'Sensor Hysteresis', 'Circuit Simulation'],
    techStack: ['Wokwi / Tinkercad', 'Arduino / ESP32 C++', 'Diagrams.net'],
    expectedOutput: 'A simulated smart classroom energy controller with hysteresis, `millis()` timing, and serial test logs.',
    aiIntegrationNote: 'Use AI to check voltage-divider math for the LDR, then test sensor thresholds interactively in Wokwi.'
  }),

  createProject({
    id: 'eng_ece_3',
    title: 'Solar PV + Battery Dispatch & Electricity Tariff Cost Optimizer',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Electronics, Embedded & IoT (ECE/EEE)',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Engineering Simulation Model',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Rooftop solar generation peaks at midday while building load and time-of-use (ToU) grid tariffs peak in the evening. Build a Python simulation optimizing when to charge/discharge a battery bank to minimize daily grid electricity cost while respecting battery depth-of-discharge limits.',
    fieldRelevance:
      'Combines power engineering, energy storage constraints, and numerical optimization—directly relevant to EEE, Energy Engineering, and EV/grid careers.',
    learningOutcomes: [
      'Model hourly solar generation, building load, and round-trip battery efficiency (`90%`).',
      'Enforce state-of-charge (SoC `20%–90%`) and max charge/discharge rate limits.',
      'Quantify cost savings across rule-based vs. linear-programming dispatch.'
    ],
    prerequisites: ['Basic kW vs. kWh energy units', 'Introductory Python & spreadsheets'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Construct a 24-hour hourly CSV (`solar_kw`, `load_kw`, `tariff_inr_per_kwh`) modeled on typical sunny vs. cloudy days using realistic residential/campus assumptions.',
    safetyAndEthicsNote:
      'Software simulation only—clearly label assumed battery capacity, inverter efficiency, and tariff rates as educational benchmarks.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 24-Hour Load & Solar Profiles',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Create hourly curves for a sunny day and a cloudy day with peak/off-peak ToU tariff tiers.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Code Rule-Based Baseline Dispatch',
        toolUsed: 'Python / Google Colab',
        instruction: 'Simulate naive solar self-consumption (charge excess solar, discharge on deficit) and compute daily grid cost.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Implement Tariff-Aware Linear Optimization',
        toolUsed: 'Python / Google Colab (`scipy.optimize.linprog`)',
        instruction: 'Minimize total grid bill subject to energy balance, SoC bounds (`20%–90%`), and inverter kW caps.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compare Scenarios & Battery Aging Trade-Off',
        toolUsed: 'Python / Google Colab + Google Docs',
        instruction: 'Plot hourly SoC, grid import, and cost savings (%) across 3 battery sizes.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Energy Profiles & Physics Constraints', tasksSummary: 'Create 24-hour CSVs and define SoC/efficiency equations.' },
      { timeframe: 'Week 2', milestoneTitle: 'Baseline vs. LP Optimizer', tasksSummary: 'Implement rule-based and `linprog` dispatch models.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Sensitivity & Report', tasksSummary: 'Compare sunny vs. cloudy days and write engineering summary.' }
    ],
    deliverables: [
      'Colab/Python microgrid dispatch simulator',
      'Hourly SoC & grid-import comparison charts',
      'Technical summary reporting savings and battery sizing trade-offs'
    ],
    evaluationChecklist: [
      { id: 'eng_ece_3_c1', criterion: 'Energy Conservation Check', weightLabel: '30%', checkDetail: 'Hourly supply + discharge strictly equals load + charge + losses.' },
      { id: 'eng_ece_3_c2', criterion: 'Physical Bounds Enforced', weightLabel: '25%', checkDetail: 'SoC stays within `20%–90%` and never exceeds inverter kW limit.' },
      { id: 'eng_ece_3_c3', criterion: 'Baseline Benchmark', weightLabel: '25%', checkDetail: 'Reports honest % cost difference between no-battery, rule-based, and LP.' },
      { id: 'eng_ece_3_c4', criterion: 'Sensitivity Test', weightLabel: '20%', checkDetail: 'Evaluates both sunny and cloudy profiles.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the stacked 24-hour dispatch chart—engineers immediately understand solar peak charging vs. evening peak shaving.',
      'Highlight energy balance verification (`sum(inputs) == sum(outputs)`).'
    ],
    advancedExtension:
      'Add a 30-day multi-weather Monte Carlo simulation to estimate annual payback period of the battery bank.',
    reportApplicable: true,
    skillsPracticed: ['Microgrid Energy Balance', 'Linear Programming Optimization', 'Battery Constraints', 'Python Modeling'],
    techStack: ['Python', 'SciPy / NumPy', 'Google Colab', 'LibreOffice Calc'],
    expectedOutput: 'A constraint-verified solar+battery dispatch optimizer comparing rule-based vs. optimal tariff savings.',
    aiIntegrationNote: 'Use AI to review `scipy.optimize.linprog` matrix setup, then verify energy balance equations numerically on every hour.'
  }),

  createProject({
    id: 'eng_ece_4',
    title: '4-Bit Pipelined ALU Design & Hazard Verification Study',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Electronics, Embedded & IoT (ECE/EEE)',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Hardware Design & Verification',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Combinational arithmetic units limit clock speed as word width and pipeline depth grow, while pipelining introduces data hazards. Design and simulate a 4-stage arithmetic pipeline with forwarding/stall verification.',
    fieldRelevance:
      'Prepares VLSI, Embedded Systems, and M.Tech ECE students for RTL design and verification roles.',
    learningOutcomes: [
      'Partition a fetch -> decode -> execute -> writeback datapath across clock registers.',
      'Detect and resolve read-after-write (RAW) hazards via forwarding muxes.',
      'Write a self-checking testbench comparing pipelined output against a golden reference model.'
    ],
    prerequisites: ['Digital logic & flip-flops', 'Introductory Verilog or hardware state concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Author a directed + pseudo-random sequence of 50 ALU instructions (`ADD`, `SUB`, `AND`, `OR`, `XOR`, `SLT`) including back-to-back dependent operands to stress hazard forwarding.',
    safetyAndEthicsNote:
      'Pure RTL simulation and verification; focus on deterministic reproducible testbench pass/fail assertions.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draw Datapath & Forwarding Mux Diagram',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Map pipeline registers (`IF/ID`, `ID/EX`, `EX/WB`) and forwarding paths from `EX/WB` back to ALU inputs.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Golden Software Model & RTL',
        toolUsed: 'Visual Studio Code (VS Code)',
        instruction: 'Write RTL modules (Verilog with Icarus Verilog/Verilator locally or cycle-accurate Python model) for both unpipelined reference and 4-stage pipeline.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Self-Checking Hazard Testbench',
        toolUsed: 'VS Code Terminal',
        instruction: 'Verify all 50 instruction sequences including zero-flag, overflow, and back-to-back RAW dependencies pass with 0 mismatches.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Document Timing & CPI Analysis',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Calculate theoretical critical-path speedup and Cycles Per Instruction (CPI) under hazard stalls.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Datapath Diagram', tasksSummary: 'Finalize instruction set encoding and forwarding architecture.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'RTL & Golden Model', tasksSummary: 'Implement pipeline stages, hazard unit, and reference checker.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Testbench & Report', tasksSummary: 'Run 50-vector verification and document CPI metrics.' }
    ],
    deliverables: [
      'Pipeline datapath & hazard forwarding diagram',
      'RTL / cycle-accurate code + self-checking testbench',
      'Verification & CPI analysis report'
    ],
    evaluationChecklist: [
      { id: 'eng_ece_4_c1', criterion: 'Self-Checking Verification', weightLabel: '35%', checkDetail: 'Automated testbench compares every cycle against golden model automatically.' },
      { id: 'eng_ece_4_c2', criterion: 'RAW Hazard Coverage', weightLabel: '30%', checkDetail: 'Back-to-back dependent instructions produce exact expected register results.' },
      { id: 'eng_ece_4_c3', criterion: 'Edge Flag Accuracy', weightLabel: '15%', checkDetail: 'Zero, carry, and signed overflow flags verified on boundary inputs.' },
      { id: 'eng_ece_4_c4', criterion: 'Architecture Clarity', weightLabel: '20%', checkDetail: 'Diagram clearly labels pipeline registers and mux select signals.' }
    ],
    presentationAndPortfolioGuidance: [
      'Walk through a waveform or cycle-by-cycle trace showing forwarding resolving a RAW dependency without stalling.',
      'Highlight self-checking golden-model verification—crucial for VLSI verification interviews.'
    ],
    advancedExtension:
      'Add a 1-cycle load-use stall controller and measure resulting CPI impact across a sample loop.',
    reportApplicable: true,
    skillsPracticed: ['RTL Pipelining', 'Hazard Forwarding', 'Self-Checking Testbenches', 'Computer Architecture'],
    techStack: ['Verilog / Cycle-Accurate Python', 'VS Code', 'Diagrams.net'],
    expectedOutput: 'A verified 4-stage ALU pipeline with forwarding unit and automated golden-model testbench.',
    aiIntegrationNote: 'Use AI to review forwarding mux conditions, then verify every cycle trace in your own testbench.'
  }),

  // ===========================================================================
  // STREAM 2: CORE ENGINEERING & ELECTRONICS — Mechanical, EV & Robotics (4 projects)
  // ===========================================================================
  createProject({
    id: 'eng_mech_1',
    title: 'Parametric 3D Ergonomic Laptop/Book Stand CAD Model & Drawing',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Mechanical, EV & Robotics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'CAD Prototype & Engineering Drawing',
    estimatedDuration: '2 Weeks',
    problemStatement:
      'Studying for long hours on flat desks strains students’ necks and wrists. Design a foldable, ventilated ergonomic stand with parametric dimensions and a clean orthographic engineering drawing.',
    fieldRelevance:
      'Introduces 3D CAD modeling, geometric constraints, clearances, and basic static load estimation for Mechanical, Industrial, and Polytechnic students.',
    learningOutcomes: [
      'Model interlocking 3D parts with proper slot tolerances (`0.3–0.5 mm` clearance).',
      'Calculate center-of-gravity stability for a 1.8 kg textbook or laptop at 25° tilt.',
      'Export a labeled orthographic drawing (Front, Top, Side views with key dimensions).'
    ],
    prerequisites: ['Basic geometry & trigonometry', 'No prior CAD required'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.tinkercad,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Measure a standard textbook or laptop footprint (e.g., `320 × 220 mm`, `1.8 kg`) and specify material assumptions (e.g., 4 mm plywood or 3D-printed PLA).',
    safetyAndEthicsNote:
      'Keep fabrication virtual or use safe cardboard mockups—avoid power saws or laser cutters without certified workshop supervision.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compute Ergonomic Angle & Stability Math',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Use trigonometry (`sin`/`cos`) to check tip-over center-of-gravity margin and front lip height at 20° and 30° tilt.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 3D Parametric Parts',
        toolUsed: 'Tinkercad 3D (or FreeCAD)',
        instruction: 'Model left/right side ribs, crossbars with interlocking slots, and airflow ventilation cutouts.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Verify Fit Clearance & Export Drawing',
        toolUsed: 'Tinkercad / Google Docs',
        instruction: 'Check slot-to-tab clearance (`0.4 mm`), capture Front/Side/Isometric views, and annotate dimensions.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Ergonomic & CG Math', tasksSummary: 'Compute tilt geometry, load distribution, and sketch dimensions.' },
      { timeframe: 'Week 2', milestoneTitle: '3D CAD & Orthographic Sheet', tasksSummary: 'Complete 3D interlocking model and labeled dimension sheet.' }
    ],
    deliverables: [
      'Exported STL/STEP or CAD screenshots (Isometric + 3 orthographic views)',
      'Stability & tolerance calculation sheet',
      'Optional safe cardboard scale mockup photo'
    ],
    evaluationChecklist: [
      { id: 'eng_mech_1_c1', criterion: 'Interlocking Clearance', weightLabel: '30%', checkDetail: 'Specifies realistic assembly clearance (`0.3–0.5 mm`) rather than zero-gap interference.' },
      { id: 'eng_mech_1_c2', criterion: 'Tip-Over Stability', weightLabel: '25%', checkDetail: 'Center of gravity stays well inside the base footprint.' },
      { id: 'eng_mech_1_c3', criterion: 'Dimensioned Views', weightLabel: '25%', checkDetail: 'Front, side, and top views include units (`mm`) and wall thickness.' },
      { id: 'eng_mech_1_c4', criterion: 'Manufacturability', weightLabel: '20%', checkDetail: 'Avoids impossible overhangs or fragile thin edges (<3 mm).' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your exploded assembly view alongside the tip-over trigonometry calculation.',
      'Explain why slot tolerance prevents parts from binding during assembly.'
    ],
    advancedExtension:
      'Add a 3-notch adjustable tilt mechanism and run a simple bending-stress hand calculation on the crossbar.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Mechanical CAD prototypes are best documented with orthographic drawings, tolerance notes, and stability calculations.',
    skillsPracticed: ['3D CAD Modeling', 'Tolerance & Fit Design', 'Static Stability Math', 'Engineering Drawings'],
    techStack: ['Tinkercad / FreeCAD', 'LibreOffice Calc', 'Engineering Geometry'],
    expectedOutput: 'A dimensioned 3D ergonomic stand CAD assembly with assembly clearances and stability calculations.',
    aiIntegrationNote: 'Use AI to review trigonometry moment balance, then verify every CAD dimension in mm yourself.'
  }),

  createProject({
    id: 'eng_mech_2',
    title: 'Electric Two-Wheeler Range, Gradeability & Battery Sizing Simulator',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Mechanical, EV & Robotics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Engineering Simulation Model',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'EV brochures often quote idealized flat-road ranges that drop sharply on city slopes and headwinds. Build a longitudinal vehicle dynamics calculator modeling rolling resistance, aerodynamic drag, hill gradient, and regenerative braking.',
    fieldRelevance:
      'Directly applies Mechanical & Automotive physics (`F = ma + F_roll + F_aero + F_grade`) to modern Electric Vehicle powertrain sizing.',
    learningOutcomes: [
      'Calculate tractive force, wheel torque, and motor shaft power across speeds (`0–70 km/h`) and gradients (`0–12%`).',
      'Model usable battery energy (`kWh`) and real-world range under urban stop-go cycles.',
      'Compare how payload weight, tire pressure, and aero drag affect Wh/km consumption.'
    ],
    prerequisites: ['High-school mechanics (`F=mg sinθ`, power = `F·v`)', 'Basic spreadsheets or Python'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use standard published physical constants (`g = 9.81 m/s²`, air density `1.225 kg/m³`, typical scooter `CdA = 0.45 m²`, `Crr = 0.015`, simulated `2.5 kWh` pack) to model an illustrative 120 kg vehicle + 75 kg rider.',
    safetyAndEthicsNote:
      'Simulation and sizing only; never open or modify real lithium-ion battery packs outside certified EV labs.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build Force & Power Spreadsheet Check',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compute `F_roll`, `F_aero`, `F_grade`, and required motor power (W) at 20, 40, and 60 km/h on 0% and 8% slopes.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Simulate Speed-Time Drive Cycle',
        toolUsed: 'Python / Google Colab',
        instruction: 'Simulate a 10-minute synthetic urban stop-go velocity curve (1-second steps), integrating energy consumed and 15% regen recovery.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Plot Torque-Speed & Range Sensitivity',
        toolUsed: 'Python / Google Colab (`matplotlib`)',
        instruction: 'Plot Wh/km and estimated range vs. speed (25–75 km/h) and slope (0–10%), highlighting the aerodynamic `v³` penalty.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Force Balance Equations', tasksSummary: 'Verify static force and power math in Calc.' },
      { timeframe: 'Week 2', milestoneTitle: 'Drive-Cycle Integrator', tasksSummary: 'Implement 1-second velocity integration with drivetrain efficiency.' },
      { timeframe: 'Week 3', milestoneTitle: 'Sensitivity Plots & Brief', tasksSummary: 'Generate range curves and document sizing conclusions.' }
    ],
    deliverables: [
      'Vehicle dynamics spreadsheet + Python drive-cycle notebook',
      'Range vs. Speed and Power vs. Gradient charts',
      'EV sizing trade-off report'
    ],
    evaluationChecklist: [
      { id: 'eng_mech_2_c1', criterion: 'Dimensional Consistency', weightLabel: '30%', checkDetail: 'Cleanly converts `km/h` to `m/s` and `Watts·seconds` to `Wh`.' },
      { id: 'eng_mech_2_c2', criterion: 'Physical Accuracy', weightLabel: '30%', checkDetail: 'Captures quadratic drag force and cubic power growth with speed.' },
      { id: 'eng_mech_2_c3', criterion: 'Sensitivity Comparison', weightLabel: '20%', checkDetail: 'Quantifies range drop from gradient, extra rider weight, and high speed.' },
      { id: 'eng_mech_2_c4', criterion: 'Clear Assumptions', weightLabel: '20%', checkDetail: 'Lists `CdA`, `Crr`, drivetrain efficiency, and usable SoC assumptions transparently.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight why riding at 65 km/h cuts EV range far faster than 35 km/h due to `P_aero ∝ v³`.',
      'Use clean SI units throughout your slides.'
    ],
    advancedExtension:
      'Include motor peak-torque saturation limits and thermal derating above continuous power.',
    reportApplicable: true,
    skillsPracticed: ['EV Powertrain Physics', 'Drive-Cycle Simulation', 'Python Numerical Integration', 'Sensitivity Analysis'],
    techStack: ['Python', 'Google Colab', 'LibreOffice Calc'],
    expectedOutput: 'An EV two-wheeler drive-cycle simulator predicting real-world range across speed, slope, and payload.',
    aiIntegrationNote: 'Use AI to double-check unit conversions (`J` to `Wh`), then validate every equation against hand calculations.'
  }),

  createProject({
    id: 'eng_mech_3',
    title: '2D Differential-Drive Robot Path-Planning & Obstacle Avoidance Simulator',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Mechanical, EV & Robotics',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Robotics Software Simulation',
    estimatedDuration: '3–4 Weeks',
    problemStatement:
      'Warehouse robots must navigate around shelves without colliding or spinning sharply. Simulate a 2D differential-drive robot (`v_L`, `v_R`) combining A* grid path planning with smooth waypoint tracking.',
    fieldRelevance:
      'Connects mobile robotics kinematics (`unicycle/differential drive`) and graph path planning (`A*` vs. `Dijkstra`)—essential for Robotics, Mechatronics, and Automation roles.',
    learningOutcomes: [
      'Implement A* grid shortest-path search with obstacle inflation (robot safety radius).',
      'Translate waypoints into left/right wheel velocities `(v_L, v_R)` using kinematic equations.',
      'Benchmark path length, nodes expanded, and turning smoothness across obstacle maps.'
    ],
    prerequisites: ['2D trigonometry (`atan2`, `cos`, `sin`)', 'Basic Python programming'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Create 3 binary occupancy-grid maps (`20×20` to `40×40` matrices in Python) representing open floor, narrow corridor, and U-shaped dead-end warehouse layouts.',
    safetyAndEthicsNote:
      'Include obstacle inflation equal to robot radius + safety margin so simulated paths never clip shelf corners.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Implement Grid Map & Obstacle Inflation',
        toolUsed: 'Python / Google Colab',
        instruction: 'Build a `30×30` obstacle grid and inflate obstacle cells by 1 grid unit to enforce collision clearance.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compare Dijkstra vs. A* Planner',
        toolUsed: 'Python / VS Code',
        instruction: 'Implement both planners, counting expanded nodes and path distance across all 3 maps.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Simulate Differential-Drive Kinematics',
        toolUsed: 'Python (`matplotlib` plot/animation)',
        instruction: 'Compute wheel velocities `(v_L, v_R)` tracking waypoints with heading error controller and verify zero collisions.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Grid & Inflation', tasksSummary: 'Build 3 warehouse maps and safety-margin inflation.' },
      { timeframe: 'Week 2', milestoneTitle: 'A* vs. Dijkstra', tasksSummary: 'Implement planners and log node-expansion counts.' },
      { timeframe: 'Week 3–4', milestoneTitle: 'Kinematic Follower & Plots', tasksSummary: 'Simulate differential-drive trajectory and document turning errors.' }
    ],
    deliverables: [
      'Python simulator (`planner.py` + `kinematics.py`)',
      'Trajectory plots on 3 maps showing zero obstacle clipping',
      'Benchmark table comparing Dijkstra vs. A* node expansions'
    ],
    evaluationChecklist: [
      { id: 'eng_mech_3_c1', criterion: 'Collision-Free Paths', weightLabel: '30%', checkDetail: 'Robot footprint center + radius never intersects any obstacle cell.' },
      { id: 'eng_mech_3_c2', criterion: 'Planner Efficiency', weightLabel: '25%', checkDetail: 'A* expands fewer nodes than Dijkstra while matching optimal path cost.' },
      { id: 'eng_mech_3_c3', criterion: 'Kinematic Realism', weightLabel: '25%', checkDetail: 'Caps maximum wheel angular velocity rather than teleporting angles.' },
      { id: 'eng_mech_3_c4', criterion: 'Edge Cases Tested', weightLabel: '20%', checkDetail: 'Gracefully reports unreachable goals when target is walled off.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show side-by-side plots of explored grid cells (Dijkstra vs. A*) to visually prove heuristic speedup.',
      'Explain obstacle inflation simply—robotics teams care deeply about clearance margins.'
    ],
    advancedExtension:
      'Add a moving dynamic obstacle and re-plan locally when the simulated lidar ray detects a blocked cell.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Robotics simulations are best documented with kinematic equations, node-expansion tables, and trajectory plots.',
    skillsPracticed: ['A* Path Planning', 'Differential-Drive Kinematics', 'Obstacle Inflation', 'Python Simulation'],
    techStack: ['Python', 'NumPy & Matplotlib', 'Google Colab', 'VS Code'],
    expectedOutput: 'A 2D differential-drive robot simulator comparing Dijkstra and A* with collision-free trajectory tracking.',
    aiIntegrationNote: 'Use AI to review `atan2` angle-wrapping (`[-pi, pi]`), then test full 360-degree turns in your simulator.'
  }),

  createProject({
    id: 'eng_mech_4',
    title: 'EV Battery Pack Thermal Dissipation Comparative Study & Design Report',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Mechanical, EV & Robotics',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Engineering Analysis Report',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Fast charging raises lithium-ion cell temperatures (`I²R` Joule heating), accelerating degradation or thermal runaway risk. Build a lumped-parameter thermal network model comparing passive air vs. forced air vs. cold-plate liquid cooling for a simulated 48V module.',
    fieldRelevance:
      'Combines heat transfer (`conduction`, `convection`), electrical internal resistance losses, and engineering trade-off analysis for M.Tech Thermal / EV battery engineers.',
    learningOutcomes: [
      'Compute cell heat generation `Q = I²R` under 1C and 2C fast-charge profiles.',
      'Build a transient RC thermal network (`C_th · dT/dt = Q - (T - T_amb)/R_th`) in Python.',
      'Evaluate peak temperature, delta-T across cells, parasitic fan/pump power, and mass penalty.'
    ],
    prerequisites: ['Heat transfer basics (`h`, `A`, `R_th`)', 'Differential equations / Python Euler integration'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Use typical published 21700 cell specs (`3.6V`, `4.8 Ah`, internal resistance `20 mΩ`, specific heat `950 J/kg·K`, ambient `35°C` Indian summer baseline) to simulate a 13S4P 48V module.',
    safetyAndEthicsNote:
      'Analytical/numerical simulation only; clearly frame safe cell window (`<45°C` nominal, `<60°C` shutdown) and never perform destructive thermal abuse tests physically.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Draw Lumped Thermal Resistance Network',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Diagram heat flow from cell core -> casing -> TIM/air gap -> ambient sink for 3 cooling architectures.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Calculate Heat Load & Steady-State Estimates',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Compute `I²R` heat generation (Watts) at 1C and 2C discharge/charge rates.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Transient Thermal Integration',
        toolUsed: 'Python / Google Colab',
        instruction: 'Simulate 30-minute temperature rise `T(t)` for Natural Air, Forced Air, and Liquid Cold-Plate across `35°C` ambient.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Design Decision Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Compare peak temp, cost/complexity, mass, and cooling power in a weighted engineering decision matrix.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Thermal Network & Heat Load', tasksSummary: 'Build RC thermal diagram and compute 1C/2C Watts.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Transient Python Model', tasksSummary: 'Simulate 3 cooling modes at 25°C and 35°C ambient.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Trade-Off Matrix & Report', tasksSummary: 'Document assumptions, sensitivity to `R_int`, and recommendation.' }
    ],
    deliverables: [
      'Thermal RC network diagram & transient Python notebook',
      'Temperature-vs-time comparison curves across 3 cooling methods',
      'Engineering thermal design report with weighted trade-off matrix'
    ],
    evaluationChecklist: [
      { id: 'eng_mech_4_c1', criterion: 'Heat Transfer Physics', weightLabel: '30%', checkDetail: 'Units (`J/K`, `K/W`, `W`) and steady-state `T_eq = T_amb + Q·R_th` check out.' },
      { id: 'eng_mech_4_c2', criterion: 'Summer Ambient Stress Test', weightLabel: '25%', checkDetail: 'Explicitly tests `35°C–40°C` high-ambient scenarios relevant to hot climates.' },
      { id: 'eng_mech_4_c3', criterion: 'System Trade-Off Rigor', weightLabel: '25%', checkDetail: 'Weighs thermal margin against weight, cost, and leak/maintenance risk.' },
      { id: 'eng_mech_4_c4', criterion: 'Sensitivity Analysis', weightLabel: '20%', checkDetail: 'Models aged-cell internal resistance doubling (`20 mΩ -> 40 mΩ`).' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the aged-cell (`2× R_int`) curve—real EV engineers size cooling for end-of-life resistance, not Day-1 cells.',
      'Keep the thermal resistance analogy (`V=IR` <-> `ΔT=Q·R_th`) crystal clear.'
    ],
    advancedExtension:
      'Model cell-to-cell temperature gradient along a forced-air duct from inlet cell #1 to outlet cell #13.',
    reportApplicable: true,
    skillsPracticed: ['Thermal RC Modeling', 'EV Battery Safety', 'Transient ODE Integration', 'Engineering Trade-Offs'],
    techStack: ['Python', 'Google Colab', 'LibreOffice Calc', 'Diagrams.net'],
    expectedOutput: 'A transient thermal simulation and engineering design report comparing 3 EV battery cooling architectures.',
    aiIntegrationNote: 'Use AI to verify thermal RC analogy equations, then run steady-state sanity checks numerically yourself.'
  }),

  // ===========================================================================
  // STREAM 2: CORE ENGINEERING & ELECTRONICS — Civil, Environmental & Energy (4 projects)
  // ===========================================================================
  createProject({
    id: 'eng_civ_1',
    title: 'Campus Roof Rainwater Harvesting Catchment & Storage Tank Sizing Study',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Civil, Environmental & Energy Systems',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Safe Practical Engineering Model',
    estimatedDuration: '2–3 Weeks',
    problemStatement:
      'Many schools and hostels face summer water shortages while monsoon roof runoff goes straight into street drains. Calculate roof catchment yield, first-flush volume, and optimal storage tank size for a hypothetical or measured building.',
    fieldRelevance:
      'Applies practical hydrology (`Q = C · I · A`), storage mass-balance, and sustainable civil engineering design.',
    learningOutcomes: [
      'Apply runoff coefficients (`C ≈ 0.85` concrete roof) across monthly rainfall data.',
      'Size a first-flush diverter and compute monthly cumulative supply vs. demand deficits.',
      'Estimate percentage reduction in municipal/tanker water reliance.'
    ],
    prerequisites: ['Area & volume (`m²`, `1 m³ = 1,000 L`)', 'Basic spreadsheet formulas'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.draw_diagrams
    ],
    dataAndSourcesGuidance:
      'Look up monthly average rainfall (`mm`) for your district from public IMD / `data.gov.in` summaries (or use documented sample monsoon data) and assume a `400 m²` school roof with 60 students using `25 L/day` non-potable water.',
    safetyAndEthicsNote:
      'Never climb onto unguarded rooftops to measure—estimate roof footprint safely from architectural floor plans or public map scale bars. Clearly distinguish non-potable flushing/gardening use from treated drinking water.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Measure Plan Area & Collect Monthly Rainfall',
        toolUsed: 'Open Government Data (`data.gov.in`) / LibreOffice Calc',
        instruction: 'Record 12-month district rainfall (`mm`) and define roof area (`m²`) and runoff coefficient.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compute Monthly Harvestable Liters & Mass Balance',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Test tank capacities (`10,000 L`, `25,000 L`, `50,000 L`) in a 12-month water-balance table tracking overflow and dry-month deficits.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Diagram Filtration & First-Flush Layout',
        toolUsed: 'Diagrams.net (draw.io)',
        instruction: 'Sketch gutter -> leaf screen -> first-flush pipe -> sand/charcoal filter -> sump/recharge pit.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Rainfall Data & Yield Math', tasksSummary: 'Gather 12-month rainfall table and compute gross yield.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Tank Sizing & Schematic', tasksSummary: 'Compare 3 tank sizes and draft schematic + report.' }
    ],
    deliverables: [
      '12-month mass-balance & tank-sizing spreadsheet',
      'Rainwater harvesting schematic diagram',
      'Engineering feasibility & water-savings report'
    ],
    evaluationChecklist: [
      { id: 'eng_civ_1_c1', criterion: 'Unit & Coefficient Accuracy', weightLabel: '30%', checkDetail: 'Correctly uses `Area(m²) × Rain(mm) × C = Liters`.' },
      { id: 'eng_civ_1_c2', criterion: 'Tank Optimization', weightLabel: '30%', checkDetail: 'Compares overflow waste vs. cost across at least 3 tank capacities.' },
      { id: 'eng_civ_1_c3', criterion: 'Water Quality Safety', weightLabel: '20%', checkDetail: 'Includes first-flush diverter and explicitly separates potable vs. non-potable uses.' },
      { id: 'eng_civ_1_c4', criterion: 'Safe Measurement', weightLabel: '20%', checkDetail: 'Uses plan/map measurements rather than unsafe roof climbing.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the monthly waterfall chart comparing monsoon overflow vs. summer demand gap.',
      'Highlight adding a groundwater recharge pit when the tank overflows.'
    ],
    advancedExtension:
      'Estimate simple payback period comparing tank civil cost against local municipal/tanker water costs.',
    reportApplicable: true,
    skillsPracticed: ['Hydrological Runoff Math', 'Mass-Balance Sizing', 'Sustainable Civil Design', 'Spreadsheet Modeling'],
    techStack: ['LibreOffice Calc', 'data.gov.in', 'Diagrams.net', 'Google Docs'],
    expectedOutput: 'A 12-month rainwater yield & tank-sizing study with filtration schematic and cost/savings breakdown.',
    aiIntegrationNote: 'Use AI to check `1 mm × 1 m² = 1 Liter` intuition, then build and verify the 12-month balance sheet yourself.'
  }),

  createProject({
    id: 'eng_civ_2',
    title: 'Shear Force, Bending Moment & Deflection Calculator for Beams',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Civil, Environmental & Energy Systems',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Structural Analysis Software Tool',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Students learning Strength of Materials struggle to visualize how combined point loads and uniformly distributed loads (UDLs) shift maximum bending moment and deflection along a beam. Build an interactive Python calculator plotting SFD, BMD, and elastic deflection.',
    fieldRelevance:
      'Reinforces core Civil & Mechanical structural mechanics (`V(x)`, `M(x)`, `EI·y\'\' = M(x)`) using verified engineering formulas.',
    learningOutcomes: [
      'Compute support reactions `R_A`, `R_B` via static equilibrium (`ΣF_y = 0`, `ΣM = 0`).',
      'Plot Shear Force Diagrams (SFD) and Bending Moment Diagrams (BMD) for arbitrary load combinations.',
      'Check maximum deflection against standard span-to-depth serviceability limits (e.g., `L/250`).'
    ],
    prerequisites: ['Statics & equilibrium equations', 'Basic Python (`numpy`, `matplotlib`)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.vscode,
      VERIFIED_TOOLS.libreoffice_calc
    ],
    dataAndSourcesGuidance:
      'Create 4 benchmark textbook beam cases (single center point load, full UDL, eccentric point load + partial UDL, cantilever beam) with known closed-form analytical answers to validate your numerical solver.',
    safetyAndEthicsNote:
      'Educational mechanics verifier only—never use student scripts to certify real buildings or structural construction without a licensed structural engineer.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Verify Analytical Equilibrium by Hand',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Solve reactions, max moment, and midspan deflection for 3 classic beam cases to serve as test ground truth.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Implement Superposition SFD/BMD Solver',
        toolUsed: 'Python / Google Colab',
        instruction: 'Discretize beam span into 500 points, apply reaction + point + UDL contributions, and integrate `M(x)/EI` twice for deflection.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Automated Analytical Validation',
        toolUsed: 'VS Code / Python `assert` Tests',
        instruction: 'Assert numerical `M_max` and `δ_max` match closed-form formulas within `< 0.5%` tolerance.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Ground-Truth Hand Cases', tasksSummary: 'Compute exact closed-form SFD/BMD/deflection checks.' },
      { timeframe: 'Week 2', milestoneTitle: 'Python Superposition Engine', tasksSummary: 'Implement reactions, shear, moment, and double integration.' },
      { timeframe: 'Week 3', milestoneTitle: 'Plots & Unit Validation', tasksSummary: 'Generate SFD/BMD/Deflection stacked plots and pass assert tests.' }
    ],
    deliverables: [
      'Python beam solver notebook/script + validation test suite',
      'Stacked SFD, BMD, and deflection plots for 4 load cases',
      'Validation table comparing analytical vs. numerical results'
    ],
    evaluationChecklist: [
      { id: 'eng_civ_2_c1', criterion: 'Closed-Form Agreement', weightLabel: '35%', checkDetail: 'Numerical solver matches textbook equations within `0.5%` on all 4 cases.' },
      { id: 'eng_civ_2_c2', criterion: 'Equilibrium Closure', weightLabel: '25%', checkDetail: 'Shear and bending moment return cleanly to zero at free/pinned ends.' },
      { id: 'eng_civ_2_c3', criterion: 'Sign Convention Consistency', weightLabel: '20%', checkDetail: 'Clearly states positive upward/sagging sign conventions on plots.' },
      { id: 'eng_civ_2_c4', criterion: 'Educational Disclaimer', weightLabel: '20%', checkDetail: 'Explicitly notes academic verification scope vs. licensed structural design.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the 3-panel aligned chart (Load -> SFD -> BMD -> Deflection) so reviewers see slope relationships immediately.',
      'Highlight automated ground-truth unit assertions.'
    ],
    advancedExtension:
      'Add a cross-section calculator (`I = bh³/12` for rectangular, `I` for I-beams) outputting peak bending stress `σ = My/I`.',
    reportApplicable: false,
    reportNonApplicableReason:
      'Structural calculation tools are best verified via closed-form validation tables, aligned SFD/BMD plots, and documented unit tests.',
    skillsPracticed: ['Structural Statics', 'SFD & BMD', 'Numerical Integration', 'Analytical Validation'],
    techStack: ['Python', 'NumPy & Matplotlib', 'Google Colab', 'LibreOffice Calc'],
    expectedOutput: 'A validated Python SFD, BMD, and beam deflection plotter verified against 4 analytical cases.',
    aiIntegrationNote: 'Use AI to review Macaulay bracket notation, then verify every support reaction and max moment against textbook formulas.'
  }),

  createProject({
    id: 'eng_civ_3',
    title: 'Municipal Solid-Waste Segregation & Composting Feasibility Study',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Civil, Environmental & Energy Systems',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Environmental Engineering Report',
    estimatedDuration: '3 Weeks',
    problemStatement:
      'Mixed wet and dry waste fills landfills rapidly and produces methane emissions, yet wet organic waste can be safely composted locally. Conduct an environmental mass-balance and feasibility study using public municipal benchmarks and optional anonymous resident attitude survey.',
    fieldRelevance:
      'Connects Environmental Engineering waste-characterization methods, landfill diversion calculations, and community adoption barriers.',
    learningOutcomes: [
      'Model waste stream fractions (wet organic, recyclable dry, inert reject) using open municipal benchmarks.',
      'Compute landfill volume saved, carbon-to-nitrogen (`C:N`) composting ratios, and basic cost recovery.',
      'Analyze optional anonymous survey responses on household segregation barriers.'
    ],
    prerequisites: ['Basic percentages & mass balance', 'Spreadsheet charts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use open municipal waste composition averages from `data.gov.in` / Swachh Bharat public reports (typically ~50–55% wet organic, ~25–30% dry recyclables) plus an optional, anonymous 5-question Google Form shared with consenting adults/peers.',
    safetyAndEthicsNote:
      'Do NOT physically dig through hazardous or biomedical waste! Keep waste estimation spreadsheet-based or visual observation only, and make any survey strictly anonymous without personal identifiers.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compile Public Waste Composition Baseline',
        toolUsed: 'Open Government Data (`data.gov.in`) + LibreOffice Calc',
        instruction: 'Build a mass-balance sheet for a hypothetical 500-household apartment block (`~1.5 kg/household/day`).'
      },
      {
        stepNumber: 2,
        stageTitle: 'Design Safe Optional Segregation Survey',
        toolUsed: 'Google Forms (Anonymous Mode)',
        instruction: 'Collect 20–30 anonymous responses on 2-bin vs. 3-bin habits and top friction points (odor, bin space, irregular pickup).'
      },
      {
        stepNumber: 3,
        stageTitle: 'Size Composting Pit / Aerated Bins & Diversion Impact',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate monthly wet-waste mass, required 45-day curing volume, and net % reduction sent to landfill.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft Environmental Feasibility Report',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Present mass-balance Sankey/bar charts, survey takeaways, and practical implementation recommendations.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Public Data & Mass Balance', tasksSummary: 'Set up 500-household waste fraction sheet.' },
      { timeframe: 'Week 2', milestoneTitle: 'Anonymous Survey & Sizing', tasksSummary: 'Analyze survey barriers and size composting capacity.' },
      { timeframe: 'Week 3', milestoneTitle: 'Feasibility Report', tasksSummary: 'Finalize findings, recommendations, and citations.' }
    ],
    deliverables: [
      'Waste mass-balance & composting volume workbook',
      'Anonymous survey summary charts (no personal data)',
      'Structured Environmental Engineering Feasibility Report'
    ],
    evaluationChecklist: [
      { id: 'eng_civ_3_c1', criterion: 'Safe Methodology', weightLabel: '25%', checkDetail: 'Zero hazardous physical waste handling; survey is anonymous and consent-based.' },
      { id: 'eng_civ_3_c2', criterion: 'Mass-Balance Accuracy', weightLabel: '30%', checkDetail: 'Total inflow equals composted + recycled + residual landfill outflow.' },
      { id: 'eng_civ_3_c3', criterion: 'Practical Engineering Sizing', weightLabel: '25%', checkDetail: 'Accounts for 30–45 day retention volume and moisture/odor control.' },
      { id: 'eng_civ_3_c4', criterion: 'Evidence-Based Recommendations', weightLabel: '20%', checkDetail: 'Recommendations directly address surveyed resident friction points.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight the before/after landfill tonnage reduction figure clearly on slide 1.',
      'Connect engineering sizing with human behavioral adoption barriers.'
    ],
    advancedExtension:
      'Compare aerobic windrow vs. vermicomposting space requirements and estimated greenhouse gas (CH₄) avoidance.',
    reportApplicable: true,
    skillsPracticed: ['Waste Mass Balance', 'Composting Sizing', 'Anonymous Survey Analysis', 'Feasibility Reporting'],
    techStack: ['LibreOffice Calc', 'Google Forms', 'data.gov.in', 'Google Docs'],
    expectedOutput: 'A complete solid-waste diversion mass balance, composting sizing model, and community feasibility report.',
    aiIntegrationNote: 'Use AI to review composting C:N ratios, then verify all tonnage and volume sums in your spreadsheet.'
  }),

  createProject({
    id: 'eng_civ_4',
    title: 'Urban Intersection Signal-Timing & Queue Delay Optimization Simulation',
    streamId: 'core_engineering',
    streamLabel: 'Core Engineering & Electronics',
    specialization: 'Civil, Environmental & Energy Systems',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Infrastructure Simulation Study',
    estimatedDuration: '4–5 Weeks',
    problemStatement:
      'Fixed equal-split traffic signals cause long queues on heavy arterial roads while wasting green time on empty side streets. Simulate a 4-leg intersection using Webster’s optimal cycle formula and discrete-time vehicle queuing to minimize average delay.',
    fieldRelevance:
      'Applies Transportation Engineering queuing theory, Webster signal timing, and simulation modeling for Civil/Transportation PG students.',
    learningOutcomes: [
      'Apply Webster’s optimum cycle length equation (`C_0 = (1.5L + 5) / (1 - Y)`) safely to asymmetric flows.',
      'Build a discrete-time Poisson arrival and saturation-flow departure queue simulator in Python.',
      'Compare fixed-split vs. Webster-proportioned vs. actuated signal timing on average vehicle delay.'
    ],
    prerequisites: ['Probability & averages', 'Python loops & matplotlib'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.python_colab,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Define realistic simulated peak-hour Passenger Car Unit (PCU/hr) arrival rates across North-South (heavy arterial: 1,100 PCU/hr) and East-West (minor road: 450 PCU/hr) approaches. Do not stand inside live traffic intersections to count cars manually.',
    safetyAndEthicsNote:
      'Use simulated traffic volumes or safe sidewalk/overbridge observation only—never collect vehicle license plates or risk roadside safety.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compute Webster Optimal Timing',
        toolUsed: 'LibreOffice Calc',
        instruction: 'Calculate flow ratios `y_i = q_i / s_i`, lost time `L`, and Webster cycle length `C_0` + green splits.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 1-Second Discrete Queue Simulator',
        toolUsed: 'Python / Google Colab',
        instruction: 'Simulate 1 hour (3,600 seconds) of Poisson vehicle arrivals and saturation departures across all 4 approaches.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Compare Fixed vs. Webster vs. Actuated Splits',
        toolUsed: 'Python / Google Colab',
        instruction: 'Measure mean delay (sec/vehicle), 95th-percentile queue length, and idle fuel/emission proxy.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Transportation Engineering Study',
        toolUsed: 'Google Docs / LibreOffice Writer',
        instruction: 'Include pedestrian minimum-green safety constraints and sensitivity to 20% peak surge.'
      }
    ],
    milestonesPlan: [
      { timeframe: 'Week 1', milestoneTitle: 'Webster Calculations', tasksSummary: 'Verify saturation flow ratios and cycle timing math.' },
      { timeframe: 'Week 2–3', milestoneTitle: 'Discrete-Time Simulator', tasksSummary: 'Code 3,600-second queue simulator across 3 control strategies.' },
      { timeframe: 'Week 4–5', milestoneTitle: 'Surge Stress Test & Report', tasksSummary: 'Test 20% volume surge and compile study.' }
    ],
    deliverables: [
      'Python traffic queue simulation notebook',
      'Delay & queue-length comparison charts across 3 timing schemes',
      'Transportation engineering report including pedestrian safety minimums'
    ],
    evaluationChecklist: [
      { id: 'eng_civ_4_c1', criterion: 'Oversaturation Check', weightLabel: '25%', checkDetail: 'Correctly handles `Y >= 0.9` near-saturation limits cleanly.' },
      { id: 'eng_civ_4_c2', criterion: 'Pedestrian Safety', weightLabel: '25%', checkDetail: 'Enforces minimum crossing green times rather than starving minor phases.' },
      { id: 'eng_civ_4_c3', criterion: 'Multi-Seed Averaging', weightLabel: '25%', checkDetail: 'Averages results over >=10 random seeds for statistical stability.' },
      { id: 'eng_civ_4_c4', criterion: 'Clear Metrics', weightLabel: '25%', checkDetail: 'Reports mean delay, max queue, and throughput accurately.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show the queue length sawtooth plot over 5 signal cycles to make the bottleneck immediately intuitive.',
      'Emphasize pedestrian minimum-green constraints as real-world civil engineering responsibility.'
    ],
    advancedExtension:
      'Extend to two coordinated intersections separated by 350 meters to demonstrate green-wave signal offset.',
    reportApplicable: true,
    skillsPracticed: ['Webster Signal Timing', 'Discrete-Event Queuing', 'Transportation Modeling', 'Python Simulation'],
    techStack: ['Python', 'Google Colab', 'LibreOffice Calc', 'Google Docs'],
    expectedOutput: 'A discrete-time intersection simulator comparing fixed, Webster, and actuated timing delays.',
    aiIntegrationNote: 'Use AI to double-check Webster equation terms, then verify conservation of vehicles (`arrivals == served + final_queue`).'
  })
];
