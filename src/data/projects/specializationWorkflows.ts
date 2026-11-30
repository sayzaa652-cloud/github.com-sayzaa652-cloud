import { ProjectWorkflowGuide } from '../../types';

export const FIRST_APP_BEGINNER_WORKFLOW: ProjectWorkflowGuide = {
  workflowTitle: 'First Application Development — 10-Phase Beginner Workflow (No Prior Coding Required)',
  audienceNote:
    'Designed for Degree & Diploma beginners (BCA, B.Sc. CS/IT, B.Tech, or non-CS majors) building their very first working software app step by step without rushing into complex code.',
  phases: [
    {
      phaseLabel: 'Phase 1: Understand the Problem',
      summary: 'Clarify who struggles today, why existing workarounds fail, and the smallest useful Version 1 (MVP).',
      keyActions: [
        'Write down the everyday problem in 2–3 plain sentences and name the exact target user (e.g., first-year college students).',
        'List the core purpose and limit Version 1 to 3–4 essential features instead of trying to build everything at once.'
      ]
    },
    {
      phaseLabel: 'Phase 2: Create the Project Brief',
      summary: 'Turn your idea into a written 1-page specification before opening any code editor.',
      keyActions: [
        'Document Project Name, Problem Statement, Objectives, Target Users, Core Features, Scope (In/Out), Requirements, and Limitations.',
        'Confirm every feature directly solves the stated problem.'
      ]
    },
    {
      phaseLabel: 'Phase 3: Plan the Application',
      summary: 'Map the screens, navigation, user flow, input fields, buttons, and layout on paper or Figma.',
      keyActions: [
        'Sketch each screen/view (e.g., Today View, Add Task Form, Completed List) and draw arrows showing where each button leads.',
        'List every input field, validation rule (e.g., title cannot be blank), and button action.'
      ]
    },
    {
      phaseLabel: 'Phase 4: Choose the Development Approach',
      summary: 'Pick the simplest reliable stack matched to your current skill level and explain why it fits.',
      keyActions: [
        'Compare plain HTML/CSS/JavaScript (runs offline in any browser with zero setup) vs. Python CLI/Streamlit vs. guided AI-assisted scaffolding.',
        'Pick one approach and avoid adding external databases or paid APIs until the core local workflow works.'
      ]
    },
    {
      phaseLabel: 'Phase 5: Build the MVP (Minimum Viable Product)',
      summary: 'Implement one small working slice at a time—for example: add item -> view list -> mark complete.',
      keyActions: [
        'Build the static layout first, then wire up adding a task, then viewing saved tasks, then marking complete and deleting.',
        'Save work in small testable checkpoints so you always know which change worked.'
      ]
    },
    {
      phaseLabel: 'Phase 6: Understand the Code',
      summary: 'Read and explain every function, input, output, storage step, and error path in your own words.',
      keyActions: [
        'Trace how clicking Save reads the input value, updates the state array, saves to `localStorage`/JSON, and re-renders the list.',
        'Do not copy-paste code you cannot explain line by line.'
      ],
      conceptsNeeded: ['Variables & arrays', 'Event listeners (click/submit)', 'Functions (input -> output)', 'JSON.stringify / JSON.parse for local storage']
    },
    {
      phaseLabel: 'Phase 7: Test Thoroughly',
      summary: 'Verify normal inputs, incorrect inputs, missing inputs, buttons, navigation, persistence, and error states.',
      keyActions: [
        'Test submitting an empty title, very long text, special characters, toggling completion, and refreshing the browser.',
        'Confirm clear inline error messages appear instead of silent failures or console crashes.'
      ]
    },
    {
      phaseLabel: 'Phase 8: Improve & Refine',
      summary: 'Fix bugs found during testing, polish spacing and mobile readability, and re-test every change.',
      keyActions: [
        'Improve button labels, empty-state guidance, and mobile viewport layout (375px width).',
        'Re-run your full manual test checklist after fixing each bug.'
      ]
    },
    {
      phaseLabel: 'Phase 9: Document Clearly',
      summary: 'Write a clean README covering problem, objectives, features, tools, testing results, screenshots, limitations, and future scope.',
      keyActions: [
        'Capture 2–3 screenshots showing the working app and empty/error handling states.',
        'Honestly note current limitations (e.g., local browser storage only, single-user device).'
      ]
    },
    {
      phaseLabel: 'Phase 10: Demonstrate Confidently',
      summary: 'Present a 2-minute live walkthrough explaining what you built, challenges overcome, and what you learned.',
      keyActions: [
        'Demonstrate adding, validating, completing, and reloading data live.',
        'Be ready to walk through one function and explain how a bug was debugged.'
      ]
    }
  ]
};

export const PYTHON_BEGINNER_WORKFLOW: ProjectWorkflowGuide = {
  workflowTitle: 'Python Project Workflow — 14-Step Structured Beginner Guide',
  audienceNote:
    'Teaches Python fundamentals in context—introducing each concept only when needed for the program rather than dumping full code to copy.',
  phases: [
    {
      phaseLabel: '1–2. Problem & Objectives',
      summary: 'State the real calculation or tracking problem and 3 measurable program objectives.',
      keyActions: [
        'Define why manual calculation fails (e.g., losing track of daily student expenses across categories).',
        'State exact objectives: record entries cleanly, summarize totals by category, and persist records safely.'
      ]
    },
    {
      phaseLabel: '3–4. Inputs & Outputs Specification',
      summary: 'List every user input (with valid format/range) and every printed/saved output before writing Python.',
      keyActions: [
        'Define inputs: date (`YYYY-MM-DD`), category, positive numeric amount, optional short note.',
        'Define outputs: category subtotal table, total spent, highest-spend category warning, and CSV/JSON summary.'
      ]
    },
    {
      phaseLabel: '5–6. Program Structure & Required Concepts',
      summary: 'Plan menu flow and introduce only the Python building blocks actually required for this task.',
      keyActions: [
        'Map the main loop: Show Menu -> Read Choice -> Call Function -> Save/Print -> Repeat until Exit.',
        'Learn each concept right as you use it instead of memorizing advanced syntax upfront.'
      ],
      conceptsNeeded: [
        'Variables & basic data types (`str`, `float`, `int`)',
        'Input and formatted output (`input()`, f-strings)',
        'Conditions (`if / elif / else`) for menu & validation',
        'Loops (`while` menu loop, `for` summary iteration)',
        'Lists & Dictionaries to store expense records',
        'Functions (`def add_expense(...)`) to separate logic cleanly',
        'File handling (`csv` or `json` with `with open(...)`) for persistence'
      ]
    },
    {
      phaseLabel: '7–8. Coding Step-by-Step with Modular Functions',
      summary: 'Write and test one small function at a time rather than a single giant script.',
      keyActions: [
        'Start with `add_record()` writing into a Python list of dictionaries in memory.',
        'Next add `summarize_by_category(records)`, then add `save_to_csv()` / `load_from_csv()`.'
      ]
    },
    {
      phaseLabel: '9–10. Input Validation & Error Handling',
      summary: 'Prevent crashes from negative amounts, blank categories, non-numeric text, or missing files.',
      keyActions: [
        'Wrap numeric parsing in `try / except ValueError` and reject amounts <= 0 with a friendly retry prompt.',
        'Handle missing initial data file gracefully on first run using `os.path.exists()` or `FileNotFoundError`.'
      ]
    },
    {
      phaseLabel: '11–12. Testing & Iterative Improvement',
      summary: 'Test normal runs, invalid text inputs, empty file startup, and edge cases, then refine usability.',
      keyActions: [
        'Prepare a 6-case test table (valid entry, text instead of number, negative amount, blank category, empty summary, restart persistence).',
        'Improve menu prompts and alignment of printed summary tables.'
      ]
    },
    {
      phaseLabel: '13–14. Documentation & Demonstration',
      summary: 'Document setup, sample terminal output, limitations, and walk through your function logic live.',
      keyActions: [
        'Write a README showing how to run `python main.py`, sample console screenshots/logs, and test results.',
        'Explain why dictionaries and functions made the program easier to verify.'
      ]
    }
  ]
};

export const VIBE_CODING_WORKFLOW: ProjectWorkflowGuide = {
  workflowTitle: 'Vibe Coding / AI-Assisted Development — 12-Step Disciplined Workflow',
  audienceNote:
    'For students using AI-assisted build tools (such as Google AI Studio) with little or no prior coding background—focused on owning, inspecting, testing, and verifying every feature instead of blindly accepting generated code.',
  phases: [
    {
      phaseLabel: 'Steps 1–3: Problem, MVP & Structured Project Brief',
      summary: 'Identify a real campus/workflow problem, define a tight MVP, and write a clear brief before prompting AI.',
      keyActions: [
        'Avoid vague prompts like "build me a complete college app"; specify target users, 3 MVP actions, and data fields.',
        'Write a structured Project Brief stating what is OUT of scope for Version 1.'
      ]
    },
    {
      phaseLabel: 'Steps 4–5: Plan UI, Screens, User Flow & Build the Shell',
      summary: 'Sketch screens and navigation first, then ask AI to build only the clean visual layout and sample structure.',
      keyActions: [
        'Plan the screens (e.g., Session Setup, Live Check-In List, Attendance Summary) and button flows.',
        'Inspect layout behavior on mobile and desktop before wiring logic.'
      ]
    },
    {
      phaseLabel: 'Steps 6–7: Implement One Feature at a Time & Inspect the Code',
      summary: 'Add one capability per prompt and ask AI to explain how the generated code, state, and data flow work.',
      keyActions: [
        'Build Feature 1 (create session), verify it, then Feature 2 (mark Present/Absent), then Feature 3 (export CSV summary).',
        'Ask: "Explain which function updates the attendance array, what inputs it takes, and what happens if a duplicate name is entered."'
      ]
    },
    {
      phaseLabel: 'Steps 8–9: Test Every Feature & Debug Systematically',
      summary: 'Test normal, empty, duplicate, and invalid inputs; reproduce bugs cleanly instead of guessing.',
      keyActions: [
        'Test duplicate roll numbers, empty submissions, page reload persistence, and console warnings.',
        'When a bug appears, share the exact steps + error message and verify the root cause before applying a fix.'
      ]
    },
    {
      phaseLabel: 'Steps 10–12: Add Storage/APIs Only When Needed, End-to-End Test & Document',
      summary: 'Keep local storage unless multi-device persistence is genuinely required, run full end-to-end checks, and document honestly.',
      keyActions: [
        'Verify privacy: never paste real student phone numbers, Aadhaar IDs, or API keys into client code.',
        'Write a clear README explaining architecture, what AI assisted with, what you manually fixed/verified, and live demo steps.'
      ]
    }
  ]
};

export const COMMERCE_AI_WORKFLOW: ProjectWorkflowGuide = {
  workflowTitle: 'AI Projects for Commerce Students — 15-Step No-Coding Workflow',
  audienceNote:
    'Built specifically for B.Com, BBA, M.Com, and MBA students without coding experience—focusing on problem framing, structured inputs/outputs, accuracy verification, privacy checks, and honest limitations.',
  phases: [
    {
      phaseLabel: 'Steps 1–4: Problem, Target User, AI Role & Inputs/Outputs',
      summary: 'Define the commercial task, who uses it, what AI should (and should NOT) decide, and exact inputs/outputs.',
      keyActions: [
        'Target a narrow business task (e.g., categorizing simulated vendor receipts into standard accounting expense heads).',
        'Define inputs (date, vendor name, line item, amount, GST note) and expected structured output (category, confidence/flag, summary table).'
      ]
    },
    {
      phaseLabel: 'Steps 5–8: Plan Workflow, Pick Beginner Tools, Build Prototype Incrementally',
      summary: 'Design human-in-the-loop review and assemble a working prototype step by step without coding assumptions.',
      keyActions: [
        'Use beginner-friendly spreadsheet rules, Google Sheets / LibreOffice Calc, or a structured AI prompt/prototype tool (e.g., Google AI Studio) with human review.',
        'Test with 5 sample receipts first before expanding to 25 simulated invoices.'
      ]
    },
    {
      phaseLabel: 'Steps 9–12: Test Outputs, Verify Accuracy, Document Limitations & Check Privacy',
      summary: 'Audit AI outputs against manual accounting rules and remove any sensitive financial/PII data.',
      keyActions: [
        'Compare prototype categorizations against your manual accounting answer key and calculate exact accuracy % on your test batch.',
        'Check privacy: use strictly simulated invoices—never upload real client PANs, GSTINs, bank account numbers, or payroll records.'
      ]
    },
    {
      phaseLabel: 'Steps 13–15: Document, Prepare Business Report & Present',
      summary: 'Package verified accuracy tables, failure examples, cost/time notes, and clear disclaimers into a report and deck.',
      keyActions: [
        'Show real misclassified edge cases (e.g., mixed personal/business supplies) and explain why human audit sign-off remains mandatory.',
        'Never fabricate test accuracy or claim the prototype was deployed in a live firm if it was tested only on simulated bills.'
      ]
    }
  ]
};
